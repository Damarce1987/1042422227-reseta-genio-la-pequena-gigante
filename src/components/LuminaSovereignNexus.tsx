import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Globe2, 
  Flame, 
  Layers, 
  KeyRound, 
  Lock, 
  Radio, 
  Zap, 
  RefreshCw, 
  AlertTriangle, 
  Compass, 
  Cpu, 
  Database, 
  Server, 
  ArrowRightLeft, 
  CheckCircle2, 
  EyeOff, 
  Sparkles, 
  Sliders,
  Terminal,
  FileCheck
} from 'lucide-react';
import { cn } from '../lib/utils';
import { MirrorClearingEffect } from './MirrorClearingEffect';
import { GeopoliticalStressTestSimulator } from './GeopoliticalStressTestSimulator';
import { QuantumViz } from './QuantumViz';

interface SovereignJurisdiction {
  id: 'UK' | 'SG' | 'JP' | 'CA';
  name: string;
  flag: string;
  enclave: string;
  legalStatus: string;
  latencyMs: number;
  status: 'ONLINE' | 'ISOLATED' | 'SYNCING';
}

interface MineralAsset {
  id: string;
  name: string;
  code: string;
  reserveEst: string;
  unitPrice: number;
  purity: string;
  custodyVault: string;
}

const JURISDICTIONS: SovereignJurisdiction[] = [
  { id: 'UK', name: 'Londres (Reino Unido)', flag: '🇬🇧', enclave: 'AMD SEV-SNP Baremetal (Equinix LD4)', legalStatus: 'English Common Law Sovereign Trust', latencyMs: 14.2, status: 'ONLINE' },
  { id: 'SG', name: 'Singapur (SG)', flag: '🇸🇬', enclave: 'AWS Nitro Confidential Enclave (SG1)', legalStatus: 'MAS Exempt Non-Custodial Vault', latencyMs: 22.8, status: 'ONLINE' },
  { id: 'JP', name: 'Tokio (Japón)', flag: '🇯🇵', enclave: 'Confidential Baremetal Node (TYO3)', legalStatus: 'METI Strategic Reserve Accord', latencyMs: 31.4, status: 'ONLINE' },
  { id: 'CA', name: 'Montreal (Canadá)', flag: '🇨🇦', enclave: 'Air-Gapped Cilium Node (YUL2)', legalStatus: 'Canadian Strategic Mineral Registry', latencyMs: 18.6, status: 'ONLINE' },
];

const MINERAL_ASSETS: MineralAsset[] = [
  { id: 'LITHIUM', name: 'Carbonato de Litio Grado Batería (Li₂CO₃)', code: 'LI-99.5', reserveEst: '4,850 MT', unitPrice: 28400, purity: '99.5% Grado Vehículo Eléctrico', custodyVault: 'Bóveda Subterránea Certificada Zürich / SG' },
  { id: 'NICKEL', name: 'Níquel Electrolítico Clase 1', code: 'NI-CLASS1', reserveEst: '12,400 MT', unitPrice: 19750, purity: '99.98% Catódico', custodyVault: 'Depósito Aduanero Libre de Impuestos Singapur' },
  { id: 'RARE_EARTH', name: 'Tierras Raras Pesadas (Neodimio-Disprosio)', code: 'REE-NDDY', reserveEst: '620 MT', unitPrice: 142000, purity: '99.9% Óxidos Puros', custodyVault: 'Enclave de Custodia Segura Montreal (CA)' },
];

