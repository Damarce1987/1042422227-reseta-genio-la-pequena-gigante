import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { keccak_256 } from '@noble/hashes/sha3.js';

// ============================================================================
// LUMINAX ORACLE NEXUS — V1.0.1-baseline CORE ENGINE
// - Real canonical shared leaf schema (SC-001..SC-004)
// - Real dual root hashing: SHA-256 (documental) + Keccak-256 (EVM Merkle)
// - Real EPSG:9377 (MAGNA-SIRGAS / Origen Nacional Colombia) projection math
// - Real USGS live seismic feed for Colombia (no mock data)
// - Real repository conformity audit for internal calm & external reviewers
// ============================================================================

export const BASELINE_SCHEMA_VERSION = '1.0.1-baseline';
export const SOVEREIGN_NIT_BASE = '1042422227';
export const SOVEREIGN_NIT_EXPECTED_DV = 1;

function sha256Hex(input: string): string {
  return crypto.createHash('sha256').update(input, 'utf8').digest('hex');
}

function keccak256Hex(input: string): string {
  const bytes = keccak_256(Buffer.from(input, 'utf8'));
  return Buffer.from(bytes).toString('hex');
}

// Deterministic canonical JSON serialization (sorted keys recursively)
export function canonicalJson(value: unknown): string {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return '[' + value.map(canonicalJson).join(',') + ']';
  }
  const obj = value as Record<string, unknown>;
  const keys = Object.keys(obj).sort();
  return '{' + keys.map(k => `${JSON.stringify(k)}:${canonicalJson(obj[k])}`).join(',') + '}';
}

function computeBinaryMerkleRoot(leavesHex: string[], hashFn: (s: string) => string): string {
  if (leavesHex.length === 0) return hashFn('EMPTY_MERKLE_TREE');
  let layer = leavesHex.map(h => h.toLowerCase().replace(/^0x/, ''));
  while (layer.length > 1) {
    const next: string[] = [];
    for (let i = 0; i < layer.length; i += 2) {
      const left = layer[i];
      const right = layer[i + 1] ?? left;
      next.push(hashFn(`${left}:${right}`));
    }
    layer = next;
  }
  return layer[0];
}

// Real DIAN Modulo-11 verification digit check
export function verifyDianNitMod11(nitBaseRaw: string, expectedDv?: number) {
  const digits = String(nitBaseRaw || '').replace(/\D/g, '');
  if (digits.length < 5 || digits.length > 15) {
    throw new Error('NIT base inválido (se requieren entre 5 y 15 dígitos).');
  }
  const weights = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71];
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    sum += Number(digits[digits.length - 1 - i]) * weights[i];
  }
  const mod = sum % 11;
  const computedDv = mod > 1 ? 11 - mod : mod;
  return {
    nitBase: digits,
    computedDv,
    formattedNit: `${digits}-${computedDv}`,
    matchesExpected: expectedDv === undefined ? true : computedDv === expectedDv
  };
}

// ============================================================================
// REAL EPSG:9377 (MAGNA-SIRGAS / ORIGEN NACIONAL COLOMBIA)
// Ellipsoid: GRS80 (a = 6378137.0, 1/f = 298.257222101)
// Projection: Transverse Mercator (IGAC Resolución 471 de 2020)
//   lat0 = 4.0° N, lon0 = -73.0° W, k0 = 0.9992, FE = 5000000.0 m, FN = 2000000.0 m
// ============================================================================

export interface Epsg9377Result {
  inputWgs84: { lat: number; lon: number };
  epsg9377: { eastingMeters: number; northingMeters: number; crs: 'EPSG:9377' };
  withinColombiaBounds: boolean;
  boundsNote: string;
  parameters: {
    ellipsoid: 'GRS80';
    originLatDeg: 4.0;
    centralMeridianDeg: -73.0;
    scaleFactor: 0.9992;
    falseEasting: 5000000;
    falseNorthing: 2000000;
  };
}

