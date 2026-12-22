import React, { useState } from 'react';
import { ShieldCheck, Sliders, Lock, Compass, Activity } from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaOSSentinel = () => {
  const [filterActive, setFilterActive] = useState(true);

  return (
    <div className="p-6 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-md space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-teal-400" />
          LuminaOS-Sentinel
        </h3>
        <button
          onClick={() => setFilterActive(!filterActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1 rounded-xl font-bold text-xs transition-all border",
            filterActive 
              ? "bg-teal-500/20 border-teal-500/50 text-teal-400"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Sliders className="w-3.5 h-3.5" />
          {filterActive ? "FILTRO DE FRECUENCIA ACTIVO" : "FILTRO INACTIVO"}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Lock, label: 'Privacidad del Yo', status: 'Efímero' },
          { icon: Compass, label: 'Confianza Zero-Trust', status: 'Blindado' },
          { icon: Activity, label: 'Calma Estratégica', status: 'Estable' },
          { icon: ShieldCheck, label: 'Jurisdicción', status: 'Aislada' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-4 rounded-xl flex flex-col items-center gap-2 text-center border border-white/5">
            <item.icon className="text-teal-400 w-5 h-5" />
            <span className="text-[11px] text-white/50">{item.label}</span>
            <span className="text-xs font-bold text-white font-mono">{item.status}</span>
          </div>
        ))}
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-teal-500/10">
        <strong>Arquitectura:</strong> Nodos de Confianza Zero-Trust con computación multipartita segura (MPC) y procesamiento sin estado para máxima resiliencia cognitiva.
      </div>
    </div>
  );
};
