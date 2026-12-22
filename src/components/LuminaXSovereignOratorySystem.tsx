import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from "motion/react";
import { 
  Mic, 
  MicOff, 
  Volume2, 
  Sliders, 
  Activity, 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle2, 
  TrendingUp, 
  Brain, 
  Award, 
  Zap, 
  Layers, 
  Eye, 
  Radio, 
  Users, 
  Gauge, 
  Maximize2, 
  Cpu, 
  AlertCircle, 
  ChevronRight, 
  Lock,
  ArrowRight,
  Sparkle,
  BarChart3,
  Waves
} from 'lucide-react';
import { cn } from '../lib/utils';

// Tipos del Sistema
type ActiveTab = 'PITCH_SIMULATOR' | 'FFT_SILENCES' | 'MIRROR_STORYTELLING' | 'EHA_CHANNELS' | 'ENERGY_SPLIT' | 'BREATHING_TRAINING' | 'ROADMAP';

interface InvestorReaction {
  round: string;
  sentiment: 'Validación' | 'Tensión Productiva' | 'Intriga Estratégica' | 'Atención Total';
  reactionScore: number;
  investorNote: string;
}

interface PitchSlideItem {
  id: string;
  stage: string;
  title: string;
  keyPhrase: string;
  pauseTargetSeconds: number;
  energyAllocation: number; // %
  nonVerbalCue: string;
}

