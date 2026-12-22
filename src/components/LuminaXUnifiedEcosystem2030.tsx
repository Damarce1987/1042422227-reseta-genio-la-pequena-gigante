import React, { useState } from 'react';
import { 
  Coins, 
  TrendingUp, 
  ShieldCheck, 
  Layers, 
  Cpu, 
  Activity, 
  Zap, 
  Sliders, 
  Sparkles, 
  CheckCircle2, 
  Lock, 
  Wallet, 
  Building2, 
  RefreshCw, 
  ArrowUpRight, 
  ArrowDownRight, 
  PieChart, 
  Globe, 
  Bot, 
  Eye 
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaXUnifiedEcosystem2030 = () => {
  const [activeStreamTab, setActiveStreamTab] = useState<'ALL' | 'CREACION' | 'OPERACION' | 'SOBERANIA' | 'TECNOLOGICA'>('ALL');
  const [simulationScenario, setSimulationScenario] = useState<'BASE_2030' | 'EXPANSION_GLOBAL' | 'QUANTUM_BOOST'>('EXPANSION_GLOBAL');
  const [frequencyFilter, setFrequencyFilter] = useState<number>(92);
  const [isPredicting, setIsPredicting] = useState<boolean>(false);
  const [mineraleAiStatus, setMineraleAiStatus] = useState<string>('CONVERGENCIA ÓPTIMA');
  const [totalEcosystemLiquidity, setTotalEcosystemLiquidity] = useState<number>(14850920.40);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleRunPredictiveAi = () => {
    setIsPredicting(true);
    showToast('Ejecutando inferencia predictiva MINERALE AI en NestJS + Redis...');
    setTimeout(() => {
      setIsPredicting(false);
      setTotalEcosystemLiquidity(prev => prev + 128450.75);
      showToast('Simulación 2030 completada: +$128,450.75 USD optimizados en flujo soberano.');
    }, 1200);
  };

  const businessNodes = [
    { id: 'NODE-001', name: 'Hub Cuántico Industrial Santiago', category: 'Soberanía Minera', health: '99.8%', flow24h: '+$34,850.00' },
    { id: 'NODE-042', name: 'Almacén Frío Soberano Zurich', category: 'Custodia TEE', health: '100%', flow24h: '+$82,100.50' },
    { id: 'NODE-128', name: 'Red de Oráculos Geodésicos Tokio', category: 'Infraestructura', health: '99.4%', flow24h: '+$19,420.00' },
    { id: 'NODE-299', name: 'Matriz de Síntesis de Materiales', category: 'Tecnológica', health: '98.9%', flow24h: '+$45,200.00' }
  ];

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-amber-950/25 via-black/75 to-black/95 border border-amber-500/30 shadow-[0_20px_60px_rgba(245,158,11,0.25)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-amber-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-700 flex items-center justify-center shadow-lg shrink-0">
            <Coins className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                ECONOMÍA CUÁNTICA & FLUJOS 2030
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                300 PUNTOS DE NEGOCIO ACTIVOS
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              LuminaX 2030 Unified Ecosystem
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">BALANCE TOTAL DE WALLET UNIFICADA</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-amber-400">${totalEcosystemLiquidity.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              <span className="text-xs font-semibold text-emerald-400 flex items-center">
                <ArrowUpRight className="w-3.5 h-3.5" /> +18.4%
              </span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-amber-500/20 text-amber-300 border-amber-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>LUMINA IDENTITY (ZKP + RBAC)</span>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>MOTOR DE REGALÍAS</span>
            <PieChart className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-amber-300 font-mono">4 Canales</div>
          <div className="text-[10px] text-white/40">Creación, Operación, Soberanía, Tech.</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>PREDICCIÓN MINERALE AI</span>
            <Bot className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-cyan-400 font-mono">99.1%</div>
          <div className="text-[10px] text-white/40">Precisión de flujos hacia 2030.</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>BACKEND DISTRIBUIDO</span>
            <Cpu className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400 font-mono">NestJS + Redis</div>
          <div className="text-[10px] text-white/40">Microservicios orientados a eventos.</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>ISOLACIÓN DE DATOS</span>
            <Lock className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="text-2xl font-black text-purple-300 font-mono">Mirroring Core</div>
          <div className="text-[10px] text-white/40">Cero persistencia de intención.</div>
        </div>
      </div>

      {/* Main Grid: Multi-Stream Royalties & 300 Business Points */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Royalties & Smart Wallet Breakdown */}
        <div className="lg:col-span-7 p-5 bg-black/40 rounded-2xl border border-white/10 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold text-amber-300 flex items-center gap-2">
              <Wallet className="w-4 h-4 text-amber-400" />
              Wallet Unificada & Motor Multi-Fuente de Regalías
            </span>
            <span className="text-[10px] text-white/40 font-mono">Prisma ORM + Redis Cache</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'CREACION', label: '1. Creación', share: '30%', color: 'border-cyan-500/40 text-cyan-300' },
              { id: 'OPERACION', label: '2. Operación', share: '25%', color: 'border-emerald-500/40 text-emerald-300' },
              { id: 'SOBERANIA', label: '3. Soberanía', share: '25%', color: 'border-amber-500/40 text-amber-300' },
              { id: 'TECNOLOGICA', label: '4. Tecnológica', share: '20%', color: 'border-purple-500/40 text-purple-300' }
            ].map(stream => (
              <div key={stream.id} className={cn("p-3 bg-white/5 rounded-xl border text-center space-y-1", stream.color)}>
                <div className="text-[10px] font-bold uppercase">{stream.label}</div>
                <div className="text-lg font-black text-white">{stream.share}</div>
                <div className="text-[9px] text-white/40">Flujo Automático</div>
              </div>
            ))}
          </div>

          {/* Scenario Selector & MINERALE AI trigger */}
          <div className="space-y-3 pt-2">
            <label className="text-[11px] text-white/60 block">Escenario de Proyección 2030 (Synthesis Engine):</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'BASE_2030', label: 'Base 2030', desc: 'Rendimiento estándar' },
                { id: 'EXPANSION_GLOBAL', label: 'Expansión 300 Pts', desc: 'Despliegue total' },
                { id: 'QUANTUM_BOOST', label: 'Quantum Boost', desc: 'Máxima aceleración' }
              ].map(sc => (
                <button
                  key={sc.id}
                  onClick={() => setSimulationScenario(sc.id as any)}
                  className={cn(
                    "p-2.5 rounded-xl text-left border transition-all cursor-pointer",
                    simulationScenario === sc.id 
                      ? "bg-amber-500/20 border-amber-500/60 text-white shadow-md" 
                      : "bg-white/5 border-white/5 text-white/50 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <div className="text-xs font-bold text-amber-300">{sc.label}</div>
                  <div className="text-[9px] text-white/40">{sc.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleRunPredictiveAi}
            disabled={isPredicting}
            className="w-full py-3 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-yellow-400 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
          >
            <Zap className={cn("w-4 h-4", isPredicting && "animate-spin text-black")} />
            {isPredicting ? "EJECUTANDO MINERALE AI EN REDIS CLUSTER..." : "SIMULAR PREDICCIÓN DE FLUJOS MINERALE AI 2030"}
          </button>
        </div>

        {/* Right: 300 Business Nodes & Frequency Middleware */}
        <div className="lg:col-span-5 p-5 bg-black/40 rounded-2xl border border-white/10 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-400" />
                Muestra de Red (300 Puntos de Negocio)
              </span>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                TRAZABILIDAD TOTAL
              </span>
            </div>

            <div className="space-y-2">
              {businessNodes.map((node, i) => (
                <div key={i} className="p-2.5 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <span className="text-[9px] px-1.5 py-0.2 rounded bg-white/10 text-white/60">{node.id}</span>
                      {node.name}
                    </div>
                    <div className="text-[10px] text-white/40">{node.category} · Salud {node.health}</div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 font-mono">
                    {node.flow24h}
                  </span>
                </div>
              ))}
            </div>

            {/* Frequency Middleware */}
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Middleware de Filtro de Frecuencia:</span>
                <span className="text-amber-400 font-bold">{frequencyFilter}% Blindaje</span>
              </div>
              <input 
                type="range"
                min="50"
                max="99"
                value={frequencyFilter}
                onChange={e => setFrequencyFilter(parseInt(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Ethical Mirroring Note */}
          <div className="p-3.5 bg-amber-950/30 border border-amber-500/20 rounded-xl text-[10px] text-amber-200/80 space-y-1">
            <div className="text-amber-300 font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              Soberanía y Protocolo Mirroring:
            </div>
            <p>
              Procesamiento de ecos de datos sin almacenamiento de intención personal. La Wallet Unificada distribuye los flujos de forma matemáticamente inmutable.
            </p>
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-amber-950/90 border border-amber-500/40 rounded-xl text-amber-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
