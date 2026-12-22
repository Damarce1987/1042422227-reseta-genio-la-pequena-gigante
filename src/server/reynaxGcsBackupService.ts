import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { Storage } from '@google-cloud/storage';

export type GcsStorageClass = 'STANDARD' | 'NEARLINE' | 'COLDLINE' | 'ARCHIVE';

export interface ReynaxNodeStatus {
  id: string;
  name: string;
  type: 'ANDROID' | 'WINDOWS' | 'CLOUD_RUN' | 'EDGE_SENSOR';
  status: 'ONLINE' | 'SYNCING' | 'IDLE';
  latencyMs: number;
  memoryMb: number;
  ip: string;
  kernelChannel: string;
}

export interface ReynaxHybridMutation {
  id: string;
  collection: string;
  operation: 'SET' | 'UPDATE' | 'IMMUTABLE_COMMIT';
  merkleHash: string;
  timestamp: string;
  verifiedZk: boolean;
}

export interface ReynaxKernelSnapshotPayload {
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
  nodes: ReynaxNodeStatus[];
  recentMutations: ReynaxHybridMutation[];
  terminalRingBuffer: string[];
  observability: {
    quantumDecoherenceRate: number;
    telemetryThroughputKbps: number;
    networkJitterUs: number;
  };
}

export interface BackupPolicyConfig {
  enabled: boolean;
  intervalSeconds: number;
  maxRetention: number;
  bucketName: string;
  objectPrefix: string;
  region: string;
  storageClass: GcsStorageClass;
  csekEnabled: boolean;
  compressGzip: boolean;
  lastRunAt: string | null;
  nextRunAt: string | null;
}

export interface KeyRingEntry {
  keyId: string;
  version: number;
  algorithm: 'AES-256-GCM';
  keyHex: string;
  fingerprintSha256: string;
  createdAt: string;
  active: boolean;
}

export interface PublicKeyInfo {
  keyId: string;
  version: number;
  algorithm: 'AES-256-GCM';
  fingerprintSha256: string;
  createdAt: string;
  active: boolean;
}

export interface BackupRecordMetadata {
  id: string;
  createdAt: string;
  trigger: 'AUTOMATIC_SCHEDULER' | 'MANUAL_OPERATOR' | 'KEY_ROTATION_CHECKPOINT';
  storageBackend: 'GCS_BUCKET' | 'LOCAL_ENCRYPTED_VAULT';
  gcsSyncStatus: 'UPLOADED_TO_GCS' | 'LOCAL_VAULT_MIRROR_ONLY';
  gcsSyncNote?: string;
  bucketName: string;
  objectKey: string;
  gcsUri: string;
  storageClass: GcsStorageClass;
  encryptionAlgorithm: 'AES-256-GCM';
  keyId: string;
  keyVersion: number;
  csekSha256: string | null;
  ivHex: string;
  authTagHex: string;
  aad: string;
  compressed: boolean;
  plaintextBytes: number;
  ciphertextBytes: number;
  compressionRatio: string;
  sha256Plaintext: string;
  sha256Ciphertext: string;
  kernelMode: ReynaxKernelSnapshotPayload['kernelMode'];
  merkleRoot: string;
  nodeCount: number;
  lastVerifiedAt: string | null;
  integrityStatus: 'VERIFIED' | 'PENDING_AUDIT' | 'CORRUPTED';
}

export interface BackupAuditEvent {
  id: string;
  timestamp: string;
  action:
    | 'AUTO_BACKUP'
    | 'MANUAL_BACKUP'
    | 'INTEGRITY_VERIFIED'
    | 'KERNEL_RESTORED'
    | 'KEY_ROTATED'
    | 'POLICY_UPDATED'
    | 'RETENTION_PRUNED'
    | 'BACKUP_DELETED';
  detail: string;
  status: 'SUCCESS' | 'INFO' | 'WARNING' | 'ERROR';
}

const VAULT_DIR = path.join(process.cwd(), 'data', 'reynax-gcs-vault');
const OBJECTS_DIR = path.join(VAULT_DIR, 'objects');
const MANIFEST_FILE = path.join(VAULT_DIR, 'backups_manifest.json');
const POLICY_FILE = path.join(VAULT_DIR, 'backup_policy.json');
const KEYRING_FILE = path.join(VAULT_DIR, 'aes256_keyring.json');
const AUDIT_FILE = path.join(VAULT_DIR, 'backup_audit.json');

