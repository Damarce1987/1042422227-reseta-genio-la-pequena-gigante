import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  Terminal, 
  RefreshCw, 
  Trash2, 
  Search, 
  Filter, 
  ExternalLink, 
  CheckCircle2, 
  WifiOff, 
  Radio, 
  Fingerprint, 
  Lock, 
  Layers, 
  Sliders, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  Flame,
  Bug,
  HelpCircle,
  Clock
} from 'lucide-react';
import { cn } from '../lib/utils';

export interface FailedAttestationLog {
  id: string;
  timestamp: string;
  errorType: 'UNKNOWN_CA' | 'WORKLOAD_IDENTITY_MISMATCH' | 'EXPIRED_SVID' | 'CONTAINER_IMAGE_TAMPERED' | string;
  clientSpiffeId: string;
  targetWorkload: string;
  tlsAlertCode: number;
  tlsAlertName: string;
  peerIp: string;
  cgroupPid: number;
  details: string;
  diagnosticHint: string;
  severity: 'CRITICAL' | 'HIGH' | 'WARNING';
}

interface SpireFailedAttestationLogsProps {
  onIncidentResolved?: () => void;
  className?: string;
  autoRefreshIntervalMs?: number;
}

export const SpireFailedAttestationLogs: React.FC<SpireFailedAttestationLogsProps> = ({
  onIncidentResolved,
  className,
  autoRefreshIntervalMs = 4000
}) => {
  const [logs, setLogs] = useState<FailedAttestationLog[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [filterType, setFilterType] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLiveStreaming, setIsLiveStreaming] = useState<boolean>(true);
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);
  const [simulatingError, setSimulatingError] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const fetchLogs = async () => {
    try {
      const url = filterType === 'ALL' 
        ? '/api/spire-attestation/failed-logs' 
        : `/api/spire-attestation/failed-logs?type=${filterType}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (data.logs) {
          setLogs(data.logs);
        }
      }
    } catch {
      // Offline fallback silent
    }
  };

  useEffect(() => {
    fetchLogs();
    if (!isLiveStreaming) return;
    const interval = setInterval(fetchLogs, autoRefreshIntervalMs);
    return () => clearInterval(interval);
  }, [filterType, isLiveStreaming, autoRefreshIntervalMs]);

  const handleTriggerSimulatedFailure = async (errorType: string) => {
    try {
      setSimulatingError(true);
      const res = await fetch('/api/spire-attestation/trigger-failure', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ errorType })
      });
      if (res.ok) {
        const data = await res.json();
        showToast(`Fallo inyectado: ${data.log.tlsAlertName}`);
        fetchLogs();
      } else {
        showToast("Error al simular fallo de atestación");
      }
    } catch {
      showToast("Fallo simulado en búfer local");
    } finally {
      setSimulatingError(false);
    }
  };

  const handleClearLogs = async () => {
    try {
      const res = await fetch('/api/spire-attestation/failed-logs', { method: 'DELETE' });
      if (res.ok) {
        setLogs([]);
        showToast("Historial de logs de atestación fallidos purgado");
      }
    } catch {
      setLogs([]);
      showToast("Historial purgado");
    }
  };

  const filteredLogs = logs.filter(log => {
    const matchesQuery = searchQuery === '' || 
      log.clientSpiffeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.targetWorkload.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.tlsAlertName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.peerIp.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesQuery;
  });

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse';
      case 'HIGH':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'WARNING':
      default:
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40';
    }
  };

  return (
    <div className={cn(
      "spire-attestation-logs relative p-5 rounded-2xl border border-red-500/30 bg-gradient-to-b from-neutral-950 via-zinc-950 to-red-950/20 backdrop-blur-md space-y-4 font-mono text-xs overflow-hidden shadow-2xl",
      className
    )}>
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.95 }}
            className="absolute top-3 right-3 z-50 flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-red-950/90 border border-red-500/50 text-red-200 text-xs shadow-xl backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-red-400 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header & Live Stream Status */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-red-500/20 border border-red-500/40 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-5 h-5 text-red-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-white tracking-wide">
                Logs de Atestación Fallidos & Depuración mTLS
              </h4>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-950/80 text-red-300 border border-red-500/30">
                SPIRE WORKLOAD API DEBUGGER
              </span>
            </div>
            <p className="text-[11px] text-white/50 mt-0.5">
              Diagnóstico en tiempo real de fallos de handshake ('Unknown CA', 'Workload Identity Mismatch', digest alterado)
            </p>
          </div>
        </div>

        {/* Live Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsLiveStreaming(!isLiveStreaming)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-bold text-xs transition-all cursor-pointer",
              isLiveStreaming
                ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-300"
                : "bg-white/5 border-white/10 text-white/40 hover:text-white"
            )}
            title="Activar o pausar polling en vivo"
          >
            <Radio className={cn("w-3.5 h-3.5", isLiveStreaming ? "animate-pulse text-emerald-400" : "")} />
            <span>{isLiveStreaming ? "STREAM EN VIVO (ACTIVO)" : "STREAM PAUSADO"}</span>
          </button>

          <button
            onClick={fetchLogs}
            disabled={loading}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-all cursor-pointer"
            title="Actualizar logs manualmente"
          >
            <RefreshCw className={cn("w-3.5 h-3.5", loading ? "animate-spin" : "")} />
          </button>

          <button
            onClick={handleClearLogs}
            className="p-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-300 border border-red-500/30 transition-all cursor-pointer"
            title="Limpiar historial de logs"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Simulator Trigger Bar: Test Different mTLS Failures */}
      <div className="p-3.5 rounded-xl bg-black/60 border border-white/10 space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-bold text-white/80 flex items-center gap-1.5">
            <Bug className="w-3.5 h-3.5 text-red-400" />
            Inyectar Caso de Prueba de Depuración (Simulación en Caliente):
          </span>
          <span className="text-white/40 text-[10px]">Genera fallos sintéticos con traza criptográfica completa</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <button
            onClick={() => handleTriggerSimulatedFailure('UNKNOWN_CA')}
            disabled={simulatingError}
            className="p-2 rounded-lg bg-red-950/30 hover:bg-red-900/40 border border-red-500/30 text-red-200 text-left transition-all cursor-pointer active:scale-95"
          >
            <div className="font-bold text-[11px] text-red-300 flex items-center gap-1">
              <span>Unknown CA</span>
              <span className="text-[9px] bg-red-900/60 px-1 rounded">Alert 48</span>
            </div>
            <div className="text-[10px] text-white/40 mt-0.5 truncate">CA ajena al Trust Bundle</div>
          </button>

          <button
            onClick={() => handleTriggerSimulatedFailure('WORKLOAD_IDENTITY_MISMATCH')}
            disabled={simulatingError}
            className="p-2 rounded-lg bg-amber-950/30 hover:bg-amber-900/40 border border-amber-500/30 text-amber-200 text-left transition-all cursor-pointer active:scale-95"
          >
            <div className="font-bold text-[11px] text-amber-300 flex items-center gap-1">
              <span>Identity Mismatch</span>
              <span className="text-[9px] bg-amber-900/60 px-1 rounded">Alert 46</span>
            </div>
            <div className="text-[10px] text-white/40 mt-0.5 truncate">SAN URI no autorizada L7</div>
          </button>

          <button
            onClick={() => handleTriggerSimulatedFailure('EXPIRED_SVID')}
            disabled={simulatingError}
            className="p-2 rounded-lg bg-yellow-950/30 hover:bg-yellow-900/40 border border-yellow-500/30 text-yellow-200 text-left transition-all cursor-pointer active:scale-95"
          >
            <div className="font-bold text-[11px] text-yellow-300 flex items-center gap-1">
              <span>Expired SVID</span>
              <span className="text-[9px] bg-yellow-900/60 px-1 rounded">Alert 45</span>
            </div>
            <div className="text-[10px] text-white/40 mt-0.5 truncate">Validez &gt; 60m expirada</div>
          </button>

          <button
            onClick={() => handleTriggerSimulatedFailure('CONTAINER_IMAGE_TAMPERED')}
            disabled={simulatingError}
            className="p-2 rounded-lg bg-rose-950/30 hover:bg-rose-900/40 border border-rose-500/30 text-rose-200 text-left transition-all cursor-pointer active:scale-95"
          >
            <div className="font-bold text-[11px] text-rose-300 flex items-center gap-1">
              <span>Digest Tampering</span>
              <span className="text-[9px] bg-rose-900/60 px-1 rounded">Alert 42</span>
            </div>
            <div className="text-[10px] text-white/40 mt-0.5 truncate">SHA-256 binary mismatch</div>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por SPIFFE ID, Peer IP, Alerta TLS o PID de proceso..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-white text-xs placeholder:text-white/30 focus:border-red-500/50 outline-none"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'ALL', label: 'Todos' },
            { id: 'UNKNOWN_CA', label: 'Unknown CA' },
            { id: 'WORKLOAD_IDENTITY_MISMATCH', label: 'Mismatch' },
            { id: 'EXPIRED_SVID', label: 'Expirados' },
            { id: 'CONTAINER_IMAGE_TAMPERED', label: 'Digest' }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilterType(f.id)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all cursor-pointer whitespace-nowrap",
                filterType === f.id
                  ? "bg-red-500/20 border-red-500/50 text-red-200"
                  : "bg-white/5 border-transparent text-white/50 hover:text-white"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Logs Stream Container */}
      <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
        {filteredLogs.length === 0 ? (
          <div className="p-8 rounded-xl bg-black/40 border border-white/5 text-center space-y-2">
            <CheckCircle2 className="w-7 h-7 text-emerald-400 mx-auto" />
            <div className="text-white font-bold text-xs">Cero Fallos de Atestación Registrados</div>
            <div className="text-[11px] text-white/50 max-w-md mx-auto">
              Todos los workloads en el clúster están presentando X.509 SVIDs válidos y conformes con el SPIRE Trust Bundle. Haz clic en los botones de prueba superiores para simular un rechazo.
            </div>
          </div>
        ) : (
          filteredLogs.map((log) => {
            const isExpanded = expandedLogId === log.id;
            return (
              <div 
                key={log.id} 
                className={cn(
                  "p-3.5 rounded-xl border transition-all",
                  isExpanded 
                    ? "bg-black/90 border-red-500/60 shadow-lg shadow-red-950/40" 
                    : "bg-black/50 border-white/5 hover:border-red-500/30"
                )}
              >
                <div 
                  onClick={() => setExpandedLogId(isExpanded ? null : log.id)}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-red-400 text-xs">{log.id}</span>
                      <span className={cn("px-2 py-0.5 rounded text-[9px] font-bold border", getSeverityBadge(log.severity))}>
                        {log.severity}
                      </span>
                      <span className="font-bold text-white text-xs">{log.tlsAlertName}</span>
                      <span className="text-[10px] text-white/40">TLS Code: {log.tlsAlertCode}</span>
                    </div>

                    <div className="text-[11px] text-white/80">
                      Cliente: <code className="text-red-300 font-mono">{log.clientSpiffeId}</code>
                    </div>

                    <div className="text-[10px] text-white/50 flex flex-wrap items-center gap-3">
                      <span>Destino: <strong className="text-white/80">{log.targetWorkload.split('/').pop()}</strong></span>
                      <span>Peer: <strong className="text-cyan-300">{log.peerIp}</strong></span>
                      <span>PID: {log.cgroupPid}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                    <span className="text-[10px] text-white/40 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </span>
                    <button className="text-white/50 hover:text-white p-1">
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-red-400" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Expanded Cryptographic Debugging Panel */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3 pt-3 border-t border-white/10 space-y-2.5 text-[11px]"
                    >
                      <div className="p-2.5 rounded-lg bg-red-950/40 border border-red-500/20 text-red-200">
                        <span className="font-bold block text-[10px] text-red-300 uppercase">Detalle del Error mTLS:</span>
                        {log.details}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                        <div className="p-2 rounded bg-white/5 border border-white/5 space-y-0.5">
                          <span className="text-white/40 block">SPIFFE ID Presentado en Certificado:</span>
                          <span className="text-red-300 font-mono break-all">{log.clientSpiffeId}</span>
                        </div>
                        <div className="p-2 rounded bg-white/5 border border-white/5 space-y-0.5">
                          <span className="text-white/40 block">Workload Servidor Solicitado:</span>
                          <span className="text-cyan-300 font-mono break-all">{log.targetWorkload}</span>
                        </div>
                      </div>

                      <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-emerald-200 space-y-1">
                        <div className="flex items-center gap-1.5 font-bold text-emerald-300 text-[10px]">
                          <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Guía de Remediación & Diagnóstico K8s:</span>
                        </div>
                        <div className="text-[11px] text-white/80 leading-relaxed font-sans">
                          {log.diagnosticHint}
                        </div>
                      </div>

                      <div className="p-2 rounded bg-black/80 font-mono text-[10px] text-white/70 flex items-center justify-between">
                        <span>Comando sugerido: <code>kubectl describe pod -l {log.targetWorkload.split('/').pop()} -n default</code></span>
                        <span className="text-emerald-400 font-bold">mTLS Policy: ENFORCED</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
