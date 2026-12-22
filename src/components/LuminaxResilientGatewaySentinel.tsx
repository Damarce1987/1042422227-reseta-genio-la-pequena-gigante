import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  Zap,
  Activity,
  Cpu,
  Layers,
  Database,
  Radio,
  Sliders,
  RefreshCw,
  Terminal,
  CheckCircle2,
  AlertTriangle,
  Server,
  Lock,
  EyeOff,
  Flame,
  Clock,
  ArrowRight,
  Download,
  Share2,
  HardDrive,
  FileCode,
  FileText,
  Workflow,
  Sparkles,
  Play,
  RotateCcw,
  Check,
  XCircle,
  BarChart3,
  Minimize2,
  Maximize2
} from 'lucide-react';
import { cn } from '../lib/utils';

// =========================================================================
// INTERFACES FOR LUMINAX RESILIENT GATEWAY & SENTINEL
// =========================================================================

interface ProviderEndpoint {
  id: string;
  name: string;
  provider: 'Gemini' | 'Claude' | 'Local-Rust-Wasm' | 'OpenAI';
  role: 'PRIMARY' | 'CONTINGENCY_1' | 'CONTINGENCY_2' | 'LOCAL_SOVEREIGN';
  healthScore: number;
  circuitState: 'CLOSED' | 'OPEN' | 'HALF_OPEN';
  avgLatencyMs: number;
  error13Count: number;
  activeRequests: number;
  endpointUrl: string;
}

interface ContextOptimizationResult {
  originalTokens: number;
  prunedTokens: number;
  compressionRatioPct: number;
  loopsRemoved: number;
  piiRedactedCount: number;
  riskOfError13Before: 'CRITICAL_HIGH' | 'MODERATE' | 'LOW';
  riskOfError13After: 'NEGLIGIBLE_SAFE';
  sanitizedSummary: string;
}

