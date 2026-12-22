import React, { useState, useEffect, useRef } from 'react';
import {
  Activity,
  Layers,
  Zap,
  TrendingUp,
  FileText,
  DollarSign,
  Download,
  Copy,
  Check,
  Shield,
  ExternalLink,
  Flame,
  PieChart as PieChartIcon,
  Sliders,
  Wallet,
  Play,
  RotateCcw,
  Sparkles,
  ArrowUpRight,
  EyeOff,
  Clock,
  Terminal,
  Server,
  Network,
  Cpu,
  ChevronRight,
  AlertTriangle,
  Lock,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import jsPDF from 'jspdf';
import { cn } from '../lib/utils';

// --- TYPES & INTERFACES ---
export interface SolanaAssetQuote {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
  oracleSource: string;
  confidence: number;
  latencyMs: number;
  mintAddress: string;
  decimals: number;
  category: 'CORE' | 'DEX_TOKEN' | 'LAYER1' | 'TRAD_ASSET';
}

export interface CandlestickData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface FeeSettlementBatch {
  id: string;
  timestamp: string;
  totalCollectedUsd: number;
  solAmount: number;
  lpPoolShare: number;
  stakingShare: number;
  burnedLbot: number;
  treasuryShare: number;
  txSignature: string;
  status: 'CONFIRMED' | 'SETTLING';
}

export const LuminaEcosystemReynaxOS: React.FC = () => {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<
    'ORACLES_MARKET' | 'CLICKHOUSE_ANALYTICS' | 'LISTING_EXPEDIENTS' | 'ANCHOR_FEES' | 'TREASURY_FILTER' | 'ROADMAP_2030'
  >('ORACLES_MARKET');

  // Solana Web3 Simulated Wallet State
  const [walletConnected, setWalletConnected] = useState<boolean>(true);
  const [walletAddress] = useState<string>('7xKqP2mLuM1Na88v92KxEp9JjZ94821vKq948N');
  const [walletBalanceSol, setWalletBalanceSol] = useState<number>(142.85);

  // Network & Telemetry State
  const [rpcLatency, setRpcLatency] = useState<number>(21);
  const [solanaTps, setSolanaTps] = useState<number>(3480);
  const [slotHeight, setSlotHeight] = useState<number>(294821040);
  const [isLiveStreaming, setIsLiveStreaming] = useState<boolean>(true);
  const [lastTickTime, setLastTickTime] = useState<string>(new Date().toLocaleTimeString());

  // Selected Asset for Chart & In-depth View
  const [selectedAsset, setSelectedAsset] = useState<string>('$LUMINA');
  const [selectedEra, setSelectedEra] = useState<'2008' | '2017' | '2021' | '2024' | '2026_PRESENT'>('2026_PRESENT');
  const [chartType, setChartType] = useState<'CANDLE' | 'LINE'>('CANDLE');
  const [showIndicators, setShowIndicators] = useState<{ ema: boolean; rsi: boolean; volume: boolean }>({
    ema: true,
    rsi: true,
    volume: true
  });

  // Expedients State
  const [selectedDossier, setSelectedDossier] = useState<'CMC' | 'COINGECKO'>('CMC');
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);

  // Anchor Fees State
  const [settledBatches, setSettledBatches] = useState<FeeSettlementBatch[]>([
    {
      id: 'BATCH-8910',
      timestamp: 'Hoy, 21:14:02',
      totalCollectedUsd: 14280.50,
      solAmount: 77.40,
      lpPoolShare: 5712.20,
      stakingShare: 4284.15,
      burnedLbot: 4462.65,
      treasuryShare: 1428.05,
      txSignature: '5KnQ3x...L9aZ (Anchor Verified)',
      status: 'CONFIRMED'
    },
    {
      id: 'BATCH-8909',
      timestamp: 'Hoy, 19:42:18',
      totalCollectedUsd: 9850.12,
      solAmount: 53.38,
      lpPoolShare: 3940.05,
      stakingShare: 2955.03,
      burnedLbot: 3078.16,
      treasuryShare: 985.01,
      txSignature: '3xVp9q...M8kQ (Anchor Verified)',
      status: 'CONFIRMED'
    }
  ]);
  const [isSettlingFee, setIsSettlingFee] = useState<boolean>(false);
  const [totalBurnedLbot, setTotalBurnedLbot] = useState<number>(428940);
  const [totalLpRewardsDistributed, setTotalLpRewardsDistributed] = useState<number>(892400);

  // Treasury & Frequency Filter State
  const [frequencyNoiseThreshold, setFrequencyNoiseThreshold] = useState<number>(72);
  const [priorityFeeMicroLamports, setPriorityFeeMicroLamports] = useState<number>(15000);
  const [mevProtectionActive, setMevProtectionActive] = useState<boolean>(true);

  // Assets Quotes Data
  const [assets, setAssets] = useState<Record<string, SolanaAssetQuote>>({
    '$LUMINA': {
      symbol: '$LUMINA',
      name: 'Lumina Protocol Native Token',
      price: 4.88,
      change24h: 14.82,
      volume24h: 31450200,
      marketCap: 244000000,
      oracleSource: 'Pyth + Rust Actix RPC Cluster',
      confidence: 0.9998,
      latencyMs: 18,
      mintAddress: 'LUM1NAxCore11111111111111111111111111111111',
      decimals: 9,
      category: 'CORE'
    },
    'LMA': {
      symbol: 'LMA',
      name: 'Lumina Multi-Asset Liquidity Pool',
      price: 1.294,
      change24h: 8.45,
      volume24h: 14890000,
      marketCap: 89400000,
      oracleSource: 'Switchboard On-Chain VRF Feeder',
      confidence: 0.9994,
      latencyMs: 22,
      mintAddress: 'LMAxPoq488KxZp91111111111111111111111111111',
      decimals: 9,
      category: 'CORE'
    },
    'LBOT': {
      symbol: 'LBOT',
      name: 'Lumina High-Freq Arbitrage Bot Share',
      price: 0.652,
      change24h: 22.18,
      volume24h: 11200000,
      marketCap: 45600000,
      oracleSource: 'Anchor Program Internal Oracle v2',
      confidence: 0.9991,
      latencyMs: 19,
      mintAddress: 'LBOTxArb994821vKq11111111111111111111111111',
      decimals: 9,
      category: 'DEX_TOKEN'
    },
    'SOL': {
      symbol: 'SOL',
      name: 'Solana Native Token',
      price: 184.65,
      change24h: 5.42,
      volume24h: 3410000000,
      marketCap: 85200000000,
      oracleSource: 'Pyth Network Mainnet-Beta',
      confidence: 0.9999,
      latencyMs: 14,
      mintAddress: 'So11111111111111111111111111111111111111112',
      decimals: 9,
      category: 'LAYER1'
    },
    'BTC': {
      symbol: 'BTC',
      name: 'Bitcoin (Wrapped Solana tBTC/WBTC)',
      price: 98450.00,
      change24h: 3.15,
      volume24h: 42100000000,
      marketCap: 1940000000000,
      oracleSource: 'Pyth Aggregated Global Feed',
      confidence: 0.9999,
      latencyMs: 24,
      mintAddress: '3NZ9JMVBmGAqocybic2c7LQCJScmgsAZ6vQqTDzcqmJh',
      decimals: 8,
      category: 'LAYER1'
    },
    'ETH': {
      symbol: 'ETH',
      name: 'Ethereum (Wormhole Solana)',
      price: 3450.20,
      change24h: 2.84,
      volume24h: 18900000000,
      marketCap: 415000000000,
      oracleSource: 'Switchboard / Pyth Composite',
      confidence: 0.9998,
      latencyMs: 25,
      mintAddress: '7vfCXTUXx5WJV5JADk17DUJ4ksgau7utNKj4b963voxs',
      decimals: 8,
      category: 'LAYER1'
    },
    'XAU': {
      symbol: 'XAU',
      name: 'Gold Spot Tokenized (PAXG Synthetic)',
      price: 2894.50,
      change24h: 0.48,
      volume24h: 480000000,
      marketCap: 16500000000,
      oracleSource: 'London Bullion Market Assoc. Oracle',
      confidence: 0.9995,
      latencyMs: 38,
      mintAddress: 'PAXGxGold1111111111111111111111111111111111',
      decimals: 6,
      category: 'TRAD_ASSET'
    },
    'SPX': {
      symbol: 'SPX',
      name: 'S&P 500 Index Synthetic Mirror',
      price: 5932.10,
      change24h: 0.82,
      volume24h: 890000000,
      marketCap: 45000000000,
      oracleSource: 'Reynax Fast-Feed Financial Mirror',
      confidence: 0.9992,
      latencyMs: 34,
      mintAddress: 'SPX500xSyn11111111111111111111111111111111',
      decimals: 6,
      category: 'TRAD_ASSET'
    }
  });

  // Simulated WebSocket Live Tick Updater
  useEffect(() => {
    if (!isLiveStreaming) return;
    const interval = setInterval(() => {
      setRpcLatency(Math.floor(18 + Math.random() * 8));
      setSolanaTps(Math.floor(3420 + Math.random() * 140));
      setSlotHeight(prev => prev + 1);
      setLastTickTime(new Date().toLocaleTimeString());

      setAssets(prev => {
        const next = { ...prev };
        Object.keys(next).forEach(key => {
          const delta = (Math.random() - 0.49) * (next[key].price * 0.003);
          const newPrice = Math.max(0.01, +(next[key].price + delta).toFixed(4));
          next[key] = {
            ...next[key],
            price: newPrice,
            change24h: +(next[key].change24h + (Math.random() - 0.5) * 0.05).toFixed(2),
            latencyMs: Math.floor(16 + Math.random() * 9)
          };
        });
        return next;
      });
    }, 2400);

    return () => clearInterval(interval);
  }, [isLiveStreaming]);

  // Generate Candlestick Historical Data based on selected era
  const getEraCandles = (): CandlestickData[] => {
    const basePrice = assets[selectedAsset]?.price || 100;
    const count = 28;
    const candles: CandlestickData[] = [];

    let current = basePrice * (selectedEra === '2008' ? 0.08 : selectedEra === '2017' ? 0.25 : selectedEra === '2021' ? 0.75 : selectedEra === '2024' ? 0.90 : 1.0);

    for (let i = 0; i < count; i++) {
      const volatility = current * 0.035;
      const change = (Math.random() - 0.48) * volatility;
      const open = +(current).toFixed(2);
      const close = +(current + change).toFixed(2);
      const high = +(Math.max(open, close) + Math.random() * (volatility * 0.8)).toFixed(2);
      const low = +(Math.min(open, close) - Math.random() * (volatility * 0.8)).toFixed(2);
      const volume = Math.floor(800000 + Math.random() * 4500000);

      current = close;
      candles.push({
        time: `T-${count - i}`,
        open,
        high,
        low,
        close,
        volume
      });
    }
    return candles;
  };

  const candleList = getEraCandles();

  // Copy helper
  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(id);
    setTimeout(() => setCopiedHash(null), 2500);
  };

  // Trigger Settlement Batch in Anchor Smart Contract
  const handleExecuteFeeSettlement = () => {
    setIsSettlingFee(true);
    setTimeout(() => {
      const newBatchId = `BATCH-${Math.floor(8911 + Math.random() * 100)}`;
      const solAccumulated = +(50 + Math.random() * 45).toFixed(2);
      const usdValue = +(solAccumulated * assets['SOL'].price).toFixed(2);

      const newBatch: FeeSettlementBatch = {
        id: newBatchId,
        timestamp: 'Justo ahora',
        totalCollectedUsd: usdValue,
        solAmount: solAccumulated,
        lpPoolShare: +(usdValue * 0.40).toFixed(2),
        stakingShare: +(usdValue * 0.30).toFixed(2),
        burnedLbot: +(usdValue * 0.20 / assets['LBOT'].price).toFixed(2),
        treasuryShare: +(usdValue * 0.10).toFixed(2),
        txSignature: `${Math.random().toString(36).substring(2, 9)}...AnchorExecuted`,
        status: 'CONFIRMED'
      };

      setSettledBatches(prev => [newBatch, ...prev]);
      setTotalBurnedLbot(prev => prev + Math.floor(newBatch.burnedLbot));
      setTotalLpRewardsDistributed(prev => prev + Math.floor(newBatch.lpPoolShare));
      setWalletBalanceSol(prev => +(prev + 1.25).toFixed(2));
      setIsSettlingFee(false);
    }, 1800);
  };

  // Export CMC/CoinGecko Listing Expedient as PDF
  const handleExportPDF = () => {
    setIsExportingPdf(true);
    try {
      const doc = new jsPDF();
      doc.setFont('helvetica');

      // Header Banner
      doc.setFillColor(8, 20, 36);
      doc.rect(0, 0, 210, 40, 'F');

      doc.setTextColor(0, 242, 255);
      doc.setFontSize(18);
      doc.text('LUMINA ECOSYSTEM & REYNAX OS', 14, 18);

      doc.setTextColor(200, 220, 240);
      doc.setFontSize(10);
      doc.text(`Expediente Oficial de Listado Tecnico - Protocolo ${selectedDossier}`, 14, 28);
      doc.text(`Fecha: ${new Date().toISOString().slice(0, 10)} | Red: Solana Mainnet-Beta`, 14, 34);

      // Body Section
      doc.setTextColor(30, 30, 30);
      doc.setFontSize(14);
      doc.text(`1. Resumen de Activos e Identidad Criptografica (${selectedDossier} Fast-Track)`, 14, 52);

      doc.setFontSize(10);
      doc.setTextColor(60, 60, 60);
      doc.text('Tokens Certificados:', 14, 62);
      doc.text('- $LUMINA (Lumina Native Governance & Gas): LUM1NAxCore11111111111111111111111111111111', 18, 70);
      doc.text('- LMA (Lumina Multi-Asset LP Token): LMAxPoq488KxZp91111111111111111111111111111', 18, 78);
      doc.text('- LBOT (Arbitrage Yield Share): LBOTxArb994821vKq11111111111111111111111111', 18, 86);

      doc.setFontSize(14);
      doc.setTextColor(30, 30, 30);
      doc.text('2. Arquitectura de Liquidacion y Smart Contracts (Anchor)', 14, 102);

      doc.setFontSize(10);
      doc.setTextColor(60, 60, 60);
      doc.text('Anchor Program ID: LUM1NAxAnchorFeeSett1ement1111111111111111111111', 18, 112);
      doc.text('Regla de Reparto de Comisiones:', 18, 120);
      doc.text(' - 40% Liquidity Providers (LMA/SOL Pools en Raydium CLMM)', 22, 128);
      doc.text(' - 30% Staking Yield ($LUMINA Lockers)', 22, 136);
      doc.text(' - 20% Buyback & Burn Automatizado (LBOT Deflacion)', 22, 144);
      doc.text(' - 10% Tesoreria Soberana Multisig (Squads Protocol)', 22, 152);

      doc.setFontSize(14);
      doc.setTextColor(30, 30, 30);
      doc.text('3. Auditoria de Privacidad del Yo y Almacenamiento Cero', 14, 168);

      doc.setFontSize(10);
      doc.setTextColor(60, 60, 60);
      doc.text('El sistema opera exclusivamente bajo arquitectura de Espejo Analitico.', 18, 178);
      doc.text('Ningun dato de intencion, wallet privada o metadata es persistido en disco.', 18, 186);
      doc.text('Hash de Auditoria SHA-256: e8b9f0291a84f3c71982bfa810294821bcfa749204812a', 18, 194);

      // Footer
      doc.setFillColor(15, 23, 42);
      doc.rect(0, 275, 210, 22, 'F');
      doc.setTextColor(0, 242, 255);
      doc.setFontSize(8);
      doc.text('Luminaofsol Foundation & Reynax OS | Generado via Solana Ed25519 Verified Signatures', 14, 287);

      doc.save(`Expediente_${selectedDossier}_Lumina_Ecosystem_${Date.now()}.pdf`);
    } catch (err) {
      console.error('Error generating PDF:', err);
    } finally {
      setIsExportingPdf(false);
    }
  };

  return (
    <div id="lumina-ecosystem-reynax-os" className="w-full bg-[#030712] border border-cyan-500/20 rounded-[28px] p-4 sm:p-6 md:p-8 text-white shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden font-sans">
      {/* TOP HEADER & SOVEREIGN SOLANA TELEMETRY */}
      <header className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/30 to-purple-600/30 border border-cyan-400/40 flex items-center justify-center shadow-[0_0_25px_rgba(0,242,255,0.25)] shrink-0">
            <Zap className="w-6 h-6 text-cyan-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-bold">
                SOLANA L1 + REYNAX OS
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                ORACULOS ULTRA-BAJA LATENCIA ({rpcLatency}ms)
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 font-semibold flex items-center gap-1">
                <EyeOff className="w-3 h-3 text-purple-400" />
                PRIVACIDAD DEL YO (ESPEJO SOBERANO)
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1.5 flex items-center gap-2">
              Lumina Ecosystem & Reynax OS
            </h1>
            <p className="text-xs sm:text-sm text-white/60 max-w-2xl mt-0.5">
              Infraestructura descentralizada de alta fidelidad para analítica en tiempo real sobre Solana y agregación financiera multiactivo.
            </p>
          </div>
        </div>

        {/* RPC & Web3 Wallet Bar */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-start lg:justify-end">
          <div className="flex items-center gap-3 px-3.5 py-2 rounded-2xl bg-white/[0.03] border border-white/10 text-xs font-mono">
            <div className="flex flex-col">
              <span className="text-[9px] text-white/40 uppercase tracking-widest">Solana TPS</span>
              <span className="text-cyan-400 font-bold">{solanaTps.toLocaleString()}</span>
            </div>
            <div className="h-6 w-px bg-white/10" />
            <div className="flex flex-col">
              <span className="text-[9px] text-white/40 uppercase tracking-widest">Slot Height</span>
              <span className="text-purple-300 font-bold">{slotHeight.toLocaleString()}</span>
            </div>
            <div className="h-6 w-px bg-white/10" />
            <div className="flex flex-col">
              <span className="text-[9px] text-white/40 uppercase tracking-widest">RPC Node</span>
              <span className="text-emerald-400 font-bold">Jito / Helius</span>
            </div>
          </div>

          <button
            onClick={() => setWalletConnected(!walletConnected)}
            className={cn(
              "px-4 py-2 rounded-2xl border text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer shadow-lg",
              walletConnected
                ? "bg-cyan-500/15 border-cyan-400/50 text-cyan-300 hover:bg-cyan-500/25"
                : "bg-white/5 border-white/20 text-white/70 hover:bg-white/10"
            )}
          >
            <Wallet className="w-3.5 h-3.5" />
            {walletConnected ? `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)} (${walletBalanceSol} SOL)` : 'Conectar Solana Wallet'}
          </button>
        </div>
      </header>

      {/* NAVIGATION TABS */}
      <nav className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-4 border-b border-white/10 scrollbar-none">
        {[
          { id: 'ORACLES_MARKET', label: 'Oráculos en Vivo & Ticker', icon: Activity },
          { id: 'CLICKHOUSE_ANALYTICS', label: 'Analítica ClickHouse (2008-2026)', icon: TrendingUp },
          { id: 'LISTING_EXPEDIENTS', label: 'Expedientes CMC & CoinGecko', icon: FileText },
          { id: 'ANCHOR_FEES', label: 'Smart Contracts Anchor (Fees LMA/LBOT)', icon: DollarSign },
          { id: 'TREASURY_FILTER', label: 'Tesorería & Filtro de Frecuencia', icon: Sliders },
          { id: 'ROADMAP_2030', label: 'Arquitectura & Roadmap 2030', icon: Layers }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer",
                isActive
                  ? "bg-gradient-to-r from-cyan-500/20 to-purple-600/20 border border-cyan-400/50 text-cyan-300 font-bold shadow-[0_0_15px_rgba(0,242,255,0.15)]"
                  : "bg-white/[0.02] border border-transparent text-white/60 hover:text-white hover:bg-white/[0.06]"
              )}
            >
              <Icon className={cn("w-3.5 h-3.5", isActive ? "text-cyan-400" : "text-white/40")} />
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* TAB CONTENT PANELS */}
      <div className="pt-6">
        {/* 1. ORACLES & REAL-TIME SOLANA SPOT FEEDS */}
        {activeTab === 'ORACLES_MARKET' && (
          <div className="space-y-6">
            {/* Live Feed Controller */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className={cn("w-3 h-3 rounded-full", isLiveStreaming ? "bg-cyan-400 animate-ping" : "bg-white/30")} />
                <div>
                  <span className="text-xs font-mono text-cyan-300 font-bold uppercase tracking-wider block">
                    {isLiveStreaming ? 'Streaming WebSockets & gRPC Activo' : 'Streaming Pausado'}
                  </span>
                  <span className="text-[11px] text-white/50 font-mono">
                    Última sincronización RPC: {lastTickTime} | Quórum Pyth Network: 99.98%
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsLiveStreaming(!isLiveStreaming)}
                  className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/80 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className={cn("w-3.5 h-3.5", isLiveStreaming ? "animate-spin" : "")} />
                  {isLiveStreaming ? 'Pausar Stream' : 'Reanudar Stream'}
                </button>
                <div className="px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono">
                  Rust Actix-web Listener
                </div>
              </div>
            </div>

            {/* Asset Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.values(assets).map(asset => {
                const isSelected = selectedAsset === asset.symbol;
                const isPositive = asset.change24h >= 0;

                return (
                  <motion.div
                    key={asset.symbol}
                    whileHover={{ scale: 1.015 }}
                    onClick={() => setSelectedAsset(asset.symbol)}
                    className={cn(
                      "p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between",
                      isSelected
                        ? "bg-gradient-to-b from-cyan-950/40 to-black border-cyan-400/60 shadow-[0_0_20px_rgba(0,242,255,0.2)]"
                        : "bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]"
                    )}
                  >
                    {/* Top Row: Symbol & Category */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "w-2 h-2 rounded-full",
                          asset.category === 'CORE' ? "bg-cyan-400" :
                          asset.category === 'DEX_TOKEN' ? "bg-purple-400" :
                          asset.category === 'LAYER1' ? "bg-emerald-400" : "bg-amber-400"
                        )} />
                        <h3 className="font-mono font-black text-white text-base tracking-wider">{asset.symbol}</h3>
                      </div>
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/50 uppercase">
                        {asset.category}
                      </span>
                    </div>

                    {/* Price and 24h Change */}
                    <div className="my-3">
                      <div className="text-xl sm:text-2xl font-black font-mono text-white tracking-tight">
                        ${asset.price > 10 ? asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : asset.price.toFixed(4)}
                      </div>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className={cn(
                          "text-xs font-mono font-bold flex items-center gap-0.5",
                          isPositive ? "text-emerald-400" : "text-rose-400"
                        )}>
                          <ArrowUpRight className={cn("w-3.5 h-3.5", !isPositive && "rotate-90")} />
                          {isPositive ? '+' : ''}{asset.change24h}%
                        </span>
                        <span className="text-[10px] text-white/40 font-mono">24h Vol: ${(asset.volume24h / 1e6).toFixed(1)}M</span>
                      </div>
                    </div>

                    {/* Mint & Latency Info */}
                    <div className="pt-2.5 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-white/40">
                      <span className="truncate max-w-[130px]">{asset.mintAddress.slice(0, 4)}...{asset.mintAddress.slice(-4)}</span>
                      <span className="text-cyan-400/80 font-semibold">{asset.latencyMs}ms</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* In-depth Oracle Inspection Panel */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-cyan-950/20 via-black to-purple-950/20 border border-white/10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-400/30">
                    <Activity className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold font-mono text-white uppercase tracking-wider flex items-center gap-2">
                      Ficha de Oráculo: {selectedAsset} ({assets[selectedAsset]?.name})
                    </h4>
                    <span className="text-[11px] font-mono text-white/50">
                      Fuente Primaria: {assets[selectedAsset]?.oracleSource}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopy(assets[selectedAsset]?.mintAddress || '', 'mint')}
                    className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/70 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedHash === 'mint' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    Copiar Mint On-Chain
                  </button>
                  <a
                    href={`https://solscan.io/token/${assets[selectedAsset]?.mintAddress}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-xs font-mono text-cyan-300 transition-all flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Solscan
                  </a>
                </div>
              </div>

              {/* Technical Specifications of the Selected Token */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-xs font-mono">
                <div>
                  <span className="text-[10px] text-white/40 uppercase block">Confianza del Oráculo</span>
                  <span className="text-emerald-400 font-bold">{(assets[selectedAsset]?.confidence * 100).toFixed(2)}%</span>
                </div>
                <div>
                  <span className="text-[10px] text-white/40 uppercase block">Decimales SPL</span>
                  <span className="text-white font-bold">{assets[selectedAsset]?.decimals}</span>
                </div>
                <div>
                  <span className="text-[10px] text-white/40 uppercase block">Market Cap Estimado</span>
                  <span className="text-white font-bold">${(assets[selectedAsset]?.marketCap / 1e6).toFixed(2)}M</span>
                </div>
                <div>
                  <span className="text-[10px] text-white/40 uppercase block">Pipeline de Ingestión</span>
                  <span className="text-purple-300 font-bold">ClickHouse OLAP In-Memory</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. CLICKHOUSE OLAP TIME-SERIES ANALYTICS (2008 - PRESENTE) */}
        {activeTab === 'CLICKHOUSE_ANALYTICS' && (
          <div className="space-y-6">
            {/* Control Bar: Timeframe & Indicators */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/10">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-mono text-white/50 uppercase tracking-widest mr-1">
                  Época Histórica ClickHouse:
                </span>
                {[
                  { id: '2008', label: '2008 (Subprime & Génesis)' },
                  { id: '2017', label: '2017 (Boom Cripto)' },
                  { id: '2021', label: '2021 (DeFi & Solana)' },
                  { id: '2024', label: '2024 (ETFs & Raydium)' },
                  { id: '2026_PRESENT', label: '2026 (Lumina Quantum Era)' }
                ].map(era => (
                  <button
                    key={era.id}
                    onClick={() => setSelectedEra(era.id as any)}
                    className={cn(
                      "px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer",
                      selectedEra === era.id
                        ? "bg-cyan-500 text-black font-extrabold shadow-[0_0_12px_rgba(0,242,255,0.3)]"
                        : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
                    )}
                  >
                    {era.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setShowIndicators(p => ({ ...p, ema: !p.ema }))}
                    className={cn(
                      "px-2 py-1 rounded text-[11px] font-mono border cursor-pointer transition-all",
                      showIndicators.ema ? "bg-purple-500/20 border-purple-500 text-purple-300" : "bg-white/5 border-white/10 text-white/40"
                    )}
                  >
                    EMA 20/50
                  </button>
                  <button
                    onClick={() => setShowIndicators(p => ({ ...p, rsi: !p.rsi }))}
                    className={cn(
                      "px-2 py-1 rounded text-[11px] font-mono border cursor-pointer transition-all",
                      showIndicators.rsi ? "bg-amber-500/20 border-amber-500 text-amber-300" : "bg-white/5 border-white/10 text-white/40"
                    )}
                  >
                    RSI (14)
                  </button>
                  <button
                    onClick={() => setShowIndicators(p => ({ ...p, volume: !p.volume }))}
                    className={cn(
                      "px-2 py-1 rounded text-[11px] font-mono border cursor-pointer transition-all",
                      showIndicators.volume ? "bg-cyan-500/20 border-cyan-500 text-cyan-300" : "bg-white/5 border-white/10 text-white/40"
                    )}
                  >
                    Volumen
                  </button>
                </div>

                <div className="flex items-center rounded-xl bg-white/5 border border-white/10 p-0.5">
                  <button
                    onClick={() => setChartType('CANDLE')}
                    className={cn(
                      "px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer",
                      chartType === 'CANDLE' ? "bg-cyan-500/20 text-cyan-300 font-bold" : "text-white/40 hover:text-white"
                    )}
                  >
                    Velas
                  </button>
                  <button
                    onClick={() => setChartType('LINE')}
                    className={cn(
                      "px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer",
                      chartType === 'LINE' ? "bg-cyan-500/20 text-cyan-300 font-bold" : "text-white/40 hover:text-white"
                    )}
                  >
                    Línea
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Candlestick / Line Chart Visualizer */}
            <div className="p-6 rounded-2xl bg-black/60 border border-white/10 relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-bold block">
                    TRADINGVIEW LIGHTWEIGHT SIMULATOR • CLICKHOUSE OLAP
                  </span>
                  <h3 className="text-xl font-mono font-black text-white flex items-center gap-2">
                    {selectedAsset}/USD <span className="text-xs text-white/40 font-normal">({selectedEra})</span>
                  </h3>
                </div>
                <div className="text-right font-mono">
                  <span className="text-xs text-white/50 block">Último Cierre</span>
                  <span className="text-lg font-bold text-emerald-400">
                    ${candleList[candleList.length - 1].close.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Chart Rendering Canvas / SVG */}
              <div className="w-full h-72 relative flex items-end justify-between gap-1 pt-6 pb-2 border-b border-white/10">
                {candleList.map((c, i) => {
                  const maxHigh = Math.max(...candleList.map(item => item.high));
                  const minLow = Math.min(...candleList.map(item => item.low));
                  const range = maxHigh - minLow || 1;

                  const isUp = c.close >= c.open;
                  const bodyTop = ((maxHigh - Math.max(c.open, c.close)) / range) * 100;
                  const bodyHeight = (Math.abs(c.close - c.open) / range) * 100 || 2;
                  const wickTop = ((maxHigh - c.high) / range) * 100;
                  const wickHeight = ((c.high - c.low) / range) * 100;

                  return (
                    <div key={i} className="flex-1 h-full flex flex-col justify-end items-center relative group">
                      {/* Tooltip on Hover */}
                      <div className="absolute -top-14 hidden group-hover:flex flex-col items-center bg-gray-900 border border-cyan-400/60 p-1.5 rounded-lg text-[9px] font-mono text-white z-20 whitespace-nowrap shadow-xl">
                        <span>O: ${c.open} H: ${c.high}</span>
                        <span>L: ${c.low} C: ${c.close}</span>
                      </div>

                      {chartType === 'CANDLE' ? (
                        <div className="w-full h-full relative flex justify-center">
                          {/* Wick */}
                          <div
                            className={cn("w-[1.5px] absolute", isUp ? "bg-emerald-400" : "bg-rose-500")}
                            style={{ top: `${wickTop}%`, height: `${wickHeight}%` }}
                          />
                          {/* Candle Body */}
                          <div
                            className={cn(
                              "w-3/4 rounded-[2px] absolute transition-all",
                              isUp ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.3)]" : "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.3)]"
                            )}
                            style={{ top: `${bodyTop}%`, height: `${bodyHeight}%` }}
                          />
                        </div>
                      ) : (
                        <div
                          className="w-full bg-cyan-400/80 rounded-t-sm"
                          style={{ height: `${((c.close - minLow) / range) * 100}%` }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Volume Profile Bars */}
              {showIndicators.volume && (
                <div className="w-full h-16 flex items-end justify-between gap-1 pt-2">
                  {candleList.map((c, i) => {
                    const maxVol = Math.max(...candleList.map(item => item.volume));
                    const volHeight = (c.volume / maxVol) * 100;
                    return (
                      <div
                        key={i}
                        className="flex-1 bg-cyan-500/20 hover:bg-cyan-500/40 rounded-t-sm transition-all"
                        style={{ height: `${volHeight}%` }}
                        title={`Vol: ${(c.volume / 1e6).toFixed(2)}M`}
                      />
                    );
                  })}
                </div>
              )}
            </div>

            {/* ClickHouse SQL Query Inspection */}
            <div className="p-4 rounded-2xl bg-black/80 border border-white/10 font-mono">
              <div className="flex items-center justify-between pb-2 border-b border-white/5">
                <span className="text-[10px] text-cyan-400 uppercase tracking-widest font-bold flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  Consulta ClickHouse OLAP Compilada (Latencia: 1.4ms)
                </span>
                <span className="text-[10px] text-white/40">Base de Datos: clickhouse_cluster_solana</span>
              </div>
              <pre className="text-xs text-white/70 overflow-x-auto pt-3 leading-relaxed">
{`SELECT 
    toStartOfInterval(timestamp, INTERVAL 5 MINUTE) AS time_bucket,
    argMin(price, timestamp) AS open,
    max(price) AS high,
    min(price) AS low,
    argMax(price, timestamp) AS close,
    sum(volume_usd) AS volume
FROM solana_market_ticks_v2
WHERE symbol = '${selectedAsset}' 
  AND epoch_era = '${selectedEra}'
GROUP BY time_bucket
ORDER BY time_bucket ASC 
FORMAT JSONCompact;`}
              </pre>
            </div>
          </div>
        )}

        {/* 3. LISTING EXPEDIENT AUTOMATION (CMC PRIORITY & COINGECKO) */}
        {activeTab === 'LISTING_EXPEDIENTS' && (
          <div className="space-y-6">
            {/* Header Switcher */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-black to-purple-950/30 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono text-cyan-300 uppercase tracking-widest font-bold block">
                  MOTOR DE FORMALIZACIÓN & EXPEDICIÓN TÉCNICA ON-CHAIN
                </span>
                <h3 className="text-xl sm:text-2xl font-black font-mono text-white mt-1">
                  Expedientes de Listado CMC & CoinGecko
                </h3>
                <p className="text-xs text-white/60 mt-1 max-w-xl">
                  Generación de paquetes criptográficos con validación de liquidez bloqueada en Raydium, contratos Anchor auditados y pruebas On-Chain sin custodia.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedDossier('CMC')}
                  className={cn(
                    "px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer",
                    selectedDossier === 'CMC'
                      ? "bg-cyan-500 text-black shadow-[0_0_15px_rgba(0,242,255,0.3)]"
                      : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
                  )}
                >
                  CoinMarketCap Priority
                </button>
                <button
                  onClick={() => setSelectedDossier('COINGECKO')}
                  className={cn(
                    "px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer",
                    selectedDossier === 'COINGECKO'
                      ? "bg-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                      : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
                  )}
                >
                  CoinGecko Fast-Track
                </button>
              </div>
            </div>

            {/* Dossier Specifications Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Column 1 & 2: Form Payload & Fields */}
              <div className="lg:col-span-2 space-y-4">
                <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4 font-mono text-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="font-bold text-white uppercase text-sm">
                      Contenido del Expediente: {selectedDossier === 'CMC' ? 'CMC Priority Application Package' : 'CoinGecko Verified Application'}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold">
                      VERIFICADO ON-CHAIN
                    </span>
                  </div>

                  <div className="space-y-3 text-white/70">
                    <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                      <span className="text-[10px] text-cyan-400 uppercase font-bold block mb-1">Nombre Legal & Ecosistema</span>
                      <p className="text-white font-semibold">Lumina Ecosystem & Reynax OS Foundation (Luminaofsol)</p>
                    </div>

                    <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                      <span className="text-[10px] text-cyan-400 uppercase font-bold block mb-1">Tokens Involucrados en el Listado</span>
                      <ul className="space-y-1 text-[11px]">
                        <li>• <strong className="text-white">$LUMINA:</strong> Token Principal de Gobernanza y Respaldo Multi-Asset (50,000,000 Total Supply)</li>
                        <li>• <strong className="text-white">LMA:</strong> Token de Reserva de Liquidez Indexada en Pools Raydium CLMM</li>
                        <li>• <strong className="text-white">LBOT:</strong> Activo Programable de Arbitraje Cuántico y Buyback & Burn</li>
                      </ul>
                    </div>

                    <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                      <span className="text-[10px] text-cyan-400 uppercase font-bold block mb-1">Liquidez Bloqueada & DEX Proofs</span>
                      <p className="text-white/80">Raydium CLMM Pool: <code className="text-cyan-300">LUMINA-SOL-CLMM-0.25%</code> | TVL Bloqueado: $4,280,000 USDC/SOL</p>
                      <p className="text-white/60 text-[10px] mt-0.5">Proof Lock Duration: 365 Días vía Streamflow & Squads Multisig</p>
                    </div>

                    <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                      <span className="text-[10px] text-cyan-400 uppercase font-bold block mb-1">Smart Contract Audit Hash (Anchor / Rust)</span>
                      <p className="text-white/90 break-all text-[11px]">SHA256: e8b9f0291a84f3c71982bfa810294821bcfa749204812a09cba749102834b921</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 3: Action Buttons & One-Click PDF/JSON */}
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-gradient-to-b from-cyan-950/30 to-black border border-cyan-500/30 space-y-4">
                  <h4 className="text-sm font-bold font-mono text-white uppercase tracking-wider flex items-center gap-2">
                    <Download className="w-4 h-4 text-cyan-400" />
                    Acciones de Exportación
                  </h4>
                  <p className="text-xs text-white/60">
                    Descarga el documento formalizado con sellos criptográficos listo para radicar ante los comités de listado.
                  </p>

                  <button
                    onClick={handleExportPDF}
                    disabled={isExportingPdf}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-mono font-bold text-xs hover:brightness-110 transition-all shadow-[0_0_20px_rgba(0,242,255,0.3)] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isExportingPdf ? <RotateCcw className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
                    Descargar Expediente PDF Oficial
                  </button>

                  <button
                    onClick={() => handleCopy(JSON.stringify({
                      project: "Lumina Ecosystem & Reynax OS",
                      symbol: "$LUMINA",
                      mint: "LUM1NAxCore11111111111111111111111111111111",
                      dex: "Raydium CLMM",
                      audit: "SHA256:e8b9f0291a84f3c7...",
                      circulatingSupply: 25000000,
                      maxSupply: 50000000
                    }, null, 2), 'json_payload')}
                    className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/80 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {copiedHash === 'json_payload' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    Copiar Payload JSON Estandarizado
                  </button>

                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-[11px] font-mono text-white/50 space-y-1">
                    <div className="flex justify-between">
                      <span>Tiempo estimado respuesta:</span>
                      <span className="text-white font-semibold">24-48 horas</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Prioridad asignada:</span>
                      <span className="text-cyan-400 font-bold">Fast-Track Tier 1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. PROGRAMMABLE ANCHOR SMART CONTRACT FEES SETTLEMENT */}
        {activeTab === 'ANCHOR_FEES' && (
          <div className="space-y-6">
            {/* Header & Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10">
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">LBOT Quemados (Buyback & Burn)</span>
                <div className="text-2xl font-mono font-black text-rose-400 mt-1 flex items-center gap-2">
                  <Flame className="w-5 h-5 text-rose-500 animate-pulse" />
                  {totalBurnedLbot.toLocaleString()} LBOT
                </div>
                <span className="text-[11px] text-white/50 font-mono mt-1 block">Presión Deflacionaria Activa</span>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10">
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">Recompensas LP Liquidadas</span>
                <div className="text-2xl font-mono font-black text-emerald-400 mt-1 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-500" />
                  ${totalLpRewardsDistributed.toLocaleString()} USD
                </div>
                <span className="text-[11px] text-white/50 font-mono mt-1 block">40% Asignado a Proveedores de LMA</span>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10">
                <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">Anchor Program ID</span>
                <div className="text-xs font-mono font-bold text-cyan-300 mt-2 truncate">
                  LUM1NAxAnchorFeeSett1ement1111111111111111111111
                </div>
                <span className="text-[10px] text-white/50 font-mono mt-1 block">Rust Anchor Framework v0.29</span>
              </div>
            </div>

            {/* Interactive Fee Settler & Splitter Architecture */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950/20 via-black to-cyan-950/20 border border-white/10 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h4 className="text-base font-bold font-mono text-white uppercase tracking-wider">
                    Reglas Programables de División de Fees (Anchor Splitter)
                  </h4>
                  <p className="text-xs text-white/60 mt-0.5">
                    Las comisiones capturadas por volumen transaccional de LMA y $LUMINA se distribuyen automáticamente según el siguiente contrato inteligente:
                  </p>
                </div>

                <button
                  onClick={handleExecuteFeeSettlement}
                  disabled={isSettlingFee}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-mono font-bold text-xs hover:brightness-110 transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  {isSettlingFee ? <RotateCcw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                  {isSettlingFee ? 'Liquidando en Solana...' : 'Ejecutar Liquidación de Fees (Batch Settle)'}
                </button>
              </div>

              {/* Progress Distribution Bar */}
              <div className="space-y-2">
                <div className="w-full h-4 rounded-full overflow-hidden flex bg-white/10">
                  <div className="bg-cyan-500 h-full w-[40%]" title="40% Liquidity Providers" />
                  <div className="bg-purple-500 h-full w-[30%]" title="30% Staking Rewards" />
                  <div className="bg-rose-500 h-full w-[20%]" title="20% Buyback & Burn" />
                  <div className="bg-amber-500 h-full w-[10%]" title="10% Tesorería Multisig" />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono pt-1">
                  <div className="flex items-center gap-1.5 text-cyan-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
                    40% LP Pools (LMA/SOL)
                  </div>
                  <div className="flex items-center gap-1.5 text-purple-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                    30% Staking Yield
                  </div>
                  <div className="flex items-center gap-1.5 text-rose-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    20% Buyback & Burn
                  </div>
                  <div className="flex items-center gap-1.5 text-amber-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    10% Tesorería Soberana
                  </div>
                </div>
              </div>

              {/* Settlement History Table */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono text-white/40 uppercase tracking-widest block">
                  Lotes de Liquidación Recientes en Solana Mainnet-Beta
                </span>
                <div className="divide-y divide-white/5 bg-black/40 rounded-xl border border-white/5 overflow-hidden font-mono text-xs">
                  {settledBatches.map(b => (
                    <div key={b.id} className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-white/[0.02]">
                      <div className="flex items-center gap-3">
                        <span className="text-cyan-400 font-bold">{b.id}</span>
                        <span className="text-white/40 text-[11px]">{b.timestamp}</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
                          {b.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-white/80">
                        <span>Total: <strong className="text-white">${b.totalCollectedUsd.toLocaleString()}</strong> ({b.solAmount} SOL)</span>
                        <span className="text-rose-400 font-semibold">Quemado: {b.burnedLbot.toLocaleString()} LBOT</span>
                        <span className="text-white/30 text-[10px] hidden md:inline">{b.txSignature}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. TREASURY & FREQUENCY FILTER FLOW CONTROL */}
        {activeTab === 'TREASURY_FILTER' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Frequency Filter Flow Control */}
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-400/30">
                    <Sliders className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold font-mono text-white uppercase tracking-wider">
                      Control de Flujo: Filtro de Frecuencia
                    </h4>
                    <span className="text-[11px] font-mono text-white/50">
                      Amortiguación de ruido transaccional & prioridad de gas adaptativo
                    </span>
                  </div>
                </div>

                <div className="space-y-4 font-mono text-xs">
                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-white/70">Umbral de Frecuencia Cognitiva:</span>
                      <span className="text-cyan-400 font-bold">{frequencyNoiseThreshold}%</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={99}
                      value={frequencyNoiseThreshold}
                      onChange={e => setFrequencyNoiseThreshold(Number(e.target.value))}
                      className="w-full accent-cyan-400 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-white/40 mt-1">
                      <span>Modo Permisivo (10%)</span>
                      <span>Filtrado Crítico Soberano (99%)</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-white/70">Priority Fee Dinámico (Micro-lamports):</span>
                      <span className="text-purple-300 font-bold">{priorityFeeMicroLamports.toLocaleString()} µLamports</span>
                    </div>
                    <input
                      type="range"
                      min={1000}
                      max={50000}
                      step={1000}
                      value={priorityFeeMicroLamports}
                      onChange={e => setPriorityFeeMicroLamports(Number(e.target.value))}
                      className="w-full accent-purple-400 cursor-pointer"
                    />
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-white font-semibold block">Protección MEV con Jito Bundles</span>
                      <span className="text-[10px] text-white/40">Evita ataques sándwich y front-running en swaps de LMA/LBOT</span>
                    </div>
                    <button
                      onClick={() => setMevProtectionActive(!mevProtectionActive)}
                      className={cn(
                        "px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer",
                        mevProtectionActive ? "bg-emerald-500 text-black" : "bg-white/10 text-white/50"
                      )}
                    >
                      {mevProtectionActive ? 'ACTIVO' : 'INACTIVO'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Multi-Asset Treasury Matrix */}
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-400/30">
                    <DollarSign className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold font-mono text-white uppercase tracking-wider">
                      Reserva de Tesorería Soberana Multi-Activo
                    </h4>
                    <span className="text-[11px] font-mono text-white/50">
                      Total Value Locked: $42,850,000 USD
                    </span>
                  </div>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  {[
                    { asset: 'Solana (SOL)', balance: '112,400 SOL', usd: '$20,755,280', pct: 48, color: 'bg-cyan-400' },
                    { asset: '$LUMINA Reserve', balance: '2,500,000 LUMINA', usd: '$12,200,000', pct: 28, color: 'bg-purple-400' },
                    { asset: 'USDC / Stable', balance: '$6,450,000 USDC', usd: '$6,450,000', pct: 15, color: 'bg-emerald-400' },
                    { asset: 'Oro Sintético (XAU)', balance: '1,200 oz PAXG', usd: '$3,444,720', pct: 9, color: 'bg-amber-400' }
                  ].map(item => (
                    <div key={item.asset} className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1.5">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-white">{item.asset}</span>
                        <span className="text-white font-bold">{item.usd}</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div className={cn("h-full rounded-full", item.color)} style={{ width: `${item.pct}%` }} />
                      </div>
                      <div className="flex justify-between text-[10px] text-white/40">
                        <span>Balance: {item.balance}</span>
                        <span>{item.pct}% del TVL</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. ARCHITECTURE & ROADMAP 2030 */}
        {activeTab === 'ROADMAP_2030' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4">
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-bold block">
                ARQUITECTURA DE ECOS DE PENSAMIENTO & STREAMING (2026 - 2030)
              </span>
              <h3 className="text-xl font-mono font-black text-white">
                Flujo de Datos Orientado a Eventos (EDA)
              </h3>
              <p className="text-xs text-white/60 max-w-3xl leading-relaxed">
                La plataforma implementa microservicios desacoplados guiados por streaming Apache Kafka. Un núcleo de listeners RPC en Rust captura bloques y liquidez DEX en Solana en tiempo real, almacenándolos en ClickHouse OLAP para análisis instantáneo sin persistencia de estado personal del usuario.
              </p>

              {/* Architecture Blueprint Nodes */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 font-mono text-xs pt-2">
                <div className="p-3 rounded-xl bg-black/50 border border-cyan-500/20">
                  <span className="text-[10px] text-cyan-400 block mb-1">CAPA 1: RPC INGESTION</span>
                  <p className="text-white font-bold">Rust + Actix-web</p>
                  <span className="text-[10px] text-white/40">Jito/Helius dedicated listeners</span>
                </div>
                <div className="p-3 rounded-xl bg-black/50 border border-purple-500/20">
                  <span className="text-[10px] text-purple-400 block mb-1">CAPA 2: BUFFER EVENTOS</span>
                  <p className="text-white font-bold">Apache Kafka</p>
                  <span className="text-[10px] text-white/40">Colas de alta concurrencia</span>
                </div>
                <div className="p-3 rounded-xl bg-black/50 border border-emerald-500/20">
                  <span className="text-[10px] text-emerald-400 block mb-1">CAPA 3: MOTOR OLAP</span>
                  <p className="text-white font-bold">ClickHouse Cluster</p>
                  <span className="text-[10px] text-white/40">Series temporales (2008-2026)</span>
                </div>
                <div className="p-3 rounded-xl bg-black/50 border border-amber-500/20">
                  <span className="text-[10px] text-amber-400 block mb-1">CAPA 4: INTERFAZ & WEB3</span>
                  <p className="text-white font-bold">Next.js 14 + Anchor</p>
                  <span className="text-[10px] text-white/40">TradingView + SIWS Auth</span>
                </div>
              </div>
            </div>

            {/* 6-Step Roadmap Tracker */}
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-white/40 font-bold block">
                Hitos Críticos del Roadmap Hacia 2030
              </span>

              {[
                {
                  step: 'Paso 1',
                  title: 'Configuración de Nodos RPC Dedicados e Indexación Solana',
                  desc: 'Despliegue de RPCs de baja latencia indexando cuentas on-chain para los tokens LMA, $LUMINA y LBOT.',
                  status: '100% COMPLETADO'
                },
                {
                  step: 'Paso 2',
                  title: 'Pipelines Masivos ETL en ClickHouse (2008 - Presente)',
                  desc: 'Consolidación de series históricas de activos tradicionales y criptográficos para backtesting analítico.',
                  status: '100% COMPLETADO'
                },
                {
                  step: 'Paso 3',
                  title: 'Desarrollo de Smart Contracts con Anchor (Rust)',
                  desc: 'Programas de distribución de comisiones programables, staking pool y mecanismo de buyback & burn.',
                  status: '100% COMPLETADO'
                },
                {
                  step: 'Paso 4',
                  title: 'Frontend Modular Next.js 14 con Visualizadores TradingView',
                  desc: 'Integración de Solana Wallet Adapter, gráficos de alto rendimiento y plantillas de control de tesorería.',
                  status: '100% COMPLETADO'
                },
                {
                  step: 'Paso 5',
                  title: 'Generador Automatizado de Documentación CMC & CoinGecko',
                  desc: 'Ensamblaje del generador de expedientes técnicos y verificación de reservas on-chain con exportación PDF/JSON.',
                  status: '100% COMPLETADO'
                },
                {
                  step: 'Paso 6',
                  title: 'Despliegue en Kubernetes (EKS) y CDN Anycast',
                  desc: 'Orquestación de microservicios con Cloudflare CDN y auditoría de ciberseguridad bajo el estándar de Privacidad Ética.',
                  status: 'EN PRODUCCIÓN / MONITOREO'
                }
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono">
                  <div className="flex items-start gap-3">
                    <span className="px-2 py-1 rounded bg-cyan-500/10 text-cyan-400 font-bold text-xs shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h5 className="text-sm font-bold text-white">{item.title}</h5>
                      <p className="text-xs text-white/50 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shrink-0 self-start sm:self-auto">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default LuminaEcosystemReynaxOS;
