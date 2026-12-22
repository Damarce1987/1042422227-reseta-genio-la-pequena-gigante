import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

export type BasinId =
  | 'SUBANDEAN_CONVERGENCE_CORRIDOR'
  | 'GUYANA_SHIELD_GREENBELT'
  | 'PATAGONIA_CRITICAL_BASIN';

export type MaskZone = 'GREEN' | 'YELLOW' | 'RED';

export interface IctWeights {
  geoChem: number;
  faultConv: number;
  spectralIdx: number;
  hydroBalance: number;
  tectonicStab: number;
  infraProx: number;
  regClarity: number;
  envResilience: number;
}

export interface FinancialParameters {
  baseCapexUsd: number;
  unitSurveyCostUsd: number;
  discountRatePct: number;
  horizonYears: number;
  grossReservePotentialUsd: number;
}

export interface NexusEvaluationInput {
  basinId: BasinId;
  weights: IctWeights;
  financial: FinancialParameters;
  eremConfidenceThreshold: number;
  operatorNote?: string;
}

export interface TerritorialCellVariables {
  geoChem: number;
  faultConv: number;
  spectralIdx: number;
  hydroBalance: number;
  tectonicStab: number;
  infraProx: number;
  regClarity: number;
  envResilience: number;
}

export interface Erem4dHorizonPoint {
  horizonLabel: string;
  yearOffset: number;
  convergenceProbability: number;
  epistemicUncertainty: number;
}

export interface TerritorialCellResult {
  cellId: string;
  row: number;
  col: number;
  latDeg: number;
  lonDeg: number;
  epsgCode: 'EPSG:4326';
  maskZone: MaskZone;
  exclusionReason: string | null;
  variables: TerritorialCellVariables;
  ictRaw: number;
  ictAdjusted: number;
  eremProbability: number;
  eremOverlapScore: number;
  eremUncertainty: number;
  eremHorizons: Erem4dHorizonPoint[];
  sfmUsd: number;
  ive: number;
  ifl: number;
  vtaUsd: number;
  prunedSavingsUsd: number;
  priorityRank: number | null;
}

export interface VeriTrustAuditEntry {
  seq: number;
  auditId: string;
  timestamp: string;
  basinId: BasinId;
  topCellId: string;
  meanIctOptimal: number;
  totalVtaUsd: number;
  negativeSpaceSavingsUsd: number;
  avgIveOptimal: number;
  avgIflOptimal: number;
  eremOverlapPct: number;
  inputDigestSha256: string;
  prevHash: string;
  auditHash: string;
  operatorNote: string;
}

export interface NexusCoreEvaluationResult {
  evaluatedAt: string;
  basin: {
    id: BasinId;
    name: string;
    regionLabel: string;
    centerLat: number;
    centerLon: number;
    postgisLayer: string;
  };
  normalizedWeights: IctWeights;
  financial: FinancialParameters;
  eremConfidenceThreshold: number;
  summary: {
    totalCells: number;
    greenCount: number;
    yellowCount: number;
    redExcludedCount: number;
    meanIctOptimal: number;
    meanEremProbability: number;
    totalVtaUsd: number;
    totalSfmUsd: number;
    avgIveOptimal: number;
    avgIflOptimal: number;
    negativeSpaceSavingsUsd: number;
    searchSpaceReductionPct: number;
    topCandidateCellId: string;
    topCandidateVtaUsd: number;
  };
  eremHorizonCurve: Erem4dHorizonPoint[];
  cells: TerritorialCellResult[];
  latestAudit: VeriTrustAuditEntry;
  auditTrail: VeriTrustAuditEntry[];
}

export const DEFAULT_ICT_WEIGHTS: IctWeights = {
  geoChem: 0.18,
  faultConv: 0.14,
  spectralIdx: 0.15,
  hydroBalance: 0.12,
  tectonicStab: 0.13,
  infraProx: 0.1,
  regClarity: 0.09,
  envResilience: 0.09
};

export const DEFAULT_FINANCIAL_PARAMS: FinancialParameters = {
  baseCapexUsd: 1_850_000,
  unitSurveyCostUsd: 245_000,
  discountRatePct: 9.5,
  horizonYears: 8,
  grossReservePotentialUsd: 9_400_000
};

