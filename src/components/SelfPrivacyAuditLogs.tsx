import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Clock, 
  Trash2, 
  FileCode2, 
  Lock, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  RefreshCw, 
  Download, 
  HardDrive, 
  EyeOff, 
  Sparkles,
  Zap
} from 'lucide-react';
import { cn } from '../lib/utils';

export interface AuditLogEntry {
  id: string;
  action: string;
  category: 'AUTH' | 'CRYPTO' | 'FREQUENCY_FILTER' | 'PRIVACY' | 'SECURITY';
  severity: 'INFO' | 'WARN' | 'CRITICAL';
  hash: string;
  timestamp: number; // Date.now()
}

const STORAGE_KEY = 'lumina_self_privacy_audit_logs_v1';
const TTL_24_HOURS_MS = 24 * 60 * 60 * 1000;

export const SelfPrivacyAuditLogs = () => {
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);
  const [filterSeverity, setFilterSeverity] = useState<'ALL' | 'INFO' | 'WARN' | 'CRITICAL'>('ALL');
  const [lastPurgedCount, setLastPurgedCount] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load and auto-purge logs older than 24h
  const loadAndPurgeLogs = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        setLogs([]);
        return;
      }
      const parsed: AuditLogEntry[] = JSON.parse(raw);
      const now = Date.now();
      const valid = parsed.filter(log => now - log.timestamp < TTL_24_HOURS_MS);
      const purgedCount = parsed.length - valid.length;
      if (purgedCount > 0) {
        setLastPurgedCount(prev => prev + purgedCount);
        showToast(`Se purgaron automáticamente ${purgedCount} logs con más de 24 horas.`);
      }
      setLogs(valid);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(valid));
    } catch (e) {
      console.error('Error loading audit logs:', e);
      setLogs([]);
    }
  };

  useEffect(() => {
    loadAndPurgeLogs();
    // Run auto-purge check every 30 seconds
    const interval = setInterval(loadAndPurgeLogs, 30000);
    return () => clearInterval(interval);
  }, []);

  const saveLogs = (newLogs: AuditLogEntry[]) => {
    setLogs(newLogs);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newLogs));
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Add a new log entry
  const addLog = (action: string, category: AuditLogEntry['category'], severity: AuditLogEntry['severity']) => {
    const newEntry: AuditLogEntry = {
      id: `log-${Math.random().toString(36).substring(2, 9)}`,
      action,
      category,
      severity,
      hash: Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
      timestamp: Date.now()
    };
    const updated = [newEntry, ...logs];
    saveLogs(updated);
    showToast(`Acción registrada localmente: "${action}"`);
  };

  const handleManualPurgeAll = () => {
    saveLogs([]);
    showToast('Bóveda de logs locales purgada completamente.');
  };

  const handleExportLogs = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(logs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `audit_manifest_privacidad_del_yo_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Manifest de auditoría exportado localmente.');
  };

  const filteredLogs = logs.filter(log => {
    if (filterSeverity === 'ALL') return true;
    return log.severity === filterSeverity;
  });

  const getTimeRemainingStr = (timestamp: number) => {
    const remainingMs = TTL_24_HOURS_MS - (Date.now() - timestamp);
    if (remainingMs <= 0) return 'Expirado';
    const hours = Math.floor(remainingMs / (1000 * 60 * 60));
    const mins = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${mins}m para borrado`;
  };

  return (
    <div className="p-6 rounded-3xl border border-emerald-500/20 bg-black/60 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-600 to-cyan-700 flex items-center justify-center shadow-lg shrink-0">
            <HardDrive className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Bóveda de Logs de Auditoría Local (Privacidad del Yo)
            </h3>
            <p className="text-xs text-emerald-400 font-mono">
              REGISTRO LOCAL EN DISPOSITIVO CON AUTO-BORRADO GARANTIZADO EN 24 HORAS
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportLogs}
            disabled={logs.length === 0}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs border border-white/10 bg-white/5 hover:bg-white/10 text-white/80 transition-all disabled:opacity-30"
          >
            <Download className="w-3.5 h-3.5 text-emerald-400" />
            EXPORTAR MANIFEST
          </button>
          <button
            onClick={handleManualPurgeAll}
            disabled={logs.length === 0}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs border border-rose-500/40 bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 transition-all disabled:opacity-30"
          >
            <Trash2 className="w-3.5 h-3.5" />
            PURGAR TODO
          </button>
        </div>
      </div>

      {/* Principle Banner */}
      <div className="p-3 bg-emerald-950/30 rounded-xl border border-emerald-500/20 flex items-start gap-3 text-xs text-emerald-200/90 font-mono">
        <EyeOff className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong>Garantía de Privacidad del Yo:</strong> Ningún log es transmitido a servidores remotos ni nubes externas. Todos los registros residen únicamente en el almacenamiento local y se purgan irreversiblemente tras cumplirse 24 horas.
        </div>
      </div>

      {/* Simulator Actions */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-3">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2 font-mono">
          <Zap className="w-4 h-4 text-emerald-400" />
          Simular Acciones Críticas del Usuario
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => addLog('Generación de Prueba Zero-Knowledge (ZKP) para Credencial W3C', 'CRYPTO', 'INFO')}
            className="px-2.5 py-1.5 bg-white/5 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-500/40 rounded-lg text-xs font-mono text-white/80 transition-all"
          >
            + ZKP Proof W3C
          </button>
          <button
            onClick={() => addLog('Actualización de Filtro de Frecuencia y Exposición de Datos', 'FREQUENCY_FILTER', 'INFO')}
            className="px-2.5 py-1.5 bg-white/5 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-500/40 rounded-lg text-xs font-mono text-white/80 transition-all"
          >
            + Ajuste Filtro
          </button>
          <button
            onClick={() => addLog('Rotación de Claves Criptográficas Off-Chain', 'SECURITY', 'WARN')}
            className="px-2.5 py-1.5 bg-white/5 hover:bg-amber-500/20 border border-white/10 hover:border-amber-500/40 rounded-lg text-xs font-mono text-white/80 transition-all"
          >
            + Rotar Claves
          </button>
          <button
            onClick={() => addLog('Exportación Cifrada de Bóveda de Evidencias Legales', 'PRIVACY', 'CRITICAL')}
            className="px-2.5 py-1.5 bg-white/5 hover:bg-rose-500/20 border border-white/10 hover:border-rose-500/40 rounded-lg text-xs font-mono text-white/80 transition-all"
          >
            + Exportar Evidencias
          </button>
          <button
            onClick={() => addLog('Purga de Memoria Volátil de Ecos de Pensamiento', 'PRIVACY', 'INFO')}
            className="px-2.5 py-1.5 bg-white/5 hover:bg-emerald-500/20 border border-white/10 hover:border-emerald-500/40 rounded-lg text-xs font-mono text-white/80 transition-all"
          >
            + Purgar Memoria
          </button>
        </div>
      </div>

      {/* Filter and Stats */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
        <div className="flex items-center gap-2 text-xs font-mono text-white/70">
          <Clock className="w-4 h-4 text-emerald-400" />
          <span>Registros Activos: <strong className="text-emerald-300">{logs.length}</strong></span>
          <span className="text-white/20">|</span>
          <span>Purgados Automáticamente: <strong className="text-emerald-400">{lastPurgedCount}</strong></span>
        </div>

        <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/10 text-xs font-mono">
          {(['ALL', 'INFO', 'WARN', 'CRITICAL'] as const).map(sev => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={cn(
                "px-2.5 py-1 rounded transition-all uppercase text-[10px]",
                filterSeverity === sev ? "bg-emerald-500 text-black font-bold" : "text-white/50 hover:text-white"
              )}
            >
              {sev === 'ALL' ? 'Todos' : sev}
            </button>
          ))}
        </div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="text-xs font-mono text-emerald-300 bg-emerald-950/60 p-2.5 rounded-xl border border-emerald-500/40 flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Logs Table / List */}
      <div className="bg-black/30 rounded-xl border border-white/10 overflow-hidden font-mono text-xs">
        {filteredLogs.length === 0 ? (
          <div className="p-8 text-center text-white/30 space-y-2">
            <FileCode2 className="w-8 h-8 mx-auto text-white/20" />
            <p>No hay registros de auditoría almacenados localmente.</p>
            <p className="text-[10px] text-white/20">Utilice los botones superiores para registrar acciones críticas.</p>
          </div>
        ) : (
          <div className="divide-y divide-white/5 max-h-72 overflow-y-auto">
            {filteredLogs.map(log => (
              <div key={log.id} className="p-3 hover:bg-white/5 transition-colors flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "px-1.5 py-0.5 rounded text-[9px] font-bold uppercase",
                      log.severity === 'CRITICAL' ? "bg-rose-500/20 text-rose-300 border border-rose-500/40" :
                      log.severity === 'WARN' ? "bg-amber-500/20 text-amber-300 border border-amber-500/40" :
                      "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    )}>
                      {log.severity}
                    </span>
                    <span className="text-white/40 text-[10px] uppercase">[{log.category}]</span>
                    <span className="text-white font-semibold">{log.action}</span>
                  </div>
                  <div className="text-[10px] text-white/40 flex items-center gap-3">
                    <span>Hash: {log.hash}...</span>
                    <span>Registrado: {new Date(log.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>

                <div className="text-[10px] text-emerald-400/80 bg-emerald-950/30 px-2 py-1 rounded border border-emerald-500/20 shrink-0 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-emerald-400" />
                  <span>{getTimeRemainingStr(log.timestamp)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer info */}
      <div className="text-[10px] text-white/40 font-mono text-center pt-1">
        Cumplimiento estricto con la ontología de Privacidad del Yo • Auto-purgado TTL 24H • Cero Exposición Externa
      </div>
    </div>
  );
};
