import React, { useState, useEffect, useCallback } from 'react';
import type { User } from 'firebase/auth';
import {
  collection,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch
} from 'firebase/firestore';
import {
  AlertTriangle,
  CheckCircle2,
  CloudUpload,
  FileKey2,
  Lock,
  LogIn,
  ShieldCheck
} from 'lucide-react';
import {
  db,
  handleFirestoreError,
  OperationType,
  REYNAX_BLUEPRINT_LIMITS
} from '../../lib/firebase';
import { cn } from '../../lib/utils';
import { safeJson, type ReynaxSystemAuditReport, type TradeSecretControlRule } from './types';

interface CloudTradeSecretPolicy {
  ownerId: string;
  workspaceId: string;
  policyId: string;
  title: string;
  classification: TradeSecretControlRule['classification'];
  protectionLayer: TradeSecretControlRule['protectionLayer'];
  enforced: boolean;
  ndaRequired: boolean;
  codeExposurePolicy: TradeSecretControlRule['codeExposurePolicy'];
  sha256PolicyDigest: string;
  controlReference: string;
}

interface ReynaxTradeSecretGovernancePanelProps {
  firebaseUser: User | null;
  authReady: boolean;
  workspaceId: string | null;
  onRequestGoogleSignIn: () => Promise<void>;
}

const CLASSIFICATION_LABELS: Record<TradeSecretControlRule['classification'], string> = {
  SECRETO_INDUSTRIAL_CORE: 'Secreto Industrial Core',
  CONFIDENCIAL_I_D: 'Confidencial I+D',
  USO_INTERNO_RESTRINGIDO: 'Uso Interno Restringido'
};

async function computePolicySha256Hex(rule: TradeSecretControlRule, enforced: boolean, ndaRequired: boolean): Promise<string> {
  const payload = JSON.stringify({
    id: rule.id,
    title: rule.title,
    classification: rule.classification,
    protectionLayer: rule.protectionLayer,
    codeExposurePolicy: rule.codeExposurePolicy,
    enforced,
    ndaRequired
  });
  const encoded = new TextEncoder().encode(payload);
  const hashBuf = await window.crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(hashBuf), (b) => b.toString(16).padStart(2, '0')).join('');
}

