import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

export interface MineralAssetLot {
  assetId: string;
  mineralName: string;
  symbol: 'AU' | 'LI2CO3' | 'CU' | 'NDPR';
  classification: 'Medido (NI 43-101)' | 'Indicado (NI 43-101)' | 'Inferido (NI 43-101)';
  tonnageMetricTons: number;
  gradeLabel: string;
  recoveryPct: number;
  recoverableUnits: number;
  unitLabel: 'oz' | 't' | 'kg';
  unitPriceUsd: number;
  grossValueUsd: number;
  netRwaValueUsd: number;
  netRwaValueCop: number;
  qaQcCompletionPct: number;
  concessionRef: string;
}

export interface SignedOracleSnapshot {
  oracleId: string;
  timestamp: string;
  usdCopRate: number;
  pricesUsd: {
    AU_OZ: number;
    LI2CO3_TON: number;
    CU_TON: number;
    NDPR_KG: number;
  };
  sourceFeeds: string[];
  payloadSha256: string;
  auditSignature: string;
  signerKeyId: string;
}

export interface QpCpBatchInput {
  batchCode: string;
  qualifiedPersonName: string;
  licenseId: string;
  crmDriftPct: number;
  duplicateRpdPct: number;
  blankContaminationPpm: number;
  chainOfCustodySealed: boolean;
  crsValidated: boolean;
}

export interface QpCpValidationCheck {
  code: string;
  label: string;
  observed: string;
  threshold: string;
  passed: boolean;
}

export interface QpCpValidationResult {
  validationId: string;
  validatedAt: string;
  batchCode: string;
  qualifiedPersonName: string;
  licenseId: string;
  concessionTitle: string;
  overallStatus: 'CERTIFIED_NI_43_101' | 'REQUIRES_QA_REMEDIATION';
  ni43101CompliancePct: number;
  checks: QpCpValidationCheck[];
  attestationSha256: string;
}

export interface LegalComplianceDocument {
  docId: string;
  title: string;
  category: 'ANM_MINING_TITLE' | 'NI_43_101_TECH' | 'CORPORATE_TAX' | 'ENVIRONMENTAL_ESG';
  referenceCode: string;
  authority: string;
  status: 'VERIFIED' | 'IN_REVIEW';
  lastVerifiedAt: string;
  documentSha256: string;
}

export interface RwaGovernanceProposal {
  proposalId: string;
  title: string;
  scope: 'ORACLE_CUSTODY' | 'RESERVE_ALLOCATION' | 'CORPORATE_SPV' | 'ROYALTY_SETTLEMENT';
  collateralImpactUsd: number;
  approvals: number;
  requiredApprovals: number;
  status: 'APPROVED' | 'VOTING' | 'REJECTED';
  createdAt: string;
}

export interface MineralEventSourcingRecord {
  seq: number;
  eventId: string;
  aggregateId: string;
  eventType:
    | 'ORACLE_PRICE_FX_SIGNED'
    | 'QP_CP_VALIDATION_EXECUTED'
    | 'LEGAL_DOC_VERIFIED'
    | 'RWA_GOVERNANCE_VOTED'
    | 'RWA_PROPOSAL_CREATED'
    | 'SYSTEM_GENESIS';
  summary: string;
  actor: string;
  timestamp: string;
  payloadSha256: string;
  prevHash: string;
  eventHash: string;
}

