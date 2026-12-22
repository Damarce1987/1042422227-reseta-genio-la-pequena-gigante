export interface NodeStatus {
  id: string;
  name: string;
  type: 'ANDROID' | 'WINDOWS' | 'CLOUD_RUN' | 'EDGE_SENSOR';
  status: 'ONLINE' | 'SYNCING' | 'IDLE';
  latencyMs: number;
  memoryMb: number;
  ip: string;
  kernelChannel: string;
}

export interface FirestoreMutation {
  id: string;
  collection: string;
  operation: 'SET' | 'UPDATE' | 'IMMUTABLE_COMMIT';
  merkleHash: string;
  timestamp: string;
  verifiedZk: boolean;
}

export interface TelemetrySample {
  id: string;
  quantumDecoherenceRate: number;
  telemetryThroughputKbps: number;
  networkJitterUs: number;
  createdAt: string;
}

export interface KernelStatePayload {
  capturedAt: string;
  kernelVersion: string;
  kernelMode: 'VIRTUAL_MICROKERNEL_V4' | 'STANDALONE' | 'DIAGNOSTIC';
  merkleRoot: string;
  frequencyFilter: {
    frequencyHz: number;
    filterSensitivity: number;
    mirrorPrivacyActive: boolean;
    noiseRejectionDb: number;
  };
  nodes: NodeStatus[];
  recentMutations: FirestoreMutation[];
  terminalRingBuffer: string[];
  observability: {
    quantumDecoherenceRate: number;
    telemetryThroughputKbps: number;
    networkJitterUs: number;
  };
}

export interface RoadmapStep {
  id: number;
  title: string;
  description: string;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'PENDING';
  validationKey: string;
  details: string[];
}

export interface MicroserviceAuditItem {
  id: string;
  name: string;
  layer: 'KERNEL_RUNTIME' | 'DATABASE' | 'CRYPTO_VAULT' | 'TRADE_SECRET' | 'NETWORK_SECURITY';
  status: 'PASS' | 'WARN' | 'OPTIMIZED';
  latencyMs: number;
  summary: string;
  metrics: Array<{ label: string; value: string }>;
  recommendations: string[];
}

export interface TradeSecretControlRule {
  id: string;
  title: string;
  classification: 'SECRETO_INDUSTRIAL_CORE' | 'CONFIDENCIAL_I_D' | 'USO_INTERNO_RESTRINGIDO';
  protectionLayer:
    | 'ZERO_KNOWLEDGE_HASH_ONLY'
    | 'AES_256_GCM_CSEK'
    | 'FIRESTORE_ABAC_MASTER_GATE'
    | 'MIRROR_ZERO_RETENTION';
  codeExposurePolicy: 'SHA256_DIGEST_ONLY' | 'NO_SOURCE_EXPORT';
  controlReference: string;
  status: 'ENFORCED' | 'ADVISORY';
  description: string;
}

export interface ReynaxSystemAuditReport {
  auditedAt: string;
  overallPosture: 'HARDENED_OPTIMAL' | 'HARDENED_WITH_ADVISORIES';
  scorePct: number;
  runtime: {
    nodeVersion: string;
    uptimeSeconds: number;
    rssMb: number;
    heapUsedMb: number;
    heapTotalMb: number;
    eventLoopLagMs: number;
    wsConnectedClients: number;
    recipeCacheSize: number;
    recipeCacheCapacity: number;
  };
  databaseInventory: {
    firestoreProjectId: string;
    firestoreDatabaseId: string;
    blueprintCollectionsCount: number;
    rulesLineCount: number;
    rulesEnforcesMasterGate: boolean;
    rulesEnforcesDefaultDeny: boolean;
    timescaleWalSequence: number;
    timescaleAuditCount: number;
  };
  microservices: MicroserviceAuditItem[];
  tradeSecretRules: TradeSecretControlRule[];
}

export async function safeJson<T>(res: Response): Promise<T> {
  const text = await res.text();
  const ct = res.headers.get('content-type') || '';
  if (
    text.trimStart().startsWith('<!') ||
    (!ct.includes('application/json') && text.includes('<html'))
  ) {
    throw new Error(`Respuesta HTTP ${res.status} inesperada del servidor.`);
  }
  const data = JSON.parse(text);
  if (!res.ok) {
    throw new Error(data?.error || `Error HTTP ${res.status}`);
  }
  return data as T;
}
