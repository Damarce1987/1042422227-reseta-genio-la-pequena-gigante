import React, { useState, useEffect, useCallback } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Database,
  RefreshCw,
  Server,
  Sparkles,
  Wrench
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { safeJson, type ReynaxSystemAuditReport } from './types';

interface OptimizeResponse {
  success: boolean;
  optimizedAt: string;
  optimizationDigest: string;
  actions: {
    clearedCacheEntries: number;
    vaultBackupsVerified: number;
    vaultBackupsFailed: number;
    timescaleTrimmedTelemetry: number;
    timescaleCheckpointId: string;
    algorithmsRehashed: number;
    scanDurationMs: number;
    heapDeltaKb: number;
  };
  audit: ReynaxSystemAuditReport;
}

export const ReynaxMicroservicesAuditPanel: React.FC = React.memo(() => {
  const [audit, setAudit] = useState<ReynaxSystemAuditReport | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [optimizing, setOptimizing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [optResult, setOptResult] = useState<OptimizeResponse | null>(null);

  const loadAudit = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/reynax/system/audit');
      const data = await safeJson<{ success: boolean; audit: ReynaxSystemAuditReport }>(res);
      setAudit(data.audit);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Error auditando microservicios y base de datos.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAudit();
  }, [loadAudit]);

  const handleOptimize = async () => {
    setOptimizing(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/reynax/system/optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const data = await safeJson<OptimizeResponse>(res);
      setOptResult(data);
      setAudit(data.audit);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error ejecutando optimización.');
    } finally {
      setOptimizing(false);
    }
  };

  return (
    <div id="reynax-microservices-audit-panel" className="space-y-5">
      {errorMsg && (
        <div className="p-3 rounded-lg bg-rose-950/60 border border-rose-700/70 text-rose-200 text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span className="break-all">{errorMsg}</span>
        </div>
      )}

      {optResult && (
        <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-700/60 text-xs text-emerald-100 space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-semibold text-emerald-300">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Depuración y optimización completada sobre microservicios y bases de datos</span>
            </div>
            <span className="font-mono text-[11px] text-emerald-300/80">
              SHA-256 {optResult.optimizationDigest.slice(0, 14)}…
            </span>
          </div>
          <div className="text-[11px] font-mono tabular-nums text-emerald-200/90 flex flex-wrap gap-x-3 gap-y-1">
            <span>Caché depurada: {optResult.actions.clearedCacheEntries} entradas</span>
            <span aria-hidden="true">·</span>
            <span>Bóveda AES-256 verificada: {optResult.actions.vaultBackupsVerified} snapshots</span>
            <span aria-hidden="true">·</span>
            <span>Checkpoint WAL: {optResult.actions.timescaleCheckpointId}</span>
            <span aria-hidden="true">·</span>
            <span>
              Algoritmos re-verificados: {optResult.actions.algorithmsRehashed} ({optResult.actions.scanDurationMs}ms)
            </span>
          </div>
        </div>
      )}

      {/* Runtime & DB Top KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Estado Global de Auditoría</div>
          <div className="text-xl font-bold font-mono tabular-nums text-emerald-400">
            {loading || !audit ? 'Auditando…' : `${audit.scorePct}% Verificado`}
          </div>
          <div className="text-[11px] font-mono text-slate-400">
            {audit
              ? `${audit.microservices.filter((m) => m.status === 'PASS').length}/${audit.microservices.length} subsistemas nominales`
              : '—'}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Memoria Node & Event Loop</div>
          <div className="text-xl font-bold font-mono tabular-nums text-cyan-300">
            {audit ? `${audit.runtime.heapUsedMb} / ${audit.runtime.rssMb} MB` : '—'}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-slate-400">
            {audit
              ? `Lag loop ${audit.runtime.eventLoopLagMs} ms · ${audit.runtime.nodeVersion}`
              : '—'}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">Cloud Firestore Enterprise</div>
          <div className="text-xl font-bold font-mono tabular-nums text-white">
            {audit ? `${audit.databaseInventory.blueprintCollectionsCount} rutas · ${audit.databaseInventory.rulesLineCount} reglas` : '—'}
          </div>
          <div className="text-[11px] font-mono text-slate-400 truncate" title={audit?.databaseInventory.firestoreDatabaseId}>
            {audit ? audit.databaseInventory.firestoreDatabaseId : '—'}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
          <div className="text-xs text-slate-400">TimescaleDB WAL & Bus WS</div>
          <div className="text-xl font-bold font-mono tabular-nums text-amber-300">
            {audit ? `WAL #${audit.databaseInventory.timescaleWalSequence}` : '—'}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-slate-400">
            {audit
              ? `${audit.databaseInventory.timescaleAuditCount} registros · ${audit.runtime.wsConnectedClients} WS activos`
              : '—'}
          </div>
        </div>
      </div>

      {/* Action Header */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-semibold text-white">
              Auditoría en Vivo de Microservicios, Base de Datos y Depuración Reynax OS
            </h3>
          </div>
          <p className="text-xs text-slate-400">
            Verifica la integridad de Cloud Firestore, TimescaleDB WAL, bóveda AES-256-GCM y sesiones CSPRNG, y ejecuta depuración de memoria en un clic.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={loading || optimizing}
            onClick={() => void loadAudit()}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            <RefreshCw className={cn('w-3.5 h-3.5', loading && 'animate-spin')} />
            <span>Re-auditar Subsistemas</span>
          </button>

          <button
            id="reynax-system-optimize-btn"
            type="button"
            disabled={loading || optimizing}
            onClick={() => void handleOptimize()}
            className="px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            <Wrench className={cn('w-3.5 h-3.5', optimizing && 'animate-spin')} />
            <span>{optimizing ? 'Depurando y Optimizando…' : 'Depurar y Optimizar Todo'}</span>
          </button>
        </div>
      </div>

      {/* Microservices Audit Table / Grid */}
      {loading || !audit ? (
        <div className="space-y-2.5">
          <div className="h-20 rounded-xl bg-slate-900/60 border border-slate-800 animate-pulse" />
          <div className="h-20 rounded-xl bg-slate-900/60 border border-slate-800 animate-pulse" />
          <div className="h-20 rounded-xl bg-slate-900/60 border border-slate-800 animate-pulse" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {audit.microservices.map((ms) => {
            const isPass = ms.status === 'PASS' || ms.status === 'OPTIMIZED';
            return (
              <div
                key={ms.id}
                className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-[11px] font-mono text-slate-400">
                      {ms.layer} · {ms.latencyMs} ms
                    </div>
                    <h4 className="text-sm font-semibold text-white truncate" title={ms.name}>
                      {ms.name}
                    </h4>
                  </div>
                  <div
                    className={cn(
                      'inline-flex items-center gap-1 text-xs font-mono font-semibold shrink-0',
                      isPass ? 'text-emerald-400' : 'text-amber-400'
                    )}
                  >
                    {isPass ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5" />
                    )}
                    <span>{ms.status}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{ms.summary}</p>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80 text-xs font-mono tabular-nums">
                  {ms.metrics.map((metric) => (
                    <div key={metric.label} className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="text-slate-500">{metric.label}:</span>
                      <span className="text-cyan-300 font-semibold truncate">{metric.value}</span>
                    </div>
                  ))}
                </div>

                {ms.recommendations.length > 0 && (
                  <div className="pt-2 border-t border-slate-800/80 text-[11px] text-amber-300 flex items-start gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{ms.recommendations[0]}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Database Rules Summary Strip */}
      {audit && (
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <Database className="w-4 h-4 text-emerald-400" />
            <span>Verificación Estructural de Base de Datos & Reglas Zero-Trust</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-slate-300">
            <span>Proyecto: {audit.databaseInventory.firestoreProjectId}</span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span>
              Default-Deny Global:{' '}
              <strong className={audit.databaseInventory.rulesEnforcesDefaultDeny ? 'text-emerald-400' : 'text-rose-400'}>
                {audit.databaseInventory.rulesEnforcesDefaultDeny ? 'Verificado' : 'Ausente'}
              </strong>
            </span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span>
              Master Gate (get() padre):{' '}
              <strong className={audit.databaseInventory.rulesEnforcesMasterGate ? 'text-emerald-400' : 'text-rose-400'}>
                {audit.databaseInventory.rulesEnforcesMasterGate ? 'Verificado' : 'Ausente'}
              </strong>
            </span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span>
              Cache API:{' '}
              <strong className="text-cyan-300">
                {audit.runtime.recipeCacheSize}/{audit.runtime.recipeCacheCapacity}
              </strong>
            </span>
          </div>
        </div>
      )}
    </div>
  );
});

ReynaxMicroservicesAuditPanel.displayName = 'ReynaxMicroservicesAuditPanel';
