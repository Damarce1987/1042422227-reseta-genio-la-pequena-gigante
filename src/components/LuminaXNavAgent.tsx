import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Compass, 
  Cpu, 
  Database, 
  Sliders, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Sparkles, 
  Layers, 
  Search, 
  FileText, 
  Network, 
  ShieldAlert, 
  Workflow, 
  Lock, 
  GitBranch, 
  Split, 
  EyeOff, 
  CheckCheck, 
  Server, 
  Boxes, 
  RefreshCw, 
  Radio, 
  Zap, 
  Scale, 
  Terminal,
  Navigation,
  Key,
  FolderKanban,
  BarChart3,
  Trash2,
  SlidersHorizontal,
  Bot
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaXNavAgent = () => {
  const [activeTab, setActiveTab] = useState<'AI_NAVIGATION' | 'FREQUENCY_FILTER' | 'ETHICAL_MIRROR' | 'API_ORCHESTRATOR' | 'PREDICTIVE_STATUS'>('AI_NAVIGATION');
  
  // 1. AI Assisted Navigation Interface state
  const [navPrompt, setNavPrompt] = useState<string>('Desplegar microservicio de enrutamiento cuántico en Cloud Run con cuota Spanner');
  const [navActions, setNavActions] = useState<Array<{ id: string; targetService: string; intent: string; confidence: number; actionType: string }>>([
    { id: 'NAV-101', targetService: 'GCP Cloud Run / Ecosistema Luminax', intent: 'Orquestar clúster de inferencia con memoria volátil', confidence: 99.6, actionType: 'Ejecución Automática' },
    { id: 'NAV-102', targetService: 'Cloud Spanner Multi-Region', intent: 'Sincronizar tablas distribuidas sin bloqueo de sesión', confidence: 98.9, actionType: 'Planificación Transaccional' },
    { id: 'NAV-103', targetService: 'Vertex AI / Model Router', intent: 'Alinear agentes mediadores con filtro de frecuencia 96Hz', confidence: 99.2, actionType: 'Ajuste de Parámetros' }
  ]);
  const [isNavigating, setIsNavigating] = useState<boolean>(false);

  // 2. Real-Time Data Frequency Filter
  const [userFrequencyHz, setUserFrequencyHz] = useState<number>(92);
  const [filteredSignalPurity, setFilteredSignalPurity] = useState<number>(99.7);
  const [activeStreamFilters, setActiveStreamFilters] = useState<number>(14);

  // 3. Ethical Privacy Mirror (Zero Intention Persistence)
  const [ephemeralThoughts, setEphemeralThoughts] = useState<Array<{ id: string; resultSummary: string; timestamp: string; memoryState: string }>>([
    { id: 'ECHO-801', resultSummary: 'Ruta de optimización de tensores en Cloud Run calculada', timestamp: '14:25:12', memoryState: 'Memoria Volátil (Sin Rastro)' },
    { id: 'ECHO-802', resultSummary: 'Balanceo de carga en Spanner confirmado con latencia < 2ms', timestamp: '14:26:40', memoryState: 'Memoria Volátil (Sin Rastro)' },
    { id: 'ECHO-803', resultSummary: 'Token IAM efímero purgado tras handshake de microservicio', timestamp: '14:28:05', memoryState: 'Memoria Volátil (Sin Rastro)' }
  ]);
  const [isPurgingMemory, setIsPurgingMemory] = useState<boolean>(false);

  // 4. Intelligent API Orchestration
  const [orchestratedApis, setOrchestratedApis] = useState<Array<{ name: string; endpoint: string; protocol: string; status: string; latency: string }>>([
    { name: 'Lumina-Quantum-Nexus API', endpoint: 'https://api.luminax.internal/v1/quantum-flux', protocol: 'gRPC / HTTP/2', status: 'Activo (Orquestado)', latency: '1.8 ms' },
    { name: 'BioLLM-Anti-Hallucination Service', endpoint: 'https://biollm.internal/v1/rag-cot', protocol: 'REST / JSON Schema', status: 'Activo (Orquestado)', latency: '3.4 ms' },
    { name: 'LuminaX-VeriTrust QKD Ledger', endpoint: 'https://veritrust.internal/v2/qkd-anchor', protocol: 'Post-Quantum TLS', status: 'Activo (Orquestado)', latency: '2.1 ms' }
  ]);
  const [isSyncingApis, setIsSyncingApis] = useState<boolean>(false);

  // 5. Consolidated Status & Predictive Project Analysis
  const [overallHealthScore, setOverallHealthScore] = useState<number>(99.8);
  const [predictiveAnomaliesPrevented, setPredictiveAnomaliesPrevented] = useState<number>(312);
  const [isAnalyzingPredictive, setIsAnalyzingPredictive] = useState<boolean>(false);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const handleExecuteNavPrompt = () => {
    setIsNavigating(true);
    showToast('🧭 LuminaX Nav-Agent: Interpretando intención y enrutando consola GCP vía Vertex AI...');
    setTimeout(() => {
      setIsNavigating(false);
      showToast('🚀 Acción de navegación ejecutada con éxito en Cloud Run.');
    }, 1200);
  };

  const handlePurgeEchoes = () => {
    setIsPurgingMemory(true);
    setEphemeralThoughts([]);
    showToast('🪞 Privacidad del Yo: Memoria volátil de sesión purgada. 0 intenciones almacenadas.');
    setTimeout(() => setIsPurgingMemory(false), 900);
  };

  const handleOrchestrateApis = () => {
    setIsSyncingApis(true);
    showToast('⚡ Re-orquestando APIs del ecosistema Luminax con Cloud Spanner...');
    setTimeout(() => {
      setIsSyncingApis(false);
      showToast('✅ APIs sincronizadas con consistencia global ACID en Cloud Spanner.');
    }, 1100);
  };

  const handleRunPredictiveAudit = () => {
    setIsAnalyzingPredictive(true);
    showToast('📊 Computando análisis predictivo de proyectos y telemetría de rendimiento...');
    setTimeout(() => {
      setIsAnalyzingPredictive(false);
      setPredictiveAnomaliesPrevented(prev => prev + 12);
      showToast('✨ Análisis consolidado: 12 potenciales cuellos de botella mitigados preventivamente.');
    }, 1200);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-cyan-950/40 via-black/85 to-black/95 border border-cyan-500/30 shadow-[0_20px_60px_rgba(6,182,212,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-cyan-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-800 flex items-center justify-center shadow-lg shrink-0 border border-white/20">
            <Compass className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30">
                LUMINAX NAV-AGENT
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                INTELLIGENT COPILOT • GCP VERTEX AI & CLOUD SPANNER
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              LuminaX Nav-Agent
            </h3>
            <p className="text-xs text-white/60">El copiloto inteligente para la gestión y orquestación de proyectos en el ecosistema Luminax.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">SALUD DE ORQUESTACIÓN</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-cyan-400 font-mono">{overallHealthScore}%</span>
              <span className="text-xs font-semibold text-emerald-400">Óptimo</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-cyan-500/20 text-cyan-300 border-cyan-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <Bot className="w-4 h-4 text-cyan-400" />
            <span>AI COPILOT ONLINE</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend UI', value: 'Next.js 14 + Tailwind + shadcn' },
          { icon: Cpu, label: 'Backend Microservices', value: 'Node.js + NestJS + Cloud Run' },
          { icon: Database, label: 'Global Storage', value: 'Cloud Spanner Multi-Region' },
          { icon: Key, label: 'Enterprise Auth', value: 'Firebase Auth + IAM Scopes' },
          { icon: Server, label: 'IaC Deployment', value: 'GCP + Terraform CI/CD' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-cyan-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            Consola de Navegación y Orquestación del Copiloto
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['AI_NAVIGATION', 'FREQUENCY_FILTER', 'ETHICAL_MIRROR', 'API_ORCHESTRATOR', 'PREDICTIVE_STATUS'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-cyan-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'AI_NAVIGATION' ? '🧭 Navegación Asistida IA' : 
                 tab === 'FREQUENCY_FILTER' ? '🎛️ Filtro de Frecuencia' : 
                 tab === 'ETHICAL_MIRROR' ? '🪞 Privacidad Mirror' : 
                 tab === 'API_ORCHESTRATOR' ? '⚡ Orquestador APIs' : '📊 Estado Predictivo'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Interfaz de navegación asistida por IA para consola de proyectos */}
        {activeTab === 'AI_NAVIGATION' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Interfaz de Navegación Asistida por IA para Consola de Proyectos</div>
                <div className="text-[10px] text-white/50">Capa abstracta mediadora sobre GCP que interpreta lenguaje natural y orquesta servicios.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                VERTEX AI ORCHESTRATOR
              </span>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3">
              <div className="text-xs text-white/70">Comando / Intención de Gestión de Proyecto:</div>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={navPrompt}
                  onChange={(e) => setNavPrompt(e.target.value)}
                  className="flex-1 px-3 py-2 bg-black/60 border border-white/10 rounded-lg text-xs text-white placeholder-white/40 focus:outline-none focus:border-cyan-400 font-mono"
                  placeholder="Escribe una instrucción para el copiloto..."
                />
                <button
                  onClick={handleExecuteNavPrompt}
                  disabled={isNavigating || !navPrompt}
                  className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 shrink-0"
                >
                  <Navigation className={cn("w-4 h-4 text-black", isNavigating && "animate-spin")} />
                  {isNavigating ? "EJECUTANDO..." : "ENRUTAR ACCIÓN"}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-bold text-white/60">Planes de Navegación y Acciones Orquestadas:</div>
              {navActions.map((act) => (
                <div key={act.id} className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-cyan-400" />
                      <span>{act.targetService}</span>
                      <span className="text-[10px] text-cyan-300 font-mono">({act.id})</span>
                    </div>
                    <div className="text-[10px] text-white/60 mt-0.5">{act.intent}</div>
                  </div>
                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Confianza {act.confidence}%
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      {act.actionType}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Filtro de frecuencia de datos en tiempo real bajo control del usuario */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Filtro de Frecuencia de Datos en Tiempo Real (Control de Usuario)</div>
                <div className="text-[10px] text-white/50">Ajuste selectivo de pasa-banda para purificar flujos de telemetría y eventos de proyectos.</div>
              </div>
              <span className="text-[10px] text-teal-400 font-bold bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                USER CONTROL: {userFrequencyHz} Hz
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Frecuencia Seleccionada</div>
                <div className="text-xl font-bold text-cyan-400 font-mono flex items-center justify-between">
                  <span>{userFrequencyHz} Hz</span>
                  <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="text-[9px] text-white/40">Calibrado bajo soberanía de usuario</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Pureza de la Señal</div>
                <div className="text-xl font-bold text-emerald-400 font-mono">{filteredSignalPurity}%</div>
                <div className="text-[9px] text-white/40">Ruido e interferencias mitigadas</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Filtros de Flujo Activos</div>
                <div className="text-xl font-bold text-teal-300 font-mono">{activeStreamFilters} Canales</div>
                <div className="text-[9px] text-white/40">Procesamiento en middleware NestJS</div>
              </div>
            </div>

            <div className="p-4 bg-cyan-950/20 rounded-xl border border-cyan-500/20 text-xs space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-cyan-200 font-bold flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  Calibrador Soberano de Frecuencia de Telemetría
                </span>
                <span className="text-[10px] text-cyan-300 font-mono font-bold">{userFrequencyHz} Hz CORTE</span>
              </div>
              <input 
                type="range"
                min="40"
                max="140"
                value={userFrequencyHz}
                onChange={e => setUserFrequencyHz(parseInt(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-white/40">
                <span>40 Hz (Filtrado Ultrarrígido / Solo Señales Críticas)</span>
                <span>140 Hz (Flujo Completo de Telemetría y Ecos)</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Arquitectura de privacidad ética Mirror con procesamiento de ecos sin persistencia de intenciones */}
        {activeTab === 'ETHICAL_MIRROR' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Arquitectura de Privacidad Ética Mirror (Ecos de Pensamiento)</div>
                <div className="text-[10px] text-white/50">Memoria volátil de sesión sin persistencia de intenciones personales ni historial de usuario.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                PRIVACIDAD DEL YO: GARANTIZADA
              </span>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <EyeOff className="w-4 h-4 text-cyan-400" />
                  Ecos de Pensamiento Efímeros en Sesión Activa
                </div>
                <button
                  onClick={handlePurgeEchoes}
                  disabled={isPurgingMemory || ephemeralThoughts.length === 0}
                  className="px-3 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 rounded-lg text-[10px] font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 transition-all"
                >
                  <Trash2 className="w-3 h-3 text-red-400" />
                  PURGAR MEMORIA VOLÁTIL
                </button>
              </div>

              {ephemeralThoughts.length > 0 ? (
                <div className="space-y-2">
                  {ephemeralThoughts.map((echo) => (
                    <div key={echo.id} className="p-3 bg-black/40 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <div className="font-bold text-white flex items-center gap-2">
                          <span className="text-cyan-400">{echo.id}</span>
                          <span className="text-cyan-100">{echo.resultSummary}</span>
                        </div>
                        <div className="text-[10px] text-white/40">Timestamp: {echo.timestamp}</div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 self-start sm:self-auto">
                        {echo.memoryState}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-xs text-white/50 bg-black/30 rounded-lg border border-dashed border-white/10">
                  ✨ Memoria de sesión completamente limpia. Cero persistencia de datos personales.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 4: Orquestación inteligente de APIs de proyectos existentes */}
        {activeTab === 'API_ORCHESTRATOR' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Orquestación Inteligente de APIs de Proyectos del Ecosistema</div>
                <div className="text-[10px] text-white/50">Mapeo unificado e interoperabilidad en tiempo real sobre Cloud Spanner.</div>
              </div>
              <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                CLOUD SPANNER ACID READY
              </span>
            </div>

            <div className="space-y-2">
              {orchestratedApis.map((api, idx) => (
                <div key={idx} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-3">
                    <Zap className="w-4 h-4 text-cyan-400 shrink-0" />
                    <div>
                      <div className="font-bold text-white flex items-center gap-2">
                        <span>{api.name}</span>
                        <span className="text-[10px] text-teal-300 font-mono">({api.protocol})</span>
                      </div>
                      <div className="text-[10px] text-white/40">Endpoint: <code className="text-cyan-300">{api.endpoint}</code> • Latencia: <strong className="text-emerald-400">{api.latency}</strong></div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start sm:self-auto">
                    {api.status}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={handleOrchestrateApis}
              disabled={isSyncingApis}
              className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <RefreshCw className={cn("w-4 h-4 text-black", isSyncingApis && "animate-spin")} />
              {isSyncingApis ? "RE-SINCRONIZANDO CONEXIONES SPANNER..." : "SINCRONIZAR Y ORQUESTRAR APIS EN CLOUD SPANNER"}
            </button>
          </div>
        )}

        {/* Tab 5: Panel de estado consolidado con análisis predictivo de proyectos */}
        {activeTab === 'PREDICTIVE_STATUS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Panel de Estado Consolidado y Análisis Predictivo de Proyectos</div>
                <div className="text-[10px] text-white/50">Detección anticipada de fallas, cuellos de botella y proyección de recursos GCP.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                PREDICTIVE ANALYTICS ONLINE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Índice de Resiliencia Predictiva</div>
                <div className="text-xl font-bold text-cyan-400 font-mono">{overallHealthScore}%</div>
                <div className="text-[9px] text-white/40">Sin desviaciones críticas</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Anomalías Prevenidas Preventivamente</div>
                <div className="text-xl font-bold text-emerald-400 font-mono">{predictiveAnomaliesPrevented}</div>
                <div className="text-[9px] text-white/40">Detección temprana en Vertex AI</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Consistencia Transaccional</div>
                <div className="text-lg font-bold text-teal-300 font-mono">100% Global ACID</div>
                <div className="text-[9px] text-white/40">Multi-región Cloud Spanner</div>
              </div>
            </div>

            <button
              onClick={handleRunPredictiveAudit}
              disabled={isAnalyzingPredictive}
              className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Sparkles className={cn("w-4 h-4 text-black", isAnalyzingPredictive && "animate-spin")} />
              {isAnalyzingPredictive ? "CALCULANDO MODELO PREDICTIVO..." : "EJECUTAR ANÁLISIS PREDICTIVO CONSOLIDADO"}
            </button>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-cyan-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-cyan-400" />
          Roadmap Estratégico - LuminaX Nav-Agent
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">1. Entorno Terraform</span>
            Infraestructura como código en GCP.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">2. Agente Vertex AI</span>
            Modelos de lenguaje y navegación asistida.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">3. Abstracción de Datos</span>
            Filtro de frecuencia y desacoplamiento.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">4. UI & Latencia</span>
            Hooks de estado optimizados en Next.js.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">5. Privacidad Ética</span>
            Auditoría de cumplimiento y Privacidad del Yo.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-cyan-950/90 border border-cyan-500/40 rounded-xl text-cyan-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