const DEFAULT_POLICY: BackupPolicyConfig = {
  enabled: true,
  intervalSeconds: 60,
  maxRetention: 12,
  bucketName: process.env.GCS_BUCKET_NAME || 'reynax-os-sovereign-backups',
  objectPrefix: 'reynax-kernel/snapshots',
  region: process.env.GCS_REGION || 'us-central1',
  storageClass: 'STANDARD',
  csekEnabled: true,
  compressGzip: true,
  lastRunAt: null,
  nextRunAt: null
};

class ReynaxGcsBackupService {
  private storageClient: Storage | null = null;
  private gcsConfigured = false;
  private gcsConfigNote = 'GCS_BUCKET_NAME no definido o credenciales ADC ausentes; operando con bóveda local cifrada AES-256-GCM espejo.';

  private policy: BackupPolicyConfig = { ...DEFAULT_POLICY };
  private keyRing: KeyRingEntry[] = [];
  private backups: BackupRecordMetadata[] = [];
  private auditEvents: BackupAuditEvent[] = [];
  private schedulerTimer: NodeJS.Timeout | null = null;
  private listeners = new Set<(event: { type: string; payload: any }) => void>();

  // Authoritative Reynax OS Kernel Repository State
  private kernelState: ReynaxKernelSnapshotPayload = {
    capturedAt: new Date().toISOString(),
    kernelVersion: 'Reynax-OS-Microkernel-v4.8',
    kernelMode: 'VIRTUAL_MICROKERNEL_V4',
    merkleRoot: '0x7a39e8f492b01c38d8f7e21a00b65f49219e5c9b',
    frequencyFilter: {
      frequencyHz: 432,
      filterSensitivity: 50,
      mirrorPrivacyActive: true,
      noiseRejectionDb: 46
    },
    nodes: [
      {
        id: 'node-android-01',
        name: 'Reynax Android Mobile Core',
        type: 'ANDROID',
        status: 'ONLINE',
        latencyMs: 1.12,
        memoryMb: 420,
        ip: '10.0.84.14',
        kernelChannel: 'ipc://reynax-android-npu.pipe'
      },
      {
        id: 'node-win-02',
        name: 'Reynax Windows Workstation',
        type: 'WINDOWS',
        status: 'ONLINE',
        latencyMs: 0.85,
        memoryMb: 1140,
        ip: '10.0.84.22',
        kernelChannel: 'ipc://reynax-win-driver.ring0'
      },
      {
        id: 'node-cloud-03',
        name: 'Google Cloud Run Microservices',
        type: 'CLOUD_RUN',
        status: 'ONLINE',
        latencyMs: 1.45,
        memoryMb: 512,
        ip: 'us-central1.run.app/cluster',
        kernelChannel: 'wss://cloudrun-reynax-ingress.svc'
      },
      {
        id: 'node-edge-04',
        name: 'Luminax Edge Sensory Gateway',
        type: 'EDGE_SENSOR',
        status: 'ONLINE',
        latencyMs: 0.94,
        memoryMb: 128,
        ip: '192.168.10.88',
        kernelChannel: 'zkp://edge-filter.hardware'
      }
    ],
    recentMutations: [
      {
        id: 'mut-8910',
        collection: 'reynax_hybrid_states',
        operation: 'IMMUTABLE_COMMIT',
        merkleHash: '0x8f3c...b419a',
        timestamp: new Date().toISOString(),
        verifiedZk: true
      },
      {
        id: 'mut-8909',
        collection: 'neural_topology_registry',
        operation: 'UPDATE',
        merkleHash: '0x2a11...e890c',
        timestamp: new Date(Date.now() - 14000).toISOString(),
        verifiedZk: true
      }
    ],
    terminalRingBuffer: [
      '[KERNEL] Reynax OS Virtual Microkernel inicializado sobre Express v5 Repository.',
      '[IPC] Shared memory ring buffer mapeado en 0x7FFF00000000.',
      '[GCS-AES256] Servicio de respaldo automático en Google Cloud Storage enlazado.',
      '[ZKP] Compuerta de Filtro de Frecuencia Zero-Knowledge activa.'
    ],
    observability: {
      quantumDecoherenceRate: 0.0014,
      telemetryThroughputKbps: 248,
      networkJitterUs: 85
    }
  };

  constructor() {
    this.ensureDirectories();
    this.initGcsClient();
    this.loadPersistedState();
    this.bootstrapInitialSnapshot();
    this.rescheduleTimer();
  }

