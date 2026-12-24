import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { onAuthStateChanged, signInWithPopup, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where
} from 'firebase/firestore';
import {
  AlertTriangle,
  CheckCircle2,
  CloudUpload,
  Copy,
  Download,
  FileJson2,
  GitCompareArrows,
  LogIn,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2
} from 'lucide-react';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType
} from '../lib/firebase';
import { safeJson } from './reynax/types';

type NormalizedStatus = 'VERIFIED' | 'IN_PROGRESS' | 'PENDING_REVIEW' | 'ACTION_REQUIRED';
type TrustPolicy = 'PREFER_TRUST_SCORE' | 'PREFER_RECENCY' | 'PREFER_SOURCE_B' | 'PREFER_SOURCE_A';
type ResolutionChoice = 'SOURCE_A' | 'SOURCE_B' | 'MERGED';
type DiscrepancyType =
  | 'EXACT_MATCH'
  | 'FUZZY_MATCH_RESOLVED'
  | 'CONFLICT_AUTO_RESOLVED'
  | 'MANUAL_OVERRIDE'
  | 'ONLY_IN_SOURCE_A'
  | 'ONLY_IN_SOURCE_B';

interface NormalizedRecord {
  recordKey: string;
  domain: string;
  title: string;
  status: NormalizedStatus;
  trustScore: number;
  lriScore: number;
  updatedAt: string;
  evidenceRef: string;
  sourceLabel: 'EXPEDIENTE_A' | 'EXPEDIENTE_B' | 'CONSOLIDADO';
  originalKeys: string[];
}

interface ReconciledRecordItem {
  recordKey: string;
  domain: string;
  discrepancyType: DiscrepancyType;
  fuzzySimilarityPct: number;
  appliedRuleId: string;
  rationale: string;
  changedFields: string[];
  sourceA: NormalizedRecord | null;
  sourceB: NormalizedRecord | null;
  resolved: NormalizedRecord;
  manualOverrideApplied: boolean;
}

interface DomainLriBreakdown {
  domain: string;
  sourceALriPct: number | null;
  sourceBLriPct: number | null;
  consolidatedLriPct: number;
  gapPts: number;
  recordsCount: number;
}

interface ImmutableAuditLogEntry {
  seq: number;
  entryId: string;
  timestamp: string;
  action: string;
  actor: string;
  summary: string;
  prevHash: string;
  entryHash: string;
}

interface StrategicAuditState {
  generatedAt: string;
  schemaVersion: 'LUMINAX-STRATEGIC-MASTER-JSON-V1';
  trustPolicy: TrustPolicy;
  fuzzyThreshold: number;
  lriSummary: {
    sourceALabel: string;
    sourceBLabel: string;
    sourceALriPct: number;
    sourceBLriPct: number;
    gapPct: number;
    consolidatedLriPct: number;
    targetBenchmarkPct: number;
    readinessLabel: 'LISTO_AUDITORIA_EXTERNA' | 'REVISION_FOCALIZADA' | 'BRECHA_CRITICA';
  };
  counts: {
    sourceATotal: number;
    sourceBTotal: number;
    masterTotal: number;
    exactMatches: number;
    fuzzyResolved: number;
    conflictsResolved: number;
    manualOverrides: number;
    onlyInA: number;
    onlyInB: number;
  };
  domainBreakdown: DomainLriBreakdown[];
  reconciledRecords: ReconciledRecordItem[];
  rawDossierA: Record<string, unknown>[];
  rawDossierB: Record<string, unknown>[];
  masterJson: {
    schemaVersion: string;
    generatedAt: string;
    merkleRootSha256: string;
    chainHeadSha256: string;
    trustPolicy: TrustPolicy;
    lriMetrics: {
      sourceALriPct: number;
      sourceBLriPct: number;
      deltaPct: number;
      consolidatedLriPct: number;
    };
    records: NormalizedRecord[];
  };
  immutableLog: ImmutableAuditLogEntry[];
  chainValid: boolean;
  merkleRootSha256: string;
  roadmap: Array<{
    step: number;
    title: string;
    status: 'COMPLETADO' | 'ACTIVO';
    detail: string;
  }>;
}

interface CloudStrategicAuditRecord {
  ownerId: string;
  workspaceId: string;
  auditId: string;
  label: string;
  trustPolicy: TrustPolicy;
  sourceALriPct: number;
  sourceBLriPct: number;
  consolidatedLriPct: number;
  masterRecordCount: number;
  conflictsResolved: number;
  merkleRootSha256: string;
  chainHeadSha256: string;
  notes: string;
}

type AuditTab = 'overview' | 'discrepancies' | 'ingest' | 'master-json' | 'traceability';

