import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  FileCode2,
  ShieldCheck,
  AlertTriangle,
  CloudUpload,
  RefreshCw,
  Search,
  CheckCircle2,
  Flag,
  Download,
  Lock,
  ChevronLeft,
  ChevronRight,
  HardDriveUpload,
  LogIn
} from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  collection,
  doc,
  query,
  where,
  limit,
  onSnapshot,
  setDoc,
  updateDoc,
  writeBatch,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  OperationType,
  REYNAX_BLUEPRINT_LIMITS
} from '../lib/firebase';
import { cn } from '../lib/utils';
import { safeJson } from './reynax/types';

export type AlgorithmCategory =
  | 'CRYPTO_SECURITY'
  | 'SIGNAL_FREQUENCY'
  | 'ZERO_TRUST_NETWORK'
  | 'BIO_QUANTUM_AI'
  | 'SPATIAL_GEODETIC'
  | 'FINTECH_LEDGER'
  | 'CLOUD_PERSISTENCE';

export type AlgorithmCriticality = 'CRITICAL' | 'HIGH' | 'STANDARD';
export type AuditStatus = 'PENDING' | 'AUDITED' | 'FLAGGED';

export interface ScannedAlgorithmItem {
  id: string;
  algorithmName: string;
  componentName: string;
  filePath: string;
  category: AlgorithmCategory;
  criticality: AlgorithmCriticality;
  lineCount: number;
  codeSha256: string;
  primitives: string[];
  runtimeLayer: 'FRONTEND_REACT' | 'BACKEND_EXPRESS' | 'SHARED_SDK';
}

export interface AlgorithmInventoryReport {
  scannedAt: string;
  scanDurationMs?: number;
  cached?: boolean;
  totalModules: number;
  totalLinesOfCode: number;
  categoryCounts: Record<AlgorithmCategory, number>;
  criticalityCounts: Record<AlgorithmCriticality, number>;
  items: ScannedAlgorithmItem[];
}

export interface CloudAlgorithmAuditRecord {
  ownerId: string;
  workspaceId: string;
  algorithmId: string;
  algorithmName: string;
  componentName: string;
  filePath: string;
  category: AlgorithmCategory;
  criticality: AlgorithmCriticality;
  auditStatus: AuditStatus;
  codeSha256: string;
  lineCount: number;
  primitives: string[];
  auditNotes: string;
  auditedBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

interface AlgorithmInventoryAuditPanelProps {
  firebaseUser: User | null;
  authReady: boolean;
  workspaceId: string | null;
  onRequestGoogleSignIn: () => Promise<void>;
  onTriggerGcsBackup?: () => Promise<void>;
}

const CATEGORY_LABELS: Record<AlgorithmCategory, string> = {
  CRYPTO_SECURITY: 'Criptografía & Seguridad',
  SIGNAL_FREQUENCY: 'Señal & Frecuencia',
  ZERO_TRUST_NETWORK: 'Red Zero-Trust',
  BIO_QUANTUM_AI: 'Bio-Cuántica & IA',
  SPATIAL_GEODETIC: 'Geodesia & WebGL',
  FINTECH_LEDGER: 'Ledger & FinTech',
  CLOUD_PERSISTENCE: 'Nube & Persistencia'
};

const PAGE_SIZE = 20;

function sanitizeAuditPayload(
  item: ScannedAlgorithmItem,
  ownerId: string,
  workspaceId: string,
  status: AuditStatus,
  notes: string,
  auditedBy: string
) {
  const algorithmId = item.id.slice(0, REYNAX_BLUEPRINT_LIMITS.maxIdLength);
  const primitives = (item.primitives.length > 0 ? item.primitives : ['Modular Logic'])
    .slice(0, REYNAX_BLUEPRINT_LIMITS.maxPrimitivesCount)
    .map((p) => String(p).slice(0, 80));

  return {
    ownerId,
    workspaceId,
    algorithmId,
    algorithmName: item.algorithmName.slice(0, REYNAX_BLUEPRINT_LIMITS.maxAlgorithmNameLength),
    componentName: item.componentName.slice(0, REYNAX_BLUEPRINT_LIMITS.maxComponentNameLength),
    filePath: item.filePath.slice(0, REYNAX_BLUEPRINT_LIMITS.maxFilePathLength),
    category: item.category,
    criticality: item.criticality,
    auditStatus: status,
    codeSha256: REYNAX_BLUEPRINT_LIMITS.sha256Regex.test(item.codeSha256)
      ? item.codeSha256
      : '0'.repeat(64),
    lineCount: Math.min(50000, Math.max(1, Math.round(item.lineCount))),
    primitives,
    auditNotes: notes.slice(0, REYNAX_BLUEPRINT_LIMITS.maxAuditNotesLength),
    auditedBy: auditedBy.slice(0, 254)
  };
}

function formatCloudDate(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toLocaleTimeString('es-ES', { hour12: false });
  }
  return 'Sincronizado';
}

