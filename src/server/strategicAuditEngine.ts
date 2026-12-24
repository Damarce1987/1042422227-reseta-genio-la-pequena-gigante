import crypto from 'node:crypto';

export type NormalizedStatus = 'VERIFIED' | 'IN_PROGRESS' | 'PENDING_REVIEW' | 'ACTION_REQUIRED';
export type TrustPolicy = 'PREFER_TRUST_SCORE' | 'PREFER_RECENCY' | 'PREFER_SOURCE_B' | 'PREFER_SOURCE_A';
export type ResolutionChoice = 'SOURCE_A' | 'SOURCE_B' | 'MERGED';
export type DiscrepancyType =
  | 'EXACT_MATCH'
  | 'FUZZY_MATCH_RESOLVED'
  | 'CONFLICT_AUTO_RESOLVED'
  | 'MANUAL_OVERRIDE'
  | 'ONLY_IN_SOURCE_A'
  | 'ONLY_IN_SOURCE_B';

export interface NormalizedRecord {
  recordKey: string;
  domain: string;
  title: string;
  status: NormalizedStatus;
  trustScore: number; // 0-100
  lriScore: number; // 0-100
  updatedAt: string;
  evidenceRef: string;
  sourceLabel: 'EXPEDIENTE_A' | 'EXPEDIENTE_B' | 'CONSOLIDADO';
  originalKeys: string[];
}

export interface ReconciledRecordItem {
  recordKey: string;
  domain: string;
  discrepancyType: DiscrepancyType;
  fuzzySimilarityPct: number;
  appliedRuleId: string;
  rationale: string;
  changedFields: string[];
  sourceA: NormalizedRecord | null;
  sourceB: NormalizedRecord | null;
  resolved: NormalizedRecord;
  manualOverrideApplied: boolean;
}

export interface DomainLriBreakdown {
  domain: string;
  sourceALriPct: number | null;
  sourceBLriPct: number | null;
  consolidatedLriPct: number;
  gapPts: number;
  recordsCount: number;
}

export interface ImmutableAuditLogEntry {
  seq: number;
  entryId: string;
  timestamp: string;
  action: string;
  actor: string;
  summary: string;
  prevHash: string;
  entryHash: string;
}

export interface StrategicAuditState {
  generatedAt: string;
  schemaVersion: 'LUMINAX-STRATEGIC-MASTER-JSON-V1';
  trustPolicy: TrustPolicy;
  fuzzyThreshold: number;
  lriSummary: {
    sourceALabel: string;
    sourceBLabel: string;
    sourceALriPct: number;
    sourceBLriPct: number;
    gapPct: number;
    consolidatedLriPct: number;
    targetBenchmarkPct: number;
    readinessLabel: 'LISTO_AUDITORIA_EXTERNA' | 'REVISION_FOCALIZADA' | 'BRECHA_CRITICA';
  };
  counts: {
    sourceATotal: number;
    sourceBTotal: number;
    masterTotal: number;
    exactMatches: number;
    fuzzyResolved: number;
    conflictsResolved: number;
    manualOverrides: number;
    onlyInA: number;
    onlyInB: number;
  };
  domainBreakdown: DomainLriBreakdown[];
  reconciledRecords: ReconciledRecordItem[];
  rawDossierA: Record<string, unknown>[];
  rawDossierB: Record<string, unknown>[];
  masterJson: {
    schemaVersion: string;
    generatedAt: string;
    merkleRootSha256: string;
    chainHeadSha256: string;
    trustPolicy: TrustPolicy;
    lriMetrics: {
      sourceALriPct: number;
      sourceBLriPct: number;
      deltaPct: number;
      consolidatedLriPct: number;
    };
    records: NormalizedRecord[];
  };
  immutableLog: ImmutableAuditLogEntry[];
  chainValid: boolean;
  merkleRootSha256: string;
  roadmap: Array<{
    step: number;
    title: string;
    status: 'COMPLETADO' | 'ACTIVO';
    detail: string;
  }>;
}

function sha256Hex(payload: string): string {
  return crypto.createHash('sha256').update(payload).digest('hex');
}

function computeMerkleRoot(hashes: string[]): string {
  if (hashes.length === 0) return sha256Hex('EMPTY_STRATEGIC_AUDIT');
  let layer = [...hashes];
  while (layer.length > 1) {
    const next: string[] = [];
    for (let i = 0; i < layer.length; i += 2) {
      const left = layer[i];
      const right = layer[i + 1] ?? left;
      next.push(sha256Hex(`${left}:${right}`));
    }
    layer = next;
  }
  return layer[0];
}

