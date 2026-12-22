import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sliders, Waves, Shield, Activity, Sparkles, Volume2, 
  VolumeX, RefreshCw, Zap, CheckCircle2, AlertTriangle, 
  Eye, EyeOff, Radio, Cpu, Layers, ArrowDownUp,
  Bookmark, BookmarkPlus, BookmarkCheck, Trash2,
  Compass, Building2, Laptop, ShieldAlert, TrendingUp, 
  Moon, Smartphone, Check, Plus, X, Share2, Copy, HardDrive, Database
} from 'lucide-react';

export type EnvironmentType = 
  | 'OFICINA_RUIDOSA'
  | 'DEEP_WORK'
  | 'ZONA_HOSTIL'
  | 'TRADING_TIEMPO_REAL'
  | 'DESCANSO_NOCTURNO'
  | 'MOVIL_TRANSITO'
  | 'CUSTOM';

export interface CognitiveFilterPreset {
  id: string;
  name: string;
  environment: EnvironmentType;
  environmentLabel: string;
  threshold: number; // 0 to 100%
  notchFilter: boolean; // 50/60Hz notch
  mirrorMode: boolean; // Zero-retention mirror
  soundSimulation: boolean; // Harmonic tone
  activeBand: 'ALL' | 'GAMMA' | 'BETA' | 'ALPHA' | 'THETA';
  description: string;
  isSystemDefault?: boolean;
  createdAt: string;
}

export interface CognitiveToastState {
  id: string;
  type: 'LOADED' | 'SAVED' | 'ENVIRONMENT_SWITCHED' | 'RESET' | 'DELETED';
  title: string;
  presetName: string;
  environmentType: EnvironmentType;
  environmentLabel: string;
  threshold: number;
  attenuationDb: string;
  notchFilter: boolean;
  mirrorMode: boolean;
  message: string;
  timestamp: number;
}

interface CognitiveFrequencySliderProps {
  initialThreshold?: number; // 0 to 100%
  onThresholdChange?: (threshold: number) => void;
  compact?: boolean;
}

// Preset factory defaults tailored to real-world environments
const SYSTEM_DEFAULT_PRESETS: CognitiveFilterPreset[] = [
  {
    id: 'preset-deep-work',
    name: 'Deep Work Alpha',
    environment: 'DEEP_WORK',
    environmentLabel: 'Enfoque Profundo',
    threshold: 85.0,
    notchFilter: true,
    mirrorMode: true,
    soundSimulation: false,
    activeBand: 'ALPHA',
    description: 'Supresión profunda de distracciones periféricas y blindaje de hiperfoco en ondas Alpha (8-12 Hz).',
    isSystemDefault: true,
    createdAt: '2026-01-01'
  },
  {
    id: 'preset-oficina',
    name: 'Oficina & Coworking',
    environment: 'OFICINA_RUIDOSA',
    environmentLabel: 'Oficina Ruidosa',
    threshold: 72.0,
    notchFilter: true,
    mirrorMode: true,
    soundSimulation: false,
    activeBand: 'BETA',
    description: 'Filtra conversaciones cruzadas, picos acústicos repentinos y zumbidos de hardware a 50/60Hz.',
    isSystemDefault: true,
    createdAt: '2026-01-01'
  },
  {
    id: 'preset-zona-hostil',
    name: 'Zona Hostil Zero-Trust',
    environment: 'ZONA_HOSTIL',
    environmentLabel: 'Zona Hostil',
    threshold: 95.0,
    notchFilter: true,
    mirrorMode: true,
    soundSimulation: false,
    activeBand: 'ALL',
    description: 'Aislamiento cognitivo extremo (-51.3 dB) con purga en memoria RAM instantánea y cero persistencia.',
    isSystemDefault: true,
    createdAt: '2026-01-01'
  },
  {
    id: 'preset-trading',
    name: 'Trading & Arbitraje',
    environment: 'TRADING_TIEMPO_REAL',
    environmentLabel: 'Trading Tiempo Real',
    threshold: 42.0,
    notchFilter: false,
    mirrorMode: true,
    soundSimulation: false,
    activeBand: 'GAMMA',
    description: 'Baja latencia perceptiva. Preserva el 85% del ancho de banda informativo para captar micro-señales.',
    isSystemDefault: true,
    createdAt: '2026-01-01'
  },
  {
    id: 'preset-descanso',
    name: 'Restauración 432 Hz',
    environment: 'DESCANSO_NOCTURNO',
    environmentLabel: 'Descanso Nocturno',
    threshold: 62.0,
    notchFilter: true,
    mirrorMode: true,
    soundSimulation: true,
    activeBand: 'THETA',
    description: 'Atenuación suave con tono armónico binaural calmante para regeneración mental y descompresión.',
    isSystemDefault: true,
    createdAt: '2026-01-01'
  },
  {
    id: 'preset-movil',
    name: 'Móvil & Tránsito Urbano',
    environment: 'MOVIL_TRANSITO',
    environmentLabel: 'Móvil / En Tránsito',
    threshold: 68.0,
    notchFilter: true,
    mirrorMode: true,
    soundSimulation: false,
    activeBand: 'ALL',
    description: 'Compensa el ruido ambiental cambiante en transporte público, aeropuertos o cafeterías.',
    isSystemDefault: true,
    createdAt: '2026-01-01'
  }
];

