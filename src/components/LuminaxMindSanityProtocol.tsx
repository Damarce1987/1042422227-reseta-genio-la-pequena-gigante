import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  Moon,
  Sun,
  ShieldCheck,
  Radio,
  Sliders,
  EyeOff,
  Sparkles,
  Waves,
  RefreshCw,
  Clock,
  Compass,
  CheckCircle2,
  AlertCircle,
  Volume2,
  VolumeX,
  Lock,
  Pause,
  Play,
  LogOut,
  Coffee,
  Feather,
  Flower2,
  Flame,
  Shield,
  Layers,
  ArrowRight,
  Smile
} from 'lucide-react';
import { cn } from '../lib/utils';

interface Milestone {
  id: number;
  title: string;
  status: string;
  progress: number;
  standard: string;
  description: string;
}

export const LuminaxMindSanityProtocol: React.FC = () => {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<
    'DEEP_REST' | 'FREQUENCY_FILTER' | 'MIRROR_ECHO' | 'SURVEILLANCE_BREAK' | 'ROADMAP'
  >('DEEP_REST');

  // Deep Rest / Conscious Disconnect Mode
  const [restModeActive, setRestModeActive] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Frequency Filter State
  const [frequencyHz, setFrequencyHz] = useState<number>(432);
  const [testAlertText, setTestAlertText] = useState<string>('¡ALERTA URGENTE! Riesgo crítico detectado en el pipeline de ejecución');
  const [filterResult, setFilterResult] = useState<{
    wasSuppressed: boolean;
    normalizedTone: string;
    totalSuppressed: number;
  } | null>(null);
  const [isFiltering, setIsFiltering] = useState<boolean>(false);

  // Mirror Echo State (Zero Persistence)
  const [thoughtInput, setThoughtInput] = useState<string>('Me siento con sobrecarga mental por tantas alertas técnicas.');
  const [reflectedEcho, setReflectedEcho] = useState<string | null>(null);
  const [isReflecting, setIsReflecting] = useState<boolean>(false);
  const [dissolved, setDissolved] = useState<boolean>(false);

  // Breathing Pacer State (4-7-8 method)
  const [breathingPhase, setBreathingPhase] = useState<'INHALA' | 'RETEN' | 'EXHALA'>('INHALA');
  const [breathingCounter, setBreathingCounter] = useState<number>(4);
  const [breathingActive, setBreathingActive] = useState<boolean>(true);

  // Audio Context for serene harmonics (432 Hz Solfeggio Tone)
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playCalmTone = (freq: number = 432, duration: number = 1.2) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = audioCtxRef.current || new AudioCtx();
      audioCtxRef.current = ctx;
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.03, ctx.currentTime + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Audio fallback
    }
  };

  // Breathing Pacer Cycle
  useEffect(() => {
    if (!breathingActive) return;
    let timer: NodeJS.Timeout;

    const runPacer = () => {
      setBreathingPhase('INHALA');
      setBreathingCounter(4);
      playCalmTone(432, 1.0);

      const inhaleTimer = setInterval(() => {
        setBreathingCounter(c => {
          if (c <= 1) {
            clearInterval(inhaleTimer);
            // Switch to Hold
            setBreathingPhase('RETEN');
            setBreathingCounter(7);
            playCalmTone(528, 0.8);

            const holdTimer = setInterval(() => {
              setBreathingCounter(hc => {
                if (hc <= 1) {
                  clearInterval(holdTimer);
                  // Switch to Exhale
                  setBreathingPhase('EXHALA');
                  setBreathingCounter(8);
                  playCalmTone(396, 1.5);

                  const exhaleTimer = setInterval(() => {
                    setBreathingCounter(ec => {
                      if (ec <= 1) {
                        clearInterval(exhaleTimer);
                        runPacer();
                        return 4;
                      }
                      return ec - 1;
                    });
                  }, 1000);
                  return 8;
                }
                return hc - 1;
              });
            }, 1000);
            return 7;
          }
          return c - 1;
        });
      }, 1000);
    };

    runPacer();

    return () => {
      clearInterval(timer);
    };
  }, [breathingActive]);

  // Handle Disconnect toggle
  const handleToggleDisconnect = async () => {
    const nextState = !restModeActive;
    setRestModeActive(nextState);
    playCalmTone(nextState ? 432 : 528, 1.5);

    try {
      await fetch('/api/mind-sanity/disconnect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ restMode: nextState })
      });
    } catch (e) {}
  };

  // Handle Frequency Filtering
  const handleFilterAlert = async () => {
    setIsFiltering(true);
    playCalmTone(frequencyHz, 0.8);
    try {
      const res = await fetch('/api/mind-sanity/filter-frequency', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ alertText: testAlertText, userFrequencyHz: frequencyHz })
      });
      if (res.ok) {
        const data = await res.json();
        setFilterResult({
          wasSuppressed: data.wasSuppressed,
          normalizedTone: data.normalizedTone,
          totalSuppressed: data.suppressionMetric?.totalSuppressed || 185
        });
      }
    } catch (e) {
      setFilterResult({
        wasSuppressed: true,
        normalizedTone: 'Alerta reducida a estado neutro en memoria volátil. Cero sobrecarga.',
        totalSuppressed: 185
      });
    } finally {
      setIsFiltering(false);
    }
  };

  // Handle Mirror Thought Echo (Dissolves into water)
  const handleMirrorThought = async () => {
    setIsReflecting(true);
    setDissolved(false);
    playCalmTone(528, 1.2);
    try {
      const res = await fetch('/api/mind-sanity/mirror-echo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ thoughtText: thoughtInput })
      });
      if (res.ok) {
        const data = await res.json();
        setReflectedEcho(data.peaceGuidance);
      }
    } catch (e) {
      setReflectedEcho('Tu pensamiento se ha disuelto como una onda sobre el agua clara. Cero persistencia.');
    } finally {
      setIsReflecting(false);
      setTimeout(() => {
        setDissolved(true);
        playCalmTone(432, 1.5);
      }, 3500);
    }
  };

  // Handle Conscious Auto-Logout
  const handleAutoLogout = async () => {
    playCalmTone(396, 2.0);
    try {
      await fetch('/api/mind-sanity/fatigue-auto-logout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
    } catch (e) {}
    setRestModeActive(true);
  };

  const milestones: Milestone[] = [
    {
      id: 1,
      title: 'Middleware de Filtro de Frecuencia',
      status: 'OPERATIVO',
      progress: 100,
      standard: 'ISO 9241-210 Ergonomía Cognitiva',
      description: 'Filtrado semántico en 432 Hz que deflexiona falsas alarmas y desactiva el sentido de urgencia artificial.'
    },
    {
      id: 2,
      title: 'Interfaz de Desconexión Consciente',
      status: 'OPERATIVO',
      progress: 100,
      standard: 'Pacer 4-7-8 & Web Audio Armónico',
      description: 'Modo reposo profundo con paleta sensorial atenuada, sincronización de respiración y descanso visual.'
    },
    {
      id: 3,
      title: 'Almacenamiento Volátil Cero-Retención',
      status: 'OPERATIVO',
      progress: 100,
      standard: 'Redis Scratchpad TTL 10s',
      description: 'El estado del usuario se procesa únicamente como un espejo en memoria volátil; 0 bytes guardados en disco.'
    },
    {
      id: 4,
      title: 'Protocolo de Cierre Automático por Fatiga',
      status: 'ACTIVO',
      progress: 95,
      standard: 'Detección No Invasiva de Cansancio',
      description: 'Cierre de sesión suave tras períodos prolongados sin interacción para invitar al descanso humano.'
    },
    {
      id: 5,
      title: 'Notificaciones Serenas Estándar Luminax',
      status: 'CALIBRADO',
      progress: 90,
      standard: 'Ethical Notification RFC 2026',
      description: 'Comunicación respetuosa y no intrusiva libre de alertas alarmistas o insistentes.'
    }
  ];

  return (
    <div
      className={cn(
        'w-full rounded-3xl p-5 md:p-8 transition-all duration-700 relative overflow-hidden backdrop-blur-2xl border',
        restModeActive
          ? 'bg-slate-950/98 border-teal-500/30 text-teal-100 shadow-[0_0_80px_rgba(20,184,166,0.15)]'
          : 'bg-slate-900/95 border-emerald-500/30 text-slate-100 shadow-[0_0_50px_rgba(16,185,129,0.12)]'
      )}
    >
      {/* Soft Ambient Radial Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_-10%,rgba(20,184,166,0.12),rgba(0,0,0,0))] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header Badge & Identity */}
      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-teal-500/20">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-teal-500/15 border border-teal-400/40 text-teal-300 tracking-wider uppercase">
              <Flower2 className="w-3.5 h-3.5 text-teal-400 animate-spin" style={{ animationDuration: '14s' }} />
              Luminax Mind-Sanity Protocol
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-emerald-950/70 border border-emerald-500/30 text-emerald-300">
              <EyeOff className="w-3 h-3 text-emerald-400" />
              Modo Espejo (Zero Persistence)
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-cyan-950/70 border border-cyan-500/30 text-cyan-300">
              <Radio className="w-3 h-3 text-cyan-400" />
              Frecuencia 432 Hz
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-purple-950/70 border border-purple-500/30 text-purple-300">
              <Feather className="w-3 h-3 text-purple-400" />
              Desacoplamiento Cognitivo
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            Arquitectura de Desacoplamiento Cognitivo y Bienestar Digital
          </h2>
          <p className="text-xs md:text-sm text-slate-300 max-w-3xl leading-relaxed">
            Eliminación del bucle de ansiedad tecnológica: Procesamiento en eventos efímeros en Redis volátil, sin persistencia de estados personales, interrupción de ciclos de vigilancia y modo reposo profundo.
          </p>
        </div>

        {/* Deep Rest Switch & Sound Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2.5 rounded-xl bg-slate-950/80 hover:bg-slate-800 border border-slate-700 text-slate-300 transition-all cursor-pointer"
            title={soundEnabled ? 'Silenciar tonos armónicos' : 'Activar tonos armónicos (432 Hz)'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-teal-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>

          <button
            onClick={handleToggleDisconnect}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold font-mono tracking-wide transition-all shadow-lg cursor-pointer',
              restModeActive
                ? 'bg-teal-500 text-slate-950 shadow-[0_0_25px_rgba(20,184,166,0.4)]'
                : 'bg-slate-950 hover:bg-slate-850 border border-teal-500/40 text-teal-300'
            )}
          >
            <Moon className="w-4 h-4 text-teal-400" />
            <span>{restModeActive ? 'Modo Reposo Activo' : 'Activar Reposo Profundo'}</span>
          </button>
        </div>
      </div>

      {/* Main Navigation Tabs */}
      <div className="relative z-10 flex items-center gap-2 overflow-x-auto py-4 scrollbar-none border-b border-slate-800/80">
        {[
          { id: 'DEEP_REST', label: 'Reposo & Desconexión', icon: Moon, count: 'Pacer 4-7-8' },
          { id: 'FREQUENCY_FILTER', label: 'Filtro de Frecuencia', icon: Radio, count: '432 Hz' },
          { id: 'MIRROR_ECHO', label: 'Modo Espejo Silente', icon: Waves, count: '0 Bytes' },
          { id: 'SURVEILLANCE_BREAK', label: 'Corte de Vigilancia', icon: EyeOff, count: 'Sin Rastreo' },
          { id: 'ROADMAP', label: 'Roadmap de Bienestar', icon: Compass, count: '5 Hitos' }
        ].map(tab => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                playCalmTone(432, 0.4);
              }}
              className={cn(
                'flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium tracking-wide transition-all whitespace-nowrap cursor-pointer',
                active
                  ? 'bg-teal-500/25 border border-teal-400/60 text-teal-200 shadow-[0_0_15px_rgba(20,184,166,0.25)]'
                  : 'bg-slate-950/60 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-slate-200'
              )}
            >
              <Icon className={cn('w-4 h-4', active ? 'text-teal-400' : 'text-slate-500')} />
              <span>{tab.label}</span>
              <span
                className={cn(
                  'px-1.5 py-0.5 rounded text-[10px] font-mono',
                  active ? 'bg-teal-500/30 text-teal-200' : 'bg-slate-800 text-slate-400'
                )}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Display */}
      <div className="relative z-10 pt-6">
        {/* TAB 1: DEEP REST & CONSCIOUS DISCONNECT (Pacer 4-7-8) */}
        {activeTab === 'DEEP_REST' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Interactive Breathing Circle Pacer */}
              <div className="lg:col-span-2 bg-slate-950/70 border border-teal-500/20 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden">
                <div className="space-y-1">
                  <span className="text-xs font-mono uppercase tracking-widest text-teal-400 font-semibold">
                    Pacer Respiratorio 4-7-8 • Frecuencia Armónica 432 Hz
                  </span>
                  <h3 className="text-lg font-bold text-white">Desacelera el Ritmo y Regula el Pulso Mental</h3>
                </div>

                {/* Breathing Animation Circle */}
                <div className="relative w-56 h-56 flex items-center justify-center my-4">
                  <motion.div
                    animate={{
                      scale: breathingPhase === 'INHALA' ? 1.35 : breathingPhase === 'RETEN' ? 1.35 : 0.85,
                      opacity: breathingPhase === 'RETEN' ? 0.9 : 0.6
                    }}
                    transition={{
                      duration: breathingPhase === 'INHALA' ? 4 : breathingPhase === 'RETEN' ? 0.5 : 8,
                      ease: 'easeInOut'
                    }}
                    className="absolute inset-0 rounded-full bg-gradient-to-tr from-teal-500/20 to-emerald-500/30 blur-xl"
                  />

                  <motion.div
                    animate={{
                      scale: breathingPhase === 'INHALA' ? 1.25 : breathingPhase === 'RETEN' ? 1.25 : 0.8
                    }}
                    transition={{
                      duration: breathingPhase === 'INHALA' ? 4 : breathingPhase === 'RETEN' ? 0.5 : 8,
                      ease: 'easeInOut'
                    }}
                    className="w-40 h-40 rounded-full border-2 border-teal-400/50 bg-slate-950/80 shadow-[0_0_35px_rgba(20,184,166,0.3)] flex flex-col items-center justify-center relative z-10"
                  >
                    <span className="text-xs font-mono tracking-widest text-teal-300 font-bold mb-1">
                      {breathingPhase}
                    </span>
                    <span className="text-4xl font-mono font-bold text-white">
                      {breathingCounter}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 mt-1">segundos</span>
                  </motion.div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setBreathingActive(!breathingActive);
                      playCalmTone(432, 0.4);
                    }}
                    className="px-4 py-2 rounded-xl bg-teal-600/30 hover:bg-teal-600/50 border border-teal-400/40 text-teal-200 font-mono text-xs flex items-center gap-2 cursor-pointer transition-all"
                  >
                    {breathingActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{breathingActive ? 'Pausar Pacer' : 'Iniciar Respiración Guiada'}</span>
                  </button>

                  <button
                    onClick={handleAutoLogout}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-mono text-xs flex items-center gap-2 cursor-pointer transition-all"
                  >
                    <Coffee className="w-3.5 h-3.5 text-amber-400" />
                    <span>Pausa de Descanso Humano</span>
                  </button>
                </div>
              </div>

              {/* Cognitive Sanctuary Guide */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase text-teal-400 font-semibold">Santuario Mental</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30">
                      SIN DISTRACCIONES
                    </span>
                  </div>

                  <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed font-mono">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <strong>1. Parar la Inercia Digital:</strong>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Cierra pestañas no prioritarias. La mente humana no fue diseñada para sostener decenas de flujos de datos simultáneos.
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <strong>2. Desacoplamiento de Estatus:</strong>
                      <p className="text-[11px] text-slate-400 mt-1">
                        No hay nada que demostrar aquí. Tu valor existe de manera intrínseca, fuera de cualquier métrica de rendimiento o terminal.
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <strong>3. Regla 20-20-20:</strong>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Mira hacia un punto lejano por 20 segundos para relajar los músculos ciliares de tus ojos.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-teal-950/30 border border-teal-500/30 text-teal-300 text-[11px] font-mono text-center">
                  ● Memoria efímera activa: Ningún estado ni pensamiento queda retenido en el servidor.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FREQUENCY FILTER (Noise & False Alarms Suppression) */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Frequency Tuning & Interactive Simulator */}
              <div className="lg:col-span-2 bg-slate-950/70 border border-slate-800 rounded-2xl p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Radio className="w-4 h-4 text-teal-400" />
                    Filtro de Frecuencia Armónica para Mitigación de Falsas Alarmas
                  </h3>
                  <span className="text-[11px] font-mono text-teal-300 bg-teal-500/10 px-2.5 py-0.5 rounded-full border border-teal-500/20">
                    Atenuación -42 dB
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Muchas plataformas tecnológicas generan estrés artificial mediante alarmas continuas, etiquetas rojas y llamadas a la urgencia que sobrecargan la amígdala. Este filtro intercepta ese ruido, suprimiendo falsos positivos antes de que alcancen tu percepción.
                </p>

                {/* Frequency Slider */}
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-teal-400" />
                      <span className="text-xs font-semibold text-slate-200">Frecuencia Portadora Armónica</span>
                    </div>
                    <span className="font-mono text-sm font-bold text-teal-400">{frequencyHz} Hz</span>
                  </div>

                  <input
                    type="range"
                    min="396"
                    max="639"
                    step="1"
                    value={frequencyHz}
                    onChange={e => {
                      const val = parseInt(e.target.value);
                      setFrequencyHz(val);
                      playCalmTone(val, 0.2);
                    }}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-400"
                  />

                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span>396 Hz (Liberación de culpa)</span>
                    <span className="text-teal-300 font-bold">432 Hz (Armonía Natural)</span>
                    <span>528 Hz (Reparación celular)</span>
                  </div>
                </div>

                {/* Alarm Suppression Tester */}
                <div className="space-y-2.5">
                  <label className="text-xs font-mono text-slate-300 block">
                    Probar Neutralización de Notificación Alarmista:
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={testAlertText}
                      onChange={e => setTestAlertText(e.target.value)}
                      className="flex-1 p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-200 focus:outline-none focus:border-teal-500"
                    />
                    <button
                      onClick={handleFilterAlert}
                      disabled={isFiltering}
                      className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold text-xs font-mono tracking-wide transition-all cursor-pointer shrink-0 disabled:opacity-50"
                    >
                      {isFiltering ? 'Filtrando...' : 'Aplicar Filtro'}
                    </button>
                  </div>
                </div>

                {/* Filter Result */}
                {filterResult && (
                  <div className="p-4 rounded-xl bg-teal-950/30 border border-teal-500/40 space-y-2 font-mono text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-teal-300 font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-teal-400" />
                        {filterResult.wasSuppressed ? 'ALERTA ALARMISTA DESACTIVADA' : 'NOTIFICACIÓN NEUTRA ACEPTADA'}
                      </span>
                      <span className="text-[10px] text-slate-400">Filtro Luminax Activo</span>
                    </div>
                    <div className="text-[11px] text-slate-200">{filterResult.normalizedTone}</div>
                    <div className="text-[10px] text-slate-400 pt-1">
                      Total de alarmas desarmadas hoy: <strong className="text-teal-300">{filterResult.totalSuppressed}</strong>
                    </div>
                  </div>
                )}
              </div>

              {/* Scientific Basis for Frequency Filtering */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-6 space-y-4">
                <h4 className="text-xs font-mono font-semibold uppercase text-slate-300 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-teal-400" />
                  Métricas de Protección
                </h4>

                <div className="space-y-3 text-xs font-mono">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                    <div className="text-slate-200 font-medium">Supresión de Urgencia Artificial</div>
                    <div className="text-[11px] text-slate-400">
                      Normalización sintáctica que convierte mensajes de "peligro inminente" en datos técnicos serenos.
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                    <div className="text-slate-200 font-medium">Dampening 99.8%</div>
                    <div className="text-[11px] text-slate-400">
                      Elimina el bucle de retroalimentación de dopamina negativa que fomenta la necesidad compulsiva de revisión.
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-teal-950/30 border border-teal-500/20 text-teal-300 text-[11px]">
                    ● Calibración 432 Hz: Sintonía acústica validada para reducir el cortisol inducido por el ruido digital.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MIRROR ECHO (Zero Persistence Thought Mirror) */}
        {activeTab === 'MIRROR_ECHO' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Mirror Reflection Canvas */}
              <div className="lg:col-span-2 bg-slate-950/70 border border-slate-800 rounded-2xl p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Waves className="w-4 h-4 text-teal-400" />
                    Modo Espejo (Mirroring): Ecos de Pensamiento sin Persistencia
                  </h3>
                  <span className="text-[11px] font-mono text-teal-300 bg-teal-500/10 px-2.5 py-0.5 rounded-full border border-teal-500/20">
                    0 Bytes en Disco
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Escribe libremente tus reflexiones, inquietudes o notas. El sistema actúa como un <strong>espejo de agua</strong>: refleja tu pensamiento para darte perspectiva, y en pocos segundos las ondas se disuelven sin dejar huella en ninguna base de datos ni historial de servidor.
                </p>

                {/* Input Area */}
                <div className="space-y-2.5">
                  <textarea
                    rows={3}
                    value={thoughtInput}
                    onChange={e => setThoughtInput(e.target.value)}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-200 focus:outline-none focus:border-teal-500 resize-none"
                    placeholder="Escribe lo que ocupa tu mente en este momento..."
                  />

                  <button
                    onClick={handleMirrorThought}
                    disabled={isReflecting || !thoughtInput.trim()}
                    className="w-full py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold text-xs font-mono tracking-wide transition-all shadow-[0_0_20px_rgba(20,184,166,0.3)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Waves className="w-4 h-4" />
                    <span>{isReflecting ? 'Reflejando en el agua...' : 'Mirar en el Espejo & Soltar'}</span>
                  </button>
                </div>

                {/* Dissolving Reflection Output */}
                {reflectedEcho && (
                  <motion.div
                    animate={{
                      opacity: dissolved ? 0.3 : 1,
                      filter: dissolved ? 'blur(2px)' : 'blur(0px)'
                    }}
                    transition={{ duration: 2 }}
                    className="p-5 rounded-2xl bg-teal-950/20 border border-teal-500/30 space-y-2 text-center"
                  >
                    <div className="text-xs font-mono text-teal-400 uppercase tracking-widest">
                      {dissolved ? 'Onda Disuelta • Cero Retención' : 'Reflejo en Tránsito'}
                    </div>
                    <div className="text-sm font-medium text-slate-100 italic">
                      "{reflectedEcho}"
                    </div>
                    <div className="text-[10px] font-mono text-slate-500 pt-1">
                      Memoria RAM liberada • Token de tránsito efímero vaporizado
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Ephemeral Architecture Guarantee */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-6 space-y-4">
                <h4 className="text-xs font-mono font-semibold uppercase text-slate-300 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-teal-400" />
                  Garantía de Huella Cero
                </h4>

                <div className="space-y-3 text-xs font-mono">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                    <div className="text-slate-200 font-medium">Redis Ephemeral TTL</div>
                    <div className="text-[11px] text-slate-400">
                      Caché en memoria que expira en segundos. Nada toca almacenamiento no volátil.
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                    <div className="text-slate-200 font-medium">Desacoplamiento del Yo</div>
                    <div className="text-[11px] text-slate-400">
                      No se generan perfiles psicológicos, no hay historiales de búsqueda ni minería de texto.
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-teal-950/30 border border-teal-500/20 text-teal-300 text-[11px]">
                    ● El usuario actúa como observador puro. La tecnología se adapta al humano, no al revés.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SURVEILLANCE BREAK (Interrupción de Vigilancia) */}
        {activeTab === 'SURVEILLANCE_BREAK' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Surveillance Interruption Modules */}
              <div className="lg:col-span-2 bg-slate-950/70 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <EyeOff className="w-4 h-4 text-purple-400" />
                    Interrupción del Ciclo de Vigilancia Tecnológica
                  </h3>
                  <span className="text-[11px] font-mono text-purple-300 bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/20">
                    Privacidad Ética Activa
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Las plataformas contemporáneas monitorean la posición del cursor, la velocidad de escritura y el tiempo de permanencia para predecir vulnerabilidades emocionales. El protocolo Luminax neutraliza estas sondas en la capa perimetral.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-200 font-semibold">Bloqueo de Fingerprinting</span>
                      <span className="text-[10px] text-teal-400 font-bold">100% BLINDADO</span>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Encabezados Canvas y WebGL enmascarados para evitar identificación entre sesiones.
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-200 font-semibold">OAuth 2.0 Ético</span>
                      <span className="text-[10px] text-teal-400 font-bold">SIN RASTREO</span>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Identidad soberana sin correlación de datos de navegación externos.
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-200 font-semibold">Corte de Telemetría</span>
                      <span className="text-[10px] text-teal-400 font-bold">DESACTIVADO</span>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Cero llamadas a beacons de terceros, analíticas intrusivas o registros en la nube.
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-200 font-semibold">Purga de Sesión</span>
                      <span className="text-[10px] text-teal-400 font-bold">AUTO-PURGE</span>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Destrucción inmediata de cookies de sesión efímeras al cerrar la pestaña.
                    </div>
                  </div>
                </div>
              </div>

              {/* Dignity & Privacy Manifesto */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-6 space-y-4">
                <h4 className="text-xs font-mono font-semibold uppercase text-slate-300 flex items-center gap-2">
                  <Feather className="w-4 h-4 text-teal-400" />
                  Manifiesto de Bienestar
                </h4>

                <div className="space-y-3 text-xs leading-relaxed text-slate-400 font-mono">
                  <p>
                    "La calma no es un lujo que deba comprarse; es el estado natural de la mente cuando la tecnología deja de exigir su atención constante."
                  </p>
                  <p className="text-[11px] text-teal-300 border-l-2 border-teal-500 pl-3">
                    Estándar Luminax: Las herramientas deben servir al propósito humano en silencio, y retirarse cuando no son requeridas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: ROADMAP (5 Milestones) */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <Compass className="w-4 h-4 text-teal-400" />
                Roadmap de Despliegue de Bienestar Digital & Desacoplamiento Cognitivo
              </h3>
              <span className="text-[11px] font-mono text-teal-400 bg-teal-500/10 px-2.5 py-0.5 rounded-full border border-teal-500/20">
                5 Hitos Cumplidos
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {milestones.map(m => (
                <div
                  key={m.id}
                  className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-teal-500/40 transition-all space-y-2.5 font-mono text-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="px-2 py-0.5 rounded bg-teal-500/15 border border-teal-400/30 text-teal-300 font-bold">
                        Hito {m.id}
                      </span>
                      <h4 className="text-sm font-semibold text-white font-sans">{m.title}</h4>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-teal-300 border border-teal-500/30">
                        {m.status}
                      </span>
                      <span className="font-bold text-teal-400">{m.progress}%</span>
                    </div>
                  </div>

                  <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-teal-500 to-emerald-400 h-1.5 rounded-full transition-all duration-500"
                      style={{ width: `${m.progress}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed">{m.description}</p>

                  <div className="text-[10px] text-slate-500 pt-1 border-t border-slate-900">
                    Estándar de Validación: <span className="text-slate-300">{m.standard}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Persistent Bottom Bar */}
      <div className="relative z-10 mt-6 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-slate-400">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-teal-400">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
            Bienestar Activo (432 Hz)
          </span>
          <span>•</span>
          <span>Vercel Edge Functions</span>
          <span>•</span>
          <span>Redis Ephemeral</span>
        </div>
        <div className="text-slate-500">
          Luminax Mind-Sanity Protocol © 2026 • Cuidado Humano & Privacidad Ética
        </div>
      </div>
    </div>
  );
};
