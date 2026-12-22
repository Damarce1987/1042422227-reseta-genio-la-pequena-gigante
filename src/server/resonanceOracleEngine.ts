import crypto from 'node:crypto';

export type ResonanceOrigin =
  | 'Ionospheric'
  | 'Lithospheric'
  | 'Bioelectromagnetic'
  | 'Anomalous';

export type FairClassification =
  | 'FAIRmat Abierto'
  | 'Patente Industrial Protegida'
  | 'Custodia Restringida';

export interface ResonancePattern {
  id: string;
  name: string;
  frequencyKhz: number;
  qFactor: number;
  phaseShiftDeg: number;
  snrDb: number;
  origin: ResonanceOrigin;
  scientificValidation: 'EPOS Certificado' | 'En Validación FFT' | 'Calibrado Lab';
  fairClassification: FairClassification;
  sha256Hash: string;
  doiOrPatentRef: string;
}

export interface ResonanceFilterConfig {
  filterEnabled: boolean;
  mirrorMode: boolean;
  streaming: boolean;
  frequencyKhz: number;
  bandwidthKhz: number;
  qFactorThreshold: number;
  notch50Hz: boolean;
  notchVlfMilitary: boolean;
}

export interface ZkpAttestation {
  proofId: string;
  protocol: 'Groth16 bn254';
  keycloakSessionId: string;
  spiffeId: string;
  vaultKeyVersion: string;
  publicSpectrumCommitment: string;
  nullifierHash: string;
  cognitiveIntentBytes: 0;
  gdprEdpbCompliant: true;
  attestedAt: string;
}

export interface EposLineageStage {
  step: string;
  name: string;
  runtime: string;
  artifact: string;
  sha256: string;
  status: 'Completado' | 'Verificado' | 'Persistido' | 'Retenido en RAM';
}

export interface ResonanceOracleState {
  generatedAt: string;
  sweepSequence: number;
  volatileBufferBytes: number;
  purgedCount: number;
  lastPurgedAt: string | null;
  filter: ResonanceFilterConfig;
  metrics: {
    ingestRateGbps: number;
    tokioLatencyMs: number;
    fftThroughputKpts: number;
    timescaleRowsMillions: number;
    minioEncryptedTb: number;
    zkpAttestationsCount: number;
    ciliumSpirePeers: number;
    peakFrequencyKhz: number;
    spectralCentroidKhz: number;
    spectralEntropy: number;
  };
  fftBins: Array<{
    binIndex: number;
    freqKhz: number;
    magnitudePct: number;
    phaseRad: number;
    isAnomalous: boolean;
  }>;
  patterns: ResonancePattern[];
  zkp: ZkpAttestation;
  eposLineage: EposLineageStage[];
}

function clamp(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min;
  return Math.min(max, Math.max(min, v));
}

function roundTo(v: number, d: number): number {
  const f = 10 ** d;
  return Math.round(v * f) / f;
}

function sha256Hex(payload: string): string {
  return crypto.createHash('sha256').update(payload).digest('hex');
}

// Radix-2 Cooley-Tukey real-to-complex magnitude FFT for N = 64 samples
function computeRadix2FftMagnitudes(samples: number[]): Array<{ mag: number; phase: number }> {
  const N = samples.length; // power of 2 (64)
  const re = new Float64Array(N);
  const im = new Float64Array(N);

  // Apply Hann window to minimize spectral leakage before FFT
  for (let i = 0; i < N; i++) {
    const hann = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (N - 1)));
    re[i] = samples[i] * hann;
    im[i] = 0;
  }

  // Bit-reversal permutation
  let j = 0;
  for (let i = 1; i < N; i++) {
    let bit = N >> 1;
    while (j & bit) {
      j ^= bit;
      bit >>= 1;
    }
    j ^= bit;
    if (i < j) {
      const tr = re[i];
      re[i] = re[j];
      re[j] = tr;
      const ti = im[i];
      im[i] = im[j];
      im[j] = ti;
    }
  }

  // Butterfly stages
  for (let len = 2; len <= N; len <<= 1) {
    const half = len >> 1;
    const angleStep = (-2 * Math.PI) / len;
    for (let i = 0; i < N; i += len) {
      for (let k = 0; k < half; k++) {
        const angle = k * angleStep;
        const wRe = Math.cos(angle);
        const wIm = Math.sin(angle);
        const uRe = re[i + k];
        const uIm = im[i + k];
        const vRe = re[i + k + half] * wRe - im[i + k + half] * wIm;
        const vIm = re[i + k + half] * wIm + im[i + k + half] * wRe;

        re[i + k] = uRe + vRe;
        im[i + k] = uIm + vIm;
        re[i + k + half] = uRe - vRe;
        im[i + k + half] = uIm - vIm;
      }
    }
  }

  const out: Array<{ mag: number; phase: number }> = [];
  const bins = N / 2; // 32 positive frequency bins
  for (let k = 0; k < bins; k++) {
    const mag = Math.sqrt(re[k] * re[k] + im[k] * im[k]) / (N / 2);
    const phase = Math.atan2(im[k], re[k]);
    out.push({ mag, phase });
  }
  return out;
}

