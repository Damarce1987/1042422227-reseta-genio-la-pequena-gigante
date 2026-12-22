import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  FlaskConical, 
  ShieldAlert, 
  Radio, 
  Binary, 
  Cpu, 
  Cpu as FfiIcon, 
  Lock, 
  Activity, 
  CheckCircle2, 
  Search, 
  Sliders, 
  Gauge, 
  Maximize2, 
  Volume2, 
  VolumeX, 
  FileCheck,
  RefreshCw,
  Compass
} from 'lucide-react';
import { cn } from '../lib/utils';

// Structuring the actual minerals from the Lumina X Core PDF document
interface Mineral {
  id: number;
  name: string;
  type: 'VIRGENES' | 'PROACTIVO' | 'ANCESTRAL' | 'GLOBAL';
  lat: number;
  lng: number;
  hardness: string;
  formula: string;
  status: string;
  description?: string;
}

const MINERALS_DATABASE: Mineral[] = [
  // VIRGENES
  { id: 1, name: "Solstis Sill #1", type: "VIRGENES", lat: 26.7078, lng: 45.3038, hardness: "8.2 Mohs", formula: "LaFeAsO1-xFx", status: "Eco-Approved", description: "Yacimiento piezoeléctrico de alta rigidez anisotrópica." },
  { id: 2, name: "Apex Sync Node #2", type: "VIRGENES", lat: 48.6982, lng: -86.3762, hardness: "7.5 Mohs", formula: "LiNbO3-Beta", status: "Licensed", description: "Resonancia ferroeléctrica excepcional para microondas cuánticas." },
  { id: 3, name: "Magma Resonator #3", type: "VIRGENES", lat: 62.0871, lng: 119.3810, hardness: "7.8 Mohs", formula: "SiO2-Nb", status: "Sovereign-Reserved", description: "Veta dopada de niobio con resistencia termo-vibratoria extrema." },
  { id: 4, name: "Vesta Chasm #4", type: "VIRGENES", lat: 64.5096, lng: -141.2357, hardness: "7.5 Mohs", formula: "YBa2Cu3O7", status: "Sovereign-Reserved", description: "Compuesto cerámico super-conductor de fase cristalina vívida." },
  { id: 5, name: "Cosmo Rift #5", type: "VIRGENES", lat: 55.5377, lng: 149.8989, hardness: "7.5 Mohs", formula: "LiNbO3-Beta", status: "Licensed", description: "Estructura polarizada ideal para desviar ruidos electromagnéticos." },
  { id: 6, name: "Solstis Resonator #6", type: "VIRGENES", lat: 36.7563, lng: -144.5616, hardness: "7.5 Mohs", formula: "YBa2Cu3O7", status: "Sovereign-Reserved", description: "Yacimiento virgen optimizado para acoplamiento de espín cuántico." },
  { id: 7, name: "Apex Resonator #7", type: "VIRGENES", lat: 11.4826, lng: 125.7221, hardness: "7.0 - 8.0 Mohs", formula: "LiNbO3-Beta", status: "Eco-Approved", description: "Cristal óptico no lineal para modulación láser piezo-inducida." },
  { id: 8, name: "Apex Chasm #8", type: "VIRGENES", lat: -15.8193, lng: -95.1403, hardness: "8.2 Mohs", formula: "YBa2Cu3O7", status: "Sovereign-Reserved", description: "Capa cristalina profunda con coeficientes dieléctricos insuperables." },
  { id: 9, name: "Echo Crystalline Ridge #9", type: "VIRGENES", lat: -40.3270, lng: 55.6723, hardness: "7.0 - 8.0 Mohs", formula: "Ta2O5-Zr", status: "Eco-Approved", description: "Malla de óxido de tantalio dopada con circonio protector." },
  { id: 10, name: "Aura Nexus #10", type: "VIRGENES", lat: -57.7117, lng: -11.0045, hardness: "8.2 Mohs", formula: "YBa2Cu3O7", status: "Sovereign-Reserved", description: "Superconductor superconductor cristalizado de fase de alta presión." },
  
  // PROACTIVO
  { id: 111, name: "Chronos Chasm #111", type: "PROACTIVO", lat: 7.9896, lng: 72.0330, hardness: "5.2 Mohs", formula: "Fe3O4-Quantum", status: "Under-Audit", description: "Magnetita nanométrica altamente predictiva ante pulsos tectónicos." },
  { id: 112, name: "Krypton Acclivity #112", type: "PROACTIVO", lat: -19.2213, lng: -28.9309, hardness: "5.2 Mohs", formula: "Bi2Se3-Te", status: "Under-Audit", description: "Aislante topológico de alta fidelidad biotecnológica." },
  { id: 113, name: "Vesta Deposit #113", type: "PROACTIVO", lat: -43.0371, lng: -16.8733, hardness: "6.0 Mohs", formula: "TiO2-Polymer", status: "Under-Audit", description: "Sustrato de polímero inorgánico reactivo sensible a la luz biosolar." },
  { id: 114, name: "Krypton Vein #114", type: "PROACTIVO", lat: -59.2513, lng: 61.1015, hardness: "5.0 - 5.5 Mohs", formula: "Au-Bio-Resonant", status: "Active-Research", description: "Nanopartículas de oro sobre matriz biocompatible neural." },
  { id: 115, name: "Krypton Vortex #115", type: "PROACTIVO", lat: -65.0, lng: -99.6229, hardness: "5.8 Mohs", formula: "Bi2Se3-Te", status: "Under-Audit", description: "Sintonizador termo-cuántico sensible a fluctuaciones biológicas." },
  { id: 116, name: "Krypton Rift #116", type: "PROACTIVO", lat: -59.2677, lng: 128.8395, hardness: "5.2 Mohs", formula: "Fe3O4-Quantum", status: "Active-Research", description: "Malla magnética nano-calibrada con respuesta rápida." },
  { id: 117, name: "BioPulse Crystalline Ridge #117", type: "PROACTIVO", lat: -43.0670, lng: -146.0224, hardness: "5.0 - 5.5 Mohs", formula: "Fe3O4-Quantum", status: "Under-Audit", description: "Red nano-germinativa para regeneración y bio-sensores." },
  { id: 118, name: "Krypton Nexus #118", type: "PROACTIVO", lat: -19.2594, lng: 149.5669, hardness: "6.0 Mohs", formula: "Fe3O4-Quantum", status: "Active-Research", description: "Sensor piezo-magnético para monitoreo neuronal constante." },
  { id: 119, name: "Aether Chasm #119", type: "PROACTIVO", lat: 7.9500, lng: -139.1417, hardness: "5.2 Mohs", formula: "C60-Fe2O3", status: "Under-Audit", description: "Fullerenos dopados para absorción y mitigación de ruido." },
  { id: 120, name: "Chronos Vein #120", type: "PROACTIVO", lat: 33.7552, lng: 115.7208, hardness: "5.8 Mohs", formula: "TiO2-Polymer", status: "Under-Audit", description: "Película conductora transparente bio-compatible." },

  // ANCESTRAL
  { id: 206, name: "Chronos Deposit #206", type: "ANCESTRAL", lat: -43.7394, lng: -54.5656, hardness: "9.0 Mohs (Ruby)", formula: "MgAl2O4", status: "Ancestral Zone", description: "Espinela roja pura de grado rubí cristalizada en eras arcaicas." },
  { id: 207, name: "Vesta Resonator #207", type: "ANCESTRAL", lat: -20.1202, lng: 94.2174, hardness: "10.0 Mohs", formula: "ZrSiO4-Heritage", status: "Off-Extraction Treaty", description: "Zircón de dureza extrema calificado bajo acuerdos de soberanía." },
  { id: 208, name: "Beryl Sill #208", type: "ANCESTRAL", lat: 7.0528, lng: -125.0692, hardness: "9.2 Mohs", formula: "ZrSiO4-Heritage", status: "Off-Extraction Treaty", description: "Cristal antiguo con matriz de circonio ultra-puro inercial." },
  { id: 209, name: "Apex Strata #209", type: "ANCESTRAL", lat: 32.9800, lng: 144.2395, hardness: "9.2 Mohs", formula: "MgAl2O4", status: "Ancestral Zone", description: "Estructura monoclínica con respuesta vibracional sub-armónica." },
  { id: 210, name: "BioPulse Vortex #210", type: "ANCESTRAL", lat: 53.0820, lng: -149.9379, hardness: "9.2 Mohs", formula: "Be3Al2(SiO3)6", status: "Protected (Heritage)", description: "Esmeralda verde antigua con propiedades resonantes naturales." },
  { id: 211, name: "Zephyr Vortex #211", type: "ANCESTRAL", lat: 63.8082, lng: 141.6320, hardness: "8.5 Mohs", formula: "ZrSiO4-Heritage", status: "Protected (Heritage)", description: "Matriz masiva inercial con atenuación de ruido magnético." },
  { id: 212, name: "Helios Nexus #212", type: "ANCESTRAL", lat: 63.2639, lng: -120.0977, hardness: "9.0 Mohs", formula: "MgAl2O4", status: "Ancestral Zone", description: "Espinela mineralizada del eón proterozoico." },

  // GLOBAL
  { id: 276, name: "Solstis Vein #276", type: "GLOBAL", lat: -38.1673, lng: -21.1827, hardness: "Plasma Resonant", formula: "SiC-Graphene-Layer", status: "Non-Extractable Core", description: "Malla híbrida sintonizada capaz de operar a nivel de ondas de plasma." },
  { id: 277, name: "Krypton Strata #277", type: "GLOBAL", lat: -56.4152, lng: -24.6563, hardness: "None", formula: "SiO2-Quartz-Sync", status: "Classified-Sovereign", description: "Cuarzo termo-estable estabilizado mediante bucles electromagnéticos." },
  { id: 278, name: "Helios Crystalline Ridge #278", type: "GLOBAL", lat: -64.6985, lng: 68.1924, hardness: "None", formula: "Plasma-Holo-Glass", status: "Classified-Sovereign", description: "Cristal holográfico cuántico que proyecta espectros lumínicos de plasma." },
  { id: 279, name: "Apex Sync Node #279", type: "GLOBAL", lat: -61.5541, lng: -105.3593, hardness: "Variable", formula: "Plasma-Holo-Glass", status: "Non-Extractable Core", description: "Nodo sintonizador autoregulado que sincroniza redes mundiales de datos." }
];

