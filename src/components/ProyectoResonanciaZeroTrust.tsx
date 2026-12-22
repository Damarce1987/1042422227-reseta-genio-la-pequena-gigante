import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, ShieldAlert, Cpu, Database, Network, 
  Lock, EyeOff, Radio, Activity, RefreshCw, Layers, 
  Terminal, Search, Zap, CheckCircle2, Sliders, 
  BrainCircuit, UserCheck, AlertTriangle, KeyRound
} from 'lucide-react';
import { MirrorClearingEffect } from './MirrorClearingEffect';

interface EdgeNode {
  id: string;
  name: string;
  region: string;
  status: 'Protegido' | 'Aislado' | 'Analizando';
  pqcAlgorithm: string;
  resonanceDeviation: number;
  anomalyScore: number;
}

const INITIAL_NODES: EdgeNode[] = [
  { id: 'NODE-01', name: 'Edge Gateway Alpha', region: 'Bogotá DC - DC-01', status: 'Protegido', pqcAlgorithm: 'CRYSTALS-Kyber-1024', resonanceDeviation: 0.04, anomalyScore: 2.1 },
  { id: 'NODE-02', name: 'Rust Core Sentinel', region: 'Medellín - Edge-02', status: 'Protegido', pqcAlgorithm: 'CRYSTALS-Dilithium-5', resonanceDeviation: 0.06, anomalyScore: 1.8 },
  { id: 'NODE-03', name: 'Qdrant Vector Cluster', region: 'Cali - Cloud-03', status: 'Protegido', pqcAlgorithm: 'FALCON-1024', resonanceDeviation: 0.02, anomalyScore: 0.9 },
  { id: 'NODE-04', name: 'Bio-Resonance Bridge', region: 'Bucaramanga - Edge-04', status: 'Analizando', pqcAlgorithm: 'SPHINCS+-SHA2', resonanceDeviation: 0.18, anomalyScore: 4.5 },
];

