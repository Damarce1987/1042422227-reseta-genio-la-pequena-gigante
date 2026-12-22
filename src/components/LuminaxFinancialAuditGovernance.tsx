import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  Activity, 
  Cpu, 
  Database, 
  Server, 
  Layers, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  DollarSign, 
  Zap, 
  BarChart3, 
  Scale, 
  FileCheck2, 
  Compass, 
  Lock, 
  Sliders, 
  Radio, 
  TrendingUp,
  Clock,
  ArrowRightLeft,
  Network,
  Share2,
  AlertOctagon,
  ShieldAlert,
  Power
} from 'lucide-react';
import { cn } from '../lib/utils';

export interface EdgeNode {
  id: string;
  name: string;
  region: string;
  latencyMs: number;
  healthPercent: number;
  status: 'OPTIMAL' | 'DEGRADED' | 'FAILED' | 'FAILOVER_ACTIVE';
  backupNodeId: string;
  trafficRPS: number;
  failoverEngaged: boolean;
  lastHeartbeat: string;
}

export const LuminaxFinancialAuditGovernance = () => {
  const [activeTab, setActiveTab] = useState<'RECONCILIATION' | 'EVENT_MESH' | 'REGULATORY_COMPLIANCE' | 'SYSTEM_HEALTH' | 'LATENCY_ALERTS' | 'EDGE_RESILIENCE'>('EDGE_RESILIENCE');
  const [reconciliationThreshold, setReconciliationThreshold] = useState(99.98);
  const [latencyToleranceMs, setLatencyToleranceMs] = useState(12);
  const [selectedAuditPeriod, setSelectedAuditPeriod] = useState<'Q1-2026' | 'Q2-2026' | 'Q3-2026' | 'EN_VIVO'>('EN_VIVO');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Edge Computing Resilience State
  const [autoFailoverPolicy, setAutoFailoverPolicy] = useState<boolean>(true);
  const [failoverThresholdLatency, setFailoverThresholdLatency] = useState<number>(25); // ms
  const [edgeNodes, setEdgeNodes] = useState<EdgeNode[]>([
    {
      id: 'EDGE-SCL-01',
      name: 'Nodo Borde Santiago (Andes Tier-4)',
      region: 'South America (Edge-01)',
      latencyMs: 4.2,
      healthPercent: 99.9,
      status: 'OPTIMAL',
      backupNodeId: 'EDGE-BUE-02',
      trafficRPS: 4250,
      failoverEngaged: false,
      lastHeartbeat: 'Hace 1s'
    },
    {
      id: 'EDGE-FRA-02',
      name: 'Nodo Borde Frankfurt (FinMesh EU)',
      region: 'Europe Central (Edge-04)',
      latencyMs: 6.8,
      healthPercent: 99.7,
      status: 'OPTIMAL',
      backupNodeId: 'EDGE-ZUR-03',
      trafficRPS: 8900,
      failoverEngaged: false,
      lastHeartbeat: 'Hace 1s'
    },
    {
      id: 'EDGE-TOK-03',
      name: 'Nodo Borde Tokio (Pacific Core)',
      region: 'Asia East (Edge-08)',
      latencyMs: 29.4,
      healthPercent: 78.2,
      status: 'DEGRADED',
      backupNodeId: 'EDGE-SIN-04',
      trafficRPS: 6120,
      failoverEngaged: false,
      lastHeartbeat: 'Hace 2s'
    },
    {
      id: 'EDGE-NYC-04',
      name: 'Nodo Borde Wall Street (Ultra Low-Lag)',
      region: 'US East (Edge-12)',
      latencyMs: 2.1,
      healthPercent: 100.0,
      status: 'OPTIMAL',
      backupNodeId: 'EDGE-CHI-05',
      trafficRPS: 12400,
      failoverEngaged: false,
      lastHeartbeat: 'Hace 0.5s'
    }
  ]);

  const [telemetry, setTelemetry] = useState({
    reconciliationRate: '99.994% Precisión Automática',
    eventMeshThroughput: '148,200 msg/seg (Event-Driven NestJS)',
    postgresRedisHealth: 'PostgreSQL Relacional + Redis Cluster (0.42 ms latency)',
    hexagonalMirrorStatus: 'Arquitectura Hexagonal: Enclave Audit Mirror Activo',
    regulatoryCompliance: '100% Alineación SOX / Basel IV / ISO-20022',
    edgeResilienceScore: '99.998% Uptime Edge Global'
  });

  const [transactions, setTransactions] = useState([
    { id: 'TX-8921A', counterpart: 'Reserva Geodésica Luminax', amount: '$4,850,000.00 USD', status: 'RECONCILIADO', variance: '0.00%', latency: '8.4 ms' },
    { id: 'TX-8922B', counterpart: 'Banco Central Suizo (Settlement)', amount: '€2,310,000.00 EUR', status: 'RECONCILIADO', variance: '0.00%', latency: '11.2 ms' },
    { id: 'TX-8923C', counterpart: 'Fondo de Liquidez Descentralizado', amount: '$890,400.00 USDC', status: 'AUDITORÍA_MIRROR', variance: '-0.001%', latency: '6.1 ms' },
    { id: 'TX-8924D', counterpart: 'Bolsa de Valores Tokenizada', amount: '¥340,000,000 JPY', status: 'RECONCILIADO', variance: '0.00%', latency: '9.8 ms' }
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Trigger manual failover on a node
  const handleToggleFailover = (nodeId: string) => {
    setEdgeNodes(prev => prev.map(node => {
      if (node.id === nodeId) {
        const nextState = !node.failoverEngaged;
        if (nextState) {
          showToast(`⚠️ Conmutación por error (Failover) ACTIVADA en ${node.id} -> Redirigiendo a nodo de respaldo ${node.backupNodeId}`);
          return {
            ...node,
            failoverEngaged: true,
            status: 'FAILOVER_ACTIVE',
            latencyMs: 3.4,
            healthPercent: 99.8
          };
        } else {
          showToast(`Restableciendo tráfico normal en ${node.id}`);
          return {
            ...node,
            failoverEngaged: false,
            status: 'OPTIMAL',
            latencyMs: 5.2,
            healthPercent: 99.9
          };
        }
      }
      return node;
    }));
  };

  // Simulate network failure
  const handleSimulateOutage = (nodeId: string) => {
    setEdgeNodes(prev => prev.map(node => {
      if (node.id === nodeId) {
        showToast(`🚨 Simulando falla de red en ${node.id} (+140ms, pérdida de paquetes).`);
        return {
          ...node,
          status: 'FAILED',
          latencyMs: 142.5,
          healthPercent: 34.0,
          failoverEngaged: false
        };
      }
      return node;
    }));

    if (autoFailoverPolicy) {
      setTimeout(() => {
        setEdgeNodes(prev => prev.map(node => {
          if (node.id === nodeId && node.status === 'FAILED') {
            showToast(`🛡️ Política de Auto-Failover activada: Tráfico desviado exitosamente hacia ${node.backupNodeId} en 14ms.`);
            return {
              ...node,
              status: 'FAILOVER_ACTIVE',
              failoverEngaged: true,
              latencyMs: 4.1,
              healthPercent: 99.9
            };
          }
          return node;
        }));
      }, 1500);
    }
  };

  // Reset all edge nodes
  const handleResetAllEdgeNodes = () => {
    setEdgeNodes([
      {
        id: 'EDGE-SCL-01',
        name: 'Nodo Borde Santiago (Andes Tier-4)',
        region: 'South America (Edge-01)',
        latencyMs: 4.2,
        healthPercent: 99.9,
        status: 'OPTIMAL',
        backupNodeId: 'EDGE-BUE-02',
        trafficRPS: 4250,
        failoverEngaged: false,
        lastHeartbeat: 'Hace 1s'
      },
      {
        id: 'EDGE-FRA-02',
        name: 'Nodo Borde Frankfurt (FinMesh EU)',
        region: 'Europe Central (Edge-04)',
        latencyMs: 6.8,
        healthPercent: 99.7,
        status: 'OPTIMAL',
        backupNodeId: 'EDGE-ZUR-03',
        trafficRPS: 8900,
        failoverEngaged: false,
        lastHeartbeat: 'Hace 1s'
      },
      {
        id: 'EDGE-TOK-03',
        name: 'Nodo Borde Tokio (Pacific Core)',
        region: 'Asia East (Edge-08)',
        latencyMs: 5.4,
        healthPercent: 99.6,
        status: 'OPTIMAL',
        backupNodeId: 'EDGE-SIN-04',
        trafficRPS: 6120,
        failoverEngaged: false,
        lastHeartbeat: 'Hace 1s'
      },
      {
        id: 'EDGE-NYC-04',
        name: 'Nodo Borde Wall Street (Ultra Low-Lag)',
        region: 'US East (Edge-12)',
        latencyMs: 2.1,
        healthPercent: 100.0,
        status: 'OPTIMAL',
        backupNodeId: 'EDGE-CHI-05',
        trafficRPS: 12400,
        failoverEngaged: false,
        lastHeartbeat: 'Hace 0.5s'
      }
    ]);
    showToast('Todos los nodos de borde han sido restaurados a estado óptimo.');
  };

  const handleRunReconciliation = () => {
    const newTx = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}E`,
      counterpart: 'Nodo de Compensación Multi-Cloud',
      amount: `$${(Math.random() * 5000000 + 100000).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD`,
      status: 'RECONCILIADO',
      variance: '0.00%',
      latency: `${(Math.random() * 5 + 4).toFixed(1)} ms`
    };
    setTransactions([newTx, ...transactions.slice(0, 5)]);
    showToast('Ciclo de reconciliación en tiempo real ejecutado con éxito.');
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-amber-950/25 via-black/75 to-black/95 border border-amber-500/30 shadow-[0_20px_60px_rgba(245,158,11,0.2)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-amber-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-700 flex items-center justify-center shadow-lg shrink-0">
            <Building2 className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                GOBERNANZA FINANCIERA & RESILIENCIA DE BORDE
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                SOVEREIGN EDGE ACTIVE
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              LuminaX Sovereign Governance Core
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">RESILIENCIA GLOBAL EDGE</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-amber-400 font-mono">99.998%</span>
              <span className="text-xs font-semibold text-emerald-400">ZERO DATA LOSS</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-amber-500/20 text-amber-300 border-amber-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>ENCLAVE AUDIT MIRROR</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Dashboard', value: 'Next.js 14 + Tailwind' },
          { icon: Cpu, label: 'Backend Core', value: 'NestJS Modular Microservices' },
          { icon: Database, label: 'Database & Cache', value: 'PostgreSQL + Redis' },
          { icon: Network, label: 'Edge Resilience', value: 'Zero-Latency Failover' },
          { icon: Server, label: 'Deployment Infra', value: 'Kubernetes Multi-Cloud' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-amber-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Control Panel Tabs */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Radio className="w-4 h-4 text-amber-400" />
            Panel de Control Financiero & Gobernanza de Borde
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['EDGE_RESILIENCE', 'RECONCILIATION', 'EVENT_MESH', 'REGULATORY_COMPLIANCE', 'SYSTEM_HEALTH', 'LATENCY_ALERTS'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer",
                  activeTab === tab ? "bg-amber-500 text-black font-bold shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'EDGE_RESILIENCE' ? '🛡️ Resiliencia Edge' : tab === 'RECONCILIATION' ? 'Reconciliación Auto' : tab === 'EVENT_MESH' ? 'Event Mesh' : tab === 'REGULATORY_COMPLIANCE' ? 'Regulaciones' : tab === 'SYSTEM_HEALTH' ? 'Salud Técnica' : 'Alertas Latencia'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Banner */}
        <div className="bg-white/5 p-3 rounded-lg border border-amber-500/20 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-amber-300 font-bold uppercase">Módulo Activo: {activeTab}</span>
            <span className="text-[10px] text-amber-400">Patrón: Hexagonal Event-Driven Mirror & Edge Failover</span>
          </div>
          <div className="text-amber-100/90 leading-relaxed text-[11px]">
            {activeTab === 'EDGE_RESILIENCE' && "Dashboard de Monitoreo y Resiliencia de Nodos de Borde (Edge Computing): Supervisión en tiempo real del estado de salud, latencia ultra-baja y conmutación por error (Failover) automatizada ante anomalías de red."}
            {activeTab === 'RECONCILIATION' && "Motor de Reconciliación Financiera Automatizada: Comparación en tiempo real de libros contables, transacciones tokenizadas y pasarelas fiat con tolerancia cero a discrepancias."}
            {activeTab === 'EVENT_MESH' && "Bus de Eventos Distribuido (Event Mesh): Trazabilidad granular e inmutable de cada acuerdo contractual, aclaratoria y retraso operativo en el flujo financiero."}
            {activeTab === 'REGULATORY_COMPLIANCE' && "Tablero de Control Normativo: Detección proactiva de malas interpretaciones financieras y validación continua de marcos SOX, Basel IV e ISO-20022."}
            {activeTab === 'SYSTEM_HEALTH' && "Inventario Dinámico & Salud Técnica: Telemetría de microservicios NestJS, replicación en PostgreSQL y estado del clúster de caché Redis."}
            {activeTab === 'LATENCY_ALERTS' && "Sistema de Alertas de Latencia Operativa: Detección instantánea de cuellos de botella en compensaciones y liquidaciones multi-cloud."}
          </div>
        </div>

        {/* TAB: EDGE RESILIENCE (Requested Feature) */}
        {activeTab === 'EDGE_RESILIENCE' && (
          <div className="space-y-4">
            {/* Failover Control & Policy Bar */}
            <div className="p-4 bg-gradient-to-r from-amber-950/40 to-black/60 rounded-xl border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <Network className="w-4 h-4 text-amber-400" />
                  Protocolo de Conmutación por Error (Auto-Failover)
                </div>
                <div className="text-[10px] text-white/50">
                  Desvío transparente de tráfico financiero a nodos satelitales en menos de 15 milisegundos.
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                  <span className="text-[10px] text-white/70">Umbral Auto-Failover:</span>
                  <span className="text-xs font-bold text-amber-300">{failoverThresholdLatency} ms</span>
                </div>

                <button
                  onClick={() => {
                    setAutoFailoverPolicy(!autoFailoverPolicy);
                    showToast(autoFailoverPolicy ? 'Auto-Failover desactivado (Modo Manual).' : 'Auto-Failover activado (Protección Automática).');
                  }}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-bold transition-all border flex items-center gap-1.5 cursor-pointer shadow-sm",
                    autoFailoverPolicy 
                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" 
                      : "bg-rose-500/20 text-rose-300 border-rose-500/40"
                  )}
                >
                  <Power className="w-3.5 h-3.5" />
                  {autoFailoverPolicy ? "AUTO-FAILOVER ACTIVO" : "FAILOVER MANUAL"}
                </button>

                <button
                  onClick={handleResetAllEdgeNodes}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white/5 hover:bg-white/10 text-white/80 border border-white/10 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
                  RESETEAR NODOS
                </button>
              </div>
            </div>

            {/* Edge Nodes Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {edgeNodes.map((node) => (
                <div 
                  key={node.id}
                  className={cn(
                    "p-4 rounded-xl border transition-all space-y-3",
                    node.status === 'OPTIMAL' ? "bg-white/[0.03] border-white/10" :
                    node.status === 'DEGRADED' ? "bg-amber-950/20 border-amber-500/40" :
                    node.status === 'FAILOVER_ACTIVE' ? "bg-cyan-950/20 border-cyan-500/40 shadow-[0_0_15px_rgba(0,242,255,0.15)]" :
                    "bg-rose-950/30 border-rose-500/50 animate-pulse"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-white flex items-center gap-2">
                        <span className={cn(
                          "w-2 h-2 rounded-full",
                          node.status === 'OPTIMAL' ? "bg-emerald-400" :
                          node.status === 'DEGRADED' ? "bg-amber-400" :
                          node.status === 'FAILOVER_ACTIVE' ? "bg-cyan-400" : "bg-rose-400"
                        )} />
                        {node.name}
                      </div>
                      <div className="text-[10px] text-white/40">{node.region} · ID: {node.id}</div>
                    </div>

                    <span className={cn(
                      "px-2.5 py-1 rounded-md text-[10px] font-bold border",
                      node.status === 'OPTIMAL' ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30" :
                      node.status === 'DEGRADED' ? "bg-amber-500/15 text-amber-300 border-amber-500/30" :
                      node.status === 'FAILOVER_ACTIVE' ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40" :
                      "bg-rose-500/20 text-rose-300 border-rose-500/40"
                    )}>
                      {node.status === 'FAILOVER_ACTIVE' ? 'FAILOVER ACTIVO' : node.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 bg-black/40 p-2.5 rounded-lg border border-white/5 text-center text-xs">
                    <div>
                      <div className="text-[9px] text-white/40 uppercase">Latencia</div>
                      <div className={cn("font-bold font-mono", node.latencyMs > failoverThresholdLatency ? "text-rose-400" : "text-emerald-400")}>
                        {node.latencyMs} ms
                      </div>
                    </div>
                    <div>
                      <div className="text-[9px] text-white/40 uppercase">Salud de Red</div>
                      <div className="font-bold font-mono text-white">{node.healthPercent}%</div>
                    </div>
                    <div>
                      <div className="text-[9px] text-white/40 uppercase">Carga RPS</div>
                      <div className="font-bold font-mono text-amber-300">{node.trafficRPS.toLocaleString()}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-white/50 pt-1">
                    <span className="flex items-center gap-1">
                      <Share2 className="w-3 h-3 text-white/40" />
                      Nodo Respaldo: <strong className="text-white/80">{node.backupNodeId}</strong>
                    </span>
                    <span>Latido: {node.lastHeartbeat}</span>
                  </div>

                  {/* Actions for this node */}
                  <div className="flex items-center gap-2 pt-1 border-t border-white/5">
                    <button
                      onClick={() => handleToggleFailover(node.id)}
                      className={cn(
                        "flex-1 py-1.5 rounded-lg text-[10px] font-bold transition-all border flex items-center justify-center gap-1 cursor-pointer",
                        node.failoverEngaged 
                          ? "bg-amber-500/20 text-amber-300 border-amber-500/40" 
                          : "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/30"
                      )}
                    >
                      <ArrowRightLeft className="w-3 h-3" />
                      {node.failoverEngaged ? "DESACTIVAR FAILOVER" : "ACTIVAR FAILOVER MANUAL"}
                    </button>

                    <button
                      onClick={() => handleSimulateOutage(node.id)}
                      className="px-3 py-1.5 rounded-lg text-[10px] font-bold bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <AlertOctagon className="w-3 h-3" />
                      SIMULAR CAÍDA
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 1: Reconciliación */}
        {activeTab === 'RECONCILIATION' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <div className="text-xs text-amber-300 font-bold">Libro Mayor de Reconciliación Continua</div>
                <div className="text-[10px] text-white/50">Umbral de tolerancia: {reconciliationThreshold}%</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleRunReconciliation}
                  className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs rounded-lg transition-all flex items-center gap-1 cursor-pointer shadow"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  RECONCILIAR EN VIVO
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {transactions.map((tx, idx) => (
                <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <span className="text-amber-400">{tx.id}</span> · {tx.counterpart}
                    </div>
                    <div className="text-[10px] text-white/40">Latencia: {tx.latency} | Varianza: {tx.variance}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-white font-mono">{tx.amount}</div>
                    <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                      {tx.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Event Mesh */}
        {activeTab === 'EVENT_MESH' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-amber-300 font-bold">Event Mesh & Trazabilidad Inmutable:</div>
            <div className="space-y-2 text-xs">
              {[
                { event: 'EVT-CONTRACT-SETTLED', desc: 'Acuerdo liquidado con firma digital multi-sig.', topic: 'financial.settlement.v1', status: 'ENTREGADO' },
                { event: 'EVT-DISCREPANCY-RESOLVED', desc: 'Aclaratoria resuelta automáticamente por Enclave Mirror.', topic: 'governance.audit.v2', status: 'ENTREGADO' },
                { event: 'EVT-LATENCY-COMPENSATED', desc: 'Retraso de red absorbido por réplica en memoria Redis.', topic: 'infra.mesh.health', status: 'PROCESADO' }
              ].map((ev, i) => (
                <div key={i} className="p-2.5 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-amber-300 font-mono text-[11px]">{ev.event}</span>
                    <div className="text-[10px] text-white/50">{ev.desc} · Topic: {ev.topic}</div>
                  </div>
                  <span className="text-[10px] font-bold text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                    {ev.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Regulaciones */}
        {activeTab === 'REGULATORY_COMPLIANCE' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-amber-300 font-bold">Marcos de Cumplimiento Regulatorio Activos:</div>
            <div className="space-y-2">
              {[
                { norm: 'ISO-20022 Financial Messaging Standard', score: '100% Conforme', desc: 'Mensajería interbancaria estructurada con validación XML/JSON Schema.' },
                { norm: 'SOX Section 404 (Internal Financial Controls)', score: 'Certificado Audit Mirror', desc: 'Control inmutable de acceso y trazabilidad en PostgreSQL.' },
                { norm: 'Basel IV Capital & Liquidity Adequacy', score: 'Ratio de Cobertura 142%', desc: 'Monitoreo proactivo de reservas de capital de riesgo.' }
              ].map((item, idx) => (
                <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-amber-200 text-[11px]">{item.norm}</div>
                    <div className="text-[10px] text-white/50">{item.desc}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold shrink-0">
                    {item.score}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Salud Técnica */}
        {activeTab === 'SYSTEM_HEALTH' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-amber-300 font-bold">Inventario de Microservicios & Clústeres:</div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-center text-xs">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="text-[10px] text-white/40 uppercase">NestJS Core Pods</div>
                <div className="text-sm font-bold text-emerald-300 mt-1">16/16 Sanos</div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="text-[10px] text-white/40 uppercase">PostgreSQL Primary + Replica</div>
                <div className="text-sm font-bold text-emerald-300 mt-1">Sincronizado</div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="text-[10px] text-white/40 uppercase">Redis Event Cache</div>
                <div className="text-sm font-bold text-emerald-300 mt-1">0.42 ms TTL</div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="text-[10px] text-white/40 uppercase">Multi-Cloud Ingress</div>
                <div className="text-sm font-bold text-emerald-300 mt-1">99.999% Uptime</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Alertas Latencia */}
        {activeTab === 'LATENCY_ALERTS' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-[11px] text-amber-300">
                <span>Tolerancia de Latencia Operativa Financiera:</span>
                <span className="font-bold">{latencyToleranceMs} ms SLA</span>
              </div>
              <input 
                type="range" 
                min="5" 
                max="50" 
                value={latencyToleranceMs} 
                onChange={e => setLatencyToleranceMs(parseInt(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs space-y-1">
              <div className="text-emerald-300 font-bold">Estado de Latencia Global:</div>
              <p className="text-[10px] text-emerald-100/80 leading-relaxed">
                Latencia promedio actual: 7.8 ms (dentro del rango óptimo de {latencyToleranceMs} ms). Sin cuellos de botella detectados en los nodos de compensación.
              </p>
            </div>
          </div>
        )}

        {toastMessage && (
          <div className="p-2.5 bg-amber-950/60 border border-amber-500/40 rounded-lg text-amber-200 text-xs flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3 font-mono">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-400" />
            Telemetría de Reconciliación, Resiliencia & Event Mesh
          </span>
          <button
            onClick={() => {
              setTelemetry(prev => ({
                ...prev,
                reconciliationRate: `${(99.993 + Math.random() * 0.006).toFixed(3)}% Precisión Automática`,
                eventMeshThroughput: `${Math.floor(146000 + Math.random() * 7000).toLocaleString()} msg/seg`
              }));
              showToast('Telemetría de gobernanza financiera actualizada.');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-amber-500/40 bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            ACTUALIZAR TELEMETRÍA
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Reconciliación</div>
            <div className="text-xs font-bold text-amber-300 truncate">{telemetry.reconciliationRate}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Event Mesh</div>
            <div className="text-xs font-bold text-amber-300 truncate">{telemetry.eventMeshThroughput}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">PostgreSQL + Redis</div>
            <div className="text-xs font-bold text-amber-300 truncate">{telemetry.postgresRedisHealth}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Edge Resilience</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{telemetry.edgeResilienceScore}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Hexagonal Mirror</div>
            <div className="text-xs font-bold text-amber-300 truncate">{telemetry.hexagonalMirrorStatus}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Compliance</div>
            <div className="text-xs font-bold text-amber-300 truncate">{telemetry.regulatoryCompliance}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-amber-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Compass className="w-4 h-4 text-amber-400" />
          Roadmap - LuminaX Sovereign Governance Core
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 1: Normalización DB</span>
            Auditoría financiera y limpieza de logs.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 2: Event Mesh</span>
            Captura de acuerdos, aclaratorias y demoras.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 3: Analítica Normativa</span>
            Detección de malas interpretaciones financieras.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 4: Resiliencia Edge</span>
            Monitoreo continuo y failover automatizado.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 5: Dashboard Ejecutivo</span>
            Cumplimiento regulatorio y soberanía total.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-amber-500/10 flex items-start gap-3 font-mono">
        <FileCheck2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong>Gobernanza Financiera & Resiliencia Edge Inmutable:</strong> La arquitectura hexagonal desacopla el núcleo financiero de las fuentes de datos externas, garantizando auditorías tipo 'Mirror' con trazabilidad absoluta y mitigación proactiva mediante conmutación por error en tiempo real.
        </div>
      </div>
    </div>
  );
};
