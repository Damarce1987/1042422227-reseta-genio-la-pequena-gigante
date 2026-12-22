import React, { useState } from 'react';
import { Network, Cpu, ShieldCheck, Layers, RefreshCw, Activity, HardDrive, Wifi, Cloud, Smartphone, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxAdaptiveMesh = () => {
  const [offlineSyncActive, setOfflineSyncActive] = useState(true);
  const [meshMode, setMeshMode] = useState<'edge' | 'pwa' | 'mirroring' | 'gcp'>('edge');

  const [meshMetrics, setMeshMetrics] = useState({
    syncLatency: '0.15 ms',
    watermelonDbSize: '14.2 MB (Local SQLite)',
    firestoreReplication: '100% SINCRONIZADO',
    meshNodes: '24 Nodos Activos'
  });

  const handleSimulateSync = () => {
    setMeshMetrics({
      syncLatency: (0.10 + Math.random() * 0.08).toFixed(2) + ' ms',
      watermelonDbSize: (14.0 + Math.random() * 0.8).toFixed(1) + ' MB (Local SQLite)',
      firestoreReplication: 'RÉPLICA EN ESPEJO VERIFICADA',
      meshNodes: (20 + Math.floor(Math.random() * 10)) + ' Nodos Activos'
    });
  };

  return (
    <div className="p-6 rounded-3xl border border-emerald-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-500 to-green-600 flex items-center justify-center shadow-lg shrink-0">
            <Network className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Luminax Adaptive Mesh
            </h3>
            <p className="text-xs text-emerald-400 font-mono">ARQUITECTURA DE ECOS COGNITIVOS DISTRIBUIDA: NUBE LOCAL A INDUSTRIA GLOBAL</p>
          </div>
        </div>

        <button
          onClick={() => setOfflineSyncActive(!offlineSyncActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            offlineSyncActive
              ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Wifi className="w-3.5 h-3.5" />
          {offlineSyncActive ? "PERSISTENCIA PWA OFFLINE: ACTIVA" : "SINCRONIZACIÓN OFFLINE: INACTIVA"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Smartphone, label: 'Frontend UI', value: 'SvelteKit PWA' },
          { icon: Cpu, label: 'Backend Kernel', value: 'Node.js Micro-Events' },
          { icon: HardDrive, label: 'Bases de Datos', value: 'Firestore + SQLite' },
          { icon: ShieldCheck, label: 'Autenticación', value: 'Firebase Auth OIDC' },
          { icon: Cloud, label: 'Despliegue', value: 'GCP Cloud Run Edge' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-emerald-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Distributed Cloud Nodes & Mirroring Selector */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            Topología de Nodos Distribuidos (Edge to GCP Cloud)
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['edge', 'pwa', 'mirroring', 'gcp'] as const).map(mode => (
              <button
                key={mode}
                onClick={() => setMeshMode(mode)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  meshMode === mode ? "bg-emerald-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mode === 'edge' ? 'Edge Local' : mode === 'pwa' ? 'SvelteKit PWA' : mode === 'mirroring' ? 'Mirroring' : 'Cluster GCP'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg font-mono text-xs text-emerald-200/90 leading-relaxed border border-emerald-500/20">
          {meshMode === 'edge' && "Nodos Edge Locales: Procesamiento consciente perimetral con micro-eventos en tiempo real y baja latencia."}
          {meshMode === 'pwa' && "SvelteKit PWA Offline: Persistencia operativa local mediante WatermelonDB / SQLite sin depender de conexión constante."}
          {meshMode === 'mirroring' && "Estructura Mirroring: Redundancia total de datos en espejo entre dispositivos locales e infraestructura en la nube."}
          {meshMode === 'gcp' && "Escalabilidad GCP Cloud Run: Orquestación automatizada en contenedores ligeros con alta disponibilidad industrial."}
        </div>
      </div>

      {/* Live Mesh Telemetry */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            Telemetría de Red Cognitiva Distribuida (Node.js Events)
          </span>
          <button
            onClick={handleSimulateSync}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-emerald-500/40 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            SINCRONIZAR ESPEJO DE NODOS
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Latencia Sincronía</div>
            <div className="text-sm font-bold text-emerald-300">{meshMetrics.syncLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">WatermelonDB Local</div>
            <div className="text-sm font-bold text-emerald-300">{meshMetrics.watermelonDbSize}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Réplica Firestore</div>
            <div className="text-sm font-bold text-emerald-300">{meshMetrics.firestoreReplication}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Topología Mesh</div>
            <div className="text-sm font-bold text-emerald-300">{meshMetrics.meshNodes}</div>
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-emerald-500/10">
        <strong>Módulo de Privacidad del Yo & Redundancia Mirroring:</strong> Eliminación proactiva de logs de intención personal y sincronización en espejo bidireccional entre nodos locales perimetrales y la nube industrial de GCP.
      </div>
    </div>
  );
};
