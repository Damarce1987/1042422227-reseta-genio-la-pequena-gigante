import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

export type AlgorithmCategory =
  | 'CRYPTO_SECURITY'
  | 'SIGNAL_FREQUENCY'
  | 'ZERO_TRUST_NETWORK'
  | 'BIO_QUANTUM_AI'
  | 'SPATIAL_GEODETIC'
  | 'FINTECH_LEDGER'
  | 'CLOUD_PERSISTENCE';

export type AlgorithmCriticality = 'CRITICAL' | 'HIGH' | 'STANDARD';

export interface ScannedAlgorithmItem {
  id: string;
  algorithmName: string;
  componentName: string;
  filePath: string;
  category: AlgorithmCategory;
  criticality: AlgorithmCriticality;
  lineCount: number;
  codeSha256: string;
  primitives: string[];
  runtimeLayer: 'FRONTEND_REACT' | 'BACKEND_EXPRESS' | 'SHARED_SDK';
}

export interface AlgorithmInventoryReport {
  scannedAt: string;
  scanDurationMs: number;
  cached: boolean;
  totalModules: number;
  totalLinesOfCode: number;
  categoryCounts: Record<AlgorithmCategory, number>;
  criticalityCounts: Record<AlgorithmCriticality, number>;
  items: ScannedAlgorithmItem[];
}

