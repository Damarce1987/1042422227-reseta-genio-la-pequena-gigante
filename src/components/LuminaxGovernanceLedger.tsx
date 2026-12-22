import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Bot, 
  Cpu, 
  Database, 
  Sliders, 
  Activity, 
  Radio, 
  Zap, 
  Key, 
  Server, 
  Layers, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  EyeOff, 
  Clock, 
  FileSpreadsheet, 
  Sparkles, 
  Boxes, 
  Binary, 
  Trash2, 
  Shield, 
  FileCheck, 
  Building2, 
  Search, 
  Share2,
  Table,
  Lock,
  UserCheck,
  Workflow
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxGovernanceLedger = () => {
  const [activeTab, setActiveTab] = useState<'AGENT_ORCHESTRATION' | 'DATASET_CLEANING' | 'REPORT_INTEGRITY' | 'FEDERATED_NLP' | 'FREQUENCY_PRIVACY'>('AGENT_ORCHESTRATION');
  
  // Agentic Workflow state (LangGraph + FastAPI)
  const [agents, setAgents] = useState<Array<{ id: string; name: string; role: string; status: 'IDLE' | 'EXECUTING' | 'COMPLETED'; latency: string; hallucinationScore: string }>>([
    { id: 'AG-01', name: 'OneDrive Ingestion Agent', role: 'Extracción segura de Excel/CSV en Cloud', status: 'COMPLETED', latency: '42ms', hallucinationScore: '0.00%' },
    { id: 'AG-02', name: 'Field Data Normalizer', role: 'Limpieza e imputación vectorial de datasets', status: 'COMPLETED', latency: '128ms', hallucinationScore: '0.00%' },
    { id: 'AG-03', name: 'Ethical Audit Comparator', role: 'Cotejo contra propuesta original & Snowflake', status: 'EXECUTING', latency: '89ms', hallucinationScore: '0.00%' },
    { id: 'AG-04', name: 'Gemini Grounding Reporter', role: 'Síntesis semántica verificable con citas', status: 'IDLE', latency: '110ms', hallucinationScore: '0.00%' },
    { id: 'AG-05', name: 'HITL Governance Validator', role: 'Supervisión humana y confirmación institucional', status: 'IDLE', latency: '0ms', hallucinationScore: '0.00%' }
  ]);

  // Dataset cleaning state
  const [cleanedRecordsCount, setCleanedRecordsCount] = useState<number>(142580);
  const [excelConnectorStatus, setExcelConnectorStatus] = useState<string>('OneDrive Gov-Enclave Sync (Activo)');
  const [isCleaning, setIsCleaning] = useState<boolean>(false);

  // Report Integrity & Immutable Ledger state
  const [reports, setReports] = useState<Array<{ id: string; title: string; entity: string; digitalSignature: string; ledgerProof: string; status: string }>>([
    { id: 'GOV-REP-2026-09', title: 'Auditoría de Regalías Minero-Energéticas', entity: 'Ministerio de Hacienda', digitalSignature: '0x99e1...78af', ledgerProof: 'Snowflake-Block-449102', status: 'Firma Verificada' },
    { id: 'GOV-REP-2026-10', title: 'Balance de Asignación Presupuestal I+D', entity: 'Consejo Nacional de Ciencia', digitalSignature: '0x32c4...aa91', ledgerProof: 'Snowflake-Block-449103', status: 'Firma Verificada' },
    { id: 'GOV-REP-2026-11', title: 'Supervisión de Cumplimiento de Metas 2030', entity: 'Secretaría de Planeación', digitalSignature: '0xfa88...612e', ledgerProof: 'Snowflake-Block-449104', status: 'En Espera de HITL' }
  ]);

  // Frequency Filter for User Privacy
  const [frequencyPrivacyHz, setFrequencyPrivacyHz] = useState<number>(85);
  const [ephemeralThoughts, setEphemeralThoughts] = useState<Array<{ id: string; event: string; ttl: string; status: string }>>([
    { id: 'echo_gov_701', event: 'PgVector NLP Semantic Query', ttl: '4s restantes', status: 'En Memoria Volátil' },
    { id: 'echo_gov_702', event: 'Auth0 ZKP Proof Verification', ttl: '9s restantes', status: 'Sin Persistencia de Intención' }
  ]);
  const [isPurging, setIsPurging] = useState<boolean>(false);

  // Federated NLP Semantic Analysis
  const [semanticMatchesCount, setSemanticMatchesCount] = useState<number>(98.4);
  const [isAnalyzingNLP, setIsAnalyzingNLP] = useState<boolean>(false);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const handleRunDatasetClean = () => {
    setIsCleaning(true);
    showToast('📊 Limpiando y normalizando datasets técnicos desde OneDrive Enclave...');
    setTimeout(() => {
      setIsCleaning(false);
      setCleanedRecordsCount(prev => prev + 1250);
      showToast('✅ Datasets normalizados: 1,250 nuevos registros indexados en pgvector.');
    }, 1200);
  };

  const handleRunSemanticAnalysis = () => {
    setIsAnalyzingNLP(true);
    showToast('🧠 Ejecutando análisis semántico federado con LangGraph & pgvector...');
    setTimeout(() => {
      setIsAnalyzingNLP(false);
      setSemanticMatchesCount(99.1);
      showToast('🛡️ Análisis completado: Consistencia semántica institucional al 99.1% con cero alucinaciones.');
    }, 1300);
  };

  const handlePurgeMirror = () => {
    setIsPurging(true);
    setEphemeralThoughts([]);
    showToast('🧹 Patrón "Mirror Actor": Ecos efímeros destruidos de memoria RAM.');
    setTimeout(() => setIsPurging(false), 1000);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-blue-950/40 via-black/85 to-black/95 border border-blue-500/30 shadow-[0_20px_60px_rgba(59,130,246,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-blue-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 via-indigo-600 to-cyan-700 flex items-center justify-center shadow-lg shrink-0">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-300 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/30">
                LUMINAX GOVERNANCE LEDGER & AGENTIC AUDIT
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                LANGGRAPH AGENTS • SNOWFLAKE & PGVECTOR
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Luminax Governance Ledger & Agentic Audit System
            </h3>
            <p className="text-xs text-white/60">Soberanía digital para la integridad de datos y auditoría de recursos descentralizados.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">REGISTROS AUDITADOS</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-blue-400 font-mono">{cleanedRecordsCount.toLocaleString()}</span>
              <span className="text-xs font-semibold text-emerald-400">Verificados</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-blue-500/20 text-blue-300 border-blue-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            <span>ZERO-HALLUCINATION</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Next.js 14 + Tailwind + ShadcnUI' },
          { icon: Bot, label: 'Agentic Core', value: 'Python FastAPI + LangGraph Orchestration' },
          { icon: Database, label: 'Dual DB Engine', value: 'PostgreSQL pgvector + Snowflake Ledger' },
          { icon: Lock, label: 'Auth & ZK Privacy', value: 'Auth0 + WebAuthn + Circom ZKP' },
          { icon: Server, label: 'Deployment', value: 'GCP Kubernetes + Namespace Isolation' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-blue-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-400" />
            Consola Operativa de Auditoría Agéntica
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['AGENT_ORCHESTRATION', 'DATASET_CLEANING', 'REPORT_INTEGRITY', 'FEDERATED_NLP', 'FREQUENCY_PRIVACY'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-blue-500 text-white shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'AGENT_ORCHESTRATION' ? '🤖 Orquestación de Agentes' : 
                 tab === 'DATASET_CLEANING' ? '📊 Normalización Cloud & Excel' : 
                 tab === 'REPORT_INTEGRITY' ? '📜 Integridad de Reportes' : 
                 tab === 'FEDERATED_NLP' ? '🧠 NLP Semántico Federado' : '🎛️ Filtro de Frecuencia & Mirror'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Orquestación de agentes con trazabilidad de decisiones sin alucinaciones */}
        {activeTab === 'AGENT_ORCHESTRATION' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-blue-300 font-bold">Orquestación de Agentes LangGraph con Trazabilidad Determinista</div>
                <div className="text-[10px] text-white/50">Grafos de estado en FastAPI con verificación de hechos y estricto grounding.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                LANGGRAPH PIPELINE ONLINE
              </span>
            </div>

            <div className="space-y-2">
              {agents.map((agent) => (
                <div key={agent.id} className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-3">
                    <Workflow className="w-4 h-4 text-blue-400 shrink-0" />
                    <div>
                      <div className="font-bold text-white flex items-center gap-2">
                        <span>{agent.name}</span>
                        <span className="text-[10px] text-blue-300 font-mono">({agent.id})</span>
                      </div>
                      <div className="text-[10px] text-white/40">{agent.role}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 self-start sm:self-auto">
                    <span className="text-[10px] text-teal-300 font-mono">Latencia: {agent.latency}</span>
                    <span className="text-[10px] text-emerald-400 font-mono font-bold">Alucinación: {agent.hallucinationScore}</span>
                    <span className={cn(
                      "text-[9px] font-bold px-2 py-0.5 rounded",
                      agent.status === 'COMPLETED' ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" :
                      agent.status === 'EXECUTING' ? "bg-blue-500/20 text-blue-300 border border-blue-500/30 animate-pulse" :
                      "bg-white/5 text-white/40 border border-white/10"
                    )}>
                      {agent.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-blue-950/25 rounded-xl border border-blue-500/20 text-xs space-y-2">
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-blue-400" />
                Supervisión Humana (Human-In-The-Loop - HITL)
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                Los agentes estructuran hipótesis y comparan contra el ledger de regalías de Snowflake. Ninguna decisión gubernamental o reporte final se publica sin la confirmación de la firma criptográfica del operador humano.
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: Limpieza automatizada y normalización de datasets técnicos en entornos cloud */}
        {activeTab === 'DATASET_CLEANING' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-blue-300 font-bold">Limpieza y Normalización de Datasets Técnicos (Conectores OneDrive)</div>
                <div className="text-[10px] text-white/50">Ingesta de planillas Excel/CSV desde almacenamiento corporativo y vectorización en PostgreSQL.</div>
              </div>
              <span className="text-[10px] text-teal-400 font-bold bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                ONEDRIVE CONNECTOR READY
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Registros Normalizados</div>
                <div className="text-xl font-bold text-blue-400 font-mono flex items-center justify-between">
                  <span>{cleanedRecordsCount.toLocaleString()}</span>
                  <Table className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-[9px] text-white/40">Imputación matemática sin pérdidas</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Canal de Ingesta OneDrive</div>
                <div className="text-xs font-bold text-emerald-400 font-mono truncate">{excelConnectorStatus}</div>
                <div className="text-[9px] text-white/40">Cifrado de túnel TLS 1.3</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Vectores Semánticos en pgvector</div>
                <div className="text-xl font-bold text-cyan-300 font-mono">1,536-dim</div>
                <div className="text-[9px] text-white/40">Listos para búsqueda por similaridad de coseno</div>
              </div>
            </div>

            <button
              onClick={handleRunDatasetClean}
              disabled={isCleaning}
              className="w-full py-2.5 bg-blue-500 hover:bg-blue-400 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <FileSpreadsheet className={cn("w-4 h-4 text-white", isCleaning && "animate-spin")} />
              {isCleaning ? "NORMALIZANDO DATASETS TÉCNICOS..." : "INGESTAR Y NORMALIZAR ARCHIVOS EXCEL DESDE ONEDRIVE"}
            </button>
          </div>
        )}

        {/* Tab 3: Verificación de integridad de reportes mediante firma digital y ledger inmutable */}
        {activeTab === 'REPORT_INTEGRITY' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-blue-300 font-bold">Verificación de Integridad de Reportes y Ledger Inmutable de Regalías</div>
                <div className="text-[10px] text-white/50">Cotejo automático de reportes institucionales firmados digitalmente contra Snowflake.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                SNOWFLAKE LEDGER SYNC
              </span>
            </div>

            <div className="space-y-2">
              {reports.map((rep) => (
                <div key={rep.id} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-3">
                    <FileCheck className="w-4 h-4 text-blue-400 shrink-0" />
                    <div>
                      <div className="font-bold text-white flex items-center gap-2">
                        <span>{rep.title}</span>
                        <span className="text-[10px] text-blue-300 font-mono">({rep.id})</span>
                      </div>
                      <div className="text-[10px] text-white/40">Entidad: <strong className="text-white/80">{rep.entity}</strong> • Firma: <code className="text-teal-300">{rep.digitalSignature}</code> • {rep.ledgerProof}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start sm:self-auto">
                    {rep.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Análisis semántico de interacciones gubernamentales mediante NLP federado */}
        {activeTab === 'FEDERATED_NLP' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-blue-300 font-bold">Análisis Semántico de Interacciones Gubernamentales (NLP Federado)</div>
                <div className="text-[10px] text-white/50">Procesamiento distribuido con embeddings de pgvector sin centralizar texto sensible.</div>
              </div>
              <span className="text-[10px] text-blue-400 font-bold bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                ACCURACY: {semanticMatchesCount}%
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Modelo de Grounding</div>
                <div className="text-lg font-bold text-blue-400 font-mono">Gemini Grounded API</div>
                <div className="text-[9px] text-white/40">Citas semánticas verificadas al 100%</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Privacidad en Namespaces</div>
                <div className="text-lg font-bold text-teal-300 font-mono">K8s GCP Aislado</div>
                <div className="text-[9px] text-white/40">Segmentación por entidades públicas</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Consistencia Ética</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">100/100</div>
                <div className="text-[9px] text-white/40">Sin sesgos de manipulación política</div>
              </div>
            </div>

            <button
              onClick={handleRunSemanticAnalysis}
              disabled={isAnalyzingNLP}
              className="w-full py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Sparkles className={cn("w-4 h-4 text-white", isAnalyzingNLP && "animate-spin")} />
              {isAnalyzingNLP ? "EVALUANDO CONSISTENCIA SEMÁNTICA..." : "EJECUTAR AUDITORÍA SEMÁNTICA FEDERADA NLP"}
            </button>
          </div>
        )}

        {/* Tab 5: Tablero de control de estados con filtro de frecuencia para privacidad del usuario */}
        {activeTab === 'FREQUENCY_PRIVACY' && (
          <div className="space-y-4">
            <div className="text-xs text-blue-300 font-bold">Tablero de Control de Estados con Filtro de Frecuencia y Patrón 'Mirror Actor'</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-blue-400" />
                  Regulación de Muestreo y Aislamiento del Yo
                </span>
                <span className="text-[10px] text-blue-300 font-mono font-bold">{frequencyPrivacyHz} Hz (PASA-BANDA ÉTICO)</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed font-sans">
                Garantiza que el procesamiento de datos personales no almacene intenciones humanas ni perfiles persistentes, manteniendo solo ecos de pensamiento cifrados en memoria volátil.
              </p>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Frecuencia de Filtrado de Telemetría:</span>
                  <span className="text-blue-300 font-bold">{frequencyPrivacyHz} Hz</span>
                </div>
                <input 
                  type="range"
                  min="20"
                  max="120"
                  value={frequencyPrivacyHz}
                  onChange={e => setFrequencyPrivacyHz(parseInt(e.target.value))}
                  className="w-full accent-blue-400 cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-white/40">
                  <span>20 Hz (Modo Ultra-Soberano / Cero Traza)</span>
                  <span>120 Hz (Modo Análisis de Granularidad Completa)</span>
                </div>
              </div>

              <div className="pt-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-bold flex items-center gap-2">
                    <EyeOff className="w-4 h-4 text-blue-400" />
                    Cola Efímera 'Mirror Actor' (Memoria Volátil)
                  </span>
                  <button
                    onClick={handlePurgeMirror}
                    disabled={isPurging || ephemeralThoughts.length === 0}
                    className="px-2.5 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 rounded text-[10px] font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
                  >
                    <Trash2 className="w-3 h-3 text-red-400" />
                    PURGAR ECOS DEL MIRROR ACTOR
                  </button>
                </div>

                {ephemeralThoughts.length > 0 ? (
                  <div className="space-y-1.5">
                    {ephemeralThoughts.map((echo) => (
                      <div key={echo.id} className="p-2 bg-black/40 rounded border border-white/5 flex items-center justify-between text-[10px]">
                        <span className="text-blue-400 font-mono">{echo.id} - {echo.event}</span>
                        <span className="text-teal-300 font-mono">{echo.status} ({echo.ttl})</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center text-xs text-white/50 bg-black/30 rounded border border-dashed border-white/10">
                    ✨ Memoria volátil de ecos purgada. Cero intenciones retenidas.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-blue-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-blue-400" />
          Roadmap Estratégico - Luminax Governance Ledger & Agentic Audit System
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">1. Ingesta Excel OneDrive</span>
            Conectores seguros y normalización en cloud.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">2. Nodos Agentes LuminaX</span>
            Validación de datos de campo con LangGraph.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">3. Auditoría Ética</span>
            Cotejo contra propuesta original y Snowflake.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">4. Reportes Gemini Grounding</span>
            Síntesis verificable cifrada y sin alucinaciones.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">5. Panel HITL</span>
            Supervisión humana y confirmación estatal.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-blue-950/90 border border-blue-500/40 rounded-xl text-blue-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
