// Luminax Guardian Core - Service & Data Models
// Privacidad soberana y protección integral para activos digitales críticos

export interface DiffieHellmanSession {
  sessionId: string;
  curve: 'X25519' | 'NIST P-256' | 'Ed448';
  clientPublicKey: string;
  serverPublicKey: string;
  sharedSecretHash: string;
  derivedKeyFingerprint: string;
  establishedAt: string;
  status: 'ESTABLISHED' | 'RE_KEYING' | 'TERMINATED';
  cipherSuite: string;
}

export interface ZkProofRecord {
  proofId: string;
  claim: string;
  circuitType: 'Groth16' | 'PLONK' | 'Bulletproofs';
  publicInputs: Record<string, string | number | boolean>;
  proofDigest: string;
  isValid: boolean;
  verificationLatencyMs: number;
  generatedAt: string;
}

export interface FrequencyFilterTelemetry {
  currentHz: number;
  attenuationDb: number;
  profile: 'STRICT_ANONYMIZATION' | 'DYNAMIC_BAND' | 'SOVEREIGN_DISCONNECT' | 'CUSTOM';
  anonymizedStreamsCount: number;
  interceptedNoisePackets: number;
  snrRatio: number; // Signal-to-noise ratio
  blake3Checksum: string;
  activeFilterMatrix: number[];
}

export interface EphemeralMirrorLog {
  id: string;
  operation: string;
  inputByteSize: number;
  executionMemoryAddress: string;
  ttlRemainingMs: number;
  maxTtlMs: number;
  status: 'IN_RAM' | 'EXPIRING' | 'ZERO_PURGED';
  callerNode: string;
}

export interface EdgeIntrusionAlert {
  id: string;
  timestamp: string;
  sourceEdgeRegion: string;
  nodeName: string;
  vector: string;
  severity: 'INFO' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'MITIGATED' | 'ISOLATING' | 'DEFLECTED_TO_HONEYPOT';
  latencySubMs: number;
  actionTaken: string;
}

export interface PasskeyCredential {
  credentialId: string;
  userHandle: string;
  rpId: string;
  authenticatorType: 'TouchID / FaceID' | 'YubiKey 5 FIDO2' | 'Titan Security Key';
  publicKeyAlgorithm: string;
  signCounter: number;
  attestationFormat: string;
  lastVerifiedAt: string;
  status: 'ACTIVE_BOUND' | 'PENDING_VERIFY' | 'REVOKED';
}

export interface EdgeServerNode {
  id: string;
  region: string;
  city: string;
  status: 'HEALTHY' | 'PEERING' | 'ISOLATED';
  latencyMs: number;
  wireGuardStatus: 'ENCRYPTED_MESH' | 'ACTIVE';
  activeInstances: number;
  ephemeralRamWipeIntervalSec: number;
}

export interface RoadmapMilestone {
  step: number;
  title: string;
  description: string;
  status: 'COMPLETED' | 'ACTIVE' | 'PENDING';
  implementationStandard: string;
  verificationHash: string;
}

// Initial Data & Mock Engine
export const INITIAL_DH_SESSION: DiffieHellmanSession = {
  sessionId: 'DH-SEC-X25519-89021',
  curve: 'X25519',
  clientPublicKey: '0x3a4f89b27c112d8a0f...d782e44',
  serverPublicKey: '0x99e2a1b73105ff78c1...e455a10',
  sharedSecretHash: 'BLAKE3:f6a49c28749a0e63bc29...812d09a',
  derivedKeyFingerprint: 'SHA256:d82e...771c',
  establishedAt: new Date().toLocaleTimeString(),
  status: 'ESTABLISHED',
  cipherSuite: 'ChaCha20-Poly1305-IETF / Axum-Crypto-Core'
};

