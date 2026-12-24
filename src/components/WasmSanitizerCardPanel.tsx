import React, { useState, useEffect, useCallback } from 'react';
import { ShieldCheck, Play, RefreshCw, AlertTriangle } from 'lucide-react';
import {
  isWasmSanitizerNative,
  sanitizeTextWithWasm,
  type WasmSanitizeResult
} from '../lib/wasmPayloadSanitizer';

interface WasmServerStats {
  engine: 'WEBASSEMBLY_NATIVE' | 'BYTE_FALLBACK';
  requestsScanned: number;
  totalBytesInspected: number;
  totalBytesNeutralized: number;
  threatsBlocked: number;
  recentEvents: Array<{
    at: string;
    method: string;
    path: string;
    bytesRemoved: number;
    rules: string[];
  }>;
}

export const WasmSanitizerCardPanel: React.FC = () => {
  const [sampleInput, setSampleInput] = useState<string>(
    'Consulta segura <script>alert(1)</script> javascript:void(0) onerror=steal()\u0000'
  );
  const [clientResult, setClientResult] = useState<WasmSanitizeResult | null>(null);
  const [serverResult, setServerResult] = useState<WasmSanitizeResult | null>(null);
  const [serverStats, setServerStats] = useState<WasmServerStats | null>(null);
  const [busy, setBusy] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadStats = useCallback(async () => {
    try {
      const res = await fetch('/api/security/wasm-sanitizer/stats');
      if (!res.ok) return;
      const data = await res.json();
      if (data?.stats) setServerStats(data.stats);
    } catch {
      // Non-fatal stats read failure
    }
  }, []);

  useEffect(() => {
    void loadStats();
  }, [loadStats]);

  const handleRunSanitizer = async () => {
    setBusy(true);
    setErrorMsg(null);
    const localRes = sanitizeTextWithWasm(sampleInput, { stripAngleBrackets: true });
    setClientResult(localRes);

    try {
      const res = await fetch('/api/security/wasm-sanitizer/inspect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ payload: sampleInput })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || `Error HTTP ${res.status}`);
      }
      setServerResult(data.result);
      if (data.stats) setServerStats(data.stats);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No se pudo verificar en el servidor.');
    } finally {
      setBusy(false);
    }
  };

  const nativeBrowserWasm = isWasmSanitizerNative();

  return (
    <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-white">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Middleware Wasm de saneamiento</span>
        </div>
        <button
          type="button"
          onClick={loadStats}
          aria-label="Actualizar métricas Wasm"
          className="p-1 text-white/50 hover:text-white transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-white/60">
        <span className={nativeBrowserWasm ? 'text-emerald-400' : 'text-amber-400'}>
          {nativeBrowserWasm ? 'Wasm nativo activo' : 'Fallback bytes'}
        </span>
        {serverStats && (
          <>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{serverStats.requestsScanned} req.</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{serverStats.totalBytesNeutralized} B filtrados</span>
          </>
        )}
      </div>

      <div className="space-y-2">
        <textarea
          value={sampleInput}
          onChange={(e) => setSampleInput(e.target.value)}
          rows={2}
          placeholder="Prueba un payload con etiquetas, scripts o bytes de control..."
          className="w-full px-3 py-2 text-[11px] font-mono bg-black/40 border border-white/15 rounded-xl text-white/90 placeholder:text-white/40 focus:outline-none focus:border-emerald-400"
        />
        <button
          type="button"
          onClick={handleRunSanitizer}
          disabled={busy}
          className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 rounded-xl transition-colors disabled:opacity-50"
        >
          <Play className="w-3.5 h-3.5" />
          {busy ? 'Saneando payload...' : 'Sanear payload con Wasm'}
        </button>
      </div>

      {errorMsg && (
        <div className="flex items-start gap-2 text-[11px] text-rose-300 bg-rose-950/30 border border-rose-500/30 rounded-lg p-2.5">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {clientResult && (
        <div className="p-3 bg-black/40 border border-white/10 rounded-xl space-y-1.5 text-[11px] font-mono">
          <div className="flex items-center justify-between text-white/60">
            <span>Salida saneada</span>
            <span className="tabular-nums text-emerald-400">
              -{clientResult.bytesRemoved} B · {clientResult.latencyUs} µs
            </span>
          </div>
          <div className="text-white/90 break-words">{clientResult.sanitized || '(vacío)'}</div>
          {clientResult.rulesTriggered.length > 0 && (
            <div className="text-[10px] text-amber-300/90">
              Reglas: {clientResult.rulesTriggered.join(', ')}
            </div>
          )}
          {serverResult && (
            <div className="pt-1 border-t border-white/10 text-[10px] text-white/50 tabular-nums">
              Servidor: {serverResult.engine} · {serverResult.sanitizedBytes} B finales
            </div>
          )}
        </div>
      )}
    </div>
  );
};
