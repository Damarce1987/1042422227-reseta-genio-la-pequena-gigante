import React, { useState } from 'react';
import { Shield, Radio, MapPin, Sliders, Sparkles, RefreshCw, Lock, Activity, Layers } from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxAdaptiveGovernance = () => {
  const [socialFilterActive, setSocialFilterActive] = useState(true);
  const [regionFocus, setRegionFocus] = useState<'barranquilla' | 'soledad' | 'caribe'>('barranquilla');
  const [harmonyMetrics, setHarmonyMetrics] = useState({
    noiseReduction: '98.6%',
    zkpHashingStatus: 'PROTEGIDO',
    regionalBalanceScore: '94.2'
  });

  const handleRecalculate = () => {
    setHarmonyMetrics({
      noiseReduction: (97.5 + Math.random() * 2.2).toFixed(1) + '%',
      zkpHashingStatus: 'HASH DINÁMICO OK',
      regionalBalanceScore: (92.0 + Math.random() * 6.0).toFixed(1)
    });
  };

  return (
    <div className="p-6 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-md space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shrink-0">
            <Radio className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Luminax Adaptive Governance Core
            </h3>
            <p className="text-xs text-amber-400 font-mono">MITIGACIÓN DE RUIDO SOCIAL & DESARROLLO REGIONAL ARMÓNICO</p>
          </div>
        </div>

        <button
          onClick={() => setSocialFilterActive(!socialFilterActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            socialFilterActive
              ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Sliders className="w-3.5 h-3.5" />
          {socialFilterActive ? "FILTRO ÉTICO DE FRECUENCIA: ACTIVO" : "FILTRO ÉTICO DE FRECUENCIA: INACTIVO"}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Layers, label: 'Procesamiento Ecos', value: 'Pinecone Vector DB' },
          { icon: Lock, label: 'Autenticación', value: 'ZKP Identity' },
          { icon: Activity, label: 'Microservicios', value: 'Node.js (NestJS)' },
          { icon: MapPin, label: 'Enfoque Regional', value: 'Caribe / BQ-Soledad' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-4 rounded-xl flex flex-col items-center gap-2 text-center border border-white/5">
            <item.icon className="text-amber-400 w-5 h-5" />
            <span className="text-[11px] text-white/50">{item.label}</span>
            <span className="text-xs font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Regional Focus Selector */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/10 space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <MapPin className="w-4 h-4 text-amber-400" />
            Análisis de Entorno Local & Desarrollo Regional
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
            {(['barranquilla', 'soledad', 'caribe'] as const).map(reg => (
              <button
                key={reg}
                onClick={() => setRegionFocus(reg)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  regionFocus === reg ? "bg-amber-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {reg}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg font-mono text-xs text-amber-200/90 leading-relaxed border border-amber-500/20">
          {regionFocus === 'barranquilla' && "Nodo Barranquilla: Monitoreo de producción armónica e indicadores de entorno urbano inteligente en vivo."}
          {regionFocus === 'soledad' && "Nodo Soledad: Escaneo de equilibrio ambiental-social y mitigación de ruido comunitarios."}
          {regionFocus === 'caribe' && "Región Caribe: Red distribuida de soberanía de datos con nodos aislados en Kubernetes."}
        </div>
      </div>

      {/* Harmony Metrics */}
      <div className="bg-black/20 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Panel de Producción Armónica & Aislamiento de Identidad
          </span>
          <button
            onClick={handleRecalculate}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 transition-all"
          >
            <RefreshCw className="w-3 h-3" />
            ACTUALIZAR ECO
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Atenuación Ruido</div>
            <div className="text-sm font-bold text-amber-300">{harmonyMetrics.noiseReduction}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Estado Hashing ZKP</div>
            <div className="text-sm font-bold text-amber-300">{harmonyMetrics.zkpHashingStatus}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Índice Armónico</div>
            <div className="text-sm font-bold text-amber-300">{harmonyMetrics.regionalBalanceScore}</div>
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-amber-500/10">
        <strong>Arquitectura de Ecos Inmutables:</strong> La información personal se anonimiza mediante hashing dinámico antes de ingresar al núcleo de procesamiento en Pinecone, garantizando que el sistema opere únicamente sobre tendencias colectivas y nunca sobre identidades individuales.
      </div>
    </div>
  );
};