const PRIMITIVE_PATTERNS: Array<{ label: string; regex: RegExp; category: AlgorithmCategory; weight: number }> = [
  { label: 'AES-256-GCM Cipher', regex: /aes-256-gcm|createCipheriv/i, category: 'CRYPTO_SECURITY', weight: 10 },
  { label: 'SHA-256 Digest', regex: /sha256|sha-256|createHash\(['"]sha256/i, category: 'CRYPTO_SECURITY', weight: 6 },
  { label: 'Zero-Knowledge Proof (ZKP)', regex: /\bzkp\b|zero-knowledge|zk-snark|zkVerified/i, category: 'CRYPTO_SECURITY', weight: 9 },
  { label: 'Merkle Tree Integrity', regex: /merkle/i, category: 'CRYPTO_SECURITY', weight: 7 },
  { label: 'WebPush VAPID (RFC 8292)', regex: /vapid|webpush|web-push/i, category: 'CRYPTO_SECURITY', weight: 8 },
  { label: 'Ed25519 / HSM Signing', regex: /ed25519|\bhsm\b|pkcs/i, category: 'CRYPTO_SECURITY', weight: 9 },
  { label: 'Moving Average (D3)', regex: /applyMovingAverage|movingAverage|moving average/i, category: 'SIGNAL_FREQUENCY', weight: 10 },
  { label: '432 Hz Frequency Filter', regex: /432|frequencyHz|filterSensitivity|resonance/i, category: 'SIGNAL_FREQUENCY', weight: 8 },
  { label: 'Schumann / Telemetry Signal', regex: /schumann|doppler|spectral|fourier|\bfft\b/i, category: 'SIGNAL_FREQUENCY', weight: 7 },
  { label: 'D3.js Curve & Scale', regex: /\bd3\b|scaleLinear|d3\.line/i, category: 'SIGNAL_FREQUENCY', weight: 6 },
  { label: 'SPIFFE / SPIRE mTLS', regex: /spiffe|spire|mtls/i, category: 'ZERO_TRUST_NETWORK', weight: 10 },
  { label: 'Cilium eBPF Mesh', regex: /cilium|ebpf|wireguard/i, category: 'ZERO_TRUST_NETWORK', weight: 10 },
  { label: 'Circuit Breaker & RateGuard', regex: /circuitBreaker|circuit breaker|rate.?limit/i, category: 'ZERO_TRUST_NETWORK', weight: 8 },
  { label: 'Zero-Trust ABAC Rules', regex: /zero-trust|isVerifiedUser|handleFirestoreError/i, category: 'ZERO_TRUST_NETWORK', weight: 8 },
  { label: 'BioLLM Inference Engine', regex: /biollm|anti.?hallucination|oracle/i, category: 'BIO_QUANTUM_AI', weight: 9 },
  { label: 'Quantum Decoherence Model', regex: /quantum|qubit|decoherence/i, category: 'BIO_QUANTUM_AI', weight: 8 },
  { label: 'Gemini Neural Synthesis', regex: /GoogleGenAI|generateContent|gemini-/i, category: 'BIO_QUANTUM_AI', weight: 8 },
  { label: 'PostGIS Spatial Analytics', regex: /postgis|spatial|geodes|geophysical/i, category: 'SPATIAL_GEODETIC', weight: 9 },
  { label: 'Three.js / WebGL Shader', regex: /three|webgl|webgpu|shader/i, category: 'SPATIAL_GEODETIC', weight: 8 },
  { label: 'CRDT / Ledger Consensus', regex: /crdt|lww|solvency|arbitrage|ledger/i, category: 'FINTECH_LEDGER', weight: 8 },
  { label: 'Solana / RWA Tokenization', regex: /solana|raydium|tokeniz|\brwa\b/i, category: 'FINTECH_LEDGER', weight: 8 },
  { label: 'Cloud Firestore onSnapshot', regex: /onSnapshot|getFirestore|serverTimestamp/i, category: 'CLOUD_PERSISTENCE', weight: 9 },
  { label: 'Google Cloud Storage Vault', regex: /@google-cloud\/storage|csek|gcsUri/i, category: 'CLOUD_PERSISTENCE', weight: 9 },
  { label: 'TimescaleDB WAL Checkpoint', regex: /timescale|walSequence|hypertable/i, category: 'CLOUD_PERSISTENCE', weight: 8 },
  { label: 'WebSocket Full-Duplex Bus', regex: /WebSocketServer|new WebSocket/i, category: 'CLOUD_PERSISTENCE', weight: 7 }
];

const SCAN_CACHE_TTL_MS = 15000;
let cachedReport: AlgorithmInventoryReport | null = null;
let cachedAtMs = 0;

function toReadableAlgorithmName(componentName: string, primitives: string[]): string {
  const spaced = componentName
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .trim();

  if (primitives.length > 0) {
    return `${spaced} · ${primitives[0]}`;
  }
  return `${spaced} Engine`;
}

function makeFirestoreSafeId(filePath: string): string {
  const clean = filePath
    .replace(/\.(tsx|ts)$/, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `alg-${clean}`.slice(0, 120);
}

function collectFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectFiles(full));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

export function scanCodebaseAlgorithms(forceRefresh = false): AlgorithmInventoryReport {
  const nowMs = Date.now();
  if (!forceRefresh && cachedReport && nowMs - cachedAtMs < SCAN_CACHE_TTL_MS) {
    return {
      ...cachedReport,
      cached: true
    };
  }

  const startedAt = performance.now();
  const rootDir = process.cwd();
  const candidateFiles = [
    ...collectFiles(path.join(rootDir, 'src', 'components')),
    ...collectFiles(path.join(rootDir, 'src', 'server')),
    ...collectFiles(path.join(rootDir, 'src', 'lib')),
    path.join(rootDir, 'src', 'App.tsx'),
    path.join(rootDir, 'server.ts')
  ].filter((f) => fs.existsSync(f));

  const items: ScannedAlgorithmItem[] = [];
  const categoryCounts: Record<AlgorithmCategory, number> = {
    CRYPTO_SECURITY: 0,
    SIGNAL_FREQUENCY: 0,
    ZERO_TRUST_NETWORK: 0,
    BIO_QUANTUM_AI: 0,
    SPATIAL_GEODETIC: 0,
    FINTECH_LEDGER: 0,
    CLOUD_PERSISTENCE: 0
  };
  const criticalityCounts: Record<AlgorithmCriticality, number> = {
    CRITICAL: 0,
    HIGH: 0,
    STANDARD: 0
  };
  let totalLinesOfCode = 0;

  for (const absPath of candidateFiles) {
    const relPath = path.relative(rootDir, absPath).replace(/\\/g, '/');
    const content = fs.readFileSync(absPath, 'utf-8');
    const lineCount = content.split('\n').length;
    totalLinesOfCode += lineCount;

    const codeSha256 = crypto.createHash('sha256').update(content, 'utf-8').digest('hex');

    const exportMatches = [
      ...content.matchAll(
        /export\s+(?:default\s+)?(?:async\s+)?(?:const|function|class)\s+([A-Za-z0-9_]+)/g
      )
    ].map((m) => m[1]);

    const baseName = path.basename(absPath, path.extname(absPath));
    const componentName = (exportMatches[0] || baseName).slice(0, 120);

    const matchedPrimitives: Array<{ label: string; category: AlgorithmCategory; weight: number }> = [];
    for (const pat of PRIMITIVE_PATTERNS) {
      if (pat.regex.test(content)) {
        matchedPrimitives.push({
          label: pat.label,
          category: pat.category,
          weight: pat.weight
        });
      }
    }

    matchedPrimitives.sort((a, b) => b.weight - a.weight);
    const topCategory: AlgorithmCategory =
      matchedPrimitives[0]?.category ||
      (relPath.startsWith('src/server') || relPath === 'server.ts'
        ? 'CLOUD_PERSISTENCE'
        : 'SIGNAL_FREQUENCY');

    const primitiveLabels = matchedPrimitives.slice(0, 6).map((p) => p.label);
    if (primitiveLabels.length === 0) {
      primitiveLabels.push('Modular State Orchestration');
    }

    const isCritical =
      topCategory === 'CRYPTO_SECURITY' ||
      topCategory === 'ZERO_TRUST_NETWORK' ||
      relPath === 'server.ts' ||
      relPath.startsWith('src/server/') ||
      relPath === 'src/lib/firebase.ts';

    const criticality: AlgorithmCriticality = isCritical
      ? 'CRITICAL'
      : topCategory === 'BIO_QUANTUM_AI' ||
        topCategory === 'CLOUD_PERSISTENCE' ||
        topCategory === 'FINTECH_LEDGER'
      ? 'HIGH'
      : 'STANDARD';

    const runtimeLayer: ScannedAlgorithmItem['runtimeLayer'] =
      relPath.startsWith('src/server/') || relPath === 'server.ts'
        ? 'BACKEND_EXPRESS'
        : relPath.startsWith('src/lib/')
        ? 'SHARED_SDK'
        : 'FRONTEND_REACT';

    categoryCounts[topCategory] += 1;
    criticalityCounts[criticality] += 1;

    items.push({
      id: makeFirestoreSafeId(relPath),
      algorithmName: toReadableAlgorithmName(componentName, primitiveLabels).slice(0, 160),
      componentName,
      filePath: relPath.slice(0, 200),
      category: topCategory,
      criticality,
      lineCount,
      codeSha256,
      primitives: primitiveLabels,
      runtimeLayer
    });
  }

  // Sort: CRITICAL + Backend/Shared first, then alphabetically
  const critRank: Record<AlgorithmCriticality, number> = {
    CRITICAL: 0,
    HIGH: 1,
    STANDARD: 2
  };
  items.sort((a, b) => {
    if (critRank[a.criticality] !== critRank[b.criticality]) {
      return critRank[a.criticality] - critRank[b.criticality];
    }
    return a.componentName.localeCompare(b.componentName);
  });

  const report: AlgorithmInventoryReport = {
    scannedAt: new Date().toISOString(),
    scanDurationMs: Number((performance.now() - startedAt).toFixed(2)),
    cached: false,
    totalModules: items.length,
    totalLinesOfCode,
    categoryCounts,
    criticalityCounts,
    items
  };

  cachedReport = report;
  cachedAtMs = nowMs;
  return report;
}
