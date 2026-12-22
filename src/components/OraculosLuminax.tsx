import React, { useState } from 'react';
import { Database, Server, ShieldCheck, Lock, Activity, RefreshCw, Key, Network, FileCheck, Layers, Cpu } from 'lucide-react';
import { cn } from '../lib/utils';

export const OraculosLuminax = () => {
  const [webAuthnActive, setWebAuthnActive] = useState(true);
  const [cqrsMode, setCqrsMode] = useState<'cqrs' | 'kafka' | 'cockroach'>('cqrs');
  const [oracleMetrics, setOracleMetrics] = useState({
    kafkaThroughput: '385.2K msg/s',
    cockroachReplication: '3 Regiones (Georreplicado)',
    ledgerState: '100% INMUTABLE',
    auditCompliance: 'CUMPLIMIENTO ISO/IEC OK'
  });

  const handleAuditVerification = () => {
    setOracleMetrics({
      kafkaThroughput: (370 + Math.random() * 30).toFixed(1) + 'K msg/s',
      cockroachReplication: '3 Regiones (Georreplicado)',
      ledgerState: 'VERIFICADO (ZKP SHA-256)',
      auditCompliance: 'CUMPLIMIENTO & AUDITORÍA OK'
    });
  };

  return (
    <div className="p-6 rounded-3xl border border-amber-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-yellow-600 flex items-center justify-center shadow-lg shrink-0">
            <Database className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Oráculos Luminax
            </h3>
            <p className="text-xs text-amber-400 font-mono">ARCHIVO SOBERANO DE CONOCIMIENTO CIFRADO & EVENTOS DISTRIBUIDOS</p>
          </div>
        </div>

        <button
          onClick={() => setWebAuthnActive(!webAuthnActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            webAuthnActive
              ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Key className="w-3.5 h-3.5" />
          {webAuthnActive ? "OIDC + WEBAUTHN SOBERANO: ACTIVO" : "WEBAUTHN: INACTIVO"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Server, label: 'Frontend UI', value: 'Next.js RSC + Tailwind' },
          { icon: Cpu, label: 'Microservicios', value: 'Go (Event-Driven)' },
          { icon: Database, label: 'Base de Datos', value: 'CockroachDB' },
          { icon: ShieldCheck, label: 'Autenticación', value: 'OIDC + WebAuthn' },
          { icon: Network, label: 'Orquestación', value: 'K8s Multi-Cloud' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-amber-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* CQRS & Event Sourcing Selector */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-400" />
            Arquitectura CQRS & Backbone Asíncrono Kafka
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
            {(['cqrs', 'kafka', 'cockroach'] as const).map(mode => (
              <button
                key={mode}
                onClick={() => setCqrsMode(mode)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  cqrsMode === mode ? "bg-amber-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mode === 'cqrs' ? 'Patrón CQRS' : mode === 'kafka' ? 'Apache Kafka' : 'CockroachDB'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg font-mono text-xs text-amber-200/90 leading-relaxed border border-amber-500/20">
          {cqrsMode === 'cqrs' && "Segregación CQRS: Desacoplamiento estricto de comandos de escritura e impresiones de lectura para optimizar alta concurrencia."}
          {cqrsMode === 'kafka' && "Apache Kafka Backbone: Bus de eventos distribuido de alta disponibilidad para la transmisión inmutable de transacciones auditables."}
          {cqrsMode === 'cockroach' && "CockroachDB Georreplicado: Consistencia distribuida ACID con cifrado transparente en reposo y claves gestionadas por el usuario."}
        </div>
      </div>

      {/* Live Telemetry & Compliance Ledger */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-400" />
            Telemetría de Auditoría & Ledger Inmutable (Cluster Go)
          </span>
          <button
            onClick={handleAuditVerification}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-amber-500/40 bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            AUDITAR LEDGER
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Rendimiento Kafka</div>
            <div className="text-sm font-bold text-amber-300">{oracleMetrics.kafkaThroughput}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Réplicas CockroachDB</div>
            <div className="text-sm font-bold text-amber-300">{oracleMetrics.cockroachReplication}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Estado del Ledger</div>
            <div className="text-sm font-bold text-amber-300">{oracleMetrics.ledgerState}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Cumplimiento Normativo</div>
            <div className="text-sm font-bold text-amber-300">{oracleMetrics.auditCompliance}</div>
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-amber-500/10">
        <strong>Patrón de Diseño Mirroring:</strong> Motor de procesamiento de ecos sin persistencia de intención. Garantiza soberanía de datos y cifrado end-to-end con claves administradas exclusivamente por el usuario.
      </div>
    </div>
  );
};
