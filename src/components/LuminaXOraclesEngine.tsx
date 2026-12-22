import React, { useState } from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Database, 
  RefreshCw, 
  Activity, 
  Lock, 
  FlaskConical, 
  Microscope, 
  Globe, 
  Cpu, 
  Zap, 
  Binary, 
  Workflow, 
  MapPin, 
  Layers,
  History
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaXOraclesEngine = () => {
  const [labModeActive, setLabModeActive] = useState(true);
  const [activeSimulation, setActiveSimulation] = useState<'SEMICONDUCTORS' | 'MOLECULAR_DESIGN' | 'GEO_TRACE' | 'LITHIUM_OPTIM' | 'INDUSTRIAL_RECIPES'>('SEMICONDUCTORS');
  const [frequencyFilterStatus, setFrequencyFilterStatus] = useState<'SOVEREIGN' | 'FILTERED' | 'BYPASS'>('SOVEREIGN');

  const [oracleTelemetry, setOracleTelemetry] = useState({
    molecularStability: '98.4% (Quantum Validador OK)',
    geoTraceAccuracy: '0.02m (PostGIS Precise)',
    simulationLatency: '1.4ms (Edge Computing)',
    ledgerState: 'Block #849,201 (Ledger Inmutable OK)',
    echoProcessing: 'Privacidad del Yo Activa (No-Profile)'
  });

  const handleRunSimulation = () => {
    setOracleTelemetry({
      molecularStability: `${(96 + Math.random() * 3.5).toFixed(1)}% (Simulación Activa)`,
      geoTraceAccuracy: `${(0.01 + Math.random() * 0.05).toFixed(3)}m (Sincronización GPS)`,
      simulationLatency: `${(1.1 + Math.random() * 0.8).toFixed(1)}ms (Edge Node)`,
      ledgerState: `Block #849,${Math.floor(200 + Math.random() * 99).toString().padStart(3, '0')} (Ledger Sync)`,
      echoProcessing: 'Procesamiento de Ecos de Pensamiento OK'
    });
  };

  return (
    <div className="p-6 rounded-3xl border border-amber-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-yellow-600 flex items-center justify-center shadow-lg shrink-0">
            <Sparkles className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              LuminaX Oracles Engine
            </h3>
            <p className="text-xs text-amber-400 font-mono italic uppercase">Sintetizando inteligencia ancestral con ingeniería de vanguardia</p>
          </div>
        </div>

        <button
          onClick={() => setLabModeActive(!labModeActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            labModeActive
              ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Microscope className="w-3.5 h-3.5" />
          {labModeActive ? "LABORATORIO VIRTUAL: ACTIVO" : "LABORATORIO VIRTUAL: STANDBY"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend Edge', value: 'Next.js 14 RSC' },
          { icon: Zap, label: 'Backend Micro', value: 'NestJS Event-Driven' },
          { icon: Database, label: 'Graph & Geo', value: 'Neo4j + PostGIS' },
          { icon: ShieldCheck, label: 'Identidad', value: 'IdentityServer ZK' },
          { icon: Layers, label: 'Infraestructura', value: 'K8s Multi-Cloud' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-amber-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Virtual Lab & Simulation Control */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <FlaskConical className="w-4 h-4 text-amber-400" />
            Motor de Simulación Molecular & Trazabilidad
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['SEMICONDUCTORS', 'MOLECULAR_DESIGN', 'GEO_TRACE', 'LITHIUM_OPTIM', 'INDUSTRIAL_RECIPES'] as const).map(sim => (
              <button
                key={sim}
                onClick={() => setActiveSimulation(sim)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  activeSimulation === sim ? "bg-amber-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {sim === 'SEMICONDUCTORS' ? 'Semiconductores' : sim === 'MOLECULAR_DESIGN' ? 'Moléculas' : sim === 'GEO_TRACE' ? 'Geo-Trazado' : sim === 'LITHIUM_OPTIM' ? 'Litio' : 'Recetas'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-amber-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-amber-300 font-bold uppercase">Simulación: {activeSimulation}</span>
            <span className="text-[10px] text-amber-400 font-mono">Motor de Orquestación: IA Cuántica OK</span>
          </div>
          <div className="text-amber-100/90 leading-relaxed">
            {activeSimulation === 'SEMICONDUCTORS' && "Diseño de semiconductores de vanguardia: Simulación de topologías de red y dopaje molecular para optimización de eficiencia energética en computación distribuida."}
            {activeSimulation === 'MOLECULAR_DESIGN' && "Ingeniería de materiales: Validación de fórmulas químicas ancestrales sintetizadas con algoritmos de IA para medicina avanzada y materiales industriales resilientes."}
            {activeSimulation === 'GEO_TRACE' && "Gemelo digital de trazabilidad: Seguimiento en tiempo real de recursos críticos (Oro, Cobre) integrando PostGIS para absoluta precisión geoespacial en origen."}
            {activeSimulation === 'LITHIUM_OPTIM' && "Optimización de Litio: Modelado matemático de extracción y procesamiento industrial enfocado en la minimización del impacto ambiental y maximización de rendimiento."}
            {activeSimulation === 'INDUSTRIAL_RECIPES' && "Registro Ledger Inmutable: Almacenamiento seguro de recetas industriales propietarias en un Ledger distribuido para garantizar la soberanía de la propiedad intelectual."}
          </div>
        </div>

        {/* Frequency Filter & Sovereignty Control */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-white/5">
          <div className="flex items-center gap-2 text-xs font-mono text-white/70">
            <Binary className="w-4 h-4 text-amber-400" />
            <span>Filtro de Frecuencia Soberano:</span>
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
            {(['SOVEREIGN', 'FILTERED', 'BYPASS'] as const).map(status => (
              <button
                key={status}
                onClick={() => setFrequencyFilterStatus(status)}
                className={cn(
                  "px-2 py-0.5 text-[10px] font-mono rounded transition-all",
                  frequencyFilterStatus === status ? "bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40" : "text-white/50 hover:text-white"
                )}
              >
                {status === 'SOVEREIGN' ? 'Modo Soberano' : status === 'FILTERED' ? 'Filtrado' : 'Bypass'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-400" />
            Telemetría del Oráculo LuminaX
          </span>
          <button
            onClick={handleRunSimulation}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-amber-500/40 bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            SINTETIZAR FÓRMULA
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Estabilidad Mol.</div>
            <div className="text-xs font-bold text-amber-300 truncate">{oracleTelemetry.molecularStability}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Precisión Geo</div>
            <div className="text-xs font-bold text-amber-300 truncate">{oracleTelemetry.geoTraceAccuracy}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Latencia Sim.</div>
            <div className="text-xs font-bold text-amber-300 truncate">{oracleTelemetry.simulationLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Estado Ledger</div>
            <div className="text-xs font-bold text-amber-300 truncate">{oracleTelemetry.ledgerState}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Privacidad Yo</div>
            <div className="text-xs font-bold text-amber-300 truncate">{oracleTelemetry.echoProcessing}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-amber-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Workflow className="w-4 h-4 text-amber-400" />
          Roadmap - LuminaX Oracles Engine
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px] text-white/70 font-mono">
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 1: Ontología</span>
            Definición de ontología de recursos y validación de fórmulas matemáticas base.
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 2: Lab Virtual</span>
            Implementación del Laboratorio Virtual LuminaX como entorno aislado.
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 3: Trazabilidad</span>
            Integración de módulo geo-espacial para el origen inmutable de materiales.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-amber-500/10 flex items-start gap-3">
        <History className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong>Legado e Innovación:</strong> Procesamiento de ecos de pensamiento sin almacenamiento de perfiles persistentes, garantizando que el usuario mantenga el control total sobre su telemetría personal.
        </div>
      </div>
    </div>
  );
};
