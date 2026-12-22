import React, { useState, useEffect, useRef } from 'react';
import {
  Zap,
  Shield,
  Layers,
  ArrowRightLeft,
  QrCode,
  FileText,
  TrendingUp,
  Cpu,
  Lock,
  Flame,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Copy,
  Check,
  Building,
  Scale,
  Activity,
  Coins,
  Network,
  EyeOff,
  Server,
  Play,
  ArrowUpRight,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Sliders,
  DollarSign,
  Fingerprint
} from 'lucide-react';
import { cn } from '../lib/utils';

// Types
interface OraclePrices {
  LUM_USD: number;
  LUM_COP: number;
  SOL_USD: number;
  SOL_COP: number;
  BNB_USD: number;
  BNB_COP: number;
  ETH_USD: number;
  ETH_COP: number;
  USD_COP: number;
}

interface TelemetryData {
  sgxEnclaveStatus: string;
  sgxHardwareId: string;
  ffiCppBridgeStatus: string;
  latencyMetrics: {
    cppFfiMs: number;
    rustTokioMs: number;
    quicBusMs: number;
    totalRoundtripMs: number;
  };
  scyllaDbMetrics: {
    status: string;
    throughputOpsSec: number;
    activeShards: number;
  };
  oracles: {
    veritrustStatus: string;
    prices: OraclePrices;
  };
  settlementStats: {
    totalJitVolumeCop: number;
    totalSettlements: number;
    averageLatencyMs: number;
    zeroKnowledgeProofCount: number;
  };
}

interface JitSettlementResult {
  txId: string;
  asset: string;
  amount: number;
  rateCop: number;
  grossCop: number;
  retefuenteAmount: number;
  netCop: number;
  destinationRail: string;
  beneficiaryRef: string;
  executionLatencyMs: number;
  sgxEnclaveAttestation: string;
  cufeHash: string;
  zkpReceiptHash: string;
  qrPayload: string;
  timestamp: string;
}

interface BridgeResult {
  id: string;
  fromChain: string;
  toChain: string;
  asset: string;
  amount: number;
  lockTxHash: string;
  mintTxHash: string;
  veritrustSignature: string;
  consensusValidators: string;
  latencyQuicMs: number;
  merkleRoot: string;
  status: string;
  timestamp: string;
}

interface InvoiceResult {
  invoiceNumber: string;
  contractId: string;
  customerNit: string;
  description: string;
  subtotalCop: number;
  retefuenteCop: number;
  totalCop: number;
  cufe: string;
  qrDianUrl: string;
  siigoVoucherId: string;
  siigoJournalEntry: {
    debitAccount: string;
    creditAccount: string;
    balanced: boolean;
  };
  zkpTaxPrivacyMask: {
    counterpartyProtected: boolean;
    zkProofHash: string;
    dianStatus: string;
  };
  timestamp: string;
}

interface BacktestResult {
  strategy: string;
  timeframeDays: number;
  initialCapitalUsd: number;
  finalCapitalUsd: number;
  netReturnPct: number;
  totalTrades: number;
  winRate: number;
  profitFactor: number;
  sharpeRatio: number;
  maxDrawdownPct: number;
  maxSlippagePct: number;
  equityCurve: Array<{ day: number; equity: number }>;
}