interface BasinDefinition {
  id: BasinId;
  name: string;
  regionLabel: string;
  centerLat: number;
  centerLon: number;
  postgisLayer: string;
  seedBias: number;
  redMaskIndices: Set<number>;
  yellowMaskIndices: Set<number>;
  redReasons: Record<number, string>;
}

const BASIN_DEFINITIONS: Record<BasinId, BasinDefinition> = {
  SUBANDEAN_CONVERGENCE_CORRIDOR: {
    id: 'SUBANDEAN_CONVERGENCE_CORRIDOR',
    name: 'Corredor Subandino Central',
    regionLabel: 'Cordillera Oriental · EPSG:4326',
    centerLat: 5.42,
    centerLon: -73.68,
    postgisLayer: 'postgis.luminax_subandean_v4',
    seedBias: 0.04,
    redMaskIndices: new Set([0, 1, 6, 17, 22, 23]),
    yellowMaskIndices: new Set([3, 7, 11, 12, 18, 20]),
    redReasons: {
      0: 'Zona de recarga hídrica protegida (Páramo / Humedal Ramsar)',
      1: 'Falla activa Tectonic Oracle (desplazamiento > 2.8m)',
      6: 'Corredor de reserva forestal nacional (Exclusión RT-4326)',
      17: 'Amortiguamiento de cuenca municipal y acueducto',
      22: 'Pendiente geotécnica crítica > 42° con riesgo de remoción',
      23: 'Zona de exclusión legal por título cultural protegido'
    }
  },
  GUYANA_SHIELD_GREENBELT: {
    id: 'GUYANA_SHIELD_GREENBELT',
    name: 'Cinturón Verde Escudo Guayanés',
    regionLabel: 'Basamento Proterozoico · EPSG:4326',
    centerLat: 4.86,
    centerLon: -67.42,
    postgisLayer: 'postgis.luminax_guayana_shield_v4',
    seedBias: 0.06,
    redMaskIndices: new Set([0, 5, 11, 12, 18, 19, 23]),
    yellowMaskIndices: new Set([2, 6, 9, 14, 21]),
    redReasons: {
      0: 'Resguardo indígena protegido (Consentimiento previo requerido)',
      5: 'Sistema fluvial Orinoco — Franja Ramsar estricta',
      11: 'Área de conservación de biodiversidad crítica',
      12: 'Corredor fluvial de inundación estacional severa',
      18: 'Parque Nacional natural — Exclusión legal absoluta',
      19: 'Zona tampón hidrológica de microcuenca',
      23: 'Restricción catastral de dominio público no concesionable'
    }
  },
  PATAGONIA_CRITICAL_BASIN: {
    id: 'PATAGONIA_CRITICAL_BASIN',
    name: 'Cuenca Austral de Minerales Críticos',
    regionLabel: 'Macizo Deseado · EPSG:4326',
    centerLat: -46.78,
    centerLon: -68.94,
    postgisLayer: 'postgis.luminax_patagonia_basin_v4',
    seedBias: 0.03,
    redMaskIndices: new Set([1, 4, 6, 13, 18, 22]),
    yellowMaskIndices: new Set([0, 5, 8, 15, 19, 21]),
    redReasons: {
      1: 'Glaciar periglacial protegido por Ley 26.639',
      4: 'Reserva natural esteparia — Exclusión ambiental RT-4326',
      6: 'Falla sísmica profunda activa (PGA > 0.34g)',
      13: 'Humedal altoandino de nidificación protegido',
      18: 'Zona de servidumbre eólica y red de alta tensión',
      22: 'Pendiente criogénica inestable (> 38°)'
    }
  }
};

const DATA_DIR = path.resolve(process.cwd(), 'data');
const VERITRUST_AUDIT_FILE = path.join(DATA_DIR, 'nexus_core_veritrust.json');
const GENESIS_HASH = '0000000000000000000000000000000000000000000000000000000000000000';

