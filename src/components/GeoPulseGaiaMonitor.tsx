import React, { useState, useEffect } from 'react';
import { 
  Globe2, 
  Radio, 
  Activity, 
  Layers, 
  ShieldCheck, 
  Cpu, 
  Database, 
  Sliders, 
  Trash2, 
  AlertTriangle, 
  Zap, 
  RotateCcw, 
  BarChart3, 
  EyeOff, 
  Compass, 
  Sparkles, 
  Waves, 
  Clock, 
  CheckCircle2, 
  Terminal, 
  Mountain, 
  Satellite, 
  Server, 
  Lock, 
  RefreshCw,
  Wind
} from 'lucide-react';
import { cn } from '../lib/utils';

export const GeoPulseGaiaMonitor = () => {
  const [activeTab, setActiveTab] = useState<'TELEMETRY' | 'TECTONIC_DRIFT' | 'FREQUENCY_FILTER' | 'MIRROR_PRIVACY' | 'MINING_IMPACT'>('TELEMETRY');
  
  // Telemetry stream state
  const [isKafkaStreaming, setIsKafkaStreaming] = useState<boolean>(true);
  const [telemetryCount, setTelemetryCount] = useState<number>(14820);
  const [activeSatellites, setActiveSatellites] = useState<string[]>(['Sentinel-6 Michael Freilich', 'GRACE-FO Gravimetry', 'TerraSAR-X Interferometry', 'Copernicus GNSS Array']);

  // Continental Drift Vector Simulator
  const [selectedFaultLine, setSelectedFaultLine] = useState<'PACIFIC_RING' | 'SAN_ANDREAS' | 'ANDES_SUBDUCTION' | 'MID_ATLANTIC'>('ANDES_SUBDUCTION');
  const [driftRate, setDriftRate] = useState<{ vector: string; velocity: string; strainIndex: string; seismicProbability: string }>({
    vector: 'N 78° E',
    velocity: '63.4 mm/año',
    strainIndex: '0.042 µstrain/mes',
    seismicProbability: 'Baja (Acumulación Elástica Normal)'
  });

  // Frequency Filter Slider
  const [frequencyFilterHz, setFrequencyFilterHz] = useState<number>(84);

  // Mirroring Ephemeral Privacy & Echoes of Thought state
  const [ephemeralThoughts, setEphemeralThoughts] = useState<Array<{ id: string; timestamp: string; channel: string; status: string }>>([
    { id: 'echo-902', timestamp: 'Hace 4s', channel: 'Tectonic InSAR Query', status: 'En Memoria Volátil (Sin persistencia)' },
    { id: 'echo-903', timestamp: 'Hace 12s', channel: 'Mineral Anomaly Filter', status: 'Depurado automáticamente' }
  ]);
  const [mirrorPurgeTriggered, setMirrorPurgeTriggered] = useState<boolean>(false);

  // Mining & Environmental Impact State
  const [miningZone, setMiningZone] = useState<'ANDES_COPPER' | 'ATACAMA_LITHIUM' | 'CARAJAS_IRON'>('ANDES_COPPER');

  // Notifications
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  useEffect(() => {
    if (!isKafkaStreaming) return;
    const interval = setInterval(() => {
      setTelemetryCount(prev => prev + Math.floor(Math.random() * 8) + 3);
    }, 1500);
    return () => clearInterval(interval);
  }, [isKafkaStreaming]);

  const handlePurgeEchoes = () => {
    setMirrorPurgeTriggered(true);
    setEphemeralThoughts([]);
    showNotification('🧹 Protocolo "Acting as a Mirror": Memoria RAM volátil purgada. Cero trazas ni intenciones persistidas.');
    setTimeout(() => {
      setMirrorPurgeTriggered(false);
    }, 2000);
  };

  const handleRecalculateVectors = () => {
    showNotification('🛰️ Algoritmo Go/NestJS recalculando tensores de deformación cortical en TimescaleDB...');
    setTimeout(() => {
      showNotification('✅ Correlación tectónica completada con precisión submilimétrica.');
    }, 1000);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-emerald-950/40 via-black/85 to-black/95 border border-emerald-500/30 shadow-[0_20px_60px_rgba(16,185,129,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-emerald-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-600 to-cyan-700 flex items-center justify-center shadow-lg shrink-0">
            <Globe2 className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                GEOPULSE GAIA MONITOR 2026
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                EVENT-DRIVEN KAFKA INGESTION • TIMESCALEDB
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              GeoPulse Gaia Monitor 2026
            </h3>
            <p className="text-xs text-white/60">Monitoreo geodinámico predictivo y resiliencia tectónica con privacidad ética.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">INGESTA DE TELEMETRÍA (KAFKA)</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-emerald-400 font-mono">{telemetryCount.toLocaleString()} pts/s</span>
              <span className="text-xs font-semibold text-teal-400">Live</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-emerald-500/20 text-emerald-300 border-emerald-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>ETHICAL MIRRORING</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Architectural Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Next.js 14 + Tailwind + Framer Motion' },
          { icon: Cpu, label: 'Backend Ingestion', value: 'Node.js (NestJS) + Go Microservices' },
          { icon: Database, label: 'Geo Time-Series', value: 'TimescaleDB (Hypertable Telemetry)' },
          { icon: Lock, label: 'Auth & ZK Privacy', value: 'OAuth 2.0 + Zero-Knowledge Encryption' },
          { icon: Server, label: 'Orchestration', value: 'Kubernetes on AWS + Terraform IaC' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-emerald-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Navigation Control Tabs */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            Consola Geodinámica & Paradigma Espejo
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['TELEMETRY', 'TECTONIC_DRIFT', 'FREQUENCY_FILTER', 'MIRROR_PRIVACY', 'MINING_IMPACT'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-emerald-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'TELEMETRY' ? '🛰️ Telemetría Satelital Kafka' : 
                 tab === 'TECTONIC_DRIFT' ? '🌋 Movimiento Continental' : 
                 tab === 'FREQUENCY_FILTER' ? '🎛️ Filtro de Frecuencia' : 
                 tab === 'MIRROR_PRIVACY' ? '🪞 Privacidad del Yo (Espejo)' : '⛏️ Impacto Minero y Ambiental'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Ingesta de Telemetría Satelital en Tiempo Real mediante Kafka */}
        {activeTab === 'TELEMETRY' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-emerald-300 font-bold">Bus de Eventos Distribuido Kafka (Ingesta Satelital Asíncrona)</div>
                <div className="text-[10px] text-white/50">Pipelines de microservicios en Go procesando flujos InSAR y espectrometría orbital.</div>
              </div>
              <button
                onClick={() => setIsKafkaStreaming(!isKafkaStreaming)}
                className={cn(
                  "text-[10px] font-bold px-2.5 py-1 rounded border transition-all cursor-pointer flex items-center gap-1.5",
                  isKafkaStreaming ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : "bg-red-500/20 text-red-300 border-red-500/40"
                )}
              >
                <Radio className={cn("w-3 h-3", isKafkaStreaming && "animate-pulse text-emerald-400")} />
                {isKafkaStreaming ? "KAFKA CLUSTER ONLINE" : "STREAM EN PAUSA"}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              {activeSatellites.map((sat, idx) => (
                <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Satellite className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-mono">LINK 100%</span>
                  </div>
                  <div className="text-xs font-bold text-white truncate">{sat}</div>
                  <div className="text-[9px] text-white/50">Tópico Kafka: <code className="text-emerald-300">geo.telemetry.sat-{idx + 1}</code></div>
                  <div className="text-[9px] text-teal-400 flex items-center justify-between pt-1 border-t border-white/5">
                    <span>Latencia:</span>
                    <strong>{18 + idx * 4} ms</strong>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-emerald-950/25 rounded-xl border border-emerald-500/20 text-xs space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-emerald-200 font-bold flex items-center gap-1.5">
                  <Server className="w-4 h-4 text-emerald-400" />
                  Arquitectura Dirigida por Eventos (EDA) en AWS EKS
                </span>
                <span className="text-[10px] text-teal-400 font-mono">AUTOSCALING K8S NODES</span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                Los paquetes de telemetría son particionados por coordenadas geohash y consumidos de forma concurrente por workers de Go optimizados con concurrencia sin bloqueo (Goroutines).
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: Algoritmo de Análisis de Movimiento Continental */}
        {activeTab === 'TECTONIC_DRIFT' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-emerald-300 font-bold">Algoritmo de Movimiento Continental y Deformación Litosférica</div>
                <div className="text-[10px] text-white/50">Análisis tensorial geodésico calibrado con interferometría de radar diferencial.</div>
              </div>
              <div className="flex gap-1">
                {(['ANDES_SUBDUCTION', 'PACIFIC_RING', 'SAN_ANDREAS', 'MID_ATLANTIC'] as const).map(fault => (
                  <button
                    key={fault}
                    onClick={() => {
                      setSelectedFaultLine(fault);
                      if (fault === 'ANDES_SUBDUCTION') {
                        setDriftRate({ vector: 'N 78° E', velocity: '63.4 mm/año', strainIndex: '0.042 µstrain/mes', seismicProbability: 'Baja (Acumulación Elástica Normal)' });
                      } else if (fault === 'PACIFIC_RING') {
                        setDriftRate({ vector: 'NW 45°', velocity: '81.2 mm/año', strainIndex: '0.089 µstrain/mes', seismicProbability: 'Moderada (Monitoreo Sísmico Continuo)' });
                      } else if (fault === 'SAN_ANDREAS') {
                        setDriftRate({ vector: 'NW 32°', velocity: '35.0 mm/año', strainIndex: '0.051 µstrain/mes', seismicProbability: 'Estable (Régimen Transcurrente)' });
                      } else {
                        setDriftRate({ vector: 'E-W Divergente', velocity: '24.1 mm/año', strainIndex: '0.018 µstrain/mes', seismicProbability: 'Mínima (Apertura Oceánica)' });
                      }
                    }}
                    className={cn(
                      "px-2 py-0.5 text-[9px] rounded font-bold cursor-pointer transition-all",
                      selectedFaultLine === fault ? "bg-emerald-500 text-black" : "bg-white/5 text-white/60 hover:text-white"
                    )}
                  >
                    {fault === 'ANDES_SUBDUCTION' ? 'Subducción Nazca-Andes' : fault === 'PACIFIC_RING' ? 'Cinturón Pacífico' : fault === 'SAN_ANDREAS' ? 'Falla San Andrés' : 'Dorsal Mesoatlántica'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Vector de Desplazamiento</div>
                <div className="text-xl font-bold text-emerald-400 font-mono flex items-center justify-between">
                  <span>{driftRate.vector}</span>
                  <Compass className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-[9px] text-white/40">Azimut litosférico corregido</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Velocidad de Corrimiento</div>
                <div className="text-xl font-bold text-teal-400 font-mono">{driftRate.velocity}</div>
                <div className="text-[9px] text-white/40">Promedio anualizado GPS/InSAR</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Tasa de Deformación Tensorial</div>
                <div className="text-xl font-bold text-cyan-400 font-mono">{driftRate.strainIndex}</div>
                <div className="text-[9px] text-white/40">Cálculo de estrés elástico</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Evaluación de Riesgo</div>
                <div className="text-xs font-bold text-emerald-300 font-mono leading-tight">{driftRate.seismicProbability}</div>
                <div className="text-[9px] text-white/40">Modelado predictivo TimescaleDB</div>
              </div>
            </div>

            <button
              onClick={handleRecalculateVectors}
              className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <RefreshCw className="w-4 h-4 text-black" />
              RECALCULAR CORRIMIENTOS TECTÓNICOS (MICROSERVICIOS GO)
            </button>
          </div>
        )}

        {/* Tab 3: Filtro de Frecuencia para Control de Flujo de Datos por el Usuario */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-4">
            <div className="text-xs text-emerald-300 font-bold">Filtro de Frecuencia para Control Soberano del Flujo de Datos</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-emerald-400" />
                  Sintonización de Ancho de Banda y Aislamiento de Señal
                </span>
                <span className="text-[10px] text-emerald-300 font-mono font-bold">{frequencyFilterHz} Hz (PASA-BANDA GEODINÁMICO)</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed font-sans">
                Permite al usuario modular la resolución y granularidad de la telemetría transferida desde los satélites hacia el cliente, impidiendo la captura masiva no autorizada de metadatos ambientales.
              </p>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Filtro de Ruido y Frecuencia de Muestreo:</span>
                  <span className="text-emerald-300 font-bold">{frequencyFilterHz} Hz de Corte</span>
                </div>
                <input 
                  type="range"
                  min="10"
                  max="120"
                  value={frequencyFilterHz}
                  onChange={e => setFrequencyFilterHz(parseInt(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-white/40">
                  <span>10 Hz (Monitoreo Pasivo / Máxima Privacidad)</span>
                  <span>120 Hz (Monitoreo Ultra-Rápido Tectónico)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Almacenamiento Efímero de Ecos de Pensamiento sin Persistencia de Intención */}
        {activeTab === 'MIRROR_PRIVACY' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-emerald-300 font-bold">Paradigma 'Acting as a Mirror': Almacenamiento Efímero de Ecos de Pensamiento</div>
                <div className="text-[10px] text-white/50">El usuario interactúa como un espejo: las consultas se procesan en RAM volátil y se destruyen sin persistir intenciones personales.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                ZERO INTENTION STORAGE
              </span>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <EyeOff className="w-4 h-4 text-emerald-400" />
                  Ecos de Pensamiento en Memoria Efímera (RAM Volátil)
                </div>
                <button
                  onClick={handlePurgeEchoes}
                  disabled={mirrorPurgeTriggered || ephemeralThoughts.length === 0}
                  className="px-3 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 rounded-lg text-[10px] font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 transition-all"
                >
                  <Trash2 className="w-3 h-3 text-red-400" />
                  PURGAR ECOS MANUALMENTE
                </button>
              </div>

              {ephemeralThoughts.length > 0 ? (
                <div className="space-y-2">
                  {ephemeralThoughts.map((echo) => (
                    <div key={echo.id} className="p-2.5 bg-black/40 rounded-lg border border-white/5 flex items-center justify-between text-[10px]">
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-400 font-mono font-bold">{echo.id}</span>
                        <span className="text-white/80">{echo.channel}</span>
                        <span className="text-white/40">({echo.timestamp})</span>
                      </div>
                      <span className="text-teal-300 font-mono">{echo.status}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-xs text-white/50 bg-black/30 rounded-lg border border-dashed border-white/10">
                  ✨ Memoria volátil completamente limpia. Cero intenciones ni metadatos guardados.
                </div>
              )}

              <div className="p-2.5 bg-emerald-950/20 rounded-lg border border-emerald-500/20 text-[10px] text-emerald-300/80 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Garantía Criptográfica: Los tokens de sesión ZKP invalidan cualquier relación causal entre la consulta y el perfil del usuario.</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Módulo de Reporte de Impacto Minero y Ambiental */}
        {activeTab === 'MINING_IMPACT' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-emerald-300 font-bold">Módulo de Reporte de Impacto Minero y Resiliencia Ecológica</div>
                <div className="text-[10px] text-white/50">Detección de corrimientos de relaves, estrés hídrico y subsidencia de suelos.</div>
              </div>
              <div className="flex gap-1">
                {(['ANDES_COPPER', 'ATACAMA_LITHIUM', 'CARAJAS_IRON'] as const).map(zone => (
                  <button
                    key={zone}
                    onClick={() => setMiningZone(zone)}
                    className={cn(
                      "px-2 py-0.5 text-[9px] rounded font-bold cursor-pointer transition-all",
                      miningZone === zone ? "bg-emerald-500 text-black" : "bg-white/5 text-white/60 hover:text-white"
                    )}
                  >
                    {zone === 'ANDES_COPPER' ? 'Cobre Andes Centrales' : zone === 'ATACAMA_LITHIUM' ? 'Litio Cuenca Atacama' : 'Hierro Carajás'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1.5">
                <div className="text-[10px] text-white/50">Estabilidad de Presas de Relave</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">99.8% Estructural</div>
                <div className="text-[9px] text-white/40">Micro-desplazamientos dentro de tolerancia</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1.5">
                <div className="text-[10px] text-white/50">Índice de Estrés Hídrico y Suelos</div>
                <div className="text-lg font-bold text-teal-400 font-mono">Bajo Impacto Acuífero</div>
                <div className="text-[9px] text-white/40">Espectrometría satelital multiespectral</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1.5">
                <div className="text-[10px] text-white/50">Tasa de Subsidencia Local</div>
                <div className="text-lg font-bold text-cyan-400 font-mono">-1.8 mm/semestre</div>
                <div className="text-[9px] text-white/40">Control de asentamiento geotécnico</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Roadmap 2026 Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-emerald-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-400" />
          Roadmap Estratégico - GeoPulse Gaia Monitor 2026
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">1. Bus Distribuido</span>
            Configuración de Kafka para ingesta de satélites en tiempo real.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">2. Filtrado Ético</span>
            Procesamiento de señales con control de frecuencia por el usuario.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">3. Motor de Corrimientos</span>
            Detección de desplazamientos tectónicos y corrimientos minerales.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">4. Dashboard Geológico</span>
            Visualización predictiva de series temporales con TimescaleDB.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">5. Privacidad del Yo</span>
            Aislamiento 'Acting as a Mirror' y purga de trazas e intenciones.
          </div>
        </div>
      </div>

      {notification && (
        <div className="p-3 bg-emerald-950/90 border border-emerald-500/40 rounded-xl text-emerald-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{notification}</span>
        </div>
      )}
    </div>
  );
};
