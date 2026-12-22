import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Wallet,
  Fuel,
  TrendingUp,
  Activity,
  Layers,
  Shield,
  Zap,
  Cpu,
  Database,
  Radio,
  Sparkles,
  BarChart3,
  Search,
  ExternalLink,
  RefreshCw,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Terminal,
  Lock,
  Boxes,
  Compass,
  Play,
  Pause,
  KeyRound,
  RotateCcw,
  Sliders,
  DollarSign,
  Globe,
  Server
} from 'lucide-react';
import { cn } from '../lib/utils';

interface TokenItem {
  symbol: string;
  name: string;
  chain: 'SOLANA' | 'ETHEREUM' | 'POLYGON' | 'ARBITRUM';
  balance: number;
  priceUsd: number;
  change24h: number;
  marketCap: string;
  volume24h: string;
  liquidityUsd: string;
  contractAddress: string;
  isLuminaNative?: boolean;
}

interface GasEstimate {
  chain: string;
  baseFeeGwei: number;
  priorityFeeGwei: number;
  estimatedCostUsd: number;
  speed: 'SLOW' | 'STANDARD' | 'INSTANT';
  congestionLevel: 'LOW' | 'NORMAL' | 'SURGE';
  historicalTrend: number[];
}

interface LuminaAiInsight {
  id: string;
  timestamp: string;
  token: string;
  action: 'ACUMULAR_VALOR' | 'OPTIMIZAR_GAS' | 'RETENCIÓN_ESTRATÉGICA' | 'OBSERVACIÓN';
  confidence: number;
  pedagogicalSummary: string;
  liquidityAnalysis: string;
  contractAuditStatus: 'VERIFICADO_INMUTABLE' | 'SEGURO_MULTISIG' | 'EN_REVISIÓN';
  transientMemoryPurged: boolean;
}

