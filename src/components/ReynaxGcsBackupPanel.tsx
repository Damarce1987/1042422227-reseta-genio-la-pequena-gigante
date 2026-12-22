import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  HardDriveUpload,
  KeyRound,
  RefreshCw,
  RotateCcw,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Search,
  Lock,
  Clock,
  Cloud,
  FileLock2,
  Play,
  Pause,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { cn } from '../lib/utils';

export type GcsStorageClass = 'STANDARD' | 'NEARLINE' | 'COLDLINE' | 'ARCHIVE';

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
  kernelMode: string;
  merkleRoot: string;
  nodeCount: number;
  lastVerifiedAt: string | null;
  integrityStatus: 'VERIFIED' | 'PENDING_AUDIT' | 'CORRUPTED';
}

export interface BackupAuditEvent {
  id: string;
  timestamp: string;
  action: string;
  detail: string;
  status: 'SUCCESS' | 'INFO' | 'WARNING' | 'ERROR';
}

export interface BackupDashboardState {
  policy: BackupPolicyConfig;
  gcsSdkReady: boolean;
  gcsRemoteConfigured: boolean;
  gcsStatusMessage: string;
  activeKey: PublicKeyInfo;
  keyHistory: PublicKeyInfo[];
  totalBackups: number;
  totalEncryptedBytes: number;
  backups: BackupRecordMetadata[];
  auditEvents: BackupAuditEvent[];
}

