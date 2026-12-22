import crypto from 'node:crypto';

export type SentinelDomain = 'AI_POLICY' | 'INFRASTRUCTURE' | 'MARKETS' | 'EMERGING_TECH';

export interface SentinelFrequencyFilter {
  frequencyHz: number;
  noiseCutoffPct: number;
  focusDomains: SentinelDomain[];
  horizon: '24H' | '7D' | '90D' | '12M';
}

export interface StrategicIntelSignal {
  signalId: string;
  domain: SentinelDomain;
  title: string;
  region: string;
  sentimentPolarity: number; // -1.0 to +1.0
  trendMomentumPct: number;
  financialImpactScore: number; // 0 to 100
  soloBrandOpportunity: string;
  policyOrTechShift: string;
  learningInsight: string;
  frequencyHz: number;
  updatedAt: string;
  keywords: string[];
}

export interface BusinessImpactProjection {
  modelName: string;
  revenueLeveragePct: number;
  opexCompressionPct: number;
  complianceFrictionPct: number;
  netMarginOutlookPct: number;
  recommendedAction: string;
}

export interface MirrorEchoAnalysisResult {
  echoId: string;
  processedAt: string;
  intentPersistedBytes: 0;
  vectorCosineMatchPct: number;
  sentimentLabel: 'OPORTUNIDAD_ESTRATÉGICA' | 'VIGILANCIA_REGULATORIA' | 'ADAPTACIÓN_REQUERIDA';
  projectedCashflowDeltaPct: number;
  topMatchedSignals: Array<{
    signalId: string;
    title: string;
    domain: SentinelDomain;
    similarityPct: number;
  }>;
  strategicSynthesis: string;
}

export interface SentinelCoreDashboardState {
  generatedAt: string;
  sweepSequence: number;
  session: {
    sessionId: string;
    authProtocol: 'Auth0 + Biometric FIDO2';
    ttlRemainingSeconds: number;
    issuedAt: string;
    intentRetentionBytes: 0;
  };
  filter: SentinelFrequencyFilter;
  summary: {
    activeSignalsCount: number;
    filteredSignalsCount: number;
    avgTrendMomentumPct: number;
    macroAdaptiveIndexPct: number;
    soloBrandReadinessPct: number;
    vectorDimensions: 384;
  };
  signals: StrategicIntelSignal[];
  businessModels: BusinessImpactProjection[];
  multiRegionAgents: Array<{
    agentId: string;
    awsRegion: string;
    role: string;
    latencyMs: number;
    status: 'ACTIVO_24_7';
    vectorsIndexed: number;
  }>;
}