interface QuantumBioLabProps {
  activeRecipe: any;
}

export function QuantumBioLab({ activeRecipe }: QuantumBioLabProps) {
  // General State
  const [selectedMineral, setSelectedMineral] = useState<Mineral>(MINERALS_DATABASE[0]);
  const [filterType, setFilterType] = useState<'ALL' | 'VIRGENES' | 'PROACTIVO' | 'ANCESTRAL' | 'GLOBAL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Frequency Sweep & Audio states
  const [resonanceFreq, setResonanceFreq] = useState(432); // Optimizado a 432 MHz / Hz
  const [isToneGenerating, setIsToneGenerating] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Device Forger state
  const [forgingDevice, setForgingDevice] = useState<'none' | 'sintonizador' | 'neural' | 'enclave'>('none');
  const [forgeProgress, setForgeProgress] = useState(0);
  const [forgingLogs, setForgingLogs] = useState<string[]>([]);
  const [forgedDevices, setForgedDevices] = useState<{ id: string; name: string; mineral: string; freq: number; date: string }[]>([]);

  // ZKP Vault state
  const [zkpLatInput, setZkpLatInput] = useState('-43.7394');
  const [zkpLngInput, setZkpLngInput] = useState('-54.5656');
  const [zkpValidationResult, setZkpValidationResult] = useState<{
    status: 'idle' | 'validating' | 'verified' | 'failed';
    proof?: string;
    message?: string;
  }>({ status: 'idle' });

  // Oscilloscope Animation Ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const canvasContainerRef = useRef<HTMLDivElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Sync canvas oscilloscope and manage client container resize optimization
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvasContainerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Direct resize updates on the canvas element without React re-render cycles
    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    
    resizeObserver.observe(container);
    handleResize(); // Initial measurement

    let phase = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw gridlines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let i = 0; i < canvas.height; i += 30) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      // Draw Main Resonance Cyan Wave
      ctx.strokeStyle = '#00f2ff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const rad = (x / canvas.width) * Math.PI * 4;
        // Frequency multiplier scales beautifully
        const freqScalar = resonanceFreq / 432;
        const amplitude = 35 * Math.sin(rad * freqScalar - phase);
        const y = canvas.height / 2 + amplitude + (Math.sin(rad * 10 - phase * 2) * 4);
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      // Draw Subharmonic Rose Wave-Mirror
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const rad = (x / canvas.width) * Math.PI * 3;
        const freqScalar = (432 / resonanceFreq);
        const amplitude = 22 * Math.cos(rad * freqScalar + phase * 1.5);
        const y = canvas.height / 2 + amplitude;
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      phase += 0.06 * (resonanceFreq / 300);
      animationFrameRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      resizeObserver.disconnect();
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [resonanceFreq]);

  // Audio Tone Generator (Web Audio API) using robust, standard oscillators
  const handleToggleAudio = () => {
    if (isToneGenerating) {
      stopAudioTone();
    } else {
      startAudioTone();
    }
  };

  const startAudioTone = () => {
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return;

      const ctx = new AudioCtxClass();
      audioContextRef.current = ctx;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Dynamic frequency scalar translated from MHz simulation range to safe human audio band
      // 432 MHz -> 432 Hz! Extremely safe and soothing Solfeggio frequency!
      const humanAudibleFreq = resonanceFreq; 

      osc.type = 'sine';
      osc.frequency.setValueAtTime(humanAudibleFreq, ctx.currentTime);

      // Low volume to maintain user peace
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.07, ctx.currentTime + 0.3); // Safe warm fade-in

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();

      oscillatorRef.current = osc;
      gainNodeRef.current = gain;
      setIsToneGenerating(true);
    } catch (err) {
      console.error("Web Audio API not allowed or supported on this browser:", err);
    }
  };

  const stopAudioTone = () => {
    try {
      if (oscillatorRef.current && gainNodeRef.current && audioContextRef.current) {
        const ctx = audioContextRef.current;
        gainNodeRef.current.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.1);
        setTimeout(() => {
          oscillatorRef.current?.stop();
          audioContextRef.current?.close();
          oscillatorRef.current = null;
          gainNodeRef.current = null;
          audioContextRef.current = null;
        }, 120);
      }
    } catch (_) {}
    setIsToneGenerating(false);
  };

  useEffect(() => {
    // Dynamic adjustment of frequency while playing
    if (isToneGenerating && oscillatorRef.current && audioContextRef.current) {
      oscillatorRef.current.frequency.setValueAtTime(resonanceFreq, audioContextRef.current.currentTime);
    }
  }, [resonanceFreq, isToneGenerating]);

  // Stop tone when leaving/unmounting component
  useEffect(() => {
    return () => {
      try {
        oscillatorRef.current?.stop();
        audioContextRef.current?.close();
      } catch (_) {}
    };
  }, []);

  // Filtered minerals query list
  const filteredMinerals = React.useMemo(() => {
    return MINERALS_DATABASE.filter(m => {
      const matchesFilter = filterType === 'ALL' || m.type === filterType;
      const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            m.formula.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            m.status.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [filterType, searchQuery]);

  // Device Synthesis Simulator (FORJADOR FFI Layer)
  const handleForgeDevice = (deviceKey: 'sintonizador' | 'neural' | 'enclave') => {
    if (forgingDevice !== 'none') return;
    
    setForgingDevice(deviceKey);
    setForgeProgress(0);
    
    const deviceNames = {
      'sintonizador': 'Sintonizador de Curvatura Cuántica FFI',
      'neural': 'Bio-Sensor de Salud Neural Trans-Sináptica',
      'enclave': 'Enclave Blindado de Frecuencias de Curvatura'
    };

    const targetName = deviceNames[deviceKey];
    const steps = [
      "Iniciando enlace de bajo nivel para arquitectura x64/ARM...",
      "Estableciendo enlace piezoeléctrico mediante " + selectedMineral.formula + "...",
      "Calibrando decibelios y telemetría inercial del sintonizador...",
      "Inyectando firmas geomagnéticas del yacimiento ancestral...",
      "Formulando cúpula de criptografía Zero-Knowledge Proofs...",
      "Ajustando resonancia central al nivel cuántico en " + resonanceFreq + " Hz...",
      "Verificación biotecnológica completada con éxito. Dispositivo listo!"
    ];

    setForgingLogs([steps[0]]);

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      if (currentStep < steps.length) {
        setForgeProgress((currentStep / (steps.length - 1)) * 100);
        setForgingLogs(prev => [...prev, steps[currentStep]]);
      } else {
        clearInterval(interval);
        setTimeout(() => {
          // Add created device to historic inventory list
          const newDevice = {
            id: 'dev-' + Math.random().toString(36).substring(2, 7).toUpperCase(),
            name: targetName,
            mineral: selectedMineral.name,
            freq: resonanceFreq,
            date: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
          };
          setForgedDevices(prev => [newDevice, ...prev]);
          setForgingDevice('none');
          setForgeProgress(0);
          setForgingLogs([]);
        }, 800);
      }
    }, 900);
  };

  // Zero Knowledge Proof Geodatos Vault (Private Validation Layer)
  const handleValidateZkp = () => {
    setZkpValidationResult({ status: 'validating' });
    
    setTimeout(() => {
      const inputLat = parseFloat(zkpLatInput);
      const inputLng = parseFloat(zkpLngInput);

      if (isNaN(inputLat) || isNaN(inputLng)) {
        setZkpValidationResult({
          status: 'failed',
          message: "Coordenadas geodatos en formato decimal inválido."
        });
        return;
      }

      // Check if coordinates correspond to any of our ancestral/protected reserves
      const matchedReserve = MINERALS_DATABASE.find(m => {
        const deltaLat = Math.abs(m.lat - inputLat);
        const deltaLng = Math.abs(m.lng - inputLng);
        return deltaLat < 0.1 && deltaLng < 0.1; // 0.1 threshold is ~11km tolerance matching real earth scales
      });

      if (matchedReserve) {
        // Build a simulated high-fidelity ZKP Hash validation proof without disclosing exact locations!
        const fakeProof = 'zkp-proof-sha256-' + 
          window.btoa(unescape(encodeURIComponent(`${matchedReserve.name}-${matchedReserve.formula}-${Date.now()}`)))
          .substring(10, 48) + '-secure';

        setZkpValidationResult({
          status: 'verified',
          proof: fakeProof,
          message: `¡Cálculo criptográfico exitoso! El enclave coincide con la zona protegida de ${matchedReserve.name} (${matchedReserve.type}). Firma geomagnética verificada bajo ZKP sin exponer los metadatos al bus de internet.`
        });
      } else {
        setZkpValidationResult({
          status: 'failed',
          message: "Las coordenadas ingresadas no tienen coincidencia bajo enclaves cuánticos ancestrales conocidos. El validador ZKP rechazó la autenticación para proteger de prospecciones maliciosas."
        });
      }
    }, 1200);
  };

  return (
    <div className="glass-card rounded-[32px] border border-white/10 bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden relative shadow-2xl p-6 md:p-8">
      {/* Decorative ambient glowing grids */}
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-cyan-500/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none" />

      {/* Main Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6 mb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-[9px] font-mono text-cyan-400 font-bold uppercase tracking-widest flex items-center gap-1">
              <FlaskConical className="w-3 h-3" /> LuminaX Core Engine
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-widest">
              Sovereign Private Cloud Platform
            </span>
          </div>
          <h2 className="text-3xl font-black text-white tracking-tight">Quantum-Bio Mineral Laboratory</h2>
          <p className="text-xs text-white/50 max-w-2xl">
            Soberanía digital absoluta para el análisis piezoeléctrico, decodificación predictiva y enclaves inerciales de alta montaña bajo la firma del eón natural.
          </p>
        </div>
        
        <div className="flex items-center gap-2 bg-black/40 border border-white/5 px-4 py-2 rounded-2xl">
          <Activity className="text-cyan-400 w-4 h-4 animate-pulse shrink-0" />
          <div className="text-left font-mono">
            <p className="text-[9px] text-white/30 uppercase leading-none">Sensor de Telemetría</p>
            <p className="text-[11px] text-emerald-400 font-bold tracking-wider mt-0.5">LINE MULTI-STANDBY</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Decodificador De Minerales (LuminaOfSol) & Navigation */}
        <div className="lg:col-span-4 space-y-6 flex flex-col">
          <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-4 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-emerald-400 font-bold" />
                <h3 className="font-mono text-xs uppercase font-bold tracking-wider text-white">Yacimientos Identificados</h3>
              </div>
              <span className="text-[10px] font-mono bg-white/5 px-2 py-0.5 rounded text-white/50">{filteredMinerals.length} de {MINERALS_DATABASE.length} Yacimientos</span>
            </div>

            {/* Filter types */}
            <div className="grid grid-cols-5 gap-1 mb-3">
              {(['ALL', 'VIRGENES', 'PROACTIVO', 'ANCESTRAL', 'GLOBAL'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setFilterType(tab)}
                  className={cn(
                    "text-[8px] font-mono font-bold py-1.5 rounded transition-all truncate border",
                    filterType === tab 
                      ? "bg-emerald-400/10 border-emerald-400/30 text-emerald-400"
                      : "bg-transparent border-transparent text-white/30 hover:text-white"
                  )}
                  title={tab}
                >
                  {tab === 'ALL' ? 'TODOS' : tab}
                </button>
              ))}
            </div>

            {/* Search Input bar */}
            <div className="relative mb-3">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-white/30" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por fórmula o nombre..."
                className="w-full bg-black/40 border border-white/5 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-white/20 focus:outline-none focus:border-emerald-500/40 font-mono transition-colors"
              />
            </div>

            {/* Minerals Scroll list */}
            <div className="space-y-1.5 overflow-y-auto max-h-[300px] flex-1 pr-1 custom-scrollbar">
              {filteredMinerals.map(m => (
                <button
                  key={m.id}
                  onClick={() => setSelectedMineral(m)}
                  className={cn(
                    "w-full p-2.5 rounded-xl text-left border flex items-center justify-between transition-all font-mono",
                    selectedMineral.id === m.id
                      ? "bg-emerald-400/10 border-emerald-400/30 text-emerald-400"
                      : "bg-white/[0.01] border-white/5 hover:bg-white/[0.03] text-white/60 hover:text-white"
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className={cn(
                        "w-2 h-2 rounded-full shrink-0",
                        m.type === 'VIRGENES' && "bg-cyan-400",
                        m.type === 'PROACTIVO' && "bg-orange-400",
                        m.type === 'ANCESTRAL' && "bg-red-400",
                        m.type === 'GLOBAL' && "bg-purple-400"
                      )} />
                      <span className="text-xs font-bold truncate block">{m.name}</span>
                    </div>
                    <span className="text-[10px] text-white/30 block mt-0.5 truncate">{m.formula} • {m.hardness}</span>
                  </div>
                  <span className="text-[9px] font-bold text-white/20 bg-white/5 px-2 py-0.5 rounded capitalize shrink-0 ml-2">{m.type.toLowerCase()}</span>
                </button>
              ))}
              {filteredMinerals.length === 0 && (
                <div className="text-center py-8 text-white/30 text-xs font-mono">Sin resultados.</div>
              )}
            </div>
          </div>
        </div>

        {/* CENTER COLUMN: Lab Decodificador Piezoeléctrico 'LuminaOfSol' & Audio sweep */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/5 blur-2xl pointer-events-none" />
            
            <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
              <FlaskConical className="w-4 h-4 text-cyan-400" />
              <h3 className="font-mono text-xs uppercase font-bold tracking-wider text-white">LuminaOfSol Decodificador</h3>
            </div>

            {/* Mineral Specs Profile */}
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 className="text-xl font-bold text-white tracking-tight">{selectedMineral.name}</h4>
                  <p className="text-xs text-cyan-44 font-mono font-semibold mt-0.5">{selectedMineral.formula}</p>
                </div>
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase border",
                  selectedMineral.type === 'VIRGENES' && 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400',
                  selectedMineral.type === 'PROACTIVO' && 'bg-orange-500/10 border-orange-500/20 text-orange-400',
                  selectedMineral.type === 'ANCESTRAL' && 'bg-rose-500/10 border-rose-500/20 text-rose-400',
                  selectedMineral.type === 'GLOBAL' && 'bg-purple-500/10 border-purple-500/20 text-purple-400',
                )}>
                  {selectedMineral.type}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 font-mono text-[11px] bg-black/40 p-4 rounded-xl border border-white/5">
                <div>
                  <span className="text-white/30 uppercase block text-[9px] tracking-wider">Metrología Dureza</span>
                  <span className="text-white font-semibold block mt-0.5">{selectedMineral.hardness}</span>
                </div>
                <div>
                  <span className="text-white/30 uppercase block text-[9px] tracking-wider font-mono">Coordenadas de Resonancia</span>
                  <span className="text-white font-semibold block mt-0.5 truncate">{selectedMineral.lat}, {selectedMineral.lng}</span>
                </div>
                <div className="col-span-2 border-t border-white/5 pt-2 mt-1">
                  <span className="text-white/30 uppercase block text-[9px] tracking-wider font-mono">Estado Científico Sostenible</span>
                  <span className="text-emerald-400 font-bold block mt-0.5 uppercase tracking-wide">{selectedMineral.status}</span>
                </div>
              </div>

              <p className="text-xs text-white/60 leading-relaxed font-sans italic border-l-2 border-cyan-500/50 pl-3">
                {selectedMineral.description}
              </p>
            </div>

            {/* Sonda de Resonancia Arqueológica (Audio sweep 432 Hz Solfeggio) */}
            <div className="border-t border-white/5 pt-4 mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Radio className={cn("w-4 h-4 text-cyan-400", isToneGenerating ? "animate-spin" : "")} />
                  <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-white">Sonda de Resonancia (432 Hz)</span>
                </div>
                <button
                  onClick={handleToggleAudio}
                  className={cn(
                    "px-3 py-1.5 rounded-xl font-mono text-[10px] font-bold uppercase transition-all flex items-center gap-1.5",
                    isToneGenerating
                      ? "bg-cyan-500 text-black hover:bg-cyan-400"
                      : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
                  )}
                >
                  {isToneGenerating ? (
                    <>
                      <Volume2 className="w-3.5 h-3.5" /> Detener Prospección
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-3.5 h-3.5" /> Iniciar 432 Hz Osc
                    </>
                  )}
                </button>
              </div>

              {/* Slider for MHz/Hz adjustment */}
              <div className="space-y-1">
                <div className="flex items-center justify-between font-mono text-[10px] text-white/50">
                  <span>Infratono (300 Hz)</span>
                  <span className="text-cyan-400 font-bold text-xs bg-cyan-400/10 px-2 py-0.5 rounded">{resonanceFreq} Hz Resonante</span>
                  <span>Ultrasonido (600 Hz)</span>
                </div>
                <input
                  type="range"
                  min="300"
                  max="600"
                  value={resonanceFreq}
                  onChange={(e) => setResonanceFreq(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              {/* Wave Oscilloscope Screen */}
              <div ref={canvasContainerRef} className="bg-black/60 rounded-xl overflow-hidden border border-white/10 h-28 relative flex flex-col justify-end">
                <canvas ref={canvasRef} className="w-full h-full block" />
                <div className="absolute top-2.5 left-3 px-2 py-0.5 rounded bg-black/60 border border-white/5 backdrop-blur-md flex items-center gap-1.5 font-mono text-[8px] tracking-wide text-white/40 uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                  Realtime Dual-Signal Oscilloscope
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Device Forger (FFI Module) & ZKP Vault */}
        <div className="lg:col-span-3 space-y-6">
          {/* Forjador de Dispositivos under low latency binding concepts */}
          <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <FfiIcon className="w-4 h-4 text-emerald-400" />
              <h3 className="font-mono text-xs uppercase font-bold tracking-wider text-white">Forjador FFI Sintetizador</h3>
            </div>

            {forgingDevice === 'none' ? (
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest pl-1 block">Accoplamiento Técnico de Base</span>
                
                <button
                  onClick={() => handleForgeDevice('sintonizador')}
                  className="w-full p-3 rounded-xl bg-white/[0.02] hover:bg-emerald-500/10 border border-white/5 hover:border-emerald-500/20 text-left transition-all group flex items-center justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold text-white block group-hover:text-emerald-400 font-mono">Sintonizador de Curvatura</span>
                    <span className="text-[10px] text-white/30 font-mono mt-0.5 block">Piezo-vibración para armónicos cuánticos</span>
                  </div>
                  <Maximize2 className="w-3.5 h-3.5 text-white/20 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  onClick={() => handleForgeDevice('neural')}
                  className="w-full p-3 rounded-xl bg-white/[0.02] hover:bg-emerald-500/10 border border-white/5 hover:border-emerald-500/20 text-left transition-all group flex items-center justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold text-white block group-hover:text-emerald-400 font-mono">Bio-Sensor de Salud Neural</span>
                    <span className="text-[10px] text-white/30 font-mono mt-0.5 block">Monitoreo inercial bio-retroalimentado</span>
                  </div>
                  <Maximize2 className="w-3.5 h-3.5 text-white/20 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  onClick={() => handleForgeDevice('enclave')}
                  className="w-full p-3 rounded-xl bg-white/[0.02] hover:bg-emerald-500/10 border border-white/5 hover:border-emerald-500/20 text-left transition-all group flex items-center justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold text-white block group-hover:text-emerald-400 font-mono">Enclave de 432MHz</span>
                    <span className="text-[10px] text-white/30 font-mono mt-0.5 block">Mitiga ruido electromagnético en zonas</span>
                  </div>
                  <Maximize2 className="w-3.5 h-3.5 text-white/20 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            ) : (
              <div className="p-4 bg-black/60 rounded-xl border border-emerald-500/10 space-y-3 font-mono">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-emerald-400 animate-pulse">Sintetizando...</span>
                  <span className="text-emerald-400/80">{Math.round(forgeProgress)}%</span>
                </div>
                
                {/* Simulated cyberpunk loader progress */}
                <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-emerald-400 h-full transition-all duration-300" style={{ width: `${forgeProgress}%` }} />
                </div>

                <div className="text-[9px] text-white/40 space-y-1 border-t border-white/5 pt-2 h-20 overflow-y-auto custom-scrollbar leading-relaxed">
                  {forgingLogs.map((log, i) => (
                    <div key={i} className="flex gap-1.5">
                      <span className="text-emerald-500 shrink-0">&gt;</span>
                      <span className="truncate">{log}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Inventory listing */}
            {forgedDevices.length > 0 && (
              <div className="border-t border-white/5 pt-3 space-y-2">
                <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest block font-bold pl-1">Inventario Acoplado</span>
                <div className="space-y-1.5 max-h-32 overflow-y-auto custom-scrollbar pr-1 font-mono text-[10px]">
                  {forgedDevices.map(d => (
                    <div key={d.id} className="p-2 rounded bg-black/30 border border-white/5 flex flex-col gap-0.5 text-left">
                      <div className="flex items-center justify-between font-bold">
                        <span className="text-emerald-400 text-[10px] truncate max-w-[120px]">{d.name}</span>
                        <span className="text-[8px] text-white/25">{d.id}</span>
                      </div>
                      <div className="flex justify-between text-[9px] text-white/40">
                        <span>Min: <strong className="text-white/60">{d.mineral}</strong></span>
                        <span>{d.freq}Mz</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Cúpula de Cifrado ZKP Security Layer */}
          <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <Lock className="w-4 h-4 text-rose-400" />
              <h3 className="font-mono text-xs uppercase font-bold tracking-wider text-white">Cúpula de Cifrado ZKP</h3>
            </div>
            
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest pl-1 block leading-relaxed">Validar coordenadas de yacimientos ancestrales</span>
              
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={zkpLatInput}
                  onChange={(e) => setZkpLatInput(e.target.value)}
                  placeholder="Lat (e.g. -43.73)"
                  className="w-full bg-black/40 border border-white/5 rounded-xl px-2.5 py-1.5 font-mono text-[10px] text-white placeholder-white/20 focus:outline-none focus:border-rose-500/40"
                />
                <input
                  type="text"
                  value={zkpLngInput}
                  onChange={(e) => setZkpLngInput(e.target.value)}
                  placeholder="Lng (e.g. -54.56)"
                  className="w-full bg-black/40 border border-white/5 rounded-xl px-2.5 py-1.5 font-mono text-[10px] text-white placeholder-white/20 focus:outline-none focus:border-rose-500/40"
                />
              </div>

              <button
                onClick={handleValidateZkp}
                disabled={zkpValidationResult.status === 'validating'}
                className="w-full py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 hover:border-rose-500/40 text-[10px] font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                {zkpValidationResult.status === 'validating' ? (
                  <>
                    <RefreshCw className="w-3 h-3 animate-spin" /> Verificando Criptográficamente...
                  </>
                ) : (
                  <>
                    <Binary className="w-3 h-3" /> Validar Firma Geomagnética
                  </>
                )}
              </button>

              {zkpValidationResult.status === 'verified' && (
                <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 font-mono text-[9px] space-y-1 text-left">
                  <div className="text-emerald-400 font-bold uppercase flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 shrink-0" /> COORDENADAS VERIFICADAS
                  </div>
                  <p className="text-white/60 leading-normal">{zkpValidationResult.message}</p>
                  <p className="text-[8px] text-emerald-400/40 truncate select-all pt-1 border-t border-emerald-500/10 bg-black/20 p-1 rounded font-mono">
                    PROV_PROOF: {zkpValidationResult.proof}
                  </p>
                </div>
              )}

              {zkpValidationResult.status === 'failed' && (
                <div className="p-3 rounded-xl bg-red-500/5 border border-red-500/20 font-mono text-[9px] space-y-1 text-left">
                  <div className="text-red-400 font-bold uppercase flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3 shrink-0" /> ERROR DE COMPROBACIÓN ZKP
                  </div>
                  <p className="text-red-400/80 leading-normal">{zkpValidationResult.message}</p>
                </div>
              )}
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
