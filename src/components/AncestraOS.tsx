import React, { useState, useEffect } from 'react';
import { 
  Dna, 
  History, 
  Brain, 
  ShieldCheck, 
  Binary, 
  Waves, 
  Compass, 
  Share2, 
  EyeOff, 
  Activity, 
  Cpu, 
  Database, 
  Server, 
  RefreshCw, 
  Zap, 
  Lock, 
  Search, 
  Sparkles, 
  Layers, 
  Network,
  CheckCircle2
} from 'lucide-react';
import { cn } from '../lib/utils';

export const AncestraOS = () => {
  const [activeTab, setActiveTab] = useState<'VIBRATIONAL' | 'LINEAGE' | 'LOGIC' | 'MIRRORING' | 'PRIVACY'>('VIBRATIONAL');
  const [vibrationalHz, setVibrationalHz] = useState(432);
  const [logicCoherence, setLogicCoherence] = useState(92);
  const [isPurging, setIsPurging] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [telemetry, setTelemetry] = useState({
    zkpStatus: 'Zero-Knowledge Proof Validado',
    hsmEncryption: 'AWS CloudHSM (AES-256-GCM)',
    pineconeMemory: '124,500 Vectores Semánticos',
    neo4jNodes: '8,240 Relaciones de Linaje',
    homomorphicState: 'Cifrado Homomórfico Activo'
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handlePurge = () => {
    setIsPurging(true);
    setTimeout(() => {
      setIsPurging(false);
      showToast('Sesión purgada. Cero rastro de identidad en el historial.');
    }, 1500);
  };

  const resonanceData = [
    { label: 'Frecuencia Delta (Ancestral)', value: '2.4 Hz', impact: 'Inconsciente Colectivo' },
    { label: 'Sincronía Biológica', value: '7.83 Hz', impact: 'Equilibrio Homeostático' },
    { label: 'Coherencia Cardiaca', value: '0.1 Hz', impact: 'Alineación Lógica' },
    { label: 'Flujo Cognitivo', value: '40 Hz', impact: 'Integración Paradójica' }
  ];

  return (
    <div className="p-6 rounded-3xl border border-indigo-500/20 bg-black/60 backdrop-blur-xl space-y-6 overflow-hidden relative">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] -z-10 rounded-full" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 blur-[100px] -z-10 rounded-full" />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-600 to-emerald-500 flex items-center justify-center shadow-2xl shadow-indigo-500/20 shrink-0">
            <History className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              AncestraOS
              <span className="text-[10px] font-mono bg-white/10 px-2 py-0.5 rounded-full text-indigo-300 border border-white/5 uppercase">v1.4.0-Sovereign</span>
            </h3>
            <p className="text-xs text-indigo-300/80 font-mono">
              PUENTE ENTRE EL HISTORIAL HUMANO, LA LÓGICA CIENTÍFICA Y LA FRECUENCIA ANCESTRAL
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center gap-1.5 font-bold animate-pulse">
            <ShieldCheck className="w-3.5 h-3.5" /> PRIVACIDAD TOTAL DEL YO
          </span>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Cpu, label: 'NestJS Core', value: 'Serverless Node' },
          { icon: Database, label: 'Memory', value: 'Pinecone Vector' },
          { icon: Network, label: 'Graph', value: 'Neo4j Lineage' },
          { icon: Lock, label: 'HSM Enc.', value: 'AWS CloudHSM' },
          { icon: Binary, label: 'ZKP Auth', value: 'Zero-Knowledge' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-2xl flex flex-col items-center gap-1.5 text-center border border-white/5 group hover:border-indigo-500/30 transition-all duration-300">
            <item.icon className="text-indigo-400 w-4 h-4 group-hover:scale-110 transition-transform" />
            <span className="text-[9px] text-white/40 font-mono uppercase">{item.label}</span>
            <span className="text-[10px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white/5 p-1 rounded-2xl border border-white/10 flex flex-wrap gap-1">
        {[
          { id: 'VIBRATIONAL', label: 'Resonancia', icon: Waves },
          { id: 'LINEAGE', label: 'Linaje', icon: Share2 },
          { id: 'LOGIC', label: 'Lógica Convergente', icon: Brain },
          { id: 'MIRRORING', label: 'Mirroring', icon: EyeOff },
          { id: 'PRIVACY', label: 'Privacidad Ética', icon: Lock },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 min-w-[120px]",
              activeTab === tab.id 
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" 
                : "text-white/40 hover:text-white/60 hover:bg-white/5"
            )}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="bg-black/40 rounded-3xl border border-white/5 p-6 min-h-[360px] relative font-mono">
        {/* Tab 1: Vibrational Resonance */}
        {activeTab === 'VIBRATIONAL' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-indigo-300 flex items-center gap-2">
                <Activity className="w-4 h-4" /> ANÁLISIS DE RESONANCIA VIBRATORIA
              </h4>
              <span className="text-xs text-white/40">Sintonización en {vibrationalHz}Hz</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/5 space-y-3">
                  <span className="text-[10px] text-white/40 uppercase block">Ajuste de Frecuencia Armónica</span>
                  <input 
                    type="range" min="396" max="963" value={vibrationalHz} 
                    onChange={(e) => setVibrationalHz(parseInt(e.target.value))}
                    className="w-full accent-indigo-500 h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-white/30">
                    <span>396 Hz</span>
                    <span>528 Hz</span>
                    <span>963 Hz</span>
                  </div>
                </div>
                <div className="bg-indigo-500/10 p-4 rounded-2xl border border-indigo-500/20">
                  <p className="text-[11px] text-indigo-200 leading-relaxed italic">
                    "La resonancia vibratoria traduce los bio-datos en ecos ancestrales, permitiendo una sintonización biológica con el historial profundo del linaje."
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {resonanceData.map((data, idx) => (
                  <div key={idx} className="bg-white/5 p-3 rounded-2xl border border-white/5 text-center">
                    <span className="text-[9px] text-white/40 block mb-1">{data.label}</span>
                    <span className="text-sm font-bold text-white block">{data.value}</span>
                    <span className="text-[9px] text-emerald-400 mt-1 block">{data.impact}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Ancestral Lineage */}
        {activeTab === 'LINEAGE' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-purple-300 flex items-center gap-2">
                <Share2 className="w-4 h-4" /> MAPEO DE LINAJE ANCESTRAL
              </h4>
              <span className="text-xs text-white/40">Relaciones Neo4j Activas</span>
            </div>

            <div className="relative h-64 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center overflow-hidden">
              {/* Fake Graph Visualization */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,var(--tw-gradient-from)_0%,transparent_100%)] from-purple-500" />
              <div className="relative z-10 flex flex-col items-center">
                <Network className="w-16 h-16 text-purple-500/50 animate-pulse" />
                <p className="mt-4 text-[10px] text-white/60 text-center max-w-xs">
                  Procesando grafos de conocimiento... Identificando nexos de trauma y sabiduría heredada en 8,240 nodos de memoria.
                </p>
              </div>
              
              {/* Floating Nodes */}
              {[...Array(6)].map((_, i) => (
                <div 
                  key={i}
                  className="absolute w-2 h-2 bg-purple-400 rounded-full animate-float opacity-40"
                  style={{ 
                    top: `${Math.random() * 80 + 10}%`, 
                    left: `${Math.random() * 80 + 10}%`,
                    animationDelay: `${i * 0.5}s`
                  }}
                />
              ))}
            </div>

            <div className="flex gap-4">
              <div className="flex-1 bg-white/5 p-3 rounded-2xl border border-white/5 text-[10px] text-white/60">
                <strong className="text-purple-400 block mb-1">Cifrado Homomórfico</strong>
                Consultas genealógicas sin revelar el contenido real a la capa de base de datos.
              </div>
              <div className="flex-1 bg-white/5 p-3 rounded-2xl border border-white/5 text-[10px] text-white/60">
                <strong className="text-purple-400 block mb-1">Soberanía de Datos</strong>
                El usuario posee la llave privada RSA para descifrar las ramas del grafo localmente.
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Logic Engine */}
        {activeTab === 'LOGIC' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
                <Brain className="w-4 h-4" /> MOTOR DE LÓGICA CONVERGENTE
              </h4>
              <span className="text-xs text-white/40">Coherencia: {logicCoherence}%</span>
            </div>

            <div className="space-y-4">
              <div className="bg-white/5 p-4 rounded-3xl border border-white/5 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1 space-y-1">
                    <span className="text-[10px] text-white/40 uppercase">Filtrado de Paradigmas</span>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500" style={{ width: '85%' }} />
                    </div>
                  </div>
                  <div className="flex-1 space-y-1">
                    <span className="text-[10px] text-white/40 uppercase">Alineación Científica</span>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500" style={{ width: '94%' }} />
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl">
                  <div className="flex items-start gap-3">
                    <Zap className="w-4 h-4 text-emerald-400 mt-0.5" />
                    <div className="text-[11px] text-emerald-100/80 leading-relaxed">
                      <strong>Análisis de Convergencia:</strong> Se ha detectado una disonancia entre el historial emocional (ancestral) y la realidad lógica actual. Aplicando filtro de frecuencia para separar el sesgo cognitivo del linaje.
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white/5 p-3 rounded-2xl border border-white/5 text-center">
                  <span className="text-[9px] text-white/40 block">Paradigma</span>
                  <span className="text-xs font-bold text-white">Disuelto</span>
                </div>
                <div className="bg-white/5 p-3 rounded-2xl border border-white/5 text-center">
                  <span className="text-[9px] text-white/40 block">Lógica</span>
                  <span className="text-xs font-bold text-white">Sincronizada</span>
                </div>
                <div className="bg-white/5 p-3 rounded-2xl border border-white/5 text-center">
                  <span className="text-[9px] text-white/40 block">Sabiduría</span>
                  <span className="text-xs font-bold text-white">Extraída</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Mirroring */}
        {activeTab === 'MIRRORING' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-indigo-300 flex items-center gap-2">
                <EyeOff className="w-4 h-4" /> INTERFAZ DE MIRRORING (ECOS)
              </h4>
              <span className="text-xs text-white/40">Visualización de Ecos de Pensamiento</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-3xl border border-white/10 h-48 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/10 to-transparent" />
                <Layers className="w-12 h-12 text-indigo-500/30 animate-pulse" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <span className="text-[9px] text-indigo-400 font-bold block">ECO ACTUAL</span>
                      <span className="text-[11px] text-white/80">Reflexión sobre el origen...</span>
                    </div>
                    <span className="text-[9px] text-white/30 italic">Efímero</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                  <p className="text-[10px] text-white/60 leading-relaxed">
                    La capa de Mirroring utiliza LLMs en entorno privado para convertir datos sensibles en marcos lógicos neutrales, permitiendo al usuario observar sus propios procesos sin identificarse con ellos.
                  </p>
                </div>
                <div className="bg-indigo-500/10 p-4 rounded-2xl border border-indigo-500/20 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <span className="text-[10px] text-white/80 font-bold uppercase">Capa de Espejo Activa</span>
                  </div>
                  <RefreshCw className="w-3.5 h-3.5 text-indigo-400 animate-spin-slow" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Privacy Audit */}
        {activeTab === 'PRIVACY' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
                <Lock className="w-4 h-4" /> AUDITORÍA DE PRIVACIDAD ÉTICA
              </h4>
              <span className="text-xs text-white/40">ZKP & Zero-Retention Status</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/5 p-5 rounded-3xl border border-white/5 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-white/40">ZKP (Zero-Knowledge Proof)</span>
                    <span className="text-emerald-400 font-bold">VERIFICADO</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-white/40">HSM Encriptación (AWS)</span>
                    <span className="text-emerald-400 font-bold">ACTIVO</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-white/40">No-Persistence Policy</span>
                    <span className="text-emerald-400 font-bold">GARANTIZADO</span>
                  </div>
                </div>
                <button 
                  onClick={handlePurge}
                  disabled={isPurging}
                  className={cn(
                    "w-full py-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2",
                    isPurging ? "bg-white/10 text-white/40" : "bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30"
                  )}
                >
                  <RefreshCw className={cn("w-4 h-4", isPurging && "animate-spin")} />
                  {isPurging ? 'PURGANDO MEMORIA...' : 'FORZAR PURGA DE SESIÓN'}
                </button>
              </div>

              <div className="bg-emerald-500/5 p-5 rounded-3xl border border-emerald-500/10 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400">
                  <ShieldCheck className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Protocolo de Privacidad del Yo</span>
                </div>
                <p className="text-[11px] text-emerald-100/70 leading-relaxed">
                  Bajo el protocolo AncestraOS, el usuario es el nodo de control soberano. No existe almacenamiento de historial, identidades persistentes ni trazabilidad de intenciones. Los datos solo existen mientras la conciencia los observa en el Mirror.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Telemetry Matrix Bar */}
      <div className="bg-white/5 p-4 rounded-2xl border border-white/5 grid grid-cols-2 md:grid-cols-5 gap-4">
        {Object.entries(telemetry).map(([key, value]) => (
          <div key={key} className="space-y-1">
            <span className="text-[8px] text-white/30 uppercase block font-mono truncate">{key.replace(/([A-Z])/g, ' $1')}</span>
            <span className="text-[10px] text-indigo-300 font-bold block font-mono truncate">{value}</span>
          </div>
        ))}
      </div>

      {/* Roadmap */}
      <div className="bg-indigo-500/5 p-4 rounded-2xl border border-indigo-500/10 space-y-3">
        <div className="flex items-center gap-2 text-indigo-300">
          <Compass className="w-4 h-4" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Roadmap - AncestraOS Desarrollo</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {[
            { step: '01', label: 'Mirroring Layer', active: true },
            { step: '02', label: 'Ingesta Efímera', active: true },
            { step: '03', label: 'Procesamiento Grafos', active: true },
            { step: '04', label: 'Filtro Frecuencia', active: false },
            { step: '05', label: 'No-Persistencia', active: false },
          ].map((item, idx) => (
            <div key={idx} className={cn(
              "flex-shrink-0 px-3 py-1.5 rounded-lg border text-[9px] font-bold flex items-center gap-2",
              item.active ? "bg-indigo-500/20 border-indigo-500/40 text-indigo-300" : "bg-white/5 border-white/10 text-white/20"
            )}>
              <span className="opacity-50">{item.step}</span>
              <span className="whitespace-nowrap uppercase tracking-tighter">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="absolute bottom-6 right-6 px-4 py-2 bg-emerald-600 text-white text-[10px] font-bold rounded-xl shadow-2xl flex items-center gap-2 animate-slideUp">
          <CheckCircle2 className="w-3.5 h-3.5" />
          {toastMessage}
        </div>
      )}
    </div>
  );
};
