import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Radar,
  ShieldCheck,
  TrendingUp,
  Cpu,
  Sliders,
  Sparkles,
  RefreshCw,
  KeyRound,
  Layers,
  Globe,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  Send,
  Lock,
  BellRing,
  BookOpen
} from 'lucide-react';
import { cn } from '../lib/utils';
import { safeJson } from './reynax/types';
import { WebPushNotificationCenter } from './WebPushNotificationCenter';
import type {
  SentinelCoreDashboardState,
  SentinelDomain,
  SentinelFrequencyFilter,
  StrategicIntelSignal,
  MirrorEchoAnalysisResult
} from '../server/sentinelCoreStrategicEngine';

type SentinelTabId =
  | 'STRATEGIC_RADAR'
  | 'SOLO_BRAND_IMPACT'
  | 'FREQUENCY_MIRROR'
  | 'AUTH_ROADMAP_PUSH';

const DOMAIN_META: Record<
  SentinelDomain,
  { label: string; shortLabel: string; accentClass: string; borderClass: string }
> = {
  AI_POLICY: {
    label: 'Políticas IA y Regulación',
    shortLabel: 'Políticas IA',
    accentClass: 'text-amber-300',
    borderClass: 'border-amber-700/60 bg-amber-950/30'
  },
  INFRASTRUCTURE: {
    label: 'Infraestructura y Cómputo',
    shortLabel: 'Infraestructura',
    accentClass: 'text-cyan-300',
    borderClass: 'border-cyan-700/60 bg-cyan-950/30'
  },
  MARKETS: {
    label: 'Mercados y Marcas 24/7',
    shortLabel: 'Mercados',
    accentClass: 'text-emerald-300',
    borderClass: 'border-emerald-700/60 bg-emerald-950/30'
  },
  EMERGING_TECH: {
    label: 'Tecnología Emergente',
    shortLabel: 'Tech Emergente',
    accentClass: 'text-violet-300',
    borderClass: 'border-violet-700/60 bg-violet-950/30'
  }
};

const SENTINEL_ROADMAP = [
  {
    step: 1,
    title: 'Capa de ingesta de datos con anonimización en tiempo real',
    detail:
      'Captura 24/7 de cambios regulatorios, infraestructura cloud/edge y señales de mercado sin registrar PII del operador.'
  },
  {
    step: 2,
    title: 'Motor NLP y vectorización semántica (Pinecone + PostgreSQL)',
    detail:
      'Indexación en 384 dimensiones para medir similitud de tendencias políticas, financieras y tecnológicas al instante.'
  },
  {
    step: 3,
    title: 'Capa de seguridad con Auth0 biométrico FIDO2 y tokens efímeros',
    detail:
      'Tokens de sesión de corta duración (300s) con rotación automática y cifrado de extremo a extremo.'
  },
  {
    step: 4,
    title: 'Panel de control con Filtro de Frecuencia y Mirroring Ético',
    detail:
      'Control soberano de banda Hz y corte de ruido para procesar ecos estratégicos en RAM volátil (0 bytes retenidos).'
  },
  {
    step: 5,
    title: 'Resiliencia multiregión AWS Kubernetes y auditoría de privacidad',
    detail:
      'Agentes autónomos distribuidos en Frankfurt, Virginia y Tokio orquestados vía GitHub Actions CI/CD.'
  }
];