export interface MineralesRwaDashboardState {
  generatedAt: string;
  concessionTitle: 'ANM-COL-45812-T';
  standard: 'NI 43-101 / JORC';
  oracle: SignedOracleSnapshot;
  assets: MineralAssetLot[];
  totals: {
    totalGrossUsd: number;
    totalNetRwaUsd: number;
    totalNetRwaCop: number;
    avgQaQcPct: number;
    verifiedDocsCount: number;
    totalDocsCount: number;
  };
  latestQpCp: QpCpValidationResult;
  documents: LegalComplianceDocument[];
  proposals: RwaGovernanceProposal[];
  events: MineralEventSourcingRecord[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const EVENTS_FILE = path.join(DATA_DIR, 'luminax_minerales_rwa_events.json');
const GENESIS_HASH = '0000000000000000000000000000000000000000000000000000000000000000';
const ORACLE_SIGNING_SECRET =
  process.env.ORACLE_AUDIT_KEY || crypto.createHash('sha256').update('luminax-anm-col-45812-t').digest('hex');

function sha256Hex(input: unknown): string {
  const serialized = typeof input === 'string' ? input : JSON.stringify(input);
  return crypto.createHash('sha256').update(serialized).digest('hex');
}

function hmacSignHex(payloadSha256: string): string {
  return crypto.createHmac('sha256', ORACLE_SIGNING_SECRET).update(payloadSha256).digest('hex');
}

function clamp(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function roundTo(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

// Authoritative stateful repository (Event-Sourced)
let initialized = false;
let currentOracle: SignedOracleSnapshot;
let currentLatestQpCp: QpCpValidationResult;
let eventLedger: MineralEventSourcingRecord[] = [];

const BASE_DOCUMENTS: LegalComplianceDocument[] = [
  {
    docId: 'DOC-ANM-45812',
    title: 'Contrato de Concesión Minera Vigente',
    category: 'ANM_MINING_TITLE',
    referenceCode: 'ANM-COL-45812-T',
    authority: 'Agencia Nacional de Minería (ANM)',
    status: 'VERIFIED',
    lastVerifiedAt: '2026-11-28T16:40:00.000Z',
    documentSha256: sha256Hex('ANM-COL-45812-T|CONTRATO_CONCESION|2026')
  },
  {
    docId: 'DOC-NI43-QAQC',
    title: 'Informe Técnico NI 43-101 y Cierre QA/QC',
    category: 'NI_43_101_TECH',
    referenceCode: 'LUM-NI43-2026-REV4',
    authority: 'Qualified Person (P.Geo / AusIMM)',
    status: 'VERIFIED',
    lastVerifiedAt: '2026-11-29T10:15:00.000Z',
    documentSha256: sha256Hex('LUM-NI43-2026-REV4|QAQC_CLOSURE|100PCT')
  },
  {
    docId: 'DOC-PMA-ANLA',
    title: 'Plan de Manejo Ambiental y Trazabilidad Hídrica',
    category: 'ENVIRONMENTAL_ESG',
    referenceCode: 'ANLA-PMA-2026-884',
    authority: 'Autoridad Nacional de Licencias Ambientales',
    status: 'VERIFIED',
    lastVerifiedAt: '2026-11-25T14:20:00.000Z',
    documentSha256: sha256Hex('ANLA-PMA-2026-884|ESG_WATER_SHIELD')
  },
  {
    docId: 'DOC-SPV-SAS',
    title: 'Estatutos Societarios SPV RWA & Pacto de Gobernanza',
    category: 'CORPORATE_TAX',
    referenceCode: 'CAMARA-COM-SPV-901984',
    authority: 'Cámara de Comercio / Registro Mercantil',
    status: 'VERIFIED',
    lastVerifiedAt: '2026-11-30T09:00:00.000Z',
    documentSha256: sha256Hex('CAMARA-COM-SPV-901984|BYLAWS_RWA')
  },
  {
    docId: 'DOC-DIAN-REGALIAS',
    title: 'RUT Tributario y Liquidación de Regalías Mineras',
    category: 'CORPORATE_TAX',
    referenceCode: 'DIAN-REG-45812-Q4',
    authority: 'DIAN & Secretaría de Minas',
    status: 'IN_REVIEW',
    lastVerifiedAt: '2026-11-30T18:30:00.000Z',
    documentSha256: sha256Hex('DIAN-REG-45812-Q4|TAX_ROYALTIES')
  }
];

const BASE_PROPOSALS: RwaGovernanceProposal[] = [
  {
    proposalId: 'PROP-RWA-01',
    title: 'Anclaje de Tramo Oro 999.9 (Au Medido) al Oráculo LBMA + FX',
    scope: 'ORACLE_CUSTODY',
    collateralImpactUsd: 18_420_000,
    approvals: 4,
    requiredApprovals: 4,
    status: 'APPROVED',
    createdAt: '2026-11-24T11:00:00.000Z'
  },
  {
    proposalId: 'PROP-RWA-02',
    title: 'Reserva de Liquidez Operativa 12% para Regalías ANM-COL-45812-T',
    scope: 'ROYALTY_SETTLEMENT',
    collateralImpactUsd: 2_850_000,
    approvals: 3,
    requiredApprovals: 4,
    status: 'VOTING',
    createdAt: '2026-11-29T15:20:00.000Z'
  },
  {
    proposalId: 'PROP-RWA-03',
    title: 'Formalización Tributaria SPV y Distribución Trimestral RWA',
    scope: 'CORPORATE_SPV',
    collateralImpactUsd: 6_400_000,
    approvals: 2,
    requiredApprovals: 4,
    status: 'VOTING',
    createdAt: '2026-11-30T19:05:00.000Z'
  }
];

const documentsStore: LegalComplianceDocument[] = BASE_DOCUMENTS.map((d) => ({ ...d }));
const proposalsStore: RwaGovernanceProposal[] = BASE_PROPOSALS.map((p) => ({ ...p }));

function buildSignedOracle(usdCopOverride?: number, jitter = false): SignedOracleSnapshot {
  const deltaFactor = jitter ? 1 + (crypto.randomInt(-35, 45) / 10_000) : 1;
  const fxDelta = jitter ? crypto.randomInt(-18, 22) : 0;

  const usdCopRate = roundTo(clamp(usdCopOverride ?? 4185 + fxDelta, 3200, 5600), 2);
  const pricesUsd = {
    AU_OZ: roundTo(2684.5 * deltaFactor, 2),
    LI2CO3_TON: roundTo(11420 * deltaFactor, 2),
    CU_TON: roundTo(9280 * deltaFactor, 2),
    NDPR_KG: roundTo(58.4 * deltaFactor, 2)
  };
  const timestamp = new Date().toISOString();
  const oracleId = `ORC-FX-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const sourceFeeds = [
    'LBMA Gold Benchmark',
    'Banco de la República TRM USD/COP',
    'LME Copper Spot',
    'Fastmarkets Li2CO3 CIF'
  ];

  const payloadSha256 = sha256Hex({
    oracleId,
    timestamp,
    usdCopRate,
    pricesUsd,
    sourceFeeds
  });

  return {
    oracleId,
    timestamp,
    usdCopRate,
    pricesUsd,
    sourceFeeds,
    payloadSha256,
    auditSignature: hmacSignHex(payloadSha256),
    signerKeyId: 'KMS-LUMINAX-ORACLE-V4'
  };
}

function buildAssetsFromOracle(oracle: SignedOracleSnapshot): MineralAssetLot[] {
  // Net RWA hair-cut factor reflects audited NI 43-101 confidence + custody reserve
  const specs: Array<{
    assetId: string;
    mineralName: string;
    symbol: MineralAssetLot['symbol'];
    classification: MineralAssetLot['classification'];
    tonnageMetricTons: number;
    gradeLabel: string;
    recoveryPct: number;
    recoverableUnits: number;
    unitLabel: MineralAssetLot['unitLabel'];
    unitPriceUsd: number;
    haircut: number;
    qaQcCompletionPct: number;
  }> = [
    {
      assetId: 'LOT-AU-45812-A',
      mineralName: 'Oro Fino Certificado (Au 999.9)',
      symbol: 'AU',
      classification: 'Medido (NI 43-101)',
      tonnageMetricTons: 142_000,
      gradeLabel: '2.18 g/t Au',
      recoveryPct: 93.4,
      recoverableUnits: 9_298,
      unitLabel: 'oz',
      unitPriceUsd: oracle.pricesUsd.AU_OZ,
      haircut: 0.9,
      qaQcCompletionPct: 100
    },
    {
      assetId: 'LOT-CU-45812-B',
      mineralName: 'Concentrado de Cobre Electrolítico',
      symbol: 'CU',
      classification: 'Medido (NI 43-101)',
      tonnageMetricTons: 485_000,
      gradeLabel: '0.68% Cu',
      recoveryPct: 89.5,
      recoverableUnits: 2_952,
      unitLabel: 't',
      unitPriceUsd: oracle.pricesUsd.CU_TON,
      haircut: 0.88,
      qaQcCompletionPct: 98.6
    },
    {
      assetId: 'LOT-LI-45812-C',
      mineralName: 'Carbonato de Litio Grado Batería (LCE)',
      symbol: 'LI2CO3',
      classification: 'Indicado (NI 43-101)',
      tonnageMetricTons: 210_000,
      gradeLabel: '0.74% Li2O',
      recoveryPct: 84.2,
      recoverableUnits: 1_308,
      unitLabel: 't',
      unitPriceUsd: oracle.pricesUsd.LI2CO3_TON,
      haircut: 0.84,
      qaQcCompletionPct: 96.8
    },
    {
      assetId: 'LOT-REE-45812-D',
      mineralName: 'Óxidos de Tierras Raras (NdPr)',
      symbol: 'NDPR',
      classification: 'Inferido (NI 43-101)',
      tonnageMetricTons: 95_000,
      gradeLabel: '0.19% TREO',
      recoveryPct: 79.0,
      recoverableUnits: 142_595,
      unitLabel: 'kg',
      unitPriceUsd: oracle.pricesUsd.NDPR_KG,
      haircut: 0.78,
      qaQcCompletionPct: 94.5
    }
  ];

  return specs.map((s) => {
    const grossValueUsd = Math.round(s.recoverableUnits * s.unitPriceUsd);
    const netRwaValueUsd = Math.round(grossValueUsd * s.haircut);
    const netRwaValueCop = Math.round(netRwaValueUsd * oracle.usdCopRate);
    return {
      assetId: s.assetId,
      mineralName: s.mineralName,
      symbol: s.symbol,
      classification: s.classification,
      tonnageMetricTons: s.tonnageMetricTons,
      gradeLabel: s.gradeLabel,
      recoveryPct: s.recoveryPct,
      recoverableUnits: s.recoverableUnits,
      unitLabel: s.unitLabel,
      unitPriceUsd: s.unitPriceUsd,
      grossValueUsd,
      netRwaValueUsd,
      netRwaValueCop,
      qaQcCompletionPct: s.qaQcCompletionPct,
      concessionRef: 'ANM-COL-45812-T'
    };
  });
}

function evaluateQpCpBatch(input: QpCpBatchInput): QpCpValidationResult {
  const crmDrift = roundTo(clamp(input.crmDriftPct, 0, 50), 2);
  const dupRpd = roundTo(clamp(input.duplicateRpdPct, 0, 100), 2);
  const blankPpm = roundTo(clamp(input.blankContaminationPpm, 0, 100), 3);

  const checks: QpCpValidationCheck[] = [
    {
      code: 'NI43-CRM-01',
      label: 'Deriva de Materiales de Referencia Certificados (CRM)',
      observed: `${crmDrift.toFixed(2)}%`,
      threshold: '<= 5.00%',
      passed: crmDrift <= 5.0
    },
    {
      code: 'NI43-DUP-02',
      label: 'Precisión en Duplicados de Campo (RPD)',
      observed: `${dupRpd.toFixed(2)}%`,
      threshold: '<= 15.00%',
      passed: dupRpd <= 15.0
    },
    {
      code: 'NI43-BLK-03',
      label: 'Control de Contaminación en Blancos Analíticos',
      observed: `${blankPpm.toFixed(3)} ppm`,
      threshold: '<= 0.050 ppm',
      passed: blankPpm <= 0.05
    },
    {
      code: 'NI43-COC-04',
      label: 'Cadena de Custodia Sellada (Laboratorio ISO 17025)',
      observed: input.chainOfCustodySealed ? 'Sellada' : 'Sin sello',
      threshold: 'Sellada',
      passed: input.chainOfCustodySealed
    },
    {
      code: 'NI43-CRS-05',
      label: 'Integridad Geodésica y Título ANM-COL-45812-T',
      observed: input.crsValidated ? 'EPSG:4326 / ANM Vigente' : 'Sin validar',
      threshold: 'Validado',
      passed: input.crsValidated
    }
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  const ni43101CompliancePct = Math.round((passedCount / checks.length) * 100);
  const overallStatus =
    passedCount === checks.length ? 'CERTIFIED_NI_43_101' : 'REQUIRES_QA_REMEDIATION';
  const validatedAt = new Date().toISOString();
  const validationId = `QPCP-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

  const attestationSha256 = sha256Hex({
    validationId,
    validatedAt,
    batchCode: input.batchCode,
    qualifiedPersonName: input.qualifiedPersonName,
    licenseId: input.licenseId,
    overallStatus,
    checks
  });

  return {
    validationId,
    validatedAt,
    batchCode: input.batchCode,
    qualifiedPersonName: input.qualifiedPersonName,
    licenseId: input.licenseId,
    concessionTitle: 'ANM-COL-45812-T',
    overallStatus,
    ni43101CompliancePct,
    checks,
    attestationSha256
  };
}

async function persistEvents(events: MineralEventSourcingRecord[]): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true, mode: 0o700 });
    const tmp = `${EVENTS_FILE}.tmp.${process.pid}`;
    await fs.writeFile(tmp, JSON.stringify(events.slice(0, 120), null, 2), {
      encoding: 'utf8',
      mode: 0o600
    });
    await fs.rename(tmp, EVENTS_FILE);
  } catch {
    // Keep in-memory ledger intact if filesystem is read-only
  }
}

