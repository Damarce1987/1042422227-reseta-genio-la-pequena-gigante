import React, { useState, useEffect, useCallback } from 'react';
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
  updateDoc,
  where
} from 'firebase/firestore';
import ReactMarkdown from 'react-markdown';
import {
  AlertTriangle,
  CheckCircle2,
  CloudUpload,
  Copy,
  Download,
  FileCheck2,
  LogIn,
  RefreshCw,
  Scale,
  Send,
  ShieldCheck,
  Trash2,
  Webhook
} from 'lucide-react';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType
} from '../lib/firebase';
import { safeJson } from './reynax/types';

type BridgeJurisdiction =
  | 'DIAN'
  | 'RUMCO'
  | 'ANM'
  | 'COPYRIGHT_IP'
  | 'GITBOOK_SSOT'
  | 'MIRROR_ECHO';

type BridgeCategory =
  | 'TAX_COMPLIANCE'
  | 'MINING_REGISTRY'
  | 'IP_COPYRIGHT'
  | 'WEBHOOK_SYNC'
  | 'AI_OPINION'
  | 'FEEDBACK_LOOP';

type BridgeRecordStatus = 'VERIFIED' | 'PENDING_REVIEW' | 'SYNCED' | 'ACTION_REQUIRED';

interface CloudGovernanceRecord {
  ownerId: string;
  workspaceId: string;
  recordId: string;
  jurisdiction: BridgeJurisdiction;
  title: string;
  category: BridgeCategory;
  status: BridgeRecordStatus;
  referenceCode: string;
  contentSha256: string;
  summary: string;
}

interface GitBookWebhookEvent {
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

interface IntellectualPropertyEntry {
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

interface MirrorEchoResult {
  echoHash: string;
  timestamp: string;
  detectedDomains: BridgeJurisdiction[];
  compliancePriority: 'ALTA' | 'MEDIA' | 'ESTANDAR';
  retentionPolicy: 'ZERO_RETENTION_VOLATILE';
  rawTextPersisted: false;
  recommendedAction: string;
}

interface GovernanceFeedbackItem {
  feedbackId: string;
  processArea: 'GITBOOK_SSOT' | 'DIAN' | 'RUMCO' | 'ANM' | 'COPYRIGHT_IP' | 'AI_AGENT';
  rating: number;
  note: string;
  submittedAt: string;
  digestSha256: string;
}

interface GovernanceBridgeState {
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
  roadmap: Array<{
    step: number;
    title: string;
    status: 'COMPLETADO' | 'ACTIVO' | 'CONFIGURABLE';
    verificationDetail: string;
  }>;
  metrics: {
    syncedGitBookEvents: number;
    protectedIpAssets: number;
    verifiedFeedbackEntries: number;
    ephemeralEchoesProcessed: number;
    liveRegulatoryProbesReachable: number;
  };
}

interface VerificationResult {
  entity: 'DIAN' | 'RUMCO' | 'ANM';
  checkedAt: string;
  valid: boolean;
  details: Record<string, unknown>;
  digestSha256: string;
}

type BridgeTab =
  | 'overview'
  | 'gitbook'
  | 'legal-agent'
  | 'ip-ledger'
  | 'mirror-feedback';

const TABS: Array<{ id: BridgeTab; label: string }> = [
  { id: 'overview', label: 'Resumen y Cumplimiento' },
  { id: 'gitbook', label: 'GitBook y Webhooks' },
  { id: 'legal-agent', label: 'Agente DIAN / RUMCO / ANM' },
  { id: 'ip-ledger', label: 'Propiedad Intelectual' },
  { id: 'mirror-feedback', label: 'Espejo y Feedback' }
];

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').replace(/-+/g, '-').slice(0, 96);
  return cleaned || `rec-${Date.now().toString(36)}`;
}

async function computeSha256Hex(text: string): Promise<string> {
  const buf = new TextEncoder().encode(text);
  const hash = await window.crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, '0')).join('');
}

const ASSET_TYPE_LABELS: Record<IntellectualPropertyEntry['assetType'], string> = {
  PATENTE_INDUSTRIAL: 'Patente Industrial',
  DERECHO_AUTOR_SOFTWARE: 'Derecho de Autor / Software',
  SECRETO_INDUSTRIAL: 'Secreto Industrial',
  PUBLICACION_FAIRMAT: 'Publicación Abierta FAIRmat'
};

