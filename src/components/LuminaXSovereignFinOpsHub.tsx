import React, { useState } from 'react';
import { 
  Building2, 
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
  Workflow,
  Sparkles,
  Server,
  DollarSign,
  LineChart
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const LuminaXSovereignFinOpsHub = () => {
  const [activeTab, setActiveTab] = useState<'ATOMIC_SETTLEMENT' | 'RISK_ORACLES' | 'TRAVEL_RULE' | 'JIT_ARBITRAGE' | 'KAFKA_HEXAGONAL'>('ATOMIC_SETTLEMENT');
  const [frequencyFilter, setFrequencyFilter] = useState<number>(97);
  const [fiatAmount, setFiatAmount] = useState<string>('50,000.00');
  const [selectedCurrency, setSelectedCurrency] = useState<'USD' | 'EUR' | 'COP' | 'BRL'>('USD');
  const [targetAsset, setTargetAsset] = useState<'USDC' | 'SOL' | 'BTC_SOVEREIGN' | 'GOLD_RWA'>('USDC');
  const [isSettling, setIsSettling] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleExecuteAtomicSettlement = () => {
    setIsSettling(true);
    showToast('Iniciando liquidación atómica Fiat-a-Cripto en Rust Tokio Runtime & Kafka Bus...');
    setTimeout(() => {
      setIsSettling(false);
      showToast(`✅ Liquidación atómica completada: ${fiatAmount} ${selectedCurrency} -> ${targetAsset} (0.11 ms, FATF Compliant vía ZKP).`);
    }, 1200);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-sky-950/30 via-black/85 to-black/95 border border-sky-500/30 shadow-[0_20px_60px_rgba(14,165,233,0.2)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-sky-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shrink-0">
            <ArrowRightLeft className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-sky-300 px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/30">
                INTEROPERABILIDAD FIAT-CRYPTO UNIVERSAL
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                RUST TOKIO + 15,000+ TPS
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              LuminaX Sovereign FinOps Hub
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">COCKROACHDB CLUSTER</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-sky-400 font-mono">MULTI-REGION</span>
              <span className="text-xs font-semibold text-emerald-400">ACID SYNC</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-sky-500/20 text-sky-300 border-sky-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(14,165,233,0.2)]">
            <ShieldCheck className="w-4 h-4 text-sky-400" />
            <span>VERITRUST ZKP + WEBAUTHN</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend App', value: 'Next.js 14 + Framer Motion' },
          { icon: Cpu, label: 'Backend Core', value: 'Rust (Tokio Async Runtime)' },
          { icon: Database, label: 'Distributed Database', value: 'CockroachDB + PostgreSQL' },
          { icon: Lock, label: 'Identity & Auth', value: 'LuminaX VeriTrust (ZKP)' },
          { icon: Radio, label: 'Deployment & CI/CD', value: 'K8s Multi-Cloud + Terraform' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-sky-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Control Console */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Workflow className="w-4 h-4 text-sky-400" />
            Consola Hexagonal de Operaciones FinOps
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['ATOMIC_SETTLEMENT', 'RISK_ORACLES', 'TRAVEL_RULE', 'JIT_ARBITRAGE', 'KAFKA_HEXAGONAL'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-sky-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'ATOMIC_SETTLEMENT' ? 'Liquidación Atómica' : tab === 'RISK_ORACLES' ? 'Motor de Riesgo' : tab === 'TRAVEL_RULE' ? 'FATF Travel Rule' : tab === 'JIT_ARBITRAGE' ? 'Arbitraje JIT' : 'Bus Kafka Hexagonal'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Liquidación Atómica */}
        {activeTab === 'ATOMIC_SETTLEMENT' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-sky-300 font-bold">Liquidación Atómica Fiat-a-Cripto de Ultra-Baja Latencia</div>
                <div className="text-[10px] text-white/50">Intercambio atómico sin intermediarios y con finalidad en milisegundos.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                FINALIDAD &lt; 0.12 MS
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] text-white/50 block mb-1">Monto Fiat:</label>
                <input 
                  type="text"
                  value={fiatAmount}
                  onChange={e => setFiatAmount(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:border-sky-400 outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] text-white/50 block mb-1">Divisa de Origen:</label>
                <select
                  value={selectedCurrency}
                  onChange={e => setSelectedCurrency(e.target.value as any)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:border-sky-400 outline-none"
                >
                  <option value="USD">USD (Dólar estadounidense / FedNow)</option>
                  <option value="EUR">EUR (Euro / SEPA Instant)</option>
                  <option value="COP">COP (Peso Colombiano / Transfiya)</option>
                  <option value="BRL">BRL (Real Brasileño / PIX)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-white/50 block mb-1">Activo Digital Destino:</label>
                <select
                  value={targetAsset}
                  onChange={e => setTargetAsset(e.target.value as any)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:border-sky-400 outline-none"
                >
                  <option value="USDC">USDC (Sovereign SPL / ERC-20)</option>
                  <option value="SOL">SOL (Solana Native High-Speed)</option>
                  <option value="BTC_SOVEREIGN">BTC (Sovereign Wrapped Proof)</option>
                  <option value="GOLD_RWA">GOLD (Au-79 LBMA Vault RWA)</option>
                </select>
              </div>
            </div>

            <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <div className="text-white font-bold flex items-center gap-2">
                  <Zap className="w-4 h-4 text-sky-400" />
                  Ruta de Liquidación Directa: {selectedCurrency} → Kafka Bridge → Rust Tokio Engine → {targetAsset}
                </div>
                <div className="text-[10px] text-white/50">Cifrado mTLS v1.3 + Enclave TEE seguro sin custodia de claves privadas del usuario.</div>
              </div>
              <span className="text-[10px] text-sky-300 font-mono font-bold bg-sky-500/10 px-2.5 py-1 rounded">Spread: 0.02% JIT</span>
            </div>

            <button
              onClick={handleExecuteAtomicSettlement}
              disabled={isSettling}
              className="w-full py-3 bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:to-blue-500 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
            >
              <Zap className={cn("w-4 h-4", isSettling && "animate-spin text-black")} />
              {isSettling ? "EJECUTANDO LIQUIDACIÓN EN RUST TOKIO ENGINE..." : "EJECUTAR LIQUIDACIÓN ATÓMICA FIAT-A-CRIPTO"}
            </button>
          </div>
        )}

        {/* Tab 2: Motor de Riesgo */}
        {activeTab === 'RISK_ORACLES' && (
          <div className="space-y-3">
            <div className="text-xs text-sky-300 font-bold">Motor de Riesgo Predictivo Basado en Oráculos en Tiempo Real</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {[
                { title: 'Volatilidad Cambiaria JIT', value: '0.014% Var Max', status: 'Oráculo Pyth/Chainlink Sync', color: 'text-sky-400' },
                { title: 'Liquidez Garantizada', value: '$120M+ Pool Activo', status: 'CockroachDB Multi-Region', color: 'text-emerald-400' },
                { title: 'Scoring Predictivo de Riesgo', value: 'Score AAA (99.9%)', status: 'Modelo de Inferencia Tokio', color: 'text-indigo-400' }
              ].map((item, idx) => (
                <div key={idx} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/50">{item.title}</div>
                  <div className={cn("text-lg font-bold font-mono", item.color)}>{item.value}</div>
                  <div className="text-[9px] text-white/40">{item.status}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: FATF Travel Rule */}
        {activeTab === 'TRAVEL_RULE' && (
          <div className="space-y-3">
            <div className="text-xs text-sky-300 font-bold">Cumplimiento Automático con FATF Travel Rule & Soberanía ZKP</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Scale className="w-4 h-4 text-sky-400" />
                  Intercambio Seguro VASP-to-VASP sin Exposición de PII
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">TRAVEL RULE COMPLIANT</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                El motor genera pruebas de conocimiento cero (Zero-Knowledge Proofs) verificables por las entidades financieras y reguladores sin transferir ni almacenar datos personales sensibles del originador o beneficiario.
              </p>
            </div>
          </div>
        )}

        {/* Tab 4: Arbitraje JIT */}
        {activeTab === 'JIT_ARBITRAGE' && (
          <div className="space-y-3">
            <div className="text-xs text-sky-300 font-bold">Arbitraje JIT (Just-in-Time) para Comercios Locales</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs">
              {[
                { label: 'Ruta USD/USDC', spread: '+0.18%', latency: '0.08 ms' },
                { label: 'Ruta EUR/USDC', spread: '+0.14%', latency: '0.11 ms' },
                { label: 'Ruta COP/USDC', spread: '+0.32%', latency: '0.15 ms' },
                { label: 'Ruta BRL/USDC', spread: '+0.28%', latency: '0.12 ms' }
              ].map((route, i) => (
                <div key={i} className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">{route.label}</div>
                  <div className="text-xs font-bold text-emerald-400">{route.spread} Optimizado</div>
                  <div className="text-[10px] text-sky-300 font-mono">{route.latency} JIT Speed</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Bus Kafka Hexagonal */}
        {activeTab === 'KAFKA_HEXAGONAL' && (
          <div className="space-y-3">
            <div className="text-xs text-sky-300 font-bold">Arquitectura Hexagonal Basada en Eventos (Apache Kafka + Rust Core)</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Server className="w-4 h-4 text-sky-400" />
                  Desacoplamiento Total de Adaptadores de Entrada y Salida
                </span>
                <span className="text-[10px] text-sky-300 font-mono font-bold">KAFKA CLUSTER ACTIVE</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Los adaptadores bancarios publican eventos en tópicos particionados de Kafka. El núcleo de liquidación en Rust procesa los eventos concurrentemente en Tokio Runtime y los adaptadores de salida actualizan el libro mayor sin bloqueo síncrono.
              </p>
            </div>
          </div>
        )}

        {/* Frequency Filter Slider */}
        <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-white/70">Filtro de Frecuencia de Telemetría Soberana:</span>
            <span className="text-sky-300 font-bold">{frequencyFilter}% Aislamiento</span>
          </div>
          <input 
            type="range"
            min="50"
            max="99"
            value={frequencyFilter}
            onChange={e => setFrequencyFilter(parseInt(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-white/40">
            <span>Telemetría Transaccional Abierta</span>
            <span>Modo Espejo Privacidad del Yo (Zero-Log ZKP)</span>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-sky-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-sky-400" />
          Roadmap - LuminaX Sovereign FinOps Hub
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">1. Bridge API mTLS</span>
            Integración de protocolos mTLS y SDK universal.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">2. Tokenización RWA</span>
            Capa de liquidación con motor Lumina Sovereign.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">3. Auditoría & Pentest</span>
            Pruebas de carga y auditoría formal K8s.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">4. Quantum Ledger Sync</span>
            Escalabilidad probada para 15,000+ TPS.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">5. Nodo de Oráculos</span>
            Validación de riesgo y feeds cambiarios en vivo.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-sky-950/90 border border-sky-500/40 rounded-xl text-sky-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
