import React, { useState } from 'react';
import { Eye, ShieldAlert, Activity, Cpu, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

export const SentienceSentinel = () => {
  const [auditActive, setAuditActive] = useState(true);

  return (
    <div className="p-6 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-md space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Eye className="w-6 h-6 text-purple-400" />
          Luminax Sentience Sentinel
        </h3>
        <span className={cn(
          "text-xs font-mono px-2 py-1 rounded border",
          auditActive ? "bg-purple-500/20 border-purple-500/50 text-purple-300" : "bg-white/5 border-white/10 text-white/40"
        )}>
          {auditActive ? "AUDITORÍA ACTIVA" : "EN ESPESOR"}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Activity, label: 'Telemetría Emocional', value: '99.8%' },
          { icon: ShieldAlert, label: 'Filtro de Sesgos', value: 'Óptimo' },
          { icon: Cpu, label: 'Vectores Qdrant', value: 'Sincronizados' },
          { icon: Sparkles, label: 'Alineación Narrativa', value: '100%' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-4 rounded-xl flex flex-col items-center gap-2 text-center border border-white/5">
            <item.icon className="text-purple-400 w-5 h-5" />
            <span className="text-[11px] text-white/50">{item.label}</span>
            <span className="text-xs font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-purple-500/10">
        <strong>Arquitectura:</strong> Agentes autónomos en espejo: módulo de ejecución y módulo de observación ética de alto nivel para validación de veracidad.
      </div>
    </div>
  );
};