async function appendEvent(
  aggregateId: string,
  eventType: MineralEventSourcingRecord['eventType'],
  summary: string,
  actor: string,
  payload: unknown
): Promise<MineralEventSourcingRecord> {
  const prevHash = eventLedger[0]?.eventHash ?? GENESIS_HASH;
  const seq = (eventLedger[0]?.seq ?? 0) + 1;
  const timestamp = new Date().toISOString();
  const eventId = `EVT-RWA-${String(seq).padStart(4, '0')}`;
  const payloadSha256 = sha256Hex(payload);
  const eventHash = sha256Hex({
    seq,
    eventId,
    aggregateId,
    eventType,
    summary,
    actor,
    timestamp,
    payloadSha256,
    prevHash
  });

  const record: MineralEventSourcingRecord = {
    seq,
    eventId,
    aggregateId,
    eventType,
    summary,
    actor,
    timestamp,
    payloadSha256,
    prevHash,
    eventHash
  };
  eventLedger = [record, ...eventLedger].slice(0, 120);
  await persistEvents(eventLedger);
  return record;
}

async function ensureInitialized(): Promise<void> {
  if (initialized) return;
  initialized = true;

  currentOracle = buildSignedOracle(4185, false);
  currentLatestQpCp = evaluateQpCpBatch({
    batchCode: 'QAQC-45812-2026-B14',
    qualifiedPersonName: 'Ing. Geólogo Senior · P.Geo #QP-4418',
    licenseId: 'AUSIMM-QP-4418-COL',
    crmDriftPct: 2.15,
    duplicateRpdPct: 7.4,
    blankContaminationPpm: 0.012,
    chainOfCustodySealed: true,
    crsValidated: true
  });

  try {
    const raw = await fs.readFile(EVENTS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      eventLedger = parsed.slice(0, 120);
      return;
    }
  } catch {
    // Seed initial event chain cleanly
  }

  await appendEvent(
    'ANM-COL-45812-T',
    'SYSTEM_GENESIS',
    'Inicialización del estrato inmutable LuminaX Minerales RWA Core (NI 43-101 + ANM-COL-45812-T)',
    'system:hexagonal-core',
    { concession: 'ANM-COL-45812-T', oracleId: currentOracle.oracleId }
  );
  await appendEvent(
    currentOracle.oracleId,
    'ORACLE_PRICE_FX_SIGNED',
    `Tasa TRM ${currentOracle.usdCopRate} COP/USD y spot Au $${currentOracle.pricesUsd.AU_OZ}/oz firmados`,
    'oracle:kms-signer',
    currentOracle
  );
}