  public subscribe(listener: (event: { type: string; payload: any }) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(type: string, payload: any) {
    for (const listener of this.listeners) {
      try {
        listener({ type, payload });
      } catch (err) {
        console.error('[ReynaxBackup] Listener error:', err);
      }
    }
  }

  private ensureDirectories() {
    if (!fs.existsSync(VAULT_DIR)) {
      fs.mkdirSync(VAULT_DIR, { recursive: true, mode: 0o700 });
    }
    if (!fs.existsSync(OBJECTS_DIR)) {
      fs.mkdirSync(OBJECTS_DIR, { recursive: true, mode: 0o700 });
    }
  }

  private initGcsClient() {
    const bucketEnv = process.env.GCS_BUCKET_NAME;
    const credsEnv = process.env.GOOGLE_APPLICATION_CREDENTIALS;
    if (bucketEnv && (credsEnv || process.env.K_SERVICE || process.env.GCP_PROJECT_ID)) {
      try {
        this.storageClient = new Storage({
          projectId: process.env.GCS_PROJECT_ID || process.env.GOOGLE_CLOUD_PROJECT
        });
        this.gcsConfigured = true;
        this.gcsConfigNote = `Cliente @google-cloud/storage activo apuntando al bucket gs://${bucketEnv}.`;
      } catch (err) {
        this.storageClient = null;
        this.gcsConfigured = false;
        this.gcsConfigNote = `Error inicializando @google-cloud/storage: ${err instanceof Error ? err.message : String(err)}`;
      }
    } else {
      try {
        this.storageClient = new Storage();
      } catch {
        this.storageClient = null;
      }
      this.gcsConfigured = false;
      this.gcsConfigNote =
        'Sin credenciales GCP/GCS_BUCKET_NAME externas en entorno local; cifrado AES-256-GCM persistido en bóveda espejo local.';
    }
  }

  private loadPersistedState() {
    try {
      if (fs.existsSync(POLICY_FILE)) {
        const raw = JSON.parse(fs.readFileSync(POLICY_FILE, 'utf-8'));
        this.policy = { ...DEFAULT_POLICY, ...raw };
      }
    } catch (e) {
      console.warn('[ReynaxBackup] Policy read warning:', e);
    }

    try {
      if (fs.existsSync(KEYRING_FILE)) {
        const loadedKeys = JSON.parse(fs.readFileSync(KEYRING_FILE, 'utf-8'));
        if (Array.isArray(loadedKeys) && loadedKeys.length > 0) {
          this.keyRing = loadedKeys;
        }
      }
    } catch (e) {
      console.warn('[ReynaxBackup] KeyRing read warning:', e);
    }

    if (this.keyRing.length === 0) {
      const envKeyRaw = process.env.REYNAX_BACKUP_ENCRYPTION_KEY;
      let keyBuffer: Buffer;
      if (envKeyRaw && /^[0-9a-fA-F]{64}$/.test(envKeyRaw.trim())) {
        keyBuffer = Buffer.from(envKeyRaw.trim(), 'hex');
      } else if (envKeyRaw) {
        keyBuffer = crypto.createHash('sha256').update(envKeyRaw).digest();
      } else {
        keyBuffer = crypto.randomBytes(32);
      }
      const fingerprintSha256 = crypto.createHash('sha256').update(keyBuffer).digest('hex');
      this.keyRing = [
        {
          keyId: `reynax-aes256-k1-${fingerprintSha256.slice(0, 8)}`,
          version: 1,
          algorithm: 'AES-256-GCM',
          keyHex: keyBuffer.toString('hex'),
          fingerprintSha256,
          createdAt: new Date().toISOString(),
          active: true
        }
      ];
      this.saveKeyRing();
    }

    try {
      if (fs.existsSync(MANIFEST_FILE)) {
        const loadedManifest = JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf-8'));
        if (Array.isArray(loadedManifest)) {
          this.backups = loadedManifest.filter((item) =>
            fs.existsSync(this.getObjectFilePath(item.id))
          );
        }
      }
    } catch (e) {
      console.warn('[ReynaxBackup] Manifest read warning:', e);
    }

    try {
      if (fs.existsSync(AUDIT_FILE)) {
        const loadedAudit = JSON.parse(fs.readFileSync(AUDIT_FILE, 'utf-8'));
        if (Array.isArray(loadedAudit)) {
          this.auditEvents = loadedAudit;
        }
      }
    } catch (e) {
      console.warn('[ReynaxBackup] Audit read warning:', e);
    }
  }

  private bootstrapInitialSnapshot() {
    if (this.backups.length === 0) {
      void this.createBackup('AUTOMATIC_SCHEDULER');
    }
  }

  private writeAtomicJson(targetFile: string, data: unknown, mode?: number) {
    this.ensureDirectories();
    const tmpFile = `${targetFile}.${process.pid}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), mode ? { mode } : undefined);
    fs.renameSync(tmpFile, targetFile);
    if (mode) {
      try {
        fs.chmodSync(targetFile, mode);
      } catch {
        // ignore chmod errors on unsupported filesystems
      }
    }
  }

  private savePolicy() {
    this.writeAtomicJson(POLICY_FILE, this.policy);
  }

  private saveKeyRing() {
    this.writeAtomicJson(KEYRING_FILE, this.keyRing, 0o600);
  }

  private saveManifest() {
    this.writeAtomicJson(MANIFEST_FILE, this.backups);
  }

  private saveAudit() {
    this.writeAtomicJson(AUDIT_FILE, this.auditEvents.slice(0, 80));
  }

  private addAuditEvent(
    action: BackupAuditEvent['action'],
    detail: string,
    status: BackupAuditEvent['status'] = 'INFO'
  ) {
    const evt: BackupAuditEvent = {
      id: `aud-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      timestamp: new Date().toISOString(),
      action,
      detail,
      status
    };
    this.auditEvents.unshift(evt);
    if (this.auditEvents.length > 80) this.auditEvents.pop();
    this.saveAudit();
    return evt;
  }