// Baseline heterogeneous dossiers calibrated cleanly to LRI 79.4% (Expediente A) vs 93.1% (Expediente B)
// Sum A (8 records): 79.4 * 8 = 635.2
// Sum B (8 records): 93.1 * 8 = 744.8
const BASELINE_DOSSIER_A: Record<string, unknown>[] = [
  {
    codigo_registro: 'DOC-001',
    area_operativa: 'Gobernanza Legal',
    titulo_doc: 'Estatutos y Acta Constitución Consolidada',
    estado_actual: 'verificado',
    nivel_confianza: 84,
    lri_parcial: 86.2,
    ultima_revision: '2026-08-14',
    evidencia_ref: 'ACTA-2026-LEG-01'
  },
  {
    codigo_registro: 'DOC-002',
    area_operativa: 'Cumplimiento Tributario',
    titulo_doc: 'Conciliación Fiscal DIAN y Facturación CUFE',
    estado_actual: 'en_proceso',
    nivel_confianza: 71,
    lri_parcial: 74.0,
    ultima_revision: '2026-09-02',
    evidencia_ref: 'DIAN-PEND-02'
  },
  {
    codigo_registro: 'DOC-003',
    area_operativa: 'Trazabilidad Minera',
    titulo_doc: 'Expediente Técnico ANM y Registro RUCOM',
    estado_actual: 'pendiente_revision',
    nivel_confianza: 68,
    lri_parcial: 70.5,
    ultima_revision: '2026-07-28',
    evidencia_ref: 'ANM-HIST-03'
  },
  {
    codigo_registro: 'DOC-004',
    area_operativa: 'Propiedad Intelectual',
    titulo_doc: 'Inventario de Algoritmos SHA-256 y DNDA',
    estado_actual: 'verificado',
    nivel_confianza: 89,
    lri_parcial: 88.0,
    ultima_revision: '2026-10-11',
    evidencia_ref: 'DNDA-CORE-04'
  },
  {
    codigo_registro: 'DOC-005',
    area_operativa: 'Seguridad de Datos',
    titulo_doc: 'Reglas Cloud Firestore ABAC y Control RBAC',
    estado_actual: 'en_proceso',
    nivel_confianza: 76,
    lri_parcial: 78.4,
    ultima_revision: '2026-09-19',
    evidencia_ref: 'FS-RULES-05'
  },
  {
    codigo_registro: 'DOC-006',
    area_operativa: 'Reservas y Custodia',
    titulo_doc: 'Certificación Bóvedas Oro y Paridad LBMA',
    estado_actual: 'accion_requerida',
    nivel_confianza: 64,
    lri_parcial: 67.1,
    ultima_revision: '2026-06-30',
    evidencia_ref: 'VAULT-LEG-06'
  },
  {
    codigo_registro: 'DOC-007',
    area_operativa: 'Arquitectura Operativa',
    titulo_doc: 'Higiene de Rutas Express y Microservicios',
    estado_actual: 'verificado',
    nivel_confianza: 86,
    lri_parcial: 87.5,
    ultima_revision: '2026-11-05',
    evidencia_ref: 'ARCH-NODE-07'
  },
  {
    codigo_registro: 'DOC-008',
    area_operativa: 'Continuidad Ambiental',
    titulo_doc: 'Bitácora de Cierre de Bucles 432 Hz',
    estado_actual: 'en_proceso',
    nivel_confianza: 79,
    lri_parcial: 83.5,
    ultima_revision: '2026-10-22',
    evidencia_ref: 'ECO-LOG-08'
  }
];

