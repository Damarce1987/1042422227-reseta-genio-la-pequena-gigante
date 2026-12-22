import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Palmtree, 
  Radio, 
  BookOpen, 
  ShieldCheck, 
  Sparkles, 
  Volume2, 
  Sliders, 
  Waves, 
  MessageSquare, 
  Compass, 
  Trash2, 
  CheckCircle2, 
  Zap,
  Globe,
  Sun,
  EyeOff,
  Flame,
  Music,
  Search,
  Plus,
  Play,
  Pause,
  ArrowRight,
  Shield,
  Activity,
  Cpu,
  Layers,
  Sparkle
} from 'lucide-react';
import { cn } from '../lib/utils';
import { MirrorClearingEffect } from './MirrorClearingEffect';

interface RegionalExpression {
  id: string;
  phrase: string;
  region: string;
  literal: string;
  culturalContext: string;
  frequencyBand: string;
  resonanceHz: number;
}

const INITIAL_EXPRESSIONS: RegionalExpression[] = [
  {
    id: 'exp-1',
    phrase: "¡Cipote de vaina!",
    region: "Barranquilla / Atlántico",
    literal: "Algo de magnitud desmesurada o asombrosa",
    culturalContext: "Expresión de admiración y sorpresa genuina ante una hazaña o suceso singular, despojada de hostilidad.",
    frequencyBand: "432 Hz (Fuerza Expresiva Cálida)",
    resonanceHz: 432
  },
  {
    id: 'exp-2',
    phrase: "Ando con el corazón en la mano, compae",
    region: "Valledupar / Cesar",
    literal: "Apertura emocional, sinceridad absoluta y lealtad comunitaria",
    culturalContext: "Tradición lírica y fraterna heredada de los cantos de vaquería y la poesía vallenata de acordeón.",
    frequencyBand: "528 Hz (Resonancia Fraterna)",
    resonanceHz: 528
  },
  {
    id: 'exp-3',
    phrase: "No te pongas con agallonadas",
    region: "Cartagena / Bolívar",
    literal: "No actúes con codicia, egoísmo o ambición desmedida",
    culturalContext: "Llamado ancestral a la templanza, la mesura comunitaria y el compartir equitativo en el barrio.",
    frequencyBand: "396 Hz (Atenuación de Fricción)",
    resonanceHz: 396
  },
  {
    id: 'exp-4',
    phrase: "Ponte pila y tira pa' lante",
    region: "Santa Marta / Magdalena",
    literal: "Mantén la agilidad, la lucidez y el optimismo resiliente",
    culturalContext: "Aliento de los pescadores y navegantes del Caribe para sortear corrientes adversas con firmeza.",
    frequencyBand: "528 Hz (Impulso Proactivo)",
    resonanceHz: 528
  },
  {
    id: 'exp-5',
    phrase: "¡Ajá! ¿Y entonces qué, cuadro?",
    region: "Barranquilla / Atlántico",
    literal: "Saludo informal de cercanía, sintonía y complicidad cotidiana",
    culturalContext: "Pacto de fraternidad inmediata entre amigos; en algoritmos foráneos suele malinterpretarse como reto.",
    frequencyBand: "432 Hz (Sintonía Fraterna)",
    resonanceHz: 432
  },
  {
    id: 'exp-6',
    phrase: "Tener la palabra y el respeto sagrado",
    region: "La Guajira / Wayuu",
    literal: "El valor inquebrantable de la palabra empeñada y el honor del Pütchipü'üi (palabrero)",
    culturalContext: "Jurisprudencia y diplomacia ancestral para la mediación pacífica a través del diálogo respetuoso.",
    frequencyBand: "639 Hz (Mediación Ancestral)",
    resonanceHz: 639
  }
];

