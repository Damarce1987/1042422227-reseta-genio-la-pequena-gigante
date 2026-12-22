import React, { useState } from 'react';
import { Compass, Cpu, ShieldCheck, Layers, RefreshCw, Activity, Server, FileText, Share2, Workflow, Box } from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxAutonomousEcosystem = () => {
  const [sovereigntyMode, setSovereigntyMode] = useState<'audit' | 'eda' | 'abstraction' | 'containers' | 'hybrid'>('eda');
  const [claManagement, setClaManagement] = useState(true);
  const [ecosystemMetrics, setEcosystemMetrics] = useState({
    portabilityScore: '98.5%',
    providerDecoupling: '94.2%',
    edaBusRate: '185.4K ev/s',
    sovereignTokenState: '100% VALIDADOS'
  });

  const handleSimulateTransition = () => {
    setEcosystemMetrics({
      portabilityScore: (98.0 + Math.random() * 1.8).toFixed(1) + '%',
      providerDecoupling: (93.5 + Math.random() * 3.0).toFixed(1) + '%',
      edaBusRate: (180 + Math.random() * 20).toFixed(1) + 'K ev/s',
      sovereignTokenState: '100% VALIDADOS (IDENTITY PLATFORM)'
    });
  };

  return (
    <div className="p-6 rounded-3xl border border-violet-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shrink-0">
            <Compass className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Luminax Autonomous Ecosystem
            </h3>
            <p className="text-xs text-violet-400 font-mono">ARQUITECTURA SOBERANA DE TRANSICIÓN ESTRATÉGICA & ESTÁNDARES INDEPENDIENTES</p>
          </div>
        </div>

        <button
          onClick={() => setClaManagement(!claManagement)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            claManagement
              ? "bg-violet-500/20 border-violet-500/50 text-violet-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <FileText className="w-3.5 h-3.5" />
          {claManagement ? "GESTIÓN CLA & LICENCIAS: INDEPENDIENTE" : "GESTIÓN CLA: INACTIVO"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Share2, label: 'Frontend UI', value: 'Next.js 14 Isolated' },
          { icon: Cpu, label: 'Microservicios', value: 'Node.js + TypeScript' },
          { icon: Box, label: 'Base de Datos', value: 'Firestore Portable' },
          { icon: ShieldCheck, label: 'Autenticación', value: 'Identity Platform' },
          { icon: Server, label: 'Despliegue', value: 'GCP Cloud Run (OCI)' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-violet-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Roadmap & Transition Phase Selector */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Workflow className="w-4 h-4 text-violet-400" />
            Estrategia de Transición & Capa de Abstracción EDA
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['audit', 'eda', 'abstraction', 'containers', 'hybrid'] as const).map(phase => (
              <button
                key={phase}
                onClick={() => setSovereigntyMode(phase)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  sovereigntyMode === phase ? "bg-violet-500 text-white font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {phase === 'audit' ? 'Auditoría CLA' : phase === 'eda' ? 'Bus Eventos' : phase === 'abstraction' ? 'Abstracción' : phase === 'containers' ? 'Contenedores' : 'Transición Híbrida'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg font-mono text-xs text-violet-200/90 leading-relaxed border border-violet-500/20">
          {sovereigntyMode === 'audit' && "Fase 1 - Auditoría Técnica: Evaluación de licencias, governance de código y políticas de retención soberana independizadas de proveedores."}
          {sovereigntyMode === 'eda' && "Fase 2 - Event-Driven Architecture: Bus de Eventos desacoplado que elimina dependencias directas entre capas de servicios e infraestructuras."}
          {sovereigntyMode === 'abstraction' && "Fase 3 - Abstracción de Datos: Capas intermedias agnósticas que habilitan la portabilidad de Firestore hacia cualquier motor no-SQL/SQL."}
          {sovereigntyMode === 'containers' && "Fase 4 - Portabilidad OCI: Empaquetamiento estándar en contenedores sobre Cloud Run listos para migración multi-cloud o bare-metal."}
          {sovereigntyMode === 'hybrid' && "Fase 5 - Transición Híbrida Autónomas: Salida progresiva de servicios gestionados hacia nodos soberanos con soberanía total de datos."}
        </div>
      </div>

      {/* Live Observability Telemetry */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-violet-400" />
            Telemetría de Soberanía & Autonomía (Cloud Run OCI)
          </span>
          <button
            onClick={handleSimulateTransition}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-violet-500/40 bg-violet-500/20 text-violet-300 hover:bg-violet-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            VERIFICAR TRANSICIÓN
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Portabilidad OCI</div>
            <div className="text-sm font-bold text-violet-300">{ecosystemMetrics.portabilityScore}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Desacoplamiento Vendor</div>
            <div className="text-sm font-bold text-violet-300">{ecosystemMetrics.providerDecoupling}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Rendimiento EDA</div>
            <div className="text-sm font-bold text-violet-300">{ecosystemMetrics.edaBusRate}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Tokens Soberanos</div>
            <div className="text-sm font-bold text-violet-300">{ecosystemMetrics.sovereignTokenState}</div>
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-violet-500/10">
        <strong>Patrón de Privacidad Ética Mirroring & Bus de Eventos:</strong> Capas de abstracción que separan la lógica de negocio de los servicios del proveedor cloud, asegurando autonomía técnica y facilidad de migración hacia infraestructura propia sin interrupción.
      </div>
    </div>
  );
};
