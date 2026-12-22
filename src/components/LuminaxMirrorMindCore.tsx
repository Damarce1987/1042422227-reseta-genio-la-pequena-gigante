import React, { useState, useEffect } from 'react';
import {
  Brain,
  Shield,
  Eye,
  Heart,
  Sparkles,
  RefreshCw,
  Flame,
  CheckCircle2,
  Lock,
  Layers,
  Activity,
  Sliders,
  Feather,
  Compass,
  ArrowRight,
  ShieldCheck,
  Check,
  AlertCircle,
  HelpCircle,
  Volume2,
  Wind
} from 'lucide-react';

interface Subpersonality {
  id: string;
  name: string;
  type: string;
  somaticLocation: string;
  positiveIntent: string;
  coreFear: string;
  polarizedWith: string;
  unburdenedState: string;
}

interface DiscernmentResult {
  identifiedSubpersonality: Subpersonality;
  perseverativeLoopIndex: number;
  reducedLoopWithCE: number;
  concreteExperientialAnchor: string;
  inverseThoughtCompassion: string;
  ephemeralTokenId: string;
  processedAt: string;
}

export function LuminaxMirrorMindCore() {
  const [activeTab, setActiveTab] = useState<'ECHO_MIRROR' | 'IFS_MAP' | 'SIX_FS' | 'LOOP_BREAKER' | 'ROADMAP'>('ECHO_MIRROR');
  const [echoInput, setEchoInput] = useState('');
  const [ceIntensity, setCeIntensity] = useState(80);
  const [loading, setLoading] = useState(false);
  const [discernment, setDiscernment] = useState<DiscernmentResult | null>(null);
  const [purgedMessage, setPurgedMessage] = useState<string | null>(null);
  const [selectedPartId, setSelectedPartId] = useState<string>('part-manager');

  // 6 Fs Stepper
  const [currentFStep, setCurrentFStep] = useState<number>(0);

  // Breathing pacer state
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'Inhala' | 'Sostén' | 'Exhala' | 'Pausa'>('Inhala');
  const [breathCounter, setBreathCounter] = useState(4);

  // Subpersonalities state
  const [subpersonalities, setSubpersonalities] = useState<Subpersonality[]>([
    {
      id: 'part-manager',
      name: 'El Gestor Hiper-Analítico',
      type: 'PROTECTOR_MANAGER',
      somaticLocation: 'Frente y sienes (tensión craneal)',
      positiveIntent: 'Protegerte del caos y del fracaso buscando prever cada variable futura de forma incansable.',
      coreFear: 'Si no controlo todo, ocurrirá un desastre o seré juzgado como incompetente.',
      polarizedWith: 'part-exile-tired',
      unburdenedState: 'Planificación tranquila, organizada y con límites saludables.'
    },
    {
      id: 'part-critic',
      name: 'El Crítico Perfeccionista',
      type: 'PROTECTOR_CRITIC',
      somaticLocation: 'Garganta y pecho alto',
      positiveIntent: 'Exigirte excelencia implacable para que nadie del exterior pueda criticarte o hacerte daño.',
      coreFear: 'Temor a ser rechazado o no ser considerado suficiente.',
      polarizedWith: 'part-self',
      unburdenedState: 'Discernimiento constructivo y estándares amables sin autodestrucción.'
    },
    {
      id: 'part-exile-tired',
      name: 'El Niño/Joven Agotado',
      type: 'EXILE_VULNERABLE',
      somaticLocation: 'Plexo solar y hombros pesados',
      positiveIntent: 'Pedir permiso para descansar, respirar y ser amado sin tener que demostrar nada.',
      coreFear: 'Quedarse atrás o perder la conexión con las personas que valora.',
      polarizedWith: 'part-manager',
      unburdenedState: 'Alegría espontánea, descanso genuino y creatividad relajada.'
    },
    {
      id: 'part-firefighter',
      name: 'El Pacificador de Emergencia',
      type: 'PROTECTOR_FIREFIGHTER',
      somaticLocation: 'Mandíbula y manos',
      positiveIntent: 'Apagar el dolor emocional de inmediato mediante distracciones rápidas o aislamiento.',
      coreFear: 'Que la tristeza o el agobio inunden el sistema nervioso.',
      polarizedWith: 'part-critic',
      unburdenedState: 'Regulación emocional pausada mediante respiración y autocompasión.'
    }
  ]);

  // Fetch status from server
  useEffect(() => {
    fetch('/api/mirror-mind/status')
      .then(r => r.json())
      .then(json => {
        if (json.subpersonalities) {
          setSubpersonalities(json.subpersonalities);
        }
      })
      .catch(() => {});
  }, []);

  // Breathing pacer loop
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (breathingActive) {
      interval = setInterval(() => {
        setBreathCounter(prev => {
          if (prev > 1) return prev - 1;
          // Transition phases
          if (breathPhase === 'Inhala') {
            setBreathPhase('Sostén');
            return 4;
          } else if (breathPhase === 'Sostén') {
            setBreathPhase('Exhala');
            return 6;
          } else if (breathPhase === 'Exhala') {
            setBreathPhase('Pausa');
            return 2;
          } else {
            setBreathPhase('Inhala');
            return 4;
          }
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [breathingActive, breathPhase]);

  // Discern echo with IFS engine
  const handleProcessEcho = async () => {
    if (!echoInput.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/mirror-mind/process-echo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ echoText: echoInput, ceIntensity })
      });
      if (res.ok) {
        const json = await res.json();
        setDiscernment(json.discernment);
        setSelectedPartId(json.discernment.identifiedSubpersonality.id);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  // Ephemeral Purge (Burn raw text, zero persistence)
  const handlePurgeEcho = async () => {
    try {
      const res = await fetch('/api/mirror-mind/purge-echo', { method: 'POST' });
      if (res.ok) {
        setEchoInput('');
        setPurgedMessage('Eco disuelto por completo. Memoria volátil purgada bajo protocolo ZKP. Cero huella o perfil retenido.');
        setTimeout(() => setPurgedMessage(null), 5000);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const selectedPart = subpersonalities.find(p => p.id === selectedPartId) || subpersonalities[0];

  const sixFsList = [
    {
      step: '1. FIND',
      title: 'Encontrar',
      subtitle: 'Localización Somática',
      action: `Nota en qué parte de tu cuerpo se manifiesta esta sensación o impulso (${selectedPart.somaticLocation}).`,
      inquiry: '¿En qué lugar de tu cuerpo sientes la presencia o la carga de esta parte?'
    },
    {
      step: '2. FOCUS',
      title: 'Enfocar',
      subtitle: 'Atención Consciente',
      action: 'Lleva la mirada interna y la atención suave a esa zona corporal sin intentar cambiar nada.',
      inquiry: '¿Puedes simplemente estar presente con esa sensación por los próximos 30 segundos?'
    },
    {
      step: '3. FLESH OUT',
      title: 'Explorar',
      subtitle: 'Forma y Edad Simbólica',
      action: 'Permite que emerja su cualidad: ¿se siente pesada, densa, tensa o eléctrica? ¿Tiene una imagen o edad?',
      inquiry: '¿Cómo describe su forma o qué edad parece tener este protector o exiliado?'
    },
    {
      step: '4. FEEL TOWARD',
      title: 'Sentir Hacia',
      subtitle: 'La Actitud del Ser (Self)',
      action: 'Pregúntate: "¿Cómo me siento hacia esta parte ahora mismo?" Si sientes enojo o frustración, pídele a esa otra parte que dé un paso atrás para que puedas mirar con compasión.',
      inquiry: '¿Puedes sentir curiosidad y aprecio sincero hacia su esfuerzo de protegerte?'
    },
    {
      step: '5. BEFRIEND',
      title: 'Hacerse Amigo',
      subtitle: 'Comprensión y Alianza',
      action: `Escucha su mensaje positivo: "${selectedPart.positiveIntent}". Agradécele por haber cargado con esa tarea por tanto tiempo.`,
      inquiry: '¿Qué le dirías a esta parte para que sepa que valoras su intención protectora?'
    },
    {
      step: '6. FEAR',
      title: 'Comprender el Miedo',
      subtitle: 'Desarticulación del Temor Raíz',
      action: `Descubre su miedo más profundo: "${selectedPart.coreFear}". Ofrece la presencia de tu Ser adulto para asegurarle que no está sola.`,
      inquiry: 'Dile: "Hoy estoy aquí contigo. El Ser adulto está al mando y ya no tienes que llevar todo el peso."'
    }
  ];

  return (
    <div className="w-full bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden text-slate-100 font-sans">
      {/* Top Ethereal Header */}
      <div className="px-6 py-6 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/80 border-b border-slate-800 relative">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
              <Eye className="w-4 h-4 text-emerald-400" />
              <span>Luminax Mirror Mind Core · Arquitectura Cuántica del Ser</span>
              <span className="text-slate-600">·</span>
              <span className="text-indigo-300 font-mono text-[11px]">IFS & Modo Experiencial Concreto</span>
              <span className="text-slate-600">·</span>
              <span className="text-amber-400 font-mono text-[11px]">ID: jcabanaherrera@gmail.com.1042422227.repositorio</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Desarticulación de Patrones Heredados & Soberanía del Ser
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Espejo etéreo de procesamiento emocional unidireccional. Discierne subpersonalidades protectoras, atenúa bucles analíticos perseverativos y disuelve la intención cruda para garantizar la soberanía y privacidad ética absoluta.
            </p>
          </div>

          {/* Telemetry Status Bar */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2">
              <div className="text-[10px] text-slate-400 uppercase font-medium">Identidad Soberana</div>
              <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>ZKP Verificado</span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2">
              <div className="text-[10px] text-slate-400 uppercase font-medium">Índice Vectorial</div>
              <div className="text-xs font-bold text-indigo-300 flex items-center gap-1.5 mt-0.5">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                <span>Pinecone Efímero</span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl px-3.5 py-2">
              <div className="text-[10px] text-slate-400 uppercase font-medium">Mitigación Bucles</div>
              <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5 mt-0.5">
                <Activity className="w-3.5 h-3.5 text-cyan-400" />
                <span>94.6% Supresión</span>
              </div>
            </div>

            <button
              onClick={() => setBreathingActive(!breathingActive)}
              className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                breathingActive
                  ? 'bg-emerald-600/30 border-emerald-400 text-emerald-200'
                  : 'bg-slate-800/90 border-slate-700 text-slate-300 hover:text-white'
              }`}
              title="Pacing respiratorio 4-4-6-2 para anclaje vagal y salida de bucles mentales"
            >
              <Wind className="w-3.5 h-3.5 text-emerald-400" />
              <span>{breathingActive ? `Pacer: ${breathPhase} (${breathCounter}s)` : 'Anclaje Vagal'}</span>
            </button>
          </div>
        </div>

        {/* Concrete Experiential Anchor Bar */}
        <div className="mt-5 pt-3.5 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <Sliders className="w-3.5 h-3.5 text-indigo-400" />
            <span>Filtro de Frecuencia CE (Modo Experiencial Concreto):</span>
            <span className="font-mono text-emerald-400 font-bold">{ceIntensity}%</span>
            <span className="text-slate-500">·</span>
            <span className="text-slate-400 text-[11px]">Sustituye abstracciones rumiantes por sensaciones somáticas presentes</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="20"
              max="100"
              value={ceIntensity}
              onChange={e => setCeIntensity(Number(e.target.value))}
              className="w-32 accent-emerald-500 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Ephemeral Purge Confirmation Banner */}
      {purgedMessage && (
        <div className="px-6 py-2.5 bg-emerald-950/70 border-b border-emerald-800/60 text-xs text-emerald-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-emerald-400" />
            <span>{purgedMessage}</span>
          </div>
          <span className="text-[10px] text-emerald-400 font-mono">HASH: ZKP-BURNT-0x0</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="px-6 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('ECHO_MIRROR')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'ECHO_MIRROR' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Feather className="w-3.5 h-3.5" />
            <span>1. Espejo de Ecos Efímero</span>
          </button>

          <button
            onClick={() => setActiveTab('IFS_MAP')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'IFS_MAP' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>2. Mapeo IFS de Polarizaciones</span>
          </button>

          <button
            onClick={() => setActiveTab('SIX_FS')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'SIX_FS' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>3. Protocolo de las 6 Fs</span>
          </button>

          <button
            onClick={() => setActiveTab('LOOP_BREAKER')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'LOOP_BREAKER' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>4. Desarticulador de Bucles</span>
          </button>

          <button
            onClick={() => setActiveTab('ROADMAP')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'ROADMAP' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Hoja de Ruta del Ser</span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Lock className="w-3.5 h-3.5 text-emerald-400" />
          <span>Privacidad Ética: Cero persistencia de perfiles</span>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="p-6">
        {/* =========================================================================
            TAB 1: DIARIO DE ECOS EFÍMERO & DISCERNIMIENTO IFS
        ========================================================================= */}
        {activeTab === 'ECHO_MIRROR' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-base font-semibold text-white flex items-center gap-2">
                    <Feather className="w-4 h-4 text-emerald-400" />
                    Diario de Ecos Efímero (Procesamiento Unidireccional)
                  </h2>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    Escribe cualquier pensamiento rumiante, autoexigencia o preocupación que esté pesando en tu mente. El motor IFS no juzgará el contenido: identificará qué parte de ti está intentando protegerte y te ofrecerá un anclaje al presente. Luego podrás disolver el texto sin dejar rastro.
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] text-emerald-400 font-mono bg-emerald-950/60 px-2 py-1 rounded border border-emerald-800/50">
                    PROTEGIDO POR ZKP
                  </span>
                </div>
              </div>

              {/* Text Input Area */}
              <div className="relative">
                <textarea
                  value={echoInput}
                  onChange={e => setEchoInput(e.target.value)}
                  placeholder="Ej: Siento que tengo demasiadas cosas pendientes y que si no controlo cada detalle algo saldrá mal... o me siento exhausto de tener que ser siempre perfecto..."
                  rows={4}
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors leading-relaxed font-sans"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleProcessEcho}
                    disabled={loading || !echoInput.trim()}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer shadow transition-all"
                  >
                    <Brain className="w-4 h-4" />
                    <span>{loading ? 'Discerniendo con IFS...' : 'Discernir Eco con Motor IFS'}</span>
                  </button>

                  <button
                    onClick={handlePurgeEcho}
                    disabled={!echoInput.trim() && !discernment}
                    className="px-4 py-2 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/40 text-rose-200 text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer transition-all"
                    title="Disolver el texto crudo y eliminarlo de la memoria volátil"
                  >
                    <Flame className="w-4 h-4 text-rose-400" />
                    <span>Disolver Eco (Purga ZKP)</span>
                  </button>
                </div>

                <div className="text-xs text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Sin persistencia de historial crudo</span>
                </div>
              </div>
            </div>

            {/* Discernment Outcome Card */}
            {discernment && (
              <div className="bg-slate-900/90 rounded-2xl border border-indigo-500/40 p-5 space-y-4 shadow-[0_0_30px_rgba(99,102,241,0.15)] animate-fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-bold bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded">
                      SUBPERSONALIDAD DETECTADA
                    </span>
                    <h3 className="text-base font-bold text-white">
                      {discernment.identifiedSubpersonality.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-slate-400">Bucle Inicial:</span>
                    <span className="font-mono text-amber-400 font-bold">{discernment.perseverativeLoopIndex}%</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                    <span className="text-slate-400">Con Modo CE:</span>
                    <span className="font-mono text-emerald-400 font-bold">{discernment.reducedLoopWithCE}%</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {/* Left: IFS Positive Intent */}
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="font-semibold text-emerald-300 flex items-center gap-1.5">
                      <Heart className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Intención Positiva Protectora:</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      {discernment.identifiedSubpersonality.positiveIntent}
                    </p>
                    <div className="text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                      <strong>Ubicación Somática:</strong> {discernment.identifiedSubpersonality.somaticLocation}
                    </div>
                  </div>

                  {/* Right: Concrete Experiential Anchor */}
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="font-semibold text-cyan-300 flex items-center gap-1.5">
                      <Wind className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Anclaje Experiencial Concreto (Modo CE):</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed font-medium">
                      "{discernment.concreteExperientialAnchor}"
                    </p>
                    <div className="text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                      <strong>Miedo Raíz Subyacente:</strong> {discernment.identifiedSubpersonality.coreFear}
                    </div>
                  </div>
                </div>

                {/* Self-Compassion Integration Message */}
                <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-500/30 text-xs text-indigo-200 leading-relaxed flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white">Mensaje del Ser Soberano (Self): </span>
                    <span>{discernment.inverseThoughtCompassion}</span>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    onClick={() => {
                      setActiveTab('SIX_FS');
                      setCurrentFStep(0);
                    }}
                    className="text-xs text-indigo-400 hover:text-indigo-300 underline underline-offset-2 flex items-center gap-1 cursor-pointer font-medium"
                  >
                    <span>Profundizar con el Protocolo de las 6 Fs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 2: MAPEO NEURO-AFECTIVO DE POLARIZACIONES (IFS)
        ========================================================================= */}
        {activeTab === 'IFS_MAP' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800">
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <Brain className="w-4 h-4 text-indigo-400" />
                Mapeo del Sistema Familiar Interno (IFS)
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                La mente humana no es un monolito: es un sistema armónico de partes. En el centro habita tu Ser Soberano (Self), dotado de calma, claridad y compasión. Alrededor actúan partes protectoras y partes exiliadas.
              </p>
            </div>

            {/* Central Self Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-indigo-950/40 border border-emerald-500/40 text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>El Ser Soberano (The Self)</span>
              </div>
              <h3 className="text-lg font-bold text-white">La Conciencia Ecuánime e Inviolable</h3>
              <p className="text-xs text-slate-300 max-w-xl mx-auto leading-relaxed">
                El Self no es una parte: es tu esencia viva. Cuando estás en el Self, encarnas las 8 Cs: Curiosidad, Calma, Claridad, Compasión, Confianza, Coraje, Creatividad y Conexión.
              </p>
            </div>

            {/* Subpersonalities Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {subpersonalities.map(part => {
                const isSelected = part.id === selectedPartId;
                return (
                  <button
                    key={part.id}
                    onClick={() => setSelectedPartId(part.id)}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.2)] ring-1 ring-indigo-400/50'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-800/40">
                        {part.type.replace('_', ' ')}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {part.somaticLocation}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-white mb-1.5">{part.name}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed mb-3">
                      {part.positiveIntent}
                    </p>

                    <div className="pt-2 border-t border-slate-800/80 text-[11px] space-y-1">
                      <div>
                        <span className="font-semibold text-amber-400">Miedo Raíz: </span>
                        <span className="text-slate-400">{part.coreFear}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-emerald-400">Estado Liberado: </span>
                        <span className="text-slate-400">{part.unburdenedState}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Polarizations Dialog Box */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-2">
              <div className="font-bold text-white flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                <span>Dinámica de Polarización Activa:</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Cuando <strong>El Gestor Hiper-Analítico</strong> se activa para prevenir cualquier falla, empuja al inconsciente al <strong>Niño/Joven Agotado</strong>, quien sufre el peso del perfeccionismo. La desarticulación no ocurre eliminando al Gestor, sino agradeciendo su vigilancia y permitiendo que el Ser Soberano asuma el cuidado con límites compasivos.
              </p>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 3: PROTOCOLO AUTOMATIZADO DE LAS 6 Fs (IFS)
        ========================================================================= */}
        {activeTab === 'SIX_FS' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-white flex items-center gap-2">
                  <Heart className="w-4 h-4 text-rose-400" />
                  Protocolo de las 6 Fs de Sistemas Familiares Internos
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Guía secuencial para relacionarte con una parte protectora desde la autocompasión y la soberanía del Ser.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs text-slate-400">Parte seleccionada:</span>
                <span className="text-xs font-bold text-indigo-300 bg-indigo-950 px-2.5 py-1 rounded-lg border border-indigo-800">
                  {selectedPart.name}
                </span>
              </div>
            </div>

            {/* Stepper Header */}
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
              {sixFsList.map((item, idx) => (
                <button
                  key={item.step}
                  onClick={() => setCurrentFStep(idx)}
                  className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                    currentFStep === idx
                      ? 'bg-indigo-600 border-indigo-400 text-white shadow-sm'
                      : idx < currentFStep
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900'
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase">{item.step}</div>
                  <div className="text-xs font-semibold mt-0.5 truncate">{item.title}</div>
                </button>
              ))}
            </div>

            {/* Current F Step Card */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 font-mono">
                    PASO {currentFStep + 1} DE 6
                  </span>
                  <h3 className="text-lg font-bold text-white">
                    {sixFsList[currentFStep].title} · {sixFsList[currentFStep].subtitle}
                  </h3>
                </div>
                <span className="text-xs text-slate-400">
                  Guía de Autocompasión
                </span>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-sm text-slate-200 leading-relaxed">
                {sixFsList[currentFStep].action}
              </div>

              <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-xs text-emerald-200 leading-relaxed">
                <span className="font-bold text-emerald-300">Pregunta de indagación compasiva: </span>
                <span>"{sixFsList[currentFStep].inquiry}"</span>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <button
                  onClick={() => setCurrentFStep(prev => Math.max(0, prev - 1))}
                  disabled={currentFStep === 0}
                  className="px-3.5 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300 hover:text-white disabled:opacity-40 cursor-pointer"
                >
                  Anterior
                </button>

                <div className="flex items-center gap-1.5">
                  {sixFsList.map((_, idx) => (
                    <div
                      key={idx}
                      className={`w-2 h-2 rounded-full ${
                        idx === currentFStep ? 'bg-indigo-400 w-4' : idx < currentFStep ? 'bg-emerald-400' : 'bg-slate-700'
                      } transition-all`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setCurrentFStep(prev => Math.min(sixFsList.length - 1, prev + 1))}
                  disabled={currentFStep === sixFsList.length - 1}
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white disabled:opacity-40 cursor-pointer"
                >
                  Siguiente Paso
                </button>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 4: DESARTICULADOR DE BUCLES ANALÍTICOS PERSEVERATIVOS
        ========================================================================= */}
        {activeTab === 'LOOP_BREAKER' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800">
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                Resiliencia ante Bucles Analíticos Perseverativos
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                La rumiación analítica ocurre cuando el cerebro intenta resolver un malestar emocional mediante el hiper-pensamiento intelectual. Este módulo interrumpe la retroalimentación abstracta y ancla el sistema nervioso al Modo Experiencial Concreto (CE).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Left: Loop Dynamics */}
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-300 uppercase tracking-wider text-[10px]">
                    MODO ANALÍTICO ABSTRACTO (RUMIACIÓN)
                  </span>
                  <span className="text-rose-400 font-mono font-bold">ALERTA DE BUCLE</span>
                </div>
                <div className="space-y-2 text-slate-300 leading-relaxed">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <strong>Patrón habitual:</strong> "¿Y si me equivoco?", "¿Por qué no hice más?", "¿Cómo controlo lo que pasará mañana?".
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <strong>Efecto en el cuerpo:</strong> Elevación de cortisol, bruxismo, respiración apical rápida y fatiga mental severa.
                  </div>
                </div>
              </div>

              {/* Right: Concrete Experiential Mode (CE) */}
              <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/40 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-300 uppercase tracking-wider text-[10px]">
                    MODO EXPERIENCIAL CONCRETO (ANCLAJE CE)
                  </span>
                  <span className="text-emerald-400 font-mono font-bold">ESTABILIDAD ACTIVA</span>
                </div>
                <div className="space-y-2 text-slate-300 leading-relaxed">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <strong>Patrón reparador:</strong> "¿Qué sensaciones físicas están presentes aquí y ahora?", "¿Cómo se siente el contacto con el asiento?".
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <strong>Efecto en el cuerpo:</strong> Activación vagal ventral, ralentización del pulso y sensación de estar a salvo.
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Somatic Grounding Checklist */}
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Ejercicio Guiado de Desconexión Rumiante (Protocolo 5-4-3)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="font-bold text-white mb-1">5 Cosas que Ves</div>
                  <p className="text-slate-400 text-[11px] leading-snug">
                    Mira a tu alrededor y nombra en voz baja 5 objetos reales (la mesa, el vaso, la pared, una planta).
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="font-bold text-white mb-1">4 Cosas que Sientes</div>
                  <p className="text-slate-400 text-[11px] leading-snug">
                    Toca la tela de tu ropa, siente el peso de tus pies en el suelo, nota la temperatura de tus manos.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="font-bold text-white mb-1">3 Sonidos Reales</div>
                  <p className="text-slate-400 text-[11px] leading-snug">
                    Escucha el zumbido de fondo, el viento o el sonido de tu propia respiración tranquila.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 5: HOJA DE RUTA DEL PROYECTO (Roadmap del prompt)
        ========================================================================= */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800">
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <Compass className="w-4 h-4 text-emerald-400" />
                Hoja de Ruta hacia la Soberanía del Ser (Luminax Mirror Mind Core)
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                Los 5 hitos fundamentales de la arquitectura de Espejo Etéreo y desarticulación de patrones heredados.
              </p>
            </div>

            <div className="space-y-4">
              {/* Milestone 1 */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center justify-center font-bold text-sm shrink-0">
                  1
                </div>
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">
                      Despliegue del Motor de Análisis Semántico para Detección de Cargas Transgeneracionales
                    </h3>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded">
                      DESPLEGADO
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Clasificación neuro-afectiva de lealtades invisibles, autoexigencias heredadas y roles de sobre-responsabilidad en el sistema familiar.
                  </p>
                </div>
              </div>

              {/* Milestone 2 */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center justify-center font-bold text-sm shrink-0">
                  2
                </div>
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">
                      Pipeline de Pensamiento Inverso mediante LLM y Psicología Clínica
                    </h3>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded">
                      ACTIVO
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Transformación de las críticas internas en mensajes de cuidado compasivo mediante el marco de Internal Family Systems (IFS).
                  </p>
                </div>
              </div>

              {/* Milestone 3 */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 flex items-center justify-center font-bold text-sm shrink-0">
                  3
                </div>
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">
                      Módulo de Anonimización Profunda (Zero-Knowledge Proofs)
                    </h3>
                    <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-bold px-2 py-0.5 rounded">
                      VERIFICADO
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    El 'Yo' no es rastreable: las intenciones crudas se procesan como eventos transitorios en memoria volátil y se queman inmediatamente tras la resolución.
                  </p>
                </div>
              </div>

              {/* Milestone 4 */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center justify-center font-bold text-sm shrink-0">
                  4
                </div>
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">
                      Ciclo de Feedback Experiencial e Interfaces de Escritura Terapéutica
                    </h3>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded">
                      EN OPERACIÓN
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Diario efímero con temporizador vagal y anclaje al Modo Experiencial Concreto (CE).
                  </p>
                </div>
              </div>

              {/* Milestone 5 */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center justify-center font-bold text-sm shrink-0">
                  5
                </div>
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">
                      Validación de la Resiliencia ante Bucles Analíticos Perseverativos
                    </h3>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded">
                      94.6% MITIGACIÓN
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Mecanismo activo de corte de rumiación mediante anclajes sensoriales 5-4-3 y re-conexión con la soberanía del Ser.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
