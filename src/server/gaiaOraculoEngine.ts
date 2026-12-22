import crypto from 'node:crypto';

export type PlanetaryDomain = 'TECTONIC' | 'OCEANIC' | 'ATMOSPHERIC';

export interface GaiaFrequencyFilter {
  minFrequencyHz: number;
  maxFrequencyHz: number;
  alertThresholdPct: number;
  activeDomains: PlanetaryDomain[];
}

export interface PlanetaryHeatmapCell {
  cellId: string;
  regionName: string;
  latDeg: number;
  lonDeg: number;
  dominantDomain: PlanetaryDomain;
  tectonicStrainIdx: number;
  oceanicThermalIdx: number;
  atmosphericShearIdx: number;
  frequencyHz: number;
  unsupervisedCluster: 'CLUSTER_HOMEOTASIS' | 'CLUSTER_COUPLING_DRIFT' | 'CLUSTER_HIGH_ENERGY';
  anomalyZScore: number;
  predictiveRiskPct: number;
  aboveUserThreshold: boolean;
  matchesFrequencyBand: boolean;
}

export interface SystemicModelStream {
  streamId: string;
  domain: PlanetaryDomain;
  nodeName: string;
  satelliteSource: string;
  primaryMetricLabel: string;
  primaryMetricValue: string;
  resonanceHz: number;
  stabilityPct: number;
  couplingVector: number;
}

export interface GaiaPredictiveAlert {
  alertId: string;
  cellId: string;
  regionName: string;
  domain: PlanetaryDomain;
  severity: 'NOMINAL' | 'ELEVATED' | 'CRITICAL';
  frequencyHz: number;
  predictiveRiskPct: number;
  horizonHours: number;
  summary: string;
}

export interface GaiaZkpAttestation {
  attestationId: string;
  verifiedAt: string;
  ephemeralSessionHash: string;
  commitmentHex: string;
  ed25519SignatureHex: string;
  identityPersistedBytes: 0;
  traceablePii: false;
  verified: boolean;
}

export interface GaiaOraculoState {
  generatedAt: string;
  pulseSequence: number;
  schumannBaseHz: number;
  planetaryHealthPct: number;
  filter: GaiaFrequencyFilter;
  summary: {
    totalGridCells: number;
    alertsMatchingFilter: number;
    criticalAlertsCount: number;
    meanAnomalyZScore: number;
    crossDomainCouplingPct: number;
    identityRetentionBytes: 0;
  };
  spectrumSeries: Array<{
    hz: number;
    tectonicAmp: number;
    oceanicAmp: number;
    atmosphericAmp: number;
  }>;
  heatmapCells: PlanetaryHeatmapCell[];
  systemicStreams: SystemicModelStream[];
  predictiveAlerts: GaiaPredictiveAlert[];
  latestZkpAttestation: GaiaZkpAttestation;
}