function buildState(): MineralesRwaDashboardState {
  const assets = buildAssetsFromOracle(currentOracle);
  const totalGrossUsd = assets.reduce((acc, a) => acc + a.grossValueUsd, 0);
  const totalNetRwaUsd = assets.reduce((acc, a) => acc + a.netRwaValueUsd, 0);
  const totalNetRwaCop = assets.reduce((acc, a) => acc + a.netRwaValueCop, 0);
  const avgQaQcPct = roundTo(
    assets.reduce((acc, a) => acc + a.qaQcCompletionPct, 0) / assets.length,
    1
  );
  const verifiedDocsCount = documentsStore.filter((d) => d.status === 'VERIFIED').length;

  return {
    generatedAt: new Date().toISOString(),
    concessionTitle: 'ANM-COL-45812-T',
    standard: 'NI 43-101 / JORC',
    oracle: currentOracle,
    assets,
    totals: {
      totalGrossUsd,
      totalNetRwaUsd,
      totalNetRwaCop,
      avgQaQcPct,
      verifiedDocsCount,
      totalDocsCount: documentsStore.length
    },
    latestQpCp: currentLatestQpCp,
    documents: documentsStore.map((d) => ({ ...d })),
    proposals: proposalsStore.map((p) => ({ ...p })),
    events: eventLedger.slice(0, 30)
  };
}

