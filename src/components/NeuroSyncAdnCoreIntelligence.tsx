import React, { useState, useEffect } from 'react';
import { 
  Dna, 
  BrainCircuit, 
  ShieldCheck, 
  Cpu, 
  Activity, 
  Zap, 
  Sliders, 
  Layers, 
  Eye, 
  Radio, 
  Sparkles, 
  CheckCircle2, 
  Lock, 
  Trash2, 
  RefreshCw, 
  Fingerprint, 
  Network,
  Waves
} from 'lucide-react';
import { cn } from '../lib/utils';

export const NeuroSyncAdnCoreIntelligence = () => {
  const [frequencyFilter, setFrequencyFilter] = useState<number>(85);
  const [tensorState, setTensorState] = useState<'IDLE' | 'SYNTHESIZING' | 'VOLATILIZING' | 'PURGED'>('IDLE');
  const [ephemeralCycles, setEphemeralCycles] = useState<number>(142);
  const [activeEchoContext, setActiveEchoContext] = useState<string>('ECO_COGNITIVO_ALPHA');
  const [homomorphicStatus, setHomomorphicStatus] = useState<boolean>(true);
  const [thoughtVolatilizationTime, setThoughtVolatilizationTime] = useState<number>(2.4);

  // Simulated live tensor resonance
  const [nucleotidePairs, setNucleotidePairs] = useState([
    { baseA: 'ALPHA-TENSOR', baseB: 'NEURO-RESONANCE', bondScore: '0.982', status: 'SYNAPSED' },
    { baseA: 'ZKP-PROOF', baseB: 'VOLATILE-SLOT', bondScore: '0.994', status: 'AIR-GAPPED' },
    { baseA: 'QDRANT-VECTOR', baseB: 'EPHEMERAL-NODE', bondScore: '0.961', status: 'DECOUPLED' },
    { baseA: 'HOMOMORPHIC-KEY', baseB: 'ZERO-INTENTION', bondScore: '0.999', status: 'CRYPTO-SEALED' }
  ]);

  const handleTriggerInferenceCycle = () => {
    setTensorState('SYNTHESIZING');
    setTimeout(() => {
      setTensorState('VOLATILIZING');
      setTimeout(() => {
        setTensorState('PURGED');
        setEphemeralCycles(prev => prev + 1);
        setTimeout(() => setTensorState('IDLE'), 1800);
      }, 1200);
    }, 1000);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-purple-950/30 via-black/70 to-black/90 border border-purple-500/30 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header telemetry */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-purple-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 via-indigo-600 to-blue-700 flex items-center justify-center shadow-lg shrink-0">
            <Dna className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-purple-300 px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30">
                NEURO-ALGORITMOS & ADN FUNCIONAL
              </span>
              <span className="text-[10px] text-cyan-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                RUST ACTIX-WEB K8S
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              NeuroSync-ADN-Core
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">CICLOS EFÍMEROS PURGADOS</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-purple-400">#{ephemeralCycles}</span>
              <span className="text-xs font-semibold text-emerald-400">100% VOLATILIZADO</span>
            </div>
          </div>

          <button
            onClick={() => setHomomorphicStatus(!homomorphicStatus)}
            className={cn(
              "px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all border flex items-center gap-2 cursor-pointer shadow-md",
              homomorphicStatus 
                ? "bg-purple-500/20 text-purple-300 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.25)]" 
                : "bg-white/5 text-white/40 border-white/10"
            )}
          >
            <Lock className="w-4 h-4 text-purple-400" />
            {homomorphicStatus ? "ENCRIPTACIÓN HOMOMÓRFICA ACTIVA" : "MODO DIRECTO"}
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>MEMORIA DE INTENCIÓN</span>
            <Trash2 className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="text-2xl font-black text-purple-300 font-mono">0.00 bytes</div>
          <div className="text-[10px] text-white/40">Desacoplamiento total del 'Yo'.</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>VELOCIDAD DE INFERENCIA</span>
            <Activity className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-cyan-400 font-mono">0.82 ms</div>
          <div className="text-[10px] text-white/40">Actix-web + tensores en memoria.</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>RESONANCIA ADN FUNCIONAL</span>
            <BrainCircuit className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400 font-mono">99.8%</div>
          <div className="text-[10px] text-white/40">Lógica combinatoria multi-eje.</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>ISLAS VECTORIALES QDRANT</span>
            <Layers className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-amber-400 font-mono">16 Nodos</div>
          <div className="text-[10px] text-white/40">Ecos aislados por contexto.</div>
        </div>
      </div>

      {/* Control Grid: ADN Tensor & Dynamic Frequency Filter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: DNA Combinatory Tensor Engine */}
        <div className="lg:col-span-7 p-5 bg-black/40 rounded-2xl border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold text-purple-300 flex items-center gap-2">
              <Dna className="w-4 h-4 text-purple-400" />
              Estructura de Tensores de ADN Funcional
            </span>
            <span className="text-[10px] text-white/40 font-mono">Combinatoria de Enlace</span>
          </div>

          <div className="space-y-2.5">
            {nucleotidePairs.map((pair, idx) => (
              <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30">
                    {pair.baseA}
                  </span>
                  <Waves className="w-3.5 h-3.5 text-white/30 animate-pulse" />
                  <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30">
                    {pair.baseB}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-white/50">Score: <strong className="text-emerald-400">{pair.bondScore}</strong></span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/70 font-semibold">
                    {pair.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Trigger Inference Cycle */}
          <div className="pt-2">
            <button
              onClick={handleTriggerInferenceCycle}
              disabled={tensorState !== 'IDLE'}
              className="w-full py-3 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
            >
              <Zap className={cn("w-4 h-4", tensorState !== 'IDLE' && "animate-spin text-cyan-300")} />
              {tensorState === 'IDLE' && "EJECUTAR CICLO DE INFERENCIA EFÍMERA (RUST)"}
              {tensorState === 'SYNTHESIZING' && "SINTETIZANDO TENSORES EN MEMORIA TEE..."}
              {tensorState === 'VOLATILIZING' && "VOLATILIZANDO ECOS DE PENSAMIENTO..."}
              {tensorState === 'PURGED' && "¡PURGA COMPLETADA: 0 BYTES RETENIDOS!"}
            </button>
          </div>
        </div>

        {/* Right: Dynamic Frequency Filter & Ethics Mirroring */}
        <div className="lg:col-span-5 p-5 bg-black/40 rounded-2xl border border-white/10 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-cyan-400" />
                Filtro de Frecuencia en Edge Layer
              </span>
              <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                USUARIO SOBERANO
              </span>
            </div>

            {/* Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Umbral de Frecuencia Cognitiva:</span>
                <span className="text-purple-300 font-bold">{frequencyFilter}%</span>
              </div>
              <input 
                type="range"
                min="30"
                max="99"
                value={frequencyFilter}
                onChange={e => setFrequencyFilter(parseInt(e.target.value))}
                className="w-full accent-purple-400 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-white/40">
                <span>Modo Fluido (Mayor resonancia)</span>
                <span>Blindaje Estricto (Máximo aislamiento)</span>
              </div>
            </div>

            {/* Context Selector */}
            <div className="space-y-1.5 pt-2">
              <label className="text-[11px] text-white/60 block">Contexto de Ecos Aislados (Qdrant):</label>
              <div className="grid grid-cols-2 gap-2">
                {['ECO_COGNITIVO_ALPHA', 'ECO_INTUICION_BETA', 'ECO_LOGICA_GAMMA', 'ECO_CREATIVO_DELTA'].map(ctx => (
                  <button
                    key={ctx}
                    onClick={() => setActiveEchoContext(ctx)}
                    className={cn(
                      "p-2 rounded-lg text-left text-[10px] font-bold border transition-all cursor-pointer truncate",
                      activeEchoContext === ctx 
                        ? "bg-purple-500/20 border-purple-500/50 text-purple-300" 
                        : "bg-white/5 border-white/5 text-white/50 hover:bg-white/10"
                    )}
                  >
                    {ctx}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Ethics Mirroring badge */}
          <div className="p-3 bg-purple-950/30 border border-purple-500/20 rounded-xl text-[10px] text-purple-200/80 space-y-1">
            <div className="text-purple-300 font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
              Privacidad Ética Mirroring:
            </div>
            <p>
              Garantía de flujo unidireccional. La inferencia se realiza exclusivamente en memoria volátil sin persistencia de estado personal ni almacenamiento de intenciones.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