const INTEGRATED_STACK_LAYERS = [
  {
    layer: 'Frontend Reactivo',
    tech: 'Next.js 14 / React 19 + Tailwind CSS + Framer Motion',
    role: 'Observabilidad 24/7 de baja latencia para marcas unipersonales'
  },
  {
    layer: 'Backend Event-Driven',
    tech: 'Node.js + NestJS / Express Microservices',
    role: 'Orquestación de agentes autónomos y barridos continuos'
  },
  {
    layer: 'Datos Vectoriales y Relacionales',
    tech: 'Vector DB (Pinecone 384D) + PostgreSQL',
    role: 'Similitud semántica de tendencias y modelos financieros auditables'
  },
  {
    layer: 'Identidad Soberana',
    tech: 'Auth0 + Biometric FIDO2 + Tokens Efímeros',
    role: 'Autenticación fuerte sin persistencia de intenciones (Mirroring)'
  },
  {
    layer: 'Despliegue Cloud',
    tech: 'AWS Kubernetes Multiregión + GitHub Actions CI/CD',
    role: 'Disponibilidad continua en eu-central-1, us-east-1 y ap-northeast-1'
  }
];

const QUICK_ECHO_PROMPTS = [
  '¿Cómo proteger propiedad intelectual de algoritmos frente a nuevas políticas de IA?',
  '¿Qué modelo unipersonal ofrece mayor margen neto operando 24/7 con bajo OPEX?',
  '¿Hacia dónde va la infraestructura Edge + NPU y el cómputo soberano?'
];

