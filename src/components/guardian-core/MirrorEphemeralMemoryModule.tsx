import React, { useState, useEffect } from 'react';
import { 
  EyeOff, 
  Trash2, 
  RefreshCw, 
  Clock, 
  HardDrive, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  ShieldCheck, 
  Lock, 
  AlertCircle,
  Database
} from 'lucide-react';
import { EphemeralMirrorLog } from '../../services/guardianCoreService';

const INITIAL_LOGS: EphemeralMirrorLog[] = [
  {
    id: 'EPH-MEM-9901',
    operation: 'Consulta de balance de bóveda y cálculo de ruta ZKP',
    inputByteSize: 512,
    executionMemoryAddress: '0x7ffd8a9010a0',
    ttlRemainingMs: 3400,
    maxTtlMs: 5000,
    status: 'IN_RAM',
    callerNode: 'edge-fly-iad'
  },
  {
    id: 'EPH-MEM-9902',
    operation: 'Atestación biométrica y token WebAuthn en memoria',
    inputByteSize: 1024,
    executionMemoryAddress: '0x7ffd8a9024f8',
    ttlRemainingMs: 1800,
    maxTtlMs: 4000,
    status: 'EXPIRING',
    callerNode: 'edge-fly-fra'
  },
  {
    id: 'EPH-MEM-9903',
    operation: 'Validación de firma de transferencia de activo digital',
    inputByteSize: 2048,
    executionMemoryAddress: '0x7ffd8a903bc0',
    ttlRemainingMs: 4600,
    maxTtlMs: 6000,
    status: 'IN_RAM',
    callerNode: 'edge-fly-bog'
  }
];