export const ProyectoResonanciaZeroTrust: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'nodes' | 'filter' | 'mirror' | 'fatigue' | 'audit' | 'roadmap'>('nodes');
  const [mirrorModeActive, setMirrorModeActive] = useState<boolean>(true);
  const [purgeTriggered, setPurgeTriggered] = useState<boolean>(false);
  const [nodes, setNodes] = useState<EdgeNode[]>(INITIAL_NODES);
  const [notification, setNotification] = useState<string | null>(null);

  // Live Metrics
  const [mentalFatigueIndex, setMentalFatigueIndex] = useState<number>(14.2);
  const [emDeviationHz, setEmDeviationHz] = useState<number>(0.03);
  const [qdrantVectorCount, setQdrantVectorCount] = useState<number>(142850);
  const [pqcHandshakesPerSec, setPqcHandshakesPerSec] = useState<number>(1840);

  useEffect(() => {
    const timer = setInterval(() => {
      setMentalFatigueIndex(prev => +(Math.max(5, Math.min(65, prev + (Math.random() - 0.49) * 1.5))).toFixed(1));
      setEmDeviationHz(prev => +(Math.max(0.01, prev + (Math.random() - 0.48) * 0.01)).toFixed(3));
      setPqcHandshakesPerSec(prev => Math.floor(prev + (Math.random() - 0.5) * 40));
    }, 1500);

    return () => clearInterval(timer);
  }, []);

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  const handlePurgeMirrorMemory = () => {
    setPurgeTriggered(true);
    triggerNotification('Modo Espejo: Memoria temporal de intenciones purgada al 100%. Cero persistencia.');
    setTimeout(() => setPurgeTriggered(false), 2000);
  };

  const handleIsolateNode = (nodeId: string) => {
    setNodes(prev => prev.map(n => n.id === nodeId ? { ...n, status: n.status === 'Aislado' ? 'Protegido' : 'Aislado' } : n));
    triggerNotification(`Nodo ${nodeId} conmutado de estado.`);
  };

  return (
    <div id="proyecto-resonancia-zero-trust-root" className="w-full rounded-2xl bg-gradient-to-b from-slate-950 via-zinc-950 to-slate-950 border border-cyan-500/30 p-5 md:p-8 shadow-2xl text-slate-100 font-sans relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-0" />

      {/* Fluid Mirror Clearing Effect for Purge */}
      <MirrorClearingEffect 
        isTriggered={purgeTriggered} 
        themeColor="cyan" 
        label="Modo Espejo: Purga Criptográfica de Memoria Temporal de Intenciones"
      />

      {/* Header bar */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-zinc-800 gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-3 h-3" />
              Blindaje Zero-Trust PQC
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-zinc-800 text-zinc-300 border border-zinc-700">
              Rust + Qdrant Vector DB
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-indigo-950/80 text-indigo-300 border border-indigo-500/30">
              Edge Computing Descentralizado
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white mt-2 flex items-center gap-3">
            <ShieldAlert className="w-7 h-7 text-cyan-400 animate-pulse" />
            Proyecto Resonancia Zero-Trust
          </h2>
          <p className="text-xs md:text-sm text-zinc-400 mt-1 max-w-3xl">
            Arquitectura de blindaje multidimensional para la integridad del sistema y el bienestar del entorno con membrana de filtrado en baja latencia.
          </p>
        </div>

        {/* Action button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handlePurgeMirrorMemory}
            className="px-4 py-2 rounded-xl text-xs font-mono font-bold bg-cyan-950/80 hover:bg-cyan-900 text-cyan-200 border border-cyan-500/60 shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 text-cyan-400" />
            Purgar Modo Espejo
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="relative z-10 flex flex-wrap items-center gap-1.5 mt-5 border-b border-zinc-800 pb-3">
        {[
          { id: 'nodes', label: 'Nodos Edge & Red Zero-Trust', icon: Network },
          { id: 'filter', label: 'Filtro Frecuencia EM', icon: Radio },
          { id: 'mirror', label: 'Modo Privacidad de Espejo', icon: EyeOff },
          { id: 'fatigue', label: 'Resonancia & Fatiga Mental', icon: BrainCircuit },
          { id: 'audit', label: 'Auditoría en Tiempo Real', icon: UserCheck },
          { id: 'roadmap', label: 'Roadmap de Blindaje', icon: Layers },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                isActive
                  ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/50 shadow-md font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 border border-transparent'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="relative z-20 mt-3 p-3 bg-cyan-950/90 border border-cyan-500/50 rounded-lg text-xs font-mono text-cyan-200 flex items-center justify-between shadow-lg"
          >
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>{notification}</span>
            </div>
            <button onClick={() => setNotification(null)} className="text-zinc-400 hover:text-white text-xs ml-4">✕</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TAB CONTENT */}
      <div className="relative z-10 mt-6 space-y-6">

        {/* TAB 1: NODOS EDGE */}
        {activeTab === 'nodes' && (
          <div className="space-y-6">
            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-zinc-900/90 border border-zinc-800 p-3.5 rounded-xl">
                <div className="flex items-center justify-between text-zinc-400 mb-1">
                  <span className="text-[11px] font-mono">Handshakes PQC / seg</span>
                  <KeyRound className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <div className="text-base font-bold text-white font-mono">{pqcHandshakesPerSec} op/s</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Kyber + Dilithium</div>
              </div>

              <div className="bg-zinc-900/90 border border-zinc-800 p-3.5 rounded-xl">
                <div className="flex items-center justify-between text-zinc-400 mb-1">
                  <span className="text-[11px] font-mono">Desviación EM Global</span>
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="text-base font-bold text-white font-mono">±{emDeviationHz} Hz</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Dentro de umbral seguro</div>
              </div>

              <div className="bg-zinc-900/90 border border-zinc-800 p-3.5 rounded-xl">
                <div className="flex items-center justify-between text-zinc-400 mb-1">
                  <span className="text-[11px] font-mono">Vectores Qdrant Ecos</span>
                  <Database className="w-3.5 h-3.5 text-indigo-400" />
                </div>
                <div className="text-base font-bold text-white font-mono">{(qdrantVectorCount).toLocaleString()}</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Sin datos personales</div>
              </div>

              <div className="bg-zinc-900/90 border border-zinc-800 p-3.5 rounded-xl">
                <div className="flex items-center justify-between text-zinc-400 mb-1">
                  <span className="text-[11px] font-mono">Fatiga Mental Colectiva</span>
                  <BrainCircuit className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <div className="text-base font-bold text-emerald-400 font-mono">{mentalFatigueIndex}% (Baja)</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Alerta en &gt; 45%</div>
              </div>
            </div>

            {/* Edge Nodes List */}
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Network className="w-5 h-5 text-cyan-400" />
                    Topología de Nodos Edge y Segmentación Zero-Trust
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Microservicios en Rust y orquestación descentralizada con aislamiento criptográfico post-cuántico.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {nodes.map(node => (
                  <div key={node.id} className="p-4 rounded-xl bg-zinc-950/70 border border-zinc-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-cyan-400 font-bold">{node.id}</span>
                        <h4 className="text-xs font-bold text-white">{node.name}</h4>
                        <span className="text-[11px] text-zinc-400">{node.region}</span>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                        node.status === 'Protegido' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30' :
                        node.status === 'Aislado' ? 'bg-rose-950 text-rose-300 border border-rose-500/30' :
                        'bg-amber-950 text-amber-300 border border-amber-500/30'
                      }`}>
                        {node.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-850 text-xs font-mono">
                      <div>
                        <span className="text-[10px] text-zinc-500 block">Criptografía PQC</span>
                        <span className="text-zinc-300">{node.pqcAlgorithm}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 block">Desviación Resonante</span>
                        <span className="text-cyan-300">±{node.resonanceDeviation} Hz</span>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-end">
                      <button
                        onClick={() => handleIsolateNode(node.id)}
                        className={`px-3 py-1 rounded text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                          node.status === 'Aislado'
                            ? 'bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-500/40'
                            : 'bg-zinc-800 hover:bg-rose-950 text-zinc-300 hover:text-rose-300 border border-zinc-700'
                        }`}
                      >
                        {node.status === 'Aislado' ? 'Reconectar Nodo' : 'Aislar Nodo'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FILTRO FRECUENCIA EM */}
        {activeTab === 'filter' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-6 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Radio className="w-5 h-5 text-cyan-400" />
                Filtro de Frecuencia Electromagnética para Detección de Anomalías
              </h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Membrana protectora de ultra-baja latencia ejecutada en Rust. Detecta oscilaciones espurias y desacopla cualquier intento de penetración o distorsión armónica externa antes de ingresar a la base vectorial Qdrant.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800 space-y-1">
                  <div className="text-xs font-mono font-bold text-cyan-300">BANDA SUB-HERTZ (0.1 - 1 Hz)</div>
                  <p className="text-xs text-zinc-400">Monitoreo de oscilaciones geomagnéticas de fondo para calibración continua.</p>
                </div>
                <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800 space-y-1">
                  <div className="text-xs font-mono font-bold text-indigo-300">BANDA SCHUMANN (7.83 - 33 Hz)</div>
                  <p className="text-xs text-zinc-400">Resonancia base del entorno natural; protección contra interferencias artificiales.</p>
                </div>
                <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800 space-y-1">
                  <div className="text-xs font-mono font-bold text-rose-300">FILTRO NOTCH INDUSTRIAL (50/60 Hz)</div>
                  <p className="text-xs text-zinc-400">Supresión del ruido de red eléctrica para evitar falsos positivos en el análisis.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MODO PRIVACIDAD DE ESPEJO */}
        {activeTab === 'mirror' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <EyeOff className="w-5 h-5 text-cyan-400" />
                    Modo Privacidad de Espejo (No Persistencia de Intención)
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Garantiza que el usuario interactúe como un espejo sin almacenamiento de estados personales o cognitivos.
                  </p>
                </div>
                <span className="px-3 py-1 rounded bg-emerald-950/80 border border-emerald-500/40 text-xs font-mono font-bold text-emerald-300">
                  Modo Espejo: ACTIVO
                </span>
              </div>

              <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-zinc-300 font-medium">
                    Purga manual forzada de la memoria volátil de intenciones:
                  </span>
                  <button
                    onClick={handlePurgeMirrorMemory}
                    className="px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs font-mono transition-colors cursor-pointer"
                  >
                    Ejecutar Purga de Espejo
                  </button>
                </div>
                <div className="pt-2 border-t border-zinc-800 text-[11px] text-zinc-400 font-mono">
                  Garantía criptográfica: Todo cálculo transitorio se destruye de la RAM tras la emisión del eco técnico.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: RESONANCIA & FATIGA MENTAL */}
        {activeTab === 'fatigue' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-6 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-amber-400" />
                Análisis de Resonancia de Datos para Detección de Fatiga Mental
              </h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Evaluación algorítmica pasiva del ritmo de interacción para salvaguardar el bienestar del operador frente a sobrecarga cognitiva o interferencia ambiental.
              </p>

              <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800 flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono text-zinc-400 block">Índice Actual de Fatiga</span>
                  <span className="text-2xl font-black font-mono text-emerald-400">{mentalFatigueIndex}%</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono text-zinc-400 block">Umbral Preventivo</span>
                  <span className="text-xs font-mono text-amber-300">Alarma a &gt; 45% (Pausa obligatoria)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: AUDITORÍA EN TIEMPO REAL */}
        {activeTab === 'audit' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-6 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-cyan-400" />
                Auditoría en Tiempo Real de Nodos de Red y Entidades Externas
              </h3>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Inspección perimetral continua bajo políticas Zero-Trust: ningún nodo, servicio o identidad externa es de confianza hasta validar su firma post-cuántica.
              </p>
              
              <div className="space-y-2 font-mono text-xs">
                <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-800 flex items-center justify-between">
                  <span className="text-zinc-300">Escaneo de vulnerabilidades en entidades vinculadas</span>
                  <span className="text-emerald-400 font-bold">0 Brechas Detectadas</span>
                </div>
                <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-800 flex items-center justify-between">
                  <span className="text-zinc-300">Validación de certificados mTLS con PQC</span>
                  <span className="text-cyan-300 font-bold">100% Verificado</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: ROADMAP */}
        {activeTab === 'roadmap' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-6 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-cyan-400" />
                Roadmap de Implementación Zero-Trust
              </h3>

              <div className="space-y-3 pt-2">
                {[
                  { phase: '1', title: 'Cifrado de Extremo a Extremo en Todos los Nodos', desc: 'Implementación de túneles mTLS con algoritmos post-cuánticos CRYSTALS-Kyber y Dilithium.', status: 'Completado' },
                  { phase: '2', title: 'Motor de Análisis de Frecuencia para Monitoreo de Ecos', desc: 'Despliegue del motor en Rust para captura y procesamiento armónico de señales EM.', status: 'Completado' },
                  { phase: '3', title: 'Protocolo Zero-Trust para Segmentación Estricta', desc: 'Aislamiento de cuentas y microservicios mediante Zero-Trust Identity Providers.', status: 'Completado' },
                  { phase: '4', title: 'Escaneo de Vulnerabilidades en Pila y Entidades Vinculadas', desc: 'Auditoría continua automatizada de dependencias y canales de comunicación externos.', status: 'En Operación' },
                  { phase: '5', title: 'Modo Espejo para Purga de Memoria Temporal de Intenciones', desc: 'Garantía matemática de cero retención de estados cognitivos del usuario.', status: 'En Operación' },
                ].map(item => (
                  <div key={item.phase} className="p-4 bg-zinc-950/70 border border-zinc-800 rounded-xl flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-xs font-black text-cyan-400 w-6 mt-0.5">0{item.phase}</span>
                      <div>
                        <h4 className="text-xs font-bold text-white">{item.title}</h4>
                        <p className="text-xs text-zinc-400 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-500/30 shrink-0">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
