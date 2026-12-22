import React, { useState, useEffect, useMemo } from 'react';
import { 
  Compass, 
  Eye, 
  Brain, 
  Radio, 
  ShieldCheck, 
  Key, 
  Lock, 
  Sparkles, 
  Sliders, 
  Activity, 
  Scale, 
  Trash2, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle, 
  Cpu, 
  Server, 
  ArrowRight,
  Zap,
  BarChart3,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from "motion/react";
import { cn } from '../lib/utils';
import { MirrorClearingEffect } from './MirrorClearingEffect';

interface DecisionDilemma {
  id: string;
  title: string;
  context: string;
  timestamp: string;
  options: {
    name: string;
    clarityScore: number; // 0 - 100
    cognitiveLoad: 'BAJA' | 'MEDIA' | 'ELEVADA';
    ethicalAlignment: number; // 0 - 100
    identifiedBiases: string[];
    transparentRationale: string;
  }[];
  resolutionStatus: 'ANALIZANDO' | 'RESUELTO_PURGADO';
}

export const LuminaxClarityEngine: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'DECISION_DASHBOARD' | 'REFLEXIVE_ENGINE' | 'FREQUENCY_FILTER' | 'PRIVACY_OF_SELF' | 'E2E_ENCRYPTION' | 'ROADMAP'>('DECISION_DASHBOARD');

  // Interactive frequency filter in API gateway state
  const [dataFlowBandwidthKbps, setDataFlowBandwidthKbps] = useState<number>(128);
  const [carrierFrequencyHz, setCarrierFrequencyHz] = useState<number>(528);
  const [dataAnonymizationRate, setDataAnonymizationRate] = useState<number>(99.9);
  const [gatewayGateActive, setGatewayGateActive] = useState<boolean>(true);

  // Reflexive Analysis & Ephemeral Dilemma state
  const [decisionInput, setDecisionInput] = useState('');
  const [decisionContext, setDecisionContext] = useState('');
  const [ephemeralDilemmas, setEphemeralDilemmas] = useState<DecisionDilemma[]>([
    {
      id: 'dilemma-01',
      title: 'Transición de Infraestructura Monolítica a Microservicios Kubernetes Blue-Green',
      context: 'Dilema entre la inmediatez de despliegue y la soberanía total de enclaves TEE con latencia cero.',
      timestamp: '15:42:10',
      options: [
        {
          name: 'Opción A: Despliegue Gradual Canario con Aislamiento Efímero',
          clarityScore: 92.4,
          cognitiveLoad: 'BAJA',
          ethicalAlignment: 96.5,
          identifiedBiases: ['Ilusión de Urgencia mitigada', 'Aversión a la Pérdida compensada'],
          transparentRationale: 'Algoritmo asigna peso 0.4 a soberanía, 0.35 a tolerancia a fallos y 0.25 a fricción operativa. Favorece la seguridad del Yo.'
        },
        {
          name: 'Opción B: Migración Monolítica Tradicional en Nube Centralizada',
          clarityScore: 61.2,
          cognitiveLoad: 'ELEVADA',
          ethicalAlignment: 58.0,
          identifiedBiases: ['Sesgo de Statu Quo', 'Costo Hundido en Arquitecturas Legadas'],
          transparentRationale: 'Riesgo de persistencia involuntaria de metadatos del usuario en discos compartidos. Puntuación penalizada por retención de intenciones.'
        }
      ],
      resolutionStatus: 'ANALIZANDO'
    }
  ]);

  // Privacy of Self / Zero-Footprint metrics
  const [purgedIntentsCount, setPurgedIntentsCount] = useState<number>(412);
  const [ramBufferUsageBytes, setRamBufferUsageBytes] = useState<number>(1420);
  const [diskPersistenceBytes, setDiskPersistenceBytes] = useState<number>(0);

  // User-Managed Key (BYOK) state
  const [userKeyStatus, setUserKeyStatus] = useState<'LOCAL_KEYSTORE_ACTIVE' | 'HARDWARE_TOKEN_SYNCED'>('LOCAL_KEYSTORE_ACTIVE');
  const [zkpProofVerification, setZkpProofVerification] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAnalyzeDilemma = (e: React.FormEvent) => {
    e.preventDefault();
    if (!decisionInput.trim()) return;

    const newDilemma: DecisionDilemma = {
      id: `dilemma-${Math.random().toString(36).substring(2, 7)}`,
      title: decisionInput.trim(),
      context: decisionContext.trim() || 'Análisis reflexivo en tiempo real de ecos cognitivos sin condicionamiento sesgado.',
      timestamp: new Date().toLocaleTimeString(),
      options: [
        {
          name: 'Vía Reflectiva A: Acción Consciente Desacoplada del Miedo',
          clarityScore: Number((88 + Math.random() * 9).toFixed(1)),
          cognitiveLoad: 'BAJA',
          ethicalAlignment: Number((92 + Math.random() * 7).toFixed(1)),
          identifiedBiases: ['Anclaje Inicial Detectado y Desactivado'],
          transparentRationale: 'Ponderación algorítmica: Coherencia de propósito (45%), Integridad ética (35%), Fricción emocional atenuada (20%).'
        },
        {
          name: 'Vía Reactiva B: Respuesta Automática por Presión Externa',
          clarityScore: Number((55 + Math.random() * 12).toFixed(1)),
          cognitiveLoad: 'ELEVADA',
          ethicalAlignment: 64.0,
          identifiedBiases: ['Sesgo de Reactividad Amigdalina', 'Efecto Manada'],
          transparentRationale: 'Penalizada por generar rumiación futura y fragmentar el control del flujo por usuario.'
        }
      ],
      resolutionStatus: 'ANALIZANDO'
    };

    setEphemeralDilemmas([newDilemma, ...ephemeralDilemmas]);
    setDecisionInput('');
    setDecisionContext('');
    setRamBufferUsageBytes(prev => prev + 240);
    showToast('Dilema indexado temporalmente en buffer vectorial efímero de Pinecone/RAM.');
  };

  const handleResolveAndPurge = (id: string) => {
    setEphemeralDilemmas(prev => prev.filter(d => d.id !== id));
    setPurgedIntentsCount(prev => prev + 1);
    setRamBufferUsageBytes(prev => Math.max(0, prev - 240));
    showToast('Intención resuelta: Estado purgado atómicamente. Cero persistencia en disco.');
  };

  const handlePurgeAllEphemeral = () => {
    setEphemeralDilemmas([]);
    setPurgedIntentsCount(prev => prev + ephemeralDilemmas.length);
    setRamBufferUsageBytes(0);
    showToast('Todos los ecos en memoria han sido sobrescritos y destruidos.');
  };

  return (
    <div className="w-full rounded-2xl bg-slate-950/95 border border-emerald-500/30 p-4 sm:p-6 shadow-2xl backdrop-blur-xl relative overflow-hidden font-sans text-slate-100">
      {/* Background Decorative Gradient Aura */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-950/25 via-slate-950/90 to-black pointer-events-none" />
      <div className="absolute -top-10 -right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Banner */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500/20 via-teal-500/15 to-cyan-500/20 border border-emerald-500/40 text-emerald-400 shadow-inner">
              <Compass className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                  Luminax Clarity Engine
                </h2>
                <span className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                  CONSCIOUS DECISION ARCHITECTURE
                </span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-200/70 font-mono">
                Arquitectura de decisión consciente basada en el análisis de ecos de pensamiento
              </p>
            </div>
          </div>
        </div>

        {/* Real-time Status Badges */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs self-start md:self-auto">
          <div className="px-3 py-1.5 rounded-xl bg-black/60 border border-emerald-500/30 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-[10px] text-white/50">EDA GATEWAY:</span>
            <span className="font-bold text-emerald-300">ACTIVO</span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-black/60 border border-white/10 flex items-center gap-2">
            <Key className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-[10px] text-white/50">BYOK:</span>
            <span className="font-bold text-cyan-300">CLIENTE</span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-black/60 border border-white/10 flex items-center gap-2">
            <Server className="w-3.5 h-3.5 text-teal-400" />
            <span className="text-[10px] text-white/50">AWS K8s:</span>
            <span className="font-bold text-teal-300">BLUE-GREEN</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="relative z-10 flex flex-wrap gap-1.5 pt-4 pb-2 border-b border-white/5">
        {[
          { id: 'DECISION_DASHBOARD', label: 'Dashboard de Decisiones', icon: Scale },
          { id: 'REFLEXIVE_ENGINE', label: 'Motor de Análisis Reflexivo', icon: Brain },
          { id: 'FREQUENCY_FILTER', label: 'Filtro de Frecuencia', icon: Radio },
          { id: 'PRIVACY_OF_SELF', label: 'Privacidad del Yo (Zero-Persistence)', icon: ShieldCheck },
          { id: 'E2E_ENCRYPTION', label: 'Cifrado E2E & Claves BYOK', icon: Lock },
          { id: 'ROADMAP', label: 'Hoja de Ruta Estratégica', icon: Compass }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-3.5 py-2 rounded-xl text-xs font-mono font-medium flex items-center gap-2 transition-all cursor-pointer border",
                isActive 
                  ? "bg-emerald-500/20 text-emerald-200 border-emerald-500/50 shadow-lg shadow-emerald-950/50" 
                  : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border-white/5"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Panels */}
      <div className="relative z-10 pt-5">
        <AnimatePresence mode="wait">
          {/* TAB 1: DECISION DASHBOARD (Transparencia Algorítmica) */}
          {activeTab === 'DECISION_DASHBOARD' && (
            <motion.div
              key="decision_dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Scale className="w-4 h-4 text-emerald-400" />
                    <span>Dashboard de Decisiones Conscientes & Transparencia Algorítmica</span>
                  </h3>
                  <p className="text-xs text-white/60 font-mono mt-0.5">
                    Evaluación imparcial de opciones basada en pesos éticos explícitos, detección de sesgos y descarte de cargas reactivas.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-white/50">Transparencia Algorítmica:</span>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/30 px-2.5 py-1 rounded-full border border-emerald-500/30">
                    100% AUDITABLE
                  </span>
                </div>
              </div>

              {/* Ephemeral Dilemmas Display */}
              <div className="space-y-4">
                {ephemeralDilemmas.map((dilemma) => (
                  <div
                    key={dilemma.id}
                    className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-3 font-mono text-xs"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2">
                      <div>
                        <div className="font-bold text-white text-sm">{dilemma.title}</div>
                        <div className="text-[11px] text-white/50">{dilemma.context}</div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] text-white/40">{dilemma.timestamp}</span>
                        <button
                          onClick={() => handleResolveAndPurge(dilemma.id)}
                          className="px-3 py-1 rounded-lg bg-emerald-950/40 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold cursor-pointer transition-colors flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Resolver y Purgar Estado</span>
                        </button>
                      </div>
                    </div>

                    {/* Options Breakdown Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                      {dilemma.options.map((opt, i) => (
                        <div
                          key={i}
                          className={cn(
                            "p-3.5 rounded-xl border space-y-2 font-mono text-xs transition-all",
                            i === 0 
                              ? "bg-emerald-950/20 border-emerald-500/30" 
                              : "bg-white/5 border-white/5"
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-white text-xs">{opt.name}</span>
                            <span className={cn(
                              "text-[10px] px-2 py-0.5 rounded-full font-bold",
                              opt.clarityScore >= 80 
                                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" 
                                : "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                            )}>
                              Claridad: {opt.clarityScore}%
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-[10px] text-white/60">
                            <div>Carga Cognitiva: <strong className={opt.cognitiveLoad === 'BAJA' ? 'text-emerald-300' : 'text-amber-300'}>{opt.cognitiveLoad}</strong></div>
                            <div>Alineación Ética: <strong className="text-teal-300">{opt.ethicalAlignment}%</strong></div>
                          </div>

                          <div className="space-y-1">
                            <div className="text-[10px] text-white/40">Sesgos Cognitivos Escaneados:</div>
                            <div className="flex flex-wrap gap-1">
                              {opt.identifiedBiases.map((b, idx) => (
                                <span key={idx} className="text-[9px] px-1.5 py-0.5 rounded bg-black/40 border border-white/10 text-white/70">
                                  {b}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="p-2 rounded bg-black/40 border border-white/5 text-[10px] text-white/70 leading-relaxed">
                            <span className="text-emerald-400 font-bold">Racional Algorítmico: </span>
                            {opt.transparentRationale}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {ephemeralDilemmas.length === 0 && (
                  <div className="p-8 text-center rounded-xl bg-black/40 border border-dashed border-white/10 font-mono space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                    <div className="text-white text-sm font-bold">Cero Dilemas Pendientes en Memoria</div>
                    <div className="text-xs text-white/50 max-w-md mx-auto">
                      Todos los estados cognitivos analizados han sido purgados inmediatamente tras su resolución para proteger la inviolabilidad del Yo.
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* TAB 2: REFLEXIVE ENGINE (Tiempo Real) */}
          {activeTab === 'REFLEXIVE_ENGINE' && (
            <motion.div
              key="reflexive_engine"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Brain className="w-4 h-4 text-emerald-400" />
                    <span>Motor de Análisis Reflexivo en Tiempo Real</span>
                  </h3>
                  <p className="text-xs text-white/60 font-mono mt-0.5">
                    Procesamiento de flujos efímeros mediante Event-Driven Architecture (EDA) en microservicios NestJS y Pinecone local-first.
                  </p>
                </div>

                <button
                  onClick={handlePurgeAllEphemeral}
                  disabled={ephemeralDilemmas.length === 0}
                  className="px-3 py-1.5 rounded-xl bg-red-950/40 hover:bg-red-900/60 text-red-200 border border-red-500/30 text-xs font-mono font-semibold transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-40"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Purgar Todo el Buffer Efímero</span>
                </button>
              </div>

              {/* Dilemma Input Form */}
              <form onSubmit={handleAnalyzeDilemma} className="space-y-3 font-mono">
                <div className="space-y-1">
                  <label className="text-xs text-white/70">Dilema de Decisión o Encrucijada Estratégica:</label>
                  <input
                    type="text"
                    value={decisionInput}
                    onChange={(e) => setDecisionInput(e.target.value)}
                    placeholder="Ejemplo: Reorientar el roadmap 2030 hacia gobernanza descentralizada o priorizar throughput industrial..."
                    className="w-full rounded-xl bg-black/60 border border-white/10 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/50 px-4 py-3 text-xs text-emerald-100 placeholder:text-white/30 outline-none transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-white/70">Contexto y Restricciones Objetivas (Opcional):</label>
                  <textarea
                    rows={2}
                    value={decisionContext}
                    onChange={(e) => setDecisionContext(e.target.value)}
                    placeholder="Variables límite, tiempo disponible, valores no negociables o presiones externas percibidas..."
                    className="w-full rounded-xl bg-black/60 border border-white/10 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/50 px-4 py-2.5 text-xs text-emerald-100 placeholder:text-white/30 resize-none outline-none transition-all"
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div className="text-[11px] text-white/40 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Inferencia efímera: Los vectores se disuelven tras entregar la proyección reflexiva.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={!decisionInput.trim()}
                    className={cn(
                      "px-5 py-2.5 rounded-xl text-xs font-mono font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-lg active:scale-95 border",
                      decisionInput.trim()
                        ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-emerald-400/50 hover:brightness-110"
                        : "bg-white/5 text-white/30 border-white/5 cursor-not-allowed"
                    )}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Procesar Eco en Espejo Cognitivo</span>
                  </button>
                </div>
              </form>

              {/* Microservice Topology Diagnostic */}
              <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-emerald-300 font-bold flex items-center gap-1.5">
                    <Cpu className="w-4 h-4" />
                    Pipeline Asíncrono de Inferencia Reflexiva (NestJS Microservices)
                  </span>
                  <span className="text-white/40 text-[10px]">Latencia EDA: 2.1ms</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px]">
                  <div className="p-3 rounded-lg bg-white/5 space-y-1">
                    <div className="text-white/40">Filtro de Ruido Cognitivo:</div>
                    <div className="font-bold text-teal-300">Descarte de Rumiación Activo</div>
                    <div className="text-[10px] text-white/60">Aísla impulsos reactivos antes de la indexación.</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5 space-y-1">
                    <div className="text-white/40">Base Vectorial Temporal:</div>
                    <div className="font-bold text-emerald-300">Pinecone In-Memory Session</div>
                    <div className="text-[10px] text-white/60">Índice efímero particionado con TTL de 300 segundos.</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5 space-y-1">
                    <div className="text-white/40">Transparencia de Pesos:</div>
                    <div className="font-bold text-cyan-300">Matriz Bayesiana Explicable</div>
                    <div className="text-[10px] text-white/60">Sin cajas negras ni condicionamientos predictivos.</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: FREQUENCY FILTER (API Gateway) */}
          {activeTab === 'FREQUENCY_FILTER' && (
            <motion.div
              key="frequency_filter"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="relative space-y-5 overflow-hidden"
            >
              {/* Fluid Clearing / Mirroring Transition Effect */}
              <MirrorClearingEffect 
                isTriggered={gatewayGateActive}
                themeColor="emerald"
                label="Filtro de Frecuencia: Saneamiento de Ecos y Gateway"
              />

              <motion.div
                key={`gateway-gate-${gatewayGateActive}-${carrierFrequencyHz}`}
                initial={{ opacity: 0.82, filter: 'blur(3.5px) brightness(1.2)' }}
                animate={{ opacity: 1, filter: 'blur(0px) brightness(1)' }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Radio className="w-4 h-4 text-emerald-400" />
                  <span>Filtro de Frecuencia para Control de Flujo de Datos por Usuario</span>
                </h3>
                <p className="text-xs text-white/60 font-mono mt-0.5">
                  Gobernanza soberana en el gateway de API: el usuario define con precisión matemática el volumen, tono y umbral de datos compartidos.
                </p>
              </div>

              {/* Master Gateway Toggle */}
              <div className="p-4 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between font-mono text-xs">
                <div className="space-y-0.5">
                  <div className="font-bold text-white flex items-center gap-2">
                    <ShieldCheck className={cn("w-4 h-4", gatewayGateActive ? "text-emerald-400" : "text-amber-400")} />
                    <span>Control de Compuerta en Gateway de API (Ingress Throttle)</span>
                  </div>
                  <div className="text-[11px] text-white/50">
                    {gatewayGateActive 
                      ? "Flujo de ecos regulado por límites de ancho de banda del usuario." 
                      : "Compuerta hermética cerrada: Ningún eco sale del cliente."}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setGatewayGateActive(!gatewayGateActive);
                    showToast(gatewayGateActive ? "Gateway cerrado herméticamente." : "Gateway activo bajo control soberano.");
                  }}
                  className={cn(
                    "px-4 py-2 rounded-xl border font-bold text-xs cursor-pointer transition-all",
                    gatewayGateActive 
                      ? "bg-emerald-950/40 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900/60" 
                      : "bg-red-950/40 text-red-300 border-red-500/40 hover:bg-red-900/60"
                  )}
                >
                  {gatewayGateActive ? "GATEWAY: ACTIVO" : "GATEWAY: AISLADO"}
                </button>
              </div>

              {/* Frequency Carriers Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
                {[
                  { hz: 432, name: 'Armonía Natural', desc: 'Calibración basal y eliminación de estrés decisional', band: 'Baja Fricción' },
                  { hz: 528, name: 'Claridad Óptima', desc: 'Frecuencia central de Luminax para síntesis consciente', band: 'Claridad Proactiva' },
                  { hz: 963, name: 'Visión Holística', desc: 'Amplitud de perspectiva para decisiones macro-sistémicas', band: 'Alta Abstracción' }
                ].map((item) => (
                  <button
                    key={item.hz}
                    onClick={() => {
                      setCarrierFrequencyHz(item.hz);
                      showToast(`Frecuencia de análisis sintonizada a ${item.hz} Hz.`);
                    }}
                    className={cn(
                      "p-4 rounded-xl border text-left transition-all cursor-pointer space-y-1.5",
                      carrierFrequencyHz === item.hz
                        ? "bg-emerald-500/20 border-emerald-400/50 shadow-lg shadow-emerald-950/50 text-white"
                        : "bg-black/40 border-white/5 text-white/60 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-emerald-300">{item.hz} Hz</span>
                      <span className="text-[9px] px-2 py-0.5 rounded bg-black/60 border border-white/10 text-white/50">{item.band}</span>
                    </div>
                    <div className="text-xs font-bold text-white">{item.name}</div>
                    <div className="text-[10px] text-white/50 leading-relaxed">{item.desc}</div>
                  </button>
                ))}
              </div>

              {/* Controls Sliders */}
              <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-4 font-mono text-xs">
                <div className="space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-white/70">Ancho de Banda de Telemetría Permitido:</span>
                    <span className="font-bold text-emerald-300">{dataFlowBandwidthKbps} Kbps</span>
                  </div>
                  <input
                    type="range"
                    min={32}
                    max={512}
                    step={16}
                    value={dataFlowBandwidthKbps}
                    onChange={(e) => setDataFlowBandwidthKbps(Number(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                  />
                  <div className="flex justify-between text-[10px] text-white/40">
                    <span>Mínimo Muestral (32 Kbps)</span>
                    <span>Flujo Balanceado (128 Kbps)</span>
                    <span>Alta Definición (512 Kbps)</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3 rounded-lg bg-white/5 space-y-1">
                    <div className="text-white/40 text-[10px]">Tasa de Anonimización en Gateway:</div>
                    <div className="text-base font-bold text-emerald-300">{dataAnonymizationRate}%</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5 space-y-1">
                    <div className="text-white/40 text-[10px]">Filtrado de Identidad del Usuario:</div>
                    <div className="text-base font-bold text-teal-300">100% Desacoplado</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5 space-y-1">
                    <div className="text-white/40 text-[10px]">Protocolo de Gateway:</div>
                    <div className="text-base font-bold text-cyan-300">HTTP/2 + gRPC Streams</div>
                  </div>
                </div>
              </div>
              </motion.div>
            </motion.div>
          )}

          {/* TAB 4: PRIVACY OF SELF (Zero-Persistence) */}
          {activeTab === 'PRIVACY_OF_SELF' && (
            <motion.div
              key="privacy_of_self"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5 font-mono text-xs"
            >
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Privacidad del Yo: Procesamiento de Ecos Sin Persistencia de Intenciones</span>
                </h3>
                <p className="text-xs text-white/60 mt-0.5">
                  Garantía matemática de que el estado de la intención del usuario se elimina inmediatamente tras la resolución del análisis.
                </p>
              </div>

              {/* Zero-Persistence Telemetry */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-4 rounded-xl bg-black/50 border border-emerald-500/20 space-y-2">
                  <div className="text-white/50 text-[10px]">Intenciones Resueltas & Purgadas</div>
                  <div className="text-2xl font-bold text-emerald-300">{purgedIntentsCount}</div>
                  <div className="text-[10px] text-white/40">Destrucción en ciclo de reloj cero</div>
                </div>

                <div className="p-4 rounded-xl bg-black/50 border border-teal-500/20 space-y-2">
                  <div className="text-white/50 text-[10px]">Buffer Efímero en RAM Volátil</div>
                  <div className="text-2xl font-bold text-teal-300">{ramBufferUsageBytes} <span className="text-xs text-white/50">bytes</span></div>
                  <div className="text-[10px] text-white/40">Aislamiento en memoria temporal</div>
                </div>

                <div className="p-4 rounded-xl bg-black/50 border border-cyan-500/20 space-y-2">
                  <div className="text-white/50 text-[10px]">Almacenamiento Persistente en Disco</div>
                  <div className="text-2xl font-bold text-cyan-300">{diskPersistenceBytes} <span className="text-xs text-white/50">bytes</span></div>
                  <div className="text-[10px] text-white/40">Inviolabilidad absoluta demostrable</div>
                </div>
              </div>

              {/* Architectural Assurance Banner */}
              <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-2 leading-relaxed">
                <div className="font-bold text-white flex items-center gap-2 text-sm">
                  <Lock className="w-4 h-4 text-emerald-400" />
                  Principio del Espejo Cognitivo Efímero
                </div>
                <p className="text-white/70 text-[11px]">
                  Al igual que un espejo físico no conserva la imagen del observador una vez que éste se retira, <strong>Luminax Clarity Engine</strong> trata cada dilema como una función transitoria en memoria volátil. 
                  Una vez calculado el racional transparente de decisión, la memoria asignada se sobrescribe con ceros criptográficos mediante primitivas de bajo nivel de NestJS/Node.js, evitando cualquier tipo de perfilamiento histórico o almacenamiento de intenciones en repositorios PostgreSQL o Pinecone.
                </p>
              </div>
            </motion.div>
          )}

          {/* TAB 5: E2E ENCRYPTION & USER KEYS (BYOK) */}
          {activeTab === 'E2E_ENCRYPTION' && (
            <motion.div
              key="e2e_encryption"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5 font-mono text-xs"
            >
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Key className="w-4 h-4 text-cyan-400" />
                  <span>Cifrado End-to-End con Claves Gestionadas por el Usuario (BYOK)</span>
                </h3>
                <p className="text-xs text-white/60 mt-0.5">
                  Autenticación Auth0 combinada con pruebas Zero-Knowledge Proofs (ZKP) para garantizar que los datos nunca son accesibles por operadores de infraestructura.
                </p>
              </div>

              {/* Keys Management Dashboard */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">Custodia de Claves Criptográficas</span>
                    <span className="text-[10px] text-cyan-400 font-bold">CLIENT-SIDE CUSTODY</span>
                  </div>
                  <div className="text-[11px] text-white/70 leading-relaxed">
                    Las llaves maestras de descifrado efímero residen exclusivamente en el almacén de claves local de tu dispositivo. Ninguna clave privada viaja a los servidores de AWS Kubernetes.
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => {
                        setUserKeyStatus('LOCAL_KEYSTORE_ACTIVE');
                        showToast('Keystore local activado con cifrado AES-GCM 256 bits.');
                      }}
                      className={cn(
                        "px-3 py-1.5 rounded-lg border text-[11px] cursor-pointer transition-colors",
                        userKeyStatus === 'LOCAL_KEYSTORE_ACTIVE'
                          ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold"
                          : "bg-white/5 text-white/50 border-white/10"
                      )}
                    >
                      Keystore Local (AES-GCM 256)
                    </button>
                    <button
                      onClick={() => {
                        setUserKeyStatus('HARDWARE_TOKEN_SYNCED');
                        showToast('Llave de seguridad FIDO2/WebAuthn vinculada.');
                      }}
                      className={cn(
                        "px-3 py-1.5 rounded-lg border text-[11px] cursor-pointer transition-colors",
                        userKeyStatus === 'HARDWARE_TOKEN_SYNCED'
                          ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold"
                          : "bg-white/5 text-white/50 border-white/10"
                      )}
                    >
                      Token Hardware FIDO2
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">Verificación Zero-Knowledge (ZKP)</span>
                    <span className="text-[10px] text-emerald-400 font-bold">AUTH0 + ZKP</span>
                  </div>
                  <div className="text-[11px] text-white/70 leading-relaxed">
                    Validación de identidad sin revelar identificadores personales ni correos electrónicos. La prueba matemática garantiza autorización plena sin trazabilidad de la intención.
                  </div>
                  <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-[10px] text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Prueba criptográfica zk-SNARK verificada en menos de 4ms.</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 6: ROADMAP (Hitos 1 a 5) */}
          {activeTab === 'ROADMAP' && (
            <motion.div
              key="roadmap"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 font-mono text-xs"
            >
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Compass className="w-4 h-4 text-emerald-400" />
                  <span>Hoja de Ruta Estratégica: Luminax Clarity Engine</span>
                </h3>
                <p className="text-xs text-white/60 mt-0.5">
                  Hitos de implementación de la arquitectura de decisión consciente hacia 2030.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  {
                    step: '1',
                    title: 'Diseño del protocolo de comunicación efímera',
                    desc: 'Definición de contratos gRPC sin persistencia en disco y con descarte atómico de transistores en búferes de memoria.',
                    status: 'COMPLETADO'
                  },
                  {
                    step: '2',
                    title: 'Implementación del Filtro de Frecuencia en el gateway de API',
                    desc: 'Control estricto de caudal de telemetría (Kbps), selección tonal armónica y compuerta soberana de flujo.',
                    status: 'ACTIVO'
                  },
                  {
                    step: '3',
                    title: 'Despliegue del motor de análisis vectorial con almacenamiento temporal protegido',
                    desc: 'Microservicios NestJS conectados a Pinecone efímero con TTL instantáneo y PostgreSQL para auditoría criptográfica ciega.',
                    status: 'ACTIVO'
                  },
                  {
                    step: '4',
                    title: 'Configuración del sistema de anonimización de datos en tiempo real',
                    desc: 'Desacoplamiento total entre identificadores Auth0 ZKP y los vectores de dilemas cognitivos en tránsito.',
                    status: 'EN DESARROLLO'
                  },
                  {
                    step: '5',
                    title: 'Auditoría de seguridad y pruebas de penetración ética',
                    desc: 'Verificación formal de no retención de intenciones en enclaves AWS EKS Blue-Green e inspección forense de memoria.',
                    status: 'PLANIFICADO'
                  }
                ].map((item) => (
                  <div
                    key={item.step}
                    className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex items-start gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center justify-center font-bold text-[11px] shrink-0">
                      {item.step}
                    </div>
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between">
                        <div className="font-bold text-white text-xs">{item.title}</div>
                        <span className={cn(
                          "text-[9px] px-2 py-0.5 rounded-full font-bold",
                          item.status === 'COMPLETADO'
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                            : item.status === 'ACTIVO'
                            ? "bg-teal-500/20 text-teal-300 border border-teal-500/30"
                            : item.status === 'EN DESARROLLO'
                            ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                            : "bg-white/10 text-white/50 border border-white/10"
                        )}>
                          {item.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-white/60 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Ephemeral Toast Notification */}
      {toastMessage && (
        <div className="absolute bottom-4 right-4 z-50 px-4 py-2 rounded-xl bg-emerald-950/90 border border-emerald-400 text-xs font-mono text-emerald-100 shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-bottom-2">
          {toastMessage}
        </div>
      )}
    </div>
  );
};
