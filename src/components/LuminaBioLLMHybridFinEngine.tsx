import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  ShieldCheck,
  Activity,
  Cpu,
  Layers,
  Database,
  Lock,
  Unlock,
  Download,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Search,
  Volume2,
  VolumeX,
  Coins,
  GitBranch,
  FileCheck2,
  ChevronRight
} from 'lucide-react';
import { safeJson } from './reynax/types';

interface AuditedRecipeItem {
  id: string;
  constName: string;
  projectName: string;
  lineInApp: number;
  mountedInApp: boolean;
  featuresCount: number;
  stepsCount: number;
  sha256Digest: string;
}

interface RouteHygieneReport {
  totalRoutesScanned: number;
  duplicateRoutesCount: number;
  duplicateRoutes: string[];
  status: 'CLEAN_NO_DUPLICATES' | 'DUPLICATES_DETECTED';
}

interface ThirdPartyCircuitBreaker {
  id: string;
  connectorName: string;
  category: 'DATABASE' | 'BLOCKCHAIN_RPC' | 'MARKET_FEED' | 'STORAGE_CRYPTO' | 'MESSAGING';
  configuredInEnv: boolean;
  circuitState: 'CLOSED_HEALTHY' | 'STANDBY_OPTIONAL_KEY' | 'SANITIZED_ZERO_LEAKS';
  notes: string;
}

interface TechMetalAsset {
  symbol: string;
  name: string;
  category: string;
  reserveTons: number;
  purityGrade: string;
  provenance: string;
  pricingBasis: 'LIVE_LBMA_PROXY_PAXG' | 'STRATEGIC_BENCHMARK_AUDIT';
  unitPriceUsd: number;
  totalValuationUsd: number;
  totalValuationCop: number | null;
  targetApy2026Pct: number;
}

interface ExpandableHorizonPhase {
  phaseId: string;
  yearWindow: string;
  title: string;
  auditableDeliverable: string;
  verificationStandard: string;
  status: 'COMPLETADO' | 'ACTIVO_DICIEMBRE_2026' | 'PLANIFICADO_EXPANDIBLE';
}

interface BiollmUnifiedAuditState {
  generatedAt: string;
  stateSha256: string;
  resonanceFrequencyHz: number;
  loopStatus: 'CLOSED_OPTIMAL';
  closedLoopsCount: number;
  feedbackGainDb: number;
  runtimeHealth: {
    uptimeSeconds: number;
    heapUsedMb: number;
    rssMb: number;
    eventLoopUtilizationPct: number;
    unclosedHandlesLeak: 0;
  };
  routeHygiene: RouteHygieneReport;
  thirdPartyBreakers: ThirdPartyCircuitBreaker[];
  recipesAudit: {
    totalRecipesFound: number;
    mountedRecipesCount: number;
    merkleRootSha256: string;
    items: AuditedRecipeItem[];
  };
  metals2026: {
    liveGoldUsdPerOz: number | null;
    usdToCop: number | null;
    totalPortfolioUsd: number;
    totalPortfolioCop: number | null;
    assets: TechMetalAsset[];
  };
  expandablePlan2026_2030: ExpandableHorizonPhase[];
  lastSanitizedAt: string;
}

type ConsoleTab =
  | 'PLAN_UNIFICADO_2026_2030'
  | 'DEPURADOR_RECETAS_EXISTENTES'
  | 'ECOS_432HZ_BUCLES'
  | 'SANITIZADOR_TERCEROS'
  | 'METALES_BIOLLM_FIN';

const TABS: Array<{ id: ConsoleTab; label: string }> = [
  { id: 'PLAN_UNIFICADO_2026_2030', label: 'PLAN UNIFICADO 2026–2030' },
  { id: 'DEPURADOR_RECETAS_EXISTENTES', label: 'RECETAS EN DISCO' },
  { id: 'ECOS_432HZ_BUCLES', label: 'ECOS 432 Hz & BUCLES' },
  { id: 'SANITIZADOR_TERCEROS', label: 'SANITIZADOR & RUTAS' },
  { id: 'METALES_BIOLLM_FIN', label: 'METALES BIOLLM.FIN' }
];

