import React, { useState } from 'react';
import { 
  Vault, 
  ShieldCheck, 
  QrCode, 
  Layers, 
  Cpu, 
  Database, 
  Zap, 
  Activity, 
  Radio, 
  Sliders, 
  Wallet, 
  Users, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight, 
  RefreshCw, 
  Lock, 
  KeyRound, 
  Landmark, 
  BarChart3, 
  Share2, 
  FileCheck2, 
  Smartphone,
  CreditCard
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaVaultOrchestrator = () => {
  const [activeTab, setActiveTab] = useState<'VAULT_SUMMARY' | 'MULTICHAIN_WALLETS' | 'QR_PAYMENTS' | 'COMPLIANCE_KYC' | 'BANKING_BRIDGE'>('VAULT_SUMMARY');
  const [frequencyFilter, setFrequencyFilter] = useState<number>(93);
  const [selectedVault, setSelectedVault] = useState<'OPERATING_HOT' | 'COLD_RESERVE' | 'MULTI_SIG_TREASURY'>('MULTI_SIG_TREASURY');
  const [paymentAmount, setPaymentAmount] = useState<string>('2500.00');
  const [paymentCurrency, setPaymentCurrency] = useState<'USDC' | 'SOL' | 'COP_DAVIPLATA' | 'EUR'>('USDC');
  const [isReconciling, setIsReconciling] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const vaultStats = {
    OPERATING_HOT: {
      name: 'Bóveda Operativa Diaria (Hot/Warm)',
      balance: '$142,850.00 USD',
      keys: '2/3 Signers Activos (Web3.js + HSM)',
      status: 'Operaciones 24/7',
      desc: 'Bóveda para liquidación rápida, pagos de proveedores y transacciones automáticas con límites diarios estrictos.'
    },
    COLD_RESERVE: {
      name: 'Bóveda de Reserva Estratégica (Air-Gapped Cold)',
      balance: '$1,850,000.00 USD',
      keys: '4/5 Hardware Security Modules (HSM)',
      status: 'Aislamiento Criptográfico',
      desc: 'Patrón de Bóveda Aislada: custodia fría para reservas patrimoniales con retraso de tiempo programable (Timelock).'
    },
    MULTI_SIG_TREASURY: {
      name: 'Tesorería Corporativa Multi-Sig (Enterprise)',
      balance: '$580,240.00 USD',
      keys: '3/4 Signers Institucionales',
      status: 'Auditoría Continua',
      desc: 'Gestión multichain Solana/EVM para conciliación de flujo de caja, nómina y reservas auditadas en tiempo real.'
    }
  };

  const handleReconcileCashFlow = () => {
    setIsReconciling(true);
    showToast('Iniciando conciliación de flujo de caja multichain con Redis Cache & PostgreSQL...');
    setTimeout(() => {
      setIsReconciling(false);
      showToast('✅ Conciliación completada: 100% de transacciones auditadas sin discrepancias contables.');
    }, 1200);
  };

  const activeVault = vaultStats[selectedVault];

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-teal-950/25 via-black/80 to-black/95 border border-teal-500/30 shadow-[0_20px_60px_rgba(20,184,166,0.2)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-teal-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400 via-emerald-500 to-cyan-700 flex items-center justify-center shadow-lg shrink-0">
            <Vault className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-teal-300 px-2 py-0.5 rounded bg-teal-500/10 border border-teal-500/30">
                GESTIÓN FINANCIERA DESCENTRALIZADA & ENTERPRISE VAULT
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                GCP CLOUD RUN + HSM ACTIVE
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              LuminaVault Orchestrator
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">CUSTODIA TOTAL AUDITADA</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-teal-400 font-mono">$2.57M USD</span>
              <span className="text-xs font-semibold text-emerald-400">100% SOLVENTE</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-teal-500/20 text-teal-300 border-teal-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(20,184,166,0.2)]">
            <ShieldCheck className="w-4 h-4 text-teal-400" />
            <span>HSM + MULTI-FACTOR</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend', value: 'Next.js + Framer Motion' },
          { icon: Cpu, label: 'Backend & Web3', value: 'NestJS + Web3.js SDK' },
          { icon: Database, label: 'Database & Cache', value: 'PostgreSQL (AES-256) + Redis' },
          { icon: Lock, label: 'Auth & Custody', value: 'Firebase Auth + HSM Enclaves' },
          { icon: Radio, label: 'Cloud Deployment', value: 'GCP Cloud Run + GKE' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-teal-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Control Console */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-teal-400" />
            Consola de Orquestación de Bóvedas
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['VAULT_SUMMARY', 'MULTICHAIN_WALLETS', 'QR_PAYMENTS', 'COMPLIANCE_KYC', 'BANKING_BRIDGE'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-teal-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'VAULT_SUMMARY' ? 'Bóvedas Aisladas' : tab === 'MULTICHAIN_WALLETS' ? 'Billeteras Multichain' : tab === 'QR_PAYMENTS' ? 'Pagos QR Dinámicos' : tab === 'COMPLIANCE_KYC' ? 'KYC/AML Auto' : 'Bridge Bancario'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Resumen de Bóvedas Aisladas */}
        {activeTab === 'VAULT_SUMMARY' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-teal-300 font-bold">Patrón de Bóveda Aislada (Segregación Operativa de Reservas)</div>
                <div className="text-[10px] text-white/50">Minimiza la superficie de ataque aislando fondos de liquidación diaria de los activos fríos de reserva.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                HSM BLINDADO
              </span>
            </div>

            {/* Vault Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(['OPERATING_HOT', 'COLD_RESERVE', 'MULTI_SIG_TREASURY'] as const).map(v => (
                <button
                  key={v}
                  onClick={() => setSelectedVault(v)}
                  className={cn(
                    "p-3.5 rounded-xl text-left border transition-all cursor-pointer space-y-1",
                    selectedVault === v
                      ? "bg-teal-500/20 border-teal-500/60 shadow-lg text-white"
                      : "bg-white/5 border-white/5 text-white/50 hover:text-white"
                  )}
                >
                  <div className="text-xs font-bold text-white">{vaultStats[v].name.split(' (')[0]}</div>
                  <div className="text-lg font-bold text-teal-300 font-mono">{vaultStats[v].balance}</div>
                  <div className="text-[9px] text-emerald-400 font-mono">{vaultStats[v].status}</div>
                </button>
              ))}
            </div>

            {/* Active Vault Details */}
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-white font-bold">{activeVault.name}</span>
                <span className="text-[10px] text-teal-300 font-mono font-bold">{activeVault.keys}</span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed">
                {activeVault.desc}
              </p>
            </div>

            {/* Reconcile Action */}
            <button
              onClick={handleReconcileCashFlow}
              disabled={isReconciling}
              className="w-full py-3 bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-600 hover:from-teal-400 hover:to-emerald-400 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={cn("w-4 h-4", isReconciling && "animate-spin text-black")} />
              {isReconciling ? "CONCILIANDO FLUJO DE CAJA EN TIEMPO REAL..." : "EJECUTAR CONCILIACIÓN DE FLUJO DE CAJA (REDIS + POSTGRES)"}
            </button>
          </div>
        )}

        {/* Tab 2: Billeteras Multichain */}
        {activeTab === 'MULTICHAIN_WALLETS' && (
          <div className="space-y-3">
            <div className="text-xs text-teal-300 font-bold">Consolidación Automatizada Multichain (Solana + EVM)</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {[
                { chain: 'Solana Treasury Hub', asset: 'SOL / USDC SPL', balance: '$890,400 USD', tps: '2,400 TPS (0.4s finality)', color: 'text-teal-400' },
                { chain: 'Ethereum / Arbitrum Vault', asset: 'ETH / USDT ERC-20', balance: '$1,120,500 USD', tps: 'L2 Rollup Settlement', color: 'text-cyan-400' },
                { chain: 'Polygon Enterprise Stream', asset: 'MATIC / USDC Native', balance: '$562,100 USD', tps: 'Micro-pagos instantáneos', color: 'text-emerald-400' }
              ].map((w, idx) => (
                <div key={idx} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/50">{w.chain}</div>
                  <div className={cn("text-lg font-bold font-mono", w.color)}>{w.balance}</div>
                  <div className="text-[10px] text-white/70">{w.asset}</div>
                  <div className="text-[9px] text-emerald-400 font-mono pt-1">{w.tps}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Pagos QR Dinámicos */}
        {activeTab === 'QR_PAYMENTS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-teal-300 font-bold">Generador de Códigos QR Dinámicos para Pagos Inmediatos</div>
                <div className="text-[10px] text-white/50">Liquidación on-chain instantánea con reconciliación contable automática.</div>
              </div>
              <span className="text-[10px] text-teal-400 font-bold bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                QR V3 INTERACTIVE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] text-white/50 block mb-1">Monto de Liquidación:</label>
                <input 
                  type="text"
                  value={paymentAmount}
                  onChange={e => setPaymentAmount(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:border-teal-400 outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] text-white/50 block mb-1">Activo / Pasarela:</label>
                <select
                  value={paymentCurrency}
                  onChange={e => setPaymentCurrency(e.target.value as any)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:border-teal-400 outline-none"
                >
                  <option value="USDC">USDC (Dólar Digital)</option>
                  <option value="SOL">SOL (Solana Native Pay)</option>
                  <option value="COP_DAVIPLATA">COP (Daviplata / Davivienda QR)</option>
                  <option value="EUR">EUR (SEPA Instant QR)</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  onClick={() => showToast(`QR generado para ${paymentAmount} ${paymentCurrency}. Listo para escaneo seguro.`)}
                  className="w-full py-2 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-all shadow cursor-pointer"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  GENERAR QR DINÁMICO
                </button>
              </div>
            </div>

            <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-teal-500/20 border border-teal-500/40 flex items-center justify-center">
                  <QrCode className="w-6 h-6 text-teal-300" />
                </div>
                <div>
                  <div className="text-white font-bold">QR Tokenizado: 0x7F...9A4E</div>
                  <div className="text-[10px] text-white/50">Expira en: 14:59 min | Cifrado AES-256 activo</div>
                </div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">Listo para Cobro</span>
            </div>
          </div>
        )}

        {/* Tab 4: Compliance KYC/AML */}
        {activeTab === 'COMPLIANCE_KYC' && (
          <div className="space-y-3">
            <div className="text-xs text-teal-300 font-bold">Capas de Cumplimiento Normativo Integradas (KYC / AML Automatizado)</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs">
              {[
                { label: 'Screening OFAC / PEP', status: '100% Automático', latency: '0.18 ms' },
                { label: 'Monitoreo AML On-Chain', status: 'Chainalysis Mesh', latency: '0.22 ms' },
                { label: 'Verificación KYC Tier 2', status: 'Biometría + ZK-Proof', latency: '0.45 ms' },
                { label: 'Auditoría Regulatoria', status: 'ISO-20022 Compliant', latency: 'Inmutable' }
              ].map((item, idx) => (
                <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">{item.label}</div>
                  <div className="text-xs font-bold text-teal-400">{item.status}</div>
                  <div className="text-[10px] text-white/50 font-mono">{item.latency}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Bridge Bancario Local */}
        {activeTab === 'BANKING_BRIDGE' && (
          <div className="space-y-3">
            <div className="text-xs text-teal-300 font-bold">Integración de Sistemas Bancarios Locales (Davivienda / Daviplata)</div>
            <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-teal-400" />
                  Middleware de Liquidación Fiat & Billeteras Digitales
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">ONLINE (99.99%)</span>
              </div>
              <p className="text-[10px] text-white/60 leading-relaxed">
                Permite la rampa de entrada y salida directa entre liquidez en dólares digitales (USDC/SOL) y transferencias bancarias reguladas en Colombia y América Latina, manteniendo la separación estricta mediante el patrón de Bóveda Aislada.
              </p>
            </div>
          </div>
        )}

        {/* Frequency Filter Slider */}
        <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-white/70">Filtro de Frecuencia para Auditoría Transparente:</span>
            <span className="text-teal-300 font-bold">{frequencyFilter}% Precisión</span>
          </div>
          <input 
            type="range"
            min="50"
            max="99"
            value={frequencyFilter}
            onChange={e => setFrequencyFilter(parseInt(e.target.value))}
            className="w-full accent-teal-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-white/40">
            <span>Flujo Operativo Transaccional</span>
            <span>Aislamiento Total de Fondos Críticos</span>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-teal-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-teal-400" />
          Roadmap - LuminaVault Orchestrator
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">1. Migración Self-Custody</span>
            Migración controlada a bóvedas de autocustodia.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">2. Bridge Bancario</span>
            Integración con Davivienda / Daviplata.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">3. Control Flujo de Caja</span>
            Visualización y conciliación en tiempo real.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">4. Firmas Multi-Sig</span>
            Seguridad HSM para cada salida de capital.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">5. Stress Testing</span>
            Pruebas en entorno aislado antes de apertura.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-teal-950/90 border border-teal-500/40 rounded-xl text-teal-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
