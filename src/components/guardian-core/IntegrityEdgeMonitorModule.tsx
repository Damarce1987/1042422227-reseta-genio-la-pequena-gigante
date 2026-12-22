import React, { useState } from 'react';
import { 
  Globe, 
  ShieldAlert, 
  Server, 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  RefreshCw, 
  Network, 
  Zap, 
  Lock,
  Radio,
  SlidersHorizontal
} from 'lucide-react';
import { 
  EdgeServerNode, 
  EdgeIntrusionAlert, 
  INITIAL_EDGE_NODES, 
  INITIAL_INTRUSION_ALERTS 
} from '../../services/guardianCoreService';

export const IntegrityEdgeMonitorModule: React.FC = () => {
  const [nodes, setNodes] = useState<EdgeServerNode[]>(INITIAL_EDGE_NODES);
  const [alerts, setAlerts] = useState<EdgeIntrusionAlert[]>(INITIAL_INTRUSION_ALERTS);
  const [isSimulatingIntrusion, setIsSimulatingIntrusion] = useState<boolean>(false);
  const [wireguardMeshActive, setWireguardMeshActive] = useState<boolean>(true);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const notify = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 3800);
  };

  const handleSimulateIntrusion = () => {
    setIsSimulatingIntrusion(true);
    notify('⚡ Inyectando sonda pasiva de prueba en red perimetral Anycast de Fly.io...');

    setTimeout(() => {
      const regions = ['iad', 'fra', 'gru', 'bog', 'nrt'];
      const randomRegion = regions[Math.floor(Math.random() * regions.length)];
      const targetNode = nodes.find(n => n.region === randomRegion) || nodes[0];

      const newAlert: EdgeIntrusionAlert = {
        id: `ALT-${Math.floor(8800 + Math.random() * 1200)}`,
        timestamp: new Date().toLocaleTimeString() + `.${Math.floor(100 + Math.random() * 899)}`,
        sourceEdgeRegion: randomRegion,
        nodeName: targetNode.id,
        vector: 'Intento de fingerprinting de kernel y mapeo de puertos TLS',
        severity: Math.random() > 0.5 ? 'HIGH' : 'MEDIUM',
        status: 'DEFLECTED_TO_HONEYPOT',
        latencySubMs: +(Math.random() * 0.2 + 0.1).toFixed(2),
        actionTaken: 'Desviado a señuelo volátil en memoria; ruta bloqueada en WireGuard'
      };

      setAlerts(prev => [newAlert, ...prev.slice(0, 7)]);
      setIsSimulatingIntrusion(false);
      notify(`🚨 Intrusión detectada y mitigada en nodo ${targetNode.id} en ${newAlert.latencySubMs}ms.`);
    }, 1100);
  };

  const toggleNodeIsolation = (nodeId: string) => {
    setNodes(prev => prev.map(n => {
      if (n.id === nodeId) {
        const nextStatus = n.status === 'HEALTHY' ? 'ISOLATED' : 'HEALTHY';
        notify(`Nodo ${n.id} cambiado a estado: ${nextStatus}`);
        return { ...n, status: nextStatus };
      }
      return n;
    }));
  };

  return (
    <div id="integrity-edge-monitor-module" className="space-y-6">
      <div className="p-5 md:p-6 rounded-2xl bg-zinc-900/80 border border-blue-500/30 backdrop-blur-md">
        {/* Module Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/40">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">Paso 3 del Roadmap</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-blue-500/20 text-blue-300 font-mono border border-blue-500/30 flex items-center gap-1">
                  <Activity className="w-3 h-3 animate-pulse" /> EDGE MESH ACTIVA
                </span>
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">Monitoreo de Integridad y Alertas de Intrusión Pasiva</h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="simulate-intrusion-btn"
              onClick={handleSimulateIntrusion}
              disabled={isSimulatingIntrusion}
              className="px-3.5 py-2 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/40 text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              <Zap className={`w-3.5 h-3.5 ${isSimulatingIntrusion ? 'animate-spin text-yellow-400' : ''}`} />
              {isSimulatingIntrusion ? 'Analizando...' : 'Simular Sonda Pasiva'}
            </button>
          </div>
        </div>

        {/* Global Edge Node Mesh */}
        <div className="mt-5">
          <div className="flex items-center justify-between pb-2 text-xs font-mono text-white/50">
            <span>Servidores Edge en Fly.io con Malla Cifrada WireGuard 6PN</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Aislamiento de Red Activo
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 font-mono text-xs">
            {nodes.map((node) => (
              <div 
                key={node.id} 
                className={`p-3.5 rounded-xl border transition-all ${
                  node.status === 'HEALTHY' 
                    ? 'bg-black/50 border-white/10 hover:border-blue-500/30' 
                    : 'bg-rose-950/20 border-rose-500/40'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-white uppercase text-[11px]">{node.region}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                    node.status === 'HEALTHY' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                  }`}>
                    {node.status}
                  </span>
                </div>

                <p className="text-[11px] text-white/70 truncate">{node.city}</p>

                <div className="mt-2.5 pt-2 border-t border-white/10 space-y-1 text-[10px] text-white/40">
                  <div className="flex justify-between">
                    <span>Latencia:</span>
                    <span className="text-cyan-300 font-bold">{node.latencyMs} ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Instancias:</span>
                    <span className="text-white/80">{node.activeInstances} Rust VMM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Purga RAM:</span>
                    <span className="text-teal-300">c/{node.ephemeralRamWipeIntervalSec}s</span>
                  </div>
                </div>

                <button
                  onClick={() => toggleNodeIsolation(node.id)}
                  className="mt-2.5 w-full py-1 text-[10px] rounded bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition-colors"
                >
                  {node.status === 'HEALTHY' ? 'Aislar Nodo' : 'Reconectar'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Real-time Passive Intrusion Alerts Feed */}
        <div className="mt-6">
          <div className="flex items-center justify-between pb-2 text-xs font-mono text-white/50">
            <span>Alertas de Detección de Intrusión Pasiva (Latencia Sub-milisegundo)</span>
            <span className="text-cyan-300">Respuesta Automática en Axum</span>
          </div>

          <div className="space-y-2.5 font-mono text-xs">
            {alerts.map((alt) => (
              <div 
                key={alt.id}
                className="p-3.5 rounded-xl bg-black/40 border border-white/10 hover:border-blue-500/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      alt.severity === 'CRITICAL' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                      alt.severity === 'HIGH' ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30' :
                      'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}>
                      {alt.severity}
                    </span>
                    <span className="text-white font-bold">{alt.vector}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-white/40">
                    <span>ID: <strong className="text-white/70">{alt.id}</strong></span>
                    <span>Hora: {alt.timestamp}</span>
                    <span>Nodo: <strong className="text-blue-300">{alt.nodeName}</strong> ({alt.sourceEdgeRegion})</span>
                    <span>Latencia: <strong className="text-emerald-400">{alt.latencySubMs} ms</strong></span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-emerald-300 text-[11px] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {alt.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {statusMessage && (
          <div className="mt-4 p-3 rounded-xl bg-blue-950/40 border border-blue-500/40 text-xs font-mono text-blue-200 animate-fadeIn">
            {statusMessage}
          </div>
        )}
      </div>
    </div>
  );
};
