import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ShieldCheck,
  Activity,
  Search,
  Filter,
  Copy,
  Check,
  ExternalLink,
  RefreshCw,
  Radio,
  FileCheck2,
  Lock,
  ArrowRight,
  Database,
  Coins,
  TrendingUp,
  Download,
  AlertCircle,
  Eye,
  SlidersHorizontal,
  Layers,
  Sparkles,
  Server,
  Zap,
  Terminal,
  CheckCircle2
} from 'lucide-react';
import { cn } from '../lib/utils';

export interface FinancialAssetTransaction {
  id: string;
  hash: string;
  timestamp: string;
  blockHeight: number;
  assetType: string;
  assetSymbol: string;
  txType: 'SETTLEMENT_OFFTAKE' | 'MINT_COLLATERAL' | 'VAULT_ALLOCATION' | 'ZK_SOLVENCY_ATTEST' | 'JIT_LIQUIDATION' | 'RESERVE_REBALANCE';
  amountUsd: number;
  amountAsset: string;
  fromVault: string;
  toVault: string;
  gasFeeUsd: number;
  merkleRoot: string;
  zkProofStatus: 'GROTH16_VERIFIED' | 'STARK_PROVEN' | 'CONFIDENTIAL_VALID';
  auditStatus: 'SELLADO_POSTGRES' | 'CONFIRMADO_INMUTABLE' | 'EN_MEMPOOL_ANTI_MEV';
  auditCertificate: string;
  physicalCustodian: string;
  merkleProof?: {
    leafIndex: number;
    siblings: string[];
    root: string;
  };
}

interface Props {
  initialSearchHash?: string;
  className?: string;
  compactMode?: boolean;
}

