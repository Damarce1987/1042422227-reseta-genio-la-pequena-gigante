import React, { useState, useEffect } from 'react';
import { 
  Satellite, 
  Eye, 
  ShieldAlert, 
  Radio, 
  Layers, 
  Cpu, 
  Database, 
  Sliders, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Sparkles, 
  Lock, 
  Key, 
  EyeOff, 
  Server, 
  Boxes, 
  RefreshCw, 
  Zap, 
  Scale, 
  Compass, 
  Globe2, 
  Radar, 
  Fingerprint, 
  Flame, 
  Send, 
  Terminal, 
  Maximize2, 
  Crosshair, 
  Wifi, 
  ShieldCheck, 
  SlidersHorizontal,
  Navigation
} from 'lucide-react';
import { cn } from '../lib/utils';

export const ProyectoLuminaxNexus = () => {
  const [activeTab, setActiveTab] = useState<'SATELLITES' | 'DRONES' | 'AEGIS_DEFENSE' | 'SENTINEL_NEXUS' | 'ANGEL_EYE' | 'FREQUENCY_FILTER'>('SATELLITES');

  // 1. Virtual Satellites State
  const [satellites, setSatellites] = useState([
    { id: 'SAT-LUM-01', name: 'Lumina Sentinel Alpha', orbit: 'LEO 550km', inclination: '53.2°', status: 'Enlazado', latency: '1.2ms', resolution: '0.15m Espectral', zkpVerified: true },
    { id: 'SAT-LUM-02', name: 'GeoPulse Orion Beta', orbit: 'SSO 620km', inclination: '97.8°', status: 'Enlazado', latency: '1.8ms', resolution: '0.22m Térmico', zkpVerified: true },
    { id: 'SAT-LUM-03', name: 'Aegis Quantum-Orbit', orbit: 'MEO 20,200km', inclination: '55.0°', status: 'Sincronizado', latency: '4.1ms', resolution: 'Radárico SAR', zkpVerified: true }
  ]);
  const [isScanningSatellites, setIsScanningSatellites] = useState(false);

  // 2. Virtual Drones (Local NPU Inference Autonomous Swarm)
  const [drones, setDrones] = useState([
    { id: 'DRN-VX-101', squad: 'Enjambre Halcón 1', altitude: '120m AGL', battery: 94, autonomy: 'NPU Edge Local', speed: '48 km/h', task: 'Patrullaje Bio-Ambiental', status: 'Activo' },
    { id: 'DRN-VX-102', squad: 'Enjambre Halcón 1', altitude: '115m AGL', battery: 89, autonomy: 'NPU Edge Local', speed: '52 km/h', task: 'Inspección Infraestructura Crítica', status: 'Activo' },
    { id: 'DRN-VX-204', squad: 'Enjambre Águila 2', altitude: '300m AGL', battery: 97, autonomy: 'NPU Edge Local', speed: '70 km/h', task: 'Vigilancia Ética de Costas', status: 'En Ruta' }
  ]);
  const [isDeployingDroneMission, setIsDeployingDroneMission] = useState(false);

  // 3. AEGIS System (Reactive AI Defense Protocol)
  const [aegisDefenseLevel, setAegisDefenseLevel] = useState<'NOMINAL' | 'DEFENSIVE_SHIELD' | 'MAXIMUM_ISOLATION'>('NOMINAL');
  const [activeThreatsIntercepted, setActiveThreatsIntercepted] = useState(148);
  const [isTriggeringAegisShield, setIsTriggeringAegisShield] = useState(false);

  // 4. Sentinel Nexus (NATS JetStream Event Bus)
  const [natsEventsCount, setNatsEventsCount] = useState(482910);
  const [streamTopics, setStreamTopics] = useState([
    { subject: 'telemetry.satellites.orbit', messagesPerSec: '12.4k msg/s', retention: 'Qdrant + TimescaleDB', lag: '0.2ms' },
    { subject: 'edge.drones.npu_inference', messagesPerSec: '8.7k msg/s', retention: 'Qdrant Vector Cluster', lag: '0.4ms' },
    { subject: 'aegis.security.alerts', messagesPerSec: '1.1k msg/s', retention: 'TimescaleDB Timeseries', lag: '0.1ms' },
    { subject: 'user.thought_echoes.mirror', messagesPerSec: '18.9k msg/s', retention: 'Memoria Volátil Efímera', lag: '0.05ms' }
  ]);

  // 5. Ojo del Ángel (Angel's Eye - Differential Privacy Image Processing)
  const [differentialPrivacyEpsilon, setDifferentialPrivacyEpsilon] = useState(0.12);
  const [anonymizationLevel, setAnonymizationLevel] = useState(100);
  const [isPurgingAngelEyeBuffer, setIsPurgingAngelEyeBuffer] = useState(false);

  // 6. Frequency Filter & Sovereign Data Control
  const [frequencyFilterHz, setFrequencyFilterHz] = useState(96);
  const [dataPassThroughRate, setDataPassThroughRate] = useState(78);
  const [zeroCloudIntentPersistence, setZeroCloudIntentPersistence] = useState(true);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const handleScanSatellites = () => {
    setIsScanningSatellites(true);
    showToast('🛰️ Sincronizando gemelos digitales de Satélites Virtuales con NATS JetStream...');
    setTimeout(() => {
      setIsScanningSatellites(false);
      showToast('✅ Constelación enlazada: Verificación ZKP de telemetría orbital completada.');
    }, 1200);
  };

  const handleDeployDroneMission = () => {
    setIsDeployingDroneMission(true);
    showToast('🛸 Actualizando vectores de enjambre de drones con inferencia local NPU...');
    setTimeout(() => {
      setIsDeployingDroneMission(false);
      showToast('✨ Enjambre sincronizado con la red Sentinel Nexus en K3s Edge.');
    }, 1100);
  };

  const handleToggleAegis = () => {
    setIsTriggeringAegisShield(true);
    showToast('🛡️ Reconfigurando protocolo reactivo AEGIS de defensa perimetral...');
    setTimeout(() => {
      setIsTriggeringAegisShield(false);
      setAegisDefenseLevel(prev => prev === 'NOMINAL' ? 'DEFENSIVE_SHIELD' : prev === 'DEFENSIVE_SHIELD' ? 'MAXIMUM_ISOLATION' : 'NOMINAL');
      setActiveThreatsIntercepted(prev => prev + 12);
      showToast('⚡ Protocolo AEGIS actualizado: Contratos inteligentes de ejecución segura verificados.');
    }, 1300);
  };

  const handlePurgeAngelEye = () => {
    setIsPurgingAngelEyeBuffer(true);
    showToast('👁️ Ojo del Ángel: Purgando buffer de visión computacional y validando Privacidad Diferencial...');
    setTimeout(() => {
      setIsPurgingAngelEyeBuffer(false);
      showToast('🪞 Privacidad Diferencial (ε=0.12): Identidades anonimizadas en origen.');
    }, 900);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-indigo-950/50 via-slate-950/85 to-black/95 border border-indigo-500/30 shadow-[0_20px_60px_rgba(99,102,241,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-indigo-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-600 to-blue-800 flex items-center justify-center shadow-lg shrink-0 border border-white/20">
            <Radio className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/30">
                PROYECTO LUMINAX-NEXUS
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                INTELLIGENCE & REAL-TIME ETHICAL SURVEILLANCE
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Proyecto LUMINAX-NEXUS
            </h3>
            <p className="text-xs text-white/60">Ecosistema de Inteligencia Descentralizada y Vigilancia Ética en Tiempo Real.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">BUS NATS JETSTREAM</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-indigo-400 font-mono">{(natsEventsCount / 1000).toFixed(1)}k</span>
              <span className="text-xs font-semibold text-teal-400">msg/s persistidos</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-indigo-500/20 text-indigo-300 border-indigo-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
            <span>K3s EDGE FEDERADO</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe2, label: 'Frontend Interface', value: 'Next.js 14 + Three.js 3D' },
          { icon: Cpu, label: 'Backend Concurrency', value: 'Rust (Tokio) EDA Services' },
          { icon: Database, label: 'Vector & Telemetry DB', value: 'Qdrant + TimescaleDB' },
          { icon: Fingerprint, label: 'Sovereign Auth', value: 'ZKP + Self-Sovereign (SSI)' },
          { icon: Server, label: 'Deployment Matrix', value: 'K3s Edge Kubernetes' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-indigo-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-indigo-400" />
            Centro de Mando Soberano LUMINAX-NEXUS
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['SATELLITES', 'DRONES', 'AEGIS_DEFENSE', 'SENTINEL_NEXUS', 'ANGEL_EYE', 'FREQUENCY_FILTER'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-indigo-500 text-white shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'SATELLITES' ? '🛰️ Satélites Virtuales' : 
                 tab === 'DRONES' ? '🛸 Drones Virtuales' : 
                 tab === 'AEGIS_DEFENSE' ? '🛡️ Sistema AEGIS' : 
                 tab === 'SENTINEL_NEXUS' ? '⚡ Sentinel Nexus' : 
                 tab === 'ANGEL_EYE' ? '👁️ Ojo del Ángel' : '🎚️ Filtro de Frecuencia'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Satélites Virtuales mediante gemelos digitales de alta fidelidad */}
        {activeTab === 'SATELLITES' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Constelación de Satélites Virtuales (Gemelos Digitales 3D)</div>
                <div className="text-[10px] text-white/50">Mapeo orbital, telemetría espectral y encriptación de haz cuántico vía Three.js.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                ORBITAL TWINS: ONLINE
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {satellites.map((sat) => (
                <div key={sat.id} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-bold flex items-center gap-1.5">
                      <Satellite className="w-4 h-4 text-indigo-400" />
                      {sat.name}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                      {sat.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-[10px] text-white/60">
                    <div>Órbita: <span className="text-white font-bold">{sat.orbit}</span></div>
                    <div>Inclinación: <span className="text-white font-bold">{sat.inclination}</span></div>
                    <div>Resolución: <span className="text-teal-300 font-bold">{sat.resolution}</span></div>
                    <div>Latencia NATS: <span className="text-indigo-300 font-bold">{sat.latency}</span></div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[9px] text-emerald-300 bg-emerald-950/30 p-1.5 rounded border border-emerald-500/20">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>ZKP Identidad de Silicio Verificada</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleScanSatellites}
              disabled={isScanningSatellites}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <RefreshCw className={cn("w-4 h-4 text-white", isScanningSatellites && "animate-spin")} />
              {isScanningSatellites ? "SINCRONIZANDO HAZ ORBITAL..." : "SINCRONIZAR TELEMETRÍA ORBITAL Y RENDER THREE.JS"}
            </button>
          </div>
        )}

        {/* Tab 2: Drones Virtuales con vuelo autónomo impulsado por inferencia local */}
        {activeTab === 'DRONES' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Enjambre de Drones Virtuales con Inferencia NPU Local</div>
                <div className="text-[10px] text-white/50">Autonomía de vuelo local sin depender de comandos en la nube.</div>
              </div>
              <span className="text-[10px] text-teal-400 font-bold bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                EDGE AUTONOMY: 100%
              </span>
            </div>

            <div className="space-y-2">
              {drones.map((drn) => (
                <div key={drn.id} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <Navigation className="w-4 h-4 text-indigo-400" />
                      <span>{drn.id}</span>
                      <span className="text-[10px] text-indigo-300 font-mono">[{drn.squad}]</span>
                    </div>
                    <div className="text-[10px] text-white/60 mt-0.5">Misión: <span className="text-teal-300 font-bold">{drn.task}</span></div>
                    <div className="text-[9px] text-white/40 mt-0.5">Altitud: {drn.altitude} • Velocidad: {drn.speed} • Inferencia: <code className="text-indigo-300">{drn.autonomy}</code></div>
                  </div>
                  <div className="flex items-center gap-3 self-start sm:self-auto">
                    <div className="text-right">
                      <div className="text-[10px] text-white/50">Batería Cuántica</div>
                      <div className="text-xs font-bold text-emerald-400 font-mono">{drn.battery}%</div>
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {drn.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleDeployDroneMission}
              disabled={isDeployingDroneMission}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Zap className={cn("w-4 h-4 text-white", isDeployingDroneMission && "animate-spin")} />
              {isDeployingDroneMission ? "ACTUALIZANDO VECTORES NPU..." : "DESPLEGAR MISIÓN DE ENJAMBRE CON INFERENCIA EN EL BORDE"}
            </button>
          </div>
        )}

        {/* Tab 3: Sistema AEGIS: Protocolo de defensa reactiva basada en IA */}
        {activeTab === 'AEGIS_DEFENSE' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Sistema AEGIS: Protocolo de Defensa Reactiva Basada en IA</div>
                <div className="text-[10px] text-white/50">Neutralización autónoma de anomalías perimetrales mediante contratos inteligentes seguros.</div>
              </div>
              <span className="text-[10px] text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                AEGIS LEVEL: {aegisDefenseLevel}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Amenazas Interceptadas</div>
                <div className="text-xl font-bold text-indigo-400 font-mono">{activeThreatsIntercepted}</div>
                <div className="text-[9px] text-white/40">Respuesta sub-milisegundo Tokio</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Capa de Aislamiento</div>
                <div className="text-sm font-bold text-emerald-400 font-mono">MicroVM Firecracker</div>
                <div className="text-[9px] text-white/40">Entornos de arena efímeros</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Smart Contracts de Defensa</div>
                <div className="text-sm font-bold text-teal-300 font-mono">Verificados ZK-SNARKs</div>
                <div className="text-[9px] text-white/40">Garantía matemática de ejecución</div>
              </div>
            </div>

            <button
              onClick={handleToggleAegis}
              disabled={isTriggeringAegisShield}
              className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-700 hover:from-indigo-500 hover:to-purple-600 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <ShieldAlert className={cn("w-4 h-4 text-white", isTriggeringAegisShield && "animate-spin")} />
              {isTriggeringAegisShield ? "RECONFIGURANDO BLINDAJE AEGIS..." : "CONMUTAR MODO DE DEFENSA REACTIVA AEGIS"}
            </button>
          </div>
        )}

        {/* Tab 4: Sentinel Nexus: Bus de eventos distribuido para telemetría de baja latencia */}
        {activeTab === 'SENTINEL_NEXUS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Sentinel Nexus: Bus Distribuido NATS JetStream</div>
                <div className="text-[10px] text-white/50">Persistencia y distribución de flujos de telemetría de ultra baja latencia.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                JETSTREAM CLUSTER: HEALTHY
              </span>
            </div>

            <div className="space-y-2">
              {streamTopics.map((topic) => (
                <div key={topic.subject} className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-white font-mono flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-indigo-400" />
                      <span>{topic.subject}</span>
                    </div>
                    <div className="text-[10px] text-white/50 mt-0.5">Destino: <span className="text-teal-300 font-bold">{topic.retention}</span></div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-[9px] text-white/40">Throughput</div>
                      <div className="text-xs font-bold text-indigo-300">{topic.messagesPerSec}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[9px] text-white/40">Lag</div>
                      <div className="text-xs font-bold text-emerald-400 font-mono">{topic.lag}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Ojo del Ángel: Módulo de procesamiento de imagen privada con privacidad diferencial */}
        {activeTab === 'ANGEL_EYE' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Ojo del Ángel: Módulo de Visión Computacional Ética</div>
                <div className="text-[10px] text-white/50">Procesamiento de imagen con Privacidad Diferencial (Differential Privacy) en origen.</div>
              </div>
              <span className="text-[10px] text-indigo-300 font-bold bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                ε = {differentialPrivacyEpsilon} (PRIVACIDAD ESTRICTA)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Índice de Anonimización</div>
                <div className="text-xl font-bold text-emerald-400 font-mono">{anonymizationLevel}%</div>
                <div className="text-[9px] text-white/40">Cero rasgos biométricos almacenados</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Vector de Visión</div>
                <div className="text-sm font-bold text-indigo-300 font-mono">Embebidos Qdrant</div>
                <div className="text-[9px] text-white/40">Búsqueda semántica abstracta</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Mecanismo de Ruido</div>
                <div className="text-sm font-bold text-teal-300 font-mono">Laplace / Gaussian</div>
                <div className="text-[9px] text-white/40">Privacidad diferencial matemática</div>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="font-bold text-white flex items-center gap-2">
                <Eye className="w-4 h-4 text-indigo-400" />
                Ofuscación en Silicio (NPU Local)
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                El flujo de vídeo satelital y de drones se anonimiza en el hardware de captura antes de emitir cualquier evento al bus NATS, garantizando que ninguna identidad civil sea reconstruible.
              </p>
            </div>

            <button
              onClick={handlePurgeAngelEye}
              disabled={isPurgingAngelEyeBuffer}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <EyeOff className={cn("w-4 h-4 text-white", isPurgingAngelEyeBuffer && "animate-spin")} />
              {isPurgingAngelEyeBuffer ? "PURGANDO Y VERIFICANDO EPSILON..." : "AUDITAR PRIVACIDAD DIFERENCIAL Y PURGAR BUFFERS"}
            </button>
          </div>
        )}

        {/* Tab 6: Filtro de Frecuencia para soberanía total del usuario sobre el flujo de datos */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Filtro de Frecuencia y Soberanía del Usuario</div>
                <div className="text-[10px] text-white/50">Control milimétrico sobre el flujo de datos y desacoplamiento de ecos de pensamiento.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                USER CONTROL: SOVEREIGN
              </span>
            </div>

            <div className="p-4 bg-indigo-950/20 rounded-xl border border-indigo-500/20 text-xs space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-indigo-200 font-bold flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-indigo-400" />
                  Calibrador de Frecuencia de Telemetría Soberana
                </span>
                <span className="text-[10px] text-indigo-300 font-mono font-bold">{frequencyFilterHz} Hz ACTIVOS</span>
              </div>
              <input 
                type="range"
                min="20"
                max="140"
                value={frequencyFilterHz}
                onChange={e => {
                  const val = parseInt(e.target.value);
                  setFrequencyFilterHz(val);
                  setDataPassThroughRate(Math.round((val / 140) * 100));
                }}
                className="w-full accent-indigo-400 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-white/40">
                <span>20 Hz (Modo Silencioso / Privacidad Extrema)</span>
                <span>140 Hz (Sincronización Total en Tiempo Real)</span>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Lock className="w-4 h-4 text-indigo-400" />
                  Privacidad del Yo: Cero Persistencia en la Nube
                </span>
                <span className="text-[10px] text-teal-300 font-mono font-bold">VOLÁTIL SESSION STORAGE</span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                La capa de abstracción de hardware simula chips dedicados (NPU/FPGA) para procesar los Ecos del Pensamiento únicamente en la memoria efímera del cliente, eliminando cualquier rastro de intenciones en la nube.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-indigo-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-indigo-400" />
          Roadmap Estratégico - Proyecto LUMINAX-NEXUS
        </div>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">1. Bus NATS</span>
            Diseño de bus de alta velocidad JetStream.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">2. Privacidad Ética</span>
            Anonimización y capa Mirror en origen.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">3. K3s Edge Nodes</span>
            Computación para gemelos digitales.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">4. Sentinel Nexus</span>
            Orquestado de telemetría en tiempo real.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">5. Filtro Frecuencia</span>
            Soberanía de acceso a datos de usuario.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">6. AEGIS & Ojo Ángel</span>
            Activación con smart contracts seguros.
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