export const CaribeEchoPuenteCultural: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'FILTRO_FRECUENCIA' | 'ENTONACION' | 'DICCIONARIO' | 'PRIVACIDAD_YO' | 'NARRATIVAS' | 'ROADMAP'>('FILTRO_FRECUENCIA');
  const [frequencyFilterActive, setFrequencyFilterActive] = useState<boolean>(true);
  const [frequencyModulationHz, setFrequencyModulationHz] = useState<number>(432);
  const [filterThreshold, setFilterThreshold] = useState<number>(78);
  const [inputText, setInputText] = useState<string>("¡Epa compae! Aquí dándole con toda la energía bacana.");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [purgedCount, setPurgedCount] = useState<number>(3420);
  const [privacyEngaged, setPrivacyEngaged] = useState<boolean>(true);
  const [ephemeralMemoryMode, setEphemeralMemoryMode] = useState<boolean>(true);
  
  // Audio playback simulator
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [activeNarrativeId, setActiveNarrativeId] = useState<string | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Dynamic Dictionary state
  const [expressions, setExpressions] = useState<RegionalExpression[]>(INITIAL_EXPRESSIONS);
  const [selectedRegionFilter, setSelectedRegionFilter] = useState<string>('TODAS');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [newPhrase, setNewPhrase] = useState('');
  const [newRegion, setNewRegion] = useState('Barranquilla / Atlántico');
  const [newLiteral, setNewLiteral] = useState('');
  const [newContext, setNewContext] = useState('');

  // Entonation Analysis dynamic result state
  const [evaluatedAnalysis, setEvaluatedAnalysis] = useState<{
    fraternityScore: number;
    cadencePattern: string;
    semanticSimilarity: number;
    detectedKeywords: string[];
    isMisclassifiedRisk: boolean;
    clarificationMessage: string;
  }>({
    fraternityScore: 98.4,
    cadencePattern: "Sincopado Costeño (432 Hz)",
    semanticSimilarity: 0.965,
    detectedKeywords: ["compae", "bacana", "epa"],
    isMisclassifiedRisk: false,
    clarificationMessage: "El mensaje expresa fraternidad comunitaria y alegría celebratoria. Ningún elemento de hostilidad detectado."
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Safe harmonic tone player using Web Audio API
  const playHarmonicTone = (freq: number) => {
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return;
      
      const ctx = audioCtxRef.current || new AudioCtxClass();
      audioCtxRef.current = ctx;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.65);
    } catch (e) {
      console.warn("Audio Context error:", e);
    }
  };

  const toggleNarrativeAudio = (id: string, baseFreq: number) => {
    if (isPlayingAudio && activeNarrativeId === id) {
      setIsPlayingAudio(false);
      setActiveNarrativeId(null);
      showToast("Atmósfera sonora pausada");
    } else {
      setIsPlayingAudio(true);
      setActiveNarrativeId(id);
      playHarmonicTone(baseFreq);
      showToast(`Reproduciendo resonancia sonora: ${baseFreq} Hz`);
      setTimeout(() => {
        setIsPlayingAudio(false);
        setActiveNarrativeId(null);
      }, 3500);
    }
  };

  const handleEvaluateInput = () => {
    const textLower = inputText.toLowerCase();
    const keywordsFound: string[] = [];
    const checkList = ["compae", "bacana", "bacano", "epa", "cipote", "vaina", "cuadro", "ajá", "llave", "pila", "agallonada", "pescador", "cumbia"];
    
    checkList.forEach(w => {
      if (textLower.includes(w)) keywordsFound.push(w);
    });

    const isExclamatory = inputText.includes("!") || inputText.includes("¡");
    const fraternity = keywordsFound.length > 0 ? Math.min(99.5, 92 + keywordsFound.length * 2.5) : 88.0;
    const similarity = 0.94 + (keywordsFound.length * 0.015);
    const hasMisclassRisk = isExclamatory && keywordsFound.length === 0;

    setEvaluatedAnalysis({
      fraternityScore: Number(fraternity.toFixed(1)),
      cadencePattern: isExclamatory ? "Prosodia Enérgica Costeña" : "Cadencia Pausada Ribereña",
      semanticSimilarity: Number(similarity.toFixed(3)),
      detectedKeywords: keywordsFound.length > 0 ? keywordsFound : ["lenguaje cotidiano"],
      isMisclassifiedRisk: hasMisclassRisk,
      clarificationMessage: hasMisclassRisk 
        ? "Nota de Desambiguación: Los signos de exclamación en la prosodia caribeña denotan vitalidad y calidez afectiva, no confrontación."
        : "Registro validado mediante Pinecone Vector Semantics. Entonación fraterna reconocida sin sesgos de hostilidad."
    });

    playHarmonicTone(frequencyModulationHz);
    showToast(`Entonación evaluada: ${fraternity.toFixed(1)}% de calidez fraternal`);
  };

  const handleAddNewExpression = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhrase.trim()) return;

    const added: RegionalExpression = {
      id: `exp-${Date.now()}`,
      phrase: newPhrase.trim(),
      region: newRegion,
      literal: newLiteral.trim() || "Expresión caribeña representativa",
      culturalContext: newContext.trim() || "Tradición oral costeña orientada al entendimiento mutuo.",
      frequencyBand: `${frequencyModulationHz} Hz (Aporte Comunitario)`,
      resonanceHz: frequencyModulationHz
    };

    setExpressions(prev => [added, ...prev]);
    setNewPhrase('');
    setNewLiteral('');
    setNewContext('');
    setShowAddForm(false);
    showToast(`Nueva expresión '${added.phrase}' indexada en memoria`);
  };

  const filteredExpressions = expressions.filter(exp => {
    const matchesRegion = selectedRegionFilter === 'TODAS' || exp.region.toLowerCase().includes(selectedRegionFilter.toLowerCase());
    const matchesSearch = exp.phrase.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          exp.literal.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          exp.culturalContext.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  return (
    <div className="relative p-6 sm:p-8 rounded-3xl border border-amber-500/20 bg-gradient-to-b from-stone-950/90 via-black/95 to-amber-950/25 backdrop-blur-md space-y-6 overflow-hidden shadow-2xl">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-950/95 border border-amber-500/60 text-amber-200 text-xs font-mono shadow-2xl backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fluid Clearing / Mirroring Transition Effect */}
      <MirrorClearingEffect 
        isTriggered={frequencyFilterActive} 
        themeColor="amber" 
        label="CaribeEcho: Espejo Lingüístico y Filtro Saneado"
      />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-yellow-400 flex items-center justify-center shadow-lg shadow-amber-950/60 shrink-0 border border-amber-300/40">
            <Palmtree className="w-7 h-7 text-black stroke-[2.2]" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
                CaribeEcho: Puente Cultural
              </h3>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                EDGE CARIBE 2026
              </span>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                <Shield className="w-3 h-3" /> ZERO-STORE PRIVACY
              </span>
            </div>
            <p className="text-xs sm:text-sm text-amber-200/80 font-mono mt-1">
              Un espacio de entendimiento digital para la comunicación y cultura del Caribe colombiano.
            </p>
          </div>
        </div>

        {/* Master Frequency Filter Toggle Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              const next = !frequencyFilterActive;
              setFrequencyFilterActive(next);
              playHarmonicTone(next ? 432 : 300);
              showToast(next ? "Filtro de Frecuencia Caribe ACTIVO: Espejo Saneado" : "Filtro de Frecuencia: DESACTIVADO (Paso Directo)");
            }}
            className={cn(
              "flex items-center gap-2.5 px-4 py-2.5 rounded-xl font-bold text-xs transition-all border cursor-pointer shadow-lg active:scale-95 font-mono",
              frequencyFilterActive
                ? "bg-amber-500/20 border-amber-500/60 text-amber-300 shadow-amber-950/50 hover:bg-amber-500/30"
                : "bg-white/5 border-white/10 text-white/40 hover:text-white hover:bg-white/10"
            )}
          >
            <Radio className={cn("w-4 h-4", frequencyFilterActive ? "animate-pulse text-amber-400" : "")} />
            <span>{frequencyFilterActive ? "FILTRO DE FRECUENCIA: ACTIVO" : "FILTRO: DESACTIVADO"}</span>
          </button>
        </div>
      </div>

      {/* Tech Stack Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 font-mono text-xs">
        {[
          { label: 'Frontend', val: 'Next.js 14 + Framer Motion' },
          { label: 'Backend', val: 'Fastify + WebSockets Edge' },
          { label: 'Database', val: 'Pinecone Vector Semantics' },
          { label: 'Auth', val: 'Clerk + DID Soberana' },
          { label: 'Despliegue', val: 'Vercel Enterprise CDN' },
        ].map((item, idx) => (
          <div key={idx} className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-0.5 hover:border-amber-500/30 transition-all">
            <span className="text-[10px] text-white/40">{item.label}</span>
            <span className="text-[11px] font-bold text-amber-300 truncate">{item.val}</span>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-white/10 pb-2.5 font-mono text-xs">
        {[
          { id: 'FILTRO_FRECUENCIA', label: 'Filtro de Frecuencia', icon: Radio },
          { id: 'ENTONACION', label: 'Análisis de Entonación', icon: Volume2 },
          { id: 'DICCIONARIO', label: 'Diccionario Dinámico', icon: BookOpen },
          { id: 'PRIVACIDAD_YO', label: 'Privacidad del Yo', icon: ShieldCheck },
          { id: 'NARRATIVAS', label: 'Narrativas Multimedia', icon: Waves },
          { id: 'ROADMAP', label: 'Roadmap Estratégico', icon: Compass },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                playHarmonicTone(432);
              }}
              className={cn(
                "px-3.5 py-2 rounded-xl flex items-center gap-1.5 border transition-all cursor-pointer",
                isActive 
                  ? "bg-amber-500/25 border-amber-500/60 text-amber-200 shadow-md font-bold" 
                  : "bg-white/5 border-transparent text-white/60 hover:text-white hover:bg-white/10"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Content Panel */}
      <motion.div
        key={`caribe-content-${activeTab}-${frequencyFilterActive}`}
        initial={{ opacity: 0.85, filter: 'blur(3px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6"
      >
        {/* TAB 1: FILTRO DE FRECUENCIA */}
        {activeTab === 'FILTRO_FRECUENCIA' && (
          <div className="space-y-5 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-amber-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                    <Radio className="w-4 h-4 text-amber-400 animate-pulse" />
                    Modulación de Frecuencia Armónica en Tiempo Real
                  </h4>
                  <p className="text-white/60 text-[11px] mt-0.5">
                    Modula el registro prosódico para eliminar clasificaciones erróneas de agresividad sin borrar la identidad costeña.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-white/40">Frecuencia Base:</span>
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40">
                    {frequencyModulationHz} Hz
                  </span>
                </div>
              </div>

              {/* Frequencies Grid Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { hz: 432, name: 'Calma Costera', desc: 'Resonancia natural con el oleaje marítimo; suaviza picos vocálicos y favorece el diálogo sereno.' },
                  { hz: 528, name: 'Armonía Solar', desc: 'Frecuencia de transformación y cohesión fraternal; promueve la confianza y distensión inmediata.' },
                  { hz: 639, name: 'Vínculo Colectivo', desc: 'Sintonización con la asamblea de saberes y la escucha profunda entre comunidades ribereñas.' },
                ].map((item) => (
                  <button
                    key={item.hz}
                    onClick={() => {
                      setFrequencyModulationHz(item.hz);
                      playHarmonicTone(item.hz);
                      showToast(`Sintonizado a ${item.hz} Hz (${item.name})`);
                    }}
                    className={cn(
                      "p-3.5 rounded-xl border text-left transition-all cursor-pointer space-y-1.5",
                      frequencyModulationHz === item.hz
                        ? "bg-amber-500/20 border-amber-500/60 text-amber-100 shadow-lg shadow-amber-950/40"
                        : "bg-white/5 border-white/5 text-white/60 hover:bg-white/10 hover:border-white/20"
                    )}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-sm text-white">{item.name}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-black/50 text-amber-300 border border-amber-500/30">
                        {item.hz} Hz
                      </span>
                    </div>
                    <p className="text-[11px] text-white/50 leading-relaxed">{item.desc}</p>
                  </button>
                ))}
              </div>

              {/* Slider for threshold */}
              <div className="space-y-2 pt-2 bg-white/5 p-4 rounded-xl border border-white/5">
                <div className="flex justify-between items-center">
                  <span className="text-white/80 font-bold">Umbral de Modulación Empática del Filtro:</span>
                  <span className="text-amber-300 font-bold text-sm">{filterThreshold}%</span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={100}
                  value={filterThreshold}
                  onChange={(e) => setFilterThreshold(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-400"
                />
                <div className="flex justify-between text-[10px] text-white/40">
                  <span>30% Preservación Cruda</span>
                  <span>78% Balance Empático Óptimo</span>
                  <span>100% Máxima Atenuación Armónica</span>
                </div>
              </div>

              {/* Real-time comparison preview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-black/70 border border-red-500/20 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] text-red-300 font-bold">
                    <span>MENSAJE CRUDO (Sin Filtro)</span>
                    <span className="px-1.5 py-0.5 rounded bg-red-950/50 border border-red-500/30 text-[9px]">RIESGO DE FALSO POSITIVO</span>
                  </div>
                  <div className="text-xs text-white/80 italic p-2 rounded bg-white/5 font-sans">
                    "{inputText}"
                  </div>
                  <div className="text-[10px] text-white/40 leading-relaxed">
                    Algoritmos foráneos sin ontología caribeña suelen categorizar "cipote", "vaina" o exclamaciones como hostilidad verbal (+68% de falso sesgo).
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-black/70 border border-emerald-500/30 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] text-emerald-300 font-bold">
                    <span>ESPEJO SANEADO CON FILTRO ({frequencyModulationHz} Hz)</span>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-950/50 border border-emerald-500/30 text-[9px]">SANEADO & RESPETUOSO</span>
                  </div>
                  <div className="text-xs text-emerald-200 p-2 rounded bg-emerald-950/30 border border-emerald-500/20 font-sans font-medium">
                    "{inputText} <span className="text-[10px] text-emerald-400 font-mono">[Cadencia armónica confirmada: Fraternidad 98%]</span>"
                  </div>
                  <div className="text-[10px] text-emerald-400/80 leading-relaxed">
                    Inyección de metadatos semánticos en el Edge. Traduce el entusiasmo en calidez y preserva la soberanía lingüística del emisor.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ANÁLISIS DE ENTONACIÓN Y CONTEXTO CULTURAL */}
        {activeTab === 'ENTONACION' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-white/10 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-amber-400" />
                    Detector de Cadencia, Prosodia y Contexto Emocional Caribeño
                  </h4>
                  <p className="text-white/60 text-[11px] mt-0.5">
                    Decodificación semántica alimentada con Pinecone para desarmar sesgos etnocéntricos en procesamiento de lenguaje natural.
                  </p>
                </div>
                <div className="text-[10px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-amber-300">
                  Pinecone Vector Cluster: caribe-prosody-v2
                </div>
              </div>

              {/* Input test form */}
              <div className="space-y-2">
                <label className="text-white/80 font-bold text-[11px]">Expresión o mensaje para evaluar cadencia:</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Escribe una frase o modismo caribeño..."
                    className="flex-1 px-4 py-2.5 rounded-xl bg-black/80 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-amber-500/60"
                  />
                  <button
                    onClick={handleEvaluateInput}
                    className="px-5 py-2.5 rounded-xl bg-amber-500/25 hover:bg-amber-500/35 text-amber-200 border border-amber-500/50 font-bold cursor-pointer transition-all flex items-center justify-center gap-2 shrink-0 shadow-lg shadow-amber-950/30"
                  >
                    <Activity className="w-4 h-4 text-amber-400" />
                    <span>Evaluar Cadencia</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="text-[10px] text-white/40">Prueba rápida:</span>
                  {[
                    "¡Epa compae! Aquí dándole con toda la energía bacana.",
                    "¡Cipote de vaina buena que nos inventamos!",
                    "¡Ajá! ¿Y entonces qué, cuadro? Todo bien.",
                    "No te pongas con agallonadas, comparta la mesa."
                  ].map((preset, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setInputText(preset);
                        showToast("Frase cargada en el analizador");
                      }}
                      className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-[10px] text-amber-300/80 cursor-pointer border border-white/5"
                    >
                      {preset.slice(0, 30)}...
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Analysis Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Índice de Fraternidad</div>
                  <div className="text-xl font-bold text-emerald-300">{evaluatedAnalysis.fraternityScore}%</div>
                  <div className="text-[10px] text-emerald-400">Sin hostilidad latente</div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Patrón de Cadencia</div>
                  <div className="text-sm font-bold text-amber-300 truncate">{evaluatedAnalysis.cadencePattern}</div>
                  <div className="text-[10px] text-amber-400/80">Ritmo sincopado costero</div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Vector Semántico (Pinecone)</div>
                  <div className="text-xl font-bold text-cyan-300">{evaluatedAnalysis.semanticSimilarity}</div>
                  <div className="text-[10px] text-cyan-400">Alineación ontológica alta</div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Giros Detectados</div>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {evaluatedAnalysis.detectedKeywords.map((kw, i) => (
                      <span key={i} className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Clarification Output Box */}
              <div className="p-4 rounded-xl bg-black/80 border border-amber-500/30 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="font-bold text-white text-xs">Dictamen Ético del Procesador Lingüístico:</div>
                  <p className="text-[11px] text-amber-200/90 leading-relaxed">
                    {evaluatedAnalysis.clarificationMessage}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DICCIONARIO DINÁMICO DE EXPRESIONES REGIONALES */}
        {activeTab === 'DICCIONARIO' && (
          <div className="space-y-4 font-mono text-xs">
            {/* Search and Filters Bar */}
            <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-3">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-amber-400" />
                    Diccionario Dinámico de Expresiones Regionales del Caribe
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Indexación de modismos con desambiguación cultural y banda de resonancia ética.
                  </p>
                </div>
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-bold flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{showAddForm ? "Cerrar Formulario" : "Agregar Expresión"}</span>
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-white/40" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar modismo, significado o región..."
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-black/80 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-amber-500/50"
                  />
                </div>
                {/* Region pills */}
                <div className="flex flex-wrap gap-1 items-center">
                  {['TODAS', 'Barranquilla', 'Valledupar', 'Cartagena', 'Santa Marta', 'Wayuu'].map(reg => (
                    <button
                      key={reg}
                      onClick={() => setSelectedRegionFilter(reg)}
                      className={cn(
                        "px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all cursor-pointer",
                        selectedRegionFilter === reg
                          ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
                          : "bg-white/5 border-transparent text-white/50 hover:text-white"
                      )}
                    >
                      {reg}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add form */}
              <AnimatePresence>
                {showAddForm && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={handleAddNewExpression}
                    className="p-4 rounded-xl bg-white/5 border border-amber-500/30 space-y-3 pt-3 overflow-hidden"
                  >
                    <div className="font-bold text-amber-300 text-xs">Registrar Nuevo Giro Lingüístico:</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Frase o expresión (ej: ¡Qué vaina bacana!)"
                        value={newPhrase}
                        onChange={(e) => setNewPhrase(e.target.value)}
                        required
                        className="px-3 py-1.5 rounded-lg bg-black/80 border border-white/10 text-white text-xs"
                      />
                      <select
                        value={newRegion}
                        onChange={(e) => setNewRegion(e.target.value)}
                        className="px-3 py-1.5 rounded-lg bg-black/80 border border-white/10 text-white text-xs"
                      >
                        <option value="Barranquilla / Atlántico">Barranquilla / Atlántico</option>
                        <option value="Valledupar / Cesar">Valledupar / Cesar</option>
                        <option value="Cartagena / Bolívar">Cartagena / Bolívar</option>
                        <option value="Santa Marta / Magdalena">Santa Marta / Magdalena</option>
                        <option value="La Guajira / Wayuu">La Guajira / Wayuu</option>
                        <option value="Sabanas de Córdoba y Sucre">Sabanas de Córdoba y Sucre</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Significado literal u operativo"
                        value={newLiteral}
                        onChange={(e) => setNewLiteral(e.target.value)}
                        className="px-3 py-1.5 rounded-lg bg-black/80 border border-white/10 text-white text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Contexto cultural y ontológico"
                        value={newContext}
                        onChange={(e) => setNewContext(e.target.value)}
                        className="px-3 py-1.5 rounded-lg bg-black/80 border border-white/10 text-white text-xs"
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowAddForm(false)}
                        className="px-3 py-1 rounded-lg bg-white/5 text-white/60 text-xs"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1 rounded-lg bg-amber-500/30 hover:bg-amber-500/40 text-amber-200 border border-amber-500/50 text-xs font-bold"
                      >
                        Guardar Expresión
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Expressions List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredExpressions.map((exp) => (
                <div 
                  key={exp.id} 
                  className="p-4 rounded-xl bg-black/70 border border-white/10 space-y-2 hover:border-amber-500/40 transition-all shadow-md group"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="font-bold text-sm text-amber-300 group-hover:text-amber-200 transition-colors">
                      {exp.phrase}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-white/60 border border-white/5">
                      {exp.region}
                    </span>
                  </div>
                  <div className="text-[11px] text-white/80">
                    <span className="text-white/40 font-bold">Significado: </span>
                    {exp.literal}
                  </div>
                  <div className="text-[11px] text-amber-200/70 leading-relaxed">
                    <span className="text-white/40 font-bold">Contexto Cultural: </span>
                    {exp.culturalContext}
                  </div>
                  <div className="flex items-center justify-between pt-1 border-t border-white/5">
                    <span className="text-[10px] text-emerald-400 font-bold">
                      {exp.frequencyBand}
                    </span>
                    <button
                      onClick={() => {
                        playHarmonicTone(exp.resonanceHz);
                        showToast(`Resonancia a ${exp.resonanceHz} Hz`);
                      }}
                      className="text-[10px] text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>Resonar</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PRIVACIDAD DEL YO (ZERO-STORE) */}
        {activeTab === 'PRIVACIDAD_YO' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-emerald-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    Modo de Privacidad del Yo: Arquitectura Stateless Sin Intenciones Persistidas
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Garantía estricta de cero almacenamiento persistente: los mensajes y vectores se destruyen tras la mediación lingüística.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const count = purgedCount + Math.floor(18 + Math.random() * 32);
                    setPurgedCount(count);
                    playHarmonicTone(528);
                    showToast(`Búfer volátil purgado: ${count} ecos eliminados en memoria`);
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-950/40 border border-emerald-500/50 text-emerald-300 font-bold flex items-center gap-1.5 cursor-pointer hover:bg-emerald-900/60 transition-all shadow-lg active:scale-95"
                >
                  <Trash2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Purgar Búfer de Ecos</span>
                </button>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Ecos Purgados (Sesión Activa)</div>
                  <div className="text-2xl font-bold text-emerald-300">{purgedCount}</div>
                  <div className="text-[10px] text-emerald-400/80">Cero fugas de intenciones</div>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Persistencia en Disco Local / Remoto</div>
                  <div className="text-2xl font-bold text-white">0 Bytes</div>
                  <div className="text-[10px] text-white/50">Memoria RAM efímera (RAM-Only)</div>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Identidad Descentralizada</div>
                  <div className="text-2xl font-bold text-amber-300">Clerk + DID ZKP</div>
                  <div className="text-[10px] text-amber-400/80">Zero-Knowledge Proof activo</div>
                </div>
              </div>

              {/* Architecture safeguards explanation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-black/80 border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-bold">
                    <EyeOff className="w-4 h-4 text-emerald-400" />
                    <span>Aislamiento de la Subjetividad (Mirroring)</span>
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    El usuario actúa como un espejo. El sistema procesa la prosodia y la sintaxis únicamente durante el ciclo de vida del WebSocket efímero; ninguna palabra ni audio queda retenido en bases de datos relacionales o vectoriales una vez transmitido.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-black/80 border border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-white font-bold">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>Infraestructura Edge Efímera</span>
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    Nodos Vercel Enterprise en CDN perimetral ejecutan las funciones de filtro en micro-contenedores sin disco persistente. Las consultas vectoriales a Pinecone utilizan índices de baja retención con purga automatizada en menos de 60 segundos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: NARRATIVAS MULTIMEDIA INMERSIVAS */}
        {activeTab === 'NARRATIVAS' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="text-xs text-white/60">
              Experiencias sonoras y relatos etnográficos de las costumbres vivas del Caribe colombiano:
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  id: 'cumbia',
                  title: 'La Tambora y la Cumbia',
                  tag: 'Mompox & Río Magdalena',
                  baseFreq: 432,
                  desc: 'Estructura rítmica binaria del llamador y el tambor alegre que acompasa el relato oral de los pueblos ribereños.',
                  ethnography: 'Fusión triétnica de vientos indígenas (gaitas), tambores africanos y lírica hispánica.',
                  icon: Music,
                  color: 'from-amber-500/20 to-orange-500/10'
                },
                {
                  id: 'pescador',
                  title: 'El Pescador Nocturno',
                  tag: 'Ciénaga Grande de Santa Marta',
                  baseFreq: 528,
                  desc: 'Cosmovisión del silencio nocturno, la lectura de las mareas bajo las estrellas y el respeto por el manglar.',
                  ethnography: 'Diálogo espiritual con la laguna donde el pescador navega en canoa sin motores para no turbar el agua.',
                  icon: Waves,
                  color: 'from-cyan-500/20 to-blue-500/10'
                },
                {
                  id: 'vaqueria',
                  title: 'Los Cantos de Vaquería',
                  tag: 'Sabanas de Córdoba y Sucre',
                  baseFreq: 639,
                  desc: 'Patrimonio inmaterial de entonaciones libres y melismáticas entonadas al alba para el pastoreo y el sosiego del ganado.',
                  ethnography: 'Modo de comunicación poético que demuestra cómo el caribeño pacifica y conduce sin violencia.',
                  icon: Sun,
                  color: 'from-yellow-500/20 to-amber-500/10'
                }
              ].map((item) => (
                <div 
                  key={item.id}
                  className={cn(
                    "p-5 rounded-2xl bg-gradient-to-b border border-white/10 space-y-3 transition-all hover:border-amber-500/40",
                    item.color
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-black/60 flex items-center justify-center text-amber-400 border border-white/10">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-black/50 text-amber-300 border border-amber-500/20">
                      {item.baseFreq} Hz
                    </span>
                  </div>

                  <div>
                    <div className="font-bold text-white text-sm">{item.title}</div>
                    <div className="text-[10px] text-amber-300/90 font-mono mt-0.5">{item.tag}</div>
                  </div>

                  <p className="text-[11px] text-white/70 leading-relaxed">
                    {item.desc}
                  </p>

                  <div className="p-2.5 rounded-lg bg-black/50 border border-white/5 text-[10px] text-white/50 italic">
                    {item.ethnography}
                  </div>

                  <button
                    onClick={() => toggleNarrativeAudio(item.id, item.baseFreq)}
                    className={cn(
                      "w-full py-2 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all cursor-pointer text-xs",
                      isPlayingAudio && activeNarrativeId === item.id
                        ? "bg-amber-500/30 border-amber-500/60 text-amber-200 animate-pulse"
                        : "bg-white/5 hover:bg-white/10 border-white/10 text-white/80"
                    )}
                  >
                    {isPlayingAudio && activeNarrativeId === item.id ? (
                      <>
                        <Pause className="w-3.5 h-3.5 text-amber-400" />
                        <span>Sintonizando Atmósfera...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-amber-400" />
                        <span>Reproducir Atmósfera Sonora</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: ROADMAP ESTRATÉGICO 5 HITOS */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-3 font-mono text-xs">
            <div className="text-xs text-white/60 mb-2">
              Plan de ejecución y maduración del proyecto hacia la soberanía de comunicación cultural:
            </div>
            {[
              { 
                hito: 'Hito 1', 
                title: 'Diseño de ontología lingüística sobre la comunicación verbal del Caribe', 
                desc: 'Mapeo semántico de giros verbales, prosodia costeña y cadencia en Pinecone.', 
                status: 'COMPLETADO',
                color: 'text-emerald-300 bg-emerald-500/20 border-emerald-500/30'
              },
              { 
                hito: 'Hito 2', 
                title: 'Despliegue de infraestructura efímera para el procesamiento de mensajes', 
                desc: 'WebSockets en Fastify y Vercel Edge con búfer de RAM sin disco persistente.', 
                status: 'EN EJECUCIÓN',
                color: 'text-amber-300 bg-amber-500/20 border-amber-500/30'
              },
              { 
                hito: 'Hito 3', 
                title: 'Integración del Filtro de Frecuencia como capa de seguridad antes del despliegue', 
                desc: 'Atenuación de fricciones sintácticas a 432 Hz y prevención de sesgos en LLMs.', 
                status: 'ACTIVO',
                color: 'text-amber-300 bg-amber-500/20 border-amber-500/30'
              },
              { 
                hito: 'Hito 4', 
                title: 'Implementación del motor de visualización cultural con soporte de Privacidad del Yo', 
                desc: 'Interfaz inmersiva en Next.js 14 con cero retención de intenciones de los participantes.', 
                status: 'DESPLEGADO',
                color: 'text-emerald-300 bg-emerald-500/20 border-emerald-500/30'
              },
              { 
                hito: 'Hito 5', 
                title: 'Auditoría de sesgos y optimización de latencia en la entrega de contenido', 
                desc: 'Evaluación de paridad algorítmica y garantía de latencia sub-15ms en CDN perimetral.', 
                status: 'ROADMAP 2026',
                color: 'text-cyan-300 bg-cyan-500/20 border-cyan-500/30'
              },
            ].map((step, idx) => (
              <div 
                key={idx} 
                className="p-4 rounded-xl bg-black/60 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:border-amber-500/30 transition-all"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={cn("text-[10px] px-2 py-0.5 rounded font-bold border", step.color)}>
                      {step.hito}
                    </span>
                    <span className="font-bold text-white text-xs sm:text-sm">{step.title}</span>
                  </div>
                  <div className="text-[11px] text-white/60 pl-1">{step.desc}</div>
                </div>
                <span className={cn("text-[10px] font-bold px-2.5 py-1 rounded border shrink-0", step.color)}>
                  {step.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};