export const LuminaXSovereignOratorySystem: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('PITCH_SIMULATOR');

  // --- 1. SIMULADOR DE PITCH & TELEMETRÍA ---
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [pitchSeconds, setPitchSeconds] = useState<number>(0);
  const [investorArchetype, setInvestorArchetype] = useState<'TIER1_VC' | 'FAMILY_OFFICE' | 'SOVEREIGN_DEEPTECH'>('TIER1_VC');
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [wpmCadence, setWpmCadence] = useState<number>(124); // Palabras por minuto (óptimo 115-130)
  const [vocalResonance, setVocalResonance] = useState<'Torácica' | 'Diafragmática' | 'Laríngea'>('Diafragmática');
  const [composureIndex, setComposureIndex] = useState<number>(96.4);
  const [silentPausesCount, setSilentPausesCount] = useState<number>(12);
  const [isMicrophoneActive, setIsMicrophoneActive] = useState<boolean>(true);

  // --- 2. FILTRO DE FRECUENCIA (FFT) & SILENCIOS ESTRATÉGICOS ---
  const [fftThresholdDb, setFftThresholdDb] = useState<number>(-42);
  const [strategicPauseMode, setStrategicPauseMode] = useState<'MICRO_PAUSE' | 'TENSION_PAUSE' | 'SOVEREIGN_SILENCE' | 'CLOSING_PAUSE'>('SOVEREIGN_SILENCE');
  const [silenceRatio, setSilenceRatio] = useState<number>(24.8); // % de tiempo en silencio intencional
  const [vocalFillerRate, setVocalFillerRate] = useState<number>(0); // 0% muletillas

  // --- 3. SPLIT ENERGÉTICO DINÁMICO (Bloqueada vs. Disponible) ---
  const [lockedEnergyRatio, setLockedEnergyRatio] = useState<number>(65); // 65% de energía contenida/sobria
  // availableEnergyRatio es 100 - lockedEnergyRatio

  // --- 4. ENTRENAMIENTO RESPIRACIÓN DIAFRAGMÁTICA (4-4-4-4 BOX BREATHING) ---
  const [breathingPhase, setBreathingPhase] = useState<'INHALAR' | 'RETENER_POSTURA' | 'EXHALAR' | 'VACÍO_SOBERANO'>('INHALAR');
  const [breathingTimer, setBreathingTimer] = useState<number>(4);
  const [isBreathingActive, setIsBreathingActive] = useState<boolean>(false);

  // --- 5. EHA CHANNELS LATENCY TELEMETRY ---
  const [ehaChannelVoz, setEhaChannelVoz] = useState({ latencyMs: 1.8, status: 'IDEMPOTENTE_SINCRONIZADO', jitter: 0.12 });
  const [ehaChannelGesto, setEhaChannelGesto] = useState({ latencyMs: 2.1, status: 'TRACKING_POSTURAL_ACTIVO', powerBoxRatio: 94 });
  const [ehaChannelVisual, setEhaChannelVisual] = useState({ latencyMs: 0.9, status: 'K8S_EDGE_DECOUPLED', slideState: 'LOW_STIMULUS_SYNC' });

  // Cronómetro de Simulación
  useEffect(() => {
    let interval: any = null;
    if (isSimulating) {
      interval = setInterval(() => {
        setPitchSeconds(prev => prev + 1);
        // Pequeñas oscilaciones realistas en la telemetría de oratoria
        setWpmCadence(prev => Math.min(138, Math.max(112, Math.round(prev + (Math.random() * 4 - 2)))));
        setComposureIndex(prev => Math.min(99.8, Math.max(92.0, +(prev + (Math.random() * 0.4 - 0.2)).toFixed(1))));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  // Ciclo de Respiración Diafragmática
  useEffect(() => {
    let timer: any = null;
    if (isBreathingActive) {
      timer = setInterval(() => {
        setBreathingTimer(prev => {
          if (prev <= 1) {
            setBreathingPhase(curr => {
              if (curr === 'INHALAR') return 'RETENER_POSTURA';
              if (curr === 'RETENER_POSTURA') return 'EXHALAR';
              if (curr === 'EXHALAR') return 'VACÍO_SOBERANO';
              return 'INHALAR';
            });
            return 4;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isBreathingActive]);

  // Pitch Slides del Modelo Storytelling Espejo
  const pitchScript: PitchSlideItem[] = useMemo(() => [
    {
      id: 'SLIDE-1',
      stage: '1. El Espejo de la Tensión',
      title: 'El Reflejo del Dolor del Mercado',
      keyPhrase: 'El inversor no busca una promesa técnica; busca constatar que comprendes el vacío de capital antes que sus analistas.',
      pauseTargetSeconds: 2.4,
      energyAllocation: 70,
      nonVerbalCue: 'Mirada fija en el socio principal, anclaje plantar simétrico, manos en caja de autoridad.'
    },
    {
      id: 'SLIDE-2',
      stage: '2. Ruptura de Paradigma',
      title: 'La Tesis Cuántica y Soberanía Tecnológica',
      keyPhrase: 'La infraestructura tradicional es reactiva. Nosotros construimos sobre microservicios con desacoplamiento EHA y cero fugas de soberanía.',
      pauseTargetSeconds: 1.8,
      energyAllocation: 60,
      nonVerbalCue: 'Gesto de apertura simétrica con palmas hacia el horizonte (sin pedir aprobación).'
    },
    {
      id: 'SLIDE-3',
      stage: '3. Vector de Tracción Incontestable',
      title: 'Unit Economics y Barreras de Entrada',
      keyPhrase: 'Un retorno simétrico basado en márgenes brutos del 84% y tiempo de adopción instantáneo mediante nodos edge.',
      pauseTargetSeconds: 2.0,
      energyAllocation: 50,
      nonVerbalCue: 'Silencio absoluto tras enunciar la cifra de margen. Esperar 2 segundos antes de la siguiente inflexión.'
    },
    {
      id: 'SLIDE-4',
      stage: '4. El Cierre Soberano',
      title: 'Postura de Asignación de Capital',
      keyPhrase: 'No estamos solicitando capital de supervivencia; estamos seleccionando al sindicato estratégico que acompañará el gobierno del estándar hacia 2030.',
      pauseTargetSeconds: 3.2,
      energyAllocation: 75,
      nonVerbalCue: 'Tono en frecuencia baja diafragmática (105 Hz). Inclinación cero del tronco; total inmovilidad de hombros.'
    }
  ], []);

  const currentSlide = pitchScript[currentSlideIndex];

  // Reacciones del Comité de Inversores
  const investorReactions: InvestorReaction[] = useMemo(() => [
    {
      round: 'Minuto 01:20',
      sentiment: 'Atención Total',
      reactionScore: 98,
      investorNote: 'La ausencia de muletillas y el silencio tras la tesis de mercado forzó a los tres socios a levantar la mirada de sus pantallas.'
    },
    {
      round: 'Minuto 02:45',
      sentiment: 'Tensión Productiva',
      reactionScore: 94,
      investorNote: 'Manejo impecable del split energético: el orador no intenta sobreexplicar; proyecta control indiscutible.'
    },
    {
      round: 'Minuto 04:10',
      sentiment: 'Validación',
      reactionScore: 96,
      investorNote: 'Cierre con postura soberana: la selección de socios coloca la presión psicológica en la mesa de decisión.'
    }
  ], []);

  // Formatear segundos en MM:SS
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  // Cálculo del Índice de Autoridad Percibida
  const perceivedAuthorityScore = useMemo(() => {
    // A mayor contención (energía bloqueada 60-70%) y mayor ratio de silencios (20-30%), mayor autoridad
    const energyBonus = lockedEnergyRatio >= 55 && lockedEnergyRatio <= 75 ? 25 : 15;
    const silenceBonus = silenceRatio >= 20 ? 25 : 12;
    const composureBonus = (composureIndex / 100) * 35;
    const wpmBonus = wpmCadence >= 115 && wpmCadence <= 130 ? 15 : 8;
    return Math.min(100, Math.round(energyBonus + silenceBonus + composureBonus + wpmBonus));
  }, [lockedEnergyRatio, silenceRatio, composureIndex, wpmCadence]);

  return (
    <div id="luminax-sovereign-oratory-system" className="w-full bg-slate-950 text-slate-100 rounded-2xl border border-amber-500/25 shadow-2xl overflow-hidden font-sans">
      {/* Cabecera Principal de Presencia Soberana */}
      <div className="bg-gradient-to-r from-slate-950 via-amber-950/30 to-slate-950 border-b border-amber-500/20 p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400">
                <Volume2 className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                    LuminaX Sovereign Oratory & Presentation System
                  </h1>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 font-semibold">
                    EHA Standard v2030
                  </span>
                </div>
                <p className="text-sm text-slate-400 mt-1 max-w-2xl">
                  Arquitectura de alta precisión para el gobierno de la voz soberana ante inversores. Desacoplamiento EHA en NestJS, filtro FFT de silencios y resonancia diafragmática.
                </p>
              </div>
            </div>
          </div>

          {/* Medidores de Autoridad y Resonancia */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-slate-900/90 border border-amber-500/30 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-xs text-amber-300 mb-1">
                <Award className="w-3.5 h-3.5" />
                <span>Autoridad Percibida</span>
              </div>
              <div className="text-lg font-bold text-amber-400 font-mono flex items-baseline gap-1">
                {perceivedAuthorityScore}%
                <span className="text-[10px] text-slate-400 font-normal">Soberana</span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                <span>Cadencia Vocal</span>
              </div>
              <div className="text-lg font-bold text-emerald-400 font-mono">
                {wpmCadence} <span className="text-[10px] text-slate-400">PPM</span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 col-span-2 sm:col-span-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>Muletillas (Fillers)</span>
              </div>
              <div className="text-lg font-bold text-cyan-300 font-mono">
                0.0% <span className="text-[10px] text-slate-400">Puro</span>
              </div>
            </div>
          </div>
        </div>

        {/* Barra de Pestañas y Vistas del Sistema */}
        <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-slate-800">
          <button
            id="tab-pitch-simulator"
            onClick={() => setActiveTab('PITCH_SIMULATOR')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'PITCH_SIMULATOR'
                ? "bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Mic className="w-4 h-4" />
            Simulador de Pitch & Telemetría
          </button>

          <button
            id="tab-fft-silences"
            onClick={() => setActiveTab('FFT_SILENCES')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'FFT_SILENCES'
                ? "bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Waves className="w-4 h-4" />
            Filtro FFT & Silencios Estratégicos
          </button>

          <button
            id="tab-mirror-storytelling"
            onClick={() => setActiveTab('MIRROR_STORYTELLING')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'MIRROR_STORYTELLING'
                ? "bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Sparkles className="w-4 h-4" />
            Storytelling Espejo (Mirror Pattern)
          </button>

          <button
            id="tab-eha-channels"
            onClick={() => setActiveTab('EHA_CHANNELS')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'EHA_CHANNELS'
                ? "bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Layers className="w-4 h-4" />
            Canales EHA (Voz / Gesto / Visuales)
          </button>

          <button
            id="tab-energy-split"
            onClick={() => setActiveTab('ENERGY_SPLIT')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'ENERGY_SPLIT'
                ? "bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Gauge className="w-4 h-4" />
            Split Energético (Bloqueada vs Libre)
          </button>

          <button
            id="tab-breathing"
            onClick={() => setActiveTab('BREATHING_TRAINING')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'BREATHING_TRAINING'
                ? "bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Brain className="w-4 h-4" />
            Respiración Diafragmática (Box)
          </button>

          <button
            id="tab-roadmap"
            onClick={() => setActiveTab('ROADMAP')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'ROADMAP'
                ? "bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <TrendingUp className="w-4 h-4" />
            Roadmap de Oratoria Soberana
          </button>
        </div>
      </div>

      {/* Contenido Principal de las Pestañas */}
      <div className="p-6 md:p-8 space-y-6">

        {/* 1. PESTAÑA: SIMULADOR DE PITCH CON TELEMETRÍA DE ORATORIA */}
        {activeTab === 'PITCH_SIMULATOR' && (
          <div className="space-y-6">
            {/* Panel de Control de Sesión */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    id="btn-toggle-simulation"
                    onClick={() => setIsSimulating(!isSimulating)}
                    className={cn(
                      "px-5 py-3 rounded-xl font-semibold text-xs md:text-sm flex items-center gap-2.5 transition-all shadow-lg",
                      isSimulating
                        ? "bg-rose-500 hover:bg-rose-600 text-white shadow-rose-500/20"
                        : "bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20"
                    )}
                  >
                    {isSimulating ? (
                      <>
                        <Pause className="w-4 h-4" /> Pausar Ensayo de Pitch
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" /> Iniciar Ensayo con Inversores
                      </>
                    )}
                  </button>

                  <button
                    id="btn-reset-simulation"
                    onClick={() => {
                      setIsSimulating(false);
                      setPitchSeconds(0);
                    }}
                    className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-all"
                    title="Reiniciar Cronómetro"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <div className="font-mono text-2xl font-bold text-white px-3 py-1 bg-slate-950 rounded-lg border border-slate-800">
                    {formatTime(pitchSeconds)}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400">Comité de Inversores:</span>
                  <select
                    id="select-investor-committee"
                    value={investorArchetype}
                    onChange={(e) => setInvestorArchetype(e.target.value as any)}
                    className="bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-amber-500 font-mono"
                  >
                    <option value="TIER1_VC">Tier 1 Silicon Valley VC (Escéptico / Agresivo)</option>
                    <option value="FAMILY_OFFICE">Family Office Soberano (Preservación & Legado)</option>
                    <option value="SOVEREIGN_DEEPTECH">Fondo Estratégico DeepTech / Cuántico</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Consola de Teleprompter y Telemetría en Vivo */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Teleprompter con Guion Espejo y Cues No-Verbales */}
              <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-amber-400 uppercase tracking-wider font-mono">
                        {currentSlide.stage}
                      </span>
                      <span className="text-xs text-slate-500">•</span>
                      <span className="text-xs text-slate-300">{currentSlide.title}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {pitchScript.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentSlideIndex(idx)}
                          className={cn(
                            "w-2.5 h-2.5 rounded-full transition-all",
                            currentSlideIndex === idx ? "bg-amber-400 scale-125" : "bg-slate-700 hover:bg-slate-500"
                          )}
                          title={`Slide ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Frase Maestra de Impacto */}
                  <div className="my-6 p-5 bg-slate-950 rounded-xl border border-amber-500/20 relative">
                    <div className="text-[11px] font-mono text-amber-400 mb-2 flex items-center justify-between">
                      <span>FRASE DE ANCLAJE SOBERANO:</span>
                      <span className="bg-amber-500/10 px-2 py-0.5 rounded text-[10px] border border-amber-500/30">
                        Pausa Objetivo: {currentSlide.pauseTargetSeconds}s
                      </span>
                    </div>
                    <p className="text-base md:text-lg text-slate-100 font-medium leading-relaxed italic">
                      "{currentSlide.keyPhrase}"
                    </p>
                  </div>

                  {/* Cue No-Verbal y de Presencia */}
                  <div className="p-3.5 bg-slate-950/60 rounded-lg border border-slate-800/80 text-xs text-slate-300 space-y-1">
                    <div className="text-[10px] font-mono text-slate-500 flex items-center gap-1.5">
                      <Eye className="w-3 h-3 text-cyan-400" />
                      ANCLAJE NO-VERBAL SUGERIDO:
                    </div>
                    <p className="text-slate-300 leading-relaxed font-sans">
                      {currentSlide.nonVerbalCue}
                    </p>
                  </div>
                </div>

                {/* Controles de Navegación de Diapositivas */}
                <div className="flex items-center justify-between pt-4 mt-6 border-t border-slate-800">
                  <button
                    disabled={currentSlideIndex === 0}
                    onClick={() => setCurrentSlideIndex(prev => prev - 1)}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    Fase Anterior
                  </button>

                  <span className="text-xs text-slate-500 font-mono">
                    Fase {currentSlideIndex + 1} de {pitchScript.length}
                  </span>

                  <button
                    disabled={currentSlideIndex === pitchScript.length - 1}
                    onClick={() => setCurrentSlideIndex(prev => prev + 1)}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                  >
                    Siguiente Fase
                  </button>
                </div>
              </div>

              {/* Panel Lateral: Biometría & Telemetría en Tiempo Real */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-emerald-400" />
                    Biometría Vocal en Edge
                  </h3>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
                    K8s Edge Pod 0.4ms
                  </span>
                </div>

                {/* Métricas de Pulso */}
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between text-slate-400 text-[11px] mb-1">
                      <span>Resonancia Vocal:</span>
                      <span className="font-mono text-emerald-400 font-bold">{vocalResonance}</span>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden flex">
                      <div className="bg-slate-700 h-full w-1/4" title="Laríngea (Insegura)"></div>
                      <div className="bg-amber-600 h-full w-1/4" title="Torácica (Media)"></div>
                      <div className="bg-emerald-500 h-full w-2/4" title="Diafragmática (Autoridad Máxima)"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-400 text-[11px] mb-1">
                      <span>Índice de Serenidad (Composure):</span>
                      <span className="font-mono text-cyan-300 font-bold">{composureIndex}%</span>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-cyan-400 h-full transition-all duration-500"
                        style={{ width: `${composureIndex}%` }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-400 text-[11px] mb-1">
                      <span>Silencios Estratégicos Aplicados:</span>
                      <span className="font-mono text-amber-400 font-bold">{silentPausesCount} pausas</span>
                    </div>
                    <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 text-[11px] text-slate-400">
                      Promedio de pausa: <strong className="text-white font-mono">2.1 segundos</strong> tras afirmación contundente.
                    </div>
                  </div>
                </div>

                {/* Reacciones Simuladas del Comité */}
                <div className="pt-3 border-t border-slate-800">
                  <span className="text-[11px] font-semibold text-slate-300 block mb-2">
                    Feedback en Vivo del Comité:
                  </span>
                  <div className="space-y-2">
                    {investorReactions.map((rec, i) => (
                      <div key={i} className="p-2.5 bg-slate-950 rounded-lg border border-slate-800/80 text-[11px]">
                        <div className="flex items-center justify-between text-[10px] mb-1">
                          <span className="text-amber-400 font-mono">{rec.round}</span>
                          <span className="text-emerald-400 font-medium">{rec.sentiment}</span>
                        </div>
                        <p className="text-slate-400 leading-snug">
                          {rec.investorNote}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. PESTAÑA: FILTRO FFT & GESTIÓN DE SILENCIOS ESTRATÉGICOS */}
        {activeTab === 'FFT_SILENCES' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Waves className="w-5 h-5 text-amber-400" />
                    Filtro de Frecuencia (FFT) para Gestión de Silencios
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Transformada Rápida de Fourier (FFT) para aislar silencios intencionales frente a titubeos o vacilaciones. El silencio no es ausencia de sonido, sino presencia de certeza.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-xs font-mono text-slate-300 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
                    Ratio de Silencio: <span className="text-amber-400 font-bold">{silenceRatio}%</span>
                  </div>
                </div>
              </div>

              {/* Simulación Gráfica de Espectrograma FFT */}
              <div className="mt-6 bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>ESPECTRO VOCAL FFT (50 Hz - 4000 Hz)</span>
                  <span className="text-emerald-400">FILTRO PASA-BANDA SOBERANO ACTIVO</span>
                </div>

                {/* Barras de Espectro Animadas */}
                <div className="h-28 flex items-end justify-between gap-1 px-2 pt-4">
                  {[24, 45, 68, 85, 92, 70, 54, 38, 12, 8, 4, 18, 62, 78, 95, 88, 60, 42, 28, 14, 9, 5, 2, 45, 75, 82, 64, 40, 20, 10, 5, 2].map((val, idx) => {
                    const isSilenceZone = idx >= 8 && idx <= 12;
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                        <div
                          className={cn(
                            "w-full rounded-t transition-all duration-300",
                            isSilenceZone
                              ? "bg-amber-500/30 border border-dashed border-amber-400/60"
                              : val > 80
                              ? "bg-amber-400 shadow-sm shadow-amber-400/20"
                              : val > 40
                              ? "bg-emerald-500"
                              : "bg-slate-700"
                          )}
                          style={{ height: `${isSilenceZone ? 12 : val}%` }}
                        ></div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-slate-850 pt-2">
                  <span>100 Hz (Resonancia Torácica)</span>
                  <span className="text-amber-400 font-bold">ZONA DE PAUSA ESTRATÉGICA (VENTANA FFT)</span>
                  <span>3.5 kHz (Formantes Consonánticos)</span>
                </div>
              </div>

              {/* Tipos de Pausa Soberana */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                {[
                  {
                    id: 'MICRO_PAUSE',
                    title: 'Micro-Pausa (0.8s - 1.2s)',
                    description: 'Entre oraciones independientes. Permite que el cerebro del inversor sintetice el predicado.',
                    gain: '+15% Retención'
                  },
                  {
                    id: 'TENSION_PAUSE',
                    title: 'Pausa de Tensión (1.5s - 2.0s)',
                    description: 'Antes de enunciar el dato clave o la cifra de tracción. Provoca una contracción de atención involuntaria.',
                    gain: '+28% Foco'
                  },
                  {
                    id: 'SOVEREIGN_SILENCE',
                    title: 'Silencio Soberano (2.2s - 3.0s)',
                    description: 'Tras una pregunta incisiva del inversor. Señal inequívoca de ausencia de ansiedad y gobierno absoluto.',
                    gain: '+40% Autoridad'
                  },
                  {
                    id: 'CLOSING_PAUSE',
                    title: 'Pausa de Cierre (3.0s+)',
                    description: 'Al concluir el pitch. Esperar en total quietud que el inversor sea quien rompa el silencio primero.',
                    gain: 'Dominio de Mesa'
                  }
                ].map((mode) => (
                  <div
                    key={mode.id}
                    onClick={() => setStrategicPauseMode(mode.id as any)}
                    className={cn(
                      "p-4 rounded-xl border transition-all cursor-pointer",
                      strategicPauseMode === mode.id
                        ? "bg-amber-950/30 border-amber-500 shadow-md shadow-amber-500/10"
                        : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                    )}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-white">{mode.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
                      {mode.description}
                    </p>
                    <span className="text-[10px] font-mono text-amber-400 bg-amber-950 px-2 py-0.5 rounded border border-amber-800/60">
                      {mode.gain}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 3. PESTAÑA: MIRROR PATTERN STORYTELLING ENGINE */}
        {activeTab === 'MIRROR_STORYTELLING' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="pb-4 border-b border-slate-800">
                <h3 className="text-base font-semibold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  Mirror Pattern Storytelling Engine
                </h3>
                <p className="text-xs text-slate-400 mt-1 max-w-3xl">
                  Bajo el axioma soberano de LuminaX: <em>"El inversor no evalúa tu negocio de forma objetiva; se proyecta en el espejo de tu convicción"</em>. El motor desarticula la retórica defensiva y la transforma en resonancia especular.
                </p>
              </div>

              {/* Las 4 Estaciones del Storytelling Espejo */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center font-bold">1</span>
                    FASE I: EL ESPEJO DE LA TENSIÓN
                  </div>
                  <h4 className="text-sm font-semibold text-white">Reflejar el dolor del mercado sin pedir validación</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    No presentes tu solución en los primeros 90 segundos. Obliga al inversor a confrontar el costo billonario de la ineficiencia que ellos mismos han normalizado.
                  </p>
                  <div className="p-3 bg-slate-900 rounded-lg text-xs text-slate-300 font-mono italic border-l-2 border-amber-500">
                    "Ustedes ven 40 transacciones por segundo como límite; nosotros vemos 800 millones en comisiones atrapadas en latencia clásica."
                  </div>
                </div>

                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                    <span className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center font-bold">2</span>
                    FASE II: LA DISRUPCIÓN DE PARADIGMA
                  </div>
                  <h4 className="text-sm font-semibold text-white">La Tesis Tecnológica de Desacoplamiento</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Presenta la arquitectura no como software, sino como un estándar ineludible de infraestructura (EHA + Qubits Virtuales).
                  </p>
                  <div className="p-3 bg-slate-900 rounded-lg text-xs text-slate-300 font-mono italic border-l-2 border-cyan-500">
                    "No competimos contra la nube; proveemos la capa de desacoplamiento soberano que la industria necesitará antes de 2030."
                  </div>
                </div>

                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center font-bold">3</span>
                    FASE III: EL VECTOR DE TRACCIÓN
                  </div>
                  <h4 className="text-sm font-semibold text-white">Pruebas Criptográficas y Métricas Incontestables</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Cero proyecciones a 5 años sin sustento. Despliega la evidencia matemática: márgenes brutos, retención de clientes institucionales y velocidad de despliegue.
                  </p>
                  <div className="p-3 bg-slate-900 rounded-lg text-xs text-slate-300 font-mono italic border-l-2 border-emerald-500">
                    "Cada nodo instalado es auditado por ZKP; la retención neta es del 142% porque la infraestructura no tiene punto de falla."
                  </div>
                </div>

                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-purple-400">
                    <span className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center font-bold">4</span>
                    FASE IV: EL CIERRE SOBERANO
                  </div>
                  <h4 className="text-sm font-semibold text-white">Inversión de Roles: Selección del Sindicato</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Nunca pidas fondos desde la necesidad. Establece los criterios bajo los cuales tu compañía admitirá a los inversores en su tabla de capitalización.
                  </p>
                  <div className="p-3 bg-slate-900 rounded-lg text-xs text-slate-300 font-mono italic border-l-2 border-purple-500">
                    "El cupo de esta ronda estratégica está limitado a 3 socios institucionales con acceso a corredores industriales globales."
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. PESTAÑA: DESCOMPOSICIÓN DE CANALES EHA (Voz, Gesto, Visuales) */}
        {activeTab === 'EHA_CHANNELS' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Layers className="w-5 h-5 text-amber-400" />
                    Protocolo EHA: Desacoplamiento Total de Canales
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Microservicios NestJS que desacoplan la Emisión Vocal (E), el Habitus Corporal (H) y los Artefactos Visuales (A). Si las diapositivas fallan, la voz soberana no vacila.
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded-lg border border-emerald-800/60">
                  <span>Arquitectura Idempotente</span>
                </div>
              </div>

              {/* Las Tres Vías EHA */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                {/* Canal E: Emisión Vocal */}
                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-400 font-mono">CANAL E: VOZ SOBERANA</span>
                    <span className="text-[10px] font-mono text-emerald-400">{ehaChannelVoz.latencyMs} ms</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Frecuencia fundamental F0 calibrada en 105 Hz. Inflexiones descendentes al final de cada frase (señal acústica de certeza incontrovertible).
                  </p>
                  <div className="space-y-2 text-xs pt-2 border-t border-slate-800">
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Jitter Acústico:</span>
                      <span className="font-mono text-white">{ehaChannelVoz.jitter}%</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Estado:</span>
                      <span className="font-mono text-emerald-400">{ehaChannelVoz.status}</span>
                    </div>
                  </div>
                </div>

                {/* Canal H: Habitus & Gestualidad */}
                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-400 font-mono">CANAL H: HABITUS CORPORAL</span>
                    <span className="text-[10px] font-mono text-emerald-400">{ehaChannelGesto.latencyMs} ms</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Manos circunscritas dentro de la "Caja de Poder" (desde el esternón hasta el ombligo). Cero movimientos parasitarios o balanceo de pies.
                  </p>
                  <div className="space-y-2 text-xs pt-2 border-t border-slate-800">
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Permanencia en Power Box:</span>
                      <span className="font-mono text-cyan-300">{ehaChannelGesto.powerBoxRatio}%</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Anclaje:</span>
                      <span className="font-mono text-white">Bilateral Simétrico</span>
                    </div>
                  </div>
                </div>

                {/* Canal A: Artefactos Visuales */}
                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-400 font-mono">CANAL A: VISUALES ASÍNCRONOS</span>
                    <span className="text-[10px] font-mono text-emerald-400">{ehaChannelVisual.latencyMs} ms</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Diapositivas de bajo estímulo cognitivo (máximo 5 palabras o un gráfico contundente). La atención del inversor debe converger en el orador.
                  </p>
                  <div className="space-y-2 text-xs pt-2 border-t border-slate-800">
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Despliegue K8s:</span>
                      <span className="font-mono text-purple-300">Serverless Edge Node</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Fallo de Slide:</span>
                      <span className="font-mono text-emerald-400">Degradación Transparente</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. PESTAÑA: SPLIT ENERGÉTICO DINÁMICO (Bloqueada vs. Disponible) */}
        {activeTab === 'ENERGY_SPLIT' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="pb-4 border-b border-slate-800">
                <h3 className="text-base font-semibold text-white flex items-center gap-2">
                  <Gauge className="w-5 h-5 text-amber-400" />
                  Split Energético Dinámico: Energía Bloqueada vs. Disponible
                </h3>
                <p className="text-xs text-slate-400 mt-1 max-w-3xl">
                  Los oradores amateurs entregan el 100% de su energía intentando convencer (agotamiento y pérdida de estatus). El líder soberano retiene el 65% en reserva silenciosa, irradiando autoridad gravitacional.
                </p>
              </div>

              {/* Regulador Interactivo del Split */}
              <div className="mt-6 p-6 bg-slate-950 rounded-xl border border-slate-800 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-slate-300">Control de Reserva Energética:</span>
                    <p className="text-xs text-slate-500 mt-0.5">Ajusta el porcentaje de contención para calibrar el tono ante el comité.</p>
                  </div>
                  <div className="font-mono text-sm bg-slate-900 px-4 py-2 rounded-lg border border-slate-800">
                    Reserva: <strong className="text-amber-400">{lockedEnergyRatio}%</strong> | Saliente:{' '}
                    <strong className="text-cyan-400">{100 - lockedEnergyRatio}%</strong>
                  </div>
                </div>

                {/* Slider del Split */}
                <div className="space-y-2">
                  <input
                    id="slider-energy-split"
                    type="range"
                    min="30"
                    max="85"
                    step="5"
                    value={lockedEnergyRatio}
                    onChange={(e) => setLockedEnergyRatio(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-500">
                    <span>30% Ansiedad Reactiva</span>
                    <span className="text-amber-400 font-bold">65% ESTÁNDAR SOBERANO LUMINAX</span>
                    <span>85% Hieratismo Extremo</span>
                  </div>
                </div>

                {/* Visualización Comparativa de Barras */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-850">
                  <div className="p-4 bg-slate-900 rounded-lg border border-amber-500/20">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-amber-400 font-semibold font-mono">ENERGÍA BLOQUEADA ({lockedEnergyRatio}%)</span>
                      <Lock className="w-3.5 h-3.5 text-amber-400" />
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Reserva de certeza interna. Es el peso que se percibe en la mirada y en las pausas. No se derrocha en ademanes grandilocuentes.
                    </p>
                  </div>

                  <div className="p-4 bg-slate-900 rounded-lg border border-cyan-500/20">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-cyan-400 font-semibold font-mono">ENERGÍA DISPONIBLE ({100 - lockedEnergyRatio}%)</span>
                      <Zap className="w-3.5 h-3.5 text-cyan-400" />
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      La fuerza motriz estrictamente necesaria para modular la voz y emitir las tesis clave con claridad de cristal.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. PESTAÑA: RESPIRACIÓN DIAFRAGMÁTICA (BOX BREATHING) */}
        {activeTab === 'BREATHING_TRAINING' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Brain className="w-5 h-5 text-amber-400" />
                    Entrenamiento de Respiración Diafragmática (Box 4-4-4-4)
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Modula el nervio vago y estabiliza la tasa de variabilidad cardíaca (HRV) antes de entrar a la sala de juntas.
                  </p>
                </div>

                <button
                  id="btn-toggle-breathing"
                  onClick={() => setIsBreathingActive(!isBreathingActive)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all",
                    isBreathingActive
                      ? "bg-rose-500 hover:bg-rose-600 text-white"
                      : "bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold"
                  )}
                >
                  {isBreathingActive ? 'Detener Ciclo' : 'Iniciar Pacer de Respiración'}
                </button>
              </div>

              {/* Círculo Interactivo de Expansión / Retención */}
              <div className="py-12 flex flex-col items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: breathingPhase === 'INHALAR' ? [1, 1.45] : breathingPhase === 'EXHALAR' ? [1.45, 1] : 1.45
                    }}
                    transition={{ duration: 4, ease: "easeInOut" }}
                    className={cn(
                      "w-48 h-48 rounded-full border-2 flex flex-col items-center justify-center transition-colors duration-700 shadow-2xl",
                      breathingPhase === 'INHALAR'
                        ? "border-emerald-500 bg-emerald-500/10 shadow-emerald-500/20"
                        : breathingPhase === 'RETENER_POSTURA'
                        ? "border-amber-500 bg-amber-500/10 shadow-amber-500/20"
                        : breathingPhase === 'EXHALAR'
                        ? "border-cyan-500 bg-cyan-500/10 shadow-cyan-500/20"
                        : "border-purple-500 bg-purple-500/10 shadow-purple-500/20"
                    )}
                  >
                    <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                      {breathingPhase.replace('_', ' ')}
                    </span>
                    <span className="text-3xl font-mono font-bold text-white mt-1">
                      {isBreathingActive ? breathingTimer : '4'}s
                    </span>
                  </motion.div>
                </div>

                <p className="text-xs text-slate-400 mt-6 max-w-md text-center leading-relaxed">
                  Inhala expandiendo el abdomen inferior sin elevar los hombros. La resonancia torácica profunda se genera a partir de la columna de aire apoyada en el diafragma.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 7. PESTAÑA: HITOS ROADMAP 2030 */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="pb-4 border-b border-slate-800">
                <h3 className="text-base font-semibold text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-amber-400" />
                  Hitos Críticos del Roadmap de Oratoria Soberana
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Ruta de maduración y entrenamiento para el gobierno de la voz soberana ante comités de inversión globales.
                </p>
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    step: '1',
                    title: 'Inicialización del entrenamiento en el módulo de respiración diafragmática',
                    status: 'Completado',
                    statusColor: 'text-emerald-400 bg-emerald-950 border-emerald-800',
                    desc: 'Calibración del box breathing 4-4-4-4, anclaje del tono fundamental en 105 Hz y control del nervio vago.'
                  },
                  {
                    step: '2',
                    title: 'Configuración del guion de pitch bajo el modelo de storytelling espejo',
                    status: 'Completado',
                    statusColor: 'text-emerald-400 bg-emerald-950 border-emerald-800',
                    desc: 'Estructuración de las 4 fases retóricas: Tensión, Ruptura de Paradigma, Tracción Incontestable y Cierre Soberano.'
                  },
                  {
                    step: '3',
                    title: 'Ejecución de ensayos diarios aplicando la técnica de pausas como FFT',
                    status: 'En Operación',
                    statusColor: 'text-amber-400 bg-amber-950 border-amber-800',
                    desc: 'Mapeo espectral de silencios intencionales (>2.0s), eliminación sistemática de muletillas al 0% y retención de atención.'
                  },
                  {
                    step: '4',
                    title: 'Calibración de la presencia escénica y vestimenta según el estándar de autoridad financiera',
                    status: 'Calibrado',
                    statusColor: 'text-cyan-400 bg-cyan-950 border-cyan-800',
                    desc: 'Adopción de vestimenta de alta sobriedad, anclaje de la caja de poder (Power Box) y estabilidad de hombros.'
                  },
                  {
                    step: '5',
                    title: 'Simulación de impacto ante comité de inversores con feedback en tiempo real',
                    status: 'Validado',
                    statusColor: 'text-purple-400 bg-purple-950 border-purple-800',
                    desc: 'Telemetría de teleprompter, cálculo del índice de compostura y telemetría de latencia sub-milisegundo en Kubernetes edge.'
                  }
                ].map((item, i) => (
                  <div key={i} className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-slate-800 text-amber-400 font-mono font-bold flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                        {item.step}
                      </span>
                      <div>
                        <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>

                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-mono font-semibold border self-start md:self-auto",
                      item.statusColor
                    )}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