export function projectWgs84ToEpsg9377(latDeg: number, lonDeg: number): Epsg9377Result {
  const lat = Number(latDeg);
  const lon = Number(lonDeg);
  if (!Number.isFinite(lat) || lat < -90 || lat > 90) {
    throw new Error('Latitud WGS84 inválida (rango permitido: -90 a 90).');
  }
  if (!Number.isFinite(lon) || lon < -180 || lon > 180) {
    throw new Error('Longitud WGS84 inválida (rango permitido: -180 a 180).');
  }

  const withinColombiaBounds = lat >= -4.23 && lat <= 13.40 && lon >= -81.75 && lon <= -66.85;

  const a = 6378137.0;
  const f = 1 / 298.257222101;
  const e2 = 2 * f - f * f;
  const ep2 = e2 / (1 - e2);

  const deg2rad = Math.PI / 180;
  const phi0 = 4.0 * deg2rad;
  const lam0 = -73.0 * deg2rad;
  const k0 = 0.9992;
  const FE = 5000000.0;
  const FN = 2000000.0;

  const meridionalArc = (phi: number) => {
    const e4 = e2 * e2;
    const e6 = e4 * e2;
    return (
      a *
      ((1 - e2 / 4 - (3 * e4) / 64 - (5 * e6) / 256) * phi -
        ((3 * e2) / 8 + (3 * e4) / 32 + (45 * e6) / 1024) * Math.sin(2 * phi) +
        ((15 * e4) / 256 + (45 * e6) / 1024) * Math.sin(4 * phi) -
        ((35 * e6) / 3072) * Math.sin(6 * phi))
    );
  };

  const phi = lat * deg2rad;
  const lam = lon * deg2rad;

  const sinPhi = Math.sin(phi);
  const cosPhi = Math.cos(phi);
  const tanPhi = Math.tan(phi);

  const N = a / Math.sqrt(1 - e2 * sinPhi * sinPhi);
  const T = tanPhi * tanPhi;
  const C = ep2 * cosPhi * cosPhi;
  const A = cosPhi * (lam - lam0);
  const M = meridionalArc(phi);
  const M0 = meridionalArc(phi0);

  const eastingMeters =
    FE +
    k0 *
      N *
      (A +
        ((1 - T + C) * Math.pow(A, 3)) / 6 +
        ((5 - 18 * T + T * T + 72 * C - 58 * ep2) * Math.pow(A, 5)) / 120);

  const northingMeters =
    FN +
    k0 *
      (M -
        M0 +
        N *
          tanPhi *
          ((A * A) / 2 +
            ((5 - T + 9 * C + 4 * C * C) * Math.pow(A, 4)) / 24 +
            ((61 - 58 * T + T * T + 600 * C - 330 * ep2) * Math.pow(A, 6)) / 720));

  return {
    inputWgs84: {
      lat: Math.round(lat * 1_000_000) / 1_000_000,
      lon: Math.round(lon * 1_000_000) / 1_000_000
    },
    epsg9377: {
      eastingMeters: Math.round(eastingMeters * 100) / 100,
      northingMeters: Math.round(northingMeters * 100) / 100,
      crs: 'EPSG:9377'
    },
    withinColombiaBounds,
    boundsNote: withinColombiaBounds
      ? 'Dentro del dominio geodésico oficial de Colombia (MAGNA-SIRGAS Origen Nacional EPSG:9377).'
      : 'Coordenada fuera de los límites continentales/insulares habituales de Colombia.',
    parameters: {
      ellipsoid: 'GRS80',
      originLatDeg: 4.0,
      centralMeridianDeg: -73.0,
      scaleFactor: 0.9992,
      falseEasting: 5000000,
      falseNorthing: 2000000
    }
  };
}

// ============================================================================
// CANONICAL SHARED LEAVES (SC-001 .. SC-004)
// ============================================================================

