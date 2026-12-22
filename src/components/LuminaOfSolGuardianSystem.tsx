import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sun,
  Shield, 
  Heart, 
  Activity, 
  Brain, 
  Sliders, 
  Radio, 
  Lock, 
  Zap, 
  Sparkles, 
  Trash2, 
  CheckCircle2, 
  AlertTriangle, 
  RefreshCw, 
  Volume2, 
  Play, 
  Pause, 
  Compass, 
  Fingerprint, 
  EyeOff, 
  Smartphone, 
  Cloud, 
  Database, 
  ShieldCheck, 
  Flame, 
  RotateCcw, 
  Smile, 
  ArrowRight,
  Sparkle,
  SlidersHorizontal,
  Share2,
  BellRing,
  Layers,
  BarChart3
} from 'lucide-react';
import { cn } from '../lib/utils';
import { MirrorClearingEffect } from './MirrorClearingEffect';

interface SocialPost {
  id: string;
  platform: 'Instagram' | 'TikTok' | 'X/Twitter' | 'YouTube Shorts';
  author: string;
  rawText: string;
  rawToxicityScore: number; // 0 - 100
  filteredText: string;
  filterOutcome: 'PURGADO_COMPLETO' | 'MODULADO_ARMONICO' | 'CONSTRUCTIVO_PRESERVADO';
  emotionalTone: string;
}

const INITIAL_SOCIAL_FEED: SocialPost[] = [
  {
    id: 'post-1',
    platform: 'X/Twitter',
    author: '@trending_ragebait',
    rawText: '¡Todo el mundo está furioso con esto! ¡Es indignante y no podemos tolerar a esta gente jamás!',
    rawToxicityScore: 89,
    filteredText: '[Filtro Ético LuminaOfSol: Bucle de polarización atenuado] Contenido de discusión social disponible con neutralidad preservada.',
    filterOutcome: 'MODULADO_ARMONICO',
    emotionalTone: 'Polarización / Ira reactiva'
  },
  {
    id: 'post-2',
    platform: 'TikTok',
    author: '@doom_algorithm',
    rawText: 'Urgente: El fin de todo lo que conoces, mira cómo nadie te dice la verdad sobre tu futuro...',
    rawToxicityScore: 94,
    filteredText: '[Purga Automática de Doomscrolling]: Estímulo de alarma hiperbólica contenido. Se sugiere pausa mindful de 3 minutos.',
    filterOutcome: 'PURGADO_COMPLETO',
    emotionalTone: 'Pánico inducido / Sobrecarga de dopamina'
  },
  {
    id: 'post-3',
    platform: 'Instagram',
    author: '@human_creativity',
    rawText: 'Terminé este boceto después de tres semanas de práctica constante. Me siento agradecido por el proceso.',
    rawToxicityScore: 4,
    filteredText: 'Terminé este boceto después de tres semanas de práctica constante. Me siento agradecido por el proceso.',
    filterOutcome: 'CONSTRUCTIVO_PRESERVADO',
    emotionalTone: 'Gratitud / Expresión auténtica'
  }
];

