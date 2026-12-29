import React, { useState, useEffect, useCallback } from 'react';
import {
  Network,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  RefreshCw,
  Copy,
  Check,
  Search,
  Server,
  FileCode2,
  Compass,
  EyeOff
} from 'lucide-react';
import { cn } from '../lib/utils';

interface HostIntegrityReport {
  rawHost: string;
  hostname: string;
  port: number | null;
  status: 'LOOPBACK_VALIDO' | 'ERROR_ESCRITURA_TYPOSQUATTING' | 'HOST_EXTERNO' | 'HOST_INVALIDO';
  severity: 'OK' | 'ALTA' | 'MEDIA';
  distanceToLocalhost: number;
  suggestion: string;
  explanation: string;
  dnsResolution: {
    attempted: boolean;
    resolvedToLoopback: boolean | null;
    maskedAddresses: string[];
    error: string | null;
  };
}

interface ParsedHeaderEntry {
  name: string;
  normalizedName: string;
  value: string;
  redacted: boolean;
  category: 'HOST_ROUTING' | 'PRIVACY_SENSITIVE' | 'CLIENT_FINGERPRINT' | 'SECURITY_FETCH' | 'OTHER';
}

interface HeaderAnalysisReport {
  mirrorMode: 'ZERO_RETENTION_EPHEMERAL';
  persistedToDiskOrDb: false;
  structuralDigestSha256: string;
  requestLine: string | null;
  method: string | null;
  path: string | null;
  httpVersion: string | null;
  totalHeadersParsed: number;
  redactedHeadersCount: number;
  redactedBytesTotal: number;
  inlineIpsRedacted: number;
  hostReport: HostIntegrityReport | null;
  externalRefererDetected: boolean;
  headers: ParsedHeaderEntry[];
  analyzedAt: string;
}

interface PortProbeResult {
  bindTarget: string;
  checkedAt: string;
  ports: Array<{
    host: string;
    port: number;
    service: string;
    status: 'LISTENING' | 'CLOSED' | 'TIMEOUT';
    latencyMs: number;
  }>;
}

interface StackConfigBundle {
  stackNote: string;
  dockerCompose: string;
  nginxConf: string;
  diagnosticCommands: string;
}

const SAMPLE_TYPO_HEADERS = `GET / HTTP/1.1
Host: locallhost.com
Connection: keep-alive
Accept-Language: es-419,es;q=0.9,en;q=0.7
Referer: https://www.bing.com/
Cookie: demo_session=redacted-automatically-in-memory
X-HTTPS: 1`;