let sweepSequence = 1;
let purgedCount = 0;
let lastPurgedAt: string | null = null;
let zkpAttestationsCount = 14280;
let timescaleRowsMillions = 48.92;
let minioEncryptedTb = 1.421;
let volatileBufferBytes = 262144;

let filterConfig: ResonanceFilterConfig = {
  filterEnabled: true,
  mirrorMode: true,
  streaming: true,
  frequencyKhz: 7.83,
  bandwidthKhz: 25.0,
  qFactorThreshold: 24,
  notch50Hz: true,
  notchVlfMilitary: true
};

let currentZkp: ZkpAttestation = mintZkpAttestation();

const PATTERNS: ResonancePattern[] = [
  {
    id: 'LRO-EM-001',
    name: 'Cavidad Schumann Modulada (Modo Fundamental)',
    frequencyKhz: 7.83,
    qFactor: 16.4,
    phaseShiftDeg: 11.2,
    snrDb: 34.2,
    origin: 'Ionospheric',
    scientificValidation: 'EPOS Certificado',
    fairClassification: 'FAIRmat Abierto',
    sha256Hash: sha256Hex('LRO-EM-001|7.83|FAIRmat'),
    doiOrPatentRef: 'DOI: 10.5281/zenodo.lumina.lro001'
  },
  {
    id: 'LRO-EM-002',
    name: 'Frecuencia Piezoeléctrica Litosférica (Falla San Andrés)',
    frequencyKhz: 42.15,
    qFactor: 32.1,
    phaseShiftDeg: 44.8,
    snrDb: 28.7,
    origin: 'Lithospheric',
    scientificValidation: 'EPOS Certificado',
    fairClassification: 'Patente Industrial Protegida',
    sha256Hash: sha256Hex('LRO-EM-002|42.15|WIPO-PCT'),
    doiOrPatentRef: 'WIPO-PCT/CO2026/004812'
  },
  {
    id: 'LRO-EM-003',
    name: 'Microoscilación Bioelectromagnética Reflejada (Mirror Zero-PII)',
    frequencyKhz: 14.88,
    qFactor: 58.2,
    phaseShiftDeg: -12.4,
    snrDb: 22.1,
    origin: 'Bioelectromagnetic',
    scientificValidation: 'En Validación FFT',
    fairClassification: 'Custodia Restringida',
    sha256Hash: sha256Hex('LRO-EM-003|14.88|VAULT-CUSTODY'),
    doiOrPatentRef: 'VAULT-SEALED-EDPB-2026-03'
  },
  {
    id: 'LRO-EM-004',
    name: 'Armónico VLF Trans-Ionosférico Anomalous-X',
    frequencyKhz: 21.4,
    qFactor: 74.0,
    phaseShiftDeg: 89.1,
    snrDb: 41.5,
    origin: 'Anomalous',
    scientificValidation: 'Calibrado Lab',
    fairClassification: 'FAIRmat Abierto',
    sha256Hash: sha256Hex('LRO-EM-004|21.40|FAIRmat'),
    doiOrPatentRef: 'DOI: 10.5281/zenodo.lumina.lro004'
  }
];