interface ReynaxGcsBackupPanelProps {
  dashboard: BackupDashboardState | null;
  loading: boolean;
  busyAction: string | null;
  errorMsg: string | null;
  statusBanner: string | null;
  onTriggerManualBackup: () => Promise<void>;
  onUpdatePolicy: (patch: Partial<BackupPolicyConfig>) => Promise<void>;
  onRotateKey: () => Promise<void>;
  onVerifyBackup: (id: string) => Promise<void>;
  onRestoreBackup: (id: string) => Promise<void>;
  onDeleteBackup: (id: string) => Promise<void>;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatTimestamp(iso: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleTimeString('es-ES', { hour12: false });
}

export const ReynaxGcsBackupPanel: React.FC<ReynaxGcsBackupPanelProps> = ({
  dashboard,
  loading,
  busyAction,
  errorMsg,
  statusBanner,
  onTriggerManualBackup,
  onUpdatePolicy,
  onRotateKey,
  onVerifyBackup,
  onRestoreBackup,
  onDeleteBackup
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [secondsToNext, setSecondsToNext] = useState<number | null>(null);

  const [bucketDraft, setBucketDraft] = useState('');
  const [intervalDraft, setIntervalDraft] = useState<number>(60);
  const [retentionDraft, setRetentionDraft] = useState<number>(12);
  const [storageClassDraft, setStorageClassDraft] = useState<GcsStorageClass>('STANDARD');
  const [csekDraft, setCsekDraft] = useState<boolean>(true);
  const [compressDraft, setCompressDraft] = useState<boolean>(true);

  useEffect(() => {
    if (!dashboard?.policy) return;
    setBucketDraft(dashboard.policy.bucketName);
    setIntervalDraft(dashboard.policy.intervalSeconds);
    setRetentionDraft(dashboard.policy.maxRetention);
    setStorageClassDraft(dashboard.policy.storageClass);
    setCsekDraft(dashboard.policy.csekEnabled);
    setCompressDraft(dashboard.policy.compressGzip);
  }, [
    dashboard?.policy.bucketName,
    dashboard?.policy.intervalSeconds,
    dashboard?.policy.maxRetention,
    dashboard?.policy.storageClass,
    dashboard?.policy.csekEnabled,
    dashboard?.policy.compressGzip
  ]);

  useEffect(() => {
    const updateCountdown = () => {
      if (!dashboard?.policy.enabled || !dashboard.policy.nextRunAt) {
        setSecondsToNext(null);
        return;
      }
      const diff = Math.max(
        0,
        Math.ceil((new Date(dashboard.policy.nextRunAt).getTime() - Date.now()) / 1000)
      );
      setSecondsToNext(diff);
    };
    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [dashboard?.policy.enabled, dashboard?.policy.nextRunAt]);

  if (loading && !dashboard) {
    return (
      <div className="space-y-4">
        <div className="h-24 rounded-xl bg-slate-900/60 border border-slate-800 animate-pulse" />
        <div className="h-64 rounded-xl bg-slate-900/60 border border-slate-800 animate-pulse" />
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 text-center space-y-3">
        <AlertTriangle className="w-6 h-6 text-amber-400 mx-auto" />
        <p className="text-sm text-slate-300">
          No se pudo cargar el estado del servicio de respaldo AES-256.
        </p>
        <button
          type="button"
          onClick={onTriggerManualBackup}
          className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-semibold cursor-pointer whitespace-nowrap"
        >
          Reintentar conexión
        </button>
      </div>
    );
  }

  const filteredBackups = dashboard.backups.filter((b) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      b.id.toLowerCase().includes(q) ||
      b.gcsUri.toLowerCase().includes(q) ||
      b.keyId.toLowerCase().includes(q) ||
      b.sha256Ciphertext.toLowerCase().includes(q)
    );
  });

  const handleSavePolicy = async (e: React.FormEvent) => {
    e.preventDefault();
    await onUpdatePolicy({
      bucketName: bucketDraft,
      intervalSeconds: intervalDraft,
      maxRetention: retentionDraft,
      storageClass: storageClassDraft,
      csekEnabled: csekDraft,
      compressGzip: compressDraft
    });
  };

  return (
    <div id="reynax-gcs-aes256-backup-panel" className="space-y-5">
      {/* Feedback notifications */}
      {errorMsg && (
        <div className="p-3 rounded-lg bg-rose-950/60 border border-rose-700/70 text-rose-200 text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}
      {statusBanner && (
        <div className="p-3 rounded-lg bg-emerald-950/50 border border-emerald-700/60 text-emerald-200 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{statusBanner}</span>
        </div>
      )}

      {/* Summary KPI Strip (Single elevation, tabular-nums) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Programador Automático</div>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold font-mono tabular-nums text-white">
              {dashboard.policy.enabled
                ? secondsToNext !== null
                  ? `${secondsToNext}s`
                  : `${dashboard.policy.intervalSeconds}s`
                : 'Pausado'}
            </span>
            <button
              id="reynax-backup-toggle-auto-btn"
              type="button"
              disabled={busyAction !== null}
              onClick={() => onUpdatePolicy({ enabled: !dashboard.policy.enabled })}
              className={cn(
                'px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 border cursor-pointer whitespace-nowrap shrink-0 transition-colors',
                dashboard.policy.enabled
                  ? 'bg-emerald-950/60 border-emerald-700/60 text-emerald-300 hover:bg-emerald-900/60'
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
              )}
            >
              {dashboard.policy.enabled ? (
                <>
                  <Pause className="w-3 h-3" />
                  <span>Activo</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3" />
                  <span>Reanudar</span>
                </>
              )}
            </button>
          </div>
          <div className="text-[11px] font-mono tabular-nums text-slate-500">
            Último: {formatTimestamp(dashboard.policy.lastRunAt)} · Ciclo {dashboard.policy.intervalSeconds}s
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Cifrado Autenticado</div>
          <div className="text-lg font-bold font-mono tabular-nums text-cyan-300">
            AES-256-GCM
          </div>
          <div className="text-[11px] font-mono tabular-nums text-slate-400 truncate">
            Clave v{dashboard.activeKey?.version} · SHA {dashboard.activeKey?.fingerprintSha256.slice(0, 12)}…
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Snapshots en Bóveda GCS</div>
          <div className="text-lg font-bold font-mono tabular-nums text-white">
            {dashboard.totalBackups} / {dashboard.policy.maxRetention}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-slate-400">
            Volumen cifrado: {formatBytes(dashboard.totalEncryptedBytes)}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Destino Google Cloud Storage</div>
          <div className="text-sm font-semibold font-mono text-white truncate">
            gs://{dashboard.policy.bucketName}
          </div>
          <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
            <Cloud className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="truncate">
              {dashboard.gcsRemoteConfigured
                ? 'Sincronización GCS remota activa'
                : 'Bóveda local AES-256 (modo espejo)'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Split: Configuration Policy & Key Management + Manual Trigger */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left: Automatic Policy Form */}
        <form
          onSubmit={handleSavePolicy}
          className="lg:col-span-2 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <HardDriveUpload className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-semibold text-white">
                Política de Respaldo Automático en Google Cloud Storage
              </h3>
            </div>
            <button
              id="reynax-trigger-manual-backup-btn"
              type="button"
              disabled={busyAction !== null}
              onClick={onTriggerManualBackup}
              className="px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50 transition-colors"
            >
              <RefreshCw className={cn('w-3.5 h-3.5', busyAction === 'TRIGGER_BACKUP' && 'animate-spin')} />
              <span>{busyAction === 'TRIGGER_BACKUP' ? 'Cifrando snapshot…' : 'Respaldar Kernel Ahora'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            <label className="space-y-1 block">
              <span className="text-slate-400">Bucket GCS</span>
              <input
                type="text"
                value={bucketDraft}
                onChange={(e) => setBucketDraft(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
                placeholder="reynax-os-sovereign-backups"
              />
            </label>

            <label className="space-y-1 block">
              <span className="text-slate-400">Intervalo automático</span>
              <select
                value={intervalDraft}
                onChange={(e) => setIntervalDraft(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 font-mono focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                <option value={15}>Cada 15 segundos</option>
                <option value={30}>Cada 30 segundos</option>
                <option value={60}>Cada 60 segundos</option>
                <option value={300}>Cada 5 minutos</option>
                <option value={900}>Cada 15 minutos</option>
              </select>
            </label>

            <label className="space-y-1 block">
              <span className="text-slate-400">Clase de almacenamiento</span>
              <select
                value={storageClassDraft}
                onChange={(e) => setStorageClassDraft(e.target.value as GcsStorageClass)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 font-mono focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                <option value="STANDARD">STANDARD (Acceso frecuente)</option>
                <option value="NEARLINE">NEARLINE (30 días mín.)</option>
                <option value="COLDLINE">COLDLINE (90 días mín.)</option>
                <option value="ARCHIVE">ARCHIVE (365 días mín.)</option>
              </select>
            </label>

            <label className="space-y-1 block">
              <span className="text-slate-400">Retención máxima (snapshots)</span>
              <input
                type="number"
                min={2}
                max={100}
                value={retentionDraft}
                onChange={(e) => setRetentionDraft(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 font-mono tabular-nums focus:outline-none focus:border-cyan-500"
              />
            </label>

            <label className="flex items-center gap-2.5 pt-5 cursor-pointer text-slate-300">
              <input
                type="checkbox"
                checked={csekDraft}
                onChange={(e) => setCsekDraft(e.target.checked)}
                className="rounded border-slate-700 bg-slate-950 accent-cyan-500"
              />
              <span>Incluir cabecera CSEK (SHA-256)</span>
            </label>

            <label className="flex items-center gap-2.5 pt-5 cursor-pointer text-slate-300">
              <input
                type="checkbox"
                checked={compressDraft}
                onChange={(e) => setCompressDraft(e.target.checked)}
                className="rounded border-slate-700 bg-slate-950 accent-cyan-500"
              />
              <span>Compresión Gzip previa al cifrado</span>
            </label>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-2 border-t border-slate-800/80 text-xs">
            <span className="text-slate-400">{dashboard.gcsStatusMessage}</span>
            <button
              type="submit"
              disabled={busyAction !== null}
              className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-medium cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              {busyAction === 'UPDATE_POLICY' ? 'Guardando…' : 'Guardar Política'}
            </button>
          </div>
        </form>

        {/* Right: AES-256 KeyRing & Rotation */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between space-y-3">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-semibold text-white">Gestión de Claves AES-256</h3>
              </div>
              <span className="text-xs font-mono tabular-nums text-amber-300">
                v{dashboard.activeKey?.version}
              </span>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="text-slate-400">Identificador de Clave Activa</div>
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-cyan-300 break-all">
                {dashboard.activeKey?.keyId}
              </div>
              <div className="text-slate-400 pt-1">Huella Digital SHA-256 (pública)</div>
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 font-mono text-[11px] text-slate-400 break-all">
                {dashboard.activeKey?.fingerprintSha256}
              </div>
            </div>

            <div className="space-y-1 pt-1">
              <div className="text-[11px] text-slate-400">
                Historial de claves ({dashboard.keyHistory.length})
              </div>
              <div className="max-h-20 overflow-y-auto space-y-1 text-[11px] font-mono">
                {dashboard.keyHistory.map((k) => (
                  <div
                    key={k.keyId}
                    className="flex items-center justify-between px-2 py-1 rounded bg-slate-950/70 border border-slate-800/80"
                  >
                    <span className={k.active ? 'text-emerald-300' : 'text-slate-500'}>
                      v{k.version} · {k.keyId.slice(0, 18)}…
                    </span>
                    <span className="text-slate-500">{k.active ? 'Activa' : 'Histórica'}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button
            id="reynax-rotate-aes-key-btn"
            type="button"
            disabled={busyAction !== null}
            onClick={onRotateKey}
            className="w-full py-2 px-3 rounded-lg bg-amber-950/60 hover:bg-amber-900/60 border border-amber-700/60 text-amber-200 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap disabled:opacity-50 transition-colors"
          >
            <RotateCcw className={cn('w-3.5 h-3.5', busyAction === 'ROTATE_KEY' && 'animate-spin')} />
            <span>{busyAction === 'ROTATE_KEY' ? 'Rotando clave…' : 'Rotar Clave Maestra AES-256'}</span>
          </button>
        </div>
      </div>

      {/* Vault Snapshots Table */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <FileLock2 className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">
              Snapshots Cifrados del Kernel Reynax OS
            </h3>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filtrar por ID, URI o SHA-256…"
              className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {filteredBackups.length === 0 ? (
          <div className="py-10 text-center space-y-2 border border-dashed border-slate-800 rounded-lg">
            <Lock className="w-6 h-6 text-slate-500 mx-auto" />
            <p className="text-xs text-slate-400">
              {searchQuery
                ? 'Ningún snapshot coincide con el filtro.'
                : 'No hay snapshots cifrados en la bóveda todavía.'}
            </p>
            {!searchQuery && (
              <button
                type="button"
                onClick={onTriggerManualBackup}
                className="px-3 py-1.5 rounded-lg bg-cyan-600 text-slate-950 text-xs font-semibold cursor-pointer"
              >
                Crear Primer Respaldo AES-256
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-medium">
                  <th className="py-2 pr-3">Snapshot / Hora</th>
                  <th className="py-2 px-3">Origen</th>
                  <th className="py-2 px-3">Almacenamiento</th>
                  <th className="py-2 px-3 text-right">Cifrado</th>
                  <th className="py-2 px-3">Integridad</th>
                  <th className="py-2 pl-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {filteredBackups.map((b) => {
                  const isExpanded = expandedId === b.id;
                  return (
                    <React.Fragment key={b.id}>
                      <tr className="hover:bg-slate-800/30 transition-colors">
                        <td className="py-2.5 pr-3">
                          <div className="font-mono text-slate-200">{b.id}</div>
                          <div className="text-[11px] font-mono tabular-nums text-slate-500">
                            {new Date(b.createdAt).toLocaleString('es-ES')}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-slate-300">
                          {b.trigger === 'AUTOMATIC_SCHEDULER'
                            ? 'Automático'
                            : b.trigger === 'KEY_ROTATION_CHECKPOINT'
                            ? 'Rotación Clave'
                            : 'Manual'}
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="text-slate-200">
                            {b.gcsSyncStatus === 'UPLOADED_TO_GCS'
                              ? 'Google Cloud Storage'
                              : 'Bóveda Local AES-256'}
                          </div>
                          <div className="text-[11px] font-mono text-slate-500">
                            {b.storageClass} · Clave v{b.keyVersion}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums">
                          <div className="text-cyan-300">{formatBytes(b.ciphertextBytes)}</div>
                          <div className="text-[11px] text-slate-500">
                            -{b.compressionRatio}
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <span
                            className={cn(
                              'inline-flex items-center gap-1 text-xs font-medium',
                              b.integrityStatus === 'VERIFIED'
                                ? 'text-emerald-400'
                                : b.integrityStatus === 'CORRUPTED'
                                ? 'text-rose-400'
                                : 'text-amber-400'
                            )}
                          >
                            {b.integrityStatus === 'VERIFIED' ? (
                              <ShieldCheck className="w-3.5 h-3.5" />
                            ) : (
                              <AlertTriangle className="w-3.5 h-3.5" />
                            )}
                            <span>
                              {b.integrityStatus === 'VERIFIED'
                                ? 'Verificado'
                                : b.integrityStatus === 'CORRUPTED'
                                ? 'Corrupto'
                                : 'Pendiente'}
                            </span>
                          </span>
                        </td>
                        <td className="py-2.5 pl-3">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              disabled={busyAction !== null}
                              onClick={() => onVerifyBackup(b.id)}
                              title="Verificar AuthTag AES-256-GCM y SHA-256"
                              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer whitespace-nowrap disabled:opacity-50"
                            >
                              Verificar
                            </button>
                            <button
                              type="button"
                              disabled={busyAction !== null}
                              onClick={() => onRestoreBackup(b.id)}
                              title="Descifrar y restaurar estado del kernel"
                              className="px-2 py-1 rounded bg-cyan-950/70 hover:bg-cyan-900/70 text-cyan-200 border border-cyan-700/60 cursor-pointer whitespace-nowrap disabled:opacity-50"
                            >
                              Restaurar
                            </button>
                            <button
                              type="button"
                              onClick={() => setExpandedId(isExpanded ? null : b.id)}
                              title="Inspeccionar metadatos criptográficos"
                              className="p-1 rounded bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800 cursor-pointer"
                            >
                              {isExpanded ? (
                                <ChevronUp className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5" />
                              )}
                            </button>
                            <button
                              type="button"
                              disabled={busyAction !== null}
                              onClick={() => onDeleteBackup(b.id)}
                              title="Eliminar snapshot"
                              className="p-1 rounded bg-slate-900 hover:bg-rose-950 text-slate-400 hover:text-rose-300 border border-slate-800 cursor-pointer disabled:opacity-50"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr className="bg-slate-950/70">
                          <td colSpan={6} className="p-3 text-[11px] font-mono text-slate-400 space-y-1">
                            <div>
                              <span className="text-slate-500">GCS URI:</span>{' '}
                              <span className="text-cyan-300">{b.gcsUri}</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                              <div className="truncate">
                                <span className="text-slate-500">IV (96-bit):</span> {b.ivHex}
                              </div>
                              <div className="truncate">
                                <span className="text-slate-500">GCM AuthTag:</span> {b.authTagHex}
                              </div>
                              <div className="truncate">
                                <span className="text-slate-500">SHA-256 Cifrado:</span> {b.sha256Ciphertext}
                              </div>
                              <div className="truncate">
                                <span className="text-slate-500">SHA-256 Original:</span> {b.sha256Plaintext}
                              </div>
                            </div>
                            {b.csekSha256 && (
                              <div className="truncate">
                                <span className="text-slate-500">CSEK Header SHA-256:</span> {b.csekSha256}
                              </div>
                            )}
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Audit Log Trail */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2.5">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-slate-400" />
          <h3 className="text-sm font-semibold text-white">Bitácora de Auditoría del Servicio GCS AES-256</h3>
        </div>
        <div className="max-h-40 overflow-y-auto divide-y divide-slate-800/70 text-xs">
          {dashboard.auditEvents.map((evt) => (
            <div key={evt.id} className="py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    'font-mono text-[11px] font-semibold',
                    evt.status === 'SUCCESS'
                      ? 'text-emerald-400'
                      : evt.status === 'WARNING'
                      ? 'text-amber-400'
                      : evt.status === 'ERROR'
                      ? 'text-rose-400'
                      : 'text-cyan-300'
                  )}
                >
                  {evt.action}
                </span>
                <span className="text-slate-300">{evt.detail}</span>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">
                {formatTimestamp(evt.timestamp)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
