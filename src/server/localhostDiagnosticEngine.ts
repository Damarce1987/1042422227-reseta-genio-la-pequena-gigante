import dns from 'node:dns/promises';
import net from 'node:net';
import crypto from 'node:crypto';

// ============================================================================
// LUMINAX LOCALHOST DIAGNOSTIC ENGINE
// - Zero-retention in-memory HTTP header parser with ethical privacy redaction
// - Host typo-squatting detector (Levenshtein + TLD guard) + safe DNS check
// - Loopback-only dev port mapper (127.0.0.1, strictly allowlisted ports)
// - Ready-to-copy Docker + Nginx + Redis local dev stack configuration bundle
// ============================================================================

const SENSITIVE_HEADERS = new Set([
  'cookie',
  'set-cookie',
  'authorization',
  'proxy-authorization',
  'x-api-key',
  'x-auth-token',
  'x-access-token',
  'x-csrf-token',
  'cf-connecting-ip',
  'x-forwarded-for',
  'x-real-ip',
  'true-client-ip'
]);

const ALLOWLISTED_DEV_PORTS = [
  { port: 3000, service: 'Frontend / App principal (Vite / Next.js / Luminax Server)' },
  { port: 8080, service: 'Backend API / Proxy inverso / Tomcat / Fastify alternativo' },
  { port: 1947, service: 'Utilidad local / Administrador de licencias (ej. Sentinel LDK)' },
  { port: 5173, service: 'Vite dev server por defecto' },
  { port: 8000, service: 'Servicio auxiliar / FastAPI / Docs locales' }
] as const;

const KNOWN_TYPO_DOMAINS = new Set([
  'locallhost.com',
  'locolhost.com',
  'localost.com',
  'localhst.com',
  'locahost.com',
  'localhsot.com',
  'localhost.com',
  'localhost.net',
  'localhost.org'
]);

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function maskIpAddress(ip: string): string {
  const clean = ip.trim();
  if (clean === '127.0.0.1' || clean === '::1' || clean.startsWith('127.')) {
    return clean; // Safe loopback literal
  }
  if (clean.includes(':')) {
    const parts = clean.split(':');
    return `${parts.slice(0, 2).join(':')}:xxxx:xxxx (IPv6 externa enmascarada)`;
  }
  const octets = clean.split('.');
  if (octets.length === 4) {
    return `${octets[0]}.${octets[1]}.x.x (IP externa enmascarada)`;
  }
  return '[IP enmascarada]';
}

export interface HostIntegrityReport {
  rawHost: string;
  hostname: string;
  port: number | null;
  status: 'LOOPBACK_VALIDO' | 'ERROR_ESCRITURA_TYPOSQUATTING' | 'HOST_EXTERNO' | 'HOST_INVALIDO';
  severity: 'OK' | 'ALTA' | 'MEDIA';
  distanceToLocalhost: number;
  suggestion: string;
  explanation: string;
  dnsResolution: {
    attempted: boolean;
    resolvedToLoopback: boolean | null;
    maskedAddresses: string[];
    error: string | null;
  };
}