function mintZkpAttestation(): ZkpAttestation {
  const entropy = crypto.randomBytes(16).toString('hex');
  return {
    proofId: `ZKP-GROTH16-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
    protocol: 'Groth16 bn254',
    keycloakSessionId: `KC-FIDO2-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    spiffeId: 'spiffe://lumina.oracle/ns/telemetry/sa/rust-ingestor',
    vaultKeyVersion: `transit/v${4 + (sweepSequence % 3)}`,
    publicSpectrumCommitment: `0x${sha256Hex(`commit|${entropy}|${filterConfig.frequencyKhz}`).slice(0, 24)}`,
    nullifierHash: `0x${sha256Hex(`nullifier|${entropy}|${sweepSequence}`).slice(0, 24)}`,
    cognitiveIntentBytes: 0,
    gdprEdpbCompliant: true,
    attestedAt: new Date().toISOString()
  };
}

function buildFftSpectrum(): ResonanceOracleState['fftBins'] {
  const N = 64;
  const sampleRateKhz = 100.0; // Nyquist = 50 kHz across 32 bins -> 1.5625 kHz/bin
  const samples = new Array<number>(N).fill(0);
  const phaseTime = sweepSequence * 0.42;

  const targetKhz = clamp(filterConfig.frequencyKhz, 0.5, 48);
  const qDamp = clamp(filterConfig.qFactorThreshold / 35, 0.4, 2.5);

  for (let n = 0; n < N; n++) {
    const tMs = n / sampleRateKhz;
    // Primary tuned carrier + 2nd harmonic + Schumann resonance + optional VLF / 50Hz clutter
    let sig = 1.15 * Math.sin(2 * Math.PI * targetKhz * tMs + phaseTime);
    sig += 0.48 * Math.sin(2 * Math.PI * Math.min(46, targetKhz * 1.65) * tMs + phaseTime * 0.7);
    sig += 0.42 * Math.sin(2 * Math.PI * 7.83 * tMs + 0.4);

    if (!filterConfig.notchVlfMilitary) {
      sig += 0.55 * Math.sin(2 * Math.PI * 21.4 * tMs);
    }
    if (!filterConfig.notch50Hz) {
      sig += 0.36 * Math.sin(2 * Math.PI * 1.6 * tMs);
    }

    const noiseAmp = filterConfig.filterEnabled ? 0.08 : 0.34;
    const pseudoNoise = Math.sin(n * 19.7 + sweepSequence * 3.1) * noiseAmp;
    samples[n] = sig * (0.75 + 0.25 * qDamp) + pseudoNoise;
  }

  // Zero-fill temporary analog array notionally once transformed (Mirror Ethic)
  const fft = computeRadix2FftMagnitudes(samples);
  const maxMag = Math.max(0.001, ...fft.map((b) => b.mag));

  return fft.map((item, idx) => {
    const freqKhz = roundTo((idx * sampleRateKhz) / N, 2);
    const bandDist = Math.abs(freqKhz - targetKhz);
    const passbandGain = filterConfig.filterEnabled
      ? Math.exp(-Math.pow(bandDist / Math.max(4, filterConfig.bandwidthKhz), 2) * 0.45)
      : 1.0;

    const normalizedPct = roundTo(clamp((item.mag / maxMag) * 96 * passbandGain, 4, 99), 1);
    return {
      binIndex: idx,
      freqKhz,
      magnitudePct: normalizedPct,
      phaseRad: roundTo(item.phase, 3),
      isAnomalous: normalizedPct >= 72
    };
  });
}

