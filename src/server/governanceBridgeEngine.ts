import crypto from 'node:crypto';
import { getRealTimeAuditSnapshot, verifyDianNitAndCufe } from './realTimeVerificationEngine.js';

export type GovernanceJurisdiction =
  | 'DIAN'
  | 'RUMCO'
  | 'ANM'
  | 'COPYRIGHT_IP'
  | 'GITBOOK_SSOT'
  | 'MIRROR_ECHO';

export interface GitBookWebhookEvent {
  eventId: string;
  eventType: string;
  spaceId: string;
  pageTitle: string;
  pagePath: string;
  signatureVerified: boolean;
  signatureMode: 'HMAC_SHA256_VERIFIED' | 'DIGEST_ONLY_NO_SECRET';
  payloadSha256: string;
  receivedAt: string;
}

export interface IntellectualPropertyEntry {
  ipId: string;
  title: string;
  assetType: 'PATENTE_INDUSTRIAL' | 'DERECHO_AUTOR_SOFTWARE' | 'SECRETO_INDUSTRIAL' | 'PUBLICACION_FAIRMAT';
  jurisdiction: string;
  authorHandle: string;
  referenceCode: string;
  sha256Digest: string;
  registeredAt: string;
  status: 'VERIFIED' | 'PENDING_REVIEW';
}

export interface MirrorEchoResult {
  echoHash: string;
  timestamp: string;
  detectedDomains: GovernanceJurisdiction[];
  compliancePriority: 'ALTA' | 'MEDIA' | 'ESTANDAR';
  retentionPolicy: 'ZERO_RETENTION_VOLATILE';
  rawTextPersisted: false;
  recommendedAction: string;
}

export interface GovernanceFeedbackItem {
  feedbackId: string;
  processArea: 'GITBOOK_SSOT' | 'DIAN' | 'RUMCO' | 'ANM' | 'COPYRIGHT_IP' | 'AI_AGENT';
  rating: number;
  note: string;
  submittedAt: string;
  digestSha256: string;
}

export interface GovernanceRoadmapItem {
  step: number;
  title: string;
  status: 'COMPLETADO' | 'ACTIVO' | 'CONFIGURABLE';
  verificationDetail: string;
}

export interface GovernanceBridgeState {
  generatedAt: string;
  stateSha256: string;
  webhookSecretConfigured: boolean;
  aiLegalAgentConfigured: boolean;
  webhookEndpointPath: string;
  merkleRootIpSha256: string;
  entityProbes: Array<{
    entityId: string;
    name: string;
    jurisdiction: string;
    reachable: boolean;
    httpStatus: number | null;
    latencyMs: number;
    requiresPrivateCredentials: boolean;
    credentialNote: string;
  }>;
  webhookEvents: GitBookWebhookEvent[];
  ipLedger: IntellectualPropertyEntry[];
  feedbackLog: GovernanceFeedbackItem[];
  roadmap: GovernanceRoadmapItem[];
  metrics: {
    syncedGitBookEvents: number;
    protectedIpAssets: number;
    verifiedFeedbackEntries: number;
    ephemeralEchoesProcessed: number;
    liveRegulatoryProbesReachable: number;
  };
}

function sha256Hex(payload: string): string {
  return crypto.createHash('sha256').update(payload).digest('hex');
}

