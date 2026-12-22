import React, { useState } from 'react';
import { Zap, Cpu, ShieldCheck, Layers, RefreshCw, Lock, Activity, Wrench, Network, Sparkles, GitBranch } from 'lucide-react';
import { cn } from '../lib/utils';

export const QuantumFluxDataEngine = () => {
  const [pqcActive, setPqcActive] = useState(true);
  const [selfHealingMode, setSelfHealingMode] = useState<'auto' | 'hotpatch' | 'mirrorsync'>('auto');
  const [engineMetrics, setEngineMetrics] = useState({
    latency: '0.42 ms',
    indexingSpeed: '1.85M vec/s',
    pqcEntropy: '256-bit Lattice',
    selfHealingStatus: '100% NOMINAL'
  });

  const handleSimulatePatch = () => {
    setEngineMetrics({
      latency: (0.35 + Math.random() * 0.15).toFixed(2) + ' ms',
      indexingSpeed: (1.80 + Math.random() * 0.25).toFixed(2) + 'M vec/s',
      pqcEntropy: 'Kyber-1024 / Dilithium',
      selfHealingStatus: 'PARCHE DINÁMICO APLICADO'
    });
  };

  return (
    <div className="p-6 rounded-3xl border border-cyan-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-teal-500 to-blue-600 flex items-center justify-center shadow-lg shrink-0">
            <Zap className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              QuantumFlux Data Engine
            </h3>
            <p className="text-xs text-cyan-400 font-mono">ARQUITECTURA DE FLUJO CUÁNTICO RESILIENTE DE ALTA FRECUENCIA</p>
          </div>
        </div>

        <button
          onClick={() => setPqcActive(!pqcActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            pqcActive
              ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Lock className="w-3.5 h-3.5" />
          {pqcActive ? "CIFRADO POST-CUÁNTICO (PQC): ACTIVO" : "CIFRADO POST-CUÁNTICO: INACTIVO"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Sparkles, label: 'Frontend', value: 'Next.js 14 RSC' },
          { icon: Cpu, label: 'Kernel Baja Latencia', value: 'Rust (Tokio)' },
          { icon: Layers, label: 'Base de Datos', value: 'Q-Vector DB' },
          { icon: ShieldCheck, label: 'Identidad', value: 'Zero-Knowledge (ZKP)' },
          { icon: Network, label: 'Despliegue', value: 'Hybrid K8s Air-Gap' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-cyan-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Self-Healing Data Pipelines & Mirror-Sync */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Wrench className="w-4 h-4 text-cyan-400" />
            Tuberías Auto-Reparables & Patrones Event Sourcing
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
            {(['auto', 'hotpatch', 'mirrorsync'] as const).map(mode => (
              <button
                key={mode}
                onClick={() => setSelfHealingMode(mode)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  selfHealingMode === mode ? "bg-cyan-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mode === 'auto' ? 'Auto-Reparación' : mode === 'hotpatch' ? 'Parche Caliente' : 'Mirror-Sync'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg font-mono text-xs text-cyan-200/90 leading-relaxed border border-cyan-500/20">
          {selfHealingMode === 'auto' && "Modo Auto-Reparación: Detección autónoma de anomalías en el flujo de vectorización con hot-swapping de nodos de cálculo."}
          {selfHealingMode === 'hotpatch' && "Inyección de Parches Dinámicos: Inyección de parches en caliente en micro-servicios inmutables en Rust Tokio sin interrupción de servicio."}
          {selfHealingMode === 'mirrorsync' && "Privacidad Ética Mirror-Sync: Desacoplamiento total del almacenamiento mediante sincronización reflejada no persistente."}
        </div>
      </div>

      {/* Live Quantum Flux Telemetry */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            Telemetría de Flujo Cuántico (Rust Engine p99)
          </span>
          <button
            onClick={handleSimulatePatch}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-cyan-500/40 bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            INYECTAR PARCHE DINÁMICO
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Latencia p99</div>
            <div className="text-sm font-bold text-cyan-300">{engineMetrics.latency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Indexación Q-Vector</div>
            <div className="text-sm font-bold text-cyan-300">{engineMetrics.indexingSpeed}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Entropía PQC</div>
            <div className="text-sm font-bold text-cyan-300">{engineMetrics.pqcEntropy}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Estado Resiliencia</div>
            <div className="text-sm font-bold text-cyan-300">{engineMetrics.selfHealingStatus}</div>
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-cyan-500/10">
        <strong>Arquitectura Orientada a Eventos Distribuida:</strong> Procesamiento en memoria volátil con desacoplamiento de almacenamiento mediante parches de micro-servicios inmutables y cifrado post-cuántico (PQC) integral.
      </div>
    </div>
  );
};