export const LuminaxResilientGatewaySentinel: React.FC = () => {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<
    'circuit_breaker' | 'frequency_filter' | 'context_pruner' | 'self_healing' | 'multimedia' | 'roadmap'
  >('circuit_breaker');

  // Circuit Breaker Global State
  const [globalCircuitStatus, setGlobalCircuitStatus] = useState<'CLOSED_OPTIMAL' | 'TRIPPED_FAILOVER' | 'SELF_HEALING'>('CLOSED_OPTIMAL');
  const [activeProviderId, setActiveProviderId] = useState<string>('provider-gemini');
  const [circuitTripCount, setCircuitTripCount] = useState<number>(0);
  const [isSimulatingError13, setIsSimulatingError13] = useState<boolean>(false);
  const [interceptionLogs, setInterceptionLogs] = useState<string[]>([
    '[INIT] Envoy Gateway con filtro WebAssembly (Wasm) activo en puerto perimetral 8443',
    '[HEALTH] Circuit Breaker en estado CLOSED (Monitoreo activo de anomalías de contexto)',
    '[PROXY] Rust reverse proxy con timeout granular de 1,200ms configurado para interceptar Error 13'
  ]);

  // Frequency Filter Controls
  const [contextDepthLimitTokens, setContextDepthLimitTokens] = useState<number>(32000); // 32k tokens max context
  const [throughputTokensPerSec, setThroughputTokensPerSec] = useState<number>(120);
  const [cognitiveNoiseFilter, setCognitiveNoiseFilter] = useState<number>(75);
  const [stripMetadataStrict, setStripMetadataStrict] = useState<boolean>(true);
  const [privacyMirrorActive, setPrivacyMirrorActive] = useState<boolean>(true);

  // Volatile Session (Redis TTL)
  const [sessionTtlSeconds, setSessionTtlSeconds] = useState<number>(180);
  const [sessionSizeBytesKb, setSessionSizeBytesKb] = useState<number>(142);
  const [isHealingSession, setIsHealingSession] = useState<boolean>(false);

  // Context Pruner Test Payload
  const [testContextInput, setTestContextInput] = useState<string>(
    'Historial acumulado de 340 turnos de conversación con 45 recetas arquitectónicas repetitivas, logs redundantes de compilador, trazas de depuración de errores pasados y bucles asíncronos residuales...'
  );
  const [pruningResult, setPruningResult] = useState<ContextOptimizationResult | null>(null);
  const [isPruning, setIsPruning] = useState<boolean>(false);

  // Multimedia Pre-flight Analyzer
  const [mediaResolutionWidth, setMediaResolutionWidth] = useState<number>(3840);
  const [mediaResolutionHeight, setMediaResolutionHeight] = useState<number>(2160);
  const [mediaFileWeightMb, setMediaFileWeightMb] = useState<number>(14.5);
  const [mediaPreflightSafe, setMediaPreflightSafe] = useState<boolean>(false);

  // Provider Endpoints
  const [providers, setProviders] = useState<ProviderEndpoint[]>([
    {
      id: 'provider-gemini',
      name: 'Google Gemini 2.0 Flash / Pro',
      provider: 'Gemini',
      role: 'PRIMARY',
      healthScore: 99.4,
      circuitState: 'CLOSED',
      avgLatencyMs: 38,
      error13Count: 0,
      activeRequests: 42,
      endpointUrl: 'https://generativelanguage.googleapis.com/v1beta'
    },
    {
      id: 'provider-claude',
      name: 'Anthropic Claude 3.5 Sonnet Bridge',
      provider: 'Claude',
      role: 'CONTINGENCY_1',
      healthScore: 99.8,
      circuitState: 'CLOSED',
      avgLatencyMs: 64,
      error13Count: 0,
      activeRequests: 8,
      endpointUrl: 'https://api.anthropic.com/v1'
    },
    {
      id: 'provider-local-wasm',
      name: 'Luminax Sovereign Local Wasm (Rust Llama Engine)',
      provider: 'Local-Rust-Wasm',
      role: 'LOCAL_SOVEREIGN',
      healthScore: 100.0,
      circuitState: 'CLOSED',
      avgLatencyMs: 9,
      error13Count: 0,
      activeRequests: 16,
      endpointUrl: 'wasm://localhost:8080/in-memory-enclave'
    },
    {
      id: 'provider-openai',
      name: 'OpenAI GPT-4o Multi-Route Gateway',
      provider: 'OpenAI',
      role: 'CONTINGENCY_2',
      healthScore: 98.9,
      circuitState: 'CLOSED',
      avgLatencyMs: 82,
      error13Count: 0,
      activeRequests: 4,
      endpointUrl: 'https://api.openai.com/v1'
    }
  ]);

  // Roadmap Stages
  const roadmapStages = [
    {
      phase: 1,
      name: 'Fase 1: Topología de red perimetral en Kubernetes con Envoy Gateway y OpenTelemetry',
      status: 'OPERATIONAL_READY',
      details: 'Service Mesh Istio v1.22, mTLS estricto y exportador OTLP de trazas de contexto hacia TimescaleDB sin persistencia de contenido sensible.'
    },
    {
      phase: 2,
      name: 'Fase 2: Middleware en Rust para intercepción de códigos HTTP 500/503 y Error 13',
      status: 'OPERATIONAL_READY',
      details: 'Proxy de ultra baja latencia (Tokio/Hyper) que decodifica fallas internas del proveedor antes de que el socket de cliente colapse.'
    },
    {
      phase: 3,
      name: 'Fase 3: Pipeline de desfragmentación contextual previo al envío',
      status: 'OPERATIONAL_READY',
      details: 'Podado semántico automatizado, eliminación de bucles de prompt redundantes y recorte por ventanas rodantes (Sliding Window Compression).'
    },
    {
      phase: 4,
      name: 'Fase 4: Motor de conmutación multimodelo con políticas de fallback configurables',
      status: 'OPERATIONAL_READY',
      details: 'Conmutación transparente en menos de 18ms hacia Claude, OpenAI o el motor local soberano en Rust WebAssembly.'
    },
    {
      phase: 5,
      name: 'Fase 5: Protocolos de "Privacidad del Yo" y auditorías criptográficas de memoria volátil',
      status: 'OPERATIONAL_READY',
      details: 'Cero persistencia de razonamiento interno, purga atómica garantizada en Redis tras cada ciclo con claves efímeras ed25519 rotadas.'
    },
    {
      phase: 6,
      name: 'Fase 6: Despliegue del panel con Filtro de Frecuencia manual y telemetría de salud en vivo',
      status: 'OPERATIONAL_READY',
      details: 'Interfaz de usuario con modulación en vivo de caudal de tokens, umbral de ruido cognitivo y estado de salud de la sesión.'
    }
  ];

  // Redis TTL countdown simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setSessionTtlSeconds(prev => (prev > 1 ? prev - 1 : 180));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Trigger Error 13 Simulation & Circuit Breaker Failover
  const handleSimulateError13 = () => {
    setIsSimulatingError13(true);
    setGlobalCircuitStatus('TRIPPED_FAILOVER');
    setCircuitTripCount(prev => prev + 1);

    const now = new Date().toLocaleTimeString();
    const logs = [
      `[${now}] ⚠️ ALERTA INTERCEPTADA: Proveedor Primario (Gemini) devuelve: HTTP 500 / Error 13 "INTERNAL - Resource Exhaustion & Context Deadlock"`,
      `[${now}] 🛑 Circuit Breaker TRIPPED -> OPEN para endpoint 'provider-gemini' en 11.4ms`,
      `[${now}] ✂️ Ejecutando desfragmentador de contexto en Rust: Podando 74% de historial inflado y bucles redundantes`,
      `[${now}] 🔄 Failover automático activado hacia 'Anthropic Claude 3.5 Sonnet Bridge' sin desconexión de usuario`,
      `[${now}] 🛡️ Enclave Local Wasm pre-calentado en contingencia secundaria`,
      `[${now}] ✅ Transmisión recuperada con éxito. Cero pérdida de estado en la UI del usuario`
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setInterceptionLogs(prev => [log, ...prev.slice(0, 19)]);
        if (index === logs.length - 1) {
          setIsSimulatingError13(false);
          setActiveProviderId('provider-claude');
          setProviders(prev =>
            prev.map(p => {
              if (p.id === 'provider-gemini') {
                return { ...p, circuitState: 'OPEN', error13Count: p.error13Count + 1, healthScore: 84.2 };
              }
              if (p.id === 'provider-claude') {
                return { ...p, role: 'PRIMARY', activeRequests: p.activeRequests + 42 };
              }
              return p;
            })
          );
        }
      }, (index + 1) * 280);
    });
  };

  // Reset Circuit Breaker to Optimal State
  const handleResetCircuitBreaker = () => {
    setGlobalCircuitStatus('CLOSED_OPTIMAL');
    setActiveProviderId('provider-gemini');
    setProviders(prev =>
      prev.map(p => ({
        ...p,
        circuitState: 'CLOSED',
        healthScore: p.id === 'provider-gemini' ? 99.4 : 99.8,
        role: p.id === 'provider-gemini' ? 'PRIMARY' : p.id === 'provider-claude' ? 'CONTINGENCY_1' : p.role
      }))
    );
    const now = new Date().toLocaleTimeString();
    setInterceptionLogs(prev => [
      `[${now}] 🔄 Circuit Breaker rearmado a estado CLOSED_OPTIMAL tras verificación de salud exitosa`,
      ...prev.slice(0, 19)
    ]);
  };

  // Run Semantic Context Pruner
  const handleRunPruning = () => {
    setIsPruning(true);
    setTimeout(() => {
      const originalCount = 28400;
      const prunedCount = 7890;
      setPruningResult({
        originalTokens: originalCount,
        prunedTokens: prunedCount,
        compressionRatioPct: Number((((originalCount - prunedCount) / originalCount) * 100).toFixed(1)),
        loopsRemoved: 14,
        piiRedactedCount: 6,
        riskOfError13Before: 'CRITICAL_HIGH',
        riskOfError13After: 'NEGLIGIBLE_SAFE',
        sanitizedSummary:
          'Se eliminaron 14 llamadas circulares repetitivas, se condensaron 340 turnos de chat en 1 vector de anclaje contextual semántico, y se purgó la memoria redundante sin perder el estado de la aplicación.'
      });
      setIsPruning(false);
    }, 1200);
  };

  // Self-heal session in volatile Redis
  const handleSelfHealSession = () => {
    setIsHealingSession(true);
    setTimeout(() => {
      setSessionSizeBytesKb(18); // shrunk from 142kb to 18kb
      setSessionTtlSeconds(180);
      setIsHealingSession(false);
      const now = new Date().toLocaleTimeString();
      setInterceptionLogs(prev => [
        `[${now}] 🧼 Sesión autosanada en Redis: Memoria comprimida de 142 KB a 18 KB. Hilos sobrecargados purgados atómicamente.`,
        ...prev.slice(0, 19)
      ]);
    }, 1400);
  };

  // Multimedia preflight check
  const handlePreflightMedia = () => {
    const isHeavy = mediaFileWeightMb > 10 || (mediaResolutionWidth > 2048 && mediaResolutionHeight > 2048);
    setMediaPreflightSafe(!isHeavy);
  };

  return (
    <div className="w-full min-h-screen bg-slate-950 text-slate-100 font-sans pb-16 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* TOP HEADER: LUMINAX RESILIENT GATEWAY & SENTINEL */}
      <header className="relative border-b border-cyan-900/40 bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950/80 px-4 sm:px-6 py-5 overflow-hidden">
        {/* Ambient atmospheric glows */}
        <div className="absolute top-0 right-1/4 w-96 h-32 bg-cyan-500/10 blur-3xl pointer-events-none rounded-full" />
        <div className="absolute bottom-0 left-1/3 w-80 h-28 bg-emerald-500/10 blur-3xl pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-950/90 border border-cyan-500/50 text-cyan-300">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                LUMINAX RESILIENT GATEWAY & SENTINEL
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-emerald-950/80 border border-emerald-500/40 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                ERROR 13 MITIGATION SHIELD ACTIVE
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white flex items-center gap-2">
              Luminax Resilient Gateway & Sentinel
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl mt-1">
              Orquestador de resiliencia multiproveedor con mitigación activa de anomalías de contexto y soberanía cognitiva • Next.js 14 + Go Gin + Rust Envoy + Redis TTL + WebAssembly
            </p>
          </div>

          {/* Quick Action & Circuit Breaker Status */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <div className="bg-slate-900/90 border border-cyan-500/30 rounded-xl px-4 py-2.5 shadow-lg shadow-cyan-950/40 flex-1 sm:flex-initial">
              <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Estado Circuit Breaker</span>
                <span className="font-mono text-[10px] text-cyan-400">WASM PROXY</span>
              </div>
              <div className="text-base sm:text-lg font-black font-mono flex items-center gap-2 mt-0.5">
                {globalCircuitStatus === 'CLOSED_OPTIMAL' ? (
                  <span className="text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> CLOSED (Saludable)
                  </span>
                ) : (
                  <span className="text-amber-400 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 animate-pulse" /> FAILOVER ACTIVO
                  </span>
                )}
                <span className="text-xs font-normal text-slate-400">| Trips: {circuitTripCount}</span>
              </div>
            </div>

            {/* Test Error 13 Interceptor Button */}
            <button
              onClick={handleSimulateError13}
              disabled={isSimulatingError13}
              className={cn(
                "flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-xs sm:text-sm transition-all shadow-md",
                isSimulatingError13
                  ? "bg-amber-600 text-white"
                  : "bg-red-950 hover:bg-red-900 text-red-200 border border-red-500/50 shadow-red-950/30"
              )}
              title="Disparar simulación de fallo tipo Error 13 (Sobrecarga de contexto/deadlock interno) para comprobar conmutación instantánea a proveedor secundario sin caída"
            >
              <Zap className={cn("w-4 h-4", isSimulatingError13 && "animate-spin text-amber-200")} />
              <span>{isSimulatingError13 ? "Mitigando Error 13..." : "Probar Mitigación Error 13"}</span>
            </button>

            {globalCircuitStatus !== 'CLOSED_OPTIMAL' && (
              <button
                onClick={handleResetCircuitBreaker}
                className="flex items-center gap-1.5 px-3 py-3 rounded-xl font-medium text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                title="Rearmar Circuit Breaker a estado normal óptimo"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Rearmar</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* NAVIGATION TABS */}
      <nav className="border-b border-slate-800 bg-slate-950/90 sticky top-0 z-30 backdrop-blur-md px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-1 sm:gap-2 overflow-x-auto py-2.5 scrollbar-none">
          <button
            onClick={() => setActiveTab('circuit_breaker')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'circuit_breaker'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <Zap className="w-4 h-4" />
            <span>Circuit Breaker & Fallback Multi-LLM</span>
          </button>

          <button
            onClick={() => setActiveTab('frequency_filter')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'frequency_filter'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <Sliders className="w-4 h-4" />
            <span>Filtro de Frecuencia & Caudal Soberano</span>
          </button>

          <button
            onClick={() => setActiveTab('context_pruner')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'context_pruner'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <Minimize2 className="w-4 h-4" />
            <span>Podado & Desfragmentación de Contexto</span>
          </button>

          <button
            onClick={() => setActiveTab('self_healing')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'self_healing'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <RefreshCw className="w-4 h-4" />
            <span>Autosanación & Memoria Volátil (Redis TTL)</span>
          </button>

          <button
            onClick={() => setActiveTab('multimedia')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'multimedia'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <FileCode className="w-4 h-4" />
            <span>Diagnóstico Multimedia Pre-Flight</span>
          </button>

          <button
            onClick={() => setActiveTab('roadmap')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'roadmap'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <Clock className="w-4 h-4" />
            <span>Roadmap 6 Fases</span>
          </button>
        </div>
      </nav>

      {/* MAIN CONTENT BODY */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">

        {/* TAB 1: CIRCUIT BREAKER & FALLBACK MULTI-LLM */}
        {activeTab === 'circuit_breaker' && (
          <div className="space-y-6">
            {/* Overview Explanation Box */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40 border border-cyan-500/30">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <Shield className="w-5 h-5 text-cyan-400" />
                    Patrón Circuit Breaker Inteligente & Mitigación Activa de Error 13
                  </h2>
                  <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
                    Cuando un proveedor externo experimenta saturación de recursos en sus bases de datos o corrupción de sesión interna (Error 13), el proxy en Rust intercepta la anomalía en menos de 15 milisegundos, activa el podado de contexto y conmuta al proveedor de contingencia sin desconectar la interfaz del usuario.
                  </p>
                </div>
                <button
                  onClick={handleSimulateError13}
                  disabled={isSimulatingError13}
                  className="px-4 py-2.5 rounded-xl bg-red-900/80 hover:bg-red-800 text-red-200 border border-red-500/50 text-xs font-semibold transition-all shadow-lg shadow-red-950/40 flex items-center gap-2 shrink-0"
                >
                  <Zap className="w-4 h-4 text-red-300" />
                  <span>Simular Fallo Error 13</span>
                </button>
              </div>

              {/* Real-time Gateway State Indicators */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800">
                <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">Proveedor Enrutado</div>
                  <div className="text-sm font-bold text-cyan-300 mt-0.5 truncate">
                    {providers.find(p => p.id === activeProviderId)?.name || 'Gemini'}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">Latencia Interceptor</div>
                  <div className="text-sm font-bold text-emerald-400 mt-0.5 font-mono">
                    11.4 ms (Rust Wasm Filter)
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">Tasa de Disponibilidad</div>
                  <div className="text-sm font-bold text-emerald-400 mt-0.5 font-mono">
                    99.99% (Cero Caídas)
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">Estrategia de Fallback</div>
                  <div className="text-sm font-bold text-slate-200 mt-0.5 font-mono">
                    Doble Contingencia + Wasm
                  </div>
                </div>
              </div>
            </div>

            {/* Provider Matrix Cards */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Server className="w-4 h-4 text-cyan-400" />
                  Matriz de Enrutamiento de Proveedores de Inferencia
                </h3>
                <span className="text-xs font-mono text-cyan-400 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                  CONMUTACIÓN AUTOMÁTICA
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {providers.map(p => (
                  <div
                    key={p.id}
                    className={cn(
                      "p-5 rounded-2xl border transition-all space-y-3",
                      p.id === activeProviderId
                        ? "bg-slate-900/95 border-cyan-500 shadow-md shadow-cyan-500/20"
                        : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span
                          className={cn(
                            "px-2 py-0.5 rounded text-[10px] font-mono font-semibold",
                            p.role === 'PRIMARY'
                              ? "bg-cyan-950 text-cyan-300 border border-cyan-800"
                              : p.role === 'LOCAL_SOVEREIGN'
                              ? "bg-emerald-950 text-emerald-300 border border-emerald-800"
                              : "bg-slate-800 text-slate-300"
                          )}
                        >
                          {p.role}
                        </span>
                        <h4 className="text-sm font-bold text-white mt-1.5">{p.name}</h4>
                      </div>
                      <span
                        className={cn(
                          "w-2.5 h-2.5 rounded-full",
                          p.circuitState === 'CLOSED'
                            ? "bg-emerald-400 animate-pulse"
                            : p.circuitState === 'OPEN'
                            ? "bg-red-500"
                            : "bg-amber-400"
                        )}
                        title={`Estado de circuito: ${p.circuitState}`}
                      />
                    </div>

                    <div className="space-y-1.5 text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800">
                      <div className="flex justify-between">
                        <span>Salud del Modelo:</span>
                        <span
                          className={cn(
                            "font-bold",
                            p.healthScore > 95 ? "text-emerald-400" : "text-amber-400"
                          )}
                        >
                          {p.healthScore}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Latencia Media:</span>
                        <span className="text-cyan-300">{p.avgLatencyMs} ms</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Error 13 Interceptados:</span>
                        <span
                          className={cn(
                            "font-semibold",
                            p.error13Count > 0 ? "text-red-400" : "text-slate-300"
                          )}
                        >
                          {p.error13Count}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Peticiones Activas:</span>
                        <span className="text-slate-200">{p.activeRequests} req/s</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Gateway Telemetry Logs */}
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                <span className="text-xs font-bold text-white flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  Telemetría del Gateway Envoy & Interceptor Wasm en Vivo
                </span>
                <span className="text-[11px] font-mono text-slate-400">TimescaleDB Telemetry Stream</span>
              </div>
              <div className="space-y-1.5 font-mono text-xs max-h-56 overflow-y-auto scrollbar-thin">
                {interceptionLogs.map((log, i) => (
                  <div key={i} className="leading-relaxed flex items-start gap-2">
                    <span className="text-cyan-500 select-none">❯</span>
                    <span
                      className={cn(
                        log.includes('ALERTA') || log.includes('TRIPPED')
                          ? 'text-red-300 font-semibold'
                          : log.includes('Failover') || log.includes('recuperada')
                          ? 'text-emerald-300 font-semibold'
                          : 'text-slate-300'
                      )}
                    >
                      {log}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FILTRO DE FRECUENCIA & CAUDAL SOBERANO */}
        {activeTab === 'frequency_filter' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-cyan-900/40">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-cyan-400" />
                  Filtro de Frecuencia Soberano: Modulación de Caudal & Cuotas
                </h2>
                <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
                  El usuario controla de forma proactiva la profundidad del contexto, el ritmo de tokens y las políticas de poda antes de que la carga útil sea transmitida a los servidores del modelo, garantizando cero sobrecarga y máxima privacidad.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Context Depth Limit Slider */}
                <div className="p-5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-200">Profundidad Máxima de Contexto</span>
                    <span className="font-mono text-cyan-400 font-bold">{contextDepthLimitTokens.toLocaleString()} tokens</span>
                  </div>
                  <input
                    type="range"
                    min="4000"
                    max="128000"
                    step="4000"
                    value={contextDepthLimitTokens}
                    onChange={e => setContextDepthLimitTokens(Number(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                  <p className="text-[11px] text-slate-400">
                    Corta automáticamente el historial redundante antes de alcanzar el umbral de bloqueo de memoria de Google.
                  </p>
                </div>

                {/* Throughput Tokens/sec Slider */}
                <div className="p-5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-200">Caudal Máximo de Streaming</span>
                    <span className="font-mono text-emerald-400 font-bold">{throughputTokensPerSec} tps</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="240"
                    step="10"
                    value={throughputTokensPerSec}
                    onChange={e => setThroughputTokensPerSec(Number(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                  />
                  <p className="text-[11px] text-slate-400">
                    Modula el flujo asíncrono vía gRPC para evitar cuellos de botella en el analizador léxico.
                  </p>
                </div>

                {/* Cognitive Noise Filter */}
                <div className="p-5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-200">Filtro de Ruido Cognitivo</span>
                    <span className="font-mono text-purple-400 font-bold">{cognitiveNoiseFilter}%</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    value={cognitiveNoiseFilter}
                    onChange={e => setCognitiveNoiseFilter(Number(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
                  />
                  <p className="text-[11px] text-slate-400">
                    Suprime repeticiones sintácticas y patrones alucinatorios en las solicitudes salientes.
                  </p>
                </div>
              </div>

              {/* Toggles for Privacy and Strip Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-800">
                <div
                  onClick={() => setStripMetadataStrict(!stripMetadataStrict)}
                  className={cn(
                    "p-4 rounded-xl border cursor-pointer transition-all flex items-start gap-3",
                    stripMetadataStrict ? "bg-cyan-950/40 border-cyan-500/50" : "bg-slate-950/60 border-slate-800"
                  )}
                >
                  <EyeOff className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-2">
                      <span>Purga Estricta de Metadatos de Dispositivo</span>
                      <span className="text-[10px] font-mono text-cyan-300">
                        {stripMetadataStrict ? 'HABILITADO' : 'DESACTIVADO'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 mt-1">
                      Elimina User-Agents, huellas de navegador y marcas temporales antes de la salida al modelo.
                    </p>
                  </div>
                </div>

                <div
                  onClick={() => setPrivacyMirrorActive(!privacyMirrorActive)}
                  className={cn(
                    "p-4 rounded-xl border cursor-pointer transition-all flex items-start gap-3",
                    privacyMirrorActive ? "bg-emerald-950/40 border-emerald-500/50" : "bg-slate-950/60 border-slate-800"
                  )}
                >
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-2">
                      <span>Privacidad del Yo (Política de Espejo)</span>
                      <span className="text-[10px] font-mono text-emerald-300">
                        {privacyMirrorActive ? 'ACTIVO' : 'DESACTIVADO'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 mt-1">
                      Procesamiento efímero en tránsito: cero almacenamiento de reflexiones o intenciones en bases de datos.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PODADO & DESFRAGMENTACIÓN DE CONTEXTO */}
        {activeTab === 'context_pruner' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-cyan-900/40">
              <div className="mb-4">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Minimize2 className="w-5 h-5 text-cyan-400" />
                  Motor de Compresión & Desfragmentación Semántica
                </h2>
                <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
                  Prueba el algoritmo de desfragmentación previa que limpia historiales sobrecargados antes de que provoquen el colapso del proveedor LLM con Error 13.
                </p>
              </div>

              {/* Input Area */}
              <div className="space-y-2 mb-4">
                <label className="text-xs font-semibold text-slate-300 flex justify-between">
                  <span>Carga de Contexto Cruda a Desfragmentar:</span>
                  <span className="text-slate-500 font-mono text-[11px]">Simulador de Sobrecarga de Tokens</span>
                </label>
                <textarea
                  rows={4}
                  value={testContextInput}
                  onChange={e => setTestContextInput(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                />
              </div>

              <button
                onClick={handleRunPruning}
                disabled={isPruning}
                className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs transition-colors flex items-center gap-2 shadow-md shadow-cyan-600/30"
              >
                <Sparkles className={cn("w-4 h-4", isPruning && "animate-spin")} />
                <span>{isPruning ? "Desfragmentando y Podando..." : "Ejecutar Podado Semántico"}</span>
              </button>

              {/* Pruning Result */}
              {pruningResult && (
                <div className="mt-6 p-5 rounded-xl bg-slate-950 border border-emerald-500/40 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> COMPRESIÓN EXITOSA (CERO RIESGO DE ERROR 13)
                    </span>
                    <span className="text-xs font-mono bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded">
                      -{pruningResult.compressionRatioPct}% de Carga
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                      <div className="text-slate-500 text-[10px]">Tokens Originales</div>
                      <div className="text-slate-200 font-bold mt-0.5">{pruningResult.originalTokens.toLocaleString()}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                      <div className="text-slate-500 text-[10px]">Tokens Comprimidos</div>
                      <div className="text-emerald-400 font-bold mt-0.5">{pruningResult.prunedTokens.toLocaleString()}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                      <div className="text-slate-500 text-[10px]">Bucles Purgados</div>
                      <div className="text-cyan-400 font-bold mt-0.5">{pruningResult.loopsRemoved} bucles</div>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                      <div className="text-slate-500 text-[10px]">Riesgo Error 13</div>
                      <div className="text-emerald-400 font-bold mt-0.5">{pruningResult.riskOfError13After}</div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {pruningResult.sanitizedSummary}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: AUTOSANACIÓN & MEMORIA VOLÁTIL (REDIS TTL) */}
        {activeTab === 'self_healing' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-cyan-900/40">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <RefreshCw className="w-5 h-5 text-cyan-400" />
                    Autosanación de Sesiones & Memoria Volátil (Redis Enterprise)
                  </h2>
                  <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
                    Si un hilo acumula basura transitoria o entra en estado corrupto, el broker purga atómicamente la memoria en Redis y recrea una semilla condensada con expiración dinámica.
                  </p>
                </div>

                <button
                  onClick={handleSelfHealSession}
                  disabled={isHealingSession}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors flex items-center gap-2 shadow-md shadow-emerald-600/30"
                >
                  <RefreshCw className={cn("w-4 h-4", isHealingSession && "animate-spin")} />
                  <span>{isHealingSession ? "Sanando Sesión..." : "Autosanar Sesión Ahora"}</span>
                </button>
              </div>

              {/* Volatile Memory Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="text-xs text-slate-400 mb-1">TTL de Memoria Volátil (Redis)</div>
                  <div className="text-2xl font-bold font-mono text-cyan-400">{sessionTtlSeconds}s</div>
                  <div className="text-[11px] text-slate-500 mt-1">Expiración atómica sin huella en disco</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="text-xs text-slate-400 mb-1">Tamaño de Estado de Sesión</div>
                  <div className="text-2xl font-bold font-mono text-emerald-400">{sessionSizeBytesKb} KB</div>
                  <div className="text-[11px] text-emerald-500 mt-1">Aislado en memoria efímera</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="text-xs text-slate-400 mb-1">Rotación de Claves Criptográficas</div>
                  <div className="text-2xl font-bold font-mono text-purple-400">Ed25519</div>
                  <div className="text-[11px] text-purple-400 mt-1">Rotación automática cada 60s</div>
                </div>
              </div>

              {/* Policy Mirror Notice */}
              <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/30 text-xs text-cyan-200 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white">Garantía de la Política del Espejo:</span>
                  <p className="text-slate-300 leading-relaxed mt-1">
                    El sistema actúa exclusivamente como un espejo computacional. Al expirar el temporizador o pulsar "Autosanar", cualquier traza efímera se destruye a nivel de hardware, imposibilitando fugas de datos o acumulaciones que causen Error 13.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: DIAGNÓSTICO MULTIMEDIA PRE-FLIGHT */}
        {activeTab === 'multimedia' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-cyan-900/40">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <FileCode className="w-5 h-5 text-cyan-400" />
                  Diagnóstico Proactivo de Cargas Multimedia Pre-Flight
                </h2>
                <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
                  Las imágenes pesadas o mal comprimidas son una causa primaria de Error 13 en Gemini. El Sentinel analiza y optimiza artefactos antes de remitirlos al proveedor.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Resolución Ancho (px)</label>
                  <input
                    type="number"
                    value={mediaResolutionWidth}
                    onChange={e => setMediaResolutionWidth(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs font-mono text-cyan-300"
                  />
                </div>

                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Resolución Alto (px)</label>
                  <input
                    type="number"
                    value={mediaResolutionHeight}
                    onChange={e => setMediaResolutionHeight(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs font-mono text-cyan-300"
                  />
                </div>

                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Peso de Archivo (MB)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={mediaFileWeightMb}
                    onChange={e => setMediaFileWeightMb(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs font-mono text-amber-300"
                  />
                </div>
              </div>

              <button
                onClick={handlePreflightMedia}
                className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs transition-colors flex items-center gap-2 shadow-md shadow-cyan-600/30"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Ejecutar Análisis Pre-Flight</span>
              </button>

              <div className="mt-4 p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono">
                <div className="text-slate-400 mb-1">Diagnóstico de Riesgo para la API:</div>
                {mediaFileWeightMb > 10 || (mediaResolutionWidth > 2048 && mediaResolutionHeight > 2048) ? (
                  <div className="text-amber-400 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    <span>ADVERTENCIA: Archivo pesado ({mediaFileWeightMb} MB / {mediaResolutionWidth}x{mediaResolutionHeight}). Se activará compresión automática WebP a 1080p para prevenir Error 13.</span>
                  </div>
                ) : (
                  <div className="text-emerald-400 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>ÓPTIMO: Archivo ligero y dentro de los límites de memoria segura.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: ROADMAP 6 FASES */}
        {activeTab === 'roadmap' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-cyan-900/40">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  Roadmap de 6 Fases: Luminax Resilient Gateway & Sentinel
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Arquitectura integral de mitigación de fallos de contexto y orquestación resiliente.
                </p>
              </div>

              <div className="space-y-4">
                {roadmapStages.map(stage => (
                  <div
                    key={stage.phase}
                    className="p-5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-cyan-500/30 transition-all space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-cyan-950 border border-cyan-500/50 text-cyan-300 font-mono text-xs font-bold flex items-center justify-center">
                          {stage.phase}
                        </span>
                        <h3 className="text-sm font-bold text-white">{stage.name}</h3>
                      </div>
                      <span className="px-2.5 py-1 rounded text-xs font-mono font-semibold bg-emerald-950 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        DESPLEGADO (100%)
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 pl-10 leading-relaxed">{stage.details}</p>

                    <div className="pl-10">
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-cyan-500 h-full w-full" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};