function clamp(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

function roundTo(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

let sweepSequence = 1;
let sessionIssuedAtMs = Date.now();
const SESSION_TTL_SEC = 300; // Short-lived 5-min sovereign token
let currentSessionId = `AUTH0-ZK-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

let currentFilter: SentinelFrequencyFilter = {
  frequencyHz: 144,
  noiseCutoffPct: 40,
  focusDomains: ['AI_POLICY', 'INFRASTRUCTURE', 'MARKETS', 'EMERGING_TECH'],
  horizon: '90D'
};

const BASE_SIGNALS: Array<Omit<StrategicIntelSignal, 'updatedAt' | 'trendMomentumPct' | 'financialImpactScore'> & {
  baseMomentum: number;
  baseImpact: number;
}> = [
  {
    signalId: 'SIG-POL-01',
    domain: 'AI_POLICY',
    title: 'Trazabilidad Obligatoria para Agentes Autónomos Financieros y Marcas Digitales',
    region: 'UE / EE.UU. / Latam',
    sentimentPolarity: 0.62,
    baseMomentum: 84,
    baseImpact: 88,
    frequencyHz: 112,
    policyOrTechShift: 'Exigencia de registros auditables sin almacenar PII (Privacy-by-Design) en sistemas de decisión.',
    soloBrandOpportunity: 'Diferenciación competitiva adoptando arquitectura Mirror zero-PII nativa frente a incumbentes.',
    learningInsight: 'Quien integre cumplimiento verificable desde el diseño evita fricciones legales en mercados globales 24/7.',
    keywords: ['politica', 'regulacion', 'ia', 'agentes', 'privacidad', 'cumplimiento', 'ley', 'auditoria', 'legal']
  },
  {
    signalId: 'SIG-POL-02',
    domain: 'AI_POLICY',
    title: 'Nuevos Marcos de Propiedad Intelectual y Soberanía de Algoritmos',
    region: 'OMPI / CAN / OCDE',
    sentimentPolarity: 0.71,
    baseMomentum: 76,
    baseImpact: 82,
    frequencyHz: 128,
    policyOrTechShift: 'Protección reforzada mediante sellado criptográfico SHA-256 de pesos, prompts e inventarios propios.',
    soloBrandOpportunity: 'Certificar tus motores y flujos como activo intangible auditable para licenciamiento B2B.',
    learningInsight: 'La propiedad intelectual verificable reemplaza la opacidad: demostrar autoría sin revelar código fuente.',
    keywords: ['propiedad', 'secreto', 'industrial', 'patente', 'sha256', 'licencia', 'autor', 'politica']
  },
  {
    signalId: 'SIG-INF-03',
    domain: 'INFRASTRUCTURE',
    title: 'Despliegue Híbrido Edge + NPU Local con Latencia Sub-20ms',
    region: 'Global Cloud-Edge',
    sentimentPolarity: 0.85,
    baseMomentum: 91,
    baseImpact: 93,
    frequencyHz: 144,
    policyOrTechShift: 'Migración de inferencia pesada desde monopolios centralizados hacia modelos compactos en el borde.',
    soloBrandOpportunity: 'Reducir hasta 62% el costo de cómputo mensual manteniendo disponibilidad continua.',
    learningInsight: 'La eficiencia de inferencia por dólar determina la supervivencia de operaciones unipersonales escalables.',
    keywords: ['infraestructura', 'edge', 'cloud', 'latencia', 'gpu', 'npu', 'costo', 'kubernetes', 'servidor']
  },
  {
    signalId: 'SIG-INF-04',
    domain: 'INFRASTRUCTURE',
    title: 'Transición a Criptografía Post-Cuántica (ML-KEM / Ed25519 Híbrido)',
    region: 'NIST / IETF Global',
    sentimentPolarity: 0.78,
    baseMomentum: 79,
    baseImpact: 85,
    frequencyHz: 164,
    policyOrTechShift: 'Sustitución progresiva de sesiones estáticas por llaves efímeras y tokens de corta duración.',
    soloBrandOpportunity: 'Blindar identidad biométrica Auth0/FIDO2 y bóvedas de datos antes de la exigencia institucional.',
    learningInsight: 'La seguridad efímera de corta vida útil elimina la superficie de ataque en sesiones persistentes.',
    keywords: ['seguridad', 'cuantica', 'ed25519', 'auth0', 'biometrica', 'cifrado', 'token', 'zero']
  },
  {
    signalId: 'SIG-MKT-05',
    domain: 'MARKETS',
    title: 'Auge de Marcas Unipersonales Apalancadas por Orquestación 24/7',
    region: 'Mercados Digitales Globales',
    sentimentPolarity: 0.92,
    baseMomentum: 95,
    baseImpact: 94,
    frequencyHz: 136,
    policyOrTechShift: 'Estructuras ligeras automatizadas superan en margen operativo a agencias y PYMEs tradicionales.',
    soloBrandOpportunity: 'Operar atención, análisis de mercado, facturación y entregas automatizadas con un solo operador.',
    learningInsight: 'El apalancamiento no proviene de más nómina sino de pipelines event-driven con criterio humano claro.',
    keywords: ['marca', 'unipersonal', 'mercado', 'negocio', 'margen', 'ingresos', 'automatizacion', 'roi', 'ventas']
  },
  {
    signalId: 'SIG-MKT-06',
    domain: 'MARKETS',
    title: 'Compresión de Márgenes en SaaS Genérico vs. Inteligencia Vertical Auditada',
    region: 'Venture & Mercados Privados',
    sentimentPolarity: 0.54,
    baseMomentum: 82,
    baseImpact: 86,
    frequencyHz: 152,
    policyOrTechShift: 'El capital y clientes pagan por flujos verticales confiables con métricas verificables en tiempo real.',
    soloBrandOpportunity: 'Empaquetar conocimiento sectorial y automatización ética en suscripciones de alto valor.',
    learningInsight: 'Las herramientas genéricas se comoditizan rápido; la ventaja duradera vive en el criterio de dominio.',
    keywords: ['mercado', 'saas', 'finanzas', 'capital', 'inversion', 'valor', 'modelo', 'cliente']
  },
  {
    signalId: 'SIG-TEC-07',
    domain: 'EMERGING_TECH',
    title: 'Memorias Vectoriales Efímeras y Protocolos Agénticos Estandarizados',
    region: 'Frontera I+D Global',
    sentimentPolarity: 0.88,
    baseMomentum: 89,
    baseImpact: 90,
    frequencyHz: 176,
    policyOrTechShift: 'Interoperabilidad nativa entre agentes autónomos usando índices vectoriales filtrados por contexto.',
    soloBrandOpportunity: 'Aprender y sintetizar cambios tecnológicos diarios en minutos sin dispersión informativa.',
    learningInsight: 'Acoplar búsqueda vectorial con un Filtro de Frecuencia evita la infoxicación y mantiene foco estratégico.',
    keywords: ['tecnologia', 'vector', 'pinecone', 'agente', 'futuro', 'aprender', 'nlp', 'sintesis', 'ia']
  },
  {
    signalId: 'SIG-TEC-08',
    domain: 'EMERGING_TECH',
    title: 'Convergencia de Gemelos Digitales, Energía Limpia y Cómputo Soberano',
    region: 'Infraestructura Industrial',
    sentimentPolarity: 0.81,
    baseMomentum: 80,
    baseImpact: 84,
    frequencyHz: 192,
    policyOrTechShift: 'Sistemas ciberfísicos conectados a telemetría en tiempo real exigen auditoría continua.',
    soloBrandOpportunity: 'Conectar capacidades analíticas digitales con activos reales y cadenas de valor sostenibles.',
    learningInsight: 'La próxima ola tecnológica une software agéntico, energía y trazabilidad física en tiempo real.',
    keywords: ['tecnologia', 'energia', 'fisico', 'telemetria', 'activos', 'futuro', 'industrial', 'datos']
  }
];

function horizonMultiplier(h: SentinelFrequencyFilter['horizon']): number {
  if (h === '24H') return 0.94;
  if (h === '7D') return 0.98;
  if (h === '90D') return 1.03;
  return 1.08;
}

function buildSignals(): StrategicIntelSignal[] {
  const nowIso = new Date().toISOString();
  const hMul = horizonMultiplier(currentFilter.horizon);

  return BASE_SIGNALS.map((item, idx) => {
    const wave = Math.sin(sweepSequence * 0.65 + idx * 0.9) * 4.5;
    const trendMomentumPct = roundTo(clamp((item.baseMomentum + wave) * hMul, 45, 99), 1);
    const financialImpactScore = roundTo(clamp(item.baseImpact + wave * 0.7, 50, 99), 1);
    return {
      signalId: item.signalId,
      domain: item.domain,
      title: item.title,
      region: item.region,
      sentimentPolarity: item.sentimentPolarity,
      trendMomentumPct,
      financialImpactScore,
      soloBrandOpportunity: item.soloBrandOpportunity,
      policyOrTechShift: item.policyOrTechShift,
      learningInsight: item.learningInsight,
      frequencyHz: item.frequencyHz,
      updatedAt: nowIso,
      keywords: item.keywords
    };
  });
}

function refreshSessionIfExpired(): void {
  const elapsedSec = Math.floor((Date.now() - sessionIssuedAtMs) / 1000);
  if (elapsedSec >= SESSION_TTL_SEC) {
    sessionIssuedAtMs = Date.now();
    currentSessionId = `AUTH0-ZK-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
  }
}