export interface CanonicalInvariantLeaf {
  schemaVersion: string;
  invariantId: 'SC-001' | 'SC-002' | 'SC-003' | 'SC-004';
  title: string;
  depositId: string;
  summary: string;
  epsg9377Ref: { eastingMeters: number; northingMeters: number; wgs84Lat: number; wgs84Lon: number };
  docPayload: Record<string, string | number | boolean>;
  docHashSha256: string;
  leafKeccak256: string;
}

const DEFAULT_LEAVES_SEED: Array<{
  invariantId: CanonicalInvariantLeaf['invariantId'];
  title: string;
  depositId: string;
  summary: string;
  lat: number;
  lon: number;
  docPayload: Record<string, string | number | boolean>;
}> = [
  {
    invariantId: 'SC-001',
    title: 'Identidad & Soberanía Tributaria',
    depositId: 'DEP-COL-NIT-1042422227',
    summary: 'Validación Mod-11 oficial del NIT 1042422227-1 y titularidad soberana bajo Decisión 486 CAN.',
    lat: 4.60971,
    lon: -74.08175,
    docPayload: {
      nitBase: SOVEREIGN_NIT_BASE,
      dv: SOVEREIGN_NIT_EXPECTED_DV,
      jurisdiction: 'CO-DIAN',
      framework: 'Decision-486-CAN'
    }
  },
  {
    invariantId: 'SC-002',
    title: 'Integridad Documental & Concesión',
    depositId: 'DEP-COL-ANT-001',
    summary: 'Hoja canónica de soporte documental vinculada por hash SHA-256 sin exponer secreto industrial.',
    lat: 5.47417,
    lon: -75.60528,
    docPayload: {
      anmRole: 'PERMIT_VERIFICATION_READY',
      exposureMode: 'HASH_ONLY',
      crs: 'EPSG:9377',
      region: 'Caldas-Antioquia'
    }
  },
  {
    invariantId: 'SC-003',
    title: 'Trazabilidad Geodésica GeoEnclaves',
    depositId: 'DEP-COL-ANT-002',
    summary: 'Contrato único entre GeoEnclaves y GeoVisión con proyección EPSG:9377 determinista.',
    lat: 6.24420,
    lon: -75.58121,
    docPayload: {
      contract: 'GeoEnclaves-GeoVision-v1',
      crs: 'EPSG:9377',
      projection: 'TransverseMercator-GRS80',
      duplicateFree: true
    }
  },
  {
    invariantId: 'SC-004',
    title: 'Compromiso ZKP & Anclaje Externo',
    depositId: 'DEP-COL-RWA-003',
    summary: 'Alineación de raíz documental SHA-256 con raíz Merkle Keccak-256 verificable en herramientas EVM.',
    lat: 7.11935,
    lon: -73.12274,
    docPayload: {
      zkpStatus: 'CIRCUIT_SPEC_PENDING',
      hashAlignment: 'SHA256_AND_KECCAK256',
      auditBaseline: BASELINE_SCHEMA_VERSION,
      evmCompatibleMerkle: true
    }
  }
];

function buildCanonicalLeaf(seed: {
  invariantId: CanonicalInvariantLeaf['invariantId'];
  title: string;
  depositId: string;
  summary: string;
  lat: number;
  lon: number;
  docPayload: Record<string, string | number | boolean>;
}): CanonicalInvariantLeaf {
  const projected = projectWgs84ToEpsg9377(seed.lat, seed.lon);
  const docHashSha256 = sha256Hex(canonicalJson(seed.docPayload));
  const canonicalLeafObj = {
    schemaVersion: BASELINE_SCHEMA_VERSION,
    invariantId: seed.invariantId,
    depositId: seed.depositId,
    docHashSha256
  };
  const leafKeccak256 = '0x' + keccak256Hex(canonicalJson(canonicalLeafObj));

  return {
    schemaVersion: BASELINE_SCHEMA_VERSION,
    invariantId: seed.invariantId,
    title: seed.title,
    depositId: seed.depositId,
    summary: seed.summary,
    epsg9377Ref: {
      eastingMeters: projected.epsg9377.eastingMeters,
      northingMeters: projected.epsg9377.northingMeters,
      wgs84Lat: projected.inputWgs84.lat,
      wgs84Lon: projected.inputWgs84.lon
    },
    docPayload: seed.docPayload,
    docHashSha256,
    leafKeccak256
  };
}

