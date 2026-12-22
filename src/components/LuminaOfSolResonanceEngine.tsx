import React, { useState, useEffect, useRef } from 'react';
import {
  Waves,
  Cpu,
  ShieldCheck,
  Zap,
  Layers,
  Database,
  Lock,
  Compass,
  TrendingUp,
  Activity,
  Sparkles,
  RefreshCw,
  Scale,
  EyeOff,
  Sliders,
  Radio,
  Server,
  Key,
  Flame,
  CheckCircle2,
  AlertTriangle,
  ArrowRightLeft,
  Clock,
  Terminal,
  BarChart3,
  Binary,
  Maximize2,
  RotateCcw
} from 'lucide-react';
import { cn } from '../lib/utils';

interface EchoVector {
  id: string;
  timestamp: string;
  entropyScore: number;
  universalPhase: 'POLARIDAD' | 'RITMO' | 'CORRESPONDENCIA' | 'CAUSA_EFECTO';
  vectorPreview: string;
  ttlRemainingMs: number;
  shredded: boolean;
}

export const LuminaOfSolResonanceEngine: React.FC = () => {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'HARMONIC_COCKPIT' | 'FREQUENCY_FILTER' | 'MIRROR_ENCLAVE' | 'UNIVERSAL_FINANCE' | 'SUSTAINED_FOCUS' | 'ROADMAP_2030'>('HARMONIC_COCKPIT');

  // --- Feature 1: Filtro de Frecuencia Activo ---
  const [filterActive, setFilterActive] = useState<boolean>(true);
  const [throughputIntensity, setThroughputIntensity] = useState<number>(78); // %
  const [spectralGranularity, setSpectralGranularity] = useState<'ULTRA_FINE' | 'BALANCED' | 'COARSE'>('BALANCED');
  const [noiseRejectionDecibels, setNoiseRejectionDecibels] = useState<number>(42); // dB
  const [zkpIsolationLevel, setZkpIsolationLevel] = useState<number>(99.98); // %
  const [operationalLatencyUs, setOperationalLatencyUs] = useState<number>(180); // microseconds
  const [waveSensitivity, setWaveSensitivity] = useState<number>(50); // Sensibilidad de respuesta visual de ondas (%) [Predeterminado: 50%]

  // --- Feature 2 & 3: Procesamiento Espejo & Soberanía del 'Yo' (Zero-Trace) ---
  const [mirrorEnclaveStatus, setMirrorEnclaveStatus] = useState<'TEE_CONFIDENTIAL_ACTIVE' | 'ISOLATING' | 'RE-KEYING'>('TEE_CONFIDENTIAL_ACTIVE');
  const [ephemeralVectors, setEphemeralVectors] = useState<EchoVector[]>([
    {
      id: 'ECO-9481',
      timestamp: '00:00:03',
      entropyScore: 0.94,
      universalPhase: 'RITMO',
      vectorPreview: '[+0.7071, -0.3821, +0.9238, -0.1105]',
      ttlRemainingMs: 3800,
      shredded: false
    },
    {
      id: 'ECO-9482',
      timestamp: '00:00:02',
      entropyScore: 0.88,
      universalPhase: 'POLARIDAD',
      vectorPreview: '[-0.5142, +0.6180, -0.2718, +0.8414]',
      ttlRemainingMs: 2200,
      shredded: false
    },
    {
      id: 'ECO-9483',
      timestamp: '00:00:01',
      entropyScore: 0.97,
      universalPhase: 'CORRESPONDENCIA',
      vectorPreview: '[+0.8812, +0.4201, -0.7310, +0.1945]',
      ttlRemainingMs: 950,
      shredded: false
    }
  ]);
  const [totalShreddedEchoes, setTotalShreddedEchoes] = useState<number>(1429);

  // --- Feature 4: Motor Cuántico de Armonización Financiera ---
  const [universalLawsTensors, setUniversalLawsTensors] = useState({
    polarityBalance: 86, // Ley de Polaridad (Hedging simétrico)
    rhythmSync: 92,     // Ley del Ritmo (Ciclos de liquidez armónica)
    correspondenceScale: 89, // Ley de Correspondencia (Micro a Macro arbitraje)
    causalityTrace: 95   // Ley de Causa y Efecto (Determinismo en libro de órdenes)
  });

  const [portfolioHarmonization, setPortfolioHarmonization] = useState({
    solResonancePool: { allocation: '38%', apy: '14.8%', deltaNeutrality: '99.4%' },
    quantumHedgingVault: { allocation: '28%', riskDecay: '-82%', sharpeRatio: '3.84' },
    sovereignYieldBond: { allocation: '22%', backing: 'Activos RWA', stability: 'AAA' },
    ephemeralArbitrage: { allocation: '12%', speed: '0.14ms', executionRate: '99.9%' }
  });

  // --- Feature 5: Módulo de Enfoque Sostenido ---
  const [cognitiveCoherenceIndex, setCognitiveCoherenceIndex] = useState<number>(94);
  const [noiseSuppressionRatio, setNoiseSuppressionRatio] = useState<number>(89);
  const [sustainedFocusState, setSustainedFocusState] = useState<'COHERENCIA_OPTIMA' | 'AMORTIGUANDO_RUIDO' | 'SINCRONIZADO'>('COHERENCIA_OPTIMA');

  // Interactive Live Canvas Refs (Harmonic Waves)
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const filterCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Canvas Wave Animation Loop
  useEffect(() => {
    let animationFrameId: number;
    let time = 0;

    const drawWaves = (canvas: HTMLCanvasElement) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      // Dark background with subtle grid lines
      ctx.fillStyle = '#060913';
      ctx.fillRect(0, 0, width, height);

      // Grid lines
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.4)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw Center Baseline
      ctx.strokeStyle = 'rgba(71, 85, 105, 0.4)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Sensitivity response factor (50% is baseline 1.0x, 10% is 0.2x, 100% is 2.0x)
      const sensitivityMultiplier = waveSensitivity / 50;

      // 1. Universal Carrier Wave (Amber/Gold - Polaridad & Ritmo)
      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.85)';
      const amp1 = 28 * (universalLawsTensors.rhythmSync / 100) * sensitivityMultiplier;
      const freq1 = 0.015;
      for (let x = 0; x < width; x++) {
        const y = centerY + Math.sin(x * freq1 + time) * amp1 * Math.cos(time * 0.4);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // 2. Cognitive Focus Wave (Cyan - Enfoque Sostenido)
      ctx.beginPath();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.9)';
      const amp2 = 22 * (cognitiveCoherenceIndex / 100) * sensitivityMultiplier;
      const freq2 = 0.024;
      for (let x = 0; x < width; x++) {
        const y = centerY + Math.cos(x * freq2 - time * 1.3) * amp2;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // 3. Financial Liquidity Harmonic Wave (Emerald - Descentralización)
      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.85)';
      const amp3 = 25 * (universalLawsTensors.polarityBalance / 100) * sensitivityMultiplier;
      const freq3 = 0.019;
      for (let x = 0; x < width; x++) {
        const y = centerY + Math.sin(x * freq3 + time * 0.8 + 1.2) * amp3;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // 4. Synthesized Interference Resonance Ribbon (Gradient Glow)
      ctx.beginPath();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = filterActive ? 'rgba(56, 189, 248, 1)' : 'rgba(148, 163, 184, 0.4)';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = filterActive ? Math.min(24, 12 * sensitivityMultiplier) : 0;

      for (let x = 0; x < width; x++) {
        const y1 = Math.sin(x * freq1 + time) * amp1;
        const y2 = Math.cos(x * freq2 - time * 1.3) * amp2;
        const y3 = Math.sin(x * freq3 + time * 0.8 + 1.2) * amp3;
        const compY = centerY + (y1 + y2 + y3) * 0.45;
        if (x === 0) ctx.moveTo(x, compY);
        else ctx.lineTo(x, compY);
      }
      ctx.stroke();
      ctx.shadowBlur = 0; // reset shadow

      // Dynamic Resonant Nodes along the interference wave
      if (filterActive) {
        for (let i = 1; i <= 6; i++) {
          const nodeX = (width / 7) * i;
          const y1 = Math.sin(nodeX * freq1 + time) * amp1;
          const y2 = Math.cos(nodeX * freq2 - time * 1.3) * amp2;
          const y3 = Math.sin(nodeX * freq3 + time * 0.8 + 1.2) * amp3;
          const compY = centerY + (y1 + y2 + y3) * 0.45;

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(nodeX, compY, 4, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(nodeX, compY, Math.max(4, 7 + Math.sin(time * 3 + i) * 2 * sensitivityMultiplier), 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    };

    const render = () => {
      time += 0.035 * (filterActive ? (throughputIntensity / 100) : 0.2);

      if (canvasRef.current) {
        drawWaves(canvasRef.current);
      }
      if (filterCanvasRef.current) {
        drawWaves(filterCanvasRef.current);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [filterActive, throughputIntensity, universalLawsTensors, cognitiveCoherenceIndex, waveSensitivity]);

  // Ephemeral Vector Shredding countdown timer (Zero-Trace Sovereignty)
  useEffect(() => {
    const interval = setInterval(() => {
      setEphemeralVectors(prev =>
        prev
          .map(vec => {
            if (vec.shredded) return vec;
            const newTtl = vec.ttlRemainingMs - 250;
            if (newTtl <= 0) {
              setTotalShreddedEchoes(c => c + 1);
              return { ...vec, ttlRemainingMs: 0, shredded: true };
            }
            return { ...vec, ttlRemainingMs: newTtl };
          })
          .filter(vec => vec.ttlRemainingMs > -1000) // keep shredded briefly for UI display
      );
    }, 250);

    return () => clearInterval(interval);
  }, []);

  // Dispatch new ephemeral thought echo
  const handleEmitEphemeralThoughtEcho = () => {
    const phases: Array<'POLARIDAD' | 'RITMO' | 'CORRESPONDENCIA' | 'CAUSA_EFECTO'> = [
      'POLARIDAD',
      'RITMO',
      'CORRESPONDENCIA',
      'CAUSA_EFECTO'
    ];
    const chosenPhase = phases[Math.floor(Math.random() * phases.length)];
    const v1 = (Math.random() * 2 - 1).toFixed(4);
    const v2 = (Math.random() * 2 - 1).toFixed(4);
    const v3 = (Math.random() * 2 - 1).toFixed(4);
    const v4 = (Math.random() * 2 - 1).toFixed(4);

    const newEcho: EchoVector = {
      id: `ECO-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toLocaleTimeString().split(' ')[0],
      entropyScore: Number((0.85 + Math.random() * 0.14).toFixed(2)),
      universalPhase: chosenPhase,
      vectorPreview: `[${v1}, ${v2}, ${v3}, ${v4}]`,
      ttlRemainingMs: 4000,
      shredded: false
    };

    setEphemeralVectors(prev => [newEcho, ...prev.slice(0, 4)]);
  };

  return (
    <div className="w-full bg-slate-950 border border-teal-500/30 rounded-3xl p-5 md:p-8 text-slate-100 shadow-2xl space-y-6 relative overflow-hidden backdrop-blur-xl">
      {/* Subtle top neon ambient glow */}
      <div className="absolute top-0 left-1/4 right-1/4 h-1 bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-400 blur-sm opacity-80" />

      {/* Header Bar */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400 via-cyan-500 to-emerald-500 p-0.5 shadow-lg shadow-teal-500/20 shrink-0 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Waves className="w-6 h-6 text-teal-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl md:text-2xl font-black tracking-tight text-white">
                LuminaOfSol Resonance Engine
              </h2>
              <span className="px-2 py-0.5 text-[11px] font-mono font-semibold rounded-full bg-teal-950/80 text-teal-300 border border-teal-700/60">
                v2030-QUANTUM
              </span>
            </div>
            <p className="text-xs md:text-sm text-slate-400 mt-0.5 max-w-2xl">
              Sinfonía algorítmica entre leyes universales, enfoque cognitivo sostenido y dinámica financiera descentralizada con privacidad cuántica.
            </p>
          </div>
        </div>

        {/* Top Operational Status Badges */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <div className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center space-x-2 text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>AMD SEV-SNP: <strong className="text-emerald-400 font-semibold">ENCLAVE ACTIVO</strong></span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center space-x-2 text-slate-300">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Latencia: <strong className="text-amber-400 font-semibold">{operationalLatencyUs} µs</strong></span>
          </div>

          <button
            onClick={() => setFilterActive(!filterActive)}
            className={cn(
              "px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-sm",
              filterActive
                ? "bg-teal-500/20 text-teal-300 border-teal-500/50 shadow-teal-500/10"
                : "bg-slate-900 text-slate-400 border-slate-800"
            )}
          >
            <Radio className={cn("w-3.5 h-3.5", filterActive && "text-teal-400 animate-pulse")} />
            <span>{filterActive ? "FILTRO ACTIVO" : "FILTRO EN ESPERA"}</span>
          </button>
        </div>
      </div>

      {/* Tech Stack Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 text-xs">
        <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80 flex flex-col justify-between">
          <div className="flex items-center space-x-1.5 text-slate-400 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-[10px] uppercase">Frontend UI</span>
          </div>
          <span className="font-semibold text-slate-200 text-[11px]">Next.js 14 RSC + WebGL/Three</span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80 flex flex-col justify-between">
          <div className="flex items-center space-x-1.5 text-slate-400 mb-1">
            <Cpu className="w-3.5 h-3.5 text-amber-400" />
            <span className="font-mono text-[10px] uppercase">Backend Reactor</span>
          </div>
          <span className="font-semibold text-slate-200 text-[11px]">Rust (Actix) + Elixir OTP</span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80 flex flex-col justify-between">
          <div className="flex items-center space-x-1.5 text-slate-400 mb-1">
            <Database className="w-3.5 h-3.5 text-teal-400" />
            <span className="font-mono text-[10px] uppercase">Database & Ecos</span>
          </div>
          <span className="font-semibold text-slate-200 text-[11px]">TimescaleDB + Qdrant Volátil</span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80 flex flex-col justify-between">
          <div className="flex items-center space-x-1.5 text-slate-400 mb-1">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-mono text-[10px] uppercase">Soberanía Auth</span>
          </div>
          <span className="font-semibold text-slate-200 text-[11px]">DID + zk-SNARKs + WebAuthn</span>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800/80 flex flex-col justify-between">
          <div className="flex items-center space-x-1.5 text-slate-400 mb-1">
            <Server className="w-3.5 h-3.5 text-purple-400" />
            <span className="font-mono text-[10px] uppercase">Despliegue TEE</span>
          </div>
          <span className="font-semibold text-slate-200 text-[11px]">K8s Bare-Metal + AMD SEV</span>
        </div>
      </div>

      {/* Navigation Pills */}
      <div className="flex items-center overflow-x-auto no-scrollbar space-x-2 p-1.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs">
        {[
          { id: 'HARMONIC_COCKPIT', label: 'Cabina Armónica (Ondas)', icon: Waves },
          { id: 'FREQUENCY_FILTER', label: 'Filtro de Frecuencia Activo', icon: Radio },
          { id: 'MIRROR_ENCLAVE', label: 'Procesamiento Espejo (Zero-Trace)', icon: EyeOff },
          { id: 'UNIVERSAL_FINANCE', label: 'Armonización Financiera', icon: Scale },
          { id: 'SUSTAINED_FOCUS', label: 'Enfoque Cognitivo Sostenido', icon: Compass },
          { id: 'ROADMAP_2030', label: 'Hoja de Ruta 2030', icon: Clock }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center space-x-2 px-3.5 py-2 rounded-xl whitespace-nowrap transition-all font-medium text-xs",
                isActive
                  ? "bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-300 border border-teal-500/40 shadow-sm"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
              )}
            >
              <Icon className={cn("w-3.5 h-3.5", isActive ? "text-teal-400" : "text-slate-400")} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: Cabina Armónica (Visual Wave Projection Canvas) */}
      {activeTab === 'HARMONIC_COCKPIT' && (
        <div className="space-y-6">
          {/* Main Visual Waveform Canvas Container */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 relative space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                  <Waves className="w-4 h-4 text-cyan-400" />
                  <span>Proyección Visual de Ondas Armónicas Cuánticas</span>
                  <span className="px-2 py-0.5 text-[10px] rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono">
                    WebGL 60 FPS
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Interferometría de tres ejes: Leyes Universales (ámbar), Enfoque Cognitivo (cyan) y Liquidez Descentralizada (esmeralda).
                </p>
              </div>

              <div className="flex items-center space-x-3 text-xs font-mono">
                <span className="flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                  <span className="text-slate-300">Leyes Universales</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" />
                  <span className="text-slate-300">Enfoque Cognitivo</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                  <span className="text-slate-300">Liquidez Cuántica</span>
                </span>
              </div>
            </div>

            {/* Canvas */}
            <div className="w-full h-64 rounded-xl overflow-hidden border border-slate-800 relative bg-slate-950">
              <canvas
                ref={canvasRef}
                width={900}
                height={260}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-3 px-2 py-1 rounded bg-slate-900/80 border border-slate-800 text-[10px] font-mono text-teal-400 flex items-center space-x-2">
                <Activity className="w-3 h-3 text-teal-400 animate-pulse" />
                <span>COHERENCIA: {cognitiveCoherenceIndex}%</span>
                <span className="text-slate-600">|</span>
                <span className="text-cyan-300">SENSIBILIDAD: {waveSensitivity}%</span>
              </div>
            </div>

            {/* Telemetry bottom row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-[10px] text-slate-500 font-mono block">CANAL RUST ACTIX</span>
                <span className="text-xs font-mono font-bold text-teal-400">WSS://QUANTUM.NEXUS</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Sub-milisegundo (0.18ms)</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-[10px] text-slate-500 font-mono block">ENCLAVE CONFIDENCIAL</span>
                <span className="text-xs font-mono font-bold text-emerald-400">SEV-SNP BLINDADO</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Memoria Efímera Elixir OTP</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-[10px] text-slate-500 font-mono block">ECOS VECTORIALES DESVANECIDOS</span>
                <span className="text-xs font-mono font-bold text-purple-400">{totalShreddedEchoes} Purificados</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Cero Persistencia del Yo</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <span className="text-[10px] text-slate-500 font-mono block">COHERENCIA CUÁNTICA</span>
                <span className="text-xs font-mono font-bold text-cyan-400">99.98% SINCRÓNICA</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">Fase de Polaridad Acoplada</span>
              </div>
            </div>
          </div>

          {/* Quick Action Bar */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-teal-950/40 to-slate-900 border border-teal-500/30 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/30">
                <EyeOff className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Soberanía Absoluta del Usuario
                </h4>
                <p className="text-xs text-slate-400">
                  Transmita una intención transitoria. Se convertirá en un eco vectorial efímero y se autodestruirá tras ser reflejado.
                </p>
              </div>
            </div>

            <button
              onClick={handleEmitEphemeralThoughtEcho}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 font-bold text-xs flex items-center space-x-2 transition-all shadow-md active:scale-95"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Emitir Eco de Pensamiento Efímero</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: Filtro de Frecuencia Activo */}
      {activeTab === 'FREQUENCY_FILTER' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Controls & Modulator */}
            <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                    <Radio className="w-4 h-4 text-teal-400" />
                    <span>Puerta de Enlace del Filtro de Frecuencia Activo</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Modula bidireccionalmente el flujo, la intensidad y la granularidad espectral de las señales operativas en tiempo real.
                  </p>
                </div>
                <div className="px-3 py-1 rounded-full bg-teal-950 text-teal-300 border border-teal-700/60 text-xs font-mono">
                  zk-SNARKs Proxy
                </div>
              </div>

              {/* Sliders */}
              <div className="space-y-4">
                {/* 1. Throughput Intensity */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Intensidad de Flujo (Throughput)</span>
                    <span className="text-teal-400 font-bold">{throughputIntensity}%</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={throughputIntensity}
                    onChange={(e) => setThroughputIntensity(Number(e.target.value))}
                    className="w-full accent-teal-400 bg-slate-800 rounded-lg h-2 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>Modo Silencioso (10%)</span>
                    <span>Modo Sincronía Total (100%)</span>
                  </div>
                </div>

                {/* 2. Noise Rejection Decibels */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Rechazo de Ruido Estocástico del Mercado</span>
                    <span className="text-cyan-400 font-bold">{noiseRejectionDecibels} dB</span>
                  </div>
                  <input
                    type="range"
                    min={12}
                    max={60}
                    value={noiseRejectionDecibels}
                    onChange={(e) => setNoiseRejectionDecibels(Number(e.target.value))}
                    className="w-full accent-cyan-400 bg-slate-800 rounded-lg h-2 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>Alta Sensibilidad (12 dB)</span>
                    <span>Aislamiento Extremo (60 dB)</span>
                  </div>
                </div>

                {/* 3. Operational Latency */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Ventana de Latencia Sub-Milisegundo (Rust Core)</span>
                    <span className="text-amber-400 font-bold">{operationalLatencyUs} µs</span>
                  </div>
                  <input
                    type="range"
                    min={60}
                    max={500}
                    step={10}
                    value={operationalLatencyUs}
                    onChange={(e) => setOperationalLatencyUs(Number(e.target.value))}
                    className="w-full accent-amber-400 bg-slate-800 rounded-lg h-2 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>Ultra-Baja 60µs</span>
                    <span>Tolerancia Alta 500µs</span>
                  </div>
                </div>

                {/* 4. Sensibilidad de Respuesta Visual de Ondas de Resonancia */}
                <div id="frecuencia-slider-container" className="space-y-2 p-3.5 rounded-xl bg-slate-950/70 border border-teal-500/40 shadow-inner">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center space-x-2">
                      <Sliders className="w-3.5 h-3.5 text-teal-400" />
                      <span className="text-slate-200 font-semibold">Sensibilidad de Respuesta Visual (Ondas)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-teal-300 font-bold bg-teal-950/80 px-2 py-0.5 rounded border border-teal-800/60">
                        {waveSensitivity}%
                      </span>
                      <button
                        id="frecuencia-reset-header-btn"
                        type="button"
                        onClick={() => setWaveSensitivity(50)}
                        title="Restablecer sensibilidad al valor predeterminado (50%)"
                        className="px-2 py-0.5 text-[10px] font-mono rounded bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-slate-300 hover:text-white border border-slate-700 flex items-center space-x-1 transition-all active:scale-95"
                      >
                        <RotateCcw className="w-2.5 h-2.5 text-teal-400" />
                        <span>Reset</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2.5">
                    <input
                      id="frecuencia-sensibilidad-slider"
                      type="range"
                      min={10}
                      max={100}
                      value={waveSensitivity}
                      onChange={(e) => setWaveSensitivity(Number(e.target.value))}
                      className="w-full accent-teal-400 bg-slate-800 rounded-lg h-2 cursor-pointer"
                    />
                    <button
                      id="frecuencia-reset-btn"
                      type="button"
                      onClick={() => setWaveSensitivity(50)}
                      title="Restablecer sensibilidad de las ondas visuales a su valor predeterminado de 50%"
                      className="px-2.5 py-1 text-[11px] font-mono font-medium rounded-lg bg-slate-800/90 hover:bg-slate-700 text-teal-300 hover:text-teal-200 border border-slate-700/90 flex items-center space-x-1.5 shrink-0 transition-all active:scale-95 shadow-sm"
                    >
                      <RotateCcw className="w-3 h-3 text-teal-400" />
                      <span>Reset</span>
                    </button>
                  </div>

                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>Atenuación Mínima (10%)</span>
                    <span className="text-teal-400/90 font-semibold">Predeterminado: 50%</span>
                    <span>Amplificación Máxima (100%)</span>
                  </div>
                </div>
              </div>

              {/* Monitor de Ondas de Resonancia en Vivo en Filtro */}
              <div className="mt-4 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs font-mono text-slate-300">
                    <Waves className="w-3.5 h-3.5 text-teal-400" />
                    <span className="font-semibold">Monitor de Ondas de Resonancia (Filtro Activo)</span>
                  </div>
                  <div className="flex items-center space-x-3 text-[10px] font-mono text-slate-400">
                    <span>Sensibilidad: <strong className="text-teal-400">{waveSensitivity}%</strong></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                  </div>
                </div>

                <div className="w-full h-32 rounded-lg overflow-hidden border border-slate-800/80 bg-slate-950 relative">
                  <canvas
                    ref={filterCanvasRef}
                    width={720}
                    height={130}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-slate-900/80 border border-slate-800 text-[10px] font-mono text-teal-400">
                    Sincronía: {throughputIntensity}% | Sensibilidad: {waveSensitivity}%
                  </div>
                </div>
              </div>

              {/* Spectral Granularity Selector */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <span className="text-xs text-slate-300 font-medium block">Granularidad Espectral de Señal</span>
                <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                  {[
                    { id: 'ULTRA_FINE', label: 'Ultra-Fina (4096 bins)' },
                    { id: 'BALANCED', label: 'Balanceada (1024 bins)' },
                    { id: 'COARSE', label: 'Coarse (256 bins)' }
                  ].map(g => (
                    <button
                      key={g.id}
                      onClick={() => setSpectralGranularity(g.id as any)}
                      className={cn(
                        "p-2.5 rounded-xl border text-center transition-all",
                        spectralGranularity === g.id
                          ? "bg-teal-500/20 text-teal-300 border-teal-500 font-bold"
                          : "bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200"
                      )}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 1 Col: ZKP Gateway & Architecture */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Aislamiento ZKP & DID</span>
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  El Filtro de Frecuencia actúa como una membrana impermeable. Toda intención pasa por un proxy criptográfico antes de tocar los enclaves de ejecución.
                </p>

                <div className="mt-4 space-y-3 font-mono text-xs">
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block">NIVEL DE PRIVACIDAD ZKP</span>
                    <span className="text-emerald-400 font-bold text-sm">{zkpIsolationLevel}%</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">Prueba zk-SNARK Groth16 validada</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block">IDENTIDAD SOBERANA</span>
                    <span className="text-cyan-400 font-bold text-xs">did:ion:lumina_of_sol_root</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">WebAuthn Hardware Authenticated</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                    <span className="text-slate-500 text-[10px] block">CANAL BIDIRECCIONAL</span>
                    <span className="text-teal-400 font-bold text-xs">WSS AES-GCM-256</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">Rust Tokio Async Event Loop</span>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-teal-950/30 border border-teal-800/40 text-[11px] text-teal-300">
                El usuario retiene el control absoluto del ancho de banda y la tasa de muestreo de decisiones.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Procesamiento Espejo & Soberanía del 'Yo' (Zero-Trace) */}
      {activeTab === 'MIRROR_ENCLAVE' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Ephemeral Memory Fader & Echoes */}
            <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                    <EyeOff className="w-4 h-4 text-purple-400" />
                    <span>Cómputo Espejo (Acting as a Mirror) & Memoria Efímera</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Procesamiento en enclaves seguros sin persistencia de estados mentales ni almacenamiento de intenciones.
                  </p>
                </div>
                <button
                  onClick={handleEmitEphemeralThoughtEcho}
                  className="px-3 py-1.5 rounded-lg bg-purple-500/20 text-purple-300 hover:bg-purple-500/30 border border-purple-500/40 text-xs font-mono font-semibold flex items-center space-x-1.5 transition-all"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Nuevo Eco Transitorio</span>
                </button>
              </div>

              {/* Echoes List */}
              <div className="space-y-2.5">
                {ephemeralVectors.map(vec => {
                  const progressPct = Math.max(0, Math.min(100, (vec.ttlRemainingMs / 4000) * 100));
                  return (
                    <div
                      key={vec.id}
                      className={cn(
                        "p-3 rounded-xl border transition-all font-mono text-xs space-y-2",
                        vec.shredded
                          ? "bg-slate-950/40 border-rose-950/60 opacity-50"
                          : "bg-slate-950/80 border-slate-800 hover:border-slate-700"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-slate-200">{vec.id}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                            Fase: {vec.universalPhase}
                          </span>
                          <span className="text-[10px] text-slate-500">{vec.timestamp}</span>
                        </div>

                        <div className="flex items-center space-x-2">
                          {vec.shredded ? (
                            <span className="text-rose-400 font-bold text-[11px] flex items-center space-x-1">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>DESTRUIDO CRIPTOGRÁFICAMENTE</span>
                            </span>
                          ) : (
                            <span className="text-teal-400 font-bold text-[11px]">
                              Auto-Purga: {(vec.ttlRemainingMs / 1000).toFixed(1)}s
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Vector tensor preview */}
                      <div className="flex items-center justify-between text-[11px] text-slate-400 bg-slate-900/60 p-1.5 rounded">
                        <span>Tensor Vectorial: <strong className="text-cyan-400">{vec.vectorPreview}</strong></span>
                        <span>Entropía: {vec.entropyScore}</span>
                      </div>

                      {/* Fading progress bar */}
                      <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                        <div
                          className={cn(
                            "h-full transition-all duration-200",
                            vec.shredded ? "bg-rose-500/50" : "bg-gradient-to-r from-teal-400 to-purple-400"
                          )}
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Total shredded count banner */}
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-850 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Total de vectores transitorios desvanecidos:</span>
                <span className="text-purple-400 font-bold">{totalShreddedEchoes} ECOS PURIFICADOS</span>
              </div>
            </div>

            {/* Right 1 Col: Enclave TEE Guarantee */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Enclave Confidencial AMD SEV-SNP</span>
              </h4>
              <p className="text-xs text-slate-400">
                La arquitectura garantiza que ni administradores del cluster, ni proveedores cloud, ni agentes de IA tienen acceso a las intenciones del usuario.
              </p>

              <div className="space-y-2.5 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">ESTADO DEL ENCLAVE</span>
                  <span className="text-emerald-400 font-bold text-xs">ATTESTATION CERTIFICADA</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Memoria Cifrada por Hardware (AES-128)</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">MEMORIA VOLÁTIL QDRANT</span>
                  <span className="text-cyan-400 font-bold text-xs">RAM DISK VOLÁTIL (NO SWAP)</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Destrucción instantánea post-cálculo</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">AISLAMIENTO ELIXIR/OTP</span>
                  <span className="text-purple-400 font-bold text-xs">BEAM PROCESS PER-USER</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Garbage collection forzado cada 250ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Armonización Financiera (Universal Laws) */}
      {activeTab === 'UNIVERSAL_FINANCE' && (
        <div className="space-y-6">
          {/* Universal Laws Tensor Matrix */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                  <Scale className="w-4 h-4 text-amber-400" />
                  <span>Tensores de Leyes Universales Aplicadas a la Dinámica Financiera</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Modelado estocástico proyectado sobre mercados de liquidez descentralizada, cobertura de riesgo y carteras cripto/tradicionales.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-950 text-amber-300 border border-amber-800 text-xs font-mono">
                Hermetic Financial Quantum Engine
              </span>
            </div>

            {/* 4 Universal Laws Sliders */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {/* Ley de Polaridad */}
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-amber-300 font-bold">1. Ley de Polaridad</span>
                  <span className="text-slate-300">{universalLawsTensors.polarityBalance}% Cobertura Simétrica</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={100}
                  value={universalLawsTensors.polarityBalance}
                  onChange={(e) => setUniversalLawsTensors(prev => ({ ...prev, polarityBalance: Number(e.target.value) }))}
                  className="w-full accent-amber-400 bg-slate-800 rounded-lg h-2 cursor-pointer"
                />
                <p className="text-[11px] text-slate-400">
                  Neutraliza la volatilidad extrema equilibrando posiciones opuestas (delta-neutralidad algorítmica).
                </p>
              </div>

              {/* Ley del Ritmo */}
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-teal-300 font-bold">2. Ley del Ritmo</span>
                  <span className="text-slate-300">{universalLawsTensors.rhythmSync}% Sincronía Cíclica</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={100}
                  value={universalLawsTensors.rhythmSync}
                  onChange={(e) => setUniversalLawsTensors(prev => ({ ...prev, rhythmSync: Number(e.target.value) }))}
                  className="w-full accent-teal-400 bg-slate-800 rounded-lg h-2 cursor-pointer"
                />
                <p className="text-[11px] text-slate-400">
                  Alinea órdenes de compra y venta con oscilaciones armónicas y ciclos fractales de liquidez en TimescaleDB.
                </p>
              </div>

              {/* Ley de Correspondencia */}
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-cyan-300 font-bold">3. Ley de Correspondencia</span>
                  <span className="text-slate-300">{universalLawsTensors.correspondenceScale}% Escala Micro-Macro</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={100}
                  value={universalLawsTensors.correspondenceScale}
                  onChange={(e) => setUniversalLawsTensors(prev => ({ ...prev, correspondenceScale: Number(e.target.value) }))}
                  className="w-full accent-cyan-400 bg-slate-800 rounded-lg h-2 cursor-pointer"
                />
                <p className="text-[11px] text-slate-400">
                  "Como es arriba es abajo": micro-órdenes en libros descentralizados reflejan flujos macroeconómicos globales.
                </p>
              </div>

              {/* Ley de Causa y Efecto */}
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-emerald-300 font-bold">4. Ley de Causa y Efecto</span>
                  <span className="text-slate-300">{universalLawsTensors.causalityTrace}% Determinismo Causal</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={100}
                  value={universalLawsTensors.causalityTrace}
                  onChange={(e) => setUniversalLawsTensors(prev => ({ ...prev, causalityTrace: Number(e.target.value) }))}
                  className="w-full accent-emerald-400 bg-slate-800 rounded-lg h-2 cursor-pointer"
                />
                <p className="text-[11px] text-slate-400">
                  Elimina el azar en la ejecución: cada asignación de capital está sustentada en causas matemáticas demostrables.
                </p>
              </div>
            </div>
          </div>

          {/* Asset Allocation & Execution Pools */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-teal-400 font-bold">SOL Resonance Pool</span>
                <span className="text-slate-300">{portfolioHarmonization.solResonancePool.allocation}</span>
              </div>
              <div className="text-sm font-bold text-white">{portfolioHarmonization.solResonancePool.apy} APY</div>
              <span className="text-[10px] text-slate-400 block font-mono">
                Delta-Neutralidad: {portfolioHarmonization.solResonancePool.deltaNeutrality}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-bold">Quantum Hedging</span>
                <span className="text-slate-300">{portfolioHarmonization.quantumHedgingVault.allocation}</span>
              </div>
              <div className="text-sm font-bold text-white">Sharpe: {portfolioHarmonization.quantumHedgingVault.sharpeRatio}</div>
              <span className="text-[10px] text-slate-400 block font-mono">
                Decaimiento de Riesgo: {portfolioHarmonization.quantumHedgingVault.riskDecay}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-cyan-400 font-bold">Sovereign Yield Bond</span>
                <span className="text-slate-300">{portfolioHarmonization.sovereignYieldBond.allocation}</span>
              </div>
              <div className="text-sm font-bold text-white">Rating: {portfolioHarmonization.sovereignYieldBond.stability}</div>
              <span className="text-[10px] text-slate-400 block font-mono">
                Respaldado en: {portfolioHarmonization.sovereignYieldBond.backing}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-emerald-400 font-bold">Arbitraje Efímero</span>
                <span className="text-slate-300">{portfolioHarmonization.ephemeralArbitrage.allocation}</span>
              </div>
              <div className="text-sm font-bold text-white">Velocidad: {portfolioHarmonization.ephemeralArbitrage.speed}</div>
              <span className="text-[10px] text-slate-400 block font-mono">
                Tasa de Ejecución: {portfolioHarmonization.ephemeralArbitrage.executionRate}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: Enfoque Cognitivo Sostenido */}
      {activeTab === 'SUSTAINED_FOCUS' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 cols */}
            <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                    <Compass className="w-4 h-4 text-cyan-400" />
                    <span>Módulo de Enfoque Sostenido & Filtrado de Ruido</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Algoritmos de estabilidad operativa que mitigan el ruido de alta frecuencia del mercado alineando órdenes con patrones de coherencia a largo plazo.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-mono">
                  {sustainedFocusState}
                </span>
              </div>

              {/* Real-time Focus Sliders */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Índice de Coherencia Cognitiva Sostenida</span>
                    <span className="text-cyan-400 font-bold">{cognitiveCoherenceIndex}%</span>
                  </div>
                  <input
                    type="range"
                    min={60}
                    max={100}
                    value={cognitiveCoherenceIndex}
                    onChange={(e) => setCognitiveCoherenceIndex(Number(e.target.value))}
                    className="w-full accent-cyan-400 bg-slate-800 rounded-lg h-2 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>Mínimo Operativo (60%)</span>
                    <span>Hiper-Foco Armónico (100%)</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-300">Atenuación de Impulsos Emocionales del Mercado</span>
                    <span className="text-teal-400 font-bold">{noiseSuppressionRatio}%</span>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={100}
                    value={noiseSuppressionRatio}
                    onChange={(e) => setNoiseSuppressionRatio(Number(e.target.value))}
                    className="w-full accent-teal-400 bg-slate-800 rounded-lg h-2 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>Filtro Parcial (40%)</span>
                    <span>Aislamiento Inmune (100%)</span>
                  </div>
                </div>
              </div>

              {/* Focus Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-800">
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="text-[10px] text-slate-500 font-mono block">AMORTIGUACIÓN ESTOCÁSTICA</span>
                  <span className="text-xs font-bold text-white mt-1 block">Filtro Kalman Adaptativo</span>
                  <p className="text-[11px] text-slate-400 mt-1">Elimina falsas rupturas generadas por algoritmos de micro-trading de alta frecuencia.</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="text-[10px] text-slate-500 font-mono block">DESACOPLAMIENTO DEL 'YO'</span>
                  <span className="text-xs font-bold text-white mt-1 block">Espejo Libre de Sesgo</span>
                  <p className="text-[11px] text-slate-400 mt-1">Garantiza que la aversión a la pérdida o la euforia no contaminen los libros de órdenes.</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="text-[10px] text-slate-500 font-mono block">PATRONES DE COHERENCIA</span>
                  <span className="text-xs font-bold text-white mt-1 block">Convergencia Macro 2030</span>
                  <p className="text-[11px] text-slate-400 mt-1">Optimización continua orientada a la preservación y multiplicación de valor soberano.</p>
                </div>
              </div>
            </div>

            {/* Right 1 col */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
                <Activity className="w-4 h-4 text-teal-400" />
                <span>Estado de Estabilidad</span>
              </h4>

              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">RUIDO RESIDUAL FILTRADO</span>
                  <span className="text-emerald-400 font-bold text-sm">99.4% SUPRIMIDO</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">ALINEACIÓN TEMPORAL</span>
                  <span className="text-cyan-400 font-bold text-xs">HORIZONTE 2030 BLOQUEADO</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">DISPERSIÓN EMOCIONAL</span>
                  <span className="text-purple-400 font-bold text-xs">0.00% (PURIFICADO)</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-800/40 text-[11px] text-cyan-300">
                La mente humana proporciona la dirección estratégica; el motor garantiza la disciplina matemática sin fricción.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: Hoja de Ruta 2030 */}
      {activeTab === 'ROADMAP_2030' && (
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Clock className="w-4 h-4 text-teal-400" />
              <span>Hoja de Ruta Estratégica LuminaOfSol (Hacia 2030)</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Fases de despliegue, enclaves confidenciales, validación formal y soberanía cuántica descentralizada.
            </p>
          </div>

          <div className="space-y-3.5">
            {[
              {
                phase: 'Fase 1',
                title: 'Enclaves TEE & Protocolo Zero-Knowledge',
                desc: 'Configuración de los enclaves de ejecución confidencial (AMD SEV-SNP) y protocolo criptográfico ZK para desacoplar identidad de telemetría mental.',
                status: 'COMPLETADO',
                statusColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-800'
              },
              {
                phase: 'Fase 2',
                title: 'Núcleo Algorítmico en Rust para Leyes Universales',
                desc: 'Desarrollo del motor en Rust para la transmutación de principios universales (ritmo, causa y efecto, correspondencia) en modelos cuantitativos de cobertura de riesgo.',
                status: 'EN PRODUCCIÓN',
                statusColor: 'text-teal-400 bg-teal-950/60 border-teal-800'
              },
              {
                phase: 'Fase 3',
                title: 'Filtro de Frecuencia WebGL & WebAuthn',
                desc: 'Implementación del Filtro de Frecuencia en el cliente mediante Three.js/WebGL y WebAuthn, otorgando al usuario un interruptor soberano de calibración de datos y latencia.',
                status: 'ACTIVO EN VIVO',
                statusColor: 'text-cyan-400 bg-cyan-950/60 border-cyan-800'
              },
              {
                phase: 'Fase 4',
                title: 'Integración Financiera con Oráculos RPC',
                desc: 'Integración del motor de ejecución financiera con oráculos descentralizados y nodos RPC de baja latencia para arbitraje y distribución de capital armonizado.',
                status: 'DESPLIEGUE EN CURSO',
                statusColor: 'text-amber-400 bg-amber-950/60 border-amber-800'
              },
              {
                phase: 'Fase 5',
                title: 'Auditoría Privacy by Design & Clústeres Globales',
                desc: 'Auditoría rigurosa de penetración de privacidad (Privacy by Design), validación formal de contratos inteligentes y despliegue global en clústeres aislados certificados.',
                status: 'HORIZONTE 2030',
                statusColor: 'text-purple-400 bg-purple-950/60 border-purple-800'
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 font-mono text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-teal-400">{item.phase}:</span>
                    <span className="text-white font-bold">{item.title}</span>
                  </div>
                  <p className="text-slate-400 font-sans text-xs max-w-2xl">{item.desc}</p>
                </div>
                <div className={cn("px-3 py-1 rounded-full border text-[10px] font-bold shrink-0 self-start md:self-center", item.statusColor)}>
                  {item.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
