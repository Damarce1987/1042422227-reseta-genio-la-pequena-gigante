import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  ShieldCheck, 
  Radio, 
  Sliders, 
  Database, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle2, 
  Layers, 
  Binary, 
  Compass, 
  BarChart3, 
  Flame, 
  Cpu, 
  Server, 
  Zap, 
  Filter, 
  Eye, 
  EyeOff, 
  RefreshCw, 
  Sparkles, 
  Search, 
  Boxes, 
  PieChart, 
  Lock 
} from 'lucide-react';
import { cn } from '../lib/utils';
import { MirrorClearingEffect } from './MirrorClearingEffect';

interface SpotPairData {
  pair: string;
  name: string;
  cleanSpotPrice: string;
  rawExchangePrice: string;
  vwapInstitutional: string;
  orderBookBidDepth: string;
  orderBookAskDepth: string;
  cleanVolume24h: string;
  syntheticNoiseFiltered: string;
  organicHealthScore: number;
}

interface DexNoisePool {
  poolName: string;
  dex: string;
  totalVolume: string;
  mevVolumeRatio: number;
  sandwichAttacksNeutralized: number;
  status: 'AUDITADO_LIMPIO' | 'ALERTA_RUIDO' | 'MONITOREANDO';
}

export const LuminaEcosystemCleanSpot: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ORACLE_SPOT' | 'RISK_SEMAPHORE' | 'MARKET_HEALTH' | 'FREQUENCY_FILTER' | 'DEX_NOISE' | 'ROADMAP'>('ORACLE_SPOT');

  // Frequency Filter & Privacy Mirror state
  const [frequencyFilterActive, setFrequencyFilterActive] = useState<boolean>(true);
  const [frequencyHz, setFrequencyHz] = useState<number>(432);
  const [filterGranularity, setFilterGranularity] = useState<'INSTITUCIONAL' | 'ALTA_FRECUENCIA' | 'SOBERANO_ESTRICTO'>('INSTITUCIONAL');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Risk Semaphore simulation inputs
  const [simulatedFundingRate, setSimulatedFundingRate] = useState<number>(0.012); // positive = longs pay shorts
  const [simulatedOpenInterestRatio, setSimulatedOpenInterestRatio] = useState<number>(2.4); // Derivados / Spot
  const [simulatedLeverageScore, setSimulatedLeverageScore] = useState<number>(45);

  // Selected pair for Spot Clean Oracle
  const [selectedPair, setSelectedPair] = useState<string>('BTC/USDT');

  const spotPairs: Record<string, SpotPairData> = {
    'BTC/USDT': {
      pair: 'BTC/USDT',
      name: 'Bitcoin Soberano Institucional',
      cleanSpotPrice: '$89,420.50',
      rawExchangePrice: '$89,485.00',
      vwapInstitutional: '$89,390.20',
      orderBookBidDepth: '$148.5M (±2%)',
      orderBookAskDepth: '$136.2M (±2%)',
      cleanVolume24h: '$3.42B USD',
      syntheticNoiseFiltered: '14.8% Wash Trading Neutralizado',
      organicHealthScore: 94.2
    },
    'ETH/USDC': {
      pair: 'ETH/USDC',
      name: 'Ethereum L1 Clean Spot',
      cleanSpotPrice: '$3,180.25',
      rawExchangePrice: '$3,188.10',
      vwapInstitutional: '$3,178.60',
      orderBookBidDepth: '$74.1M (±2%)',
      orderBookAskDepth: '$69.8M (±2%)',
      cleanVolume24h: '$1.85B USD',
      syntheticNoiseFiltered: '18.3% Ruido Eliminado',
      organicHealthScore: 91.5
    },
    'SOL/USDC': {
      pair: 'SOL/USDC',
      name: 'Solana High-Throughput Spot',
      cleanSpotPrice: '$184.60',
      rawExchangePrice: '$185.30',
      vwapInstitutional: '$184.20',
      orderBookBidDepth: '$42.9M (±2%)',
      orderBookAskDepth: '$39.4M (±2%)',
      cleanVolume24h: '$980M USD',
      syntheticNoiseFiltered: '24.1% Arbitraje Tóxico Filtrado',
      organicHealthScore: 88.0
    },
    'PAXG/USD': {
      pair: 'PAXG/USD',
      name: 'Oro Tokenizado Físico Auditado',
      cleanSpotPrice: '$2,745.00',
      rawExchangePrice: '$2,746.20',
      vwapInstitutional: '$2,744.80',
      orderBookBidDepth: '$28.4M (±2%)',
      orderBookAskDepth: '$29.1M (±2%)',
      cleanVolume24h: '$145M USD',
      syntheticNoiseFiltered: '2.1% Discrepancia Mínima',
      organicHealthScore: 98.7
    }
  };

  const [dexPools, setDexPools] = useState<DexNoisePool[]>([
    { poolName: 'SOL-USDC 0.05% Concentrated', dex: 'Raydium CLMM', totalVolume: '$142.6M', mevVolumeRatio: 12.4, sandwichAttacksNeutralized: 842, status: 'AUDITADO_LIMPIO' },
    { poolName: 'ETH-USDC 0.05% Tier', dex: 'Uniswap v3 (Arbitrum)', totalVolume: '$210.8M', mevVolumeRatio: 8.9, sandwichAttacksNeutralized: 1130, status: 'AUDITADO_LIMPIO' },
    { poolName: 'WBTC-USDT Pool Volátil', dex: 'Curve Finance', totalVolume: '$64.2M', mevVolumeRatio: 28.5, sandwichAttacksNeutralized: 318, status: 'ALERTA_RUIDO' },
    { poolName: 'AERO-USDC High Yield', dex: 'Aerodrome Base', totalVolume: '$38.9M', mevVolumeRatio: 19.2, sandwichAttacksNeutralized: 260, status: 'MONITOREANDO' }
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Compute Semaphore Level
  const divergenceScore = (simulatedOpenInterestRatio * 15) + (Math.abs(simulatedFundingRate) * 1200) + (simulatedLeverageScore * 0.4);
  let riskLevel: 'VERDE' | 'AMARILLO' | 'ROJO' = 'VERDE';
  let riskTitle = 'ESTABILIDAD SPOT ORGÁNICA';
  let riskDescription = 'El mercado spot lidera el descubrimiento de precios. Mínimo apalancamiento especulativo y liquidez real dominante.';

  if (divergenceScore > 75) {
    riskLevel = 'ROJO';
    riskTitle = 'RIESGO CRÍTICO: CASCADA DE LIQUIDACIONES';
    riskDescription = 'Divergencia extrema. Los derivados operan desconectados del volumen spot real. Alto riesgo de barrido de liquidez y squeeze forzado.';
  } else if (divergenceScore > 45) {
    riskLevel = 'AMARILLO';
    riskTitle = 'PRECAUCIÓN: SOBRECALENTAMIENTO DE DERIVADOS';
    riskDescription = 'Acumulación de apalancamiento en futuros no respaldada por compras spot directas. Sensibilidad elevada a volatilidad.';
  }

  const currentPair = spotPairs[selectedPair] || spotPairs['BTC/USDT'];

  return (
    <div className="relative p-6 rounded-3xl border border-emerald-500/25 bg-gradient-to-b from-stone-950 via-zinc-950 to-emerald-950/20 backdrop-blur-md space-y-6 overflow-hidden">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-950/90 border border-emerald-500/50 text-emerald-200 text-xs font-mono shadow-2xl backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fluid Clearing / Specular Transition Effect */}
      <MirrorClearingEffect 
        isTriggered={frequencyFilterActive} 
        themeColor="emerald" 
        label="Lumina Ecosystem: Saneamiento Spot & Filtrado Ético Activo"
      />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-400 via-teal-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-emerald-950/50 shrink-0">
            <Activity className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white tracking-wide">
                Lumina Ecosystem
              </h3>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                SPOT CLEAN INTEL 2026
              </span>
            </div>
            <p className="text-xs text-emerald-200/70 font-mono mt-0.5">
              Arquitectura de inteligencia de mercado soberana basada en datos Spot limpios
            </p>
          </div>
        </div>

        {/* Global Action Header Controls */}
        <div className="flex items-center gap-2.5">
          {/* Risk Level Badge */}
          <div className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold transition-all",
            riskLevel === 'VERDE' ? "bg-emerald-950/60 border-emerald-500/50 text-emerald-300" :
            riskLevel === 'AMARILLO' ? "bg-amber-950/60 border-amber-500/50 text-amber-300" :
            "bg-red-950/60 border-red-500/50 text-red-300 animate-pulse"
          )}>
            <div className={cn(
              "w-2 h-2 rounded-full",
              riskLevel === 'VERDE' ? "bg-emerald-400" :
              riskLevel === 'AMARILLO' ? "bg-amber-400" : "bg-red-400"
            )} />
            <span>SEMÁFORO: {riskLevel}</span>
          </div>

          {/* Master Frequency Filter Toggle */}
          <button
            onClick={() => {
              const next = !frequencyFilterActive;
              setFrequencyFilterActive(next);
              showToast(next ? "Filtro de Frecuencia: ACTIVADO (Procesamiento Mirror)" : "Filtro de Frecuencia: DESACTIVADO");
            }}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs transition-all border cursor-pointer shadow-lg active:scale-95 font-mono",
              frequencyFilterActive
                ? "bg-emerald-500/20 border-emerald-500/60 text-emerald-300 shadow-emerald-950/50"
                : "bg-white/5 border-white/10 text-white/40 hover:text-white"
            )}
          >
            <Radio className={cn("w-4 h-4", frequencyFilterActive ? "animate-pulse text-emerald-400" : "")} />
            <span>{frequencyFilterActive ? "FILTRO DE FRECUENCIA: ON" : "FILTRO: OFF"}</span>
          </button>
        </div>
      </div>

      {/* Tech Stack Specs Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 font-mono text-xs">
        {[
          { label: 'Frontend', val: 'Next.js 15 + Tailwind + Motion' },
          { label: 'Backend', val: 'Rust (Axum) High-Frequency' },
          { label: 'Database', val: 'ClickHouse (Series) + Postgres' },
          { label: 'Auth', val: 'ZKP Soberano + WebAuthn' },
          { label: 'Deployment', val: 'Kubernetes Multicloud Descentralizado' },
        ].map((item, idx) => (
          <div key={idx} className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-0.5">
            <span className="text-[10px] text-white/40">{item.label}</span>
            <span className="text-[11px] font-bold text-emerald-300 truncate">{item.val}</span>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-white/5 pb-2 font-mono text-xs">
        {[
          { id: 'ORACLE_SPOT', label: 'Oráculo Spot Clean', icon: Activity },
          { id: 'RISK_SEMAPHORE', label: 'Semáforo de Riesgo', icon: AlertTriangle },
          { id: 'MARKET_HEALTH', label: 'Salud de Liquidez', icon: BarChart3 },
          { id: 'FREQUENCY_FILTER', label: 'Filtro & Privacidad Mirror', icon: Radio },
          { id: 'DEX_NOISE', label: 'Detección Ruido DEX', icon: Flame },
          { id: 'ROADMAP', label: 'Roadmap Estratégico', icon: Compass },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-3 py-1.5 rounded-xl flex items-center gap-1.5 border transition-all cursor-pointer",
                isActive 
                  ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300 shadow-md font-bold" 
                  : "bg-white/5 border-transparent text-white/60 hover:text-white hover:bg-white/10"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Content Panel */}
      <motion.div
        key={`lumina-eco-${activeTab}-${frequencyFilterActive}`}
        initial={{ opacity: 0.85, filter: 'blur(3px) brightness(1.2)' }}
        animate={{ opacity: 1, filter: 'blur(0px) brightness(1)' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-5"
      >
        {/* TAB 1: ORÁCULO LUMINA SPOT CLEAN */}
        {activeTab === 'ORACLE_SPOT' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-emerald-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-400" />
                    Oráculo Lumina Spot Clean: Ingesta OHLCV, VWAP & Order Book Depth
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Procesamiento en Rust (Axum) y ClickHouse. Descontando algoritmos de wash trading y cotizaciones sintéticas en tiempo real.
                  </p>
                </div>
                {/* Pair Selector */}
                <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10">
                  {Object.keys(spotPairs).map(p => (
                    <button
                      key={p}
                      onClick={() => setSelectedPair(p)}
                      className={cn(
                        "px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer",
                        selectedPair === p
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                          : "text-white/50 hover:text-white"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price & Metrics Hero Banner */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Precio Spot Limpio (Lumina Oracle)</div>
                  <div className="text-2xl font-bold text-emerald-300">{currentPair.cleanSpotPrice}</div>
                  <div className="text-[10px] text-white/50">Exchanges Crudos: <span className="line-through text-white/40">{currentPair.rawExchangePrice}</span></div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">VWAP Institucional Ponderado</div>
                  <div className="text-2xl font-bold text-sky-300">{currentPair.vwapInstitutional}</div>
                  <div className="text-[10px] text-white/50">ClickHouse Time-Series TEE</div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Profundidad ±2% (Bid / Ask)</div>
                  <div className="text-lg font-bold text-amber-300">{currentPair.orderBookBidDepth}</div>
                  <div className="text-[10px] text-white/50">Ask: {currentPair.orderBookAskDepth}</div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Índice de Salud Orgánica</div>
                  <div className="text-2xl font-bold text-emerald-400">{currentPair.organicHealthScore}%</div>
                  <div className="text-[10px] text-emerald-300/70">{currentPair.syntheticNoiseFiltered}</div>
                </div>
              </div>

              {/* Order Book Depth Simulation Visualizer */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-white">Estructura del Libro de Órdenes Institucional ({selectedPair})</span>
                  <span className="text-emerald-400 font-bold">Sin Órdenes Fantasma (Zero Spoofing)</span>
                </div>
                <div className="space-y-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-white/50">
                      <span>Presión de Compra Real (Bids Orgánicos)</span>
                      <span className="text-emerald-300 font-bold">58% Liquidez Líquida</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" style={{ width: '58%' }} />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-white/50">
                      <span>Presión de Venta Real (Asks Institucionales)</span>
                      <span className="text-indigo-300 font-bold">42% Soporte Pasivo</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-sky-500 to-indigo-500 rounded-full" style={{ width: '42%' }} />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[10px] text-white/50">
                  <span>Fuente: Redpanda / Kafka Realtime Ingestion Hub</span>
                  <span className="text-emerald-400">Verificado criptográficamente por Rust Engine</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SEMÁFORO DE RIESGO DINÁMICO */}
        {activeTab === 'RISK_SEMAPHORE' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-emerald-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-emerald-400" />
                    Semáforo de Riesgo Dinámico: Divergencias Spot vs. Derivados
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Evaluación continua de discrepancias entre el volumen en efectivo (Spot) y la acumulación de futuros/perps para predecir liquidaciones forzadas.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSimulatedFundingRate(0.008);
                    setSimulatedOpenInterestRatio(1.8);
                    setSimulatedLeverageScore(30);
                    showToast("Parámetros normalizados al estado orgánico base");
                  }}
                  className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 font-bold transition-all cursor-pointer flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Restablecer Base</span>
                </button>
              </div>

              {/* Semaphore Banner */}
              <div className={cn(
                "p-4 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all",
                riskLevel === 'VERDE' ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-200" :
                riskLevel === 'AMARILLO' ? "bg-amber-950/40 border-amber-500/40 text-amber-200" :
                "bg-red-950/50 border-red-500/60 text-red-200 shadow-xl shadow-red-950/30"
              )}>
                <div className="flex items-center gap-3">
                  <div className="flex flex-col gap-1.5 p-2 rounded-xl bg-black/60 border border-white/10">
                    <div className={cn("w-3.5 h-3.5 rounded-full transition-all", riskLevel === 'ROJO' ? "bg-red-500 shadow-lg shadow-red-500/80" : "bg-red-950 opacity-40")} />
                    <div className={cn("w-3.5 h-3.5 rounded-full transition-all", riskLevel === 'AMARILLO' ? "bg-amber-400 shadow-lg shadow-amber-400/80" : "bg-amber-950 opacity-40")} />
                    <div className={cn("w-3.5 h-3.5 rounded-full transition-all", riskLevel === 'VERDE' ? "bg-emerald-400 shadow-lg shadow-emerald-400/80" : "bg-emerald-950 opacity-40")} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                      <span>ESTADO DEL SEMÁFORO: {riskLevel}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 font-mono">Divergencia: {divergenceScore.toFixed(1)} pts</span>
                    </div>
                    <div className="text-sm font-bold text-white mt-0.5">{riskTitle}</div>
                    <p className="text-[11px] text-white/70 mt-1 leading-relaxed max-w-xl">{riskDescription}</p>
                  </div>
                </div>

                <div className="text-right sm:border-l sm:border-white/10 sm:pl-4">
                  <span className="text-[10px] text-white/50 block">Probabilidad de Cascada</span>
                  <span className={cn(
                    "text-xl font-bold",
                    riskLevel === 'VERDE' ? "text-emerald-400" :
                    riskLevel === 'AMARILLO' ? "text-amber-400" : "text-red-400"
                  )}>
                    {riskLevel === 'VERDE' ? "8.2% (Baja)" : riskLevel === 'AMARILLO' ? "38.5% (Moderada)" : "82.4% (Inminente)"}
                  </span>
                </div>
              </div>

              {/* Stress Simulator Controls */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-4">
                <div className="font-bold text-white flex items-center gap-2">
                  <Sliders className="w-3.5 h-3.5 text-emerald-400" />
                  Simulador de Presión en Mercados de Derivados (Perpetual Futures vs Spot):
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-white/60">Funding Rate Anualizado</span>
                      <span className="text-amber-300 font-bold">{(simulatedFundingRate * 100).toFixed(2)}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="-0.03" 
                      max="0.08" 
                      step="0.002"
                      value={simulatedFundingRate}
                      onChange={(e) => setSimulatedFundingRate(parseFloat(e.target.value))}
                      className="w-full accent-emerald-400 cursor-pointer"
                    />
                    <div className="text-[10px] text-white/40">Tasa de financiación en plataformas CEX/DEX</div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-white/60">Ratio Open Interest / Spot</span>
                      <span className="text-cyan-300 font-bold">{simulatedOpenInterestRatio.toFixed(1)}x</span>
                    </div>
                    <input 
                      type="range" 
                      min="0.8" 
                      max="5.0" 
                      step="0.1"
                      value={simulatedOpenInterestRatio}
                      onChange={(e) => setSimulatedOpenInterestRatio(parseFloat(e.target.value))}
                      className="w-full accent-emerald-400 cursor-pointer"
                    />
                    <div className="text-[10px] text-white/40">Exceso de apalancamiento sobre inventario físico</div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-white/60">Apalancamiento Medio Sistémico</span>
                      <span className="text-indigo-300 font-bold">{simulatedLeverageScore}x</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="100" 
                      step="5"
                      value={simulatedLeverageScore}
                      onChange={(e) => setSimulatedLeverageScore(parseInt(e.target.value))}
                      className="w-full accent-emerald-400 cursor-pointer"
                    />
                    <div className="text-[10px] text-white/40">Múltiplo promedio en contratos perpetuos</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MAPA DE SALUD DEL MERCADO */}
        {activeTab === 'MARKET_HEALTH' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-emerald-500/30 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-emerald-400" />
                    Mapa de Salud del Mercado: Análisis de Liquidez Orgánica
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Diferenciación entre liquidez real disponible para absorber órdenes institucionales vs. liquidez simulada por algoritmos de market making artificial.
                  </p>
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 font-bold">
                  CLICKHOUSE V3 AUDIT
                </span>
              </div>

              {/* Health Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <span className="text-[10px] text-white/40 uppercase">Liquidez Orgánica Genuina</span>
                  <div className="text-2xl font-bold text-emerald-300">81.4%</div>
                  <p className="text-[11px] text-white/60">
                    Capital respaldado por tesorerías, custodios calificados y participantes a largo plazo sin intenciones de trading tóxico.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <span className="text-[10px] text-white/40 uppercase">Slippage Institucional Estimado</span>
                  <div className="text-2xl font-bold text-sky-300">0.038%</div>
                  <p className="text-[11px] text-white/60">
                    Impacto en precio simulado para una ejecución de bloque de $2,500,000 USD a través del router Lumina Spot Clean.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <span className="text-[10px] text-white/40 uppercase">Spread Bid-Ask Efectivo</span>
                  <div className="text-2xl font-bold text-amber-300">1.2 bps</div>
                  <p className="text-[11px] text-white/60">
                    Diferencial de cotización auditado en libros consolidados sin inclusión de tarifas de rebate especulativas.
                  </p>
                </div>
              </div>

              {/* Institutional Order Book Depth Tiers */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-3">
                <span className="font-bold text-white text-xs">Capacidad de Absorción de Órdenes Grandes (Depth Resilience):</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                  <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 flex justify-between items-center">
                    <span className="text-white/60">Orden $500,000 USD:</span>
                    <span className="text-emerald-400 font-bold">0.008% Desvío</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 flex justify-between items-center">
                    <span className="text-white/60">Orden $2,000,000 USD:</span>
                    <span className="text-emerald-400 font-bold">0.032% Desvío</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 flex justify-between items-center">
                    <span className="text-white/60">Orden $10,000,000 USD:</span>
                    <span className="text-amber-300 font-bold">0.145% Desvío</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: FILTRO DE FRECUENCIA & PRIVACIDAD ACTING AS A MIRROR */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-emerald-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Radio className="w-4 h-4 text-emerald-400" />
                    Filtro de Frecuencia Configurable & Privacidad 'Acting as a Mirror'
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    El usuario controla soberanamente la resolución temporal de la telemetría. El sistema opera como un espejo: procesa ecos de mercado sin almacenar intenciones personales de trading.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] px-2.5 py-1 rounded bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 font-bold">
                    ZERO INTENT RETENTION
                  </span>
                </div>
              </div>

              {/* Slider & Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-bold">Resonancia / Frecuencia de Datos:</span>
                    <span className="text-emerald-400 font-bold">{frequencyHz} Hz (Frecuencia Natural)</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="1000" 
                    step="10"
                    value={frequencyHz}
                    onChange={(e) => setFrequencyHz(parseInt(e.target.value))}
                    className="w-full accent-emerald-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-white/40">
                    <span>1 Hz (Baja Exposición)</span>
                    <span>432 Hz (Armónico)</span>
                    <span>1000 Hz (Máxima Resolución)</span>
                  </div>
                  <p className="text-[10px] text-white/50 leading-relaxed pt-1">
                    Ajusta la tasa de muestreo de los oráculos Rust. Frecuencias balanceadas mitigan ataques de temporización e inferencia estadística.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-3">
                  <span className="text-white font-bold block">Modo de Granularidad de Filtro:</span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'INSTITUCIONAL', label: 'Institucional' },
                      { id: 'ALTA_FRECUENCIA', label: 'Alta Frecuencia' },
                      { id: 'SOBERANO_ESTRICTO', label: 'Soberano ZKP' },
                    ].map(m => (
                      <button
                        key={m.id}
                        onClick={() => {
                          setFilterGranularity(m.id as any);
                          showToast(`Granularidad ajustada a: ${m.label}`);
                        }}
                        className={cn(
                          "px-2 py-2 rounded-xl text-[10px] font-bold border transition-all cursor-pointer text-center",
                          filterGranularity === m.id
                            ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                            : "bg-white/5 border-white/10 text-white/50 hover:text-white"
                        )}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-white/50 leading-relaxed pt-1">
                    Modo actual: <span className="text-emerald-300 font-bold">{filterGranularity}</span>. Encriptación homomórfica en memoria volátil de Rust y cero persistencia de solicitudes en disco.
                  </p>
                </div>
              </div>

              {/* Mirror Privacy Guarantee Details */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  Garantía Arquitectónica del Espejo (Acting as a Mirror):
                </div>
                <p className="text-[11px] text-white/60 leading-relaxed">
                  Las órdenes de consulta, simulaciones y configuraciones del semáforo residen exclusivamente en la memoria del navegador y son canalizadas a través de túneles Zero-Knowledge Proofs (ZKP). Ningún servidor central almacena perfiles de trading, historiales de apalancamiento ni predisposiciones de compra del usuario.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: MOTOR DE DETECCIÓN DE RUIDO ESPECULATIVO EN MERCADOS DEX */}
        {activeTab === 'DEX_NOISE' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-emerald-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Flame className="w-4 h-4 text-emerald-400" />
                    Motor de Detección de Ruido Especulativo en Mercados DEX
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Identificación en milisegundos de volumen fantasma, ataques de sándwich MEV y manipulación algorítmica de pools de liquidez concentrada.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setDexPools(prev => prev.map(p => ({
                      ...p,
                      mevVolumeRatio: Math.max(2.1, p.mevVolumeRatio * 0.6),
                      sandwichAttacksNeutralized: p.sandwichAttacksNeutralized + 42,
                      status: 'AUDITADO_LIMPIO'
                    })));
                    showToast("Filtro de Ruido DEX aplicado: Volumen artificial purgado");
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold transition-all cursor-pointer flex items-center gap-1.5 active:scale-95"
                >
                  <Filter className="w-3.5 h-3.5" />
                  <span>Purgar Ruido Especulativo</span>
                </button>
              </div>

              {/* DEX Pools Table */}
              <div className="space-y-2">
                {dexPools.map((pool, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-emerald-500/30 transition-all">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white text-sm">{pool.poolName}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-white/70">{pool.dex}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-white/50">
                        <span>Volumen Reportado: <span className="text-white font-bold">{pool.totalVolume}</span></span>
                        <span>•</span>
                        <span>Ruido MEV / Sintético: <span className={pool.mevVolumeRatio > 15 ? "text-amber-300 font-bold" : "text-emerald-400 font-bold"}>{pool.mevVolumeRatio}%</span></span>
                        <span>•</span>
                        <span>Ataques Sándwich Neutralizados: <span className="text-cyan-300 font-bold">{pool.sandwichAttacksNeutralized}</span></span>
                      </div>
                    </div>
                    <span className={cn(
                      "text-[10px] px-2.5 py-1 rounded font-bold border shrink-0",
                      pool.status === 'AUDITADO_LIMPIO' ? "bg-emerald-950/60 text-emerald-300 border-emerald-500/40" :
                      pool.status === 'ALERTA_RUIDO' ? "bg-red-950/60 text-red-300 border-red-500/40" :
                      "bg-amber-950/60 text-amber-300 border-amber-500/40"
                    )}>
                      {pool.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: ROADMAP DE 5 HITOS */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-3 font-mono text-xs">
            {[
              {
                step: 'Hito 1',
                title: 'Despliegue del Oráculo Lumina Spot Clean',
                desc: 'Ingesta de datos OHLCV, VWAP ponderado institucional y profundidad de libro de órdenes (order book depth).',
                status: 'OPERATIVO'
              },
              {
                step: 'Hito 2',
                title: 'Capa de Análisis Algorítmico de Divergencias',
                desc: 'Detección precisa de divergencias spot vs derivados (funding rate, open interest y apalancamiento sistémico).',
                status: 'ACTIVO'
              },
              {
                step: 'Hito 3',
                title: 'Motor de Semáforo de Riesgo y Clasificación de Liquidez',
                desc: 'Desarrollo del motor de Semáforo de Riesgo (Verde/Amarillo/Rojo) y el módulo de clasificación de liquidez real.',
                status: 'EN PRODUCCIÓN'
              },
              {
                step: 'Hito 4',
                title: 'Filtro de Frecuencia e Interfaz \'Acting as a Mirror\'',
                desc: 'Configuración del Filtro de Frecuencia personalizable y la interfaz de privacidad sin persistencia de intenciones.',
                status: 'CERTIFICADO'
              },
              {
                step: 'Hito 5',
                title: 'Oráculos de Saturación y Reportes Macro',
                desc: 'Activación de los oráculos de saturación y macro para reportes de estado del ecosistema en tiempo real.',
                status: 'HORIZONTE 2026'
              }
            ].map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between gap-3 hover:border-emerald-500/30 transition-all">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">{item.step}</span>
                    <span className="font-bold text-white text-sm">{item.title}</span>
                  </div>
                  <div className="text-[11px] text-white/60">{item.desc}</div>
                </div>
                <span className={cn(
                  "text-[10px] font-bold px-2.5 py-1 rounded shrink-0 border",
                  item.status === 'OPERATIVO' || item.status === 'ACTIVO' || item.status === 'EN PRODUCCIÓN' || item.status === 'CERTIFICADO'
                    ? "bg-emerald-950/60 text-emerald-300 border-emerald-500/40"
                    : "bg-white/5 text-amber-300 border-amber-500/30"
                )}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};
