import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, Shield, Waves, Radio, EyeOff, Sparkles, Terminal, 
  Layers, Lock, Database, Compass, RefreshCw, Cpu, CheckCircle2,
  Sliders, Globe, Zap, AlertTriangle, FileText
} from 'lucide-react';

interface GeoFrequencyDataPoint {
  id: string;
  timestamp: string;
  nodeName: string;
  frequencyHz: number;
  depthMeters: number;
  extremophileBioSign: string;
  signalIntegrity: number;
  mirrorShielded: boolean;
  spectrumBand: 'Schumann' | 'Geomagnética' | 'Bio-PreDámica' | 'Telúrica Profunda';
}

const INITIAL_NODES = [
  { name: 'Nodo Anclaje Alpha - Salar de Atacama', depth: 420, freq: 7.83, bio: 'Halomonas ancestralis (Pre-dámica)', band: 'Schumann' as const },
  { name: 'Nodo Blindado Gamma - Fosa Marianas Borde', depth: 3100, freq: 14.1, bio: 'Pyrococcus barophilus v4', band: 'Geomagnética' as const },
  { name: 'Nodo Antártico Vostok-Zero', depth: 850, freq: 20.3, bio: 'Archaea Methanogen V-0', band: 'Bio-PreDámica' as const },
  { name: 'Nodo Gran Cañón Telúrico', depth: 610, freq: 3.2, bio: 'Deinococcus radiodurans Geo-X', band: 'Telúrica Profunda' as const },
];