let inMemoryAuditTrail: VeriTrustAuditEntry[] = [];
let auditInitialized = false;

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function roundTo(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function deterministicSignal(basinId: string, cellIndex: number, channel: number): number {
  const digest = crypto
    .createHash('sha256')
    .update(`${basinId}|cell=${cellIndex}|ch=${channel}`)
    .digest();
  const intVal = digest.readUInt32BE(0);
  // Map smoothly to [0.52, 0.96] for credible positive convergence signals with realistic variance
  const unit = intVal / 0xffffffff;
  return 0.52 + unit * 0.44;
}

export function normalizeIctWeights(raw: Partial<IctWeights> | undefined): IctWeights {
  const safe: IctWeights = {
    geoChem: clamp(Number(raw?.geoChem ?? DEFAULT_ICT_WEIGHTS.geoChem), 0.01, 10),
    faultConv: clamp(Number(raw?.faultConv ?? DEFAULT_ICT_WEIGHTS.faultConv), 0.01, 10),
    spectralIdx: clamp(Number(raw?.spectralIdx ?? DEFAULT_ICT_WEIGHTS.spectralIdx), 0.01, 10),
    hydroBalance: clamp(Number(raw?.hydroBalance ?? DEFAULT_ICT_WEIGHTS.hydroBalance), 0.01, 10),
    tectonicStab: clamp(Number(raw?.tectonicStab ?? DEFAULT_ICT_WEIGHTS.tectonicStab), 0.01, 10),
    infraProx: clamp(Number(raw?.infraProx ?? DEFAULT_ICT_WEIGHTS.infraProx), 0.01, 10),
    regClarity: clamp(Number(raw?.regClarity ?? DEFAULT_ICT_WEIGHTS.regClarity), 0.01, 10),
    envResilience: clamp(Number(raw?.envResilience ?? DEFAULT_ICT_WEIGHTS.envResilience), 0.01, 10)
  };
  const sum =
    safe.geoChem +
    safe.faultConv +
    safe.spectralIdx +
    safe.hydroBalance +
    safe.tectonicStab +
    safe.infraProx +
    safe.regClarity +
    safe.envResilience;

  return {
    geoChem: roundTo(safe.geoChem / sum, 4),
    faultConv: roundTo(safe.faultConv / sum, 4),
    spectralIdx: roundTo(safe.spectralIdx / sum, 4),
    hydroBalance: roundTo(safe.hydroBalance / sum, 4),
    tectonicStab: roundTo(safe.tectonicStab / sum, 4),
    infraProx: roundTo(safe.infraProx / sum, 4),
    regClarity: roundTo(safe.regClarity / sum, 4),
    envResilience: roundTo(safe.envResilience / sum, 4)
  };
}

export function sanitizeFinancialParams(
  raw: Partial<FinancialParameters> | undefined
): FinancialParameters {
  return {
    baseCapexUsd: Math.round(
      clamp(Number(raw?.baseCapexUsd ?? DEFAULT_FINANCIAL_PARAMS.baseCapexUsd), 250_000, 50_000_000)
    ),
    unitSurveyCostUsd: Math.round(
      clamp(
        Number(raw?.unitSurveyCostUsd ?? DEFAULT_FINANCIAL_PARAMS.unitSurveyCostUsd),
        25_000,
        5_000_000
      )
    ),
    discountRatePct: roundTo(
      clamp(Number(raw?.discountRatePct ?? DEFAULT_FINANCIAL_PARAMS.discountRatePct), 3, 24),
      2
    ),
    horizonYears: Math.round(
      clamp(Number(raw?.horizonYears ?? DEFAULT_FINANCIAL_PARAMS.horizonYears), 3, 20)
    ),
    grossReservePotentialUsd: Math.round(
      clamp(
        Number(raw?.grossReservePotentialUsd ?? DEFAULT_FINANCIAL_PARAMS.grossReservePotentialUsd),
        1_000_000,
        150_000_000
      )
    )
  };
}

async function loadVeriTrustAudit(): Promise<VeriTrustAuditEntry[]> {
  if (auditInitialized) return inMemoryAuditTrail;
  auditInitialized = true;
  try {
    const raw = await fs.readFile(VERITRUST_AUDIT_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      inMemoryAuditTrail = parsed.slice(0, 100);
    }
  } catch {
    inMemoryAuditTrail = [];
  }
  return inMemoryAuditTrail;
}

async function persistVeriTrustAudit(entries: VeriTrustAuditEntry[]): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true, mode: 0o700 });
    const tmpFile = `${VERITRUST_AUDIT_FILE}.tmp.${process.pid}`;
    await fs.writeFile(tmpFile, JSON.stringify(entries.slice(0, 100), null, 2), {
      encoding: 'utf8',
      mode: 0o600
    });
    await fs.rename(tmpFile, VERITRUST_AUDIT_FILE);
  } catch {
    // Graceful degradation if disk is temporarily read-only; in-memory ledger stays authoritative
  }
}