const BASELINE_DOSSIER_B: Record<string, unknown>[] = [
  {
    recordKey: 'DOC-001',
    domain: 'Gobernanza Legal',
    documentTitle: 'Estatutos y Acta de Constitución Consolidada',
    complianceStatus: 'VERIFIED',
    trustScore: 95,
    lriScore: 96.4,
    verifiedAt: '2026-12-01',
    hashRef: 'SHA-LEG-2026-01B'
  },
  {
    recordKey: 'DOC-002',
    domain: 'Cumplimiento Tributario',
    documentTitle: 'Conciliación Fiscal DIAN Módulo-11 y CUFE',
    complianceStatus: 'VERIFIED',
    trustScore: 92,
    lriScore: 94.0,
    verifiedAt: '2026-12-10',
    hashRef: 'DIAN-AUD-2026-02B'
  },
  {
    recordKey: 'DOC-003',
    domain: 'Trazabilidad Minera',
    documentTitle: 'Expediente Técnico ANM / AnnA Minería y RUCOM',
    complianceStatus: 'VERIFIED',
    trustScore: 91,
    lriScore: 92.2,
    verifiedAt: '2026-12-12',
    hashRef: 'ANM-CERT-2026-03B'
  },
  {
    recordKey: 'DOC-004',
    domain: 'Propiedad Intelectual',
    documentTitle: 'Inventario Criptográfico SHA-256 y Registro DNDA',
    complianceStatus: 'VERIFIED',
    trustScore: 96,
    lriScore: 95.8,
    verifiedAt: '2026-12-14',
    hashRef: 'DNDA-CERT-2026-04B'
  },
  {
    recordKey: 'DOC-005',
    domain: 'Seguridad de Datos',
    documentTitle: 'Reglas Cloud Firestore ABAC y Auditoría RBAC',
    complianceStatus: 'VERIFIED',
    trustScore: 94,
    lriScore: 94.6,
    verifiedAt: '2026-12-15',
    hashRef: 'FS-RULES-V2-05B'
  },
  {
    recordKey: 'DOC-006',
    domain: 'Reservas y Custodia',
    documentTitle: 'Conciliación Bóvedas Singapur y Spot LBMA',
    complianceStatus: 'IN_PROGRESS',
    trustScore: 86,
    lriScore: 87.3,
    verifiedAt: '2026-12-16',
    hashRef: 'VAULT-SG-2026-06B'
  },
  {
    recordKey: 'DOC-007',
    domain: 'Arquitectura Operativa',
    documentTitle: 'Higiene de Rutas Express Sin Duplicados',
    complianceStatus: 'VERIFIED',
    trustScore: 95,
    lriScore: 95.0,
    verifiedAt: '2026-12-18',
    hashRef: 'ARCH-CLEAN-07B'
  },
  {
    recordKey: 'DOC-008',
    domain: 'Continuidad Ambiental',
    documentTitle: 'Cierre Hermético de Bucles y Resonancia 432 Hz',
    complianceStatus: 'IN_PROGRESS',
    trustScore: 88,
    lriScore: 89.5,
    verifiedAt: '2026-12-19',
    hashRef: 'ECO-432-08B'
  }
];

function normalizeStatus(raw: unknown): NormalizedStatus {
  const s = String(raw ?? '').trim().toLowerCase();
  if (/verif|aprob|cert|complet|valid|ok|done/.test(s)) return 'VERIFIED';
  if (/proces|progress|activ|revisando|curso|parcial/.test(s)) return 'IN_PROGRESS';
  if (/accion|action|error|critic|alerta|riesgo|bloq|reject/.test(s)) return 'ACTION_REQUIRED';
  return 'PENDING_REVIEW';
}

const STATUS_PRECEDENCE: Record<NormalizedStatus, number> = {
  VERIFIED: 4,
  IN_PROGRESS: 3,
  PENDING_REVIEW: 2,
  ACTION_REQUIRED: 1
};

function clampScore(val: unknown, fallback: number): number {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  const normalized = n > 0 && n <= 1 ? n * 100 : n;
  return Math.round(Math.min(100, Math.max(0, normalized)) * 10) / 10;
}

function normalizeRecord(
  raw: Record<string, unknown>,
  sourceLabel: 'EXPEDIENTE_A' | 'EXPEDIENTE_B',
  index: number
): NormalizedRecord {
  const pick = (keys: string[]): unknown => {
    for (const k of keys) {
      if (raw[k] !== undefined && raw[k] !== null && String(raw[k]).trim() !== '') {
        return raw[k];
      }
    }
    return undefined;
  };

  const recordKey = String(
    pick(['recordKey', 'codigo_registro', 'id', 'code', 'codigo', 'key', 'ref']) ??
      `REC-${String(index + 1).padStart(3, '0')}`
  )
    .trim()
    .toUpperCase()
    .slice(0, 64);

  const domain = String(
    pick(['domain', 'area_operativa', 'area', 'categoria', 'category', 'jurisdiction']) ??
      'General'
  )
    .trim()
    .slice(0, 80);

  const title = String(
    pick(['documentTitle', 'titulo_doc', 'title', 'titulo', 'name', 'nombre', 'descripcion']) ??
      `Registro ${recordKey}`
  )
    .trim()
    .slice(0, 160);

  const status = normalizeStatus(
    pick(['complianceStatus', 'estado_actual', 'status', 'estado', 'state'])
  );

  const trustScore = clampScore(
    pick(['trustScore', 'nivel_confianza', 'confianza', 'confidence', 'authorityScore']),
    sourceLabel === 'EXPEDIENTE_B' ? 88 : 75
  );

  const lriScore = clampScore(
    pick(['lriScore', 'lri_parcial', 'lri', 'score', 'puntaje']),
    sourceLabel === 'EXPEDIENTE_B' ? 90 : 78
  );

  const updatedAtRaw = String(
    pick(['verifiedAt', 'ultima_revision', 'updatedAt', 'fecha', 'date', 'timestamp']) ??
      new Date().toISOString().slice(0, 10)
  ).trim();
  const updatedAt = /^\d{4}-\d{2}-\d{2}/.test(updatedAtRaw)
    ? updatedAtRaw.slice(0, 10)
    : new Date().toISOString().slice(0, 10);

  const evidenceRef = String(
    pick(['hashRef', 'evidencia_ref', 'evidenceRef', 'reference', 'referencia', 'refCode']) ??
      `REF-${recordKey}`
  )
    .trim()
    .slice(0, 80);

  return {
    recordKey,
    domain,
    title,
    status,
    trustScore,
    lriScore,
    updatedAt,
    evidenceRef,
    sourceLabel,
    originalKeys: Object.keys(raw).slice(0, 12)
  };
}