export const ProyectoLuminaGeoResonancia: React.FC = () => {
  const [activeFrequencyFilter, setActiveFrequencyFilter] = useState<number>(75);
  const [filterNoiseThreshold, setFilterNoiseThreshold] = useState<number>(42);
  const [isMirrorIsolationActive, setIsMirrorIsolationActive] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'geofreq' | 'extremophiles' | 'mirror' | 'telemetry' | 'roadmap'>('geofreq');
  const [selectedNodeIndex, setSelectedNodeIndex] = useState<number>(0);
  const [simulationRunning, setSimulationRunning] = useState<boolean>(true);
  const [thoughtEchoPurgedCount, setThoughtEchoPurgedCount] = useState<number>(18420);
  const [activeSensorsCount] = useState<number>(14);

  // Spectral bar simulation state
  const [spectrumBars, setSpectrumBars] = useState<number[]>(() => 
    Array.from({ length: 24 }, () => Math.floor(Math.random() * 60) + 20)
  );

  // Live real-time tick for telemetry
  useEffect(() => {
    if (!simulationRunning) return;
    const interval = setInterval(() => {
      setSpectrumBars(prev => 
        prev.map(val => {
          const delta = (Math.random() - 0.48) * 14;
          return Math.max(10, Math.min(100, Math.round(val + delta)));
        })
      );
      setThoughtEchoPurgedCount(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 1200);

    return () => clearInterval(interval);
  }, [simulationRunning]);

  const currentNode = INITIAL_NODES[selectedNodeIndex];

  return (
    <div id="lumina-geo-resonancia-root" className="w-full rounded-2xl bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border border-emerald-500/30 p-6 md:p-8 shadow-2xl text-slate-100 font-sans relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none -z-0" />

      {/* Header bar */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 tracking-wider uppercase">
              Observación No Invasiva
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-400 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Mirroring Activo · Cero Persistencia
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mt-1.5 flex items-center gap-2">
            Proyecto Lumina Core: Geo-Resonancia Ancestral
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Arquitectura de observación no invasiva para el estudio de frecuencias extremófilas y nodos de energía terrestre sin interacción con nodos agresivos.
          </p>
        </div>

        {/* Global Action Status */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          <button
            onClick={() => setSimulationRunning(!simulationRunning)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium flex items-center gap-2 border transition-all ${
              simulationRunning 
                ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900/60' 
                : 'bg-amber-950/60 text-amber-300 border-amber-500/40 hover:bg-amber-900/60'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            {simulationRunning ? 'Sonda en Vivo: ACTIVA' : 'Sonda en Pausa'}
          </button>
          <div className="bg-slate-900/90 border border-slate-700/80 px-3 py-1.5 rounded-lg text-right">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Ecos Purgados</span>
            <span className="text-xs font-mono font-bold text-teal-400">
              {thoughtEchoPurgedCount.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation tabs */}
      <div className="relative z-10 flex flex-wrap items-center gap-2 mt-6 border-b border-slate-800 pb-3">
        {[
          { id: 'geofreq', label: 'Monitor Espectral 3D', icon: Waves },
          { id: 'extremophiles', label: 'Resonancia Extremófilos', icon: Compass },
          { id: 'mirror', label: 'Motor Espejo & Privacidad Ética', icon: EyeOff },
          { id: 'telemetry', label: 'Series Temporales QuestDB', icon: Database },
          { id: 'roadmap', label: 'Hitos Geológicos 2030', icon: Layers },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium flex items-center gap-2 transition-all ${
                isActive
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main Tab Contents */}
      <div className="relative z-10 mt-6 min-h-[420px]">
        {/* TAB 1: MONITOR ESPECTRAL */}
        {activeTab === 'geofreq' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Visualizador Espectral (Simulación Three.js / WebGL Spectrum) */}
            <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Waves className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-semibold text-white">Espectro de Frecuencia Terrestre (0.1 Hz - 120 Hz)</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  Filtro EM: {activeFrequencyFilter}%
                </div>
              </div>

              {/* Spectral Bars Waveform */}
              <div className="h-48 w-full bg-slate-950/90 rounded-lg p-4 flex items-end justify-between gap-1.5 border border-slate-800/80 relative overflow-hidden">
                {/* Reference Grid lines */}
                <div className="absolute inset-0 flex flex-col justify-between p-2 pointer-events-none opacity-20">
                  <div className="w-full border-b border-emerald-500/40 text-[9px] font-mono text-emerald-400">7.83 Hz (Pico Schumann Principal)</div>
                  <div className="w-full border-b border-teal-500/40 text-[9px] font-mono text-teal-400">14.1 Hz (Armónico Secundario)</div>
                  <div className="w-full border-b border-slate-500/40 text-[9px] font-mono text-slate-400">Piso de Ruido Térmico</div>
                </div>

                {spectrumBars.map((val, idx) => {
                  const isSchumann = idx === 6 || idx === 11;
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-1 z-10 group h-full justify-end">
                      <div 
                        className={`w-full rounded-t transition-all duration-300 ${
                          isSchumann 
                            ? 'bg-gradient-to-t from-emerald-600 via-emerald-400 to-teal-300 shadow-lg shadow-emerald-500/30' 
                            : 'bg-gradient-to-t from-slate-700 via-emerald-800/60 to-emerald-600/40 group-hover:bg-emerald-500/60'
                        }`}
                        style={{ height: `${val}%` }}
                      />
                      <span className="text-[9px] font-mono text-slate-500 group-hover:text-emerald-400 select-none">
                        {(idx * 4.5 + 2).toFixed(0)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Controles de Filtro de Frecuencia */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5 pt-4 border-t border-slate-800">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300 font-medium flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-emerald-400" />
                      Filtro Activo de Ruido Electromagnético
                    </span>
                    <span className="text-emerald-400 font-mono">{activeFrequencyFilter}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={activeFrequencyFilter}
                    onChange={(e) => setActiveFrequencyFilter(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                  />
                  <span className="text-[11px] text-slate-500 block mt-1">
                    Atenúa interferencias antropogénicas y radiofrecuencias de telecomunicaciones.
                  </span>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300 font-medium flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-teal-400" />
                      Umbral de Supresión de Ruido
                    </span>
                    <span className="text-teal-400 font-mono">{filterNoiseThreshold} dB</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="80"
                    value={filterNoiseThreshold}
                    onChange={(e) => setFilterNoiseThreshold(Number(e.target.value))}
                    className="w-full accent-teal-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                  />
                  <span className="text-[11px] text-slate-500 block mt-1">
                    Filtra armónicos no biogénicos detectados en la corteza terrestre.
                  </span>
                </div>
              </div>
            </div>

            {/* Selector de Nodos y Estado Pasivo */}
            <div className="space-y-4">
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" />
                  Nodos de Anclaje Geológico
                </h3>
                <div className="space-y-2">
                  {INITIAL_NODES.map((node, i) => (
                    <button
                      key={node.name}
                      onClick={() => setSelectedNodeIndex(i)}
                      className={`w-full text-left p-3 rounded-lg border transition-all ${
                        selectedNodeIndex === i
                          ? 'bg-emerald-950/40 border-emerald-500/60 text-white shadow-md'
                          : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="truncate">{node.name}</span>
                        <span className="font-mono text-emerald-400 ml-2">{node.freq} Hz</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mt-1">
                        <span>Profundidad: {node.depth}m</span>
                        <span className="text-teal-400/80">{node.band}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Protocolo de Observación Pasiva */}
              <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-4">
                <div className="flex items-start gap-2.5">
                  <Shield className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-xs font-semibold text-emerald-300">Aislamiento de Observación Pasiva</h4>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                      El protocolo garantiza 0% de radiación o emisión activa hacia los nodos subterráneos. Toda sonda opera como un espejo puramente receptivo.
                    </p>
                    <div className="mt-2.5 flex items-center gap-2 text-[10px] font-mono text-emerald-400">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      Emisión de RF saliente: 0.000 nW (Cero)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: EXTREMOPHILES & PRE-DÁMICAS */}
        {activeTab === 'extremophiles' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Zap className="w-4 h-4 text-emerald-400" />
                    Catálogo de Resonancia de Extremófilos y Colonias Pre-Dámicas
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Identificación de patrones de frecuencia armónica emitidos por micro-organismos de ciclo pre-antropogénico.
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded bg-teal-950/60 border border-teal-500/30 text-[11px] font-mono text-teal-300">
                  4 Taxones Identificados
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    name: 'Halomonas ancestralis (Pre-Dámica)',
                    habitat: 'Costras de sal hipersalina, Salar de Atacama',
                    freq: '7.83 - 8.12 Hz',
                    resilence: 'Radiación UV extrema, vacío hidrostático',
                    metabolism: 'Fisiología quimiosintética piezo-resistente',
                    status: 'Resonancia Estable',
                    color: 'border-emerald-500/40 text-emerald-400'
                  },
                  {
                    name: 'Pyrococcus barophilus v4',
                    habitat: 'Ventilas hidrotermales abisales (>3000m)',
                    freq: '14.10 - 14.45 Hz',
                    resilence: 'Temperaturas > 120°C y presiones de 40 MPa',
                    metabolism: 'Reducción de azufre molecular elemental',
                    status: 'Armónico Primario',
                    color: 'border-teal-500/40 text-teal-400'
                  },
                  {
                    name: 'Archaea Methanogen V-0',
                    habitat: 'Hielo basal subglacial Lago Vostok',
                    freq: '20.30 - 21.15 Hz',
                    resilence: 'Aislamiento atmosférico de 15 millones de años',
                    metabolism: 'Metanogénesis acoplada a microfricción de hielo',
                    status: 'Eco Resonante',
                    color: 'border-cyan-500/40 text-cyan-400'
                  },
                  {
                    name: 'Deinococcus radiodurans Geo-X',
                    habitat: 'Fracturas de granito profundo en cráteres tectónicos',
                    freq: '3.20 - 3.48 Hz',
                    resilence: 'Resistencia a deshidratación total y rayos cósmicos',
                    metabolism: 'Reparación genómica por onda electrostática',
                    status: 'Frecuencia Telúrica',
                    color: 'border-emerald-500/40 text-emerald-400'
                  }
                ].map((bio) => (
                  <div key={bio.name} className="bg-slate-950/60 border border-slate-800 rounded-lg p-4 hover:border-slate-700 transition-all">
                    <div className="flex items-start justify-between">
                      <h4 className="text-sm font-semibold text-white">{bio.name}</h4>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${bio.color}`}>
                        {bio.status}
                      </span>
                    </div>
                    <div className="mt-3 space-y-1.5 text-xs text-slate-300">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Hábitat:</span>
                        <span className="text-slate-300 font-mono text-[11px] text-right">{bio.habitat}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Banda de Emisión:</span>
                        <span className="text-emerald-400 font-mono">{bio.freq}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Resiliencia:</span>
                        <span className="text-slate-300 text-[11px] text-right">{bio.resilence}</span>
                      </div>
                      <div className="flex justify-between pt-1 border-t border-slate-800/80">
                        <span className="text-slate-500">Mecanismo:</span>
                        <span className="text-teal-300 text-[11px] text-right">{bio.metabolism}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MOTOR ESPEJO & PRIVACIDAD ÉTICA */}
        {activeTab === 'mirror' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-emerald-400 mb-2">
                  <EyeOff className="w-5 h-5" />
                  <h3 className="text-base font-semibold text-white">
                    Motor de Privacidad del Yo & Protocolo Espejo
                  </h3>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Lumina Core implementa una capa de desasociación en tiempo real: los operadores humanos y sensores operan únicamente como un espejo pasivo. Cualquier pensamiento, intención de mando o sesgo cognitivo es destruido en el enclave seguro antes del análisis espectral.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="p-3.5 bg-slate-950/80 rounded-lg border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-medium text-white block">Aislamiento ZKP Homomórfico</span>
                      <span className="text-[11px] text-slate-400">Verificación matemática sin lectura de estado mental</span>
                    </div>
                    <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono">
                      ENCLAVE ACTIVO
                    </span>
                  </div>

                  <div className="p-3.5 bg-slate-950/80 rounded-lg border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-medium text-white block">Purga de Ecos de Intención</span>
                      <span className="text-[11px] text-slate-400">Cero logs en disco, descarte inmediato de correlaciones</span>
                    </div>
                    <span className="px-2 py-1 rounded bg-teal-500/20 text-teal-300 border border-teal-500/40 text-[10px] font-mono">
                      0 ms LATENCIA
                    </span>
                  </div>

                  <div className="p-3.5 bg-slate-950/80 rounded-lg border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-medium text-white block">Inhibición de Interacción Bidireccional</span>
                      <span className="text-[11px] text-slate-400">Bloqueo por hardware contra perturbaciones a los nodos</span>
                    </div>
                    <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono">
                      AIR-GAPPED
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono">Estado del Buffer de Pensamiento:</span>
                <button
                  onClick={() => {
                    setThoughtEchoPurgedCount(prev => prev + 100);
                  }}
                  className="px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs font-mono transition-colors flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Forzar Purga de Ecos
                </button>
              </div>
            </div>

            <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-6 font-mono text-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                  <span className="text-emerald-400 font-semibold flex items-center gap-2">
                    <Terminal className="w-4 h-4" />
                    Rust Actix / Enclave Audit Log
                  </span>
                  <span className="text-[10px] text-slate-500">ENCLAVE_ID: 0x8F4A...E9</span>
                </div>

                <div className="space-y-2 text-[11px] text-slate-400">
                  <p className="text-slate-500">[2026-09-12 23:14:02.102] <span className="text-teal-400">INIT</span>: Enclave Rust inicializado con memoria no volátil encriptada.</p>
                  <p className="text-slate-500">[2026-09-12 23:14:03.441] <span className="text-emerald-400">ZKP_VERIFY</span>: Prueba de conocimiento cero aceptada sin revelar identidad del operador.</p>
                  <p className="text-slate-500">[2026-09-12 23:14:05.819] <span className="text-amber-400">FILTER_APPLIED</span>: Supresión de frecuencia parásita a 50Hz/60Hz (red eléctrica).</p>
                  <p className="text-slate-500">[2026-09-12 23:14:08.012] <span className="text-teal-400">MIRROR_CYCLE</span>: Ecos de intención aislados: 0 persistidos en QuestDB.</p>
                  <p className="text-slate-500">[2026-09-12 23:14:11.905] <span className="text-emerald-400">PASSIVE_LOCK</span>: Transmisores de radiofrecuencia desenergizados físicamente.</p>
                  <p className="text-slate-500">[2026-09-12 23:14:14.330] <span className="text-teal-400">STREAM</span>: Paquetes QuestDB canalizados vía Tokio Stream a 1.2M rows/sec.</p>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-800 text-[10px] text-slate-500 flex justify-between">
                <span>POLÍTICA ÉTICA: ISO/IEC 27701 + ZERO-INTENTION PROTOCOL</span>
                <span className="text-emerald-400 font-bold">100% AUDITADO</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SERIES TEMPORALES QUESTDB */}
        {activeTab === 'telemetry' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-800 gap-3">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Database className="w-4 h-4 text-emerald-400" />
                    QuestDB Ingesta de Series Temporales de Alta Resolución
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Almacenamiento columnar en memoria optimizado para señales geofísicas a escala de sub-milisegundo.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-xs font-mono text-emerald-400 border border-slate-700">
                    Velocidad: 1.48M pts/seg
                  </span>
                  <span className="px-2.5 py-1 rounded bg-slate-800 text-xs font-mono text-teal-400 border border-slate-700">
                    Compresión ZSTD: 12.4x
                  </span>
                </div>
              </div>

              {/* Data Table */}
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 bg-slate-950/60">
                      <th className="py-2.5 px-3">Timestamp (UTC)</th>
                      <th className="py-2.5 px-3">Nodo de Medición</th>
                      <th className="py-2.5 px-3">Frecuencia (Hz)</th>
                      <th className="py-2.5 px-3">Profundidad</th>
                      <th className="py-2.5 px-3">Firma Biogénica</th>
                      <th className="py-2.5 px-3">Integridad</th>
                      <th className="py-2.5 px-3">Blindaje</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {[
                      { ts: '23:13:58.412', node: 'Atacama-Alpha', freq: '7.830 Hz', depth: '420m', bio: 'Halomonas ancestralis', integrity: '99.8%', shield: 'Activo' },
                      { ts: '23:13:58.718', node: 'Marianas-Gamma', freq: '14.102 Hz', depth: '3100m', bio: 'Pyrococcus barophilus', integrity: '98.9%', shield: 'Activo' },
                      { ts: '23:13:59.024', node: 'Vostok-Zero', freq: '20.301 Hz', depth: '850m', bio: 'Archaea Methanogen', integrity: '99.9%', shield: 'Activo' },
                      { ts: '23:13:59.330', node: 'GranCañón-Telúrico', freq: '3.204 Hz', depth: '610m', bio: 'Deinococcus Geo-X', integrity: '99.2%', shield: 'Activo' },
                      { ts: '23:13:59.638', node: 'Atacama-Alpha', freq: '7.831 Hz', depth: '420m', bio: 'Armónico Estable', integrity: '99.7%', shield: 'Activo' },
                    ].map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-2 px-3 text-slate-400">{row.ts}</td>
                        <td className="py-2 px-3 font-semibold text-white">{row.node}</td>
                        <td className="py-2 px-3 text-emerald-400">{row.freq}</td>
                        <td className="py-2 px-3 text-slate-400">{row.depth}</td>
                        <td className="py-2 px-3 text-teal-300">{row.bio}</td>
                        <td className="py-2 px-3 text-emerald-400">{row.integrity}</td>
                        <td className="py-2 px-3">
                          <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                            {row.shield}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: HITOS CRÍTICOS 2030 */}
        {activeTab === 'roadmap' && (
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6">
            <h3 className="text-base font-semibold text-white mb-2 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              Hoja de Ruta Tecnológica: Horizonte 2030
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Cronograma de maduración y despliegue del proyecto Lumina Core: Geo-Resonancia Ancestral.
            </p>

            <div className="space-y-4">
              {[
                { step: '1', title: 'Despliegue de sensores de baja frecuencia en puntos de anclaje geológico', status: 'Operativo', date: 'Fase I (Completado)', desc: 'Instalación de magnetómetros de inducción y gravímetros cuánticos en enclaves estables.' },
                { step: '2', title: 'Implementación del middleware de \'Espejo\' para el filtrado de intenciones', status: 'Activo en Producción', date: 'Fase II (Activo)', desc: 'Desacoplamiento total en el borde impidiendo que el operador emita perturbaciones inducidas.' },
                { step: '3', title: 'Ingesta de datos en serie temporal hacia el nodo de procesamiento Lumina Core', status: 'Optimizado', date: 'Fase III (En Proceso)', desc: 'Canales de alta concurrencia mediante Rust y QuestDB para análisis continuo a sub-milisegundo.' },
                { step: '4', title: 'Ejecución de modelos de análisis pre-dámico para la categorización de entidades', status: 'En Calibración', date: 'Horizonte 2028', desc: 'Clasificación armónica no invasiva de extremófilos subterráneos.' },
                { step: '5', title: 'Auditoría continua de seguridad para garantizar la no persistencia de datos sensibles', status: 'Garantizado', date: 'Hacia 2030', desc: 'Certificación ZKP con destrucción matemática garantizada de metadatos de intención personal.' }
              ].map((item) => (
                <div key={item.step} className="p-4 rounded-lg bg-slate-950/60 border border-slate-800 flex items-start gap-3.5 hover:border-slate-700 transition-all">
                  <div className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center justify-center font-mono text-xs font-bold shrink-0">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs md:text-sm font-semibold text-white">{item.title}</h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-500/30">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                    <span className="text-[11px] font-mono text-teal-400/80 mt-1.5 block">{item.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer architecture summary badge */}
      <div className="relative z-10 mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 font-mono gap-3">
        <div className="flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-emerald-400" />
          <span>Infraestructura On-Premise Blindada · Kubernetes Air-Gapped</span>
        </div>
        <div className="flex items-center gap-3">
          <span>Rust Signals Core</span>
          <span>•</span>
          <span>QuestDB TimeSeries</span>
          <span>•</span>
          <span>ZKP Privacy</span>
          <span>•</span>
          <span>Three.js Spectrum</span>
        </div>
      </div>
    </div>
  );
};

export default ProyectoLuminaGeoResonancia;