export const LuminaOfSolBridgeAlgoTradeNexus: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'MOTOR_JIT' | 'PUENTE_MULTIRRED' | 'INTEGRACION_FISCAL' | 'CONTRATOS_LMX' | 'ALGOTRADE_HFT' | 'CAJA_CRISTAL' | 'ROADMAP_2030'
  >('MOTOR_JIT');

  // Telemetry & Prices
  const [telemetry, setTelemetry] = useState<TelemetryData | null>(null);
  const [loadingTelemetry, setLoadingTelemetry] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Tab 1: JIT Settlement States
  const [jitAsset, setJitAsset] = useState<'LUM' | 'SOL' | 'BNB' | 'ETH'>('LUM');
  const [jitAmount, setJitAmount] = useState<number>(1000);
  const [jitRail, setJitRail] = useState<'BANCOLOMBIA_QR' | 'NEQUI_QR' | 'REDEBAN_TRANSFIYA'>('BANCOLOMBIA_QR');
  const [jitBeneficiary, setJitBeneficiary] = useState<string>('NIT-901.482.910 (Tesorería Central)');
  const [executingJit, setExecutingJit] = useState<boolean>(false);
  const [lastJitResult, setLastJitResult] = useState<JitSettlementResult | null>(null);

  // Tab 2: Multichain Bridge States
  const [bridgeFrom, setBridgeFrom] = useState<string>('Solana Root');
  const [bridgeTo, setBridgeTo] = useState<string>('BSC (BNB Chain)');
  const [bridgeAsset, setBridgeAsset] = useState<string>('LUM');
  const [bridgeAmount, setBridgeAmount] = useState<number>(2500);
  const [executingBridge, setExecutingBridge] = useState<boolean>(false);
  const [lastBridgeResult, setLastBridgeResult] = useState<BridgeResult | null>(null);

  // Tab 3: Fiscal / Siigo States
  const [invoiceContractId, setInvoiceContractId] = useState<string>('LMX-CTR-2026-081');
  const [invoiceNit, setInvoiceNit] = useState<string>('901.482.910-4');
  const [invoiceAmountCop, setInvoiceAmountCop] = useState<number>(15200000);
  const [executingInvoice, setExecutingInvoice] = useState<boolean>(false);
  const [lastInvoiceResult, setLastInvoiceResult] = useState<InvoiceResult | null>(null);

  // Tab 4: Smart Contracts LMX
  const [contractsList, setContractsList] = useState<any[]>([]);
  const [newContractModal, setNewContractModal] = useState<boolean>(false);
  const [newContractTitle, setNewContractTitle] = useState<string>('Acuerdo de Arbitraje y Custodia para Suministro de Nodos');
  const [newContractLum, setNewContractLum] = useState<number>(10000);

  // Tab 5: HFT AlgoTrade States
  const [hftStrategy, setHftStrategy] = useState<'MARKET_MAKING' | 'TRIANGULAR_ARBITRAGE' | 'DYNAMIC_REBALANCING'>('TRIANGULAR_ARBITRAGE');
  const [hftTimeframe, setHftTimeframe] = useState<number>(30);
  const [hftCapital, setHftCapital] = useState<number>(150000);
  const [executingBacktest, setExecutingBacktest] = useState<boolean>(false);
  const [backtestResult, setBacktestResult] = useState<BacktestResult | null>(null);

  // Tab 6: Digital Glass Box / Self-Privacy
  const [purgingMemory, setPurgingMemory] = useState<boolean>(false);
  const [lastPurgeProof, setLastPurgeProof] = useState<any | null>(null);
  const [auditLogs, setAuditLogs] = useState<any[]>([
    {
      id: "LOG-INIT-01",
      timestamp: new Date().toISOString(),
      action: "ENCLAVE_SGX_ATTESTATION_OK",
      hash: "0x89ab10fe3941a82bc01239845da9e201bfa8294129e018a4510ba910824ac019",
      target: "Memoria Volátil Efímera"
    }
  ]);

  // Load telemetry
  const fetchTelemetry = async () => {
    try {
      setLoadingTelemetry(true);
      const res = await fetch('/api/algotrade-nexus/telemetry');
      if (res.ok) {
        const data = await res.json();
        setTelemetry(data);
      }
    } catch (e) {
      console.warn('Telemetry fetch error', e);
    } finally {
      setLoadingTelemetry(false);
    }
  };

  const fetchContracts = async () => {
    try {
      const res = await fetch('/api/algotrade-nexus/contracts');
      if (res.ok) {
        const data = await res.json();
        setContractsList(data.contracts || []);
      }
    } catch (e) {
      console.warn('Contracts fetch error', e);
    }
  };

  useEffect(() => {
    fetchTelemetry();
    fetchContracts();
    const interval = setInterval(fetchTelemetry, 10000);
    return () => clearInterval(interval);
  }, []);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2500);
  };

  // Prices fallback
  const prices: OraclePrices = telemetry?.oracles?.prices || {
    LUM_USD: 3.85,
    LUM_COP: 15200.0,
    SOL_USD: 148.5,
    SOL_COP: 586350.0,
    BNB_USD: 582.0,
    BNB_COP: 2298027.0,
    ETH_USD: 2740.0,
    ETH_COP: 10818890.0,
    USD_COP: 3948.5
  };

  // Execute JIT Settle
  const handleExecuteJit = async () => {
    setExecutingJit(true);
    try {
      const res = await fetch('/api/algotrade-nexus/jit-settle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          asset: jitAsset,
          amount: jitAmount,
          destinationRail: jitRail,
          beneficiaryRef: jitBeneficiary
        })
      });
      if (res.ok) {
        const data = await res.json();
        setLastJitResult(data.settlement);
        fetchTelemetry();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setExecutingJit(false);
    }
  };

  // Execute Bridge
  const handleExecuteBridge = async () => {
    setExecutingBridge(true);
    try {
      const res = await fetch('/api/algotrade-nexus/bridge-transfer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fromChain: bridgeFrom,
          toChain: bridgeTo,
          asset: bridgeAsset,
          amount: bridgeAmount
        })
      });
      if (res.ok) {
        const data = await res.json();
        setLastBridgeResult(data.bridgeResult);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setExecutingBridge(false);
    }
  };

  // Execute Invoice
  const handleExecuteInvoice = async () => {
    setExecutingInvoice(true);
    try {
      const res = await fetch('/api/algotrade-nexus/siigo-invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contractId: invoiceContractId,
          customerNit: invoiceNit,
          amountCop: invoiceAmountCop,
          description: `Liquidación JIT Activos Soberanos (${invoiceContractId})`
        })
      });
      if (res.ok) {
        const data = await res.json();
        setLastInvoiceResult(data.invoice);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setExecutingInvoice(false);
    }
  };

  // Execute Backtest
  const handleExecuteBacktest = async () => {
    setExecutingBacktest(true);
    try {
      const res = await fetch('/api/algotrade-nexus/hft-backtest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          strategy: hftStrategy,
          timeframeDays: hftTimeframe,
          initialCapitalUsd: hftCapital,
          maxSlippagePct: 0.02
        })
      });
      if (res.ok) {
        const data = await res.json();
        setBacktestResult(data.backtest);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setExecutingBacktest(false);
    }
  };

  // Purge Ephemeral Memory
  const handlePurgeMemory = async () => {
    setPurgingMemory(true);
    try {
      const res = await fetch('/api/algotrade-nexus/purge-memory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      if (res.ok) {
        const data = await res.json();
        setLastPurgeProof(data.proof);
        setAuditLogs((prev) => [
          {
            id: 'PURGE-' + Date.now(),
            timestamp: data.proof.timestamp,
            action: 'MEMORIA_VOLATIL_VAPORIZADA',
            hash: data.proof.purgeProofHash,
            target: 'Zero-Intent Ephemeral State'
          },
          ...prev
        ]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setPurgingMemory(false);
    }
  };

  // Calculations for current JIT input
  const currentRateCop = prices[`${jitAsset}_COP`] || 15200;
  const currentGrossCop = jitAmount * currentRateCop;
  const currentRetefuenteCop = currentGrossCop * 0.01;
  const currentNetCop = currentGrossCop - currentRetefuenteCop;

  return (
    <div className="w-full bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden font-sans my-8">
      {/* Top Banner & Enclave Status */}
      <div className="bg-gradient-to-r from-emerald-950/80 via-slate-900 to-cyan-950/80 px-6 py-5 border-b border-emerald-900/40 relative">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                SGX CONFIDENTIAL ENCLAVE ACTIVE
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                <Cpu className="w-3 h-3" /> FFI C++ BRIDGE: &lt;0.12ms
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-mono bg-amber-500/10 text-amber-400 border border-amber-500/30">
                <Shield className="w-3 h-3" /> ZKP PRIVACIDAD DEL YO
              </span>
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-emerald-400" />
              LuminaOfSol Bridge & AlgoTrade Nexus Core
            </h1>
            <p className="text-sm text-slate-300 max-w-3xl mt-0.5">
              Infraestructura soberana multiservicio para liquidación Just-In-Time (JIT), contratos inteligentes LMX y privacidad descentralizada de alto rendimiento hacia 2030.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={fetchTelemetry}
              disabled={loadingTelemetry}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300 border border-slate-700 flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className={cn("w-3.5 h-3.5", loadingTelemetry && "animate-spin text-emerald-400")} />
              Refrescar Telemetría
            </button>
            <div className="bg-slate-900/90 border border-emerald-900/50 rounded-xl px-3.5 py-2 flex items-center gap-4 text-xs font-mono">
              <div>
                <span className="text-slate-400 block text-[10px]">LATENCIA QUIC BUS</span>
                <span className="text-emerald-400 font-bold text-sm">
                  {telemetry?.latencyMetrics?.totalRoundtripMs ? `${telemetry.latencyMetrics.totalRoundtripMs} ms` : '0.73 ms'}
                </span>
              </div>
              <div className="w-px h-7 bg-slate-800"></div>
              <div>
                <span className="text-slate-400 block text-[10px]">SCYLLADB OPS/S</span>
                <span className="text-cyan-400 font-bold text-sm">
                  {telemetry?.scyllaDbMetrics?.throughputOpsSec ? `${(telemetry.scyllaDbMetrics.throughputOpsSec / 1000).toFixed(1)}k` : '142.5k'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Oracle FX Ticker */}
        <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-3 text-xs font-mono">
          <span className="text-slate-400 flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            FEEDS EN VIVO PYTH / VERITRUST:
          </span>
          <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/60 text-emerald-300">
            LUM/USD: ${prices.LUM_USD.toFixed(2)} | COP ${prices.LUM_COP.toLocaleString('es-CO')}
          </span>
          <span className="px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/60 text-cyan-300">
            SOL/COP: ${prices.SOL_COP.toLocaleString('es-CO')} (${prices.SOL_USD.toFixed(1)})
          </span>
          <span className="px-2 py-0.5 rounded bg-amber-950/60 border border-amber-800/60 text-amber-300">
            BNB/COP: ${prices.BNB_COP.toLocaleString('es-CO')}
          </span>
          <span className="px-2 py-0.5 rounded bg-purple-950/60 border border-purple-800/60 text-purple-300">
            USD/COP: ${prices.USD_COP.toLocaleString('es-CO')}
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-800 bg-slate-900/60 px-4 overflow-x-auto scrollbar-none">
        {[
          { id: 'MOTOR_JIT', label: 'Motor Liquidación JIT', icon: QrCode, badge: '<400ms COP' },
          { id: 'PUENTE_MULTIRRED', label: 'Puente Multirred & Veritrust', icon: ArrowRightLeft, badge: 'Solana/BSC/ETH' },
          { id: 'INTEGRACION_FISCAL', label: 'Módulo Fiscal Siigo / DIAN', icon: FileText, badge: 'CUFE ZKP' },
          { id: 'CONTRATOS_LMX', label: 'Contratos Inteligentes LMX', icon: Scale, badge: 'Escrow + IA' },
          { id: 'ALGOTRADE_HFT', label: 'Pipeline AlgoTrade HFT', icon: TrendingUp, badge: 'C++ FFI' },
          { id: 'CAJA_CRISTAL', label: 'Caja de Cristal & Privacidad', icon: EyeOff, badge: 'Zero Intent' },
          { id: 'ROADMAP_2030', label: 'Arquitectura & Roadmap 2030', icon: Layers, badge: 'Soberano' },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                'flex items-center gap-2 px-4 py-3.5 text-xs font-medium border-b-2 transition-all whitespace-nowrap',
                isActive
                  ? 'border-emerald-400 text-emerald-400 bg-emerald-500/10'
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              )}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              <span
                className={cn(
                  'text-[10px] px-1.5 py-0.2 rounded font-mono',
                  isActive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'
                )}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="p-6">
        {/* ======================================================== */}
        {/* TAB 1: MOTOR DE LIQUIDACIÓN JUST-IN-TIME (JIT) & QR     */}
        {/* ======================================================== */}
        {activeTab === 'MOTOR_JIT' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Form & Real-time Quote */}
              <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <h2 className="text-base font-semibold text-white flex items-center gap-2">
                      <Zap className="w-4 h-4 text-emerald-400" />
                      Conversión Instantánea Multi-Activo a COP
                    </h2>
                    <p className="text-xs text-slate-400">
                      Liquidación atómica sub-milisegundo con enlace QR interoperable (Bancolombia, Nequi, Redeban).
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-800">
                    Slippage &lt; 0.02%
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Select Asset */}
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">Activo de Origen</label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(['LUM', 'SOL', 'BNB', 'ETH'] as const).map((coin) => (
                        <button
                          key={coin}
                          type="button"
                          onClick={() => setJitAsset(coin)}
                          className={cn(
                            'py-2 px-1 text-center rounded-lg border font-mono text-xs font-bold transition-all',
                            jitAsset === coin
                              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-sm'
                              : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:bg-slate-800'
                          )}
                        >
                          {coin}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Input Amount */}
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">Monto a Liquidar</label>
                    <div className="relative">
                      <input
                        type="number"
                        min="1"
                        value={jitAmount}
                        onChange={(e) => setJitAmount(Number(e.target.value) || 0)}
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-emerald-500"
                      />
                      <span className="absolute right-3 top-2.5 text-xs font-mono text-slate-500">{jitAsset}</span>
                    </div>
                  </div>
                </div>

                {/* Destination Rail */}
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">
                    Riel de Destino Interoperable en Colombia
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'BANCOLOMBIA_QR', name: 'Bancolombia QR', sub: 'Redeban Directo' },
                      { id: 'NEQUI_QR', name: 'Nequi Interoperable', sub: 'Transfiya ACH' },
                      { id: 'REDEBAN_TRANSFIYA', name: 'Redeban Transfiya', sub: 'Cámara Inmediata' }
                    ].map((rail) => (
                      <button
                        key={rail.id}
                        type="button"
                        onClick={() => setJitRail(rail.id as any)}
                        className={cn(
                          'p-2.5 rounded-lg border text-left transition-all',
                          jitRail === rail.id
                            ? 'bg-cyan-950/60 border-cyan-400 text-cyan-200'
                            : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                        )}
                      >
                        <div className="font-semibold text-xs text-white">{rail.name}</div>
                        <div className="text-[10px] text-slate-400">{rail.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Beneficiary Reference */}
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">Referencia de Destino / Cuenta Beneficiario</label>
                  <input
                    type="text"
                    value={jitBeneficiary}
                    onChange={(e) => setJitBeneficiary(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                {/* Conversion Breakdown Box */}
                <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 font-mono text-xs space-y-2">
                  <div className="flex justify-between text-slate-400">
                    <span>Tasa de Cambio Oráculo (Pyth):</span>
                    <span className="text-white font-bold">1 {jitAsset} = ${currentRateCop.toLocaleString('es-CO')} COP</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Importe Bruto Calculado:</span>
                    <span className="text-slate-200">${currentGrossCop.toLocaleString('es-CO')} COP</span>
                  </div>
                  <div className="flex justify-between text-amber-400/90">
                    <span>Retención en la Fuente (1% DIAN Auto-retenedor):</span>
                    <span>- ${currentRetefuenteCop.toLocaleString('es-CO')} COP</span>
                  </div>
                  <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-sm">
                    <span className="text-emerald-400 font-bold">Total Neto a Liquidar en COP:</span>
                    <span className="text-emerald-400 font-black text-base">
                      ${currentNetCop.toLocaleString('es-CO')} COP
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                <button
                  type="button"
                  onClick={handleExecuteJit}
                  disabled={executingJit || jitAmount <= 0}
                  className="w-full py-3 px-4 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-lg shadow-emerald-950 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                >
                  {executingJit ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Procesando Liquidación Just-In-Time en Enclave SGX...
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 fill-current" />
                      Ejecutar Liquidación Atómica y Generar QR Interoperable
                    </>
                  )}
                </button>
              </div>

              {/* Right Column: Interoperable QR & Cryptographic Receipt */}
              <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
                <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <QrCode className="w-4 h-4 text-cyan-400" />
                    Comprobante QR Interoperable Redeban
                  </h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                    TRANSFIYA v2
                  </span>
                </div>

                {/* QR Display Frame */}
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center text-center">
                  <div className="w-44 h-44 bg-white p-2.5 rounded-xl flex items-center justify-center shadow-md relative overflow-hidden">
                    {/* Stylized QR Code Visual SVG */}
                    <svg className="w-full h-full text-slate-950" viewBox="0 0 100 100" fill="currentColor">
                      {/* Top-left corner finder */}
                      <rect x="5" y="5" width="25" height="25" rx="3" fill="#0f172a" />
                      <rect x="9" y="9" width="17" height="17" fill="#ffffff" />
                      <rect x="13" y="13" width="9" height="9" fill="#0f172a" />
                      {/* Top-right corner finder */}
                      <rect x="70" y="5" width="25" height="25" rx="3" fill="#0f172a" />
                      <rect x="74" y="9" width="17" height="17" fill="#ffffff" />
                      <rect x="78" y="13" width="9" height="9" fill="#0f172a" />
                      {/* Bottom-left corner finder */}
                      <rect x="5" y="70" width="25" height="25" rx="3" fill="#0f172a" />
                      <rect x="9" y="74" width="17" height="17" fill="#ffffff" />
                      <rect x="13" y="78" width="9" height="9" fill="#0f172a" />
                      {/* Dense data matrix pattern simulation */}
                      <circle cx="45" cy="15" r="2.5" fill="#0f172a" />
                      <circle cx="55" cy="15" r="2.5" fill="#0f172a" />
                      <circle cx="40" cy="25" r="2.5" fill="#0f172a" />
                      <circle cx="60" cy="25" r="2.5" fill="#0f172a" />
                      <rect x="35" y="35" width="30" height="30" rx="4" fill="#059669" />
                      {/* Center Logo */}
                      <path d="M45 50 L50 42 L55 50 L50 58 Z" fill="#ffffff" />
                      {/* Bottom and right data points */}
                      <rect x="75" y="45" width="4" height="4" fill="#0f172a" />
                      <rect x="85" y="55" width="4" height="4" fill="#0f172a" />
                      <rect x="40" y="75" width="4" height="4" fill="#0f172a" />
                      <rect x="55" y="85" width="4" height="4" fill="#0f172a" />
                      <rect x="70" y="75" width="4" height="4" fill="#0f172a" />
                      <rect x="80" y="85" width="4" height="4" fill="#0f172a" />
                    </svg>
                    <div className="absolute bottom-1 bg-emerald-600 text-white text-[8px] font-mono font-bold px-1.5 py-0.5 rounded">
                      BANCOLOMBIA / NEQUI
                    </div>
                  </div>

                  <div className="mt-3 font-mono text-xs">
                    <span className="text-slate-400 block text-[11px]">IMPORTE NETO EN QR</span>
                    <span className="text-lg font-black text-emerald-400">
                      ${currentNetCop.toLocaleString('es-CO')} COP
                    </span>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Válido por 15 minutos en cajeros, corresponsales y banca móvil.
                    </p>
                  </div>
                </div>

                {/* Settlement Cryptographic Proof Receipt */}
                {lastJitResult ? (
                  <div className="bg-emerald-950/40 border border-emerald-800/60 rounded-xl p-3.5 space-y-2 font-mono text-xs">
                    <div className="flex items-center justify-between text-emerald-400 font-bold">
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Liquidado con Éxito
                      </span>
                      <span className="text-[10px] bg-emerald-900/60 px-1.5 py-0.5 rounded">
                        {lastJitResult.executionLatencyMs} ms
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-300">
                      <span className="text-slate-500">ID Transacción:</span> {lastJitResult.txId}
                    </div>
                    <div className="text-[11px] text-slate-300 truncate">
                      <span className="text-slate-500">Hash Recibo ZKP:</span> {lastJitResult.zkpReceiptHash}
                    </div>
                    <div className="text-[11px] text-slate-300 truncate">
                      <span className="text-slate-500">CUFE Fiscal:</span> {lastJitResult.cufeHash}
                    </div>
                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() => copyToClipboard(lastJitResult.zkpReceiptHash, 'zkp')}
                        className="flex-1 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] flex items-center justify-center gap-1"
                      >
                        {copiedText === 'zkp' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        Copiar Prueba ZKP
                      </button>
                      <button
                        onClick={() => copyToClipboard(lastJitResult.qrPayload, 'qr')}
                        className="flex-1 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] flex items-center justify-center gap-1"
                      >
                        {copiedText === 'qr' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        Copiar Payload QR
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3 text-center text-xs font-mono text-slate-500">
                    Presione &quot;Ejecutar Liquidación Atómica&quot; para generar la prueba de encriptación SGX y el recibo inmutable.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: PUENTE MULTIRRED CRIPTOGRÁFICO & ORÁCULOS VERITRUST */}
        {/* ======================================================== */}
        {activeTab === 'PUENTE_MULTIRRED' && (
          <div className="space-y-6">
            {/* Top Grid: Bridge Latency & Oracles State */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                <span className="text-slate-400 block text-[10px]">CONSENSUS ORÁCULOS VERITRUST</span>
                <span className="text-base font-bold text-emerald-400 mt-1 block">5 de 7 Validadores Activos</span>
                <p className="text-[10px] text-slate-500 mt-1">Multi-Sig en Enclave SGX + Árbol de Merkle On-Chain</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                <span className="text-slate-400 block text-[10px]">ENLACE QUIC / gRPC BIDIRECCIONAL</span>
                <span className="text-base font-bold text-cyan-400 mt-1 block">&lt; 0.89 ms RTT Promedio</span>
                <p className="text-[10px] text-slate-500 mt-1">Sin paso por mempool público (Protección MEV)</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                <span className="text-slate-400 block text-[10px]">PROOF OF RESERVES (PoR) AUDITADA</span>
                <span className="text-base font-bold text-amber-400 mt-1 block">100% Respaldo Verificado</span>
                <p className="text-[10px] text-slate-500 mt-1">Sincronización de Bóveda LBMA + ScyllaDB Ledger</p>
              </div>
            </div>

            {/* Interactive Cross-Chain Transfer Form */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-5">
              <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <ArrowRightLeft className="w-4 h-4 text-cyan-400" />
                    Puente Multirred Criptográfico de Ultra-Baja Latencia
                  </h3>
                  <p className="text-xs text-slate-400">
                    Transferencia instantánea de liquidez y activos sintéticos entre Solana Root, BSC y Ethereum.
                  </p>
                </div>
                <span className="text-xs font-mono bg-cyan-950 text-cyan-400 px-2.5 py-0.5 rounded border border-cyan-800">
                  Zero-Knowledge Relay
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* From Chain */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <label className="block text-xs font-mono text-slate-400 mb-2">Cadena de Origen</label>
                  <select
                    value={bridgeFrom}
                    onChange={(e) => setBridgeFrom(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="Solana Root">Solana Root (Velocidad Sub-ms / Ed25519)</option>
                    <option value="BSC (BNB Chain)">BSC (BNB Chain / EVM L1)</option>
                    <option value="Ethereum Mainnet">Ethereum Mainnet (Capítulo Soberano L1)</option>
                  </select>
                </div>

                {/* To Chain */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <label className="block text-xs font-mono text-slate-400 mb-2">Cadena de Destino</label>
                  <select
                    value={bridgeTo}
                    onChange={(e) => setBridgeTo(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="BSC (BNB Chain)">BSC (BNB Chain / EVM L1)</option>
                    <option value="Solana Root">Solana Root (Velocidad Sub-ms / Ed25519)</option>
                    <option value="Ethereum Mainnet">Ethereum Mainnet (Capítulo Soberano L1)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">Activo a Transferir</label>
                  <select
                    value={bridgeAsset}
                    onChange={(e) => setBridgeAsset(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="LUM">LUM (Activo Sintético Nativo Lumina)</option>
                    <option value="SOL">SOL (Solana Native)</option>
                    <option value="BNB">BNB (BNB Chain)</option>
                    <option value="ETH">ETH (Ethereum)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">Cantidad</label>
                  <input
                    type="number"
                    min="1"
                    value={bridgeAmount}
                    onChange={(e) => setBridgeAmount(Number(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={handleExecuteBridge}
                disabled={executingBridge || bridgeFrom === bridgeTo}
                className="w-full py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-lg shadow-cyan-950 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {executingBridge ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Validando Consenso Oráculo Veritrust & Creando Prueba ZK-STARK...
                  </>
                ) : (
                  <>
                    <ArrowRightLeft className="w-4 h-4" />
                    Ejecutar Puente Multirred & Sincronizar Reservas
                  </>
                )}
              </button>

              {/* Bridge Result */}
              {lastBridgeResult && (
                <div className="bg-slate-950 border border-cyan-900/60 rounded-xl p-4 font-mono text-xs space-y-2">
                  <div className="flex items-center justify-between text-cyan-400 font-bold border-b border-slate-800 pb-2">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                      Transferencia Multirred Finalizada
                    </span>
                    <span className="text-[10px] bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                      Latencia: {lastBridgeResult.latencyQuicMs} ms
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px] text-slate-300 pt-1">
                    <div>
                      <span className="text-slate-500">Ruta:</span> {lastBridgeResult.fromChain} → {lastBridgeResult.toChain}
                    </div>
                    <div>
                      <span className="text-slate-500">Volumen:</span> {lastBridgeResult.amount} {lastBridgeResult.asset}
                    </div>
                    <div className="truncate">
                      <span className="text-slate-500">Lock Hash:</span> {lastBridgeResult.lockTxHash}
                    </div>
                    <div className="truncate">
                      <span className="text-slate-500">Mint Hash:</span> {lastBridgeResult.mintTxHash}
                    </div>
                    <div className="truncate col-span-2">
                      <span className="text-slate-500">Firma Veritrust (5/7):</span> {lastBridgeResult.veritrustSignature}
                    </div>
                    <div className="truncate col-span-2">
                      <span className="text-slate-500">Merkle Root:</span> {lastBridgeResult.merkleRoot}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 3: MÓDULO FISCAL SIIGO / LUMINA HUB & DIAN           */}
        {/* ======================================================== */}
        {activeTab === 'INTEGRACION_FISCAL' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Electronic Invoicing Form */}
              <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-5">
                <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-white flex items-center gap-2">
                      <FileText className="w-4 h-4 text-amber-400" />
                      Emisión Fiscal DIAN & Conciliación ERP Siigo
                    </h3>
                    <p className="text-xs text-slate-400">
                      Facturación electrónica con CUFE SHA-384 y Manto de Privacidad ZKP comercial.
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-amber-950 text-amber-400 px-2 py-0.5 rounded border border-amber-800">
                    DIAN ANEXO 1.9
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">Contrato en Custodia de Respaldo</label>
                    <input
                      type="text"
                      value={invoiceContractId}
                      onChange={(e) => setInvoiceContractId(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">NIT Emisor / Receptor</label>
                    <input
                      type="text"
                      value={invoiceNit}
                      onChange={(e) => setInvoiceNit(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5">Importe Liquidado a Facturar (COP)</label>
                  <input
                    type="number"
                    value={invoiceAmountCop}
                    onChange={(e) => setInvoiceAmountCop(Number(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                {/* Privacy Manto Explanation */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono space-y-2">
                  <div className="flex items-center gap-2 text-amber-400 font-bold">
                    <Shield className="w-3.5 h-3.5" /> Manto de Privacidad Tributaria ZKP
                  </div>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    El módulo fiscal procesa la información para la DIAN validando matemáticamente el pago de impuestos (Retefuente 1%, RetelCA), mientras que anonimiza la contraparte y los márgenes brutos comerciales mediante una prueba Groth16.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleExecuteInvoice}
                  disabled={executingInvoice || invoiceAmountCop <= 0}
                  className="w-full py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-lg shadow-amber-950 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                >
                  {executingInvoice ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Firmando XML DIAN y Conciliando en Siigo ERP...
                    </>
                  ) : (
                    <>
                      <FileText className="w-4 h-4" />
                      Emitir Factura Electrónica y Asentar en Siigo
                    </>
                  )}
                </button>
              </div>

              {/* Right Column: Siigo Journal Entry & DIAN Invoice Preview */}
              <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Building className="w-4 h-4 text-emerald-400" />
                    Estado de Factura DIAN & Asiento Contable
                  </h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                    SIIGO API v2
                  </span>
                </div>

                {lastInvoiceResult ? (
                  <div className="space-y-4 font-mono text-xs">
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                      <div className="flex justify-between items-center text-emerald-400 font-bold">
                        <span>{lastInvoiceResult.invoiceNumber}</span>
                        <span className="text-[10px] bg-emerald-950 border border-emerald-800 px-2 py-0.5 rounded">
                          {lastInvoiceResult.zkpTaxPrivacyMask.dianStatus}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-300">
                        <span className="text-slate-500">Subtotal COP:</span> ${lastInvoiceResult.subtotalCop.toLocaleString('es-CO')}
                      </div>
                      <div className="text-[11px] text-amber-400">
                        <span className="text-slate-500">Retefuente (1%):</span> -${lastInvoiceResult.retefuenteCop.toLocaleString('es-CO')}
                      </div>
                      <div className="text-[11px] text-white font-bold border-t border-slate-800 pt-1.5 flex justify-between">
                        <span>Total Contabilizado:</span>
                        <span>${lastInvoiceResult.totalCop.toLocaleString('es-CO')} COP</span>
                      </div>
                      <div className="text-[10px] text-slate-400 truncate pt-1">
                        <span className="text-slate-500">CUFE:</span> {lastInvoiceResult.cufe}
                      </div>
                    </div>

                    {/* Siigo Double Entry Balance Box */}
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">
                        Asiento Contable Automático en Siigo ERP:
                      </span>
                      <div className="text-[11px] text-emerald-400 bg-slate-900 p-2 rounded border border-slate-800">
                        <span className="text-slate-500 block text-[9px]">DÉBITO:</span>
                        {lastInvoiceResult.siigoJournalEntry.debitAccount}
                      </div>
                      <div className="text-[11px] text-cyan-400 bg-slate-900 p-2 rounded border border-slate-800">
                        <span className="text-slate-500 block text-[9px]">CRÉDITO:</span>
                        {lastInvoiceResult.siigoJournalEntry.creditAccount}
                      </div>
                      <div className="text-[10px] text-emerald-300 flex items-center gap-1 mt-1">
                        <Check className="w-3 h-3" /> Partida Doble Verificada (Balance Cuadrado)
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-8 text-center text-xs font-mono text-slate-500">
                    Aún no se ha emitido ninguna factura en la sesión actual. Complete el formulario para sincronizar con la DIAN y Siigo.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 4: CONTRATOS INTELIGENTES LMX & ESCROW CON IA        */}
        {/* ======================================================== */}
        {activeTab === 'CONTRATOS_LMX' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-semibold text-white flex items-center gap-2">
                  <Scale className="w-4 h-4 text-purple-400" />
                  Bóveda de Acuerdos Inteligentes LMX & Arbitraje con IA
                </h3>
                <p className="text-xs text-slate-400">
                  Custodia en escrow descentralizada, hitos de entrega y resolución algorítmica de disputas.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNewContractModal(!newContractModal)}
                className="px-3.5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-mono font-bold text-white flex items-center gap-1.5 transition-colors self-start"
              >
                <Lock className="w-3.5 h-3.5" />
                Crear Nuevo Acuerdo Escrow
              </button>
            </div>

            {/* Modal / Form to add contract */}
            {newContractModal && (
              <div className="bg-purple-950/30 border border-purple-800/60 rounded-xl p-5 space-y-4 font-mono text-xs">
                <div className="text-purple-300 font-bold text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> Nuevo Contrato Inteligente LMX en Custodia
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-400 block mb-1">Título del Acuerdo</label>
                    <input
                      type="text"
                      value={newContractTitle}
                      onChange={(e) => setNewContractTitle(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Valor en LUM en Depósito</label>
                    <input
                      type="number"
                      value={newContractLum}
                      onChange={(e) => setNewContractLum(Number(e.target.value) || 0)}
                      className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-white"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setNewContractModal(false)}
                    className="px-3 py-1.5 rounded bg-slate-800 text-slate-300 hover:bg-slate-700"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={() => {
                      const newId = `LMX-CTR-2026-08${contractsList.length + 3}`;
                      setContractsList([
                        ...contractsList,
                        {
                          id: newId,
                          title: newContractTitle,
                          partyA: '0x12a9...84f1 (Contratante)',
                          partyB: '0x99cb...01ea (Proveedor Autorizado)',
                          valueLum: newContractLum,
                          valueCop: newContractLum * 15200,
                          escrowLocked: newContractLum * 15200,
                          status: 'EN_CUSTODIA',
                          arbitrator: 'Lumina AI Arbitrator v3.2 (Actix SGX)',
                          milestones: [
                            { name: 'Firma y Depósito Inicial en Escrow', completed: true, releasedPercentage: 20 },
                            { name: 'Entrega de Entregable Fase 1', completed: false, releasedPercentage: 40 },
                            { name: 'Aceptación y Liquidación Final', completed: false, releasedPercentage: 40 }
                          ],
                          penaltyClause: '0.1% diario por demora no justificada'
                        }
                      ]);
                      setNewContractModal(false);
                    }}
                    className="px-4 py-1.5 rounded bg-purple-600 hover:bg-purple-500 font-bold text-white"
                  >
                    Desplegar en Cadena
                  </button>
                </div>
              </div>
            )}

            {/* Contracts List */}
            <div className="space-y-4">
              {contractsList.map((contract) => (
                <div
                  key={contract.id}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 hover:border-slate-700 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-purple-400 bg-purple-950/80 border border-purple-800/80 px-2 py-0.5 rounded">
                          {contract.id}
                        </span>
                        <h4 className="text-sm font-semibold text-white">{contract.title}</h4>
                      </div>
                      <div className="text-xs font-mono text-slate-400 mt-1 flex flex-wrap gap-4">
                        <span>Parte A: {contract.partyA}</span>
                        <span>Parte B: {contract.partyB}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono text-slate-400 block">Depósito en Custodia:</span>
                      <span className="text-base font-mono font-bold text-emerald-400">
                        {contract.valueLum.toLocaleString()} LUM (${contract.valueCop.toLocaleString('es-CO')} COP)
                      </span>
                    </div>
                  </div>

                  {/* Milestones */}
                  <div className="space-y-2 font-mono text-xs">
                    <span className="text-slate-400 text-[11px] uppercase font-bold block">Hitos de Entrega Verificados:</span>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {contract.milestones.map((m: any, idx: number) => (
                        <div
                          key={idx}
                          className={cn(
                            'p-3 rounded-lg border text-xs',
                            m.completed
                              ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-300'
                              : 'bg-slate-950 border-slate-800 text-slate-400'
                          )}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold">Hito {idx + 1} ({m.releasedPercentage}%)</span>
                            {m.completed ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <span className="text-[10px] text-slate-500">Pendiente</span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-300">{m.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Arbitration & Penalties footer */}
                  <div className="bg-slate-950 p-3 rounded-lg border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs">
                    <div className="text-slate-400">
                      <span className="text-slate-500">Árbitro IA Asignado:</span> {contract.arbitrator}
                    </div>
                    <div className="text-amber-400 text-[11px]">
                      <span className="text-slate-500">Cláusula Penal:</span> {contract.penaltyClause}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 5: PIPELINE DE ALGOTRADE HFT (ALTA FRECUENCIA)       */}
        {/* ======================================================== */}
        {activeTab === 'ALGOTRADE_HFT' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Strategy & Backtest Parameters */}
              <div className="lg:col-span-6 bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-5">
                <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-white flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                      Estrategias HFT y Simulación de Backtest
                    </h3>
                    <p className="text-xs text-slate-400">
                      Ejecución de alta frecuencia con bindings C++ FFI de memoria compartida sin copia.
                    </p>
                  </div>
                  <span className="text-xs font-mono bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-800">
                    Tokio Worker Sub-ms
                  </span>
                </div>

                {/* Strategy Selection */}
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-2">Estrategia Algorítmica</label>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      {
                        id: 'TRIANGULAR_ARBITRAGE',
                        name: 'Arbitraje Triangular Cíclico',
                        desc: 'LUM → SOL → USDC → LUM. Detección de disparidades en pools AMM con latencia sub-milisegundo.'
                      },
                      {
                        id: 'MARKET_MAKING',
                        name: 'Market Making de Spread Ajustado',
                        desc: 'Cotización bid/ask continua en el par LUM/COP y LUM/USD capturando el diferencial de liquidez.'
                      },
                      {
                        id: 'DYNAMIC_REBALANCING',
                        name: 'Rebalanceo Dinámico de Portafolio',
                        desc: 'Ajuste estocástico ponderado por volatilidad implícita y volumen de liquidación on-chain.'
                      }
                    ].map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setHftStrategy(st.id as any)}
                        className={cn(
                          'p-3 rounded-lg border text-left transition-all',
                          hftStrategy === st.id
                            ? 'bg-emerald-950/60 border-emerald-400 text-emerald-200'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                        )}
                      >
                        <div className="font-semibold text-xs text-white">{st.name}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{st.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">Horizonte Temporal (Días)</label>
                    <input
                      type="number"
                      min="7"
                      max="365"
                      value={hftTimeframe}
                      onChange={(e) => setHftTimeframe(Number(e.target.value) || 30)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">Capital Inicial (USD)</label>
                    <input
                      type="number"
                      min="10000"
                      value={hftCapital}
                      onChange={(e) => setHftCapital(Number(e.target.value) || 100000)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleExecuteBacktest}
                  disabled={executingBacktest}
                  className="w-full py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-lg shadow-emerald-950 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                >
                  {executingBacktest ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Ejecutando Simulación Monte Carlo en Tokio Engine...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      Ejecutar Backtest Algorítmico en Tiempo Real
                    </>
                  )}
                </button>
              </div>

              {/* Right Column: Backtest Results & Equity Curve */}
              <div className="lg:col-span-6 bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Activity className="w-4 h-4 text-cyan-400" />
                    Métricas de Desempeño y Curva de Capital
                  </h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                    SHARPE RATIO &gt; 3.0
                  </span>
                </div>

                {backtestResult ? (
                  <div className="space-y-4 font-mono text-xs">
                    {/* Key Metrics Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                        <span className="text-slate-400 text-[10px] block">RETORNO NETO</span>
                        <span className="text-emerald-400 font-bold text-sm">+{backtestResult.netReturnPct}%</span>
                      </div>
                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                        <span className="text-slate-400 text-[10px] block">WIN RATE</span>
                        <span className="text-cyan-400 font-bold text-sm">{backtestResult.winRate}%</span>
                      </div>
                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                        <span className="text-slate-400 text-[10px] block">PROFIT FACTOR</span>
                        <span className="text-amber-400 font-bold text-sm">{backtestResult.profitFactor}</span>
                      </div>
                      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                        <span className="text-slate-400 text-[10px] block">MAX DRAWDOWN</span>
                        <span className="text-rose-400 font-bold text-sm">{backtestResult.maxDrawdownPct}%</span>
                      </div>
                    </div>

                    {/* Capital Result Box */}
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex justify-between items-center">
                      <div>
                        <span className="text-slate-400 text-[10px] block">CAPITAL FINAL ACUMULADO</span>
                        <span className="text-lg font-black text-emerald-400">
                          ${backtestResult.finalCapitalUsd.toLocaleString()} USD
                        </span>
                      </div>
                      <div className="text-right text-[11px] text-slate-400">
                        <span>Trades Ejecutados: </span>
                        <span className="text-white font-bold">{backtestResult.totalTrades.toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Equity Curve Visualizer */}
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">
                        Trayectoria de Capital Simulado (PnL Curve):
                      </span>
                      <div className="h-28 flex items-end gap-1 pt-4 border-b border-slate-800 pb-1">
                        {backtestResult.equityCurve.map((pt, i) => {
                          const minEq = backtestResult.initialCapitalUsd * 0.98;
                          const maxEq = backtestResult.finalCapitalUsd * 1.02;
                          const heightPct = Math.max(10, Math.min(100, ((pt.equity - minEq) / (maxEq - minEq)) * 100));
                          return (
                            <div
                              key={i}
                              className="flex-1 bg-gradient-to-t from-emerald-600 to-cyan-400 rounded-t hover:opacity-80 transition-all relative group"
                              style={{ height: `${heightPct}%` }}
                            >
                              <div className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-700 text-[9px] px-1.5 py-0.5 rounded text-white whitespace-nowrap z-10 pointer-events-none">
                                Día {pt.day}: ${pt.equity.toLocaleString()}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-500">
                        <span>Día 0 (${backtestResult.initialCapitalUsd.toLocaleString()})</span>
                        <span>Día {backtestResult.timeframeDays} (${backtestResult.finalCapitalUsd.toLocaleString()})</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-8 text-center text-xs font-mono text-slate-500">
                    Seleccione una estrategia y presione &quot;Ejecutar Backtest Algorítmico&quot; para visualizar la curva de capital y métricas de riesgo.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 6: CAJA DE CRISTAL DIGITAL & PRIVACIDAD DEL YO       */}
        {/* ======================================================== */}
        {activeTab === 'CAJA_CRISTAL' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-5">
              <div className="border-b border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <EyeOff className="w-4 h-4 text-emerald-400" />
                    Caja de Cristal Digital & Principio de Privacidad del Yo
                  </h3>
                  <p className="text-xs text-slate-400">
                    Aislamiento absoluto: la interfaz actúa como un espejo transitorio. Cero almacenamiento de intenciones ni datos personales en reposo.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handlePurgeMemory}
                  disabled={purgingMemory}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-xs font-mono font-bold text-white flex items-center gap-2 shadow-lg shadow-rose-950 transition-all disabled:opacity-50"
                >
                  {purgingMemory ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Flame className="w-3.5 h-3.5" />
                  )}
                  Vaporizar Memoria Volátil Inmediata
                </button>
              </div>

              {/* Guarantees Box */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <span className="text-emerald-400 font-bold block mb-1">Sin Huella de Identidad (No PII)</span>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Las transacciones se autorizan por criptografía asimétrica Ed25519 y pruebas ZKP sin nombres, correos ni identificadores personales vinculados a la clave privada.
                  </p>
                </div>
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <span className="text-cyan-400 font-bold block mb-1">Cero Retención de Intenciones</span>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    El modelo de Ecos de Pensamiento vaporiza el estado temporal en Redis inmediatamente después de confirmar la ejecución atómica.
                  </p>
                </div>
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <span className="text-amber-400 font-bold block mb-1">Auditoría Matemática Inmutable</span>
                  <p className="text-slate-400 text-[11px] leading-relaxed">
                    Solo los hashes criptográficos y raíces de Merkle se sellan en ScyllaDB y PostgreSQL para cumplimiento legal sin violar el secreto comercial.
                  </p>
                </div>
              </div>

              {/* Purge Receipt */}
              {lastPurgeProof && (
                <div className="bg-rose-950/40 border border-rose-800/60 rounded-xl p-4 font-mono text-xs space-y-2">
                  <div className="flex items-center justify-between text-rose-300 font-bold">
                    <span className="flex items-center gap-1.5">
                      <Flame className="w-4 h-4 text-rose-400" />
                      Prueba ZKP de Vaporización de Memoria Generada
                    </span>
                    <span className="text-[10px] bg-rose-900/60 px-2 py-0.5 rounded">
                      {lastPurgeProof.status}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-300">
                    <span className="text-slate-500">Hash de Purga:</span> {lastPurgeProof.purgeProofHash}
                  </div>
                  <div className="text-[11px] text-slate-300">
                    <span className="text-slate-500">Garantía Soberana:</span> {lastPurgeProof.guarantee}
                  </div>
                </div>
              )}

              {/* Ephemeral Cryptographic Audit Stream */}
              <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 space-y-3 font-mono text-xs">
                <span className="text-slate-400 text-[11px] uppercase font-bold block">
                  Flujo de Auditoría Criptográfica Efímera (En Memoria):
                </span>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {auditLogs.map((log, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px]"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-400 font-bold">{log.action}</span>
                        <span className="text-slate-500">{log.target}</span>
                      </div>
                      <div className="text-slate-400 truncate max-w-xs text-[10px]">
                        {log.hash}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 7: ARQUITECTURA TÉCNICA & ROADMAP 2026-2030          */}
        {/* ======================================================== */}
        {activeTab === 'ROADMAP_2030' && (
          <div className="space-y-6">
            {/* Tech Architecture Blueprint Box */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-4">
              <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                <h3 className="text-base font-semibold text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-400" />
                  Arquitectura Soberana Multi-Capa
                </h3>
                <span className="text-xs font-mono bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-800">
                  HORIZONTE 2030
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 font-mono text-xs">
                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-emerald-400 font-bold block text-[11px]">CAPA 1: ENCLAVES SGX</span>
                  <p className="text-slate-400 text-[10px]">
                    Confidential Computing en Kubernetes. Ejecución de swaps JIT y estrategias sin mempool público.
                  </p>
                </div>
                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-cyan-400 font-bold block text-[11px]">CAPA 2: TOKIO & C++ FFI</span>
                  <p className="text-slate-400 text-[10px]">
                    Motor de microservicios Rust Actix con canal de memoria compartida C++ para latencia sub-milisegundo.
                  </p>
                </div>
                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-purple-400 font-bold block text-[11px]">CAPA 3: SCYLLADB & TIMESCALE</span>
                  <p className="text-slate-400 text-[10px]">
                    Libro mayor inmutable de alta concurrencia (142k ops/s) + series de tiempo financieras.
                  </p>
                </div>
                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-amber-400 font-bold block text-[11px]">CAPA 4: PUENTE FISCAL DIAN</span>
                  <p className="text-slate-400 text-[11px]">
                    Integración Siigo ERP con cálculo automático de retenciones y certificados ZKP CUFE.
                  </p>
                </div>
              </div>
            </div>

            {/* 2026-2030 Roadmap Milestones */}
            <div className="space-y-3 font-mono text-xs">
              <span className="text-slate-400 text-[11px] uppercase font-bold block">
                Cronograma de Maduración Estratégica (2026 - 2030):
              </span>

              {[
                {
                  phase: 'Fase 1 (2026)',
                  title: 'Despliegue de Enclaves Confidenciales SGX y Bus QUIC Sub-Milisegundo',
                  status: 'OPERATIVO',
                  progress: 100,
                  details: 'Aislamiento de la lógica de órdenes en enclaves protegidos y bindings C++ FFI zero-copy.'
                },
                {
                  phase: 'Fase 2 (2027)',
                  title: 'Puente Multirred Criptográfico y Oráculos Veritrust 5/7',
                  status: 'OPERATIVO',
                  progress: 100,
                  details: 'Conexión atómica bidireccional entre Solana Root, BSC y Ethereum con pruebas de reservas Merkle.'
                },
                {
                  phase: 'Fase 3 (2028)',
                  title: 'Motor de Liquidación JIT con QR Interoperable (Bancolombia, Nequi, Redeban)',
                  status: 'EN EJECUCIÓN',
                  progress: 94,
                  details: 'Conversión directa a pesos colombianos (COP) en menos de 400ms con retención automática autorretenedora.'
                },
                {
                  phase: 'Fase 4 (2029)',
                  title: 'Módulo Fiscal Automatizado Siigo ERP & Anexo DIAN 1.9 con ZKP',
                  status: 'CERTIFICADO',
                  progress: 92,
                  details: 'Emisión de facturas electrónicas CUFE protegiendo los secretos comerciales de la tesorería.'
                },
                {
                  phase: 'Fase 5 (2030)',
                  title: 'Soberanía Integral y Caja de Cristal Digital Zero-Intent',
                  status: 'EN DESARROLLO',
                  progress: 88,
                  details: 'Desacoplamiento absoluto de interfaces con vaporización efímera y auditoría matemática inmutable.'
                }
              ].map((m, idx) => (
                <div
                  key={idx}
                  className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-bold">{m.phase}</span>
                      <span className="text-white font-semibold text-xs">{m.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-400">{m.details}</p>
                  </div>
                  <div className="flex items-center gap-3 self-end md:self-auto">
                    <div className="w-24 bg-slate-950 rounded-full h-2 border border-slate-800 overflow-hidden">
                      <div
                        className="bg-emerald-400 h-full rounded-full"
                        style={{ width: `${m.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 whitespace-nowrap">
                      {m.status} ({m.progress}%)
                    </span>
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