export const INITIAL_ZK_PROOFS: ZkProofRecord[] = [
  {
    proofId: 'ZKP-092-PROOF-SOLVENCY',
    claim: 'Prueba de Solvencia de Activos sin Exponer Saldo Real (> $2.5M USD)',
    circuitType: 'Groth16',
    publicInputs: { assetThreshold: '2500000', epoch: 2026, jurisdictionExclusion: 'UK-Excluded' },
    proofDigest: '0x718a99c42de981a...bc44e',
    isValid: true,
    verificationLatencyMs: 0.84,
    generatedAt: 'Hace 4 min'
  },
  {
    proofId: 'ZKP-093-PROOF-KYC-ANON',
    claim: 'Acreditación de Cumplimiento Normativo DIAN sin Divulgación de PII',
    circuitType: 'PLONK',
    publicInputs: { verifiedByAuthority: true, taxAuditCompliant: true, zeroTraceActive: true },
    proofDigest: '0x192eab88c0019ff...dd81a',
    isValid: true,
    verificationLatencyMs: 1.12,
    generatedAt: 'Hace 12 min'
  },
  {
    proofId: 'ZKP-094-PROOF-KEY-DELEGATION',
    claim: 'Delegación Efímera de Autorización de Activos Críticos',
    circuitType: 'Bulletproofs',
    publicInputs: { maxTtlSeconds: 30, executionContext: 'Rust-Axum-Memory' },
    proofDigest: '0x9f0183acbd89410...22ea3',
    isValid: true,
    verificationLatencyMs: 0.62,
    generatedAt: 'Hace 19 min'
  }
];

export const INITIAL_EDGE_NODES: EdgeServerNode[] = [
  { id: 'edge-fly-iad', region: 'iad', city: 'Virginia (US-East)', status: 'HEALTHY', latencyMs: 0.28, wireGuardStatus: 'ENCRYPTED_MESH', activeInstances: 4, ephemeralRamWipeIntervalSec: 15 },
  { id: 'edge-fly-fra', region: 'fra', city: 'Frankfurt (EU-Central)', status: 'HEALTHY', latencyMs: 0.42, wireGuardStatus: 'ENCRYPTED_MESH', activeInstances: 3, ephemeralRamWipeIntervalSec: 15 },
  { id: 'edge-fly-gru', region: 'gru', city: 'São Paulo (LatAm-East)', status: 'HEALTHY', latencyMs: 0.35, wireGuardStatus: 'ENCRYPTED_MESH', activeInstances: 3, ephemeralRamWipeIntervalSec: 10 },
  { id: 'edge-fly-bog', region: 'bog', city: 'Bogotá (LatAm-North)', status: 'HEALTHY', latencyMs: 0.19, wireGuardStatus: 'ENCRYPTED_MESH', activeInstances: 2, ephemeralRamWipeIntervalSec: 10 },
  { id: 'edge-fly-nrt', region: 'nrt', city: 'Tokyo (Asia-East)', status: 'HEALTHY', latencyMs: 0.51, wireGuardStatus: 'ENCRYPTED_MESH', activeInstances: 2, ephemeralRamWipeIntervalSec: 15 }
];

export const INITIAL_INTRUSION_ALERTS: EdgeIntrusionAlert[] = [
  {
    id: 'ALT-8821',
    timestamp: '22:31:05.112',
    sourceEdgeRegion: 'bog',
    nodeName: 'edge-fly-bog',
    vector: 'Intento de sondeo de puerto LibSQL remoto no cifrado',
    severity: 'MEDIUM',
    status: 'DEFLECTED_TO_HONEYPOT',
    latencySubMs: 0.18,
    actionTaken: 'Aislado y reconducido a señuelo sintético en memoria'
  },
  {
    id: 'ALT-8822',
    timestamp: '22:34:19.840',
    sourceEdgeRegion: 'fra',
    nodeName: 'edge-fly-fra',
    vector: 'Re-play attack con firmas obsoletas de Passkey',
    severity: 'HIGH',
    status: 'MITIGATED',
    latencySubMs: 0.22,
    actionTaken: 'Desafío criptográfico WebAuthn invalidado; IP temporalmente nula'
  },
  {
    id: 'ALT-8823',
    timestamp: '22:38:44.209',
    sourceEdgeRegion: 'iad',
    nodeName: 'edge-fly-iad',
    vector: 'Análisis de correlación de tráfico de paquetes',
    severity: 'LOW',
    status: 'MITIGATED',
    latencySubMs: 0.11,
    actionTaken: 'Filtro Dinámico de Frecuencia activó ruido blanco gaussiano'
  }
];

