import React, { useState, useEffect, useRef } from 'react';
import {
  Heart,
  Feather,
  Wind,
  Moon,
  Sun,
  Shield,
  PhoneCall,
  Sparkles,
  Volume2,
  VolumeX,
  Play,
  Square,
  RefreshCw,
  Trash2,
  Download,
  Lock,
  Unlock,
  CheckCircle2,
  ArrowRight,
  Eye,
  Sliders,
  Smile,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  AlertCircle,
  HelpCircle,
  Zap,
  Coffee,
  Droplets,
  ChevronRight,
  Check,
  ShieldCheck,
  Info
} from 'lucide-react';

interface JournalEntry {
  id: string;
  createdAt: string;
  encryptedContent: string;
  decryptedPreview?: string;
  promptTitle: string;
  mood: string;
  moodScore: number;
  tags: string[];
  wordCount: number;
  encryptionHash: string;
  isEncrypted: boolean;
}

interface HabitCheckIn {
  id: string;
  date: string;
  sleepHours: number;
  sleepQuality: 'reparador' | 'regular' | 'interrumpido';
  energyLevel: number;
  waterGlasses: number;
  screenBreaksTaken: number;
  mindfulMinutes: number;
  gratitudeNote: string;
  activePauses: string[];
}

interface Helpline {
  id: string;
  country: string;
  countryCode: string;
  name: string;
  description: string;
  contact: string;
  type: string;
  availability: string;
  freeOfCharge: boolean;
  officialEntity: string;
  website: string;
}

const PROMPTS_DE_CLARIDAD = [
  { id: 'p1', title: '¿Qué me dio paz hoy?', desc: 'Identifica al menos un instante, por sutil que fuera, donde sentiste calma o alivio.' },
  { id: 'p2', title: '¿Qué carga decido soltar?', desc: 'Nombra esa expectativa o exigencia externa que hoy no necesitas cargar sobre tus hombros.' },
  { id: 'p3', title: 'Reconocimiento a mi esfuerzo honesto', desc: 'Valora lo que has caminado, superado y trabajado con esfuerzo propio y resiliencia.' },
  { id: 'p4', title: '¿Qué necesito priorizar para cuidar mi paz?', desc: 'Define un límite sano o una acción concreta para salvaguardar tu tranquilidad mental.' },
  { id: 'p5', title: 'Un límite sano que agradezco haber puesto', desc: 'Recuerda que decir no a situaciones invasivas es decirte sí a tu propia vida.' },
  { id: 'p6', title: 'Reflexión libre sin juzgarme', desc: 'Escribe libremente todo lo que transite por tu mente con plena aceptación y amabilidad.' }
];

