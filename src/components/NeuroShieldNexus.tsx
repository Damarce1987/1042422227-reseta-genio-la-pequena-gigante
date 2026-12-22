import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Activity,
  Heart,
  Sliders,
  Cpu,
  Lock,
  Unlock,
  Key,
  Database,
  Terminal,
  Layers,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Radio,
  Sparkles,
  Compass,
  Play,
  Pause,
  RotateCcw,
  Boxes,
  Eye,
  EyeOff,
  Fingerprint,
  RefreshCw,
  Server
} from 'lucide-react';
import { cn } from '../lib/utils';

// =========================================================================
// DATA CONTRACTS & INTERFACES FOR NEUROSHIELD NEXUS
// =========================================================================

interface BiologicalSignalMetric {
  id: string;
  name: string;
  category: 'CORTISOL_STRESS' | 'ALPHA_WAVE' | 'HEART_COHERENCE' | 'COGNITIVE_LOAD';
  currentValue: number;
  unit: string;
  baseline: number;
  filteredValue: number;
  mitigationPercentage: number;
  status: 'OPTIMAL' | 'ATTENUATING' | 'SURGE_DAMPENED';
}

interface PayloadSanitizationEvent {
  id: string;
  timestamp: string;
  rawPayloadSignature: string;
  threatType: 'COGNITIVE_INJECTION' | 'SUBLIMINAL_FREQUENCY' | 'ANOMALOUS_DESERIALIZATION' | 'INTENT_TRACKER';
  sanitizationResult: 'NEUTRALIZADO' | 'PURGADO_A_CERO' | 'ESTRUCTURADO_SOBERANO';
  latencyMs: number;
  bytesPurged: number;
}

interface SledStoreRecord {
  key: string;
  payloadType: string;
  encryptionMode: 'AES256_GCM_EPHEMERAL_VOLATILE';
  timeToLiveSeconds: number;
  persistedToDisk: boolean; // Always false (Ephemeral)
  state: 'IN_MEMORY_ENCRYPTED' | 'AUTO_PURGED';
}

