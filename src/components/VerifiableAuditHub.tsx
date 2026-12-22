import React, { Suspense, lazy, useState, useEffect, useCallback } from 'react';
import {
  ShieldCheck,
  RefreshCw,
  Globe,
  Coins,
  Scale,
  FileCheck2,
  Lock,
  ExternalLink,
  Download,
  Search,
  AlertTriangle,
  CheckCircle2,
  KeyRound,
  LogIn,
  LogOut
} from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, googleProvider, REYNAX_BLUEPRINT_LIMITS } from '../lib/firebase';
import { cn } from '../lib/utils';
import { safeJson } from './reynax/types';
import type { RealTimeAuditSnapshot } from '../server/realTimeVerificationEngine';

const ReynaxTradeSecretGovernancePanel = lazy(() =>
  import('./reynax/ReynaxTradeSecretGovernancePanel').then((m) => ({
    default: m.ReynaxTradeSecretGovernancePanel
  }))
);

type AuditTabId =
  | 'ENTITIES_LIVE'
  | 'SOLANA_COINMARKETCAP'
  | 'LBMA_SINGAPUR_VAULT'
  | 'DIAN_ANM_COMPLIANCE'
  | 'TRADE_SECRET_FIRESTORE';

interface SolanaInspectResult {
  queryType: 'ACCOUNT_ADDRESS' | 'TRANSACTION_SIGNATURE';
  target: string;
  explorerUrl: string;
  foundOnChain: boolean;
  lamports?: number | null;
  solBalance?: number | null;
  confirmationStatus?: string | null;
  slot: number | null;
  err?: unknown;
  latencyMs: number;
  checkedAt: string;
}

interface DianVerifyResult {
  nitBase: string;
  computedDv: number;
  formattedNit: string;
  cufeLength: number;
  cufeFormatValid: boolean | null;
  officialQrUrl: string;
  verifiedAt: string;
  auditSha256: string;
}

interface VaultReconcileResult {
  ouncesTroys: number;
  gramsFine9999: number;
  liveGoldSpotUsdPerOz: number;
  priceSource: string;
  totalUsd: number;
  totalSgd: number | null;
  totalCop: number | null;
  usdToSgd: number | null;
  usdToCop: number | null;
  vaultCustodian: string;
  anmConcessionCode: string;
  reconciledAt: string;
  custodyManifestSha256: string;
}