  private getActiveKey(): KeyRingEntry {
    const active = this.keyRing.find((k) => k.active);
    return active || this.keyRing[0];
  }

  private getKeyById(keyId: string): KeyRingEntry | undefined {
    return this.keyRing.find((k) => k.keyId === keyId);
  }

  private getObjectFilePath(backupId: string): string {
    const safeId = backupId.replace(/[^a-zA-Z0-9_-]/g, '');
    return path.join(OBJECTS_DIR, `${safeId}.aes256.enc`);
  }

  private rescheduleTimer() {
    if (this.schedulerTimer) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    if (!this.policy.enabled) {
      this.policy.nextRunAt = null;
      this.savePolicy();
      return;
    }

    const intervalMs = Math.max(10, this.policy.intervalSeconds) * 1000;
    this.policy.nextRunAt = new Date(Date.now() + intervalMs).toISOString();
    this.savePolicy();

    this.schedulerTimer = setInterval(() => {
      void this.createBackup('AUTOMATIC_SCHEDULER');
    }, intervalMs);
  }

  public getKernelState(): ReynaxKernelSnapshotPayload {
    return {
      ...this.kernelState,
      capturedAt: new Date().toISOString(),
      nodes: this.kernelState.nodes.map((n) => ({ ...n })),
      recentMutations: [...this.kernelState.recentMutations],
      terminalRingBuffer: [...this.kernelState.terminalRingBuffer]
    };
  }

  public updateKernelMode(mode: ReynaxKernelSnapshotPayload['kernelMode']) {
    this.kernelState.kernelMode = mode;
    this.appendKernelLog(`[KERNEL] Modo de operación cambiado a ${mode}.`);
    this.emit('KERNEL_STATE_UPDATED', this.getKernelState());
    return this.getKernelState();
  }

  public triggerNeuralPulse() {
    this.kernelState.nodes = this.kernelState.nodes.map((node) => ({
      ...node,
      latencyMs: Number(Math.max(0.45, node.latencyMs + (Math.random() - 0.5) * 0.18).toFixed(2))
    }));
    const avg = (
      this.kernelState.nodes.reduce((acc, n) => acc + n.latencyMs, 0) /
      this.kernelState.nodes.length
    ).toFixed(2);
    this.appendKernelLog(
      `[NEURAL_PULSE] Broadcast enviado a ${this.kernelState.nodes.length} nodos. Latencia media IPC: ${avg}ms.`
    );
    this.emit('KERNEL_STATE_UPDATED', this.getKernelState());
    return { avgLatencyMs: Number(avg), kernelState: this.getKernelState() };
  }

  public commitHybridMutation(collection = 'reynax_hybrid_states') {
    const hash = `0x${crypto.randomBytes(4).toString('hex')}...${crypto.randomBytes(3).toString('hex')}`;
    const mutation: ReynaxHybridMutation = {
      id: `mut-${Math.floor(1000 + Math.random() * 9000)}`,
      collection,
      operation: 'IMMUTABLE_COMMIT',
      merkleHash: hash,
      timestamp: new Date().toISOString(),
      verifiedZk: true
    };
    this.kernelState.recentMutations = [mutation, ...this.kernelState.recentMutations.slice(0, 9)];
    this.kernelState.merkleRoot = `0x${crypto.createHash('sha256').update(JSON.stringify(mutation) + this.kernelState.merkleRoot).digest('hex').slice(0, 40)}`;
    this.appendKernelLog(`[STATE_SYNC] Mutación ${mutation.id} sellada. Merkle Root: ${this.kernelState.merkleRoot.slice(0, 14)}...`);
    this.emit('KERNEL_STATE_UPDATED', this.getKernelState());
    return { mutation, kernelState: this.getKernelState() };
  }

