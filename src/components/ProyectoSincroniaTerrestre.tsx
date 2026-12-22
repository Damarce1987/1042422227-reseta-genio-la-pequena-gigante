import React, { useState } from 'react';
import { 
  Waves, 
  Wind, 
  Eye, 
  EyeOff, 
  Sparkles, 
  Activity, 
  ShieldCheck, 
  Sliders, 
  Globe, 
  Cpu, 
  Database, 
  Radio, 
  RefreshCw, 
  CheckCircle2, 
  Lock, 
  Compass, 
  Moon, 
  Sun, 
  Feather,
  Server,
  Zap,
  Volume2,
  VolumeX,
  Layers
} from 'lucide-react';
import { cn } from '../lib/utils';
import { CognitiveFrequencySlider } from './CognitiveFrequencySlider';

export const ProyectoSincroniaTerrestre = () => {
  const [activeTab, setActiveTab] = useState<'CALM_INTERFACE' | 'COGNITIVE_NOISE_FILTER' | 'TELLURIC_SYNC' | 'POSITIVE_LLM' | 'ZERO_RETENTION'>('CALM_INTERFACE');
  
  // Interactive Controls for Sensory Harmonization
  const [noiseReductionLevel, setNoiseReductionLevel] = useState(88); // 0 - 100%
  const [calmMode, setCalmMode] = useState<'ULTRA_LOW_STIM' | 'NATURAL_FLOW' | 'DEEP_REST'>('NATURAL_FLOW');
  const [ambientSoundMuted, setAmbientSoundMuted] = useState(false);
  const [telluricHarmonicHz, setTelluricHarmonicHz] = useState(432);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [telemetry, setTelemetry] = useState({
    edgeLatency: '0.8 ms (Vercel Edge Network)',
    pineconeSync: 'Pinecone Vector DB: 58,400 Frecuencias de Armonización',
    noiseFilterAttenuation: '88% Supresión de Ruido Cognitivo Ambiental',
    zeroRetentionStatus: 'Privacidad del Yo: Memoria Efímera Zero-Retention Activa',
    telluricResonance: 'Sincronía Telúrica 7.83 Hz / 432 Hz Alineada'
  });

  const telluricEvents = [
    { source: 'Ondas Oceánicas de Fondo', freq: '0.12 Hz', intensity: 'Suave / Rítmico', meaning: 'Inductor de respiración pausada y enfoque sereno' },
    { source: 'Corrientes Telúricas Terrestres', freq: '7.83 Hz', intensity: 'Armónico Estable', meaning: 'Sintonización biológica y equilibrio electromagnético' },
    { source: 'Viento Estratosférico Polar', freq: '0.04 Hz', intensity: 'Pulsante Lento', meaning: 'Atenuación de hiperestimulación auditiva urbana' },
    { source: 'Micro-oscilación Geomagnética', freq: '14.1 Hz', intensity: 'Fluido Coherente', meaning: 'Claridad mental y reducción de saturación cognitiva' }
  ];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleRecalibrateSensoryFilter = () => {
    setTelemetry(prev => ({
      ...prev,
      edgeLatency: `${(0.6 + Math.random() * 0.4).toFixed(1)} ms (Edge Global)`,
      noiseFilterAttenuation: `${noiseReductionLevel}% Atenuación Óptima (Sin Pérdida de Claridad)`
    }));
    showToast('Filtro de reducción de ruido cognitivo recalibrado.');
  };

  const handlePurgeEphemeralData = () => {
    showToast('Sesión efímera purgada. Cero persistencia confirmada por política Zero-Retention.');
  };

  return (
    <div className="p-6 rounded-3xl border border-teal-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 via-emerald-600 to-sky-700 flex items-center justify-center shadow-lg shrink-0">
            <Waves className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Proyecto Sincronía Terrestre
            </h3>
            <p className="text-xs text-teal-400 font-mono">
              ARQUITECTURA DE TRADUCCIÓN INTELIGENTE PARA LA ARMONIZACIÓN SENSORIAL Y REDUCCIÓN DE RUIDO COGNITIVO
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-teal-500/20 border border-teal-500/40 text-teal-300 flex items-center gap-1.5 font-bold">
            <Feather className="w-3.5 h-3.5" /> BAJA ESTIMULACIÓN ACTIVA
          </span>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend Stack', value: 'Next.js + Motion Low-Stim' },
          { icon: Cpu, label: 'Backend Serverless', value: 'Node.js Aislamiento Edge' },
          { icon: Database, label: 'Vector Mapping', value: 'Pinecone Frecuencias' },
          { icon: Lock, label: 'Auth & Biometrics', value: 'OAuth 2.0 + Encriptación' },
          { icon: Server, label: 'Edge Infra', value: 'Vercel Edge Network (0 Latencia)' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-teal-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Control Panel Tabs */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Radio className="w-4 h-4 text-teal-400" />
            Armonización Sensorial, Filtro de Ruido & Sincronía Telúrica
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['CALM_INTERFACE', 'COGNITIVE_NOISE_FILTER', 'TELLURIC_SYNC', 'POSITIVE_LLM', 'ZERO_RETENTION'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all",
                  activeTab === tab ? "bg-teal-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'CALM_INTERFACE' ? 'Interfaz Calma' : tab === 'COGNITIVE_NOISE_FILTER' ? 'Filtro Ruido' : tab === 'TELLURIC_SYNC' ? 'Sincronía Telúrica' : tab === 'POSITIVE_LLM' ? 'LLM Semántico' : 'Zero-Retention'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Context Banner */}
        <div className="bg-white/5 p-3 rounded-lg border border-teal-500/20 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-teal-300 font-bold uppercase">Módulo Seleccionado: {activeTab}</span>
            <span className="text-[10px] text-teal-400">Latencia Edge: {telemetry.edgeLatency}</span>
          </div>
          <div className="text-teal-100/90 leading-relaxed">
            {activeTab === 'CALM_INTERFACE' && "Interfaz Visual Adaptativa de Baja Estimulación (Low-Fidelity): Diseñada para mitigar la sobrecarga dopaminérgica mediante contrastes orgánicos suaves y tipografía fluida."}
            {activeTab === 'COGNITIVE_NOISE_FILTER' && "Filtro de Frecuencia Cognitiva: Algoritmo en el Edge que amortigua el ruido ambiental y los picos de alerta innecesarios, restaurando la paz mental."}
            {activeTab === 'TELLURIC_SYNC' && "Sincronizador de Eventos Telúricos: Conexión con los ritmos biológicos y geológicos de la Tierra para transformar datos complejos en sensaciones intuitivas de calma."}
            {activeTab === 'POSITIVE_LLM' && "Procesamiento de Lenguaje Natural en Contexto Positivo: Modelos de lenguaje ajustados para comunicar información sin generar sesgos de ansiedad ni estrés."}
            {activeTab === 'ZERO_RETENTION' && "Mecanismo de 'Privacidad del Yo' (Zero-Retention Policy): Purga instantánea en memoria al terminar la interacción; sin registros históricos de intenciones personales."}
          </div>
        </div>

        {/* Tab 1: Interfaz Calma */}
        {activeTab === 'CALM_INTERFACE' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <span className="text-xs text-teal-300 font-bold">Modo de Estimulación Visual:</span>
              <div className="flex items-center gap-1.5">
                {(['ULTRA_LOW_STIM', 'NATURAL_FLOW', 'DEEP_REST'] as const).map(mode => (
                  <button
                    key={mode}
                    onClick={() => {
                      setCalmMode(mode);
                      showToast(`Modo visual cambiado a ${mode.replace(/_/g, ' ')}.`);
                    }}
                    className={cn(
                      "px-2.5 py-1 text-[10px] rounded border transition-all",
                      calmMode === mode 
                        ? "bg-teal-500 text-black font-bold border-teal-400" 
                        : "bg-white/5 border-white/10 text-white/60 hover:text-white"
                    )}
                  >
                    {mode === 'ULTRA_LOW_STIM' ? 'Ultra Baja Estimulación' : mode === 'NATURAL_FLOW' ? 'Flujo Natural' : 'Descanso Profundo'}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-teal-950/20 rounded-2xl border border-teal-500/20 text-center space-y-2">
              <div className="inline-flex items-center justify-center p-3 rounded-full bg-teal-500/10 text-teal-300 mb-1">
                <Feather className="w-6 h-6 animate-pulse" />
              </div>
              <h4 className="text-sm font-bold text-white">Espacio de Resonancia Equilibrado</h4>
              <p className="text-[11px] text-teal-200/80 max-w-md mx-auto leading-relaxed">
                "El sistema opera como un espejo de serenidad. Los datos externos no exigen tu atención inmediata; fluyen suavemente al compás de tu propio ritmo biológico."
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: Filtro de Ruido Cognitivo */}
        {activeTab === 'COGNITIVE_NOISE_FILTER' && (
          <div className="space-y-4">
            <CognitiveFrequencySlider 
              initialThreshold={noiseReductionLevel}
              onThresholdChange={(val) => {
                setNoiseReductionLevel(Math.round(val));
                setTelemetry(prev => ({
                  ...prev,
                  noiseFilterAttenuation: `${Math.round(val)}% Supresión de Ruido Cognitivo Ambiental`
                }));
              }}
            />

            <div className="flex justify-end pt-1">
              <button
                onClick={handleRecalibrateSensoryFilter}
                className="px-3.5 py-2 bg-teal-500/20 hover:bg-teal-500/30 border border-teal-500/40 text-teal-200 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                RECALIBRAR FILTRO EN EDGE (RESET A 88%)
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Sincronía Telúrica */}
        {activeTab === 'TELLURIC_SYNC' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="flex items-center justify-between text-xs text-teal-300 font-bold">
              <span>Eventos Telúricos Sincronizados (Pinecone Vector Mapping):</span>
              <span className="text-[10px] text-white/40">Frecuencia Base: {telluricHarmonicHz} Hz</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {telluricEvents.map((evt, idx) => (
                <div key={idx} className="bg-white/5 p-3 rounded-xl border border-white/5 space-y-1.5 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-bold">{evt.source}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/40">
                      {evt.freq}
                    </span>
                  </div>
                  <div className="text-emerald-400 text-[10px] font-medium">{evt.intensity}</div>
                  <p className="text-[10px] text-white/60 pt-0.5 border-t border-white/5">{evt.meaning}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: LLM Semántico Positivo */}
        {activeTab === 'POSITIVE_LLM' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-teal-300 font-bold">Modulación Lingüística Sin Estrés:</div>
            <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="text-white/70">
                <span className="text-teal-400 font-bold">Traducción de Señal Compleja:</span> Los sensores detectan una fluctuación del 12% en la actividad telúrica regional.
              </div>
              <div className="p-2.5 bg-black/50 rounded-lg border border-teal-500/20 text-[11px] text-teal-200/90 leading-relaxed">
                <strong>Salida Armonizada:</strong> "La Tierra está reajustando suavemente sus corrientes subterráneas en un ciclo natural de equilibrio. No se requiere ninguna acción; es un momento ideal para una pausa reflexiva y calma consciente."
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Zero-Retention */}
        {activeTab === 'ZERO_RETENTION' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-teal-300 font-bold flex items-center gap-2">
              <EyeOff className="w-4 h-4 text-teal-400" />
              <span>Gobernanza de Privacidad del Yo (Zero-Retention Policy):</span>
            </div>
            <p className="text-[11px] text-white/70 leading-relaxed">
              Toda interacción, ajuste de frecuencia y procesamiento de señales se ejecuta exclusivamente en el Edge de forma efímera. Al cerrar la sesión o cambiar de módulo, los datos temporales son inmediatamente purgados sin retención en base de datos.
            </p>
            <div className="flex justify-end pt-2">
              <button
                onClick={handlePurgeEphemeralData}
                className="px-4 py-2 bg-teal-500/20 hover:bg-teal-500/30 border border-teal-500/40 text-teal-200 text-xs font-bold rounded-xl flex items-center gap-2 transition-all shadow-lg"
              >
                <Lock className="w-3.5 h-3.5" />
                PURGAR MEMORIA EFÍMERA AHORA
              </button>
            </div>
          </div>
        )}

        {toastMessage && (
          <div className="p-2.5 bg-teal-950/60 border border-teal-500/40 rounded-lg text-teal-200 text-xs flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3 font-mono">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-teal-400" />
            Telemetría de Vercel Edge & Sincronizador Telúrico
          </span>
          <button
            onClick={() => {
              setTelemetry(prev => ({
                ...prev,
                edgeLatency: `${(0.7 + Math.random() * 0.3).toFixed(1)} ms (Edge Sync)`,
                telluricResonance: `Sincronía 7.83 Hz / ${telluricHarmonicHz} Hz (Coherente)`
              }));
              showToast('Telemetría Edge actualizada.');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-teal-500/40 bg-teal-500/20 text-teal-300 hover:bg-teal-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            ACTUALIZAR EDGE
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Latencia Edge</div>
            <div className="text-xs font-bold text-teal-300 truncate">{telemetry.edgeLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Pinecone Vectors</div>
            <div className="text-xs font-bold text-teal-300 truncate">{telemetry.pineconeSync}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Supresión de Ruido</div>
            <div className="text-xs font-bold text-teal-300 truncate">{telemetry.noiseFilterAttenuation}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Resonancia Telúrica</div>
            <div className="text-xs font-bold text-teal-300 truncate">{telemetry.telluricResonance}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Privacidad del Yo</div>
            <div className="text-xs font-bold text-teal-300 truncate">{telemetry.zeroRetentionStatus}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-teal-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-teal-400" />
          Roadmap - Proyecto Sincronía Terrestre
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">Paso 1: Entorno Edge</span>
            Filtros de entrada personalizados de latencia cero.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">Paso 2: IA de Reducción</span>
            Módulo de procesamiento para mitigación de ruido cognitivo.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">Paso 3: Visualización Calma</span>
            Capa minimalista enfocada en la salud mental y serenidad.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">Paso 4: Zero-Retention</span>
            Eliminación garantizada de datos de sesiones previas.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">Paso 5: Calibración Gradual</span>
            Gestión armónica según límites temporales y bienestar.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-teal-500/10 flex items-start gap-3 font-mono">
        <Feather className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
        <div>
          <strong>Amplificador de Paz:</strong> La arquitectura de Proyecto Sincronía Terrestre actúa como un espejo que procesa estímulos externos a través de filtros de armonización en el Edge, garantizando una experiencia relajante sin sobrecarga mental.
        </div>
      </div>
    </div>
  );
};