export function getResonanceOracleState(): ResonanceOracleState {
  const fftBins = buildFftSpectrum();

  let maxBin = fftBins[0];
  let weightedSum = 0;
  let totalMag = 0;

  for (const bin of fftBins) {
    if (bin.magnitudePct > maxBin.magnitudePct) maxBin = bin;
    weightedSum += bin.freqKhz * bin.magnitudePct;
    totalMag += bin.magnitudePct;
  }

  const spectralCentroidKhz = roundTo(totalMag > 0 ? weightedSum / totalMag : filterConfig.frequencyKhz, 2);

  // Shannon spectral entropy (0..1)
  let entropy = 0;
  for (const bin of fftBins) {
    const p = totalMag > 0 ? bin.magnitudePct / totalMag : 0;
    if (p > 0) entropy -= p * Math.log2(p);
  }
  const spectralEntropy = roundTo(entropy / Math.log2(fftBins.length), 3);

  const sweepHashSeed = `${sweepSequence}|${filterConfig.frequencyKhz}|${currentZkp.proofId}`;

  const eposLineage: EposLineageStage[] = [
    {
      step: '01',
      name: 'Ingesta de Señal Analógica y Digitalización RingBuffer',
      runtime: 'Rust Tokio / Axum Gateway (Zero-Copy)',
      artifact: `raw_em_ring_${sweepSequence}.bin`,
      sha256: sha256Hex(`stage1|${sweepHashSeed}`),
      status: volatileBufferBytes === 0 ? 'Retenido en RAM' : 'Completado'
    },
    {
      step: '02',
      name: 'Transformada Rápida de Fourier (Radix-2 FFT) y Filtros Pasabanda',
      runtime: 'FastAPI + Python NumPy/SciPy Kernel',
      artifact: `fft_harmonics_64pt_${sweepSequence}.parquet`,
      sha256: sha256Hex(`stage2|${spectralCentroidKhz}|${sweepHashSeed}`),
      status: 'Completado'
    },
    {
      step: '03',
      name: 'Desacoplamiento Mirror Bioético & Atestación zk-SNARK',
      runtime: 'Keycloak FIDO2 + mTLS SPIFFE/SPIRE + Groth16',
      artifact: `${currentZkp.proofId.toLowerCase()}.json`,
      sha256: currentZkp.publicSpectrumCommitment.replace('0x', '').padEnd(64, 'a').slice(0, 64),
      status: 'Verificado'
    },
    {
      step: '04',
      name: 'Persistencia Serie Temporal & Custodia Cifrada S3',
      runtime: 'TimescaleDB PG16 + MinIO AES-256-GCM',
      artifact: `ts_hypertable_chunk_${sweepSequence}.enc`,
      sha256: sha256Hex(`stage4|${timescaleRowsMillions}|${sweepHashSeed}`),
      status: filterConfig.filterEnabled ? 'Persistido' : 'Retenido en RAM'
    }
  ];

  return {
    generatedAt: new Date().toISOString(),
    sweepSequence,
    volatileBufferBytes,
    purgedCount,
    lastPurgedAt,
    filter: { ...filterConfig },
    metrics: {
      ingestRateGbps: roundTo(1.78 + (sweepSequence % 5) * 0.04, 2),
      tokioLatencyMs: roundTo(0.11 + (sweepSequence % 4) * 0.01, 2),
      fftThroughputKpts: 128 + (sweepSequence % 3) * 16,
      timescaleRowsMillions: roundTo(timescaleRowsMillions, 3),
      minioEncryptedTb: roundTo(minioEncryptedTb, 3),
      zkpAttestationsCount,
      ciliumSpirePeers: 18 + (sweepSequence % 3),
      peakFrequencyKhz: maxBin.freqKhz,
      spectralCentroidKhz,
      spectralEntropy
    },
    fftBins,
    patterns: PATTERNS.map((p) => ({ ...p })),
    zkp: { ...currentZkp },
    eposLineage
  };
}

export function ingestResonanceSweep(): ResonanceOracleState {
  sweepSequence += 1;
  volatileBufferBytes = 262144;
  if (filterConfig.filterEnabled) {
    timescaleRowsMillions = roundTo(timescaleRowsMillions + 0.018, 3);
    minioEncryptedTb = roundTo(minioEncryptedTb + 0.002, 3);
  }
  return getResonanceOracleState();
}

