import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Cpu, 
  Database, 
  ShieldCheck, 
  Activity, 
  Layers, 
  Lock, 
  Radio, 
  Server, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight, 
  RefreshCw, 
  Sliders, 
  Compass, 
  BarChart2, 
  Share2, 
  Play, 
  Pause,
  SlidersHorizontal,
  HardDrive,
  Network,
  Wallet,
  Unplug
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaCorePerformanceSuite = () => {
  const [activeTab, setActiveTab] = useState<'PERFORMANCE' | 'MEMORY' | 'NETWORK' | 'WEB3'>('PERFORMANCE');
  const [frequencyFilter, setFrequencyFilter] = useState<number>(92);
  const [isSyncing, setIsSyncing] = useState<boolean>(true);
  const [latency, setLatency] = useState<number>(0.12);
  const [memoryUsage, setMemoryUsage] = useState<number>(4.2);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Simulation of real-time metrics
  useEffect(() => {
    if (!isSyncing) return;
    const interval = setInterval(() => {
      setLatency(+(0.08 + Math.random() * 0.08).toFixed(2));
      setMemoryUsage(+(4.1 + Math.random() * 0.4).toFixed(2));
    }, 2000);
    return () => clearInterval(interval);
  }, [isSyncing]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleApplyOptimization = () => {
    showToast("Aplicando optimización de kernel y balanceo de carga local...");
    setTimeout(() => {
      showToast("✅ Optimización completada. Latencia reducida a niveles nativos.");
    }, 1200);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-blue-950/25 via-black/80 to-black/95 border border-blue-500/30 shadow-[0_20px_60px_rgba(59,130,246,0.2)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-blue-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 via-indigo-500 to-blue-700 flex items-center justify-center shadow-lg shrink-0">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-300 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/30">
                PERFORMANCE SUITE & OPTIMIZACIÓN WEB3
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                RUST EDGE ENGINE ACTIVE
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              LuminaCore Performance Suite
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">LATENCIA NATIVA (EDGE)</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-blue-400 font-mono">{latency} ms</span>
              <span className="text-xs font-semibold text-emerald-400">PQC READY</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-blue-500/20 text-blue-300 border-blue-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            <span>ZERO-KNOWLEDGE PRIVACY</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend RSC', value: 'Next.js 14 + Tailwind' },
          { icon: Cpu, label: 'Backend High-Perf', value: 'NestJS + Rust Microservices' },
          { icon: Database, label: 'Time-Series DB', value: 'PostgreSQL + TimescaleDB' },
          { icon: Wallet, label: 'Web3 Auth', value: 'NextAuth + WalletConnect' },
          { icon: Server, label: 'Deployment', value: 'Docker Edge Global' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-blue-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Grid: Control Panel & Live Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Performance Control & Frequency Filter */}
        <div className="lg:col-span-7 p-5 bg-black/40 rounded-2xl border border-white/10 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">Centro de Optimización Adaptativa</span>
            </div>
            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
              {(['PERFORMANCE', 'MEMORY', 'NETWORK', 'WEB3'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] rounded font-bold transition-all cursor-pointer",
                    activeTab === tab ? "bg-blue-500 text-black shadow" : "text-white/60 hover:text-white"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Context Tab Content */}
          <div className="space-y-4">
            {activeTab === 'PERFORMANCE' && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
                    <div className="text-[10px] text-blue-300 font-bold uppercase mb-1">Optimización de Kernel</div>
                    <div className="text-sm font-bold text-white">Debian/Arch Optimized</div>
                    <div className="text-[9px] text-white/40 mt-1">Kernel tuning para mínima latencia de paquetes.</div>
                  </div>
                  <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
                    <div className="text-[10px] text-indigo-300 font-bold uppercase mb-1">Aislamiento Docker</div>
                    <div className="text-sm font-bold text-white">Contenedores LuminaCore</div>
                    <div className="text-[9px] text-white/40 mt-1">Aislamiento de procesos de trading crítico.</div>
                  </div>
                </div>
                <button
                  onClick={handleApplyOptimization}
                  className="w-full py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/40 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  EJECUTAR OPTIMIZACIÓN DINÁMICA
                </button>
              </div>
            )}

            {activeTab === 'MEMORY' && (
              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-[10px] text-white/40 uppercase">Consumo de Memoria Chromium</div>
                    <div className="text-2xl font-black text-white">{memoryUsage} GB <span className="text-xs text-white/40">/ 16 GB</span></div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-emerald-400 font-bold">ESTADO ÓPTIMO</div>
                    <div className="text-[9px] text-white/40">Recolección de basura agresiva activa.</div>
                  </div>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-1000" 
                    style={{ width: `${(memoryUsage / 16) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {activeTab === 'NETWORK' && (
              <div className="space-y-4">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Filtro de Frecuencia de Red (Prioridad Trading):</span>
                  <span className="text-blue-300 font-bold">{frequencyFilter}% Precisión</span>
                </div>
                <input 
                  type="range"
                  min="60"
                  max="99"
                  value={frequencyFilter}
                  onChange={e => setFrequencyFilter(parseInt(e.target.value))}
                  className="w-full accent-blue-400 cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-white/40">
                  <span>Tráfico Balanceado</span>
                  <span>Prioridad Máxima LuminaCore</span>
                </div>
              </div>
            )}

            {activeTab === 'WEB3' && (
              <div className="p-4 bg-indigo-950/40 rounded-xl border border-indigo-500/30 text-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-white flex items-center gap-2">
                    <Wallet className="w-4 h-4 text-blue-400" />
                    Web3 Integrated Dashboard
                  </div>
                  <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[10px] font-bold border border-blue-500/30">
                    WalletConnect Active
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <div className="p-2 bg-white/5 rounded-lg border border-white/5">
                    <div className="text-white/40 uppercase mb-1">Balance Soberano</div>
                    <div className="text-white font-bold">14.28 SOL / 2.5 ETH</div>
                  </div>
                  <div className="p-2 bg-white/5 rounded-lg border border-white/5">
                    <div className="text-white/40 uppercase mb-1">Status Enclave</div>
                    <div className="text-emerald-400 font-bold uppercase">Secured ZK</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Privacy Mirror Note */}
          <div className="p-3.5 bg-blue-950/30 border border-blue-500/20 rounded-xl text-[10px] text-blue-200/80 space-y-1">
            <div className="text-blue-300 font-bold flex items-center gap-1.5">
              <Unplug className="w-3.5 h-3.5 text-blue-400" />
              Arquitectura 'Privacidad Ética Mirror':
            </div>
            <p>
              El sistema procesa los flujos de datos en memoria volátil actuando como un espejo transitorio. No se persiste historial de usuario innecesario, aplicando el principio de 'Privacidad del Yo'.
            </p>
          </div>
        </div>

        {/* Right: Telemetry & Roadmap Progress */}
        <div className="lg:col-span-5 p-5 bg-black/40 rounded-2xl border border-white/10 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold text-white flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-blue-400" />
                Telemetría de Recursos & Edge
              </span>
              <button 
                onClick={() => setIsSyncing(!isSyncing)}
                className={cn(
                  "text-[9px] font-bold px-2 py-0.5 rounded transition-all",
                  isSyncing ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                )}
              >
                {isSyncing ? 'SYNC ACTIVE' : 'SYNC PAUSED'}
              </button>
            </div>

            {/* Metrics List */}
            <div className="space-y-2">
              {[
                { label: 'Rust Microservices Latency', value: '0.08 ms', color: 'text-blue-400' },
                { label: 'TimescaleDB Query Speed', value: '12.4 ms', color: 'text-indigo-400' },
                { label: 'Zero-Knowledge Encryption', value: 'Active', color: 'text-emerald-400' },
                { label: 'Chromium Dynamic Memory', value: 'Optimized', color: 'text-cyan-400' }
              ].map((m, i) => (
                <div key={i} className="p-2.5 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between text-xs">
                  <span className="text-white/60">{m.label}</span>
                  <span className={cn("font-bold font-mono", m.color)}>{m.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Roadmap Summary */}
          <div className="space-y-2">
            <div className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Roadmap Status</div>
            <div className="space-y-1">
              {[
                { step: '1. Kernel & OS Opt', status: 'COMPLETED', progress: 100 },
                { step: '2. Docker Isolation', status: 'ACTIVE', progress: 85 },
                { step: '3. Frequency Filter', status: 'IN TEST', progress: 40 },
                { step: '4. Web3 Interface', status: 'PLANNED', progress: 10 }
              ].map((s, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-[9px]">
                    <span className="text-white/60">{s.step}</span>
                    <span className="text-blue-400 font-bold">{s.status}</span>
                  </div>
                  <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500/40" style={{ width: `${s.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-blue-950/90 border border-blue-500/40 rounded-xl text-blue-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
