import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Wallet,
  TrendingUp,
  Shield,
  EyeOff,
  Terminal,
  Cpu,
  Layers,
  Sparkles,
  Zap,
  Lock,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Play,
  Pause,
  RotateCcw,
  Sliders,
  DollarSign,
  Coins,
  Compass,
  Radio,
  BarChart3,
  Flame,
  Key,
  ShieldCheck,
  Search,
  Check,
  Fingerprint,
  RefreshCw,
  Clock
} from 'lucide-react';
import { cn } from '../lib/utils';

// =========================================================================
// DATA CONTRACTS & INTERFACES FOR CRYPTO & PREDICTIVE YIELDS 2026
// =========================================================================

interface ScriptHealthMetric {
  id: string;
  name: string;
  category: 'ARBITRAGE_BOT' | 'SMART_CONTRACT' | 'ORACLE_FEED' | 'ZK_SOLVER';
  status: 'OPTIMAL' | 'DEPRECATED' | 'DEBUGGED_CLEAN';
  memoryLeakKb: number;
  biasDeviation: number;
  lastExecutionMs: number;
}

interface PredictiveYieldField {
  id: string;
  name: string;
  protocol: 'Solana Raydium CLMM' | 'Uniswap v4 Hook' | 'Kamino Stealth Vault' | 'Orca Concentrated Whirlpool';
  chain: 'Solana' | 'Ethereum L2' | 'Multi-Chain';
  currentApy: number;
  projectedDec2026YieldUsdc: number;
  riskScore: 'LOW_STEALTH' | 'OPTIMAL_BALANCED' | 'MAX_ALPHA';
  allocatedCapitalUsdc: number;
  dailyRealizedReturnUsdc: number;
}

interface DecentralizedWalletAccount {
  network: string;
  type: string;
  stealthAddress: string;
  balanceUsd: number;
  nativeBalance: string;
  status: 'COLD_AIRGAPPED' | 'DARK_POOL_ACTIVE' | 'STEALTH_SHIELDED';
}