const TABS: Array<{ id: AuditTab; label: string }> = [
  { id: 'overview', label: 'Resumen y Brecha LRI' },
  { id: 'discrepancies', label: 'Discrepancias y Lógica Difusa' },
  { id: 'ingest', label: 'Ingesta JSON' },
  { id: 'master-json', label: 'JSON Maestro' },
  { id: 'traceability', label: 'Trazabilidad Inmutable' }
];

const POLICY_LABELS: Record<TrustPolicy, string> = {
  PREFER_TRUST_SCORE: 'Mayor nivel de confianza',
  PREFER_RECENCY: 'Última fecha de verificación',
  PREFER_SOURCE_B: 'Priorizar Expediente B (Certificado)',
  PREFER_SOURCE_A: 'Priorizar Expediente A (Heredado)'
};

const DISCREPANCY_LABELS: Record<DiscrepancyType, string> = {
  EXACT_MATCH: 'Coincidencia exacta',
  FUZZY_MATCH_RESOLVED: 'Vínculo difuso',
  CONFLICT_AUTO_RESOLVED: 'Conflicto resuelto',
  MANUAL_OVERRIDE: 'Ajuste manual',
  ONLY_IN_SOURCE_A: 'Solo en Exp. A',
  ONLY_IN_SOURCE_B: 'Solo en Exp. B'
};

const STATUS_LABELS: Record<NormalizedStatus, string> = {
  VERIFIED: 'Verificado',
  IN_PROGRESS: 'En proceso',
  PENDING_REVIEW: 'Pendiente',
  ACTION_REQUIRED: 'Acción requerida'
};

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').replace(/-+/g, '-').slice(0, 96);
  return cleaned || `audit-${Date.now().toString(36)}`;
}

