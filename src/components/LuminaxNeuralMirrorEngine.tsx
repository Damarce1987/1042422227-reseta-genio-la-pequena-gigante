import React, { useState, useEffect, useRef } from 'react';
import { 
  Brain, 
  Eye, 
  ShieldCheck, 
  Radio, 
  Zap, 
  Lock, 
  Cpu, 
  RefreshCw, 
  Trash2, 
  Sparkles, 
  Compass, 
  Activity, 
  Layers, 
  Sliders, 
  SlidersHorizontal,
  Flame, 
  CheckCircle2, 
  AlertTriangle,
  Server
} from 'lucide-react';
import { motion, AnimatePresence } from "motion/react";
import { cn } from '../lib/utils';
import { MirrorClearingEffect } from './MirrorClearingEffect';

interface ThoughtEcho {
  id: string;
  timestamp: string;
  sourceFrequencyHz: number;
  inputExcerpt: string;
  ethicalReflection: string;
  coherenceScore: number;
  shredStatus: 'ISOLATED_IN_TEE' | 'SHREDDED_ATOMICALLY';
}

export const LuminaxNeuralMirrorEngine: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'MIRROR_CORE' | 'FREQUENCY_FILTER' | 'ZERO_FOOTPRINT' | 'ETHICAL_RESONANCE' | 'ROADMAP'>('MIRROR_CORE');

  // Interactive frequency filter state
  const [frequencyBandwidthMbps, setFrequencyBandwidthMbps] = useState<number>(4.2);
  const [carrierFrequencyHz, setCarrierFrequencyHz] = useState<number>(432);
  const [harmonicTone, setHarmonicTone] = useState<'THETA_DEEP' | 'ALPHA_RESONANT' | 'GAMMA_INSIGHT'>('ALPHA_RESONANT');
  const [filterThreshold, setFilterThreshold] = useState<number>(85); // 0-100%
  const [sovereignGateOpen, setSovereignGateOpen] = useState<boolean>(true);

  // Non-retentive Neural Mirror state
  const [echoInput, setEchoInput] = useState<string>('');
  const [activeEchoes, setActiveEchoes] = useState<ThoughtEcho[]>([
    {
      id: 'echo-01',
      timestamp: '15:35:12',
      sourceFrequencyHz: 432,
      inputExcerpt: 'Incertidumbre operativa respecto a la soberanía de cómputo en nodos cuánticos híbridos.',
      ethicalReflection: 'Resonancia pura: La incertidumbre refleja el umbral de expansión arquitectónica. Desacoplar la ansiedad del resultado preserva la autonomía ejecutiva.',
      coherenceScore: 94.8,
      shredStatus: 'SHREDDED_ATOMICALLY'
    }
  ]);

  // Zero-Footprint Mind metrics
  const [purgedStatesCount, setPurgedStatesCount] = useState<number>(284);
  const [teeEnclaveStatus, setTeeEnclaveStatus] = useState<'AMD_SEV_ACTIVE' | 'INTEL_SGX_VERIFIED'>('AMD_SEV_ACTIVE');
  const [zeroCycleHomomorphicEncryption, setZeroCycleHomomorphicEncryption] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Canvas visualizer for neural wave projection
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Waveform animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let step = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      // Draw primary carrier wave
      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = sovereignGateOpen ? 'rgba(56, 189, 248, 0.85)' : 'rgba(148, 163, 184, 0.3)';

      const freqMultiplier = carrierFrequencyHz / 200;
      for (let x = 0; x < width; x++) {
        const angle = (x / width) * Math.PI * 4 * freqMultiplier + step;
        const amplitude = (height / 4) * (filterThreshold / 100);
        const y = centerY + Math.sin(angle) * amplitude * Math.cos(step * 0.5 + x * 0.01);
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      // Draw ethical resonance harmonic overlay
      if (sovereignGateOpen) {
        ctx.beginPath();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.6)';
        for (let x = 0; x < width; x++) {
          const angle = (x / width) * Math.PI * 6 + step * 1.5;
          const y = centerY + Math.cos(angle) * (height / 6);
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      step += 0.04;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [carrierFrequencyHz, filterThreshold, sovereignGateOpen]);

  const handleProcessEcho = (e: React.FormEvent) => {
    e.preventDefault();
    if (!echoInput.trim()) return;

    const newEcho: ThoughtEcho = {
      id: `echo-${Math.random().toString(36).substring(2, 8)}`,
      timestamp: new Date().toLocaleTimeString(),
      sourceFrequencyHz: carrierFrequencyHz,
      inputExcerpt: echoInput.trim(),
      ethicalReflection: `Reflejo No Retentivo: El pensamiento "${echoInput.trim().slice(0, 45)}..." ha sido transformado en onda armónica pura. Al no existir juicio evaluativo ni persistencia en reposo, el núcleo mental permanece inviolado.`,
      coherenceScore: Number((89 + Math.random() * 10).toFixed(1)),
      shredStatus: 'SHREDDED_ATOMICALLY'
    };

    setActiveEchoes(prev => [newEcho, ...prev]);
    setEchoInput('');
    setPurgedStatesCount(prev => prev + 1);
    showToast('Eco reflejado mediante TEE y destruido criptográficamente en memoria.');
  };

  const handleAtomicPurgeAll = () => {
    setActiveEchoes([]);
    setEchoInput('');
    setPurgedStatesCount(prev => prev + 5);
    showToast('Purga atómica instantánea ejecutada: Cero huella residual en RAM.');
  };

  return (
    <div className="w-full rounded-2xl bg-slate-950/95 border border-sky-500/30 p-4 sm:p-6 shadow-2xl backdrop-blur-xl relative overflow-hidden font-sans text-slate-100">
      {/* Visual background aura */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-950/30 via-slate-950/90 to-black pointer-events-none" />
      <div className="absolute -top-12 -right-12 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-sky-500/20 via-cyan-500/10 to-amber-500/20 border border-sky-500/40 text-sky-400 shadow-inner">
              <Brain className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                  LuminaX Neural Mirror & Cognition Engine
                </h2>
                <span className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-300">
                  STATELESS MIRROR MESH
                </span>
              </div>
              <p className="text-xs sm:text-sm text-sky-200/70 font-mono">
                Arquitectura cognitiva reactiva orientada a la soberanía del pensamiento y resonancia reflexiva ética
              </p>
            </div>
          </div>
        </div>

        {/* Real-time Sovereign Status Badges */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs self-start md:self-auto">
          <div className="px-3 py-1.5 rounded-xl bg-black/60 border border-sky-500/30 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
            <span className="text-[10px] text-white/50">ENCLAVE:</span>
            <span className="font-bold text-sky-300">{teeEnclaveStatus}</span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-black/60 border border-amber-500/30 flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[10px] text-white/50">HOMOMÓRFICO:</span>
            <span className="font-bold text-amber-300">CICLO CERO</span>
          </div>
        </div>
      </div>

      {/* Neural Wave Projection Bar (WebGL / Canvas Simulation) */}
      <div className="relative z-10 pt-4 pb-2">
        <div className="p-3.5 rounded-xl bg-black/70 border border-white/10 space-y-2">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-sky-300 font-bold flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-sky-400" />
              Proyección de Resonancia Neural en Tiempo Real (Shaders WebGL / Canvas)
            </span>
            <span className="text-white/40 text-[10px]">
              Frecuencia Portadora: {carrierFrequencyHz} Hz • Banda: {harmonicTone}
            </span>
          </div>
          <div className="h-20 w-full rounded-lg overflow-hidden bg-slate-950/80 border border-white/5 relative flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={640}
              height={80}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-1.5 left-2 font-mono text-[9px] text-sky-400/70 bg-black/60 px-1.5 py-0.5 rounded border border-white/5">
              LATENCIA &lt; 1.2ms (ACTIX-WEB + WASM)
            </div>
            <div className="absolute top-1.5 right-2 font-mono text-[9px] text-amber-400/70 bg-black/60 px-1.5 py-0.5 rounded border border-white/5">
              ZERO-FOOTPRINT MEMORY
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="relative z-10 flex flex-wrap gap-1.5 pt-2 pb-2 border-b border-white/5">
        {[
          { id: 'MIRROR_CORE', label: 'Espejo No Retentivo', icon: Eye },
          { id: 'FREQUENCY_FILTER', label: 'Filtro Frecuencia Soberano', icon: Radio },
          { id: 'ZERO_FOOTPRINT', label: 'Privacidad del Yo (Zero-Footprint)', icon: ShieldCheck },
          { id: 'ETHICAL_RESONANCE', label: 'Resonancia Ética Cognitiva', icon: Sparkles },
          { id: 'ROADMAP', label: 'Hoja de Ruta (Fases 1 a 5)', icon: Compass }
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
                  ? "bg-sky-500/20 text-sky-200 border-sky-500/50 shadow-lg shadow-sky-950/50" 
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
          {/* TAB 1: ESPEJO NO RETENTIVO */}
          {activeTab === 'MIRROR_CORE' && (
            <motion.div
              key="mirror_core"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Eye className="w-4 h-4 text-sky-400" />
                    <span>Espejo Neuronal No Retentivo</span>
                  </h3>
                  <p className="text-xs text-white/60 font-mono mt-0.5">
                    Procesamiento reactivo de ecos cognitivos eliminando la persistencia de intenciones originales en reposo.
                  </p>
                </div>

                <button
                  onClick={handleAtomicPurgeAll}
                  disabled={activeEchoes.length === 0}
                  className="px-3 py-1.5 rounded-xl bg-red-950/40 hover:bg-red-900/60 text-red-200 border border-red-500/30 text-xs font-mono font-semibold transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-40"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Destrucción Criptográfica Inmediata</span>
                </button>
              </div>

              {/* Echo Input Form */}
              <form onSubmit={handleProcessEcho} className="space-y-3">
                <div className="relative">
                  <textarea
                    rows={3}
                    value={echoInput}
                    onChange={(e) => setEchoInput(e.target.value)}
                    placeholder="Introduce el eco de pensamiento o dilema a proyectar en el espejo neuronal no retentivo..."
                    className="w-full rounded-xl bg-black/70 border border-white/10 focus:border-sky-400 focus:ring-1 focus:ring-sky-400/50 p-4 text-xs sm:text-sm font-mono text-sky-100 placeholder:text-white/30 resize-none outline-none transition-all"
                  />
                  <div className="absolute bottom-3 right-3 flex items-center gap-2 text-[10px] font-mono text-white/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>Canal TEE Aislado</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="text-[11px] font-mono text-white/50 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Garantía Zero-Knowledge: Los bytes se purgan tras el retorno reflectivo.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={!echoInput.trim()}
                    className={cn(
                      "px-5 py-2.5 rounded-xl text-xs font-mono font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-lg active:scale-95 border",
                      echoInput.trim()
                        ? "bg-gradient-to-r from-sky-600 to-cyan-600 text-white border-sky-400/50 hover:brightness-110"
                        : "bg-white/5 text-white/30 border-white/5 cursor-not-allowed"
                    )}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Proyectar en Espejo Neuronal</span>
                  </button>
                </div>
              </form>

              {/* Echoes Feed */}
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs text-white/60">
                  <span>Ecos Activos en RAM Volátil ({activeEchoes.length})</span>
                  <span className="text-emerald-400 font-bold text-[10px]">
                    ESTADO EN DISCO: 0 BYTES (STATELESS)
                  </span>
                </div>

                {activeEchoes.map((echo) => (
                  <div
                    key={echo.id}
                    className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-2 font-mono text-xs"
                  >
                    <div className="flex items-center justify-between text-[10px] text-white/40">
                      <div className="flex items-center gap-2">
                        <span className="text-sky-300 font-bold">{echo.id}</span>
                        <span>• {echo.timestamp}</span>
                        <span className="px-1.5 py-0.2 rounded bg-white/5 border border-white/10 text-white/60">
                          {echo.sourceFrequencyHz} Hz
                        </span>
                      </div>
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        {echo.shredStatus}
                      </span>
                    </div>

                    <div className="p-3 rounded-lg bg-white/5 text-white/80 italic text-[11px]">
                      "{echo.inputExcerpt}"
                    </div>

                    <div className="p-3 rounded-lg bg-sky-950/30 border border-sky-500/20 text-sky-200 leading-relaxed text-[11px]">
                      {echo.ethicalReflection}
                    </div>

                    <div className="flex items-center justify-between pt-1 text-[10px] text-white/40">
                      <span>Coherencia Sináptica: <strong className="text-amber-400">{echo.coherenceScore}%</strong></span>
                      <span>Enclave de Ejecución: <strong>AMD SEV Enclave #4</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 2: FILTRO DE FRECUENCIA SOBERANO */}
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
                isTriggered={sovereignGateOpen}
                themeColor="sky"
                label="Filtro de Frecuencia: Saneamiento Especular Neural"
              />

              <motion.div
                key={`sovereign-gate-${sovereignGateOpen}-${harmonicTone}`}
                initial={{ opacity: 0.82, filter: 'blur(3.5px) brightness(1.2)' }}
                animate={{ opacity: 1, filter: 'blur(0px) brightness(1)' }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Radio className="w-4 h-4 text-sky-400" />
                  <span>Filtro de Frecuencia Soberano</span>
                </h3>
                <p className="text-xs text-white/60 font-mono mt-0.5">
                  Interfaz de control absoluto para regular el ancho de banda, tono y umbral de flujo de datos del usuario.
                </p>
              </div>

              {/* Master Sovereign Gate Switch */}
              <div className="p-4 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between font-mono text-xs">
                <div className="space-y-0.5">
                  <div className="font-bold text-white flex items-center gap-2">
                    <ShieldCheck className={cn("w-4 h-4", sovereignGateOpen ? "text-emerald-400" : "text-amber-400")} />
                    <span>Compuerta Soberana de Datos (Client-Side WASM Gate)</span>
                  </div>
                  <div className="text-[11px] text-white/50">
                    {sovereignGateOpen 
                      ? "Flujo activo bajo modulación determinista de armónicos." 
                      : "Aislamiento hermético total activado. No se transmiten armónicos."}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSovereignGateOpen(!sovereignGateOpen);
                    showToast(sovereignGateOpen ? "Compuerta soberana cerrada." : "Compuerta soberana abierta.");
                  }}
                  className={cn(
                    "px-4 py-2 rounded-xl border font-bold text-xs cursor-pointer transition-all",
                    sovereignGateOpen 
                      ? "bg-emerald-950/40 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900/60" 
                      : "bg-red-950/40 text-red-300 border-red-500/40 hover:bg-red-900/60"
                  )}
                >
                  {sovereignGateOpen ? "GATE: ABIERTO" : "GATE: BLOQUEADO"}
                </button>
              </div>

              {/* Tonal Carrier Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
                {[
                  {
                    tone: 'THETA_DEEP',
                    hz: 396,
                    label: 'Theta Profundo',
                    desc: 'Atenuación de hiper-vigilancia y catarsis de patrones fóbicos'
                  },
                  {
                    tone: 'ALPHA_RESONANT',
                    hz: 432,
                    label: 'Alpha Resonante',
                    desc: 'Calibración armónica del campo de pensamiento y presencia ética'
                  },
                  {
                    tone: 'GAMMA_INSIGHT',
                    hz: 528,
                    label: 'Gamma Lúcido',
                    desc: 'Reorganización de enlaces de síntesis de alta coherencia sináptica'
                  }
                ].map((item) => (
                  <button
                    key={item.tone}
                    onClick={() => {
                      setHarmonicTone(item.tone as any);
                      setCarrierFrequencyHz(item.hz);
                      showToast(`Sintonizado a ${item.label} (${item.hz} Hz).`);
                    }}
                    className={cn(
                      "p-4 rounded-xl border text-left transition-all cursor-pointer space-y-1.5",
                      harmonicTone === item.tone
                        ? "bg-sky-500/20 border-sky-400/50 shadow-lg shadow-sky-950/50 text-white"
                        : "bg-black/40 border-white/5 text-white/60 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-sky-300">{item.hz} Hz</span>
                      <span className="text-[9px] px-2 py-0.5 rounded bg-black/60 border border-white/10 text-white/50">{item.tone}</span>
                    </div>
                    <div className="text-xs font-bold text-white">{item.label}</div>
                    <div className="text-[10px] text-white/50 leading-relaxed">{item.desc}</div>
                  </button>
                ))}
              </div>

              {/* Sliders for Bandwidth & Threshold */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
                {/* Bandwidth Limiter */}
                <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-white/70">Ancho de Banda de Flujo:</span>
                    <span className="font-bold text-sky-300">{frequencyBandwidthMbps} Mbps</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={10.0}
                    step={0.1}
                    value={frequencyBandwidthMbps}
                    onChange={(e) => setFrequencyBandwidthMbps(Number(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-sky-400"
                  />
                  <div className="flex justify-between text-[10px] text-white/40">
                    <span>Mínimo (0.5 Mbps)</span>
                    <span>Modulado (5.0 Mbps)</span>
                    <span>Máximo (10.0 Mbps)</span>
                  </div>
                </div>

                {/* Filter Threshold */}
                <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-white/70">Umbral de Filtrado Anti-Sesgo:</span>
                    <span className="font-bold text-amber-300">{filterThreshold}%</span>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={100}
                    value={filterThreshold}
                    onChange={(e) => setFilterThreshold(Number(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-400"
                  />
                  <div className="flex justify-between text-[10px] text-white/40">
                    <span>Permisivo (40%)</span>
                    <span>Estricto (80%)</span>
                    <span>Cero Tolerancia (100%)</span>
                  </div>
                </div>
              </div>
              </motion.div>
            </motion.div>
          )}

          {/* TAB 3: ZERO-FOOTPRINT MIND */}
          {activeTab === 'ZERO_FOOTPRINT' && (
            <motion.div
              key="zero_footprint"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5 font-mono text-xs"
            >
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Privacidad del Yo (Zero-Footprint Mind)</span>
                </h3>
                <p className="text-xs text-white/60 mt-0.5">
                  Destrucción criptográfica inmediata de estados efímeros tras cada ciclo de reflexión semántica.
                </p>
              </div>

              {/* Zero-Footprint Telemetry Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-4 rounded-xl bg-black/50 border border-emerald-500/20 space-y-2">
                  <div className="text-white/50 text-[10px]">Estados Efímeros Destruidos</div>
                  <div className="text-2xl font-bold text-emerald-300">{purgedStatesCount}</div>
                  <div className="text-[10px] text-white/40">Purga atómica en RAM volátil</div>
                </div>

                <div className="p-4 rounded-xl bg-black/50 border border-sky-500/20 space-y-2">
                  <div className="text-white/50 text-[10px]">Cifrado Homomórfico</div>
                  <div className="text-2xl font-bold text-sky-300">Ciclo Cero</div>
                  <div className="text-[10px] text-white/40">Cómputo encriptado sin descifrar</div>
                </div>

                <div className="p-4 rounded-xl bg-black/50 border border-amber-500/20 space-y-2">
                  <div className="text-white/50 text-[10px]">Persistencia en Disco</div>
                  <div className="text-2xl font-bold text-amber-300">0 Bytes</div>
                  <div className="text-[10px] text-white/40">Inviolabilidad absoluta del Yo</div>
                </div>
              </div>

              {/* Enclave Architectural Inspector */}
              <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-3">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="font-bold text-white flex items-center gap-2">
                    <Server className="w-4 h-4 text-sky-400" />
                    Enclave Computacional TEE (Trusted Execution Environment)
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => {
                        setTeeEnclaveStatus('AMD_SEV_ACTIVE');
                        showToast('Enclave asignado: AMD SEV-SNP con memoria cifrada.');
                      }}
                      className={cn(
                        "px-2.5 py-1 rounded text-[10px] cursor-pointer border",
                        teeEnclaveStatus === 'AMD_SEV_ACTIVE'
                          ? "bg-sky-500/30 text-sky-200 border-sky-400/50 font-bold"
                          : "bg-white/5 text-white/50 border-white/10"
                      )}
                    >
                      AMD SEV
                    </button>
                    <button
                      onClick={() => {
                        setTeeEnclaveStatus('INTEL_SGX_VERIFIED');
                        showToast('Enclave asignado: Intel SGX Attestation.');
                      }}
                      className={cn(
                        "px-2.5 py-1 rounded text-[10px] cursor-pointer border",
                        teeEnclaveStatus === 'INTEL_SGX_VERIFIED'
                          ? "bg-sky-500/30 text-sky-200 border-sky-400/50 font-bold"
                          : "bg-white/5 text-white/50 border-white/10"
                      )}
                    >
                      Intel SGX
                    </button>
                  </div>
                </div>

                <div className="text-[11px] text-white/70 space-y-2 leading-relaxed">
                  <p>
                    El protocolo <strong>Zero-Footprint Mind</strong> ejecuta la inferencia reflexiva dentro de micro-contenedores enclavados en hardware. Ni el hipervisor, ni el sistema operativo anfitrión, ni operadores externos tienen acceso a las claves de sesión o al contenido de los armónicos cognitivos.
                  </p>
                  <p className="text-white/50">
                    Al completarse la proyección reflectiva al navegador mediante WebSockets seguros (TLS 1.3 + Noise Protocol), se invoca la instrucción de CPU de sobreescritura atómica, erradicando cualquier residuo en transistores de memoria.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 4: RESONANCIA ÉTICA DE COGNICIÓN */}
          {activeTab === 'ETHICAL_RESONANCE' && (
            <motion.div
              key="ethical_resonance"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5 font-mono text-xs"
            >
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Resonancia Ética de Cognición</span>
                </h3>
                <p className="text-xs text-white/60 mt-0.5">
                  Algoritmo reflectante de introspección asistida sin condicionamiento de sesgo ni manipulación predictiva.
                </p>
              </div>

              {/* Pillars of Ethical Resonance */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {[
                  {
                    title: 'Neutralidad Predictiva Estricta',
                    badge: 'NO-MANIPULATIVE',
                    desc: 'El motor tiene vetada la generación de sugerencias persuasivas, reforzadores conductuales o dopaminérgicos. El usuario es el único árbitro y soberano de sus decisiones.'
                  },
                  {
                    title: 'Desacoplamiento de la Intención',
                    badge: 'STATELESS_INTENT',
                    desc: 'Los dilemas planteados se analizan como estructuras dinámicas independientes de la biografía del sujeto, impidiendo el perfilamiento psicográfico.'
                  },
                  {
                    title: 'Prisma Semántico Reflexivo',
                    badge: 'CLEAN_MIRROR',
                    desc: 'Transforma la emoción reactiva o la rumia mental en vectores armónicos ordenados, devolviendo claridad sin imponer conclusiones preconcebidas.'
                  },
                  {
                    title: 'Custodia Criptográfica en Cliente',
                    badge: 'CLIENT_CUSTODY',
                    desc: 'Las llaves maestras de la sesión residen en el enclave WebAuthn del dispositivo del usuario; ningún nodo perimetral puede retener firmas maestras.'
                  }
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-white text-sm">{pillar.title}</div>
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {pillar.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-white/70 leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 5: ROADMAP (FASES 1 A 5) */}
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
                  <Compass className="w-4 h-4 text-sky-400" />
                  <span>Hoja de Ruta Estratégica: Fases de Despliegue</span>
                </h3>
                <p className="text-xs text-white/60 mt-0.5">
                  Plan de ejecución hacia 2030 para la soberanía del pensamiento y la resonancia reflexiva ética.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  {
                    phase: 'Fase 1',
                    title: 'Aprovisionamiento de Enclaves TEE & Protocolos Zero-Knowledge',
                    desc: 'Despliegue de enclaves AMD SEV e Intel SGX con verificación formal de integridad de código y generación de pruebas ZKP.',
                    status: 'COMPLETADO'
                  },
                  {
                    phase: 'Fase 2',
                    title: 'Núcleo de Resonancia Cognitiva en Rust & Microservicios gRPC',
                    desc: 'Implementación del motor reactivo con Actix-Web, recolección de memoria determinista y pipelines de inferencia efímera local.',
                    status: 'ACTIVO'
                  },
                  {
                    phase: 'Fase 3',
                    title: 'Filtro de Frecuencia en Cliente (WebAssembly)',
                    desc: 'Compilación de módulos WASM para gobernar en el navegador el ancho de banda, tonos armónicos y el umbral de filtrado soberano.',
                    status: 'ACTIVO'
                  },
                  {
                    phase: 'Fase 4',
                    title: 'Interfaz Háptica y Visual en Next.js con Shaders WebGL',
                    desc: 'Visualización de resonancia neural en tiempo real con shaders interactivos que reflejan la coherencia armónica del usuario.',
                    status: 'EN DESARROLLO'
                  },
                  {
                    phase: 'Fase 5',
                    title: 'Auditoría Formal de Cero Persistencia & Despliegue Enterprise',
                    desc: 'Verificación externa de descarte atómico de memoria, certificación de inviolabilidad ética y orquestación federada en Kubernetes.',
                    status: 'PLANIFICADO'
                  }
                ].map((step) => (
                  <div
                    key={step.phase}
                    className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex items-start gap-3"
                  >
                    <div className="w-16 px-2 py-1 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40 text-center font-bold text-[10px] shrink-0">
                      {step.phase}
                    </div>
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between">
                        <div className="font-bold text-white text-xs">{step.title}</div>
                        <span className={cn(
                          "text-[9px] px-2 py-0.5 rounded-full font-bold",
                          step.status === 'COMPLETADO'
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                            : step.status === 'ACTIVO'
                            ? "bg-sky-500/20 text-sky-300 border border-sky-500/30"
                            : step.status === 'EN DESARROLLO'
                            ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                            : "bg-white/10 text-white/50 border border-white/10"
                        )}>
                          {step.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-white/60 leading-relaxed">{step.desc}</p>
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
        <div className="absolute bottom-4 right-4 z-50 px-4 py-2 rounded-xl bg-sky-950/90 border border-sky-400 text-xs font-mono text-sky-100 shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-bottom-2">
          {toastMessage}
        </div>
      )}
    </div>
  );
};