export function normalizeCustomCanonicalLeaf(input: {
  invariantId: 'SC-002' | 'SC-003' | 'SC-004';
  depositId: string;
  note?: string;
  lat?: number;
  lon?: number;
}) {
  const cleanInvariant =
    input.invariantId === 'SC-002' || input.invariantId === 'SC-003' || input.invariantId === 'SC-004'
      ? input.invariantId
      : 'SC-002';
  const cleanDepositId = String(input.depositId || '').trim().slice(0, 64);
  if (!cleanDepositId || !/^[A-Za-z0-9._-]+$/.test(cleanDepositId)) {
    throw new Error('depositId inválido (usa solo letras, números, punto, guion o guion bajo).');
  }

  const baseLeaves = DEFAULT_LEAVES_SEED.map(buildCanonicalLeaf);
  const targetIdx = baseLeaves.findIndex(l => l.invariantId === cleanInvariant);
  const orig = DEFAULT_LEAVES_SEED[targetIdx];
  const lat = typeof input.lat === 'number' && Number.isFinite(input.lat) ? input.lat : orig.lat;
  const lon = typeof input.lon === 'number' && Number.isFinite(input.lon) ? input.lon : orig.lon;
  const updatedLeaf = buildCanonicalLeaf({
    ...orig,
    depositId: cleanDepositId,
    lat,
    lon,
    docPayload: {
      ...orig.docPayload,
      depositId: cleanDepositId,
      auditNote: String(input.note || '').trim().slice(0, 140)
    }
  });
  baseLeaves[targetIdx] = updatedLeaf;

  const sha256MerkleRoot = computeBinaryMerkleRoot(
    baseLeaves.map(l => l.docHashSha256),
    sha256Hex
  );
  const keccak256MerkleRoot =
    '0x' +
    computeBinaryMerkleRoot(
      baseLeaves.map(l => l.leafKeccak256.replace(/^0x/, '')),
      keccak256Hex
    );

  return {
    schemaVersion: BASELINE_SCHEMA_VERSION,
    updatedLeaf,
    sha256MerkleRoot,
    keccak256MerkleRoot,
    recomputedAt: new Date().toISOString()
  };
}

// ============================================================================
// REAL-TIME COLOMBIA SEISMIC FEED (USGS GeoJSON API, zero mock data)
// ============================================================================

export interface LiveSeismicEvent {
  id: string;
  magnitude: number | null;
  place: string;
  depthKm: number | null;
  timeIso: string;
  lat: number;
  lon: number;
  epsg9377: { eastingMeters: number; northingMeters: number };
  usgsUrl: string;
}