function normalizeTextForFuzzy(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

function computeFuzzySimilarity(a: NormalizedRecord, b: NormalizedRecord): number {
  if (a.recordKey === b.recordKey) {
    const tA = normalizeTextForFuzzy(a.title);
    const tB = normalizeTextForFuzzy(b.title);
    const maxLen = Math.max(tA.length, tB.length, 1);
    const titleSim = 1 - levenshteinDistance(tA, tB) / maxLen;
    return Math.round((0.55 + 0.45 * titleSim) * 1000) / 10;
  }

  const tA = normalizeTextForFuzzy(`${a.domain} ${a.title}`);
  const tB = normalizeTextForFuzzy(`${b.domain} ${b.title}`);
  const tokensA = new Set(tA.split(' ').filter((t) => t.length > 2));
  const tokensB = new Set(tB.split(' ').filter((t) => t.length > 2));
  let inter = 0;
  for (const tok of tokensA) {
    if (tokensB.has(tok)) inter += 1;
  }
  const union = Math.max(new Set([...tokensA, ...tokensB]).size, 1);
  const jaccard = inter / union;
  const lev = 1 - levenshteinDistance(tA, tB) / Math.max(tA.length, tB.length, 1);
  return Math.round((0.6 * jaccard + 0.4 * lev) * 1000) / 10;
}

function avg(nums: number[]): number {
  if (nums.length === 0) return 0;
  return Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 10) / 10;
}

function chooseWinner(
  a: NormalizedRecord,
  b: NormalizedRecord,
  policy: TrustPolicy
): { winner: NormalizedRecord; ruleId: string; rationale: string } {
  if (policy === 'PREFER_SOURCE_A') {
    return {
      winner: { ...a, sourceLabel: 'CONSOLIDADO' },
      ruleId: 'RULE-AUTH-SOURCE-A',
      rationale: 'Jerarquía configurada para priorizar Expediente A en conflictos.'
    };
  }
  if (policy === 'PREFER_SOURCE_B') {
    return {
      winner: { ...b, sourceLabel: 'CONSOLIDADO' },
      ruleId: 'RULE-AUTH-SOURCE-B',
      rationale: 'Jerarquía configurada para priorizar Expediente B certificado.'
    };
  }
  if (policy === 'PREFER_RECENCY') {
    if (b.updatedAt > a.updatedAt) {
      return {
        winner: { ...b, sourceLabel: 'CONSOLIDADO' },
        ruleId: 'RULE-RECENCY-02',
        rationale: `Expediente B más reciente (${b.updatedAt} vs ${a.updatedAt}).`
      };
    }
    if (a.updatedAt > b.updatedAt) {
      return {
        winner: { ...a, sourceLabel: 'CONSOLIDADO' },
        ruleId: 'RULE-RECENCY-02',
        rationale: `Expediente A más reciente (${a.updatedAt} vs ${b.updatedAt}).`
      };
    }
  }

  // Default: PREFER_TRUST_SCORE (tie-break by recency then status precedence)
  if (b.trustScore !== a.trustScore) {
    const pickB = b.trustScore > a.trustScore;
    return {
      winner: { ...(pickB ? b : a), sourceLabel: 'CONSOLIDADO' },
      ruleId: 'RULE-TRUST-01',
      rationale: pickB
        ? `Expediente B posee mayor puntaje de confianza (${b.trustScore} vs ${a.trustScore}).`
        : `Expediente A posee mayor puntaje de confianza (${a.trustScore} vs ${b.trustScore}).`
    };
  }
  if (b.updatedAt !== a.updatedAt) {
    const pickB = b.updatedAt > a.updatedAt;
    return {
      winner: { ...(pickB ? b : a), sourceLabel: 'CONSOLIDADO' },
      ruleId: 'RULE-RECENCY-02',
      rationale: 'Empate en confianza resuelto por fecha de última verificación.'
    };
  }
  const pickB = STATUS_PRECEDENCE[b.status] >= STATUS_PRECEDENCE[a.status];
  return {
    winner: { ...(pickB ? b : a), sourceLabel: 'CONSOLIDADO' },
    ruleId: 'RULE-STATUS-PRECEDENCE-03',
    rationale: 'Empate resuelto por precedencia de estado documental.'
  };
}

