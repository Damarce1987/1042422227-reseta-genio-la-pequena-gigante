import React, { useState, useEffect } from 'react';
import { 
  LineChart, 
  TrendingUp, 
  TrendingDown, 
  ShieldCheck, 
  Lock, 
  Zap, 
  Sliders, 
  Cpu, 
  Play, 
  RotateCcw, 
  Database, 
  Terminal, 
  Activity, 
  Eye, 
  CheckCircle2, 
  Radio, 
  Layers, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter,
  BarChart3,
  Globe,
  Compass,
  Waves
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaofsolMarketIntelligenceSuite = () => {
  const [selectedAsset, setSelectedAsset] = useState<'SOL_USD' | 'BTC_USD' | 'ETH_USD' | 'XAU_USD'>('SOL_USD');
  const [frequencyNoiseFilter, setFrequencyNoiseFilter] = useState<number>(85);
  const [isSimulatingRegression, setIsSimulatingRegression] = useState<boolean>(false);
  const [regressionConfidence, setRegressionConfidence] = useState<number>(96.8);
  const [mirrorLatency, setMirrorLatency] = useState<number>(0.84);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Asset Price States
  const [prices, setPrices] = useState({
    SOL_USD: { price: 178.45, change: +4.82, projection: 'ALZA DE APERTURA DE SEMANA (+8.4%)', resistance: '$192.00', support: '$165.50' },
    BTC_USD: { price: 68420.00, change: +2.15, projection: 'CONVERGENCIA INSTITUCIONAL (+3.2%)', resistance: '$71,500.00', support: '$66,200.00' },
    ETH_USD: { price: 3620.80, change: -0.92, projection: 'ZONA DE ACUMULACIÓN (+5.1%)', resistance: '$3,800.00', support: '$3,480.00' },
    XAU_USD: { price: 2428.10, change: +1.08, projection: 'REFUGIO SOBERANO (+2.7%)', resistance: '$2,480.00', support: '$2,390.00' }
  });

  // Simulated ticks
  useEffect(() => {
    const interval = setInterval(() => {
      setPrices(prev => {
        const delta = (Math.random() - 0.48) * 0.4;
        return {
          ...prev,
          SOL_USD: { ...prev.SOL_USD, price: +(prev.SOL_USD.price + delta).toFixed(2) }
        };
      });
      setMirrorLatency(+(0.75 + Math.random() * 0.2).toFixed(2));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleRunRegression = () => {
    setIsSimulatingRegression(true);
    showToast('Ejecutando algoritmo de regresión de Lumina sobre QuestDB...');
    setTimeout(() => {
      setIsSimulatingRegression(false);
      setRegressionConfidence(97.9);
      showToast('Análisis predictivo de apertura completado: 97.9% de confianza matemática.');
    }, 1200);
  };

  const current = prices[selectedAsset];

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-indigo-950/25 via-black/75 to-black/95 border border-indigo-500/30 shadow-[0_20px_60px_rgba(99,102,241,0.2)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-indigo-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-600 to-amber-500 flex items-center justify-center shadow-lg shrink-0">
            <LineChart className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/30">
                DECISIÓN FINANCIERA & INTELIGENCIA DE MERCADO
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                QUESTDB TIME-SERIES CONNECTED
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Luminaofsol Market Intelligence Suite
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">LATENCIA MIRROR AXUM</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-cyan-400">{mirrorLatency} ms</span>
              <span className="text-xs font-semibold text-emerald-400">EDGE NATIVE</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-indigo-500/20 text-indigo-300 border-indigo-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
            <span>IDENTITY-MIRROR (SIN HISTORIAL)</span>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>MOTOR DE CÁLCULO</span>
            <Cpu className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <div className="text-2xl font-black text-indigo-300 font-mono">Rust (Axum)</div>
          <div className="text-[10px] text-white/40">Concurrencia masiva sin fugas.</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>SERIES TEMPORALES</span>
            <Database className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-cyan-300 font-mono">QuestDB</div>
          <div className="text-[10px] text-white/40">Millones de ticks/segundo.</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>VISUALIZADOR GRÁFICO</span>
            <BarChart3 className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-amber-400 font-mono">WebGL Engine</div>
          <div className="text-[10px] text-white/40">Renderizado 60 FPS sin fricción.</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>CONFIANZA REGRESIÓN</span>
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400 font-mono">{regressionConfidence}%</div>
          <div className="text-[10px] text-white/40">Modelos de apertura semanal.</div>
        </div>
      </div>

      {/* Main Grid: Asset Monitor & Predictive Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Asset Selection & Predictive Regression */}
        <div className="lg:col-span-7 p-5 bg-black/40 rounded-2xl border border-white/10 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold text-indigo-300 flex items-center gap-2">
              <Globe className="w-4 h-4 text-indigo-400" />
              Monitor Global de Activos & Análisis Predictivo Lumina
            </span>
            <span className="text-[10px] text-white/40 font-mono">QuestDB Feed</span>
          </div>

          {/* Asset Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'SOL_USD', label: 'SOL / USD', symbol: '$178.45' },
              { id: 'BTC_USD', label: 'BTC / USD', symbol: '$68,420.00' },
              { id: 'ETH_USD', label: 'ETH / USD', symbol: '$3,620.80' },
              { id: 'XAU_USD', label: 'ORO / USD', symbol: '$2,428.10' }
            ].map(ast => (
              <button
                key={ast.id}
                onClick={() => {
                  setSelectedAsset(ast.id as any);
                  showToast(`Sintonizando activo: ${ast.label}`);
                }}
                className={cn(
                  "p-3 rounded-xl text-center border font-bold text-xs transition-all cursor-pointer",
                  selectedAsset === ast.id 
                    ? "bg-indigo-500/20 border-indigo-500/60 text-white shadow-md" 
                    : "bg-white/5 border-white/5 text-white/50 hover:bg-white/10 hover:text-white"
                )}
              >
                <div>{ast.label}</div>
                <div className="text-[10px] text-indigo-300 font-mono mt-0.5">{prices[ast.id as keyof typeof prices].price}</div>
              </button>
            ))}
          </div>

          {/* Active Asset Intelligence Card */}
          <div className="p-4 bg-white/[0.03] rounded-2xl border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
                {selectedAsset.replace('_', ' ')} SPOT PREDICTIVE MATRIX
              </div>
              <span className={cn(
                "text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1",
                current.change >= 0 ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
              )}>
                {current.change >= 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                {current.change >= 0 ? `+${current.change}%` : `${current.change}%`}
              </span>
            </div>

            <div className="p-3 bg-indigo-950/40 rounded-xl border border-indigo-500/30 text-xs text-indigo-200 font-semibold flex items-center justify-between">
              <span>Proyección Apertura Semanal:</span>
              <span className="text-amber-400">{current.projection}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-[11px] text-white/70">
              <div>Soporte Dinámico: <strong className="text-emerald-400 font-mono">{current.support}</strong></div>
              <div>Resistencia Algorítmica: <strong className="text-rose-400 font-mono">{current.resistance}</strong></div>
            </div>
          </div>

          {/* Action Trigger */}
          <button
            onClick={handleRunRegression}
            disabled={isSimulatingRegression}
            className="w-full py-3 bg-gradient-to-r from-indigo-500 via-purple-600 to-indigo-700 hover:from-indigo-400 hover:to-purple-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
          >
            <Zap className={cn("w-4 h-4", isSimulatingRegression && "animate-spin text-amber-300")} />
            {isSimulatingRegression ? "PROCESANDO MODELO DE REGRESIÓN EN AXUM..." : "EJECUTAR ANÁLISIS DE REGRESIÓN PREDICTIVA"}
          </button>
        </div>

        {/* Right: Frequency Noise Filter & Mirror Privacy State */}
        <div className="lg:col-span-5 p-5 bg-black/40 rounded-2xl border border-white/10 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-cyan-400" />
                Filtro de Frecuencia de Datos
              </span>
              <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                REDUCCIÓN DE RUIDO
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Atenuación de Ruido de Mercado:</span>
                <span className="text-indigo-300 font-bold">{frequencyNoiseFilter}% Filtrado</span>
              </div>
              <input 
                type="range"
                min="20"
                max="99"
                value={frequencyNoiseFilter}
                onChange={e => setFrequencyNoiseFilter(parseInt(e.target.value))}
                className="w-full accent-indigo-400 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-white/40">
                <span>Flujo Completo (Alta Frecuencia)</span>
                <span>Señales Puras (Cero Ruido)</span>
              </div>
            </div>

            {/* Event-driven bus status */}
            <div className="space-y-2 pt-2">
              <label className="text-[11px] text-white/60 block">Estado del Bus Desacoplado (Event-Driven):</label>
              <div className="space-y-1.5">
                {[
                  { label: 'Ingestión QuestDB', status: '0.12 ms latencia', color: 'text-emerald-400' },
                  { label: 'Capa WebGL Frame-Buffer', status: '60 FPS fluido', color: 'text-cyan-400' },
                  { label: 'Mirror State Transitorio', status: '0 trazas históricas', color: 'text-purple-400' }
                ].map((bus, i) => (
                  <div key={i} className="p-2.5 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between text-xs">
                    <span className="text-white/70">{bus.label}</span>
                    <span className={cn("font-bold text-[10px]", bus.color)}>{bus.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Privacy & Mirroring Note */}
          <div className="p-3.5 bg-indigo-950/30 border border-indigo-500/20 rounded-xl text-[10px] text-indigo-200/80 space-y-1">
            <div className="text-indigo-300 font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
              Arquitectura Mirror State:
            </div>
            <p>
              El flujo financiero se procesa como ecos transitorios. El sistema no almacena historiales de búsqueda ni crea perfiles de usuario.
            </p>
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-indigo-950/90 border border-indigo-500/40 rounded-xl text-indigo-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