export const LumiaGovernanceBridge: React.FC = () => {
  const [activeTab, setActiveTab] = useState<BridgeTab>('overview');
  const [bridgeState, setBridgeState] = useState<GovernanceBridgeState | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);

  // Firebase Auth & Cloud Firestore persistence
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [workspaceId, setWorkspaceId] = useState<string | null>(null);
  const [cloudRecords, setCloudRecords] = useState<CloudGovernanceRecord[]>([]);
  const [savedFilter, setSavedFilter] = useState<string>('ALL');

  // GitBook webhook dispatch form
  const [wbEventType, setWbEventType] = useState<string>('space.content.updated');
  const [wbPageTitle, setWbPageTitle] = useState<string>('Actualización Anexo Técnico DIAN / RUCOM');
  const [wbPagePath, setWbPagePath] = useState<string>('/normativa-colombia/anexo-dian-rucom');

  // Regulatory verifier & Gemini legal agent
  const [verifyEntity, setVerifyEntity] = useState<'DIAN' | 'RUMCO' | 'ANM'>('DIAN');
  const [nitInput, setNitInput] = useState<string>('900123456');
  const [cufeInput, setCufeInput] = useState<string>('');
  const [rumcoInput, setRumcoInput] = useState<string>('RUCOM-2026-0842');
  const [anmInput, setAnmInput] = useState<string>('HHG-08421');
  const [verifyResult, setVerifyResult] = useState<VerificationResult | null>(null);

  const [legalFocus, setLegalFocus] = useState<string>('DIAN / RUCOM / ANM');
  const [legalQuestion, setLegalQuestion] = useState<string>('');
  const [legalAnswer, setLegalAnswer] = useState<{
    answer: string;
    focus: string;
    answerSha256: string;
    answeredAt: string;
  } | null>(null);

  // IP registration form
  const [ipTitle, setIpTitle] = useState<string>('');
  const [ipType, setIpType] = useState<IntellectualPropertyEntry['assetType']>('DERECHO_AUTOR_SOFTWARE');
  const [ipJurisdiction, setIpJurisdiction] = useState<string>('DNDA Colombia / Convenio de Berna');
  const [ipRefCode, setIpRefCode] = useState<string>('');

  // Mirror Echo (Zero-Retention) & Feedback forms
  const [echoText, setEchoText] = useState<string>('');
  const [echoResult, setEchoResult] = useState<MirrorEchoResult | null>(null);
  const [fbArea, setFbArea] = useState<GovernanceFeedbackItem['processArea']>('DIAN');
  const [fbRating, setFbRating] = useState<number>(5);
  const [fbNote, setFbNote] = useState<string>('');

  const loadState = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/governance-bridge/state');
      const data = await safeJson<{ success: boolean; state: GovernanceBridgeState }>(res);
      setBridgeState(data.state);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'No se pudo conectar con el puente de gobernanza.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadState();
  }, [loadState]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (!user || !user.emailVerified) {
        setWorkspaceId(null);
        setCloudRecords([]);
        return;
      }
      try {
        const wsQuery = query(
          collection(db, 'reynax_workspaces'),
          where('ownerId', '==', user.uid),
          limit(1)
        );
        const snap = await getDocs(wsQuery);
        if (!snap.empty) {
          setWorkspaceId(snap.docs[0].id);
        } else {
          setWorkspaceId(null);
        }
      } catch {
        setWorkspaceId(null);
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!authReady || !firebaseUser || !firebaseUser.emailVerified || !workspaceId) {
      setCloudRecords([]);
      return;
    }
    const colPath = `reynax_workspaces/${workspaceId}/governance_records`;
    const q = query(
      collection(db, 'reynax_workspaces', workspaceId, 'governance_records'),
      where('ownerId', '==', firebaseUser.uid),
      limit(50)
    );
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const items: CloudGovernanceRecord[] = [];
        snapshot.forEach((d) => {
          items.push(d.data() as CloudGovernanceRecord);
        });
        setCloudRecords(items);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, colPath);
        } catch (wrapped) {
          setErrorMsg(
            wrapped instanceof Error ? wrapped.message : 'Error leyendo registros guardados en Firestore.'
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
        setErrorMsg(err instanceof Error ? err.message : 'Inicio de sesión con Google cancelado.');
        return null;
      }
    }
    if (!activeUser.emailVerified) {
      setErrorMsg('Tu cuenta Google debe tener correo verificado para guardar en Cloud Firestore.');
      return null;
    }
    if (workspaceId) {
      return { user: activeUser, wsId: workspaceId };
    }
    const existingSnap = await getDocs(
      query(collection(db, 'reynax_workspaces'), where('ownerId', '==', activeUser.uid), limit(1))
    );
    if (!existingSnap.empty) {
      const foundId = existingSnap.docs[0].id;
      setWorkspaceId(foundId);
      return { user: activeUser, wsId: foundId };
    }
    const newWsId = sanitizeId(`lumia-gov-${activeUser.uid.slice(0, 12)}`);
    const wsPath = `reynax_workspaces/${newWsId}`;
    try {
      await setDoc(doc(db, 'reynax_workspaces', newWsId), {
        ownerId: activeUser.uid,
        name: 'Lumia Governance & Compliance Bridge',
        kernelMode: 'VIRTUAL_MICROKERNEL_V4',
        frequencyHz: 432,
        filterSensitivity: 85,
        mirrorPrivacyActive: true,
        merkleRoot: `0x${(bridgeState?.merkleRootIpSha256 || '0'.repeat(64)).slice(0, 64)}`,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setWorkspaceId(newWsId);
      return { user: activeUser, wsId: newWsId };
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, wsPath);
      return null;
    }
  };

  const saveRecordToFirestore = async (payload: {
    recordId: string;
    jurisdiction: BridgeJurisdiction;
    title: string;
    category: BridgeCategory;
    status: BridgeRecordStatus;
    referenceCode: string;
    contentSha256: string;
    summary: string;
  }) => {
    setBusyAction(`save-${payload.recordId}`);
    setErrorMsg(null);
    setNoticeMsg(null);
    try {
      const ctx = await ensureWorkspace();
      if (!ctx) return;
      const safeRecId = sanitizeId(payload.recordId);
      const docPath = `reynax_workspaces/${ctx.wsId}/governance_records/${safeRecId}`;
      const digest = /^[a-fA-F0-9]{64}$/.test(payload.contentSha256)
        ? payload.contentSha256
        : await computeSha256Hex(`${payload.title}|${payload.referenceCode}`);

      await setDoc(doc(db, 'reynax_workspaces', ctx.wsId, 'governance_records', safeRecId), {
        ownerId: ctx.user.uid,
        workspaceId: ctx.wsId,
        recordId: safeRecId,
        jurisdiction: payload.jurisdiction,
        title: payload.title.slice(0, 160),
        category: payload.category,
        status: payload.status,
        referenceCode: payload.referenceCode.slice(0, 80) || safeRecId,
        contentSha256: digest,
        summary: payload.summary.slice(0, 600),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setNoticeMsg(`Registro "${payload.title.slice(0, 60)}" guardado en Cloud Firestore (${safeRecId}).`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No se pudo guardar el registro en Cloud Firestore.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleToggleRecordStatus = async (rec: CloudGovernanceRecord) => {
    if (!workspaceId) return;
    setBusyAction(`toggle-${rec.recordId}`);
    setErrorMsg(null);
    const nextStatus: BridgeRecordStatus = rec.status === 'VERIFIED' ? 'PENDING_REVIEW' : 'VERIFIED';
    const docPath = `reynax_workspaces/${workspaceId}/governance_records/${rec.recordId}`;
    try {
      await updateDoc(doc(db, 'reynax_workspaces', workspaceId, 'governance_records', rec.recordId), {
        status: nextStatus,
        summary: rec.summary.slice(0, 600),
        updatedAt: serverTimestamp()
      });
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, docPath);
      } catch (wrapped) {
        setErrorMsg(wrapped instanceof Error ? wrapped.message : 'Error actualizando estado.');
      }
    } finally {
      setBusyAction(null);
    }
  };

  const handleDeleteRecord = async (rec: CloudGovernanceRecord) => {
    if (!workspaceId) return;
    setBusyAction(`del-${rec.recordId}`);
    setErrorMsg(null);
    const docPath = `reynax_workspaces/${workspaceId}/governance_records/${rec.recordId}`;
    try {
      await deleteDoc(doc(db, 'reynax_workspaces', workspaceId, 'governance_records', rec.recordId));
      setNoticeMsg(`Registro ${rec.recordId} eliminado de Firestore.`);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, docPath);
      } catch (wrapped) {
        setErrorMsg(wrapped instanceof Error ? wrapped.message : 'Error eliminando registro.');
      }
    } finally {
      setBusyAction(null);
    }
  };

  const handleSendGitBookWebhook = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyAction('webhook');
    setErrorMsg(null);
    setNoticeMsg(null);
    try {
      const res = await fetch('/api/governance-bridge/gitbook-webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: wbEventType,
          spaceId: 'lumia-ssot-normativo',
          pageTitle: wbPageTitle,
          pagePath: wbPagePath
        })
      });
      const data = await safeJson<{
        success: boolean;
        event: GitBookWebhookEvent;
        state: GovernanceBridgeState;
      }>(res);
      setBridgeState(data.state);
      setNoticeMsg(`Evento GitBook ${data.event.eventId} sincronizado con digest ${data.event.payloadSha256.slice(0, 14)}...`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error procesando webhook GitBook.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleVerifyEntity = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyAction('verify-entity');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/governance-bridge/verify-entity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          entity: verifyEntity,
          nit: nitInput,
          cufe: cufeInput || undefined,
          rumcoCode: rumcoInput,
          anmTitleCode: anmInput
        })
      });
      const data = await safeJson<{ success: boolean; verification: VerificationResult }>(res);
      setVerifyResult(data.verification);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error verificando identificador.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleAskLegalAgent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!legalQuestion.trim()) return;
    setBusyAction('legal-agent');
    setErrorMsg(null);
    setLegalAnswer(null);
    try {
      const res = await fetch('/api/governance-bridge/ask-legal-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: legalQuestion, focus: legalFocus })
      });
      const data = await safeJson<{
        success: boolean;
        answer: string;
        focus: string;
        answerSha256: string;
        answeredAt: string;
      }>(res);
      setLegalAnswer({
        answer: data.answer,
        focus: data.focus,
        answerSha256: data.answerSha256,
        answeredAt: data.answeredAt
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error consultando al agente normativo.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleRegisterIp = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyAction('register-ip');
    setErrorMsg(null);
    setNoticeMsg(null);
    try {
      const res = await fetch('/api/governance-bridge/register-ip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: ipTitle,
          assetType: ipType,
          jurisdiction: ipJurisdiction,
          referenceCode: ipRefCode || undefined,
          authorHandle: firebaseUser?.email || 'titular-verificado'
        })
      });
      const data = await safeJson<{
        success: boolean;
        entry: IntellectualPropertyEntry;
        state: GovernanceBridgeState;
      }>(res);
      setBridgeState(data.state);
      setIpTitle('');
      setIpRefCode('');
      setNoticeMsg(`Activo IP "${data.entry.title}" registrado con hash ${data.entry.sha256Digest.slice(0, 14)}...`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error registrando activo de propiedad intelectual.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleReflectEcho = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyAction('mirror-echo');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/governance-bridge/mirror-echo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ thoughtText: echoText })
      });
      const data = await safeJson<{
        success: boolean;
        echo: MirrorEchoResult;
        state: GovernanceBridgeState;
      }>(res);
      setEchoResult(data.echo);
      setBridgeState(data.state);
      setEchoText(''); // Clear raw thought immediately from client memory
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error reflejando eco en memoria volátil.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyAction('feedback');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/governance-bridge/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ processArea: fbArea, rating: fbRating, note: fbNote })
      });
      const data = await safeJson<{
        success: boolean;
        item: GovernanceFeedbackItem;
        state: GovernanceBridgeState;
      }>(res);
      setBridgeState(data.state);
      setFbNote('');
      setNoticeMsg(`Feedback ${data.item.feedbackId} registrado en el ciclo de validación.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error enviando validación operativa.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleExportDossier = async () => {
    setBusyAction('export');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/governance-bridge/export');
      const data = await safeJson<{ success: boolean; dossier: Record<string, unknown> }>(res);
      const blob = new Blob([JSON.stringify({ ...data.dossier, cloudRecords }, null, 2)], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'LUMIA-GOVERNANCE-BRIDGE-DOSSIER.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setNoticeMsg('Dossier de gobernanza y cumplimiento exportado con firma SHA-256.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error exportando dossier.');
    } finally {
      setBusyAction(null);
    }
  };

  const filteredCloudRecords = cloudRecords.filter((rec) =>
    savedFilter === 'ALL' ? true : rec.jurisdiction === savedFilter
  );

  const fullWebhookUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${bridgeState?.webhookEndpointPath || '/api/governance-bridge/gitbook-webhook'}`
      : '/api/governance-bridge/gitbook-webhook';

  return (
    <section className="w-full bg-slate-950 border border-slate-800 rounded-xl text-slate-100 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-slate-800 bg-slate-900/60 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span>Lumia Governance Bridge</span>
            <span aria-hidden="true">·</span>
            <span>DIAN, RUMCO y ANM</span>
            <span aria-hidden="true">·</span>
            <span>Cloud Firestore</span>
            {firebaseUser && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-400">{firebaseUser.email}</span>
              </>
            )}
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
            Puente Autónomo de Gobernanza, Cumplimiento y Propiedad Intelectual
          </h2>
          <p className="text-sm text-slate-400 max-w-3xl">
            Sincronización GitBook mediante Webhooks, agente normativo colombiano en servidor, registro SHA-256 de derechos de autor y guardado persistente en Firestore.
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
              Conectar Google / Firestore
            </button>
          ) : (
            <button
              type="button"
              onClick={() =>
                saveRecordToFirestore({
                  recordId: `snapshot-${(bridgeState?.stateSha256 || '').slice(0, 12) || Date.now()}`,
                  jurisdiction: 'GITBOOK_SSOT',
                  title: 'Corte General de Cumplimiento — Lumia Governance Bridge',
                  category: 'WEBHOOK_SYNC',
                  status: 'SYNCED',
                  referenceCode: `SSOT-${new Date().toISOString().slice(0, 10)}`,
                  contentSha256: bridgeState?.stateSha256 || '',
                  summary: `Merkle IP ${(bridgeState?.merkleRootIpSha256 || '').slice(0, 16)} · ${bridgeState?.metrics.syncedGitBookEvents ?? 0} webhooks · ${bridgeState?.metrics.protectedIpAssets ?? 0} activos IP.`
                })
              }
              disabled={!bridgeState || busyAction !== null}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-emerald-600/50 bg-emerald-600/15 hover:bg-emerald-600/25 text-emerald-300 rounded-lg whitespace-nowrap shrink-0 transition-colors disabled:opacity-50"
            >
              <CloudUpload className="w-3.5 h-3.5" />
              Guardar Corte en Firestore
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
            onClick={handleExportDossier}
            disabled={!bridgeState || busyAction !== null}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-lg whitespace-nowrap shrink-0 transition-colors disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            Exportar Dossier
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

      {/* KPI Row */}
      {bridgeState && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 px-6 pt-5">
          <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg">
            <div className="text-xs text-slate-400">Eventos GitBook SSOT</div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl font-semibold font-mono tabular-nums text-white">
                {bridgeState.metrics.syncedGitBookEvents}
              </span>
              <span className="text-xs text-slate-400">
                {bridgeState.webhookSecretConfigured ? 'HMAC activo' : 'Digest SHA-256'}
              </span>
            </div>
          </div>

          <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg">
            <div className="text-xs text-slate-400">Portales Estatales Alcanzables</div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl font-semibold font-mono tabular-nums text-white">
                {bridgeState.metrics.liveRegulatoryProbesReachable} / {bridgeState.entityProbes.length}
              </span>
              <span className="text-xs text-emerald-400">DIAN y ANM</span>
            </div>
          </div>

          <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg">
            <div className="text-xs text-slate-400">Activos de Propiedad Intelectual</div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl font-semibold font-mono tabular-nums text-white">
                {bridgeState.metrics.protectedIpAssets}
              </span>
              <span className="text-xs font-mono text-slate-400">
                {bridgeState.merkleRootIpSha256.slice(0, 10)}…
              </span>
            </div>
          </div>

          <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg">
            <div className="text-xs text-slate-400">Registros Guardados (Firestore)</div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl font-semibold font-mono tabular-nums text-white">
                {cloudRecords.length}
              </span>
              <span className="text-xs text-slate-400 tabular-nums">
                {bridgeState.metrics.ephemeralEchoesProcessed} ecos efímeros
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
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
        {loading && !bridgeState ? (
          <div className="py-12 text-center text-sm text-slate-400">
            Consultando entidades normativas, libro IP y eventos GitBook…
          </div>
        ) : !bridgeState ? (
          <div className="py-12 text-center text-sm text-rose-300">
            No se pudo cargar el estado del puente. Pulsa Actualizar para reintentar.
          </div>
        ) : (
          <>
            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Live Entity Probes */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-white">
                    Conectividad en vivo con entidades gubernamentales
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {bridgeState.entityProbes.map((probe) => (
                      <div
                        key={probe.entityId}
                        className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-white">{probe.name}</span>
                          <span
                            className={`text-xs font-medium ${
                              probe.reachable ? 'text-emerald-400' : 'text-amber-400'
                            }`}
                          >
                            {probe.reachable ? `En línea (${probe.latencyMs} ms)` : 'Sin respuesta directa'}
                          </span>
                        </div>
                        <div className="text-xs text-slate-400">
                          {probe.jurisdiction} · HTTP {probe.httpStatus ?? 'N/D'}
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {probe.credentialNote}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Roadmap 5 steps */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-white">
                    Hoja de ruta operativa del puente
                  </h3>
                  <div className="overflow-x-auto border border-slate-800 rounded-lg">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-800 bg-slate-900/80 text-slate-400">
                          <th className="py-2.5 px-4 font-medium">Fase</th>
                          <th className="py-2.5 px-4 font-medium">Hito</th>
                          <th className="py-2.5 px-4 font-medium">Estado</th>
                          <th className="py-2.5 px-4 font-medium">Verificación actual</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/80">
                        {bridgeState.roadmap.map((r) => (
                          <tr key={r.step} className="hover:bg-slate-900/40">
                            <td className="py-3 px-4 font-mono tabular-nums text-slate-400">
                              0{r.step}
                            </td>
                            <td className="py-3 px-4 text-slate-100 font-medium">{r.title}</td>
                            <td className="py-3 px-4">
                              <span
                                className={
                                  r.status === 'COMPLETADO'
                                    ? 'text-emerald-400 font-medium'
                                    : r.status === 'ACTIVO'
                                      ? 'text-sky-400 font-medium'
                                      : 'text-amber-400 font-medium'
                                }
                              >
                                {r.status === 'COMPLETADO'
                                  ? 'Completado'
                                  : r.status === 'ACTIVO'
                                    ? 'Activo'
                                    : 'Configurable'}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-slate-400">{r.verificationDetail}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Saved Firestore Records */}
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white">
                      Registros persistidos en Cloud Firestore ({filteredCloudRecords.length})
                    </h3>
                    <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-lg border border-slate-800 overflow-x-auto">
                      {(['ALL', 'DIAN', 'RUMCO', 'ANM', 'COPYRIGHT_IP', 'GITBOOK_SSOT'] as const).map(
                        (f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => setSavedFilter(f)}
                            className={`px-2.5 py-1 text-xs rounded-md whitespace-nowrap shrink-0 transition-colors ${
                              savedFilter === f
                                ? 'bg-slate-800 text-white font-medium'
                                : 'text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {f === 'ALL' ? 'Todos' : f}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  {!firebaseUser ? (
                    <div className="p-6 border border-slate-800 bg-slate-900/30 rounded-lg text-center space-y-3">
                      <p className="text-sm text-slate-400">
                        Inicia sesión con Google para guardar y consultar tus registros normativos en la base de datos de Cloud Firestore.
                      </p>
                      <button
                        type="button"
                        onClick={async () => {
                          setErrorMsg(null);
                          await ensureWorkspace();
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors"
                      >
                        <LogIn className="w-3.5 h-3.5" />
                        Iniciar sesión y habilitar guardado
                      </button>
                    </div>
                  ) : filteredCloudRecords.length === 0 ? (
                    <div className="p-6 border border-slate-800 bg-slate-900/30 rounded-lg text-center text-xs text-slate-400">
                      Aún no hay registros guardados para este filtro. Usa el botón “Guardar en Firestore” en cualquier verificación, activo IP, consulta o corte.
                    </div>
                  ) : (
                    <div className="overflow-x-auto border border-slate-800 rounded-lg">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-800 bg-slate-900/80 text-slate-400">
                            <th className="py-2.5 px-4 font-medium">Jurisdicción</th>
                            <th className="py-2.5 px-4 font-medium">Título</th>
                            <th className="py-2.5 px-4 font-medium">Referencia</th>
                            <th className="py-2.5 px-4 font-medium">Hash SHA-256</th>
                            <th className="py-2.5 px-4 font-medium">Estado</th>
                            <th className="py-2.5 px-4 font-medium text-right">Acciones</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/80">
                          {filteredCloudRecords.map((rec) => (
                            <tr key={rec.recordId} className="hover:bg-slate-900/40">
                              <td className="py-3 px-4 font-mono text-slate-300">{rec.jurisdiction}</td>
                              <td className="py-3 px-4 text-white font-medium">{rec.title}</td>
                              <td className="py-3 px-4 font-mono text-slate-400">{rec.referenceCode}</td>
                              <td className="py-3 px-4 font-mono text-slate-400">
                                {rec.contentSha256.slice(0, 14)}…
                              </td>
                              <td className="py-3 px-4">
                                <button
                                  type="button"
                                  onClick={() => handleToggleRecordStatus(rec)}
                                  disabled={busyAction !== null}
                                  className={`text-xs font-medium underline-offset-2 hover:underline ${
                                    rec.status === 'VERIFIED'
                                      ? 'text-emerald-400'
                                      : rec.status === 'SYNCED'
                                        ? 'text-sky-400'
                                        : 'text-amber-400'
                                  }`}
                                >
                                  {rec.status}
                                </button>
                              </td>
                              <td className="py-3 px-4 text-right">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteRecord(rec)}
                                  disabled={busyAction !== null}
                                  aria-label="Eliminar registro"
                                  className="inline-flex items-center p-1.5 text-slate-400 hover:text-rose-400 transition-colors"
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

            {/* TAB 2: GITBOOK SSOT & WEBHOOKS */}
            {activeTab === 'gitbook' && (
              <div className="space-y-6">
                <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-medium text-white">
                      <Webhook className="w-4 h-4 text-emerald-400" />
                      Endpoint Receptor de Webhooks GitBook
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard.writeText(fullWebhookUrl);
                        setNoticeMsg('URL de Webhook copiada al portapapeles.');
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-md whitespace-nowrap shrink-0"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Copiar URL
                    </button>
                  </div>
                  <div className="text-xs font-mono text-emerald-300 break-all">{fullWebhookUrl}</div>
                  <p className="text-xs text-slate-400">
                    Envía eventos <code className="text-slate-200">space.content.updated</code> en JSON. Si defines <code className="text-slate-200">GITBOOK_WEBHOOK_SECRET</code> en el entorno del servidor, se exige firma <code className="text-slate-200">x-gitbook-signature</code> HMAC-SHA256.
                  </p>
                </div>

                <form
                  onSubmit={handleSendGitBookWebhook}
                  className="grid grid-cols-1 md:grid-cols-4 gap-3 p-4 border border-slate-800 bg-slate-900/30 rounded-lg"
                >
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Tipo de evento</label>
                    <input
                      type="text"
                      value={wbEventType}
                      onChange={(e) => setWbEventType(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-mono bg-slate-950 border border-slate-700 rounded-md text-slate-100 focus:outline-none focus:border-emerald-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Título de página SSOT</label>
                    <input
                      type="text"
                      value={wbPageTitle}
                      onChange={(e) => setWbPageTitle(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-md text-slate-100 focus:outline-none focus:border-emerald-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Ruta en GitBook</label>
                    <input
                      type="text"
                      value={wbPagePath}
                      onChange={(e) => setWbPagePath(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-mono bg-slate-950 border border-slate-700 rounded-md text-slate-100 focus:outline-none focus:border-emerald-500"
                      required
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      type="submit"
                      disabled={busyAction !== null}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white rounded-md whitespace-nowrap transition-colors disabled:opacity-50"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Enviar evento Webhook
                    </button>
                  </div>
                </form>

                <div className="overflow-x-auto border border-slate-800 rounded-lg">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900/80 text-slate-400">
                        <th className="py-2.5 px-4 font-medium">ID</th>
                        <th className="py-2.5 px-4 font-medium">Página</th>
                        <th className="py-2.5 px-4 font-medium">Evento</th>
                        <th className="py-2.5 px-4 font-medium">Modo Firma</th>
                        <th className="py-2.5 px-4 font-medium">SHA-256</th>
                        <th className="py-2.5 px-4 font-medium text-right">Firestore</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {bridgeState.webhookEvents.map((ev) => (
                        <tr key={ev.eventId} className="hover:bg-slate-900/40">
                          <td className="py-3 px-4 font-mono text-slate-400">{ev.eventId}</td>
                          <td className="py-3 px-4">
                            <div className="text-white font-medium">{ev.pageTitle}</div>
                            <div className="text-slate-500 font-mono text-[11px]">{ev.pagePath}</div>
                          </td>
                          <td className="py-3 px-4 font-mono text-slate-300">{ev.eventType}</td>
                          <td className="py-3 px-4 text-slate-400">{ev.signatureMode}</td>
                          <td className="py-3 px-4 font-mono text-slate-400">
                            {ev.payloadSha256.slice(0, 14)}…
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              type="button"
                              onClick={() =>
                                saveRecordToFirestore({
                                  recordId: `gbk-${ev.eventId}`,
                                  jurisdiction: 'GITBOOK_SSOT',
                                  title: ev.pageTitle,
                                  category: 'WEBHOOK_SYNC',
                                  status: 'SYNCED',
                                  referenceCode: ev.eventId,
                                  contentSha256: ev.payloadSha256,
                                  summary: `Evento ${ev.eventType} en ${ev.pagePath} (${ev.signatureMode}).`
                                })
                              }
                              disabled={busyAction !== null}
                              className="text-xs text-emerald-400 hover:underline whitespace-nowrap"
                            >
                              Guardar
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 3: DIAN / RUMCO / ANM VERIFIER & AI AGENT */}
            {activeTab === 'legal-agent' && (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* Deterministic Identifier Validator */}
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-white">
                    Validador determinista DIAN, RUMCO y ANM
                  </h3>
                  <form
                    onSubmit={handleVerifyEntity}
                    className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg space-y-4"
                  >
                    <div className="flex gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
                      {(['DIAN', 'RUMCO', 'ANM'] as const).map((ent) => (
                        <button
                          key={ent}
                          type="button"
                          onClick={() => setVerifyEntity(ent)}
                          className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${
                            verifyEntity === ent
                              ? 'bg-slate-800 text-white'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {ent}
                        </button>
                      ))}
                    </div>

                    {verifyEntity === 'DIAN' && (
                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs text-slate-400 mb-1">
                            NIT colombiano (cálculo Módulo-11)
                          </label>
                          <input
                            type="text"
                            value={nitInput}
                            onChange={(e) => setNitInput(e.target.value)}
                            placeholder="Ej. 900123456-8"
                            className="w-full px-3 py-2 text-xs font-mono bg-slate-950 border border-slate-700 rounded-md text-slate-100 focus:outline-none focus:border-emerald-500"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-slate-400 mb-1">
                            CUFE de factura electrónica (opcional, 96 hex)
                          </label>
                          <input
                            type="text"
                            value={cufeInput}
                            onChange={(e) => setCufeInput(e.target.value)}
                            placeholder="Opcional"
                            className="w-full px-3 py-2 text-xs font-mono bg-slate-950 border border-slate-700 rounded-md text-slate-100 focus:outline-none focus:border-emerald-500"
                          />
                        </div>
                      </div>
                    )}

                    {verifyEntity === 'RUMCO' && (
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">
                          Código de registro RUCOM / RUMCO
                        </label>
                        <input
                          type="text"
                          value={rumcoInput}
                          onChange={(e) => setRumcoInput(e.target.value)}
                          className="w-full px-3 py-2 text-xs font-mono bg-slate-950 border border-slate-700 rounded-md text-slate-100 focus:outline-none focus:border-emerald-500"
                          required
                        />
                      </div>
                    )}

                    {verifyEntity === 'ANM' && (
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">
                          Código de expediente o título AnnA Minería
                        </label>
                        <input
                          type="text"
                          value={anmInput}
                          onChange={(e) => setAnmInput(e.target.value)}
                          className="w-full px-3 py-2 text-xs font-mono bg-slate-950 border border-slate-700 rounded-md text-slate-100 focus:outline-none focus:border-emerald-500"
                          required
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={busyAction !== null}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-slate-100 hover:bg-white text-slate-950 rounded-md transition-colors disabled:opacity-50"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verificar estructura
                    </button>
                  </form>

                  {verifyResult && (
                    <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-white">
                          Resultado {verifyResult.entity}
                        </span>
                        <span
                          className={`text-xs font-medium ${
                            verifyResult.valid ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {verifyResult.valid ? 'Estructura válida' : 'Revisar formato'}
                        </span>
                      </div>
                      <pre className="text-[11px] font-mono text-slate-300 bg-slate-950 p-3 rounded-md overflow-x-auto border border-slate-800">
                        {JSON.stringify(verifyResult.details, null, 2)}
                      </pre>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono text-slate-500 truncate">
                          SHA-256: {verifyResult.digestSha256.slice(0, 20)}…
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            saveRecordToFirestore({
                              recordId: `ver-${verifyResult.entity.toLowerCase()}-${verifyResult.digestSha256.slice(0, 10)}`,
                              jurisdiction: verifyResult.entity,
                              title: `Verificación ${verifyResult.entity} (${verifyResult.valid ? 'Válida' : 'Con observaciones'})`,
                              category: verifyResult.entity === 'DIAN' ? 'TAX_COMPLIANCE' : 'MINING_REGISTRY',
                              status: verifyResult.valid ? 'VERIFIED' : 'ACTION_REQUIRED',
                              referenceCode:
                                verifyResult.entity === 'DIAN'
                                  ? nitInput
                                  : verifyResult.entity === 'RUMCO'
                                    ? rumcoInput
                                    : anmInput,
                              contentSha256: verifyResult.digestSha256,
                              summary: JSON.stringify(verifyResult.details).slice(0, 550)
                            })
                          }
                          disabled={busyAction !== null}
                          className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:underline whitespace-nowrap shrink-0"
                        >
                          <CloudUpload className="w-3.5 h-3.5" />
                          Guardar en Firestore
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Real Server-Side AI Legal Specialist */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white">
                      Agente IA normativo (DIAN, RUMCO, ANM y PI)
                    </h3>
                    <span className="text-xs text-slate-400">
                      {bridgeState.aiLegalAgentConfigured ? 'Disponible en servidor' : 'Requiere clave API'}
                    </span>
                  </div>
                  <form
                    onSubmit={handleAskLegalAgent}
                    className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg space-y-3"
                  >
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Enfoque jurídico</label>
                      <select
                        value={legalFocus}
                        onChange={(e) => setLegalFocus(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-md text-slate-100 focus:outline-none focus:border-emerald-500"
                      >
                        <option value="DIAN / RUCOM / ANM">DIAN / RUCOM / ANM integral</option>
                        <option value="DIAN Tributación Minera y Facturación Electrónica">
                          DIAN facturación electrónica y tributación
                        </option>
                        <option value="RUCOM Comercialización y Regalías ANM">
                          RUCOM comercialización y regalías ANM
                        </option>
                        <option value="DNDA Derechos de Autor y SIC Propiedad Industrial">
                          DNDA derechos de autor y SIC propiedad industrial
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Consulta normativa</label>
                      <textarea
                        value={legalQuestion}
                        onChange={(e) => setLegalQuestion(e.target.value)}
                        rows={4}
                        placeholder="Ej. ¿Qué soportes documentales exige la ANM y el RUCOM para exportar mineral trazado con facturación electrónica DIAN?"
                        className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-md text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={busyAction !== null || !legalQuestion.trim()}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white rounded-md transition-colors disabled:opacity-50"
                    >
                      <Scale className="w-3.5 h-3.5" />
                      {busyAction === 'legal-agent' ? 'Consultando agente…' : 'Consultar normativa'}
                    </button>
                  </form>

                  {legalAnswer && (
                    <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                        <span>Concepto orientativo · {legalAnswer.focus}</span>
                        <button
                          type="button"
                          onClick={() =>
                            saveRecordToFirestore({
                              recordId: `ai-${legalAnswer.answerSha256.slice(0, 12)}`,
                              jurisdiction: legalFocus.includes('DNDA')
                                ? 'COPYRIGHT_IP'
                                : legalFocus.includes('RUCOM')
                                  ? 'RUMCO'
                                  : 'DIAN',
                              title: `Concepto IA: ${legalAnswer.focus.slice(0, 80)}`,
                              category: 'AI_OPINION',
                              status: 'PENDING_REVIEW',
                              referenceCode: `IA-${new Date().toISOString().slice(0, 10)}`,
                              contentSha256: legalAnswer.answerSha256,
                              summary: legalAnswer.answer.replace(/\s+/g, ' ').slice(0, 560)
                            })
                          }
                          disabled={busyAction !== null}
                          className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:underline whitespace-nowrap shrink-0"
                        >
                          <CloudUpload className="w-3.5 h-3.5" />
                          Guardar dictamen
                        </button>
                      </div>
                      <div className="prose prose-invert prose-xs max-w-none text-xs leading-relaxed text-slate-200">
                        <ReactMarkdown>{legalAnswer.answer}</ReactMarkdown>
                      </div>
                      <div className="text-[11px] font-mono text-slate-500">
                        Digest SHA-256: {legalAnswer.answerSha256.slice(0, 24)}…
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 4: IP & COPYRIGHT TRACEABILITY */}
            {activeTab === 'ip-ledger' && (
              <div className="space-y-6">
                <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <FileCheck2 className="w-4 h-4 text-emerald-400" />
                    <span>Raíz Merkle de Propiedad Intelectual y Derechos de Autor:</span>
                  </div>
                  <span className="text-xs font-mono text-emerald-300 break-all">
                    {bridgeState.merkleRootIpSha256}
                  </span>
                </div>

                <form
                  onSubmit={handleRegisterIp}
                  className="grid grid-cols-1 md:grid-cols-5 gap-3 p-4 border border-slate-800 bg-slate-900/30 rounded-lg"
                >
                  <div className="md:col-span-2">
                    <label className="block text-xs text-slate-400 mb-1">Título del activo / obra</label>
                    <input
                      type="text"
                      value={ipTitle}
                      onChange={(e) => setIpTitle(e.target.value)}
                      placeholder="Ej. Motor de trazabilidad mineral v1"
                      className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-md text-slate-100 focus:outline-none focus:border-emerald-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Clasificación</label>
                    <select
                      value={ipType}
                      onChange={(e) =>
                        setIpType(e.target.value as IntellectualPropertyEntry['assetType'])
                      }
                      className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-md text-slate-100 focus:outline-none focus:border-emerald-500"
                    >
                      <option value="DERECHO_AUTOR_SOFTWARE">Derecho de Autor / Software</option>
                      <option value="PATENTE_INDUSTRIAL">Patente Industrial</option>
                      <option value="SECRETO_INDUSTRIAL">Secreto Industrial</option>
                      <option value="PUBLICACION_FAIRMAT">Publicación FAIRmat</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Referencia / Radicado</label>
                    <input
                      type="text"
                      value={ipRefCode}
                      onChange={(e) => setIpRefCode(e.target.value)}
                      placeholder="Opcional"
                      className="w-full px-3 py-2 text-xs font-mono bg-slate-950 border border-slate-700 rounded-md text-slate-100 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      type="submit"
                      disabled={busyAction !== null || !ipTitle.trim()}
                      className="w-full px-4 py-2 text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white rounded-md whitespace-nowrap transition-colors disabled:opacity-50"
                    >
                      Registrar SHA-256
                    </button>
                  </div>
                </form>

                <div className="overflow-x-auto border border-slate-800 rounded-lg">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900/80 text-slate-400">
                        <th className="py-2.5 px-4 font-medium">ID</th>
                        <th className="py-2.5 px-4 font-medium">Activo protegido</th>
                        <th className="py-2.5 px-4 font-medium">Tipo</th>
                        <th className="py-2.5 px-4 font-medium">Jurisdicción</th>
                        <th className="py-2.5 px-4 font-medium">SHA-256</th>
                        <th className="py-2.5 px-4 font-medium text-right">Firestore</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {bridgeState.ipLedger.map((item) => (
                        <tr key={item.ipId} className="hover:bg-slate-900/40">
                          <td className="py-3 px-4 font-mono text-slate-400">{item.ipId}</td>
                          <td className="py-3 px-4">
                            <div className="text-white font-medium">{item.title}</div>
                            <div className="text-slate-500 font-mono text-[11px]">
                              {item.referenceCode}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-slate-300">
                            {ASSET_TYPE_LABELS[item.assetType]}
                          </td>
                          <td className="py-3 px-4 text-slate-400">{item.jurisdiction}</td>
                          <td className="py-3 px-4 font-mono text-slate-400">
                            {item.sha256Digest.slice(0, 14)}…
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              type="button"
                              onClick={() =>
                                saveRecordToFirestore({
                                  recordId: `ip-${item.ipId}`,
                                  jurisdiction: 'COPYRIGHT_IP',
                                  title: item.title,
                                  category: 'IP_COPYRIGHT',
                                  status: item.status,
                                  referenceCode: item.referenceCode,
                                  contentSha256: item.sha256Digest,
                                  summary: `${ASSET_TYPE_LABELS[item.assetType]} · ${item.jurisdiction} · Titular: ${item.authorHandle}`
                                })
                              }
                              disabled={busyAction !== null}
                              className="text-xs text-emerald-400 hover:underline whitespace-nowrap"
                            >
                              Guardar
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 5: ZERO-RETENTION MIRROR ECHO & FEEDBACK */}
            {activeTab === 'mirror-feedback' && (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-white">
                      Espejo de pensamiento (Zero-Retention)
                    </h3>
                    <p className="text-xs text-slate-400">
                      Clasifica la intención normativa en memoria volátil y genera únicamente su huella SHA-256. El texto original no se almacena ni se envía a logs.
                    </p>
                  </div>
                  <form
                    onSubmit={handleReflectEcho}
                    className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg space-y-3"
                  >
                    <textarea
                      value={echoText}
                      onChange={(e) => setEchoText(e.target.value)}
                      rows={4}
                      placeholder="Escribe una directriz o borrador para clasificar sin persistir el texto original..."
                      className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-md text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                      required
                    />
                    <button
                      type="submit"
                      disabled={busyAction !== null || !echoText.trim()}
                      className="w-full px-4 py-2 text-xs font-medium bg-slate-100 hover:bg-white text-slate-950 rounded-md transition-colors disabled:opacity-50"
                    >
                      Procesar eco y descartar texto
                    </button>
                  </form>

                  {echoResult && (
                    <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg space-y-2.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium">
                          Prioridad {echoResult.compliancePriority}
                        </span>
                        <span className="text-emerald-400">Texto original descartado</span>
                      </div>
                      <div className="text-slate-400">
                        Dominios detectados: {echoResult.detectedDomains.join(', ')}
                      </div>
                      <p className="text-slate-300">{echoResult.recommendedAction}</p>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
                        <span className="font-mono text-[11px] text-slate-500 truncate">
                          {echoResult.echoHash.slice(0, 22)}…
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            saveRecordToFirestore({
                              recordId: `echo-${echoResult.echoHash.slice(0, 12)}`,
                              jurisdiction: 'MIRROR_ECHO',
                              title: `Eco anonimizado (${echoResult.detectedDomains.join('/')})`,
                              category: 'FEEDBACK_LOOP',
                              status: 'SYNCED',
                              referenceCode: `ECHO-${echoResult.echoHash.slice(0, 8).toUpperCase()}`,
                              contentSha256: echoResult.echoHash,
                              summary: `Prioridad ${echoResult.compliancePriority} · ${echoResult.recommendedAction} (Zero-Retention).`
                            })
                          }
                          disabled={busyAction !== null}
                          className="text-emerald-400 hover:underline whitespace-nowrap"
                        >
                          Guardar solo hash
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-white">
                      Ciclo de feedback y validación operativa
                    </h3>
                    <p className="text-xs text-slate-400">
                      Registra hallazgos de revisión para cerrar el paso 5 de validación continua.
                    </p>
                  </div>
                  <form
                    onSubmit={handleSubmitFeedback}
                    className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg space-y-3"
                  >
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Área de proceso</label>
                        <select
                          value={fbArea}
                          onChange={(e) =>
                            setFbArea(e.target.value as GovernanceFeedbackItem['processArea'])
                          }
                          className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-md text-slate-100"
                        >
                          <option value="GITBOOK_SSOT">GitBook SSOT</option>
                          <option value="DIAN">DIAN</option>
                          <option value="RUMCO">RUMCO</option>
                          <option value="ANM">ANM</option>
                          <option value="COPYRIGHT_IP">Propiedad Intelectual</option>
                          <option value="AI_AGENT">Agente IA</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">
                          Calificación ({fbRating}/5)
                        </label>
                        <input
                          type="range"
                          min={1}
                          max={5}
                          value={fbRating}
                          onChange={(e) => setFbRating(Number(e.target.value))}
                          className="w-full mt-2 accent-emerald-500"
                        />
                      </div>
                    </div>
                    <textarea
                      value={fbNote}
                      onChange={(e) => setFbNote(e.target.value)}
                      rows={2}
                      placeholder="Observación breve de validación o ajuste requerido..."
                      className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-700 rounded-md text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                      required
                    />
                    <button
                      type="submit"
                      disabled={busyAction !== null || !fbNote.trim()}
                      className="w-full px-4 py-2 text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white rounded-md transition-colors disabled:opacity-50"
                    >
                      Registrar validación
                    </button>
                  </form>

                  {bridgeState.feedbackLog.length > 0 && (
                    <div className="divide-y divide-slate-800 border border-slate-800 rounded-lg overflow-hidden">
                      {bridgeState.feedbackLog.map((f) => (
                        <div key={f.feedbackId} className="p-3 bg-slate-900/30 text-xs space-y-1">
                          <div className="flex items-center justify-between text-slate-300">
                            <span className="font-medium">
                              {f.processArea} · {f.rating}/5
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                saveRecordToFirestore({
                                  recordId: `fdb-${f.feedbackId}`,
                                  jurisdiction:
                                    f.processArea === 'AI_AGENT' ? 'MIRROR_ECHO' : f.processArea,
                                  title: `Validación operativa ${f.processArea} (${f.rating}/5)`,
                                  category: 'FEEDBACK_LOOP',
                                  status: 'VERIFIED',
                                  referenceCode: f.feedbackId,
                                  contentSha256: f.digestSha256,
                                  summary: f.note
                                })
                              }
                              className="text-emerald-400 hover:underline"
                            >
                              Guardar
                            </button>
                          </div>
                          <p className="text-slate-400">{f.note}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