function buildCellVariables(basin: BasinDefinition, index: number): TerritorialCellVariables {
  const row = Math.floor(index / 6);
  const col = index % 6;
  // Spatial coherence gradient toward center-east convergence ridge
  const ridgeBoost = Math.exp(-((row - 1.5) ** 2 + (col - 3.0) ** 2) / 7.5) * 0.14;
  const bias = basin.seedBias + ridgeBoost;

  return {
    geoChem: roundTo(clamp(deterministicSignal(basin.id, index, 1) + bias * 0.8, 0.35, 0.98), 4),
    faultConv: roundTo(clamp(deterministicSignal(basin.id, index, 2) + bias * 0.7, 0.35, 0.98), 4),
    spectralIdx: roundTo(clamp(deterministicSignal(basin.id, index, 3) + bias * 0.75, 0.35, 0.98), 4),
    hydroBalance: roundTo(clamp(deterministicSignal(basin.id, index, 4) + bias * 0.5, 0.35, 0.97), 4),
    tectonicStab: roundTo(clamp(deterministicSignal(basin.id, index, 5) + bias * 0.6, 0.4, 0.98), 4),
    infraProx: roundTo(clamp(deterministicSignal(basin.id, index, 6) + bias * 0.4, 0.35, 0.96), 4),
    regClarity: roundTo(clamp(deterministicSignal(basin.id, index, 7) + bias * 0.45, 0.4, 0.97), 4),
    envResilience: roundTo(clamp(deterministicSignal(basin.id, index, 8) + bias * 0.5, 0.38, 0.98), 4)
  };
}

function computeBayesianEremOverlap(
  vars: TerritorialCellVariables,
  maskZone: MaskZone
): { probability: number; overlapScore: number; uncertainty: number; horizons: Erem4dHorizonPoint[] } {
  // Three independent evidence planes fused via log-odds (GeoBio, Tectonic, Spectral)
  const eGeoBio = clamp(0.45 * vars.geoChem + 0.3 * vars.hydroBalance + 0.25 * vars.envResilience, 0.12, 0.97);
  const eTectonic = clamp(0.55 * vars.faultConv + 0.45 * vars.tectonicStab, 0.12, 0.97);
  const eSpectral = clamp(0.65 * vars.spectralIdx + 0.35 * vars.regClarity, 0.12, 0.97);

  // Prior convergence probability modulated by RT-4326 environmental zone
  const prior = maskZone === 'RED' ? 0.08 : maskZone === 'YELLOW' ? 0.34 : 0.48;
  const toOdds = (p: number) => p / (1 - p);

  const lr1 = toOdds(eGeoBio) / toOdds(0.5);
  const lr2 = toOdds(eTectonic) / toOdds(0.5);
  const lr3 = toOdds(eSpectral) / toOdds(0.5);

  const posteriorOdds = toOdds(prior) * Math.pow(lr1 * lr2 * lr3, 0.72);
  const posteriorProb = clamp(posteriorOdds / (1 + posteriorOdds), 0.02, 0.985);

  // Pairwise indicator concordance (overlap strength across all 3 planes)
  const overlapScore = clamp(
    Math.cbrt(eGeoBio * eTectonic * eSpectral) * (maskZone === 'RED' ? 0.25 : 1.0),
    0.04,
    0.97
  );

  const spread = Math.max(eGeoBio, eTectonic, eSpectral) - Math.min(eGeoBio, eTectonic, eSpectral);
  const uncertainty = roundTo(clamp(0.03 + spread * 0.28 + (maskZone === 'YELLOW' ? 0.035 : 0), 0.025, 0.28), 4);

  const horizonSpecs = [
    { label: 't0 (Actual)', year: 0, drift: 0 },
    { label: '+1 Año', year: 1, drift: 0.015 },
    { label: '+3 Años', year: 3, drift: 0.028 },
    { label: '+5 Años', year: 5, drift: 0.036 }
  ];

  const horizons: Erem4dHorizonPoint[] = horizonSpecs.map((h) => ({
    horizonLabel: h.label,
    yearOffset: h.year,
    convergenceProbability: roundTo(
      clamp(posteriorProb + (maskZone === 'GREEN' ? h.drift : -h.drift * 0.35), 0.02, 0.99),
      4
    ),
    epistemicUncertainty: roundTo(clamp(uncertainty * (1 - h.year * 0.06), 0.02, 0.3), 4)
  }));

  return {
    probability: roundTo(posteriorProb, 4),
    overlapScore: roundTo(overlapScore, 4),
    uncertainty,
    horizons
  };
}