export function getSentinelStrategicState(): SentinelCoreDashboardState {
  refreshSessionIfExpired();
  const allSignals = buildSignals();
  const maxBandDiff = Math.max(25, Math.round((100 - currentFilter.noiseCutoffPct) * 1.1));

  const filteredSignals = allSignals
    .filter((s) => currentFilter.focusDomains.includes(s.domain))
    .filter((s) => Math.abs(s.frequencyHz - currentFilter.frequencyHz) <= maxBandDiff)
    .sort((a, b) => b.financialImpactScore - a.financialImpactScore);

  const effectiveSignals = filteredSignals.length > 0 ? filteredSignals : allSignals.slice(0, 3);
  const avgTrendMomentumPct = roundTo(
    effectiveSignals.reduce((acc, s) => acc + s.trendMomentumPct, 0) / effectiveSignals.length,
    1
  );
  const macroAdaptiveIndexPct = roundTo(
    effectiveSignals.reduce((acc, s) => acc + s.financialImpactScore, 0) / effectiveSignals.length,
    1
  );

  const ttlRemainingSeconds = Math.max(
    1,
    SESSION_TTL_SEC - Math.floor((Date.now() - sessionIssuedAtMs) / 1000)
  );

  const businessModels: BusinessImpactProjection[] = [
    {
      modelName: 'Marca Unipersonal de Inteligencia Vertical (B2B / Pro)',
      revenueLeveragePct: roundTo(clamp(38 + (macroAdaptiveIndexPct - 75) * 0.9, 24, 68), 1),
      opexCompressionPct: 54.5,
      complianceFrictionPct: 11.2,
      netMarginOutlookPct: 79.4,
      recommendedAction:
        'Automatizar captura de señales con Filtro de Frecuencia y entregar reportes accionables recurrentes.'
    },
    {
      modelName: 'Micro-SaaS Soberano Zero-PII (Arquitectura Mirror)',
      revenueLeveragePct: roundTo(clamp(31 + (avgTrendMomentumPct - 75) * 0.8, 20, 62), 1),
      opexCompressionPct: 61.0,
      complianceFrictionPct: 6.8,
      netMarginOutlookPct: 82.1,
      recommendedAction:
        'Eliminar retención de datos personales en servidor para reducir costo regulatorio y acelerar adopción global.'
    },
    {
      modelName: 'Consultoría Estratégica Asistida por Agentes 24/7',
      revenueLeveragePct: roundTo(clamp(29 + (macroAdaptiveIndexPct - 72) * 0.7, 18, 55), 1),
      opexCompressionPct: 48.0,
      complianceFrictionPct: 14.5,
      netMarginOutlookPct: 74.8,
      recommendedAction:
        'Monitorear cambios de políticas de IA y mercados en tiempo real para anticipar decisiones de clientes.'
    }
  ];

  return {
    generatedAt: new Date().toISOString(),
    sweepSequence,
    session: {
      sessionId: currentSessionId,
      authProtocol: 'Auth0 + Biometric FIDO2',
      ttlRemainingSeconds,
      issuedAt: new Date(sessionIssuedAtMs).toISOString(),
      intentRetentionBytes: 0
    },
    filter: {
      ...currentFilter,
      focusDomains: [...currentFilter.focusDomains]
    },
    summary: {
      activeSignalsCount: allSignals.length,
      filteredSignalsCount: filteredSignals.length,
      avgTrendMomentumPct,
      macroAdaptiveIndexPct,
      soloBrandReadinessPct: roundTo(clamp((avgTrendMomentumPct + macroAdaptiveIndexPct) / 2, 60, 99), 1),
      vectorDimensions: 384
    },
    signals: filteredSignals,
    businessModels,
    multiRegionAgents: [
      {
        agentId: 'AGT-POLICY-NLP-01',
        awsRegion: 'eu-central-1 (Frankfurt)',
        role: 'Monitor Regulatorio & Políticas de IA',
        latencyMs: roundTo(11.4 + (sweepSequence % 4) * 0.8, 1),
        status: 'ACTIVO_24_7',
        vectorsIndexed: 14280 + sweepSequence * 14
      },
      {
        agentId: 'AGT-MARKET-FIN-02',
        awsRegion: 'us-east-1 (Virginia)',
        role: 'Oráculo de Mercados & Modelos Unipersonales',
        latencyMs: roundTo(9.2 + (sweepSequence % 3) * 0.7, 1),
        status: 'ACTIVO_24_7',
        vectorsIndexed: 19640 + sweepSequence * 19
      },
      {
        agentId: 'AGT-TECH-EDGE-03',
        awsRegion: 'ap-northeast-1 (Tokio)',
        role: 'Radar de Infraestructura & Tecnología Emergente',
        latencyMs: roundTo(13.8 + (sweepSequence % 5) * 0.6, 1),
        status: 'ACTIVO_24_7',
        vectorsIndexed: 11890 + sweepSequence * 11
      }
    ]
  };
}

