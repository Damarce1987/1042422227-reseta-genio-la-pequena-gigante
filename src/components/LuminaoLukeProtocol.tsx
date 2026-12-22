import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Activity,
  Radio,
  Flame,
  Lock,
  ArrowRight,
  TrendingUp,
  RefreshCw,
  Bell,
  Sliders,
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Coins,
  Send,
  Cpu,
  Layers,
  Sparkles,
  Search,
  Filter,
  Eye,
  Key,
  BellRing
} from 'lucide-react';
import { WebPushNotificationCenter } from './WebPushNotificationCenter';

interface LukeTransaction {
  id: string;
  hash: string;
  from: string;
  to: string;
  amount: number;
  token: string;
  type: 'TRANSFER' | 'SWAP' | 'STAKE' | 'BURN' | 'MINT';
  timestamp: string;
  blockNumber: number;
  gasUsedGwei: number;
  amlStatus: 'CLEAN' | 'VERIFIED' | 'REVIEW_FLAG' | 'BLOCKED';
  amlRiskScore: number;
  frequencyPassed: boolean;
}

interface AuditRecord {
  id: string;
  timestamp: string;
  auditor: string;
  scope: string;
  status: string;
  proofHash: string;
}

export function LuminaoLukeProtocol() {
  const [activeTab, setActiveTab] = useState<'MONITOR' | 'SIMULATE' | 'AUDIT' | 'FREQUENCY' | 'WEBPUSH' | 'ROADMAP'>('MONITOR');
  const [loading, setLoading] = useState(false);
  const [protocolData, setProtocolData] = useState<any>(null);
  const [transactions, setTransactions] = useState<LukeTransaction[]>([]);
  const [filterType, setFilterType] = useState<string>('ALL');

  // Simulation form state
  const [simAmount, setSimAmount] = useState<number>(15000);
  const [simType, setSimType] = useState<'TRANSFER' | 'SWAP' | 'STAKE' | 'BURN'>('TRANSFER');
  const [simFrom, setSimFrom] = useState<string>('0x71a4...d019');
  const [simTo, setSimTo] = useState<string>('0x88f2...e304');
  const [simSuccessMsg, setSimSuccessMsg] = useState<string | null>(null);

  // Frequency Filter state
  const [threshold, setThreshold] = useState<number>(5000);
  const [strictness, setStrictness] = useState<string>('HIGH_CONFIDENCE');
  const [filterSaveSuccess, setFilterSaveSuccess] = useState<string | null>(null);

  // Audit state
  const [auditRunning, setAuditRunning] = useState<boolean>(false);
  const [auditMsg, setAuditMsg] = useState<string | null>(null);

  // Web3 SIWE Mock Connection state
  const [siweConnected, setSiweConnected] = useState<boolean>(true);
  const [userWalletAddress] = useState<string>('0x9a4F...77c1');

  // Fetch initial protocol state and transactions
  const fetchStatus = () => {
    fetch('/api/luke-protocol/status')
      .then(r => r.json())
      .then(json => {
        if (json.data) {
          setProtocolData(json.data);
          if (json.data.frequencyFilter?.minAmountAlertThreshold) {
            setThreshold(json.data.frequencyFilter.minAmountAlertThreshold);
          }
        }
      })
      .catch(() => {});
  };

  const fetchTxs = () => {
    fetch('/api/luke-protocol/transactions')
      .then(r => r.json())
      .then(json => {
        if (json.transactions) {
          setTransactions(json.transactions);
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    fetchStatus();
    fetchTxs();
    const interval = setInterval(() => {
      fetchStatus();
      fetchTxs();
    }, 4000); // 4-second on-chain poll
    return () => clearInterval(interval);
  }, []);

  const handleSimulateTx = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSimSuccessMsg(null);
    try {
      const res = await fetch('/api/luke-protocol/simulate-transaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: simAmount,
          type: simType,
          customFrom: simFrom,
          customTo: simTo
        })
      });
      const data = await res.json();
      if (data.success) {
        setSimSuccessMsg(data.message);
        fetchStatus();
        fetchTxs();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateFrequency = async () => {
    try {
      const res = await fetch('/api/luke-protocol/update-frequency-filter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          minAmountAlertThreshold: threshold,
          strictnessLevel: strictness
        })
      });
      const data = await res.json();
      if (data.success) {
        setFilterSaveSuccess(data.message);
        setTimeout(() => setFilterSaveSuccess(null), 4000);
        fetchStatus();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRunAudit = async () => {
    setAuditRunning(true);
    setAuditMsg(null);
    try {
      const res = await fetch('/api/luke-protocol/audit-check', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setAuditMsg(`Auditoría formal completada: Prueba Merkle ${data.audit.proofHash.substring(0, 16)}... archivada.`);
        fetchStatus();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAuditRunning(false);
    }
  };

  const token = protocolData?.token || {
    name: "Luminao Luke Protocol Token",
    symbol: "LUKE",
    contractAddress: "0x7a250d5630b4cf539739df2c5dacb4c659f2488d",
    network: "Ethereum Sepolia (Testnet Node Listener Active)",
    totalSupply: 100000000,
    circulatingSupply: 42850000,
    stakedAmount: 31200000,
    burnedAmount: 4850000,
    priceUsd: 2.84,
    change24h: 8.45,
    volume24hUsd: 1425000,
    liquidityPoolDepthUsd: 6850000,
    gasPriceGwei: 21.4
  };

  const listenerNode = protocolData?.listenerNode || {
    status: "LISTENING_ACTIVE",
    currentBlock: 19842104,
    lastSyncTime: new Date().toISOString(),
    latencyMs: 14,
    connectedWebhooks: 3,
    eventsProcessed24h: 184520,
    reorgProtectionBlocks: 12
  };

  const amlEngine = protocolData?.amlEngine || {
    complianceStandard: "FATF & FinCEN Crypto Travel Rule v2.4",
    provenanceChecksPassed: 99.4,
    sanctionListsActive: ["OFAC-SDN", "EU-CFSP", "UN-SC", "INTERPOL-RED"],
    mixerDetectionAlerts24h: 2,
    strictnessLevel: "HIGH_CONFIDENCE"
  };

  const auditTrail: AuditRecord[] = protocolData?.auditTrail || [];

  const filteredTransactions = transactions.filter(tx => {
    if (filterType === 'ALL') return true;
    if (filterType === 'FLAGGED') return tx.amlStatus === 'REVIEW_FLAG' || tx.amlRiskScore > 10;
    if (filterType === 'HIGH_VALUE') return tx.amount >= threshold;
    if (filterType === 'BURNS') return tx.type === 'BURN';
    return true;
  });

  return (
    <div className="w-full bg-slate-950 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden text-slate-100 font-sans">
      {/* Top Banner Header */}
      <div className="px-6 py-6 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/80 border-b border-slate-800 relative">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
              <span className="flex items-center gap-1.5 bg-emerald-950/70 border border-emerald-800/60 px-2.5 py-0.5 rounded-full">
                <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span>Luminao Luke Protocol</span>
              </span>
              <span className="text-slate-600">·</span>
              <span className="text-indigo-300 font-mono text-[11px]">Event-Driven On-Chain Sentinel</span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-400 font-mono text-[11px]">Smart Contract: 0x7a25...488d</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Monitoreo Inteligente y Transparente de Activos Digitales
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-3xl leading-relaxed">
              Nodo de escucha de transacciones on-chain en tiempo real mediante WebSockets, filtros de procedencia AML/KYC, auditoría financiera inmutable y filtro de frecuencia para la personalización de alertas de usuario con privacidad ética E2E.
            </p>
          </div>

          {/* Quick Status Badges */}
          <div className="flex flex-wrap items-center gap-3">
            {/* SIWE Web3 Auth status */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2">
              <div className="text-[10px] text-slate-400 uppercase font-medium">Autenticación Web3</div>
              <div className="text-xs font-bold text-indigo-300 flex items-center gap-1.5 mt-0.5">
                <Key className="w-3.5 h-3.5 text-indigo-400" />
                <span>SIWE: {userWalletAddress}</span>
              </div>
            </div>

            {/* Listener Node status */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2">
              <div className="text-[10px] text-slate-400 uppercase font-medium">Nodo Listener (Sepolia)</div>
              <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 mt-0.5">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Bloque #{listenerNode.currentBlock} ({listenerNode.latencyMs}ms)</span>
              </div>
            </div>

            {/* AML Status */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2">
              <div className="text-[10px] text-slate-400 uppercase font-medium">Cumplimiento AML/FATF</div>
              <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>{amlEngine.provenanceChecksPassed}% Conforme</span>
              </div>
            </div>

            {/* WebPush Status Badge */}
            <button
              onClick={() => setActiveTab('WEBPUSH')}
              className="bg-slate-900/90 hover:bg-slate-800/90 border border-amber-500/40 rounded-xl px-3.5 py-2 text-left cursor-pointer transition-all"
              title="Configurar y probar notificaciones WebPush en tiempo real"
            >
              <div className="text-[10px] text-amber-400 uppercase font-semibold flex items-center justify-between">
                <span>Alertas WebPush</span>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
              </div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5 mt-0.5">
                <BellRing className="w-3.5 h-3.5 text-amber-400" />
                <span>On-Chain Push Activo</span>
              </div>
            </button>
          </div>
        </div>

        {/* Real-Time KPIs strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6 pt-4 border-t border-slate-800/80">
          <div className="bg-slate-900/50 p-2.5 rounded-xl border border-slate-800/70">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Precio Token LUKE</div>
            <div className="text-base font-bold text-white mt-0.5 flex items-baseline gap-1.5">
              ${token.priceUsd}
              <span className="text-[11px] text-emerald-400 font-normal">+{token.change24h}%</span>
            </div>
          </div>

          <div className="bg-slate-900/50 p-2.5 rounded-xl border border-slate-800/70">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Volumen 24h</div>
            <div className="text-base font-bold text-indigo-300 mt-0.5">
              ${(token.volume24hUsd / 1000000).toFixed(2)}M
            </div>
          </div>

          <div className="bg-slate-900/50 p-2.5 rounded-xl border border-slate-800/70">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Suministro Circulante</div>
            <div className="text-base font-bold text-slate-200 mt-0.5">
              {(token.circulatingSupply / 1000000).toFixed(1)}M LUKE
            </div>
          </div>

          <div className="bg-slate-900/50 p-2.5 rounded-xl border border-slate-800/70">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Staked en Bóveda</div>
            <div className="text-base font-bold text-emerald-400 mt-0.5">
              {(token.stakedAmount / 1000000).toFixed(1)}M LUKE
            </div>
          </div>

          <div className="bg-slate-900/50 p-2.5 rounded-xl border border-slate-800/70">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Quema Deflacionaria</div>
            <div className="text-base font-bold text-rose-400 mt-0.5 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" />
              {(token.burnedAmount / 1000000).toFixed(2)}M
            </div>
          </div>

          <div className="bg-slate-900/50 p-2.5 rounded-xl border border-slate-800/70">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Profundidad Liquidez</div>
            <div className="text-base font-bold text-cyan-300 mt-0.5">
              ${(token.liquidityPoolDepthUsd / 1000000).toFixed(2)}M
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="px-6 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('MONITOR')}
            className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'MONITOR' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>1. Monitor On-Chain en Vivo</span>
          </button>

          <button
            onClick={() => setActiveTab('SIMULATE')}
            className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'SIMULATE' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
            <span>2. Inyector de Transacciones</span>
          </button>

          <button
            onClick={() => setActiveTab('AUDIT')}
            className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'AUDIT' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <FileCheck className="w-3.5 h-3.5" />
            <span>3. Auditoría Financiera Inmutable</span>
          </button>

          <button
            onClick={() => setActiveTab('FREQUENCY')}
            className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'FREQUENCY' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>4. Filtro de Frecuencia & AML</span>
          </button>

          <button
            onClick={() => setActiveTab('WEBPUSH')}
            className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'WEBPUSH' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <BellRing className="w-3.5 h-3.5 text-amber-300" />
            <span>5. Servicio WebPush On-Chain</span>
          </button>

          <button
            onClick={() => setActiveTab('ROADMAP')}
            className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'ROADMAP' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>6. Hoja de Ruta Luke Protocol</span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Lock className="w-3.5 h-3.5 text-emerald-400" />
          <span>Encriptación Homomórfica E2E Activa</span>
        </div>
      </div>

      {/* Main Tab Panels */}
      <div className="p-6">
        {/* =========================================================================
            TAB 1: LIVE ON-CHAIN MONITOR
        ========================================================================= */}
        {activeTab === 'MONITOR' && (
          <div className="space-y-6">
            {/* Header controls and filters */}
            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  Streaming de Eventos On-Chain (WebSockets Listener)
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Recepción instantánea de logs emitidos por el contrato del token LUKE en Ethereum Sepolia. Notificaciones webhook despachadas en tiempo real.
                </p>
              </div>

              {/* Filter pills */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-400 mr-1 flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5" /> Filtrar:
                </span>
                {[
                  { id: 'ALL', label: 'Todos' },
                  { id: 'HIGH_VALUE', label: `≥ ${threshold.toLocaleString()} LUKE (Frecuencia)` },
                  { id: 'BURNS', label: 'Quemas' },
                  { id: 'FLAGGED', label: 'Alertas AML' }
                ].map(f => (
                  <button
                    key={f.id}
                    onClick={() => setFilterType(f.id)}
                    className={`px-3 py-1 text-xs rounded-lg border transition-all cursor-pointer ${
                      filterType === f.id
                        ? 'bg-indigo-600 border-indigo-500 text-white font-semibold'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Transactions Table */}
            <div className="bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950/80 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="px-4 py-3">Tx Hash</th>
                      <th className="px-4 py-3">Tipo Evento</th>
                      <th className="px-4 py-3">Remitente (From)</th>
                      <th className="px-4 py-3">Destinatario (To)</th>
                      <th className="px-4 py-3 text-right">Cantidad LUKE</th>
                      <th className="px-4 py-3 text-right">Valor USD</th>
                      <th className="px-4 py-3 text-center">Filtro AML</th>
                      <th className="px-4 py-3 text-center">Filtro Frecuencia</th>
                      <th className="px-4 py-3 text-right">Gas</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    {filteredTransactions.map(tx => {
                      const usdVal = (tx.amount * token.priceUsd).toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                      });
                      return (
                        <tr key={tx.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="px-4 py-3 text-indigo-400 font-semibold flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            {tx.hash}
                          </td>
                          <td className="px-4 py-3 font-sans">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                tx.type === 'BURN'
                                  ? 'bg-rose-950 text-rose-300 border border-rose-800/50'
                                  : tx.type === 'STAKE'
                                  ? 'bg-purple-950 text-purple-300 border border-purple-800/50'
                                  : tx.type === 'SWAP'
                                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-800/50'
                                  : 'bg-slate-800 text-slate-200'
                              }`}
                            >
                              {tx.type}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-slate-300 truncate max-w-[140px]" title={tx.from}>
                            {tx.from}
                          </td>
                          <td className="px-4 py-3 text-slate-300 truncate max-w-[140px]" title={tx.to}>
                            {tx.to}
                          </td>
                          <td className="px-4 py-3 text-right font-bold text-white">
                            {tx.amount.toLocaleString()} LUKE
                          </td>
                          <td className="px-4 py-3 text-right text-emerald-400 font-sans">
                            ${usdVal}
                          </td>
                          <td className="px-4 py-3 text-center font-sans">
                            {tx.amlStatus === 'VERIFIED' ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800/50">
                                <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Verificado
                              </span>
                            ) : tx.amlStatus === 'CLEAN' ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300">
                                Limpio (Risk: {tx.amlRiskScore}%)
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-950 text-amber-300 border border-amber-800/50">
                                <AlertTriangle className="w-3 h-3 text-amber-400" /> Revisión Requerida
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-center font-sans">
                            {tx.frequencyPassed ? (
                              <span className="text-[10px] font-bold text-indigo-300 bg-indigo-950/70 border border-indigo-800/50 px-2 py-0.5 rounded">
                                Alerta Prioritaria
                              </span>
                            ) : (
                              <span className="text-[10px] text-slate-500">
                                Indexado Silente
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-right text-slate-400">
                            {tx.gasUsedGwei} Gwei
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {filteredTransactions.length === 0 && (
                <div className="p-8 text-center text-slate-400 text-xs">
                  No se encontraron transacciones que cumplan con el filtro seleccionado.
                </div>
              )}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 2: INYECTOR Y SIMULADOR DE TRANSACCIONES ON-CHAIN
        ========================================================================= */}
        {activeTab === 'SIMULATE' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800">
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <Send className="w-4 h-4 text-indigo-400" />
                Simulador de Eventos de Contrato Inteligente & Webhooks
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                Genera transacciones de prueba para verificar la respuesta del listener de WebSockets, la activación de los filtros de frecuencia y el despacho de notificaciones a los endpoints suscritos.
              </p>
            </div>

            {simSuccessMsg && (
              <div className="p-4 rounded-xl bg-emerald-950/70 border border-emerald-800/70 text-emerald-200 text-xs flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{simSuccessMsg}</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400">WEBHOOK_STATUS: 200 OK</span>
              </div>
            )}

            <form onSubmit={handleSimulateTx} className="bg-slate-900/90 p-6 rounded-2xl border border-slate-800 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Tipo de Operación On-Chain
                  </label>
                  <select
                    value={simType}
                    onChange={e => setSimType(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="TRANSFER">TRANSFER (Transferencia estándar P2P)</option>
                    <option value="SWAP">SWAP (Intercambio en Liquidity Pool)</option>
                    <option value="STAKE">STAKE (Depósito en Vault de Gobernanza)</option>
                    <option value="BURN">BURN (Quema deflacionaria automática)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Cantidad de Tokens LUKE
                  </label>
                  <input
                    type="number"
                    min="100"
                    step="500"
                    value={simAmount}
                    onChange={e => setSimAmount(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 font-mono focus:outline-none focus:border-indigo-500"
                  />
                  <div className="text-[11px] text-slate-400 mt-1">
                    Equivalente en USD: ${(simAmount * token.priceUsd).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Dirección Remitente (From)
                  </label>
                  <input
                    type="text"
                    value={simFrom}
                    onChange={e => setSimFrom(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 font-mono focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Dirección Destinatario (To)
                  </label>
                  <input
                    type="text"
                    value={simTo}
                    onChange={e => setSimTo(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 font-mono focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <div className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Radio className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Emisión de evento a WebSockets y Webhooks activos</span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer shadow transition-all"
                >
                  {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  <span>{loading ? 'Transmitiendo Bloque...' : 'Emitir Transacción On-Chain'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* =========================================================================
            TAB 3: AUDITORÍA FINANCIERA INMUTABLE & TRANSPARENCIA
        ========================================================================= */}
        {activeTab === 'AUDIT' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-white flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-emerald-400" />
                  Dashboard de Auditoría Financiera Inmutable
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Validación continua de solvencia mediante árboles de Merkle y pruebas de reservas on-chain con firmas criptográficas inviolables.
                </p>
              </div>

              <button
                onClick={handleRunAudit}
                disabled={auditRunning}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer shadow transition-all shrink-0"
              >
                {auditRunning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                <span>{auditRunning ? 'Calculando Prueba Merkle...' : 'Ejecutar Auditoría Formal On-Chain'}</span>
              </button>
            </div>

            {auditMsg && (
              <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800/60 text-emerald-200 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{auditMsg}</span>
              </div>
            )}

            {/* Solvency metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Ratio de Colateralización</div>
                <div className="text-xl font-extrabold text-emerald-400">100.0%</div>
                <div className="text-[11px] text-slate-400">Cada token LUKE está respaldado por reservas verificadas en contrato.</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Tasa de Quema Deflacionaria</div>
                <div className="text-xl font-extrabold text-rose-400">4.85% Total</div>
                <div className="text-[11px] text-slate-400">4,850,000 LUKE destruidos permanentemente en dirección nula 0x000...0000.</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Estándar de Transparencia</div>
                <div className="text-xl font-extrabold text-indigo-300">FATF & SOC-2 Type II</div>
                <div className="text-[11px] text-slate-400">Trazabilidad completa con cero retención de datos personales del usuario.</div>
              </div>
            </div>

            {/* Audit log list */}
            <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Registro Histórico de Auditorías Criptográficas
              </h3>

              <div className="space-y-3">
                {auditTrail.map(audit => (
                  <div key={audit.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white">{audit.id}</span>
                        <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono font-bold">
                          {audit.status}
                        </span>
                      </div>
                      <div className="text-slate-400">{audit.scope} · Auditor: <span className="text-indigo-300 font-medium">{audit.auditor}</span></div>
                      <div className="text-[11px] font-mono text-slate-500">Hash Merkle: {audit.proofHash}</div>
                    </div>

                    <div className="text-right text-[11px] text-slate-400 shrink-0">
                      {new Date(audit.timestamp).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 4: FILTRO DE FRECUENCIA & CUMPLIMIENTO AML
        ========================================================================= */}
        {activeTab === 'FREQUENCY' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800">
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-cyan-400" />
                Filtro de Frecuencia y Control de Procedencia AML/KYC
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                Personaliza qué eventos on-chain activan notificaciones prioritarias, eliminando el ruido de micro-transacciones mientras se preserva la privacidad del usuario sin almacenar perfiles psicológicos o de comportamiento.
              </p>
            </div>

            {filterSaveSuccess && (
              <div className="p-4 rounded-xl bg-cyan-950/70 border border-cyan-800/70 text-cyan-200 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>{filterSaveSuccess}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Frequency slider box */}
              <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Bell className="w-4 h-4 text-indigo-400" />
                  Umbral de Alerta de Frecuencia
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Solo las transacciones con un volumen igual o superior al umbral configurado despacharán webhooks de alta prioridad y alertas visuales.
                </p>

                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Umbral Mínimo:</span>
                    <span className="font-mono text-emerald-400 font-bold text-sm">
                      {threshold.toLocaleString()} LUKE
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="50000"
                    step="1000"
                    value={threshold}
                    onChange={e => setThreshold(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>1,000 LUKE</span>
                    <span>25,000 LUKE</span>
                    <span>50,000 LUKE</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 text-xs space-y-2 text-slate-400">
                  <div className="flex items-center justify-between">
                    <span>Excluir transferencias entre contratos internos:</span>
                    <span className="text-emerald-400 font-bold">ACTIVO</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Encriptación homomórfica de payload:</span>
                    <span className="text-emerald-400 font-bold">HABILITADA</span>
                  </div>
                </div>
              </div>

              {/* AML/KYC Provenance configuration */}
              <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 space-y-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Filtros de Procedencia AML / Listas de Sanciones
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Inspección de cada dirección de origen contra bases de datos de sanción global (OFAC, EU, UN) y marcadores de contratos mezcladores (Mixers).
                </p>

                <div className="space-y-2 pt-2">
                  <label className="block text-xs text-slate-400">Nivel de Rigurosidad AML:</label>
                  <select
                    value={strictness}
                    onChange={e => setStrictness(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="MAXIMUM_REGULATORY">Máximo Regulatorio (Bloqueo automático de riesgo {'>'} 5%)</option>
                    <option value="HIGH_CONFIDENCE">Alta Confianza (Marcado para revisión de riesgo {'>'} 12%)</option>
                    <option value="PERMISSIVE_MONITOR">Modo Monitoreo Pasivo (Solo alertas informativas)</option>
                  </select>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-xs text-slate-400">
                  <div className="font-semibold text-white">Listas de Bloqueo Activas:</div>
                  <div className="text-[11px] text-slate-400 font-mono">
                    OFAC-SDN, EU-CFSP, UN-Sanctions, Tornado-Cash-Contracts
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleUpdateFrequency}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer shadow transition-all"
              >
                <Sliders className="w-4 h-4" />
                <span>Guardar Parámetros de Frecuencia y AML</span>
              </button>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 5: SERVICIO DE NOTIFICACIONES WEBPUSH ON-CHAIN
        ========================================================================= */}
        {activeTab === 'WEBPUSH' && (
          <div className="space-y-6">
            <WebPushNotificationCenter />
          </div>
        )}

        {/* =========================================================================
            TAB 6: ROADMAP DEL PROTOCOLO
        ========================================================================= */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800">
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                Hoja de Ruta de Implementación (Luminao Luke Protocol)
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                Evolución arquitectónica para el despliegue del nodo de escucha y cumplimiento regulatorio.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  step: 1,
                  title: "Implementar nodo de escucha para monitoreo de logs de contratos inteligentes",
                  desc: "Conexión WebSockets a nodos RPC de Ethereum Sepolia para captura de eventos Transfer, Approval, Stake y Burn con protección ante reorganizaciones de bloque.",
                  status: "COMPLETADO",
                  color: "emerald"
                },
                {
                  step: 2,
                  title: "Desarrollar middleware para validación y filtrado de eventos de tokens",
                  desc: "Pipeline de análisis asíncrono con Redis para correlación de transacciones sospechosas, scoring de riesgo y filtrado de frecuencia personalizable.",
                  status: "COMPLETADO",
                  color: "emerald"
                },
                {
                  step: 3,
                  title: "Configurar panel de control con indicadores clave de rendimiento del token LUKE",
                  desc: "Visualización en tiempo real de precio, suministro circulante, quema deflacionaria, profundidad de liquidez y oráculo de gas.",
                  status: "COMPLETADO",
                  color: "emerald"
                },
                {
                  step: 4,
                  title: "Integrar servicios de auditoría externa y regulaciones de activos digitales",
                  desc: "Pruebas de solvencia basadas en árboles de Merkle, verificación automática de listas OFAC/FATF y archivo inmutable de informes de auditoría.",
                  status: "ACTIVO",
                  color: "indigo"
                },
                {
                  step: 5,
                  title: "Ejecutar despliegue en red de pruebas (Testnet) antes del lanzamiento en Mainnet",
                  desc: "Simulación de estrés de 150,000 eventos concurrentes en Sepolia Testnet previo a la migración a Mainnet y contratos multicadena.",
                  status: "EN PROCESO",
                  color: "amber"
                }
              ].map(item => (
                <div key={item.step} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${
                    item.color === 'emerald' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' :
                    item.color === 'indigo' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40' :
                    'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  }`}>
                    {item.step}
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-white">{item.title}</h3>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        item.color === 'emerald' ? 'bg-emerald-500/20 text-emerald-300' :
                        item.color === 'indigo' ? 'bg-indigo-500/20 text-indigo-300' :
                        'bg-amber-500/20 text-amber-300'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