export const LuminaxAuditoriaEstrategica: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AuditTab>('overview');
  const [auditState, setAuditState] = useState<StrategicAuditState | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');

  // Ingestion editors
  const [dossierAText, setDossierAText] = useState<string>('');
  const [dossierBText, setDossierBText] = useState<string>('');
  const [selectedPolicy, setSelectedPolicy] = useState<TrustPolicy>('PREFER_TRUST_SCORE');
  const [fuzzyThreshold, setFuzzyThreshold] = useState<number>(0.7);

  // Firebase Auth & Firestore
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [workspaceId, setWorkspaceId] = useState<string | null>(null);
  const [savedSnapshots, setSavedSnapshots] = useState<CloudStrategicAuditRecord[]>([]);
  const [snapshotLabel, setSnapshotLabel] = useState<string>('Corte Consolidado Auditoría Externa');

  const syncEditorsFromState = useCallback((st: StrategicAuditState) => {
    setDossierAText(JSON.stringify(st.rawDossierA, null, 2));
    setDossierBText(JSON.stringify(st.rawDossierB, null, 2));
    setSelectedPolicy(st.trustPolicy);
    setFuzzyThreshold(st.fuzzyThreshold);
  }, []);

  const loadState = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/strategic-audit/state');
      const data = await safeJson<{ success: boolean; state: StrategicAuditState }>(res);
      setAuditState(data.state);
      syncEditorsFromState(data.state);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'No se pudo cargar el estado de Auditoría Estratégica.'
      );
    } finally {
      setLoading(false);
    }
  }, [syncEditorsFromState]);

  useEffect(() => {
    void loadState();
  }, [loadState]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (!user || !user.emailVerified) {
        setWorkspaceId(null);
        setSavedSnapshots([]);
        return;
      }
      try {
        const snap = await getDocs(
          query(collection(db, 'reynax_workspaces'), where('ownerId', '==', user.uid), limit(1))
        );
        setWorkspaceId(snap.empty ? null : snap.docs[0].id);
      } catch {
        setWorkspaceId(null);
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!authReady || !firebaseUser || !firebaseUser.emailVerified || !workspaceId) {
      setSavedSnapshots([]);
      return;
    }
    const colPath = `reynax_workspaces/${workspaceId}/strategic_audits`;
    const q = query(
      collection(db, 'reynax_workspaces', workspaceId, 'strategic_audits'),
      where('ownerId', '==', firebaseUser.uid),
      limit(30)
    );
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const list: CloudStrategicAuditRecord[] = [];
        snapshot.forEach((d) => list.push(d.data() as CloudStrategicAuditRecord));
        setSavedSnapshots(list);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, colPath);
        } catch (wrapped) {
          setErrorMsg(
            wrapped instanceof Error ? wrapped.message : 'Error leyendo auditorías guardadas.'
          );
        }
      }
    );
    return () => unsub();
  }, [authReady, firebaseUser, workspaceId]);

  const ensureWorkspace = async (): Promise<{ user: User; wsId: string } | null> => {
    let activeUser = firebaseUser;
    if (!activeUser) {
      try {
        const cred = await signInWithPopup(auth, googleProvider);
        activeUser = cred.user;
        setFirebaseUser(activeUser);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Inicio de sesión cancelado.');
        return null;
      }
    }
    if (!activeUser.emailVerified) {
      setErrorMsg('Tu cuenta Google requiere correo verificado para guardar en Firestore.');
      return null;
    }
    if (workspaceId) return { user: activeUser, wsId: workspaceId };
    const snap = await getDocs(
      query(collection(db, 'reynax_workspaces'), where('ownerId', '==', activeUser.uid), limit(1))
    );
    if (!snap.empty) {
      const id = snap.docs[0].id;
      setWorkspaceId(id);
      return { user: activeUser, wsId: id };
    }
    const newWsId = sanitizeId(`lumia-audit-${activeUser.uid.slice(0, 12)}`);
    await setDoc(doc(db, 'reynax_workspaces', newWsId), {
      ownerId: activeUser.uid,
      name: 'Luminax Auditoria Estratégica',
      kernelMode: 'VIRTUAL_MICROKERNEL_V4',
      frequencyHz: 432,
      filterSensitivity: 85,
      mirrorPrivacyActive: true,
      merkleRoot: `0x${(auditState?.merkleRootSha256 || '0'.repeat(64)).slice(0, 64)}`,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    setWorkspaceId(newWsId);
    return { user: activeUser, wsId: newWsId };
  };

  const handleSaveSnapshotToFirestore = async () => {
    if (!auditState) return;
    setBusyAction('save-firestore');
    setErrorMsg(null);
    setNoticeMsg(null);
    try {
      const ctx = await ensureWorkspace();
      if (!ctx) return;
      const auditId = sanitizeId(`lri-${auditState.merkleRootSha256.slice(0, 10)}-${Date.now().toString(36)}`);
      const docPath = `reynax_workspaces/${ctx.wsId}/strategic_audits/${auditId}`;
      await setDoc(doc(db, 'reynax_workspaces', ctx.wsId, 'strategic_audits', auditId), {
        ownerId: ctx.user.uid,
        workspaceId: ctx.wsId,
        auditId,
        label: (snapshotLabel.trim() || 'Corte Auditoría Estratégica').slice(0, 140),
        trustPolicy: auditState.trustPolicy,
        sourceALriPct: auditState.lriSummary.sourceALriPct,
        sourceBLriPct: auditState.lriSummary.sourceBLriPct,
        consolidatedLriPct: auditState.lriSummary.consolidatedLriPct,
        masterRecordCount: auditState.counts.masterTotal,
        conflictsResolved:
          auditState.counts.conflictsResolved +
          auditState.counts.fuzzyResolved +
          auditState.counts.manualOverrides,
        merkleRootSha256: auditState.merkleRootSha256,
        chainHeadSha256: auditState.masterJson.chainHeadSha256,
        notes: `Brecha ${auditState.lriSummary.sourceALriPct}% vs ${auditState.lriSummary.sourceBLriPct}% (Δ ${auditState.lriSummary.gapPct} pts). Cadena ${auditState.chainValid ? 'válida' : 'alterada'}.`.slice(0, 500),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setNoticeMsg(`Instantánea guardada en Cloud Firestore (${docPath.split('/').pop()}).`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error guardando instantánea en Firestore.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleDeleteSnapshot = async (rec: CloudStrategicAuditRecord) => {
    if (!workspaceId) return;
    setBusyAction(`del-${rec.auditId}`);
    setErrorMsg(null);
    try {
      await deleteDoc(doc(db, 'reynax_workspaces', workspaceId, 'strategic_audits', rec.auditId));
      setNoticeMsg(`Instantánea ${rec.auditId} eliminada.`);
    } catch (err) {
      try {
        handleFirestoreError(
          err,
          OperationType.DELETE,
          `reynax_workspaces/${workspaceId}/strategic_audits/${rec.auditId}`
        );
      } catch (wrapped) {
        setErrorMsg(wrapped instanceof Error ? wrapped.message : 'Error eliminando registro.');
      }
    } finally {
      setBusyAction(null);
    }
  };

  const handleRunReconciliation = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setBusyAction('reconcile');
    setErrorMsg(null);
    setNoticeMsg(null);
    try {
      let parsedA: unknown;
      let parsedB: unknown;
      try {
        parsedA = JSON.parse(dossierAText);
      } catch {
        throw new Error('Expediente A no contiene JSON válido.');
      }
      try {
        parsedB = JSON.parse(dossierBText);
      } catch {
        throw new Error('Expediente B no contiene JSON válido.');
      }

      const res = await fetch('/api/strategic-audit/reconcile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dossierA: parsedA,
          dossierB: parsedB,
          trustPolicy: selectedPolicy,
          fuzzyThreshold
        })
      });
      const data = await safeJson<{ success: boolean; state: StrategicAuditState }>(res);
      setAuditState(data.state);
      syncEditorsFromState(data.state);
      setNoticeMsg(
        `Reconciliación completada: LRI Consolidado ${data.state.lriSummary.consolidatedLriPct}% (${data.state.counts.masterTotal} registros).`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error ejecutando reconciliación.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleOverride = async (recordKey: string, choice: ResolutionChoice) => {
    setBusyAction(`ovr-${recordKey}-${choice}`);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/strategic-audit/override-record', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recordKey, choice })
      });
      const data = await safeJson<{ success: boolean; state: StrategicAuditState }>(res);
      setAuditState(data.state);
      setNoticeMsg(
        `Registro ${recordKey} actualizado (${choice}). Nuevo LRI: ${data.state.lriSummary.consolidatedLriPct}%.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error aplicando resolución manual.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleReset = async () => {
    setBusyAction('reset');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/strategic-audit/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const data = await safeJson<{ success: boolean; state: StrategicAuditState }>(res);
      setAuditState(data.state);
      syncEditorsFromState(data.state);
      setNoticeMsg('Expedientes base restaurados (LRI 79.4% vs 93.1%).');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error restaurando base.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleExportMaster = async () => {
    setBusyAction('export');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/strategic-audit/export');
      const data = await safeJson<{ success: boolean; masterDossier: Record<string, unknown> }>(res);
      const blob = new Blob([JSON.stringify(data.masterDossier, null, 2)], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'LUMINAX-AUDITORIA-ESTRATEGICA-JSON-MAESTRO.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setNoticeMsg('JSON Maestro exportado con raíz Merkle y cadena SHA-256.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error exportando JSON Maestro.');
    } finally {
      setBusyAction(null);
    }
  };

  const filteredRecords = useMemo(() => {
    if (!auditState) return [];
    const q = searchQuery.trim().toLowerCase();
    return auditState.reconciledRecords.filter((rec) => {
      if (typeFilter !== 'ALL' && rec.discrepancyType !== typeFilter) return false;
      if (!q) return true;
      return (
        rec.recordKey.toLowerCase().includes(q) ||
        rec.domain.toLowerCase().includes(q) ||
        rec.resolved.title.toLowerCase().includes(q) ||
        rec.appliedRuleId.toLowerCase().includes(q)
      );
    });
  }, [auditState, searchQuery, typeFilter]);

  return (
    <section className="w-full bg-slate-950 border border-slate-800 rounded-xl text-slate-100 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-slate-800 bg-slate-900/60 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span>Luminax Auditoria Estratégica</span>
            <span aria-hidden="true">·</span>
            <span>Reconciliación LRI 79.4% vs 93.1%</span>
            <span aria-hidden="true">·</span>
            <span>Lógica Difusa y JSON Maestro</span>
            {firebaseUser && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-400">{firebaseUser.email}</span>
              </>
            )}
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
            Normalización Documental y Consolidación de Expedientes
          </h2>
          <p className="text-sm text-slate-400 max-w-3xl">
            Parseo de esquemas heterogéneos, resolución de conflictos bajo jerarquía de confianza, comparación técnica de índices LRI y bitácora inmutable encadenada con SHA-256.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {!firebaseUser ? (
            <button
              type="button"
              onClick={async () => {
                setErrorMsg(null);
                await ensureWorkspace();
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-100 rounded-lg whitespace-nowrap shrink-0 transition-colors"
            >
              <LogIn className="w-3.5 h-3.5" />
              Conectar Firestore
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSaveSnapshotToFirestore}
              disabled={!auditState || busyAction !== null}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-emerald-600/50 bg-emerald-600/15 hover:bg-emerald-600/25 text-emerald-300 rounded-lg whitespace-nowrap shrink-0 transition-colors disabled:opacity-50"
            >
              <CloudUpload className="w-3.5 h-3.5" />
              Guardar Maestro
            </button>
          )}
          <button
            type="button"
            onClick={loadState}
            disabled={loading}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-lg whitespace-nowrap shrink-0 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Actualizar
          </button>
          <button
            type="button"
            onClick={handleExportMaster}
            disabled={!auditState || busyAction !== null}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-lg whitespace-nowrap shrink-0 transition-colors disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            Exportar JSON
          </button>
        </div>
      </div>

      {/* Notices */}
      {(errorMsg || noticeMsg) && (
        <div className="px-6 pt-4 space-y-2">
          {errorMsg && (
            <div className="flex items-start gap-2.5 px-4 py-3 border border-rose-500/40 bg-rose-950/30 text-rose-200 rounded-lg text-xs">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}
          {noticeMsg && (
            <div className="flex items-start gap-2.5 px-4 py-3 border border-emerald-500/40 bg-emerald-950/30 text-emerald-200 rounded-lg text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{noticeMsg}</span>
            </div>
          )}
        </div>
      )}

      {/* KPI Strip */}
      {auditState && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 px-6 pt-5">
          <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg">
            <div className="text-xs text-slate-400">LRI Expediente A (Heredado)</div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl font-semibold font-mono tabular-nums text-amber-300">
                {auditState.lriSummary.sourceALriPct.toFixed(1)}%
              </span>
              <span className="text-xs text-slate-400 tabular-nums">
                {auditState.counts.sourceATotal} reg.
              </span>
            </div>
          </div>

          <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg">
            <div className="text-xs text-slate-400">LRI Expediente B (Certificado)</div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl font-semibold font-mono tabular-nums text-sky-300">
                {auditState.lriSummary.sourceBLriPct.toFixed(1)}%
              </span>
              <span className="text-xs text-slate-400 tabular-nums">
                {auditState.counts.sourceBTotal} reg.
              </span>
            </div>
          </div>

          <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg">
            <div className="text-xs text-slate-400">Brecha Detectada (Δ)</div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl font-semibold font-mono tabular-nums text-white">
                {auditState.lriSummary.gapPct.toFixed(1)} pts
              </span>
              <span className="text-xs text-slate-400 tabular-nums">
                {auditState.counts.conflictsResolved + auditState.counts.fuzzyResolved} resueltos
              </span>
            </div>
          </div>

          <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg">
            <div className="text-xs text-slate-400">LRI Consolidado Maestro</div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl font-semibold font-mono tabular-nums text-emerald-400">
                {auditState.lriSummary.consolidatedLriPct.toFixed(1)}%
              </span>
              <span className="text-xs text-emerald-400">
                {auditState.chainValid ? 'Cadena íntegra' : 'Revisar cadena'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="px-6 pt-5 border-b border-slate-800 flex flex-wrap gap-1">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2.5 text-xs font-medium border-t border-l border-r rounded-t-lg whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'border-slate-700 bg-slate-900 text-white'
                  : 'border-transparent bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="p-6">
        {loading && !auditState ? (
          <div className="py-12 text-center text-sm text-slate-400">
            Ejecutando parseo, lógica difusa y verificación de cadena SHA-256…
          </div>
        ) : !auditState ? (
          <div className="py-12 text-center text-sm text-rose-300">
            No se pudo cargar la auditoría. Pulsa Actualizar para reintentar.
          </div>
        ) : (
          <>
            {/* TAB 1: OVERVIEW & LRI GAP */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Domain-by-Domain LRI Bar Comparison */}
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white">
                      Comparativa LRI por dominio (Expediente A vs Expediente B vs Maestro)
                    </h3>
                    <div className="flex items-center gap-4 text-xs text-slate-400">
                      <span>Exp. A (ámbar)</span>
                      <span>Exp. B (azul)</span>
                      <span>Consolidado (verde)</span>
                    </div>
                  </div>
                  <div className="space-y-3 p-4 border border-slate-800 bg-slate-900/30 rounded-lg">
                    {auditState.domainBreakdown.map((d) => (
                      <div key={d.domain} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-200 font-medium">{d.domain}</span>
                          <span className="font-mono tabular-nums text-slate-400">
                            A: {d.sourceALriPct ?? '—'}% · B: {d.sourceBLriPct ?? '—'}% · Δ{' '}
                            {d.gapPts > 0 ? `+${d.gapPts}` : d.gapPts} pts · Maestro:{' '}
                            <span className="text-emerald-400">{d.consolidatedLriPct}%</span>
                          </span>
                        </div>
                        <div className="grid grid-cols-1 gap-1">
                          <div className="h-1.5 bg-slate-800 rounded-sm overflow-hidden">
                            <div
                              className="h-full bg-amber-400/90 transition-all"
                              style={{ width: `${d.sourceALriPct ?? 0}%` }}
                            />
                          </div>
                          <div className="h-1.5 bg-slate-800 rounded-sm overflow-hidden">
                            <div
                              className="h-full bg-sky-400/90 transition-all"
                              style={{ width: `${d.sourceBLriPct ?? 0}%` }}
                            />
                          </div>
                          <div className="h-1.5 bg-slate-800 rounded-sm overflow-hidden">
                            <div
                              className="h-full bg-emerald-500 transition-all"
                              style={{ width: `${d.consolidatedLriPct}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5-step Roadmap */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-white">
                    Hoja de ruta de normalización y auditoría
                  </h3>
                  <div className="overflow-x-auto border border-slate-800 rounded-lg">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-800 bg-slate-900/80 text-slate-400">
                          <th className="py-2.5 px-4 font-medium">Fase</th>
                          <th className="py-2.5 px-4 font-medium">Actividad</th>
                          <th className="py-2.5 px-4 font-medium">Estado</th>
                          <th className="py-2.5 px-4 font-medium">Resultado verificable</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/80">
                        {auditState.roadmap.map((r) => (
                          <tr key={r.step} className="hover:bg-slate-900/40">
                            <td className="py-3 px-4 font-mono tabular-nums text-slate-400">
                              0{r.step}
                            </td>
                            <td className="py-3 px-4 text-white font-medium">{r.title}</td>
                            <td className="py-3 px-4">
                              <span
                                className={
                                  r.status === 'COMPLETADO'
                                    ? 'text-emerald-400 font-medium'
                                    : 'text-sky-400 font-medium'
                                }
                              >
                                {r.status === 'COMPLETADO' ? 'Completado' : 'Activo'}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-slate-400">{r.detail}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Firestore Snapshots */}
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <h3 className="text-sm font-semibold text-white">
                      Instantáneas guardadas en Cloud Firestore ({savedSnapshots.length})
                    </h3>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={snapshotLabel}
                        onChange={(e) => setSnapshotLabel(e.target.value)}
                        placeholder="Etiqueta del corte..."
                        className="px-3 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-md text-slate-100 focus:outline-none focus:border-emerald-500"
                      />
                      <button
                        type="button"
                        onClick={handleSaveSnapshotToFirestore}
                        disabled={busyAction !== null}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white rounded-md whitespace-nowrap shrink-0 disabled:opacity-50"
                      >
                        <CloudUpload className="w-3.5 h-3.5" />
                        Guardar corte
                      </button>
                    </div>
                  </div>

                  {savedSnapshots.length === 0 ? (
                    <div className="p-6 border border-slate-800 bg-slate-900/30 rounded-lg text-center text-xs text-slate-400">
                      {firebaseUser
                        ? 'Aún no hay instantáneas guardadas en este workspace. Pulsa “Guardar corte” para conservar la conciliación LRI actual.'
                        : 'Conecta tu cuenta Google / Firestore para archivar instantáneas inmutables del JSON Maestro.'}
                    </div>
                  ) : (
                    <div className="overflow-x-auto border border-slate-800 rounded-lg">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-800 bg-slate-900/80 text-slate-400">
                            <th className="py-2.5 px-4 font-medium">Etiqueta</th>
                            <th className="py-2.5 px-4 font-medium">Política</th>
                            <th className="py-2.5 px-4 font-medium text-right">LRI A / B / Maestro</th>
                            <th className="py-2.5 px-4 font-medium">Merkle SHA-256</th>
                            <th className="py-2.5 px-4 font-medium text-right">Acciones</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/80">
                          {savedSnapshots.map((s) => (
                            <tr key={s.auditId} className="hover:bg-slate-900/40">
                              <td className="py-3 px-4 text-white font-medium">{s.label}</td>
                              <td className="py-3 px-4 text-slate-400">
                                {POLICY_LABELS[s.trustPolicy]}
                              </td>
                              <td className="py-3 px-4 font-mono tabular-nums text-right text-slate-200">
                                {s.sourceALriPct}% / {s.sourceBLriPct}% /{' '}
                                <span className="text-emerald-400">{s.consolidatedLriPct}%</span>
                              </td>
                              <td className="py-3 px-4 font-mono text-slate-400">
                                {s.merkleRootSha256.slice(0, 14)}…
                              </td>
                              <td className="py-3 px-4 text-right">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteSnapshot(s)}
                                  aria-label="Eliminar instantánea"
                                  className="p-1.5 text-slate-400 hover:text-rose-400 transition-colors"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: DISCREPANCIES & FUZZY LOGIC */}
            {activeTab === 'discrepancies' && (
              <div className="space-y-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filtrar por código, dominio, título o regla..."
                      className="w-full pl-9 pr-3 py-2 text-xs bg-slate-900 border border-slate-700 rounded-md text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800 overflow-x-auto">
                    {(
                      [
                        ['ALL', 'Todos'],
                        ['CONFLICT_AUTO_RESOLVED', 'Conflictos'],
                        ['FUZZY_MATCH_RESOLVED', 'Difusos'],
                        ['MANUAL_OVERRIDE', 'Manuales'],
                        ['ONLY_IN_SOURCE_A', 'Solo A'],
                        ['ONLY_IN_SOURCE_B', 'Solo B']
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setTypeFilter(key)}
                        className={`px-2.5 py-1 text-xs rounded-md whitespace-nowrap shrink-0 transition-colors ${
                          typeFilter === key
                            ? 'bg-slate-800 text-white font-medium'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  {filteredRecords.map((rec) => (
                    <div
                      key={rec.recordKey}
                      className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg space-y-3"
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono font-semibold text-white">
                            {rec.recordKey}
                          </span>
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                          <span className="text-slate-300">{rec.domain}</span>
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                          <span className="text-sky-400">
                            {DISCREPANCY_LABELS[rec.discrepancyType]}
                          </span>
                          {rec.fuzzySimilarityPct > 0 && (
                            <>
                              <span aria-hidden="true" className="text-slate-600">
                                ·
                              </span>
                              <span className="font-mono tabular-nums text-slate-400">
                                Similitud {rec.fuzzySimilarityPct}%
                              </span>
                            </>
                          )}
                        </div>
                        <span className="text-[11px] font-mono text-slate-400">
                          {rec.appliedRuleId}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-xs">
                        <div className="p-3 border border-slate-800/80 bg-slate-950/60 rounded-md space-y-1">
                          <div className="text-amber-300 font-medium">Expediente A</div>
                          {rec.sourceA ? (
                            <>
                              <div className="text-slate-200">{rec.sourceA.title}</div>
                              <div className="font-mono tabular-nums text-slate-400">
                                {STATUS_LABELS[rec.sourceA.status]} · LRI {rec.sourceA.lriScore}% ·
                                Conf. {rec.sourceA.trustScore}
                              </div>
                            </>
                          ) : (
                            <div className="text-slate-500">Sin registro en Expediente A</div>
                          )}
                        </div>

                        <div className="p-3 border border-slate-800/80 bg-slate-950/60 rounded-md space-y-1">
                          <div className="text-sky-300 font-medium">Expediente B</div>
                          {rec.sourceB ? (
                            <>
                              <div className="text-slate-200">{rec.sourceB.title}</div>
                              <div className="font-mono tabular-nums text-slate-400">
                                {STATUS_LABELS[rec.sourceB.status]} · LRI {rec.sourceB.lriScore}% ·
                                Conf. {rec.sourceB.trustScore}
                              </div>
                            </>
                          ) : (
                            <div className="text-slate-500">Sin registro en Expediente B</div>
                          )}
                        </div>

                        <div className="p-3 border border-emerald-500/30 bg-emerald-950/15 rounded-md space-y-1">
                          <div className="text-emerald-300 font-medium">Valor Consolidado</div>
                          <div className="text-white">{rec.resolved.title}</div>
                          <div className="font-mono tabular-nums text-emerald-400">
                            {STATUS_LABELS[rec.resolved.status]} · LRI {rec.resolved.lriScore}% ·
                            Conf. {rec.resolved.trustScore}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-2 border-t border-slate-800/80 text-xs">
                        <span className="text-slate-400">{rec.rationale}</span>
                        {rec.sourceA && rec.sourceB && (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleOverride(rec.recordKey, 'SOURCE_A')}
                              disabled={busyAction !== null}
                              className="px-2.5 py-1 border border-slate-700 bg-slate-900 hover:bg-slate-800 text-amber-200 rounded-md whitespace-nowrap"
                            >
                              Usar A
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOverride(rec.recordKey, 'SOURCE_B')}
                              disabled={busyAction !== null}
                              className="px-2.5 py-1 border border-slate-700 bg-slate-900 hover:bg-slate-800 text-sky-200 rounded-md whitespace-nowrap"
                            >
                              Usar B
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOverride(rec.recordKey, 'MERGED')}
                              disabled={busyAction !== null}
                              className="px-2.5 py-1 border border-emerald-600/50 bg-emerald-950/40 hover:bg-emerald-900/50 text-emerald-200 rounded-md whitespace-nowrap"
                            >
                              Fusionar
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {filteredRecords.length === 0 && (
                    <div className="py-10 text-center text-xs text-slate-500 border border-slate-800 rounded-lg">
                      No hay registros que coincidan con el filtro actual.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: JSON INGESTION & FUZZY CONTROLS */}
            {activeTab === 'ingest' && (
              <form onSubmit={handleRunReconciliation} className="space-y-5">
                <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">
                      Jerarquía de confianza
                    </label>
                    <select
                      value={selectedPolicy}
                      onChange={(e) => setSelectedPolicy(e.target.value as TrustPolicy)}
                      className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-md text-slate-100 focus:outline-none focus:border-emerald-500"
                    >
                      {(Object.keys(POLICY_LABELS) as TrustPolicy[]).map((p) => (
                        <option key={p} value={p}>
                          {POLICY_LABELS[p]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">
                      Umbral de lógica difusa ({Math.round(fuzzyThreshold * 100)}%)
                    </label>
                    <input
                      type="range"
                      min={0.4}
                      max={0.95}
                      step={0.05}
                      value={fuzzyThreshold}
                      onChange={(e) => setFuzzyThreshold(Number(e.target.value))}
                      className="w-full accent-emerald-500"
                    />
                  </div>
                  <div className="flex items-center gap-2 justify-end">
                    <button
                      type="button"
                      onClick={handleReset}
                      disabled={busyAction !== null}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-md whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Restaurar base
                    </button>
                    <button
                      type="submit"
                      disabled={busyAction !== null}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white rounded-md whitespace-nowrap"
                    >
                      <GitCompareArrows className="w-3.5 h-3.5" />
                      Reconciliar ahora
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-amber-300">
                      Expediente A (esquema heredado flexible en JSON)
                    </label>
                    <textarea
                      value={dossierAText}
                      onChange={(e) => setDossierAText(e.target.value)}
                      rows={16}
                      spellCheck={false}
                      className="w-full p-3 text-[11px] font-mono bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-sky-300">
                      Expediente B (esquema certificado flexible en JSON)
                    </label>
                    <textarea
                      value={dossierBText}
                      onChange={(e) => setDossierBText(e.target.value)}
                      rows={16}
                      spellCheck={false}
                      className="w-full p-3 text-[11px] font-mono bg-slate-950 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
              </form>
            )}

            {/* TAB 4: CONSOLIDATED MASTER JSON */}
            {activeTab === 'master-json' && (
              <div className="space-y-4">
                <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2 text-white font-medium">
                      <FileJson2 className="w-4 h-4 text-emerald-400" />
                      JSON Maestro Consolidado ({auditState.counts.masterTotal} registros)
                    </div>
                    <div className="font-mono text-slate-400 break-all">
                      Merkle SHA-256: {auditState.merkleRootSha256}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard.writeText(
                          JSON.stringify(auditState.masterJson, null, 2)
                        );
                        setNoticeMsg('JSON Maestro copiado al portapapeles.');
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-md whitespace-nowrap"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Copiar JSON
                    </button>
                    <button
                      type="button"
                      onClick={handleExportMaster}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white rounded-md whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Descargar JSON
                    </button>
                  </div>
                </div>
                <pre className="p-4 text-[11px] font-mono text-slate-200 bg-slate-950 border border-slate-800 rounded-lg overflow-auto max-h-[520px]">
                  {JSON.stringify(auditState.masterJson, null, 2)}
                </pre>
              </div>
            )}

            {/* TAB 5: IMMUTABLE HASH-CHAINED LOG */}
            {activeTab === 'traceability' && (
              <div className="space-y-4">
                <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-white font-medium">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    Integridad de cadena SHA-256:{' '}
                    <span className={auditState.chainValid ? 'text-emerald-400' : 'text-rose-400'}>
                      {auditState.chainValid ? 'Verificada sin alteraciones' : 'Alteración detectada'}
                    </span>
                  </div>
                  <span className="font-mono text-slate-400 tabular-nums">
                    {auditState.immutableLog.length} bloques encadenados
                  </span>
                </div>

                <div className="overflow-x-auto border border-slate-800 rounded-lg">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900/80 text-slate-400">
                        <th className="py-2.5 px-4 font-medium">Seq</th>
                        <th className="py-2.5 px-4 font-medium">Acción</th>
                        <th className="py-2.5 px-4 font-medium">Resumen</th>
                        <th className="py-2.5 px-4 font-medium">Hash previo</th>
                        <th className="py-2.5 px-4 font-medium">Hash bloque</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {auditState.immutableLog.map((entry) => (
                        <tr key={entry.entryId} className="hover:bg-slate-900/40">
                          <td className="py-3 px-4 font-mono tabular-nums text-slate-400">
                            #{entry.seq}
                          </td>
                          <td className="py-3 px-4 font-mono text-white whitespace-nowrap">
                            {entry.action}
                          </td>
                          <td className="py-3 px-4 text-slate-300">{entry.summary}</td>
                          <td className="py-3 px-4 font-mono text-slate-500">
                            {entry.prevHash.slice(0, 12)}…
                          </td>
                          <td className="py-3 px-4 font-mono text-emerald-400">
                            {entry.entryHash.slice(0, 12)}…
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