export const LuminaOfSolGuardianSystem: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'DASHBOARD' | 'FILTRO_REDES' | 'ECOS_PRIVACIDAD' | 'ANOMALIAS' | 'DESINTOXICACION' | 'ROADMAP'>('DASHBOARD');

  // Master Filter & Frequency Modulation
  const [ethicalFilterActive, setEthicalFilterActive] = useState<boolean>(true);
  const [modulationHz, setModulationHz] = useState<number>(528); // 432 Hz, 528 Hz, 639 Hz
  const [purificationThreshold, setPurificationThreshold] = useState<number>(85);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Stats & Metrics
  const [digitalHarmonyScore, setDigitalHarmonyScore] = useState<number>(94.6);
  const [toxicExposureReduced, setToxicExposureReduced] = useState<number>(88.2);
  const [resilienceIndex, setResilienceIndex] = useState<number>(96.5);
  const [purgedNegativeEchoes, setPurgedNegativeEchoes] = useState<number>(1429);
  const [mindfulPauseStreak, setMindfulPauseStreak] = useState<number>(14);

  // Social feed simulation
  const [socialFeed, setSocialFeed] = useState<SocialPost[]>(INITIAL_SOCIAL_FEED);
  const [selectedPlatform, setSelectedPlatform] = useState<string>('TODAS');

  // NLP Emotional Echo Reflection State
  const [echoInputText, setEchoInputText] = useState<string>("Siento que paso demasiado tiempo revisando notificaciones y me deja con sensación de inquietud mental.");
  const [nlpAnalysis, setNlpAnalysis] = useState<{
    loadIntensity: number; // 0 - 100
    identifiedPattern: string;
    mirrorReflection: string;
    recommendedFrequency: number;
    zeroStorageVerified: boolean;
  }>({
    loadIntensity: 68,
    identifiedPattern: "Bucle de reactividad por hiperestimulación de notificaciones",
    mirrorReflection: "Tu inquietud surge de la fricción entre la atención fragmentada y tu necesidad de foco sereno. Al reconocer este patrón sin juicio, restauras tu agencia soberana.",
    recommendedFrequency: 528,
    zeroStorageVerified: true
  });

  // Negative Loop Breaker states
  const [isBreakerRunning, setIsBreakerRunning] = useState<boolean>(false);
  const [breakerStep, setBreakerStep] = useState<number>(1);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Behavioral Anomaly Alerts
  const [anomalyAlerts, setAnomalyAlerts] = useState([
    {
      id: 'al-1',
      type: 'PATRON_NOCTURNO',
      severity: 'Moderada',
      title: 'Desvío de Ritmo Circadiano Prevenido',
      detail: 'Interacción con pantalla detectada tras las 23:30 h. Activando filtro de baja frecuencia luminosa y atenuación de estímulos.',
      actionTaken: 'Atenuación suave de notificaciones aplicada',
      time: 'Hace 42 min'
    },
    {
      id: 'al-2',
      type: 'MICRO_COMPULSION',
      severity: 'Leve',
      title: 'Micro-apertura recurrente neutralizada',
      detail: '8 desbloqueos rápidos de pantalla en menos de 10 minutos sin consumo sustantivo. Sugerencia de anclaje sensorial enviada.',
      actionTaken: 'Pausa cognitiva de 30s sugerida',
      time: 'Hace 2 horas'
    },
    {
      id: 'al-3',
      type: 'EXPOSICION_TOXICA',
      severity: 'Alta',
      title: 'Aislamiento de Hilo con Carga Hostil',
      detail: 'Hilo viral con 92% de saturación agresiva interceptado en gateway antes de renderizarse en el feed de React Native.',
      actionTaken: 'Purga en memoria volátil (0 Bytes en PostgreSQL)',
      time: 'Hace 3 horas'
    }
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Safe harmonic tone generator (Web Audio API)
  const playHarmonicTone = (freq: number) => {
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return;
      
      const ctx = audioCtxRef.current || new AudioCtxClass();
      audioCtxRef.current = ctx;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.9);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.95);
    } catch (e) {
      console.warn("Audio Context notice:", e);
    }
  };

  const handleEvaluateEcho = () => {
    const textLower = echoInputText.toLowerCase();
    let load = 45;
    let pattern = "Reflexión introspectiva general";
    let mirror = "Tu expresión muestra una mente buscando claridad y equilibrio. Observar el flujo de pensamientos sin apego permite disolver cualquier tensión acumulada.";
    let freq = 528;

    if (textLower.includes("ansiedad") || textLower.includes("inquietud") || textLower.includes("preocupación") || textLower.includes("estrés")) {
      load = 76;
      pattern = "Patrón de sobrecarga reactiva y tensión atencional";
      mirror = "Reconoces la inquietud sin identificarte con ella. La tensión es sólo un eco transitorio que se disipa cuando anclas tu presencia en la respiración.";
      freq = 432;
    } else if (textLower.includes("cansado") || textLower.includes("agotado") || textLower.includes("tiempo") || textLower.includes("pantalla")) {
      load = 64;
      pattern = "Fatiga digital por consumo repetitivo";
      mirror = "Tu sistema nervioso solicita una pausa de desconexión biológica. El descanso consciente restaura la plasticidad y la lucidez creativa.";
      freq = 528;
    } else if (textLower.includes("feliz") || textLower.includes("agradecido") || textLower.includes("paz") || textLower.includes("calma")) {
      load = 15;
      pattern = "Estado de armonía natural y coherencia cardíaca";
      mirror = "Celebras la serenidad encontrada. Este estado actúa como un campo protector natural que fortalece tu resiliencia ante estímulos externos.";
      freq = 639;
    }

    setNlpAnalysis({
      loadIntensity: load,
      identifiedPattern: pattern,
      mirrorReflection: mirror,
      recommendedFrequency: freq,
      zeroStorageVerified: true
    });

    playHarmonicTone(freq);
    showToast(`Eco analizado con Privacidad del Yo (0 Bytes almacenados)`);
  };

  const handlePurgeEchoes = () => {
    const newCount = purgedNegativeEchoes + 12;
    setPurgedNegativeEchoes(newCount);
    setDigitalHarmonyScore(Math.min(99.8, digitalHarmonyScore + 0.3));
    playHarmonicTone(528);
    showToast(`Búfer volátil de ecos purgado: Cero persistencia garantizada`);
  };

  const runNegativeLoopBreaker = () => {
    setIsBreakerRunning(true);
    setBreakerStep(1);
    playHarmonicTone(432);
    showToast("Iniciando Protocolo de Desintoxicación de Bucles");

    const timer1 = setTimeout(() => {
      setBreakerStep(2);
      playHarmonicTone(528);
    }, 2500);

    const timer2 = setTimeout(() => {
      setBreakerStep(3);
      playHarmonicTone(639);
    }, 5500);

    const timer3 = setTimeout(() => {
      setIsBreakerRunning(false);
      setBreakerStep(1);
      setMindfulPauseStreak(prev => prev + 1);
      setDigitalHarmonyScore(prev => Math.min(99.9, Number((prev + 0.5).toFixed(1))));
      showToast("Bucle negativo disuelto con éxito. Resiliencia reforzada.");
    }, 9000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  };

  const filteredSocialFeed = socialFeed.filter(post => 
    selectedPlatform === 'TODAS' || post.platform === selectedPlatform
  );

  return (
    <div className="relative p-6 sm:p-8 rounded-3xl border border-amber-500/30 bg-gradient-to-b from-stone-950/95 via-black/95 to-amber-950/30 backdrop-blur-md space-y-6 overflow-hidden shadow-2xl">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-4 right-4 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-950/95 border border-amber-500/60 text-amber-200 text-xs font-mono shadow-2xl backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fluid Mirror Clearing Effect */}
      <MirrorClearingEffect 
        isTriggered={ethicalFilterActive} 
        themeColor="amber" 
        label="LuminaOfSol: Filtro de Frecuencia Ética Activo"
      />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-yellow-400 flex items-center justify-center shadow-lg shadow-amber-950/60 shrink-0 border border-amber-300/40">
            <Sun className="w-7 h-7 text-black stroke-[2.2] animate-spin-slow" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide flex items-center gap-2">
                <span>LuminaOfSol Guardian System</span>
                <ShieldCheck className="w-5 h-5 text-amber-400" />
              </h3>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                BIENESTAR DIGITAL 2026
              </span>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                <Lock className="w-3 h-3" /> AES-256 ZERO-STORE
              </span>
            </div>
            <p className="text-xs sm:text-sm text-amber-200/80 font-mono mt-1">
              Arquitectura de Bienestar Digital y Resiliencia Emocional
            </p>
          </div>
        </div>

        {/* Master Frequency Filter Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              const next = !ethicalFilterActive;
              setEthicalFilterActive(next);
              playHarmonicTone(next ? 528 : 320);
              showToast(next ? "Filtro de Frecuencia Ética: ACTIVO (Purga de bucles tóxicos)" : "Filtro de Frecuencia: DESACTIVADO (Exposición directa)");
            }}
            className={cn(
              "flex items-center gap-2.5 px-4 py-2.5 rounded-xl font-bold text-xs transition-all border cursor-pointer shadow-lg active:scale-95 font-mono",
              ethicalFilterActive
                ? "bg-amber-500/25 border-amber-500/70 text-amber-300 shadow-amber-950/50 hover:bg-amber-500/35"
                : "bg-white/5 border-white/10 text-white/40 hover:text-white hover:bg-white/10"
            )}
          >
            <Radio className={cn("w-4 h-4", ethicalFilterActive ? "animate-pulse text-amber-400" : "")} />
            <span>{ethicalFilterActive ? "FILTRO ÉTICO: ACTIVO" : "FILTRO: INACTIVO"}</span>
          </button>
        </div>
      </div>

      {/* Tech Stack Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 font-mono text-xs">
        {[
          { label: 'Frontend', val: 'React Native + Expo (Cross-Platform)' },
          { label: 'Backend', val: 'NestJS Event-Driven Real-Time' },
          { label: 'Database', val: 'PostgreSQL AES-256 Ecos Cifrados' },
          { label: 'Auth & Parental', val: 'Auth0 MFA + Control Descentralizado' },
          { label: 'Deployment', val: 'AWS Serverless + VPC Aislamiento' },
        ].map((item, idx) => (
          <div key={idx} className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-0.5 hover:border-amber-500/30 transition-all">
            <span className="text-[10px] text-white/40">{item.label}</span>
            <span className="text-[11px] font-bold text-amber-300 truncate">{item.val}</span>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-white/10 pb-2.5 font-mono text-xs">
        {[
          { id: 'DASHBOARD', label: 'Dashboard de Armonía', icon: BarChart3 },
          { id: 'FILTRO_REDES', label: 'Filtro Ético de Redes', icon: Radio },
          { id: 'ECOS_PRIVACIDAD', label: 'Ecos & Privacidad del Yo', icon: EyeOff },
          { id: 'ANOMALIAS', label: 'Alertas de Comportamiento', icon: BellRing },
          { id: 'DESINTOXICACION', label: 'Desintoxicación de Bucles', icon: RotateCcw },
          { id: 'ROADMAP', label: 'Roadmap Estratégico', icon: Compass },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                playHarmonicTone(528);
              }}
              className={cn(
                "px-3.5 py-2 rounded-xl flex items-center gap-1.5 border transition-all cursor-pointer",
                isActive 
                  ? "bg-amber-500/25 border-amber-500/60 text-amber-200 shadow-md font-bold" 
                  : "bg-white/5 border-transparent text-white/60 hover:text-white hover:bg-white/10"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Content Views */}
      <motion.div
        key={`lumina-guardian-${activeTab}-${ethicalFilterActive}`}
        initial={{ opacity: 0.85, filter: 'blur(3px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6"
      >
        {/* TAB 1: DASHBOARD DE ARMONÍA DIGITAL Y BIENESTAR */}
        {activeTab === 'DASHBOARD' && (
          <div className="space-y-5 font-mono text-xs">
            {/* Top 4 Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-black/60 border border-amber-500/30 space-y-1">
                <div className="flex items-center justify-between text-[10px] text-white/40">
                  <span>Índice de Armonía Digital</span>
                  <Heart className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <div className="text-2xl font-bold text-amber-300">{digitalHarmonyScore}%</div>
                <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Estado Óptimo Coherente
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1">
                <div className="flex items-center justify-between text-[10px] text-white/40">
                  <span>Exposición Tóxica Filtrada</span>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="text-2xl font-bold text-emerald-300">-{toxicExposureReduced}%</div>
                <div className="text-[10px] text-emerald-400/80">Purga activa en Edge Gateway</div>
              </div>

              <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1">
                <div className="flex items-center justify-between text-[10px] text-white/40">
                  <span>Coeficiente de Resiliencia</span>
                  <Brain className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <div className="text-2xl font-bold text-cyan-300">{resilienceIndex}%</div>
                <div className="text-[10px] text-cyan-400/80">Plasticidad atencional alta</div>
              </div>

              <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1">
                <div className="flex items-center justify-between text-[10px] text-white/40">
                  <span>Ecos Negativos Purgados</span>
                  <Trash2 className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <div className="text-2xl font-bold text-white">{purgedNegativeEchoes}</div>
                <div className="text-[10px] text-amber-400/80">Cero intenciones en disco</div>
              </div>
            </div>

            {/* Well-being balance & Circadian Curve */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Circadian balance */}
              <div className="p-5 rounded-2xl bg-black/70 border border-white/10 md:col-span-2 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center gap-2">
                      <Activity className="w-4 h-4 text-amber-400" />
                      Curva de Armonía Circadiana y Uso Consciente
                    </h4>
                    <p className="text-[11px] text-white/50 mt-0.5">
                      Monitoreo cross-platform vía React Native & Expo con procesamiento en tiempo real en NestJS.
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                    Sincronía 99.1%
                  </span>
                </div>

                {/* Simulated Visual Graph Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] text-white/50">
                    <span>06:00 (Amanecer)</span>
                    <span>12:00 (Cénit)</span>
                    <span>18:00 (Ocaso)</span>
                    <span>23:00 (Reposo Mindful)</span>
                  </div>
                  <div className="h-10 bg-white/5 rounded-xl border border-white/5 flex items-end p-1 gap-1.5 overflow-hidden">
                    {[
                      { h: 35, c: 'bg-amber-400/60' },
                      { h: 50, c: 'bg-amber-400/70' },
                      { h: 70, c: 'bg-amber-400/80' },
                      { h: 85, c: 'bg-amber-400' },
                      { h: 90, c: 'bg-amber-400' },
                      { h: 75, c: 'bg-amber-400/80' },
                      { h: 60, c: 'bg-amber-400/70' },
                      { h: 45, c: 'bg-emerald-400/80' },
                      { h: 30, c: 'bg-emerald-400' },
                      { h: 20, c: 'bg-cyan-400' },
                      { h: 12, c: 'bg-cyan-400/60' },
                      { h: 8, c: 'bg-cyan-400/40' },
                    ].map((bar, i) => (
                      <div 
                        key={i} 
                        style={{ height: `${bar.h}%` }}
                        className={cn("flex-1 rounded-sm transition-all hover:opacity-100 opacity-80", bar.c)} 
                        title={`Segmento horario ${i+1}: ${bar.h}% carga consciente`}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-white/40 pt-1">
                    <span>Carga matutina balanceada</span>
                    <span className="text-amber-300 font-bold">Filtro activo 24/7 en AWS VPC</span>
                    <span>Atenuación nocturna automática</span>
                  </div>
                </div>

                {/* Devices telemetry */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-white/5">
                  <div className="p-2.5 rounded-xl bg-white/5 flex items-center gap-2.5">
                    <Smartphone className="w-4 h-4 text-amber-400 shrink-0" />
                    <div className="truncate">
                      <div className="text-[10px] text-white/40">Dispositivo Móvil</div>
                      <div className="text-[11px] font-bold text-white">Expo iOS & Android</div>
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 flex items-center gap-2.5">
                    <Fingerprint className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div className="truncate">
                      <div className="text-[10px] text-white/40">Autenticación Soberana</div>
                      <div className="text-[11px] font-bold text-white">Auth0 Bio-MFA</div>
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 flex items-center gap-2.5">
                    <Cloud className="w-4 h-4 text-cyan-400 shrink-0" />
                    <div className="truncate">
                      <div className="text-[10px] text-white/40">Aislamiento de Red</div>
                      <div className="text-[11px] font-bold text-white">AWS VPC Serverless</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mindful Pause & Resilience Card */}
              <div className="p-5 rounded-2xl bg-black/70 border border-amber-500/20 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between pb-2 border-b border-white/5">
                    <span className="font-bold text-white text-xs">Racha de Resiliencia</span>
                    <Flame className="w-4 h-4 text-orange-400 animate-pulse" />
                  </div>
                  <div className="mt-3 space-y-1">
                    <div className="text-3xl font-bold text-amber-300">{mindfulPauseStreak} Días</div>
                    <p className="text-[11px] text-white/60 leading-relaxed">
                      Días consecutivos neutralizando bucles reactivos sin recaída en doomscrolling.
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                  <div className="text-[11px] font-bold text-amber-200 flex items-center gap-1.5">
                    <Sparkle className="w-3.5 h-3.5 text-amber-400" />
                    <span>Control Parental Descentralizado</span>
                  </div>
                  <p className="text-[10px] text-white/60 leading-relaxed">
                    Verificación de bienestar mediante Zero-Knowledge Proofs: los tutores confirman límites saludables sin invadir la privacidad de mensajes.
                  </p>
                </div>

                <button
                  onClick={runNegativeLoopBreaker}
                  disabled={isBreakerRunning}
                  className="w-full py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-200 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-lg active:scale-95 disabled:opacity-50"
                >
                  <RotateCcw className={cn("w-3.5 h-3.5 text-amber-400", isBreakerRunning ? "animate-spin" : "")} />
                  <span>{isBreakerRunning ? "Disolviendo Bucle..." : "Pausa Mindful Instantánea"}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FILTRO DE FRECUENCIA ÉTICA PARA REDES SOCIALES */}
        {activeTab === 'FILTRO_REDES' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-amber-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                    <Radio className="w-4 h-4 text-amber-400 animate-pulse" />
                    Filtro de Frecuencia Ética: Purga de Exposición Tóxica
                  </h4>
                  <p className="text-white/60 text-[11px] mt-0.5">
                    Intercepta algoritmos de polarización y ragebait antes de que alcancen la interfaz de React Native.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-white/40">Frecuencia Resonante:</span>
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40">
                    {modulationHz} Hz
                  </span>
                </div>
              </div>

              {/* Frequency selection buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { hz: 432, name: '432 Hz - Calma Mental', desc: 'Atenuación de hiperactividad mental y disolución de picos de angustia informativa.' },
                  { hz: 528, name: '528 Hz - Claridad & Resiliencia', desc: 'Frecuencia de transformación y restauración del foco atencional soberano.' },
                  { hz: 639, name: '639 Hz - Cohesión & Empatía', desc: 'Preservación de diálogos constructivos y relaciones humanas sin sesgo hostil.' },
                ].map((item) => (
                  <button
                    key={item.hz}
                    onClick={() => {
                      setModulationHz(item.hz);
                      playHarmonicTone(item.hz);
                      showToast(`Sintonizado a ${item.hz} Hz (${item.name})`);
                    }}
                    className={cn(
                      "p-3 rounded-xl border text-left transition-all cursor-pointer space-y-1",
                      modulationHz === item.hz
                        ? "bg-amber-500/20 border-amber-500/60 text-amber-100 shadow-lg"
                        : "bg-white/5 border-white/5 text-white/60 hover:bg-white/10 hover:border-white/20"
                    )}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-white text-xs">{item.name}</span>
                    </div>
                    <p className="text-[10px] text-white/50 leading-relaxed">{item.desc}</p>
                  </button>
                ))}
              </div>

              {/* Threshold Slider */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-white/80 font-bold">Umbral de Atenuación de Ruido Emocional:</span>
                  <span className="text-amber-300 font-bold text-sm">{purificationThreshold}%</span>
                </div>
                <input 
                  type="range"
                  min={50}
                  max={100}
                  value={purificationThreshold}
                  onChange={(e) => setPurificationThreshold(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
                <div className="flex justify-between text-[10px] text-white/40">
                  <span>50% Filtro Básico</span>
                  <span>85% Escudo Óptimo de Bienestar</span>
                  <span>100% Cero Tolerancia a Ragebait</span>
                </div>
              </div>

              {/* Platform selector */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-white/60 text-[11px] font-bold">Plataforma Social Simulada:</span>
                <div className="flex gap-1.5">
                  {['TODAS', 'Instagram', 'TikTok', 'X/Twitter', 'YouTube Shorts'].map(platform => (
                    <button
                      key={platform}
                      onClick={() => setSelectedPlatform(platform)}
                      className={cn(
                        "px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all cursor-pointer",
                        selectedPlatform === platform
                          ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                          : "bg-white/5 border-transparent text-white/50 hover:text-white"
                      )}
                    >
                      {platform}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Feeds Comparison */}
              <div className="space-y-3 pt-1">
                {filteredSocialFeed.map((post) => (
                  <div 
                    key={post.id}
                    className="p-4 rounded-xl bg-black/70 border border-white/10 space-y-2 hover:border-amber-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-white/10 text-white font-bold text-[10px]">
                          {post.platform}
                        </span>
                        <span className="text-white/40 text-[11px]">{post.author}</span>
                      </div>
                      <span className={cn(
                        "text-[10px] px-2 py-0.5 rounded font-bold border",
                        post.filterOutcome === 'PURGADO_COMPLETO' ? "bg-red-500/20 border-red-500/40 text-red-300" :
                        post.filterOutcome === 'MODULADO_ARMONICO' ? "bg-amber-500/20 border-amber-500/40 text-amber-300" :
                        "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                      )}>
                        {post.filterOutcome}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                      {/* Raw feed */}
                      <div className="p-2.5 rounded-lg bg-red-950/20 border border-red-500/20 space-y-1">
                        <div className="text-[10px] text-red-400 font-bold flex justify-between">
                          <span>ENTRADA CRUDA (Sin Filtro)</span>
                          <span>Toxicidad: {post.rawToxicityScore}%</span>
                        </div>
                        <p className="text-[11px] text-white/80 italic font-sans">
                          "{post.rawText}"
                        </p>
                        <div className="text-[10px] text-white/40">Carga: {post.emotionalTone}</div>
                      </div>

                      {/* Purified Mirror */}
                      <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/20 space-y-1">
                        <div className="text-[10px] text-emerald-400 font-bold flex justify-between">
                          <span>ESPEJO PURIFICADO LUMINAOFSOL ({modulationHz} Hz)</span>
                          <span>Seguridad: 100%</span>
                        </div>
                        <p className="text-[11px] text-emerald-200 font-sans font-medium">
                          "{post.filteredText}"
                        </p>
                        <div className="text-[10px] text-emerald-400/80">
                          Procesado en NestJS Edge. Impacto dopaminérgico tóxico neutralizado.
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ANÁLISIS DE ECOS EMOCIONALES CON PRIVACIDAD DEL 'YO' */}
        {activeTab === 'ECOS_PRIVACIDAD' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-emerald-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                    <EyeOff className="w-4 h-4 text-emerald-400" />
                    Motor de Ecos Emocionales con Privacidad del 'Yo'
                  </h4>
                  <p className="text-white/60 text-[11px] mt-0.5">
                    NLP que actúa como 'espejo' para identificar cargas emocionales sin almacenamiento persistente de intenciones.
                  </p>
                </div>
                <button
                  onClick={handlePurgeEchoes}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-300 font-bold flex items-center gap-1.5 cursor-pointer hover:bg-emerald-900/60 transition-all shadow-lg active:scale-95"
                >
                  <Trash2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Purgar Ecos en Memoria</span>
                </button>
              </div>

              {/* Input section */}
              <div className="space-y-2">
                <label className="text-white/80 font-bold text-[11px]">
                  Introduce una reflexión, nota o registro emocional para el espejo NLP:
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input 
                    type="text"
                    value={echoInputText}
                    onChange={(e) => setEchoInputText(e.target.value)}
                    placeholder="Escribe cómo te sientes o qué estímulo te afectó hoy..."
                    className="flex-1 px-4 py-2.5 rounded-xl bg-black/80 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-amber-500/60"
                  />
                  <button
                    onClick={handleEvaluateEcho}
                    className="px-5 py-2.5 rounded-xl bg-amber-500/25 hover:bg-amber-500/35 text-amber-200 border border-amber-500/50 font-bold cursor-pointer transition-all flex items-center justify-center gap-2 shrink-0 shadow-lg"
                  >
                    <Activity className="w-4 h-4 text-amber-400" />
                    <span>Reflejar en el Espejo</span>
                  </button>
                </div>

                {/* Preset quick test buttons */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="text-[10px] text-white/40">Ejemplos:</span>
                  {[
                    "Siento que paso demasiado tiempo revisando notificaciones.",
                    "Siento bastante estrés y ansiedad por los plazos de entrega.",
                    "Me siento en paz después de una caminata sin teléfono.",
                    "Agotado de ver noticias repetitivas y discusiones vacías."
                  ].map((preset, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setEchoInputText(preset);
                        showToast("Ejemplo cargado en el espejo");
                      }}
                      className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-[10px] text-amber-300/80 cursor-pointer border border-white/5"
                    >
                      {preset.slice(0, 32)}...
                    </button>
                  ))}
                </div>
              </div>

              {/* Mirror Output Box */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Intensidad de Carga Emocional</div>
                  <div className="text-2xl font-bold text-amber-300">{nlpAnalysis.loadIntensity}%</div>
                  <div className="text-[10px] text-amber-400/80">Evaluación no punitiva</div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Patrón Identificado</div>
                  <div className="text-xs font-bold text-white leading-snug">{nlpAnalysis.identifiedPattern}</div>
                  <div className="text-[10px] text-emerald-400">Sin sesgo de culpa</div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Cifrado de Base de Datos</div>
                  <div className="text-sm font-bold text-emerald-300">PostgreSQL AES-256</div>
                  <div className="text-[10px] text-emerald-400/80">Cero persistencia de intención</div>
                </div>
              </div>

              {/* Mirror Reflection Text */}
              <div className="p-4 rounded-xl bg-black/80 border border-emerald-500/30 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 font-bold">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>Reflejo del Espejo Cognitivo (Sin Juicio):</span>
                </div>
                <p className="text-xs text-white/90 font-sans leading-relaxed">
                  "{nlpAnalysis.mirrorReflection}"
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[10px] text-white/50">
                  <span>Frecuencia de restauración recomendada: {nlpAnalysis.recommendedFrequency} Hz</span>
                  <span className="text-emerald-400 font-mono">Privacidad del Yo: 100% Protegida</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ALERTA DE ANOMALÍAS BASADA EN PATRONES POSITIVOS */}
        {activeTab === 'ANOMALIAS' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-white/10 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                    <BellRing className="w-4 h-4 text-amber-400" />
                    Detector Preventivo de Anomalías de Comportamiento
                  </h4>
                  <p className="text-white/60 text-[11px] mt-0.5">
                    Compara el ritmo de interacción actual frente a patrones saludables y neutraliza bucles compulsivos.
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/30">
                  3 Anomalías Prevenidas Hoy
                </span>
              </div>

              {/* List of anomalies */}
              <div className="space-y-3">
                {anomalyAlerts.map((alert) => (
                  <div 
                    key={alert.id}
                    className="p-4 rounded-xl bg-black/80 border border-white/10 space-y-2 hover:border-amber-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className={cn(
                          "w-4 h-4",
                          alert.severity === 'Alta' ? "text-red-400" :
                          alert.severity === 'Moderada' ? "text-amber-400" : "text-cyan-400"
                        )} />
                        <span className="font-bold text-white text-xs">{alert.title}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-white/40">{alert.time}</span>
                        <span className={cn(
                          "text-[9px] px-2 py-0.5 rounded font-bold border",
                          alert.severity === 'Alta' ? "bg-red-500/20 text-red-300 border-red-500/30" :
                          alert.severity === 'Moderada' ? "bg-amber-500/20 text-amber-300 border-amber-500/30" :
                          "bg-cyan-500/20 text-cyan-300 border-cyan-500/30"
                        )}>
                          Severidad {alert.severity}
                        </span>
                      </div>
                    </div>

                    <p className="text-[11px] text-white/70 leading-relaxed">
                      {alert.detail}
                    </p>

                    <div className="p-2 rounded-lg bg-white/5 text-[10px] text-emerald-300 flex items-center justify-between">
                      <span>Acción Preventiva del Sistema: <strong>{alert.actionTaken}</strong></span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: MÓDULO DE DESINTOXICACIÓN DE BUCLES NEGATIVOS */}
        {activeTab === 'DESINTOXICACION' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-amber-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                    <RotateCcw className="w-4 h-4 text-amber-400" />
                    Módulo de Desintoxicación y Ruptura de Bucles Negativos
                  </h4>
                  <p className="text-white/60 text-[11px] mt-0.5">
                    Protocolo guiado de reseteo neuro-cognitivo para cortar la rumia mental y el scroll compulsivo.
                  </p>
                </div>
                <button
                  onClick={runNegativeLoopBreaker}
                  disabled={isBreakerRunning}
                  className="px-4 py-2 rounded-xl bg-amber-500/25 hover:bg-amber-500/35 border border-amber-500/60 text-amber-200 font-bold flex items-center gap-2 cursor-pointer shadow-lg active:scale-95 disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>{isBreakerRunning ? "Protocolo en Curso..." : "Ejecutar Ruptura de Bucle"}</span>
                </button>
              </div>

              {/* Step indicator */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    step: 1,
                    title: 'Paso 1: Pausa de Dopamina',
                    desc: 'Cese del estímulo lumínico agresivo y desaceleración del pulso atencional a 432 Hz.',
                    freq: 432
                  },
                  {
                    step: 2,
                    title: 'Paso 2: Anclaje 5-4-3-2-1',
                    desc: 'Reconexión con los 5 sentidos físicos inmediatos. Regreso al cuerpo y respiración diafragmática.',
                    freq: 528
                  },
                  {
                    step: 3,
                    title: 'Paso 3: Claridad Soberana',
                    desc: 'Restauración de la agencia volitiva. La mente recupera su rol de herramienta lúcida sin reactividad.',
                    freq: 639
                  }
                ].map((st) => (
                  <div
                    key={st.step}
                    className={cn(
                      "p-4 rounded-xl border space-y-2 transition-all",
                      breakerStep === st.step && isBreakerRunning
                        ? "bg-amber-500/20 border-amber-500/60 text-amber-200 ring-2 ring-amber-400/30 shadow-xl"
                        : "bg-white/5 border-white/5 text-white/60"
                    )}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-white text-xs">{st.title}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-black/50 text-amber-300">
                        {st.freq} Hz
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed">{st.desc}</p>
                    {breakerStep === st.step && isBreakerRunning && (
                      <div className="text-[10px] text-amber-400 font-bold animate-pulse">
                        Fase Activa en Ejecución...
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Sound resonance test */}
              <div className="p-4 rounded-xl bg-black/70 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="space-y-0.5 text-center sm:text-left">
                  <div className="font-bold text-white text-xs flex items-center gap-1.5 justify-center sm:justify-start">
                    <Volume2 className="w-4 h-4 text-amber-400" />
                    <span>Resonador Armónico de Ruptura (Web Audio API)</span>
                  </div>
                  <div className="text-[10px] text-white/50">
                    Emite tonos sinusoidales puros a frecuencias Solfeggio para distensión neurovegetativa.
                  </div>
                </div>
                <div className="flex gap-2">
                  {[432, 528, 639].map(hz => (
                    <button
                      key={hz}
                      onClick={() => {
                        playHarmonicTone(hz);
                        showToast(`Resonando tono puro a ${hz} Hz`);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-amber-300 font-bold text-xs cursor-pointer active:scale-95 transition-all"
                    >
                      {hz} Hz
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: ROADMAP ESTRATÉGICO 5 HITOS */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-3 font-mono text-xs">
            <div className="text-xs text-white/60 mb-2">
              Hoja de ruta para el despliegue del sistema de resiliencia y bienestar digital:
            </div>
            {[
              {
                hito: 'Hito 1',
                title: 'Configuración del entorno de privacidad cifrada',
                desc: 'Despliegue de PostgreSQL con cifrado AES-256 en reposo y aislamiento de red en AWS VPC Serverless.',
                status: 'COMPLETADO',
                color: 'text-emerald-300 bg-emerald-500/20 border-emerald-500/30'
              },
              {
                hito: 'Hito 2',
                title: 'Integración de APIs de monitoreo con consentimiento explícito',
                desc: 'Conexión cross-platform en React Native y Expo con autenticación Auth0 y control biométrico MFA.',
                status: 'COMPLETADO',
                color: 'text-emerald-300 bg-emerald-500/20 border-emerald-500/30'
              },
              {
                hito: 'Hito 3',
                title: 'Despliegue del motor de análisis de anomalías y filtros de ruido',
                desc: 'Backend en NestJS con procesamiento en tiempo real y detección de patrones de fatiga y bucles reactivos.',
                status: 'ACTIVO EN PRODUCCIÓN',
                color: 'text-amber-300 bg-amber-500/20 border-amber-500/30'
              },
              {
                hito: 'Hito 4',
                title: 'Implementación del panel de control de resiliencia y motivación',
                desc: 'Dashboard interactivo de coherencia, métricas de exposición tóxica neutralizada y pausa mindful.',
                status: 'DESPLEGADO',
                color: 'text-emerald-300 bg-emerald-500/20 border-emerald-500/30'
              },
              {
                hito: 'Hito 5',
                title: 'Auditoría de seguridad y ética de datos',
                desc: 'Verificación formal de no-almacenamiento de intenciones, validación ZKP y auditoría continua de resiliencia.',
                status: 'EN CURSO',
                color: 'text-cyan-300 bg-cyan-500/20 border-cyan-500/30'
              }
            ].map((st, i) => (
              <div 
                key={i}
                className="p-4 rounded-xl bg-black/70 border border-white/10 space-y-1.5 hover:border-amber-500/40 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-xs">{st.hito}: {st.title}</span>
                  <span className={cn("text-[9px] px-2 py-0.5 rounded font-bold border", st.color)}>
                    {st.status}
                  </span>
                </div>
                <p className="text-[11px] text-white/60 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};