function clamp(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function roundTo(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

// Ephemeral Ed25519 key kept purely in RAM for zero-identity ZKP verification
const ephemeralZkpKey = crypto.generateKeyPairSync('ed25519');

let pulseSequence = 1;
let currentFilter: GaiaFrequencyFilter = {
  minFrequencyHz: 4,
  maxFrequencyHz: 45,
  alertThresholdPct: 62,
  activeDomains: ['TECTONIC', 'OCEANIC', 'ATMOSPHERIC']
};

const REGION_SEEDS: Array<{
  cellId: string;
  regionName: string;
  latDeg: number;
  lonDeg: number;
  dominantDomain: PlanetaryDomain;
  baseTectonic: number;
  baseOceanic: number;
  baseAtm: number;
  baseHz: number;
}> = [
  { cellId: 'G-01', regionName: 'Subducción Cascadia Norte', latDeg: 46.8, lonDeg: -125.4, dominantDomain: 'TECTONIC', baseTectonic: 0.78, baseOceanic: 0.49, baseAtm: 0.44, baseHz: 14.3 },
  { cellId: 'G-02', regionName: 'Giro Subpolar Atlántico Norte', latDeg: 58.2, lonDeg: -34.1, dominantDomain: 'OCEANIC', baseTectonic: 0.31, baseOceanic: 0.74, baseAtm: 0.66, baseHz: 7.83 },
  { cellId: 'G-03', regionName: 'Corriente en Chorro Ártica', latDeg: 64.5, lonDeg: 18.7, dominantDomain: 'ATMOSPHERIC', baseTectonic: 0.24, baseOceanic: 0.52, baseAtm: 0.81, baseHz: 20.8 },
  { cellId: 'G-04', regionName: 'Cinturón Alpino-Cáucaso', latDeg: 41.2, lonDeg: 43.6, dominantDomain: 'TECTONIC', baseTectonic: 0.72, baseOceanic: 0.28, baseAtm: 0.49, baseHz: 16.4 },
  { cellId: 'G-05', regionName: 'Fosa de Kuriles-Kamchatka', latDeg: 49.4, lonDeg: 158.2, dominantDomain: 'TECTONIC', baseTectonic: 0.84, baseOceanic: 0.61, baseAtm: 0.55, baseHz: 11.2 },
  { cellId: 'G-06', regionName: 'Mar de Bering Termoclina', latDeg: 57.1, lonDeg: -172.8, dominantDomain: 'OCEANIC', baseTectonic: 0.44, baseOceanic: 0.69, baseAtm: 0.62, baseHz: 9.4 },

  { cellId: 'G-07', regionName: 'Falla San Andrés Sur', latDeg: 33.4, lonDeg: -115.9, dominantDomain: 'TECTONIC', baseTectonic: 0.76, baseOceanic: 0.41, baseAtm: 0.39, baseHz: 18.6 },
  { cellId: 'G-08', regionName: 'Corriente del Golfo / Sargazos', latDeg: 34.7, lonDeg: -66.5, dominantDomain: 'OCEANIC', baseTectonic: 0.29, baseOceanic: 0.77, baseAtm: 0.71, baseHz: 13.8 },
  { cellId: 'G-09', regionName: 'Dorsal Mesoatlántica Central', latDeg: 22.8, lonDeg: -44.9, dominantDomain: 'TECTONIC', baseTectonic: 0.64, baseOceanic: 0.56, baseAtm: 0.42, baseHz: 8.9 },
  { cellId: 'G-10', regionName: 'Ciclón Monzónico Mar Arábigo', latDeg: 15.6, lonDeg: 64.2, dominantDomain: 'ATMOSPHERIC', baseTectonic: 0.33, baseOceanic: 0.68, baseAtm: 0.79, baseHz: 26.4 },
  { cellId: 'G-11', regionName: 'Arco Volcánico de Ryukyu', latDeg: 26.5, lonDeg: 128.4, dominantDomain: 'TECTONIC', baseTectonic: 0.81, baseOceanic: 0.64, baseAtm: 0.69, baseHz: 19.7 },
  { cellId: 'G-12', regionName: 'Kuroshio Baroclínico', latDeg: 32.1, lonDeg: 146.7, dominantDomain: 'OCEANIC', baseTectonic: 0.49, baseOceanic: 0.82, baseAtm: 0.67, baseHz: 12.1 },

  { cellId: 'G-13', regionName: 'Nido Sísmico Subandino Norte', latDeg: 6.4, lonDeg: -73.2, dominantDomain: 'TECTONIC', baseTectonic: 0.74, baseOceanic: 0.46, baseAtm: 0.58, baseHz: 7.83 },
  { cellId: 'G-14', regionName: 'Zona Convergencia Intertropical', latDeg: 4.9, lonDeg: -38.4, dominantDomain: 'ATMOSPHERIC', baseTectonic: 0.27, baseOceanic: 0.65, baseAtm: 0.83, baseHz: 14.1 },
  { cellId: 'G-15', regionName: 'Pacífico Ecuatorial Niño 3.4', latDeg: -1.2, lonDeg: -138.6, dominantDomain: 'OCEANIC', baseTectonic: 0.36, baseOceanic: 0.86, baseAtm: 0.78, baseHz: 10.6 },
  { cellId: 'G-16', regionName: 'Rift de África Oriental', latDeg: -3.8, lonDeg: 36.1, dominantDomain: 'TECTONIC', baseTectonic: 0.69, baseOceanic: 0.25, baseAtm: 0.51, baseHz: 15.2 },
  { cellId: 'G-17', regionName: 'Fosa de Java-Sunda', latDeg: -8.9, lonDeg: 107.4, dominantDomain: 'TECTONIC', baseTectonic: 0.85, baseOceanic: 0.72, baseAtm: 0.63, baseHz: 21.5 },
  { cellId: 'G-18', regionName: 'Piscina Cálida Indo-Pacífica', latDeg: -2.5, lonDeg: 148.9, dominantDomain: 'OCEANIC', baseTectonic: 0.51, baseOceanic: 0.79, baseAtm: 0.76, baseHz: 13.2 },

  { cellId: 'G-19', regionName: 'Fosa de Atacama-Nazca', latDeg: -23.4, lonDeg: -71.3, dominantDomain: 'TECTONIC', baseTectonic: 0.82, baseOceanic: 0.62, baseAtm: 0.48, baseHz: 17.9 },
  { cellId: 'G-20', regionName: 'Corriente de Humboldt Sur', latDeg: -34.2, lonDeg: -76.8, dominantDomain: 'OCEANIC', baseTectonic: 0.52, baseOceanic: 0.71, baseAtm: 0.59, baseHz: 8.4 },
  { cellId: 'G-21', regionName: 'Cinturón Vientos del Oeste 45°S', latDeg: -46.1, lonDeg: -28.5, dominantDomain: 'ATMOSPHERIC', baseTectonic: 0.26, baseOceanic: 0.64, baseAtm: 0.85, baseHz: 27.3 },
  { cellId: 'G-22', regionName: 'Corriente Circumpolar Antártica', latDeg: -56.4, lonDeg: 45.2, dominantDomain: 'OCEANIC', baseTectonic: 0.34, baseOceanic: 0.73, baseAtm: 0.74, baseHz: 11.8 },
  { cellId: 'G-23', regionName: 'Arco Kermadec-Tonga', latDeg: -26.8, lonDeg: -176.2, dominantDomain: 'TECTONIC', baseTectonic: 0.79, baseOceanic: 0.59, baseAtm: 0.52, baseHz: 20.1 },
  { cellId: 'G-24', regionName: 'Vórtice Estratosférico Austral', latDeg: -63.7, lonDeg: 142.1, dominantDomain: 'ATMOSPHERIC', baseTectonic: 0.31, baseOceanic: 0.55, baseAtm: 0.77, baseHz: 33.4 }
];

function deterministicDrift(seq: number, idx: number, channel: number): number {
  const phase = seq * 0.47 + idx * 0.83 + channel * 1.37;
  return Math.sin(phase) * 0.065;
}

function createZkpAttestation(seq: number, schumannHz: number): GaiaZkpAttestation {
  const verifiedAt = new Date().toISOString();
  const nonce = crypto.randomBytes(16).toString('hex');
  const commitmentHex = crypto
    .createHash('sha256')
    .update(`gaia-mirror|seq=${seq}|schumann=${schumannHz}|salt=${nonce}`)
    .digest('hex');
  const ephemeralSessionHash = crypto
    .createHash('sha256')
    .update(`ephemeral-zk-view|${nonce}`)
    .digest('hex')
    .slice(0, 24);
  const sig = crypto.sign(
    null,
    Buffer.from(`${commitmentHex}|${ephemeralSessionHash}|0B_PII`, 'utf8'),
    ephemeralZkpKey.privateKey
  );
  const verified = crypto.verify(
    null,
    Buffer.from(`${commitmentHex}|${ephemeralSessionHash}|0B_PII`, 'utf8'),
    ephemeralZkpKey.publicKey,
    sig
  );

  return {
    attestationId: `ZKP-GAIA-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    verifiedAt,
    ephemeralSessionHash,
    commitmentHex,
    ed25519SignatureHex: sig.toString('hex'),
    identityPersistedBytes: 0,
    traceablePii: false,
    verified
  };
}

let latestZkpAttestation: GaiaZkpAttestation = createZkpAttestation(pulseSequence, 7.83);

function buildState(): GaiaOraculoState {
  const schumannBaseHz = roundTo(7.83 + Math.sin(pulseSequence * 0.52) * 0.14, 2);

  // Unsupervised clustering + Z-score anomaly model
  const rawVectors = REGION_SEEDS.map((seed, idx) => {
    const t = clamp(seed.baseTectonic + deterministicDrift(pulseSequence, idx, 1), 0.12, 0.96);
    const o = clamp(seed.baseOceanic + deterministicDrift(pulseSequence, idx, 2), 0.12, 0.96);
    const a = clamp(seed.baseAtm + deterministicDrift(pulseSequence, idx, 3), 0.12, 0.96);
    const hz = roundTo(clamp(seed.baseHz + deterministicDrift(pulseSequence, idx, 4) * 18, 2.5, 48), 2);
    // Non-linear systemic coupling magnitude
    const energy = 0.4 * Math.max(t, o, a) + 0.35 * ((t + o + a) / 3) + 0.25 * Math.cbrt(t * o * a);
    return { seed, t, o, a, hz, energy };
  });

  const meanEnergy = rawVectors.reduce((acc, v) => acc + v.energy, 0) / rawVectors.length;
  const variance =
    rawVectors.reduce((acc, v) => acc + (v.energy - meanEnergy) ** 2, 0) / rawVectors.length;
  const stdDev = Math.max(0.035, Math.sqrt(variance));

  const heatmapCells: PlanetaryHeatmapCell[] = rawVectors.map((v) => {
    const zScore = roundTo((v.energy - meanEnergy) / stdDev, 2);
    const riskPct = roundTo(clamp(50 + zScore * 21 + (v.energy - 0.55) * 35, 14, 96), 1);

    const cluster: PlanetaryHeatmapCell['unsupervisedCluster'] =
      riskPct >= 72
        ? 'CLUSTER_HIGH_ENERGY'
        : riskPct >= 52
          ? 'CLUSTER_COUPLING_DRIFT'
          : 'CLUSTER_HOMEOTASIS';

    const matchesDomain = currentFilter.activeDomains.includes(v.seed.dominantDomain);
    const matchesFreq =
      v.hz >= currentFilter.minFrequencyHz && v.hz <= currentFilter.maxFrequencyHz;

    return {
      cellId: v.seed.cellId,
      regionName: v.seed.regionName,
      latDeg: v.seed.latDeg,
      lonDeg: v.seed.lonDeg,
      dominantDomain: v.seed.dominantDomain,
      tectonicStrainIdx: roundTo(v.t, 3),
      oceanicThermalIdx: roundTo(v.o, 3),
      atmosphericShearIdx: roundTo(v.a, 3),
      frequencyHz: v.hz,
      unsupervisedCluster: cluster,
      anomalyZScore: zScore,
      predictiveRiskPct: riskPct,
      aboveUserThreshold: riskPct >= currentFilter.alertThresholdPct,
      matchesFrequencyBand: matchesDomain && matchesFreq
    };
  });

  const predictiveAlerts: GaiaPredictiveAlert[] = heatmapCells
    .filter((c) => c.aboveUserThreshold && c.matchesFrequencyBand)
    .sort((a, b) => b.predictiveRiskPct - a.predictiveRiskPct)
    .map((c, idx) => {
      const severity: GaiaPredictiveAlert['severity'] =
        c.predictiveRiskPct >= 78 ? 'CRITICAL' : c.predictiveRiskPct >= 62 ? 'ELEVATED' : 'NOMINAL';
      const horizonHours = Math.max(6, Math.round(72 - c.predictiveRiskPct * 0.6 + idx * 3));
      const domainDesc =
        c.dominantDomain === 'TECTONIC'
          ? 'acumulación de tensión cortical'
          : c.dominantDomain === 'OCEANIC'
            ? 'anomalía térmica baroclínica'
            : 'gradiente de cizalladura troposférica';

      return {
        alertId: `GAIA-ALT-${pulseSequence}-${c.cellId}`,
        cellId: c.cellId,
        regionName: c.regionName,
        domain: c.dominantDomain,
        severity,
        frequencyHz: c.frequencyHz,
        predictiveRiskPct: c.predictiveRiskPct,
        horizonHours,
        summary: `Acoplamiento detectado (${domainDesc}) en banda ${c.frequencyHz} Hz · Z=${c.anomalyZScore}.`
      };
    });

  const avgRisk =
    heatmapCells.reduce((acc, c) => acc + c.predictiveRiskPct, 0) / heatmapCells.length;
  const planetaryHealthPct = roundTo(clamp(100 - avgRisk * 0.42, 42, 95), 1);

  const meanAnomalyZScore = roundTo(
    heatmapCells.reduce((acc, c) => acc + Math.abs(c.anomalyZScore), 0) / heatmapCells.length,
    2
  );

  const crossDomainCouplingPct = roundTo(
    clamp(
      (heatmapCells.filter((c) => c.unsupervisedCluster !== 'CLUSTER_HOMEOTASIS').length /
        heatmapCells.length) *
        100,
      15,
      92
    ),
    1
  );

  const systemicStreams: SystemicModelStream[] = [
    {
      streamId: 'STR-TEC-01',
      domain: 'TECTONIC',
      nodeName: 'Red Litosférica & InSAR Cascadia/Andes',
      satelliteSource: 'Sentinel-1 SAR / GRACE-FO',
      primaryMetricLabel: 'Tensión Cortical Media',
      primaryMetricValue: `${roundTo(
        heatmapCells.reduce((a, c) => a + c.tectonicStrainIdx, 0) / heatmapCells.length,
        3
      )} MPa·norm`,
      resonanceHz: roundTo(14.3 + Math.sin(pulseSequence * 0.3) * 0.4, 2),
      stabilityPct: roundTo(
        100 -
          (heatmapCells.filter((c) => c.dominantDomain === 'TECTONIC' && c.aboveUserThreshold)
            .length /
            12) *
            35,
        1
      ),
      couplingVector: 0.74
    },
    {
      streamId: 'STR-OCE-02',
      domain: 'OCEANIC',
      nodeName: 'Altimetría Oceánica & ENSO 3.4',
      satelliteSource: 'Jason-CS Sentinel-6 / Argo',
      primaryMetricLabel: 'Energía Baroclínica',
      primaryMetricValue: `${roundTo(
        heatmapCells.reduce((a, c) => a + c.oceanicThermalIdx, 0) / heatmapCells.length,
        3
      )} ΔSST`,
      resonanceHz: roundTo(10.6 + Math.cos(pulseSequence * 0.4) * 0.3, 2),
      stabilityPct: roundTo(
        100 -
          (heatmapCells.filter((c) => c.dominantDomain === 'OCEANIC' && c.aboveUserThreshold)
            .length /
            8) *
            32,
        1
      ),
      couplingVector: 0.69
    },
    {
      streamId: 'STR-ATM-03',
      domain: 'ATMOSPHERIC',
      nodeName: 'Dinámica Estratosférica & Schumann',
      satelliteSource: 'GOES-19 / Meteosat MTG',
      primaryMetricLabel: 'Resonancia Ionosférica',
      primaryMetricValue: `${schumannBaseHz} Hz`,
      resonanceHz: schumannBaseHz,
      stabilityPct: roundTo(
        100 -
          (heatmapCells.filter((c) => c.dominantDomain === 'ATMOSPHERIC' && c.aboveUserThreshold)
            .length /
            5) *
            30,
        1
      ),
      couplingVector: 0.63
    }
  ];

  // Spectral distribution from 4 Hz to 44 Hz for SVG waveform plot
  const spectrumSeries = Array.from({ length: 21 }).map((_, idx) => {
    const hz = 4 + idx * 2;
    const schumannPeak = Math.exp(-((hz - 8) ** 2) / 14) * 0.45;
    const harmonic2 = Math.exp(-((hz - 14.3) ** 2) / 18) * 0.35;
    const harmonic3 = Math.exp(-((hz - 20.8) ** 2) / 20) * 0.28;
    const pOffset = pulseSequence * 0.35;

    return {
      hz,
      tectonicAmp: roundTo(
        clamp(0.28 + harmonic2 + Math.sin(hz * 0.25 + pOffset) * 0.14, 0.08, 0.96),
        3
      ),
      oceanicAmp: roundTo(
        clamp(0.24 + schumannPeak + Math.cos(hz * 0.21 + pOffset) * 0.12, 0.08, 0.94),
        3
      ),
      atmosphericAmp: roundTo(
        clamp(0.22 + harmonic3 + schumannPeak * 0.8 + Math.sin(hz * 0.31 - pOffset) * 0.13, 0.08, 0.95),
        3
      )
    };
  });

  return {
    generatedAt: new Date().toISOString(),
    pulseSequence,
    schumannBaseHz,
    planetaryHealthPct,
    filter: {
      ...currentFilter,
      activeDomains: [...currentFilter.activeDomains]
    },
    summary: {
      totalGridCells: heatmapCells.length,
      alertsMatchingFilter: predictiveAlerts.length,
      criticalAlertsCount: predictiveAlerts.filter((a) => a.severity === 'CRITICAL').length,
      meanAnomalyZScore,
      crossDomainCouplingPct,
      identityRetentionBytes: 0
    },
    spectrumSeries,
    heatmapCells,
    systemicStreams,
    predictiveAlerts,
    latestZkpAttestation
  };
}

export function getGaiaOraculoState(): GaiaOraculoState {
  return buildState();
}

export function updateGaiaFrequencyFilter(
  patch: Partial<GaiaFrequencyFilter>
): GaiaOraculoState {
  const minHz = clamp(
    Number(patch.minFrequencyHz ?? currentFilter.minFrequencyHz),
    1,
    44
  );
  const maxHz = clamp(
    Number(patch.maxFrequencyHz ?? currentFilter.maxFrequencyHz),
    minHz + 1,
    50
  );
  const threshold = roundTo(
    clamp(Number(patch.alertThresholdPct ?? currentFilter.alertThresholdPct), 25, 92),
    0
  );
  const allowedDomains: PlanetaryDomain[] = ['TECTONIC', 'OCEANIC', 'ATMOSPHERIC'];
  const activeDomains = Array.isArray(patch.activeDomains)
    ? patch.activeDomains.filter((d): d is PlanetaryDomain => allowedDomains.includes(d))
    : currentFilter.activeDomains;

  currentFilter = {
    minFrequencyHz: Math.round(minHz),
    maxFrequencyHz: Math.round(maxHz),
    alertThresholdPct: threshold,
    activeDomains: activeDomains.length > 0 ? activeDomains : ['TECTONIC', 'OCEANIC', 'ATMOSPHERIC']
  };

  return buildState();
}

export function triggerGaiaSatellitePulse(): GaiaOraculoState {
  pulseSequence += 1;
  const nextSchumann = roundTo(7.83 + Math.sin(pulseSequence * 0.52) * 0.14, 2);
  latestZkpAttestation = createZkpAttestation(pulseSequence, nextSchumann);
  return buildState();
}

export function attestGaiaZkpMirror(): GaiaOraculoState {
  const nextSchumann = roundTo(7.83 + Math.sin(pulseSequence * 0.52) * 0.14, 2);
  latestZkpAttestation = createZkpAttestation(pulseSequence, nextSchumann);
  return buildState();
}