export async function inspectHostIntegrity(hostInput: string): Promise<HostIntegrityReport> {
  const rawHost = String(hostInput ?? '').trim();
  if (!rawHost || rawHost.length > 255) {
    return {
      rawHost,
      hostname: '',
      port: null,
      status: 'HOST_INVALIDO',
      severity: 'MEDIA',
      distanceToLocalhost: 99,
      suggestion: 'http://localhost:3000/',
      explanation: 'Ingresa un host válido (por ejemplo: localhost:3000, 127.0.0.1:8080 o locallhost.com).',
      dnsResolution: { attempted: false, resolvedToLoopback: null, maskedAddresses: [], error: null }
    };
  }

  // Extract hostname & optional port without executing or fetching URL
  let normalized = rawHost.replace(/^https?:\/\//i, '').split('/')[0].split('?')[0].trim();
  let port: number | null = null;
  const portMatch = /:(\d{1,5})$/.exec(normalized);
  if (portMatch) {
    const parsedPort = Number(portMatch[1]);
    if (parsedPort >= 1 && parsedPort <= 65535) port = parsedPort;
    normalized = normalized.slice(0, portMatch.index);
  }
  const hostname = normalized.toLowerCase().replace(/^\[|\]$/g, '');

  // Strict hostname / IP literal check to prevent malformed DNS queries
  const validHostPattern = /^[a-z0-9.-]+$|^[a-f0-9:]+$/i;
  if (!hostname || !validHostPattern.test(hostname)) {
    return {
      rawHost,
      hostname,
      port,
      status: 'HOST_INVALIDO',
      severity: 'MEDIA',
      distanceToLocalhost: 99,
      suggestion: 'http://localhost:3000/',
      explanation: 'El host contiene caracteres no válidos para un nombre DNS o dirección loopback.',
      dnsResolution: { attempted: false, resolvedToLoopback: null, maskedAddresses: [], error: null }
    };
  }

  const baseLabel = hostname.split('.')[0] ?? hostname;
  const dist = levenshtein(baseLabel, 'localhost');
  const isLoopbackLiteral = hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1' || hostname.endsWith('.localhost');
  const hasPublicTld = hostname.includes('.') && !hostname.endsWith('.localhost') && !hostname.endsWith('.local') && !/^\d{1,3}(?:\.\d{1,3}){3}$/.test(hostname);
  const isKnownTypo = KNOWN_TYPO_DOMAINS.has(hostname) || (dist > 0 && dist <= 2) || (baseLabel === 'localhost' && hasPublicTld);

  // Real DNS lookup (only on validated hostname string)
  let dnsAttempted = false;
  let resolvedToLoopback: boolean | null = null;
  let maskedAddresses: string[] = [];
  let dnsError: string | null = null;

  if (hostname === '127.0.0.1' || hostname === '::1') {
    dnsAttempted = true;
    resolvedToLoopback = true;
    maskedAddresses = [hostname];
  } else if (!hostname.endsWith('.internal')) {
    dnsAttempted = true;
    try {
      const records = await dns.lookup(hostname, { all: true });
      maskedAddresses = Array.from(new Set(records.map(r => maskIpAddress(r.address)))).slice(0, 4);
      resolvedToLoopback = records.some(
        r => r.address === '127.0.0.1' || r.address === '::1' || r.address.startsWith('127.')
      );
    } catch (err) {
      dnsError = err instanceof Error ? err.message : 'No se pudo resolver el host';
    }
  }

  if (isLoopbackLiteral) {
    const targetPort = port ?? 3000;
    return {
      rawHost,
      hostname,
      port,
      status: 'LOOPBACK_VALIDO',
      severity: 'OK',
      distanceToLocalhost: 0,
      suggestion: `http://localhost:${targetPort}/`,
      explanation: `Host local correcto (${hostname}). Si no carga en tu navegador, verifica que el servicio esté escuchando en el puerto ${targetPort} o usa la URL de vista previa hospedada.`,
      dnsResolution: { attempted: dnsAttempted, resolvedToLoopback, maskedAddresses, error: dnsError }
    };
  }

  if (isKnownTypo) {
    const targetPort = port ?? 3000;
    return {
      rawHost,
      hostname,
      port,
      status: 'ERROR_ESCRITURA_TYPOSQUATTING',
      severity: 'ALTA',
      distanceToLocalhost: dist,
      suggestion: `http://localhost:${targetPort}/`,
      explanation: `"${hostname}" parece un error de escritura de "localhost" (distancia de edición: ${dist}${hasPublicTld ? ', con TLD público externo' : ''}). Si lo abres en el navegador puede enviarte a un sitio externo que lee tu IP y encabezados HTTP.`,
      dnsResolution: { attempted: dnsAttempted, resolvedToLoopback, maskedAddresses, error: dnsError }
    };
  }

  return {
    rawHost,
    hostname,
    port,
    status: 'HOST_EXTERNO',
    severity: 'MEDIA',
    distanceToLocalhost: dist,
    suggestion: hostname.includes('run.app') ? `https://${hostname}/` : 'http://localhost:3000/',
    explanation: resolvedToLoopback
      ? 'El dominio resuelve localmente (loopback), pero no es el literal estándar "localhost".'
      : 'El host no es una dirección loopback local; verifica si realmente corresponde a tu servidor remoto o vista previa.',
    dnsResolution: { attempted: dnsAttempted, resolvedToLoopback, maskedAddresses, error: dnsError }
  };
}

export interface ParsedHeaderEntry {
  name: string;
  normalizedName: string;
  value: string;
  redacted: boolean;
  category: 'HOST_ROUTING' | 'PRIVACY_SENSITIVE' | 'CLIENT_FINGERPRINT' | 'SECURITY_FETCH' | 'OTHER';
}

function classifyHeader(nameLower: string): ParsedHeaderEntry['category'] {
  if (SENSITIVE_HEADERS.has(nameLower)) return 'PRIVACY_SENSITIVE';
  if (nameLower === 'host' || nameLower === 'origin' || nameLower === 'referer' || nameLower === 'connection') {
    return 'HOST_ROUTING';
  }
  if (nameLower.startsWith('sec-fetch-') || nameLower === 'upgrade-insecure-requests' || nameLower === 'strict-transport-security') {
    return 'SECURITY_FETCH';
  }
  if (nameLower === 'user-agent' || nameLower.startsWith('sec-ch-ua') || nameLower === 'accept-language') {
    return 'CLIENT_FINGERPRINT';
  }
  return 'OTHER';
}

// Mask any raw IPv4 embedded in text (e.g. from pasted diagnostic pages)
function redactInlineIps(text: string): { sanitized: string; ipRedactedCount: number } {
  let count = 0;
  const sanitized = text.replace(/\b(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\b/g, (full, a, b) => {
    if (a === '127' || full === '0.0.0.0') return full;
    count++;
    return `${a}.${b}.x.x`;
  });
  return { sanitized, ipRedactedCount: count };
}

export async function analyzeHttpHeadersEphemeral(rawTextInput: string) {
  const rawInput = String(rawTextInput ?? '').trim();
  if (!rawInput) {
    throw new Error('Pega el bloque de cabeceras HTTP o usa "Analizar mis encabezados actuales".');
  }
  if (rawInput.length > 32_768) {
    throw new Error('El bloque de cabeceras excede el límite volátil seguro (32 KB).');
  }

  const lines = rawInput.split(/\r?\n/).slice(0, 120);
  let requestLine: string | null = null;
  let method: string | null = null;
  let path: string | null = null;
  let httpVersion: string | null = null;
  let redactedHeadersCount = 0;
  let redactedBytesTotal = 0;
  let inlineIpsRedacted = 0;

  const headers: ParsedHeaderEntry[] = [];
  let detectedHost = '';
  let detectedReferer: string | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    // Ignore copyright/footer lines when user pastes full page text
    if (line.startsWith('©') || /^Your IP Address$/i.test(line) || /^Your HTTP Request Header$/i.test(line) || /^Perhaps you intended/i.test(line)) {
      continue;
    }

    // Standalone IP line (e.g. pasted from diagnostic website)
    if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(line)) {
      if (!line.startsWith('127.')) inlineIpsRedacted++;
      continue;
    }

    const reqMatch = /^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\s+(\S+)\s+(HTTP\/\d(?:\.\d)?)$/i.exec(line);
    if (reqMatch && !requestLine) {
      method = reqMatch[1].toUpperCase();
      path = reqMatch[2];
      httpVersion = reqMatch[3].toUpperCase();
      requestLine = `${method} ${path} ${httpVersion}`;
      continue;
    }

    const colonIdx = line.indexOf(':');
    if (colonIdx <= 0) continue;

    const name = line.slice(0, colonIdx).trim();
    if (!/^[a-zA-Z0-9-]+$/.test(name)) continue;

    const normalizedName = name.toLowerCase();
    const rawVal = line.slice(colonIdx + 1).trim();
    const category = classifyHeader(normalizedName);

    if (normalizedName === 'host') detectedHost = rawVal;
    if (normalizedName === 'referer') detectedReferer = rawVal;

    if (SENSITIVE_HEADERS.has(normalizedName)) {
      redactedHeadersCount++;
      redactedBytesTotal += Buffer.byteLength(rawVal, 'utf8');
      headers.push({
        name,
        normalizedName,
        value: `[REDACTADO POR PRIVACIDAD ÉTICA — ${Buffer.byteLength(rawVal, 'utf8')} bytes descartados]`,
        redacted: true,
        category
      });
    } else {
      const ipSafe = redactInlineIps(rawVal);
      inlineIpsRedacted += ipSafe.ipRedactedCount;
      headers.push({
        name,
        normalizedName,
        value: ipSafe.sanitized,
        redacted: ipSafe.ipRedactedCount > 0,
        category
      });
    }
  }

  const hostReport = detectedHost ? await inspectHostIntegrity(detectedHost) : null;

  // Ephemeral structural fingerprint (SHA-256 over header NAMES only, never secret values)
  const structuralDigest = crypto
    .createHash('sha256')
    .update(headers.map(h => h.normalizedName).sort().join('|'))
    .digest('hex')
    .slice(0, 16);

  return {
    mirrorMode: 'ZERO_RETENTION_EPHEMERAL' as const,
    persistedToDiskOrDb: false,
    structuralDigestSha256: structuralDigest,
    requestLine,
    method,
    path,
    httpVersion,
    totalHeadersParsed: headers.length,
    redactedHeadersCount,
    redactedBytesTotal,
    inlineIpsRedacted,
    hostReport,
    externalRefererDetected: Boolean(detectedReferer && !/localhost|127\.0\.0\.1/i.test(detectedReferer)),
    headers,
    analyzedAt: new Date().toISOString()
  };
}