const ENVIRONMENT_CONFIG: Record<EnvironmentType, { label: string; icon: React.ReactNode; color: string; bg: string; border: string }> = {
  DEEP_WORK: {
    label: 'Deep Work',
    icon: <Laptop className="w-3.5 h-3.5" />,
    color: 'text-purple-400',
    bg: 'bg-purple-950/40',
    border: 'border-purple-500/30'
  },
  OFICINA_RUIDOSA: {
    label: 'Oficina Ruidosa',
    icon: <Building2 className="w-3.5 h-3.5" />,
    color: 'text-amber-400',
    bg: 'bg-amber-950/40',
    border: 'border-amber-500/30'
  },
  ZONA_HOSTIL: {
    label: 'Zona Hostil',
    icon: <ShieldAlert className="w-3.5 h-3.5" />,
    color: 'text-rose-400',
    bg: 'bg-rose-950/40',
    border: 'border-rose-500/30'
  },
  TRADING_TIEMPO_REAL: {
    label: 'Trading & Cripto',
    icon: <TrendingUp className="w-3.5 h-3.5" />,
    color: 'text-emerald-400',
    bg: 'bg-emerald-950/40',
    border: 'border-emerald-500/30'
  },
  DESCANSO_NOCTURNO: {
    label: 'Descanso / Noche',
    icon: <Moon className="w-3.5 h-3.5" />,
    color: 'text-indigo-400',
    bg: 'bg-indigo-950/40',
    border: 'border-indigo-500/30'
  },
  MOVIL_TRANSITO: {
    label: 'En Tránsito',
    icon: <Smartphone className="w-3.5 h-3.5" />,
    color: 'text-cyan-400',
    bg: 'bg-cyan-950/40',
    border: 'border-cyan-500/30'
  },
  CUSTOM: {
    label: 'Personalizado',
    icon: <Bookmark className="w-3.5 h-3.5" />,
    color: 'text-teal-400',
    bg: 'bg-teal-950/40',
    border: 'border-teal-500/30'
  }
};

const LOCAL_STORAGE_KEY = 'cognitive_frequency_presets_v2';