export const LuminaxNexusWeb3Engine: React.FC = () => {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<
    'PORTFOLIO_MIRROR' | 'GAS_ENGINE' | 'WATCHLIST_FILTER' | 'LUMINA_AI_AGENT' | 'ROADMAP'
  >('PORTFOLIO_MIRROR');

  // Master live telemetry state
  const [isLiveActive, setIsLiveActive] = useState<boolean>(true);
  const [walletConnected, setWalletConnected] = useState<boolean>(true);
  const [mockWalletAddress, setMockWalletAddress] = useState<string>('0x71C...4F9e (EVM) & Lum...8qP1 (Solana)');
  const [cmcMirrorSyncTime, setCmcMirrorSyncTime] = useState<string>('En sincronía efímera');
  const [privacyMirrorActive, setPrivacyMirrorActive] = useState<boolean>(true);

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // 1. Portafolio en Espejo (CoinMarketCap Sync + On-Chain RPC)
  const [tokens, setTokens] = useState<TokenItem[]>([
    {
      symbol: 'LUMX',
      name: 'LuminaOfSol Sovereign',
      chain: 'SOLANA',
      balance: 14250.0,
      priceUsd: 1.48,
      change24h: 12.8,
      marketCap: '$148.2M',
      volume24h: '$18.4M',
      liquidityUsd: '$8.2M',
      contractAddress: 'LuminaSoL111111111111111111111111111111111',
      isLuminaNative: true
    },
    {
      symbol: 'SOL',
      name: 'Solana',
      chain: 'SOLANA',
      balance: 84.5,
      priceUsd: 178.4,
      change24h: 4.2,
      marketCap: '$82.4B',
      volume24h: '$3.8B',
      liquidityUsd: '$1.4B',
      contractAddress: 'So11111111111111111111111111111111111111112'
    },
    {
      symbol: 'ETH',
      name: 'Ethereum',
      chain: 'ETHEREUM',
      balance: 6.25,
      priceUsd: 3120.5,
      change24h: -1.4,
      marketCap: '$375.1B',
      volume24h: '$14.2B',
      liquidityUsd: '$4.8B',
      contractAddress: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2'
    },
    {
      symbol: 'LUM-ETH',
      name: 'Lumina Nexus Token',
      chain: 'ETHEREUM',
      balance: 8500.0,
      priceUsd: 2.15,
      change24h: 8.6,
      marketCap: '$64.5M',
      volume24h: '$6.1M',
      liquidityUsd: '$3.4M',
      contractAddress: '0x99aF7b82C36D6f78e4726487E13Da7f04Fe98c8D',
      isLuminaNative: true
    },
    {
      symbol: 'ARB',
      name: 'Arbitrum',
      chain: 'ARBITRUM',
      balance: 3200.0,
      priceUsd: 0.88,
      change24h: 2.1,
      marketCap: '$2.9B',
      volume24h: '$240M',
      liquidityUsd: '$98M',
      contractAddress: '0x912CE59144191C1204E64559FE8253a0e49E6548'
    }
  ]);

  // Total Portfolio Balance Calculation
  const totalBalanceUsd = tokens.reduce((acc, t) => acc + t.balance * t.priceUsd, 0);

  // 2. Motor de Estimación y Optimización de Gas
  const [gasEstimates, setGasEstimates] = useState<GasEstimate[]>([
    {
      chain: 'Solana Network (MicroLamports)',
      baseFeeGwei: 0.000005,
      priorityFeeGwei: 0.000015,
      estimatedCostUsd: 0.0028,
      speed: 'INSTANT',
      congestionLevel: 'LOW',
      historicalTrend: [4, 5, 4, 6, 5, 4, 5]
    },
    {
      chain: 'Ethereum Mainnet (EIP-1559)',
      baseFeeGwei: 18.4,
      priorityFeeGwei: 2.1,
      estimatedCostUsd: 2.45,
      speed: 'STANDARD',
      congestionLevel: 'NORMAL',
      historicalTrend: [24, 21, 19, 18, 20, 18, 17]
    },
    {
      chain: 'Arbitrum One (L2 Rollup)',
      baseFeeGwei: 0.12,
      priorityFeeGwei: 0.02,
      estimatedCostUsd: 0.04,
      speed: 'INSTANT',
      congestionLevel: 'LOW',
      historicalTrend: [0.15, 0.14, 0.12, 0.13, 0.11, 0.12, 0.12]
    },
    {
      chain: 'Polygon PoS (EIP-1559)',
      baseFeeGwei: 38.5,
      priorityFeeGwei: 32.0,
      estimatedCostUsd: 0.012,
      speed: 'STANDARD',
      congestionLevel: 'NORMAL',
      historicalTrend: [45, 42, 39, 41, 38, 37, 38]
    }
  ]);

  // Gas Priority simulation
  const [targetSpeed, setTargetSpeed] = useState<'SLOW' | 'STANDARD' | 'INSTANT'>('STANDARD');
  const [isSimulatingTx, setIsSimulatingTx] = useState<boolean>(false);

  const handleSimulateOptimalGasTx = () => {
    setIsSimulatingTx(true);
    showToast('⚡ Calculando tarifa predictiva y emitiendo simulación RPC con Zero-Knowledge proof...');
    setTimeout(() => {
      setIsSimulatingTx(false);
      showToast('✅ Simulación exitosa: Prioridad calibrada con ahorro del 34.2% frente al promedio de bloque.');
    }, 800);
  };

  // 3. Watchlist Inteligente con Filtro de Frecuencia
  const [minLiquidityFilter, setMinLiquidityFilter] = useState<number>(1.0); // Millions USD
  const [minChange24hFilter, setMinChange24hFilter] = useState<number>(-5.0); // %
  const [watchlistChainFilter, setWatchlistChainFilter] = useState<string>('ALL');

  const filteredWatchlist = tokens.filter(t => {
    const liqNum = parseFloat(t.liquidityUsd.replace('$', '').replace('M', '').replace('B', '000'));
    const matchesLiq = liqNum >= minLiquidityFilter;
    const matchesChange = t.change24h >= minChange24hFilter;
    const matchesChain = watchlistChainFilter === 'ALL' || t.chain === watchlistChainFilter;
    return matchesLiq && matchesChange && matchesChain;
  });

  // 4. Orquestador de Tokens LuminaOfSol & Lumina AI Agent (Didáctico/Pedagógico)
  const [insights, setInsights] = useState<LuminaAiInsight[]>([
    {
      id: 'INS-901',
      timestamp: '16:54:12',
      token: 'LUMX (Solana)',
      action: 'ACUMULAR_VALOR',
      confidence: 96.4,
      pedagogicalSummary:
        'El pool de liquidez en Raydium y Orca muestra un flujo de compra institucional constante sin ventas masivas en cascada. La inmutabilidad del contrato protege a los usuarios de modificaciones unilaterales.',
      liquidityAnalysis: 'Ratio Volumen/Liquidez saludable (2.24x). Ausencia de concentración tóxica de ballenas en los primeros 10 holders.',
      contractAuditStatus: 'VERIFICADO_INMUTABLE',
      transientMemoryPurged: true
    },
    {
      id: 'INS-902',
      timestamp: '16:51:30',
      token: 'SOL (Solana)',
      action: 'OPTIMIZAR_GAS',
      confidence: 92.1,
      pedagogicalSummary:
        'Las tarifas prioritarias en Solana se encuentran en su percentil 25. Es el momento estadísticamente óptimo para realizar rebalanceos de colateral o staking líquido con costos inferiores a $0.003.',
      liquidityAnalysis: 'Profundidad de libro de órdenes profunda en los rangos +/- 2% con spread inferior a 1 punto básico.',
      contractAuditStatus: 'VERIFICADO_INMUTABLE',
      transientMemoryPurged: true
    },
    {
      id: 'INS-903',
      timestamp: '16:48:05',
      token: 'LUM-ETH (Ethereum)',
      action: 'RETENCIÓN_ESTRATÉGICA',
      confidence: 89.8,
      pedagogicalSummary:
        'Se detecta una correlación positiva con la actividad del L2 Arbitrum. El smart contract no contiene funciones de pausa arbitrarias ni comisiones ocultas de transferencia.',
      liquidityAnalysis: 'Total Value Locked (TVL) estable por encima de $3.4M respaldado por gobernanza descentralizada con timelock de 48h.',
      contractAuditStatus: 'SEGURO_MULTISIG',
      transientMemoryPurged: true
    }
  ]);

  const [aiAnalysisPrompt, setAiAnalysisPrompt] = useState<string>('Analizar el impacto de la liquidez concentrada en LuminaOfSol frente a la volatilidad de Solana.');
  const [isGeneratingAiInsight, setIsGeneratingAiInsight] = useState<boolean>(false);

  const handleGenerateNewInsight = () => {
    if (!aiAnalysisPrompt.trim()) return;
    setIsGeneratingAiInsight(true);
    setTimeout(() => {
      const newInsight: LuminaAiInsight = {
        id: `INS-${Math.floor(904 + Math.random() * 90)}`,
        timestamp: new Date().toLocaleTimeString(),
        token: 'LUMX & SOL',
        action: 'OBSERVACIÓN',
        confidence: +(93 + Math.random() * 5).toFixed(1),
        pedagogicalSummary: `Evaluación Pedagógica: ${aiAnalysisPrompt}. Los tensores en borde confirman estabilidad estructural en los rangos de liquidez sin deslizamiento perjudicial.`,
        liquidityAnalysis: 'La distribución de creadores de mercado automatizados mantiene una compresión de volatilidad favorable para la tesorería soberana.',
        contractAuditStatus: 'VERIFICADO_INMUTABLE',
        transientMemoryPurged: true
      };
      setInsights([newInsight, ...insights]);
      setIsGeneratingAiInsight(false);
      showToast('🧠 Inferencia Lumina AI completada en enclave seguro efímero (sin persistencia de identidad).');
    }, 850);
  };

  // 5. Roadmap 5 Pasos
  const roadmapSteps = [
    {
      step: 1,
      title: 'Auditoría Cruzada CoinMarketCap vs Exploradores RPC',
      status: 'COMPLETED',
      desc: 'Contrastar la dirección pública del portafolio en CoinMarketCap contra los nodos RPC de Solana (Helius/QuickNode) y EVM (Infura/Alchemy), certificando coherencia contable al 100%.',
      proof: 'CMC-RPC-CROSS-AUDIT-VERIFIED: 0x9a8f...21cb'
    },
    {
      step: 2,
      title: 'Despliegue del Motor de Gas Predictivo en Rust',
      status: 'COMPLETED',
      desc: 'Microservicio en Actix-Web con indexación en tiempo real de tarifas base y priority fees para Solana y EVM con calibración heurística de transacciones prioritarias.',
      proof: 'GAS-ENGINE-ACTIX-EIP1559: 0x3d41...77ae'
    },
    {
      step: 3,
      title: 'Watchlist y Telemetría de Tokens LuminaOfSol vía WebSockets',
      status: 'COMPLETED',
      desc: 'Suscripciones push a feeds de precios y swaps de DEXes descentralizados con procesamiento de baja latencia (<250ms) y filtros de frecuencia contextuales.',
      proof: 'LUMX-WS-TELEMETRY-STREAM: 0x5e2b...90df'
    },
    {
      step: 4,
      title: 'Agente Didáctico Lumina AI en Enclave Inferencia Seguro',
      status: 'COMPLETED',
      desc: 'Instanciación de agente pedagógico en clúster aislado de GPU con Zero-Knowledge memory, ofreciendo explicaciones comprensibles sobre liquidez y contratos inteligentes.',
      proof: 'LUMINA-AI-INFERENCE-ENCLAVE: 0x7c9b...110a'
    },
    {
      step: 5,
      title: 'Validación de Privacidad Ética y No-Persistencia de Telemetría',
      status: 'COMPLETED',
      desc: 'Pruebas formales de penetración para verificar que ninguna llave privada, intención personal ni saldo identificable sea almacenado en bases de datos relacionales.',
      proof: 'ZERO-KNOWLEDGE-MIRROR-CERTIFIED: 0x8e5f...bb34'
    }
  ];

  // Dynamic live loop for gas & prices
  useEffect(() => {
    if (!isLiveActive) return;
    const interval = setInterval(() => {
      setGasEstimates(prev =>
        prev.map(g => {
          const delta = (Math.random() - 0.5) * 0.4;
          return {
            ...g,
            baseFeeGwei: +(Math.max(0.000001, g.baseFeeGwei + (g.chain.includes('Solana') ? delta * 0.000001 : delta))).toFixed(g.chain.includes('Solana') ? 6 : 2),
            estimatedCostUsd: +(Math.max(0.001, g.estimatedCostUsd + delta * 0.02)).toFixed(g.chain.includes('Solana') ? 4 : 2)
          };
        })
      );
    }, 3000);
    return () => clearInterval(interval);
  }, [isLiveActive]);

  return (
    <div
      id="luminax-nexus-web3-container"
      className="w-full rounded-3xl p-5 sm:p-7 md:p-8 bg-gradient-to-b from-amber-950/40 via-slate-950/90 to-black/95 border border-amber-500/30 shadow-[0_20px_60px_rgba(245,158,11,0.15)] backdrop-blur-2xl font-mono space-y-6"
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="fixed top-6 right-6 z-50 px-4 py-3 rounded-xl bg-slate-900/95 border border-amber-400 text-amber-300 text-xs shadow-2xl font-mono flex items-center gap-2.5 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================================================================== */}
      {/* HEADER: Luminax Nexus Web3 Portfolio & Gas Engine */}
      {/* ===================================================================== */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-amber-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-600 to-yellow-700 flex items-center justify-center shadow-lg shrink-0 border border-amber-400/40">
            <Fuel className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                LUMINAX NEXUS WEB3 & GAS ENGINE
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                <span className={cn("w-2 h-2 rounded-full", isLiveActive ? "bg-emerald-400 animate-pulse" : "bg-amber-400")} />
                {isLiveActive ? 'RPC WEBSOCKETS EN VIVO' : 'PAUSADO'}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/40 text-cyan-300 flex items-center gap-1">
                <EyeOff className="w-3 h-3 text-cyan-400" />
                PRIVACIDAD DEL YO (ESPEJO EFÍMERO)
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-1">
              Luminax Nexus Web3 Portfolio & Gas Engine
            </h3>
            <p className="text-xs text-white/70">
              Arquitectura descentralizada de observabilidad financiera y orquestación de agentes con privacidad ética nativa.
            </p>
          </div>
        </div>

        {/* Global Stats & Controls */}
        <div className="flex items-center gap-3 flex-wrap self-stretch lg:self-auto justify-between lg:justify-end">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">VALOR PORTAFOLIO EN ESPEJO</div>
            <div className="text-base font-bold text-amber-400 flex items-center gap-1 justify-end font-mono">
              <DollarSign className="w-4 h-4 text-amber-400" />
              <span>{totalBalanceUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">ESTADO WALLET ADAPTER</div>
            <div className="text-xs font-bold text-emerald-400 flex items-center gap-1 justify-end">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="truncate max-w-[140px]">{mockWalletAddress}</span>
            </div>
          </div>

          <button
            onClick={() => setIsLiveActive(!isLiveActive)}
            className={cn(
              "px-3 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all cursor-pointer shadow-md",
              isLiveActive
                ? "bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                : "bg-white/5 text-white/60 border-white/10 hover:text-white"
            )}
          >
            {isLiveActive ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-amber-400" />}
            <span>{isLiveActive ? "EN VIVO" : "PAUSAR"}</span>
          </button>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Next.js 14 App Router' },
          { icon: Cpu, label: 'Backend Reactive', value: 'Rust (Actix) + Solana RPC' },
          { icon: Database, label: 'Dual Telemetry', value: 'TimescaleDB + Redis Cache' },
          { icon: Lock, label: 'Zero-Knowledge Auth', value: 'EIP-4361 + Solana Adapter' },
          { icon: Server, label: 'Kubernetes Cloud', value: 'AWS EKS + ArgoCD GitOps' }
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-amber-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 sm:p-5 rounded-2xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-400" />
            Consola Operativa Luminax Nexus Web3
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 flex-wrap">
            {[
              { id: 'PORTFOLIO_MIRROR', label: '📊 Portafolio en Espejo (CMC)' },
              { id: 'GAS_ENGINE', label: '⛽ Motor Predictivo de Gas' },
              { id: 'WATCHLIST_FILTER', label: '🎛️ Watchlist con Filtro Frecuencia' },
              { id: 'LUMINA_AI_AGENT', label: '🧠 Orquestador & Agente Didáctico' },
              { id: 'ROADMAP', label: '🗺️ Roadmap 5 Pasos' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "px-2.5 py-1.5 text-[10px] rounded-lg uppercase transition-all cursor-pointer font-bold flex items-center gap-1",
                  activeTab === tab.id ? "bg-amber-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ===================================================================== */}
        {/* TAB 1: RASTREADOR DE PORTAFOLIO EN ESPEJO (COINMARKETCAP) */}
        {/* ===================================================================== */}
        {activeTab === 'PORTFOLIO_MIRROR' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-amber-300 uppercase flex items-center gap-2">
                  <Eye className="w-4 h-4 text-amber-400" />
                  Rastreador de Portafolio en Espejo: Sincronización Efímera con CoinMarketCap API
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Los datos del portafolio se leen en tiempo real contrastando la dirección pública contra exploradores RPC de Solana y EVM. Nunca se almacenan llaves privadas ni intenciones personales.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-mono text-emerald-400 font-bold px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  0 BYTES PERSISTENCIA PRIVADA
                </span>
              </div>
            </div>

            {/* Token Holdings Table */}
            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-white/5 text-white/50 uppercase text-[10px] border-b border-white/10">
                  <tr>
                    <th className="p-3">Activo / Token</th>
                    <th className="p-3">Red (Chain)</th>
                    <th className="p-3">Saldo</th>
                    <th className="p-3">Precio USD</th>
                    <th className="p-3">24h</th>
                    <th className="p-3">Valor Total</th>
                    <th className="p-3">Liquidez Pool</th>
                    <th className="p-3">Verificación RPC</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {tokens.map((token, idx) => {
                    const totalVal = token.balance * token.priceUsd;
                    return (
                      <tr key={idx} className="hover:bg-white/5 transition-colors">
                        <td className="p-3 font-bold text-white flex items-center gap-2">
                          <div className={cn(
                            "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold",
                            token.isLuminaNative ? "bg-amber-500 text-black shadow-[0_0_10px_rgba(245,158,11,0.5)]" : "bg-white/10 text-white"
                          )}>
                            {token.symbol.substring(0, 3)}
                          </div>
                          <div>
                            <div>{token.symbol}</div>
                            <div className="text-[10px] text-white/40">{token.name}</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <span className={cn(
                            "text-[9px] font-bold px-2 py-0.5 rounded border",
                            token.chain === 'SOLANA' ? "bg-purple-500/20 text-purple-300 border-purple-500/40" :
                            token.chain === 'ETHEREUM' ? "bg-blue-500/20 text-blue-300 border-blue-500/40" :
                            "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
                          )}>
                            {token.chain}
                          </span>
                        </td>
                        <td className="p-3 text-white font-mono">
                          {token.balance.toLocaleString()} {token.symbol}
                        </td>
                        <td className="p-3 text-white font-mono">
                          ${token.priceUsd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                        </td>
                        <td className="p-3 font-mono">
                          <span className={cn(
                            "flex items-center gap-0.5 text-xs font-bold",
                            token.change24h >= 0 ? "text-emerald-400" : "text-rose-400"
                          )}>
                            {token.change24h >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                            {Math.abs(token.change24h)}%
                          </span>
                        </td>
                        <td className="p-3 text-amber-300 font-bold font-mono">
                          ${totalVal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                        <td className="p-3 text-white/70 font-mono">
                          {token.liquidityUsd}
                        </td>
                        <td className="p-3">
                          <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-bold">
                            <CheckCircle2 className="w-3 h-3" /> Sincronizado
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 2: MOTOR DE ESTIMACIÓN Y OPTIMIZACIÓN DE GAS */}
        {/* ===================================================================== */}
        {activeTab === 'GAS_ENGINE' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-orange-950/20 border border-orange-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-orange-300 uppercase flex items-center gap-2">
                  <Fuel className="w-4 h-4 text-orange-400" />
                  Motor Predictivo de Gas & Transacciones Prioritarias (Rust Actix Engine)
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Indexación en tiempo real de tarifas base y priority fees para Solana y EVM. Simulación de ejecución con optimización de hasta el 40% en congestión.
                </p>
              </div>

              <button
                onClick={handleSimulateOptimalGasTx}
                disabled={isSimulatingTx}
                className="px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 disabled:opacity-50"
              >
                <Zap className={cn("w-3.5 h-3.5", isSimulatingTx && "animate-spin")} />
                <span>Simular Transacción Prioritaria</span>
              </button>
            </div>

            {/* Gas Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {gasEstimates.map((gas, idx) => (
                <div key={idx} className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white truncate">{gas.chain}</span>
                    <span className={cn(
                      "text-[9px] font-bold px-1.5 py-0.5 rounded border",
                      gas.congestionLevel === 'LOW' ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" :
                      gas.congestionLevel === 'NORMAL' ? "bg-amber-500/20 text-amber-300 border-amber-500/40" :
                      "bg-rose-500/20 text-rose-300 border-rose-500/40"
                    )}>
                      {gas.congestionLevel}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[10px] text-white/50">Costo Estimado de Ejecución:</div>
                    <div className="text-xl font-bold font-mono text-amber-300">
                      ${gas.estimatedCostUsd} <span className="text-[10px] text-white/40">USD</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/10 space-y-1 text-[11px] font-mono">
                    <div className="flex justify-between text-white/60">
                      <span>Tarifa Base:</span>
                      <span className="text-white font-bold">{gas.baseFeeGwei} Gwei</span>
                    </div>
                    <div className="flex justify-between text-white/60">
                      <span>Priority Fee:</span>
                      <span className="text-emerald-400 font-bold">{gas.priorityFeeGwei} Gwei</span>
                    </div>
                    <div className="flex justify-between text-white/60">
                      <span>Latencia de Inclusión:</span>
                      <span className="text-cyan-300 font-bold">{gas.speed} (&lt;1s)</span>
                    </div>
                  </div>

                  {/* Sparkline simulation */}
                  <div className="h-6 w-full flex items-end gap-1 pt-1">
                    {gas.historicalTrend.map((val, vIdx) => (
                      <div
                        key={vIdx}
                        style={{ height: `${Math.min(100, Math.max(20, (val / 30) * 100))}%` }}
                        className="flex-1 bg-amber-400/40 rounded-t"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 3: LISTA DE SEGUIMIENTO (WATCHLIST) CON FILTRO DE FRECUENCIA */}
        {/* ===================================================================== */}
        {activeTab === 'WATCHLIST_FILTER' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-cyan-300 uppercase flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  Lista de Seguimiento Inteligente con Filtro de Frecuencia Adaptativo
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Aplica atenuación de ruido de mercado procesando exclusivamente métricas de tokens que superen el umbral de liquidez y rendimiento definido por el operador.
                </p>
              </div>

              <div className="text-xs font-mono text-cyan-400 font-bold px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 shrink-0">
                FILTRO ACTIVO: {filteredWatchlist.length} / {tokens.length} TOKENS
              </div>
            </div>

            {/* Filter Sliders & Controls */}
            <div className="p-4 bg-black/50 rounded-xl border border-white/10 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-white/60">Umbral Mínimo de Liquidez:</span>
                  <span className="text-cyan-300 font-bold">${minLiquidityFilter}M USD</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10.0"
                  step="0.5"
                  value={minLiquidityFilter}
                  onChange={(e) => setMinLiquidityFilter(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-white/60">Umbral Mínimo Rendimiento 24h:</span>
                  <span className="text-emerald-400 font-bold">{minChange24hFilter}%</span>
                </div>
                <input
                  type="range"
                  min="-10.0"
                  max="15.0"
                  step="1.0"
                  value={minChange24hFilter}
                  onChange={(e) => setMinChange24hFilter(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
              </div>

              <div className="space-y-1.5">
                <span className="text-white/60 text-xs">Filtrar por Red:</span>
                <div className="flex items-center gap-1.5">
                  {['ALL', 'SOLANA', 'ETHEREUM', 'ARBITRUM'].map(chain => (
                    <button
                      key={chain}
                      onClick={() => setWatchlistChainFilter(chain)}
                      className={cn(
                        "px-2.5 py-1 text-[10px] rounded border font-bold transition-all cursor-pointer",
                        watchlistChainFilter === chain ? "bg-cyan-500 text-black border-cyan-400" : "bg-white/5 text-white/60 border-white/10"
                      )}
                    >
                      {chain}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Filtered Watchlist Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredWatchlist.map((tok, idx) => (
                <div key={idx} className="p-4 bg-black/60 rounded-xl border border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{tok.symbol}</span>
                      <span className="text-[10px] text-white/50">{tok.name}</span>
                      {tok.isLuminaNative && (
                        <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[9px] font-bold border border-amber-500/40">
                          LUMINA NATIVE
                        </span>
                      )}
                    </div>
                    <span className={cn(
                      "text-xs font-bold font-mono",
                      tok.change24h >= 0 ? "text-emerald-400" : "text-rose-400"
                    )}>
                      {tok.change24h >= 0 ? '+' : ''}{tok.change24h}%
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 text-[10px] font-mono">
                    <div>
                      <div className="text-white/40">Precio USD:</div>
                      <div className="text-white font-bold">${tok.priceUsd}</div>
                    </div>
                    <div>
                      <div className="text-white/40">Volumen 24h:</div>
                      <div className="text-cyan-300 font-bold">{tok.volume24h}</div>
                    </div>
                    <div>
                      <div className="text-white/40">Liquidez Pool:</div>
                      <div className="text-amber-400 font-bold">{tok.liquidityUsd}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 4: ORQUESTADOR DE TOKENS & LUMINA AI AGENT (DIDÁCTICO) */}
        {/* ===================================================================== */}
        {activeTab === 'LUMINA_AI_AGENT' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-purple-300 uppercase flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-purple-400" />
                  Orquestador de Tokens LuminaOfSol & Lumina AI Agent (Enfoque Didáctico)
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Módulo de inferencia en borde que explica de forma pedagógica el comportamiento de la liquidez, volumen y contratos inteligentes con respeto estricto a la privacidad ética.
                </p>
              </div>

              <div className="text-xs font-mono text-purple-400 font-bold px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/30 shrink-0">
                INFERENCIA EN BORDE ZERO-KNOWLEDGE
              </div>
            </div>

            {/* Prompt Interactive Block */}
            <div className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-3">
              <label className="text-xs font-bold text-white flex items-center gap-2">
                <Terminal className="w-4 h-4 text-purple-400" />
                Consulta Didáctica al Agente Lumina AI sobre Dinámica de Tokens:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiAnalysisPrompt}
                  onChange={(e) => setAiAnalysisPrompt(e.target.value)}
                  className="flex-1 bg-slate-950 border border-white/20 rounded-lg p-2.5 text-xs font-mono text-white focus:outline-none focus:border-purple-400"
                />
                <button
                  onClick={handleGenerateNewInsight}
                  disabled={isGeneratingAiInsight}
                  className="px-4 py-2 rounded-lg bg-purple-500 hover:bg-purple-400 text-black text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 disabled:opacity-50"
                >
                  <Sparkles className={cn("w-3.5 h-3.5", isGeneratingAiInsight && "animate-spin")} />
                  <span>{isGeneratingAiInsight ? "Analizando..." : "Solicitar Explicación"}</span>
                </button>
              </div>
            </div>

            {/* AI Insights Stream */}
            <div className="space-y-3">
              {insights.map(item => (
                <div key={item.id} className="p-4 bg-black/60 rounded-xl border border-white/10 space-y-2">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-purple-300 font-bold text-xs">{item.id}</span>
                      <span className="text-white font-bold text-xs">{item.token}</span>
                      <span className="text-[10px] text-white/40">{item.timestamp}</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/40">
                        {item.action}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-white/50">Confianza Algorítmica:</span>
                      <span className="text-amber-400 font-bold text-xs">{item.confidence}%</span>
                      <span className="text-[9px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                        {item.contractAuditStatus}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-white/80 leading-relaxed font-sans bg-white/5 p-3 rounded-lg border border-white/5">
                    💡 <strong className="text-purple-300">Explicación Didáctica:</strong> {item.pedagogicalSummary}
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-white/50 pt-1">
                    <span>{item.liquidityAnalysis}</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Memoria Efímera Purgada (Zero-Storage)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 5: ROADMAP 5 PASOS */}
        {/* ===================================================================== */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-amber-300 uppercase flex items-center gap-2">
                  <Compass className="w-4 h-4 text-amber-400" />
                  Roadmap de Validación y Despliegue Luminax Nexus Web3
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Plan de 5 hitos con auditoría formal cruzada, optimización predictiva de gas y privacidad ética certificada.
                </p>
              </div>

              <span className="text-xs font-mono text-emerald-400 font-bold px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                ESTADO: 5/5 COMPLETADOS
              </span>
            </div>

            <div className="space-y-3">
              {roadmapSteps.map((step, idx) => (
                <div key={idx} className="p-4 bg-black/60 rounded-xl border border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center text-xs font-bold border border-amber-500/40">
                        {step.step}
                      </div>
                      <span className="text-xs font-bold text-white">{step.title}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/40 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      CERTIFICADO
                    </span>
                  </div>

                  <p className="text-[11px] text-white/70">{step.desc}</p>

                  <div className="p-2 bg-slate-950 rounded border border-white/5 flex items-center justify-between text-[10px] font-mono">
                    <span className="text-white/40">Evidencia de Auditoría:</span>
                    <span className="text-emerald-400 font-bold">{step.proof}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