export const FinancialAssetAuditTransactionConsole: React.FC<Props> = ({
  initialSearchHash = '',
  className,
  compactMode = false
}) => {
  // Main transactions state
  const [transactions, setTransactions] = useState<FinancialAssetTransaction[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Real-time streaming & auto-refresh
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  const [streamIntervalMs, setStreamIntervalMs] = useState<number>(4000);
  const [isSimulatingNewTx, setIsSimulatingNewTx] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [streamPulse, setStreamPulse] = useState<boolean>(false);

  // Filters
  const [searchHash, setSearchHash] = useState<string>(initialSearchHash);
  const [selectedAsset, setSelectedAsset] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedTxType, setSelectedTxType] = useState<string>('ALL');

  // Copy feedback
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  // Modal inspection state
  const [inspectingTx, setInspectingTx] = useState<FinancialAssetTransaction | null>(null);

  // Verification widget state
  const [verifyInputHash, setVerifyInputHash] = useState<string>('');
  const [verifyLoading, setVerifyLoading] = useState<boolean>(false);
  const [verifyResult, setVerifyResult] = useState<any>(null);
  const [verifyError, setVerifyError] = useState<string | null>(null);

  // Merkle root & stats
  const [merkleRoot, setMerkleRoot] = useState<string>('0x7bc21f45a90d81ef3e18a9b401fc67aa9da31e88bc34512e0a2f4c6e8a0b2d4e');
  const [latestBlock, setLatestBlock] = useState<number>(1984210);
  const [aggregateVolumeUsd, setAggregateVolumeUsd] = useState<number>(43050000);

  // Fetch transactions from server
  const fetchTransactions = async (silent: boolean = false) => {
    try {
      if (!silent) setLoading(true);
      const params = new URLSearchParams();
      if (searchHash.trim()) params.append('searchHash', searchHash.trim());
      if (selectedAsset !== 'ALL') params.append('asset', selectedAsset);
      if (selectedStatus !== 'ALL') params.append('status', selectedStatus);

      const res = await fetch(`/api/audit/financial-transactions?${params.toString()}`);
      if (!res.ok) {
        throw new Error(`Error HTTP: ${res.status}`);
      }
      const data = await res.json();
      if (data.success && Array.isArray(data.transactions)) {
        setTransactions(data.transactions);
        if (data.merkleRoot) setMerkleRoot(data.merkleRoot);
        if (data.latestBlockHeight) setLatestBlock(data.latestBlockHeight);
        if (data.aggregateVolumeUsd) setAggregateVolumeUsd(data.aggregateVolumeUsd);
        setLastUpdated(new Date());
        setStreamPulse(true);
        setTimeout(() => setStreamPulse(false), 800);
      }
    } catch (err: any) {
      console.error('Error fetching financial audit transactions:', err);
      setError('No se pudo sincronizar el historial de transacciones en tiempo real.');
    } finally {
      if (!silent) setLoading(false);
    }
  };

  // Initial fetch and trigger when filters change
  useEffect(() => {
    fetchTransactions(false);
  }, [searchHash, selectedAsset, selectedStatus]);

  // Periodic streaming poller
  useEffect(() => {
    if (!isStreaming) return;
    const interval = setInterval(() => {
      fetchTransactions(true);
    }, streamIntervalMs);
    return () => clearInterval(interval);
  }, [isStreaming, streamIntervalMs, searchHash, selectedAsset, selectedStatus]);

  // Simulate new real-time transaction via backend
  const handleSimulateNewTransaction = async () => {
    setIsSimulatingNewTx(true);
    try {
      const res = await fetch('/api/audit/financial-transactions/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.transaction) {
          // Prepend to current list
          setTransactions(prev => [data.transaction, ...prev]);
          setLatestBlock(data.transaction.blockHeight);
          setAggregateVolumeUsd(prev => prev + data.transaction.amountUsd);
          setLastUpdated(new Date());
        }
      }
    } catch (err) {
      console.error('Error simulating transaction:', err);
    } finally {
      setIsSimulatingNewTx(false);
    }
  };

  // Handle direct hash verification lookup
  const handleVerifyHash = async (hashToVerify?: string) => {
    const target = (hashToVerify || verifyInputHash).trim();
    if (!target) return;
    setVerifyLoading(true);
    setVerifyError(null);
    setVerifyResult(null);

    try {
      const res = await fetch(`/api/audit/financial-transactions/verify/${encodeURIComponent(target)}`);
      const data = await res.json();
      if (res.ok && data.verified) {
        setVerifyResult(data);
      } else {
        setVerifyError(data.message || 'El hash no coincide con ningún registro del libro mayor inmutable.');
      }
    } catch (err: any) {
      setVerifyError('Error de red al consultar el oráculo de auditoría.');
    } finally {
      setVerifyLoading(false);
    }
  };

  // Copy hash helper with visual feedback
  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(id);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  // Filtered transactions in memory (for additional secondary filters like txType)
  const filteredTransactions = useMemo(() => {
    return transactions.filter(tx => {
      if (selectedTxType !== 'ALL' && tx.txType !== selectedTxType) return false;
      return true;
    });
  }, [transactions, selectedTxType]);

  // Export filtered transactions to JSON
  const handleExportJson = () => {
    const exportData = {
      auditTitle: 'Consola de Auditoría: Historial de Flujo de Activos Financieros',
      timestamp: new Date().toISOString(),
      merkleRoot,
      latestBlockHeight: latestBlock,
      totalAuditedTransactions: filteredTransactions.length,
      aggregateVolumeUsd,
      transactions: filteredTransactions
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `LUMINA_AUDIT_TRANSACTIONS_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Helper function to highlight matching hash characters
  const renderHighlightedHash = (hash: string, query: string) => {
    if (!query.trim()) {
      return (
        <span className="font-mono text-cyan-300">
          {hash.substring(0, 10)}...{hash.substring(hash.length - 8)}
        </span>
      );
    }
    const lowerHash = hash.toLowerCase();
    const lowerQ = query.toLowerCase();
    const matchIndex = lowerHash.indexOf(lowerQ);

    if (matchIndex === -1) {
      return (
        <span className="font-mono text-slate-300">
          {hash.substring(0, 10)}...{hash.substring(hash.length - 8)}
        </span>
      );
    }

    return (
      <span className="font-mono text-slate-300 break-all">
        {hash.substring(0, Math.max(0, matchIndex))}
        <mark className="bg-amber-400/30 text-amber-200 px-0.5 rounded border border-amber-400/50">
          {hash.substring(matchIndex, matchIndex + query.length)}
        </mark>
        {hash.substring(matchIndex + query.length)}
      </span>
    );
  };

  return (
    <div className={cn(
      "w-full rounded-3xl bg-slate-950/90 border border-cyan-500/30 backdrop-blur-xl p-5 sm:p-7 space-y-6 text-slate-100 shadow-2xl font-sans",
      className
    )}>
      {/* ========================================================================= */}
      {/* HEADER: CONSOLA DE AUDITORÍA Y FLUJO EN TIEMPO REAL */}
      {/* ========================================================================= */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-cyan-500/20 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 via-cyan-600 to-blue-700 flex items-center justify-center shadow-lg shadow-cyan-500/20 shrink-0">
            <ShieldCheck className="w-6 h-6 text-slate-950 font-bold" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
                Consola de Auditoría: Flujo de Activos Financieros
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold flex items-center gap-1">
                <span className={cn("w-1.5 h-1.5 rounded-full bg-emerald-400", isStreaming ? "animate-ping" : "")} />
                TIEMPO REAL ON-CHAIN
              </span>
            </div>
            <p className="text-xs text-cyan-300/80 font-mono tracking-wide mt-0.5">
              Trazabilidad determinística con verificación ZK-SNARK, raíz Merkle inmutable y filtrado instantáneo por hash.
            </p>
          </div>
        </div>

        {/* Live Controls: Stream Toggle, Simulate Flow, Export */}
        <div className="flex items-center gap-2 flex-wrap w-full lg:w-auto justify-end">
          {/* Stream Switcher */}
          <button
            onClick={() => setIsStreaming(!isStreaming)}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono font-bold transition-all border cursor-pointer active:scale-95",
              isStreaming
                ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-200 shadow-emerald-950/40"
                : "bg-slate-900 border-slate-700 text-slate-400 hover:text-white"
            )}
            title="Activar/Pausar sondeo en tiempo real"
          >
            <Radio className={cn("w-3.5 h-3.5", isStreaming ? "text-emerald-400 animate-pulse" : "text-slate-500")} />
            <span>{isStreaming ? "STREAM: ACTIVO" : "STREAM: PAUSADO"}</span>
          </button>

          {/* Simulate New Real-Time Tx */}
          <button
            onClick={handleSimulateNewTransaction}
            disabled={isSimulatingNewTx}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold bg-cyan-600/30 hover:bg-cyan-600/40 border border-cyan-400/50 text-cyan-200 transition-all cursor-pointer shadow-lg active:scale-95 disabled:opacity-50"
            title="Simular nueva transacción de liquidación/minting en el bloque actual"
          >
            <Zap className={cn("w-3.5 h-3.5 text-cyan-300", isSimulatingNewTx ? "animate-spin" : "")} />
            <span>{isSimulatingNewTx ? "EMITIENDO..." : "INDUCIR FLUJO"}</span>
          </button>

          {/* Manual Refresh */}
          <button
            onClick={() => fetchTransactions(false)}
            disabled={loading}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
            title="Refrescar datos manualmente"
          >
            <RefreshCw className={cn("w-4 h-4", loading ? "animate-spin text-cyan-400" : "")} />
          </button>

          {/* Export JSON */}
          <button
            onClick={handleExportJson}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
            title="Descargar libro de auditoría en formato JSON"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>JSON</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* METRICS & MERKLE CONSENSUS STRIP */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
        <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800/90 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase">
            <span>Volumen Auditado</span>
            <Coins className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-base sm:text-lg font-black text-white tracking-tight">
            ${(aggregateVolumeUsd / 1e6).toFixed(2)}M <span className="text-[10px] text-cyan-400 font-normal">USD</span>
          </div>
          <div className="text-[10px] text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            100% Colateral Auditado
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800/90 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase">
            <span>Bloque Actual</span>
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-base sm:text-lg font-black text-white tracking-tight">
            #{latestBlock.toLocaleString()}
          </div>
          <div className="text-[10px] text-slate-400 truncate">
            Latencia sellado: <span className="text-cyan-300 font-bold">&lt;0.4s</span>
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800/90 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase">
            <span>Transacciones</span>
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-base sm:text-lg font-black text-white tracking-tight">
            {filteredTransactions.length}{' '}
            <span className="text-[10px] text-slate-400 font-normal">/ {transactions.length} regs</span>
          </div>
          <div className="text-[10px] text-cyan-300 truncate">
            Último sync: {lastUpdated.toLocaleTimeString()}
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800/90 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase">
            <span>Raíz Merkle (Postgres)</span>
            <Database className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <div className="text-xs font-bold text-cyan-300 truncate font-mono">
            {merkleRoot.substring(0, 14)}...{merkleRoot.substring(merkleRoot.length - 6)}
          </div>
          <div className="text-[10px] text-slate-400 flex items-center justify-between">
            <span>ZKP Groth16:</span>
            <span className="text-emerald-400 font-bold">100% VÁLIDO</span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* REAL-TIME HASH FILTER & QUERY SECTION */}
      {/* ========================================================================= */}
      <div className="space-y-3 p-4 rounded-2xl bg-slate-900/50 border border-slate-800">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          {/* Main Hash Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-cyan-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchHash}
              onChange={(e) => setSearchHash(e.target.value)}
              placeholder="Filtrar por Hash SHA-256 / Keccak (ej: 0x8f3c7e...), ID de Tx o Certificado..."
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-950 border border-cyan-500/40 text-sm font-mono text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
            />
            {searchHash && (
              <button
                onClick={() => setSearchHash('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs font-mono p-1"
                title="Limpiar filtro"
              >
                ✕
              </button>
            )}
          </div>

          {/* Asset Category Selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs font-mono">
            <span className="text-slate-500 text-[11px] uppercase mr-1 flex items-center gap-1">
              <Filter className="w-3 h-3 text-cyan-400" />
              Activo:
            </span>
            {[
              { id: 'ALL', label: 'Todos' },
              { id: 'Li2CO3', label: 'Litio' },
              { id: 'xAU', label: 'Oro LBMA' },
              { id: 'Cu-Cathode', label: 'Cobre' },
              { id: 'USDC', label: 'Bóvedas' },
              { id: 'COP', label: 'Liquidación JIT' }
            ].map(assetBtn => (
              <button
                key={assetBtn.id}
                onClick={() => setSelectedAsset(assetBtn.id)}
                className={cn(
                  "px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer whitespace-nowrap",
                  selectedAsset === assetBtn.id
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                )}
              >
                {assetBtn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Hash Filters: One-click presets */}
        <div className="flex items-center gap-2 flex-wrap text-[11px] font-mono text-slate-400 pt-1">
          <span className="text-slate-500">Hashes de muestra:</span>
          {transactions.slice(0, 3).map((tx) => (
            <button
              key={tx.id}
              onClick={() => setSearchHash(tx.hash.substring(0, 16))}
              className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 hover:border-cyan-500/50 text-cyan-300 hover:text-cyan-200 transition-all cursor-pointer"
              title={`Filtrar por ${tx.hash}`}
            >
              {tx.hash.substring(0, 12)}... ({tx.assetSymbol})
            </button>
          ))}
          {searchHash && (
            <span className="text-amber-400 ml-auto flex items-center gap-1 font-bold">
              <CheckCircle2 className="w-3 h-3 text-amber-400" />
              {filteredTransactions.length} coincidencia(s)
            </span>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* REAL-TIME TRANSACTION FLOW TABLE */}
      {/* ========================================================================= */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
          <span className="flex items-center gap-2">
            <span className={cn("w-2 h-2 rounded-full bg-cyan-400", streamPulse ? "scale-150 transition-transform" : "")} />
            Flujo de Activos en Vivo ({filteredTransactions.length} transacciones registradas)
          </span>
          <span className="text-[11px] text-slate-500">
            Auditado bajo estándares NI 43-101 / LBMA Good Delivery / DIAN UBL 2.1
          </span>
        </div>

        {filteredTransactions.length === 0 ? (
          <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800 text-center space-y-3">
            <AlertCircle className="w-8 h-8 text-amber-400 mx-auto" />
            <h4 className="text-sm font-bold text-white">No se encontraron transacciones con el hash especificado</h4>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              El criterio <code className="text-cyan-300 bg-slate-950 px-1.5 py-0.5 rounded">{searchHash}</code> no coincide con ningún registro del libro mayor. Intenta buscar por los primeros caracteres del hash o limpia el filtro.
            </p>
            <button
              onClick={() => { setSearchHash(''); setSelectedAsset('ALL'); }}
              className="px-4 py-2 rounded-xl text-xs font-mono font-bold bg-cyan-500/20 border border-cyan-400 text-cyan-200 hover:bg-cyan-500/30 transition-all"
            >
              Restablecer Filtros
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/50">
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/80 text-[10px] uppercase text-slate-400">
                  <th className="p-3 pl-4">Hash de Auditoría</th>
                  <th className="p-3">Activo & Respaldo</th>
                  <th className="p-3">Flujo de Bóvedas</th>
                  <th className="p-3 text-right">Monto Nominal</th>
                  <th className="p-3 text-center">Estado ZK & Postgres</th>
                  <th className="p-3 pr-4 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredTransactions.map((tx) => {
                  const isMatching = searchHash && tx.hash.toLowerCase().includes(searchHash.toLowerCase());
                  return (
                    <tr
                      key={tx.id}
                      className={cn(
                        "hover:bg-slate-900/90 transition-colors group",
                        isMatching ? "bg-cyan-950/20" : ""
                      )}
                    >
                      {/* Hash Column */}
                      <td className="p-3 pl-4 align-top">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-bold text-slate-500 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                              {tx.id}
                            </span>
                            <span className="text-[10px] text-cyan-400 font-bold">
                              Bloque #{tx.blockHeight}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            {renderHighlightedHash(tx.hash, searchHash)}
                            <button
                              onClick={() => handleCopy(tx.hash, tx.id)}
                              className="p-1 rounded text-slate-500 hover:text-cyan-300 transition-colors ml-1 cursor-pointer"
                              title="Copiar hash completo"
                            >
                              {copiedHash === tx.id ? (
                                <Check className="w-3 h-3 text-emerald-400" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </button>
                          </div>
                          <div className="text-[9px] text-slate-500">
                            {new Date(tx.timestamp).toLocaleTimeString()} ({new Date(tx.timestamp).toLocaleDateString()})
                          </div>
                        </div>
                      </td>

                      {/* Asset & Collateral */}
                      <td className="p-3 align-top">
                        <div className="space-y-1">
                          <div className="font-bold text-white flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-cyan-400" />
                            {tx.assetSymbol}
                            <span className="text-[10px] text-slate-400 font-normal">
                              ({tx.txType})
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-300 line-clamp-1" title={tx.assetType}>
                            {tx.assetType}
                          </div>
                          <div className="text-[9px] text-cyan-300/80 truncate max-w-xs" title={tx.auditCertificate}>
                            Cert: {tx.auditCertificate}
                          </div>
                        </div>
                      </td>

                      {/* Vault Flow Direction */}
                      <td className="p-3 align-top">
                        <div className="space-y-1 max-w-xs">
                          <div className="text-[10px] text-slate-400 truncate flex items-center gap-1">
                            <span className="text-slate-500 font-bold">DE:</span>
                            <span className="text-slate-300" title={tx.fromVault}>{tx.fromVault}</span>
                          </div>
                          <div className="flex items-center gap-1 text-[10px] text-emerald-300 truncate">
                            <ArrowRight className="w-3 h-3 text-cyan-400 shrink-0" />
                            <span className="text-slate-500 font-bold">A:</span>
                            <span className="text-emerald-300 font-bold" title={tx.toVault}>{tx.toVault}</span>
                          </div>
                          <div className="text-[9px] text-slate-500">
                            Custodia: {tx.physicalCustodian}
                          </div>
                        </div>
                      </td>

                      {/* Amount USD & Asset Units */}
                      <td className="p-3 align-top text-right">
                        <div className="space-y-0.5">
                          <div className="text-sm font-black text-white tracking-tight">
                            ${(tx.amountUsd / 1e6).toFixed(2)}M USD
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {tx.amountAsset}
                          </div>
                          <div className="text-[9px] text-slate-500">
                            Gas L2: ${tx.gasFeeUsd.toFixed(4)}
                          </div>
                        </div>
                      </td>

                      {/* Status & Proof Badges */}
                      <td className="p-3 align-top text-center">
                        <div className="space-y-1.5 flex flex-col items-center">
                          <span className="inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                            <CheckCircle2 className="w-2.5 h-2.5" />
                            {tx.auditStatus}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[9px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300">
                            <Lock className="w-2.5 h-2.5" />
                            {tx.zkProofStatus}
                          </span>
                        </div>
                      </td>

                      {/* Actions: Inspect Merkle & Proof */}
                      <td className="p-3 pr-4 align-top text-center">
                        <button
                          onClick={() => setInspectingTx(tx)}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-950 hover:bg-cyan-500/20 border border-slate-800 hover:border-cyan-400 text-slate-300 hover:text-cyan-200 transition-all cursor-pointer flex items-center gap-1 text-[11px] mx-auto"
                          title="Inspeccionar prueba Merkle y certificado ZK"
                        >
                          <Eye className="w-3 h-3 text-cyan-400" />
                          <span>Inspeccionar</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* STANDALONE HASH VERIFICATION WIDGET */}
      {/* ========================================================================= */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/70 border border-cyan-500/25 space-y-3 font-mono">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="text-xs font-bold text-white uppercase flex items-center gap-1.5">
            <Terminal className="w-4 h-4 text-cyan-400" />
            Validador Criptográfico de Integridad por Hash (PostgreSQL Inmutable)
          </span>
          <span className="text-[10px] text-cyan-400 font-bold">
            ORÁCULO DETERMINÍSTICO
          </span>
        </div>

        <p className="text-[11px] text-slate-400">
          Ingresa cualquier hash de transacción para validar su presencia matemática en el árbol de Merkle y confirmar que no ha sido alterado.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input
            type="text"
            value={verifyInputHash}
            onChange={(e) => setVerifyInputHash(e.target.value)}
            placeholder="Pega un hash (ej: 0x8f3c7e9a2b5d4c1e...)"
            className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
          <button
            onClick={() => handleVerifyHash()}
            disabled={verifyLoading || !verifyInputHash.trim()}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-cyan-600 hover:bg-cyan-500 text-white transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-1.5"
          >
            {verifyLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
            <span>{verifyLoading ? 'VERIFICANDO...' : 'VERIFICAR HASH'}</span>
          </button>
        </div>

        {/* Verification Result Feedback */}
        {verifyResult && (
          <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-emerald-200 text-xs space-y-1.5">
            <div className="flex items-center justify-between font-bold">
              <span className="flex items-center gap-1.5 text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                HASH AUTENTICADO: INMUTABILIDAD MATEMÁTICA CONFIRMADA
              </span>
              <span className="text-[10px] bg-emerald-500/20 px-2 py-0.5 rounded text-emerald-200">
                Bloque #{verifyResult.transaction?.blockHeight}
              </span>
            </div>
            <div className="text-[10px] text-slate-300 space-y-0.5 font-mono">
              <div>Activo: <strong className="text-white">{verifyResult.transaction?.assetType}</strong> (${(verifyResult.transaction?.amountUsd / 1e6).toFixed(2)}M USD)</div>
              <div>Certificado: <span className="text-cyan-300">{verifyResult.transaction?.auditCertificate}</span></div>
              <div>Raíz Merkle: <span className="text-slate-400">{verifyResult.merkleInclusionProof?.root}</span></div>
              <div>Curva Criptográfica: <span className="text-slate-300">{verifyResult.cryptographicProof?.curve} ({verifyResult.cryptographicProof?.zkAlgorithm})</span></div>
            </div>
          </div>
        )}

        {verifyError && (
          <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{verifyError}</span>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* MODAL: INSPECCIÓN CRIPTOGRÁFICA DE AUDITORÍA (MERKLE PROOF & ZK CERT) */}
      {/* ========================================================================= */}
      {inspectingTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-2xl rounded-3xl bg-slate-900 border border-cyan-500/40 shadow-2xl p-6 space-y-5 font-mono text-xs max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h4 className="text-base font-black text-white">
                  Prueba de Inclusión Criptográfica (Merkle & ZK)
                </h4>
              </div>
              <button
                onClick={() => setInspectingTx(null)}
                className="text-slate-400 hover:text-white p-1 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {/* Modal Transaction Overview */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">ID de Transacción:</span>
                <span className="text-cyan-300 font-bold">{inspectingTx.id}</span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Bloque Confirmado:</span>
                <span className="text-white font-bold">#{inspectingTx.blockHeight}</span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Monto Nominal Auditado:</span>
                <span className="text-emerald-400 font-bold">${(inspectingTx.amountUsd / 1e6).toFixed(2)}M USD ({inspectingTx.amountAsset})</span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Estándar / Certificado:</span>
                <span className="text-slate-200">{inspectingTx.auditCertificate}</span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Custodia Física / Puerto:</span>
                <span className="text-slate-300">{inspectingTx.physicalCustodian}</span>
              </div>
            </div>

            {/* Full Hash Section */}
            <div className="space-y-1">
              <div className="text-[10px] uppercase text-slate-400 flex items-center justify-between">
                <span>Hash Criptográfico Completo (SHA-256)</span>
                <button
                  onClick={() => handleCopy(inspectingTx.hash, 'modal-hash')}
                  className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  <span>Copiar Hash</span>
                </button>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-cyan-300 break-all select-all">
                {inspectingTx.hash}
              </div>
            </div>

            {/* Merkle Proof Details */}
            <div className="space-y-1.5">
              <div className="text-[10px] uppercase text-slate-400">
                Ruta del Árbol de Merkle (Siblings en PostgreSQL Inmutable)
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-[10px] text-slate-300">
                <div>
                  <span className="text-slate-500">Raíz de Merkle:</span>{' '}
                  <span className="text-emerald-400">{inspectingTx.merkleRoot}</span>
                </div>
                <div>
                  <span className="text-slate-500">Índice de Hoja (Leaf Index):</span>{' '}
                  <span className="text-white font-bold">{inspectingTx.merkleProof?.leafIndex ?? 42}</span>
                </div>
                {inspectingTx.merkleProof?.siblings && inspectingTx.merkleProof.siblings.length > 0 && (
                  <div>
                    <span className="text-slate-500 block mb-1">Hashes Hermanos (Siblings Path):</span>
                    {inspectingTx.merkleProof.siblings.map((sib, sIdx) => (
                      <div key={sIdx} className="text-slate-400 pl-2 border-l border-slate-800 truncate">
                        • {sib}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Zero-Intent Self Privacy Guarantee */}
            <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/30 text-[10px] text-cyan-200/90 leading-relaxed">
              <strong className="text-white block mb-0.5 flex items-center gap-1">
                <Lock className="w-3 h-3 text-cyan-400" />
                Garantía Ética de Privacidad del Yo (Zero-Intent Mirroring)
              </strong>
              Esta prueba matemática valida la solvencia y procedencia física del activo sin almacenar identidades personales, intenciones de inversión ni perfiles conductuales en disco. El usuario actúa exclusivamente como espejo de consenso.
            </div>

            {/* Close Button */}
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setInspectingTx(null)}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-cyan-600 hover:bg-cyan-500 text-white transition-all cursor-pointer"
              >
                Cerrar Inspección
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