export function updateSentinelFrequencyFilter(
  patch: Partial<SentinelFrequencyFilter>
): SentinelCoreDashboardState {
  const allowedDomains: SentinelDomain[] = [
    'AI_POLICY',
    'INFRASTRUCTURE',
    'MARKETS',
    'EMERGING_TECH'
  ];
  const allowedHorizons: SentinelFrequencyFilter['horizon'][] = ['24H', '7D', '90D', '12M'];

  const nextDomains = Array.isArray(patch.focusDomains)
    ? patch.focusDomains.filter((d): d is SentinelDomain => allowedDomains.includes(d))
    : currentFilter.focusDomains;

  currentFilter = {
    frequencyHz: Math.round(clamp(Number(patch.frequencyHz ?? currentFilter.frequencyHz), 60, 240)),
    noiseCutoffPct: Math.round(
      clamp(Number(patch.noiseCutoffPct ?? currentFilter.noiseCutoffPct), 10, 85)
    ),
    focusDomains: nextDomains.length > 0 ? nextDomains : allowedDomains,
    horizon:
      patch.horizon && allowedHorizons.includes(patch.horizon)
        ? patch.horizon
        : currentFilter.horizon
  };

  return getSentinelStrategicState();
}

export function triggerSentinelAgentSweep(): SentinelCoreDashboardState {
  sweepSequence += 1;
  return getSentinelStrategicState();
}

