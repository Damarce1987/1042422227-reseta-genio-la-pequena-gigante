import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Activity, 
  Globe, 
  Database, 
  Cpu, 
  CheckCircle2, 
  RefreshCw, 
  Radio, 
  Layers, 
  Lock, 
  Server,
  Zap,
  Sparkles,
  Sliders,
  AlertTriangle,
  EyeOff,
  Search,
  Key,
  Flame,
  Terminal,
  FileText
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxIntegrityAuditEngine = () => {
  const [activeTab, setActiveTab] = useState<'FORENSIC_ENGINE' | 'BLOCKING_SYSTEM' | 'EVENT_BUS' | 'FREQUENCY_FILTER' | 'EXFILTRATION_DEFENSE'>('FORENSIC_ENGINE');
  const [frequencyHz, setFrequencyHz] = useState(75);
  const [anomalyDetectionActive, setAnomalyDetectionActive] = useState(true);
  const [activeNodeThreatLevel, setActiveNodeThreatLevel] = useState<'BAJO' | 'MEDIO' | 'CRITICO'>('BAJO');
  const [scannedLogsCount, setScannedLogsCount] = useState(148290);
  const [auditMessage, setAuditMessage] = useState<string | null>(null);

  const [engineTelemetry, setEngineTelemetry] = useState({
    fraudDetection: 'Motor Algorítmico Activo (0 Patrones Anómalos Detectados)',
    timescaleDbMetrics: 'TimescaleDB: 1.48M métricas/seg (Series Temporales)',
    istioSegmentation: 'Service Mesh Istio: Nodos Segregados mTLS 1.3',
    eventBusStatus: 'Kafka / Event Bus: Trazabilidad Contractual Sync OK',
    privacyMirror: 'Privacidad Ética Mirror: Sin Retención de Intenciones'
  });

  const [detectedNodeAnomalies, setDetectedNodeAnomalies] = useState([
    { nodeId: 'node-us-east-01', behaviorScore: 98, status: 'NORMAL', threatType: 'Ninguna', ip: '192.168.10.42' },
    { nodeId: 'node-eu-west-04', behaviorScore: 92, status: 'BONDADOSO', threatType: 'Ecos Receptores Sync', ip: '10.0.14.88' },
    { nodeId: 'node-ap-south-09', behaviorScore: 41, status: 'PREVENTIVO_BLOQUEO', threatType: 'Desviación de Frecuencia Anomalía', ip: '172.16.4.102' }
  ]);

  const handleRunForesicAudit = () => {
    const newLogs = scannedLogsCount + Math.floor(Math.random() * 500) + 120;
    setScannedLogsCount(newLogs);
    
    // Randomize telemetry refresh
    const threats: ('BAJO' | 'MEDIO' | 'CRITICO')[] = ['BAJO', 'MEDIO'];
    const selectedThreat = threats[Math.floor(Math.random() * threats.length)];
    setActiveNodeThreatLevel(selectedThreat);

    setEngineTelemetry(prev => ({
      ...prev,
      fraudDetection: `Auditoría Forense Ejecutada (${newLogs.toLocaleString()} registros inspeccionados)`,
      timescaleDbMetrics: `TimescaleDB: ${(1.4 + Math.random() * 0.2).toFixed(2)}M métricas/seg`,
      eventBusStatus: `Event Bus: Clearing de Pagos Validado (${(Math.random() * 5 + 1).toFixed(1)}ms)`
    }));

    setAuditMessage(`Auditoría forense finalizada. Se inspeccionaron ${newLogs.toLocaleString()} transacciones en TimescaleDB sin detectar exfiltración.`);
  };

  const handleTriggerPreventiveLock = (nodeId: string) => {
    setDetectedNodeAnomalies(prev => prev.map(n => {
      if (n.nodeId === nodeId) {
        return { ...n, status: 'BLOQUEADO', behaviorScore: 0, threatType: 'Aislamiento Forzado por Operador' };
      }
      return n;
    }));
    setAuditMessage(`Nodo ${nodeId} bloqueado preventivamente por el Service Mesh Istio.`);
  };

  return (
    <div className="p-6 rounded-3xl border border-rose-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 via-red-600 to-amber-700 flex items-center justify-center shadow-lg shrink-0">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Luminax Integrity Audit Engine
            </h3>
            <p className="text-xs text-rose-400 font-mono">
              ARQUITECTURA DE AUDITORÍA FORENSE CON BLINDAJE ÉTICO Y DETECCIÓN AUTÓNOMA DE RIESGOS
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <button
            onClick={() => setAnomalyDetectionActive(!anomalyDetectionActive)}
            className={cn(
              "px-3 py-1.5 rounded-xl font-bold transition-all border flex items-center gap-1.5",
              anomalyDetectionActive
                ? "bg-rose-500/20 border-rose-500/50 text-rose-300"
                : "bg-white/5 border-white/10 text-white/40"
            )}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            {anomalyDetectionActive ? "DETECCIÓN AUTÓNOMA: ACTIVA" : "DETECCIÓN: EN ESPERA"}
          </button>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend Stack', value: 'Next.js 14 + Tailwind + Motion' },
          { icon: Cpu, label: 'Backend Arch', value: 'NestJS Arquitectura Hexagonal' },
          { icon: Database, label: 'Database & Series', value: 'Postgres TimescaleDB' },
          { icon: Lock, label: 'Auth & IAM', value: 'OAuth 2.0 / OIDC IAM' },
          { icon: Server, label: 'Deployment Infra', value: 'Kubernetes + Istio Mesh' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-rose-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Interactive Control Panel */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Radio className="w-4 h-4 text-rose-400" />
            Control de Auditoría Forense, Bloqueo Preventivo & Event Bus Contractual
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['FORENSIC_ENGINE', 'BLOCKING_SYSTEM', 'EVENT_BUS', 'FREQUENCY_FILTER', 'EXFILTRATION_DEFENSE'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all",
                  activeTab === tab ? "bg-rose-500 text-white font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'FORENSIC_ENGINE' ? 'Motor Forense' : tab === 'BLOCKING_SYSTEM' ? 'Bloqueo Preventivo' : tab === 'EVENT_BUS' ? 'Event Bus' : tab === 'FREQUENCY_FILTER' ? 'Filtro Frecuencia' : 'Defensa Exfiltración'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Description */}
        <div className="bg-white/5 p-3 rounded-lg border border-rose-500/20 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-rose-300 font-bold uppercase">Módulo Seleccionado: {activeTab}</span>
            <span className="text-[10px] text-rose-400">Amenaza Global Nodos: {activeNodeThreatLevel}</span>
          </div>
          <div className="text-rose-100/90 leading-relaxed">
            {activeTab === 'FORENSIC_ENGINE' && "Motor de auditoría algorítmica para detección de fraude en tiempo real sobre la base de datos de series temporales TimescaleDB."}
            {activeTab === 'BLOCKING_SYSTEM' && "Sistema de bloqueo preventivo que monitorea el comportamiento de los nodos del Service Mesh Istio e insola entidades sospechosas."}
            {activeTab === 'EVENT_BUS' && "Bus de eventos distribuido para trazabilidad contractual, validación de saldos y clearing de pagos automatizado."}
            {activeTab === 'FREQUENCY_FILTER' && "Filtro de frecuencia soberano para limitar la velocidad del flujo de datos de auditoría y evitar exfiltración por ráfagas."}
            {activeTab === 'EXFILTRATION_DEFENSE' && "Protección activa contra entidades no autorizadas mediante cifrado mTLS 1.3 y segregación bajo Privacidad Ética Mirror."}
          </div>
        </div>

        {/* Tab Specific Content */}
        {activeTab === 'BLOCKING_SYSTEM' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-rose-300 font-bold">Estado de Nodos en Service Mesh Istio:</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {detectedNodeAnomalies.map(node => (
                <div key={node.nodeId} className="bg-white/5 p-3 rounded-lg border border-white/5 space-y-2 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-bold">{node.nodeId}</span>
                    <span className={cn(
                      "px-1.5 py-0.5 rounded text-[9px] font-bold uppercase",
                      node.status === 'BLOQUEADO' ? "bg-rose-500/30 text-rose-300 border border-rose-500/50" :
                      node.status === 'PREVENTIVO_BLOQUEO' ? "bg-amber-500/30 text-amber-300 border border-amber-500/50" :
                      "bg-emerald-500/20 text-emerald-300"
                    )}>
                      {node.status}
                    </span>
                  </div>
                  <div className="text-[10px] text-white/50">IP: {node.ip} | Score Comportamiento: {node.behaviorScore}/100</div>
                  <div className="text-[10px] text-rose-300">Tipo: {node.threatType}</div>
                  {node.status !== 'BLOQUEADO' && (
                    <button
                      onClick={() => handleTriggerPreventiveLock(node.nodeId)}
                      className="w-full mt-1 py-1 bg-rose-500/20 hover:bg-rose-500/40 border border-rose-500/50 text-rose-200 text-[10px] font-bold rounded transition-all"
                    >
                      AISLAR NODO AHORA
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-2">
            <div className="flex justify-between text-[11px] text-rose-300">
              <span>Control de Frecuencia del Bus de Auditoría:</span>
              <span>{frequencyHz} Muestras/Seg</span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="150" 
              value={frequencyHz} 
              onChange={e => setFrequencyHz(parseInt(e.target.value))}
              className="w-full accent-rose-400 cursor-pointer"
            />
          </div>
        )}

        {auditMessage && (
          <div className="p-2.5 bg-rose-950/40 border border-rose-500/30 rounded-lg text-rose-200 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{auditMessage}</span>
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3 font-mono">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-rose-400" />
            Telemetría de Auditoría Forense y TimescaleDB
          </span>
          <button
            onClick={handleRunForesicAudit}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-rose-500/40 bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            EJECUTAR INSPECCIÓN FORENSE
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Fraude Algorítmico</div>
            <div className="text-xs font-bold text-rose-300 truncate">{engineTelemetry.fraudDetection}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Métricas TimescaleDB</div>
            <div className="text-xs font-bold text-rose-300 truncate">{engineTelemetry.timescaleDbMetrics}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Segmentación Istio</div>
            <div className="text-xs font-bold text-rose-300 truncate">{engineTelemetry.istioSegmentation}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Event Bus Contractual</div>
            <div className="text-xs font-bold text-rose-300 truncate">{engineTelemetry.eventBusStatus}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Aislamiento Mirror</div>
            <div className="text-xs font-bold text-rose-300 truncate">{engineTelemetry.privacyMirror}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-rose-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-rose-400" />
          Roadmap - Luminax Integrity Audit Engine
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">Paso 1: Bus de Eventos</span>
            Auditoría contractual en tiempo real.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">Paso 2: Análisis Heurístico</span>
            Despliegue del motor sobre nodos históricos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">Paso 3: Firewall Perimetral</span>
            Detección autónoma de anomalías e intrusiones.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">Paso 4: Clearing Pagos</span>
            Automatización de validación de saldos contractuales.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">Paso 5: Blindaje Legal</span>
            Activación del plan de contingencia técnico y legal.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-rose-500/10 flex items-start gap-3 font-mono">
        <EyeOff className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
        <div>
          <strong>Paradigma Privacidad Ética Mirror:</strong> Los microservicios procesan eventos en nodos aislados donde solo persisten los ecos de la transacción para propósitos de auditoría legal, sin registrar ni retener perfiles conductuales ni intenciones del usuario.
        </div>
      </div>
    </div>
  );
};