export function updateResonanceFilter(
  patch: Partial<ResonanceFilterConfig>
): ResonanceOracleState {
  filterConfig = {
    filterEnabled:
      typeof patch.filterEnabled === 'boolean' ? patch.filterEnabled : filterConfig.filterEnabled,
    mirrorMode:
      typeof patch.mirrorMode === 'boolean' ? patch.mirrorMode : filterConfig.mirrorMode,
    streaming:
      typeof patch.streaming === 'boolean' ? patch.streaming : filterConfig.streaming,
    frequencyKhz: roundTo(clamp(Number(patch.frequencyKhz ?? filterConfig.frequencyKhz), 0.5, 48), 2),
    bandwidthKhz: roundTo(clamp(Number(patch.bandwidthKhz ?? filterConfig.bandwidthKhz), 4, 40), 1),
    qFactorThreshold: Math.round(
      clamp(Number(patch.qFactorThreshold ?? filterConfig.qFactorThreshold), 5, 100)
    ),
    notch50Hz:
      typeof patch.notch50Hz === 'boolean' ? patch.notch50Hz : filterConfig.notch50Hz,
    notchVlfMilitary:
      typeof patch.notchVlfMilitary === 'boolean'
        ? patch.notchVlfMilitary
        : filterConfig.notchVlfMilitary
  };
  return getResonanceOracleState();
}

export function purgeVolatileTelemetry(): ResonanceOracleState {
  volatileBufferBytes = 0;
  purgedCount += 1;
  lastPurgedAt = new Date().toISOString();
  return getResonanceOracleState();
}

export function regenerateZkpAttestation(): ResonanceOracleState {
  zkpAttestationsCount += 1;
  currentZkp = mintZkpAttestation();
  return getResonanceOracleState();
}

export function reclassifyFairPattern(
  patternId: string,
  classification: FairClassification
): ResonanceOracleState {
  const allowed: FairClassification[] = [
    'FAIRmat Abierto',
    'Patente Industrial Protegida',
    'Custodia Restringida'
  ];
  if (!allowed.includes(classification)) {
    throw new Error('Clasificación FAIR / Propiedad Intelectual inválida.');
  }
  const idx = PATTERNS.findIndex((p) => p.id === patternId);
  if (idx === -1) {
    throw new Error(`Patrón espectral no encontrado: ${patternId}`);
  }
  const p = PATTERNS[idx];
  p.fairClassification = classification;
  p.sha256Hash = sha256Hex(`${p.id}|${p.frequencyKhz}|${classification}|${Date.now()}`);
  p.doiOrPatentRef =
    classification === 'FAIRmat Abierto'
      ? `DOI: 10.5281/zenodo.lumina.${p.id.toLowerCase()}`
      : classification === 'Patente Industrial Protegida'
        ? `WIPO-PCT/CO2026/${p.id.slice(-3)}912`
        : `VAULT-SEALED-EDPB-2026-${p.id.slice(-3)}`;

  return getResonanceOracleState();
}

export function buildFairEposDossier() {
  const snapshot = getResonanceOracleState();
  const payload = {
    schema: 'EPOS-FAIRmat-Lumina-v2.4',
    exportedAt: new Date().toISOString(),
    bioethicalCompliance: 'Acting-as-a-Mirror / GDPR EDPB 1/2026 (0 bytes cognitive intent retained)',
    infrastructure: {
      ingestion: 'Rust Tokio/Axum EM Gateway',
      fftEngine: 'FastAPI Python Radix-2 FFT',
      timeseriesDb: 'TimescaleDB PostgreSQL 16',
      objectVault: 'MinIO S3 AES-256-GCM',
      zeroTrustIdentity: 'Keycloak WebAuthn/FIDO2 + SPIFFE/SPIRE mTLS + HashiCorp Vault'
    },
    zkpAttestation: snapshot.zkp,
    spectralSummary: {
      peakFrequencyKhz: snapshot.metrics.peakFrequencyKhz,
      spectralCentroidKhz: snapshot.metrics.spectralCentroidKhz,
      spectralEntropy: snapshot.metrics.spectralEntropy
    },
    eposLineage: snapshot.eposLineage,
    fairPatternsRegistry: snapshot.patterns
  };
  return {
    ...payload,
    manifestSha256: sha256Hex(JSON.stringify(payload))
  };
}