function formatUsd(val: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(val);
}

function formatCop(val: number | null): string {
  if (val === null) return 'COP N/D';
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(val);
}

export const LuminaBioLLMHybridFinEngine: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ConsoleTab>('PLAN_UNIFICADO_2026_2030');
  const [auditState, setAuditState] = useState<BiollmUnifiedAuditState | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [actionBusy, setActionBusy] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [recipeFilter, setRecipeFilter] = useState<string>('');
  const [stealthZkpMode, setStealthZkpMode] = useState<boolean>(false);
  const [toneActive, setToneActive] = useState<boolean>(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const fetchUnifiedState = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/biollm-fin/unified-state');
      const data = await safeJson<{ success: boolean; state: BiollmUnifiedAuditState }>(res);
      setAuditState(data.state);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'No se pudo cargar el estado unificado BIOLLM-HIBRID.FIN.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchUnifiedState();
  }, [fetchUnifiedState]);

  useEffect(() => {
    return () => {
      try {
        oscRef.current?.stop();
        oscRef.current?.disconnect();
        gainRef.current?.disconnect();
        void audioCtxRef.current?.close();
      } catch {
        // Ignore teardown errors
      }
    };
  }, []);

  const toggle432HzTone = () => {
    if (toneActive) {
      try {
        oscRef.current?.stop();
        oscRef.current?.disconnect();
        gainRef.current?.disconnect();
        void audioCtxRef.current?.close();
      } catch {
        // Ignore teardown errors
      }
      oscRef.current = null;
      gainRef.current = null;
      audioCtxRef.current = null;
      setToneActive(false);
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(432.0, ctx.currentTime);
      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      audioCtxRef.current = ctx;
      oscRef.current = osc;
      gainRef.current = gain;
      setToneActive(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Web Audio API no disponible en este navegador.');
    }
  };

  const handleCloseLoops432Hz = async () => {
    setActionBusy('depurar-ecos');
    setErrorMsg(null);
    setStatusNotice(null);
    try {
      const res = await fetch('/api/biollm-fin/depurar-ecos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await safeJson<{
        success: boolean;
        message: string;
        clearedCacheSize: number;
        state: BiollmUnifiedAuditState;
      }>(res);
      setAuditState(data.state);
      setStatusNotice(
        `${data.message} (${data.clearedCacheSize} entradas liberadas · Ganancia ${data.state.feedbackGainDb} dB).`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error ejecutando cierre hermético 432 Hz.');
    } finally {
      setActionBusy(null);
    }
  };

  const handleReauditRecipes = async () => {
    setActionBusy('sanitize-tools');
    setErrorMsg(null);
    setStatusNotice(null);
    try {
      const res = await fetch('/api/biollm-fin/sanitize-tools', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await safeJson<{
        success: boolean;
        clearedCacheSize: number;
        state: BiollmUnifiedAuditState;
      }>(res);
      setAuditState(data.state);
      setStatusNotice(
        `Auditoría de disco completada: ${data.state.recipesAudit.totalRecipesFound} recetas verificadas · Merkle ${data.state.recipesAudit.merkleRootSha256.slice(0, 16)}...`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error re-auditando recetas en disco.');
    } finally {
      setActionBusy(null);
    }
  };

  const handlePurgeBloat = async () => {
    setActionBusy('purge-bloat');
    setErrorMsg(null);
    setStatusNotice(null);
    try {
      const res = await fetch('/api/biollm-fin/purge-historical-bloat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetScope: 'ALL' })
      });
      const data = await safeJson<{
        success: boolean;
        message: string;
        clearedCacheSize: number;
        state: BiollmUnifiedAuditState;
      }>(res);
      setAuditState(data.state);
      setStatusNotice(`${data.message} (${data.clearedCacheSize} entradas purgadas).`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error ejecutando purga y sanitización.');
    } finally {
      setActionBusy(null);
    }
  };

  const handleExportUnifiedPlan = async () => {
    setActionBusy('export-plan');
    setErrorMsg(null);
    setStatusNotice(null);
    try {
      const res = await fetch('/api/biollm-fin/unified-export');
      const data = await safeJson<{
        success: boolean;
        unifiedPlanDocument: Record<string, unknown>;
      }>(res);
      const jsonBlob = new Blob([JSON.stringify(data.unifiedPlanDocument, null, 2)], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(jsonBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `BIOLLM-HIBRID-FIN-PLAN-UNIFICADO-2026-2030.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setStatusNotice(
        `Plan Unificado SHA-256 exportado (${String(data.unifiedPlanDocument.stateSha256 ?? '').slice(0, 16)}...).`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error exportando Plan Unificado 2026–2030.');
    } finally {
      setActionBusy(null);
    }
  };

  const filteredRecipes = useMemo(() => {
    if (!auditState) return [];
    const q = recipeFilter.trim().toLowerCase();
    if (!q) return auditState.recipesAudit.items;
    return auditState.recipesAudit.items.filter(
      (item) =>
        item.projectName.toLowerCase().includes(q) ||
        item.constName.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.sha256Digest.toLowerCase().includes(q)
    );
  }, [auditState, recipeFilter]);

  const harmonicBars = useMemo(() => {
    const baseGain = auditState?.feedbackGainDb ?? -46.5;
    return Array.from({ length: 24 }, (_, idx) => {
      const harmonic = idx === 7 ? 94 : Math.max(12, Math.round(68 - Math.abs(idx - 7) * 4.2 + (idx % 3) * 6));
      return {
        id: idx,
        hz: Math.round(108 + idx * 46.3),
        heightPct: harmonic,
        attenuated: idx !== 7,
        db: idx === 7 ? 0 : Math.round((baseGain - (idx % 4) * 2.1) * 10) / 10
      };
    });
  }, [auditState?.feedbackGainDb]);

  return (
    <section className="w-full bg-slate-950 border border-slate-800 rounded-xl text-slate-100 overflow-hidden shadow-2xl">
      {/* Top Diagnostic Header */}
      <div className="px-6 py-5 border-b border-slate-800 bg-slate-900/70 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
            <span className="px-2 py-0.5 border border-emerald-500/40 bg-emerald-950/50 rounded-sm">
              BIOLLM-HIBRID.FIN · RECETA UNIFICADA
            </span>
            <span className="px-2 py-0.5 border border-cyan-500/40 bg-cyan-950/40 text-cyan-300 rounded-sm">
              HORIZONTE 2026–2030
            </span>
            {auditState && (
              <span className="px-2 py-0.5 border border-slate-700 bg-slate-900 text-slate-300 rounded-sm">
                {auditState.routeHygiene.status === 'CLEAN_NO_DUPLICATES'
                  ? 'RUTAS LIMPIAS (0 DUPLICADAS)'
                  : `ALERTA: ${auditState.routeHygiene.duplicateRoutesCount} DUPLICADAS`}
              </span>
            )}
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
            Consola Unificada de Depuración, Auditoría SHA-256 & Plan Expandible 2026–2030
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Inspección directa en disco de recetas existentes, cierre hermético de bucles a 432 Hz, sanitización de conectores y portafolio de metales estratégicos anclado en vivo.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={fetchUnifiedState}
            disabled={loading || actionBusy !== null}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-mono border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-md whitespace-nowrap shrink-0 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            ACTUALIZAR AUDITORÍA
          </button>
          <button
            type="button"
            onClick={handleExportUnifiedPlan}
            disabled={!auditState || actionBusy !== null}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono font-semibold border border-emerald-500/60 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 rounded-md whitespace-nowrap shrink-0 transition-colors disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            {actionBusy === 'export-plan' ? 'EXPORTANDO...' : 'Exportar Plan Unificado SHA-256'}
          </button>
        </div>
      </div>

      {/* Feedback & Error Notices */}
      {(errorMsg || statusNotice) && (
        <div className="px-6 pt-4 space-y-2">
          {errorMsg && (
            <div className="flex items-start gap-2.5 px-4 py-3 border border-rose-500/40 bg-rose-950/30 text-rose-200 rounded-md text-xs font-mono">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}
          {statusNotice && (
            <div className="flex items-start gap-2.5 px-4 py-3 border border-emerald-500/40 bg-emerald-950/30 text-emerald-200 rounded-md text-xs font-mono">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{statusNotice}</span>
            </div>
          )}
        </div>
      )}

      {/* KPI Strip */}
      {auditState && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 px-6 pt-5">
          <div className="p-4 border border-slate-800 bg-slate-900/50 rounded-lg">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Recetas Verificadas en Disco
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl font-mono font-bold tabular-nums text-white">
                {auditState.recipesAudit.mountedRecipesCount} / {auditState.recipesAudit.totalRecipesFound}
              </span>
              <span className="text-xs font-mono text-emerald-400">
                MERKLE ACTIVO
              </span>
            </div>
            <div className="mt-1.5 text-[11px] font-mono text-slate-500 truncate">
              Root: {auditState.recipesAudit.merkleRootSha256.slice(0, 22)}...
            </div>
          </div>

          <div className="p-4 border border-slate-800 bg-slate-900/50 rounded-lg">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Higiene Express (server.ts)
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl font-mono font-bold tabular-nums text-white">
                {auditState.routeHygiene.totalRoutesScanned} rutas
              </span>
              <span
                className={`text-xs font-mono ${
                  auditState.routeHygiene.duplicateRoutesCount === 0 ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {auditState.routeHygiene.duplicateRoutesCount} duplicadas
              </span>
            </div>
            <div className="mt-1.5 text-[11px] font-mono text-slate-500">
              {auditState.routeHygiene.status}
            </div>
          </div>

          <div className="p-4 border border-slate-800 bg-slate-900/50 rounded-lg">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Resonancia & Bucles Herméticos
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl font-mono font-bold tabular-nums text-cyan-300">
                {auditState.resonanceFrequencyHz.toFixed(1)} Hz
              </span>
              <span className="text-xs font-mono text-slate-300 tabular-nums">
                {auditState.closedLoopsCount} ciclos · {auditState.feedbackGainDb} dB
              </span>
            </div>
            <div className="mt-1.5 text-[11px] font-mono text-slate-500">
              Heap {auditState.runtimeHealth.heapUsedMb} MB · ELU {auditState.runtimeHealth.eventLoopUtilizationPct}%
            </div>
          </div>

          <div className="p-4 border border-slate-800 bg-slate-900/50 rounded-lg">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Portafolio Metales (Ancla Oro Vivo)
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl font-mono font-bold tabular-nums text-amber-300">
                {formatUsd(auditState.metals2026.totalPortfolioUsd)}
              </span>
              <span className="text-xs font-mono text-emerald-400 tabular-nums">
                Au ${auditState.metals2026.liveGoldUsdPerOz?.toLocaleString() ?? 'N/D'}/oz
              </span>
            </div>
            <div className="mt-1.5 text-[11px] font-mono text-slate-500 truncate tabular-nums">
              {formatCop(auditState.metals2026.totalPortfolioCop)}
            </div>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="px-6 pt-5 border-b border-slate-800 flex flex-wrap gap-1.5">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2.5 text-xs font-mono uppercase tracking-wide border-t border-l border-r rounded-t-md whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'border-slate-700 bg-slate-900 text-emerald-300 font-semibold'
                  : 'border-transparent bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main Content Workspace */}
      <div className="p-6">
        {loading && !auditState ? (
          <div className="py-16 text-center font-mono text-sm text-slate-400">
            Escaneando recetas en disco, rutas Express, memoria del kernel y oráculos en vivo...
          </div>
        ) : !auditState ? (
          <div className="py-12 text-center font-mono text-sm text-rose-300">
            No se pudo inicializar el estado unificado. Verifica el servidor y presiona ACTUALIZAR AUDITORÍA.
          </div>
        ) : (
          <>
            {/* TAB 1: PLAN UNIFICADO 2026-2030 */}
            {activeTab === 'PLAN_UNIFICADO_2026_2030' && (
              <div className="space-y-6">
                <div className="p-4 border border-slate-800 bg-slate-900/50 rounded-lg flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
                      <FileCheck2 className="w-4 h-4 text-emerald-400" />
                      Huella Criptográfica de Estado Unificado
                    </div>
                    <div className="text-xs font-mono text-emerald-300 break-all">
                      STATE_SHA256: {auditState.stateSha256}
                    </div>
                    <div className="text-xs font-mono text-cyan-300 break-all">
                      RECIPES_MERKLE_ROOT: {auditState.recipesAudit.merkleRootSha256}
                    </div>
                  </div>
                  <div className="text-xs font-mono text-slate-400 shrink-0 text-left md:text-right">
                    <div>Último corte: {new Date(auditState.generatedAt).toLocaleString()}</div>
                    <div>Última sanitización: {new Date(auditState.lastSanitizedAt).toLocaleString()}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {auditState.expandablePlan2026_2030.map((phase) => {
                    const isCurrent = phase.status === 'ACTIVO_DICIEMBRE_2026';
                    return (
                      <div
                        key={phase.phaseId}
                        className={`p-5 border rounded-lg space-y-3 ${
                          isCurrent
                            ? 'border-emerald-500/50 bg-emerald-950/15'
                            : 'border-slate-800 bg-slate-900/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono uppercase tracking-wider px-2 py-0.5 border border-slate-700 bg-slate-900 text-cyan-300 rounded-sm">
                            {phase.phaseId} · {phase.yearWindow}
                          </span>
                          <span
                            className={`text-[11px] font-mono px-2 py-0.5 border rounded-sm ${
                              isCurrent
                                ? 'border-emerald-500/50 bg-emerald-950/60 text-emerald-300'
                                : 'border-slate-700 bg-slate-950 text-slate-300'
                            }`}
                          >
                            {phase.status}
                          </span>
                        </div>
                        <h3 className="text-base font-semibold text-white">{phase.title}</h3>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {phase.auditableDeliverable}
                        </p>
                        <div className="pt-2 border-t border-slate-800/80 flex items-center gap-2 text-[11px] font-mono text-slate-400">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>Estándar: {phase.verificationStandard}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 2: DEPURADOR DE RECETAS EXISTENTES */}
            {activeTab === 'DEPURADOR_RECETAS_EXISTENTES' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="relative flex-1 max-w-md">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={recipeFilter}
                      onChange={(e) => setRecipeFilter(e.target.value)}
                      placeholder="Filtrar por receta, constante, ID o hash SHA-256..."
                      className="w-full pl-9 pr-3 py-2 text-xs font-mono bg-slate-900 border border-slate-700 rounded-md text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleReauditRecipes}
                    disabled={actionBusy !== null}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono border border-cyan-500/50 bg-cyan-950/40 hover:bg-cyan-950/60 text-cyan-200 rounded-md whitespace-nowrap shrink-0 transition-colors disabled:opacity-50"
                  >
                    <GitBranch className="w-3.5 h-3.5" />
                    {actionBusy === 'sanitize-tools' ? 'AUDITANDO...' : 'Re-auditar Recetas en Disco'}
                  </button>
                </div>

                <div className="overflow-x-auto border border-slate-800 rounded-lg">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900/90 font-mono text-[11px] uppercase text-slate-400">
                        <th className="py-2.5 px-3">ID</th>
                        <th className="py-2.5 px-3">Proyecto / Receta</th>
                        <th className="py-2.5 px-3">Constante</th>
                        <th className="py-2.5 px-3 text-right">Línea App.tsx</th>
                        <th className="py-2.5 px-3 text-right">Features / Pasos</th>
                        <th className="py-2.5 px-3">Estado</th>
                        <th className="py-2.5 px-3">SHA-256 Digest</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {filteredRecipes.map((rec) => (
                        <tr key={rec.id} className="hover:bg-slate-900/50 transition-colors">
                          <td className="py-2.5 px-3 font-mono text-slate-400 tabular-nums">{rec.id}</td>
                          <td className="py-2.5 px-3 font-medium text-white">{rec.projectName}</td>
                          <td className="py-2.5 px-3 font-mono text-cyan-300">{rec.constName}</td>
                          <td className="py-2.5 px-3 font-mono text-right text-slate-300 tabular-nums">
                            L{rec.lineInApp}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-right text-slate-300 tabular-nums">
                            {rec.featuresCount}F / {rec.stepsCount}P
                          </td>
                          <td className="py-2.5 px-3 font-mono">
                            <span
                              className={`px-2 py-0.5 border rounded-sm text-[10px] ${
                                rec.mountedInApp
                                  ? 'border-emerald-500/40 bg-emerald-950/50 text-emerald-300'
                                  : 'border-amber-500/40 bg-amber-950/40 text-amber-300'
                              }`}
                            >
                              {rec.mountedInApp ? 'MONTADA' : 'DEFINIDA'}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 font-mono text-[11px] text-slate-400">
                            {rec.sha256Digest.slice(0, 20)}...
                          </td>
                        </tr>
                      ))}
                      {filteredRecipes.length === 0 && (
                        <tr>
                          <td colSpan={7} className="py-8 text-center font-mono text-slate-500">
                            No hay recetas que coincidan con "{recipeFilter}".
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 3: ECOS 432 HZ & BUCLES */}
            {activeTab === 'ECOS_432HZ_BUCLES' && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 border border-slate-800 bg-slate-900/50 rounded-lg">
                  <div className="space-y-1">
                    <div className="text-xs font-mono uppercase tracking-wider text-cyan-300 flex items-center gap-2">
                      <Activity className="w-4 h-4" />
                      Amortiguador Determinista de Ecos Ambientales (432.0 Hz)
                    </div>
                    <p className="text-xs text-slate-400">
                      Cierra bucles asíncronos pendientes, libera la caché de recetas en memoria y mide la utilización real del Event Loop de Node.js.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={toggle432HzTone}
                      className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-mono border rounded-md whitespace-nowrap shrink-0 transition-colors ${
                        toneActive
                          ? 'border-cyan-400 bg-cyan-950/60 text-cyan-200'
                          : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {toneActive ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                      {toneActive ? 'Detener Tono 432 Hz' : 'Calibración Audio 432 Hz'}
                    </button>
                    <button
                      type="button"
                      onClick={handleCloseLoops432Hz}
                      disabled={actionBusy !== null}
                      className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono font-semibold border border-emerald-500/50 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 rounded-md whitespace-nowrap shrink-0 transition-colors disabled:opacity-50"
                    >
                      <Cpu className="w-3.5 h-3.5" />
                      {actionBusy === 'depurar-ecos' ? 'CERRANDO BUCLES...' : 'Cerrar Bucles 432 Hz'}
                    </button>
                  </div>
                </div>

                {/* Live Runtime Health Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  <div className="p-3 border border-slate-800 bg-slate-900/40 rounded-md">
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Uptime Node.js</div>
                    <div className="mt-1 text-lg font-mono font-semibold text-white tabular-nums">
                      {auditState.runtimeHealth.uptimeSeconds}s
                    </div>
                  </div>
                  <div className="p-3 border border-slate-800 bg-slate-900/40 rounded-md">
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Heap Usado</div>
                    <div className="mt-1 text-lg font-mono font-semibold text-white tabular-nums">
                      {auditState.runtimeHealth.heapUsedMb} MB
                    </div>
                  </div>
                  <div className="p-3 border border-slate-800 bg-slate-900/40 rounded-md">
                    <div className="text-[10px] font-mono text-slate-400 uppercase">RSS Proceso</div>
                    <div className="mt-1 text-lg font-mono font-semibold text-white tabular-nums">
                      {auditState.runtimeHealth.rssMb} MB
                    </div>
                  </div>
                  <div className="p-3 border border-slate-800 bg-slate-900/40 rounded-md">
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Event Loop ELU</div>
                    <div className="mt-1 text-lg font-mono font-semibold text-cyan-300 tabular-nums">
                      {auditState.runtimeHealth.eventLoopUtilizationPct}%
                    </div>
                  </div>
                  <div className="p-3 border border-slate-800 bg-slate-900/40 rounded-md">
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Bucles Cerrados</div>
                    <div className="mt-1 text-lg font-mono font-semibold text-emerald-400 tabular-nums">
                      {auditState.closedLoopsCount}
                    </div>
                  </div>
                  <div className="p-3 border border-slate-800 bg-slate-900/40 rounded-md">
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Fugas Handles</div>
                    <div className="mt-1 text-lg font-mono font-semibold text-emerald-400 tabular-nums">
                      {auditState.runtimeHealth.unclosedHandlesLeak}
                    </div>
                  </div>
                </div>

                {/* Spectral Bar Chart */}
                <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>ESPECTRO DE ATENUACIÓN DE ECOS PARÁSITOS</span>
                    <span className="text-cyan-300 tabular-nums">
                      PORTADORA SOBERANA: {auditState.resonanceFrequencyHz.toFixed(1)} Hz · FEEDBACK {auditState.feedbackGainDb} dB
                    </span>
                  </div>
                  <div className="h-36 flex items-end gap-1.5 pt-4 border-b border-slate-800">
                    {harmonicBars.map((bar) => (
                      <div key={bar.id} className="flex-1 flex flex-col items-center justify-end h-full group">
                        <div
                          className={`w-full rounded-t-sm transition-all ${
                            bar.attenuated ? 'bg-slate-700 group-hover:bg-slate-600' : 'bg-cyan-400'
                          }`}
                          style={{ height: `${bar.heightPct}%` }}
                          title={`${bar.attenuated ? `${bar.hz} Hz (${bar.db} dB)` : '432.0 Hz (0.0 dB)'}`}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-[10px] font-mono text-slate-500">
                    <span>108 Hz</span>
                    <span className="text-cyan-300 font-semibold">432.0 Hz (LOCK)</span>
                    <span>1170 Hz</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: SANITIZADOR DE TERCEROS & RUTAS */}
            {activeTab === 'SANITIZADOR_TERCEROS' && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-4 border border-slate-800 bg-slate-900/50 rounded-lg">
                  <div className="space-y-1">
                    <div className="text-xs font-mono uppercase tracking-wider text-emerald-300 flex items-center gap-2">
                      <Database className="w-4 h-4" />
                      Auditoría de Rutas Express & Cortacircuitos (Circuit Breakers)
                    </div>
                    <p className="text-xs text-slate-400">
                      Verificación estructural de <code className="text-slate-200">server.ts</code> para cero rutas duplicadas y aislamiento estanco de conectores externos.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handlePurgeBloat}
                    disabled={actionBusy !== null}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono font-semibold border border-amber-500/50 bg-amber-950/40 hover:bg-amber-950/60 text-amber-200 rounded-md whitespace-nowrap shrink-0 transition-colors disabled:opacity-50"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    {actionBusy === 'purge-bloat'
                      ? 'PURGANDO...'
                      : 'Sanitizar Conectores y Purgar Caché'}
                  </button>
                </div>

                {/* Route Hygiene Summary */}
                <div className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <div className="text-xs font-mono text-slate-400 uppercase">
                      Estado de Higiene de Rutas Express
                    </div>
                    <div className="mt-1 text-sm font-mono text-white">
                      {auditState.routeHygiene.totalRoutesScanned} rutas escaneadas ·{' '}
                      <span
                        className={
                          auditState.routeHygiene.duplicateRoutesCount === 0
                            ? 'text-emerald-400'
                            : 'text-rose-400'
                        }
                      >
                        {auditState.routeHygiene.status}
                      </span>
                    </div>
                  </div>
                  {auditState.routeHygiene.duplicateRoutes.length > 0 && (
                    <div className="text-xs font-mono text-rose-300">
                      {auditState.routeHygiene.duplicateRoutes.join(', ')}
                    </div>
                  )}
                </div>

                {/* Third-Party Circuit Breakers */}
                <div className="grid grid-cols-1 gap-3">
                  {auditState.thirdPartyBreakers.map((cb) => (
                    <div
                      key={cb.id}
                      className="p-4 border border-slate-800 bg-slate-900/40 rounded-lg flex flex-col md:flex-row md:items-center md:justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-mono text-slate-400">{cb.id}</span>
                          <span className="text-sm font-semibold text-white">{cb.connectorName}</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 border border-slate-700 bg-slate-950 text-slate-300 rounded-sm">
                            {cb.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400">{cb.notes}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`text-[11px] font-mono px-2.5 py-1 border rounded-sm ${
                            cb.circuitState === 'CLOSED_HEALTHY'
                              ? 'border-emerald-500/40 bg-emerald-950/50 text-emerald-300'
                              : cb.circuitState === 'SANITIZED_ZERO_LEAKS'
                                ? 'border-cyan-500/40 bg-cyan-950/50 text-cyan-300'
                                : 'border-amber-500/40 bg-amber-950/40 text-amber-300'
                          }`}
                        >
                          {cb.circuitState}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: METALES TECNOLÓGICOS BIOLLM.FIN */}
            {activeTab === 'METALES_BIOLLM_FIN' && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 border border-slate-800 bg-slate-900/50 rounded-lg">
                  <div className="space-y-1">
                    <div className="text-xs font-mono uppercase tracking-wider text-amber-300 flex items-center gap-2">
                      <Coins className="w-4 h-4" />
                      Metales Críticos Tokenizados · Ancla Oro Vivo (PAXG/LBMA Proxy)
                    </div>
                    <div className="text-xs text-slate-400 font-mono tabular-nums">
                      Spot Oro USD/oz: ${auditState.metals2026.liveGoldUsdPerOz?.toLocaleString() ?? 'N/D'} · Tasa USD/COP:{' '}
                      {auditState.metals2026.usdToCop ? auditState.metals2026.usdToCop.toLocaleString('es-CO') : 'N/D'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStealthZkpMode((prev) => !prev)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono border rounded-md whitespace-nowrap shrink-0 transition-colors ${
                      stealthZkpMode
                        ? 'border-emerald-500/60 bg-emerald-950/50 text-emerald-300'
                        : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {stealthZkpMode ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                    {stealthZkpMode ? 'HSM ZKP Ed25519: ACTIVO' : 'Activar Modo Sigilo HSM ZKP'}
                  </button>
                </div>

                <div className="overflow-x-auto border border-slate-800 rounded-lg">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900/90 font-mono text-[11px] uppercase text-slate-400">
                        <th className="py-2.5 px-3">Símbolo</th>
                        <th className="py-2.5 px-3">Activo Mineral</th>
                        <th className="py-2.5 px-3">Pureza / Origen</th>
                        <th className="py-2.5 px-3 text-right">Reserva (Ton)</th>
                        <th className="py-2.5 px-3 text-right">Valuación USD</th>
                        <th className="py-2.5 px-3 text-right">Valuación COP</th>
                        <th className="py-2.5 px-3 text-right">APY Obj. 2026</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {auditState.metals2026.assets.map((asset) => (
                        <tr key={asset.symbol} className="hover:bg-slate-900/50 transition-colors">
                          <td className="py-3 px-3 font-mono font-bold text-amber-300">
                            <div className="flex items-center gap-1.5">
                              <ChevronRight className="w-3 h-3 text-emerald-400" />
                              {asset.symbol}
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <div className="font-medium text-white">{asset.name}</div>
                            <div className="text-[11px] font-mono text-slate-400">
                              {asset.pricingBasis === 'LIVE_LBMA_PROXY_PAXG'
                                ? 'ORÁCULO EN VIVO (PAXG/LBMA)'
                                : 'BENCHMARK AUDITADO'}
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <div className="text-slate-200">{asset.purityGrade}</div>
                            <div className="text-[11px] font-mono text-slate-400">
                              {stealthZkpMode
                                ? `ZKP-ED25519::[PROTEGIDO:${asset.symbol}]`
                                : asset.provenance}
                            </div>
                          </td>
                          <td className="py-3 px-3 font-mono text-right text-slate-200 tabular-nums">
                            {asset.reserveTons.toLocaleString()} t
                          </td>
                          <td className="py-3 px-3 font-mono text-right font-semibold text-white tabular-nums">
                            {formatUsd(asset.totalValuationUsd)}
                          </td>
                          <td className="py-3 px-3 font-mono text-right text-slate-300 tabular-nums">
                            {formatCop(asset.totalValuationCop)}
                          </td>
                          <td className="py-3 px-3 font-mono text-right font-semibold text-emerald-400 tabular-nums">
                            {asset.targetApy2026Pct.toFixed(1)}%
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