export const VerifiableAuditHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AuditTabId>('ENTITIES_LIVE');
  const [snapshot, setSnapshot] = useState<RealTimeAuditSnapshot | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Solana live on-chain lookup
  const [solanaTarget, setSolanaTarget] = useState<string>(
    '11111111111111111111111111111111'
  );
  const [solanaInspectResult, setSolanaInspectResult] = useState<SolanaInspectResult | null>(null);

  // DIAN NIT & CUFE verification
  const [nitInput, setNitInput] = useState<string>('901482910');
  const [cufeInput, setCufeInput] = useState<string>('');
  const [dianResult, setDianResult] = useState<DianVerifyResult | null>(null);

  // Singapore Vault + LBMA gold reconciliation
  const [ouncesInput, setOuncesInput] = useState<string>('10');
  const [vaultInput, setVaultInput] = useState<string>('Singapur Le Freeport / Bullion Custody');
  const [anmInput, setAnmInput] = useState<string>('ANM-COL-45812-T');
  const [vaultResult, setVaultResult] = useState<VaultReconcileResult | null>(null);

  // Firebase Auth & Firestore workspace bootstrap
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const workspaceId = firebaseUser
    ? `reynax_ws_${firebaseUser.uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24)}`
    : null;

  const loadLiveSnapshot = useCallback(async () => {
    setBusyAction('refresh');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/verifiable-audit/live');
      const data = await safeJson<{ success: boolean; snapshot: RealTimeAuditSnapshot }>(res);
      setSnapshot(data.snapshot);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Error consultando fuentes reales de Solana, mercados y entidades.'
      );
    } finally {
      setLoading(false);
      setBusyAction(null);
    }
  }, []);

  useEffect(() => {
    void loadLiveSnapshot();
  }, [loadLiveSnapshot]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (user && user.emailVerified) {
        const wsId = `reynax_ws_${user.uid.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24)}`;
        try {
          const userRef = doc(db, 'users', user.uid);
          const userSnap = await getDoc(userRef);
          if (!userSnap.exists()) {
            await setDoc(userRef, {
              uid: user.uid,
              email: (user.email || 'operator@reynax.local').slice(0, 254),
              displayName: (user.displayName || 'Operador Auditor').slice(
                0,
                REYNAX_BLUEPRINT_LIMITS.maxDisplayNameLength
              ),
              role: 'operator',
              mfaVerified: false,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp()
            });
          }
          const wsRef = doc(db, 'reynax_workspaces', wsId);
          const wsSnap = await getDoc(wsRef);
          if (!wsSnap.exists()) {
            await setDoc(wsRef, {
              ownerId: user.uid,
              name: 'Luminax Verifiable Audit Workspace',
              kernelMode: 'VIRTUAL_MICROKERNEL_V4',
              frequencyHz: 432,
              filterSensitivity: 50,
              mirrorPrivacyActive: true,
              merkleRoot: '0x7a39e8f492b01c38d8f7e21a00b65f49219e5c9b',
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp()
            });
          }
        } catch {
          // Non-blocking: detailed Firestore diagnostics appear inside the governance panel
        }
      }
    });
    return () => unsub();
  }, []);

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'No fue posible iniciar sesión con Google/Firebase.'
      );
    }
  };

  const handleSolanaInspect = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyAction('solana');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/verifiable-audit/solana/inspect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target: solanaTarget })
      });
      const data = await safeJson<{ success: boolean; result: SolanaInspectResult }>(res);
      setSolanaInspectResult(data.result);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error consultando Solana Mainnet-Beta.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleDianVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyAction('dian');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/verifiable-audit/dian/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nit: nitInput, cufe: cufeInput })
      });
      const data = await safeJson<{ success: boolean; result: DianVerifyResult }>(res);
      setDianResult(data.result);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error validando NIT / CUFE DIAN.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleVaultReconcile = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyAction('vault');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/verifiable-audit/vault/reconcile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ouncesTroys: Number(ouncesInput),
          vaultCustodian: vaultInput,
          anmConcessionCode: anmInput
        })
      });
      const data = await safeJson<{ success: boolean; result: VaultReconcileResult }>(res);
      setVaultResult(data.result);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error conciliando bóveda Singapur / LBMA.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleExportSignedProof = async () => {
    setBusyAction('export');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/verifiable-audit/export-proof');
      const data = await safeJson<{ success: boolean; auditCertificate: unknown }>(res);
      const blob = new Blob([JSON.stringify(data.auditCertificate, null, 2)], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `luminax_verifiable_audit_${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error exportando certificado de auditoría.');
    } finally {
      setBusyAction(null);
    }
  };

  if (loading && !snapshot) {
    return (
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 text-slate-300 font-mono text-xs">
        Consultando Solana Mainnet-Beta, mercados en vivo (PAXG/SOL), FX USD/COP/SGD, entidades
        DIAN/ANM/LBMA/MAS Singapur y hashes SHA-256 de Secreto Industrial...
      </div>
    );
  }

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-sm text-slate-100 overflow-hidden">
      {/* Header Bar */}
      <div className="border-b border-slate-800 bg-slate-900/70 px-5 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <h2 className="text-lg font-semibold tracking-tight text-white">
              Centro de Auditoría Verificable en Tiempo Real (Sin Simulación)
            </h2>
          </div>
          <p className="text-xs text-slate-400 max-w-3xl">
            Lecturas en vivo desde Solana Mainnet-Beta JSON-RPC, cotización real de Oro LBMA
            (PAXG/XAUT), divisas USD/COP/SGD, verificación de conectividad HTTP/TLS con DIAN, ANM,
            LBMA, MAS Singapur y hashes SHA-256 reales del Secreto Industrial.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportSignedProof}
            disabled={busyAction !== null}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-slate-700 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-xs font-mono text-slate-200 whitespace-nowrap shrink-0 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>Exportar Certificado JSON</span>
          </button>

          <button
            type="button"
            onClick={loadLiveSnapshot}
            disabled={busyAction !== null}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
          >
            <RefreshCw className={cn('w-3.5 h-3.5', busyAction === 'refresh' && 'animate-spin')} />
            <span>Consultar en Vivo</span>
          </button>
        </div>
      </div>

      {/* Live Telemetry KPI Strip */}
      {snapshot && (
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-800 border-b border-slate-800 bg-slate-950">
          <div className="px-5 py-3.5">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">
              Solana Mainnet Slot (Live)
            </div>
            <div className="mt-1 text-xl font-mono font-semibold tabular-nums text-cyan-300">
              {snapshot.solana.absoluteSlot !== null
                ? snapshot.solana.absoluteSlot.toLocaleString()
                : 'No disponible'}
            </div>
            <div className="text-[11px] font-mono text-slate-500 tabular-nums">
              Epoch {snapshot.solana.epoch ?? '—'} ·{' '}
              {snapshot.solana.liveTps !== null ? `${snapshot.solana.liveTps} TPS` : 'RPC'} ·{' '}
              {snapshot.solana.latencyMs}ms
            </div>
          </div>

          <div className="px-5 py-3.5">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">
              Oro LBMA Proxy (PAXG/oz)
            </div>
            <div className="mt-1 text-xl font-mono font-semibold tabular-nums text-amber-300">
              {snapshot.markets.paxgGoldUsd !== null
                ? `$${snapshot.markets.paxgGoldUsd.toLocaleString()} USD`
                : 'Sin dato'}
            </div>
            <div className="text-[11px] font-mono text-slate-500 tabular-nums">
              {snapshot.markets.goldPerOzSgd !== null
                ? `${snapshot.markets.goldPerOzSgd.toLocaleString()} SGD`
                : '—'}{' '}
              ·{' '}
              {snapshot.markets.goldPerOzCop !== null
                ? `$${snapshot.markets.goldPerOzCop.toLocaleString()} COP`
                : '—'}
            </div>
          </div>

          <div className="px-5 py-3.5">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">
              SOL / USD (Live Market)
            </div>
            <div className="mt-1 text-xl font-mono font-semibold tabular-nums text-emerald-300">
              {snapshot.markets.solUsd !== null ? `$${snapshot.markets.solUsd} USD` : 'Sin dato'}
            </div>
            <div className="text-[11px] font-mono text-slate-500 tabular-nums">
              24h:{' '}
              {snapshot.markets.solChange24hPct !== null
                ? `${snapshot.markets.solChange24hPct > 0 ? '+' : ''}${snapshot.markets.solChange24hPct}%`
                : '—'}{' '}
              · USD/COP {snapshot.markets.usdToCop ?? '—'}
            </div>
          </div>

          <div className="px-5 py-3.5">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">
              Secreto Industrial Merkle
            </div>
            <div className="mt-1 text-xl font-mono font-semibold tabular-nums text-slate-100">
              {snapshot.tradeSecret.totalModulesHashed} Módulos SHA-256
            </div>
            <div className="text-[11px] font-mono text-slate-500 truncate">
              Raíz: {snapshot.tradeSecret.merkleRootSha256.slice(0, 18)}...
            </div>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap border-b border-slate-800 bg-slate-900/40 px-4 pt-2 gap-1">
        {(
          [
            { id: 'ENTITIES_LIVE', label: 'Entidades en Tiempo Real', icon: Globe },
            { id: 'SOLANA_COINMARKETCAP', label: 'Solana RPC & Mercados', icon: Coins },
            { id: 'LBMA_SINGAPUR_VAULT', label: 'Oro LBMA & Bóvedas Singapur', icon: Scale },
            { id: 'DIAN_ANM_COMPLIANCE', label: 'DIAN NIT/CUFE & ANM', icon: FileCheck2 },
            { id: 'TRADE_SECRET_FIRESTORE', label: 'Secreto Industrial & Cloud', icon: Lock }
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-medium border-b-2 whitespace-nowrap shrink-0 transition-colors',
                active
                  ? 'border-emerald-400 text-emerald-300 bg-slate-900/80'
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {errorMsg && (
        <div className="mx-5 mt-4 px-4 py-2.5 rounded-sm border border-rose-700/70 bg-rose-950/40 text-rose-200 text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Tab Content */}
      <div className="p-5">
        {activeTab === 'ENTITIES_LIVE' && snapshot && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="text-slate-300">
                Cada fila ejecuta una petición HTTPS/RPC real desde el servidor. Donde una entidad
                exige certificado PKI o token privado de custodio, se indica con total transparencia.
              </div>
              <div className="font-mono text-slate-400 shrink-0">
                Snapshot: {new Date(snapshot.generatedAt).toLocaleTimeString()}
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-800 rounded-sm bg-slate-900/40">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-900 text-slate-400 font-mono">
                    <th className="py-2.5 px-3">Entidad / Red</th>
                    <th className="py-2.5 px-3">Estado HTTP/RPC</th>
                    <th className="py-2.5 px-3 text-right">Latencia</th>
                    <th className="py-2.5 px-3">Alcance Verificable</th>
                    <th className="py-2.5 px-3">Transparencia de Credenciales</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {snapshot.entities.map((ent) => (
                    <tr key={ent.entityId} className="hover:bg-slate-900/60 align-top">
                      <td className="py-3 px-3">
                        <div className="font-semibold text-white">{ent.name}</div>
                        <a
                          href={ent.endpointUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-400 hover:underline mt-0.5"
                        >
                          <span>{ent.endpointUrl}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums whitespace-nowrap">
                        {ent.reachable ? (
                          <span className="text-emerald-400 font-semibold">
                            ACTIVO · HTTP {ent.httpStatus}
                          </span>
                        ) : (
                          <span className="text-rose-400 font-semibold">
                            SIN CONEXIÓN {ent.httpStatus ? `(${ent.httpStatus})` : ''}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-200 whitespace-nowrap">
                        {ent.latencyMs} ms
                      </td>
                      <td className="py-3 px-3 text-slate-300 max-w-xs">
                        {ent.verificationScope}
                      </td>
                      <td className="py-3 px-3 text-slate-400 max-w-xs">
                        {ent.credentialNote}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border border-slate-800 rounded-sm bg-slate-900/50 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
              <span className="text-slate-400">
                SHA-256 del Snapshot Verificable:
              </span>
              <span className="text-emerald-300 break-all">{snapshot.snapshotSha256}</span>
            </div>
          </div>
        )}

        {activeTab === 'SOLANA_COINMARKETCAP' && snapshot && (
          <div className="space-y-6">
            {/* Live Solana RPC & Markets Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="border border-slate-800 rounded-sm bg-slate-900/40 p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <h3 className="text-sm font-semibold text-white">
                    Solana Mainnet-Beta JSON-RPC (Lectura Directa)
                  </h3>
                  <span className="text-xs font-mono text-emerald-400">
                    {snapshot.solana.healthy ? 'OPERATIVO' : 'ERROR'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-sm">
                    <div className="text-slate-400">Absolute Slot</div>
                    <div className="text-cyan-300 font-semibold tabular-nums mt-0.5">
                      {snapshot.solana.absoluteSlot?.toLocaleString() ?? '—'}
                    </div>
                  </div>
                  <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-sm">
                    <div className="text-slate-400">Block Height</div>
                    <div className="text-white font-semibold tabular-nums mt-0.5">
                      {snapshot.solana.blockHeight?.toLocaleString() ?? '—'}
                    </div>
                  </div>
                  <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-sm">
                    <div className="text-slate-400">TPS Real / Versión</div>
                    <div className="text-emerald-300 font-semibold tabular-nums mt-0.5">
                      {snapshot.solana.liveTps ?? '—'} TPS · v
                      {snapshot.solana.solanaCoreVersion ?? '—'}
                    </div>
                  </div>
                  <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-sm">
                    <div className="text-slate-400">Transacciones Acumuladas</div>
                    <div className="text-slate-200 font-semibold tabular-nums mt-0.5">
                      {snapshot.solana.transactionCount?.toLocaleString() ?? '—'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-slate-800 rounded-sm bg-slate-900/40 p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <h3 className="text-sm font-semibold text-white">
                    Mercados en Vivo (CoinMarketCap / CoinGecko / Coinbase)
                  </h3>
                  <span className="text-[11px] font-mono text-cyan-300">
                    {snapshot.markets.primarySource}
                  </span>
                </div>
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between p-2 bg-slate-950 border border-slate-800 rounded-sm">
                    <span className="text-slate-400">Solana (SOL / USD):</span>
                    <span className="text-emerald-300 tabular-nums">
                      ${snapshot.markets.solUsd ?? '—'} ({snapshot.markets.solChange24hPct ?? 0}% 24h)
                    </span>
                  </div>
                  <div className="flex justify-between p-2 bg-slate-950 border border-slate-800 rounded-sm">
                    <span className="text-slate-400">Oro Físico PAX Gold (PAXG):</span>
                    <span className="text-amber-300 tabular-nums">
                      ${snapshot.markets.paxgGoldUsd ?? '—'} USD / oz
                    </span>
                  </div>
                  <div className="flex justify-between p-2 bg-slate-950 border border-slate-800 rounded-sm">
                    <span className="text-slate-400">Oro Tether Gold (XAUT):</span>
                    <span className="text-amber-200 tabular-nums">
                      ${snapshot.markets.xautGoldUsd ?? '—'} USD / oz
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 pt-1">
                    Estado CoinMarketCap API: {snapshot.markets.coinmarketcapStatus}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Real Solana On-Chain Lookup */}
            <div className="border border-slate-800 rounded-sm bg-slate-900/50 p-4 space-y-3">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Search className="w-4 h-4 text-cyan-400" />
                <span>Verificador On-Chain en Vivo — Cuenta o Transacción Solana Mainnet</span>
              </h3>
              <form onSubmit={handleSolanaInspect} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={solanaTarget}
                  onChange={(e) => setSolanaTarget(e.target.value)}
                  placeholder="Dirección pública Solana (32-44 chars) o firma Tx (88 chars)..."
                  className="flex-1 px-3 py-2 rounded-sm bg-slate-950 border border-slate-700 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-400"
                />
                <button
                  type="submit"
                  disabled={busyAction !== null}
                  className="px-4 py-2 rounded-sm bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-semibold text-xs whitespace-nowrap shrink-0"
                >
                  {busyAction === 'solana' ? 'Consultando RPC...' : 'Verificar en Blockchain'}
                </button>
              </form>

              {solanaInspectResult && (
                <div className="border border-slate-800 bg-slate-950 p-3 rounded-sm text-xs font-mono space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-cyan-300">
                      {solanaInspectResult.queryType} · Latencia {solanaInspectResult.latencyMs}ms
                    </span>
                    <a
                      href={solanaInspectResult.explorerUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-400 hover:underline"
                    >
                      <span>Abrir en Solscan</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="text-slate-300">
                    Slot consultado: {solanaInspectResult.slot?.toLocaleString() ?? '—'} ·{' '}
                    {solanaInspectResult.queryType === 'ACCOUNT_ADDRESS'
                      ? `Saldo real: ${solanaInspectResult.solBalance ?? 0} SOL (${solanaInspectResult.lamports ?? 0} lamports)`
                      : `Estado confirmación: ${solanaInspectResult.confirmationStatus ?? 'No encontrada en ventana reciente'}`}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'LBMA_SINGAPUR_VAULT' && snapshot && (
          <div className="space-y-5">
            <div className="border border-slate-800 rounded-sm bg-slate-900/50 p-4 space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Conciliación en Vivo Oro Físico LBMA & Bóvedas en Singapur
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Calcula la valoración exacta en USD, SGD (Dólar de Singapur) y COP usando la
                  cotización física en vivo (PAXG/XAUT 1:1 oro Good Delivery LBMA) y tasas FX
                  reales, generando un sello criptográfico SHA-256 de custodia.
                </p>
              </div>

              <form onSubmit={handleVaultReconcile} className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1">Oro Fino 999.9 (Onzas Troy)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={ouncesInput}
                    onChange={(e) => setOuncesInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-sm bg-slate-950 border border-slate-700 font-mono text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Bóveda / Custodio en Singapur</label>
                  <input
                    type="text"
                    value={vaultInput}
                    onChange={(e) => setVaultInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-sm bg-slate-950 border border-slate-700 font-mono text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Referencia Título ANM</label>
                  <input
                    type="text"
                    value={anmInput}
                    onChange={(e) => setAnmInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-sm bg-slate-950 border border-slate-700 font-mono text-white"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={busyAction !== null}
                    className="w-full py-2 px-3 rounded-sm bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-semibold text-xs whitespace-nowrap shrink-0"
                  >
                    {busyAction === 'vault' ? 'Conciliando...' : 'Valorar y Sellar Custodia'}
                  </button>
                </div>
              </form>

              {vaultResult && (
                <div className="border border-slate-800 rounded-sm bg-slate-950 p-4 space-y-3 text-xs font-mono">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    <div>
                      <div className="text-slate-400">Valoración Total USD</div>
                      <div className="text-lg text-amber-300 font-semibold tabular-nums">
                        ${vaultResult.totalUsd.toLocaleString()} USD
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Equivalente Singapur (SGD)</div>
                      <div className="text-lg text-cyan-300 font-semibold tabular-nums">
                        {vaultResult.totalSgd !== null
                          ? `${vaultResult.totalSgd.toLocaleString()} SGD`
                          : '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Equivalente Colombia (COP)</div>
                      <div className="text-lg text-emerald-300 font-semibold tabular-nums">
                        {vaultResult.totalCop !== null
                          ? `$${vaultResult.totalCop.toLocaleString()} COP`
                          : '—'}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">Peso Físico Fino 999.9</div>
                      <div className="text-lg text-white font-semibold tabular-nums">
                        {vaultResult.gramsFine9999.toLocaleString()} g
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-800 pt-2.5 text-slate-300 space-y-1">
                    <div>
                      Fuente Oro en Vivo: {vaultResult.priceSource} ($
                      {vaultResult.liveGoldSpotUsdPerOz}/oz) · FX USD/SGD {vaultResult.usdToSgd} ·
                      USD/COP {vaultResult.usdToCop}
                    </div>
                    <div className="text-emerald-400 break-all">
                      Sello SHA-256 Custodia Singapur/ANM: {vaultResult.custodyManifestSha256}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'DIAN_ANM_COMPLIANCE' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 border border-slate-800 rounded-sm bg-slate-900/50 p-4 space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Validador Matemático DIAN (NIT Módulo-11 & CUFE SHA-384)
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Calcula el Dígito de Verificación oficial de la DIAN (pesos primos Módulo 11),
                  valida el formato hexadecimal de 96 caracteres del CUFE y genera el enlace directo
                  al catálogo VPFE de la DIAN.
                </p>
              </div>

              <form onSubmit={handleDianVerify} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1">NIT Colombia (sin DV)</label>
                  <input
                    type="text"
                    value={nitInput}
                    onChange={(e) => setNitInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-sm bg-slate-950 border border-slate-700 font-mono text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">
                    CUFE Factura Electrónica (Opcional — 96 caracteres hex)
                  </label>
                  <input
                    type="text"
                    value={cufeInput}
                    onChange={(e) => setCufeInput(e.target.value)}
                    placeholder="Pega aquí un CUFE real de 96 caracteres hexadecimales..."
                    className="w-full px-3 py-2 rounded-sm bg-slate-950 border border-slate-700 font-mono text-white"
                  />
                </div>
                <button
                  type="submit"
                  disabled={busyAction !== null}
                  className="px-4 py-2 rounded-sm bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-semibold text-xs whitespace-nowrap shrink-0"
                >
                  Verificar NIT & CUFE ante DIAN
                </button>
              </form>

              {dianResult && (
                <div className="border border-slate-800 rounded-sm bg-slate-950 p-3.5 space-y-2 text-xs font-mono">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">NIT con Dígito de Verificación:</span>
                    <span className="text-emerald-300 font-semibold text-sm">
                      {dianResult.formattedNit} (DV = {dianResult.computedDv})
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Validación CUFE (SHA-384 / 96 hex):</span>
                    <span
                      className={
                        dianResult.cufeFormatValid === false
                          ? 'text-rose-400'
                          : 'text-cyan-300'
                      }
                    >
                      {dianResult.cufeFormatValid === null
                        ? 'No ingresado'
                        : dianResult.cufeFormatValid
                          ? 'FORMATO CUFE VÁLIDO (96 hex)'
                          : `INVÁLIDO (${dianResult.cufeLength} hex)`}
                    </span>
                  </div>
                  <div className="pt-1 flex items-center justify-between gap-2">
                    <span className="text-slate-500 truncate">
                      SHA-256: {dianResult.auditSha256}
                    </span>
                    <a
                      href={dianResult.officialQrUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-cyan-400 hover:underline shrink-0"
                    >
                      <span>Portal DIAN VPFE</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 border border-slate-800 rounded-sm bg-slate-900/50 p-4 space-y-3 text-xs">
              <h3 className="text-sm font-semibold text-white">
                Registro Minero ANM & Trazabilidad
              </h3>
              <p className="text-slate-400 leading-relaxed">
                Concesión en seguimiento:{' '}
                <span className="font-mono text-cyan-300">{anmInput}</span>. La consulta de
                expedientes confidenciales de la Agencia Nacional de Minería requiere sesión de
                titular en AnnA Minería; desde este panel verificamos conectividad en vivo con
                anm.gov.co y sellamos actas NI 43-101 con SHA-256.
              </p>
              <div className="space-y-2 pt-2">
                <a
                  href="https://www.anm.gov.co/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between px-3 py-2.5 rounded-sm border border-slate-800 bg-slate-950 hover:border-cyan-500/60 text-slate-200"
                >
                  <span>Portal Oficial ANM Colombia</span>
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                </a>
                <a
                  href="https://annamineria.anm.gov.co/sigm/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between px-3 py-2.5 rounded-sm border border-slate-800 bg-slate-950 hover:border-cyan-500/60 text-slate-200"
                >
                  <span>Sistema Integral de Gestión Minera (AnnA Minería)</span>
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                </a>
                <a
                  href="https://www.lbma.org.uk/prices-and-data/precious-metal-prices"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between px-3 py-2.5 rounded-sm border border-slate-800 bg-slate-950 hover:border-amber-500/60 text-slate-200"
                >
                  <span>LBMA Precious Metal Prices Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                </a>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'TRADE_SECRET_FIRESTORE' && snapshot && (
          <div className="space-y-6">
            {/* Real Source File SHA-256 Merkle Tree */}
            <div className="border border-slate-800 rounded-sm bg-slate-900/40 p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-emerald-400" />
                    <span>
                      Inventario Real de Secreto Industrial (Hashes SHA-256 Calculados en Disco)
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Política activa: <span className="font-mono text-cyan-300">SHA256_DIGEST_ONLY</span>{' '}
                    · Código fuente protegido sin exportación pública ·{' '}
                    {snapshot.tradeSecret.totalLinesProtected.toLocaleString()} líneas custodiadas.
                  </p>
                </div>
                <div className="font-mono text-[11px] text-emerald-300">
                  Merkle Root: {snapshot.tradeSecret.merkleRootSha256.slice(0, 22)}...
                </div>
              </div>

              <div className="overflow-x-auto max-h-64 overflow-y-auto border border-slate-800 rounded-sm bg-slate-950">
                <table className="w-full text-left border-collapse text-[11px] font-mono">
                  <thead className="sticky top-0 bg-slate-900 border-b border-slate-800 text-slate-400">
                    <tr>
                      <th className="py-2 px-3">Módulo / Algoritmo</th>
                      <th className="py-2 px-3">Archivo</th>
                      <th className="py-2 px-3 text-right">Líneas</th>
                      <th className="py-2 px-3">SHA-256 Real Verificable</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {snapshot.tradeSecret.modules.slice(0, 20).map((mod) => (
                      <tr key={mod.id} className="hover:bg-slate-900/60">
                        <td className="py-2 px-3 text-slate-200">{mod.algorithmName}</td>
                        <td className="py-2 px-3 text-cyan-300">{mod.filePath}</td>
                        <td className="py-2 px-3 text-right tabular-nums text-slate-400">
                          {mod.lineCount}
                        </td>
                        <td className="py-2 px-3 text-emerald-300">{mod.codeSha256}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Cloud Firestore Authentication & Governance Sync */}
            <div className="border border-slate-800 rounded-sm bg-slate-900/40 p-4 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Sincronización en la Nube — Cloud Firestore & Políticas de Secreto Industrial
                  </h3>
                  <p className="text-xs text-slate-400">
                    {firebaseUser
                      ? `Sesión verificada: ${firebaseUser.email} · Workspace ${workspaceId}`
                      : 'Inicia sesión con tu cuenta de Google autorizada para leer/escribir políticas de secreto industrial en Firestore.'}
                  </p>
                </div>

                {firebaseUser ? (
                  <button
                    type="button"
                    onClick={() => void signOut(auth)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-slate-700 bg-slate-950 hover:bg-slate-800 text-xs text-slate-200 whitespace-nowrap shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Cerrar Sesión</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs whitespace-nowrap shrink-0"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Conectar Firebase Cloud</span>
                  </button>
                )}
              </div>

              <Suspense
                fallback={
                  <div className="text-xs font-mono text-slate-400">
                    Cargando panel de gobierno de Secreto Industrial...
                  </div>
                }
              >
                <ReynaxTradeSecretGovernancePanel
                  firebaseUser={firebaseUser}
                  authReady={authReady}
                  workspaceId={workspaceId}
                  onRequestGoogleSignIn={handleGoogleSignIn}
                />
              </Suspense>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