export const ReynaxTradeSecretGovernancePanel: React.FC<ReynaxTradeSecretGovernancePanelProps> =
  React.memo(({ firebaseUser, authReady, workspaceId, onRequestGoogleSignIn }) => {
    const [rules, setRules] = useState<TradeSecretControlRule[]>([]);
    const [cloudPolicies, setCloudPolicies] = useState<Record<string, CloudTradeSecretPolicy>>({});
    const [loading, setLoading] = useState<boolean>(true);
    const [busyId, setBusyId] = useState<string | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [banner, setBanner] = useState<string | null>(null);

    const loadRecommendedRules = useCallback(async () => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await fetch('/api/reynax/system/audit');
        const data = await safeJson<{ success: boolean; audit: ReynaxSystemAuditReport }>(res);
        setRules(data.audit.tradeSecretRules || []);
      } catch (err) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'No se pudieron cargar las políticas de secreto industrial.'
        );
      } finally {
        setLoading(false);
      }
    }, []);

    useEffect(() => {
      void loadRecommendedRules();
    }, [loadRecommendedRules]);

    useEffect(() => {
      if (!authReady || !firebaseUser || !firebaseUser.emailVerified || !workspaceId) {
        setCloudPolicies({});
        return;
      }

      const path = `reynax_workspaces/${workspaceId}/trade_secret_policies`;
      const q = query(
        collection(db, 'reynax_workspaces', workspaceId, 'trade_secret_policies'),
        where('ownerId', '==', firebaseUser.uid),
        limit(50)
      );

      const unsub = onSnapshot(
        q,
        (snapshot) => {
          const map: Record<string, CloudTradeSecretPolicy> = {};
          snapshot.docs.forEach((d) => {
            map[d.id] = d.data() as CloudTradeSecretPolicy;
          });
          setCloudPolicies(map);
        },
        (error) => {
          try {
            handleFirestoreError(error, OperationType.LIST, path);
          } catch (e) {
            setErrorMsg(e instanceof Error ? e.message : String(e));
          }
        }
      );

      return () => unsub();
    }, [authReady, firebaseUser, workspaceId]);

    const handleSaveAllPoliciesToCloud = async () => {
      if (!firebaseUser || !firebaseUser.emailVerified || !workspaceId) {
        await onRequestGoogleSignIn();
        return;
      }
      setBusyId('SYNC_ALL');
      setErrorMsg(null);
      setBanner(null);

      try {
        const batch = writeBatch(db);
        const batchPath = `reynax_workspaces/${workspaceId}/trade_secret_policies`;

        for (const rule of rules) {
          const existing = cloudPolicies[rule.id];
          const enforced = existing ? existing.enforced : true;
          const ndaRequired = existing ? existing.ndaRequired : true;
          const classification = existing ? existing.classification : rule.classification;
          const digest = await computePolicySha256Hex(rule, enforced, ndaRequired);

          const docRef = doc(db, 'reynax_workspaces', workspaceId, 'trade_secret_policies', rule.id);
          if (!existing) {
            batch.set(docRef, {
              ownerId: firebaseUser.uid,
              workspaceId,
              policyId: rule.id.slice(0, REYNAX_BLUEPRINT_LIMITS.maxIdLength),
              title: rule.title.slice(0, REYNAX_BLUEPRINT_LIMITS.maxPolicyTitleLength),
              classification,
              protectionLayer: rule.protectionLayer,
              enforced,
              ndaRequired,
              codeExposurePolicy: rule.codeExposurePolicy,
              sha256PolicyDigest: digest,
              controlReference: rule.controlReference.slice(0, REYNAX_BLUEPRINT_LIMITS.maxControlRefLength),
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp()
            });
          } else {
            batch.update(docRef, {
              enforced,
              ndaRequired,
              classification,
              sha256PolicyDigest: digest,
              updatedAt: serverTimestamp()
            });
          }
        }

        await batch.commit().catch((err) => handleFirestoreError(err, OperationType.WRITE, batchPath));
        setBanner(
          `${rules.length} políticas de Secreto Industrial y Zero-Trust selladas con SHA-256 en Cloud Firestore.`
        );
      } catch (err) {
        setErrorMsg(
          err instanceof Error ? err.message : 'Error sincronizando políticas en Firestore.'
        );
      } finally {
        setBusyId(null);
      }
    };

    const handleToggleRuleField = async (
      rule: TradeSecretControlRule,
      patch: Partial<Pick<CloudTradeSecretPolicy, 'enforced' | 'ndaRequired' | 'classification'>>
    ) => {
      if (!firebaseUser || !firebaseUser.emailVerified || !workspaceId) {
        await onRequestGoogleSignIn();
        return;
      }

      setBusyId(rule.id);
      setErrorMsg(null);
      setBanner(null);

      const existing = cloudPolicies[rule.id];
      const nextEnforced = patch.enforced ?? existing?.enforced ?? true;
      const nextNda = patch.ndaRequired ?? existing?.ndaRequired ?? true;
      const nextClassification = patch.classification ?? existing?.classification ?? rule.classification;
      const digest = await computePolicySha256Hex(rule, nextEnforced, nextNda);
      const docPath = `reynax_workspaces/${workspaceId}/trade_secret_policies/${rule.id}`;
      const docRef = doc(db, 'reynax_workspaces', workspaceId, 'trade_secret_policies', rule.id);

      try {
        if (!existing) {
          await setDoc(docRef, {
            ownerId: firebaseUser.uid,
            workspaceId,
            policyId: rule.id.slice(0, REYNAX_BLUEPRINT_LIMITS.maxIdLength),
            title: rule.title.slice(0, REYNAX_BLUEPRINT_LIMITS.maxPolicyTitleLength),
            classification: nextClassification,
            protectionLayer: rule.protectionLayer,
            enforced: nextEnforced,
            ndaRequired: nextNda,
            codeExposurePolicy: rule.codeExposurePolicy,
            sha256PolicyDigest: digest,
            controlReference: rule.controlReference.slice(0, REYNAX_BLUEPRINT_LIMITS.maxControlRefLength),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          }).catch((err) => handleFirestoreError(err, OperationType.CREATE, docPath));
        } else {
          await updateDoc(docRef, {
            enforced: nextEnforced,
            ndaRequired: nextNda,
            classification: nextClassification,
            sha256PolicyDigest: digest,
            updatedAt: serverTimestamp()
          }).catch((err) => handleFirestoreError(err, OperationType.UPDATE, docPath));
        }
        setBanner(`Política "${rule.title}" actualizada en Cloud Firestore.`);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Error actualizando política.');
      } finally {
        setBusyId(null);
      }
    };

    const syncedCount = Object.keys(cloudPolicies).length;

    return (
      <div id="reynax-trade-secret-governance-panel" className="space-y-5">
        {errorMsg && (
          <div className="p-3 rounded-lg bg-rose-950/60 border border-rose-700/70 text-rose-200 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            <span className="break-all">{errorMsg}</span>
          </div>
        )}
        {banner && (
          <div className="p-3 rounded-lg bg-emerald-950/50 border border-emerald-700/60 text-emerald-200 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{banner}</span>
          </div>
        )}

        {/* Executive Trade Secret & Security Policy Header */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <FileKey2 className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-semibold text-white">
                Políticas Recomendadas de Seguridad y Reglas de Secreto Industrial
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              Protección legal y técnica de la propiedad intelectual de Reynax OS: cero código fuente en la nube, huellas SHA-256 verificables, cifrado AES-256-GCM y reglas Zero-Trust ABAC en Firestore.
            </p>
          </div>

          {firebaseUser ? (
            <button
              id="reynax-sync-trade-secrets-btn"
              type="button"
              disabled={loading || busyId !== null || rules.length === 0}
              onClick={() => void handleSaveAllPoliciesToCloud()}
              className="px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              <CloudUpload className="w-3.5 h-3.5" />
              <span>
                {busyId === 'SYNC_ALL'
                  ? 'Sellando en Firestore…'
                  : `Activar y Guardar Todas (${syncedCount}/${rules.length})`}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void onRequestGoogleSignIn()}
              className="px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Conectar Google para Sellar Reglas</span>
            </button>
          )}
        </div>

        {/* Plain-language Pillar Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
            <div className="text-xs font-semibold text-white flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              <span>1. Secreto del Código Fuente</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Los algoritmos propietarios nunca se suben en texto plano a la base de datos. Firestore solo guarda su firma SHA-256 y clasificación para detectar derivas sin exponer la lógica interna.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
            <div className="text-xs font-semibold text-white flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>2. Reglas Firestore ABAC (8 Pilares)</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Bloqueo default-deny global, verificación estricta de correo (`email_verified == true`), Master Gate en el documento padre del workspace y validación exacta de campos e IDs.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
            <div className="text-xs font-semibold text-white flex items-center gap-1.5">
              <FileKey2 className="w-3.5 h-3.5 text-amber-400" />
              <span>3. Bóveda AES-256-GCM & Frontera</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Llaves privadas aisladas en servidor (`process.env` y keyring local `0600` fuera de Git), sesiones CSPRNG y respaldos autenticados con IV 96 bits + AuthTag + CSEK.
            </p>
          </div>
        </div>

        {/* Organized Rules Table */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          {loading ? (
            <div className="space-y-2 py-4">
              <div className="h-12 rounded bg-slate-950 animate-pulse" />
              <div className="h-12 rounded bg-slate-950 animate-pulse" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-medium">
                    <th className="py-2 pr-3">Regla y Salvaguarda</th>
                    <th className="py-2 px-3">Clasificación Legal</th>
                    <th className="py-2 px-3">Exposición · Referencia</th>
                    <th className="py-2 px-3">Estado</th>
                    <th className="py-2 pl-3 text-right">Controles Cloud</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {rules.map((rule) => {
                    const cloud = cloudPolicies[rule.id];
                    const enforced = cloud ? cloud.enforced : true;
                    const ndaRequired = cloud ? cloud.ndaRequired : true;
                    const classification = cloud ? cloud.classification : rule.classification;
                    const isBusy = busyId === rule.id;

                    return (
                      <tr key={rule.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="py-3 pr-3 max-w-[340px]">
                          <div className="font-semibold text-white">{rule.title}</div>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                            {rule.description}
                          </p>
                        </td>

                        <td className="py-3 px-3">
                          <select
                            aria-label={`Clasificación de ${rule.title}`}
                            disabled={isBusy}
                            value={classification}
                            onChange={(e) =>
                              void handleToggleRuleField(rule, {
                                classification: e.target.value as TradeSecretControlRule['classification']
                              })
                            }
                            className="px-2 py-1 rounded bg-slate-950 border border-slate-800 text-xs text-cyan-300 cursor-pointer"
                          >
                            {(Object.keys(CLASSIFICATION_LABELS) as TradeSecretControlRule['classification'][]).map(
                              (cls) => (
                                <option key={cls} value={cls}>
                                  {CLASSIFICATION_LABELS[cls]}
                                </option>
                              )
                            )}
                          </select>
                        </td>

                        <td className="py-3 px-3 font-mono text-[11px]">
                          <div className="text-slate-200">{rule.codeExposurePolicy}</div>
                          <div className="text-slate-500">{rule.controlReference}</div>
                        </td>

                        <td className="py-3 px-3">
                          <div
                            className={cn(
                              'inline-flex items-center gap-1 font-medium',
                              enforced ? 'text-emerald-400' : 'text-amber-400'
                            )}
                          >
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>{enforced ? 'Vigente' : 'Suspendida'}</span>
                          </div>
                          <div className="text-[11px] font-mono text-slate-500">
                            {cloud
                              ? `Nube · ${cloud.sha256PolicyDigest.slice(0, 10)}…`
                              : 'Política Base Local'}
                          </div>
                        </td>

                        <td className="py-3 pl-3">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void handleToggleRuleField(rule, { enforced: !enforced })
                              }
                              className={cn(
                                'px-2.5 py-1 rounded border text-xs cursor-pointer whitespace-nowrap',
                                enforced
                                  ? 'bg-emerald-950/60 border-emerald-700/50 text-emerald-300 hover:bg-emerald-900/60'
                                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                              )}
                            >
                              {enforced ? 'Activa' : 'Activar'}
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                void handleToggleRuleField(rule, { ndaRequired: !ndaRequired })
                              }
                              className={cn(
                                'px-2.5 py-1 rounded border text-xs cursor-pointer whitespace-nowrap',
                                ndaRequired
                                  ? 'bg-cyan-950/60 border-cyan-700/50 text-cyan-300'
                                  : 'bg-slate-900 border-slate-700 text-slate-400'
                              )}
                            >
                              {ndaRequired ? 'NDA Estricto' : 'Sin NDA'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  });

ReynaxTradeSecretGovernancePanel.displayName = 'ReynaxTradeSecretGovernancePanel';