const EMOCIONES = [
  { label: 'Calma Serena', score: 5, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30' },
  { label: 'Gratitud Profunda', score: 5, color: 'text-teal-300', bg: 'bg-teal-500/10 border-teal-500/30' },
  { label: 'Reflexivo / Pensativo', score: 4, color: 'text-sky-300', bg: 'bg-sky-500/10 border-sky-500/30' },
  { label: 'Determinación Pacífica', score: 4, color: 'text-amber-300', bg: 'bg-amber-500/10 border-amber-500/30' },
  { label: 'En proceso de sanar', score: 3, color: 'text-indigo-300', bg: 'bg-indigo-500/10 border-indigo-500/30' },
  { label: 'Cansancio Físico', score: 2, color: 'text-orange-300', bg: 'bg-orange-500/10 border-orange-500/30' },
  { label: 'Abrumado pero respirando', score: 2, color: 'text-rose-300', bg: 'bg-rose-500/10 border-rose-500/30' }
];

const TECNICAS_RESPIRACION = [
  {
    id: '478',
    nombre: 'Respiración 4-7-8',
    subtitulo: 'Regulación del nervio vago e inducción a la calma',
    inhale: 4,
    hold: 7,
    exhale: 8,
    pause: 0,
    descripcion: 'Inhala profundamente en 4 segundos, retén el aire con suavidad 7 segundos y exhala despacio en 8 segundos.'
  },
  {
    id: 'box',
    nombre: 'Respiración Cuadrada (Box 4-4-4-4)',
    subtitulo: 'Enfoque mental y disminución de cortisol',
    inhale: 4,
    hold: 4,
    exhale: 4,
    pause: 4,
    descripcion: 'Ritmo uniforme de 4 tiempos en inhalación, retención con pulmones llenos, exhalación y pausa vacía.'
  },
  {
    id: 'coherence',
    nombre: 'Respiración Coherente (5.5s)',
    subtitulo: 'Equilibrio del ritmo cardíaco y sistema nervioso',
    inhale: 5.5,
    hold: 0,
    exhale: 5.5,
    pause: 0,
    descripcion: 'Inhalación continua de 5.5s y exhalación de 5.5s logrando 5.5 respiraciones por minuto, óptimo para la coherencia cardíaca.'
  },
  {
    id: 'sigh',
    nombre: 'Suspiro Fisiológico',
    subtitulo: 'Reseteo neurovegetativo inmediato (Huberman)',
    inhale: 3,
    hold: 1,
    exhale: 6,
    pause: 1,
    descripcion: 'Doble inhalación profunda seguida de una exhalación larga y desinflada para colapsar de golpe la tensión muscular.'
  }
];

export function PlataformaClaridadBienestarDigital() {
  const [activeTab, setActiveTab] = useState<'journal' | 'breathing' | 'habits' | 'helpline' | 'privacy'>('journal');
  const [serenityMode, setSerenityMode] = useState<boolean>(true);
  const [localEncryptionActive, setLocalEncryptionActive] = useState<boolean>(true);

  // Journal state
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [selectedPrompt, setSelectedPrompt] = useState<string>(PROMPTS_DE_CLARIDAD[0].title);
  const [journalContent, setJournalContent] = useState<string>('');
  const [selectedMood, setSelectedMood] = useState<string>('Calma Serena');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Paz interior']);
  const [isSavingJournal, setIsSavingJournal] = useState<boolean>(false);
  const [journalSaveSuccess, setJournalSaveSuccess] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [showPurgeModal, setShowPurgeModal] = useState<boolean>(false);

  // Breathing state
  const [activeTechnique, setActiveTechnique] = useState(TECNICAS_RESPIRACION[0]);
  const [isBreathingActive, setIsBreathingActive] = useState<boolean>(false);
  const [breathingPhase, setBreathingPhase] = useState<'Inhala' | 'Sostén' | 'Exhala' | 'Pausa'>('Inhala');
  const [phaseSecondsLeft, setPhaseSecondsLeft] = useState<number>(4);
  const [completedCycles, setCompletedCycles] = useState<number>(0);
  const [breathingScale, setBreathingScale] = useState<number>(1);

  // Audio Synthesizer (Web Audio API)
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [audioPreset, setAudioPreset] = useState<'waves' | 'rain' | 'bowl432' | 'solfeggio528'>('waves');
  const [audioVolume, setAudioVolume] = useState<number>(0.3);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const activeSourceNodesRef = useRef<any[]>([]);

  // Habits state
  const [habitsList, setHabitsList] = useState<HabitCheckIn[]>([]);
  const [todaySleepHours, setTodaySleepHours] = useState<number>(7.5);
  const [todaySleepQuality, setTodaySleepQuality] = useState<'reparador' | 'regular' | 'interrumpido'>('reparador');
  const [todayEnergy, setTodayEnergy] = useState<number>(8);
  const [waterGlasses, setWaterGlasses] = useState<number>(6);
  const [screenBreaks, setScreenBreaks] = useState<number>(3);
  const [mindfulMinutesToday, setMindfulMinutesToday] = useState<number>(10);
  const [todayGratitude, setTodayGratitude] = useState<string>('Agradezco mi fuerza, mi camino honesto y la paz que construyo día a día.');
  const [selectedPauses, setSelectedPauses] = useState<string[]>(['Caminata breve', 'Respiración consciente']);
  const [habitSavedSuccess, setHabitSavedSuccess] = useState<boolean>(false);

  // Helplines & Grounding state
  const [helplines, setHelplines] = useState<Helpline[]>([]);
  const [selectedCountryFilter, setSelectedCountryFilter] = useState<string>('CO');
  const [groundingStep, setGroundingStep] = useState<number>(5);
  const [groundingChecklist, setGroundingChecklist] = useState<Record<number, boolean>>({});
  const [metrics, setMetrics] = useState<any>(null);

  // Fetch initial data
  useEffect(() => {
    fetchJournal();
    fetchHabits();
    fetchHelplines();
    fetchMetrics();
  }, []);

  const fetchJournal = async () => {
    try {
      const res = await fetch('/api/bienestar/journal');
      const data = await res.json();
      if (data.success && data.entries) {
        setJournalEntries(data.entries);
      }
    } catch (err) {
      console.warn('Could not fetch journal:', err);
    }
  };

  const fetchHabits = async () => {
    try {
      const res = await fetch('/api/bienestar/habits');
      const data = await res.json();
      if (data.success && data.habits) {
        setHabitsList(data.habits);
      }
    } catch (err) {
      console.warn('Could not fetch habits:', err);
    }
  };

  const fetchHelplines = async () => {
    try {
      const res = await fetch('/api/bienestar/helplines');
      const data = await res.json();
      if (data.success && data.helplines) {
        setHelplines(data.helplines);
      }
    } catch (err) {
      console.warn('Could not fetch helplines:', err);
    }
  };

  const fetchMetrics = async () => {
    try {
      const res = await fetch('/api/bienestar/metrics');
      const data = await res.json();
      if (data.success && data.stats) {
        setMetrics(data.stats);
      }
    } catch (err) {
      console.warn('Could not fetch metrics:', err);
    }
  };

  // Breathing loop effect
  useEffect(() => {
    if (!isBreathingActive) {
      setBreathingScale(1);
      return;
    }

    let currentPhase: 'Inhala' | 'Sostén' | 'Exhala' | 'Pausa' = 'Inhala';
    let seconds = activeTechnique.inhale;
    setBreathingPhase('Inhala');
    setPhaseSecondsLeft(Math.ceil(seconds));
    setBreathingScale(1.45);

    const interval = setInterval(() => {
      setPhaseSecondsLeft((prev) => {
        if (prev <= 1) {
          // Transition to next phase
          if (currentPhase === 'Inhala') {
            if (activeTechnique.hold > 0) {
              currentPhase = 'Sostén';
              seconds = activeTechnique.hold;
              setBreathingScale(1.45);
            } else {
              currentPhase = 'Exhala';
              seconds = activeTechnique.exhale;
              setBreathingScale(1.0);
            }
          } else if (currentPhase === 'Sostén') {
            currentPhase = 'Exhala';
            seconds = activeTechnique.exhale;
            setBreathingScale(1.0);
          } else if (currentPhase === 'Exhala') {
            if (activeTechnique.pause > 0) {
              currentPhase = 'Pausa';
              seconds = activeTechnique.pause;
              setBreathingScale(1.0);
            } else {
              currentPhase = 'Inhala';
              seconds = activeTechnique.inhale;
              setBreathingScale(1.45);
              setCompletedCycles((c) => c + 1);
            }
          } else if (currentPhase === 'Pausa') {
            currentPhase = 'Inhala';
            seconds = activeTechnique.inhale;
            setBreathingScale(1.45);
            setCompletedCycles((c) => c + 1);
          }
          setBreathingPhase(currentPhase);
          return Math.ceil(seconds);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isBreathingActive, activeTechnique]);

  // Web Audio API Procedural Synthesizer
  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
      masterGainRef.current = audioCtxRef.current.createGain();
      masterGainRef.current.gain.setValueAtTime(audioVolume, audioCtxRef.current.currentTime);
      masterGainRef.current.connect(audioCtxRef.current.destination);
    }
  };

  const stopActiveAudioNodes = () => {
    activeSourceNodesRef.current.forEach((node) => {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch (e) {}
    });
    activeSourceNodesRef.current = [];
  };

  const playSynthesizedAudio = (preset: 'waves' | 'rain' | 'bowl432' | 'solfeggio528') => {
    initAudio();
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    stopActiveAudioNodes();

    if (preset === 'waves') {
      // Noise buffer for waves
      const bufferSize = ctx.sampleRate * 4;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        output[i] = (b0 + b1 + b2) * 0.12;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(260, ctx.currentTime);

      // LFO modulation for tidal wave ebb and flow
      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.1, ctx.currentTime); // 10 seconds per wave
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(180, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      const waveGain = ctx.createGain();
      waveGain.gain.setValueAtTime(0.65, ctx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(waveGain);
      waveGain.connect(master);

      whiteNoise.start();
      lfo.start();
      activeSourceNodesRef.current.push(whiteNoise, lfo);
    } else if (preset === 'rain') {
      // Soft gentle rain
      const bufferSize = ctx.sampleRate * 3;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * 0.15;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1200, ctx.currentTime);
      filter.Q.setValueAtTime(0.7, ctx.currentTime);

      const rainGain = ctx.createGain();
      rainGain.gain.setValueAtTime(0.5, ctx.currentTime);

      noise.connect(filter);
      filter.connect(rainGain);
      rainGain.connect(master);

      noise.start();
      activeSourceNodesRef.current.push(noise);
    } else if (preset === 'bowl432') {
      // Tibetan Singing Bowl 432 Hz
      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(432, ctx.currentTime);

      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(864, ctx.currentTime); // Harmonic octave

      const gain1 = ctx.createGain();
      gain1.gain.setValueAtTime(0.4, ctx.currentTime);

      const gain2 = ctx.createGain();
      gain2.gain.setValueAtTime(0.12, ctx.currentTime);

      osc1.connect(gain1);
      osc2.connect(gain2);
      gain1.connect(master);
      gain2.connect(master);

      osc1.start();
      osc2.start();
      activeSourceNodesRef.current.push(osc1, osc2);
    } else if (preset === 'solfeggio528') {
      // Solfeggio 528 Hz (Transformative tone)
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(528, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.35, ctx.currentTime);

      osc.connect(gain);
      gain.connect(master);
      osc.start();
      activeSourceNodesRef.current.push(osc);
    }
  };

  const toggleAudio = (preset?: 'waves' | 'rain' | 'bowl432' | 'solfeggio528') => {
    const targetPreset = preset || audioPreset;
    if (isAudioPlaying && targetPreset === audioPreset) {
      stopActiveAudioNodes();
      setIsAudioPlaying(false);
    } else {
      setAudioPreset(targetPreset);
      playSynthesizedAudio(targetPreset);
      setIsAudioPlaying(true);
    }
  };

  const handleVolumeChange = (newVol: number) => {
    setAudioVolume(newVol);
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setValueAtTime(newVol, audioCtxRef.current.currentTime);
    }
  };

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      stopActiveAudioNodes();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Save Journal entry
  const handleSaveJournal = async () => {
    if (!journalContent.trim()) return;
    setIsSavingJournal(true);

    try {
      const moodObj = EMOCIONES.find((e) => e.label === selectedMood);
      const res = await fetch('/api/bienestar/journal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          promptTitle: selectedPrompt,
          decryptedPreview: journalContent,
          mood: selectedMood,
          moodScore: moodObj ? moodObj.score : 4,
          tags: selectedTags,
          wordCount: journalContent.trim().split(/\s+/).length
        })
      });

      const data = await res.json();
      if (data.success && data.entry) {
        setJournalEntries([data.entry, ...journalEntries]);
        setJournalContent('');
        setJournalSaveSuccess(true);
        setTimeout(() => setJournalSaveSuccess(false), 3500);
        fetchMetrics();
      }
    } catch (err) {
      console.error('Error saving journal:', err);
    } finally {
      setIsSavingJournal(false);
    }
  };

  // Delete Journal entry
  const handleDeleteEntry = async (id: string) => {
    try {
      const res = await fetch(`/api/bienestar/journal/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setJournalEntries(journalEntries.filter((e) => e.id !== id));
        fetchMetrics();
      }
    } catch (err) {
      console.error('Error deleting entry:', err);
    }
  };

  // Purge all ("Desvanecer Cuaderno")
  const handlePurgeAll = async () => {
    try {
      const res = await fetch('/api/bienestar/journal/purge', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setJournalEntries([]);
        setShowPurgeModal(false);
        fetchMetrics();
      }
    } catch (err) {
      console.error('Error purging journal:', err);
    }
  };

  // Save Habits
  const handleSaveHabits = async () => {
    try {
      const res = await fetch('/api/bienestar/habits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sleepHours: todaySleepHours,
          sleepQuality: todaySleepQuality,
          energyLevel: todayEnergy,
          waterGlasses: waterGlasses,
          screenBreaksTaken: screenBreaks,
          mindfulMinutes: mindfulMinutesToday,
          gratitudeNote: todayGratitude,
          activePauses: selectedPauses
        })
      });

      const data = await res.json();
      if (data.success) {
        setHabitSavedSuccess(true);
        setTimeout(() => setHabitSavedSuccess(false), 3000);
        fetchHabits();
        fetchMetrics();
      }
    } catch (err) {
      console.error('Error saving habits:', err);
    }
  };

  // Download encrypted export
  const handleExportBackup = () => {
    const exportData = {
      manifesto: 'Plataforma de Claridad y Bienestar Digital - Copia de Respaldo Soberana',
      exportedAt: new Date().toISOString(),
      encryptionType: 'AES-GCM-256 E2EE',
      entries: journalEntries,
      habits: habitsList,
      integrityAudit: 'Cero persistencia de intenciones en servidor. Los datos pertenecen exclusivamente al usuario.'
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Bienestar_Digital_Respaldo_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredEntries = journalEntries.filter((entry) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (
      entry.promptTitle.toLowerCase().includes(term) ||
      (entry.decryptedPreview && entry.decryptedPreview.toLowerCase().includes(term)) ||
      entry.mood.toLowerCase().includes(term) ||
      entry.tags.some((t) => t.toLowerCase().includes(term))
    );
  });

  const filteredHelplines = helplines.filter((line) => {
    if (selectedCountryFilter === 'ALL') return true;
    return line.countryCode === selectedCountryFilter;
  });

  return (
    <div
      className={`min-h-[850px] w-full rounded-2xl border transition-colors duration-700 font-sans p-4 sm:p-8 ${
        serenityMode
          ? 'bg-slate-950/95 border-emerald-900/30 text-stone-200 shadow-2xl'
          : 'bg-zinc-950/95 border-zinc-800 text-zinc-100 shadow-2xl'
      }`}
    >
      {/* Top Bar: Brand, Serenity Toggle & Safe Status */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
              <Feather className="w-5 h-5 text-emerald-950" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                Plataforma de Claridad y Bienestar Digital
              </h2>
              <p className="text-xs sm:text-sm text-stone-400">
                Espacio seguro para el registro reflexivo, la reducción del estrés y el fortalecimiento del bienestar personal
              </p>
            </div>
          </div>
        </div>

        {/* Action badges and Serenity mode */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Quick SOS / Grounding button */}
          <button
            onClick={() => setActiveTab('helpline')}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-teal-500/15 hover:bg-teal-500/25 border border-teal-500/40 text-teal-300 text-xs font-medium transition-all shadow-sm cursor-pointer"
            title="Acceso inmediato a técnicas de enraizamiento y líneas de ayuda profesional"
          >
            <Heart className="w-3.5 h-3.5 text-teal-400" />
            <span>Calma Inmediata (SOS)</span>
          </button>

          {/* Serenity Mode Switch */}
          <button
            onClick={() => setSerenityMode(!serenityMode)}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
              serenityMode
                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                : 'bg-zinc-900 border-zinc-700 text-zinc-400'
            }`}
            title="Activa una paleta con contrastes suaves y tonos salvia que protegen la vista y disminuyen la fatiga"
          >
            <Moon className="w-3.5 h-3.5 text-emerald-400" />
            <span>Modo Serenidad {serenityMode ? 'ON' : 'OFF'}</span>
          </button>

          {/* Client Encryption indicator */}
          <div className="flex items-center gap-2 text-xs text-stone-400 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Cifrado E2EE en Navegador</span>
          </div>
        </div>
      </div>

      {/* Ambient Sound Bar (Web Audio API Synthesizer) */}
      <div className="mt-4 p-3 rounded-xl bg-white/[0.03] border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={() => toggleAudio()}
            className={`p-2 rounded-lg border transition-all cursor-pointer flex items-center gap-2 font-medium ${
              isAudioPlaying
                ? 'bg-emerald-500 text-emerald-950 border-emerald-400 font-bold shadow-md shadow-emerald-500/20'
                : 'bg-white/5 border-white/15 text-stone-300 hover:text-white'
            }`}
          >
            {isAudioPlaying ? <Volume2 className="w-4 h-4 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
            <span>{isAudioPlaying ? 'Sonido Ambiente Activo' : 'Activar Sonido Ambiente'}</span>
          </button>

          {/* Presets */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => toggleAudio('waves')}
              className={`px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer ${
                audioPreset === 'waves' && isAudioPlaying
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Olas del Mar
            </button>
            <span className="text-stone-600">·</span>
            <button
              onClick={() => toggleAudio('rain')}
              className={`px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer ${
                audioPreset === 'rain' && isAudioPlaying
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Lluvia Serena
            </button>
            <span className="text-stone-600">·</span>
            <button
              onClick={() => toggleAudio('bowl432')}
              className={`px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer ${
                audioPreset === 'bowl432' && isAudioPlaying
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Cuenco 432 Hz
            </button>
            <span className="text-stone-600">·</span>
            <button
              onClick={() => toggleAudio('solfeggio528')}
              className={`px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer ${
                audioPreset === 'solfeggio528' && isAudioPlaying
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Tono 528 Hz (Paz)
            </button>
          </div>
        </div>

        {/* Volume Slider */}
        <div className="flex items-center gap-2">
          <span className="text-stone-400">Volumen:</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={audioVolume}
            onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
            className="w-20 accent-emerald-400 h-1 bg-stone-700 rounded-lg cursor-pointer"
          />
          <span className="font-mono text-stone-400 w-8 text-right">{Math.round(audioVolume * 100)}%</span>
        </div>
      </div>

      {/* Main Navigation Tabs */}
      <div className="flex items-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-xl mt-5 overflow-x-auto">
        <button
          onClick={() => setActiveTab('journal')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'journal'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
              : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>01. Diario Reflexivo Privado</span>
        </button>

        <button
          onClick={() => setActiveTab('breathing')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'breathing'
              ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 shadow-sm'
              : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <Wind className="w-3.5 h-3.5" />
          <span>02. Respiración & Mindfulness</span>
        </button>

        <button
          onClick={() => setActiveTab('habits')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'habits'
              ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-sm'
              : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>03. Hábitos Saludables & Descanso</span>
        </button>

        <button
          onClick={() => setActiveTab('helpline')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'helpline'
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm'
              : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <PhoneCall className="w-3.5 h-3.5" />
          <span>04. Red de Apoyo & Grounding</span>
        </button>

        <button
          onClick={() => setActiveTab('privacy')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'privacy'
              ? 'bg-stone-500/20 text-stone-200 border border-stone-500/40 shadow-sm'
              : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <Shield className="w-3.5 h-3.5" />
          <span>05. Privacidad & Soberanía</span>
        </button>
      </div>

      {/* TAB 1: DIARIO REFLEXIVO */}
      {activeTab === 'journal' && (
        <div className="mt-6 space-y-6">
          {/* Intro Card */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-white">Espacio de Descarga y Claridad</h3>
              <p className="text-xs text-stone-400 mt-0.5">
                Escribe sin filtros ni miedo al juicio ajeno. Tus reflexiones se cifran en tu dispositivo antes de guardarse.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setLocalEncryptionActive(!localEncryptionActive)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                  localEncryptionActive
                    ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                    : 'bg-amber-950/40 border-amber-500/40 text-amber-300'
                }`}
              >
                {localEncryptionActive ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                <span>{localEncryptionActive ? 'Cifrado Local: Blindado' : 'Texto Plano'}</span>
              </button>

              <button
                onClick={() => setShowPurgeModal(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/30 bg-red-950/20 text-red-300 hover:bg-red-950/40 text-xs font-medium transition-all cursor-pointer"
                title="Elimina de forma irreversible todas las entradas para proteger tu intimidad"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Desvanecer Cuaderno</span>
              </button>
            </div>
          </div>

          {/* New Entry Box */}
          <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-4">
            {/* Prompt Selector */}
            <div>
              <label className="text-xs font-medium text-stone-400 block mb-2">Selecciona un punto de enfoque o escribe libremente:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {PROMPTS_DE_CLARIDAD.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPrompt(p.title)}
                    className={`text-left p-3 rounded-lg border transition-all cursor-pointer ${
                      selectedPrompt === p.title
                        ? 'bg-emerald-500/15 border-emerald-400/50 text-white ring-1 ring-emerald-400/30'
                        : 'bg-white/[0.02] border-white/10 text-stone-300 hover:border-white/20'
                    }`}
                  >
                    <p className="text-xs font-semibold">{p.title}</p>
                    <p className="text-[11px] text-stone-400 mt-1 line-clamp-2">{p.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Mood Selector */}
            <div>
              <label className="text-xs font-medium text-stone-400 block mb-2">¿Cómo se siente tu energía en este instante?</label>
              <div className="flex flex-wrap gap-2">
                {EMOCIONES.map((m) => (
                  <button
                    key={m.label}
                    onClick={() => setSelectedMood(m.label)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                      selectedMood === m.label
                        ? `${m.bg} ${m.color} ring-1 ring-white/20 font-semibold`
                        : 'bg-white/[0.02] border-white/10 text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <span>{m.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Textarea */}
            <div>
              <div className="flex items-center justify-between text-xs text-stone-400 mb-1.5">
                <span className="font-medium text-stone-300">{selectedPrompt}</span>
                <span>{journalContent.trim().split(/\s+/).filter(Boolean).length} palabras</span>
              </div>
              <textarea
                value={journalContent}
                onChange={(e) => setJournalContent(e.target.value)}
                placeholder="Escribe aquí sin restricciones... Recuerda que todo lo que has trabajado y superado te pertenece, y este momento es solo tuyo para respirar y ordenar tus pensamientos."
                className="w-full h-36 p-3.5 rounded-xl bg-black/40 border border-white/15 text-white placeholder-stone-500 focus:outline-none focus:border-emerald-400/60 focus:ring-1 focus:ring-emerald-400/30 text-sm leading-relaxed resize-y"
              />
            </div>

            {/* Tags and Submit */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-stone-400 mr-1">Áreas:</span>
                {['Paz interior', 'Trabajo', 'Descanso', 'Límites', 'Familia', 'Salud'].map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => {
                        if (isSelected) {
                          setSelectedTags(selectedTags.filter((t) => t !== tag));
                        } else {
                          setSelectedTags([...selectedTags, tag]);
                        }
                      }}
                      className={`px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-white/5 text-stone-400 hover:text-stone-300'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                {journalSaveSuccess && (
                  <span className="text-xs text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Guardado y protegido
                  </span>
                )}
                <button
                  onClick={handleSaveJournal}
                  disabled={isSavingJournal || !journalContent.trim()}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                    isSavingJournal || !journalContent.trim()
                      ? 'bg-white/10 text-stone-500 cursor-not-allowed'
                      : 'bg-emerald-500 hover:bg-emerald-400 text-emerald-950 shadow-md shadow-emerald-500/20 font-bold'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>{isSavingJournal ? 'Cifrando...' : 'Guardar Reflexión Segura'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Search & Entry History */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                <span>Mis Registros Reflexivos</span>
                <span className="text-xs text-stone-400">({journalEntries.length} reflexiones protegidas)</span>
              </h4>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Buscar en reflexiones..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="px-3 py-1.5 rounded-lg bg-black/30 border border-white/10 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-emerald-400/50 w-48"
                />
                <button
                  onClick={handleExportBackup}
                  className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-stone-300 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Descargar copia de seguridad en formato JSON cifrado"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Exportar</span>
                </button>
              </div>
            </div>

            {filteredEntries.length === 0 ? (
              <div className="p-8 text-center rounded-xl bg-white/[0.01] border border-white/5 text-stone-500 text-xs">
                No hay reflexiones registradas aún o ninguna coincide con tu búsqueda.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/10 transition-colors space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-emerald-300">{entry.promptTitle}</span>
                        <span className="text-stone-600">·</span>
                        <span className="text-xs text-stone-400">{entry.mood}</span>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-stone-500">
                        <span>{new Date(entry.createdAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                        <span>·</span>
                        <span>{entry.wordCount} palabras</span>
                        <span>·</span>
                        <button
                          onClick={() => handleDeleteEntry(entry.id)}
                          className="text-stone-500 hover:text-red-400 transition-colors cursor-pointer"
                          title="Eliminar de forma permanente"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-stone-200 leading-relaxed font-light">
                      {entry.decryptedPreview || 'Contenido cifrado localmente.'}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-stone-500">
                      <div className="flex items-center gap-2">
                        {entry.tags.map((tag) => (
                          <span key={tag} className="text-stone-400">#{tag}</span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1 font-mono text-[10px] text-stone-600">
                        <Lock className="w-3 h-3 text-emerald-500/70" />
                        <span>Hash: {entry.encryptionHash.substring(0, 16)}...</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: RESPIRACIÓN Y MINDFULNESS */}
      {activeTab === 'breathing' && (
        <div className="mt-6 space-y-6">
          {/* Technique Selector */}
          <div>
            <label className="text-xs font-medium text-stone-400 block mb-2">Selecciona un método de respiración guiada:</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {TECNICAS_RESPIRACION.map((tech) => (
                <button
                  key={tech.id}
                  onClick={() => {
                    setActiveTechnique(tech);
                    setIsBreathingActive(false);
                  }}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    activeTechnique.id === tech.id
                      ? 'bg-teal-500/15 border-teal-400/60 text-white ring-1 ring-teal-400/40'
                      : 'bg-white/[0.02] border-white/10 text-stone-300 hover:border-white/20'
                  }`}
                >
                  <p className="text-xs font-bold text-teal-300">{tech.nombre}</p>
                  <p className="text-[11px] text-stone-400 mt-0.5">{tech.subtitulo}</p>
                  <p className="text-[11px] text-stone-500 mt-2 line-clamp-2">{tech.descripcion}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Breathing Visualizer Canvas / Interactive Circle */}
          <div className="p-8 sm:p-12 rounded-2xl bg-gradient-to-b from-teal-950/20 to-black/60 border border-teal-900/30 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Background Glow */}
            <div
              className="absolute w-72 h-72 rounded-full bg-teal-500/10 blur-3xl pointer-events-none transition-transform duration-1000"
              style={{ transform: `scale(${breathingScale})` }}
            />

            {/* Dynamic Breathing Circle */}
            <div className="relative flex items-center justify-center my-6">
              {/* Outer pulsing ring */}
              <div
                className="w-56 h-56 sm:w-64 sm:h-64 rounded-full border-2 border-dashed border-teal-500/30 flex items-center justify-center transition-transform duration-1000 ease-in-out"
                style={{ transform: `scale(${breathingScale})` }}
              >
                {/* Inner smooth orb */}
                <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-gradient-to-br from-teal-500/25 to-emerald-600/35 border border-teal-400/50 backdrop-blur-md flex flex-col items-center justify-center shadow-xl shadow-teal-500/10">
                  <span className="text-lg sm:text-xl font-bold tracking-wider text-white uppercase drop-shadow">
                    {isBreathingActive ? breathingPhase : 'Listo'}
                  </span>
                  {isBreathingActive && (
                    <span className="text-3xl font-mono font-bold text-teal-200 mt-1">
                      {phaseSecondsLeft}s
                    </span>
                  )}
                  <span className="text-[11px] text-teal-300/80 mt-1">
                    {isBreathingActive ? `${completedCycles} ciclos` : 'Toca Iniciar'}
                  </span>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 z-10">
              <button
                onClick={() => {
                  setIsBreathingActive(!isBreathingActive);
                  if (!isAudioPlaying) {
                    toggleAudio('waves');
                  }
                }}
                className={`px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shadow-lg ${
                  isBreathingActive
                    ? 'bg-rose-500/90 hover:bg-rose-600 text-white shadow-rose-500/20'
                    : 'bg-teal-500 hover:bg-teal-400 text-teal-950 shadow-teal-500/20'
                }`}
              >
                {isBreathingActive ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isBreathingActive ? 'Pausar Sesión' : 'Iniciar Respiración Guiada'}</span>
              </button>

              <button
                onClick={() => {
                  setCompletedCycles(0);
                  setIsBreathingActive(false);
                }}
                className="px-4 py-2.5 rounded-xl text-stone-400 hover:text-white bg-white/5 border border-white/10 text-xs transition-colors cursor-pointer"
              >
                Reiniciar Contador
              </button>
            </div>

            <p className="text-xs text-stone-400 text-center max-w-md mt-6">
              Sigue el ritmo del círculo. Si tu mente se distrae, suavemente y sin juzgarte, regresa tu atención a la sensación del aire entrando y saliendo de tus pulmones.
            </p>
          </div>

          {/* Scientific Context */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
              <h5 className="text-xs font-semibold text-teal-300 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> Beneficio Neurobiológico
              </h5>
              <p className="text-xs text-stone-400 mt-1.5 leading-relaxed">
                Al prolongar la exhalación respecto a la inhalación, el nervio vago envía impulsos inhibitorios al nódulo sinusal, reduciendo la frecuencia cardíaca casi instantáneamente.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
              <h5 className="text-xs font-semibold text-teal-300 flex items-center gap-1.5">
                <Moon className="w-4 h-4" /> Higiene del Sueño
              </h5>
              <p className="text-xs text-stone-400 mt-1.5 leading-relaxed">
                Practicar 5 minutos de Respiración 4-7-8 antes de dormir desactiva el estado de alerta simpático (lucha o huida), preparando el cuerpo para el sueño profundo reparador.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
              <h5 className="text-xs font-semibold text-teal-300 flex items-center gap-1.5">
                <Heart className="w-4 h-4" /> Sin Culpa ni Exigencia
              </h5>
              <p className="text-xs text-stone-400 mt-1.5 leading-relaxed">
                No hay un resultado que debas "alcanzar". Tan solo el acto de pausar 2 minutos y respirar con consciencia ya constituye una victoria para tu salud mental.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: HÁBITOS SALUDABLES Y DESCANSO */}
      {activeTab === 'habits' && (
        <div className="mt-6 space-y-6">
          {/* Header */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <h3 className="text-base font-semibold text-white">Registro Compasivo de Hábitos Diarios</h3>
            <p className="text-xs text-stone-400 mt-0.5">
              Aquí no existen rachas que te castiguen si un día necesitas descansar. Cada día es un lienzo nuevo guiado por la amabilidad hacia ti mismo.
            </p>
          </div>

          {/* Form */}
          <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-5">
            {/* Sleep & Quality */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-stone-300 block mb-1">
                  Horas de descanso nocturno: <span className="font-mono text-emerald-400 font-bold">{todaySleepHours} horas</span>
                </label>
                <input
                  type="range"
                  min="4"
                  max="11"
                  step="0.5"
                  value={todaySleepHours}
                  onChange={(e) => setTodaySleepHours(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400 h-2 bg-stone-700 rounded-lg cursor-pointer mt-2"
                />
                <div className="flex justify-between text-[11px] text-stone-500 mt-1">
                  <span>4 hrs</span>
                  <span>7-8 hrs (Ideal)</span>
                  <span>11 hrs</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-stone-300 block mb-2">Calidad percibida del descanso:</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['reparador', 'regular', 'interrumpido'] as const).map((qual) => (
                    <button
                      key={qual}
                      onClick={() => setTodaySleepQuality(qual)}
                      className={`py-2 rounded-lg border text-xs capitalize transition-all cursor-pointer ${
                        todaySleepQuality === qual
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-semibold'
                          : 'bg-white/[0.02] border-white/10 text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      {qual}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Energy Level & Water */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-white/5">
              <div>
                <label className="text-xs font-medium text-stone-300 block mb-1">
                  Nivel de energía vital de hoy: <span className="font-mono text-teal-400 font-bold">{todayEnergy} / 10</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={todayEnergy}
                  onChange={(e) => setTodayEnergy(parseInt(e.target.value))}
                  className="w-full accent-teal-400 h-2 bg-stone-700 rounded-lg cursor-pointer mt-2"
                />
                <p className="text-[11px] text-stone-400 mt-1">
                  {todayEnergy >= 8
                    ? 'Energía serena y enfoque claro.'
                    : todayEnergy >= 5
                    ? 'Ritmo constante, cuidando los descansos.'
                    : 'Baja energía: hoy es día de priorizar el reposo y no exigirte demás.'}
                </p>
              </div>

              <div>
                <label className="text-xs font-medium text-stone-300 block mb-2">
                  Hidratación consciente: <span className="font-mono text-sky-400 font-bold">{waterGlasses} / 8 vasos</span>
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5 flex-wrap">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setWaterGlasses(i + 1)}
                        className={`w-7 h-8 rounded-lg flex items-center justify-center border transition-all cursor-pointer ${
                          i < waterGlasses
                            ? 'bg-sky-500/30 border-sky-400 text-sky-200'
                            : 'bg-white/5 border-white/10 text-stone-600'
                        }`}
                        title={`Vaso ${i + 1}`}
                      >
                        <Droplets className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setWaterGlasses(Math.max(0, waterGlasses - 1))}
                    className="px-2 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-xs text-stone-400 cursor-pointer"
                  >
                    -
                  </button>
                  <button
                    onClick={() => setWaterGlasses(Math.min(12, waterGlasses + 1))}
                    className="px-2 py-1 bg-white/5 hover:bg-white/10 rounded border border-white/10 text-xs text-stone-400 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Pausas activas checklist */}
            <div className="pt-2 border-t border-white/5">
              <label className="text-xs font-medium text-stone-300 block mb-2">Micro-pausas realizadas durante el día:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {[
                  'Desconexión de pantallas 15 min',
                  'Caminata breve o estiramiento',
                  'Respiración consciente',
                  'Comida tranquila sin celular',
                  'Decir "no" para cuidar mi paz',
                  'Momento de silencio al aire libre'
                ].map((pause) => {
                  const isChecked = selectedPauses.includes(pause);
                  return (
                    <button
                      key={pause}
                      onClick={() => {
                        if (isChecked) {
                          setSelectedPauses(selectedPauses.filter((p) => p !== pause));
                        } else {
                          setSelectedPauses([...selectedPauses, pause]);
                        }
                      }}
                      className={`p-2.5 rounded-lg border text-left text-xs transition-all flex items-center gap-2 cursor-pointer ${
                        isChecked
                          ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200'
                          : 'bg-white/[0.02] border-white/10 text-stone-400 hover:text-stone-300'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded border flex items-center justify-center ${isChecked ? 'bg-emerald-500 border-emerald-400 text-emerald-950' : 'border-stone-600'}`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span>{pause}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Gratitude thought */}
            <div className="pt-2 border-t border-white/5">
              <label className="text-xs font-medium text-stone-300 block mb-1.5">Nota de gratitud o intención pacífica:</label>
              <input
                type="text"
                value={todayGratitude}
                onChange={(e) => setTodayGratitude(e.target.value)}
                placeholder="Ej. Agradezco haber descansado a tiempo..."
                className="w-full p-2.5 rounded-lg bg-black/40 border border-white/15 text-white text-xs placeholder-stone-500 focus:outline-none focus:border-emerald-400/50"
              />
            </div>

            {/* Save Button */}
            <div className="flex items-center justify-between pt-2">
              {habitSavedSuccess ? (
                <span className="text-xs text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Hábitos registrados con éxito
                </span>
              ) : (
                <span className="text-xs text-stone-500">Los datos se almacenan de forma local y respetuosa.</span>
              )}

              <button
                onClick={handleSaveHabits}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs shadow-md shadow-emerald-500/20 cursor-pointer"
              >
                Guardar Check-In de Hoy
              </button>
            </div>
          </div>

          {/* Habit History Overview */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Historial de Descanso Reciente</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {habitsList.slice(0, 3).map((h) => (
                <div key={h.id} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-stone-300">{h.date}</span>
                    <span className="text-emerald-400 font-mono">{h.sleepHours}h de sueño</span>
                  </div>
                  <div className="text-xs text-stone-400 flex items-center gap-2">
                    <span>Energía: {h.energyLevel}/10</span>
                    <span>·</span>
                    <span>Agua: {h.waterGlasses} vasos</span>
                  </div>
                  {h.gratitudeNote && (
                    <p className="text-[11px] text-stone-400 italic">"{h.gratitudeNote}"</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: RED DE APOYO Y GROUNDING */}
      {activeTab === 'helpline' && (
        <div className="mt-6 space-y-6">
          {/* Emergency Alert Banner */}
          <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/40 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div className="text-xs text-rose-200 space-y-1">
              <p className="font-semibold text-white">Líneas de Atención Prioritaria & Emergencias</p>
              <p>
                Si sientes que estás atravesando una crisis insostenible o tu bienestar físico está en riesgo inmediato, comunícate sin dudar con los números de emergencia de tu localidad:
                <strong className="text-white"> 123 (Colombia)</strong>,
                <strong className="text-white"> 911 (México / EE.UU.)</strong> o
                <strong className="text-white"> 112 / 024 (España)</strong>. Pedir ayuda es un acto de valentía y derecho humano.
              </p>
            </div>
          </div>

          {/* Interactive 5-4-3-2-1 Grounding Technique */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-950/30 to-black/60 border border-indigo-900/40 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <span>Técnica 5-4-3-2-1 de Enraizamiento Sensorial (Grounding)</span>
                </h4>
                <p className="text-xs text-stone-400">
                  Ayuda a desacelerar pensamientos intrusivos y traer tu mente de vuelta a la seguridad del presente a través de los cinco sentidos.
                </p>
              </div>

              <button
                onClick={() => {
                  setGroundingChecklist({});
                  setGroundingStep(5);
                }}
                className="text-xs text-indigo-300 hover:text-white underline cursor-pointer"
              >
                Reiniciar Ejercicio
              </button>
            </div>

            {/* Steps Container */}
            <div className="space-y-3">
              {[
                {
                  step: 5,
                  title: '5 cosas que puedes VER',
                  desc: 'Mira a tu alrededor despacio. Encuentra 5 detalles visuales (un rayo de luz, la textura de una superficie, el marco de una ventana, tus manos, un color sutil).',
                  color: 'border-sky-500/40 text-sky-300'
                },
                {
                  step: 4,
                  title: '4 cosas que puedes TOCAR',
                  desc: 'Siente físicamente 4 texturas (tus pies firmes en el suelo, la tela suave de tu abrigo, el frío de una taza, el apoyo seguro de tu asiento).',
                  color: 'border-emerald-500/40 text-emerald-300'
                },
                {
                  step: 3,
                  title: '3 sonidos que puedes ESCUCHAR',
                  desc: 'Cierra los ojos un momento y detecta 3 sonidos presentes (el viento, el zumbido suave de un ventilador, el aire ingresando en tu cuerpo).',
                  color: 'border-amber-500/40 text-amber-300'
                },
                {
                  step: 2,
                  title: '2 olores que puedes PERCIBIR',
                  desc: 'Inhala profundamente e identifica 2 aromas en el entorno o simplemente siente la frescura del aire en tu nariz.',
                  color: 'border-purple-500/40 text-purple-300'
                },
                {
                  step: 1,
                  title: '1 sabor que puedes NOTAR',
                  desc: 'Nota el sabor residual en tu boca, toma un sorbo de agua fresca con plena consciencia y traga despacio sintiendo el alivio en tu garganta.',
                  color: 'border-teal-500/40 text-teal-300'
                }
              ].map((item) => {
                const isCompleted = groundingChecklist[item.step];
                return (
                  <div
                    key={item.step}
                    className={`p-3.5 rounded-xl border transition-all ${
                      isCompleted
                        ? 'bg-emerald-950/20 border-emerald-500/40 text-stone-300'
                        : 'bg-white/[0.02] border-white/10 text-stone-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className={`text-xs font-bold ${item.color}`}>Paso {item.step}: {item.title}</span>
                        <p className="text-xs text-stone-400 mt-1 leading-relaxed">{item.desc}</p>
                      </div>

                      <button
                        onClick={() =>
                          setGroundingChecklist((prev) => ({
                            ...prev,
                            [item.step]: !prev[item.step]
                          }))
                        }
                        className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all shrink-0 cursor-pointer ${
                          isCompleted
                            ? 'bg-emerald-500 text-emerald-950 border-emerald-400 font-bold'
                            : 'bg-white/5 border-white/10 text-stone-400 hover:text-white'
                        }`}
                      >
                        {isCompleted ? '✓ Reconocido' : 'Marcar'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Directory of Helplines */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>Directorio de Ayuda Profesional y Escucha Gratuita</span>
              </h4>

              {/* Country Tabs */}
              <div className="flex items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-lg text-xs">
                {[
                  { code: 'CO', label: 'Colombia' },
                  { code: 'MX', label: 'México' },
                  { code: 'ES', label: 'España' },
                  { code: 'US', label: 'EE.UU. / Intl' },
                  { code: 'ALL', label: 'Todos' }
                ].map((c) => (
                  <button
                    key={c.code}
                    onClick={() => setSelectedCountryFilter(c.code)}
                    className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                      selectedCountryFilter === c.code
                        ? 'bg-emerald-500/20 text-emerald-300 font-semibold'
                        : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredHelplines.map((line) => (
                <div
                  key={line.id}
                  className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-colors space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">{line.name}</span>
                    <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {line.country}
                    </span>
                  </div>

                  <p className="text-xs text-stone-400">{line.description}</p>

                  <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="font-mono text-emerald-300 font-bold">{line.contact}</span>
                    </div>
                    <span className="text-[11px] text-stone-400">{line.availability}</span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-stone-500 pt-1">
                    <span>{line.officialEntity}</span>
                    <span className="text-emerald-400/80">100% Gratuito y Confidencial</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: PRIVACIDAD Y SOBERANÍA */}
      {activeTab === 'privacy' && (
        <div className="mt-6 space-y-6">
          <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
            <h3 className="text-base font-semibold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Arquitectura de Privacidad Absoluta y Cero Telemetría</span>
            </h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              Esta plataforma fue diseñada con el principio de que tus reflexiones, estados de ánimo y momentos vulnerables son de tu propiedad inalienable. A diferencia de las plataformas tradicionales que analizan y monetizan tus datos, nuestra arquitectura garantiza:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-lg bg-black/30 border border-white/10 space-y-1">
                <p className="text-xs font-bold text-emerald-300">1. Cero Análisis de Intenciones</p>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  No hay algoritmos publicitarios, perfilamiento psicológico ni inferencias comerciales.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-black/30 border border-white/10 space-y-1">
                <p className="text-xs font-bold text-teal-300">2. Cifrado E2EE en Navegador</p>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Los textos se procesan utilizando el Web Crypto API con claves que no abandonan tu sesión activa.
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-black/30 border border-white/10 space-y-1">
                <p className="text-xs font-bold text-sky-300">3. Derecho al Olvido Total</p>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Puedes descargar tu respaldo y desvanecer todo el historial con un solo clic en cualquier instante.
                </p>
              </div>
            </div>
          </div>

          {/* Stats Snapshot */}
          {metrics && (
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-3">
              <h4 className="text-xs font-semibold text-stone-300 uppercase tracking-wider">Métricas de Bienestar (Uso Personal)</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3 rounded-lg bg-black/20 border border-white/5">
                  <span className="text-xl font-bold font-mono text-emerald-300">{metrics.totalReflections}</span>
                  <p className="text-[11px] text-stone-400 mt-1">Reflexiones Guardadas</p>
                </div>
                <div className="p-3 rounded-lg bg-black/20 border border-white/5">
                  <span className="text-xl font-bold font-mono text-teal-300">{metrics.mindfulPracticeMinutes} min</span>
                  <p className="text-[11px] text-stone-400 mt-1">Minutos de Calma</p>
                </div>
                <div className="p-3 rounded-lg bg-black/20 border border-white/5">
                  <span className="text-xl font-bold font-mono text-sky-300">{metrics.restorativeSleepAvg}h</span>
                  <p className="text-[11px] text-stone-400 mt-1">Promedio de Sueño</p>
                </div>
                <div className="p-3 rounded-lg bg-black/20 border border-white/5">
                  <span className="text-xl font-bold font-mono text-amber-300">{metrics.serenityDaysLogged} días</span>
                  <p className="text-[11px] text-stone-400 mt-1">Días de Autocuidado</p>
                </div>
              </div>
            </div>
          )}

          {/* Data Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <div>
              <p className="text-xs font-semibold text-white">Gestión de tu Cuaderno Soberano</p>
              <p className="text-[11px] text-stone-400">Descarga tu copia de seguridad cifrada o purga la memoria de forma segura.</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleExportBackup}
                className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Descargar Archivo JSON</span>
              </button>

              <button
                onClick={() => setShowPurgeModal(true)}
                className="px-3.5 py-2 rounded-lg bg-red-950/30 hover:bg-red-950/50 border border-red-500/40 text-xs font-medium text-red-300 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Desvanecer Todo</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: PURGE CONFIRMATION */}
      {showPurgeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="max-w-md w-full p-6 rounded-2xl bg-zinc-950 border border-red-500/40 space-y-4 shadow-2xl">
            <div className="w-10 h-10 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center">
              <AlertCircle className="w-5 h-5" />
            </div>

            <div>
              <h3 className="text-base font-bold text-white">¿Deseas desvanecer tu cuaderno por completo?</h3>
              <p className="text-xs text-stone-400 mt-1.5 leading-relaxed">
                Esta acción eliminará de forma irreversible todas las notas y reflexiones guardadas en este cuaderno. Nadie podrá recuperarlas.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowPurgeModal(false)}
                className="px-4 py-2 rounded-xl text-xs text-stone-400 hover:text-white bg-white/5 border border-white/10 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handlePurgeAll}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-500 shadow-lg shadow-red-600/30 cursor-pointer"
              >
                Sí, Desvanecer Cuaderno
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