export const NeuroShieldNexus: React.FC = () => {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<
    'BIO_FREQUENCY_FILTER' | 'SOVEREIGN_VALIDATION' | 'ZERO_TRUST_ENGINE' | 'VOLATILE_MEMORY' | 'ROADMAP'
  >('BIO_FREQUENCY_FILTER');

  // Master Network Status
  const [isLiveActive, setIsLiveActive] = useState<boolean>(true);
  const [cortisolDampingLevel, setCortisolDampingLevel] = useState<number>(85.5); // % attenuation
  const [strictSovereignTyping, setStrictSovereignTyping] = useState<boolean>(true);
  const [glassBoxIsolationMode, setGlassBoxIsolationMode] = useState<boolean>(true);

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // 1. Biological Signal Metrics
  const [bioSignals, setBioSignals] = useState<BiologicalSignalMetric[]>([
    {
      id: 'SIG-01',
      name: 'Nivel Proyectado de Cortisol Salival/Dermal',
      category: 'CORTISOL_STRESS',
      currentValue: 24.8,
      unit: 'nmol/L',
      baseline: 12.0,
      filteredValue: 13.2,
      mitigationPercentage: 88.4,
      status: 'SURGE_DAMPENED'
    },
    {
      id: 'SIG-02',
      name: 'Ritmo Alfa Cerebral (Sincronía 8-12 Hz)',
      category: 'ALPHA_WAVE',
      currentValue: 10.4,
      unit: 'Hz',
      baseline: 10.0,
      filteredValue: 10.1,
      mitigationPercentage: 96.2,
      status: 'OPTIMAL'
    },
    {
      id: 'SIG-03',
      name: 'Coherencia Cardíaca VFC (Heart Rate Variability)',
      category: 'HEART_COHERENCE',
      currentValue: 74.2,
      unit: 'ms',
      baseline: 70.0,
      filteredValue: 72.8,
      mitigationPercentage: 92.0,
      status: 'OPTIMAL'
    },
    {
      id: 'SIG-04',
      name: 'Carga Cognitiva por Exceso de Telemetría',
      category: 'COGNITIVE_LOAD',
      currentValue: 68.5,
      unit: '% de estrés',
      baseline: 30.0,
      filteredValue: 33.4,
      mitigationPercentage: 91.5,
      status: 'ATTENUATING'
    }
  ]);

  // 2. Payload Sanitization & Anti-Tampering Events
  const [sanitizationLogs, setSanitizationLogs] = useState<PayloadSanitizationEvent[]>([
    {
      id: 'SEC-8910',
      timestamp: '15:58:12',
      rawPayloadSignature: '0x8f3c...injected_dopamine_loop',
      threatType: 'COGNITIVE_INJECTION',
      sanitizationResult: 'NEUTRALIZADO',
      latencyMs: 0.42,
      bytesPurged: 1024
    },
    {
      id: 'SEC-8909',
      timestamp: '15:56:45',
      rawPayloadSignature: '0x44a1...high_frequency_flicker',
      threatType: 'SUBLIMINAL_FREQUENCY',
      sanitizationResult: 'PURGADO_A_CERO',
      latencyMs: 0.31,
      bytesPurged: 4096
    },
    {
      id: 'SEC-8908',
      timestamp: '15:53:20',
      rawPayloadSignature: '0x77b2...untyped_external_intent',
      threatType: 'INTENT_TRACKER',
      sanitizationResult: 'PURGADO_A_CERO',
      latencyMs: 0.28,
      bytesPurged: 2048
    }
  ]);

  // 3. Volatile In-Memory Sled Store Shards
  const [sledRecords, setSledRecords] = useState<SledStoreRecord[]>([
    {
      key: 'bio:state:eeg_alpha',
      payloadType: 'BiologicalResonanceTensor',
      encryptionMode: 'AES256_GCM_EPHEMERAL_VOLATILE',
      timeToLiveSeconds: 8,
      persistedToDisk: false,
      state: 'IN_MEMORY_ENCRYPTED'
    },
    {
      key: 'neuro:shield:cortisol_dampener',
      payloadType: 'SignalAttenuationKernel',
      encryptionMode: 'AES256_GCM_EPHEMERAL_VOLATILE',
      timeToLiveSeconds: 5,
      persistedToDisk: false,
      state: 'IN_MEMORY_ENCRYPTED'
    },
    {
      key: 'auth:zkp:hardware_token',
      payloadType: 'LocalHardwareWitness',
      encryptionMode: 'AES256_GCM_EPHEMERAL_VOLATILE',
      timeToLiveSeconds: 12,
      persistedToDisk: false,
      state: 'IN_MEMORY_ENCRYPTED'
    }
  ]);

  // Manual Trigger: Simular Inyección y Sanitización
  const handleSimulateCognitiveThreat = () => {
    showToast('🛡️ Detectada perturbación neuro-cognitiva externa: Procesando mediante Saneamiento Estricto...');
    setTimeout(() => {
      const newEvent: PayloadSanitizationEvent = {
        id: `SEC-${Math.floor(8911 + Math.random() * 50)}`,
        timestamp: new Date().toLocaleTimeString(),
        rawPayloadSignature: '0x' + Math.random().toString(16).substring(2, 8) + '...heuristic_stress_vector',
        threatType: 'COGNITIVE_INJECTION',
        sanitizationResult: 'NEUTRALIZADO',
        latencyMs: +(0.2 + Math.random() * 0.25).toFixed(2),
        bytesPurged: 2048
      };
      setSanitizationLogs(prev => [newEvent, ...prev]);
      showToast('✅ Amenaza neutralizada: Tipado soberano forzado y memoria efímera purgada a 0 bytes.');
    }, 600);
  };

  // Dynamic live loop for biological signals & TTL
  useEffect(() => {
    if (!isLiveActive) return;
    const interval = setInterval(() => {
      // Tick Sled TTL
      setSledRecords(prev =>
        prev.map(r => {
          const nextTtl = r.timeToLiveSeconds <= 1 ? 10 : r.timeToLiveSeconds - 1;
          return { ...r, timeToLiveSeconds: nextTtl };
        })
      );

      // Jitter biological signals slightly
      setBioSignals(prev =>
        prev.map(sig => {
          const delta = (Math.random() - 0.5) * 0.4;
          const newCurrent = Math.max(sig.baseline * 0.8, sig.currentValue + delta);
          const dampingMultiplier = (100 - cortisolDampingLevel) / 100;
          const newFiltered = sig.baseline + (newCurrent - sig.baseline) * dampingMultiplier;
          return {
            ...sig,
            currentValue: +newCurrent.toFixed(1),
            filteredValue: +newFiltered.toFixed(1)
          };
        })
      );
    }, 1500);
    return () => clearInterval(interval);
  }, [isLiveActive, cortisolDampingLevel]);

  return (
    <div
      id="neuroshield-nexus-container"
      className="w-full rounded-3xl p-5 sm:p-7 md:p-8 bg-gradient-to-b from-teal-950/40 via-slate-950/90 to-black/95 border border-teal-500/30 shadow-[0_20px_60px_rgba(20,184,166,0.15)] backdrop-blur-2xl font-mono space-y-6"
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="fixed top-6 right-6 z-50 px-4 py-3 rounded-xl bg-slate-900/95 border border-teal-400 text-teal-300 text-xs shadow-2xl font-mono flex items-center gap-2.5 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-teal-400 shrink-0" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================================================================== */}
      {/* HEADER: NeuroShield Nexus */}
      {/* ===================================================================== */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-teal-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-teal-400 via-emerald-600 to-cyan-800 flex items-center justify-center shadow-lg shrink-0 border border-teal-400/40">
            <Brain className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-widest text-teal-300 px-2 py-0.5 rounded bg-teal-500/10 border border-teal-500/30">
                NEUROSHIELD NEXUS CORE
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                <span className={cn("w-2 h-2 rounded-full", isLiveActive ? "bg-teal-400 animate-pulse" : "bg-zinc-500")} />
                {isLiveActive ? 'BLINDAJE LOCAL WASM ACTIVO' : 'PAUSADO'}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/40 text-cyan-300 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-cyan-400" />
                CAJA DE CRISTAL (HARDENED SOVEREIGN CORE)
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-1">
              NeuroShield Nexus
            </h3>
            <p className="text-xs text-white/70">
              Arquitectura de blindaje neuro-biológico para la soberanía del pensamiento
            </p>
          </div>
        </div>

        {/* Global Key Health Indicators & Controls */}
        <div className="flex items-center gap-3 flex-wrap self-stretch lg:self-auto justify-between lg:justify-end">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">MITIGACIÓN DE CORTISOL</div>
            <div className="text-base font-bold text-teal-300 flex items-center gap-1.5 justify-end">
              <Heart className="w-4 h-4 text-rose-400" />
              <span>{cortisolDampingLevel.toFixed(1)}% ATENUADO</span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">PERSISTENCIA EN DISCO</div>
            <div className="text-base font-bold text-emerald-400 flex items-center gap-1.5 justify-end">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>0 BYTES (EPHEMERAL)</span>
            </div>
          </div>

          <button
            onClick={() => setIsLiveActive(!isLiveActive)}
            className={cn(
              "px-3 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all cursor-pointer shadow-md",
              isLiveActive
                ? "bg-teal-500/20 text-teal-300 border-teal-500/50 shadow-[0_0_15px_rgba(20,184,166,0.2)]"
                : "bg-white/5 text-white/60 border-white/10 hover:text-white"
            )}
          >
            {isLiveActive ? <Pause className="w-3.5 h-3.5 text-teal-400" /> : <Play className="w-3.5 h-3.5 text-teal-400" />}
            <span>{isLiveActive ? "EN VIVO" : "PAUSAR"}</span>
          </button>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Rust Yew WebAssembly' },
          { icon: Cpu, label: 'Backend Microservices', value: 'Rust Actix-Web Hardened' },
          { icon: Database, label: 'Embedded Storage', value: 'Sled Ephemeral KV Store' },
          { icon: Fingerprint, label: 'Auth & Sovereign Keys', value: 'ZKP / Local Hardware Keys' },
          { icon: Server, label: 'Deployment Strategy', value: 'Local Encrypted Containers' }
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-teal-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 sm:p-5 rounded-2xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-teal-400" />
            Consola Operativa NeuroShield Soberana
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 flex-wrap">
            {[
              { id: 'BIO_FREQUENCY_FILTER', label: '🎛️ Filtro de Frecuencia Biológica' },
              { id: 'SOVEREIGN_VALIDATION', label: '🛡️ Tipado Soberano & Saneamiento' },
              { id: 'ZERO_TRUST_ENGINE', label: '🔒 Zero-Trust Architecture (ZTA)' },
              { id: 'VOLATILE_MEMORY', label: '💾 Memoria Volátil Sled Cifrada' },
              { id: 'ROADMAP', label: '🗺️ Roadmap 4 Fases' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "px-2.5 py-1.5 text-[10px] rounded-lg uppercase transition-all cursor-pointer font-bold flex items-center gap-1",
                  activeTab === tab.id ? "bg-teal-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ===================================================================== */}
        {/* TAB 1: FILTRO DE FRECUENCIA BIOLÓGICA (MITIGACIÓN DE CORTISOL) */}
        {/* ===================================================================== */}
        {activeTab === 'BIO_FREQUENCY_FILTER' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-teal-950/20 border border-teal-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-teal-300 uppercase flex items-center gap-2">
                  <Heart className="w-4 h-4 text-teal-400" />
                  Filtro de Frecuencia Biológica para Mitigación de Picos de Cortisol
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Atenuador dinámico de estrés contextual y estímulos hiperexcitatorios. Amortigua la sobrecarga sensorial antes de que impacte en la fisiología o en la toma de decisiones del operador.
                </p>
              </div>

              <div className="text-xs font-mono text-teal-300 font-bold px-3 py-1.5 rounded-lg bg-teal-500/10 border border-teal-500/30 shrink-0">
                FACTOR DE AMORTIGUACIÓN: {cortisolDampingLevel.toFixed(1)}%
              </div>
            </div>

            {/* Slider Control */}
            <div className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white/60">Nivel de Atenuación de Cortisol / Estrés Exógeno:</span>
                <span className="text-teal-400 font-bold">{cortisolDampingLevel.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="50.0"
                max="99.9"
                step="0.5"
                value={cortisolDampingLevel}
                onChange={(e) => setCortisolDampingLevel(Number(e.target.value))}
                className="w-full accent-teal-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-white/40">
                <span>50% (Permisivo - Observación de Variabilidad)</span>
                <span>99.9% (Blindaje Neuro-Biológico Máximo)</span>
              </div>
            </div>

            {/* Biological Signals Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {bioSignals.map(sig => (
                <div key={sig.id} className="p-4 bg-black/60 rounded-xl border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{sig.name}</span>
                    <span className={cn(
                      "text-[9px] font-bold px-2 py-0.5 rounded border uppercase",
                      sig.status === 'OPTIMAL' ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" :
                      sig.status === 'ATTENUATING' ? "bg-teal-500/20 text-teal-300 border-teal-500/40" :
                      "bg-amber-500/20 text-amber-300 border-amber-500/40"
                    )}>
                      {sig.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-[10px] font-mono">
                    <div className="p-2 bg-zinc-950 rounded border border-white/5">
                      <div className="text-white/40">Valor Crudo (Estímulo):</div>
                      <div className="text-rose-400 font-bold text-xs">{sig.currentValue} {sig.unit}</div>
                    </div>
                    <div className="p-2 bg-zinc-950 rounded border border-white/5">
                      <div className="text-white/40">Línea Base Biológica:</div>
                      <div className="text-white/80 font-bold text-xs">{sig.baseline} {sig.unit}</div>
                    </div>
                    <div className="p-2 bg-zinc-950 rounded border border-white/5">
                      <div className="text-white/40">Valor Filtrado Seguro:</div>
                      <div className="text-teal-300 font-bold text-xs">{sig.filteredValue} {sig.unit}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-white/50 pt-1">
                    <span>Eficacia del Filtro:</span>
                    <span className="text-emerald-400 font-bold">{sig.mitigationPercentage}% de reducción de impacto</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 2: VALIDACIÓN DE ENTRADA ESTRICTA Y SANEAMIENTO */}
        {/* ===================================================================== */}
        {activeTab === 'SOVEREIGN_VALIDATION' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-cyan-300 uppercase flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  Validación de Entrada Estricta mediante Tipado Soberano en Rust
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  El sistema rechaza de forma implacable cualquier payload que contenga vectores de rastreo de intenciones o anomalías de deserialización. Todo estímulo se moldea a tipos estrictos inmutables.
                </p>
              </div>

              <button
                onClick={handleSimulateCognitiveThreat}
                className="px-3.5 py-2 rounded-lg bg-teal-500 hover:bg-teal-400 text-black text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Simular Ataque Cognitivo & Sanitizar</span>
              </button>
            </div>

            {/* Sanitization Logs */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Terminal className="w-4 h-4 text-teal-400" />
                Registro de Inyecciones Cognitivas Neutralizadas
              </div>

              <div className="space-y-2">
                {sanitizationLogs.map(log => (
                  <div
                    key={log.id}
                    className="p-3 bg-black/60 rounded-xl border border-white/10 text-xs font-mono flex flex-col md:flex-row items-start md:items-center justify-between gap-2"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-teal-400 font-bold">{log.id}</span>
                        <span className="text-white font-bold">{log.threatType}</span>
                        <span className="text-[10px] text-white/40">{log.timestamp}</span>
                      </div>
                      <div className="text-[10px] text-white/50 flex items-center gap-3">
                        <span>Firma Payload: <strong className="text-cyan-300">{log.rawPayloadSignature}</strong></span>
                        <span>Latencia de Saneamiento: <strong className="text-emerald-400">{log.latencyMs} ms</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="px-2.5 py-1 rounded bg-teal-500/20 text-teal-300 text-[10px] font-bold border border-teal-500/40 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-teal-400" />
                        {log.sanitizationResult} ({log.bytesPurged} B PURGADOS)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 3: ZERO-TRUST ARCHITECTURE (ZTA) & CAJA DE CRISTAL */}
        {/* ===================================================================== */}
        {activeTab === 'ZERO_TRUST_ENGINE' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-teal-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-teal-300 uppercase flex items-center gap-2">
                  <Lock className="w-4 h-4 text-teal-400" />
                  Zero-Trust Architecture (ZTA) Aplicada al Procesamiento Local
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Modelo de 'Caja de Cristal': La lógica reside exclusivamente en el dispositivo del usuario mediante WebAssembly (WASM). No existe telemetría saliente ni confianza implícita en módulos externos.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-mono text-emerald-400 font-bold px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  0 DEPENDENCIAS EXTERNAS
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-2">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-teal-400" />
                  Aislamiento WASM en Frontend
                </div>
                <p className="text-[10px] text-white/60 leading-relaxed">
                  Los procesos de cálculo cognitivo se ejecutan dentro del sandbox WebAssembly en el navegador, impidiendo el acceso a cookies, canvas fingerprinting o storage no autorizado.
                </p>
                <div className="text-[10px] text-emerald-400 font-bold pt-1">ESTADO: SANDBOX HERMÉTICO</div>
              </div>

              <div className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-2">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Server className="w-4 h-4 text-teal-400" />
                  Núcleo Local en Rust Actix
                </div>
                <p className="text-[10px] text-white/60 leading-relaxed">
                  Microservicios locales con socket UNIX o loopback local (127.0.0.1) protegido con mutual TLS y llaves de hardware físicas (YubiKey/SecureEnclave).
                </p>
                <div className="text-[10px] text-emerald-400 font-bold pt-1">ESTADO: LOCAL ENCRYPTED SOCKET</div>
              </div>

              <div className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-2">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <EyeOff className="w-4 h-4 text-teal-400" />
                  Blindaje Anti-Manipulación
                </div>
                <p className="text-[10px] text-white/60 leading-relaxed">
                  Bloqueo de telemetría de terceros, beacons analíticos y algoritmos opacos de recomendación que intentan modular el estado anímico del usuario.
                </p>
                <div className="text-[10px] text-emerald-400 font-bold pt-1">ESTADO: 100% SOBERANO</div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 4: MEMORIA VOLÁTIL CIFRADA (SLED EPHEMERAL KV STORE) */}
        {/* ===================================================================== */}
        {activeTab === 'VOLATILE_MEMORY' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-emerald-300 uppercase flex items-center gap-2">
                  <Database className="w-4 h-4 text-emerald-400" />
                  Memoria Volátil Cifrada (Sled Embedded KV Store): Sin Almacenamiento de Intenciones
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Cada registro se mantiene exclusivamente en memoria RAM protegida con cifrado AES-256-GCM. Al transcurrir el Time-To-Live (TTL), se sobreescribe con ceros criptográficos.
                </p>
              </div>

              <span className="text-xs font-mono text-emerald-400 font-bold px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                0 BYTES EN DISCO
              </span>
            </div>

            <div className="space-y-3">
              {sledRecords.map((rec, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-black/60 rounded-xl border border-white/10 text-xs font-mono flex flex-col md:flex-row items-start md:items-center justify-between gap-2"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-teal-300 font-bold">{rec.key}</span>
                      <span className="text-[10px] text-white/50">({rec.payloadType})</span>
                    </div>
                    <div className="text-[10px] text-white/40">
                      Modo: <strong className="text-white">{rec.encryptionMode}</strong> | Persistido a Disco: <strong className="text-rose-400">NO ({rec.persistedToDisk ? 'PERSISTIDO' : 'VOLÁTIL'})</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 text-[10px] font-bold border border-teal-500/40">
                      TTL: {rec.timeToLiveSeconds}s
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/40 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      {rec.state}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 5: ROADMAP 4 FASES */}
        {/* ===================================================================== */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-teal-950/20 border border-teal-500/30 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-teal-300 uppercase flex items-center gap-2">
                  <Compass className="w-4 h-4 text-teal-400" />
                  Roadmap de Implementación NeuroShield Nexus
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Plan de 4 fases para la soberanía del pensamiento y aislamiento de procesamiento estanco.
                </p>
              </div>

              <span className="text-xs font-mono text-emerald-400 font-bold px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                FASE 4/4 COMPLETADA
              </span>
            </div>

            <div className="space-y-3">
              {[
                {
                  step: 1,
                  title: 'Fase 1: Implementación del núcleo soberano con Rust y Actix-web para validación de datos en tiempo real',
                  status: 'COMPLETED',
                  desc: 'Construcción de los microservicios locales en Rust con tipado fuerte inmutable para la intercepción de estímulos entrantes y mitigación de picos de cortisol.',
                  proof: 'RUST-ACTIX-SOVEREIGN-CORE: 0x1a8f...99bc'
                },
                {
                  step: 2,
                  title: 'Fase 2: Integración de WebAssembly (WASM) para el aislamiento total de procesos en el front-end',
                  status: 'COMPLETED',
                  desc: 'Compilación a WASM con Rust Yew para ejecución en sandbox local, eliminando scripts de rastreo y ataques de manipulación cognitiva.',
                  proof: 'WASM-YEW-SANDBOX-VERIFIED: 0x4f2b...88aa'
                },
                {
                  step: 3,
                  title: 'Fase 3: Despliegue del bus de eventos en memoria cifrada para comunicación asíncrona entre micro-módulos',
                  status: 'COMPLETED',
                  desc: 'Malla de comunicación en memoria RAM protegida con AES-256-GCM y Sled KV Store volátil para transferencia segura de telemetría biológica.',
                  proof: 'VOLATILE-EVENT-BUS-AES256: 0x7e3c...11df'
                },
                {
                  step: 4,
                  title: 'Fase 4: Auditoría de privacidad ética mediante el principio de no persistencia de datos (Ephemeral State Management)',
                  status: 'COMPLETED',
                  desc: 'Certificación formal de no-persistencia: Cero bytes almacenados en disco, purga periódica de intenciones y soberanía neuro-biológica garantizada.',
                  proof: 'EPHEMERAL-STATE-AUDIT-PASS: 0x9c41...33ea'
                }
              ].map((step, idx) => (
                <div key={idx} className="p-4 bg-black/60 rounded-xl border border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-300 flex items-center justify-center text-xs font-bold border border-teal-500/40">
                        {step.step}
                      </div>
                      <span className="text-xs font-bold text-white">{step.title}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/40 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      COMPLETED
                    </span>
                  </div>

                  <p className="text-[11px] text-white/70">{step.desc}</p>

                  <div className="p-2 bg-zinc-950 rounded border border-white/5 flex items-center justify-between text-[10px] font-mono">
                    <span className="text-white/40">Evidencia Criptográfica:</span>
                    <span className="text-teal-300 font-bold">{step.proof}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