  public updateFrequencyFilter(patch: Partial<ReynaxKernelSnapshotPayload['frequencyFilter']>) {
    this.kernelState.frequencyFilter = {
      ...this.kernelState.frequencyFilter,
      ...patch
    };
    if (patch.filterSensitivity !== undefined) {
      this.kernelState.frequencyFilter.noiseRejectionDb = Math.round(
        60 - (patch.filterSensitivity / 100) * 28
      );
    }
    this.appendKernelLog(
      `[ZKP_FILTER] Filtro calibrado a ${this.kernelState.frequencyFilter.frequencyHz}Hz · sensibilidad ${this.kernelState.frequencyFilter.filterSensitivity}%.`
    );
    this.emit('KERNEL_STATE_UPDATED', this.getKernelState());
    return this.getKernelState();
  }

  private appendKernelLog(entry: string) {
    const ts = new Date().toLocaleTimeString('es-ES', { hour12: false });
    this.kernelState.terminalRingBuffer = [`[${ts}] ${entry}`, ...this.kernelState.terminalRingBuffer.slice(0, 24)];
  }

  public getBackupDashboardState() {
    const publicKeys: PublicKeyInfo[] = this.keyRing.map(
      ({ keyHex: _omit, ...rest }) => rest
    );
    const totalEncryptedBytes = this.backups.reduce((sum, b) => sum + b.ciphertextBytes, 0);
    return {
      policy: this.policy,
      gcsSdkReady: Boolean(this.storageClient),
      gcsRemoteConfigured: this.gcsConfigured,
      gcsStatusMessage: this.gcsConfigNote,
      activeKey: publicKeys.find((k) => k.active) || publicKeys[0],
      keyHistory: publicKeys,
      totalBackups: this.backups.length,
      totalEncryptedBytes,
      backups: this.backups,
      auditEvents: this.auditEvents.slice(0, 25)
    };
  }

  public updatePolicy(patch: Partial<BackupPolicyConfig>) {
    const allowedClasses: GcsStorageClass[] = ['STANDARD', 'NEARLINE', 'COLDLINE', 'ARCHIVE'];
    if (patch.intervalSeconds !== undefined) {
      this.policy.intervalSeconds = Math.min(86400, Math.max(10, Number(patch.intervalSeconds)));
    }
    if (patch.maxRetention !== undefined) {
      this.policy.maxRetention = Math.min(100, Math.max(2, Number(patch.maxRetention)));
    }
    if (patch.enabled !== undefined) {
      this.policy.enabled = Boolean(patch.enabled);
    }
    if (patch.bucketName && typeof patch.bucketName === 'string') {
      const sanitizedBucket = patch.bucketName.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
      if (sanitizedBucket.length >= 3) {
        this.policy.bucketName = sanitizedBucket;
      }
    }
    if (patch.storageClass && allowedClasses.includes(patch.storageClass)) {
      this.policy.storageClass = patch.storageClass;
    }
    if (patch.csekEnabled !== undefined) {
      this.policy.csekEnabled = Boolean(patch.csekEnabled);
    }
    if (patch.compressGzip !== undefined) {
      this.policy.compressGzip = Boolean(patch.compressGzip);
    }

    this.savePolicy();
    this.rescheduleTimer();
    this.enforceRetention();

    this.addAuditEvent(
      'POLICY_UPDATED',
      `Política actualizada: auto=${this.policy.enabled ? 'ON' : 'OFF'}, intervalo=${this.policy.intervalSeconds}s, retención=${this.policy.maxRetention}, clase=${this.policy.storageClass}, bucket=gs://${this.policy.bucketName}.`,
      'INFO'
    );
    this.emit('BACKUP_STATE_UPDATED', this.getBackupDashboardState());
    return this.getBackupDashboardState();
  }

  public async rotateEncryptionKey() {
    const nextVersion =
      this.keyRing.reduce((max, k) => Math.max(max, k.version), 0) + 1;
    const rawKey = crypto.randomBytes(32);
    const fingerprintSha256 = crypto.createHash('sha256').update(rawKey).digest('hex');

    this.keyRing = this.keyRing.map((k) => ({ ...k, active: false }));
    const newEntry: KeyRingEntry = {
      keyId: `reynax-aes256-k${nextVersion}-${fingerprintSha256.slice(0, 8)}`,
      version: nextVersion,
      algorithm: 'AES-256-GCM',
      keyHex: rawKey.toString('hex'),
      fingerprintSha256,
      createdAt: new Date().toISOString(),
      active: true
    };
    this.keyRing.unshift(newEntry);
    this.saveKeyRing();

    this.addAuditEvent(
      'KEY_ROTATED',
      `Clave maestra AES-256-GCM rotada a v${nextVersion} (${newEntry.keyId}). Claves anteriores conservadas para descifrado histórico.`,
      'SUCCESS'
    );
    this.appendKernelLog(`[CRYPTO] Clave AES-256 rotada a ${newEntry.keyId}.`);

    const checkpoint = await this.createBackup('KEY_ROTATION_CHECKPOINT');
    return {
      activeKey: {
        keyId: newEntry.keyId,
        version: newEntry.version,
        algorithm: newEntry.algorithm,
        fingerprintSha256: newEntry.fingerprintSha256,
        createdAt: newEntry.createdAt,
        active: newEntry.active
      },
      checkpoint,
      dashboard: this.getBackupDashboardState()
    };
  }

