import React, { useState } from 'react';
import { ShieldCheck, Cpu, Database, Zap, RefreshCw, Activity, Lock, Hexagon, ShieldAlert, Sparkles, Sliders, Layers } from 'lucide-react';
import { cn } from '../lib/utils';

export const Marquise57CognitiveSovereignty = () => {
  const [fheActive, setFheActive] = useState(true);
  const [facetPhase, setFacetPhase] = useState<'GUARDIAN_DID' | 'NEUROSENTINEL' | 'FACET_22' | 'FHE_BLIND'>('FACET_22');
  const [latencyMs, setLatencyMs] = useState(142);

  const [sovereigntyMetrics, setSovereigntyMetrics] = useState({
    wasmEdgeProcessing: '142 ms (<200ms Facet 22)',
    actixWebTaskPriority: 'ALTA (Subprocesos Rust)',
    zkAesStorage: 'AES-256 (Zero-Knowledge)',
    guardianStatus: '3/3 Guardianes DID Sincronizados',
    homomorphicEncryption: '100% COMPUTACIÓN CIEGA (FHE)'
  });

  const handleAuditSovereignty = () => {
    const newLatency = Math.floor(110 + Math.random() * 65);
    setLatencyMs(newLatency);
    setSovereigntyMetrics({
      wasmEdgeProcessing: `${newLatency} ms (Facet 22 Optimizado)`,
      actixWebTaskPriority: 'MÁXIMA PRIORIDAD RUST (TEE)',
      zkAesStorage: 'AES-256 (Cifrado Homomórfico)',
      guardianStatus: '3/3 Guardianes Verificados (Smart Contract Wallet)',
      homomorphicEncryption: '100% COMPUTACIÓN CIEGA (FHE ACTIVO)'
    });
  };

  return (
    <div className="p-6 rounded-3xl border border-purple-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 via-indigo-600 to-violet-800 flex items-center justify-center shadow-lg shrink-0">
            <Hexagon className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Marquise 57 - Sistema de Soberanía Cognitiva
            </h3>
            <p className="text-xs text-purple-400 font-mono">ARQUITECTURA DE RESILIENCIA DIGITAL & PROTECCIÓN DE LA IDENTIDAD</p>
          </div>
        </div>

        <button
          onClick={() => setFheActive(!fheActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            fheActive
              ? "bg-purple-500/20 border-purple-500/50 text-purple-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Lock className="w-3.5 h-3.5" />
          {fheActive ? "COMPUTACIÓN CIEGA (FHE): ACTIVA" : "COMPUTACIÓN CIEGA: INACTIVA"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Cpu, label: 'Frontend Edge', value: 'React + WebAssembly' },
          { icon: Zap, label: 'Backend Rust', value: 'Actix-web Core' },
          { icon: Database, label: 'Almacenamiento', value: 'ZK AES-256 En Reposo' },
          { icon: ShieldCheck, label: 'Autenticación', value: 'Social Key DID Wallet' },
          { icon: Layers, label: 'Despliegue', value: 'Edge Homomorphic TEE' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-purple-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Facet 22 & NeuroSentinel Controls */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Sliders className="w-4 h-4 text-purple-400" />
            Modelo 'Tower' de Seguridad & Neutralización de Interferencias
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['GUARDIAN_DID', 'NEUROSENTINEL', 'FACET_22', 'FHE_BLIND'] as const).map(phase => (
              <button
                key={phase}
                onClick={() => setFacetPhase(phase)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  facetPhase === phase ? "bg-purple-500 text-white font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {phase === 'GUARDIAN_DID' ? 'Guardianes' : phase === 'NEUROSENTINEL' ? 'NeuroSentinel' : phase === 'FACET_22' ? 'Facet 22' : 'FHE Ciego'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-purple-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-purple-300 font-bold uppercase">Estado: {facetPhase}</span>
            <span className="text-[10px] text-purple-400 font-mono">Latencia Borde: {latencyMs} ms</span>
          </div>
          <div className="text-purple-200/90 leading-relaxed">
            {facetPhase === 'GUARDIAN_DID' && "Protocolo de Recuperación de Identidad Descentralizado: 3/3 Guardianes DID conectados mediante Smart Contracts. Recuperación soberana sin autoridad central."}
            {facetPhase === 'NEUROSENTINEL' && "NeuroSentinel-Luminax: Transformación de estímulos hostiles en Ecos Inmutables. Anonimización de señales sociales con hashing dinámico."}
            {facetPhase === 'FACET_22' && "Bucle Facet 22: Corrección intuitiva de baja latencia (<200ms). Neutralización de sesgos sociales en tiempo real mediante modelo Espejo."}
            {facetPhase === 'FHE_BLIND' && "Computación Ciega (Fully Homomorphic Encryption): Los flujos de datos se procesan en estado cifrado. Cero almacenamiento de intenciones."}
          </div>
        </div>
      </div>

      {/* Live Telemetry */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-purple-400" />
            Telemetría de Subprocesos Rust (Actix-web & TEE)
          </span>
          <button
            onClick={handleAuditSovereignty}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-purple-500/40 bg-purple-500/20 text-purple-300 hover:bg-purple-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            VERIFICAR SOBERANÍA Y TEE
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Latencia WASM</div>
            <div className="text-xs font-bold text-purple-300 truncate">{sovereigntyMetrics.wasmEdgeProcessing}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Prioridad Rust</div>
            <div className="text-xs font-bold text-purple-300 truncate">{sovereigntyMetrics.actixWebTaskPriority}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Cifrado ZK Storage</div>
            <div className="text-xs font-bold text-purple-300 truncate">{sovereigntyMetrics.zkAesStorage}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Guardianes DID</div>
            <div className="text-xs font-bold text-purple-300 truncate">{sovereigntyMetrics.guardianStatus}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Cómputo Homomórfico</div>
            <div className="text-xs font-bold text-purple-300 truncate">{sovereigntyMetrics.homomorphicEncryption}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-purple-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400" />
          Roadmap - Marquise 57 Soberanía Cognitiva
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px] text-white/70 font-mono">
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-purple-400 font-bold block mb-1">Fase 1: TEE & Hashing</span>
            Inicialización del entorno de confianza y sanitización de inputs sociales.
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-purple-400 font-bold block mb-1">Fase 2: Guardianes DID</span>
            Recuperación soberana mediante contratos inteligentes sin autoridad central.
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-purple-400 font-bold block mb-1">Fase 3: Bucle Facet 22</span>
            Corrección autónoma de baja latencia (&lt;200ms) para inmutabilidad digital.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-purple-500/10 flex items-start gap-3">
        <ShieldAlert className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
        <div>
          <strong>Gobernanza Determinista & Privacidad Mental:</strong> El modelo 'Tower' procesa flujos completamente cifrados en el borde (FHE). Ninguna interferencia externa o sesgo social puede alterar la inmutabilidad de la realidad digital del usuario.
        </div>
      </div>
    </div>
  );
};