function computeFinancialMetrics(
  ictAdj: number,
  eremProb: number,
  eremUncertainty: number,
  vars: TerritorialCellVariables,
  maskZone: MaskZone,
  fin: FinancialParameters
): { sfmUsd: number; ive: number; ifl: number; vtaUsd: number; prunedSavingsUsd: number } {
  if (maskZone === 'RED') {
    return {
      sfmUsd: 0,
      ive: 0,
      ifl: 0,
      vtaUsd: 0,
      prunedSavingsUsd: fin.unitSurveyCostUsd
    };
  }

  const r = fin.discountRatePct / 100;
  const n = fin.horizonYears;
  const annuityFactor = r > 0 ? (1 - Math.pow(1 + r, -n)) / r : n;

  const mitigationCost = maskZone === 'YELLOW' ? fin.baseCapexUsd * 0.18 : fin.baseCapexUsd * 0.04;
  const effectiveCapex = fin.baseCapexUsd + mitigationCost;

  // Expected annual net cash flow scaled by territorial convergence & EREM posterior probability
  const grossAnnualValue = (fin.grossReservePotentialUsd / n) * (0.65 + 0.55 * ictAdj) * eremProb;
  const annualOpex = grossAnnualValue * (0.28 + (1 - vars.infraProx) * 0.14);
  const annualNetCashFlow = Math.max(0, grossAnnualValue - annualOpex);
  const pvCashFlows = annualNetCashFlow * annuityFactor;

  const sfmUsd = Math.round(pvCashFlows - effectiveCapex);
  const ive = roundTo(pvCashFlows / Math.max(1, effectiveCapex), 3);

  // Flexibility & Liquidity Index (IFL): sensitivity to +/-2% discount shock + regulatory/infra liquidity
  const shockedR = (fin.discountRatePct + 2.5) / 100;
  const shockedAnnuity = (1 - Math.pow(1 + shockedR, -n)) / shockedR;
  const shockRetention = clamp(shockedAnnuity / Math.max(0.01, annuityFactor), 0.5, 0.99);
  const ifl = roundTo(
    clamp(0.45 * shockRetention + 0.3 * vars.infraProx + 0.25 * vars.regClarity, 0.15, 0.98),
    3
  );

  // Valor Territorial Ajustado (VTA)
  const tectonicDiscount = clamp((1 - vars.tectonicStab) * 0.45 + eremUncertainty * 0.35, 0.02, 0.35);
  const esgComplianceReserve = Math.round(fin.baseCapexUsd * (maskZone === 'YELLOW' ? 0.05 : 0.02));
  const vtaUsd = Math.round(Math.max(0, sfmUsd * ictAdj * (1 - tectonicDiscount) - esgComplianceReserve));

  return {
    sfmUsd,
    ive,
    ifl,
    vtaUsd,
    prunedSavingsUsd: 0
  };
}

