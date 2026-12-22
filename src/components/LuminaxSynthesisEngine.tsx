import React, { useState } from 'react';
import { 
  Atom, 
  Cpu, 
  Layers, 
  Zap, 
  ShieldCheck, 
  Database, 
  Activity, 
  Sliders, 
  Sparkles, 
  CheckCircle2, 
  Lock, 
  Radio, 
  Compass, 
  TrendingUp, 
  Globe, 
  Workflow, 
  Clock, 
  ArrowUpRight, 
  BarChart3, 
  RefreshCw, 
  KeyRound, 
  Flame,
  FileCheck
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxSynthesisEngine = () => {
  const [activeTab, setActiveTab] = useState<'SYNTHESIS_MATRIX' | 'RESERVE_LEDGER' | 'FREQUENCY_FILTER' | 'WASM_EDGE'>('SYNTHESIS_MATRIX');
  const [frequencyFilter, setFrequencyFilter] = useState<number>(94);
  const [portfolioRiskWeight, setPortfolioRiskWeight] = useState<number>(35);
  const [selectedAsset, setSelectedAsset] = useState<'GOLD_RWA' | 'LITHIUM_RWA' | 'SOL_RESERVE' | 'TREASURY_TOKEN'>('GOLD_RWA');
  const [isExecutingSynthesis, setIsExecutingSynthesis] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const assetDetails = {
    GOLD_RWA: {
      name: 'Oro Soberano Tokenizado (Au-79 RWA)',
      backing: 'Bóvedas Físicas Certificadas LBMA',
      price: '$2,740.50 / oz',
      confidence: '99.8%',
      color: 'from-amber-400 to-yellow-600',
      oracleProof: 'ZK-Snark Oracles v4.2'
    },
    LITHIUM_RWA: {
      name: 'Litio Grado Batería (Li-3 RWA)',
      backing: 'Salar Atacama / Albemarle Reserves',
      price: '$18,450.00 / Ton',
      confidence: '98.5%',
      color: 'from-cyan-400 to-blue-600',
      oracleProof: 'SurrealDB Graph Proof'
    },
    SOL_RESERVE: {
      name: 'Solana Yield Treasury (SOL-Staked)',
      backing: 'Validadores Nativos Soberanos',
      price: '$182.30 / SOL',
      confidence: '99.2%',
      color: 'from-purple-400 to-indigo-600',
      oracleProof: 'ECN Wasm Node Mesh'
    },
    TREASURY_TOKEN: {
      name: 'Bonos de Reserva Soberana (USDC/RWA)',
      backing: 'Enclaves TEE Descentralizados',
      price: '$1.00 / T-Token',
      confidence: '99.9%',
      color: 'from-emerald-400 to-teal-600',
      oracleProof: 'WebAuthn ZKP Layer'
    }
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleRunSynthesis = () => {
    setIsExecutingSynthesis(true);
    showToast("Ejecutando motor MATRIZ y optimización cuántica en Actix-web (Rust)...");
    setTimeout(() => {
      setIsExecutingSynthesis(false);
      showToast("✅ Síntesis completada con éxito. Cartera optimizada y registrada en Global Reserve Ledger con 0 bytes de rastro de usuario.");
    }, 1200);
  };

  const activeAssetData = assetDetails[selectedAsset];

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-amber-950/20 via-black/80 to-black/95 border border-amber-500/30 shadow-[0_20px_60px_rgba(245,158,11,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-amber-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-amber-700 flex items-center justify-center shadow-lg shrink-0">
            <Atom className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                SISTEMA OPERATIVO FINANCIERO AUTÓNOMO
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                RUST (ACTIX-WEB) & WASM EDGE
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Luminax Synthesis Engine
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">SURREALDB MULTI-MODEL</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-amber-400 font-mono">ACID NATIVO</span>
              <span className="text-xs font-semibold text-emerald-400">GRAPH+RWA</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-amber-500/20 text-amber-300 border-amber-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>ZKP + WEBAUTHN SOBERANO</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend UI', value: 'Next.js 15 + Framer Motion' },
          { icon: Cpu, label: 'Backend High-Perf', value: 'Rust (Actix-web)' },
          { icon: Database, label: 'Multi-Model Database', value: 'SurrealDB (ACID Native)' },
          { icon: Lock, label: 'Ethical Auth', value: 'ZKP + WebAuthn Infra' },
          { icon: Globe, label: 'Deployment Global', value: 'Kubernetes AWS + Wasm Edge' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-amber-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Control Tabs */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Workflow className="w-4 h-4 text-amber-400" />
            Centro de Operaciones Synthesis
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['SYNTHESIS_MATRIX', 'RESERVE_LEDGER', 'FREQUENCY_FILTER', 'WASM_EDGE'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-amber-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'SYNTHESIS_MATRIX' ? 'Motor MATRIZ' : tab === 'RESERVE_LEDGER' ? 'Global Reserve Ledger' : tab === 'FREQUENCY_FILTER' ? 'Filtro de Frecuencia' : 'Wasm Edge Mesh'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Motor MATRIZ */}
        {activeTab === 'SYNTHESIS_MATRIX' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Motor de Predicción MATRIZ & Oráculos RWA en Vivo</div>
                <div className="text-[10px] text-white/50">Síntesis de cartera autónoma con validación de activos del mundo real.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                ORÁCULOS ACTIVOS
              </span>
            </div>

            {/* Asset Selection */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['GOLD_RWA', 'LITHIUM_RWA', 'SOL_RESERVE', 'TREASURY_TOKEN'] as const).map(asset => (
                <button
                  key={asset}
                  onClick={() => setSelectedAsset(asset)}
                  className={cn(
                    "p-3 rounded-xl text-left border transition-all cursor-pointer",
                    selectedAsset === asset
                      ? "bg-amber-500/20 border-amber-500/60 shadow-lg text-white"
                      : "bg-white/5 border-white/5 text-white/50 hover:text-white"
                  )}
                >
                  <div className="text-xs font-bold">{assetDetails[asset].name.split(' (')[0]}</div>
                  <div className="text-[10px] text-amber-300 font-mono mt-0.5">{assetDetails[asset].price}</div>
                </button>
              ))}
            </div>

            {/* Asset Deep Info */}
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-white font-bold">{activeAssetData.name}</span>
                <span className="text-[10px] text-emerald-400 font-bold">Confianza Oracular: {activeAssetData.confidence}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] text-white/70">
                <div>Respaldo Físico: <strong className="text-amber-300">{activeAssetData.backing}</strong></div>
                <div>Prueba Criptográfica: <strong className="text-cyan-300">{activeAssetData.oracleProof}</strong></div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="space-y-1 p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="flex justify-between text-xs">
                  <span className="text-white/60">Ponderación de Riesgo Autónomo:</span>
                  <span className="text-amber-300 font-bold">{portfolioRiskWeight}% Dinámico</span>
                </div>
                <input 
                  type="range"
                  min="10"
                  max="90"
                  value={portfolioRiskWeight}
                  onChange={e => setPortfolioRiskWeight(parseInt(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              <div className="flex items-center">
                <button
                  onClick={handleRunSynthesis}
                  disabled={isExecutingSynthesis}
                  className="w-full py-3 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
                >
                  <Zap className={cn("w-4 h-4", isExecutingSynthesis && "animate-spin text-black")} />
                  {isExecutingSynthesis ? "SINTETIZANDO CON MATRIZ (RUST)..." : "EJECUTAR SÍNTESIS AUTÓNOMA DE CARTERA"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Global Reserve Ledger */}
        {activeTab === 'RESERVE_LEDGER' && (
          <div className="space-y-3">
            <div className="text-xs text-amber-300 font-bold">Global Reserve Ledger - Trazabilidad Inmutable de Activos Soberanos</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {[
                { title: 'Custodia Certificada LBMA', value: '45,280 Oz Au', status: 'ZK-Audit Verified', color: 'text-amber-400' },
                { title: 'Contratos de Futuro Litio', value: '12,500 TM Li', status: 'Smart Contract Locked', color: 'text-cyan-400' },
                { title: 'Reserva Líquida Treasury', value: '$84.2M USDC', status: 'Yield Staked 8.4%', color: 'text-emerald-400' }
              ].map((res, i) => (
                <div key={i} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/50">{res.title}</div>
                  <div className={cn("text-lg font-bold font-mono", res.color)}>{res.value}</div>
                  <div className="text-[9px] text-white/40">{res.status}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Filtro de Frecuencia */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-4">
            <div className="flex justify-between text-xs">
              <span className="text-white/70">Filtro de Frecuencia para Control Absoluto de Información:</span>
              <span className="text-amber-300 font-bold">{frequencyFilter}% Filtrado</span>
            </div>
            <input 
              type="range"
              min="50"
              max="99"
              value={frequencyFilter}
              onChange={e => setFrequencyFilter(parseInt(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="flex justify-between text-[9px] text-white/40">
              <span>Flujo de Datos Puro</span>
              <span>Modo Espejo Privacidad del Yo (Zero-Footprint)</span>
            </div>
            <div className="p-3 bg-amber-950/30 border border-amber-500/20 rounded-xl text-[10px] text-amber-200/80">
              El sistema opera como un 'Espejo Tecnológico' donde los módulos de IA procesan ecos financieros sin almacenar datos personales ni intenciones del usuario en disco.
            </div>
          </div>
        )}

        {/* Tab 4: Wasm Edge Mesh */}
        {activeTab === 'WASM_EDGE' && (
          <div className="space-y-3">
            <div className="text-xs text-amber-300 font-bold">Despliegue en el Borde vía WebAssembly (Wasm) & Kubernetes:</div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
              {[
                { node: 'Wasm Node Tokio', lat: '0.04 ms', state: 'Active' },
                { node: 'Wasm Node Frankfurt', lat: '0.08 ms', state: 'Active' },
                { node: 'Wasm Node Virginia', lat: '0.06 ms', state: 'Active' },
                { node: 'Wasm Node Sao Paulo', lat: '0.12 ms', state: 'Active' }
              ].map((n, idx) => (
                <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/50">{n.node}</div>
                  <div className="text-xs font-bold text-emerald-400">{n.state}</div>
                  <div className="text-[10px] text-amber-300 font-mono">{n.lat} latencia ECN</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-amber-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-400" />
          Roadmap - Luminax Synthesis Engine
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">1. Oráculos RWA</span>
            Ingesta de datos de activos reales y mercado.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">2. Módulo MATRIZ</span>
            Validación de predicciones contra activos reales.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">3. Reserve Ledger</span>
            Fuente de verdad inmutable para el ecosistema.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">4. Filtro Frecuencia</span>
            Exposición controlada de insights y privacidad.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">5. Capa ECN Wasm</span>
            Optimización de ejecución en nodos de borde.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-amber-950/90 border border-amber-500/40 rounded-xl text-amber-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