// In-memory state with immutable hash-chained audit trail
let currentDossierA: Record<string, unknown>[] = structuredClone(BASELINE_DOSSIER_A);
let currentDossierB: Record<string, unknown>[] = structuredClone(BASELINE_DOSSIER_B);
let currentTrustPolicy: TrustPolicy = 'PREFER_TRUST_SCORE';
let currentFuzzyThreshold = 0.7;
const manualOverrides = new Map<string, ResolutionChoice>();
const immutableLog: ImmutableAuditLogEntry[] = [];

function appendLogEntry(action: string, actor: string, summary: string) {
  const seq = immutableLog.length + 1;
  const prevHash = immutableLog.length === 0 ? '0'.repeat(64) : immutableLog[immutableLog.length - 1].entryHash;
  const timestamp = new Date().toISOString();
  const entryId = `LOG-${String(seq).padStart(4, '0')}`;
  const entryHash = sha256Hex(`${prevHash}|${seq}|${timestamp}|${action}|${actor}|${summary}`);
  immutableLog.push({ seq, entryId, timestamp, action, actor, summary, prevHash, entryHash });
}

function verifyChainIntegrity(): boolean {
  let prev = '0'.repeat(64);
  for (const entry of immutableLog) {
    if (entry.prevHash !== prev) return false;
    const recomputed = sha256Hex(
      `${entry.prevHash}|${entry.seq}|${entry.timestamp}|${entry.action}|${entry.actor}|${entry.summary}`
    );
    if (recomputed !== entry.entryHash) return false;
    prev = entry.entryHash;
  }
  return true;
}

// Seed initial chain entry
appendLogEntry(
  'INGESTA_INICIAL',
  'system-bootstrap',
  'Expedientes base cargados: Expediente A (LRI 79.4%) y Expediente B (LRI 93.1%).'
);

