import React, { useState } from 'react';
import { ShieldCheck, Cpu, Database, Zap, RefreshCw, Activity, Lock, Sun, Network, Radio, Layers, Server } from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaofSolCoreInfrastructure = () => {
  const [frequencyFilterActive, setFrequencyFilterActive] = useState(true);
  const [radNodeMode, setRadNodeMode] = useState<'RADIAL_KERNEL' | 'LUMINA_LINK' | 'IMMUTABLE_GRAPH' | 'POST_QUANTUM'>('RADIAL_KERNEL');
  const [memoryPartitionStatus, setMemoryPartitionStatus] = useState('MEMORIA AISLADA 100% LIMPIA');

  const [infrastructureMetrics, setInfrastructureMetrics] = useState({
    wasmRuntime: 'Rust Custom WASM (No Legacy OS)',
    luminaNodeCompute: '128 Nodos Descentralizados (RAD)',
    quantumLedger: 'Q-Ledger Inmutable (Post-Cuántico)',
    zkBiometric: '100% IDENTIDAD ZK SOBERANA',
    thirdPartyUnlink: 'APIs EXTERNAS DESVINCULADAS'
  });

  const handleAuditInfrastructure = () => {
    setInfrastructureMetrics({
      wasmRuntime: 'Rust WASM (Kernel Soberano OK)',
      luminaNodeCompute: `${Math.floor(128 + Math.random() * 16)} Nodos RAD Activos`,
      quantumLedger: 'Q-Ledger Inmutable (Post-Quantum PQC)',
      zkBiometric: 'ZKP BIOMÉTRICO AUTENTICADO',
      thirdPartyUnlink: '100% AILAMIENTO NATIVO'
    });
    setMemoryPartitionStatus('LIMPIEZA DE TRAZAS EN MEMORIA RAM');
  };

  return (
    <div className="p-6 rounded-3xl border border-yellow-400/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-300 via-amber-400 to-orange-500 flex items-center justify-center shadow-lg shrink-0">
            <Sun className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              LuminaofSol Core Infrastructure
            </h3>
            <p className="text-xs text-yellow-400 font-mono">ARQUITECTURA DE SOBERANÍA DIGITAL CON FILTRO DE FRECUENCIA ÉTICA</p>
          </div>
        </div>

        <button
          onClick={() => setFrequencyFilterActive(!frequencyFilterActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            frequencyFilterActive
              ? "bg-yellow-400/20 border-yellow-400/50 text-yellow-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Radio className="w-3.5 h-3.5" />
          {frequencyFilterActive ? "FILTRO DE FRECUENCIA: ACTIVO" : "FILTRO DE FRECUENCIA: INACTIVO"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Cpu, label: 'Frontend WASM', value: 'Rust Custom Runtime' },
          { icon: Server, label: 'Backend Compute', value: 'LuminaNode RAD' },
          { icon: Database, label: 'Database Ledger', value: 'Graph Quantum-Resistant' },
          { icon: ShieldCheck, label: 'Autenticación', value: 'ZK Biometric Identity' },
          { icon: Network, label: 'Despliegue', value: 'Private Sovereign Cloud' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-yellow-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Radial Decentralization & Protocol Layer */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-yellow-400" />
            Arquitectura de Descentralización Radial (RAD) & Kernel Soberano
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['RADIAL_KERNEL', 'LUMINA_LINK', 'IMMUTABLE_GRAPH', 'POST_QUANTUM'] as const).map(mode => (
              <button
                key={mode}
                onClick={() => setRadNodeMode(mode)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  radNodeMode === mode ? "bg-yellow-400 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mode === 'RADIAL_KERNEL' ? 'Kernel RAD' : mode === 'LUMINA_LINK' ? 'LuminaLink' : mode === 'IMMUTABLE_GRAPH' ? 'Q-Ledger' : 'Post-Cuántico'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-yellow-400/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-yellow-300 font-bold uppercase">Protocolo: {radNodeMode}</span>
            <span className="text-[10px] text-yellow-400 font-mono">{memoryPartitionStatus}</span>
          </div>
          <div className="text-yellow-100/90 leading-relaxed">
            {radNodeMode === 'RADIAL_KERNEL' && "Kernel de Soberanía LuminaOfSol: Particionamiento de memoria aislada sin almacenamiento de intenciones ni dependencias de SOs legados."}
            {radNodeMode === 'LUMINA_LINK' && "Protocolo LuminaLink: Comunicación de ecos cifrada homomórficamente en red de nodos espejo autónomos para resiliencia absoluta."}
            {radNodeMode === 'IMMUTABLE_GRAPH' && "Graph-based Immutable Ledger: Base de datos orientada a grafos inmutables resistente a computación cuántica."}
            {radNodeMode === 'POST_QUANTUM' && "Cifrado Post-Cuántico de Extremo a Extremo: Cierre nativo contra APIs de terceros con orquestación independiente."}
          </div>
        </div>
      </div>

      {/* Live Infrastructure Telemetry */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-yellow-400" />
            Telemetría de Nodos LuminaNode & Privacidad del Yo
          </span>
          <button
            onClick={handleAuditInfrastructure}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-yellow-400/40 bg-yellow-400/20 text-yellow-300 hover:bg-yellow-400/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            AUDITAR INFRAESTRUCTURA RAD
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Runtime WASM</div>
            <div className="text-xs font-bold text-yellow-300 truncate">{infrastructureMetrics.wasmRuntime}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Nodos LuminaNode</div>
            <div className="text-xs font-bold text-yellow-300 truncate">{infrastructureMetrics.luminaNodeCompute}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Graph Ledger</div>
            <div className="text-xs font-bold text-yellow-300 truncate">{infrastructureMetrics.quantumLedger}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Identidad ZK</div>
            <div className="text-xs font-bold text-yellow-300 truncate">{infrastructureMetrics.zkBiometric}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Aislamiento APIs</div>
            <div className="text-xs font-bold text-yellow-300 truncate">{infrastructureMetrics.thirdPartyUnlink}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-yellow-400/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Zap className="w-4 h-4 text-yellow-400" />
          Roadmap - LuminaofSol Core Infrastructure
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px] text-white/70 font-mono">
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-yellow-400 font-bold block mb-1">Paso 1: LuminaLink</span>
            Diseño del protocolo de comunicación de ecos cifrados en red de nodos espejo.
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-yellow-400 font-bold block mb-1">Paso 2: Kernel Soberano</span>
            Particionamiento de memoria aislada y eliminación de sistemas legados.
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-yellow-400 font-bold block mb-1">Paso 3: Limpieza de Trazas</span>
            Migración de procesos al entorno LuminaofSol sin almacenamiento de intenciones.
          </div>
        </div>
      </div>
    </div>
  );
};