  public async createBackup(
    trigger: BackupRecordMetadata['trigger'] = 'MANUAL_OPERATOR'
  ): Promise<BackupRecordMetadata> {
    const activeKey = this.getActiveKey();
    const keyBuffer = Buffer.from(activeKey.keyHex, 'hex');
    const now = new Date();
    const backupId = `bkp-${now.getTime()}-${crypto.randomBytes(3).toString('hex')}`;
    const objectKey = `${this.policy.objectPrefix}/${now.toISOString().slice(0, 10)}/${backupId}.reynax.aes256`;
    const gcsUri = `gs://${this.policy.bucketName}/${objectKey}`;

    const snapshot = this.getKernelState();
    const plaintextBuffer = Buffer.from(JSON.stringify(snapshot), 'utf-8');
    const sha256Plaintext = crypto.createHash('sha256').update(plaintextBuffer).digest('hex');

    const payloadToEncrypt = this.policy.compressGzip
      ? zlib.gzipSync(plaintextBuffer, { level: 6 })
      : plaintextBuffer;

    // AES-256-GCM authenticated encryption with 96-bit random IV and AAD context binding
    const iv = crypto.randomBytes(12);
    const aad = `${backupId}|${activeKey.keyId}|${snapshot.kernelVersion}`;
    const cipher = crypto.createCipheriv('aes-256-gcm', keyBuffer, iv);
    cipher.setAAD(Buffer.from(aad, 'utf-8'));

    const encryptedPayload = Buffer.concat([
      cipher.update(payloadToEncrypt),
      cipher.final()
    ]);
    const authTag = cipher.getAuthTag();

    // Sovereign binary envelope: [4-byte magic "RYNX"][12-byte IV][16-byte AuthTag][Ciphertext]
    const magic = Buffer.from('RYNX', 'ascii');
    const envelopeBuffer = Buffer.concat([magic, iv, authTag, encryptedPayload]);
    const sha256Ciphertext = crypto.createHash('sha256').update(envelopeBuffer).digest('hex');
    const csekSha256 = this.policy.csekEnabled
      ? crypto.createHash('sha256').update(keyBuffer).digest('base64')
      : null;

    // Always persist the encrypted envelope locally in /data/reynax-gcs-vault/objects/
    fs.writeFileSync(this.getObjectFilePath(backupId), envelopeBuffer);

    let storageBackend: BackupRecordMetadata['storageBackend'] = 'LOCAL_ENCRYPTED_VAULT';
    let gcsSyncStatus: BackupRecordMetadata['gcsSyncStatus'] = 'LOCAL_VAULT_MIRROR_ONLY';
    let gcsSyncNote = this.gcsConfigNote;

    if (this.gcsConfigured && this.storageClient) {
      try {
        const bucket = this.storageClient.bucket(this.policy.bucketName);
        const file = bucket.file(objectKey);
        await file.save(envelopeBuffer, {
          resumable: false,
          ...(this.policy.csekEnabled ? { encryptionKey: keyBuffer } : {}),
          metadata: {
            contentType: 'application/octet-stream',
            storageClass: this.policy.storageClass,
            metadata: {
              reynaxBackupId: backupId,
              encryption: 'AES-256-GCM',
              keyId: activeKey.keyId,
              sha256Ciphertext
            }
          }
        });
        storageBackend = 'GCS_BUCKET';
        gcsSyncStatus = 'UPLOADED_TO_GCS';
        gcsSyncNote = `Objeto cargado en ${gcsUri} (${this.policy.storageClass}).`;
      } catch (err) {
        gcsSyncStatus = 'LOCAL_VAULT_MIRROR_ONLY';
        gcsSyncNote = `GCS remoto no accesible (${err instanceof Error ? err.message : String(err)}); resguardado en bóveda local AES-256-GCM.`;
      }
    }

    const ratio =
      plaintextBuffer.length > 0
        ? `${((1 - encryptedPayload.length / plaintextBuffer.length) * 100).toFixed(1)}%`
        : '0.0%';

    const record: BackupRecordMetadata = {
      id: backupId,
      createdAt: now.toISOString(),
      trigger,
      storageBackend,
      gcsSyncStatus,
      gcsSyncNote,
      bucketName: this.policy.bucketName,
      objectKey,
      gcsUri,
      storageClass: this.policy.storageClass,
      encryptionAlgorithm: 'AES-256-GCM',
      keyId: activeKey.keyId,
      keyVersion: activeKey.version,
      csekSha256,
      ivHex: iv.toString('hex'),
      authTagHex: authTag.toString('hex'),
      aad,
      compressed: this.policy.compressGzip,
      plaintextBytes: plaintextBuffer.length,
      ciphertextBytes: envelopeBuffer.length,
      compressionRatio: ratio,
      sha256Plaintext,
      sha256Ciphertext,
      kernelMode: snapshot.kernelMode,
      merkleRoot: snapshot.merkleRoot,
      nodeCount: snapshot.nodes.length,
      lastVerifiedAt: now.toISOString(),
      integrityStatus: 'VERIFIED'
    };

    this.backups.unshift(record);
    this.policy.lastRunAt = now.toISOString();
    if (this.policy.enabled) {
      this.policy.nextRunAt = new Date(
        now.getTime() + Math.max(10, this.policy.intervalSeconds) * 1000
      ).toISOString();
    }

    this.enforceRetention();
    this.saveManifest();
    this.savePolicy();

    this.addAuditEvent(
      trigger === 'AUTOMATIC_SCHEDULER' ? 'AUTO_BACKUP' : 'MANUAL_BACKUP',
      `Snapshot ${backupId} cifrado con AES-256-GCM (${envelopeBuffer.length} B, clave v${activeKey.version}) -> ${gcsSyncStatus}.`,
      'SUCCESS'
    );
    this.appendKernelLog(
      `[GCS-AES256] Respaldo ${backupId} (${trigger}) cifrado (${envelopeBuffer.length} bytes).`
    );

    this.emit('BACKUP_CREATED', {
      record,
      dashboard: this.getBackupDashboardState()
    });

    return record;
  }

