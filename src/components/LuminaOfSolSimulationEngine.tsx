import React, { useState } from 'react';
import { Atom, Cpu, Sparkles, Shield, RefreshCw, Layers, Eye, Activity, Binary } from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaOfSolSimulationEngine = () => {
  const [qubitState, setQubitState] = useState<'alpha' | 'beta' | 'superposition'>('superposition');
  const [frequencyFilterActive, setFrequencyFilterActive] = useState(true);
  const [simMetrics, setSimMetrics] = useState({
    fidelity: '99.98%',
    coherenceTime: '120.4 µs',
    entropyRate: '0.0014',
    activeQubits: 64
  });

  const runQuantumGateSimulation = () => {
    setSimMetrics({
      fidelity: (99.90 + Math.random() * 0.09).toFixed(2) + '%',
      coherenceTime: (115 + Math.random() * 15).toFixed(1) + ' µs',
      entropyRate: (0.0010 + Math.random() * 0.0010).toFixed(4),
      activeQubits: Math.floor(64 + Math.random() * 64)
    });
  };

  return (
    <div className="p-6 rounded-3xl border border-indigo-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-400 flex items-center justify-center shadow-lg shrink-0">
            <Atom className="w-5 h-5 text-white animate-spin-slow" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              LuminaOfSol Quantum Simulation Engine
            </h3>
            <p className="text-xs text-indigo-400 font-mono">PUENTE SINTÉTICO: METAFÍSICA CUÁNTICA & HIGH-PERFORMANCE COMPUTING</p>
          </div>
        </div>

        <button
          onClick={() => setFrequencyFilterActive(!frequencyFilterActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            frequencyFilterActive
              ? "bg-indigo-500/20 border-indigo-500/50 text-indigo-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Activity className="w-3.5 h-3.5" />
          {frequencyFilterActive ? "FILTRO DE FRECUENCIA: ACTIVO" : "FILTRO DE FRECUENCIA: INACTIVO"}
        </button>
      </div>

      {/* Tech Stack Specs */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Atom, label: 'Visualización 3D', value: 'Next.js 14 + Three.js' },
          { icon: Cpu, label: 'Motor Concurrente', value: 'Rust + FastAPI' },
          { icon: Layers, label: 'Grafos Probabilísticos', value: 'SurrealDB' },
          { icon: Shield, label: 'Privacidad Cripto', value: 'ZKP + DID' },
          { icon: Binary, label: 'Infraestructura', value: 'Bare-Metal K8s' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-indigo-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Qubit State Simulator & Probability Field */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            Estado de Superposición Qubit Virtual & Campo de Probabilidades
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
            {(['alpha', 'beta', 'superposition'] as const).map(mode => (
              <button
                key={mode}
                onClick={() => setQubitState(mode)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  qubitState === mode ? "bg-indigo-500 text-white font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mode === 'superposition' ? '|Ψ⟩ = α|0⟩ + β|1⟩' : `|${mode}⟩`}
              </button>
            ))}
          </div>
        </div>

        {/* Visualizer Simulation Representation */}
        <div className="relative h-32 rounded-xl overflow-hidden bg-gradient-to-r from-indigo-950/80 via-black to-purple-950/80 border border-indigo-500/20 p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full border-2 border-indigo-400/50 flex items-center justify-center relative animate-pulse">
              <div className="w-8 h-8 rounded-full bg-indigo-400/30 blur-sm" />
              <div className="absolute text-[10px] font-mono font-bold text-cyan-300">
                {qubitState === 'superposition' ? '1/√2' : qubitState === 'alpha' ? '1.0' : '0.0'}
              </div>
            </div>
            <div>
              <div className="text-xs font-mono font-bold text-indigo-300">
                {qubitState === 'superposition' ? 'Matriz de Densidad Hermítica (Pura)' : 'Estado Base Colapsado'}
              </div>
              <div className="text-[11px] text-white/60 font-mono mt-1">
                SurrealDB Graph Node ID: <span className="text-cyan-400">#qnode:8f92a1</span>
              </div>
            </div>
          </div>

          <button
            onClick={runQuantumGateSimulation}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-cyan-500/40 bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 transition-all shadow-[0_0_15px_rgba(0,242,255,0.2)]"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            SIMULAR PUERTA HADAMARD
          </button>
        </div>
      </div>

      {/* Live Simulation Metrics */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <span className="text-xs font-bold text-white flex items-center gap-2">
          <Eye className="w-4 h-4 text-indigo-400" />
          Telemetría en Tiempo Real (Rust Simulation Kernel)
        </span>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Fidelidad Cuántica</div>
            <div className="text-sm font-bold text-indigo-300">{simMetrics.fidelity}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Tiempo Coherencia</div>
            <div className="text-sm font-bold text-indigo-300">{simMetrics.coherenceTime}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Tasa de Entropía</div>
            <div className="text-sm font-bold text-indigo-300">{simMetrics.entropyRate}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Qubits Virtuales</div>
            <div className="text-sm font-bold text-indigo-300">{simMetrics.activeQubits} Q</div>
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-indigo-500/10">
        <strong>Arquitectura Mirror de Privacidad Ética:</strong> Diseñada para el procesamiento de flujos no persistentes de pensamiento (Acting as a Mirror). El sistema no almacena las intenciones del usuario, conservando únicamente los estados computacionales procesados.
      </div>
    </div>
  );
};