export const LuminaSovereignNexus: React.FC = () => {
  // State for modules
  const [activeTab, setActiveTab] = useState<'OTC_CONVERSION' | 'ETHICAL_MIRROR' | 'FREQUENCY_FILTER' | 'TOKENIZED_MINERALS' | 'DEFENSE_TOPOLOGY' | 'ROADMAP' | 'STRESS_TEST'>('STRESS_TEST');
  
  // Frequency Filter & Mirror State
  const [frequencyFilterActive, setFrequencyFilterActive] = useState(true);
  const [filterHz, setFilterHz] = useState(432);
  const [cryptoShreddingActive, setCryptoShreddingActive] = useState(false);
  const [shredCountdown, setShredCountdown] = useState<number | null>(null);
  const [isolatedNodeId, setIsolatedNodeId] = useState<string | null>(null);
  const [triggerMirrorPurge, setTriggerMirrorPurge] = useState(false);

  // Conversion module state
  const [selectedMineral, setSelectedMineral] = useState<MineralAsset>(MINERAL_ASSETS[0]);
  const [conversionTons, setConversionTons] = useState<number>(25);
  const [targetJurisdiction, setTargetJurisdiction] = useState<SovereignJurisdiction>(JURISDICTIONS[1]); // SG
  const [settlementType, setSettlementType] = useState<'USDC_INSTITUTIONAL' | 'SWISS_FIAT_RESERVE' | 'ALLOCATED_GOLD_PAXG'>('USDC_INSTITUTIONAL');
  const [conversionExecuted, setConversionExecuted] = useState(false);
  const [executingOrder, setExecutingOrder] = useState(false);

  // Tokenization State
  const [tokenizedAssets, setTokenizedAssets] = useState<{
    id: string;
    asset: string;
    tons: number;
    proofHash: string;
    custodyJurisdiction: string;
    timestamp: string;
  }[]>([
    {
      id: 'SOV-LI-8842',
      asset: 'Carbonato de Litio Li₂CO₃',
      tons: 150,
      proofHash: '0x8f4d92a1c93e4b772...e1a4',
      custodyJurisdiction: 'Singapur (Tier-1 MAS)',
      timestamp: '2026-09-18 14:22 UTC'
    },
    {
      id: 'SOV-NI-1940',
      asset: 'Níquel Clase 1',
      tons: 400,
      proofHash: '0x3c11e7a098bf62d44...99cd',
      custodyJurisdiction: 'Reino Unido (Equinix LD4)',
      timestamp: '2026-09-17 09:15 UTC'
    }
  ]);

  // Handle instant crypto purge
  const handleCryptoPurge = () => {
    setTriggerMirrorPurge(true);
    setCryptoShreddingActive(true);
    setShredCountdown(3);
    
    const interval = setInterval(() => {
      setShredCountdown((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(interval);
          setCryptoShreddingActive(false);
          setShredCountdown(null);
          setTimeout(() => setTriggerMirrorPurge(false), 800);
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Handle OTC silent conversion execution
  const handleExecuteOtcConversion = () => {
    setExecutingOrder(true);
    setTimeout(() => {
      setExecutingOrder(false);
      setConversionExecuted(true);
      setTimeout(() => setConversionExecuted(false), 5000);
    }, 1400);
  };

  // Estimated value calculation
  const estimatedGrossValue = conversionTons * selectedMineral.unitPrice;
  const settlementFeeDiscount = 0.0018; // 0.18% OTC dark pool fee
  const netEstimatedProceeds = estimatedGrossValue * (1 - settlementFeeDiscount);

  return (
    <div id="lumina-sovereign-nexus-root" className="relative p-6 md:p-8 rounded-3xl border border-purple-500/20 bg-gradient-to-b from-[#090b14]/90 via-[#06080e]/95 to-black text-white shadow-2xl backdrop-blur-2xl space-y-8 overflow-hidden">
      {/* Mirror Clearing Effect Animation on Purge */}
      <MirrorClearingEffect 
        isTriggered={triggerMirrorPurge} 
        themeColor="violet" 
        label="Purga Criptográfica Soberana: Destrucción de Ecos y Zero-Trace Shredding" 
      />

      {/* Ambient Sovereign Background Gradients */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Header Banner */}
      <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 via-indigo-600 to-blue-600 p-0.5 shadow-lg shadow-purple-500/20 shrink-0">
            <div className="w-full h-full bg-[#0d111d] rounded-2xl flex items-center justify-center">
              <ShieldCheck className="w-7 h-7 text-purple-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white">
                Lumina Sovereign Nexus
              </h2>
              <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 font-bold uppercase tracking-wider">
                CONFIDENTIAL ENCLAVES • BFT CONSENSUS
              </span>
              <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                TALOS LINUX AIR-GAPPED
              </span>
            </div>
            <p className="text-xs md:text-sm text-white/60 mt-1 max-w-3xl">
              Arquitectura soberana, silenciosa y geo-resiliente para la orquestación y conversión segura de activos estratégicos hacia jurisdicciones Tier-1 (UK, Singapur, Japón y Canadá).
            </p>
          </div>
        </div>

        {/* Global Security / Purge Trigger */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            id="btn-trigger-crypto-purge"
            onClick={handleCryptoPurge}
            disabled={cryptoShreddingActive}
            className={cn(
              "w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold transition-all border shadow-lg cursor-pointer",
              cryptoShreddingActive 
                ? "bg-red-500/20 border-red-500 text-red-300 animate-pulse" 
                : "bg-red-950/40 hover:bg-red-900/60 border-red-700/50 hover:border-red-500 text-red-200 hover:shadow-red-500/20"
            )}
          >
            <Flame className="w-4 h-4 text-red-400" />
            <span>{cryptoShreddingActive ? `PURGANDO MEMORIA (${shredCountdown}s)` : "PURGA CRIPTOGRÁFICA INSTANTÁNEA"}</span>
          </button>
        </div>
      </div>

      {/* Module Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-white/5">
        {[
          { id: 'OTC_CONVERSION', label: 'Conversión Silenciosa OTC', icon: ArrowRightLeft, badge: 'Tier-1 Jurisdictions' },
          { id: 'ETHICAL_MIRROR', label: 'Arquitectura Mirror & Descarte', icon: EyeOff, badge: 'Zero Retain' },
          { id: 'FREQUENCY_FILTER', label: 'Filtro de Frecuencia Unidireccional', icon: Sliders, badge: 'Gateways' },
          { id: 'TOKENIZED_MINERALS', label: 'Minerales Críticos (Litio/Níquel)', icon: Database, badge: 'Trazabilidad RWA' },
          { id: 'DEFENSE_TOPOLOGY', label: 'Topología Anti-Injerencia', icon: Globe2, badge: 'Talos + WireGuard' },
          { id: 'STRESS_TEST', label: 'Simulador Stress-Test Geopolítico', icon: AlertTriangle, badge: 'UK & SG Resilience' },
          { id: 'ROADMAP', label: 'Hoja de Ruta 5 Fases', icon: Terminal, badge: '2026-2030' },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              id={`tab-${tab.id.toLowerCase()}`}
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-mono transition-all duration-200 shrink-0 border cursor-pointer",
                isActive 
                  ? "bg-purple-600/20 border-purple-500 text-white font-bold shadow-[0_0_18px_rgba(168,85,247,0.2)]"
                  : "bg-white/[0.03] border-white/5 text-white/50 hover:text-white/90 hover:bg-white/[0.06]"
              )}
            >
              <Icon className={cn("w-4 h-4", isActive ? "text-purple-400" : "text-white/40")} />
              <span>{tab.label}</span>
              <span className={cn(
                "text-[9px] px-1.5 py-0.5 rounded-md font-mono hidden md:inline-block",
                isActive ? "bg-purple-500/30 text-purple-200" : "bg-white/5 text-white/40"
              )}>
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OTC CONVERSION ENGINE */}
      {activeTab === 'OTC_CONVERSION' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Order Configuration */}
            <div className="lg:col-span-2 space-y-5 p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ArrowRightLeft className="w-5 h-5 text-purple-400" />
                  <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
                    Enrutamiento OTC de Liquidación Confidencial
                  </h3>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                  DARK POOL NO EXPOSURE
                </span>
              </div>
              <p className="text-xs text-white/60">
                Transforma derechos verificados de minerales críticos en reservas líquidas institucionales en jurisdicciones de alta seguridad jurídica sin generar señales en libros de órdenes públicos ni huellas conductuales.
              </p>

              {/* Asset Selector */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-white/70 flex items-center justify-between">
                  <span>1. Seleccionar Activo Mineral de Origen:</span>
                  <span className="text-[10px] text-purple-400">Pureza Certificada</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {MINERAL_ASSETS.map((mineral) => (
                    <button
                      key={mineral.id}
                      onClick={() => setSelectedMineral(mineral)}
                      className={cn(
                        "p-3 rounded-xl border text-left transition-all font-mono cursor-pointer flex flex-col justify-between",
                        selectedMineral.id === mineral.id
                          ? "bg-purple-600/15 border-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                          : "bg-white/[0.02] border-white/5 text-white/60 hover:border-white/15"
                      )}
                    >
                      <div>
                        <div className="text-xs font-bold text-white">{mineral.code}</div>
                        <div className="text-[10px] text-white/50 truncate mt-0.5">{mineral.name}</div>
                      </div>
                      <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[10px]">
                        <span className="text-white/40">Spot:</span>
                        <span className="font-bold text-purple-300">${mineral.unitPrice.toLocaleString()} / MT</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tons Slider & Input */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/70">2. Volumen a Liquidar (Toneladas Métricas):</span>
                  <span className="text-sm font-bold text-purple-300">{conversionTons} MT</span>
                </div>
                <input 
                  type="range"
                  min="5"
                  max="200"
                  step="5"
                  value={conversionTons}
                  onChange={(e) => setConversionTons(Number(e.target.value))}
                  className="w-full accent-purple-500 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-white/40">
                  <span>Min: 5 MT</span>
                  <span>Capacidad en Bóveda: {selectedMineral.reserveEst}</span>
                  <span>Max: 200 MT / Batch</span>
                </div>
              </div>

              {/* Target Jurisdiction */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-mono text-white/70">
                  3. Jurisdicción Tier-1 de Custodia & Liquidación:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {JURISDICTIONS.map((jur) => (
                    <button
                      key={jur.id}
                      onClick={() => setTargetJurisdiction(jur)}
                      className={cn(
                        "p-3 rounded-xl border text-left transition-all font-mono cursor-pointer flex items-center justify-between",
                        targetJurisdiction.id === jur.id
                          ? "bg-purple-600/15 border-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                          : "bg-white/[0.02] border-white/5 text-white/60 hover:border-white/15"
                      )}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg">{jur.flag}</span>
                        <div>
                          <div className="text-xs font-bold text-white">{jur.name}</div>
                          <div className="text-[9px] text-white/40">{jur.legalStatus}</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-emerald-400">
                        {jur.latencyMs}ms
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Settlement Vehicle */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-mono text-white/70">
                  4. Activo de Liquidación Silenciosa:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'USDC_INSTITUTIONAL', label: 'USDC Institucional', desc: 'Liquidación on-chain Tier-1 con pruebas de solvencia' },
                    { id: 'SWISS_FIAT_RESERVE', label: 'Reserva Bancaria Suiza (CHF/USD)', desc: 'Transferencia interbancaria privada vía cuentas fiduciarias' },
                    { id: 'ALLOCATED_GOLD_PAXG', label: 'Oro Físico Asignado (PAXG)', desc: 'Custodia en lingotes con número de serie en bóvedas LBMA' },
                  ].map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSettlementType(v.id as any)}
                      className={cn(
                        "p-3 rounded-xl border text-left transition-all font-mono cursor-pointer",
                        settlementType === v.id
                          ? "bg-purple-600/15 border-purple-500 text-white"
                          : "bg-white/[0.02] border-white/5 text-white/60 hover:border-white/15"
                      )}
                    >
                      <div className="text-xs font-bold text-white">{v.label}</div>
                      <div className="text-[9px] text-white/40 mt-1 leading-snug">{v.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 1 Col: Execution Summary Card */}
            <div className="space-y-4 p-6 rounded-2xl bg-gradient-to-b from-purple-950/20 via-black/40 to-black border border-purple-500/30 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="font-mono text-xs text-purple-300 uppercase font-bold flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-purple-400" />
                    Resumen Transaccional OTC
                  </span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-purple-500/20 text-purple-200">
                    AIR-GAPPED
                  </span>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div className="flex justify-between text-white/60">
                    <span>Activo Base:</span>
                    <span className="text-white font-bold">{selectedMineral.name}</span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span>Volumen:</span>
                    <span className="text-white">{conversionTons} Toneladas</span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span>Precio Indexado:</span>
                    <span className="text-white">${selectedMineral.unitPrice.toLocaleString()} USD/MT</span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span>Jurisdicción Destino:</span>
                    <span className="text-white">{targetJurisdiction.name}</span>
                  </div>
                  <div className="flex justify-between text-white/60">
                    <span>Comisión Dark Pool:</span>
                    <span className="text-emerald-400">0.18% (Subsidio Soberano)</span>
                  </div>
                  <div className="pt-3 border-t border-white/10 flex justify-between items-baseline">
                    <span className="text-white/80 font-bold">Liquidación Neta Est.:</span>
                    <span className="text-lg font-black text-purple-300">
                      ${netEstimatedProceeds.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-purple-900/20 border border-purple-500/20 text-[11px] text-white/70 space-y-1">
                  <div className="flex items-center gap-1.5 text-purple-300 font-bold font-mono">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Garantía de Privacidad del Yo</span>
                  </div>
                  <p className="text-[10px] text-white/50 leading-relaxed">
                    Esta operación se procesará en memoria volátil enclave AMD SEV de Londres y Singapur. Tras el consenso BFT y la liquidación, se ejecuta crypto-shredding eliminando la traza del operador.
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-4">
                <button
                  id="btn-execute-otc"
                  onClick={handleExecuteOtcConversion}
                  disabled={executingOrder}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-mono text-xs font-bold transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                >
                  {executingOrder ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-white" />
                      <span>SINCRONIZANDO ENCLAVES REGIONALES...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 text-purple-200" />
                      <span>EJECUTAR CONVERSIÓN SILENCIOSA OTC</span>
                    </>
                  )}
                </button>

                {conversionExecuted && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-2.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[11px] font-mono text-center flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Orden Ejecutada en Enclave SG1. Trazas Descartadas (Zero-Trace).</span>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 2: ETHICAL MIRROR ARCHITECTURE */}
      {activeTab === 'ETHICAL_MIRROR' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
                  <EyeOff className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
                    Arquitectura Mirror (Privacidad Ética y Descarte de Intenciones)
                  </h3>
                  <p className="text-xs text-white/50">
                    El sistema opera como un espejo dinámico: procesa ecos transaccionales efímeros sin persistir intenciones ni patrones de comportamiento.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-purple-300 bg-purple-500/10 border border-purple-500/30 px-3 py-1 rounded-lg">
                  ZERO-KNOWLEDGE RETAIN: 100%
                </span>
              </div>
            </div>

            {/* Mirror Engine Concept Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-purple-300 font-mono text-xs font-bold">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span>1. Espejo de Reflexión</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Las órdenes del operador no ingresan a bases de datos relacionales persistentes. Se reflejan en memoria volátil Redis aislada en enclaves sin acceso a disco.
                </p>
                <div className="text-[10px] font-mono text-white/40 pt-2 border-t border-white/5">
                  Retención: 0 ms post-ejecución
                </div>
              </div>

              <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs font-bold">
                  <KeyRound className="w-4 h-4 text-cyan-400" />
                  <span>2. Crypto-Shredding Post-Transacción</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Cada bloque transaccional se firma con llaves efímeras generadas al vuelo. Al confirmarse el BFT, la llave simétrica se destruye criptográficamente.
                </p>
                <div className="text-[10px] font-mono text-white/40 pt-2 border-t border-white/5">
                  Método: AES-256-GCM Ephemeral Discard
                </div>
              </div>

              <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300 font-mono text-xs font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>3. Inmunidad a Análisis Forense</span>
                </div>
                <p className="text-xs text-white/60 leading-relaxed">
                  Ninguna entidad o burocracia estatal externa puede reconstruir el historial o vincular activos a la identidad humana del operador (W3C DID descentralizado).
                </p>
                <div className="text-[10px] font-mono text-white/40 pt-2 border-t border-white/5">
                  Estándar: FIDO2 Hardware Level Token
                </div>
              </div>
            </div>

            {/* Interactive Volatile Echo Visualizer */}
            <div className="p-5 rounded-xl bg-purple-950/10 border border-purple-500/20 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-white/80 font-bold flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-purple-400" />
                  Monitor de Ecos Efímeros en RAM Confidencial (AMD SEV)
                </span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  VOLATILIDAD GARANTIZADA
                </span>
              </div>
              
              <div className="p-3 bg-black/60 rounded-lg font-mono text-[11px] text-purple-200/80 space-y-1.5 border border-white/5">
                <div>[00:00.012] RECV ECHO: Transacción OTC Níquel Clase 1 (150 MT) validada en enclave SG1.</div>
                <div>[00:00.045] BFT SYNC: Nodos UK (LD4) y Canadá (YUL2) atestiguan sin almacenar identidad.</div>
                <div>[00:00.088] MIRROR PURGE: Descarte de intenciones completado. Trazas en RAM trituradas (0 bytes).</div>
                <div className="text-emerald-400 font-bold">[00:00.110] STATUS: Sistema en equilibrio de espejo neutro. Historial persistente = NULL.</div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 3: FREQUENCY FILTER */}
      {activeTab === 'FREQUENCY_FILTER' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
                  <Sliders className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
                    Filtro de Frecuencia Unidireccional
                  </h3>
                  <p className="text-xs text-white/50">
                    Control absoluto del operador sobre las compuertas de datos y el aislamiento instantáneo de nodos ante riesgos geopolíticos.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  id="btn-toggle-frequency-filter"
                  onClick={() => setFrequencyFilterActive(!frequencyFilterActive)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all border cursor-pointer",
                    frequencyFilterActive
                      ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                      : "bg-red-500/20 border-red-500/50 text-red-300"
                  )}
                >
                  {frequencyFilterActive ? "FILTRO ACTIVO (432 Hz RESONANCE)" : "FILTRO DESACTIVADO"}
                </button>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="p-5 rounded-xl bg-black/40 border border-white/5 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-white/80 font-bold">Frecuencia Armónica de Filtrado:</span>
                  <span className="text-purple-300 font-bold">{filterHz} Hz</span>
                </div>
                <input 
                  type="range"
                  min="360"
                  max="528"
                  step="6"
                  value={filterHz}
                  onChange={(e) => setFilterHz(Number(e.target.value))}
                  className="w-full accent-purple-500 h-2 bg-white/10 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-white/40">
                  <span>360 Hz (Inmunidad Base)</span>
                  <span>432 Hz (Aurea Soberana)</span>
                  <span>528 Hz (Transmutación)</span>
                </div>
                <p className="text-[11px] text-white/50 leading-relaxed">
                  El filtro descarta interferencias de baja frecuencia y paquetes de telemetría de orígenes no verificados, permitiendo únicamente el paso de ecos transaccionales limpios.
                </p>
              </div>

              {/* Node Isolation Switches */}
              <div className="p-5 rounded-xl bg-black/40 border border-white/5 space-y-4">
                <span className="text-xs font-mono text-white/80 font-bold block">
                  Aislamiento Dinámico de Nodos Regionales:
                </span>
                <div className="space-y-2">
                  {JURISDICTIONS.map((jur) => {
                    const isIsolated = isolatedNodeId === jur.id;
                    return (
                      <div key={jur.id} className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/5 text-xs font-mono">
                        <span className="flex items-center gap-2">
                          <span>{jur.flag}</span>
                          <span>{jur.name}</span>
                        </span>
                        <button
                          onClick={() => setIsolatedNodeId(isIsolated ? null : jur.id)}
                          className={cn(
                            "px-3 py-1 rounded text-[10px] font-bold border transition-all cursor-pointer",
                            isIsolated 
                              ? "bg-red-500/20 border-red-500 text-red-300"
                              : "bg-white/5 border-white/10 text-white/60 hover:text-white"
                          )}
                        >
                          {isIsolated ? "AISLADO (AIR-GAP)" : "EN LÍNEA"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 4: TOKENIZED MINERALS */}
      {activeTab === 'TOKENIZED_MINERALS' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
                    Tokenización Soberana de Minerales Críticos
                  </h3>
                  <p className="text-xs text-white/50">
                    Trazabilidad inmutable y custodia no permisionada de derechos sobre litio, níquel y tierras raras mediante contratos inteligentes verificados formalmente.
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-purple-300 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-lg">
                SMART CONTRACTS EN WASM (RUST)
              </span>
            </div>

            {/* Tokenized Assets Table */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono text-white/70 uppercase tracking-wider font-bold">
                Lotes de Minerales Tokenizados con Prueba Criptográfica de Reserva (PoR):
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-white/40 text-[10px]">
                      <th className="py-2.5 px-3">LOTE ID</th>
                      <th className="py-2.5 px-3">ACTIVO MINERAL</th>
                      <th className="py-2.5 px-3">VOLUMEN</th>
                      <th className="py-2.5 px-3">JURISDICCIÓN CUSTODIA</th>
                      <th className="py-2.5 px-3">HASH AUDITORÍA CRIPTOGRÁFICA</th>
                      <th className="py-2.5 px-3 text-right">ESTADO</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {tokenizedAssets.map((item) => (
                      <tr key={item.id} className="hover:bg-white/[0.02] text-white/80">
                        <td className="py-3 px-3 font-bold text-purple-300">{item.id}</td>
                        <td className="py-3 px-3">{item.asset}</td>
                        <td className="py-3 px-3 font-bold">{item.tons} MT</td>
                        <td className="py-3 px-3 text-white/60">{item.custodyJurisdiction}</td>
                        <td className="py-3 px-3 font-mono text-[10px] text-cyan-300">{item.proofHash}</td>
                        <td className="py-3 px-3 text-right">
                          <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold">
                            VERIFICADO
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Tokenization Action Form */}
            <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-white font-mono flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-purple-400" />
                  Emitir Nuevo Certificado Criptográfico de Custodia (Litio Grado Batería)
                </span>
                <p className="text-[11px] text-white/50">
                  Genera una prueba criptográfica verificable formalmente sin revelar la ubicación geográfica exacta de la reserva física.
                </p>
              </div>
              <button
                onClick={() => {
                  const newBatch = {
                    id: `SOV-LI-${Math.floor(1000 + Math.random() * 9000)}`,
                    asset: 'Litio Grado Batería Li₂CO₃',
                    tons: 50,
                    proofHash: '0x' + Array.from({length: 20}, () => Math.floor(Math.random()*16).toString(16)).join(''),
                    custodyJurisdiction: 'Canadá (Montreal YUL2)',
                    timestamp: '2026-09-18 18:55 UTC'
                  };
                  setTokenizedAssets(prev => [newBatch, ...prev]);
                }}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs font-bold transition-all shadow-lg shrink-0 cursor-pointer"
              >
                + TOKENIZAR LOTE SOBERANO (50 MT)
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 5: DEFENSE TOPOLOGY */}
      {activeTab === 'DEFENSE_TOPOLOGY' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
                  <Globe2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
                    Defensa Anti-Injerencia Estatal y Nodos Confidenciales
                  </h3>
                  <p className="text-xs text-white/50">
                    Malla soberana de Kubernetes (Talos Linux) distribuida en infraestructura confidencial de bare-metal interconectada mediante túneles WireGuard cifrados con Cilium.
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-lg">
                BFT CONSENSUS: ACTIVO
              </span>
            </div>

            {/* 3D Quantum Topology & Latency Telemetry via QuantumViz */}
            <div className="w-full">
              <QuantumViz 
                ukStatus={isolatedNodeId === 'UK' ? 'DISCONNECTED' : undefined}
                sgStatus={isolatedNodeId === 'SG' ? 'AIR_GAPPED' : undefined}
                onSimulateAbruptCut={(mode) => {
                  if (mode === 'UK') setIsolatedNodeId('UK');
                  else if (mode === 'SG') setIsolatedNodeId('SG');
                  else setIsolatedNodeId('UK');
                }}
                onResetNetwork={() => setIsolatedNodeId(null)}
              />
            </div>

            {/* Regional Enclaves Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {JURISDICTIONS.map((jur) => (
                <div 
                  key={jur.id} 
                  className={cn(
                    "p-4 rounded-xl border space-y-3 transition-all",
                    isolatedNodeId === jur.id 
                      ? "bg-red-950/20 border-red-500/40"
                      : "bg-black/40 border-white/10 hover:border-purple-500/40"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{jur.flag}</span>
                    <span className={cn(
                      "text-[9px] font-mono px-2 py-0.5 rounded font-bold",
                      isolatedNodeId === jur.id 
                        ? "bg-red-500/20 text-red-300" 
                        : "bg-emerald-500/10 text-emerald-300"
                    )}>
                      {isolatedNodeId === jur.id ? "DESCONECTADO" : "ENCLAVE ACTIVO"}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-white font-mono">{jur.name}</h4>
                    <p className="text-[10px] text-white/40 mt-0.5">{jur.enclave}</p>
                  </div>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-white/60">
                    <span>Latencia WireGuard:</span>
                    <span className="text-purple-300 font-bold">{jur.latencyMs} ms</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Architecture Highlights */}
            <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/20 space-y-2 text-xs font-mono">
              <span className="text-purple-300 font-bold flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Aislamiento y Ofuscación de Metadatos:
              </span>
              <p className="text-white/60 text-[11px] leading-relaxed">
                El tráfico entre nodos utiliza túneles de cifrado post-cuántico con padding uniforme que previene el análisis de tráfico por tamaño de paquetes o temporización. Ninguna entidad estatal tiene acceso a los enclaves bare-metal.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 6: ROADMAP (5 PHASES) */}
      {activeTab === 'ROADMAP' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
                    Hoja de Ruta Estratégica Soberana (5 Fases de Ejecución)
                  </h3>
                  <p className="text-xs text-white/50">
                    Hitos para el despliegue confidencial de la infraestructura y certificación de resiliencia geopolítica.
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-purple-300 bg-purple-500/10 border border-purple-500/30 px-3 py-1 rounded-lg">
                ESTADO: FASE 3 EN OPERACIÓN
              </span>
            </div>

            {/* Roadmap Phases */}
            <div className="space-y-4">
              {[
                { 
                  phase: 'Fase 1', 
                  title: 'Red Base & Clústeres Talos Linux Bare-Metal', 
                  desc: 'Configuración de la red base mediante el despliegue de clústeres Talos Linux en nodos bare-metal en Reino Unido y Singapur con túneles WireGuard mallados.',
                  status: 'COMPLETADO', 
                  color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' 
                },
                { 
                  phase: 'Fase 2', 
                  title: 'Capa Criptográfica FIDO2 & Enclaves Sin Disco', 
                  desc: 'Implementación de la capa criptográfica de identidad soberana mediante llaves FIDO2 y configuración de enclaves confidenciales para ejecución efímera sin disco.',
                  status: 'COMPLETADO', 
                  color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' 
                },
                { 
                  phase: 'Fase 3', 
                  title: 'Motor de Liquidación & Conversión OTC en Suiza y Singapur', 
                  desc: 'Integración del motor de liquidación y conversión de activos mediante APIs financieras privadas y pasarelas de custodia no permisionada en Suiza y Singapur.',
                  status: 'ACTIVO', 
                  color: 'text-purple-400 border-purple-500/30 bg-purple-500/10' 
                },
                { 
                  phase: 'Fase 4', 
                  title: 'Filtro de Frecuencia & Módulo Mirror para Políticas Éticas', 
                  desc: 'Activación del Filtro de Frecuencia y el módulo Mirror para validación de políticas éticas, asegurando el descarte sistemático de intenciones y metadatos no esenciales.',
                  status: 'EN DESPLIEGUE', 
                  color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' 
                },
                { 
                  phase: 'Fase 5', 
                  title: 'Simulacros de Estrés Geopolítico y Desconexión Abrupta', 
                  desc: 'Pruebas de estrés geopolítico y simulacros de desconexión abrupta regional para certificar la resiliencia y el aislamiento completo del sistema bajo escenarios de interferencia burocrática.',
                  status: 'DISPONIBLE EN VIVO', 
                  color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' 
                },
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-black/40 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1 max-w-3xl">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-purple-300">{item.phase}:</span>
                      <h4 className="font-mono text-xs font-bold text-white">{item.title}</h4>
                    </div>
                    <p className="text-[11px] text-white/60 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={cn("font-mono text-[10px] px-3 py-1 rounded-full font-bold border text-center", item.color)}>
                      {item.status}
                    </span>
                    {item.phase === 'Fase 5' && (
                      <button
                        onClick={() => setActiveTab('STRESS_TEST')}
                        className="px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 font-mono text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        <Zap className="w-3 h-3 text-amber-400" />
                        <span>PROBAR AHORA</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 7: GEOPOLITICAL STRESS TEST SIMULATOR */}
      {activeTab === 'STRESS_TEST' && (
        <motion.div
          key="tab-stress-test"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <GeopoliticalStressTestSimulator />
        </motion.div>
      )}
    </div>
  );
};