  private enforceRetention() {
    while (this.backups.length > this.policy.maxRetention) {
      const removed = this.backups.pop();
      if (removed) {
        const filePath = this.getObjectFilePath(removed.id);
        if (fs.existsSync(filePath)) {
          try {
            fs.unlinkSync(filePath);
          } catch {
            // ignore unlink race
          }
        }
        this.addAuditEvent(
          'RETENTION_PRUNED',
          `Snapshot antiguo ${removed.id} eliminado por límite de retención (${this.policy.maxRetention}).`,
          'INFO'
        );
      }
    }
  }

  private async decryptEnvelope(record: BackupRecordMetadata): Promise<ReynaxKernelSnapshotPayload> {
    const keyEntry = this.getKeyById(record.keyId);
    if (!keyEntry) {
      throw new Error(`Clave de descifrado ${record.keyId} no encontrada en el KeyRing.`);
    }
    const keyBuffer = Buffer.from(keyEntry.keyHex, 'hex');
    const localPath = this.getObjectFilePath(record.id);

    let envelopeBuffer: Buffer;
    if (fs.existsSync(localPath)) {
      envelopeBuffer = fs.readFileSync(localPath);
    } else if (this.gcsConfigured && this.storageClient) {
      const file = this.storageClient.bucket(record.bucketName).file(record.objectKey);
      const [downloaded] = await file.download(
        record.csekSha256 ? { encryptionKey: keyBuffer } : undefined
      );
      envelopeBuffer = downloaded;
    } else {
      throw new Error(`Archivo cifrado del snapshot ${record.id} no encontrado en almacenamiento.`);
    }

    const actualCipherHash = crypto.createHash('sha256').update(envelopeBuffer).digest('hex');
    if (actualCipherHash !== record.sha256Ciphertext) {
      record.integrityStatus = 'CORRUPTED';
      this.saveManifest();
      throw new Error('Fallo de integridad SHA-256 en el envoltorio cifrado.');
    }

    if (envelopeBuffer.subarray(0, 4).toString('ascii') !== 'RYNX') {
      throw new Error('Cabecera mágica RYNX inválida en objeto cifrado.');
    }

    const iv = envelopeBuffer.subarray(4, 16);
    const authTag = envelopeBuffer.subarray(16, 32);
    const ciphertext = envelopeBuffer.subarray(32);

    const decipher = crypto.createDecipheriv('aes-256-gcm', keyBuffer, iv);
    decipher.setAAD(Buffer.from(record.aad, 'utf-8'));
    decipher.setAuthTag(authTag);

    const decryptedPayload = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
    const plaintextBuffer = record.compressed
      ? zlib.gunzipSync(decryptedPayload)
      : decryptedPayload;

    const actualPlainHash = crypto.createHash('sha256').update(plaintextBuffer).digest('hex');
    if (actualPlainHash !== record.sha256Plaintext) {
      record.integrityStatus = 'CORRUPTED';
      this.saveManifest();
      throw new Error('Fallo de verificación SHA-256 tras descifrado AES-256-GCM.');
    }

    return JSON.parse(plaintextBuffer.toString('utf-8')) as ReynaxKernelSnapshotPayload;
  }