export const LuminaxLocalhostDiagnostic: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'MIRROR' | 'DNS' | 'PORTS' | 'DOCKER' | 'ROADMAP'>('MIRROR');

  // 1. Ephemeral HTTP Header Mirror
  const [rawHeadersInput, setRawHeadersInput] = useState<string>('');
  const [headerReport, setHeaderReport] = useState<HeaderAnalysisReport | null>(null);
  const [headerLoading, setHeaderLoading] = useState<boolean>(false);
  const [headerErr, setHeaderErr] = useState<string | null>(null);

  // 2. Host Typo & DNS Checker
  const [hostInput, setHostInput] = useState<string>('locallhost.com');
  const [hostReport, setHostReport] = useState<HostIntegrityReport | null>(null);
  const [hostLoading, setHostLoading] = useState<boolean>(false);
  const [hostErr, setHostErr] = useState<string | null>(null);

  // 3. Loopback Port Mapper
  const [portsResult, setPortsResult] = useState<PortProbeResult | null>(null);
  const [portsLoading, setPortsLoading] = useState<boolean>(false);
  const [portsErr, setPortsErr] = useState<string | null>(null);

  // 4. Local Docker + Nginx + Redis Templates
  const [stackBundle, setStackBundle] = useState<StackConfigBundle | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const runMirrorSelf = useCallback(async () => {
    setHeaderLoading(true);
    setHeaderErr(null);
    try {
      const res = await fetch('/api/localhost-diag/mirror-self');
      const data = await res.json();
      if (!res.ok || !data?.report) throw new Error(data?.error || 'Error analizando cabeceras actuales.');
      setHeaderReport(data.report as HeaderAnalysisReport);
    } catch (err) {
      setHeaderErr(err instanceof Error ? err.message : 'Error al consultar espejo local.');
    } finally {
      setHeaderLoading(false);
    }
  }, []);

  const runAnalyzeRawHeaders = async (e?: React.FormEvent, overrideText?: string) => {
    if (e) e.preventDefault();
    const rawHeaders = overrideText ?? rawHeadersInput;
    if (overrideText !== undefined) setRawHeadersInput(overrideText);
    setHeaderLoading(true);
    setHeaderErr(null);
    try {
      const res = await fetch('/api/localhost-diag/analyze-headers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawHeaders })
      });
      const data = await res.json();
      if (!res.ok || !data?.report) throw new Error(data?.error || 'Error normalizando cabeceras HTTP.');
      setHeaderReport(data.report as HeaderAnalysisReport);
      // Immediately clear raw pasted text after analysis so cookies never linger in UI state
      setRawHeadersInput('');
    } catch (err) {
      setHeaderErr(err instanceof Error ? err.message : 'No fue posible analizar las cabeceras.');
    } finally {
      setHeaderLoading(false);
    }
  };

  const runHostCheck = useCallback(async (overrideHost?: string) => {
    const target = (overrideHost ?? hostInput).trim();
    if (overrideHost !== undefined) setHostInput(overrideHost);
    if (!target) {
      setHostErr('Ingresa un nombre de host para verificar.');
      return;
    }
    setHostLoading(true);
    setHostErr(null);
    try {
      const res = await fetch('/api/localhost-diag/check-host', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ host: target })
      });
      const data = await res.json();
      if (!res.ok || !data?.report) throw new Error(data?.error || 'Error verificando host.');
      setHostReport(data.report as HostIntegrityReport);
    } catch (err) {
      setHostErr(err instanceof Error ? err.message : 'Error consultando resolución DNS.');
    } finally {
      setHostLoading(false);
    }
  }, [hostInput]);

  const runPortsProbe = useCallback(async () => {
    setPortsLoading(true);
    setPortsErr(null);
    try {
      const res = await fetch('/api/localhost-diag/ports');
      const data = await res.json();
      if (!res.ok || !data?.result) throw new Error(data?.error || 'Error verificando puertos locales.');
      setPortsResult(data.result as PortProbeResult);
    } catch (err) {
      setPortsErr(err instanceof Error ? err.message : 'No se pudo consultar loopback local.');
    } finally {
      setPortsLoading(false);
    }
  }, []);

  const loadStackBundle = useCallback(async () => {
    try {
      const res = await fetch('/api/localhost-diag/stack-configs');
      const data = await res.json();
      if (res.ok && data?.bundle) setStackBundle(data.bundle as StackConfigBundle);
    } catch {
      // ignore non-fatal read error
    }
  }, []);

  useEffect(() => {
    void runPortsProbe();
    void loadStackBundle();
  }, [runPortsProbe, loadStackBundle]);

  const handleClearMemory = () => {
    setRawHeadersInput('');
    setHeaderReport(null);
    setHeaderErr(null);
    setHostReport(null);
    setHostErr(null);
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  const listeningCount = portsResult?.ports.filter(p => p.status === 'LISTENING').length ?? 0;

  return (
    <div
      id="luminax-localhost-diagnostic"
      className="w-full rounded-2xl p-5 sm:p-6 bg-zinc-950 border border-white/10 font-mono text-zinc-100 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-white/10">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
            <EyeOff className="w-4 h-4 shrink-0" />
            <span>Privacidad ética · Cero persistencia (solo memoria volátil)</span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            Luminax Localhost Diagnostic Engine
          </h3>
          <p className="text-xs text-zinc-400 max-w-3xl leading-relaxed">
            Inspecciona encabezados HTTP redactando cookies, tokens e IPs externas al instante, detecta errores de escritura como <span className="text-amber-300">locallhost.com</span> frente a <span className="text-emerald-300">localhost:3000</span> y mapea los puertos de desarrollo locales en <span className="text-zinc-200">127.0.0.1</span> sin guardar historial.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          <div className="px-3 py-2 border border-white/10 rounded-lg bg-zinc-900/60 text-right">
            <div className="text-[10px] text-zinc-500 uppercase">Puertos activos</div>
            <div className="text-sm font-bold text-emerald-400 tabular-nums">
              {portsResult ? `${listeningCount} / ${portsResult.ports.length}` : '—'}
            </div>
          </div>
          <button
            type="button"
            onClick={handleClearMemory}
            className="px-3 py-2 rounded-lg border border-white/15 hover:bg-white/5 text-xs text-zinc-300 flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Limpiar RAM</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'MIRROR', label: 'Espejo de Cabeceras HTTP', icon: ShieldCheck },
            { id: 'DNS', label: 'Validador Host & DNS', icon: Search },
            { id: 'PORTS', label: 'Puertos 3000 · 8080 · 1947', icon: Server },
            { id: 'DOCKER', label: 'Docker · Nginx · Redis', icon: FileCode2 },
            { id: 'ROADMAP', label: 'Roadmap 5 Pasos', icon: Compass }
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer flex items-center gap-1.5',
                  active
                    ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                    : 'bg-transparent text-zinc-400 border-white/10 hover:text-white'
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
        <span className="text-[10px] text-zinc-500 uppercase">
          Ningún dato se guarda en Firestore ni disco
        </span>
      </div>

      {/* ================================================================= */}
      {/* TAB 1: HTTP HEADER MIRROR (ZERO RETENTION)                        */}
      {/* ================================================================= */}
      {activeTab === 'MIRROR' && (
        <div className="space-y-4">
          <form onSubmit={runAnalyzeRawHeaders} className="rounded-xl border border-white/10 bg-zinc-900/40 p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-xs font-bold text-white uppercase">
                  Parser HTTP efímero con filtro de privacidad ética
                </h4>
                <p className="text-[11px] text-zinc-400">
                  Las cabeceras <span className="text-zinc-200">Cookie</span>, <span className="text-zinc-200">Authorization</span> e IPs externas se descartan y enmascaran al instante; el texto pegado se borra del campo tras analizar.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={runMirrorSelf}
                  disabled={headerLoading}
                  className="px-3 py-1.5 rounded-lg border border-emerald-500/35 hover:bg-emerald-500/10 text-emerald-300 text-[11px] font-semibold cursor-pointer disabled:opacity-50"
                >
                  Analizar mis encabezados actuales
                </button>
                <button
                  type="button"
                  onClick={() => runAnalyzeRawHeaders(undefined, SAMPLE_TYPO_HEADERS)}
                  disabled={headerLoading}
                  className="px-3 py-1.5 rounded-lg border border-white/15 hover:bg-white/5 text-zinc-300 text-[11px] cursor-pointer disabled:opacity-50"
                >
                  Probar caso locallhost.com
                </button>
              </div>
            </div>

            <textarea
              rows={5}
              value={rawHeadersInput}
              onChange={e => setRawHeadersInput(e.target.value)}
              placeholder="Pega un bloque GET / HTTP/1.1 + cabeceras para inspeccionar su estructura sin persistir datos sensibles..."
              className="w-full px-3 py-2 rounded-lg bg-black border border-white/15 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-zinc-300"
            />
            <button
              type="submit"
              disabled={headerLoading || !rawHeadersInput.trim()}
              className="px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-bold cursor-pointer disabled:opacity-50"
            >
              {headerLoading ? 'Normalizando...' : 'Analizar y redactar en RAM'}
            </button>

            {headerErr && (
              <div className="p-2.5 rounded-lg border border-rose-500/30 bg-rose-950/20 text-[11px] text-rose-300">
                {headerErr}
              </div>
            )}
          </form>

          {headerReport && (
            <div className="space-y-4">
              {/* Host warning banner if typo detected */}
              {headerReport.hostReport && (
                <div
                  className={cn(
                    'p-4 rounded-xl border text-xs space-y-1.5',
                    headerReport.hostReport.severity === 'ALTA'
                      ? 'border-rose-500/40 bg-rose-950/20 text-rose-200'
                      : headerReport.hostReport.severity === 'OK'
                        ? 'border-emerald-500/35 bg-emerald-950/15 text-emerald-200'
                        : 'border-amber-500/35 bg-amber-950/15 text-amber-200'
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-bold uppercase">
                    <span className="flex items-center gap-1.5">
                      {headerReport.hostReport.severity === 'OK' ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <AlertTriangle className="w-4 h-4" />
                      )}
                      <span>Host detectado: {headerReport.hostReport.hostname} ({headerReport.hostReport.status.replace(/_/g, ' ')})</span>
                    </span>
                    <span className="text-[11px] normal-case">
                      Sugerencia: <strong>{headerReport.hostReport.suggestion}</strong>
                    </span>
                  </div>
                  <p className="text-[11px] opacity-90 leading-relaxed">{headerReport.hostReport.explanation}</p>
                </div>
              )}

              {/* Redaction stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[11px]">
                <div className="p-2.5 rounded-lg bg-zinc-900/50 border border-white/10">
                  <div className="text-zinc-500">Cabeceras analizadas</div>
                  <div className="font-bold text-white tabular-nums mt-0.5">{headerReport.totalHeadersParsed}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-900/50 border border-white/10">
                  <div className="text-zinc-500">Sensibles redactadas</div>
                  <div className="font-bold text-emerald-400 tabular-nums mt-0.5">
                    {headerReport.redactedHeadersCount} ({headerReport.redactedBytesTotal} B)
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-900/50 border border-white/10">
                  <div className="text-zinc-500">IPs enmascaradas</div>
                  <div className="font-bold text-white tabular-nums mt-0.5">{headerReport.inlineIpsRedacted}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-900/50 border border-white/10">
                  <div className="text-zinc-500">Huella estructural</div>
                  <div className="font-bold text-zinc-200 mt-0.5">{headerReport.structuralDigestSha256}</div>
                </div>
              </div>

              {/* Parsed table */}
              <div className="overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="bg-zinc-900/80 text-zinc-400 uppercase text-[10px] border-b border-white/10">
                      <th className="py-2 px-3">Cabecera</th>
                      <th className="py-2 px-3">Categoría</th>
                      <th className="py-2 px-3">Valor (filtrado)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {headerReport.headers.map((h, i) => (
                      <tr key={`${h.normalizedName}-${i}`} className="bg-black/40">
                        <td className="py-2 px-3 font-semibold text-white whitespace-nowrap align-top">{h.name}</td>
                        <td className="py-2 px-3 text-zinc-400 whitespace-nowrap align-top">{h.category}</td>
                        <td className={cn('py-2 px-3 break-all align-top', h.redacted ? 'text-emerald-300 font-semibold' : 'text-zinc-300')}>
                          {h.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: HOST INTEGRITY & DNS LOOPBACK CHECK                        */}
      {/* ================================================================= */}
      {activeTab === 'DNS' && (
        <div className="space-y-4">
          <form
            onSubmit={e => {
              e.preventDefault();
              void runHostCheck();
            }}
            className="rounded-xl border border-white/10 bg-zinc-900/40 p-4 space-y-3"
          >
            <div>
              <h4 className="text-xs font-bold text-white uppercase">
                Validación de integridad de host &amp; resolución DNS local
              </h4>
              <p className="text-[11px] text-zinc-400">
                Calcula distancia de edición frente a <span className="text-zinc-200">localhost</span> y verifica mediante <span className="text-zinc-200">dns.lookup</span> si el dominio apunta realmente a loopback (enmascarando cualquier IP pública externa).
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={hostInput}
                onChange={e => setHostInput(e.target.value)}
                placeholder="Ej: locallhost.com, localhost:3000 o 127.0.0.1:8080"
                className="flex-1 px-3 py-2 rounded-lg bg-black border border-white/15 text-xs text-white focus:outline-none focus:border-zinc-300"
              />
              <button
                type="submit"
                disabled={hostLoading}
                className="px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-bold cursor-pointer disabled:opacity-50 shrink-0"
              >
                {hostLoading ? 'Resolviendo...' : 'Verificar host'}
              </button>
            </div>
            <div className="flex flex-wrap gap-2 text-[10px] text-zinc-500">
              <span>Pruebas rápidas:</span>
              {['localhost:3000', '127.0.0.1:8080', 'locallhost.com', 'locolhost:8080'].map(preset => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => void runHostCheck(preset)}
                  className="underline hover:text-zinc-200 cursor-pointer"
                >
                  {preset}
                </button>
              ))}
            </div>
            {hostErr && <div className="text-rose-300 text-[11px]">{hostErr}</div>}
          </form>

          {hostReport && (
            <div className="rounded-xl border border-white/10 bg-black/60 p-4 space-y-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10">
                <span className="font-bold text-white flex items-center gap-2">
                  <Network className="w-4 h-4 text-zinc-300" />
                  <span>{hostReport.hostname}</span>
                </span>
                <span
                  className={cn(
                    'font-bold uppercase text-[11px]',
                    hostReport.severity === 'OK'
                      ? 'text-emerald-400'
                      : hostReport.severity === 'ALTA'
                        ? 'text-rose-300'
                        : 'text-amber-300'
                  )}
                >
                  {hostReport.status.replace(/_/g, ' ')}
                </span>
              </div>
              <p className="text-[11px] text-zinc-300 leading-relaxed">{hostReport.explanation}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]">
                <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-white/5">
                  <div className="text-zinc-500">Distancia a “localhost”</div>
                  <div className="font-bold text-white tabular-nums mt-0.5">{hostReport.distanceToLocalhost}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-white/5">
                  <div className="text-zinc-500">¿Resuelve a loopback?</div>
                  <div className={cn('font-bold mt-0.5', hostReport.dnsResolution.resolvedToLoopback ? 'text-emerald-400' : 'text-amber-300')}>
                    {hostReport.dnsResolution.resolvedToLoopback === null
                      ? 'No resuelto'
                      : hostReport.dnsResolution.resolvedToLoopback
                        ? 'Sí (127.0.0.1 / ::1)'
                        : 'No (externo)'}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-white/5">
                  <div className="text-zinc-500">Dirección sugerida</div>
                  <div className="font-bold text-emerald-300 mt-0.5">{hostReport.suggestion}</div>
                </div>
              </div>
              {hostReport.dnsResolution.maskedAddresses.length > 0 && (
                <div className="text-[11px] text-zinc-400">
                  DNS: {hostReport.dnsResolution.maskedAddresses.join(', ')}
                </div>
              )}
              {hostReport.dnsResolution.error && (
                <div className="text-[11px] text-amber-300">Detalle DNS: {hostReport.dnsResolution.error}</div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: LOOPBACK DEV PORT MAPPER (3000, 8080, 1947)                */}
      {/* ================================================================= */}
      {activeTab === 'PORTS' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-xs font-bold text-white uppercase">Mapeo de puertos locales (solo 127.0.0.1)</h4>
              <p className="text-[11px] text-zinc-400">
                Verifica únicamente puertos de desarrollo preautorizados en la interfaz loopback del servidor actual.
              </p>
            </div>
            <button
              type="button"
              onClick={runPortsProbe}
              disabled={portsLoading}
              className="px-3 py-1.5 rounded-lg border border-white/15 hover:bg-white/5 text-xs text-white flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={cn('w-3.5 h-3.5', portsLoading && 'animate-spin')} />
              <span>Reescanear loopback</span>
            </button>
          </div>

          {portsErr && <div className="p-2.5 rounded-lg border border-rose-500/30 bg-rose-950/20 text-[11px] text-rose-300">{portsErr}</div>}

          {portsResult && (
            <div className="overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-zinc-900/80 text-zinc-400 uppercase text-[10px] border-b border-white/10">
                    <th className="py-2.5 px-3">Puerto</th>
                    <th className="py-2.5 px-3">Estado en 127.0.0.1</th>
                    <th className="py-2.5 px-3">Latencia</th>
                    <th className="py-2.5 px-3">Rol típico en desarrollo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {portsResult.ports.map(p => (
                    <tr key={p.port} className="bg-black/40">
                      <td className="py-3 px-3 font-bold text-white tabular-nums">:{p.port}</td>
                      <td
                        className={cn(
                          'py-3 px-3 font-bold text-[11px]',
                          p.status === 'LISTENING' ? 'text-emerald-400' : 'text-zinc-500'
                        )}
                      >
                        {p.status === 'LISTENING' ? 'ESCUCHANDO' : p.status === 'TIMEOUT' ? 'TIMEOUT' : 'CERRADO'}
                      </td>
                      <td className="py-3 px-3 text-zinc-300 tabular-nums">{p.latencyMs} ms</td>
                      <td className="py-3 px-3 text-zinc-400 text-[11px]">{p.service}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 4: DOCKER + NGINX + REDIS CONFIG TEMPLATES                    */}
      {/* ================================================================= */}
      {activeTab === 'DOCKER' && stackBundle && (
        <div className="space-y-4">
          <p className="text-[11px] text-zinc-400 leading-relaxed">{stackBundle.stackNote}</p>

          {[
            { key: 'compose', title: 'docker-compose.yml (Nginx + Web 3000 + API + Redis efímero)', content: stackBundle.dockerCompose },
            { key: 'nginx', title: 'nginx.conf (strict localhost, sin access_log ni reenvío de Cookie)', content: stackBundle.nginxConf },
            { key: 'cmds', title: 'Comandos de verificación rápida (Windows / macOS / Linux)', content: stackBundle.diagnosticCommands }
          ].map(block => (
            <div key={block.key} className="rounded-xl border border-white/10 bg-black/60 overflow-hidden">
              <div className="px-3.5 py-2 bg-zinc-900/80 border-b border-white/10 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-white">{block.title}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(block.key, block.content)}
                  className="px-2 py-1 rounded border border-white/15 hover:bg-white/10 text-[10px] text-zinc-200 flex items-center gap-1 cursor-pointer shrink-0"
                >
                  {copiedKey === block.key ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedKey === block.key ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>
              <pre className="p-3.5 text-[11px] text-zinc-300 overflow-x-auto leading-relaxed">{block.content}</pre>
            </div>
          ))}
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 5: ROADMAP (5 STEPS, HONEST STATUS)                           */}
      {/* ================================================================= */}
      {activeTab === 'ROADMAP' && (
        <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-zinc-900/30">
          {[
            {
              step: '01',
              title: 'Normalización de entrada mediante parser de cabeceras HTTP',
              state: 'OPERATIVO',
              desc: 'Procesamiento en memoria volátil (límite 32 KB) para solicitud, rutas y clasificación técnica.'
            },
            {
              step: '02',
              title: 'Validación de integridad del host contra errores de escritura',
              state: 'OPERATIVO',
              desc: 'Distancia Levenshtein frente a "localhost" + detección de TLD público + consulta dns.lookup segura.'
            },
            {
              step: '03',
              title: 'Filtrado de datos sensibles (Privacidad Ética Mirroring)',
              state: 'OPERATIVO',
              desc: 'Enmascaramiento inmediato de Cookie, Authorization, tokens e IPs externas; limpieza automática del campo.'
            },
            {
              step: '04',
              title: 'Entorno estructurado Docker + Nginx + Redis + puertos 3000/8080/1947',
              state: 'PLANTILLA + SONDEO',
              desc: 'Sondeo real en 127.0.0.1 y plantillas listas para copiar y ejecutar en tu máquina local.'
            },
            {
              step: '05',
              title: 'Visualización del estado sin persistencia del historial del usuario',
              state: 'OPERATIVO',
              desc: 'Cache-Control: no-store en API y botón Limpiar RAM; cero escrituras en Firestore o disco.'
            }
          ].map(item => (
            <div key={item.step} className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="space-y-0.5">
                <div className="font-bold text-white">
                  <span className="text-zinc-500 mr-2 tabular-nums">{item.step}</span>
                  {item.title}
                </div>
                <p className="text-[11px] text-zinc-400">{item.desc}</p>
              </div>
              <span className="text-[10px] font-bold text-emerald-400 uppercase shrink-0">{item.state}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