// Probe strictly 127.0.0.1 and hardcoded allowlisted dev ports (zero SSRF risk)
function probeSingleLoopbackPort(port: number): Promise<{ status: 'LISTENING' | 'CLOSED' | 'TIMEOUT'; latencyMs: number }> {
  return new Promise(resolve => {
    const t0 = Date.now();
    const socket = new net.Socket();
    let settled = false;

    const finish = (status: 'LISTENING' | 'CLOSED' | 'TIMEOUT') => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve({ status, latencyMs: Date.now() - t0 });
    };

    socket.setTimeout(250);
    socket.once('connect', () => finish('LISTENING'));
    socket.once('timeout', () => finish('TIMEOUT'));
    socket.once('error', () => finish('CLOSED'));
    socket.connect(port, '127.0.0.1');
  });
}

export async function probeLocalDevPorts() {
  const results = await Promise.all(
    ALLOWLISTED_DEV_PORTS.map(async entry => {
      const probe = await probeSingleLoopbackPort(entry.port);
      return {
        host: '127.0.0.1',
        port: entry.port,
        service: entry.service,
        status: probe.status,
        latencyMs: probe.latencyMs
      };
    })
  );

  return {
    bindTarget: '127.0.0.1 (solo loopback local)',
    checkedAt: new Date().toISOString(),
    ports: results
  };
}

