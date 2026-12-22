import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Brain, 
  Cpu, 
  Database, 
  Sliders, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Sparkles, 
  Layers, 
  Search, 
  FileText, 
  Network, 
  ShieldAlert, 
  Workflow, 
  Lock, 
  GitBranch, 
  Split, 
  EyeOff, 
  CheckCheck, 
  Server, 
  Boxes, 
  RefreshCw, 
  FileSpreadsheet, 
  Shield, 
  GitCommit, 
  Radio, 
  Zap, 
  Scale, 
  Gavel, 
  Binary, 
  Flame,
  Play,
  Pause,
  TrendingUp,
  Terminal,
  ArrowUpRight,
  HardDrive,
  Download,
  Filter,
  RotateCcw,
  Check,
  Hash,
  AlertOctagon
} from 'lucide-react';
import { cn } from '../lib/utils';
import { GeophysicalAlertSystem } from './GeophysicalAlertSystem';
import { GeophysicalAlert } from '../services/geophysicalAlertService';

interface TelemetryEvent {
  id: string;
  timestamp: string;
  agent: string;
  category: 'INFERENCE' | 'CIRCUIT_BREAKER' | 'CHECKSUM' | 'ACID_TRANSACTION' | 'NODE_SHIELD' | 'RECONCILIATION' | 'GEOPHYSICAL';
  message: string;
  latencyMs: number;
  status: 'NOMINAL' | 'MITIGATED' | 'SYNCED' | 'ISOLATED' | 'REPAIRED' | 'CRITICAL_ALERT';
}

interface RemoteGkeNode {
  id: string;
  name: string;
  zone: string;
  status: 'HEALTHY' | 'SHIELDED_ISOLATED' | 'RECONNECTING';
  latencyMs: number;
  podCount: number;
  errorRate: number;
  mtlsStatus: 'mTLS_ESTABLISHED' | 'QUARANTINED';
}

interface ChecksumEventItem {
  id: string;
  timestamp: string;
  source: string;
  eventType: string;
  payloadChecksum: string;
  verified: boolean;
  duplicateDetected: boolean;
}

