import React, { useState, useEffect, useRef } from 'react';
import { 
  Globe, 
  Clock, 
  Thermometer, 
  Wind, 
  Droplets, 
  Navigation, 
  Sparkles, 
  Loader2, 
  Eye, 
  Zap, 
  Share2, 
  CloudIcon, 
  Check, 
  Download,
  Flame,
  Snowflake,
  Activity,
  Maximize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface Epoch {
  id: string;
  name: string;
  yearLabel: string;
  description: string;
  temperature: string;
  oxygen: string;
  co2: string;
  seaLevel: string;
  dominantLife: string;
  gradient: string; // Tailwind gradient for the planetary sphere representation
  details: string[];
}

const EPOCHS: Epoch[] = [
  {
    id: "hadean",
    name: "Eón Hadeico",
    yearLabel: "Hace 4,500 Ma",
    description: "Una Tierra primitiva de magma hirviendo, colosales choques de asteroides y una densa atmósfera ácida primordial.",
    temperature: "230 °C",
    oxygen: "~0%",
    co2: "80,000 ppm",
    seaLevel: "No aplicable",
    dominantLife: "Ninguna (Pre-biótica)",
    gradient: "from-red-600 via-orange-600 to-amber-950",
    details: ["Acreción planetaria", "Océanos de magma fundido", "Impacto creador de la Luna", "Bombardeo intenso tardío"]
  },
  {
    id: "great_oxidation",
    name: "Gran Oxidación",
    yearLabel: "Hace 2,400 Ma",
    description: "El florecimiento de las cianobacterias libera oxígeno masivo, precipitando el hierro marino y creando la primera glaciación global.",
    temperature: "-50 °C",
    oxygen: "1.5%",
    co2: "4,000 ppm",
    seaLevel: "-400 m (Glaciado)",
    dominantLife: "Microbios unicelulares",
    gradient: "from-cyan-750 via-teal-900 to-sky-950",
    details: ["Cianobacterias productoras de O₂", "Tierra bola de nieve (Hurónica)", "Formación de bandas de hierro", "Extinción masiva anaeróbica"]
  },
  {
    id: "pangea",
    name: "Supercontinente Pangea",
    yearLabel: "Hace 250 Ma",
    description: "Todas las masas terrestres unidas en un coloso rodeado por el océano Panthalassa. Climas continentales áridos y álgidos.",
    temperature: "22 °C",
    oxygen: "16%",
    co2: "1,200 ppm",
    seaLevel: "+80 m",
    dominantLife: "Terapisidos y bosques de coníferas",
    gradient: "from-teal-800 via-emerald-800 to-amber-900",
    details: ["Gran desierto central", "Océano Panthalassa único", "Alineamiento tectónico masivo", "Transición previa al Triásico"]
  },
  {
    id: "cretaceous",
    name: "Límite Cretácico",
    yearLabel: "Hace 66 Ma",
    description: "Un invernadero global con bosques tropicales en los polos, mares someros, dinosaurios dominantes y el inminente asteroide de Chicxulub.",
    temperature: "28 °C",
    oxygen: "25%",
    co2: "1,800 ppm",
    seaLevel: "+180 m",
    dominantLife: "Dinosaurios, aves y flores",
    gradient: "from-emerald-700 via-green-600 to-blue-900",
    details: ["Mares interiores someros", "Sin casquetes polares", "Selvas tropicales extendidas", "Colisión cataclísmica inminente"]
  },
  {
    id: "modern",
    name: "Era Holoceno (Moderno)",
    yearLabel: "Presente",
    description: "La Tierra equilibrada que sustenta la civilización humana. Clima holocénico con casquetes polares y distribución continental familiar.",
    temperature: "15 °C",
    oxygen: "21%",
    co2: "420 ppm",
    seaLevel: "Estable (Base: 0 m)",
    dominantLife: "Homo sapiens (Civilización)",
    gradient: "from-blue-600 via-emerald-500 to-indigo-950",
    details: ["Sinergia de biosfera estable", "Retiro templado de glaciaciones", "Biodiversidad holocénica", "Estabilidad climática histórica"]
  },
  {
    id: "future_warming",
    name: "Futuro del Calentamiento",
    yearLabel: "+200 Años en el Futuro",
    description: "Invernadero acelerado por concentraciones extremas de gases. El derretimiento total de glaciares inunda las costas de todos los continentes.",
    temperature: "21 °C",
    oxygen: "20.8%",
    co2: "920 ppm",
    seaLevel: "+65 metros",
    dominantLife: "Vegetación xerófila y fauna adaptable",
    gradient: "from-amber-600 via-blue-500 to-indigo-900",
    details: ["Inundación costera masiva", "Ausencia de casquetes polares", "Mares acidificados calientes", "Migración humana interior"]
  }
];

export function EarthViewerSim() {
  const [sliderIndex, setSliderIndex] = useState<number>(4); // Defaults to Modern
  const [isSliding, setIsSliding] = useState<boolean>(false);
  const [highResLoaded, setHighResLoaded] = useState<boolean>(true);
  const [cameraFlight, setCameraFlight] = useState<string>("Vista General");
  const [flightProgress, setFlightProgress] = useState<number>(100);
  const [savedLogs, setSavedLogs] = useState<boolean>(false);
  const [exportingToDrive, setExportingToDrive] = useState<boolean>(false);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const activeEpoch = EPOCHS[sliderIndex];

  // Simulation of Pelican Mapping's Dual-Resolution Loading System
  useEffect(() => {
    if (isSliding) {
      setHighResLoaded(false);
      if (timerRef.current) clearTimeout(timerRef.current);
    } else {
      // Once user stops sliding, trigger the simulated high-resolution texture download
      timerRef.current = setTimeout(() => {
        setHighResLoaded(true);
      }, 450); // Pelican Mapping solution latency simulation
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [sliderIndex, isSliding]);

  // Handle Fly-To camera smooth flight simulation
  const triggerFlyTo = (targetName: string) => {
    setCameraFlight(targetName);
    setFlightProgress(0);
    
    // Simulate of Pelican Mapping Scene's _postRender framework
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      if (progress >= 100) {
        setFlightProgress(100);
        clearInterval(interval);
      } else {
        setFlightProgress(progress);
      }
    }, 40);
  };

  const handleExportText = () => {
    setExportingToDrive(true);
    // Simulate generation and hook into system drive sync
    setTimeout(() => {
      setExportingToDrive(false);
      setSavedLogs(true);
      setTimeout(() => setSavedLogs(false), 4000);
    }, 1500);

    const reportContent = `
=========================================
REPORTE DE EXPEDICIÓN GEOLÓGICA - EARTHVIEWER
=========================================
Fecha de Exploración: ${new Date().toLocaleDateString()}
Época Analizada: ${activeEpoch.name} (${activeEpoch.yearLabel})
-----------------------------------------
Métrica de Atmósfera & Temperatura:
- Temperatura Promedio: ${activeEpoch.temperature}
- Oxígeno disuelto: ${activeEpoch.oxygen}
- CO2 en la atmósfera: ${activeEpoch.co2}
- Nivel del Mar: ${activeEpoch.seaLevel}
- Forma de Vida Dominante: ${activeEpoch.dominantLife}

Descripción Estructural:
${activeEpoch.description}

Hitos clave descubiertos:
${activeEpoch.details.map((d, i) => `[${i+1}] ${d}`).join('\n')}

Recuperado del núcleo de simulación unificada LuminaX en tiempo real.
    `.trim();

    // Copy to clipboard as standard utility
    navigator.clipboard.writeText(reportContent);
  };

  return (
    <div className="glass-card p-6 md:p-8 rounded-[32px] border border-white/15 relative overflow-hidden bg-black/60 backdrop-blur-2xl mb-8">
      {/* Light highlights */}
      <div className="absolute top-0 left-0 w-48 h-48 bg-emerald-500/5 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-blue-500/5 blur-3xl rounded-full" />
      
      {/* Header section */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10 relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono uppercase tracking-widest text-emerald-400">
              Pelican Mapping Lab
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-[10px] font-mono uppercase tracking-widest text-blue-400 flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" /> Cesium WebGL Engine
            </span>
          </div>
          <h3 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Globe className="w-6 h-6 text-emerald-400 animate-pulse" />
            Simulador Interactivo EarthViewer
          </h3>
          <p className="text-xs text-white/50 mt-1 max-w-xl">
            Técnica de doble búfer de resolución para optimización de Chromebooks. Arrastra la línea de tiempo espacial para alternar dinámicamente eras y modelar el colapso climático.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => triggerFlyTo("Fosa de las Marianas")}
            className={cn(
              "px-3 py-1.5 rounded-xl text-[10px] font-mono font-bold uppercase transition-all flex items-center gap-1 border",
              cameraFlight === "Fosa de las Marianas" 
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                : "bg-white/5 border-white/5 text-white/40 hover:text-white"
            )}
          >
            <Navigation className="w-3 h-3 rotate-45" /> Fly to Marianas
          </button>
          <button 
            onClick={() => triggerFlyTo("Fractura de Pangea")}
            className={cn(
              "px-3 py-1.5 rounded-xl text-[10px] font-mono font-bold uppercase transition-all flex items-center gap-1 border",
              cameraFlight === "Fractura de Pangea" 
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                : "bg-white/5 border-white/5 text-white/40 hover:text-white"
            )}
          >
            <Navigation className="w-3 h-3 rotate-45" /> Fly to Pangea
          </button>
          <button 
            onClick={() => triggerFlyTo("Casquete Ártico")}
            className={cn(
              "px-3 py-1.5 rounded-xl text-[10px] font-mono font-bold uppercase transition-all flex items-center gap-1 border",
              cameraFlight === "Casquete Ártico" 
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                : "bg-white/5 border-white/5 text-white/40 hover:text-white"
            )}
          >
            <Navigation className="w-3 h-3 rotate-45" /> Fly to Ártico
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        
        {/* Planet sphere display and status */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center bg-black/40 border border-white/5 rounded-3xl p-6 relative group overflow-hidden min-h-[320px]">
          {/* Ambient space background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
          
          {/* Active Flight Telemetry Banner */}
          {flightProgress < 100 && (
            <div className="absolute top-4 left-4 right-4 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between text-[11px] font-mono text-emerald-300">
              <span className="flex items-center gap-2">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                POST_RENDER FLY_TO CAMERA: {cameraFlight.toUpperCase()}
              </span>
              <span>{flightProgress}%</span>
            </div>
          )}

          {/* Planetary Sphere representation */}
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 mt-4">
            {/* Outer atmospheric glow */}
            <div className={cn(
              "absolute -inset-4 rounded-full bg-gradient-to-tr opacity-25 blur-xl transition-all duration-700",
              activeEpoch.id === 'hadean' ? 'from-orange-500 shadow-[0_0_50px_rgba(239,68,68,0.3)]' : 
              activeEpoch.id === 'great_oxidation' ? 'from-cyan-400 shadow-[0_0_50px_rgba(6,182,212,0.3)]' :
              activeEpoch.id === 'pangea' ? 'from-emerald-400 shadow-[0_0_50px_rgba(16,185,129,0.3)]' :
              activeEpoch.id === 'cretaceous' ? 'from-green-500 shadow-[0_0_50px_rgba(34,197,94,0.3)]' :
              activeEpoch.id === 'modern' ? 'from-blue-500 shadow-[0_0_50px_rgba(59,130,246,0.3)]' :
              'from-amber-400 shadow-[0_0_50px_rgba(245,158,11,0.3)]'
            )} />

            {/* Simulated Planetary Sphere utilizing gradient matching active epoch */}
            <div className={cn(
              "w-full h-full rounded-full bg-gradient-to-br relative transition-all duration-1000 ease-in-out shadow-[inset_-25px_-25px_50px_rgba(0,0,0,0.9),0_10px_30px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden",
              activeEpoch.gradient,
              !highResLoaded ? "blur-[6px] scale-98 hover:blur-[6px]" : "blur-none scale-100 transition-all duration-500"
            )}>
              {/* Landmass shapes simulation inside sphere utilizing clip-paths or structural swirls */}
              <div className={cn(
                "absolute inset-0 opacity-40 mix-blend-overlay transition-all duration-1000",
                activeEpoch.id === 'hadean' ? "bg-[radial-gradient(circle_at_30%_20%,#f97316_0%,transparent_50%),radial-gradient(circle_at_70%_80%,#ef4444_0%,transparent_60%)] animate-[spin_60s_linear_infinite]" :
                activeEpoch.id === 'great_oxidation' ? "bg-[radial-gradient(circle_at_50%_50%,#22d3ee_0%,transparent_70%)] animate-[spin_40s_linear_infinite]" :
                activeEpoch.id === 'pangea' ? "bg-[radial-gradient(circle_at_40%_40%,#10b981_0%,transparent_40%),radial-gradient(circle_at_60%_60%,#b45309_0%,transparent_40%)] animate-[spin_25s_linear_infinite]" :
                activeEpoch.id === 'cretaceous' ? "bg-[radial-gradient(circle_at_30%_30%,#10b981_0%,transparent_30%),radial-gradient(circle_at_70%_60%,#22c55e_0%,transparent_40%)] animate-[spin_30s_linear_infinite]" :
                activeEpoch.id === 'modern' ? "bg-[radial-gradient(circle_at_20%_30%,#22c55e_0%,transparent_30%),radial-gradient(circle_at_75%_55%,#3b82f6_0%,transparent_40%)] animate-[spin_35s_linear_infinite]" :
                "bg-[radial-gradient(circle_at_40%_35%,#e11d48_0%,transparent_30%),radial-gradient(circle_at_65%_70%,#d97706_0%,transparent_40%)] animate-[spin_32s_linear_infinite]"
              )} />
              
              {/* Polar Ice Cap representation based on sea level/temp */}
              {activeEpoch.id === 'great_oxidation' && (
                <div className="absolute top-0 inset-x-0 h-10 bg-white/90 blur-sm rounded-t-full relative" />
              )}
              {activeEpoch.id === 'modern' && (
                <>
                  <div className="absolute top-0 inset-x-0 h-4 bg-white/80 blur-[2px] rounded-t-full" />
                  <div className="absolute bottom-0 inset-x-0 h-3 bg-white/60 blur-[3px] rounded-b-full" />
                </>
              )}
            </div>

            {/* Grid coordinates overlay lines */}
            <div className="absolute inset-0 rounded-full border border-white/5 pointer-events-none after:content-[''] after:absolute after:inset-y-0 after:left-1/2 after:border-r after:border-dashed after:border-white/5 before:content-[''] before:absolute before:inset-x-0 before:top-1/2 before:border-b before:border-dashed before:border-white/5" />
          </div>

          {/* Load-Resolution Performance Feedback */}
          <div className="mt-6 flex items-center gap-1.5">
            {!highResLoaded ? (
              <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-mono bg-cyan-950/40 border border-cyan-800/30 px-3 py-1 rounded-full animate-pulse">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Textura de baja resolución (Deslizando...)</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono bg-emerald-950/40 border border-emerald-800/30 px-3 py-1 rounded-full">
                <Check className="w-3.5 h-3.5" />
                <span>Textura de alta resolución (Cargada)</span>
              </div>
            )}
          </div>
        </div>

        {/* Geological, Climatic, and Historical Details */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-emerald-400 tracking-wider">MARCADOR EPOCAL</span>
              <span className="text-sm font-mono font-bold text-white/50">{activeEpoch.yearLabel}</span>
            </div>

            <div>
              <h4 className="text-2xl font-black text-white">{activeEpoch.name}</h4>
              <p className="text-xs text-white/70 leading-relaxed mt-2">{activeEpoch.description}</p>
            </div>

            {/* Matrix of Atmospheric and Biospheric Data */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                <div className="flex items-center gap-1.5 text-white/30 text-[10px] uppercase font-mono tracking-wider">
                  <Thermometer className="w-3.5 h-3.5 text-red-400" /> Temp
                </div>
                <p className="text-base font-bold text-white mt-1">{activeEpoch.temperature}</p>
              </div>

              <div className="p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                <div className="flex items-center gap-1.5 text-white/30 text-[10px] uppercase font-mono tracking-wider">
                  <Wind className="w-3.5 h-3.5 text-teal-400" /> Oxígeno
                </div>
                <p className="text-base font-bold text-white mt-1">{activeEpoch.oxygen}</p>
              </div>

              <div className="p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                <div className="flex items-center gap-1.5 text-white/30 text-[10px] uppercase font-mono tracking-wider">
                  <Droplets className="w-3.5 h-3.5 text-blue-400" /> Nivel Mar
                </div>
                <p className="text-base font-bold text-white mt-1">{activeEpoch.seaLevel}</p>
              </div>

              <div className="p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                <div className="flex items-center gap-1.5 text-white/30 text-[10px] uppercase font-mono tracking-wider">
                  <Activity className="w-3.5 h-3.5 text-amber-400" /> CO₂ Atm
                </div>
                <p className="text-base font-bold text-white mt-1">{activeEpoch.co2}</p>
              </div>
            </div>

            {/* Biosphere notes and bullet point details */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono border-b border-white/5 pb-2">
                <span className="text-white/40">BIOTA HEGEMÓNICA:</span>
                <span className="text-emerald-400 font-bold">{activeEpoch.dominantLife}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-white/50 font-mono">
                {activeEpoch.details.map((detail, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <span className="w-1 h-1 bg-emerald-400 rounded-full" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sincronización Google Drive / Exportación de Hallazgos */}
          <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest font-mono flex items-center gap-1">
                <CloudIcon className="w-3 h-3" /> Integración Google Drive
              </span>
              <p className="text-xs text-white/50 mt-1">Exporta un dossier detallado de la época geológica seleccionada.</p>
            </div>
            <button
              onClick={handleExportText}
              disabled={exportingToDrive}
              className={cn(
                "px-4 py-2 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-2 transition-all shadow-md shrink-0 border",
                savedLogs 
                  ? "bg-green-500/10 border-green-500/20 text-green-300"
                  : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 text-white"
              )}
            >
              {exportingToDrive ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                  Sincronizando...
                </>
              ) : savedLogs ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-400" />
                  ¡Copiado e Informado!
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  Copiar Dossier Científico
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Deep Time Slider timeline control */}
      <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
        <div className="flex items-center justify-between mb-4">
          <label className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
            Línea de Tiempo del Enlace Temporal (Deep Time Timeline)
          </label>
          <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
            {activeEpoch.yearLabel}
          </span>
        </div>

        {/* Timeline Slider Track */}
        <div className="relative pt-2 pb-6 px-3">
          <input 
            type="range" 
            min="0" 
            max={EPOCHS.length - 1} 
            value={sliderIndex}
            onChange={(e) => setSliderIndex(parseInt(e.target.value))}
            onMouseDown={() => setIsSliding(true)}
            onMouseUp={() => setIsSliding(false)}
            onTouchStart={() => setIsSliding(true)}
            onTouchEnd={() => setIsSliding(false)}
            className="w-full h-1.5 rounded-full bg-white/10 focus:outline-none appearance-none cursor-pointer accent-emerald-400 transition-all"
          />

          {/* Stepped Year Labels */}
          <div className="absolute inset-x-3 bottom-0 flex justify-between text-[9px] font-mono text-white/30 truncate mt-2 select-none">
            {EPOCHS.map((ep, idx) => (
              <button 
                key={ep.id}
                onClick={() => setSliderIndex(idx)}
                className={cn(
                  "hover:text-white transition-colors cursor-pointer text-center flex flex-col items-center max-w-[80px]",
                  idx === sliderIndex ? "text-emerald-400 font-bold" : ""
                )}
              >
                <span className={cn("w-1 h-1 rounded-full mb-1", idx === sliderIndex ? "bg-emerald-400 scale-125" : "bg-white/15")} />
                <span className="hidden sm:inline whitespace-nowrap">{ep.yearLabel.replace("Hace ", "")}</span>
                <span className="sm:hidden">{idx + 1}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