export function getLocalStackConfigBundle() {
  const dockerCompose = `services:
  nginx:
    image: nginx:1.27-alpine
    container_name: luminax-localhost-nginx
    ports:
      - "127.0.0.1:8080:80"
    volumes:
      - ./nginx.conf:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      - web
      - api
    restart: unless-stopped

  web:
    image: node:22-alpine
    working_dir: /app
    command: sh -c "npm install && npm run dev -- --hostname 0.0.0.0 --port 3000"
    ports:
      - "127.0.0.1:3000:3000"
    volumes:
      - ./web:/app
    environment:
      - NODE_ENV=development

  api:
    image: node:22-alpine
    working_dir: /app
    command: sh -c "npm install && node server.js"
    environment:
      - PORT=4000
      - REDIS_URL=redis://redis:6379
      - PRIVACY_MIRROR_NO_LOG=true
    depends_on:
      - redis

  redis:
    image: redis:7-alpine
    container_name: luminax-ephemeral-redis
    command: redis-server --save "" --appendonly no --maxmemory 128mb --maxmemory-policy allkeys-lru
`;

  const nginxConf = `server {
    listen 80;
    server_name localhost 127.0.0.1;

    # Privacidad ética: no registrar cookies ni cadenas de consulta sensibles
    access_log off;

    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header Referrer-Policy "no-referrer" always;

    location /api/ {
        proxy_pass http://api:4000/api/;
        proxy_set_header Host localhost;
        proxy_set_header Cookie "";
        proxy_set_header X-Real-IP "";
    }

    location / {
        proxy_pass http://web:3000/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host localhost;
    }
}
`;

  const diagnosticCommands = `# Verificar resolución local de localhost (debe responder 127.0.0.1 o ::1)
node -e "require('dns').lookup('localhost', {all:true}, console.log)"

# Comprobar qué proceso escucha en 3000, 8080 o 1947 (Linux/macOS)
ss -ltnp | grep -E ':(3000|8080|1947)\\b' || lsof -nP -iTCP:3000,8080,1947 -sTCP:LISTEN

# En Windows (PowerShell)
Get-NetTCPConnection -State Listen -LocalPort 3000,8080,1947 -ErrorAction SilentlyContinue

# Levantar el entorno estructurado
docker compose up -d
`;

  return {
    stackNote:
      'Plantillas listas para ejecutar en tu máquina local con Docker, Nginx y Redis sin persistencia (--save "" --appendonly no). En este entorno hospedado solo corre el servidor principal en el puerto 3000.',
    dockerCompose,
    nginxConf,
    diagnosticCommands
  };
}
