import React, { useState } from 'react';
import { Database, Server, Lock, Layers, ShieldCheck, Activity, RefreshCw, Cpu, GitBranch, KeyRound } from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxDataCoreInfrastructure = () => {
  const [activeTenant, setActiveTenant] = useState<'healthcare' | 'fintech' | 'logistics'>('fintech');
  const [e2eEncryption, setE2eEncryption] = useState(true);
  const [infraMetrics, setInfraMetrics] = useState({
    ingestionRate: '248.5K req/s',
    postgresReplicas: '3/3 Saludable',
    mongoClusterLag: '1.2 ms',
    zeroTrustStatus: '100% VERIFICADO'
  });

  const handleRefreshTelemetry = () => {
    setInfraMetrics({
      ingestionRate: (240 + Math.random() * 25).toFixed(1) + 'K req/s',
      postgresReplicas: '3/3 Saludable',
      mongoClusterLag: (1.0 + Math.random() * 0.5).toFixed(1) + ' ms',
      zeroTrustStatus: '100% VERIFICADO'
    });
  };

  return (
    <div className="p-6 rounded-3xl border border-emerald-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 flex items-center justify-center shadow-lg shrink-0">
            <Database className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Luminax Data Core Infrastructure
            </h3>
            <p className="text-xs text-emerald-400 font-mono">ARQUITECTURA DE DATOS SOBERANA, ESCALABLE & PRIVACIDAD ÉTICA</p>
          </div>
        </div>

        <button
          onClick={() => setE2eEncryption(!e2eEncryption)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            e2eEncryption
              ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Lock className="w-3.5 h-3.5" />
          {e2eEncryption ? "CIFRADO E2E: ACTIVO" : "CIFRADO E2E: INACTIVO"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Server, label: 'Frontend & Server', value: 'Next.js RSC' },
          { icon: Cpu, label: 'Microservicios', value: 'NestJS Event-Driven' },
          { icon: Database, label: 'Bases de Datos', value: 'PostgreSQL + PostGIS & MongoDB' },
          { icon: KeyRound, label: 'Seguridad / Auth', value: 'Auth0 Zero Trust' },
          { icon: GitBranch, label: 'Despliegue GCP', value: 'GKE + Terraform IaC' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-emerald-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Multitenant Bounded Context Industry Selector */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            Esquema Multitenant por Industria & Bounded Contexts
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
            {(['fintech', 'healthcare', 'logistics'] as const).map(tenant => (
              <button
                key={tenant}
                onClick={() => setActiveTenant(tenant)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  activeTenant === tenant ? "bg-emerald-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {tenant}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg font-mono text-xs text-emerald-200/90 leading-relaxed border border-emerald-500/20">
          {activeTenant === 'fintech' && "Contexto Acotado FinTech: Tablas aisladas en PostgreSQL (PostGIS para fraudes geolocalizados) con auditoría inmutable de transacciones."}
          {activeTenant === 'healthcare' && "Contexto Acotado Salud: Almacenamiento no estructurado en MongoDB cifrado con llaves gestionadas en GCP KMS (cumplimiento HIPAA/RGPD)."}
          {activeTenant === 'logistics' && "Contexto Acotado Logística: Pipeline de datos de sensores IoT a alta frecuencia con réplicas de lectura de PostgreSQL en tiempo real."}
        </div>
      </div>

      {/* Live Observability Telemetry */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            Telemetría de Observabilidad en Tiempo Real (GKE Cluster)
          </span>
          <button
            onClick={handleRefreshTelemetry}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-emerald-500/40 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            ACTUALIZAR MÉTRICAS
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Ingesta Pipeline</div>
            <div className="text-sm font-bold text-emerald-300">{infraMetrics.ingestionRate}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Réplicas Postgres</div>
            <div className="text-sm font-bold text-emerald-300">{infraMetrics.postgresReplicas}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Lag MongoDB</div>
            <div className="text-sm font-bold text-emerald-300">{infraMetrics.mongoClusterLag}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Auth0 Zero Trust</div>
            <div className="text-sm font-bold text-emerald-300">{infraMetrics.zeroTrustStatus}</div>
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-emerald-500/10">
        <strong>Arquitectura Orientada a Eventos:</strong> Microservicios desacoplados con Bounded Contexts por industria, garantizando aislamiento de persistencia y cero fragmentación de datos mediante Terraform IaC en Google Cloud Platform.
      </div>
    </div>
  );
};