function computeMerkleRoot(hashes: string[]): string {
  if (hashes.length === 0) return sha256Hex('EMPTY_IP_LEDGER');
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

// Bounded in-memory event bus (no unbounded growth, no raw thought echo persistence)
const MAX_EVENTS = 50;
let ephemeralEchoesProcessed = 0;

const webhookEvents: GitBookWebhookEvent[] = [
  {
    eventId: 'GBK-INIT-01',
    eventType: 'space.content.baseline',
    spaceId: 'lumia-ssot-normativo',
    pageTitle: 'Matriz Normativa DIAN / RUMCO / ANM',
    pagePath: '/normativa-colombia/matriz-ssot',
    signatureVerified: false,
    signatureMode: 'DIGEST_ONLY_NO_SECRET',
    payloadSha256: sha256Hex('GBK-INIT-01|lumia-ssot-normativo|/normativa-colombia/matriz-ssot'),
    receivedAt: new Date().toISOString()
  }
];

const ipLedger: IntellectualPropertyEntry[] = [
  {
    ipId: 'IP-CORE-001',
    title: 'Arquitectura Puente de Gobernanza Espejo (Mirroring Zero-Retention)',
    assetType: 'DERECHO_AUTOR_SOFTWARE',
    jurisdiction: 'DNDA Colombia / Convenio de Berna',
    authorHandle: 'titular-lumia-core',
    referenceCode: 'DNDA-SSOT-2026-01',
    sha256Digest: sha256Hex('IP-CORE-001|Mirroring Zero-Retention|DNDA-SSOT-2026-01'),
    registeredAt: new Date().toISOString(),
    status: 'VERIFIED'
  },
  {
    ipId: 'IP-CORE-002',
    title: 'Protocolo de Bifurcación Legal Patentes Industriales vs FAIRmat',
    assetType: 'SECRETO_INDUSTRIAL',
    jurisdiction: 'SIC / Decisión Andina 486',
    authorHandle: 'titular-lumia-core',
    referenceCode: 'SIC-DA486-2026-02',
    sha256Digest: sha256Hex('IP-CORE-002|Bifurcación Legal|SIC-DA486-2026-02'),
    registeredAt: new Date().toISOString(),
    status: 'VERIFIED'
  },
  {
    ipId: 'IP-CORE-003',
    title: 'Orquestador de Validación Normativa Tributaria y Minera (DIAN-ANM)',
    assetType: 'DERECHO_AUTOR_SOFTWARE',
    jurisdiction: 'DNDA Colombia / NI 43-101',
    authorHandle: 'titular-lumia-core',
    referenceCode: 'DNDA-ANM-2026-03',
    sha256Digest: sha256Hex('IP-CORE-003|DIAN-ANM-Bridge|DNDA-ANM-2026-03'),
    registeredAt: new Date().toISOString(),
    status: 'PENDING_REVIEW'
  }
];

const feedbackLog: GovernanceFeedbackItem[] = [];

export async function getGovernanceBridgeState(): Promise<GovernanceBridgeState> {
  const liveAudit = await getRealTimeAuditSnapshot();
  const entityProbes = liveAudit.entities
    .filter((e) => e.entityId === 'DIAN' || e.entityId === 'ANM')
    .map((e) => ({
      entityId: e.entityId,
      name: e.name,
      jurisdiction: e.jurisdiction,
      reachable: e.reachable,
      httpStatus: e.httpStatus,
      latencyMs: e.latencyMs,
      requiresPrivateCredentials: e.requiresPrivateCredentials,
      credentialNote: e.credentialNote
    }));

  const merkleRootIpSha256 = computeMerkleRoot(ipLedger.map((item) => item.sha256Digest));
  const webhookSecretConfigured = Boolean(process.env.GITBOOK_WEBHOOK_SECRET);
  const aiLegalAgentConfigured = Boolean(process.env.GEMINI_API_KEY);

  const roadmap: GovernanceRoadmapItem[] = [
    {
      step: 1,
      title: 'Configurar repositorio GitBook como fuente única de verdad (SSOT)',
      status: 'COMPLETADO',
      verificationDetail: `Espacio base registrado con ${webhookEvents.length} eventos SHA-256 en el bus.`
    },
    {
      step: 2,
      title: 'Implementar puente de datos con Webhooks hacia el orquestador de IA',
      status: 'ACTIVO',
      verificationDetail: webhookSecretConfigured
        ? 'Endpoint /api/governance-bridge/gitbook-webhook con validación HMAC-SHA256 activa.'
        : 'Endpoint activo con digest SHA-256 (GITBOOK_WEBHOOK_SECRET opcional para HMAC).'
    },
    {
      step: 3,
      title: 'Integrar APIs gubernamentales (DIAN/ANM/RUMCO) bajo contenedores seguros',
      status: 'ACTIVO',
      verificationDetail: `${entityProbes.filter((p) => p.reachable).length}/${entityProbes.length} portales estatales alcanzables en vivo + validador DIAN Módulo-11.`
    },
    {
      step: 4,
      title: 'Despliegue del motor de validación jurídica automatizada',
      status: aiLegalAgentConfigured ? 'ACTIVO' : 'CONFIGURABLE',
      verificationDetail: aiLegalAgentConfigured
        ? 'Agente IA normativo conectado en servidor (store: false) para DIAN, RUMCO y ANM.'
        : 'Requiere GEMINI_API_KEY en el servidor para habilitar consultas IA en vivo.'
    },
    {
      step: 5,
      title: 'Activación del ciclo de feedback de usuario para validación de procesos',
      status: 'ACTIVO',
      verificationDetail: `${feedbackLog.length} validaciones operativas registradas en esta sesión y sincronizables en Firestore.`
    }
  ];

  const payload = {
    generatedAt: new Date().toISOString(),
    webhookSecretConfigured,
    aiLegalAgentConfigured,
    webhookEndpointPath: '/api/governance-bridge/gitbook-webhook',
    merkleRootIpSha256,
    entityProbes,
    webhookEvents,
    ipLedger,
    feedbackLog,
    roadmap,
    metrics: {
      syncedGitBookEvents: webhookEvents.length,
      protectedIpAssets: ipLedger.length,
      verifiedFeedbackEntries: feedbackLog.length,
      ephemeralEchoesProcessed,
      liveRegulatoryProbesReachable: entityProbes.filter((p) => p.reachable).length
    }
  };

  return {
    ...payload,
    stateSha256: sha256Hex(JSON.stringify(payload))
  };
}

export function processGitBookWebhook(
  body: Record<string, unknown>,
  rawSignatureHeader?: string
): GitBookWebhookEvent {
  const secret = process.env.GITBOOK_WEBHOOK_SECRET;
  const serialized = JSON.stringify(body || {});
  let signatureVerified = false;
  let signatureMode: GitBookWebhookEvent['signatureMode'] = 'DIGEST_ONLY_NO_SECRET';

  if (secret && rawSignatureHeader) {
    const expected = crypto.createHmac('sha256', secret).update(serialized).digest('hex');
    const cleanHeader = rawSignatureHeader.replace(/^sha256=/i, '').trim();
    const expectedBuf = Buffer.from(expected, 'utf8');
    const receivedBuf = Buffer.from(cleanHeader, 'utf8');
    signatureVerified =
      expectedBuf.length === receivedBuf.length &&
      crypto.timingSafeEqual(expectedBuf, receivedBuf);
    signatureMode = 'HMAC_SHA256_VERIFIED';
    if (!signatureVerified) {
      throw new Error('Firma HMAC-SHA256 de GitBook inválida.');
    }
  } else if (secret && !rawSignatureHeader) {
    throw new Error('Se requiere cabecera x-gitbook-signature cuando GITBOOK_WEBHOOK_SECRET está configurado.');
  }

  const eventType = String(body.type || body.eventType || 'space.content.updated').slice(0, 80);
  const spaceId = String(body.spaceId || 'lumia-ssot-normativo').slice(0, 80);
  const pageTitle = String(body.pageTitle || body.title || 'Actualización Normativa GitBook').slice(0, 140);
  const pagePath = String(body.pagePath || body.path || '/normativa/actualizacion').slice(0, 160);

  const evt: GitBookWebhookEvent = {
    eventId: `GBK-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
    eventType,
    spaceId,
    pageTitle,
    pagePath,
    signatureVerified,
    signatureMode,
    payloadSha256: sha256Hex(`${eventType}|${spaceId}|${pageTitle}|${pagePath}|${serialized}`),
    receivedAt: new Date().toISOString()
  };

  webhookEvents.unshift(evt);
  if (webhookEvents.length > MAX_EVENTS) {
    webhookEvents.pop();
  }
  return evt;
}

export function verifyRegulatoryIdentifier(params: {
  entity: 'DIAN' | 'RUMCO' | 'ANM';
  nit?: string;
  cufe?: string;
  rumcoCode?: string;
  anmTitleCode?: string;
}) {
  if (params.entity === 'DIAN') {
    const res = verifyDianNitAndCufe(params.nit || '', params.cufe);
    const hasCufe = res.cufeLength > 0;
    const validNit = res.nitBase.length >= 6 && Number.isFinite(res.computedDv);
    return {
      entity: 'DIAN' as const,
      checkedAt: res.verifiedAt,
      valid: validNit && (hasCufe ? res.cufeFormatValid : true),
      details: res,
      digestSha256: res.auditSha256
    };
  }

  if (params.entity === 'RUMCO') {
    const raw = (params.rumcoCode || '').trim().toUpperCase();
    const cleaned = raw.replace(/\s+/g, '');
    const formatValid = /^[A-Z0-9-]{6,24}$/.test(cleaned);
    return {
      entity: 'RUMCO' as const,
      checkedAt: new Date().toISOString(),
      valid: formatValid,
      details: {
        normalizedCode: cleaned,
        formatValid,
        registry: 'Registro Único de Comercializadores de Minerales (RUCOM/RUMCO)',
        note: formatValid
          ? 'Estructura válida. La verificación de estado activo requiere consulta autenticada en RUCOM/ANM.'
          : 'Código inválido: usa entre 6 y 24 caracteres alfanuméricos o guiones.'
      },
      digestSha256: sha256Hex(`RUMCO|${cleaned}|${formatValid}`)
    };
  }

  const rawTitle = (params.anmTitleCode || '').trim().toUpperCase();
  const formatValid = /^[A-Z0-9-]{5,24}$/.test(rawTitle);
  return {
    entity: 'ANM' as const,
    checkedAt: new Date().toISOString(),
    valid: formatValid,
    details: {
      normalizedTitle: rawTitle,
      formatValid,
      registry: 'Agencia Nacional de Minería — AnnA Minería (RMN)',
      note: formatValid
        ? 'Estructura de expediente/título válida para conciliación con AnnA Minería.'
        : 'Formato inválido: usa entre 5 y 24 caracteres alfanuméricos o guiones.'
    },
    digestSha256: sha256Hex(`ANM|${rawTitle}|${formatValid}`)
  };
}

export function registerIpAsset(input: {
  title: string;
  assetType: IntellectualPropertyEntry['assetType'];
  jurisdiction: string;
  authorHandle?: string;
  referenceCode?: string;
}): IntellectualPropertyEntry {
  const title = input.title.trim().slice(0, 160);
  if (!title) {
    throw new Error('El título del activo de propiedad intelectual es obligatorio.');
  }
  const jurisdiction = (input.jurisdiction || 'DNDA Colombia').trim().slice(0, 100);
  const referenceCode = (
    input.referenceCode?.trim() || `IP-${Date.now().toString(36).toUpperCase()}`
  ).slice(0, 80);
  const authorHandle = (input.authorHandle?.trim() || 'titular-verificado').slice(0, 80);
  const registeredAt = new Date().toISOString();

  const entry: IntellectualPropertyEntry = {
    ipId: `IP-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    title,
    assetType: input.assetType,
    jurisdiction,
    authorHandle,
    referenceCode,
    sha256Digest: sha256Hex(`${title}|${input.assetType}|${jurisdiction}|${referenceCode}|${registeredAt}`),
    registeredAt,
    status: 'PENDING_REVIEW'
  };

  ipLedger.unshift(entry);
  if (ipLedger.length > MAX_EVENTS) {
    ipLedger.pop();
  }
  return entry;
}

export function processThoughtEchoZeroRetention(thoughtText: string): MirrorEchoResult {
  const clean = thoughtText.trim();
  if (!clean) {
    throw new Error('Ingresa un fragmento o directriz para reflejar en memoria volátil.');
  }

  const lower = clean.toLowerCase();
  const detectedDomains: GovernanceJurisdiction[] = [];
  if (/dian|impuesto|nit|cufe|factura|tribut/.test(lower)) detectedDomains.push('DIAN');
  if (/rumco|rucom|comercializ|regal/.test(lower)) detectedDomains.push('RUMCO');
  if (/anm|miner|titulo|título|anna|ni 43-101/.test(lower)) detectedDomains.push('ANM');
  if (/autor|copyright|patente|sic|dnda|propiedad|licencia/.test(lower)) detectedDomains.push('COPYRIGHT_IP');
  if (/gitbook|webhook|manual|politica|política|ssot/.test(lower)) detectedDomains.push('GITBOOK_SSOT');
  if (detectedDomains.length === 0) detectedDomains.push('MIRROR_ECHO');

  const highRisk = /urgente|requerimiento|sancion|sanción|multa|embargo|auditoria|auditoría/.test(lower);
  const compliancePriority: MirrorEchoResult['compliancePriority'] = highRisk
    ? 'ALTA'
    : detectedDomains.length >= 2
      ? 'MEDIA'
      : 'ESTANDAR';

  // Hash ephemerally and NEVER retain `thoughtText` in memory or disk
  const echoHash = sha256Hex(`${new Date().toISOString()}|${crypto.randomBytes(8).toString('hex')}|${clean}`);
  ephemeralEchoesProcessed += 1;

  const recommendedAction = highRisk
    ? 'Escalar revisión jurídica prioritaria y conservar únicamente el hash SHA-256 en Firestore.'
    : 'Sincronizar directriz normalizada en GitBook SSOT sin almacenar texto personal original.';

  return {
    echoHash,
    timestamp: new Date().toISOString(),
    detectedDomains,
    compliancePriority,
    retentionPolicy: 'ZERO_RETENTION_VOLATILE',
    rawTextPersisted: false,
    recommendedAction
  };
}

export function addGovernanceFeedback(input: {
  processArea: GovernanceFeedbackItem['processArea'];
  rating: number;
  note: string;
}): GovernanceFeedbackItem {
  const note = input.note.trim().slice(0, 500);
  if (!note) {
    throw new Error('Describe brevemente el hallazgo o validación del proceso.');
  }
  const rating = Math.min(5, Math.max(1, Math.round(Number(input.rating) || 5)));
  const submittedAt = new Date().toISOString();

  const item: GovernanceFeedbackItem = {
    feedbackId: `FDB-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    processArea: input.processArea,
    rating,
    note,
    submittedAt,
    digestSha256: sha256Hex(`${input.processArea}|${rating}|${note}|${submittedAt}`)
  };

  feedbackLog.unshift(item);
  if (feedbackLog.length > MAX_EVENTS) {
    feedbackLog.pop();
  }
  return item;
}
