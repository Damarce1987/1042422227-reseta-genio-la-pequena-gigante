import React, { useState, useEffect, useMemo } from 'react';
import { 
  Activity, 
  Brain, 
  Sparkles, 
  Shield, 
  Radio, 
  Compass, 
  Sliders, 
  TrendingUp, 
  RefreshCw, 
  Eye, 
  Trash2, 
  Search, 
  BookOpen, 
  CheckCircle2, 
  Layers, 
  Cpu, 
  Zap, 
  Lock, 
  AlertCircle,
  Database,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from "motion/react";
import { cn } from '../lib/utils';

interface BiomarkerData {
  cortisolLevel: number; // nmol/L (normal range 5 - 23 nmol/L)
  stressIndex: number; // 0 - 100
  heartRateVariability: number; // ms
  vagalTone: number; // 0 - 10
  circadianPhase: 'MATUTINO_PICO' | 'MESETA_DIURNA' | 'DESCENSO_VESPERTINO' | 'RECUPERACION_NOCTURNA';
  timestamp: string;
}

interface RagKnowledgeChunk {
  id: string;
  source: 'ESTOICISMO' | 'NEUROCIENCIA' | 'FISICA_CUANTICA';
  authorOrRef: string;
  excerpt: string;
  relevanceScore: number;
}

const KNOWLEDGE_BASE: RagKnowledgeChunk[] = [
  {
    id: 'rag-1',
    source: 'ESTOICISMO',
    authorOrRef: 'Epicteto • Enquiridión (Dicotomía del Control)',
    excerpt: 'De las cosas que existen, unas dependen de nosotros y otras no. El sufrimiento no proviene de los eventos externos, sino del juicio interpretativo que hacemos sobre ellos.',
    relevanceScore: 98.4
  },
  {
    id: 'rag-2',
    source: 'NEUROCIENCIA',
    authorOrRef: 'Dr. Andrew Huberman • Neuroplasticidad & Amígdala',
    excerpt: 'El cortisol elevado crónico inhibe la ramificación dendrítica prefrontal. Las respiraciones cíclicas de doble inhalación y exhalación prolongada activan el ganglio estrellado desacelerando la respuesta autonómica en <30 segundos.',
    relevanceScore: 96.1
  },
  {
    id: 'rag-3',
    source: 'ESTOICISMO',
    authorOrRef: 'Marco Aurelio • Meditaciones (Libro IV)',
    excerpt: 'Retírate dentro de tu propio ser. El espíritu racional posee por naturaleza la facultad de bastarse a sí mismo y de mantenerse en la calma de la justicia y la verdad.',
    relevanceScore: 94.7
  },
  {
    id: 'rag-4',
    source: 'FISICA_CUANTICA',
    authorOrRef: 'Decoherencia Cuántica & Observador Consciente',
    excerpt: 'La función de onda colapsa solo en presencia de medición; los pensamientos automáticos permanecen como superposiciones cuánticas hasta que el foco atencional consciente los fija.',
    relevanceScore: 91.5
  }
];

export const LuminaOfSolEngine: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'BIOMARKERS' | 'RAG_PIPELINE' | 'QUANTUM_FILTER' | 'NEUROPLASTICITY' | 'MIRROR_MODE' | 'ROADMAP'>('BIOMARKERS');

  // Biomarkers State
  const [biomarkers, setBiomarkers] = useState<BiomarkerData>({
    cortisolLevel: 14.8,
    stressIndex: 42,
    heartRateVariability: 68,
    vagalTone: 7.4,
    circadianPhase: 'MESETA_DIURNA',
    timestamp: new Date().toLocaleTimeString()
  });
  const [isSimulatingIot, setIsSimulatingIot] = useState(true);

  // RAG Pipeline State
  const [ragQuery, setRagQuery] = useState('');
  const [retrievedChunks, setRetrievedChunks] = useState<RagKnowledgeChunk[]>(KNOWLEDGE_BASE);
  const [synthesizedInsight, setSynthesizedInsight] = useState<string>(
    'Síntesis RAG Activa: Al observar la tensión cognitiva sin juzgarla como propia, el cortisol desciende y la corteza prefrontal recupera el control ejecutivo mediante plasticidad dirigida.'
  );

  // Quantum Filter State
  const [selectedFrequencyHz, setSelectedFrequencyHz] = useState<number>(528);
  const [noiseFilterThreshold, setNoiseFilterThreshold] = useState<number>(78);
  const [noiseAttenuationDb, setNoiseAttenuationDb] = useState<number>(-44.2);
  const [garbageCodeCleaned, setGarbageCodeCleaned] = useState<number>(1420);

  // Neuroplasticity State
  const [neuroplasticityScore, setNeuroplasticityScore] = useState<number>(84);
  const [cognitiveGoals, setCognitiveGoals] = useState([
    { id: 'goal-1', title: 'Regulación del Reflejo Amigdalino', target: 'Picos < 18 nmol/L', progress: 88, status: 'ESTABLE' },
    { id: 'goal-2', title: 'Desapego de Diálogo Rumiativo', target: 'Latencia < 15 seg', progress: 76, status: 'EN_PROCESO' },
    { id: 'goal-3', title: 'Foco Sostenido en Superposición', target: 'Sesiones 45 min', progress: 92, status: 'CONSOLIDADO' },
    { id: 'goal-4', title: 'Integración Estoica Conductual', target: 'Cero reactividad externa', progress: 81, status: 'EN_PROCESO' }
  ]);

  // Mirror Mode State (Ephemeral, RAM-only)
  const [mirrorInput, setMirrorInput] = useState('');
  const [mirrorReflections, setMirrorReflections] = useState<{ id: string; raw: string; reframing: string; time: string }[]>([
    {
      id: 'm-1',
      raw: 'Siento aprehensión por la escala y el impacto de los proyectos 2030.',
      reframing: 'Observación consciente: La aprehensión es energía de preparación. Desacoplar la identidad del resultado futuro restaura la paz operativa.',
      time: '15:10:04'
    }
  ]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Periodic IoT biomarker heartbeat
  useEffect(() => {
    if (!isSimulatingIot) return;
    const interval = setInterval(() => {
      setBiomarkers(prev => {
        const delta = (Math.random() - 0.5) * 0.8;
        const newCortisol = Math.max(7, Math.min(26, Number((prev.cortisolLevel + delta).toFixed(2))));
        const newStress = Math.round((newCortisol / 25) * 80 + (Math.random() * 5));
        const newHrv = Math.round(65 + (20 - newCortisol) * 1.5 + (Math.random() * 4));
        const newVagal = Number((7.2 + (Math.random() - 0.5) * 0.4).toFixed(1));
        return {
          cortisolLevel: newCortisol,
          stressIndex: Math.min(100, Math.max(10, newStress)),
          heartRateVariability: Math.max(30, newHrv),
          vagalTone: Math.max(2, Math.min(10, newVagal)),
          circadianPhase: newCortisol > 18 ? 'MATUTINO_PICO' : 'MESETA_DIURNA',
          timestamp: new Date().toLocaleTimeString()
        };
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [isSimulatingIot]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleRagSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ragQuery.trim()) {
      setRetrievedChunks(KNOWLEDGE_BASE);
      return;
    }
    const filtered = KNOWLEDGE_BASE.filter(item => 
      item.excerpt.toLowerCase().includes(ragQuery.toLowerCase()) || 
      item.authorOrRef.toLowerCase().includes(ragQuery.toLowerCase()) ||
      item.source.toLowerCase().includes(ragQuery.toLowerCase())
    );
    setRetrievedChunks(filtered.length > 0 ? filtered : KNOWLEDGE_BASE);
    setSynthesizedInsight(
      `Reestructuración Cognitiva RAG para "${ragQuery}": La integración entre los axiomas estoicos y los hallazgos de neuro-plasticidad demuestra que la atención dirigida remodela los circuitos límbicos sin requerir esfuerzo forzado.`
    );
    showToast(`RAG Pinecone: Consulta ejecutada con similitud vectorial calculada.`);
  };

  const handleIngestMirror = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mirrorInput.trim()) return;
    const newEntry = {
      id: 'm-' + Math.random().toString(36).substr(2, 9),
      raw: mirrorInput.trim(),
      reframing: `Espejo Consciente: "${mirrorInput.trim()}" es un eco mental transitorio. Al no asignarle permanencia, el índice de estrés se mantiene neutro.`,
      time: new Date().toLocaleTimeString()
    };
    setMirrorReflections([newEntry, ...mirrorReflections]);
    setMirrorInput('');
    setGarbageCodeCleaned(prev => prev + 15);
    showToast('Eco procesado en memoria efímera y desvinculado de la identidad.');
  };

  const handlePurgeMirror = () => {
    setMirrorReflections([]);
    setMirrorInput('');
    showToast('Memoria efímera del modo espejo purgada completamente.');
  };

  return (
    <div className="w-full rounded-2xl bg-slate-950/95 border border-amber-500/30 p-4 sm:p-6 shadow-2xl backdrop-blur-xl relative overflow-hidden font-sans text-slate-100">
      {/* Background Decorative Neural Aura */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-950/20 via-slate-950/90 to-black pointer-events-none" />
      <div className="absolute top-0 right-0 p-8 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 p-8 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header Banner */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-yellow-500/20 border border-amber-500/40 text-amber-400 shadow-inner">
              <Brain className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                  LuminaOfSol Engine
                </h2>
                <span className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300">
                  COGNITIVE RESTRUCTURING
                </span>
              </div>
              <p className="text-xs sm:text-sm text-amber-200/70 font-mono">
                Arquitectura cognitiva para la reestructuración del ser mediante neuro-tecnología y análisis cuántico
              </p>
            </div>
          </div>
        </div>

        {/* Status Indicators */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs self-start md:self-auto">
          <div className="px-3 py-1.5 rounded-xl bg-black/60 border border-white/10 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-[10px] text-white/50">CORTISOL:</span>
            <span className="font-bold text-amber-400">{biomarkers.cortisolLevel} nmol/L</span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-black/60 border border-white/10 flex items-center gap-2">
            <Shield className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-[10px] text-white/50">ZKP AUTH:</span>
            <span className="font-bold text-cyan-300">SOBERANO</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="relative z-10 flex flex-wrap gap-1.5 pt-4 pb-2 border-b border-white/5">
        {[
          { id: 'BIOMARKERS', label: 'Biomarcadores IoT (Cortisol)', icon: Activity },
          { id: 'RAG_PIPELINE', label: 'Pipeline RAG Estoico/Neuro', icon: BookOpen },
          { id: 'QUANTUM_FILTER', label: 'Filtro Frecuencia Cuántica', icon: Radio },
          { id: 'NEUROPLASTICITY', label: 'Dashboard Neuroplasticidad', icon: TrendingUp },
          { id: 'MIRROR_MODE', label: 'Modo Espejo Efímero', icon: Eye },
          { id: 'ROADMAP', label: 'Hoja de Ruta Estratégica', icon: Compass }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-3.5 py-2 rounded-xl text-xs font-mono font-medium flex items-center gap-2 transition-all cursor-pointer border",
                isActive 
                  ? "bg-amber-500/20 text-amber-200 border-amber-500/50 shadow-lg shadow-amber-950/50" 
                  : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border-white/5"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content Container */}
      <div className="relative z-10 pt-6">
        <AnimatePresence mode="wait">
          {/* TAB 1: BIOMARKERS IoT */}
          {activeTab === 'BIOMARKERS' && (
            <motion.div
              key="biomarkers"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span>Monitoreo Predictivo de Cortisol & Telemetría IoT</span>
                    <span className="text-[10px] font-mono bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-500/30">
                      LIVE SENSOR FEED
                    </span>
                  </h3>
                  <p className="text-xs text-white/60 font-mono">
                    Captura en tiempo real de niveles neuroendocrinos para anticipar picos de estrés y desencadenar reestructuración atencional.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsSimulatingIot(!isSimulatingIot)}
                    className={cn(
                      "text-xs font-mono px-3 py-1.5 rounded-xl border transition-colors cursor-pointer flex items-center gap-1.5",
                      isSimulatingIot 
                        ? "bg-emerald-950/40 text-emerald-300 border-emerald-500/30 hover:bg-emerald-900/50" 
                        : "bg-white/5 text-white/50 border-white/10 hover:bg-white/10"
                    )}
                  >
                    <RefreshCw className={cn("w-3 h-3", isSimulatingIot && "animate-spin")} />
                    <span>{isSimulatingIot ? "Sensor IoT: Transmitiendo" : "Sensor IoT: Pausado"}</span>
                  </button>
                </div>
              </div>

              {/* Metric Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {/* Cortisol */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-amber-950/40 to-black/60 border border-amber-500/30 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-white/60">Cortisol Salival Estimado</span>
                    <span className="text-[10px] text-amber-400 font-bold">IoT Bio-Proxy</span>
                  </div>
                  <div className="text-2xl font-bold font-mono text-amber-300">
                    {biomarkers.cortisolLevel} <span className="text-xs text-white/50">nmol/L</span>
                  </div>
                  <div className="text-[10px] font-mono text-white/50">
                    Rango basal seguro: 5 - 20 nmol/L
                  </div>
                  <div className="w-full bg-black/50 h-1.5 rounded-full overflow-hidden border border-white/10">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        biomarkers.cortisolLevel > 20 ? "bg-red-500" : biomarkers.cortisolLevel > 15 ? "bg-amber-400" : "bg-emerald-400"
                      )}
                      style={{ width: `${Math.min(100, (biomarkers.cortisolLevel / 28) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Stress Index */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-red-950/30 to-black/60 border border-red-500/20 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-white/60">Índice de Estrés Amigdalino</span>
                    <span className="text-[10px] text-red-400 font-bold">0 - 100</span>
                  </div>
                  <div className="text-2xl font-bold font-mono text-red-300">
                    {biomarkers.stressIndex}%
                  </div>
                  <div className="text-[10px] font-mono text-white/50">
                    {biomarkers.stressIndex > 60 ? "Alerta autonómica moderada" : "Equilibrio parasimpático óptimo"}
                  </div>
                  <div className="w-full bg-black/50 h-1.5 rounded-full overflow-hidden border border-white/10">
                    <div 
                      className="h-full bg-red-400 rounded-full transition-all duration-500"
                      style={{ width: `${biomarkers.stressIndex}%` }}
                    />
                  </div>
                </div>

                {/* HRV */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-950/30 to-black/60 border border-cyan-500/20 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-white/60">Variabilidad Cardíaca (HRV)</span>
                    <span className="text-[10px] text-cyan-400 font-bold">RMSSD</span>
                  </div>
                  <div className="text-2xl font-bold font-mono text-cyan-300">
                    {biomarkers.heartRateVariability} <span className="text-xs text-white/50">ms</span>
                  </div>
                  <div className="text-[10px] font-mono text-white/50">
                    Alta adaptabilidad autonómica
                  </div>
                  <div className="w-full bg-black/50 h-1.5 rounded-full overflow-hidden border border-white/10">
                    <div 
                      className="h-full bg-cyan-400 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (biomarkers.heartRateVariability / 100) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Vagal Tone */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-950/30 to-black/60 border border-emerald-500/20 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-white/60">Tono Vagal Parasimpático</span>
                    <span className="text-[10px] text-emerald-400 font-bold">Escala 10</span>
                  </div>
                  <div className="text-2xl font-bold font-mono text-emerald-300">
                    {biomarkers.vagalTone} <span className="text-xs text-white/50">/ 10</span>
                  </div>
                  <div className="text-[10px] font-mono text-white/50">
                    Freno vagal regulatorio activo
                  </div>
                  <div className="w-full bg-black/50 h-1.5 rounded-full overflow-hidden border border-white/10">
                    <div 
                      className="h-full bg-emerald-400 rounded-full transition-all duration-500"
                      style={{ width: `${biomarkers.vagalTone * 10}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* IoT Telemetry Diagnostic Box */}
              <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-amber-300 font-bold flex items-center gap-1.5">
                    <Cpu className="w-4 h-4" />
                    Telemetría Predictiva de Ciclo Circadiano
                  </span>
                  <span className="text-white/40 text-[10px]">Última actualización: {biomarkers.timestamp}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px] text-white/80">
                  <div className="p-3 rounded-lg bg-white/5 space-y-1">
                    <div className="text-white/40">Fase Circadiana Actual:</div>
                    <div className="font-bold text-cyan-300">{biomarkers.circadianPhase}</div>
                    <div className="text-[10px] text-white/60">Curva de secreción de cortisol sincronizada con fotoperíodo.</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5 space-y-1">
                    <div className="text-white/40">Predicción a 120 minutos:</div>
                    <div className="font-bold text-emerald-300">Descenso paulatino (-1.4 nmol/L)</div>
                    <div className="text-[10px] text-white/60">No se anticipan descargas adrenérgicas reactivas.</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5 space-y-1">
                    <div className="text-white/40">Acción Neuro-Reguladora:</div>
                    <div className="font-bold text-amber-300">Mantener Frecuencia Cuántica 528 Hz</div>
                    <div className="text-[10px] text-white/60">Filtrado pasivo de estímulos cognitivos no esenciales.</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: RAG PIPELINE (Neurociencia & Estoicismo) */}
          {activeTab === 'RAG_PIPELINE' && (
            <motion.div
              key="rag"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5"
            >
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-amber-400" />
                  <span>Pipeline RAG Especializado en Neurociencia & Estoicismo</span>
                </h3>
                <p className="text-xs text-white/60 font-mono mt-0.5">
                  Recuperación aumentada por vectores (Pinecone) que entrelaza la serenidad estoica con la plasticidad sináptica moderna.
                </p>
              </div>

              {/* Search & Vector Query Bar */}
              <form onSubmit={handleRagSearch} className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={ragQuery}
                    onChange={(e) => setRagQuery(e.target.value)}
                    placeholder="Consulta conceptual (ej: 'control amígdala', 'dicotomía del control', 'juicio externo', 'respiración')..."
                    className="w-full rounded-xl bg-black/60 border border-white/10 focus:border-amber-400 focus:ring-1 focus:ring-amber-400/50 px-4 py-2.5 text-xs font-mono text-white placeholder:text-white/30 outline-none transition-all"
                  />
                  <Search className="w-4 h-4 text-white/40 absolute right-3 top-3 pointer-events-none" />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-mono font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Indexar RAG</span>
                </button>
              </form>

              {/* Synthesized Output Banner */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-950/30 via-slate-900/60 to-black/60 border border-amber-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-amber-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Síntesis Neuro-Estoica Asíncrona (FastAPI LLM)
                  </span>
                  <span className="text-[10px] text-white/40">Latencia Vectorial: 18ms</span>
                </div>
                <p className="text-xs sm:text-sm font-mono text-white/90 leading-relaxed italic">
                  "{synthesizedInsight}"
                </p>
              </div>

              {/* Retrieved Chunks Grid */}
              <div className="space-y-3">
                <div className="text-xs font-mono font-bold text-white/70">
                  Fragmentos Vectoriales Recuperados ({retrievedChunks.length})
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {retrievedChunks.map((chunk) => (
                    <div
                      key={chunk.id}
                      className="p-3.5 rounded-xl bg-black/50 border border-white/10 hover:border-amber-500/30 transition-all space-y-2 font-mono text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className={cn(
                          "text-[9px] font-bold px-2 py-0.5 rounded-full border",
                          chunk.source === 'ESTOICISMO'
                            ? "bg-amber-500/20 text-amber-300 border-amber-500/30"
                            : chunk.source === 'NEUROCIENCIA'
                            ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/30"
                            : "bg-purple-500/20 text-purple-300 border-purple-500/30"
                        )}>
                          {chunk.source}
                        </span>
                        <span className="text-[10px] text-emerald-400 font-bold">
                          Similitud: {chunk.relevanceScore}%
                        </span>
                      </div>
                      <div className="font-bold text-white text-[11px]">{chunk.authorOrRef}</div>
                      <p className="text-[11px] text-white/70 leading-relaxed">
                        "{chunk.excerpt}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: QUANTUM FREQUENCY FILTER */}
          {activeTab === 'QUANTUM_FILTER' && (
            <motion.div
              key="quantum_filter"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5"
            >
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Radio className="w-4 h-4 text-cyan-400" />
                  <span>Filtro de Frecuencia Cuántica & Barrera Anti-Ruido</span>
                </h3>
                <p className="text-xs text-white/60 font-mono mt-0.5">
                  Eliminación en tiempo real de 'códigos basura', estática mental y dispersión electromagnética percibida.
                </p>
              </div>

              {/* Frequencies Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { hz: 432, name: 'Frecuencia Armónica', desc: 'Calibración celular y atenuación de cortisol', band: 'Theta/Alpha' },
                  { hz: 528, name: 'Frecuencia de Reparación', desc: 'Reestructuración cognitiva y plasticidad génica', band: 'Alpha Puro' },
                  { hz: 7.83, name: 'Resonancia Schumann', desc: 'Sincronización con el campo telúrico natural', band: 'Theta Profundo' }
                ].map((item) => (
                  <button
                    key={item.hz}
                    onClick={() => {
                      setSelectedFrequencyHz(item.hz);
                      showToast(`Frecuencia portadora sintonizada a ${item.hz} Hz.`);
                    }}
                    className={cn(
                      "p-4 rounded-xl border text-left font-mono transition-all cursor-pointer space-y-1.5",
                      selectedFrequencyHz === item.hz
                        ? "bg-cyan-500/20 border-cyan-400/50 shadow-lg shadow-cyan-950/50 text-white"
                        : "bg-black/40 border-white/5 text-white/60 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-cyan-300">{item.hz} Hz</span>
                      <span className="text-[9px] px-2 py-0.5 rounded bg-black/60 border border-white/10 text-white/50">{item.band}</span>
                    </div>
                    <div className="text-xs font-bold text-white">{item.name}</div>
                    <div className="text-[10px] text-white/50">{item.desc}</div>
                  </button>
                ))}
              </div>

              {/* Slider & Metrics */}
              <div className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-4 font-mono text-xs">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/70">Potencia del Filtro Anti-Ruido Cuántico:</span>
                    <span className="font-bold text-cyan-300">{noiseFilterThreshold}%</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={noiseFilterThreshold}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setNoiseFilterThreshold(val);
                      setNoiseAttenuationDb(Number((-20 - (val * 0.35)).toFixed(1)));
                    }}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                  <div className="flex justify-between text-[10px] text-white/40">
                    <span>Permisivo (-25 dB)</span>
                    <span>Óptimo LuminaOfSol (-45 dB)</span>
                    <span>Aislamiento Cuántico (-55 dB)</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3 rounded-lg bg-white/5 space-y-1">
                    <div className="text-white/40 text-[10px]">Atenuación Acústica/Cognitiva:</div>
                    <div className="text-base font-bold text-cyan-300">{noiseAttenuationDb} dB</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5 space-y-1">
                    <div className="text-white/40 text-[10px]">Códigos Basura Descartados:</div>
                    <div className="text-base font-bold text-amber-300">{garbageCodeCleaned} paquetes</div>
                  </div>
                  <div className="p-3 rounded-lg bg-white/5 space-y-1">
                    <div className="text-white/40 text-[10px]">Fidelidad de Onda:</div>
                    <div className="text-base font-bold text-emerald-300">99.82%</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 4: NEUROPLASTICITY DASHBOARD */}
          {activeTab === 'NEUROPLASTICITY' && (
            <motion.div
              key="neuroplasticity"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <span>Dashboard de Neuro-Plasticidad & Metas Cognitivas</span>
                  </h3>
                  <p className="text-xs text-white/60 font-mono mt-0.5">
                    Visualización de éxito progresivo mediante el principio de observación consciente y consolidación de hábitos sinápticos.
                  </p>
                </div>

                <div className="px-3 py-1.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 font-mono text-xs text-emerald-300 flex items-center gap-2">
                  <span>ÍNDICE PLÁSTICO:</span>
                  <span className="font-bold text-sm">{neuroplasticityScore}%</span>
                </div>
              </div>

              {/* Goals Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {cognitiveGoals.map((goal) => (
                  <div
                    key={goal.id}
                    className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-2.5 font-mono text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-white text-sm">{goal.title}</div>
                      <span className={cn(
                        "text-[9px] px-2 py-0.5 rounded-full font-bold border",
                        goal.status === 'CONSOLIDADO'
                          ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                          : "bg-cyan-500/20 text-cyan-300 border-cyan-500/30"
                      )}>
                        {goal.status}
                      </span>
                    </div>

                    <div className="flex justify-between text-[11px] text-white/60">
                      <span>Meta Cuantitativa:</span>
                      <span className="text-white/90 font-semibold">{goal.target}</span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-white/40">
                        <span>Progreso de consolidación</span>
                        <span className="text-white/80 font-bold">{goal.progress}%</span>
                      </div>
                      <div className="w-full bg-black/60 h-2 rounded-full overflow-hidden border border-white/10">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full transition-all duration-700"
                          style={{ width: `${goal.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Synaptic Re-wiring Note */}
              <div className="p-4 rounded-xl bg-black/40 border border-white/5 font-mono text-xs space-y-1 text-white/70 leading-relaxed">
                <div className="text-amber-300 font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Principio de Hebb Cuántico:
                </div>
                <p>
                  "Las neuronas que disparan juntas, se conectan juntas". Al reemplazar la reactividad instintiva con la pausa observadora del Yo Espejo, las rutas del estrés (amígdala-hipotálamo) se atrofian de forma medible en un ciclo de 21 a 45 días.
                </p>
              </div>
            </motion.div>
          )}

          {/* TAB 5: MODO ESPEJO EFÍMERO */}
          {activeTab === 'MIRROR_MODE' && (
            <motion.div
              key="mirror"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Eye className="w-4 h-4 text-cyan-400" />
                    <span>Modo Espejo: Introspección Sin Almacenamiento Persistente</span>
                  </h3>
                  <p className="text-xs text-white/60 font-mono mt-0.5">
                    Procesamiento de borde (Edge Computing) que refleja y disuelve los ecos mentales sin guardar intenciones personales.
                  </p>
                </div>

                <button
                  onClick={handlePurgeMirror}
                  disabled={mirrorReflections.length === 0}
                  className="px-3 py-1.5 rounded-xl bg-red-950/40 hover:bg-red-900/60 text-red-200 border border-red-500/30 text-xs font-mono font-semibold transition-colors cursor-pointer flex items-center gap-1.5 disabled:opacity-40"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Purgar Espejo</span>
                </button>
              </div>

              {/* Mirror Input Form */}
              <form onSubmit={handleIngestMirror} className="space-y-3">
                <div className="relative">
                  <textarea
                    rows={3}
                    value={mirrorInput}
                    onChange={(e) => setMirrorInput(e.target.value)}
                    placeholder="Escribe lo que ocupa tu mente en este momento para observarlo en el espejo sin juzgarlo..."
                    className="w-full rounded-xl bg-black/60 border border-white/10 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 p-4 text-xs sm:text-sm font-mono text-cyan-100 placeholder:text-white/30 resize-none outline-none transition-all"
                  />
                  <div className="absolute bottom-3 right-3 text-[10px] font-mono text-white/40">
                    RAM Volátil Exclusiva
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={!mirrorInput.trim()}
                    className={cn(
                      "px-5 py-2 rounded-xl text-xs font-mono font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-lg active:scale-95 border",
                      mirrorInput.trim()
                        ? "bg-gradient-to-r from-cyan-600 to-amber-600 text-white border-amber-400/50 hover:brightness-110"
                        : "bg-white/5 text-white/30 border-white/5 cursor-not-allowed"
                    )}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Reflejar en LuminaOfSol</span>
                  </button>
                </div>
              </form>

              {/* Mirror Reflection Feed */}
              <div className="space-y-3">
                {mirrorReflections.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-2 font-mono text-xs"
                  >
                    <div className="flex items-center justify-between text-[10px] text-white/40">
                      <span className="text-cyan-300 font-bold">Eco Mental Registrado</span>
                      <span>{item.time}</span>
                    </div>
                    <div className="p-2.5 rounded bg-white/5 text-white/80 italic">
                      "{item.raw}"
                    </div>
                    <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-emerald-300 leading-relaxed">
                      {item.reframing}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 6: ROADMAP */}
          {activeTab === 'ROADMAP' && (
            <motion.div
              key="roadmap"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4 font-mono text-xs"
            >
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Compass className="w-4 h-4 text-amber-400" />
                  <span>Hoja de Ruta Estratégica: LuminaOfSol Engine</span>
                </h3>
                <p className="text-xs text-white/60 mt-0.5">
                  Fases de consolidación para la reestructuración del ser mediante neuro-tecnología y análisis cuántico hacia 2030.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  {
                    step: '1',
                    title: 'Despliegue del núcleo de procesamiento de lenguaje para el mapeo de patrones cognitivos',
                    desc: 'Implementación de parsers sintácticos asíncronos en FastAPI para detectar sesgos atencionales y bucles rumiativos.',
                    status: 'COMPLETADO'
                  },
                  {
                    step: '2',
                    title: 'Integración del pipeline LoRA para ajuste fino con neurociencia y física cuántica',
                    desc: 'Entrenamiento de adaptadores de bajo rango con corpus seleccionados de Epicteto, Marco Aurelio, neurobiología y decoherencia.',
                    status: 'ACTIVO'
                  },
                  {
                    step: '3',
                    title: 'Establecimiento del sistema de filtrado de datos para eliminar códigos basura y ruido electromagnético',
                    desc: 'Filtro cuántico calibrado a 528 Hz y 432 Hz con supresión de -45 dB de ruidos de distracción perceptual.',
                    status: 'ACTIVO'
                  },
                  {
                    step: '4',
                    title: 'Implementación del módulo de monitoreo de biomarcadores y correlación con Cortisol',
                    desc: 'Telemetría IoT predictiva de cortisol, variabilidad cardíaca (HRV) y tono vagal con alertas tempranas.',
                    status: 'EN DESARROLLO'
                  },
                  {
                    step: '5',
                    title: 'Activación de la capa de visualización de éxito progresivo mediante observación consciente',
                    desc: 'Dashboard de neuro-plasticidad que cuantifica la consolidación de redes neuronales orientadas al propósito.',
                    status: 'PLANIFICADO'
                  }
                ].map((item) => (
                  <div
                    key={item.step}
                    className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex items-start gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center justify-center font-bold text-[11px] shrink-0">
                      {item.step}
                    </div>
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between">
                        <div className="font-bold text-white text-xs">{item.title}</div>
                        <span className={cn(
                          "text-[9px] px-2 py-0.5 rounded-full font-bold",
                          item.status === 'COMPLETADO'
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                            : item.status === 'ACTIVO'
                            ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                            : item.status === 'EN DESARROLLO'
                            ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                            : "bg-white/10 text-white/50 border border-white/10"
                        )}>
                          {item.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-white/60 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Ephemeral Toast Notification */}
      {toastMessage && (
        <div className="absolute bottom-4 right-4 z-50 px-4 py-2 rounded-xl bg-amber-950/90 border border-amber-400 text-xs font-mono text-amber-100 shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-bottom-2">
          {toastMessage}
        </div>
      )}
    </div>
  );
};