export const LuminaxSentinelCore: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SentinelTabId>('STRATEGIC_RADAR');
  const [state, setState] = useState<SentinelCoreDashboardState | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [selectedSignalId, setSelectedSignalId] = useState<string | null>(null);
  const [domainViewFilter, setDomainViewFilter] = useState<'ALL' | SentinelDomain>('ALL');

  // Interactive Sovereign Frequency Filter draft state
  const [frequencyHz, setFrequencyHz] = useState<number>(144);
  const [noiseCutoffPct, setNoiseCutoffPct] = useState<number>(40);
  const [focusDomains, setFocusDomains] = useState<SentinelDomain[]>([
    'AI_POLICY',
    'INFRASTRUCTURE',
    'MARKETS',
    'EMERGING_TECH'
  ]);
  const [horizon, setHorizon] = useState<SentinelFrequencyFilter['horizon']>('90D');

  // Volatile Mirror Echo state (plaintext cleared immediately upon send)
  const [echoQuery, setEchoQuery] = useState<string>('');
  const [echoResult, setEchoResult] = useState<MirrorEchoAnalysisResult | null>(null);
  const [localTtlCounter, setLocalTtlCounter] = useState<number>(300);

  const loadState = useCallback(async (syncControls = false) => {
    setErrorMsg(null);
    try {
      const res = await fetch('/api/sentinel-core/state');
      const data = await safeJson<{ success: boolean; state: SentinelCoreDashboardState }>(res);
      setState(data.state);
      setLocalTtlCounter(data.state.session.ttlRemainingSeconds);
      if (syncControls) {
        setFrequencyHz(data.state.filter.frequencyHz);
        setNoiseCutoffPct(data.state.filter.noiseCutoffPct);
        setFocusDomains(data.state.filter.focusDomains);
        setHorizon(data.state.filter.horizon);
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Error conectando con el núcleo Luminax Sentinel Core.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadState(true);
  }, [loadState]);

  // Live 1s countdown for ephemeral Auth0 FIDO2 session TTL
  useEffect(() => {
    const timer = setInterval(() => {
      setLocalTtlCounter((prev) => (prev <= 1 ? 300 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const visibleSignals = useMemo(() => {
    if (!state) return [];
    if (domainViewFilter === 'ALL') return state.signals;
    return state.signals.filter((s) => s.domain === domainViewFilter);
  }, [state, domainViewFilter]);

  const selectedSignal: StrategicIntelSignal | null = useMemo(() => {
    if (!visibleSignals.length) return null;
    if (selectedSignalId) {
      const found = visibleSignals.find((s) => s.signalId === selectedSignalId);
      if (found) return found;
    }
    return visibleSignals[0];
  }, [visibleSignals, selectedSignalId]);

  const handleAgentSweep = async () => {
    setBusyAction('sweep');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/sentinel-core/sweep', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const data = await safeJson<{ success: boolean; state: SentinelCoreDashboardState }>(res);
      setState(data.state);
      setLocalTtlCounter(data.state.session.ttlRemainingSeconds);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Error ejecutando barrido estratégico 24/7.'
      );
    } finally {
      setBusyAction(null);
    }
  };

  const handleApplyFrequencyFilter = async () => {
    setBusyAction('filter');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/sentinel-core/filter', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          frequencyHz,
          noiseCutoffPct,
          focusDomains,
          horizon
        })
      });
      const data = await safeJson<{ success: boolean; state: SentinelCoreDashboardState }>(res);
      setState(data.state);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Error actualizando Filtro de Frecuencia.'
      );
    } finally {
      setBusyAction(null);
    }
  };

  const handleRotateSession = async () => {
    setBusyAction('rotate');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/sentinel-core/session/rotate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const data = await safeJson<{ success: boolean; state: SentinelCoreDashboardState }>(res);
      setState(data.state);
      setLocalTtlCounter(data.state.session.ttlRemainingSeconds);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error rotando sesión efímera.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleMirrorEchoSubmit = async (rawInput?: string) => {
    const queryToSend = (rawInput ?? echoQuery).trim();
    if (queryToSend.length < 4) {
      setErrorMsg('Ingresa al menos 4 caracteres para analizar el eco estratégico.');
      return;
    }
    setBusyAction('echo');
    setErrorMsg(null);
    // Clear plaintext immediately to uphold Ethical Privacy Mirroring in the UI
    setEchoQuery('');
    try {
      const res = await fetch('/api/sentinel-core/mirror-echo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryToSend })
      });
      const data = await safeJson<{ success: boolean; result: MirrorEchoAnalysisResult }>(res);
      setEchoResult(data.result);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Error procesando eco vectorial en RAM volátil.'
      );
    } finally {
      setBusyAction(null);
    }
  };

  const toggleFocusDomain = (domain: SentinelDomain) => {
    setFocusDomains((prev) => {
      if (prev.includes(domain)) {
        return prev.length > 1 ? prev.filter((d) => d !== domain) : prev;
      }
      return [...prev, domain];
    });
  };

  if (loading && !state) {
    return (
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 text-slate-300 font-mono text-sm">
        Inicializando Luminax Sentinel Core 24/7...
      </div>
    );
  }

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl text-slate-100 overflow-hidden shadow-2xl">
      {/* Header Bar */}
      <div className="border-b border-slate-800 bg-slate-900/70 px-5 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <Radar className="w-5 h-5 text-cyan-400 shrink-0" />
            <h2 className="text-lg font-semibold tracking-tight text-white">
              Luminax Sentinel Core — Inteligencia Adaptativa 24/7
            </h2>
          </div>
          <p className="text-xs text-slate-400 max-w-3xl">
            Vigilancia continua de políticas de IA, estructuras regulatorias, mercados y fronteras
            tecnológicas bajo soberanía de datos y Privacidad Ética Mirroring.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="px-3 py-1.5 rounded-sm border border-slate-700 bg-slate-950/90 text-xs font-mono tabular-nums text-slate-300">
            Barrido #{state?.sweepSequence ?? 1} · TTL Auth0:{' '}
            <span className="text-emerald-400 font-semibold">{localTtlCounter}s</span>
          </div>
          <button
            type="button"
            onClick={handleAgentSweep}
            disabled={busyAction !== null}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-sm bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-semibold text-xs whitespace-nowrap shrink-0 transition-colors"
          >
            <RefreshCw className={cn('w-3.5 h-3.5', busyAction === 'sweep' && 'animate-spin')} />
            <span>Ejecutar Barrido 24/7</span>
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      {state && (
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-800 border-b border-slate-800 bg-slate-950">
          <div className="px-5 py-3.5">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">
              Índice Macro Adaptativo
            </div>
            <div className="mt-1 text-2xl font-mono font-semibold tabular-nums text-cyan-300">
              {state.summary.macroAdaptiveIndexPct}%
            </div>
            <div className="text-[11px] text-slate-500">
              {state.summary.filteredSignalsCount} de {state.summary.activeSignalsCount} señales
              en banda
            </div>
          </div>

          <div className="px-5 py-3.5">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">
              Preparación Marca Unipersonal
            </div>
            <div className="mt-1 text-2xl font-mono font-semibold tabular-nums text-emerald-300">
              {state.summary.soloBrandReadinessPct}%
            </div>
            <div className="text-[11px] text-slate-500">
              Impulso promedio {state.summary.avgTrendMomentumPct}%
            </div>
          </div>

          <div className="px-5 py-3.5">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">
              Sintonía Frecuencia / Vector
            </div>
            <div className="mt-1 text-2xl font-mono font-semibold tabular-nums text-violet-300">
              {state.filter.frequencyHz} Hz
            </div>
            <div className="text-[11px] text-slate-500 font-mono">
              Pinecone {state.summary.vectorDimensions}D · Horizonte {state.filter.horizon}
            </div>
          </div>

          <div className="px-5 py-3.5">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">
              Persistencia de Intención
            </div>
            <div className="mt-1 text-2xl font-mono font-semibold tabular-nums text-slate-100">
              {state.session.intentRetentionBytes} Bytes
            </div>
            <div className="text-[11px] text-emerald-400">
              Mirroring ético en RAM volátil
            </div>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap border-b border-slate-800 bg-slate-900/40 px-4 pt-2 gap-1">
        {(
          [
            { id: 'STRATEGIC_RADAR', label: 'Radar Político, Tech & Mercados', icon: Radar },
            { id: 'SOLO_BRAND_IMPACT', label: 'Impacto Marca 24/7 & Agentes AWS', icon: TrendingUp },
            { id: 'FREQUENCY_MIRROR', label: 'Filtro de Frecuencia & Espejo NLP', icon: Sliders },
            { id: 'AUTH_ROADMAP_PUSH', label: 'Stack, Auth0 FIDO2 & Alertas', icon: ShieldCheck }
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
                  ? 'border-cyan-400 text-cyan-300 bg-slate-900/80'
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
        <AnimatePresence mode="wait">
          {activeTab === 'STRATEGIC_RADAR' && state && (
            <motion.div
              key="STRATEGIC_RADAR"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="space-y-4"
            >
              {/* Domain quick filter */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setDomainViewFilter('ALL')}
                    className={cn(
                      'px-2.5 py-1.5 text-xs font-mono rounded-sm border whitespace-nowrap shrink-0 transition-colors',
                      domainViewFilter === 'ALL'
                        ? 'border-cyan-500 bg-cyan-950/50 text-cyan-200'
                        : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200'
                    )}
                  >
                    Todos ({state.signals.length})
                  </button>
                  {(['AI_POLICY', 'INFRASTRUCTURE', 'MARKETS', 'EMERGING_TECH'] as SentinelDomain[]).map(
                    (dom) => {
                      const count = state.signals.filter((s) => s.domain === dom).length;
                      return (
                        <button
                          key={dom}
                          type="button"
                          onClick={() => setDomainViewFilter(dom)}
                          className={cn(
                            'px-2.5 py-1.5 text-xs font-mono rounded-sm border whitespace-nowrap shrink-0 transition-colors',
                            domainViewFilter === dom
                              ? DOMAIN_META[dom].borderClass + ' ' + DOMAIN_META[dom].accentClass
                              : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200'
                          )}
                        >
                          {DOMAIN_META[dom].shortLabel} ({count})
                        </button>
                      );
                    }
                  )}
                </div>

                <div className="text-xs text-slate-400 font-mono">
                  Corte de ruido: {state.filter.noiseCutoffPct}% · Último pulso:{' '}
                  {new Date(state.generatedAt).toLocaleTimeString()}
                </div>
              </div>

              {/* Split View: Signals Table + Deep Learning Inspector */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 border border-slate-800 rounded-sm bg-slate-900/40 divide-y divide-slate-800">
                  {visibleSignals.length === 0 ? (
                    <div className="p-5 text-xs text-slate-400">
                      Ninguna señal supera el umbral actual del Filtro de Frecuencia. Ajusta los Hz
                      o amplía los dominios activos en la pestaña Filtro de Frecuencia.
                    </div>
                  ) : (
                    visibleSignals.map((sig) => {
                      const active = selectedSignal?.signalId === sig.signalId;
                      const meta = DOMAIN_META[sig.domain];
                      return (
                        <button
                          key={sig.signalId}
                          type="button"
                          onClick={() => setSelectedSignalId(sig.signalId)}
                          className={cn(
                            'w-full text-left px-4 py-3 transition-colors flex items-start justify-between gap-3',
                            active ? 'bg-slate-900 border-l-2 border-l-cyan-400' : 'hover:bg-slate-900/60'
                          )}
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                              <span className="text-slate-500">{sig.signalId}</span>
                              <span className={meta.accentClass}>{meta.shortLabel}</span>
                              <span className="text-slate-500">· {sig.region}</span>
                            </div>
                            <div className="text-sm font-medium text-slate-100 leading-snug">
                              {sig.title}
                            </div>
                          </div>

                          <div className="text-right shrink-0 font-mono tabular-nums">
                            <div className="text-sm font-semibold text-emerald-300">
                              {sig.financialImpactScore} pts
                            </div>
                            <div className="text-[11px] text-slate-400">
                              +{sig.trendMomentumPct}% · {sig.frequencyHz}Hz
                            </div>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>

                {/* Deep Learning & Strategic Synthesis Panel */}
                <div className="lg:col-span-5 border border-slate-800 rounded-sm bg-slate-900/60 p-4 space-y-4">
                  {selectedSignal ? (
                    <>
                      <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-3">
                        <div>
                          <div className="text-[11px] font-mono text-cyan-400">
                            COMPRENSIÓN Y APRENDIZAJE ACTIVO · {selectedSignal.signalId}
                          </div>
                          <h3 className="mt-1 text-sm font-semibold text-white">
                            {selectedSignal.title}
                          </h3>
                        </div>
                        <span className="font-mono text-xs tabular-nums text-slate-300 shrink-0">
                          Pol. {(selectedSignal.sentimentPolarity * 100).toFixed(0)}%
                        </span>
                      </div>

                      <div className="space-y-3 text-xs">
                        <div>
                          <div className="text-slate-400 font-medium mb-1">
                            Cambio Estructural / Político / Tecnológico
                          </div>
                          <p className="text-slate-200 leading-relaxed">
                            {selectedSignal.policyOrTechShift}
                          </p>
                        </div>

                        <div className="border-t border-slate-800 pt-3">
                          <div className="text-emerald-400 font-medium mb-1 flex items-center gap-1.5">
                            <ArrowUpRight className="w-3.5 h-3.5" />
                            <span>Oportunidad para Marca Unipersonal 24/7</span>
                          </div>
                          <p className="text-slate-200 leading-relaxed">
                            {selectedSignal.soloBrandOpportunity}
                          </p>
                        </div>

                        <div className="border-t border-slate-800 pt-3">
                          <div className="text-violet-300 font-medium mb-1 flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>Aprendizaje Estratégico</span>
                          </div>
                          <p className="text-slate-200 leading-relaxed">
                            {selectedSignal.learningInsight}
                          </p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-xs text-slate-400">
                      Selecciona una señal del radar para inspeccionar su impacto estratégico.
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'SOLO_BRAND_IMPACT' && state && (
            <motion.div
              key="SOLO_BRAND_IMPACT"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="space-y-6"
            >
              {/* Predictive Business & Financial Models Table */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white">
                    Análisis Predictivo de Impacto Financiero — Marcas Unipersonales 24/7
                  </h3>
                  <span className="text-xs font-mono text-slate-400">
                    Horizonte activo: {state.filter.horizon}
                  </span>
                </div>

                <div className="overflow-x-auto border border-slate-800 rounded-sm bg-slate-900/40">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900 text-slate-400 font-mono">
                        <th className="py-2.5 px-3">Modelo de Negocio</th>
                        <th className="py-2.5 px-3 text-right">Apalancamiento Ingresos</th>
                        <th className="py-2.5 px-3 text-right">Compresión OPEX</th>
                        <th className="py-2.5 px-3 text-right">Fricción Regulatoria</th>
                        <th className="py-2.5 px-3 text-right">Margen Neto Estimado</th>
                        <th className="py-2.5 px-3">Acción Recomendada</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {state.businessModels.map((model) => (
                        <tr key={model.modelName} className="hover:bg-slate-900/60">
                          <td className="py-3 px-3 font-medium text-slate-100">
                            {model.modelName}
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums text-cyan-300">
                            +{model.revenueLeveragePct}%
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums text-emerald-300">
                            -{model.opexCompressionPct}%
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums text-amber-300">
                            {model.complianceFrictionPct}%
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-white">
                            {model.netMarginOutlookPct}%
                          </td>
                          <td className="py-3 px-3 text-slate-300 max-w-sm">
                            {model.recommendedAction}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Multi-Region AWS Autonomous Agents */}
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Globe className="w-4 h-4 text-cyan-400" />
                  <span>Orquestación de Agentes Autónomos Multiregión (AWS Kubernetes)</span>
                </h3>
                <div className="border border-slate-800 rounded-sm bg-slate-900/40 divide-y divide-slate-800">
                  {state.multiRegionAgents.map((agent) => (
                    <div
                      key={agent.agentId}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs"
                    >
                      <div>
                        <div className="font-mono text-cyan-300 font-semibold">
                          {agent.agentId} · {agent.awsRegion}
                        </div>
                        <div className="text-slate-300 mt-0.5">{agent.role}</div>
                      </div>
                      <div className="flex items-center gap-4 font-mono tabular-nums text-slate-300">
                        <span>Latencia: {agent.latencyMs} ms</span>
                        <span>Vectores: {agent.vectorsIndexed.toLocaleString()}</span>
                        <span className="text-emerald-400 font-semibold">{agent.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'FREQUENCY_MIRROR' && state && (
            <motion.div
              key="FREQUENCY_MIRROR"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5"
            >
              {/* Sovereign Frequency Filter Controls */}
              <div className="lg:col-span-5 border border-slate-800 rounded-sm bg-slate-900/50 p-4 space-y-4">
                <div className="border-b border-slate-800 pb-2.5">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-cyan-400" />
                    <span>Filtro de Frecuencia Soberano</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Filtra ruido mediático y sintoniza el flujo de señales según tu banda operativa.
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between font-mono mb-1">
                      <span className="text-slate-300">Frecuencia Central</span>
                      <span className="text-cyan-300 tabular-nums">{frequencyHz} Hz</span>
                    </div>
                    <input
                      type="range"
                      min={60}
                      max={240}
                      step={2}
                      value={frequencyHz}
                      onChange={(e) => setFrequencyHz(Number(e.target.value))}
                      className="w-full accent-cyan-400"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-mono mb-1">
                      <span className="text-slate-300">Corte de Ruido Informativo</span>
                      <span className="text-amber-300 tabular-nums">{noiseCutoffPct}%</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={85}
                      step={5}
                      value={noiseCutoffPct}
                      onChange={(e) => setNoiseCutoffPct(Number(e.target.value))}
                      className="w-full accent-amber-400"
                    />
                  </div>

                  <div>
                    <div className="text-slate-300 mb-1.5 font-medium">Horizonte Temporal</div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(['24H', '7D', '90D', '12M'] as const).map((h) => (
                        <button
                          key={h}
                          type="button"
                          onClick={() => setHorizon(h)}
                          className={cn(
                            'py-1.5 font-mono border rounded-sm text-xs transition-colors',
                            horizon === h
                              ? 'border-cyan-400 bg-cyan-950/60 text-cyan-200'
                              : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-200'
                          )}
                        >
                          {h}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-slate-300 mb-1.5 font-medium">Dominios Activos</div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(
                        ['AI_POLICY', 'INFRASTRUCTURE', 'MARKETS', 'EMERGING_TECH'] as SentinelDomain[]
                      ).map((dom) => {
                        const selected = focusDomains.includes(dom);
                        return (
                          <button
                            key={dom}
                            type="button"
                            onClick={() => toggleFocusDomain(dom)}
                            className={cn(
                              'px-2.5 py-2 text-left border rounded-sm text-[11px] font-mono transition-colors',
                              selected
                                ? DOMAIN_META[dom].borderClass + ' ' + DOMAIN_META[dom].accentClass
                                : 'border-slate-800 bg-slate-950 text-slate-500'
                            )}
                          >
                            {selected ? '[x] ' : '[ ] '}
                            {DOMAIN_META[dom].shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleApplyFrequencyFilter}
                    disabled={busyAction !== null}
                    className="w-full py-2 px-3 rounded-sm bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-semibold text-xs whitespace-nowrap shrink-0 transition-colors"
                  >
                    {busyAction === 'filter'
                      ? 'Sintonizando banda...'
                      : 'Aplicar Filtro de Frecuencia'}
                  </button>
                </div>
              </div>

              {/* Ethical Privacy Mirroring: Ephemeral Vector NLP Analyzer */}
              <div className="lg:col-span-7 border border-slate-800 rounded-sm bg-slate-900/50 p-4 space-y-4">
                <div className="border-b border-slate-800 pb-2.5 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-violet-400" />
                      <span>Privacidad Ética Mirroring — Analizador Vectorial en RAM</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Consulta tendencias de políticas, mercados o tecnología. Tu texto plano se
                      borra inmediatamente al enviarse (0 bytes de intención persistidos).
                    </p>
                  </div>
                  <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {QUICK_ECHO_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void handleMirrorEchoSubmit(prompt)}
                      disabled={busyAction !== null}
                      className="text-left text-[11px] px-2.5 py-1.5 rounded-sm border border-slate-700 bg-slate-950 hover:border-violet-500/70 text-slate-300 transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleMirrorEchoSubmit();
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={echoQuery}
                    onChange={(e) => setEchoQuery(e.target.value)}
                    placeholder="Escribe una pregunta sobre política IA, mercados, marca 24/7 o tecnología..."
                    className="flex-1 px-3 py-2 rounded-sm bg-slate-950 border border-slate-700 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-violet-400"
                  />
                  <button
                    type="submit"
                    disabled={busyAction !== null}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-violet-500 hover:bg-violet-400 disabled:opacity-50 text-slate-950 font-semibold text-xs whitespace-nowrap shrink-0 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Procesar Eco</span>
                  </button>
                </form>

                {echoResult ? (
                  <div className="border border-slate-800 rounded-sm bg-slate-950 p-3.5 space-y-3 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2 font-mono">
                      <span className="text-violet-300">{echoResult.echoId}</span>
                      <span className="text-emerald-400">
                        intentPersistedBytes: {echoResult.intentPersistedBytes}
                      </span>
                      <span className="text-cyan-300 tabular-nums">
                        Similitud Coseno: {echoResult.vectorCosineMatchPct}%
                      </span>
                      <span className="text-amber-300 tabular-nums">
                        Impacto Flujo: +{echoResult.projectedCashflowDeltaPct}%
                      </span>
                    </div>

                    <p className="text-slate-200 leading-relaxed">{echoResult.strategicSynthesis}</p>

                    <div className="space-y-1.5 pt-1">
                      <div className="text-[11px] font-mono text-slate-400">
                        SEÑALES VECTORIALES COINCIDENTES ({echoResult.sentimentLabel})
                      </div>
                      {echoResult.topMatchedSignals.map((m) => (
                        <div
                          key={m.signalId}
                          className="flex items-center justify-between gap-2 text-[11px] py-1 border-t border-slate-900"
                        >
                          <span className="text-slate-300 truncate">
                            {m.signalId} · {m.title}
                          </span>
                          <span className="font-mono tabular-nums text-cyan-300 shrink-0">
                            {m.similarityPct}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="border border-dashed border-slate-800 rounded-sm p-4 text-xs text-slate-400">
                    Envía una consulta o usa un acceso rápido superior para ejecutar una búsqueda
                    vectorial efímera contra el índice de inteligencia estratégica.
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'AUTH_ROADMAP_PUSH' && state && (
            <motion.div
              key="AUTH_ROADMAP_PUSH"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="space-y-6"
            >
              {/* Auth0 + FIDO2 Short-Lived Session + Stack Summary */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-5 border border-slate-800 rounded-sm bg-slate-900/50 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                      <KeyRound className="w-4 h-4 text-emerald-400" />
                      <span>Sesión Efímera Auth0 + FIDO2</span>
                    </h3>
                    <button
                      type="button"
                      onClick={handleRotateSession}
                      disabled={busyAction !== null}
                      className="px-2.5 py-1 rounded-sm border border-emerald-700 bg-emerald-950/50 hover:bg-emerald-900/60 text-emerald-300 text-xs font-mono whitespace-nowrap shrink-0 transition-colors"
                    >
                      Rotar Token
                    </button>
                  </div>

                  <div className="space-y-1.5 text-xs font-mono bg-slate-950 border border-slate-800 p-3 rounded-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Token ID:</span>
                      <span className="text-cyan-300">{state.session.sessionId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Protocolo:</span>
                      <span className="text-slate-200">{state.session.authProtocol}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Expiración Automática:</span>
                      <span className="text-emerald-400 tabular-nums">{localTtlCounter}s</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Retención de Intenciones:</span>
                      <span className="text-slate-200">
                        {state.session.intentRetentionBytes} Bytes
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 border border-slate-800 rounded-sm bg-slate-900/50 p-4 space-y-3">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Layers className="w-4 h-4 text-cyan-400" />
                    <span>Stack Tecnológico Integrado</span>
                  </h3>
                  <div className="divide-y divide-slate-800 border border-slate-800 rounded-sm bg-slate-950">
                    {INTEGRATED_STACK_LAYERS.map((item) => (
                      <div
                        key={item.layer}
                        className="px-3 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs"
                      >
                        <div>
                          <span className="font-semibold text-slate-200">{item.layer}: </span>
                          <span className="font-mono text-cyan-300">{item.tech}</span>
                        </div>
                        <span className="text-slate-400 text-[11px]">{item.role}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 5-Step Strategic Roadmap */}
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-violet-400" />
                  <span>Hoja de Ruta Estratégica (5 Fases Activas)</span>
                </h3>
                <div className="border border-slate-800 rounded-sm bg-slate-900/40 divide-y divide-slate-800">
                  {SENTINEL_ROADMAP.map((phase) => (
                    <div key={phase.step} className="px-4 py-3 flex items-start gap-3 text-xs">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold text-slate-100">
                          Fase {phase.step}: {phase.title}
                        </div>
                        <div className="text-slate-400 mt-0.5">{phase.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Integrated 24/7 WebPush Alert Channel */}
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <BellRing className="w-4 h-4 text-amber-400" />
                  <span>Canal de Alertas WebPush 24/7</span>
                </h3>
                <WebPushNotificationCenter />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