export const AlgorithmInventoryAuditPanel: React.FC<AlgorithmInventoryAuditPanelProps> = React.memo(({
  firebaseUser,
  authReady,
  workspaceId,
  onRequestGoogleSignIn,
  onTriggerGcsBackup
}) => {
  const [inventory, setInventory] = useState<AlgorithmInventoryReport | null>(null);
  const [loadingScan, setLoadingScan] = useState<boolean>(true);
  const [cloudAudits, setCloudAudits] = useState<Record<string, CloudAlgorithmAuditRecord>>({});
  const [cloudReady, setCloudReady] = useState<boolean>(false);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | AlgorithmCategory>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | AuditStatus>('ALL');
  const [page, setPage] = useState<number>(1);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState<string>('');
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const fetchInventory = useCallback(async (forceRefresh = false) => {
    setLoadingScan(true);
    setErrorMsg(null);
    try {
      const url = forceRefresh
        ? '/api/reynax/algorithms/inventory?refresh=true'
        : '/api/reynax/algorithms/inventory';
      const res = await fetch(url);
      const data = await safeJson<{ success: boolean } & AlgorithmInventoryReport>(res);
      setInventory(data);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Error escaneando el inventario de algoritmos.'
      );
    } finally {
      setLoadingScan(false);
    }
  }, []);

  useEffect(() => {
    void fetchInventory(false);
  }, [fetchInventory]);

  // Real-time Firestore listener for algorithm audits (owner-scoped query)
  useEffect(() => {
    if (!authReady || !firebaseUser || !firebaseUser.emailVerified || !workspaceId) {
      setCloudAudits({});
      setCloudReady(false);
      return;
    }

    const auditsPath = `reynax_workspaces/${workspaceId}/algorithm_audits`;
    const auditsQ = query(
      collection(db, 'reynax_workspaces', workspaceId, 'algorithm_audits'),
      where('ownerId', '==', firebaseUser.uid),
      limit(350)
    );

    const unsub = onSnapshot(
      auditsQ,
      (snapshot) => {
        const nextMap: Record<string, CloudAlgorithmAuditRecord> = {};
        snapshot.docs.forEach((d) => {
          const data = d.data() as CloudAlgorithmAuditRecord;
          nextMap[d.id] = data;
        });
        setCloudAudits(nextMap);
        setCloudReady(true);
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, auditsPath);
        } catch (e) {
          setErrorMsg(e instanceof Error ? e.message : String(e));
        }
      }
    );

    return () => unsub();
  }, [authReady, firebaseUser, workspaceId]);

  const mergedRows = useMemo(() => {
    if (!inventory) return [];
    return inventory.items.map((item) => {
      const cloud = cloudAudits[item.id];
      const hashChanged = cloud ? cloud.codeSha256 !== item.codeSha256 : false;
      const effectiveStatus: AuditStatus = cloud ? cloud.auditStatus : 'PENDING';
      return {
        ...item,
        cloud,
        hashChanged,
        effectiveStatus,
        auditNotes: cloud?.auditNotes ?? '',
        auditedBy: cloud?.auditedBy ?? null
      };
    });
  }, [inventory, cloudAudits]);

  const stats = useMemo(() => {
    let audited = 0;
    let flagged = 0;
    let pending = 0;
    let syncedCloud = 0;
    let drifted = 0;
    for (const row of mergedRows) {
      if (row.cloud) syncedCloud += 1;
      if (row.hashChanged) drifted += 1;
      if (row.effectiveStatus === 'AUDITED') audited += 1;
      else if (row.effectiveStatus === 'FLAGGED') flagged += 1;
      else pending += 1;
    }
    const total = mergedRows.length;
    const progressPct = total > 0 ? Math.round((audited / total) * 100) : 0;
    return { total, audited, flagged, pending, syncedCloud, drifted, progressPct };
  }, [mergedRows]);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return mergedRows.filter((row) => {
      if (categoryFilter !== 'ALL' && row.category !== categoryFilter) return false;
      if (statusFilter !== 'ALL' && row.effectiveStatus !== statusFilter) return false;
      if (!q) return true;
      return (
        row.algorithmName.toLowerCase().includes(q) ||
        row.componentName.toLowerCase().includes(q) ||
        row.filePath.toLowerCase().includes(q) ||
        row.codeSha256.toLowerCase().includes(q) ||
        row.primitives.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [mergedRows, categoryFilter, statusFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = filteredRows.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [searchQuery, categoryFilter, statusFilter]);

  const saveSingleAuditToCloud = async (
    item: ScannedAlgorithmItem,
    nextStatus: AuditStatus,
    notes: string
  ) => {
    if (!firebaseUser || !firebaseUser.emailVerified || !workspaceId) {
      await onRequestGoogleSignIn();
      return;
    }

    setBusyAction(item.id);
    setErrorMsg(null);
    setStatusBanner(null);

    const docPath = `reynax_workspaces/${workspaceId}/algorithm_audits/${item.id}`;
    const docRef = doc(db, 'reynax_workspaces', workspaceId, 'algorithm_audits', item.id);
    const existing = cloudAudits[item.id];
    const auditor = firebaseUser.email || firebaseUser.uid;
    const payload = sanitizeAuditPayload(
      item,
      firebaseUser.uid,
      workspaceId,
      nextStatus,
      notes,
      auditor
    );

    try {
      if (!existing) {
        await setDoc(docRef, {
          ...payload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        }).catch((err) => handleFirestoreError(err, OperationType.CREATE, docPath));
      } else {
        await updateDoc(docRef, {
          algorithmName: payload.algorithmName,
          componentName: payload.componentName,
          filePath: payload.filePath,
          category: payload.category,
          criticality: payload.criticality,
          auditStatus: payload.auditStatus,
          codeSha256: payload.codeSha256,
          lineCount: payload.lineCount,
          primitives: payload.primitives,
          auditNotes: payload.auditNotes,
          auditedBy: payload.auditedBy,
          updatedAt: serverTimestamp()
        }).catch((err) => handleFirestoreError(err, OperationType.UPDATE, docPath));
      }
      setEditingId(null);
      setStatusBanner(
        `${item.componentName} guardado en Cloud Firestore como ${nextStatus === 'AUDITED' ? 'Auditado' : nextStatus === 'FLAGGED' ? 'En Revisión' : 'Pendiente'}.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error guardando auditoría en Firestore.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleBatchSyncAllToCloud = async () => {
    if (!inventory) return;
    if (!firebaseUser || !firebaseUser.emailVerified || !workspaceId) {
      await onRequestGoogleSignIn();
      return;
    }

    setBusyAction('BATCH_SYNC');
    setErrorMsg(null);
    setStatusBanner(null);

    const auditor = firebaseUser.email || firebaseUser.uid;
    const items = inventory.items;
    const CHUNK_SIZE = 350;

    try {
      for (let i = 0; i < items.length; i += CHUNK_SIZE) {
        const chunk = items.slice(i, i + CHUNK_SIZE);
        const batch = writeBatch(db);

        for (const item of chunk) {
          const docRef = doc(db, 'reynax_workspaces', workspaceId, 'algorithm_audits', item.id);
          const existing = cloudAudits[item.id];
          const payload = sanitizeAuditPayload(
            item,
            firebaseUser.uid,
            workspaceId,
            existing?.auditStatus === 'FLAGGED' ? 'FLAGGED' : 'AUDITED',
            existing?.auditNotes || 'Auditado y verificado mediante huella SHA-256 en lote.',
            auditor
          );

          if (!existing) {
            batch.set(docRef, {
              ...payload,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp()
            });
          } else {
            batch.update(docRef, {
              algorithmName: payload.algorithmName,
              componentName: payload.componentName,
              filePath: payload.filePath,
              category: payload.category,
              criticality: payload.criticality,
              auditStatus: payload.auditStatus,
              codeSha256: payload.codeSha256,
              lineCount: payload.lineCount,
              primitives: payload.primitives,
              auditNotes: payload.auditNotes,
              auditedBy: payload.auditedBy,
              updatedAt: serverTimestamp()
            });
          }
        }

        const batchPath = `reynax_workspaces/${workspaceId}/algorithm_audits`;
        await batch.commit().catch((err) => handleFirestoreError(err, OperationType.WRITE, batchPath));
      }

      setStatusBanner(
        `Inventario completo (${items.length} algoritmos y componentes) auditado y guardado en Google Cloud Firestore.`
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Error sincronizando lote de auditoría con Cloud Firestore.'
      );
    } finally {
      setBusyAction(null);
    }
  };

  const handleExportReport = () => {
    if (!inventory) return;
    const exportPayload = {
      exportedAt: new Date().toISOString(),
      workspaceId: workspaceId || 'local-scan',
      totalModules: stats.total,
      auditedCount: stats.audited,
      flaggedCount: stats.flagged,
      pendingCount: stats.pending,
      records: mergedRows.map((r) => ({
        id: r.id,
        algorithmName: r.algorithmName,
        componentName: r.componentName,
        filePath: r.filePath,
        category: r.category,
        criticality: r.criticality,
        lineCount: r.lineCount,
        codeSha256: r.codeSha256,
        primitives: r.primitives,
        auditStatus: r.effectiveStatus,
        auditNotes: r.auditNotes,
        auditedBy: r.auditedBy
      }))
    };

    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reynax-algorithm-audit-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div id="reynax-algorithm-inventory-audit-panel" className="space-y-5">
      {errorMsg && (
        <div className="p-3 rounded-lg bg-rose-950/60 border border-rose-700/70 text-rose-200 text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span className="break-all">{errorMsg}</span>
        </div>
      )}
      {statusBanner && (
        <div className="p-3 rounded-lg bg-emerald-950/50 border border-emerald-700/60 text-emerald-200 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{statusBanner}</span>
        </div>
      )}

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Algoritmos y Componentes</div>
          <div className="text-xl font-bold font-mono tabular-nums text-white">
            {loadingScan ? 'Escaneando…' : stats.total}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-slate-400">
            {inventory
              ? `${inventory.totalLinesOfCode.toLocaleString('es-ES')} líneas${inventory.scanDurationMs !== undefined ? ` · ${inventory.scanDurationMs}ms` : ''}`
              : '—'}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Progreso de Auditoría</div>
          <div className="text-xl font-bold font-mono tabular-nums text-emerald-400">
            {stats.audited} / {stats.total}{' '}
            <span className="text-xs text-slate-400 font-normal">({stats.progressPct}%)</span>
          </div>
          <div className="text-[11px] font-mono tabular-nums text-slate-400">
            {stats.pending} pendientes · {stats.flagged} en revisión
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Sincronización Cloud Firestore</div>
          <div className="text-xl font-bold font-mono tabular-nums text-cyan-300">
            {firebaseUser ? `${stats.syncedCloud} en nube` : 'Pendiente Login'}
          </div>
          <div className="text-[11px] text-slate-400">
            {firebaseUser
              ? cloudReady
                ? 'Listener onSnapshot activo'
                : 'Conectando colección…'
              : 'Inicia sesión para persistir en Firestore'}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Integridad SHA-256 de Código</div>
          <div className="text-xl font-bold font-mono tabular-nums text-white">
            {stats.drifted === 0 ? 'Sin derivas' : `${stats.drifted} modificados`}
          </div>
          <div className="text-[11px] text-slate-400">
            Escaneo directo de disco vs huella en nube
          </div>
        </div>
      </div>

      {/* Action Toolbar */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <FileCode2 className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-semibold text-white">
              Inventario Completo de Algoritmos, Componentes y Auditoría en la Nube
            </h3>
          </div>
          <p className="text-xs text-slate-400">
            Inspecciona cada algoritmo real del sistema, verifica su huella SHA-256 y guarda los resultados en Google Cloud Firestore.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={loadingScan || busyAction !== null}
            onClick={() => void fetchInventory(true)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            <RefreshCw className={cn('w-3.5 h-3.5', loadingScan && 'animate-spin')} />
            <span>Re-escanear Código</span>
          </button>

          <button
            type="button"
            disabled={!inventory}
            onClick={handleExportReport}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Exportar JSON</span>
          </button>

          {onTriggerGcsBackup && (
            <button
              type="button"
              disabled={busyAction !== null}
              onClick={() => void onTriggerGcsBackup()}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-700/50 text-xs font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              <HardDriveUpload className="w-3.5 h-3.5" />
              <span>Snapshot AES-256</span>
            </button>
          )}

          {firebaseUser ? (
            <button
              id="reynax-audit-batch-save-btn"
              type="button"
              disabled={loadingScan || busyAction !== null || !inventory}
              onClick={() => void handleBatchSyncAllToCloud()}
              className="px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              <CloudUpload className="w-3.5 h-3.5" />
              <span>
                {busyAction === 'BATCH_SYNC'
                  ? 'Guardando en Firestore…'
                  : `Auditar y Guardar Todo (${stats.total})`}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void onRequestGoogleSignIn()}
              className="px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Conectar Google para Guardar</span>
            </button>
          )}
        </div>
      </div>

      {/* Filters & Search */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar algoritmo, componente, ruta de archivo, primitiva o SHA-256…"
              className="w-full pl-8 pr-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as 'ALL' | AlgorithmCategory)}
            className="px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 cursor-pointer"
          >
            <option value="ALL">Todas las categorías ({stats.total})</option>
            {(Object.keys(CATEGORY_LABELS) as AlgorithmCategory[]).map((cat) => (
              <option key={cat} value={cat}>
                {CATEGORY_LABELS[cat]} ({inventory?.categoryCounts?.[cat] ?? 0})
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-lg">
            {[
              { id: 'ALL', label: 'Todos' },
              { id: 'AUDITED', label: 'Auditados' },
              { id: 'PENDING', label: 'Pendientes' },
              { id: 'FLAGGED', label: 'Revisión' }
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStatusFilter(st.id as 'ALL' | AuditStatus)}
                className={cn(
                  'px-2.5 py-1 rounded text-xs font-medium cursor-pointer whitespace-nowrap transition-colors',
                  statusFilter === st.id
                    ? 'bg-cyan-950 text-cyan-200'
                    : 'text-slate-400 hover:text-slate-200'
                )}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* Inventory Data Grid */}
        {loadingScan ? (
          <div className="space-y-2 py-4">
            <div className="h-10 rounded bg-slate-950 animate-pulse" />
            <div className="h-10 rounded bg-slate-950 animate-pulse" />
            <div className="h-10 rounded bg-slate-950 animate-pulse" />
          </div>
        ) : pageRows.length === 0 ? (
          <div className="py-10 text-center space-y-2 border border-dashed border-slate-800 rounded-lg">
            <Lock className="w-6 h-6 text-slate-500 mx-auto" />
            <p className="text-xs text-slate-400">
              Ningún algoritmo o componente coincide con los filtros actuales.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-medium">
                  <th className="py-2 pr-3">Algoritmo / Nombre</th>
                  <th className="py-2 px-3">Componente & Archivo</th>
                  <th className="py-2 px-3">Categoría / Primitivas</th>
                  <th className="py-2 px-3 text-right">Líneas · SHA-256</th>
                  <th className="py-2 px-3">Estado Nube</th>
                  <th className="py-2 pl-3 text-right">Auditoría</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {pageRows.map((row) => {
                  const isEditing = editingId === row.id;
                  const isBusy = busyAction === row.id;
                  return (
                    <React.Fragment key={row.id}>
                      <tr className="hover:bg-slate-800/30 transition-colors">
                        <td className="py-2.5 pr-3 max-w-[260px]">
                          <div className="font-semibold text-white truncate" title={row.algorithmName}>
                            {row.algorithmName}
                          </div>
                          <div className="text-[11px] font-mono text-slate-500">
                            {row.criticality} · {row.runtimeLayer}
                          </div>
                        </td>

                        <td className="py-2.5 px-3 max-w-[260px]">
                          <div className="font-mono text-cyan-300 truncate">{row.componentName}</div>
                          <div className="text-[11px] font-mono text-slate-500 truncate" title={row.filePath}>
                            {row.filePath}
                          </div>
                        </td>

                        <td className="py-2.5 px-3 max-w-[240px]">
                          <div className="text-slate-200">{CATEGORY_LABELS[row.category]}</div>
                          <div className="text-[11px] text-slate-400 truncate">
                            {row.primitives.join(' · ')}
                          </div>
                        </td>

                        <td className="py-2.5 px-3 text-right font-mono tabular-nums">
                          <div className="text-slate-200">{row.lineCount} ln</div>
                          <div className="text-[11px] text-slate-500" title={row.codeSha256}>
                            {row.codeSha256.slice(0, 12)}…
                          </div>
                        </td>

                        <td className="py-2.5 px-3">
                          <div
                            className={cn(
                              'inline-flex items-center gap-1 font-medium',
                              row.effectiveStatus === 'AUDITED'
                                ? 'text-emerald-400'
                                : row.effectiveStatus === 'FLAGGED'
                                ? 'text-amber-400'
                                : 'text-slate-400'
                            )}
                          >
                            {row.effectiveStatus === 'AUDITED' ? (
                              <ShieldCheck className="w-3.5 h-3.5" />
                            ) : row.effectiveStatus === 'FLAGGED' ? (
                              <Flag className="w-3.5 h-3.5" />
                            ) : (
                              <Lock className="w-3.5 h-3.5" />
                            )}
                            <span>
                              {row.effectiveStatus === 'AUDITED'
                                ? 'Auditado'
                                : row.effectiveStatus === 'FLAGGED'
                                ? 'Revisión'
                                : 'Pendiente'}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {row.hashChanged
                              ? 'Hash modificado en disco'
                              : row.cloud
                              ? `Nube · ${formatCloudDate(row.cloud.updatedAt)}`
                              : 'Solo escaneo local'}
                          </div>
                        </td>

                        <td className="py-2.5 pl-3">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void saveSingleAuditToCloud(
                                  row,
                                  'AUDITED',
                                  row.auditNotes || 'Verificado en auditoría Reynax OS.'
                                )
                              }
                              className="px-2 py-1 rounded bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-700/50 cursor-pointer whitespace-nowrap disabled:opacity-50"
                            >
                              Auditar
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => {
                                if (isEditing) {
                                  setEditingId(null);
                                } else {
                                  setEditingId(row.id);
                                  setNoteDraft(row.auditNotes);
                                }
                              }}
                              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer whitespace-nowrap disabled:opacity-50"
                            >
                              {isEditing ? 'Cerrar' : 'Notas'}
                            </button>
                          </div>
                        </td>
                      </tr>

                      {isEditing && (
                        <tr className="bg-slate-950/80">
                          <td colSpan={6} className="p-3 space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
                              <span>SHA-256 Completo: {row.codeSha256}</span>
                              <span>Primitivas: {row.primitives.join(' · ')}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-2">
                              <input
                                type="text"
                                maxLength={REYNAX_BLUEPRINT_LIMITS.maxAuditNotesLength}
                                value={noteDraft}
                                onChange={(e) => setNoteDraft(e.target.value)}
                                placeholder="Notas de auditoría técnica o hallazgos de seguridad (máx. 500 caracteres)…"
                                className="flex-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                              />
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    void saveSingleAuditToCloud(row, 'AUDITED', noteDraft)
                                  }
                                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-semibold cursor-pointer whitespace-nowrap"
                                >
                                  Guardar Auditado
                                </button>
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    void saveSingleAuditToCloud(row, 'FLAGGED', noteDraft)
                                  }
                                  className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 text-xs font-semibold cursor-pointer whitespace-nowrap"
                                >
                                  Marcar Revisión
                                </button>
                              </div>
                            </div>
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

        {/* Pagination Controls */}
        {filteredRows.length > PAGE_SIZE && (
          <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs text-slate-400 font-mono tabular-nums">
            <span>
              Mostrando {(currentPage - 1) * PAGE_SIZE + 1}–
              {Math.min(currentPage * PAGE_SIZE, filteredRows.length)} de {filteredRows.length} módulos
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-1.5 rounded bg-slate-950 border border-slate-800 hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="px-2">
                Pág. {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-1.5 rounded bg-slate-950 border border-slate-800 hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
});

AlgorithmInventoryAuditPanel.displayName = 'AlgorithmInventoryAuditPanel';