export const INITIAL_PASSKEYS: PasskeyCredential[] = [
  {
    credentialId: 'cred_pk_bio_9018442',
    userHandle: 'sovereign_operator_01',
    rpId: 'guardian.luminax.internal',
    authenticatorType: 'TouchID / FaceID',
    publicKeyAlgorithm: 'ES256 (ECDSA P-256 with SHA-256)',
    signCounter: 142,
    attestationFormat: 'fido-u2f / apple-biometrics',
    lastVerifiedAt: 'Hace 2 min',
    status: 'ACTIVE_BOUND'
  },
  {
    credentialId: 'cred_pk_fido_3901124',
    userHandle: 'hardware_token_vault_key',
    rpId: 'guardian.luminax.internal',
    authenticatorType: 'YubiKey 5 FIDO2',
    publicKeyAlgorithm: 'Ed25519',
    signCounter: 49,
    attestationFormat: 'packed-attestation-hardware',
    lastVerifiedAt: 'Hace 38 min',
    status: 'ACTIVE_BOUND'
  }
];

export const GUARDIAN_ROADMAP: RoadmapMilestone[] = [
  {
    step: 1,
    title: "Capa de confianza mediante intercambio Diffie-Hellman",
    description: "Intercambio de claves públicas ECDH (curva X25519) para crear un canal soberano inviolable antes de transmitir un solo byte.",
    status: "COMPLETED",
    implementationStandard: "Rust Axum + x25519-dalek + ChaCha20-Poly1305",
    verificationHash: "BLAKE3:9f02...88ab"
  },
  {
    step: 2,
    title: "Motor de filtrado de frecuencia para anonimización",
    description: "Control de modulación espectral en tiempo real que dispersa patrones de tráfico y anonimiza flujos entrantes.",
    status: "ACTIVE",
    implementationStandard: "Dynamic Frequency Filter (DFF) a 104-180 Hz con inyección de ruido de confusión",
    verificationHash: "BLAKE3:3a11...99bc"
  },
  {
    step: 3,
    title: "Despliegue en servidores edge para reducir superficie de ataque",
    description: "Infraestructura global en Fly.io con enrutamiento Anycast y mallas privadas cifradas por WireGuard 6PN.",
    status: "ACTIVE",
    implementationStandard: "Fly.io isolated micro-VMs + Turso LibSQL Edge Replicas",
    verificationHash: "BLAKE3:6c99...7712"
  },
  {
    step: 4,
    title: "Validación de identidad basada exclusivamente en Passkeys",
    description: "Erradicación total de contraseñas mediante WebAuthn FIDO2 y atestación criptográfica respaldada por enclaves de hardware.",
    status: "COMPLETED",
    implementationStandard: "WebAuthn Level 3 + Passkeys Biométricos en Turso con cifrado en reposo",
    verificationHash: "BLAKE3:1104...55ef"
  },
  {
    step: 5,
    title: "Purga automatizada de logs y datos efímeros (Privacidad del Yo)",
    description: "Zero-Trace Protocol: memoria volátil purgada automáticamente vía memset_s a 0x00 al culminar cada transacción.",
    status: "ACTIVE",
    implementationStandard: "Arquitectura Mirror en memoria volátil de Rust sin persistencia de estado de intención",
    verificationHash: "BLAKE3:88ea...0041"
  }
];
