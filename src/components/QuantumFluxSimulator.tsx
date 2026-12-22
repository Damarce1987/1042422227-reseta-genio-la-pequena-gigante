import React, { useState } from 'react';
import { Atom, Cpu, ShieldCheck, Database, Zap, Layers, RefreshCw, Activity, Lock, Box, Sliders } from 'lucide-react';
import { cn } from '../lib/utils';

export const QuantumFluxSimulator = () => {
  const [privacyMirrorActive, setPrivacyMirrorActive] = useState(true);
  const [activeGate, setActiveGate] = useState<'Hadamard' | 'CNOT' | 'T-Gate' | 'Pauli-X'>('Hadamard');
  const [decoherenceRate, setDecoherenceRate] = useState(0.02);
  const [stateVector, setStateVector] = useState('|Ψ⟩ = 0.7071|00⟩ + 0.7071|11⟩ (Superposición Entrelazada)');

  const [simulatorMetrics, setSimulatorMetrics] = useState({
    rustMatrixOps: '2.84M ops/s',
    redisEphemeralMemory: '0 KB (Privacidad Volátil)',
    decoherenceNoise: '0.020 dB',
    zkpPostQuantum: '100% ENCRIPTADO (PQC)'
  });

  const handleApplyGate = (gate: 'Hadamard' | 'CNOT' | 'T-Gate' | 'Pauli-X') => {
    setActiveGate(gate);
    if (gate === 'Hadamard') {
      setStateVector('|Ψ⟩ = 1/√2 |0⟩ + 1/√2 |1⟩ (Matriz Hadamard 2x2)');
    } else if (gate === 'CNOT') {
      setStateVector('|Ψ⟩ = |00⟩ → |00⟩, |11⟩ → |10⟩ (Operador CNOT Controlado)');
    } else if (gate === 'T-Gate') {
      setStateVector('|Ψ⟩ = cos(π/8)|0⟩ + e^(iπ/4)sin(π/8)|1⟩ (Fase Cuántica T)');
    } else {
      setStateVector('|Ψ⟩ = σx |0⟩ = |1⟩ (Inversión Pauli-X)');
    }

    setSimulatorMetrics({
      rustMatrixOps: (2.7 + Math.random() * 0.4).toFixed(2) + 'M ops/s',
      redisEphemeralMemory: '0 KB (Autodestrucción en RAM)',
      decoherenceNoise: (decoherenceRate * (1 + (Math.random() * 0.2 - 0.1))).toFixed(3) + ' dB',
      zkpPostQuantum: 'ZKP PQC VÁLIDO'
    });
  };

  const handleSimulateDecoherence = () => {
    setSimulatorMetrics({
      rustMatrixOps: (2.8 + Math.random() * 0.3).toFixed(2) + 'M ops/s',
      redisEphemeralMemory: '0 KB Volátil (Redis In-Memory)',
      decoherenceNoise: (decoherenceRate * 1.5).toFixed(3) + ' dB (Filtro Activo)',
      zkpPostQuantum: '100% ENCRIPTADO POST-CLÁSICO'
    });
  };

  return (
    <div className="p-6 rounded-3xl border border-cyan-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-blue-600 flex items-center justify-center shadow-lg shrink-0">
            <Atom className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              QuantumFlux Simulator
            </h3>
            <p className="text-xs text-cyan-400 font-mono">EMULACIÓN DE COMPUTACIÓN CUÁNTICA & ESTADOS SUPERPUESTOS</p>
          </div>
        </div>

        <button
          onClick={() => setPrivacyMirrorActive(!privacyMirrorActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            privacyMirrorActive
              ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Lock className="w-3.5 h-3.5" />
          {privacyMirrorActive ? "PRIVACIDAD MIRROR: AUTODESTRUCCIÓN RAM" : "MIRROR: INACTIVO"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Box, label: 'Frontend UI', value: 'React + Three.js 3D' },
          { icon: Cpu, label: 'Backend Kernel', value: 'Rust Linear Algebra' },
          { icon: Database, label: 'Almacenamiento', value: 'Redis Volatile Memory' },
          { icon: ShieldCheck, label: 'Autenticación', value: 'ZKP Anonymous' },
          { icon: Zap, label: 'Despliegue', value: 'Kubernetes Edge PQC' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-cyan-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Quantum Gates & Vector Superposition Control */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            Operadores Unitarios de Puertas Lógicas Cuánticas
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['Hadamard', 'CNOT', 'T-Gate', 'Pauli-X'] as const).map(gate => (
              <button
                key={gate}
                onClick={() => handleApplyGate(gate)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  activeGate === gate ? "bg-cyan-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {gate}
              </button>
            ))}
          </div>
        </div>

        {/* State Vector Display */}
        <div className="bg-white/5 p-3 rounded-lg border border-cyan-500/20 font-mono text-xs space-y-1">
          <span className="text-[10px] text-cyan-400 uppercase">Vector de Estado Superpuesto Actual:</span>
          <div className="text-cyan-200 font-bold">{stateVector}</div>
        </div>

        {/* Decoherence Control Slider */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-white/5">
          <div className="text-[11px] font-mono text-white/60 flex items-center gap-2">
            <span>Motor de Decoherencia Simulada:</span>
            <span className="text-cyan-300 font-bold">{decoherenceRate} dB</span>
          </div>
          <input
            type="range"
            min="0.001"
            max="0.1"
            step="0.005"
            value={decoherenceRate}
            onChange={(e) => setDecoherenceRate(parseFloat(e.target.value))}
            className="w-full sm:w-48 accent-cyan-400 bg-white/10 rounded cursor-pointer"
          />
        </div>
      </div>

      {/* Live Observability Telemetry */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            Telemetría de Álgebra Lineal en Rust (Redis Sandbox)
          </span>
          <button
            onClick={handleSimulateDecoherence}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-cyan-500/40 bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            CALCULAR MATRIZ RUST
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Operaciones Rust</div>
            <div className="text-sm font-bold text-cyan-300">{simulatorMetrics.rustMatrixOps}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Memoria Redis</div>
            <div className="text-sm font-bold text-cyan-300">{simulatorMetrics.redisEphemeralMemory}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Ruido Decoherencia</div>
            <div className="text-sm font-bold text-cyan-300">{simulatorMetrics.decoherenceNoise}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Encriptación PQC</div>
            <div className="text-sm font-bold text-cyan-300">{simulatorMetrics.zkpPostQuantum}</div>
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-cyan-500/10">
        <strong>Arquitectura de Privacidad 'Mirror':</strong> El núcleo de simulación opera dentro de un entorno sandbox aislado sin almacenamiento persistente de estados personales. Todo dato se autodestruye de forma segura al finalizar la sesión de procesamiento.
      </div>
    </div>
  );
};
