import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Network, 
  Bot, 
  ShieldCheck, 
  MapPin, 
  Terminal, 
  RefreshCw, 
  CheckCircle2, 
  Search, 
  FileText, 
  Cpu, 
  Server, 
  Sliders, 
  Lock, 
  Sparkles, 
  Zap, 
  Activity, 
  Layers, 
  Flame, 
  ArrowRight,
  Database,
  Globe2
} from 'lucide-react';
import { cn } from '../lib/utils';
import { MirrorClearingEffect } from './MirrorClearingEffect';

interface AutonomousAgent {
  id: string;
  name: string;
  role: string;
  model: string;
  status: 'IDLE' | 'RESEARCHING' | 'EXECUTING' | 'MIRRORING';
  assignedTask: string;
  vectorDbHits: number;
}

interface GovTramite {
  id: string;
  name: string;
  entity: string;
  jurisdiction: string;
  status: 'SINCRONIZADO' | 'REVISIÓN_PENDIENTE' | 'PROCESANDO';
  lastSync: string;
  requirementsCount: number;
}

export const LuminaxOrchestratorNode: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'AGENTS' | 'MIRROR_PRIVACY' | 'LOCAL_NODE' | 'GOV_SYNC' | 'COMMAND_CONSOLE' | 'ROADMAP'>('AGENTS');

  // Mirror effect trigger
  const [triggerMirrorPurge, setTriggerMirrorPurge] = useState(false);
  const [privacyActingMirror, setPrivacyActingMirror] = useState(true);

  // Local Node Barranquilla State
  const [localNodeOnline, setLocalNodeOnline] = useState(true);
  const [gcpClusterStatus, setGcpClusterStatus] = useState<'CONNECTED' | 'AIR_GAPPED'>('CONNECTED');
  const [operatorLocation] = useState('Barranquilla, Atlántico (Nodo Soberano Caribe)');

  // Orchestration state
  const [orchestrating, setOrchestrating] = useState(false);
  const [orchestrationStep, setOrchestrationStep] = useState(0);

  // Agents
  const [agents, setAgents] = useState<AutonomousAgent[]>([
    { id: 'AG-1', name: 'Agente Investigador RAG', role: 'Auto-Investigación y recuperación de normativas', model: 'LangChain + Pinecone', status: 'IDLE', assignedTask: 'Indexación de decretos y requisitos gubernamentales 2026', vectorDbHits: 1420 },
    { id: 'AG-2', name: 'Agente Headless Browser', role: 'Navegación segura y extracción de formularios', model: 'FastAPI Microservice', status: 'IDLE', assignedTask: 'Sondeo de portales DIAN y Cámara de Comercio', vectorDbHits: 890 },
    { id: 'AG-3', name: 'Agente Auditor Ético', role: 'Filtro Acting as a Mirror & Descarte de datos', model: 'Python Zero-Knowledge Validator', status: 'IDLE', assignedTask: 'Validación de no-persistencia de datos sensibles', vectorDbHits: 320 },
    { id: 'AG-4', name: 'Agente Coordinador Redis', role: 'Sincronización asíncrona de agentes', model: 'Async Event Dispatcher', status: 'IDLE', assignedTask: 'Enrutamiento asíncrono hacia nodo en Barranquilla', vectorDbHits: 2150 }
  ]);

  // Government Procedures (Trámites)
  const [tramites, setTramites] = useState<GovTramite[]>([
    { id: 'TR-DIAN-01', name: 'Actualización Registro Único Tributario (RUT)', entity: 'DIAN Colombia', jurisdiction: 'Nacional', status: 'SINCRONIZADO', lastSync: 'Hoy 14:15 UTC-5', requirementsCount: 4 },
    { id: 'TR-CCB-02', name: 'Renovación Matrícula Mercantil & Representación', entity: 'Cámara de Comercio de Barranquilla', jurisdiction: 'Atlántico / Caribe', status: 'SINCRONIZADO', lastSync: 'Hoy 12:40 UTC-5', requirementsCount: 6 },
    { id: 'TR-ALC-03', name: 'Certificado de Uso de Suelo y Licencia de Operación', entity: 'Alcaldía de Barranquilla', jurisdiction: 'Distrital Barranquilla', status: 'PROCESANDO', lastSync: 'Hace 30 min', requirementsCount: 5 },
    { id: 'TR-SUP-04', name: 'Reporte Financiero y Ética Empresarial', entity: 'SuperSociedades', jurisdiction: 'Nacional', status: 'SINCRONIZADO', lastSync: 'Hoy 09:00 UTC-5', requirementsCount: 8 }
  ]);

  // Command Console Logs
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    '[00:00.010] [NODO_BARRANQUILLA] Inicializado gateway local en 127.0.0.1:8000 (Soberano Caribe).',
    '[00:00.045] [GCP_KUBERNETES] Conexión establecida con clúster K8s región Colombia (Pod orchestration activa).',
    '[00:00.080] [PINECONE] Espacio vectorial "tramites_gov_col" cargado con 4,500 vectores normativos.',
    '[00:00.110] [ACTING_AS_MIRROR] Filtro ético activo: Sesión volátil en Redis. 0 bytes persistidos en base de datos nube.',
    '[00:00.150] [LISTO] Interfaz de comando y control en espera de instrucciones del operador.'
  ]);
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [consoleLogs]);

  // Trigger Orchestration
  const handleStartOrchestration = () => {
    if (orchestrating) return;
    setOrchestrating(true);
    setOrchestrationStep(1);

    const now = () => new Date().toLocaleTimeString();

    // Step 1: Researching
    setAgents(prev => prev.map(a => a.id === 'AG-1' ? { ...a, status: 'RESEARCHING' } : a));
    setConsoleLogs(prev => [
      ...prev,
      `[${now()}] [DISPATCH] Iniciando sinfonía autónoma multi-agente...`,
      `[${now()}] [AGENTE_INVESTIGADOR] Consultando Pinecone Vector DB para requisitos actualizados de la Alcaldía de Barranquilla...`
    ]);

    setTimeout(() => {
      setOrchestrationStep(2);
      setAgents(prev => prev.map(a => 
        a.id === 'AG-1' ? { ...a, status: 'IDLE' } : 
        a.id === 'AG-2' ? { ...a, status: 'EXECUTING' } : a
      ));
      setConsoleLogs(prev => [
        ...prev,
        `[${now()}] [AGENTE_HEADLESS] Ejecutando navegación segura en portal de trámites vía FastAPI y Chromium headless.`,
        `[${now()}] [HEADLESS] Formulario parseado y completado en memoria local sin almacenamiento en disco.`
      ]);
    }, 1200);

    setTimeout(() => {
      setOrchestrationStep(3);
      setTriggerMirrorPurge(true);
      setAgents(prev => prev.map(a => 
        a.id === 'AG-2' ? { ...a, status: 'IDLE' } : 
        a.id === 'AG-3' ? { ...a, status: 'MIRRORING' } : a
      ));
      setConsoleLogs(prev => [
        ...prev,
        `[${now()}] [ACTING_AS_A_MIRROR] Verificación ética de privacidad ejecutada. Destruyendo buffers de datos del ciudadano.`,
        `[${now()}] [ZERO_TRACE] Los datos personales se descartan; únicamente el acuse de trámite se entrega al nodo en Barranquilla.`
      ]);
    }, 2400);

    setTimeout(() => {
      setOrchestrationStep(4);
      setOrchestrating(false);
      setTriggerMirrorPurge(false);
      setAgents(prev => prev.map(a => ({ ...a, status: 'IDLE' })));
      setConsoleLogs(prev => [
        ...prev,
        `[${now()}] [SINFONÍA_COMPLETADA] Trámite orquestado con éxito. Estado final devuelto al operador en Barranquilla.`,
        `[${now()}] [MEMORIA] Redis liberado. 0 intenciones almacenadas en servidores remotos.`
      ]);
    }, 3600);
  };

  // Instant Purge / Mirror Clean
  const handleInstantMirrorPurge = () => {
    setTriggerMirrorPurge(true);
    setConsoleLogs(prev => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] [PURGA_MANUAL] El operador en Barranquilla ha purgado manualmente todos los ecos en Redis.`
    ]);
    setTimeout(() => setTriggerMirrorPurge(false), 900);
  };

  return (
    <div id="luminax-orchestrator-node-root" className="relative p-6 md:p-8 rounded-3xl border border-cyan-500/20 bg-gradient-to-b from-[#070d18]/90 via-[#040810]/95 to-black text-white shadow-2xl backdrop-blur-2xl space-y-8 overflow-hidden">
      {/* Mirror Clearing Effect on Purge */}
      <MirrorClearingEffect 
        isTriggered={triggerMirrorPurge} 
        themeColor="cyan" 
        label="Filtro de Privacidad Ética: Saneamiento de Ecos Acting as a Mirror" 
      />

      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Header Banner */}
      <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 via-teal-500 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/20 shrink-0">
            <div className="w-full h-full bg-[#08121f] rounded-2xl flex items-center justify-center">
              <Network className="w-7 h-7 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white">
                Luminax Orchestrator Node
              </h2>
              <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 font-bold uppercase tracking-wider">
                MULTI-AGENT ORCHESTRATION • GCP KUBERNETES
              </span>
              <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 font-bold flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                NODO OPERADOR BARRANQUILLA
              </span>
            </div>
            <p className="text-xs md:text-sm text-white/60 mt-1 max-w-3xl">
              Sinfonía autónoma de gestión de trámites y procesos inteligentes en la nube con agentes en Python (LangChain/FastAPI), Pinecone Vector DB y filtro de privacidad Acting as a Mirror.
            </p>
          </div>
        </div>

        {/* Quick Action Trigger */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            id="btn-orchestrate-agents"
            onClick={handleStartOrchestration}
            disabled={orchestrating}
            className={cn(
              "w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all border shadow-lg cursor-pointer",
              orchestrating 
                ? "bg-cyan-500/20 border-cyan-500 text-cyan-300 animate-pulse cursor-not-allowed" 
                : "bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 border-cyan-400/50 text-white hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]"
            )}
          >
            {orchestrating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-cyan-300" />
                <span>ORQUESTANDO SINFONÍA ({orchestrationStep}/4)...</span>
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 text-cyan-300" />
                <span>EJECUTAR SINFONÍA AUTÓNOMA</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Module Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-white/5">
        {[
          { id: 'AGENTS', label: 'Orquestación Multi-Agente', icon: Bot, badge: 'LangChain + Pinecone' },
          { id: 'MIRROR_PRIVACY', label: 'Privacidad Acting as a Mirror', icon: ShieldCheck, badge: 'Zero Cloud Storage' },
          { id: 'LOCAL_NODE', label: 'Nodo Operador Barranquilla', icon: MapPin, badge: 'Soberano Caribe' },
          { id: 'GOV_SYNC', label: 'Trámites Gubernamentales', icon: FileText, badge: 'DIAN & CCB' },
          { id: 'COMMAND_CONSOLE', label: 'Consola de Comando & Control', icon: Terminal, badge: 'Live Redis' },
          { id: 'ROADMAP', label: 'Hoja de Ruta de 5 Fases', icon: Layers, badge: '2026-2030' },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              id={`tab-luminax-${tab.id.toLowerCase()}`}
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-mono transition-all duration-200 shrink-0 border cursor-pointer",
                isActive 
                  ? "bg-cyan-600/20 border-cyan-400 text-white font-bold shadow-[0_0_18px_rgba(6,182,212,0.2)]"
                  : "bg-white/[0.03] border-white/5 text-white/50 hover:text-white/90 hover:bg-white/[0.06]"
              )}
            >
              <Icon className={cn("w-4 h-4", isActive ? "text-cyan-400" : "text-white/40")} />
              <span>{tab.label}</span>
              <span className={cn(
                "text-[9px] px-1.5 py-0.5 rounded-md font-mono hidden md:inline-block",
                isActive ? "bg-cyan-500/30 text-cyan-200" : "bg-white/5 text-white/40"
              )}>
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: AGENT ORCHESTRATION */}
      {activeTab === 'AGENTS' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
                    Enjambre de Agentes Autónomos Descentralizados
                  </h3>
                  <p className="text-xs text-white/50">
                    Agentes especializados en Python con LangChain, FastAPI y Pinecone para auto-investigación de normativas y ejecución headless de trámites.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-bold">
                  COMUNICACIÓN ASÍNCRONA REDIS ACTIVA
                </span>
              </div>
            </div>

            {/* Agent Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {agents.map((ag) => (
                <div 
                  key={ag.id}
                  className={cn(
                    "p-4 rounded-xl border space-y-3 transition-all font-mono",
                    ag.status !== 'IDLE'
                      ? "bg-cyan-950/30 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.15)] ring-1 ring-cyan-400/30"
                      : "bg-black/40 border-white/10 hover:border-white/20"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold",
                        ag.status !== 'IDLE' ? "bg-cyan-500 text-black animate-pulse" : "bg-white/10 text-white/60"
                      )}>
                        {ag.id}
                      </div>
                      <span className="font-bold text-white text-xs">{ag.name}</span>
                    </div>

                    <span className={cn(
                      "text-[9px] px-2 py-0.5 rounded-full font-bold border",
                      ag.status === 'RESEARCHING' ? "bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse" :
                      ag.status === 'EXECUTING' ? "bg-blue-500/20 text-blue-300 border-blue-500/40 animate-pulse" :
                      ag.status === 'MIRRORING' ? "bg-purple-500/20 text-purple-300 border-purple-500/40 animate-pulse" :
                      "bg-white/5 text-white/40 border-white/10"
                    )}>
                      {ag.status}
                    </span>
                  </div>

                  <p className="text-[11px] text-white/60 leading-relaxed">
                    {ag.role}
                  </p>

                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5 text-[10px] text-white/50 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-white/40">Framework:</span>
                      <span className="text-cyan-300 font-bold">{ag.model}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/40">Pinecone Hits:</span>
                      <span className="text-white/80">{ag.vectorDbHits} Vectores</span>
                    </div>
                    <div className="flex justify-between truncate">
                      <span className="text-white/40">Tarea:</span>
                      <span className="text-white/70 truncate max-w-[200px]">{ag.assignedTask}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Orchestration Pipeline Visualizer */}
            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 space-y-3">
              <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider block">
                Flujo de la Sinfonía Autónoma Multi-Agente:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs font-mono">
                {[
                  { step: 'Paso 1', title: 'Auto-Investigación', desc: 'RAG en Pinecone con decretos vigentes' },
                  { step: 'Paso 2', title: 'Ejecución Headless', desc: 'Navegación segura y simulación de trámites' },
                  { step: 'Paso 3', title: 'Filtro Acting as a Mirror', desc: 'Validación ética y descarte de datos' },
                  { step: 'Paso 4', title: 'Sincronización Local', desc: 'Confirmación al operador en Barranquilla' }
                ].map((st, i) => (
                  <div 
                    key={i}
                    className={cn(
                      "p-3 rounded-lg border text-center transition-all",
                      orchestrationStep === i + 1
                        ? "bg-cyan-500/20 border-cyan-400 text-white shadow-md scale-[1.02]"
                        : "bg-black/30 border-white/5 text-white/40"
                    )}
                  >
                    <div className="text-[10px] text-cyan-400 font-bold">{st.step}</div>
                    <div className="text-xs font-bold text-white mt-0.5">{st.title}</div>
                    <div className="text-[9px] text-white/50 mt-1 leading-snug">{st.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 2: MIRROR PRIVACY */}
      {activeTab === 'MIRROR_PRIVACY' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
                    Filtro de Privacidad Ética Acting as a Mirror
                  </h3>
                  <p className="text-xs text-white/50">
                    Patrón de 'Nodos de Espejo': los datos personales no persisten en la nube más allá de la sesión de ejecución.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  id="btn-toggle-mirror-privacy"
                  onClick={() => setPrivacyActingMirror(!privacyActingMirror)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all border cursor-pointer",
                    privacyActingMirror
                      ? "bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                      : "bg-amber-500/20 border-amber-500 text-amber-300"
                  )}
                >
                  {privacyActingMirror ? "ACTING AS A MIRROR: ACTIVO" : "MODO DIRECTO (SIN ESPEJO)"}
                </button>

                <button
                  id="btn-purge-mirror-cache"
                  onClick={handleInstantMirrorPurge}
                  className="px-3 py-2 rounded-xl bg-red-950/40 hover:bg-red-900/60 border border-red-700/50 text-red-200 text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Flame className="w-3.5 h-3.5 text-red-400" />
                  <span>PURGA DE ECOS</span>
                </button>
              </div>
            </div>

            {/* Concept Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2">
                <div className="text-cyan-300 font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>1. Reflejo Efímero</span>
                </div>
                <p className="text-white/60 text-[11px] leading-relaxed">
                  Los trámites son procesados en memoria volátil de Redis mediante un token efímero de sesión. Al completarse la respuesta, la llave es destruida.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2">
                <div className="text-emerald-300 font-bold flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-400" />
                  <span>2. Cero Almacenamiento en Nube</span>
                </div>
                <p className="text-white/60 text-[11px] leading-relaxed">
                  Supabase (PostgreSQL) solo registra auditorías de metadatos no identificables; ningún documento de identidad o número de cédula se almacena en GCP.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-2">
                <div className="text-purple-300 font-bold flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-purple-400" />
                  <span>3. Soberanía del Operador</span>
                </div>
                <p className="text-white/60 text-[11px] leading-relaxed">
                  El control criptográfico reside en el nodo local en Barranquilla. Las solicitudes a portales gubernamentales son canalizadas sin huella persistente.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 3: LOCAL NODE BARRANQUILLA */}
      {activeTab === 'LOCAL_NODE' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
                    Nodo Operador Local Soberano en Barranquilla
                  </h3>
                  <p className="text-xs text-white/50">
                    Centro de comando local que actúa como ancla de custodia para los datos soberanos y la orquestación hacia clústeres en la nube.
                  </p>
                </div>
              </div>

              <span className="font-mono text-xs px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                NODO ACTIVO: BARRANQUILLA (ATL)
              </span>
            </div>

            {/* Node Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1">
                <span className="text-[10px] text-white/40">Ubicación Geográfica:</span>
                <div className="text-white font-bold">{operatorLocation}</div>
                <div className="text-[10px] text-cyan-400 pt-1">Coordenadas: 10.9685° N, 74.7813° W</div>
              </div>

              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1">
                <span className="text-[10px] text-white/40">Enlace GCP Kubernetes:</span>
                <div className="text-emerald-400 font-bold">Túnel Cifrado WireGuard</div>
                <div className="text-[10px] text-white/50 pt-1">Latencia nodo local: 18.4 ms</div>
              </div>

              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1">
                <span className="text-[10px] text-white/40">Módulo de Autenticación:</span>
                <div className="text-purple-300 font-bold">NextAuth.js OAuth 2.0</div>
                <div className="text-[10px] text-white/50 pt-1">Sesiones criptográficas sin estado</div>
              </div>

              <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1">
                <span className="text-[10px] text-white/40">Bases de Datos Híbridas:</span>
                <div className="text-cyan-300 font-bold">Pinecone + Supabase</div>
                <div className="text-[10px] text-white/50 pt-1">Vector Search + PostgreSQL</div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 4: GOV SYNC */}
      {activeTab === 'GOV_SYNC' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
                    Sincronización Automatizada de Requisitos Gubernamentales
                  </h3>
                  <p className="text-xs text-white/50">
                    Supervisión y actualización en tiempo real de normativas de la DIAN, Cámara de Comercio de Barranquilla y Alcaldía.
                  </p>
                </div>
              </div>

              <span className="font-mono text-xs px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-bold">
                HEADLESS BROWSING ACTIVO
              </span>
            </div>

            {/* Trámites Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 text-[10px]">
                    <th className="py-2.5 px-3">TRÁMITE / PROCESO</th>
                    <th className="py-2.5 px-3">ENTIDAD REGULADORA</th>
                    <th className="py-2.5 px-3">JURISDICCIÓN</th>
                    <th className="py-2.5 px-3">REQUISITOS INDEXADOS</th>
                    <th className="py-2.5 px-3">ÚLTIMA SINCRONIZACIÓN</th>
                    <th className="py-2.5 px-3 text-right">ESTADO</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {tramites.map((tr) => (
                    <tr key={tr.id} className="hover:bg-white/[0.02] text-white/80">
                      <td className="py-3 px-3 font-bold text-white flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{tr.name}</span>
                      </td>
                      <td className="py-3 px-3 text-white/60">{tr.entity}</td>
                      <td className="py-3 px-3 text-white/50">{tr.jurisdiction}</td>
                      <td className="py-3 px-3 font-bold text-cyan-300">{tr.requirementsCount} Requisitos</td>
                      <td className="py-3 px-3 text-white/40 text-[10px]">{tr.lastSync}</td>
                      <td className="py-3 px-3 text-right">
                        <span className={cn(
                          "px-2 py-0.5 rounded text-[10px] font-bold border",
                          tr.status === 'SINCRONIZADO' ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30" : "bg-amber-500/10 text-amber-300 border-amber-500/30"
                        )}>
                          {tr.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 5: COMMAND CONSOLE */}
      {activeTab === 'COMMAND_CONSOLE' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-white/80">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>Consola de Comando y Control (Operador Barranquilla & Redis Bus):</span>
              </div>
              <span className="text-[10px] font-mono text-white/40">
                BUFFER ACTIVO ({consoleLogs.length} LÍNEAS)
              </span>
            </div>

            <div 
              ref={logContainerRef}
              className="p-4 rounded-xl bg-black/80 border border-white/10 font-mono text-[11px] h-64 overflow-y-auto space-y-1.5 scrollbar-thin scrollbar-thumb-white/10 text-cyan-300/80"
            >
              {consoleLogs.map((log, i) => (
                <div key={i} className="leading-relaxed">
                  {log}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 6: ROADMAP 5 PHASES */}
      {activeTab === 'ROADMAP' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-mono uppercase tracking-wide">
                    Hoja de Ruta de 5 Fases de Implementación
                  </h3>
                  <p className="text-xs text-white/50">
                    Secuencia técnica para el despliegue del nodo operador y la orquestación autónoma de trámites.
                  </p>
                </div>
              </div>

              <span className="font-mono text-xs px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-bold">
                ESTADO: FASE 3 EN PROGRESO
              </span>
            </div>

            <div className="space-y-4">
              {[
                { 
                  phase: 'Fase 1', 
                  title: 'Nodo Operador Local en Barranquilla', 
                  desc: 'Configuración del nodo operador local en infraestructura soberana en Barranquilla.',
                  status: 'COMPLETADO', 
                  color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' 
                },
                { 
                  phase: 'Fase 2', 
                  title: 'Motor de Agentes Autónomos en Kubernetes', 
                  desc: 'Despliegue del motor de agentes autónomos Luminax en Kubernetes (GCP región Colombia).',
                  status: 'COMPLETADO', 
                  color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' 
                },
                { 
                  phase: 'Fase 3', 
                  title: 'Capa de Extracción con Privacidad Ética', 
                  desc: 'Implementación de la capa de extracción de datos con validación ética de privacidad (Acting as a Mirror).',
                  status: 'ACTIVO', 
                  color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' 
                },
                { 
                  phase: 'Fase 4', 
                  title: 'Conexión a Portales de Trámites Headless', 
                  desc: 'Conexión de los agentes a los portales de trámites mediante headless browsing seguro (DIAN, CCB, Alcaldía).',
                  status: 'EN DESPLIEGUE', 
                  color: 'text-blue-400 border-blue-500/30 bg-blue-500/10' 
                },
                { 
                  phase: 'Fase 5', 
                  title: 'Dashboard de Control y Supervisión en Barranquilla', 
                  desc: 'Establecimiento del dashboard de control para supervisión y gestión de flujos de trabajo.',
                  status: 'EN OPERACIÓN', 
                  color: 'text-purple-400 border-purple-500/30 bg-purple-500/10' 
                }
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-black/40 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1 max-w-3xl">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-cyan-400">{item.phase}:</span>
                      <h4 className="font-mono text-xs font-bold text-white">{item.title}</h4>
                    </div>
                    <p className="text-[11px] text-white/60 leading-relaxed font-mono">
                      {item.desc}
                    </p>
                  </div>
                  <span className={cn("font-mono text-[10px] px-3 py-1 rounded-full font-bold border shrink-0 text-center", item.color)}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
