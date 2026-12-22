import React, { useState } from 'react';
import { Dna, Cpu, Sparkles, Shield, RefreshCw, Activity, Network, Layers, DnaIcon } from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaofsolQuantumBioOracles = () => {
  const [dnaMode, setDnaMode] = useState<'binary' | 'superconductor' | 'rag'>('binary');
  const [frequencyFilter, setFrequencyFilter] = useState(true);
  const [oracleMetrics, setOracleMetrics] = useState({
    natsLatency: '0.18 ms',
    qdrantEmbeddings: '1.42M Bio-Vectors',
    bioDnaSync: '99.94% Alineado',
    wasmThroughput: '4.2 GB/s'
  });

  const handleSimulateSynthesis = () => {
    setOracleMetrics({
      natsLatency: (0.12 + Math.random() * 0.10).toFixed(2) + ' ms',
      qdrantEmbeddings: (1.40 + Math.random() * 0.15).toFixed(2) + 'M Bio-Vectors',
      bioDnaSync: (99.90 + Math.random() * 0.09).toFixed(2) + '% Alineado',
      wasmThroughput: (4.0 + Math.random() * 0.6).toFixed(1) + ' GB/s'
    });
  };

  return (
    <div className="p-6 rounded-3xl border border-teal-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 via-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shrink-0">
            <Dna className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Luminaofsol Quantum Bio-Oracles
            </h3>
            <p className="text-xs text-teal-400 font-mono">SINCRONIZACIÓN ADN-BINARIO & SUPERCONDUCTORES DE DATOS</p>
          </div>
        </div>

        <button
          onClick={() => setFrequencyFilter(!frequencyFilter)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            frequencyFilter
              ? "bg-teal-500/20 border-teal-500/50 text-teal-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Shield className="w-3.5 h-3.5" />
          {frequencyFilter ? "FILTRO DE FRECUENCIA: ACTIVO" : "FILTRO DE FRECUENCIA: INACTIVO"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Sparkles, label: 'Frontend UI', value: 'Next.js + Three.js' },
          { icon: Cpu, label: 'Kernel Backend', value: 'Rust + WASM Edge' },
          { icon: Layers, label: 'Base Vectorial', value: 'Qdrant (Embeddings)' },
          { icon: Shield, label: 'Privacidad Cripto', value: 'Zero-Knowledge (ZKP)' },
          { icon: Network, label: 'Event Mesh', value: 'NATS JetStream' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-teal-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* ADN-Binario & Superconductors RAG Selector */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <DnaIcon className="w-4 h-4 text-teal-400" />
            Conversor de ADN-Binario & Pipeline RAG Mineral
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
            {(['binary', 'superconductor', 'rag'] as const).map(mode => (
              <button
                key={mode}
                onClick={() => setDnaMode(mode)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  dnaMode === mode ? "bg-teal-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mode === 'binary' ? 'ADN-Binario' : mode === 'superconductor' ? 'Superconductor' : 'Pipeline RAG'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg font-mono text-xs text-teal-200/90 leading-relaxed border border-teal-500/20">
          {dnaMode === 'binary' && "Conversor de ADN-Binario: Traducción sintética de cadenas de nucleótidos a flujos de datos vectoriales en tiempo real procesados en Rust WASM."}
          {dnaMode === 'superconductor' && "Superconductores de Datos: Red de transporte de información cuántica sin resistencia térmica, alineada con la infraestructura de laboratorio."}
          {dnaMode === 'rag' && "Pipeline RAG Qdrant: Correlación avanzada de embeddings de biomarcadores y grafos de minerales ancestrales mediante modelos LoRA."}
        </div>
      </div>

      {/* Live Oracle Telemetry */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-teal-400" />
            Oráculo Predictivo & Telemetría Edge (NATS JetStream)
          </span>
          <button
            onClick={handleSimulateSynthesis}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-teal-500/40 bg-teal-500/20 text-teal-300 hover:bg-teal-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            SÍNTESIS DE MATERIALES
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Latencia NATS</div>
            <div className="text-sm font-bold text-teal-300">{oracleMetrics.natsLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Qdrant Embeddings</div>
            <div className="text-sm font-bold text-teal-300">{oracleMetrics.qdrantEmbeddings}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Sincronía ADN</div>
            <div className="text-sm font-bold text-teal-300">{oracleMetrics.bioDnaSync}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Tasa WASM Edge</div>
            <div className="text-sm font-bold text-teal-300">{oracleMetrics.wasmThroughput}</div>
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-teal-500/10">
        <strong>Privacidad Ética & Ecos de Pensamiento:</strong> Procesamiento no persistente de intenciones a través de la red perimetral, protegiendo la identidad del usuario bajo el protocolo ZKP mientras opera sobre oráculos predictivos de síntesis biotecnológica.
      </div>
    </div>
  );
};