export function getStrategicAuditState(): StrategicAuditState {
  const normA = currentDossierA.map((r, idx) => normalizeRecord(r, 'EXPEDIENTE_A', idx));
  const normB = currentDossierB.map((r, idx) => normalizeRecord(r, 'EXPEDIENTE_B', idx));

  const matchedB = new Set<number>();
  const reconciledRecords: ReconciledRecordItem[] = [];

  for (const recA of normA) {
    // 1. Exact recordKey match
    let bestIdx = normB.findIndex((recB, idx) => !matchedB.has(idx) && recB.recordKey === recA.recordKey);
    let bestSim = bestIdx >= 0 ? computeFuzzySimilarity(recA, normB[bestIdx]) : 0;
    let isFuzzyLink = false;

    // 2. Fuzzy match fallback if no exact key match
    if (bestIdx === -1) {
      let maxSim = 0;
      let candidateIdx = -1;
      for (let i = 0; i < normB.length; i++) {
        if (matchedB.has(i)) continue;
        const sim = computeFuzzySimilarity(recA, normB[i]);
        if (sim > maxSim) {
          maxSim = sim;
          candidateIdx = i;
        }
      }
      if (candidateIdx >= 0 && maxSim >= currentFuzzyThreshold * 100) {
        bestIdx = candidateIdx;
        bestSim = maxSim;
        isFuzzyLink = true;
      }
    }

    if (bestIdx === -1) {
      reconciledRecords.push({
        recordKey: recA.recordKey,
        domain: recA.domain,
        discrepancyType: 'ONLY_IN_SOURCE_A',
        fuzzySimilarityPct: 0,
        appliedRuleId: 'RULE-COMPLETENESS-04',
        rationale: 'Registro presente únicamente en Expediente A; retenido para integridad documental.',
        changedFields: [],
        sourceA: recA,
        sourceB: null,
        resolved: { ...recA, sourceLabel: 'CONSOLIDADO' },
        manualOverrideApplied: false
      });
      continue;
    }

    matchedB.add(bestIdx);
    const recB = normB[bestIdx];

    const changedFields: string[] = [];
    if (recA.title !== recB.title) changedFields.push('title');
    if (recA.status !== recB.status) changedFields.push('status');
    if (recA.trustScore !== recB.trustScore) changedFields.push('trustScore');
    if (recA.lriScore !== recB.lriScore) changedFields.push('lriScore');
    if (recA.updatedAt !== recB.updatedAt) changedFields.push('updatedAt');
    if (recA.evidenceRef !== recB.evidenceRef) changedFields.push('evidenceRef');

    const override = manualOverrides.get(recA.recordKey);
    let resolved: NormalizedRecord;
    let appliedRuleId: string;
    let rationale: string;
    let discrepancyType: DiscrepancyType;

    if (override) {
      if (override === 'SOURCE_A') {
        resolved = { ...recA, sourceLabel: 'CONSOLIDADO' };
        rationale = 'Decisión manual del auditor: prevalece Expediente A.';
      } else if (override === 'SOURCE_B') {
        resolved = { ...recB, sourceLabel: 'CONSOLIDADO' };
        rationale = 'Decisión manual del auditor: prevalece Expediente B.';
      } else {
        resolved = {
          recordKey: recB.recordKey || recA.recordKey,
          domain: recB.domain || recA.domain,
          title: recB.title.length >= recA.title.length ? recB.title : recA.title,
          status:
            STATUS_PRECEDENCE[recB.status] >= STATUS_PRECEDENCE[recA.status]
              ? recB.status
              : recA.status,
          trustScore: Math.round(((recA.trustScore + recB.trustScore) / 2) * 10) / 10,
          lriScore: Math.round(((recA.lriScore + recB.lriScore) / 2) * 10) / 10,
          updatedAt: recB.updatedAt >= recA.updatedAt ? recB.updatedAt : recA.updatedAt,
          evidenceRef: `${recA.evidenceRef} | ${recB.evidenceRef}`.slice(0, 80),
          sourceLabel: 'CONSOLIDADO',
          originalKeys: Array.from(new Set([...recA.originalKeys, ...recB.originalKeys])).slice(0, 12)
        };
        rationale = 'Fusión manual del auditor: promedia LRI/confianza y conserva ambas referencias.';
      }
      appliedRuleId = 'RULE-MANUAL-OVERRIDE';
      discrepancyType = 'MANUAL_OVERRIDE';
    } else if (changedFields.length === 0) {
      resolved = { ...recB, sourceLabel: 'CONSOLIDADO' };
      appliedRuleId = 'RULE-EXACT-MATCH';
      rationale = 'Ambos expedientes coinciden íntegramente en estado y puntaje.';
      discrepancyType = 'EXACT_MATCH';
    } else {
      const choice = chooseWinner(recA, recB, currentTrustPolicy);
      resolved = choice.winner;
      appliedRuleId = isFuzzyLink ? 'RULE-FUZZY-LINK-05' : choice.ruleId;
      rationale = isFuzzyLink
        ? `Vinculado por lógica difusa (${bestSim}% similitud). ${choice.rationale}`
        : choice.rationale;
      discrepancyType = isFuzzyLink ? 'FUZZY_MATCH_RESOLVED' : 'CONFLICT_AUTO_RESOLVED';
    }

    reconciledRecords.push({
      recordKey: recA.recordKey,
      domain: resolved.domain,
      discrepancyType,
      fuzzySimilarityPct: bestSim,
      appliedRuleId,
      rationale,
      changedFields,
      sourceA: recA,
      sourceB: recB,
      resolved,
      manualOverrideApplied: Boolean(override)
    });
  }

  for (let i = 0; i < normB.length; i++) {
    if (matchedB.has(i)) continue;
    const recB = normB[i];
    reconciledRecords.push({
      recordKey: recB.recordKey,
      domain: recB.domain,
      discrepancyType: 'ONLY_IN_SOURCE_B',
      fuzzySimilarityPct: 0,
      appliedRuleId: 'RULE-COMPLETENESS-04',
      rationale: 'Registro exclusivo de Expediente B; incorporado al JSON Maestro consolidado.',
      changedFields: [],
      sourceA: null,
      sourceB: recB,
      resolved: { ...recB, sourceLabel: 'CONSOLIDADO' },
      manualOverrideApplied: false
    });
  }

  const sourceALriPct = avg(normA.map((r) => r.lriScore));
  const sourceBLriPct = avg(normB.map((r) => r.lriScore));
  const gapPct = Math.round(Math.abs(sourceBLriPct - sourceALriPct) * 10) / 10;
  const consolidatedLriPct = avg(reconciledRecords.map((r) => r.resolved.lriScore));

  // Domain breakdown
  const domainsMap = new Map<string, { a: number[]; b: number[]; c: number[] }>();
  for (const item of reconciledRecords) {
    const bucket = domainsMap.get(item.domain) || { a: [], b: [], c: [] };
    if (item.sourceA) bucket.a.push(item.sourceA.lriScore);
    if (item.sourceB) bucket.b.push(item.sourceB.lriScore);
    bucket.c.push(item.resolved.lriScore);
    domainsMap.set(item.domain, bucket);
  }

  const domainBreakdown: DomainLriBreakdown[] = Array.from(domainsMap.entries()).map(
    ([domain, bucket]) => {
      const aVal = bucket.a.length > 0 ? avg(bucket.a) : null;
      const bVal = bucket.b.length > 0 ? avg(bucket.b) : null;
      const cVal = avg(bucket.c);
      const gapPts =
        aVal !== null && bVal !== null ? Math.round((bVal - aVal) * 10) / 10 : 0;
      return {
        domain,
        sourceALriPct: aVal,
        sourceBLriPct: bVal,
        consolidatedLriPct: cVal,
        gapPts,
        recordsCount: bucket.c.length
      };
    }
  );

  const normalizedMasterRecords = reconciledRecords.map((r) => r.resolved);
  const merkleRootSha256 = computeMerkleRoot(
    normalizedMasterRecords.map((r) => sha256Hex(JSON.stringify(r)))
  );
  const chainHeadSha256 =
    immutableLog.length > 0 ? immutableLog[immutableLog.length - 1].entryHash : '0'.repeat(64);
  const generatedAt = new Date().toISOString();

  const counts = {
    sourceATotal: normA.length,
    sourceBTotal: normB.length,
    masterTotal: reconciledRecords.length,
    exactMatches: reconciledRecords.filter((r) => r.discrepancyType === 'EXACT_MATCH').length,
    fuzzyResolved: reconciledRecords.filter((r) => r.discrepancyType === 'FUZZY_MATCH_RESOLVED').length,
    conflictsResolved: reconciledRecords.filter((r) => r.discrepancyType === 'CONFLICT_AUTO_RESOLVED').length,
    manualOverrides: reconciledRecords.filter((r) => r.discrepancyType === 'MANUAL_OVERRIDE').length,
    onlyInA: reconciledRecords.filter((r) => r.discrepancyType === 'ONLY_IN_SOURCE_A').length,
    onlyInB: reconciledRecords.filter((r) => r.discrepancyType === 'ONLY_IN_SOURCE_B').length
  };

  const readinessLabel =
    consolidatedLriPct >= 90
      ? 'LISTO_AUDITORIA_EXTERNA'
      : consolidatedLriPct >= 80
        ? 'REVISION_FOCALIZADA'
        : 'BRECHA_CRITICA';

  return {
    generatedAt,
    schemaVersion: 'LUMINAX-STRATEGIC-MASTER-JSON-V1',
    trustPolicy: currentTrustPolicy,
    fuzzyThreshold: currentFuzzyThreshold,
    lriSummary: {
      sourceALabel: 'Expediente A (Operativo Heredado)',
      sourceBLabel: 'Expediente B (Auditoría Certificada)',
      sourceALriPct,
      sourceBLriPct,
      gapPct,
      consolidatedLriPct,
      targetBenchmarkPct: 90,
      readinessLabel
    },
    counts,
    domainBreakdown,
    reconciledRecords,
    rawDossierA: currentDossierA,
    rawDossierB: currentDossierB,
    masterJson: {
      schemaVersion: 'LUMINAX-STRATEGIC-MASTER-JSON-V1',
      generatedAt,
      merkleRootSha256,
      chainHeadSha256,
      trustPolicy: currentTrustPolicy,
      lriMetrics: {
        sourceALriPct,
        sourceBLriPct,
        deltaPct: gapPct,
        consolidatedLriPct
      },
      records: normalizedMasterRecords
    },
    immutableLog: [...immutableLog].reverse(),
    chainValid: verifyChainIntegrity(),
    merkleRootSha256,
    roadmap: [
      {
        step: 1,
        title: 'Ingesta y parseo de dos expedientes a JSON estandarizado',
        status: 'COMPLETADO',
        detail: `${normA.length} registros en A y ${normB.length} en B normalizados al esquema maestro.`
      },
      {
        step: 2,
        title: 'Comparación algorítmica para identificar brechas LRI',
        status: 'COMPLETADO',
        detail: `Brecha detectada: ${sourceALriPct}% vs ${sourceBLriPct}% (Δ ${gapPct} pts).`
      },
      {
        step: 3,
        title: 'Normalización de estados bajo jerarquía de confianza',
        status: 'COMPLETADO',
        detail: `Política activa: ${currentTrustPolicy}. Umbral difuso: ${Math.round(currentFuzzyThreshold * 100)}%.`
      },
      {
        step: 4,
        title: 'Validación cruzada mediante motor de reglas de negocio',
        status: 'ACTIVO',
        detail: `${counts.conflictsResolved + counts.fuzzyResolved} discrepancias resueltas + ${counts.manualOverrides} ajustes manuales.`
      },
      {
        step: 5,
        title: 'Generación del JSON Maestro consolidado e inmutable',
        status: 'COMPLETADO',
        detail: `Merkle ${merkleRootSha256.slice(0, 14)}… · Cadena SHA-256 ${verifyChainIntegrity() ? 'válida' : 'alterada'}.`
      }
    ]
  };
}