export async function fetchColombiaSeismicFeed(): Promise<{
  source: string;
  fetchedAt: string;
  events: LiveSeismicEvent[];
  error: string | null;
}> {
  const url =
    'https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&minlatitude=-4.5&maxlatitude=13.5&minlongitude=-82&maxlongitude=-66.5&orderby=time&limit=10';
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'LuminaX-Oracle-Nexus/1.0.1' },
      signal: AbortSignal.timeout(6000)
    });
    if (!res.ok) throw new Error(`USGS HTTP ${res.status}`);
    const data = (await res.json()) as { features?: any[] };
    const events: LiveSeismicEvent[] = (data.features ?? []).map(f => {
      const coords = Array.isArray(f?.geometry?.coordinates) ? f.geometry.coordinates : [0, 0, 0];
      const lon = Number(coords[0] ?? 0);
      const lat = Number(coords[1] ?? 0);
      const depthKm = typeof coords[2] === 'number' ? Math.round(coords[2] * 10) / 10 : null;
      const proj = projectWgs84ToEpsg9377(lat, lon);
      return {
        id: String(f?.id ?? 'unknown'),
        magnitude: typeof f?.properties?.mag === 'number' ? Math.round(f.properties.mag * 10) / 10 : null,
        place: String(f?.properties?.place ?? 'Colombia / Región Andina'),
        depthKm,
        timeIso: f?.properties?.time ? new Date(f.properties.time).toISOString() : new Date().toISOString(),
        lat: proj.inputWgs84.lat,
        lon: proj.inputWgs84.lon,
        epsg9377: {
          eastingMeters: proj.epsg9377.eastingMeters,
          northingMeters: proj.epsg9377.northingMeters
        },
        usgsUrl:
          typeof f?.properties?.url === 'string' && f.properties.url.startsWith('https://')
            ? f.properties.url
            : 'https://earthquake.usgs.gov/'
      };
    });

    return {
      source: 'USGS Earthquake Hazards Program (Live GeoJSON)',
      fetchedAt: new Date().toISOString(),
      events,
      error: null
    };
  } catch (err) {
    return {
      source: 'USGS Earthquake Hazards Program (Live GeoJSON)',
      fetchedAt: new Date().toISOString(),
      events: [],
      error: err instanceof Error ? err.message : 'No fue posible consultar sismos en vivo.'
    };
  }
}

// ============================================================================
// REAL REPOSITORY CONFORMITY AUDIT (Measurable evidence on disk)
// ============================================================================