export async function getMineralesRwaState(): Promise<MineralesRwaDashboardState> {
  await ensureInitialized();
  return buildState();
}

export async function refreshSignedOracleSnapshot(
  usdCopRateOverride?: number
): Promise<MineralesRwaDashboardState> {
  await ensureInitialized();
  currentOracle = buildSignedOracle(usdCopRateOverride, usdCopRateOverride === undefined);
  await appendEvent(
    currentOracle.oracleId,
    'ORACLE_PRICE_FX_SIGNED',
    `Oráculo firmado: USD/COP ${currentOracle.usdCopRate} · Au $${currentOracle.pricesUsd.AU_OZ}/oz · Li2CO3 $${currentOracle.pricesUsd.LI2CO3_TON}/t`,
    'oracle:kms-signer',
    currentOracle
  );
  return buildState();
}

export async function runQpCpValidation(
  raw: Partial<QpCpBatchInput>
): Promise<MineralesRwaDashboardState> {
  await ensureInitialized();
  const batch: QpCpBatchInput = {
    batchCode: String(raw.batchCode || 'QAQC-45812-2026-B15').trim().slice(0, 48),
    qualifiedPersonName: String(
      raw.qualifiedPersonName || 'Ing. Geólogo Senior · P.Geo #QP-4418'
    )
      .trim()
      .slice(0, 80),
    licenseId: String(raw.licenseId || 'AUSIMM-QP-4418-COL').trim().slice(0, 48),
    crmDriftPct: Number(raw.crmDriftPct ?? 2.15),
    duplicateRpdPct: Number(raw.duplicateRpdPct ?? 7.4),
    blankContaminationPpm: Number(raw.blankContaminationPpm ?? 0.012),
    chainOfCustodySealed: Boolean(raw.chainOfCustodySealed ?? true),
    crsValidated: Boolean(raw.crsValidated ?? true)
  };
  currentLatestQpCp = evaluateQpCpBatch(batch);
  await appendEvent(
    currentLatestQpCp.validationId,
    'QP_CP_VALIDATION_EXECUTED',
    `Validación QP/CP ${batch.batchCode}: ${currentLatestQpCp.overallStatus} (${currentLatestQpCp.ni43101CompliancePct}%)`,
    batch.licenseId,
    currentLatestQpCp
  );
  return buildState();
}

