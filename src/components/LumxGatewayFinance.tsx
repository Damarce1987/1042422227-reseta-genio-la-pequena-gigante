import React, { useState, useEffect } from 'react';
import { 
  ArrowRightLeft, 
  Wallet, 
  ShieldCheck, 
  Zap, 
  Globe, 
  BarChart3, 
  Lock, 
  EyeOff, 
  Activity, 
  CheckCircle2, 
  Clock, 
  ChevronRight, 
  CreditCard, 
  ArrowUpRight, 
  Building2, 
  RefreshCw,
  FileText,
  Cpu,
  Layers,
  Search,
  Database,
  Radio,
  Network
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const LumxGatewayFinance = () => {
  const [activeTab, setActiveTab] = useState<'PAYMENTS' | 'LEDGER' | 'PRIVACY' | 'ROADMAP'>('PAYMENTS');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [amount, setAmount] = useState('1,250.00');

  const stats = [
    { label: 'Latencia Promedio', value: '14ms', icon: Zap, color: 'text-amber-400' },
    { label: 'Uptime Sistema', value: '99.999%', icon: Activity, color: 'text-emerald-400' },
    { label: 'Liquidación RWA', value: 'Real-Time', icon: Clock, color: 'text-blue-400' },
    { label: 'Nivel Privacidad', value: 'ZK-Mirror', icon: EyeOff, color: 'text-purple-400' },
  ];

  const handleSimulatePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 4000);
    }, 2000);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-slate-950 via-slate-900 to-black border border-slate-800 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl font-sans text-slate-200">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 pb-8 border-b border-slate-800/50">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 flex items-center justify-center shadow-lg shadow-blue-500/20 shrink-0">
            <ArrowRightLeft className="w-8 h-8 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 border border-blue-500/30 text-blue-400 uppercase tracking-wider">
                Infraestructura Soberana
              </span>
              <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                NETWORK LIVE
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Lumx Gateway Finance</h2>
            <p className="text-slate-400 text-sm mt-1">Liquidación instantánea de stablecoins para mercados emergentes.</p>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/50 flex flex-col items-end">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">BTG Pactual Sync</span>
            <span className="text-sm font-mono font-bold text-blue-400 flex items-center gap-2">
              CONNECTED
              <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
            </span>
          </div>
          <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/50 flex flex-col items-end">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Bitso Liquidity</span>
            <span className="text-sm font-mono font-bold text-emerald-400 flex items-center gap-2">
              OPTIMIZED
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            </span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-slate-800/30 p-4 rounded-2xl border border-slate-700/30 hover:border-blue-500/30 transition-colors group">
            <stat.icon className={cn("w-5 h-5 mb-2 transition-transform group-hover:scale-110", stat.color)} />
            <div className="text-[10px] text-slate-500 font-bold uppercase">{stat.label}</div>
            <div className="text-lg font-bold text-white font-mono">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Main Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Navigation & Info (Col 4) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex flex-col gap-2">
            {(['PAYMENTS', 'LEDGER', 'PRIVACY', 'ROADMAP'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex items-center justify-between p-4 rounded-xl text-sm font-bold transition-all border",
                  activeTab === tab 
                    ? "bg-blue-600/10 border-blue-500/50 text-blue-400 shadow-[0_0_20px_rgba(37,99,235,0.1)]" 
                    : "bg-slate-800/20 border-slate-700/30 text-slate-500 hover:bg-slate-800/40 hover:text-slate-300"
                )}
              >
                <span>{tab === 'PAYMENTS' ? 'Pasarela de Pagos' : tab === 'LEDGER' ? 'Libro Mayor BTG' : tab === 'PRIVACY' ? 'Privacidad Ética' : 'Roadmap de Expansión'}</span>
                <ChevronRight className={cn("w-4 h-4 transition-transform", activeTab === tab && "translate-x-1")} />
              </button>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              SEGURIDAD DE NIVEL BANCARIO
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Lumx utiliza una arquitectura de microservicios en Rust (Axum) para garantizar seguridad de memoria y concurrencia extrema, procesando transacciones fiat-to-crypto con latencia reducida y consistencia ACID nativa.
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              <span className="px-2 py-1 rounded bg-slate-950 text-[9px] font-mono text-slate-500 border border-slate-800">Rust Core</span>
              <span className="px-2 py-1 rounded bg-slate-950 text-[9px] font-mono text-slate-500 border border-slate-800">Axum Framework</span>
              <span className="px-2 py-1 rounded bg-slate-950 text-[9px] font-mono text-slate-500 border border-slate-800">ZK-Proofs</span>
            </div>
          </div>
        </div>

        {/* Dynamic Content Area (Col 8) */}
        <div className="lg:col-span-8 bg-slate-900/40 rounded-3xl border border-slate-800/50 overflow-hidden relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === 'PAYMENTS' && (
              <motion.div
                key="payments"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-8 space-y-8"
              >
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">Terminal de Liquidación Fiat-to-Stable</h3>
                    <p className="text-xs text-slate-400">Conversión instantánea mediante rieles de liquidez optimizados.</p>
                  </div>
                  <CreditCard className="w-8 h-8 text-blue-500/50" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Monto a Liquidar (USD)</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">$</div>
                      <input 
                        type="text" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl py-4 pl-8 pr-4 text-xl font-mono font-bold text-white focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Activo de Destino</label>
                    <div className="flex gap-2">
                      <button className="flex-1 bg-slate-950 border border-blue-500/50 rounded-xl p-3 flex flex-col items-center gap-1 group">
                        <span className="text-xs font-bold text-blue-400">USDC</span>
                        <span className="text-[9px] text-slate-500">Polygon / Solana</span>
                      </button>
                      <button className="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-col items-center gap-1 opacity-50 hover:opacity-100 transition-opacity">
                        <span className="text-xs font-bold text-white">USDT</span>
                        <span className="text-[9px] text-slate-500">Ethereum L2</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/20 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-500/20">
                      <Building2 className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500 font-bold uppercase">Riel de Pago</div>
                      <div className="text-xs font-bold text-white">BTG Pactual Ledger Sync</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-slate-500 font-bold uppercase">Fee Estimado</div>
                    <div className="text-xs font-bold text-emerald-400">0.25% + ZK-Tax</div>
                  </div>
                </div>

                <button
                  onClick={handleSimulatePayment}
                  disabled={isProcessing}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/20 flex items-center justify-center gap-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      PROCESANDO LIQUIDACIÓN EN RUST CORE...
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      LIQUIDAR ACTIVOS EN TIEMPO REAL
                    </>
                  )}
                </button>
              </motion.div>
            )}

            {activeTab === 'LEDGER' && (
              <motion.div
                key="ledger"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-8 space-y-6"
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-white">Sincronización de Libro Mayor (Ledger)</h3>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20">
                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    <span className="text-[10px] font-bold text-blue-400">BTG SYNC ACTIVE</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { id: 'TX-9842', type: 'Settlement', status: 'Finalized', time: 'hace 2 min', amount: '+ 5,000.00 USDC' },
                    { id: 'TX-9841', type: 'Fiat Inbound', status: 'Processed', time: 'hace 12 min', amount: '+ 1,200.00 BRL' },
                    { id: 'TX-9840', type: 'Cross-Border', status: 'Finalized', time: 'hace 45 min', amount: '- 3,500.00 USDC' },
                  ].map((tx, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-slate-950/50 border border-slate-800 rounded-xl hover:border-slate-700 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-slate-800">
                          <FileText className="w-4 h-4 text-slate-400" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white">{tx.id} - {tx.type}</div>
                          <div className="text-[10px] text-slate-500">{tx.time} • {tx.status}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold font-mono text-white">{tx.amount}</div>
                        <div className="text-[9px] text-blue-400">BTG Internal Ledger</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'PRIVACY' && (
              <motion.div
                key="privacy"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-8 space-y-6"
              >
                <div className="flex items-center gap-3 mb-2">
                  <EyeOff className="w-6 h-6 text-purple-400" />
                  <h3 className="text-lg font-bold text-white">Mirror-Processing & ZK-Proofs</h3>
                </div>

                <div className="p-6 rounded-2xl bg-purple-500/5 border border-purple-500/20 space-y-4">
                  <p className="text-sm text-purple-200/70 leading-relaxed italic">
                    "La lógica transaccional es efímera: el estado del usuario nunca se almacena permanentemente fuera de los registros contables cifrados."
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 rounded-xl bg-black/40 border border-purple-500/10">
                      <div className="text-[10px] font-bold text-purple-400 uppercase tracking-widest mb-1">Ecos de Pensamiento</div>
                      <p className="text-[10px] text-slate-500">Procesamiento volátil en memoria sin persistencia de PII.</p>
                    </div>
                    <div className="p-3 rounded-xl bg-black/40 border border-purple-500/10">
                      <div className="text-[10px] font-bold text-purple-400 uppercase tracking-widest mb-1">Zero-Knowledge</div>
                      <p className="text-[10px] text-slate-500">Validación de cumplimiento sin revelar identidades.</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    Aislamiento de Red VPC (AWS PrivateLink) Activo
                  </div>
                  <div className="px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-[9px] font-bold text-emerald-400">
                    SECURED
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'ROADMAP' && (
              <motion.div
                key="roadmap"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-8 space-y-6"
              >
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-6 h-6 text-blue-400" />
                  <h3 className="text-lg font-bold text-white">Roadmap de Ejecución</h3>
                </div>

                <div className="space-y-4">
                  {[
                    { step: 1, title: 'Integración BTG & Bitso', desc: 'Definición de contratos de interfaces y APIs de negocio.', status: 'COMPLETADO', progress: 100 },
                    { step: 2, title: 'Nodos de Liquidación', desc: 'Despliegue de infraestructura inmutable para stablecoins.', status: 'IN PROGRESS', progress: 65 },
                    { step: 3, title: 'Filtro de Frecuencia', desc: 'Implementación de capas de abstracción de datos soberanos.', status: 'PENDING', progress: 0 },
                    { step: 4, title: 'Sandbox Transfronterizo', desc: 'Lanzamiento de entorno de pruebas para liquidación LatAm.', status: 'UPCOMING', progress: 0 },
                  ].map((item, idx) => (
                    <div key={idx} className="relative pl-8 pb-4 border-l border-slate-800 last:pb-0">
                      <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-slate-900 border-2 border-slate-800 flex items-center justify-center">
                        {item.progress === 100 && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
                      </div>
                      <div className="flex justify-between items-start mb-1">
                        <div className="text-xs font-bold text-white">0{item.step}. {item.title}</div>
                        <span className={cn(
                          "text-[9px] font-bold px-2 py-0.5 rounded",
                          item.status === 'COMPLETADO' ? "bg-emerald-500/10 text-emerald-400" :
                          item.status === 'IN PROGRESS' ? "bg-blue-500/10 text-blue-400" : "bg-slate-800 text-slate-500"
                        )}>
                          {item.status}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-500">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Background Decorations */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[100px] pointer-events-none rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 blur-[100px] pointer-events-none rounded-full" />
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-8 pt-6 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-slate-500" />
            <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase">Rust-Axum Runtime</span>
          </div>
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-slate-500" />
            <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase">Immutable Infra (AWS EKS)</span>
          </div>
        </div>
        <div className="text-[10px] font-mono text-slate-600 flex items-center gap-2 italic">
          <Lock className="w-3 h-3" />
          Protocolo de Liquidación Soberana v1.0.4-stable
        </div>
      </div>

      {/* Success Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 z-50 p-4 bg-emerald-950 border border-emerald-500/50 rounded-2xl shadow-2xl flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Liquidación Exitosa</div>
              <div className="text-xs text-emerald-400/70 font-mono">HASH: 0x74...f92a • BTG Ledger Sync OK</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