export function runReconciliation(input: {
  dossierA?: unknown;
  dossierB?: unknown;
  trustPolicy?: TrustPolicy;
  fuzzyThreshold?: number;
}): StrategicAuditState {
  if (input.dossierA !== undefined) {
    if (!Array.isArray(input.dossierA) || input.dossierA.length === 0) {
      throw new Error('Expediente A debe ser un arreglo JSON no vacío de objetos.');
    }
    if (input.dossierA.length > 200) {
      throw new Error('Expediente A excede el límite máximo de 200 registros.');
    }
    currentDossierA = input.dossierA.filter(
      (x): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)
    );
    manualOverrides.clear();
  }

  if (input.dossierB !== undefined) {
    if (!Array.isArray(input.dossierB) || input.dossierB.length === 0) {
      throw new Error('Expediente B debe ser un arreglo JSON no vacío de objetos.');
    }
    if (input.dossierB.length > 200) {
      throw new Error('Expediente B excede el límite máximo de 200 registros.');
    }
    currentDossierB = input.dossierB.filter(
      (x): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)
    );
    manualOverrides.clear();
  }

  if (input.trustPolicy) {
    currentTrustPolicy = input.trustPolicy;
  }

  if (typeof input.fuzzyThreshold === 'number' && Number.isFinite(input.fuzzyThreshold)) {
    currentFuzzyThreshold = Math.min(0.98, Math.max(0.4, input.fuzzyThreshold));
  }

  const nextState = getStrategicAuditState();
  appendLogEntry(
    'RECONCILIACION_DIFUSA',
    'auditor-engine',
    `Política ${currentTrustPolicy}, umbral ${Math.round(currentFuzzyThreshold * 100)}% → LRI Maestro ${nextState.lriSummary.consolidatedLriPct}% (${nextState.counts.masterTotal} registros).`
  );
  return getStrategicAuditState();
}

export function applyManualRecordOverride(
  recordKey: string,
  choice: ResolutionChoice
): StrategicAuditState {
  const key = recordKey.trim().toUpperCase();
  if (!key) throw new Error('recordKey obligatorio.');
  manualOverrides.set(key, choice);
  const next = getStrategicAuditState();
  appendLogEntry(
    'OVERRIDE_MANUAL',
    'auditor-operador',
    `Registro ${key} resuelto manualmente como ${choice}. Nuevo LRI consolidado: ${next.lriSummary.consolidatedLriPct}%.`
  );
  return getStrategicAuditState();
}

export function resetStrategicAudit(): StrategicAuditState {
  currentDossierA = structuredClone(BASELINE_DOSSIER_A);
  currentDossierB = structuredClone(BASELINE_DOSSIER_B);
  currentTrustPolicy = 'PREFER_TRUST_SCORE';
  currentFuzzyThreshold = 0.7;
  manualOverrides.clear();
  appendLogEntry(
    'RESTAURACION_BASE',
    'auditor-operador',
    'Expedientes restaurados al corte base LRI 79.4% vs 93.1%.'
  );
  return getStrategicAuditState();
}