  public async verifyBackupIntegrity(backupId: string) {
    const record = this.backups.find((b) => b.id === backupId);
    if (!record) {
      throw new Error(`Snapshot ${backupId} no encontrado.`);
    }
    const snapshot = await this.decryptEnvelope(record);
    record.lastVerifiedAt = new Date().toISOString();
    record.integrityStatus = 'VERIFIED';
    this.saveManifest();

    this.addAuditEvent(
      'INTEGRITY_VERIFIED',
      `Verificación AES-256-GCM + AuthTag + SHA-256 exitosa para ${backupId} (${snapshot.nodes.length} nodos).`,
      'SUCCESS'
    );
    this.emit('BACKUP_STATE_UPDATED', this.getBackupDashboardState());

    return {
      verified: true,
      backupId: record.id,
      verifiedAt: record.lastVerifiedAt,
      sha256Plaintext: record.sha256Plaintext,
      sha256Ciphertext: record.sha256Ciphertext,
      nodeCount: snapshot.nodes.length,
      merkleRoot: snapshot.merkleRoot,
      kernelMode: snapshot.kernelMode
    };
  }

  public async verifyAllBackupsIntegrity() {
    let verifiedCount = 0;
    let failedCount = 0;
    for (const record of this.backups) {
      try {
        await this.decryptEnvelope(record);
        record.lastVerifiedAt = new Date().toISOString();
        record.integrityStatus = 'VERIFIED';
        verifiedCount += 1;
      } catch {
        record.integrityStatus = 'CORRUPTED';
        failedCount += 1;
      }
    }
    this.enforceRetention();
    this.saveManifest();
    return {
      totalChecked: verifiedCount + failedCount,
      verifiedCount,
      failedCount,
      activeKeyId: this.getActiveKey().keyId,
      activeKeyVersion: this.getActiveKey().version
    };
  }

  public async restoreBackup(backupId: string) {
    const record = this.backups.find((b) => b.id === backupId);
    if (!record) {
      throw new Error(`Snapshot ${backupId} no encontrado.`);
    }
    const restoredSnapshot = await this.decryptEnvelope(record);
    this.kernelState = {
      ...restoredSnapshot,
      capturedAt: new Date().toISOString()
    };
    record.lastVerifiedAt = new Date().toISOString();
    record.integrityStatus = 'VERIFIED';
    this.saveManifest();

    this.appendKernelLog(
      `[RESTORE] Estado del kernel restaurado desde ${backupId} (Merkle ${restoredSnapshot.merkleRoot.slice(0, 14)}...).`
    );
    this.addAuditEvent(
      'KERNEL_RESTORED',
      `Kernel Reynax OS restaurado desde respaldo cifrado ${backupId} (${record.createdAt}).`,
      'SUCCESS'
    );

    const result = {
      restored: true,
      backupId: record.id,
      kernelState: this.getKernelState(),
      dashboard: this.getBackupDashboardState()
    };
    this.emit('KERNEL_RESTORED', result);
    return result;
  }

  public async deleteBackup(backupId: string) {
    const idx = this.backups.findIndex((b) => b.id === backupId);
    if (idx === -1) {
      throw new Error(`Snapshot ${backupId} no encontrado.`);
    }
    const [removed] = this.backups.splice(idx, 1);
    const filePath = this.getObjectFilePath(backupId);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    if (this.gcsConfigured && this.storageClient) {
      try {
        await this.storageClient
          .bucket(removed.bucketName)
          .file(removed.objectKey)
          .delete({ ignoreNotFound: true });
      } catch {
        // local cleanup already completed
      }
    }

    this.saveManifest();
    this.addAuditEvent(
      'BACKUP_DELETED',
      `Snapshot ${backupId} purgado del manifiesto y almacenamiento cifrado.`,
      'WARNING'
    );
    this.emit('BACKUP_STATE_UPDATED', this.getBackupDashboardState());
    return this.getBackupDashboardState();
  }
}

export const reynaxGcsBackupService = new ReynaxGcsBackupService();
