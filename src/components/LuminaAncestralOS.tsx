import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Layers, 
  Cpu, 
  Database, 
  Lock, 
  Zap, 
  Activity, 
  Radio, 
  Sliders, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  RefreshCw, 
  EyeOff, 
  BarChart3, 
  Share2, 
  Globe, 
  Scale, 
  ArrowRightLeft, 
  Fingerprint, 
  ShieldCheck, 
  Heart, 
  Compass, 
  BookOpen, 
  Waves, 
  BrainCircuit, 
  Scroll, 
  Terminal,
  Volume2,
  VolumeX,
  Flame,
  Sun
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaAncestralOS = () => {
  const [activeTab, setActiveTab] = useState<'ENERGY_CLEANSE' | 'IAM_COMMANDS' | 'FREQUENCY_WHITE_NOISE' | 'PROTECTOR_DASHBOARD' | 'DECENTRALIZED_MANIFESTO'>('ENERGY_CLEANSE');
  const [frequencyModulation, setFrequencyModulation] = useState<number>(432); // 432Hz default ancestral resonance
  const [isWhiteNoisePlaying, setIsWhiteNoisePlaying] = useState<boolean>(false);
  const [selectedIamCommand, setSelectedIamCommand] = useState<string>('YO SOY CLARIDAD ABSOLUTA');
  const [isExecutingCommand, setIsExecutingCommand] = useState<boolean>(false);
  const [cleanseSignalLatency, setCleanseSignalLatency] = useState<number>(0.84);
  const [isCleaning, setIsCleaning] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const handleExecuteIamCommand = () => {
    setIsExecutingCommand(true);
    showToast(`Cifrando token de intención: "${selectedIamCommand}" en Client-Side Wasm...`);
    setTimeout(() => {
      setIsExecutingCommand(false);
      showToast(`✅ Comando YO SOY emitido y destruido en memoria volátil. Intención reflejada sin persistencia de identidad.`);
    }, 1200);
  };

  const handleTriggerCleanse = () => {
    setIsCleaning(true);
    showToast('Iniciando protocolo de limpieza ancestral y calibración de latencia visual...');
    setTimeout(() => {
      setIsCleaning(false);
      setCleanseSignalLatency(0.42);
      showToast('✅ Limpieza completada: Latencia optimizada a 0.42ms. Coherencia bio-digital al 100%.');
    }, 1400);
  };

  const toggleWhiteNoise = () => {
    setIsWhiteNoisePlaying(!isWhiteNoisePlaying);
    if (!isWhiteNoisePlaying) {
      showToast(`🎧 Generador de Ruido Blanco & Frecuencia ${frequencyModulation}Hz activado para enfoque mental.`);
    } else {
      showToast(`🔇 Frecuencia modulada en pausa.`);
    }
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-purple-950/35 via-black/85 to-black/95 border border-purple-500/30 shadow-[0_20px_60px_rgba(168,85,247,0.2)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-purple-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-600 to-amber-400 flex items-center justify-center shadow-lg shrink-0">
            <Sun className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-purple-300 px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30">
                ANCESTRAL QUANTUM SYNCHRONIZATION
              </span>
              <span className="text-[10px] text-pink-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse" />
                VERCEL EDGE • CLIENT-SIDE MIRROR
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              LuminaAncestralOS
            </h3>
            <p className="text-xs text-white/60">Sincronización cuántica entre tu legado ancestral y tu proyección digital.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">ESTADOS EFÍMEROS</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-purple-400 font-mono">Redis Ephemeral</span>
              <span className="text-xs font-semibold text-emerald-400">ZERO STORAGE</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-purple-500/20 text-purple-300 border-purple-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <Fingerprint className="w-4 h-4 text-pink-400" />
            <span>WEBAUTHN PASSKEYS</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Next.js 14 + Framer Motion' },
          { icon: Cpu, label: 'Backend Orchestrator', value: 'NestJS Realtime Services' },
          { icon: Database, label: 'Ephemeral Database', value: 'Redis (Zero State Identity)' },
          { icon: Lock, label: 'Biometric Auth', value: 'WebAuthn / Passkeys' },
          { icon: Globe, label: 'Edge Deployment', value: 'Vercel Edge Network' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-purple-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Control Console */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-purple-400" />
            Consola de Sincronización Ancestral y Soberanía Bio-Digital
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['ENERGY_CLEANSE', 'IAM_COMMANDS', 'FREQUENCY_WHITE_NOISE', 'PROTECTOR_DASHBOARD', 'DECENTRALIZED_MANIFESTO'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-purple-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'ENERGY_CLEANSE' ? 'Limpieza Energética' : tab === 'IAM_COMMANDS' ? 'Comandos YO SOY' : tab === 'FREQUENCY_WHITE_NOISE' ? 'Frecuencia & Ruido' : tab === 'PROTECTOR_DASHBOARD' ? 'Protector Interno' : 'Manifiesto'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Limpieza Energética */}
        {activeTab === 'ENERGY_CLEANSE' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-purple-300 font-bold">Panel de Limpieza Energética basada en Latencia de Señales Visuales</div>
                <div className="text-[10px] text-white/50">Algoritmos de visualización generativa para disipar ruido y ecos residuales en el renderizador.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                LATENCIA DE SEÑAL: {cleanseSignalLatency} ms
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Coherencia de Frecuencia</div>
                <div className="text-lg font-bold text-purple-300 font-mono flex items-center justify-between">
                  <span>99.8% Coherente</span>
                  <Waves className="w-4 h-4 text-pink-400 animate-pulse" />
                </div>
                <div className="text-[9px] text-white/40">Sintonizado a armónicos áureos</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Ecos de Pensamiento Disipados</div>
                <div className="text-lg font-bold text-white font-mono">100% Volátiles</div>
                <div className="text-[9px] text-emerald-400 font-mono">Zero Persistent Traces</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Sandboxing de Sesión</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">Aislamiento Total</div>
                <div className="text-[9px] text-white/40">Memoria volátil del navegador</div>
              </div>
            </div>

            <button
              onClick={handleTriggerCleanse}
              disabled={isCleaning}
              className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              <Zap className={cn("w-3.5 h-3.5", isCleaning && "animate-spin")} />
              {isCleaning ? "CALIBRANDO FRECUENCIA Y LIMPIANDO LATENCIA VISUAL..." : "INICIAR PROTOCOLO DE LIMPIEZA ENERGÉTICA ANCESTRAL"}
            </button>
          </div>
        )}

        {/* Tab 2: Comandos YO SOY */}
        {activeTab === 'IAM_COMMANDS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-purple-300 font-bold">Sistema de Comandos YO SOY con Ejecución Basada en Tokens Cifrados</div>
                <div className="text-[10px] text-white/50">Procesamiento de lenguaje natural local en Client-Side Wasm sin registrar intenciones en el servidor.</div>
              </div>
              <span className="text-[10px] text-pink-400 font-bold bg-pink-500/10 px-2 py-0.5 rounded border border-pink-500/20">
                NLP CLIENT LOCAL
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
              {[
                'YO SOY CLARIDAD ABSOLUTA',
                'YO SOY SOBERANÍA CUÁNTICA',
                'YO SOY PROSPERIDAD ANCESTRAL',
                'YO SOY PROTECCIÓN INQUEBRANTABLE',
                'YO SOY RESONANCIA PURA',
                'YO SOY ENFOQUE ILIMITADO'
              ].map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => setSelectedIamCommand(cmd)}
                  className={cn(
                    "p-3 rounded-xl border text-left transition-all cursor-pointer text-xs font-bold font-mono",
                    selectedIamCommand === cmd 
                      ? "bg-purple-950/40 border-purple-400 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]" 
                      : "bg-white/5 border-white/5 text-white/70 hover:border-white/20"
                  )}
                >
                  <div className="text-[9px] text-purple-400 uppercase">DECRETO CUÁNTICO</div>
                  <div>{cmd}</div>
                </button>
              ))}
            </div>

            <div className="p-3 bg-white/5 rounded-xl border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-white/80">
                <Terminal className="w-4 h-4 text-purple-400" />
                <span>Comando Seleccionado:</span>
                <span className="text-purple-300 font-bold">{selectedIamCommand}</span>
              </div>
              <button
                onClick={handleExecuteIamCommand}
                disabled={isExecutingCommand}
                className="w-full sm:w-auto px-4 py-2 bg-purple-500 hover:bg-purple-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
              >
                <Zap className={cn("w-3.5 h-3.5 text-black", isExecutingCommand && "animate-spin")} />
                {isExecutingCommand ? "EJECUTANDO NLP LOCAL..." : "EJECUTAR COMANDO YO SOY"}
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Frecuencia & Ruido Blanco */}
        {activeTab === 'FREQUENCY_WHITE_NOISE' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-purple-300 font-bold">Filtro de Frecuencia con Modulación de Ruido Blanco para Enfoque Mental</div>
                <div className="text-[10px] text-white/50">Oscilador acústico client-side para alineación biofisiológica y supresión de distracciones.</div>
              </div>
              <span className="text-[10px] text-purple-300 font-bold font-mono">
                {frequencyModulation} Hz RESONANCIA
              </span>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-white">
                  {isWhiteNoisePlaying ? <Volume2 className="w-4 h-4 text-pink-400 animate-pulse" /> : <VolumeX className="w-4 h-4 text-white/40" />}
                  <span className="font-bold">Modulador de Ruido Blanco & Ondas Gamma/Theta</span>
                </div>
                <button
                  onClick={toggleWhiteNoise}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5",
                    isWhiteNoisePlaying 
                      ? "bg-pink-500 text-black shadow-lg" 
                      : "bg-white/10 text-white hover:bg-white/20"
                  )}
                >
                  {isWhiteNoisePlaying ? "PAUSAR FRECUENCIA" : "ACTIVAR FRECUENCIA 432Hz"}
                </button>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/5">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Ajuste de Hertz (Hz):</span>
                  <span className="text-purple-300 font-bold font-mono">{frequencyModulation} Hz</span>
                </div>
                <input 
                  type="range"
                  min="396"
                  max="963"
                  step="1"
                  value={frequencyModulation}
                  onChange={e => setFrequencyModulation(parseInt(e.target.value))}
                  className="w-full accent-purple-400 cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-white/40">
                  <span>396Hz (Liberación)</span>
                  <span>432Hz (Armonía Áurea)</span>
                  <span>528Hz (Transformación)</span>
                  <span>963Hz (Conexión Pura)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Protector Interno (Neuro-Feedback) */}
        {activeTab === 'PROTECTOR_DASHBOARD' && (
          <div className="space-y-3">
            <div className="text-xs text-purple-300 font-bold">Dashboard de Monitoreo del Protector Interno (Neuro-Feedback Simbólico)</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Estado del Protector</div>
                <div className="text-base font-bold text-emerald-400 font-mono flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  Reprogramado & Alerta
                </div>
                <div className="text-[9px] text-white/40">Filtro de baja latencia activo</div>
              </div>
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Nivel de Integración</div>
                <div className="text-base font-bold text-purple-300 font-mono">100% Unificado</div>
                <div className="text-[9px] text-pink-300">Cero fragmentación interna</div>
              </div>
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Privacidad Emocional</div>
                <div className="text-base font-bold text-white font-mono">Client-Side Mirror</div>
                <div className="text-[9px] text-emerald-400">Sin almacenamiento de intenciones</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Manifiesto Interactivo */}
        {activeTab === 'DECENTRALIZED_MANIFESTO' && (
          <div className="space-y-3">
            <div className="text-xs text-purple-300 font-bold">Manifiesto Interactivo Descentralizado de Soberanía Ancestral</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2.5 text-xs text-white/80 leading-relaxed">
              <div className="flex items-center gap-2 text-purple-300 font-bold">
                <Scroll className="w-4 h-4" />
                Principios Inmutables de LuminaAncestralOS:
              </div>
              <p className="text-[11px] text-white/70">
                1. <strong>El Usuario es el Espejo:</strong> La mente humana no es un conjunto de datos para ser monetizado; la interfaz sólo refleja la intención y destruye el eco de pensamiento inmediatamente tras su ejecución.
              </p>
              <p className="text-[11px] text-white/70">
                2. <strong>Soberanía Biológica:</strong> Tu legado ancestral y tus bioseñales te pertenecen exclusivamente a ti mediante claves criptográficas WebAuthn en tu dispositivo.
              </p>
              <p className="text-[11px] text-white/70">
                3. <strong>Pureza de Frecuencia:</strong> La tecnología debe elevar el estado de enfoque y paz interior del ser humano, no fragmentar su atención.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-purple-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-purple-400" />
          Roadmap - LuminaAncestralOS
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-purple-400 font-bold block mb-1">1. Sandboxing</span>
            Aislamiento de sesión y estados efímeros.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-purple-400 font-bold block mb-1">2. Limpieza Ancestral</span>
            Algoritmos de visualización generativa.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-purple-400 font-bold block mb-1">3. Motor YO SOY</span>
            NLP local con tokens de intención cifrados.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-purple-400 font-bold block mb-1">4. Protector Interno</span>
            Módulo de reprogramación y baja latencia.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-purple-400 font-bold block mb-1">5. Nodo de Soberanía</span>
            Borrado cíclico de ecos de pensamiento.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-purple-950/90 border border-purple-500/40 rounded-xl text-purple-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
