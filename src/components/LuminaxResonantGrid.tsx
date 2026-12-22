import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Radio, 
  ShieldCheck, 
  Database, 
  RefreshCw, 
  Activity, 
  Lock, 
  Zap, 
  Flame, 
  Globe, 
  Trash2, 
  Sparkles, 
  HeartHandshake, 
  Sliders, 
  Cpu, 
  Sun,
  EyeOff,
  Wind
} from 'lucide-react';
import { cn } from '../lib/utils';
import { MirrorClearingEffect } from './MirrorClearingEffect';

export const LuminaxResonantGrid = () => {
  const [frequencyFilterActive, setFrequencyFilterActive] = useState(true);
  const [activeModule, setActiveModule] = useState<'EMOTIONAL_NOISE' | 'ECHO_PURGE' | 'MENTAL_STATES' | 'YO_SOY_ENGINE' | 'CARIBBEAN_EDGE'>('EMOTIONAL_NOISE');
  const [yoSoyAffirmation, setYoSoyAffirmation] = useState("Yo Soy la Presencia Resiliente y SOBERANA en armónica frecuencia con la luz");
  const [affirmationEncrypted, setAffirmationEncrypted] = useState(false);
  const [purgedCount, setPurgedCount] = useState(14820);
  const [selfDestructStatus, setSelfDestructStatus] = useState(false);

  const [gridTelemetry, setGridTelemetry] = useState({
    emotionalFilter: 'Filtro IA: Neutralización de Ruido (-42dB)',
    echoPurgeState: 'Desvinculación Nodos Negativos: 100% Efímero',
    mentalStateVisibility: 'Privacidad ZKP (Sin Almacenamiento)',
    yoSoyValidation: 'Declaración Cifrada ZKP: Verificada',
    caribbeanEdgeNode: 'Nodo Caribe Edge: Latencia 1.2ms (Redis Volátil)'
  });

  const handleRunResonantPurge = () => {
    const newCount = purgedCount + Math.floor(10 + Math.random() * 50);
    setPurgedCount(newCount);
    setGridTelemetry({
      emotionalFilter: `Saneamiento Activo: Ruido Removido (-${(40 + Math.random() * 15).toFixed(1)}dB)`,
      echoPurgeState: `Ecos Purgados Totales: ${newCount.toLocaleString()} Nodos`,
      mentalStateVisibility: 'Estado Mental Normalizado (Mirroring Ético)',
      yoSoyValidation: 'Sello Cifrado ZKP Re-validado en Borde',
      caribbeanEdgeNode: 'Redis Cache Purged: 0 Logs Persistentes'
    });
    setSelfDestructStatus(true);
  };

  const handleEncryptAffirmation = () => {
    setAffirmationEncrypted(true);
  };

  return (
    <div className="relative p-6 rounded-3xl border border-violet-500/20 bg-black/50 backdrop-blur-md space-y-6 overflow-hidden">
      {/* Fluid Clearing / Mirroring Transition Effect */}
      <MirrorClearingEffect 
        isTriggered={frequencyFilterActive} 
        themeColor="violet" 
        label="Filtro de Frecuencia: Saneamiento Especular Regional"
      />

      <motion.div
        key={`resonant-grid-${frequencyFilterActive}`}
        initial={{ opacity: 0.84, filter: 'blur(3.5px) brightness(1.2)' }}
        animate={{ opacity: 1, filter: 'blur(0px) brightness(1)' }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6"
      >
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-700 flex items-center justify-center shadow-lg shrink-0">
            <Wind className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Luminax Resonant Grid
            </h3>
            <p className="text-xs text-violet-400 font-mono">ARQUITECTURA DE SANEAMIENTO ENERGÉTICO Y OPTIMIZACIÓN COGNITIVA REGIONAL</p>
          </div>
        </div>

        <button
          onClick={() => setFrequencyFilterActive(!frequencyFilterActive)}
          className={cn(
            "flex items-center gap-2 px-3.5 py-2 rounded-xl font-bold text-xs transition-all border cursor-pointer shadow-lg active:scale-95",
            frequencyFilterActive
              ? "bg-violet-500/20 border-violet-500/50 text-violet-300 shadow-violet-950/50"
              : "bg-white/5 border-white/10 text-white/40 hover:text-white"
          )}
        >
          <Radio className={cn("w-3.5 h-3.5", frequencyFilterActive ? "animate-pulse text-violet-400" : "")} />
          {frequencyFilterActive ? "FILTRO DE FRECUENCIA: ACTIVO" : "FILTRO DE FRECUENCIA: DESACTIVADO"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend Borde', value: 'Next.js 14 RSC' },
          { icon: Cpu, label: 'Backend Serverless', value: 'Isolated Context Node' },
          { icon: Database, label: 'Database Efímera', value: 'Redis High-Freq Cache' },
          { icon: ShieldCheck, label: 'Auth Cero-Datos', value: 'Zero-Knowledge Proof' },
          { icon: Zap, label: 'Despliegue Caribe', value: 'Edge Nodes (Low Latency)' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-violet-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Interactive Control Panel */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-violet-400" />
            Saneamiento Energético, Purga de Ecos & Declaración "Yo Soy"
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['EMOTIONAL_NOISE', 'ECHO_PURGE', 'MENTAL_STATES', 'YO_SOY_ENGINE', 'CARIBBEAN_EDGE'] as const).map(mod => (
              <button
                key={mod}
                onClick={() => setActiveModule(mod)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  activeModule === mod ? "bg-violet-500 text-white font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mod === 'EMOTIONAL_NOISE' ? 'Filtro Ruido' : mod === 'ECHO_PURGE' ? 'Purga de Ecos' : mod === 'MENTAL_STATES' ? 'Estados Mentales' : mod === 'YO_SOY_ENGINE' ? 'Declaración Yo Soy' : 'Nodo Caribe Edge'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-violet-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-violet-300 font-bold uppercase">Módulo Seleccionado: {activeModule}</span>
            <span className="text-[10px] text-violet-400 font-mono">Auto-Destrucción Logs: {selfDestructStatus ? "PURGADOS" : "ACTIVA"}</span>
          </div>
          <div className="text-violet-100/90 leading-relaxed">
            {activeModule === 'EMOTIONAL_NOISE' && "Filtro de Frecuencia basado en IA: Neutralización automática de interferencias emocionales y estancamientos sociales en entornos regionales."}
            {activeModule === 'ECHO_PURGE' && "Protocolo de Purga de Ecos: Desvinculación de nodos de baja frecuencia y normalización de flujos financieros/sociales mediante almacenamiento volátil Redis."}
            {activeModule === 'MENTAL_STATES' && "Dashboard de Visualización de Estados Mentales: Telemetría de privacidad estricta que no persiste intenciones ni perfiles del usuario."}
            {activeModule === 'YO_SOY_ENGINE' && "Motor de Declaración de 'Yo Soy': Afirmaciones soberanas validadas con criptografía Zero-Knowledge sin exponer datos personales."}
            {activeModule === 'CARIBBEAN_EDGE' && "Despliegue en Nodos Caribe Edge: Ejecución con latencia mínima (1.2ms) aislada del procesamiento central."}
          </div>
        </div>

        {/* Module Specific Actions */}
        {activeModule === 'YO_SOY_ENGINE' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-2">
            <label className="text-[11px] font-mono text-violet-300 block">
              Declaración del "Yo Soy" (Sovereign Cipher):
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={affirmationEncrypted ? "•••••••••••••••• [CIFRADO CON ZKP - ZERO KNOWLEDGE PROOF] ••••••••••••••••" : yoSoyAffirmation}
                onChange={e => !affirmationEncrypted && setYoSoyAffirmation(e.target.value)}
                readOnly={affirmationEncrypted}
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-violet-500"
              />
              <button
                onClick={handleEncryptAffirmation}
                disabled={affirmationEncrypted}
                className="px-3 py-1.5 bg-violet-500/20 hover:bg-violet-500/40 border border-violet-500/50 text-violet-200 text-xs font-bold rounded-lg transition-all"
              >
                {affirmationEncrypted ? "CIFRADO" : "PROTEGER CON ZKP"}
              </button>
            </div>
          </div>
        )}

        {activeModule === 'ECHO_PURGE' && (
          <div className="flex items-center justify-between p-3 bg-violet-950/20 border border-violet-500/30 rounded-lg">
            <div className="flex items-center gap-2 text-xs text-violet-300 font-mono">
              <Flame className="w-4 h-4 text-violet-400 shrink-0" />
              <span>Purga de Ecos Financieros y Sociales Acumulados: {purgedCount.toLocaleString()} Nodos</span>
            </div>
            <button
              onClick={handleRunResonantPurge}
              className="px-3 py-1.5 bg-violet-500/30 hover:bg-violet-500/50 border border-violet-500/50 text-violet-200 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" />
              EJECUTAR PURGA DE ECOS
            </button>
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-violet-400" />
            Telemetría de Saneamiento y Borde Caribe
          </span>
          <button
            onClick={handleRunResonantPurge}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-violet-500/40 bg-violet-500/20 text-violet-300 hover:bg-violet-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            EJECUTAR LIMPIEZA VOLÁTIL
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Filtro Emocional</div>
            <div className="text-xs font-bold text-violet-300 truncate">{gridTelemetry.emotionalFilter}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Purga de Ecos</div>
            <div className="text-xs font-bold text-violet-300 truncate">{gridTelemetry.echoPurgeState}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Estados Mentales</div>
            <div className="text-xs font-bold text-violet-300 truncate">{gridTelemetry.mentalStateVisibility}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Declaración Yo Soy</div>
            <div className="text-xs font-bold text-violet-300 truncate">{gridTelemetry.yoSoyValidation}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Nodo Caribe Edge</div>
            <div className="text-xs font-bold text-violet-300 truncate">{gridTelemetry.caribbeanEdgeNode}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-violet-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-violet-400" />
          Roadmap - Luminax Resonant Grid
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70 font-mono">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-violet-400 font-bold block mb-1">Paso 1: Sensores</span>
            Detección de nodos de estancamiento mediante frecuencia emocional.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-violet-400 font-bold block mb-1">Paso 2: Protocolo Purga</span>
            Normalización de ecos financieros y sociales acumulados.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-violet-400 font-bold block mb-1">Paso 3: Filtro Regional</span>
            Aislamiento de interferencias externas en región Caribe.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-violet-400 font-bold block mb-1">Paso 4: Yo Soy Engine</span>
            Declaraciones protegidas por cifrado e integridad local.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-violet-400 font-bold block mb-1">Paso 5: Self-Destruct</span>
            Eliminación automática de trazas de datos post-procesamiento.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-violet-500/10 flex items-start gap-3">
        <EyeOff className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
        <div>
          <strong>Mirroring Ético Volátil:</strong> El sistema actúa como procesador de paso que no persiste intenciones. Toda la sesión opera en memoria Redis volátil con auto-destrucción garantizada.
        </div>
      </div>
      </motion.div>
    </div>
  );
};
