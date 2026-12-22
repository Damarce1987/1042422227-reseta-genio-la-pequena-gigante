import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Activity, 
  ShieldCheck, 
  Cpu, 
  Database, 
  Sliders, 
  Layers, 
  Server, 
  Lock, 
  Zap, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  EyeOff, 
  Clock, 
  Sparkles, 
  Radio, 
  LineChart, 
  Globe2, 
  Flame, 
  Trash2,
  PieChart,
  HardDrive,
  Filter,
  ListFilter,
  ShieldAlert,
  KeyRound,
  ArrowUpDown,
  FileText
} from 'lucide-react';
import { cn } from '../lib/utils';

type TelemetryEventType = 'ALL' | 'AUTH' | 'TRANSACTION' | 'SECURITY_ALERT' | 'SYSTEM_PULSE';

interface TelemetryLogItem {
  id: string;
  timestamp: string;
  type: 'AUTH' | 'TRANSACTION' | 'SECURITY_ALERT' | 'SYSTEM_PULSE';
  source: string;
  event: string;
  latency: string;
  status: 'VERIFIED' | 'SECURE' | 'OPTIMAL' | 'AUDITED';
}

export const LuminaxEcosystemAnalytics = () => {
  const [activeTab, setActiveTab] = useState<'LATENCY_MONITOR' | 'RESOURCE_IMPACT' | 'MIRROR_LAYER' | 'FREQUENCY_FILTER' | 'PRIVACY_AUDIT'>('LATENCY_MONITOR');
  
  // Real-time Latency telemetry
  const [latencyHistory, setLatencyHistory] = useState<number[]>([18, 16, 14, 15, 17, 13, 14, 12, 11, 12]);
  const [avgLatency, setAvgLatency] = useState<number>(13.4);
  const [isLiveTelemetry, setIsLiveTelemetry] = useState<boolean>(true);

  // Telemetry Logs & Filter State
  const [selectedEventType, setSelectedEventType] = useState<TelemetryEventType>('ALL');
  const [telemetryLogs, setTelemetryLogs] = useState<TelemetryLogItem[]>([
    { id: 'LOG-8921', timestamp: '14:45:02.112', type: 'AUTH', source: 'NextAuth / OIDC-ZKP', event: 'Validación de prueba de conocimiento cero sin exposición de identidad', latency: '4.2ms', status: 'VERIFIED' },
    { id: 'LOG-8922', timestamp: '14:45:03.490', type: 'TRANSACTION', source: 'pgvector / Postgres TDE', event: 'Ingesta de vector semántico anonimizado en clúster multirregión', latency: '8.7ms', status: 'SECURE' },
    { id: 'LOG-8923', timestamp: '14:45:04.015', type: 'SECURITY_ALERT', source: 'Luminax Shield WAF', event: 'Bloqueo preventivo de sondeo heurístico no autenticado', latency: '1.1ms', status: 'AUDITED' },
    { id: 'LOG-8924', timestamp: '14:45:04.882', type: 'SYSTEM_PULSE', source: 'NestJS Microservices K8s', event: 'Latido de sincronización Anycast US-East <-> EU-Central', latency: '11.8ms', status: 'OPTIMAL' },
    { id: 'LOG-8925', timestamp: '14:45:05.340', type: 'AUTH', source: 'ZKP Assertion Layer', event: 'Rotación de token efímero de sesión en memoria volátil', latency: '3.1ms', status: 'VERIFIED' },
    { id: 'LOG-8926', timestamp: '14:45:06.104', type: 'TRANSACTION', source: 'PgVector Ingestion Stream', event: 'Indexación HNSW de vector de pensamiento sin almacenar intención', latency: '6.4ms', status: 'SECURE' },
    { id: 'LOG-8927', timestamp: '14:45:07.021', type: 'SECURITY_ALERT', source: 'TPM 2.0 PCR Integrity', event: 'Verificación de atestación de hardware de nodo perimetral exitosa', latency: '2.4ms', status: 'AUDITED' },
    { id: 'LOG-8928', timestamp: '14:45:07.780', type: 'SYSTEM_PULSE', source: 'Telemetry Pulse Echo', event: 'Muestreo de frecuencia adaptativo calibrado a 88 Hz', latency: '5.0ms', status: 'OPTIMAL' }
  ]);

  // Resource Impact metrics (Luminax Standard)
  const [resourceMetrics, setResourceMetrics] = useState({
    cpuEfficiency: '94.2%',
    memoryVolatility: '100% Volátil (RAM Aislada)',
    carbonOffset: '0.002 g CO2/tx (Nodos Verdes)',
    pgvectorEmbeddings: '84,192 Ecos Indexados',
    multiRegionHealth: 'US-East, EU-Central, SA-East (100% Sincronizados)'
  });

  // Frequency Filter
  const [frequencyFilterHz, setFrequencyFilterHz] = useState<number>(88);

  // Mirror Layer State (Ephemerality)
  const [ephemeralQueue, setEphemeralQueue] = useState<Array<{ id: string; event: string; ttl: string; status: string }>>([
    { id: 'echo-tx-71', event: 'PgVector Ingestion Stream', ttl: '3s restantes', status: 'RAM Aislada' },
    { id: 'echo-tx-72', event: 'OIDC ZKP Token Validate', ttl: '8s restantes', status: 'Cifrado Volátil' },
    { id: 'echo-tx-73', event: 'Telemetry Pulse Echo', ttl: '12s restantes', status: 'Sin Persistencia' }
  ]);
  const [isPurging, setIsPurging] = useState<boolean>(false);

  // Automated Privacy Audit State
  const [auditScore, setAuditScore] = useState<number>(100);
  const [auditRunning, setAuditRunning] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  useEffect(() => {
    if (!isLiveTelemetry) return;
    const interval = setInterval(() => {
      const newLat = +(10 + Math.random() * 6).toFixed(1);
      setLatencyHistory(prev => [...prev.slice(1), newLat]);
      setAvgLatency(newLat);
    }, 1800);
    return () => clearInterval(interval);
  }, [isLiveTelemetry]);

  const handlePurgeMirror = () => {
    setIsPurging(true);
    setEphemeralQueue([]);
    showToast('🧹 Mirror-Layer purgado: Trazas e intenciones eliminadas de la memoria volátil.');
    setTimeout(() => setIsPurging(false), 1500);
  };

  const handleRunPrivacyAudit = () => {
    setAuditRunning(true);
    showToast('🛡️ Ejecutando auditoría de privacidad automatizada en microservicios NestJS...');
    setTimeout(() => {
      setAuditRunning(false);
      setAuditScore(100);
      showToast('✅ Certificación Luminax Ética: 100/100. Cero fuga de intenciones personales.');
    }, 1200);
  };

  // Filtered telemetry logs according to dropdown selection
  const filteredTelemetryLogs = selectedEventType === 'ALL' 
    ? telemetryLogs 
    : telemetryLogs.filter(log => log.type === selectedEventType);

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-indigo-950/40 via-black/85 to-black/95 border border-indigo-500/30 shadow-[0_20px_60px_rgba(99,102,241,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-indigo-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-400 via-blue-600 to-purple-700 flex items-center justify-center shadow-lg shrink-0">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/30">
                LUMINAX ECOSYSTEM ANALYTICS
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                EVENT-DRIVEN MIRROR-LAYER • PGVECTOR & OIDC ZKP
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Luminax Ecosystem Analytics
            </h3>
            <p className="text-xs text-white/60">Calculando el pulso ético de nuestra infraestructura tecnológica.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">LATENCIA GLOBAL</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-indigo-400 font-mono">{avgLatency} ms</span>
              <span className="text-xs font-semibold text-emerald-400">Óptima</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-indigo-500/20 text-indigo-300 border-indigo-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
            <span>PULSO ÉTICO 100%</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Architectural Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Next.js 14 + RSC + Tailwind' },
          { icon: Cpu, label: 'Backend Ingestion', value: 'Node.js + NestJS Microservices' },
          { icon: Database, label: 'Data & Vector Engine', value: 'PostgreSQL + pgvector (Encrypted)' },
          { icon: Lock, label: 'Auth & ZK Privacy', value: 'NextAuth.js + OIDC + ZKP' },
          { icon: Server, label: 'Orchestration', value: 'Multi-Region AWS Kubernetes' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-indigo-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Navigation Control Tabs */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-indigo-400" />
            Consola Operativa Luminax
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['LATENCY_MONITOR', 'RESOURCE_IMPACT', 'MIRROR_LAYER', 'FREQUENCY_FILTER', 'PRIVACY_AUDIT'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-indigo-500 text-white shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'LATENCY_MONITOR' ? '⚡ Latencia en Tiempo Real' : 
                 tab === 'RESOURCE_IMPACT' ? '📊 Impacto de Recursos' : 
                 tab === 'MIRROR_LAYER' ? '🪞 Mirror-Layer de Ecos' : 
                 tab === 'FREQUENCY_FILTER' ? '🎛️ Filtro de Frecuencia' : '🛡️ Auditoría de Privacidad'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Monitoreo de Latencia en Tiempo Real */}
        {activeTab === 'LATENCY_MONITOR' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Telemetría de Latencia en Tiempo Real por Región</div>
                <div className="text-[10px] text-white/50">Métricas de respuesta de extremo a extremo en clústeres multirregión de NestJS.</div>
              </div>
              <button
                onClick={() => setIsLiveTelemetry(!isLiveTelemetry)}
                className={cn(
                  "text-[10px] font-bold px-2.5 py-1 rounded border transition-all cursor-pointer flex items-center gap-1.5",
                  isLiveTelemetry ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : "bg-white/5 text-white/60 border-white/10"
                )}
              >
                <Radio className={cn("w-3 h-3", isLiveTelemetry && "animate-pulse text-emerald-400")} />
                {isLiveTelemetry ? "TRANSMISIÓN LIVE ACTIVA" : "STREAM PAUSADO"}
              </button>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/70">Historial de Muestreo (Últimos 10 latidos):</span>
                <span className="text-indigo-300 font-bold">Media: {avgLatency} ms</span>
              </div>
              
              <div className="flex items-end gap-2 h-20 pt-2 border-b border-white/10">
                {latencyHistory.map((lat, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                    <div 
                      className="w-full bg-gradient-to-t from-indigo-600 to-cyan-400 rounded-t transition-all duration-300"
                      style={{ height: `${Math.min(100, lat * 4)}%` }}
                    />
                    <span className="text-[9px] text-white/50">{lat}ms</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="text-[10px] text-white/50">US-East (N. Virginia)</div>
                <div className="text-lg font-bold text-indigo-300 font-mono">11.8 ms</div>
                <div className="text-[9px] text-emerald-400">99.999% SLA</div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="text-[10px] text-white/50">EU-Central (Frankfurt)</div>
                <div className="text-lg font-bold text-cyan-300 font-mono">14.2 ms</div>
                <div className="text-[9px] text-emerald-400">99.999% SLA</div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="text-[10px] text-white/50">SA-East (São Paulo)</div>
                <div className="text-lg font-bold text-purple-300 font-mono">15.1 ms</div>
                <div className="text-[9px] text-emerald-400">99.999% SLA</div>
              </div>
            </div>

            {/* Componente de Filtro Desplegable de Telemetría */}
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <ListFilter className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Registro de Telemetría en Tiempo Real
                  </span>
                  <span className="text-[10px] text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded font-mono border border-indigo-500/20">
                    {filteredTelemetryLogs.length} / {telemetryLogs.length} logs
                  </span>
                </div>

                {/* Dropdown / Lista desplegable de filtrado */}
                <div className="flex items-center gap-2">
                  <label htmlFor="telemetry-event-type-filter" className="text-[11px] text-white/60 flex items-center gap-1.5 shrink-0">
                    <Filter className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Filtrar por evento:</span>
                  </label>
                  <select
                    id="telemetry-event-type-filter"
                    value={selectedEventType}
                    onChange={(e) => setSelectedEventType(e.target.value as TelemetryEventType)}
                    className="bg-black/80 text-xs text-indigo-200 border border-indigo-500/40 rounded-lg px-3 py-1.5 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-indigo-400 cursor-pointer hover:border-indigo-400 transition-all shadow-inner"
                  >
                    <option value="ALL">🌐 TODOS LOS EVENTOS ({telemetryLogs.length})</option>
                    <option value="AUTH">🔑 AUTH (Autenticación OIDC / ZKP)</option>
                    <option value="TRANSACTION">💳 TRANSACTION (PgVector & Ingesta)</option>
                    <option value="SECURITY_ALERT">🚨 SECURITY_ALERT (Alertas / WAF / TPM)</option>
                    <option value="SYSTEM_PULSE">📡 SYSTEM_PULSE (Latidos de Infraestructura)</option>
                  </select>
                </div>
              </div>

              {/* Lista de Logs de Telemetría Filtrados */}
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {filteredTelemetryLogs.length > 0 ? (
                  filteredTelemetryLogs.map((log) => (
                    <div 
                      key={log.id} 
                      id={`telemetry-log-${log.id}`}
                      className="p-2.5 bg-black/40 hover:bg-black/60 rounded-lg border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] transition-all"
                    >
                      <div className="flex items-start sm:items-center gap-2">
                        <span className={cn(
                          "px-2 py-0.5 rounded text-[9px] font-bold shrink-0 border",
                          log.type === 'AUTH' && "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
                          log.type === 'TRANSACTION' && "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
                          log.type === 'SECURITY_ALERT' && "bg-rose-500/10 text-rose-300 border-rose-500/30",
                          log.type === 'SYSTEM_PULSE' && "bg-purple-500/10 text-purple-300 border-purple-500/30"
                        )}>
                          {log.type}
                        </span>
                        <span className="text-white/40 font-mono text-[10px] shrink-0">{log.timestamp}</span>
                        <span className="text-indigo-300 font-bold font-mono text-[10px] shrink-0">[{log.source}]</span>
                        <span className="text-white/80 line-clamp-1">{log.event}</span>
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-auto shrink-0">
                        <span className="text-[10px] text-white/50 font-mono">Latencia: <strong className="text-teal-300">{log.latency}</strong></span>
                        <span className={cn(
                          "text-[9px] font-mono font-bold px-1.5 py-0.5 rounded",
                          log.status === 'VERIFIED' && "bg-cyan-500/20 text-cyan-300",
                          log.status === 'SECURE' && "bg-emerald-500/20 text-emerald-300",
                          log.status === 'AUDITED' && "bg-amber-500/20 text-amber-300",
                          log.status === 'OPTIMAL' && "bg-purple-500/20 text-purple-300"
                        )}>
                          {log.status}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center text-xs text-white/50 bg-black/20 rounded-lg border border-dashed border-white/10">
                    No se encontraron logs de telemetría para el filtro seleccionado: <span className="text-indigo-300 font-bold">{selectedEventType}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Dashboard de Impacto de Recursos bajo el Estándar Luminax */}
        {activeTab === 'RESOURCE_IMPACT' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Dashboard de Impacto de Recursos (Estándar Ético Luminax)</div>
                <div className="text-[10px] text-white/50">Optimización de cómputo verde, vectores pgvector y eficiencia de memoria volátil.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                GREEN COMPUTE CERTIFIED
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Eficiencia de CPU en K8s</div>
                <div className="text-xl font-bold text-indigo-400 font-mono">{resourceMetrics.cpuEfficiency}</div>
                <div className="text-[9px] text-white/40">Autoscaling adaptativo sin sobreconsumo</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Huella de Carbono por Transacción</div>
                <div className="text-xl font-bold text-emerald-400 font-mono">{resourceMetrics.carbonOffset}</div>
                <div className="text-[9px] text-white/40">Alimentado por regiones con energía renovable</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Vectores Semánticos en pgvector</div>
                <div className="text-xl font-bold text-cyan-400 font-mono">{resourceMetrics.pgvectorEmbeddings}</div>
                <div className="text-[9px] text-white/40">Cifrado estricto en reposo AES-256</div>
              </div>
            </div>

            <div className="p-4 bg-indigo-950/25 rounded-xl border border-indigo-500/20 text-xs space-y-2">
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-indigo-400" />
                Despliegue Multirregión de Alta Disponibilidad
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                {resourceMetrics.multiRegionHealth}. El enrutamiento Anycast balancea las peticiones asegurando que la computación ocurra lo más cerca posible al usuario con mínimo retardo.
              </p>
            </div>
          </div>
        )}

        {/* Tab 3: Motor de Procesamiento de Ecos de Datos sin Almacenamiento de Intención */}
        {activeTab === 'MIRROR_LAYER' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Motor de Procesamiento de Ecos de Datos (Mirror-Layer)</div>
                <div className="text-[10px] text-white/50">La información fluye de manera efímera a través de la memoria volátil sin persistencia de perfiles ni intenciones.</div>
              </div>
              <span className="text-[10px] text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                VOLATILE ECHO ENGINE
              </span>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <EyeOff className="w-4 h-4 text-indigo-400" />
                  Cola Efímera de Ecos en Memoria RAM
                </div>
                <button
                  onClick={handlePurgeMirror}
                  disabled={isPurging || ephemeralQueue.length === 0}
                  className="px-3 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 rounded-lg text-[10px] font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 transition-all"
                >
                  <Trash2 className="w-3 h-3 text-red-400" />
                  PURGAR ECOS DEL MIRROR-LAYER
                </button>
              </div>

              {ephemeralQueue.length > 0 ? (
                <div className="space-y-2">
                  {ephemeralQueue.map((item) => (
                    <div key={item.id} className="p-2.5 bg-black/40 rounded-lg border border-white/5 flex items-center justify-between text-[10px]">
                      <div className="flex items-center gap-2">
                        <span className="text-indigo-400 font-mono font-bold">{item.id}</span>
                        <span className="text-white/80">{item.event}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-white/40">{item.ttl}</span>
                        <span className="text-cyan-300 font-mono">{item.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-xs text-white/50 bg-black/30 rounded-lg border border-dashed border-white/10">
                  ✨ Mirror-Layer limpio. Cero intenciones humanas retenidas.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 4: Filtro de Frecuencia Controlado por el Usuario */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-4">
            <div className="text-xs text-indigo-300 font-bold">Filtro de Frecuencia para Control Soberano del Flujo de Telemetría</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-indigo-400" />
                  Control de Ancho de Banda y Resolución de Eventos
                </span>
                <span className="text-[10px] text-indigo-300 font-mono font-bold">{frequencyFilterHz} Hz (PASA-BANDA ÉTICO)</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed font-sans">
                El usuario define la frecuencia a la cual se muestrean los eventos del sistema, limitando la granularidad de la telemetría para proteger la soberanía y prevenir sobrecargas de procesamiento.
              </p>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Frecuencia de Muestreo de Telemetría:</span>
                  <span className="text-indigo-300 font-bold">{frequencyFilterHz} Hz Seleccionados</span>
                </div>
                <input 
                  type="range"
                  min="20"
                  max="120"
                  value={frequencyFilterHz}
                  onChange={e => setFrequencyFilterHz(parseInt(e.target.value))}
                  className="w-full accent-indigo-400 cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-white/40">
                  <span>20 Hz (Modo Ultra-Privado / Mínimo Consumo)</span>
                  <span>120 Hz (Modo Análisis de Alta Resolución)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Auditoría de Privacidad Automatizada */}
        {activeTab === 'PRIVACY_AUDIT' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Auditoría de Privacidad Automatizada (Zero-Knowledge Verified)</div>
                <div className="text-[10px] text-white/50">Comprobación continua de cumplimiento ético en los microservicios de NestJS y NextAuth.js.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                PUNTUACIÓN: {auditScore}/100
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1.5">
                <div className="text-[10px] text-white/50">Cifrado de Base de Datos</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">AES-256 + pgvector</div>
                <div className="text-[9px] text-white/40">Vectores anonimizados criptográficamente</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1.5">
                <div className="text-[10px] text-white/50">Aislamiento de Identidad (OIDC)</div>
                <div className="text-lg font-bold text-cyan-400 font-mono">Zero-Knowledge Validado</div>
                <div className="text-[9px] text-white/40">Sin exposición de credenciales privadas</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1.5">
                <div className="text-[10px] text-white/50">Retención de Intenciones</div>
                <div className="text-lg font-bold text-indigo-300 font-mono">0 Segundos (Zero-Store)</div>
                <div className="text-[9px] text-white/40">Destrucción garantizada en RAM</div>
              </div>
            </div>

            <button
              onClick={handleRunPrivacyAudit}
              disabled={auditRunning}
              className="w-full py-2.5 bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-400 hover:to-blue-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Sparkles className={cn("w-4 h-4 text-white", auditRunning && "animate-spin")} />
              {auditRunning ? "EJECUTANDO AUDITORÍA ÉTICA..." : "EJECUTAR AUDITORÍA DE PRIVACIDAD AUTOMATIZADA"}
            </button>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-indigo-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-indigo-400" />
          Roadmap Estratégico - Luminax Ecosystem Analytics
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">1. Telemetría Segura</span>
            Definición de métricas sin impacto de datos sensibles.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">2. Mirror-Layer</span>
            Implementación de la capa para procesamiento de ecos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">3. Análisis de Frecuencia</span>
            Despliegue del motor sobre infraestructura escalable.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">4. Privacidad del Yo</span>
            Integración del panel de control soberano.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">5. Alta Disponibilidad</span>
            Optimización de cargas mediante balanceadores multirregión.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-indigo-950/90 border border-indigo-500/40 rounded-xl text-indigo-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
