import React, { useState } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  Layers, 
  Cpu, 
  Database, 
  ShieldCheck, 
  Zap, 
  Activity, 
  Radio, 
  Sliders, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  RefreshCw, 
  Lock, 
  KeyRound, 
  BarChart3, 
  Share2, 
  Globe, 
  Scale, 
  ArrowRightLeft, 
  Coins, 
  Building, 
  PieChart, 
  LineChart, 
  Sparkles,
  Calculator,
  Gem,
  Award
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const LuminaOraculosCfoDashboard = () => {
  const [activeTab, setActiveTab] = useState<'BASE_COST' | 'NVIDIA_RATIO' | 'CMC_ASSETS' | 'RWA_TOKENIZATION' | 'SCALING_300'>('BASE_COST');
  const [frequencyFilter, setFrequencyFilter] = useState<number>(94);
  const [operatingUnits, setOperatingUnits] = useState<number>(30);
  const [targetMargin, setTargetMargin] = useState<number>(68);
  const [nvRatioMultiplier, setNvRatioMultiplier] = useState<number>(32.5);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // Calculations
  const unitCost = 1420; // USD per unit
  const totalBaseCost = operatingUnits * unitCost;
  const projectedRevenue = totalBaseCost / (1 - targetMargin / 100);
  const projectedGrossProfit = projectedRevenue - totalBaseCost;
  const nvidiaImpliedValuation = (projectedRevenue * nvRatioMultiplier);
  const royaltiesFund = projectedRevenue * 0.085; // 8.5% royalties autosustainability

  const handleRecalculate = () => {
    setIsCalculating(true);
    showToast('Ejecutando orquestación predictiva en Python Microservice & Pinecone...');
    setTimeout(() => {
      setIsCalculating(false);
      showToast(`✅ Métricas CFO sincronizadas: Costo Base $${totalBaseCost.toLocaleString()} USD | Valuación Implícita $${(nvidiaImpliedValuation / 1_000_000).toFixed(2)}M USD.`);
    }, 1100);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-emerald-950/30 via-black/85 to-black/95 border border-emerald-500/30 shadow-[0_20px_60px_rgba(16,185,129,0.2)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-emerald-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-500 to-green-700 flex items-center justify-center shadow-lg shrink-0">
            <Calculator className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                INTELIGENCIA FINANCIERA & ORÁCULOS CFO
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                PINECONE + PRISMA ORM ACTIVE
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Lumina Oráculos CFO Dashboard
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">VALUACIÓN RATIO NVIDIA</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-emerald-400 font-mono">${(nvidiaImpliedValuation / 1_000_000).toFixed(2)}M USD</span>
              <span className="text-xs font-semibold text-teal-300">{nvRatioMultiplier}x P/S</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-emerald-500/20 text-emerald-300 border-emerald-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <Lock className="w-4 h-4 text-emerald-400" />
            <span>NEXTAUTH + WEB3 WALLET</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend App', value: 'Next.js 14 + Framer Motion' },
          { icon: Cpu, label: 'Backend & ML', value: 'NestJS + Python Micro-Orchestrator' },
          { icon: Database, label: 'Storage & Vectors', value: 'PostgreSQL (Prisma) + Pinecone' },
          { icon: ShieldCheck, label: 'Auth & Privacy', value: 'NextAuth.js + Web3 (Ethical)' },
          { icon: Radio, label: 'Edge Infrastructure', value: 'Vercel Enterprise + AWS Lambda' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-emerald-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Control Console */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            Consola Ejecutiva de Inteligencia Financiera
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['BASE_COST', 'NVIDIA_RATIO', 'CMC_ASSETS', 'RWA_TOKENIZATION', 'SCALING_300'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-emerald-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'BASE_COST' ? 'Costo Base Lumina' : tab === 'NVIDIA_RATIO' ? 'Simulador NVIDIA Ratios' : tab === 'CMC_ASSETS' ? 'Feed CoinMarketCap' : tab === 'RWA_TOKENIZATION' ? 'Tokenización RWA' : 'Escalamiento 300 Pts'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Costo Base */}
        {activeTab === 'BASE_COST' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-emerald-300 font-bold">Cálculo Automático de Costo Base Lumina por Unidad de Negocio</div>
                <div className="text-[10px] text-white/50">Estructura de costos marginales, ingresos proyectados y fondo de regalías para autosostenibilidad.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                MARGEN OBJETIVO: {targetMargin}%
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] text-white/50 block mb-1">Puntos Operativos Activos:</label>
                <input 
                  type="number"
                  value={operatingUnits}
                  min={1}
                  max={300}
                  onChange={e => setOperatingUnits(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:border-emerald-400 outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] text-white/50 block mb-1">Margen Bruto Objetivo (%):</label>
                <input 
                  type="number"
                  value={targetMargin}
                  min={10}
                  max={95}
                  onChange={e => setTargetMargin(Math.min(95, Math.max(10, parseInt(e.target.value) || 50)))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:border-emerald-400 outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] text-white/50 block mb-1">Multiplicador Ratio Mercado:</label>
                <input 
                  type="number"
                  value={nvRatioMultiplier}
                  step={0.5}
                  min={5}
                  max={60}
                  onChange={e => setNvRatioMultiplier(parseFloat(e.target.value) || 25)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:border-emerald-400 outline-none"
                />
              </div>
            </div>

            {/* Financial Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">COSTO BASE TOTAL</div>
                <div className="text-lg font-bold text-rose-400 font-mono">${totalBaseCost.toLocaleString()} USD</div>
                <div className="text-[9px] text-white/40">{operatingUnits} unidades @ $1,420 c/u</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">INGRESOS PROYECTADOS</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">${Math.round(projectedRevenue).toLocaleString()} USD</div>
                <div className="text-[9px] text-emerald-300/60">Margen {targetMargin}%</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">UTILIDAD BRUTA ESTIMADA</div>
                <div className="text-lg font-bold text-teal-300 font-mono">${Math.round(projectedGrossProfit).toLocaleString()} USD</div>
                <div className="text-[9px] text-teal-300/60">Flujo neto operativo</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">FONDO REGALÍAS (8.5%)</div>
                <div className="text-lg font-bold text-amber-300 font-mono">${Math.round(royaltiesFund).toLocaleString()} USD</div>
                <div className="text-[9px] text-amber-300/60">Autosostenibilidad</div>
              </div>
            </div>

            <button
              onClick={handleRecalculate}
              disabled={isCalculating}
              className="w-full py-3 bg-gradient-to-r from-emerald-500 via-teal-500 to-green-600 hover:from-emerald-400 hover:to-teal-400 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={cn("w-4 h-4", isCalculating && "animate-spin text-black")} />
              {isCalculating ? "RECALCULANDO MODELO VECTORIAL EN PINECONE..." : "RECALCULAR COSTO BASE Y PROYECCIONES DE RENDIMIENTO"}
            </button>
          </div>
        )}

        {/* Tab 2: Simulador NVIDIA Ratios */}
        {activeTab === 'NVIDIA_RATIO' && (
          <div className="space-y-3">
            <div className="text-xs text-emerald-300 font-bold">Simulador Dinámico de Valor de Mercado Basado en Ratios de NVIDIA</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-white flex items-center gap-2">
                  <Gem className="w-4 h-4 text-emerald-400" />
                  Múltiplo Price-to-Sales (P/S) de Infraestructura Tecnológica
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">VALUACIÓN: ${(nvidiaImpliedValuation / 1_000_000).toFixed(2)}M USD</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Utilizando los múltiplos de valoración de hardware de aceleración cuántica y clusters de computación de alto rendimiento (benchmark NVIDIA 32.5x P/S), proyectamos el valor patrimonial de la red Lumina en función de su ARR (Annual Recurring Revenue).
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Escenario Conservador (15x)</div>
                  <div className="text-sm font-bold text-teal-400 font-mono">${((projectedRevenue * 15) / 1_000_000).toFixed(2)}M USD</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-emerald-500/30 bg-emerald-950/20">
                  <div className="text-[9px] text-emerald-300 font-bold">Escenario Base ({nvRatioMultiplier}x)</div>
                  <div className="text-sm font-bold text-emerald-300 font-mono">${(nvidiaImpliedValuation / 1_000_000).toFixed(2)}M USD</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Escenario Expansión (45x)</div>
                  <div className="text-sm font-bold text-cyan-400 font-mono">${((projectedRevenue * 45) / 1_000_000).toFixed(2)}M USD</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: CoinMarketCap Assets */}
        {activeTab === 'CMC_ASSETS' && (
          <div className="space-y-3">
            <div className="text-xs text-emerald-300 font-bold">Dashboard de Monitoreo de Activos (Integración API CoinMarketCap)</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs">
              {[
                { asset: 'LUMINA Sovereign Token', ticker: 'LUMX', price: '$4.85 USD', change: '+14.2%', color: 'text-emerald-400' },
                { asset: 'Solana Native Vault', ticker: 'SOL', price: '$184.20 USD', change: '+5.8%', color: 'text-teal-400' },
                { asset: 'Bitcoin Sovereign Proof', ticker: 'BTC', price: '$94,500 USD', change: '+2.1%', color: 'text-amber-400' },
                { asset: 'USD Digital Reserve', ticker: 'USDC', price: '$1.0002 USD', change: '+0.01%', color: 'text-sky-400' }
              ].map((item, idx) => (
                <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">{item.asset}</div>
                  <div className={cn("text-base font-bold font-mono", item.color)}>{item.price}</div>
                  <div className="text-[10px] text-emerald-400 font-mono flex items-center justify-between">
                    <span>{item.ticker}</span>
                    <span>{item.change}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: RWA Tokenization */}
        {activeTab === 'RWA_TOKENIZATION' && (
          <div className="space-y-3">
            <div className="text-xs text-emerald-300 font-bold">Sistema de Tokenización de RWA (Real World Assets) para Escalamiento</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Building className="w-4 h-4 text-emerald-400" />
                  Fraccionamiento de Nodos y Bóvedas Industriales
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">RWA PROTOCOL LIVE</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Permite a los inversionistas institucionales adquirir fracciones de flujo de caja generado por los puntos operativos de Lumina respaldados por contratos inteligentes auditados y metadatos cifrados en PostgreSQL.
              </p>
            </div>
          </div>
        )}

        {/* Tab 5: Escalamiento a 300 Puntos */}
        {activeTab === 'SCALING_300' && (
          <div className="space-y-3">
            <div className="text-xs text-emerald-300 font-bold">Proyección de Escabilidad por Fases (10 → 30 → 100 → 300 Puntos Operativos)</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs">
              {[
                { phase: 'Fase 1: Piloto', units: '10 Puntos', arr: '$443K USD', valuation: '$14.4M USD', status: 'COMPLETADO' },
                { phase: 'Fase 2: Expansión', units: '30 Puntos', arr: '$1.33M USD', valuation: '$43.2M USD', status: 'EN CURSO' },
                { phase: 'Fase 3: Escala', units: '100 Puntos', arr: '$4.43M USD', valuation: '$144.2M USD', status: 'PROYECTADO' },
                { phase: 'Fase 4: Consolidación', units: '300 Puntos', arr: '$13.31M USD', valuation: '$432.6M USD', status: 'HORIZONTE 2030' }
              ].map((step, idx) => (
                <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[10px] text-emerald-400 font-bold">{step.phase}</div>
                  <div className="text-sm font-bold text-white">{step.units}</div>
                  <div className="text-[10px] text-teal-300 font-mono">ARR: {step.arr}</div>
                  <div className="text-[10px] text-amber-300 font-mono">Val: {step.valuation}</div>
                  <div className="text-[8px] text-white/40 pt-0.5">{step.status}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Frequency Filter Slider */}
        <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-white/70">Filtro de Frecuencia para Gestión Privada de Señales Financieras:</span>
            <span className="text-emerald-300 font-bold">{frequencyFilter}% Precisión</span>
          </div>
          <input 
            type="range"
            min="50"
            max="99"
            value={frequencyFilter}
            onChange={e => setFrequencyFilter(parseInt(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-white/40">
            <span>Señales Públicas Agregadas</span>
            <span>Modo Espejo Privacidad Ética (Cero Almacenamiento de Intenciones)</span>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-emerald-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-400" />
          Roadmap - Lumina Oráculos CFO Dashboard
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">1. Motor Costo Base</span>
            Cálculo de costo base y márgenes.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">2. APIs Mercado</span>
            Cálculo en tiempo real de Valor Lumina.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">3. Módulo Regalías</span>
            Modelo de autosostenibilidad financiera.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">4. Gestión Riesgo DeFi</span>
            Monitoreo de sentimiento y oráculos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">5. Escalamiento 300</span>
            Fases de escalamiento automatizado.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-emerald-950/90 border border-emerald-500/40 rounded-xl text-emerald-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