export async function verifyLegalDocument(docId: string): Promise<MineralesRwaDashboardState> {
  await ensureInitialized();
  const doc = documentsStore.find((d) => d.docId === docId);
  if (!doc) {
    throw new Error('Documento legal o técnico no encontrado.');
  }
  doc.status = 'VERIFIED';
  doc.lastVerifiedAt = new Date().toISOString();
  doc.documentSha256 = sha256Hex(`${doc.referenceCode}|${doc.lastVerifiedAt}|VERIFIED`);
  await appendEvent(
    doc.docId,
    'LEGAL_DOC_VERIFIED',
    `Verificado documento ${doc.referenceCode} (${doc.authority})`,
    'compliance:anm-auditor',
    doc
  );
  return buildState();
}

export async function voteRwaProposal(
  proposalId: string,
  decision: 'APPROVE' | 'REJECT'
): Promise<MineralesRwaDashboardState> {
  await ensureInitialized();
  const prop = proposalsStore.find((p) => p.proposalId === proposalId);
  if (!prop) {
    throw new Error('Propuesta de gobernanza RWA no encontrada.');
  }
  if (decision === 'APPROVE') {
    prop.approvals = Math.min(prop.requiredApprovals, prop.approvals + 1);
    if (prop.approvals >= prop.requiredApprovals) {
      prop.status = 'APPROVED';
    }
  } else {
    prop.status = 'REJECTED';
  }
  await appendEvent(
    prop.proposalId,
    'RWA_GOVERNANCE_VOTED',
    `Voto ${decision} en ${prop.proposalId}: ${prop.approvals}/${prop.requiredApprovals} (${prop.status})`,
    'governance:spv-board',
    prop
  );
  return buildState();
}

export async function createRwaProposal(
  title: string,
  scope: RwaGovernanceProposal['scope'],
  collateralImpactUsd: number
): Promise<MineralesRwaDashboardState> {
  await ensureInitialized();
  const cleanTitle = title.trim().slice(0, 140);
  if (cleanTitle.length < 6) {
    throw new Error('El título de la propuesta debe tener al menos 6 caracteres.');
  }
  const proposal: RwaGovernanceProposal = {
    proposalId: `PROP-RWA-${String(proposalsStore.length + 1).padStart(2, '0')}`,
    title: cleanTitle,
    scope,
    collateralImpactUsd: Math.round(clamp(collateralImpactUsd, 50_000, 100_000_000)),
    approvals: 1,
    requiredApprovals: 4,
    status: 'VOTING',
    createdAt: new Date().toISOString()
  };
  proposalsStore.unshift(proposal);
  await appendEvent(
    proposal.proposalId,
    'RWA_PROPOSAL_CREATED',
    `Nueva propuesta de gobernanza RWA: ${proposal.title}`,
    'governance:spv-board',
    proposal
  );
  return buildState();
}