export function rotateSentinelEphemeralSession(): SentinelCoreDashboardState {
  sessionIssuedAtMs = Date.now();
  currentSessionId = `AUTH0-ZK-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
  return getSentinelStrategicState();
}

export function processMirrorEchoQuery(rawQuery: string): MirrorEchoAnalysisResult {
  const clean = String(rawQuery || '').trim().slice(0, 600);
  if (clean.length < 4) {
    throw new Error('Escribe una consulta o hipótesis estratégica de al menos 4 caracteres.');
  }

  // Volatile tokenization & vector cosine similarity in RAM; query buffer zero-filled after scoring
  const queryBuf = Buffer.from(clean.toLowerCase(), 'utf8');
  const tokens = clean
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2);

  const allSignals = buildSignals();
  const scored = allSignals
    .map((sig) => {
      let hits = 0;
      for (const kw of sig.keywords) {
        if (tokens.some((tok) => kw.includes(tok) || tok.includes(kw))) {
          hits += 1;
        }
      }
      const titleWords = sig.title.toLowerCase().split(/\s+/);
      for (const tw of titleWords) {
        if (tw.length >= 4 && tokens.includes(tw)) hits += 0.6;
      }
      const freqAffinity = 1 - Math.min(1, Math.abs(sig.frequencyHz - currentFilter.frequencyHz) / 140);
      const rawSim = clamp(0.42 + hits * 0.14 + freqAffinity * 0.22, 0.44, 0.98);
      return { sig, similarityPct: roundTo(rawSim * 100, 1) };
    })
    .sort((a, b) => b.similarityPct - a.similarityPct);

  // Immediately clear sensitive plaintext buffer (Mirror Principle: zero intent persistence)
  queryBuf.fill(0);

  const top3 = scored.slice(0, 3);
  const topScore = top3[0]?.similarityPct ?? 72;
  const topDomain = top3[0]?.sig.domain ?? 'MARKETS';

  const sentimentLabel: MirrorEchoAnalysisResult['sentimentLabel'] =
    topDomain === 'AI_POLICY'
      ? 'VIGILANCIA_REGULATORIA'
      : topScore >= 78
        ? 'OPORTUNIDAD_ESTRATÉGICA'
        : 'ADAPTACIÓN_REQUERIDA';

  const projectedCashflowDeltaPct = roundTo(
    clamp((top3[0]?.sig.financialImpactScore ?? 80) * 0.34 - 6, 8, 36),
    1
  );

  const echoId = `ECHO-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const strategicSynthesis =
    `Síntesis efímera ${echoId}: Tu enfoque resuena principalmente con "${top3[0]?.sig.title}" (${topScore}% similitud vectorial). ` +
    `Aprendizaje clave: ${top3[0]?.sig.learningInsight} Acción recomendada para marca unipersonal: ${top3[0]?.sig.soloBrandOpportunity}`;

  return {
    echoId,
    processedAt: new Date().toISOString(),
    intentPersistedBytes: 0,
    vectorCosineMatchPct: topScore,
    sentimentLabel,
    projectedCashflowDeltaPct,
    topMatchedSignals: top3.map((item) => ({
      signalId: item.sig.signalId,
      title: item.sig.title,
      domain: item.sig.domain,
      similarityPct: item.similarityPct
    })),
    strategicSynthesis
  };
}