export const BioLLMHybridEnterprise: React.FC = () => {
  // Navigation Tabs: The 5 core features + Monitoring + Roadmap
  const [activeTab, setActiveTab] = useState<
    'MONITORING_TRACKING' | 'CIRCUIT_BREAKER' | 'CHECKSUMS_INTEGRITY' | 'ACID_TRANSACTIONS' | 'NODE_SHIELD' | 'DATA_RECONCILIATION' | 'ROADMAP_5_HITOS'
  >('CIRCUIT_BREAKER');

  // Real-Time Continuous Monitoring & Tracking State
  const [isLiveMonitoringActive, setIsLiveMonitoringActive] = useState<boolean>(true);
  const [inferenceLatencyMs, setInferenceLatencyMs] = useState<number>(12.8);
  const [tokensPerSecond, setTokensPerSecond] = useState<number>(194);
  const [hallucinationRate, setHallucinationRate] = useState<number>(0.0);
  const [healthScore, setHealthScore] = useState<number>(99.8);
  const [totalQueriesTracked, setTotalQueriesTracked] = useState<number>(142980);
  const [latencyHistory, setLatencyHistory] = useState<number[]>([12.4, 13.1, 12.8, 11.9, 13.5, 12.2, 12.9, 14.1, 12.6, 11.8, 12.8, 13.0]);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('ALL');

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  // Real-Time Event Audit & Trace Stream
  const [auditStream, setAuditStream] = useState<TelemetryEvent[]>([
    {
      id: 'EVT-9845',
      timestamp: '16:50:12.410',
      agent: 'FastAPI @resilient_ingest Decorator',
      category: 'CIRCUIT_BREAKER',
      message: 'Invocación segura con Circuit Breaker CLOSED. Backoff exponencial disponible.',
      latencyMs: 4.2,
      status: 'NOMINAL'
    },
    {
      id: 'EVT-9844',
      timestamp: '16:50:10.150',
      agent: 'Checksum Ingestion Guard (Blake3)',
      category: 'CHECKSUM',
      message: 'Hash criptográfico 0x7f4e2a... verificado. 0 colisiones y 0 duplicados.',
      latencyMs: 1.8,
      status: 'NOMINAL'
    },
    {
      id: 'EVT-9843',
      timestamp: '16:50:08.920',
      agent: 'PostgreSQL 2PC -> ChromaDB Synchronizer',
      category: 'ACID_TRANSACTION',
      message: 'Commit transaccional serializable completado. Metadatos y vectores sincronizados.',
      latencyMs: 3.2,
      status: 'SYNCED'
    },
    {
      id: 'EVT-9842',
      timestamp: '16:50:06.310',
      agent: 'GKE Service Mesh Sentinel',
      category: 'NODE_SHIELD',
      message: 'Canales mTLS certificados en 4 zonas GKE. Enrutamiento declarativo ArgoCD verificado.',
      latencyMs: 2.1,
      status: 'NOMINAL'
    },
    {
      id: 'EVT-9841',
      timestamp: '16:50:04.050',
      agent: 'Post-Ingestion Reconciler Daemon',
      category: 'RECONCILIATION',
      message: 'Escaneo de consistencia: 84,920 registros en Postgres alineados con ChromaDB.',
      latencyMs: 6.4,
      status: 'SYNCED'
    }
  ]);

  // =========================================================================
  // 1. CIRCUIT BREAKER & EXPONENTIAL BACKOFF STATE
  // =========================================================================
  const [circuitState, setCircuitState] = useState<'CLOSED' | 'OPEN' | 'HALF_OPEN'>('CLOSED');
  const [failureCount, setFailureCount] = useState<number>(0);
  const failureThreshold = 3;
  const [consecutiveSuccesses, setConsecutiveSuccesses] = useState<number>(0);
  const [backoffMultiplier, setBackoffMultiplier] = useState<number>(1.5);
  const [currentBackoffDelayMs, setCurrentBackoffDelayMs] = useState<number>(0);
  const [circuitBreakerLogs, setCircuitBreakerLogs] = useState<string[]>([
    "INFO: Circuit Breaker configurado en modo CLOSED. Umbral de fallo: 3 intentos.",
    "INFO: Decorador FastAPI @resilient_ingest(max_retries=3, backoff_factor=1.5) listo.",
    "INFO: Backoff Exponencial con Jitter activado para mitigación de bucles de reintento."
  ]);
  const [isSimulatingLoop, setIsSimulatingLoop] = useState<boolean>(false);

  const handleSimulateLoopFailure = () => {
    setIsSimulatingLoop(true);
    const newFailures = failureCount + 1;
    const computedDelay = Math.round(500 * Math.pow(backoffMultiplier, newFailures) + Math.random() * 80);
    setCurrentBackoffDelayMs(computedDelay);
    setFailureCount(newFailures);

    if (newFailures >= failureThreshold) {
      setCircuitState('OPEN');
      setCircuitBreakerLogs(prev => [
        `[${new Date().toLocaleTimeString()}] CRITICAL: Fallos consecutivos alcanzaron el umbral (${newFailures}/${failureThreshold}).`,
        `[${new Date().toLocaleTimeString()}] ALERTA: Circuit Breaker ha pasado a estado OPEN. Conexiones cortadas para mitigar saturación.`,
        `[${new Date().toLocaleTimeString()}] BACKOFF EXPONENCIAL: Próximo intento de prueba diferido por ${computedDelay}ms.`,
        ...prev.slice(0, 7)
      ]);
      showToast('⚠️ Circuit Breaker en estado OPEN: Tráfico interrumpido para prevenir saturación.');
    } else {
      setCircuitBreakerLogs(prev => [
        `[${new Date().toLocaleTimeString()}] WARN: Fallo detectado en endpoint de ingesta (${newFailures}/${failureThreshold}).`,
        `[${new Date().toLocaleTimeString()}] RETRY: Aplicando Backoff Exponencial con ${computedDelay}ms de espera.`,
        ...prev.slice(0, 7)
      ]);
    }
    setIsSimulatingLoop(false);
  };

  const handleTestHalfOpenProbe = () => {
    setCircuitState('HALF_OPEN');
    setCircuitBreakerLogs(prev => [
      `[${new Date().toLocaleTimeString()}] PROBE: Circuit Breaker en modo HALF_OPEN. Enviando request canario para evaluar recuperación.`,
      ...prev.slice(0, 7)
    ]);
    setTimeout(() => {
      setCircuitState('CLOSED');
      setFailureCount(0);
      setCurrentBackoffDelayMs(0);
      setCircuitBreakerLogs(prev => [
        `[${new Date().toLocaleTimeString()}] SUCCESS: Request canario exitoso. Circuit Breaker RESTABLECIDO a CLOSED. Flujo nominal.`,
        ...prev.slice(0, 7)
      ]);
      showToast('✅ Circuit Breaker RESTABLECIDO a CLOSED con éxito.');
    }, 800);
  };

  const handleResetCircuitBreaker = () => {
    setCircuitState('CLOSED');
    setFailureCount(0);
    setCurrentBackoffDelayMs(0);
    setCircuitBreakerLogs(prev => [
      `[${new Date().toLocaleTimeString()}] MANUAL RESET: Circuit Breaker reiniciado a estado CLOSED nominal.`,
      ...prev.slice(0, 7)
    ]);
    showToast('🔄 Circuit Breaker reiniciado a modo CLOSED.');
  };

  // =========================================================================
  // 2. CHECKSUM INTEGRITY & DEDUPLICATION STATE
  // =========================================================================
  const [checksumEvents, setChecksumEvents] = useState<ChecksumEventItem[]>([
    {
      id: 'CHK-101',
      timestamp: '16:50:01',
      source: 'Ingestion-Worker-US',
      eventType: 'CUSTOMER_TRANSACTION_INGEST',
      payloadChecksum: '0x8f4b2e9c1d5a7f3e8b4c2a1e9d5f7a3c',
      verified: true,
      duplicateDetected: false
    },
    {
      id: 'CHK-102',
      timestamp: '16:50:04',
      source: 'Sensor-Gateway-EU',
      eventType: 'VECTOR_EMBEDDING_BATCH_256',
      payloadChecksum: '0x3d7a9b1c4e8f2a6b5d9c1e7f3a8b2c4e',
      verified: true,
      duplicateDetected: false
    },
    {
      id: 'CHK-103',
      timestamp: '16:50:07',
      source: 'CDC-Debezium-Connector',
      eventType: 'POSTGRES_METADATA_MUTATION',
      payloadChecksum: '0x91e2f4a870c3b5d1e9f2a4b8c0e3d5f7',
      verified: true,
      duplicateDetected: false
    }
  ]);
  const [newChecksumPayload, setNewChecksumPayload] = useState('{"account_id": "LUM-9021", "amount": 4200.50, "currency": "USD"}');
  const [isVerifyingChecksum, setIsVerifyingChecksum] = useState(false);

  const handleVerifyNewChecksum = () => {
    if (!newChecksumPayload.trim()) return;
    setIsVerifyingChecksum(true);
    setTimeout(() => {
      const pseudoHash = '0x' + Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      const isDuplicate = newChecksumPayload.includes("DUPLICATE");

      const newItem: ChecksumEventItem = {
        id: `CHK-${Math.floor(Math.random() * 900 + 200)}`,
        timestamp: new Date().toLocaleTimeString(),
        source: 'Client-API-Edge',
        eventType: 'INGEST_PAYLOAD_VALIDATION',
        payloadChecksum: pseudoHash,
        verified: true,
        duplicateDetected: isDuplicate
      };

      setChecksumEvents([newItem, ...checksumEvents]);
      setIsVerifyingChecksum(false);

      if (isDuplicate) {
        showToast('⚠️ Fuga/Duplicado interceptado: Registro descartado por checksum preexistente.');
      } else {
        showToast('✅ Checksum criptográfico Blake3 verificado con éxito (0 fugas).');
      }
    }, 450);
  };

  // =========================================================================
  // 3. ACID TRANSACTIONS (POSTGRESQL + CHROMADB) STATE
  // =========================================================================
  const [postgresCommitCount, setPostgresCommitCount] = useState<number>(84920);
  const [chromaDbVectorCount, setChromaDbVectorCount] = useState<number>(84920);
  const [acidSyncStatus, setAcidSyncStatus] = useState<'SYNCHRONIZED' | 'COMMITTING_2PC' | 'RECONCILING'>('SYNCHRONIZED');
  const [isExecuting2PC, setIsExecuting2PC] = useState<boolean>(false);

  const handleExecute2PCTransaction = () => {
    setIsExecuting2PC(true);
    setAcidSyncStatus('COMMITTING_2PC');
    showToast('⚡ Ejecutando commit transaccional 2PC (PostgreSQL WAL + ChromaDB vector insert)...');

    setTimeout(() => {
      setPostgresCommitCount(prev => prev + 120);
      setChromaDbVectorCount(prev => prev + 120);
      setAcidSyncStatus('SYNCHRONIZED');
      setIsExecuting2PC(false);
      showToast('✅ Transacción ACID dual serializada con éxito. Consistencia 100% garantizada.');
      setAuditStream(prev => [
        {
          id: `EVT-${Math.floor(9900 + Math.random() * 100)}`,
          timestamp: new Date().toLocaleTimeString(),
          agent: 'PostgreSQL-ChromaDB ACID Outbox',
          category: 'ACID_TRANSACTION',
          message: 'Transacción atómica de 120 registros y vectores sellada simultáneamente sin desincronización.',
          latencyMs: 2.9,
          status: 'SYNCED'
        },
        ...prev.slice(0, 19)
      ]);
    }, 850);
  };

  // =========================================================================
  // 4. DISTRIBUTED REMOTE NODES SHIELDING STATE
  // =========================================================================
  const [remoteNodes, setRemoteNodes] = useState<RemoteGkeNode[]>([
    {
      id: 'node-us-central',
      name: 'gke-worker-us-central1-a',
      zone: 'us-central1 (Iowa)',
      status: 'HEALTHY',
      latencyMs: 8.4,
      podCount: 32,
      errorRate: 0.01,
      mtlsStatus: 'mTLS_ESTABLISHED'
    },
    {
      id: 'node-us-east',
      name: 'gke-worker-us-east4-b',
      zone: 'us-east4 (Virginia)',
      status: 'HEALTHY',
      latencyMs: 14.1,
      podCount: 28,
      errorRate: 0.02,
      mtlsStatus: 'mTLS_ESTABLISHED'
    },
    {
      id: 'node-eu-west',
      name: 'gke-edge-remote-eu-west1',
      zone: 'eu-west1 (Bélgica)',
      status: 'HEALTHY',
      latencyMs: 38.6,
      podCount: 20,
      errorRate: 0.03,
      mtlsStatus: 'mTLS_ESTABLISHED'
    },
    {
      id: 'node-asia-east',
      name: 'gke-edge-remote-asia-east1',
      zone: 'asia-east1 (Taiwán)',
      status: 'HEALTHY',
      latencyMs: 44.2,
      podCount: 18,
      errorRate: 0.02,
      mtlsStatus: 'mTLS_ESTABLISHED'
    }
  ]);

  const handleToggleNodeShield = (nodeId: string) => {
    setRemoteNodes(prev => prev.map(node => {
      if (node.id === nodeId) {
        const newStatus = node.status === 'HEALTHY' ? 'SHIELDED_ISOLATED' : 'HEALTHY';
        showToast(
          newStatus === 'SHIELDED_ISOLATED'
            ? `🛡️ Nodo ${node.name} AISLADO en < 5ms. Tráfico redistribuido sin impacto en disponibilidad global.`
            : `🔄 Nodo ${node.name} RECONECTADO y reincorporado a la Service Mesh.`
        );
        return {
          ...node,
          status: newStatus,
          mtlsStatus: newStatus === 'SHIELDED_ISOLATED' ? 'QUARANTINED' : 'mTLS_ESTABLISHED',
          errorRate: newStatus === 'SHIELDED_ISOLATED' ? 0.00 : 0.01
        };
      }
      return node;
    }));
  };

  // =========================================================================
  // 5. POST-INGESTION DATA RECONCILIATION STATE
  // =========================================================================
  const [reconciliationStatus, setReconciliationStatus] = useState<'SYNCHRONIZED' | 'SCANNING' | 'REPAIRING'>('SYNCHRONIZED');
  const [missingVectorsCount, setMissingVectorsCount] = useState<number>(0);
  const [reconciledCount, setReconciledCount] = useState<number>(1420);

  const handleSimulateDiscrepancy = () => {
    setMissingVectorsCount(42);
    setChromaDbVectorCount(prev => prev - 42);
    showToast('⚠️ Se ha detectado una discrepancia post-ingesta: 42 registros en Postgres sin vector en ChromaDB.');
  };

  const handleRunReconciliation = () => {
    setReconciliationStatus('REPAIRING');
    showToast('🔍 Escaneando WAL de PostgreSQL y recalculando embeddings faltantes...');

    setTimeout(() => {
      setChromaDbVectorCount(postgresCommitCount);
      setReconciledCount(prev => prev + missingVectorsCount);
      setMissingVectorsCount(0);
      setReconciliationStatus('SYNCHRONIZED');
      showToast('✅ Reconciliación atómica completada: 100% de vectores sincronizados.');
      setAuditStream(prev => [
        {
          id: `EVT-${Math.floor(9900 + Math.random() * 100)}`,
          timestamp: new Date().toLocaleTimeString(),
          agent: 'Post-Ingestion Reconciler',
          category: 'RECONCILIATION',
          message: 'Backfill automático finalizado. Se sincronizaron los 42 vectores faltantes en ChromaDB.',
          latencyMs: 7.2,
          status: 'REPAIRED'
        },
        ...prev.slice(0, 19)
      ]);
    }, 1100);
  };

  // Telemetry loop for live monitoring
  useEffect(() => {
    if (!isLiveMonitoringActive) return;
    const interval = setInterval(() => {
      setInferenceLatencyMs(prev => +(12.0 + Math.random() * 1.8).toFixed(1));
      setTokensPerSecond(prev => Math.floor(190 + Math.random() * 12));
    }, 2000);
    return () => clearInterval(interval);
  }, [isLiveMonitoringActive]);

  return (
    <div id="biollm-hybrid-enterprise-container" className="w-full rounded-3xl p-5 sm:p-7 md:p-8 bg-gradient-to-b from-teal-950/40 via-slate-950/90 to-black/95 border border-teal-500/30 shadow-[0_20px_60px_rgba(20,184,166,0.15)] backdrop-blur-2xl font-mono space-y-6">
      
      {/* ===================================================================== */}
      {/* HEADER: BioLLM-Hybrid Enterprise */}
      {/* ===================================================================== */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-teal-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-teal-400 via-emerald-600 to-cyan-800 flex items-center justify-center shadow-lg shrink-0 border border-teal-400/30">
            <Brain className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-widest text-teal-300 px-2 py-0.5 rounded bg-teal-500/10 border border-teal-500/30">
                PROYECTO: BIOLLM-HYBRID ENTERPRISE
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                <span className={`w-2 h-2 rounded-full ${isLiveMonitoringActive ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                {isLiveMonitoringActive ? 'SERVICE MESH & TELEMETRÍA EN VIVO' : 'PAUSADO'}
              </span>
              <span className={cn(
                "text-[10px] font-bold px-2 py-0.5 rounded border",
                circuitState === 'CLOSED' ? "bg-emerald-500/10 border-emerald-400/40 text-emerald-300" :
                circuitState === 'HALF_OPEN' ? "bg-amber-500/10 border-amber-400/40 text-amber-300" :
                "bg-rose-500/20 border-rose-400 text-rose-300 animate-pulse"
              )}>
                CIRCUIT BREAKER: {circuitState}
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-1">
              BioLLM-Hybrid Enterprise
            </h3>
            <p className="text-xs text-white/70">
              Arquitectura de resiliencia distribuida con integridad de datos ACID y blindaje de nodos remotos.
            </p>
          </div>
        </div>

        {/* Live Key Health Indicators & Controls */}
        <div className="flex items-center gap-3 flex-wrap self-stretch lg:self-auto justify-between lg:justify-end">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">INTEGRIDAD ACID</div>
            <div className="text-base font-bold text-teal-400 flex items-center gap-1.5 justify-end">
              <span>{postgresCommitCount === chromaDbVectorCount ? '100.0%' : 'DESINCRONIZADO'}</span>
              <span className="text-[10px] text-emerald-400">PostgreSQL + ChromaDB</span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">NODOS BLINDADOS</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-emerald-400 font-mono">
                {remoteNodes.filter(n => n.status === 'HEALTHY').length}/{remoteNodes.length}
              </span>
              <span className="text-[10px] text-teal-300">GKE Mesh</span>
            </div>
          </div>

          <button
            onClick={() => setIsLiveMonitoringActive(!isLiveMonitoringActive)}
            className={`px-3 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all cursor-pointer shadow-md ${
              isLiveMonitoringActive
                ? 'bg-teal-500/20 text-teal-300 border-teal-500/50 shadow-[0_0_15px_rgba(20,184,166,0.2)]'
                : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
            }`}
          >
            {isLiveMonitoringActive ? <Pause className="w-3.5 h-3.5 text-teal-400" /> : <Play className="w-3.5 h-3.5 text-teal-400" />}
            <span>{isLiveMonitoringActive ? "PAUSAR LIVE" : "INICIAR LIVE"}</span>
          </button>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Next.js 14 RSC + Live' },
          { icon: Cpu, label: 'Backend Ingest', value: 'FastAPI + Circuit Breaker' },
          { icon: Database, label: 'Dual Storage', value: 'PostgreSQL ACID + ChromaDB' },
          { icon: Lock, label: 'Enterprise Auth', value: 'OAuth 2.0 / OIDC Identity' },
          { icon: Server, label: 'Deployment Infra', value: 'GKE Clusters + ArgoCD' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-teal-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 sm:p-5 rounded-2xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-teal-400" />
            Módulos Principales BioLLM-Hybrid Enterprise
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 flex-wrap">
            {[
              { id: 'CIRCUIT_BREAKER', label: '⚡ Circuit Breaker & Backoff' },
              { id: 'CHECKSUMS_INTEGRITY', label: '🔒 Checksums por Evento' },
              { id: 'ACID_TRANSACTIONS', label: '💎 Consistencia ACID' },
              { id: 'NODE_SHIELD', label: '🛡️ Blindaje de Nodos Remotos' },
              { id: 'DATA_RECONCILIATION', label: '🔄 Reconciliación Post-Ingesta' },
              { id: 'MONITORING_TRACKING', label: '📡 Monitoreo en Vivo' },
              { id: 'ROADMAP_5_HITOS', label: '🗺️ Roadmap 5 Hitos' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "px-2.5 py-1.5 text-[10px] rounded-lg uppercase transition-all cursor-pointer font-bold flex items-center gap-1",
                  activeTab === tab.id ? "bg-teal-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ===================================================================== */}
        {/* TAB 1: CIRCUIT BREAKER CON BACKOFF EXPONENCIAL */}
        {/* ===================================================================== */}
        {activeTab === 'CIRCUIT_BREAKER' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-teal-950/20 border border-teal-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-teal-300 uppercase flex items-center gap-2">
                  <Zap className="w-4 h-4 text-teal-400" />
                  Patrón Circuit Breaker con Backoff Exponencial para Mitigación de Bucles
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Implementado en FastAPI con decorador <code>@resilient_ingest</code>. Previene la saturación en cascada ante caídas de servicios descendentes.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleSimulateLoopFailure}
                  disabled={circuitState === 'OPEN'}
                  className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 text-xs font-bold transition-all cursor-pointer disabled:opacity-40 flex items-center gap-1.5"
                >
                  <AlertOctagon className="w-3.5 h-3.5" />
                  <span>Simular Fallo de Ingesta</span>
                </button>

                {circuitState === 'OPEN' && (
                  <button
                    onClick={handleTestHalfOpenProbe}
                    className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Enviar Canario (HALF-OPEN)</span>
                  </button>
                )}

                <button
                  onClick={handleResetCircuitBreaker}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Manual</span>
                </button>
              </div>
            </div>

            {/* Breaker State Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-black/40 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Estado Actual:</span>
                <div className={cn(
                  "text-base font-bold font-mono",
                  circuitState === 'CLOSED' ? "text-emerald-400" :
                  circuitState === 'HALF_OPEN' ? "text-amber-400" : "text-rose-400"
                )}>
                  {circuitState}
                </div>
                <p className="text-[10px] text-white/40">
                  {circuitState === 'CLOSED' ? 'Tráfico Nominal Fluido' :
                   circuitState === 'HALF_OPEN' ? 'Evaluación con Canario' : 'Tráfico Cortado (Protección)'}
                </p>
              </div>

              <div className="p-3 bg-black/40 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Contador de Fallos:</span>
                <div className="text-base font-bold font-mono text-white">
                  {failureCount} / {failureThreshold}
                </div>
                <p className="text-[10px] text-white/40">Umbral para apertura: 3 fallos</p>
              </div>

              <div className="p-3 bg-black/40 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Backoff Exponencial Delay:</span>
                <div className="text-base font-bold font-mono text-teal-300">
                  {currentBackoffDelayMs} ms
                </div>
                <p className="text-[10px] text-white/40">Fórmula: T = 500ms × 1.5^k + jitter</p>
              </div>

              <div className="p-3 bg-black/40 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Decorador FastAPI:</span>
                <div className="text-xs font-bold font-mono text-emerald-400 truncate">
                  @resilient_ingest
                </div>
                <p className="text-[10px] text-white/40">Mitigación activa de loops</p>
              </div>
            </div>

            {/* Python Decorator Code Example & Live Log Console */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="p-4 bg-black/60 rounded-xl border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs text-teal-300 font-bold pb-1 border-b border-white/10">
                  <span>IMPLEMENTACIÓN DEL DECORADOR EN FASTAPI (PYTHON)</span>
                  <span className="text-[10px] text-white/40">backend/resilience.py</span>
                </div>
                <pre className="text-[11px] text-white/80 overflow-x-auto p-2 bg-slate-950/80 rounded border border-white/5 font-mono">
{`@app.post("/api/v1/ingest/biollm")
@resilient_ingest(
    max_retries=3,
    backoff_factor=1.5,
    circuit_breaker=True,
    failure_threshold=3,
    recovery_time_secs=10
)
async def ingest_vector_stream(payload: IngestPayload):
    # Protegido contra bucles de reconexión y cascadas
    return await orchestrate_acid_pipeline(payload)`}
                </pre>
              </div>

              <div className="p-4 bg-black/60 rounded-xl border border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs text-teal-300 font-bold pb-1 border-b border-white/10">
                  <span>REGISTRO DE EVENTOS DEL CIRCUIT BREAKER</span>
                  <span className="text-[10px] text-white/40">Real-Time Monitor</span>
                </div>
                <div className="space-y-1.5 text-[11px] text-white/70 max-h-48 overflow-y-auto">
                  {circuitBreakerLogs.map((log, idx) => (
                    <div key={idx} className="font-mono text-[10px] leading-relaxed border-l-2 border-teal-500/40 pl-2">
                      {log}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 2: CHECKSUMS CRIPTOGRÁFICOS POR EVENTO */}
        {/* ===================================================================== */}
        {activeTab === 'CHECKSUMS_INTEGRITY' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-teal-950/20 border border-teal-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-teal-300 uppercase flex items-center gap-2">
                  <Hash className="w-4 h-4 text-teal-400" />
                  Validación de Integridad Mediante Checksums Criptográficos por Evento
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Generación de hashes Blake3/SHA-256 en vuelo para eliminar duplicados o fugas de datos antes de la ingestión vectorial.
                </p>
              </div>

              <button
                onClick={handleVerifyNewChecksum}
                disabled={isVerifyingChecksum}
                className="px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
              >
                <Sparkles className={cn("w-3.5 h-3.5", isVerifyingChecksum && "animate-spin")} />
                <span>Calcular & Auditar Checksum</span>
              </button>
            </div>

            {/* Test Payload Input */}
            <div className="p-3 bg-black/40 rounded-xl border border-white/10 space-y-2">
              <label className="text-[11px] text-white/60 font-bold">Payload de Ingesta a Evaluar:</label>
              <input
                type="text"
                value={newChecksumPayload}
                onChange={(e) => setNewChecksumPayload(e.target.value)}
                className="w-full bg-slate-950 border border-white/20 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:border-teal-400"
              />
              <span className="text-[10px] text-white/40">
                Tip: Incluye la palabra "DUPLICATE" para simular la intercepción automática de un evento repetido.
              </span>
            </div>

            {/* Checksums Event Table */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-white uppercase tracking-wider">
                Registro de Eventos Auditados Criptográficamente
              </div>
              <div className="space-y-2">
                {checksumEvents.map(evt => (
                  <div key={evt.id} className="p-3 bg-black/50 rounded-xl border border-white/10 text-xs font-mono flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-teal-300 font-bold">{evt.id}</span>
                        <span className="text-white font-bold">{evt.eventType}</span>
                        <span className="text-[10px] text-white/40">{evt.timestamp}</span>
                      </div>
                      <div className="text-[11px] text-white/60">
                        Checksum Blake3: <strong className="text-emerald-400">{evt.payloadChecksum}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {evt.duplicateDetected ? (
                        <span className="px-2.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold border border-rose-500/40">
                          DUPLICADO DETECTADO (DESCARTADO)
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/40 flex items-center gap-1">
                          <Check className="w-3 h-3 text-emerald-400" />
                          INTEGRIDAD VERIFICADA
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 3: CONSISTENCIA TRANSACCIONAL ACID */}
        {/* ===================================================================== */}
        {activeTab === 'ACID_TRANSACTIONS' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-teal-950/20 border border-teal-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-teal-300 uppercase flex items-center gap-2">
                  <Database className="w-4 h-4 text-teal-400" />
                  Consistencia Transaccional ACID en Sincronización de Metadatos y Vectores
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Garantiza que toda actualización en PostgreSQL se refleje atómicamente en ChromaDB mediante disparadores transaccionales (Transaction Triggers) y el patrón Outbox.
                </p>
              </div>

              <button
                onClick={handleExecute2PCTransaction}
                disabled={isExecuting2PC}
                className="px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 disabled:opacity-50"
              >
                <Zap className={cn("w-3.5 h-3.5", isExecuting2PC && "animate-spin")} />
                <span>Ejecutar Commit Atómico 2PC</span>
              </button>
            </div>

            {/* Metrics Dual Engine */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3 bg-black/40 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">PostgreSQL (Metadatos ACID):</span>
                <div className="text-lg font-bold font-mono text-emerald-400">
                  {postgresCommitCount.toLocaleString()} commits
                </div>
                <p className="text-[10px] text-white/40">WAL Lógico Serializable Activo</p>
              </div>

              <div className="p-3 bg-black/40 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">ChromaDB (Almacén Vectorial):</span>
                <div className="text-lg font-bold font-mono text-teal-300">
                  {chromaDbVectorCount.toLocaleString()} vectores
                </div>
                <p className="text-[10px] text-white/40">Índices HNSW Sincronizados</p>
              </div>

              <div className="p-3 bg-black/40 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Estado de Sincronización:</span>
                <div className="text-base font-bold font-mono text-white flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{acidSyncStatus}</span>
                </div>
                <p className="text-[10px] text-white/40">Latencia de disparo: ~1.8 ms</p>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 4: BLINDAJE Y AISLAMIENTO DE NODOS REMOTOS */}
        {/* ===================================================================== */}
        {activeTab === 'NODE_SHIELD' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-teal-950/20 border border-teal-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-teal-300 uppercase flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-teal-400" />
                  Arquitectura Distribuida con Aislamiento y Blindaje de Nodos Remotos
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Aislamiento dinámico en tiempo real ante degradación de latencia o anomalías en la Service Mesh sin comprometer la disponibilidad global del sistema.
                </p>
              </div>

              <div className="text-xs font-mono text-emerald-400 font-bold px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/30">
                DISPONIBILIDAD GLOBAL: 99.999%
              </div>
            </div>

            {/* Remote Nodes Table */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {remoteNodes.map(node => (
                <div key={node.id} className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-xs flex items-center gap-1.5">
                      <Server className="w-3.5 h-3.5 text-teal-400" />
                      {node.name}
                    </span>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded border",
                      node.status === 'HEALTHY' ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300" :
                      "bg-rose-500/20 border-rose-500/40 text-rose-300"
                    )}>
                      {node.status}
                    </span>
                  </div>

                  <div className="text-[11px] text-white/60 space-y-1 pt-1 border-t border-white/5">
                    <div className="flex justify-between">
                      <span>Zona GKE:</span>
                      <span className="text-white font-bold">{node.zone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Latencia Service Mesh:</span>
                      <span className="text-teal-300">{node.latencyMs} ms</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Pods de Inferencia:</span>
                      <span className="text-white">{node.podCount} activos</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Seguridad mTLS:</span>
                      <span className={node.mtlsStatus === 'mTLS_ESTABLISHED' ? "text-emerald-400 font-bold" : "text-amber-400"}>
                        {node.mtlsStatus}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggleNodeShield(node.id)}
                    className={cn(
                      "w-full py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border mt-2 flex items-center justify-center gap-1.5",
                      node.status === 'HEALTHY'
                        ? "bg-rose-500/20 hover:bg-rose-500/30 border-rose-500/40 text-rose-300"
                        : "bg-emerald-500/20 hover:bg-emerald-500/30 border-emerald-500/40 text-emerald-300"
                    )}
                  >
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>{node.status === 'HEALTHY' ? 'Blindar & Aislar Nodo' : 'Reconectar a Service Mesh'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 5: RECONCILIACIÓN DE DATOS POST-INGESTA */}
        {/* ===================================================================== */}
        {activeTab === 'DATA_RECONCILIATION' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-teal-950/20 border border-teal-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-teal-300 uppercase flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-teal-400" />
                  Mecanismo de Reconciliación de Datos Faltantes Post-Ingesta
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Proceso de detección y backfill automático que analiza discrepancias entre PostgreSQL y ChromaDB para subsanar omisiones sin impacto en el tráfico activo.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleSimulateDiscrepancy}
                  className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Inyectar Discrepancia</span>
                </button>

                <button
                  onClick={handleRunReconciliation}
                  disabled={missingVectorsCount === 0 || reconciliationStatus === 'REPAIRING'}
                  className="px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 disabled:opacity-40"
                >
                  <RefreshCw className={cn("w-3.5 h-3.5", reconciliationStatus === 'REPAIRING' && "animate-spin")} />
                  <span>Ejecutar Reconciliación</span>
                </button>
              </div>
            </div>

            {/* Reconciliation State Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-black/40 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Discrepancias Detectadas:</span>
                <div className={cn("text-lg font-bold font-mono", missingVectorsCount > 0 ? "text-rose-400" : "text-emerald-400")}>
                  {missingVectorsCount} vectores faltantes
                </div>
                <p className="text-[10px] text-white/40">Diferencial entre Postgres y ChromaDB</p>
              </div>

              <div className="p-3 bg-black/40 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Total Reconciliados Histórico:</span>
                <div className="text-lg font-bold font-mono text-teal-300">
                  {reconciledCount.toLocaleString()} registros
                </div>
                <p className="text-[10px] text-white/40">Auditados y corregidos sin downtime</p>
              </div>

              <div className="p-3 bg-black/40 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Estado del Daemon:</span>
                <div className="text-base font-bold font-mono text-white flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{reconciliationStatus}</span>
                </div>
                <p className="text-[10px] text-white/40">Intervalo de auditoría: 30s</p>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 6: MONITOREO EN VIVO Y ALERTAS GEOFÍSICAS */}
        {/* ===================================================================== */}
        {activeTab === 'MONITORING_TRACKING' && (
          <div className="space-y-6">
            <GeophysicalAlertSystem
              onAlertTriggered={(alert: GeophysicalAlert) => {
                setAuditStream(prev => [
                  {
                    id: alert.id,
                    timestamp: new Date().toLocaleTimeString() + '.' + Math.floor(Math.random() * 900 + 100),
                    agent: `Sensor Geofísico [${alert.sensorStation}]`,
                    category: 'GEOPHYSICAL',
                    message: `[ALERTA PUSH WEBSOCKET] ${alert.title}: Lectura ${alert.detectedValue} (${alert.deviationPercent} sobre ${alert.nominalValue}). ${alert.mitigationProtocol}`,
                    latencyMs: 3.2,
                    status: 'CRITICAL_ALERT'
                  },
                  ...prev.slice(0, 19)
                ]);
              }}
            />

            {/* Audit Stream Table */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Terminal className="w-4 h-4 text-teal-400" />
                Flujo de Auditoría y Trazas en Tiempo Real
              </div>
              <div className="space-y-2">
                {auditStream.map(evt => (
                  <div key={evt.id} className="p-3 bg-black/50 rounded-xl border border-white/10 text-xs font-mono flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-teal-300 font-bold">{evt.id}</span>
                        <span className="text-white font-bold">{evt.agent}</span>
                        <span className="text-[10px] text-white/40">{evt.timestamp}</span>
                      </div>
                      <p className="text-[11px] text-white/70">{evt.message}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[10px] text-white/50">{evt.latencyMs} ms</span>
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded border",
                        evt.status === 'NOMINAL' || evt.status === 'SYNCED' || evt.status === 'REPAIRED'
                          ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                          : "bg-amber-500/20 border-amber-500/40 text-amber-300"
                      )}>
                        {evt.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 7: ROADMAP 5 HITOS BIOLLM */}
        {/* ===================================================================== */}
        {activeTab === 'ROADMAP_5_HITOS' && (
          <div className="space-y-4">
            <div>
              <h4 className="text-xs font-bold text-teal-300 uppercase flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-400" />
                Roadmap Estratégico de BioLLM-Hybrid Enterprise (5 Hitos)
              </h4>
              <p className="text-[11px] text-white/70 mt-0.5">
                Seguimiento de la arquitectura de resiliencia distribuida, integridad ACID y blindaje de nodos remotos.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {[
                {
                  step: 1,
                  title: "Auditoría profunda de logs en ArgoCD y GKE",
                  desc: "Identificación de puntos de latencia actuales y profiling de comunicación inter-pod.",
                  target: "Completado",
                  code: "ARGOCD_GKE_AUDIT_VERIFIED"
                },
                {
                  step: 2,
                  title: "Implementación del decorador de resiliencia en ingesta",
                  desc: "Decorador @resilient_ingest con Circuit Breaker y Backoff Exponencial en FastAPI.",
                  target: "Completado",
                  code: "FASTAPI_RESILIENT_DECORATOR_DEPLOYED"
                },
                {
                  step: 3,
                  title: "Configuración de disparadores transaccionales PostgreSQL + ChromaDB",
                  desc: "Patrón Outbox y 2PC para consistencia ACID serializable entre registros relacionales y vectores.",
                  target: "Completado",
                  code: "ACID_TRANSACTION_TRIGGERS_ACTIVE"
                },
                {
                  step: 4,
                  title: "Validación de checksums en pipeline de ingesta",
                  desc: "Sellado con hashes Blake3 por evento para eliminar duplicados o fugas de datos sensibles.",
                  target: "En Progreso",
                  code: "CHECKSUM_INGESTION_GUARD_98PCT"
                },
                {
                  step: 5,
                  title: "Monitoreo de telemetría y blindaje de nodos remotos",
                  desc: "Aseguramiento de que el aislamiento de nodos no impacte la disponibilidad global del 99.999%.",
                  target: "En Progreso",
                  code: "REMOTE_NODE_SHIELD_MESH_TELEMETRY"
                }
              ].map(m => (
                <div key={m.step} className="p-4 bg-black/60 rounded-xl border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono text-xs">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/40 flex items-center justify-center font-bold shrink-0">
                      {m.step}
                    </div>
                    <div>
                      <div className="text-white font-bold">{m.title}</div>
                      <p className="text-[11px] text-white/60 mt-0.5">{m.desc}</p>
                      <div className="text-[10px] text-teal-400 mt-1">
                        Código de Validación: <span className="font-bold">{m.code}</span>
                      </div>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full text-[10px] font-bold border bg-teal-500/10 border-teal-500/30 text-teal-300 shrink-0">
                    {m.target}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {toastMsg && (
        <div className="p-3 bg-teal-950/90 border border-teal-500/40 rounded-xl text-teal-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