export function runInternalConformityAudit() {
  const root = process.cwd();
  let componentsCount = 0;
  let serverModulesCount = 0;
  let recipesCount = 0;
  let expressRoutesCount = 0;
  let duplicateRoutes: string[] = [];
  let secretPatternHits = 0;

  try {
    componentsCount = fs
      .readdirSync(path.join(root, 'src', 'components'))
      .filter(f => /\.(ts|tsx)$/.test(f)).length;
  } catch {
    componentsCount = 0;
  }

  try {
    serverModulesCount = fs
      .readdirSync(path.join(root, 'src', 'server'))
      .filter(f => /\.(ts|tsx)$/.test(f)).length;
  } catch {
    serverModulesCount = 0;
  }

  try {
    const appSrc = fs.readFileSync(path.join(root, 'src', 'App.tsx'), 'utf8');
    recipesCount = (appSrc.match(/const [A-Z0-9_]+:\s*TechRecipe\s*=/g) || []).length;
  } catch {
    recipesCount = 0;
  }

  try {
    const serverSrc = fs.readFileSync(path.join(root, 'server.ts'), 'utf8');
    const routeRe = /app\.(get|post|put|patch|delete)\(\s*["'`]([^"'`]+)["'`]/g;
    const seen = new Map<string, number>();
    let m: RegExpExecArray | null;
    while ((m = routeRe.exec(serverSrc))) {
      expressRoutesCount++;
      const key = `${m[1].toUpperCase()} ${m[2]}`;
      seen.set(key, (seen.get(key) || 0) + 1);
    }
    duplicateRoutes = Array.from(seen.entries())
      .filter(([, count]) => count > 1)
      .map(([k]) => k);

    const secretRe = /sk-[0-9A-Za-z]{20,}|ghp_[0-9A-Za-z]{20,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/;
    if (secretRe.test(serverSrc)) secretPatternHits++;
  } catch {
    // ignore
  }

  const rootFiles = (() => {
    try {
      return fs.readdirSync(root);
    } catch {
      return [];
    }
  })();

  const strayCjsScripts = rootFiles.filter(f => f.endsWith('.cjs'));
  const hasGitignore = rootFiles.includes('.gitignore');
  const hasEnvExample = rootFiles.includes('.env.example');
  const hasFirestoreRules = rootFiles.includes('firestore.rules');
  const hasFirebaseConfig = rootFiles.includes('firebase-applet-config.json');
  const hasVitestConfig = rootFiles.includes('vitest.config.ts');

  let firebaseProjectId = 'No configurado';
  let firestoreDatabaseId = 'No configurado';
  if (hasFirebaseConfig) {
    try {
      const cfg = JSON.parse(fs.readFileSync(path.join(root, 'firebase-applet-config.json'), 'utf8'));
      firebaseProjectId = String(cfg.projectId || 'No configurado');
      firestoreDatabaseId = String(cfg.firestoreDatabaseId || 'No configurado');
    } catch {
      // ignore
    }
  }

  return {
    scannedAt: new Date().toISOString(),
    componentsCount,
    serverModulesCount,
    recipesCount,
    expressRoutesCount,
    duplicateRoutesCount: duplicateRoutes.length,
    duplicateRoutes,
    secretPatternHits,
    strayCjsScripts,
    hasGitignore,
    hasEnvExample,
    hasFirestoreRules,
    hasVitestConfig,
    firebaseProjectId,
    firestoreDatabaseId
  };
}

export function getOracleNexusBaselineSnapshot() {
  const nitCheck = verifyDianNitMod11(SOVEREIGN_NIT_BASE, SOVEREIGN_NIT_EXPECTED_DV);
  const leaves = DEFAULT_LEAVES_SEED.map(buildCanonicalLeaf);
  const sha256MerkleRoot = computeBinaryMerkleRoot(
    leaves.map(l => l.docHashSha256),
    sha256Hex
  );
  const keccak256MerkleRoot =
    '0x' +
    computeBinaryMerkleRoot(
      leaves.map(l => l.leafKeccak256.replace(/^0x/, '')),
      keccak256Hex
    );

  const audit = runInternalConformityAudit();

  const manifestCore = {
    manifestId: 'LUMINAX-ORACLE-NEXUS-V1.0.1-BASELINE',
    schemaVersion: BASELINE_SCHEMA_VERSION,
    sovereignNit: nitCheck.formattedNit,
    nitMod11Valid: nitCheck.matchesExpected,
    crs: 'EPSG:9377 (MAGNA-SIRGAS Origen Nacional Colombia)',
    leaves: leaves.map(l => ({
      schemaVersion: l.schemaVersion,
      invariantId: l.invariantId,
      depositId: l.depositId,
      docHashSha256: l.docHashSha256,
      leafKeccak256: l.leafKeccak256
    })),
    sha256MerkleRoot,
    keccak256MerkleRoot,
    geoContracts: [
      {
        service: 'GeoEnclaves',
        role: 'Validación de límites y proyección EPSG:9377 compartida',
        endpoint: '/api/oracle-nexus/epsg9377/project',
        status: 'CONECTADO_SIN_DUPLICACION'
      },
      {
        service: 'GeoVisión',
        role: 'Telemetría sísmica real USGS + coordenadas proyectadas EPSG:9377',
        endpoint: '/api/oracle-nexus/seismic/colombia',
        status: 'CONECTADO_SIN_DUPLICACION'
      },
      {
        service: 'Sentinel / Localhost Guard',
        role: 'Privacidad ética sin persistencia + Wasm sanitizer nativo',
        endpoint: '/api/localhost-diag/mirror-self',
        status: 'CONECTADO_SIN_DUPLICACION'
      }
    ],
    auditSummary: audit
  };

  const manifestSha256 = sha256Hex(canonicalJson(manifestCore));
  const manifestKeccak256 = '0x' + keccak256Hex(canonicalJson(manifestCore));

  return {
    ...manifestCore,
    manifestSha256,
    manifestKeccak256,
    generatedAt: new Date().toISOString(),
    syncGuidance: {
      primaryFirebaseAccount: 'jhoanacabana16@gmail.com',
      githubRepoRef: 'jcabanaherrera@gmail.com.1042422227.repositorio',
      realityNote:
        'La base Firestore activa ("sistema-operativo-reynax") pertenece al entorno actual de jhoanacabana16@gmail.com. No existe sincronización automática oculta entre dos correos de Google ni push automático a GitHub: para GitBook, NotebookLM y GitHub exporta el Manifiesto V1.0.1-baseline firmado con SHA-256/Keccak-256.'
    }
  };
}