export const LuminaCriptoFinanzasSoberanas2026: React.FC = () => {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<
    'SCRIPT_DEBUGGER' | 'BIAS_ANALYTICS' | 'DECENTRALIZED_WALLETS' | 'PREDICTIVE_YIELDS' | 'ROADMAP_DEC_2026'
  >('PREDICTIVE_YIELDS');

  // Silence Mode & Stealth Execution ("En Silencio")
  const [stealthMode, setStealthMode] = useState<boolean>(true);
  const [isLiveTelemetry, setIsLiveTelemetry] = useState<boolean>(true);

  // Bias Filter Sensitivity Slider (0% to 100%)
  const [biasFilterThreshold, setBiasFilterThreshold] = useState<number>(94.5);

  // Countdown to December 31, 2026
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // Liquid "Platica en Manos" Realized Capital State
  const [realizedLiquidUsd, setRealizedLiquidUsd] = useState<number>(148750.40);
  const [totalYieldAccumulated, setTotalYieldAccumulated] = useState<number>(24180.95);

  // 1. Script Debugging Pool
  const [scripts, setScripts] = useState<ScriptHealthMetric[]>([
    {
      id: 'SCR-01',
      name: 'flash-arbitrage-raydium-sol.ts',
      category: 'ARBITRAGE_BOT',
      status: 'DEBUGGED_CLEAN',
      memoryLeakKb: 0,
      biasDeviation: 0.12,
      lastExecutionMs: 14
    },
    {
      id: 'SCR-02',
      name: 'solana-zk-stealth-verifier.rs',
      category: 'ZK_SOLVER',
      status: 'OPTIMAL',
      memoryLeakKb: 0,
      biasDeviation: 0.04,
      lastExecutionMs: 8
    },
    {
      id: 'SCR-03',
      name: 'predictive-liquidity-router.ts',
      category: 'SMART_CONTRACT',
      status: 'DEBUGGED_CLEAN',
      memoryLeakKb: 0,
      biasDeviation: 0.19,
      lastExecutionMs: 22
    },
    {
      id: 'SCR-04',
      name: 'pyth-switchboard-oracle-aggregator.ts',
      category: 'ORACLE_FEED',
      status: 'OPTIMAL',
      memoryLeakKb: 0,
      biasDeviation: 0.08,
      lastExecutionMs: 11
    }
  ]);

  // 2. Predictive Yield Fields (Yacimientos Predictivos)
  const [yieldFields, setYieldFields] = useState<PredictiveYieldField[]>([
    {
      id: 'YIELD-SOL-01',
      name: 'Yacimiento Alfa: SOL/USDC Concentrated Core',
      protocol: 'Solana Raydium CLMM',
      chain: 'Solana',
      currentApy: 38.4,
      projectedDec2026YieldUsdc: 46200.0,
      riskScore: 'OPTIMAL_BALANCED',
      allocatedCapitalUsdc: 65000.0,
      dailyRealizedReturnUsdc: 68.35
    },
    {
      id: 'YIELD-ETH-02',
      name: 'Yacimiento Bóveda: Arbitrum L2 Flash Liquidity',
      protocol: 'Uniswap v4 Hook',
      chain: 'Ethereum L2',
      currentApy: 26.8,
      projectedDec2026YieldUsdc: 31400.0,
      riskScore: 'LOW_STEALTH',
      allocatedCapitalUsdc: 42000.0,
      dailyRealizedReturnUsdc: 30.84
    },
    {
      id: 'YIELD-KAM-03',
      name: 'Yacimiento Silente: Kamino Private Delta-Neutral',
      protocol: 'Kamino Stealth Vault',
      chain: 'Solana',
      currentApy: 42.1,
      projectedDec2026YieldUsdc: 58900.0,
      riskScore: 'MAX_ALPHA',
      allocatedCapitalUsdc: 55000.0,
      dailyRealizedReturnUsdc: 63.45
    }
  ]);

  // 3. Decentralized Sovereign Wallets
  const [wallets, setWallets] = useState<DecentralizedWalletAccount[]>([
    {
      network: 'Solana Mainnet (ZKP Shielded)',
      type: 'Bóveda Fría No Custodial',
      stealthAddress: 'SolZk...88aF92e (Zero Public Footprint)',
      balanceUsd: 89450.25,
      nativeBalance: '584.2 SOL',
      status: 'STEALTH_SHIELDED'
    },
    {
      network: 'Ethereum L2 (ERC-4337 Account Abstraction)',
      type: 'Dark Pool Stealth Smart Account',
      stealthAddress: '0x71b...09d43c (Stealth Ephemeral Key)',
      balanceUsd: 59300.15,
      nativeBalance: '18.45 ETH',
      status: 'DARK_POOL_ACTIVE'
    },
    {
      network: 'Bitcoin Taproot (Air-Gapped Multi-Sig)',
      type: 'Reserva Fría Soberana BTC',
      stealthAddress: 'bc1p...97k4l2 (Cold Multi-Key)',
      balanceUsd: 74200.00,
      nativeBalance: '1.14 BTC',
      status: 'COLD_AIRGAPPED'
    }
  ]);

  // Dynamic Countdown Calculation to Dec 31, 2026
  useEffect(() => {
    const targetDate = new Date('2026-12-31T23:59:59Z').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = Math.max(0, targetDate - now);

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  // Action: Clean & Debug All Scripts
  const handleDebugAllScripts = () => {
    showToast('🧹 Depurando scripts: Eliminando fugas de memoria, callbacks huérfanos y sesgos heurísticos...');
    setTimeout(() => {
      setScripts(prev =>
        prev.map(s => ({
          ...s,
          status: 'DEBUGGED_CLEAN',
          memoryLeakKb: 0,
          biasDeviation: Number((s.biasDeviation * 0.4).toFixed(3))
        }))
      );
      showToast('✅ Scripts 100% depurados: Cero colisiones asíncronas y optimización sub-milisegundo.');
    }, 700);
  };

  // Action: Harvest Yield to Liquid Stealth Wallet ("Platica en Manos")
  const handleHarvestToLiquidVault = (fieldId: string) => {
    const field = yieldFields.find(f => f.id === fieldId);
    if (!field) return;

    const harvestedAmount = field.dailyRealizedReturnUsdc * 3.5;
    setRealizedLiquidUsd(prev => prev + harvestedAmount);
    setTotalYieldAccumulated(prev => prev + harvestedAmount);

    showToast(
      `💰 Platica en manos asegurada: +$${harvestedAmount.toFixed(2)} USDC transferidos a Bóveda Fría No Custodial en silencio.`
    );
  };

  return (
    <div
      id="lumina-cripto-finanzas-2026"
      className="w-full rounded-3xl p-5 sm:p-7 md:p-8 bg-gradient-to-b from-emerald-950/40 via-slate-950/90 to-black/95 border border-emerald-500/30 shadow-[0_20px_60px_rgba(16,185,129,0.15)] backdrop-blur-2xl font-mono space-y-6"
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="fixed top-6 right-6 z-50 px-4 py-3 rounded-xl bg-slate-900/95 border border-emerald-400 text-emerald-300 text-xs shadow-2xl font-mono flex items-center gap-2.5 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================================================================== */}
      {/* HEADER: LuminaX CryptoFinanzas & Yacimientos Predictivos 2026 */}
      {/* ===================================================================== */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-emerald-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-600 flex items-center justify-center shadow-lg shrink-0 border border-emerald-400/40">
            <Coins className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                CRIPTOFINANZAS & YACIMIENTOS PREDICTIVOS
              </span>
              <span className="text-[10px] text-amber-400 font-bold flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                <Clock className="w-3 h-3 text-amber-400" />
                HORIZONTE DICIEMBRE 2026
              </span>
              <button
                onClick={() => {
                  setStealthMode(!stealthMode);
                  showToast(
                    stealthMode
                      ? 'Modo público deshabilitado: Telemetría exterior bloqueada.'
                      : 'Modo Sigilo 100% activo: Cero huella pública, dark pools y ZKP.'
                  );
                }}
                className={cn(
                  "text-[10px] font-bold px-2.5 py-0.5 rounded border transition-all cursor-pointer flex items-center gap-1.5",
                  stealthMode
                    ? "bg-purple-500/20 text-purple-300 border-purple-400/50 shadow-[0_0_10px_rgba(168,85,247,0.3)]"
                    : "bg-white/10 text-white/60 border-white/20"
                )}
              >
                <EyeOff className="w-3 h-3 text-purple-400" />
                {stealthMode ? 'EN SILENCIO (MODO SIGILO ACTIVO)' : 'MODO TELEMETRÍA'}
              </button>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-1">
              LuminaX CryptoFinanzas & Yacimientos 2026
            </h3>
            <p className="text-xs text-white/70">
              Depuración de scripts, analítica de sesgos, carteras descentralizadas y yacimientos predictivos hacia diciembre 2026 con platica en manos y en silencio.
            </p>
          </div>
        </div>

        {/* Global Key Metrics: Realized Capital & Countdown */}
        <div className="flex items-center gap-3 flex-wrap self-stretch lg:self-auto justify-between lg:justify-end">
          {/* Platica en Manos Card */}
          <div className="p-2.5 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-right">
            <div className="text-[10px] text-emerald-300 font-bold flex items-center gap-1 justify-end">
              <DollarSign className="w-3 h-3 text-emerald-400" />
              PLATICA EN MANOS (LIQUIDEZ REALIZADA)
            </div>
            <div className="text-lg font-bold text-white font-mono flex items-center gap-1 justify-end">
              <span className="text-emerald-400">${realizedLiquidUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
              <span className="text-[10px] text-white/50">USDC</span>
            </div>
          </div>

          {/* Countdown to Dec 2026 */}
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">LÍMITE DICIEMBRE 2026</div>
            <div className="text-sm font-bold text-amber-300 font-mono flex items-center gap-1 justify-end">
              <span>{timeLeft.days}d</span>
              <span className="text-white/40">:</span>
              <span>{timeLeft.hours}h</span>
              <span className="text-white/40">:</span>
              <span>{timeLeft.minutes}m</span>
              <span className="text-white/40">:</span>
              <span className="text-cyan-300">{timeLeft.seconds}s</span>
            </div>
          </div>
        </div>
      </div>

      {/* 5 Core Pillars */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {[
          { icon: Terminal, label: 'Depuración Scripts', value: '0 Memory Leaks' },
          { icon: Sliders, label: 'Analítica Sesgos', value: `${biasFilterThreshold}% Precisión` },
          { icon: Wallet, label: 'Carteras Descentralizadas', value: '3 Redes Soberanas' },
          { icon: TrendingUp, label: 'Yacimientos Predictivos', value: 'Raydium + Uniswap v4' },
          { icon: ShieldCheck, label: 'Sigilo & Soberanía', value: '100% En Silencio' }
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-emerald-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 sm:p-5 rounded-2xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-emerald-400" />
            Consola Operativa Financiera Soberana
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 flex-wrap">
            {[
              { id: 'PREDICTIVE_YIELDS', label: '🌾 Yacimientos Predictivos' },
              { id: 'DECENTRALIZED_WALLETS', label: '💼 Carteras Descentralizadas' },
              { id: 'SCRIPT_DEBUGGER', label: '🧹 Depuración de Scripts' },
              { id: 'BIAS_ANALYTICS', label: '⚖️ Analítica de Sesgos' },
              { id: 'ROADMAP_DEC_2026', label: '🎯 Meta Dic 2026' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "px-2.5 py-1.5 text-[10px] rounded-lg uppercase transition-all cursor-pointer font-bold flex items-center gap-1",
                  activeTab === tab.id ? "bg-emerald-600 text-white shadow" : "text-white/60 hover:text-white"
                )}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ===================================================================== */}
        {/* TAB 1: YACIMIENTOS PREDICTIVOS & COSECHA DE LIQUIDEZ */}
        {/* ===================================================================== */}
        {activeTab === 'PREDICTIVE_YIELDS' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-emerald-300 uppercase flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  Yacimientos Predictivos de Alta Densidad Algorítmica
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Extracción automatizada de rendimientos en pools concentrados y bóvedas delta-neutral. Proyección algorítmica acumulada hacia diciembre 2026.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-mono text-emerald-400 font-bold px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  RENDIMIENTO ACTIVO P99
                </span>
              </div>
            </div>

            {/* Yield Field Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {yieldFields.map(field => (
                <div
                  key={field.id}
                  className="p-4 rounded-xl border border-emerald-500/20 bg-black/60 space-y-3 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white truncate">{field.name}</span>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      {field.chain}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[10px] text-white/50">APY Algorítmico Predictivo:</div>
                    <div className="text-2xl font-bold font-mono text-emerald-400 flex items-center gap-2">
                      <span>{field.currentApy}%</span>
                      <span className="text-[10px] text-cyan-300 font-normal">
                        (+${field.dailyRealizedReturnUsdc}/día)
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/5 space-y-1.5 text-[10px] font-mono">
                    <div className="flex justify-between text-white/60">
                      <span>Protocolo Base:</span>
                      <span className="text-white font-bold">{field.protocol}</span>
                    </div>
                    <div className="flex justify-between text-white/60">
                      <span>Capital Asignado:</span>
                      <span className="text-emerald-300 font-bold">${field.allocatedCapitalUsdc.toLocaleString()} USDC</span>
                    </div>
                    <div className="flex justify-between text-white/60">
                      <span>Proyección Dic 2026:</span>
                      <span className="text-amber-300 font-bold">${field.projectedDec2026YieldUsdc.toLocaleString()} USDC</span>
                    </div>
                  </div>

                  {/* Harvest Button ("Platica en manos") */}
                  <button
                    onClick={() => handleHarvestToLiquidVault(field.id)}
                    className="w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                  >
                    <DollarSign className="w-3.5 h-3.5" />
                    <span>Cosechar a Bóveda Fría ("Platica en Manos")</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 2: CARTERAS DESCENTRALIZADAS SOBERANAS */}
        {/* ===================================================================== */}
        {activeTab === 'DECENTRALIZED_WALLETS' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-cyan-300 uppercase flex items-center gap-2">
                  <Wallet className="w-4 h-4 text-cyan-400" />
                  Carteras Descentralizadas No Custodiales & Direcciones Sigilosas (Stealth)
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Gestión soberana de claves criptográficas locales. Desvinculación total de identidades públicas mediante pruebas de conocimiento cero (ZKP) y direcciones de un solo uso.
                </p>
              </div>

              <button
                onClick={() => showToast('🔑 Nueva dirección sigilosa generada mediante ZKP. Cero trazabilidad pública.')}
                className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
              >
                <Key className="w-3.5 h-3.5" />
                <span>Generar Stealth Address</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {wallets.map((wallet, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{wallet.network}</span>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                      {wallet.status}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[10px] text-white/50">{wallet.type}</div>
                    <div className="text-xl font-bold font-mono text-white">
                      ${wallet.balanceUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
                    <div className="text-[11px] text-cyan-400 font-bold">{wallet.nativeBalance}</div>
                  </div>

                  <div className="p-2 rounded bg-white/5 border border-white/5 text-[10px] text-white/60 truncate font-mono">
                    <span className="text-white/40 block">Dirección Sigilosa:</span>
                    <span className="text-emerald-400">{wallet.stealthAddress}</span>
                  </div>

                  <div className="text-[10px] text-emerald-400 flex items-center gap-1 font-bold pt-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Custodia Soberana 100% Sin Terceros
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 3: DEPURACIÓN DE SCRIPTS */}
        {/* ===================================================================== */}
        {activeTab === 'SCRIPT_DEBUGGER' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-purple-300 uppercase flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-purple-400" />
                  Depuración Profunda de Scripts & Auditoría de Ejecución
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Erradicación de cuellos de botella, fugas en event listeners y control asíncrono para asegurar cero caídas antes de diciembre 2026.
                </p>
              </div>

              <button
                onClick={handleDebugAllScripts}
                className="px-3.5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Depurar Todos los Scripts</span>
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-white/5 text-white/50 uppercase text-[10px] border-b border-white/10">
                  <tr>
                    <th className="p-3">ID Script</th>
                    <th className="p-3">Nombre Archivo</th>
                    <th className="p-3">Categoría</th>
                    <th className="p-3">Estado</th>
                    <th className="p-3">Fuga de Memoria</th>
                    <th className="p-3">Desviación Sesgo</th>
                    <th className="p-3">Latencia Ejecución</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {scripts.map(scr => (
                    <tr key={scr.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 font-bold text-purple-300">{scr.id}</td>
                      <td className="p-3 text-white font-mono">{scr.name}</td>
                      <td className="p-3 text-cyan-300">{scr.category}</td>
                      <td className="p-3">
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                          {scr.status}
                        </span>
                      </td>
                      <td className="p-3 text-emerald-400 font-bold">{scr.memoryLeakKb} KB</td>
                      <td className="p-3 text-amber-300 font-mono">{scr.biasDeviation}σ</td>
                      <td className="p-3 text-white">{scr.lastExecutionMs} ms</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 4: ANALÍTICA DE SESGOS DE ERRORES */}
        {/* ===================================================================== */}
        {activeTab === 'BIAS_ANALYTICS' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-amber-300 uppercase flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  Analítica de Sesgos de Errores & Calibración de Modelos Predictivos
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Filtro dinámico de varianza estadística y atenuación de falsos positivos en las estimaciones de rendimiento financiero.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-mono text-amber-300 font-bold px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30">
                  FILTRO SESGOS: {biasFilterThreshold}%
                </span>
              </div>
            </div>

            {/* Bias Sensitivity Control Slider */}
            <div className="p-4 bg-black/60 rounded-xl border border-white/10 space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-white font-bold">Sensibilidad del Supresor de Sesgos:</span>
                <span className="text-amber-400 font-mono font-bold">{biasFilterThreshold.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="99.9"
                step="0.1"
                value={biasFilterThreshold}
                onChange={e => setBiasFilterThreshold(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/40">
                <span>Modo Conservador (Bajo Riesgo)</span>
                <span>Filtro Óptimo Anti-Overfitting (Recomendado)</span>
                <span>Modo Alta Agresividad</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-2">
                <div className="text-xs font-bold text-white">Deriva Algorítmica (Drift)</div>
                <div className="text-xl font-bold font-mono text-emerald-400">0.014%</div>
                <p className="text-[10px] text-white/60">
                  Estabilidad de los modelos frente a choques de volatilidad en los mercados cripto.
                </p>
              </div>

              <div className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-2">
                <div className="text-xs font-bold text-white">Supresión de Falsos Positivos</div>
                <div className="text-xl font-bold font-mono text-cyan-300">99.2%</div>
                <p className="text-[10px] text-white/60">
                  Eliminación de falsas señales de liquidez y trampas de arbitraje antes de comprometer fondos.
                </p>
              </div>

              <div className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-2">
                <div className="text-xs font-bold text-white">Alineación Ética y Silente</div>
                <div className="text-xl font-bold font-mono text-purple-300">100%</div>
                <p className="text-[10px] text-white/60">
                  Garantía de no fuga de intenciones personales ni exposición de tenencias.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 5: HORIZONTE DICIEMBRE 2026 - PLATICA EN MANOS Y EN SILENCIO */}
        {/* ===================================================================== */}
        {activeTab === 'ROADMAP_DEC_2026' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-emerald-300 uppercase flex items-center gap-2">
                  <Compass className="w-4 h-4 text-emerald-400" />
                  Plan Maestro de Liquidación & Bóveda Soberana: Diciembre 2026
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Consolidación de ganancias líquidas en reserva fría no custodial bajo estricta discreción operativa ("platica en manos y en silencio").
                </p>
              </div>

              <span className="text-xs font-mono text-emerald-400 font-bold px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                FASE EJECUTIVA ACTIVA
              </span>
            </div>

            <div className="space-y-3">
              {[
                {
                  phase: 'FASE 1',
                  milestone: 'Depuración exhaustiva de scripts y anulación de cuellos de botella',
                  target: 'Completado',
                  desc: 'Eliminación de colisiones de red y blindaje con tipos estrictos en Rust y TypeScript sin fugas de memoria.',
                  status: 'DONE'
                },
                {
                  phase: 'FASE 2',
                  milestone: 'Despliegue de carteras no custodiales con direcciones sigilosas (Stealth)',
                  target: 'Completado',
                  desc: 'Aislamiento de fondos en Solana, Ethereum L2 y Bitcoin Taproot con firma asimétrica y cero telemetría externa.',
                  status: 'DONE'
                },
                {
                  phase: 'FASE 3',
                  milestone: 'Cosecha continua en yacimientos predictivos de liquidez concentrada',
                  target: 'En Proceso',
                  desc: 'Arbitraje y acumulación diaria en USDC y SOL asegurando rendimientos compuestos sin intermediarios.',
                  status: 'IN_PROGRESS'
                },
                {
                  phase: 'FASE 4',
                  milestone: 'Consolidación de liquidez tangible ("Platica en manos")',
                  target: 'Dic 2026',
                  desc: 'Migración definitiva a reservas frías desconectadas y opciones de liquidación directa con soberanía absoluta.',
                  status: 'SCHEDULED'
                }
              ].map((step, idx) => (
                <div key={idx} className="p-4 bg-black/60 rounded-xl border border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                        {step.phase}
                      </span>
                      <span className="text-xs font-bold text-white">{step.milestone}</span>
                    </div>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded border",
                      step.status === 'DONE' ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" :
                      step.status === 'IN_PROGRESS' ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40" :
                      "bg-amber-500/20 text-amber-300 border-amber-500/40"
                    )}>
                      {step.target}
                    </span>
                  </div>

                  <p className="text-[11px] text-white/70">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