export const MirrorEphemeralMemoryModule: React.FC = () => {
  const [logs, setLogs] = useState<EphemeralMirrorLog[]>(INITIAL_LOGS);
  const [isPurging, setIsPurging] = useState<boolean>(false);
  const [purgedCount, setPurgedCount] = useState<number>(184);
  const [zeroFillActive, setZeroFillActive] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // TTL countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setLogs(prevLogs => {
        return prevLogs.map(item => {
          const nextTtl = Math.max(0, item.ttlRemainingMs - 200);
          if (nextTtl === 0 && item.status !== 'ZERO_PURGED') {
            return { ...item, ttlRemainingMs: 0, status: 'ZERO_PURGED' };
          }
          if (nextTtl < 1500 && item.status === 'IN_RAM') {
            return { ...item, ttlRemainingMs: nextTtl, status: 'EXPIRING' };
          }
          return { ...item, ttlRemainingMs: nextTtl };
        });
      });
    }, 200);

    return () => clearInterval(timer);
  }, []);

  const handleManualPurge = () => {
    setIsPurging(true);
    showNotification('🧹 Ejecutando memset_s(0x00) en todos los búferes volátiles de Rust Axum...');

    setTimeout(() => {
      setLogs(prev => prev.map(l => ({ ...l, ttlRemainingMs: 0, status: 'ZERO_PURGED' })));
      setPurgedCount(prev => prev + logs.filter(l => l.status !== 'ZERO_PURGED').length);
      setIsPurging(false);
      showNotification('✅ Privacidad del Yo: Memoria purgada a cero. Registro persistente en disco = 0 B.');
    }, 900);
  };

  const handleSpawnEphemeralQuery = () => {
    const newId = `EPH-MEM-${Math.floor(1000 + Math.random() * 9000)}`;
    const newLog: EphemeralMirrorLog = {
      id: newId,
      operation: 'Verificación de intención efímera vía canal seguro',
      inputByteSize: 768,
      executionMemoryAddress: '0x7ffd' + Array.from({ length: 8 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
      ttlRemainingMs: 4500,
      maxTtlMs: 4500,
      status: 'IN_RAM',
      callerNode: 'edge-fly-gru'
    };

    setLogs(prev => [newLog, ...prev.slice(0, 5)]);
    showNotification('🪞 Operación efímera iniciada en memoria volátil de Rust.');
  };

  return (
    <div id="mirror-ephemeral-memory-module" className="space-y-6">
      <div className="p-5 md:p-6 rounded-2xl bg-zinc-900/80 border border-teal-500/30 backdrop-blur-md">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-500/40">
              <EyeOff className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-teal-400">Paso 5 del Roadmap</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-teal-500/20 text-teal-300 font-mono border border-teal-500/30 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-teal-300" /> ZERO-TRACE ACTIVO
                </span>
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">Arquitectura Mirror: Procesamiento Efímero (Privacidad del Yo)</h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="spawn-ephemeral-query-btn"
              onClick={handleSpawnEphemeralQuery}
              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 text-xs font-mono transition-all cursor-pointer"
            >
              + Nueva Operación Efímera
            </button>
            <button
              id="purge-ephemeral-btn"
              onClick={handleManualPurge}
              disabled={isPurging}
              className="px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs font-mono font-medium flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              <Trash2 className={`w-3.5 h-3.5 ${isPurging ? 'animate-spin' : ''}`} />
              {isPurging ? 'Purgando RAM...' : 'Purgar Todo (memset_s)'}
            </button>
          </div>
        </div>

        {/* Conceptual Guarantee Cards */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
          <div className="p-4 rounded-xl bg-black/50 border border-white/10 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/20 shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="text-white font-bold block">Modelo Espejo (Acting as a Mirror)</span>
              <p className="text-white/60 text-[11px] mt-1">
                Los datos e intenciones de usuario se proyectan temporalmente en RAM volátil para cómputo inmediato y se desvanecen sin escribir en disco.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-black/50 border border-white/10 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <span className="text-white font-bold block">Persistencia en Turso LibSQL</span>
              <p className="text-emerald-400 font-bold text-[13px] mt-1">0 Bytes de Intención</p>
              <p className="text-white/50 text-[10px]">Solo se persisten atestaciones públicas de Passkey cifradas por TDE.</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-black/50 border border-white/10 flex items-start gap-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <span className="text-white font-bold block">Autodestrucción por TTL</span>
              <p className="text-cyan-300 font-bold text-[13px] mt-1">TTL Máximo: 5000 ms</p>
              <p className="text-white/50 text-[10px]">Cada registro de cómputo se sobrescribe con ceros binarios.</p>
            </div>
          </div>
        </div>

        {/* Active Volatile Memory Table */}
        <div className="mt-5">
          <div className="flex items-center justify-between pb-2 text-xs font-mono text-white/50">
            <span>Búferes en Memoria RAM Volátil de Axum</span>
            <span>Total Purgadas: <strong className="text-teal-300">{purgedCount}</strong></span>
          </div>

          <div className="space-y-2 font-mono text-xs">
            {logs.map((log) => {
              const ttlPercent = Math.min(100, Math.max(0, (log.ttlRemainingMs / log.maxTtlMs) * 100));
              return (
                <div 
                  key={log.id}
                  className="p-3.5 rounded-xl bg-black/40 border border-white/10 hover:border-teal-500/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{log.operation}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] ${
                        log.status === 'IN_RAM' 
                          ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30' 
                          : log.status === 'EXPIRING'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse'
                          : 'bg-zinc-800 text-white/40 border border-white/10 line-through'
                      }`}>
                        {log.status === 'ZERO_PURGED' ? 'PURGADO (0x00)' : log.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-white/40">
                      <span>ID: <strong className="text-white/70">{log.id}</strong></span>
                      <span>RAM: <code className="text-teal-300">{log.executionMemoryAddress}</code></span>
                      <span>Tamaño: {log.inputByteSize} B</span>
                      <span>Nodo Edge: {log.callerNode}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    {log.status !== 'ZERO_PURGED' ? (
                      <div className="w-32 space-y-1">
                        <div className="flex justify-between text-[10px] text-white/50">
                          <span>TTL</span>
                          <span className="text-teal-300">{(log.ttlRemainingMs / 1000).toFixed(1)}s</span>
                        </div>
                        <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-200 ${
                              ttlPercent < 30 ? 'bg-amber-400' : 'bg-teal-400'
                            }`}
                            style={{ width: `${ttlPercent}%` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <span className="text-[11px] text-white/40 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-zinc-500" /> Huella Borrada
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Zero-Trace Attestation Banner */}
        <div className="mt-5 p-3.5 rounded-xl bg-teal-950/20 border border-teal-500/30 text-xs font-mono text-teal-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
            <span>Garantía Luminax: La función de autodestrucción ejecuta zero-wipe de registros de intención sin retención forense.</span>
          </div>
          <span className="hidden sm:inline text-[11px] text-teal-400/70">RFC 8740 / Zero-Knowledge</span>
        </div>

        {toastMessage && (
          <div className="mt-3 p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-xs font-mono text-emerald-300 animate-fadeIn">
            {toastMessage}
          </div>
        )}
      </div>
    </div>
  );
};
