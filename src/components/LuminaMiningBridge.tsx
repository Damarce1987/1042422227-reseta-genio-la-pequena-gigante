import React, { useState } from 'react';
import { 
  Mountain, 
  Layers, 
  Cpu, 
  Database, 
  Sliders, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Sparkles, 
  Lock, 
  Key, 
  EyeOff, 
  Server, 
  Boxes, 
  RefreshCw, 
  Zap, 
  Scale, 
  Compass, 
  Globe2, 
  Fingerprint, 
  Flame, 
  ShieldCheck, 
  SlidersHorizontal,
  MapPin,
  TrendingUp,
  BarChart3,
  Network,
  Radio,
  FileCheck2,
  Workflow,
  ShieldAlert,
  HardDrive,
  Split,
  Eye,
  SlidersVertical,
  CheckCheck
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaMiningBridge = () => {
  const [activeTab, setActiveTab] = useState<'EVENT_BUS' | 'FREQUENCY_FILTER' | 'ETHICAL_MIRROR' | 'GEOPOLITICAL_CONSENSUS' | 'CROSS_VALIDATION_SANDBOX'>('EVENT_BUS');

  // 1. Bus de Eventos Luminax (Kafka Event Bus & IoT Adapters)
  const [kafkaThroughput, setKafkaThroughput] = useState<number>(38420);
  const [activeKafkaTopics, setActiveKafkaTopics] = useState([
    { id: 'TOPIC-01', name: 'mining.iot.telemetry.extraction', partitions: 12, lag: '0.4ms', status: 'Auditando en Vivo', rate: '14.2k msg/s' },
    { id: 'TOPIC-02', name: 'geopolitical.compliance.audit', partitions: 8, lag: '0.1ms', status: 'Verificado Consorcio', rate: '8.1k msg/s' },
    { id: 'TOPIC-03', name: 'mirror.edge.thought_echoes', partitions: 16, lag: '0.05ms', status: 'Memoria Volátil', rate: '16.1k msg/s' }
  ]);
  const [isAuditingBus, setIsAuditingBus] = useState<boolean>(false);

  // 2. Filtro de Frecuencia (User Sovereign Data Transmission)
  const [userFrequencyHz, setUserFrequencyHz] = useState<number>(85);
  const [dataFilteringPurity, setDataFilteringPurity] = useState<number>(99.6);
  const [edgeBatchIntervalMs, setEdgeBatchIntervalMs] = useState<number>(250);

  // 3. Espejo de Privacidad Ética (Transitory Intent Processing & Zero Behavioral Persistence)
  const [volatileThoughts, setVolatileThoughts] = useState([
    { id: 'THOUGHT-901', intentSummary: 'Cálculo de eficiencia de lixiviación para nodo San Juan', timestamp: '14:02:18', state: 'Reflejo Transitorio (Sin Almacenar)' },
    { id: 'THOUGHT-902', intentSummary: 'Consulta de precio SPOT de concentrado de Cobre vs. LME', timestamp: '14:03:45', state: 'Reflejo Transitorio (Sin Almacenar)' },
    { id: 'THOUGHT-903', intentSummary: 'Validación de cuotas gremiales de exportación minera', timestamp: '14:04:10', state: 'Reflejo Transitorio (Sin Almacenar)' }
  ]);
  const [isPurgingMirror, setIsPurgingMirror] = useState<boolean>(false);

  // 4. Módulo de Consenso Geopolítico (Dynamic Rules Engine & Guild Compliance)
  const [geopoliticalRules, setGeopoliticalRules] = useState([
    { id: 'GEO-01', jurisdiction: 'Pacto Minero Andino (Chile/Perú/Argentina)', regulation: 'Regalías Soberanas & Estándar ESG 2026', compliance: '100% Cumplido', status: 'Smart Contract Aprobado' },
    { id: 'GEO-02', jurisdiction: 'Gremio de la Pequeña y Mediana Minería', regulation: 'Transparencia de Trazabilidad y Cero Intermediarios', compliance: '100% Cumplido', status: 'Consenso Activo' },
    { id: 'GEO-03', jurisdiction: 'Normativa Transfronteriza MERCOSUR/Luminax', regulation: 'Cero Retención de Identidad Biográfica (DIDs W3C)', compliance: '100% Cumplido', status: 'Validado ZKP' }
  ]);
  const [isSyncingGeopolitics, setIsSyncingGeopolitics] = useState<boolean>(false);

  // 5. Sandbox de Validación Cruzada (Traditional Mining vs Luminaofsol)
  const [comparisonMetrics, setComparisonMetrics] = useState([
    { metric: 'Latencia de Auditoría de Producción', traditional: '7 a 14 Días (Informes Papel/Silo)', luminaofsol: '0.4 Segundos (Kafka Realtime)', gain: '+99.9% Velocidad' },
    { metric: 'Intermediación y Comisiones de Venta', traditional: '8.5% - 15.0% Margen de Bróker', luminaofsol: '0.05% Gas / Smart Contracts', gain: '-99.4% Fricción' },
    { metric: 'Privacidad y Soberanía de Datos', traditional: 'Centralizada en Servidores Extranjeros', luminaofsol: 'Capa Mirror Edge + DIDs W3C', gain: '100% Soberanía' },
    { metric: 'Precisión de Balance Geoquímico', traditional: '82.4% (Muestreo Manual Periódico)', luminaofsol: '99.8% (TimescaleDB + IoT)', gain: '+17.4% Precisión' }
  ]);
  const [isSimulatingSandbox, setIsSimulatingSandbox] = useState<boolean>(false);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const handleAuditKafkaBus = () => {
    setIsAuditingBus(true);
    showToast('📡 LuminaMining Bridge: Auditando pipeline Kafka y sincronizando adaptadores IoT en Rust/Go...');
    setTimeout(() => {
      setIsAuditingBus(false);
      setKafkaThroughput(prev => prev + 1420);
      showToast('✅ Bus de Eventos verificado: Cero cuellos de botella en TimescaleDB y Redis Enterprise.');
    }, 1200);
  };

  const handlePurgeMirror = () => {
    setIsPurgingMirror(true);
    setVolatileThoughts([]);
    showToast('🪞 Espejo de Privacidad Ética: Memoria volátil purgada. Cero datos de comportamiento persistidos.');
    setTimeout(() => setIsPurgingMirror(false), 900);
  };

  const handleSyncGeopoliticalConsensus = () => {
    setIsSyncingGeopolitics(true);
    showToast('⚖️ Evaluando matriz de consenso geopolítico con regulaciones del gremio tradicional...');
    setTimeout(() => {
      setIsSyncingGeopolitics(false);
      showToast('🏛️ Contratos inteligentes de consorcio validados para todas las jurisdicciones.');
    }, 1100);
  };

  const handleRunSandboxSimulation = () => {
    setIsSimulatingSandbox(true);
    showToast('🔬 Ejecutando simulación en el Sandbox de Validación Cruzada entre minería tradicional y Luminaofsol...');
    setTimeout(() => {
      setIsSimulatingSandbox(false);
      showToast('📊 Validación completada: Luminaofsol demostró 99.9% de reducción de latencia operativa.');
    }, 1300);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-amber-950/50 via-zinc-950/85 to-black/95 border border-amber-500/30 shadow-[0_20px_60px_rgba(245,158,11,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-amber-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 via-orange-600 to-yellow-800 flex items-center justify-center shadow-lg shrink-0 border border-white/20">
            <Mountain className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                LUMINAMINING BRIDGE
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                CONVERGENCIA MINERA & TRANSPARENCIA GEOPOLÍTICA
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              LuminaMining Bridge
            </h3>
            <p className="text-xs text-white/60">Convergencia tecnológica y transparencia geopolítica uniendo la minería tradicional con el ecosistema descentralizado de eventos Luminax.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">THROUGHPUT KAFKA</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-amber-400 font-mono">{(kafkaThroughput / 1000).toFixed(1)}k</span>
              <span className="text-xs font-semibold text-emerald-400">msg/s</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-amber-500/20 text-amber-300 border-amber-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>DIDs W3C SOVEREIGN</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'React 18 + Next.js + Mapbox GL' },
          { icon: Cpu, label: 'Backend Speed', value: 'Rust (Actix-Web) & Go Services' },
          { icon: Database, label: 'Dual Storage', value: 'Postgres TimescaleDB + Redis' },
          { icon: Fingerprint, label: 'Identity Layer', value: 'W3C DIDs + Local Signatures' },
          { icon: Server, label: 'Hybrid Deployment', value: 'Multi-Region K8s (EKS/GKE) + Edge' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-amber-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-400" />
            Consola Operativa LuminaMining Bridge
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['EVENT_BUS', 'FREQUENCY_FILTER', 'ETHICAL_MIRROR', 'GEOPOLITICAL_CONSENSUS', 'CROSS_VALIDATION_SANDBOX'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-amber-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'EVENT_BUS' ? '📡 Bus de Eventos Luminax' : 
                 tab === 'FREQUENCY_FILTER' ? '🎛️ Filtro de Frecuencia' : 
                 tab === 'ETHICAL_MIRROR' ? '🪞 Espejo de Privacidad' : 
                 tab === 'GEOPOLITICAL_CONSENSUS' ? '⚖️ Consenso Geopolítico' : '🔬 Sandbox Validación'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Bus de Eventos Luminax */}
        {activeTab === 'EVENT_BUS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Bus de Eventos Luminax (Orquestación Asíncrona Apache Kafka)</div>
                <div className="text-[10px] text-white/50">Auditoría en tiempo real de métricas mineras tradicionales y microservicios en Go/Rust.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                KAFKA CLUSTER: OPTIMAL
              </span>
            </div>

            <div className="space-y-2">
              {activeKafkaTopics.map((topic) => (
                <div key={topic.id} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <Radio className="w-4 h-4 text-amber-400" />
                      <span>{topic.name}</span>
                      <span className="text-[10px] text-amber-300 font-mono">({topic.id})</span>
                    </div>
                    <div className="text-[10px] text-white/50 mt-0.5">Particiones: {topic.partitions} • Lag: <strong className="text-emerald-400">{topic.lag}</strong> • Tasa: <span className="text-amber-300">{topic.rate}</span></div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start sm:self-auto">
                    {topic.status}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={handleAuditKafkaBus}
              disabled={isAuditingBus}
              className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <RefreshCw className={cn("w-4 h-4 text-black", isAuditingBus && "animate-spin")} />
              {isAuditingBus ? "AUDITANDO BUS DE EVENTOS KAFKA..." : "AUDITAR PIPELINE Y CAPTURA IoT EN TIEMPO REAL"}
            </button>
          </div>
        )}

        {/* Tab 2: Filtro de Frecuencia */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Filtro de Frecuencia de Datos (Control Soberano del Operador)</div>
                <div className="text-[10px] text-white/50">Control absoluto sobre qué telemetría se transmite y con qué periodicidad al ecosistema externo.</div>
              </div>
              <span className="text-[10px] text-teal-400 font-bold bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                USER CONTROL: {userFrequencyHz} Hz
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Frecuencia de Muestreo</div>
                <div className="text-xl font-bold text-amber-400 font-mono flex items-center justify-between">
                  <span>{userFrequencyHz} Hz</span>
                  <SlidersHorizontal className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-[9px] text-white/40">Calibrado bajo soberanía local</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Pureza de Filtrado</div>
                <div className="text-xl font-bold text-emerald-400 font-mono">{dataFilteringPurity}%</div>
                <div className="text-[9px] text-white/40">Cero fugas de datos no autorizados</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Intervalo de Agrupación Edge</div>
                <div className="text-xl font-bold text-teal-300 font-mono">{edgeBatchIntervalMs} ms</div>
                <div className="text-[9px] text-white/40">Caché en Redis Enterprise</div>
              </div>
            </div>

            <div className="p-4 bg-amber-950/20 rounded-xl border border-amber-500/20 text-xs space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-amber-200 font-bold flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  Calibrador de Frecuencia de Telemetría Minera
                </span>
                <span className="text-[10px] text-amber-300 font-mono font-bold">{userFrequencyHz} Hz CORTE</span>
              </div>
              <input 
                type="range"
                min="30"
                max="140"
                value={userFrequencyHz}
                onChange={e => setUserFrequencyHz(parseInt(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-white/40">
                <span>30 Hz (Solo Métricas Críticas de Seguridad y Producción)</span>
                <span>140 Hz (Telemetría de Alta Fidelidad en Tiempo Real)</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Espejo de Privacidad Ética */}
        {activeTab === 'ETHICAL_MIRROR' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Espejo de Privacidad Ética (Principio de Reflejo Sin Persistencia)</div>
                <div className="text-[10px] text-white/50">Procesamiento transitorio de intenciones sin almacenar datos de comportamiento ni perfiles.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                PRIVACIDAD DEL YO: 100%
              </span>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <EyeOff className="w-4 h-4 text-amber-400" />
                  Reflejos de Intención Transitorios en Sesión Activa
                </div>
                <button
                  onClick={handlePurgeMirror}
                  disabled={isPurgingMirror || volatileThoughts.length === 0}
                  className="px-3 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 rounded-lg text-[10px] font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 transition-all"
                >
                  <EyeOff className="w-3 h-3 text-red-400" />
                  PURGAR REFLEJOS
                </button>
              </div>

              {volatileThoughts.length > 0 ? (
                <div className="space-y-2">
                  {volatileThoughts.map((thought) => (
                    <div key={thought.id} className="p-3 bg-black/40 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <div className="font-bold text-white flex items-center gap-2">
                          <span className="text-amber-400">{thought.id}</span>
                          <span className="text-amber-100">{thought.intentSummary}</span>
                        </div>
                        <div className="text-[10px] text-white/40">Timestamp: {thought.timestamp}</div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 self-start sm:self-auto">
                        {thought.state}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-xs text-white/50 bg-black/30 rounded-lg border border-dashed border-white/10">
                  ✨ Memoria volátil de operadores completamente limpia. Cero huellas de intención.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 4: Módulo de Consenso Geopolítico */}
        {activeTab === 'GEOPOLITICAL_CONSENSUS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Módulo de Consenso Geopolítico y Normativa Gremial</div>
                <div className="text-[10px] text-white/50">Motor de reglas dinámicas adaptado a políticas gubernamentales locales y regulaciones mineras.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                GOVERNANCE ALIGNED
              </span>
            </div>

            <div className="space-y-2">
              {geopoliticalRules.map((rule) => (
                <div key={rule.id} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <Scale className="w-4 h-4 text-amber-400" />
                      <span>{rule.jurisdiction}</span>
                      <span className="text-[10px] text-amber-300 font-mono">({rule.id})</span>
                    </div>
                    <div className="text-[10px] text-white/60 mt-0.5">{rule.regulation}</div>
                  </div>
                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {rule.compliance}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {rule.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleSyncGeopoliticalConsensus}
              disabled={isSyncingGeopolitics}
              className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Scale className={cn("w-4 h-4 text-black", isSyncingGeopolitics && "animate-spin")} />
              {isSyncingGeopolitics ? "EVALUANDO CONTRATOS DE CONSORCIO..." : "SINCRONIZAR REGLAS Y CONSENSO GEOPOLÍTICO"}
            </button>
          </div>
        )}

        {/* Tab 5: Sandbox de Validación Cruzada */}
        {activeTab === 'CROSS_VALIDATION_SANDBOX' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Sandbox de Validación Cruzada (Minería Tradicional vs. Luminaofsol)</div>
                <div className="text-[10px] text-white/50">Entorno de aprendizaje mutuo para comparar métricas operativas tradicionales versus la red descentralizada.</div>
              </div>
              <span className="text-[10px] text-teal-400 font-bold bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                BENCHMARK ENGINE ACTIVE
              </span>
            </div>

            <div className="space-y-2">
              {comparisonMetrics.map((comp, idx) => (
                <div key={idx} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-amber-400" />
                      {comp.metric}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {comp.gain}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2 bg-black/30 rounded border border-white/5">
                      <span className="text-[9px] text-white/40 block">Minería Tradicional:</span>
                      <span className="text-white/70">{comp.traditional}</span>
                    </div>
                    <div className="p-2 bg-amber-950/30 rounded border border-amber-500/20">
                      <span className="text-[9px] text-amber-400 font-bold block">Ecosistema Luminaofsol:</span>
                      <span className="text-amber-200 font-bold">{comp.luminaofsol}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleRunSandboxSimulation}
              disabled={isSimulatingSandbox}
              className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Sparkles className={cn("w-4 h-4 text-black", isSimulatingSandbox && "animate-spin")} />
              {isSimulatingSandbox ? "SIMULANDO ESCENARIOS DE APRENDIZAJE..." : "EJECUTAR SIMULACIÓN DE VALIDACIÓN CRUZADA"}
            </button>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-amber-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-400" />
          Roadmap Estratégico - LuminaMining Bridge
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">1. Mapeo Gremial</span>
            Digitalización de políticas y estructuras de poder.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">2. Bus Kafka & IoT</span>
            Despliegue de captura de métricas operativas.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">3. Filtro & Privacidad</span>
            Configuración de protocolo Mirror gestionado.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">4. Modelos Híbridos</span>
            Simulación de aceptación geopolítica.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">5. Co-creación de Valor</span>
            Transferencia tecnológica gremio-red.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-amber-950/90 border border-amber-500/40 rounded-xl text-amber-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