export const CognitiveFrequencySlider: React.FC<CognitiveFrequencySliderProps> = ({
  initialThreshold = 68,
  onThresholdChange,
  compact = false
}) => {
  // Main granular slider state (0 to 100%)
  const [threshold, setThreshold] = useState<number>(initialThreshold);
  const [notchFilter, setNotchFilter] = useState<boolean>(true); // 50/60Hz notch
  const [mirrorMode, setMirrorMode] = useState<boolean>(true); // Zero retention
  const [soundSimulation, setSoundSimulation] = useState<boolean>(false);
  const [activeBand, setActiveBand] = useState<'ALL' | 'GAMMA' | 'BETA' | 'ALPHA' | 'THETA'>('ALL');

  // Preset & Environment Management states
  const [presets, setPresets] = useState<CognitiveFilterPreset[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Could not read presets from localStorage', e);
    }
    return SYSTEM_DEFAULT_PRESETS;
  });

  const [activePresetId, setActivePresetId] = useState<string | null>('preset-movil');
  const [selectedEnvFilter, setSelectedEnvFilter] = useState<EnvironmentType | 'ALL'>('ALL');
  const [currentEnvironment, setCurrentEnvironment] = useState<EnvironmentType>('MOVIL_TRANSITO');

  // Modal / Form state for saving new custom presets
  const [isCreatingPreset, setIsCreatingPreset] = useState<boolean>(false);
  const [newPresetName, setNewPresetName] = useState<string>('');
  const [newPresetEnv, setNewPresetEnv] = useState<EnvironmentType>('CUSTOM');
  const [newPresetDesc, setNewPresetDesc] = useState<string>('');

  // Dedicated Toast Notification State
  const [activeToast, setActiveToast] = useState<CognitiveToastState | null>(null);
  const toastTimeoutRef = useRef<number | null>(null);

  const triggerToast = (toastData: Omit<CognitiveToastState, 'id' | 'timestamp'>) => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    const newToast: CognitiveToastState = {
      ...toastData,
      id: `toast-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: Date.now()
    };
    setActiveToast(newToast);

    toastTimeoutRef.current = window.setTimeout(() => {
      setActiveToast(null);
    }, 4500);
  };

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  // Canvas ref for real-time waveform visualization
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Save presets whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(presets));
    } catch (e) {
      console.warn('Could not persist presets to localStorage', e);
    }
  }, [presets]);

  // Audio preview harmonic beep
  const playHarmonicBeep = (freq: number, type: OscillatorType = 'sine', duration = 0.25) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration + 0.05);
    } catch (e) {
      // Audio not permitted or user hasn't interacted
    }
  };

  // Notify parent on slider change
  const handleSliderChange = (newVal: number) => {
    setThreshold(newVal);
    // If threshold diverges from active preset, mark as modified/custom
    if (activePresetId) {
      const currentPreset = presets.find(p => p.id === activePresetId);
      if (currentPreset && Math.abs(currentPreset.threshold - newVal) > 1.0) {
        setActivePresetId(null);
      }
    }
    if (onThresholdChange) {
      onThresholdChange(newVal);
    }
  };

  // Apply a preset dynamically
  const handleApplyPreset = (preset: CognitiveFilterPreset) => {
    setThreshold(preset.threshold);
    setNotchFilter(preset.notchFilter);
    setMirrorMode(preset.mirrorMode);
    setSoundSimulation(preset.soundSimulation);
    setActiveBand(preset.activeBand);
    setActivePresetId(preset.id);
    setCurrentEnvironment(preset.environment);

    if (onThresholdChange) {
      onThresholdChange(preset.threshold);
    }

    // Audio feedback depending on threshold
    const freq = 396 + (preset.threshold / 100) * 240;
    playHarmonicBeep(freq, 'sine', 0.3);

    const envLabel = ENVIRONMENT_CONFIG[preset.environment]?.label || preset.environmentLabel;
    const atten = ((preset.threshold / 100) * 54).toFixed(1);

    triggerToast({
      type: 'LOADED',
      title: 'Preset Cargado y Activo',
      presetName: preset.name,
      environmentType: preset.environment,
      environmentLabel: envLabel,
      threshold: preset.threshold,
      attenuationDb: atten,
      notchFilter: preset.notchFilter,
      mirrorMode: preset.mirrorMode,
      message: `Configuración "${preset.name}" aplicada. Umbral modulado a ${preset.threshold.toFixed(1)}% (-${atten} dB) en tiempo real.`
    });
  };

  // Switch environment dynamically (auto-select best matching preset)
  const handleSelectEnvironmentDynamically = (env: EnvironmentType) => {
    setCurrentEnvironment(env);
    // Find preset that matches this environment
    const matching = presets.find(p => p.environment === env);
    if (matching) {
      handleApplyPreset(matching);
    } else {
      // If no preset matches, set typical baseline
      const defaultThresholdMap: Record<EnvironmentType, number> = {
        DEEP_WORK: 85,
        OFICINA_RUIDOSA: 72,
        ZONA_HOSTIL: 95,
        TRADING_TIEMPO_REAL: 42,
        DESCANSO_NOCTURNO: 62,
        MOVIL_TRANSITO: 68,
        CUSTOM: 70
      };
      const newThresh = defaultThresholdMap[env] ?? 70;
      setThreshold(newThresh);
      if (onThresholdChange) onThresholdChange(newThresh);
      playHarmonicBeep(528, 'sine', 0.25);
      const envLabel = ENVIRONMENT_CONFIG[env]?.label || 'Entorno Dinámico';
      const atten = ((newThresh / 100) * 54).toFixed(1);

      triggerToast({
        type: 'ENVIRONMENT_SWITCHED',
        title: 'Entorno Adaptado Dinámicamente',
        presetName: `Perfil ${envLabel}`,
        environmentType: env,
        environmentLabel: envLabel,
        threshold: newThresh,
        attenuationDb: atten,
        notchFilter: notchFilter,
        mirrorMode: mirrorMode,
        message: `Filtro adaptado dinámicamente al contexto de ${envLabel}. Umbral: ${newThresh}% (-${atten} dB).`
      });
    }
  };

  // Save current settings as new custom preset
  const handleSaveCurrentAsPreset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPresetName.trim()) return;

    const envLabel = ENVIRONMENT_CONFIG[newPresetEnv]?.label || 'Personalizado';
    const atten = ((threshold / 100) * 54).toFixed(1);

    const newPreset: CognitiveFilterPreset = {
      id: `custom-preset-${Date.now()}`,
      name: newPresetName.trim(),
      environment: newPresetEnv,
      environmentLabel: envLabel,
      threshold: parseFloat(threshold.toFixed(1)),
      notchFilter,
      mirrorMode,
      soundSimulation,
      activeBand,
      description: newPresetDesc.trim() || `Configuración calibrada a ${threshold.toFixed(1)}% para ${envLabel}.`,
      isSystemDefault: false,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setPresets(prev => [newPreset, ...prev]);
    setActivePresetId(newPreset.id);
    setCurrentEnvironment(newPresetEnv);
    setIsCreatingPreset(false);
    setNewPresetName('');
    setNewPresetDesc('');

    playHarmonicBeep(639, 'triangle', 0.35);

    triggerToast({
      type: 'SAVED',
      title: 'Preset Guardado en Memoria',
      presetName: newPreset.name,
      environmentType: newPresetEnv,
      environmentLabel: envLabel,
      threshold: newPreset.threshold,
      attenuationDb: atten,
      notchFilter,
      mirrorMode,
      message: `¡Preset "${newPreset.name}" persistido en memoria soberana y activado en tiempo real!`
    });
  };

  // Delete a custom preset
  const handleDeletePreset = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const deletedPreset = presets.find(p => p.id === id);
    setPresets(prev => prev.filter(p => p.id !== id));
    if (activePresetId === id) {
      setActivePresetId(null);
    }
    playHarmonicBeep(320, 'sine', 0.2);
    if (deletedPreset) {
      triggerToast({
        type: 'DELETED',
        title: 'Preset Eliminado',
        presetName: deletedPreset.name,
        environmentType: deletedPreset.environment,
        environmentLabel: ENVIRONMENT_CONFIG[deletedPreset.environment]?.label || 'Personalizado',
        threshold: deletedPreset.threshold,
        attenuationDb: ((deletedPreset.threshold / 100) * 54).toFixed(1),
        notchFilter: deletedPreset.notchFilter,
        mirrorMode: deletedPreset.mirrorMode,
        message: `El preset "${deletedPreset.name}" ha sido purgado de la memoria local.`
      });
    }
  };

  // Restore factory default presets
  const handleResetToFactoryPresets = () => {
    setPresets(SYSTEM_DEFAULT_PRESETS);
    const def = SYSTEM_DEFAULT_PRESETS[0];
    handleApplyPreset(def);
    playHarmonicBeep(432, 'sine', 0.4);
    triggerToast({
      type: 'RESET',
      title: 'Presets de Fábrica Restaurados',
      presetName: def.name,
      environmentType: def.environment,
      environmentLabel: ENVIRONMENT_CONFIG[def.environment]?.label || def.environmentLabel,
      threshold: def.threshold,
      attenuationDb: ((def.threshold / 100) * 54).toFixed(1),
      notchFilter: def.notchFilter,
      mirrorMode: def.mirrorMode,
      message: 'Colección de presets restaurada a los estándares arquitectónicos del sistema.'
    });
  };

  // Audio preview (tone modulated by threshold)
  useEffect(() => {
    if (!soundSimulation) {
      if (gainNodeRef.current && audioContextRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(0, audioContextRef.current.currentTime, 0.1);
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!audioContextRef.current && AudioCtx) {
        audioContextRef.current = new AudioCtx();
      }

      if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
      }

      if (audioContextRef.current && !oscillatorRef.current) {
        const ctx = audioContextRef.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // 432 Hz base modulated by threshold
        osc.type = 'sine';
        osc.frequency.setValueAtTime(432, ctx.currentTime);
        gain.gain.setValueAtTime(0.015, ctx.currentTime);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        oscillatorRef.current = osc;
        gainNodeRef.current = gain;
      } else if (oscillatorRef.current && audioContextRef.current && gainNodeRef.current) {
        const freq = 396 + (threshold / 100) * 132;
        oscillatorRef.current.frequency.setTargetAtTime(freq, audioContextRef.current.currentTime, 0.05);
        gainNodeRef.current.gain.setTargetAtTime(0.015, audioContextRef.current.currentTime, 0.05);
      }
    } catch (e) {
      console.warn("Web Audio preview not supported", e);
    }

    return () => {
      if (oscillatorRef.current) {
        try {
          oscillatorRef.current.stop();
          oscillatorRef.current.disconnect();
        } catch (e) {}
        oscillatorRef.current = null;
      }
    };
  }, [soundSimulation, threshold]);

  // Real-time canvas animation showing raw cognitive noise vs. filtered harmonic wave
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let phase = 0;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      // Background grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x < width; x += 30) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += 20) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Horizontal threshold limit line
      const thresholdY = height - (threshold / 100) * (height - 24) - 12;
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.6)';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, thresholdY);
      ctx.lineTo(width, thresholdY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Threshold text label
      ctx.fillStyle = 'rgba(244, 63, 94, 0.8)';
      ctx.font = '10px monospace';
      ctx.fillText(`UMBRAL COGNITIVO: ${threshold.toFixed(1)}%`, 10, thresholdY - 4 > 12 ? thresholdY - 4 : 14);

      // 1. Raw Cognitive Noise Wave (faded red/gray jitter)
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let x = 0; x < width; x++) {
        const rawNoise = (Math.sin(x * 0.08 + phase * 3) * 12) +
                         (Math.sin(x * 0.25 + phase * 7) * 9) +
                         ((Math.random() - 0.5) * 10);
        const y = height * 0.45 + rawNoise;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // 2. Filtered Harmonized Signal Wave (Bright Cyan / Emerald)
      const filterEfficiency = threshold / 100;
      const cleanNoiseFactor = Math.max(0.05, 1 - filterEfficiency);

      ctx.strokeStyle = threshold > 75 
        ? '#10b981' // emerald
        : threshold > 45 
        ? '#06b6d4' // cyan
        : '#38bdf8'; // sky
      ctx.lineWidth = 2.2;
      ctx.shadowColor = 'rgba(6, 182, 212, 0.4)';
      ctx.shadowBlur = 8;
      ctx.beginPath();

      const centerY = height * 0.58;
      for (let x = 0; x < width; x++) {
        const fundamental = Math.sin(x * 0.04 + phase * 1.5) * 18;
        const residualNoise = ((Math.sin(x * 0.22 + phase * 4) * 6) + ((Math.random() - 0.5) * 6)) * cleanNoiseFactor;
        
        const y = centerY + fundamental + residualNoise;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      phase += 0.035;
      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [threshold]);

  // Decibel calculations based on threshold
  const attenuationDb = ((threshold / 100) * 54).toFixed(1); // 0 to -54 dB
  const snrRatio = (12 + (threshold / 100) * 28).toFixed(1); // +12 to +40 dB
  const preservedBandwidth = (100 - (threshold * 0.35)).toFixed(1); // % bandwidth

  // Filtered list of presets based on environment tab
  const filteredPresets = useMemo(() => {
    if (selectedEnvFilter === 'ALL') return presets;
    return presets.filter(p => p.environment === selectedEnvFilter);
  }, [presets, selectedEnvFilter]);

  const activePreset = useMemo(() => {
    return presets.find(p => p.id === activePresetId) || null;
  }, [presets, activePresetId]);

  return (
    <div 
      id="filtro-frecuencia-cognitiva-container" 
      className={`w-full rounded-2xl bg-slate-900/95 border border-cyan-500/30 p-4 md:p-6 shadow-2xl text-slate-100 font-sans backdrop-blur-md transition-all ${
        compact ? 'max-w-xl' : 'max-w-full'
      }`}
    >
      {/* Header with status pill & badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base md:text-lg font-bold text-white tracking-tight">
                Filtro de Frecuencia Cognitiva
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 flex items-center gap-1 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                EN TIEMPO REAL
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold flex items-center gap-1 font-mono border ${ENVIRONMENT_CONFIG[currentEnvironment]?.border} ${ENVIRONMENT_CONFIG[currentEnvironment]?.bg} ${ENVIRONMENT_CONFIG[currentEnvironment]?.color}`}>
                {ENVIRONMENT_CONFIG[currentEnvironment]?.icon}
                {ENVIRONMENT_CONFIG[currentEnvironment]?.label}
              </span>
              {activePreset && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold flex items-center gap-1 font-mono border transition-all ${
                  activeToast && (activeToast.presetName === activePreset.name || activeToast.type === 'SAVED')
                    ? 'border-cyan-400 bg-cyan-500/25 text-cyan-200 shadow-[0_0_12px_rgba(6,182,212,0.5)] ring-1 ring-cyan-400'
                    : 'border-slate-700 bg-slate-800/80 text-slate-300'
                }`}>
                  <BookmarkCheck className="w-3 h-3 text-cyan-400" />
                  <span className="truncate max-w-[130px]">{activePreset.name}</span>
                </span>
              )}
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Control soberano para modular el umbral de ruido mental, guardar presets personalizados y adaptar el filtrado dinámicamente según el entorno.
            </p>
          </div>
        </div>

        {/* Current Threshold Value Display & Audio Toggle */}
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <div className="px-3.5 py-1.5 rounded-xl bg-slate-850 border border-slate-700 flex items-center gap-2 font-mono">
            <span className="text-xs text-slate-400">Umbral:</span>
            <span className="text-lg font-black text-cyan-400">
              {threshold.toFixed(1)}%
            </span>
            <span className="text-[10px] text-slate-400 font-normal">(-{attenuationDb} dB)</span>
          </div>

          <button
            id="toggle-sound-simulation-btn"
            onClick={() => setSoundSimulation(!soundSimulation)}
            title={soundSimulation ? "Desactivar tono de referencia 432 Hz" : "Escuchar tono armónico de referencia (432 Hz)"}
            className={`p-2 rounded-xl border text-xs transition-all cursor-pointer flex items-center gap-1 ${
              soundSimulation
                ? 'bg-cyan-600 border-cyan-400 text-white shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                : 'bg-slate-800 hover:bg-slate-750 border-slate-700 text-slate-300'
            }`}
          >
            {soundSimulation ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Visual Toast Notification for Preset Load & Save Events */}
      <AnimatePresence>
        {activeToast && (
          <motion.div
            id="filtro-preset-active-toast"
            key={activeToast.id}
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className="mt-3 relative overflow-hidden rounded-xl border border-cyan-400/60 bg-slate-950/95 p-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.85),0_0_25px_rgba(6,182,212,0.22)] backdrop-blur-xl ring-1 ring-cyan-500/25"
          >
            {/* Top row with status badge, title and close button */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                  activeToast.type === 'LOADED' 
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.35)]' 
                    : activeToast.type === 'SAVED'
                    ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.35)]'
                    : 'bg-amber-500/15 border-amber-500/40 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.35)]'
                }`}>
                  {activeToast.type === 'LOADED' ? (
                    <CheckCircle2 className="w-5 h-5 animate-pulse" />
                  ) : activeToast.type === 'SAVED' ? (
                    <BookmarkCheck className="w-5 h-5 animate-pulse" />
                  ) : activeToast.type === 'ENVIRONMENT_SWITCHED' ? (
                    <Zap className="w-5 h-5 animate-pulse" />
                  ) : (
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs md:text-sm font-bold text-white tracking-tight">
                      {activeToast.title}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1 shadow-[0_0_8px_rgba(16,185,129,0.25)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      ACTIVO
                    </span>
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5 font-normal">
                    {activeToast.message}
                  </div>
                </div>
              </div>

              <button 
                id="close-preset-toast-btn"
                onClick={() => setActiveToast(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                title="Cerrar notificación"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Middle row: Quantitative specs chip bar */}
            <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] font-mono">
              <span className="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-750 text-slate-200 flex items-center gap-1.5">
                <BookmarkCheck className="w-3 h-3 text-cyan-400" />
                Preset: <strong className="text-white font-bold">{activeToast.presetName}</strong>
              </span>
              <span className={`px-2 py-0.5 rounded-md border flex items-center gap-1 ${ENVIRONMENT_CONFIG[activeToast.environmentType]?.border || 'border-cyan-500/30'} ${ENVIRONMENT_CONFIG[activeToast.environmentType]?.bg || 'bg-cyan-950/40'} ${ENVIRONMENT_CONFIG[activeToast.environmentType]?.color || 'text-cyan-300'}`}>
                {ENVIRONMENT_CONFIG[activeToast.environmentType]?.icon}
                {activeToast.environmentLabel}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-cyan-950/70 border border-cyan-500/40 text-cyan-300 font-semibold">
                Umbral: {activeToast.threshold.toFixed(1)}%
              </span>
              <span className="px-2 py-0.5 rounded-md bg-rose-950/60 border border-rose-500/40 text-rose-300 font-semibold">
                -{activeToast.attenuationDb} dB
              </span>
              <span className="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-slate-300 hidden sm:inline">
                Notch: {activeToast.notchFilter ? '50/60Hz ON' : 'OFF'}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-slate-300 hidden sm:inline">
                Espejo: {activeToast.mirrorMode ? 'Soberano' : 'Pausado'}
              </span>
            </div>

            {/* Countdown animation progress bar */}
            <motion.div 
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: 4.5, ease: "linear" }}
              className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Real-Time Waveform Visualizer */}
      <div className="mt-4 relative rounded-xl overflow-hidden bg-slate-950 border border-slate-800 p-2">
        <div className="absolute top-3 left-3 z-10 flex items-center gap-2 text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-1 rounded-md border border-slate-800 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-rose-500/70" /> Señal de Ruido Sin Filtrar
          <span className="mx-1 text-slate-600">|</span>
          <span className="w-2 h-2 rounded-full bg-cyan-400" /> Salida Armonizada (Filtrada)
        </div>

        <div className="absolute top-3 right-3 z-10 text-[10px] font-mono text-emerald-400 bg-slate-900/80 px-2 py-1 rounded-md border border-slate-800 backdrop-blur-sm flex items-center gap-2">
          {activePreset && (
            <span className="text-cyan-300 font-semibold hidden md:inline">
              Preset Activo: {activePreset.name}
            </span>
          )}
          <span>SNR: +{snrRatio} dB</span>
        </div>

        <canvas 
          ref={canvasRef} 
          width={700} 
          height={140} 
          className="w-full h-32 md:h-36 block rounded-lg"
        />
      </div>

      {/* Primary Granular Range Slider Control */}
      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-slate-300 font-semibold flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-cyan-400" />
            Ajuste Granular de Umbral de Filtrado (0.0% — 100.0%):
          </span>
          <span className="text-cyan-300 font-bold">
            {threshold < 30 ? 'Filtro Permisivo (Baja Supresión)' : threshold < 70 ? 'Filtro Equilibrado Óptimo' : 'Atenuación Ultra-Profunda'}
          </span>
        </div>

        {/* Custom Styled Slider */}
        <div className="relative flex items-center">
          <input
            id="cognitive-frequency-range-slider"
            type="range"
            min="0"
            max="100"
            step="0.5"
            value={threshold}
            onChange={(e) => handleSliderChange(parseFloat(e.target.value))}
            className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
          />
        </div>

        {/* Slider Legend Points */}
        <div className="flex justify-between text-[10px] font-mono text-slate-400 px-1">
          <span>0% (Sin Filtro / 0 dB)</span>
          <span>25% (Suave)</span>
          <span className="text-cyan-300 font-bold">50% (Equilibrio)</span>
          <span>75% (Profundo)</span>
          <span>100% (Aislamiento Máximo / -54 dB)</span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SECTION: SELECCIÓN DINÁMICA POR ENTORNO & GESTIÓN DE PRESETS PREESTABLECIDOS */}
      {/* ========================================================================= */}
      <div className="mt-6 pt-5 border-t border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                <Bookmark className="w-4 h-4 text-cyan-400" />
                Configuraciones Preestablecidas (Presets) & Entorno
              </h4>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
                {presets.length} Presets
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Guarda tus calibraciones y aplícalas al instante según el contexto ambiental o nivel de hostilidad del entorno.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              id="open-save-preset-form-btn"
              onClick={() => setIsCreatingPreset(!isCreatingPreset)}
              className="px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-[0_0_12px_rgba(6,182,212,0.3)] transition-all"
            >
              <BookmarkPlus className="w-3.5 h-3.5" />
              Guardar Configuración Actual
            </button>

            <button
              onClick={handleResetToFactoryPresets}
              title="Restablecer presets originales de fábrica"
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-400 hover:text-slate-200 border border-slate-700 text-xs cursor-pointer transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Modal / Inline Drawer for Creating a New Preset */}
        <AnimatePresence>
          {isCreatingPreset && (
            <motion.form
              id="create-preset-form"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleSaveCurrentAsPreset}
              className="mb-4 p-4 rounded-xl bg-slate-950 border border-cyan-500/40 shadow-xl space-y-3 overflow-hidden"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                  <BookmarkCheck className="w-4 h-4 text-cyan-400" />
                  Guardar Nuevo Preset con Valores Actuales
                </span>
                <button
                  type="button"
                  onClick={() => setIsCreatingPreset(false)}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Current Snapshot pill */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                <div>
                  <span className="text-slate-500 block">Umbral Actual:</span>
                  <span className="font-bold text-cyan-400">{threshold.toFixed(1)}%</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Atenuación:</span>
                  <span className="font-bold text-rose-400">-{attenuationDb} dB</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Modo Espejo:</span>
                  <span className="font-bold text-emerald-400">{mirrorMode ? 'Activo' : 'Pausado'}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Filtro Notch:</span>
                  <span className="font-bold text-amber-400">{notchFilter ? '50/60Hz ON' : 'OFF'}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Nombre del Preset: *
                  </label>
                  <input
                    id="new-preset-name-input"
                    type="text"
                    required
                    placeholder="Ej: Sesión Búnker Alpino, Trading Ultra Rápido..."
                    value={newPresetName}
                    onChange={(e) => setNewPresetName(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Entorno Asociado:
                  </label>
                  <select
                    id="new-preset-env-select"
                    value={newPresetEnv}
                    onChange={(e) => setNewPresetEnv(e.target.value as EnvironmentType)}
                    className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="DEEP_WORK">Enfoque Profundo (Deep Work)</option>
                    <option value="OFICINA_RUIDOSA">Oficina Ruidosa / Coworking</option>
                    <option value="ZONA_HOSTIL">Zona Hostil / Cero Confianza</option>
                    <option value="TRADING_TIEMPO_REAL">Trading & Mercados en Tiempo Real</option>
                    <option value="DESCANSO_NOCTURNO">Descanso Nocturno / Recuperación</option>
                    <option value="MOVIL_TRANSITO">Móvil / En Tránsito</option>
                    <option value="CUSTOM">Personalizado / Mixto</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Descripción u Objetivo (Opcional):
                </label>
                <input
                  id="new-preset-desc-input"
                  type="text"
                  placeholder="Ej: Calibrado para mitigar fatiga visual y mental durante auditorías de código."
                  value={newPresetDesc}
                  onChange={(e) => setNewPresetDesc(e.target.value)}
                  className="w-full px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsCreatingPreset(false)}
                  className="px-3 py-1.5 rounded-lg border border-slate-700 text-slate-400 hover:text-white text-xs cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  id="save-preset-submit-btn"
                  type="submit"
                  className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                >
                  <BookmarkCheck className="w-3.5 h-3.5" />
                  Guardar Preset en Memoria Soberana
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Environment Filter Tabs (Categorías de Entorno) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-3 scrollbar-thin scrollbar-thumb-slate-800">
          <span className="text-[11px] font-mono text-slate-400 mr-1 shrink-0 flex items-center gap-1">
            <Compass className="w-3 h-3 text-cyan-400" />
            Entorno:
          </span>

          <button
            onClick={() => setSelectedEnvFilter('ALL')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium shrink-0 transition-all cursor-pointer ${
              selectedEnvFilter === 'ALL'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold shadow-sm'
                : 'bg-slate-850 hover:bg-slate-800 text-slate-400 border border-slate-800'
            }`}
          >
            Todos ({presets.length})
          </button>

          {(Object.keys(ENVIRONMENT_CONFIG) as EnvironmentType[]).map((envKey) => {
            const count = presets.filter(p => p.environment === envKey).length;
            const isSelected = selectedEnvFilter === envKey;
            const isCurrentActiveEnv = currentEnvironment === envKey;
            const config = ENVIRONMENT_CONFIG[envKey];

            return (
              <button
                key={envKey}
                onClick={() => setSelectedEnvFilter(envKey)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium shrink-0 transition-all cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? `${config.bg} ${config.color} ${config.border} border font-bold shadow-sm`
                    : 'bg-slate-850 hover:bg-slate-800 text-slate-400 border border-slate-800'
                }`}
              >
                {config.icon}
                <span>{config.label}</span>
                <span className="text-[10px] opacity-70 font-mono">({count})</span>
                {isCurrentActiveEnv && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" title="Entorno actualmente activo" />
                )}
              </button>
            );
          })}
        </div>

        {/* Dynamic Environment Switcher / Quick Trigger Bar */}
        <div className="mb-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-cyan-300 flex items-center gap-1 font-semibold">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              Adaptación Dinámica Rápida:
            </span>
            <span className="text-[11px] text-slate-400 hidden sm:inline">
              Simula o aplica al instante el perfil calibrado para tu entorno actual:
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(['DEEP_WORK', 'OFICINA_RUIDOSA', 'ZONA_HOSTIL', 'TRADING_TIEMPO_REAL', 'DESCANSO_NOCTURNO'] as EnvironmentType[]).map((env) => {
              const isCurrent = currentEnvironment === env;
              const cfg = ENVIRONMENT_CONFIG[env];
              return (
                <button
                  key={env}
                  onClick={() => handleSelectEnvironmentDynamically(env)}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-mono transition-all cursor-pointer flex items-center gap-1 ${
                    isCurrent
                      ? `${cfg.bg} ${cfg.color} ${cfg.border} border font-bold ring-1 ring-cyan-400/40`
                      : 'bg-slate-800/80 hover:bg-slate-750 text-slate-300 border border-slate-700/60'
                  }`}
                  title={`Adaptar filtrado dinámicamente al entorno de ${cfg.label}`}
                >
                  {cfg.icon}
                  {cfg.label.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Presets Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {filteredPresets.map((preset) => {
            const isActive = activePresetId === preset.id || Math.abs(threshold - preset.threshold) <= 0.8;
            const envCfg = ENVIRONMENT_CONFIG[preset.environment] || ENVIRONMENT_CONFIG.CUSTOM;

            return (
              <div
                key={preset.id}
                onClick={() => handleApplyPreset(preset)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer relative group ${
                  isActive
                    ? 'bg-cyan-950/50 border-cyan-400 text-white shadow-[0_0_15px_rgba(6,182,212,0.2)] ring-1 ring-cyan-400/60'
                    : 'bg-slate-850 hover:bg-slate-800/90 border-slate-750 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-white truncate">
                        {preset.name}
                      </span>
                      {isActive && (
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-0.5">
                          <Check className="w-2.5 h-2.5" /> ACTIVO
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 mt-1">
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono flex items-center gap-1 ${envCfg.bg} ${envCfg.color} ${envCfg.border} border`}>
                        {envCfg.icon}
                        {envCfg.label}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        Banda: {preset.activeBand}
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-sm font-black font-mono text-cyan-400">
                      {preset.threshold.toFixed(0)}%
                    </div>
                    <div className="text-[9px] text-slate-400 font-mono">
                      -{((preset.threshold / 100) * 54).toFixed(0)} dB
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                  {preset.description}
                </p>

                {/* Footer specs & actions */}
                <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className={preset.mirrorMode ? 'text-emerald-400' : 'text-slate-500'}>
                      Mirror: {preset.mirrorMode ? 'ON' : 'OFF'}
                    </span>
                    <span>•</span>
                    <span className={preset.notchFilter ? 'text-cyan-400' : 'text-slate-500'}>
                      Notch: {preset.notchFilter ? '50/60Hz' : 'OFF'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    {!preset.isSystemDefault && (
                      <button
                        onClick={(e) => handleDeletePreset(preset.id, e)}
                        title="Eliminar este preset personalizado"
                        className="p-1 rounded text-slate-500 hover:text-rose-400 hover:bg-slate-800 cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}

                    <span className="text-cyan-400 font-bold group-hover:underline">
                      {isActive ? 'Aplicado' : 'Aplicar →'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredPresets.length === 0 && (
          <div className="py-6 text-center text-xs text-slate-400 bg-slate-950/40 rounded-xl border border-slate-800">
            No hay presets guardados para la categoría seleccionada.
            <button
              onClick={() => setIsCreatingPreset(true)}
              className="mt-2 block mx-auto text-cyan-400 hover:underline cursor-pointer"
            >
              + Guardar la configuración actual como preset para este entorno
            </button>
          </div>
        )}
      </div>

      {/* Frequency Bands Breakdown & Toggles */}
      <div className="mt-6 pt-5 border-t border-slate-800 grid grid-cols-1 md:grid-cols-4 gap-3">
        {/* Metric 1 */}
        <div className="p-3 rounded-xl bg-slate-850 border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Atenuación Activa:</span>
            <span className="font-mono text-cyan-400 font-bold">-{attenuationDb} dB</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-cyan-500 h-full transition-all duration-200" 
              style={{ width: `${threshold}%` }}
            />
          </div>
          <div className="text-[10px] text-slate-400 font-mono">
            Supresión de armónicos caóticos
          </div>
        </div>

        {/* Metric 2 */}
        <div className="p-3 rounded-xl bg-slate-850 border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Ancho de Banda Preservado:</span>
            <span className="font-mono text-emerald-400 font-bold">{preservedBandwidth}%</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-emerald-500 h-full transition-all duration-200" 
              style={{ width: `${preservedBandwidth}%` }}
            />
          </div>
          <div className="text-[10px] text-slate-400 font-mono">
            Flujo de ideas clave intacto
          </div>
        </div>

        {/* Metric 3 / Toggle Notch Filter */}
        <div className="p-3 rounded-xl bg-slate-850 border border-slate-800 flex items-center justify-between">
          <div className="space-y-0.5">
            <div className="text-xs font-semibold text-white flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-amber-400" />
              Filtro Notch 50/60Hz
            </div>
            <div className="text-[10px] text-slate-400">Zumbido electromagnético</div>
          </div>
          <button
            onClick={() => {
              const updated = !notchFilter;
              setNotchFilter(updated);
              playHarmonicBeep(updated ? 600 : 300, 'sine', 0.15);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              notchFilter 
                ? 'bg-amber-500/20 border border-amber-500/40 text-amber-300' 
                : 'bg-slate-800 border border-slate-700 text-slate-400'
            }`}
          >
            {notchFilter ? 'ACTIVO' : 'OFF'}
          </button>
        </div>

        {/* Metric 4 / Toggle Mirror Mode */}
        <div className="p-3 rounded-xl bg-slate-850 border border-slate-800 flex items-center justify-between">
          <div className="space-y-0.5">
            <div className="text-xs font-semibold text-white flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-cyan-400" />
              Patrón Espejo (Mirror)
            </div>
            <div className="text-[10px] text-slate-400">Cero retención de intenciones</div>
          </div>
          <button
            onClick={() => {
              const updated = !mirrorMode;
              setMirrorMode(updated);
              playHarmonicBeep(updated ? 528 : 280, 'sine', 0.15);
            }}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              mirrorMode 
                ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300' 
                : 'bg-slate-800 border border-slate-700 text-slate-400'
            }`}
          >
            {mirrorMode ? 'ACTIVO' : 'PAUSADO'}
          </button>
        </div>
      </div>

      {/* Technical Footnote */}
      <div className="mt-4 text-[11px] text-slate-400 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
        <span className="flex items-center gap-1">
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          Procesamiento de baja latencia en el Edge con persistencia soberana local (0.8 ms).
        </span>
        <span className="font-mono text-[10px] text-slate-500">
          Módulo de Presets Adaptativos v4.2 • Privacidad del Yo
        </span>
      </div>
    </div>
  );
};