export async function evaluateNexusCoreDecision(
  rawInput?: Partial<NexusEvaluationInput>
): Promise<NexusCoreEvaluationResult> {
  const auditHistory = await loadVeriTrustAudit();

  const basinId: BasinId =
    rawInput?.basinId && rawInput.basinId in BASIN_DEFINITIONS
      ? rawInput.basinId
      : 'SUBANDEAN_CONVERGENCE_CORRIDOR';
  const basin = BASIN_DEFINITIONS[basinId];
  const weights = normalizeIctWeights(rawInput?.weights);
  const financial = sanitizeFinancialParams(rawInput?.financial);
  const eremConfidenceThreshold = roundTo(
    clamp(Number(rawInput?.eremConfidenceThreshold ?? 0.68), 0.3, 0.95),
    2
  );
  const operatorNote = String(rawInput?.operatorNote ?? 'Evaluación estándar GeoBio-Intell + Financial Oracle')
    .trim()
    .slice(0, 180);

  const cells: TerritorialCellResult[] = [];
  for (let idx = 0; idx < 24; idx += 1) {
    const row = Math.floor(idx / 6);
    const col = idx % 6;
    const latDeg = roundTo(basin.centerLat + (1.5 - row) * 0.085, 4);
    const lonDeg = roundTo(basin.centerLon + (col - 2.5) * 0.095, 4);

    const maskZone: MaskZone = basin.redMaskIndices.has(idx)
      ? 'RED'
      : basin.yellowMaskIndices.has(idx)
        ? 'YELLOW'
        : 'GREEN';

    const variables = buildCellVariables(basin, idx);

    const ictRaw = roundTo(
      variables.geoChem * weights.geoChem +
        variables.faultConv * weights.faultConv +
        variables.spectralIdx * weights.spectralIdx +
        variables.hydroBalance * weights.hydroBalance +
        variables.tectonicStab * weights.tectonicStab +
        variables.infraProx * weights.infraProx +
        variables.regClarity * weights.regClarity +
        variables.envResilience * weights.envResilience,
      4
    );

    const maskMultiplier = maskZone === 'RED' ? 0 : maskZone === 'YELLOW' ? 0.88 : 1.0;
    const ictAdjusted = roundTo(ictRaw * maskMultiplier, 4);

    const erem = computeBayesianEremOverlap(variables, maskZone);
    const finMetrics = computeFinancialMetrics(
      ictAdjusted,
      erem.probability,
      erem.uncertainty,
      variables,
      maskZone,
      financial
    );

    cells.push({
      cellId: `RT4326-R${row + 1}C${col + 1}`,
      row,
      col,
      latDeg,
      lonDeg,
      epsgCode: 'EPSG:4326',
      maskZone,
      exclusionReason: maskZone === 'RED' ? basin.redReasons[idx] ?? 'Exclusión ambiental estricta RT-4326' : null,
      variables,
      ictRaw,
      ictAdjusted,
      eremProbability: erem.probability,
      eremOverlapScore: erem.overlapScore,
      eremUncertainty: erem.uncertainty,
      eremHorizons: erem.horizons,
      sfmUsd: finMetrics.sfmUsd,
      ive: finMetrics.ive,
      ifl: finMetrics.ifl,
      vtaUsd: finMetrics.vtaUsd,
      prunedSavingsUsd: finMetrics.prunedSavingsUsd,
      priorityRank: null
    });
  }

  // Rank viable non-Red cells meeting EREM confidence threshold (then remaining non-Red cells)
  const viableCells = cells
    .filter((c) => c.maskZone !== 'RED')
    .sort((a, b) => {
      const aAbove = a.eremProbability >= eremConfidenceThreshold ? 1 : 0;
      const bAbove = b.eremProbability >= eremConfidenceThreshold ? 1 : 0;
      if (aAbove !== bAbove) return bAbove - aAbove;
      return b.vtaUsd - a.vtaUsd;
    });

  viableCells.forEach((cell, idx) => {
    cell.priorityRank = idx + 1;
  });

  const greenCount = cells.filter((c) => c.maskZone === 'GREEN').length;
  const yellowCount = cells.filter((c) => c.maskZone === 'YELLOW').length;
  const redExcludedCount = cells.filter((c) => c.maskZone === 'RED').length;

  const optimalCells = cells.filter((c) => c.maskZone !== 'RED');
  const meanIctOptimal =
    optimalCells.length > 0
      ? roundTo(optimalCells.reduce((acc, c) => acc + c.ictAdjusted, 0) / optimalCells.length, 4)
      : 0;
  const meanEremProbability =
    optimalCells.length > 0
      ? roundTo(optimalCells.reduce((acc, c) => acc + c.eremProbability, 0) / optimalCells.length, 4)
      : 0;
  const totalVtaUsd = optimalCells.reduce((acc, c) => acc + c.vtaUsd, 0);
  const totalSfmUsd = optimalCells.reduce((acc, c) => acc + Math.max(0, c.sfmUsd), 0);
  const avgIveOptimal =
    optimalCells.length > 0
      ? roundTo(optimalCells.reduce((acc, c) => acc + c.ive, 0) / optimalCells.length, 3)
      : 0;
  const avgIflOptimal =
    optimalCells.length > 0
      ? roundTo(optimalCells.reduce((acc, c) => acc + c.ifl, 0) / optimalCells.length, 3)
      : 0;

  const negativeSpaceSavingsUsd = cells.reduce((acc, c) => acc + c.prunedSavingsUsd, 0);
  const searchSpaceReductionPct = roundTo((redExcludedCount / cells.length) * 100, 1);

  const topCandidate = viableCells[0] ?? cells[0];

  // Aggregate EREM 4D horizon curve across optimal cells
  const eremHorizonCurve: Erem4dHorizonPoint[] = [0, 1, 2, 3].map((hIdx) => {
    const label = topCandidate.eremHorizons[hIdx]?.horizonLabel ?? `t+${hIdx}`;
    const yearOffset = topCandidate.eremHorizons[hIdx]?.yearOffset ?? hIdx;
    const avgProb =
      optimalCells.length > 0
        ? optimalCells.reduce((acc, c) => acc + (c.eremHorizons[hIdx]?.convergenceProbability ?? 0), 0) /
          optimalCells.length
        : 0;
    const avgUnc =
      optimalCells.length > 0
        ? optimalCells.reduce((acc, c) => acc + (c.eremHorizons[hIdx]?.epistemicUncertainty ?? 0), 0) /
          optimalCells.length
        : 0;
    return {
      horizonLabel: label,
      yearOffset,
      convergenceProbability: roundTo(avgProb, 4),
      epistemicUncertainty: roundTo(avgUnc, 4)
    };
  });

  const evaluatedAt = new Date().toISOString();
  const inputDigestSha256 = crypto
    .createHash('sha256')
    .update(JSON.stringify({ basinId, weights, financial, eremConfidenceThreshold, operatorNote }))
    .digest('hex');

  const prevHash = auditHistory[0]?.auditHash ?? GENESIS_HASH;
  const seq = (auditHistory[0]?.seq ?? 0) + 1;
  const auditId = `VT-NC-${String(seq).padStart(4, '0')}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

  const auditPayloadForHash = {
    seq,
    auditId,
    timestamp: evaluatedAt,
    basinId,
    topCellId: topCandidate.cellId,
    meanIctOptimal,
    totalVtaUsd,
    negativeSpaceSavingsUsd,
    avgIveOptimal,
    avgIflOptimal,
    eremOverlapPct: roundTo(meanEremProbability * 100, 1),
    inputDigestSha256,
    prevHash,
    operatorNote
  };

  const auditHash = crypto
    .createHash('sha256')
    .update(JSON.stringify(auditPayloadForHash))
    .digest('hex');

  const latestAudit: VeriTrustAuditEntry = {
    ...auditPayloadForHash,
    auditHash
  };

  inMemoryAuditTrail = [latestAudit, ...auditHistory].slice(0, 100);
  await persistVeriTrustAudit(inMemoryAuditTrail);

  return {
    evaluatedAt,
    basin: {
      id: basin.id,
      name: basin.name,
      regionLabel: basin.regionLabel,
      centerLat: basin.centerLat,
      centerLon: basin.centerLon,
      postgisLayer: basin.postgisLayer
    },
    normalizedWeights: weights,
    financial,
    eremConfidenceThreshold,
    summary: {
      totalCells: cells.length,
      greenCount,
      yellowCount,
      redExcludedCount,
      meanIctOptimal,
      meanEremProbability,
      totalVtaUsd,
      totalSfmUsd,
      avgIveOptimal,
      avgIflOptimal,
      negativeSpaceSavingsUsd,
      searchSpaceReductionPct,
      topCandidateCellId: topCandidate.cellId,
      topCandidateVtaUsd: topCandidate.vtaUsd
    },
    eremHorizonCurve,
    cells,
    latestAudit,
    auditTrail: inMemoryAuditTrail.slice(0, 20)
  };
}

export async function getVeriTrustAuditTrail(): Promise<VeriTrustAuditEntry[]> {
  const trail = await loadVeriTrustAudit();
  return trail.slice(0, 25);
}
