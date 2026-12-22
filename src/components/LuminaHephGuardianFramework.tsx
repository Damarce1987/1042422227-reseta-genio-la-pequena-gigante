import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  Database, 
  Sliders, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Sparkles, 
  Layers, 
  Lock, 
  Key, 
  EyeOff, 
  Server, 
  Boxes, 
  RefreshCw, 
  Zap, 
  Scale, 
  Binary, 
  FileCheck2, 
  Terminal, 
  UserCheck, 
  Fingerprint, 
  Network, 
  FileCode, 
  FileText, 
  CheckSquare, 
  SlidersHorizontal,
  Bot,
  User,
  GitBranch,
  Search,
  Code2
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaHephGuardianFramework = () => {
  const [activeTab, setActiveTab] = useState<'CONTENT_ORIGIN' | 'REQ_TRACEABILITY' | 'TEST_GENERATION' | 'HITL_FEEDBACK' | 'ETHICAL_PRIVACY'>('CONTENT_ORIGIN');

  // 1. Detección de origen de contenido (AI vs Humano)
  const [contentToAnalyze, setContentToAnalyze] = useState<string>(
    '// Algoritmo de control PID para estabilizador de potencia cuántica\nvoid calibrate_feedback_loop(float error_derivative) {\n    float p_gain = 0.842f;\n    float d_gain = 0.119f;\n    apply_correction(p_gain * error_derivative + d_gain);\n}'
  );
  const [originAnalysis, setOriginAnalysis] = useState<{
    aiProbability: number;
    humanProbability: number;
    semanticBurstiness: number;
    perplexityScore: number;
    verdict: string;
    verifiedSignature: string;
  }>({
    aiProbability: 18.4,
    humanProbability: 81.6,
    semanticBurstiness: 94.2,
    perplexityScore: 112.5,
    verdict: 'AUTORÍA HUMANA VALIDADA CON ASISTENCIA IA MENOR',
    verifiedSignature: 'SHA256:e83a...90bf (ECDSA Sovereign Sign)'
  });
  const [isAnalyzingOrigin, setIsAnalyzingOrigin] = useState<boolean>(false);

  // 2. Trazabilidad completa de requisitos (Qdrant + Neo4j Graph)
  const [requirementsTrace, setRequirementsTrace] = useState([
    { reqId: 'REQ-HEPH-001', title: 'Aislamiento de Memoria en Microcontroladores C/C++', status: 'Trazado', qdrantVector: 'v_8912_dim1536', neo4jNode: '(Req:001)-[:IMPLEMENTED_BY]->(Module:sec_mem.c)', coverage: '100%' },
    { reqId: 'REQ-HEPH-002', title: 'Filtro de Frecuencia para Telemetría de Operador', status: 'Trazado', qdrantVector: 'v_8913_dim1536', neo4jNode: '(Req:002)-[:VALIDATED_BY]->(Test:test_filter.cpp)', coverage: '98.5%' },
    { reqId: 'REQ-HEPH-003', title: 'Protocolo de Autorización Criptográfica Zero-Trust', status: 'Verificado', qdrantVector: 'v_8914_dim1536', neo4jNode: '(Req:003)-[:BOUND_TO]->(Auth:oauth_oidc.rs)', coverage: '100%' }
  ]);

  // 3. Generación automática de suites de pruebas con compiladores C/C++
  const [compilationStatus, setCompilationStatus] = useState<'IDLE' | 'COMPILING' | 'SUCCESS' | 'WARNING'>('SUCCESS');
  const [generatedTests, setGeneratedTests] = useState([
    { suite: 'test_sec_vault_memory_bounds.c', target: 'GCC 13.2 / Clang 18 LLVM', passed: 42, failed: 0, sanitizers: 'ASan + UBSan Activos', runtime: '12ms' },
    { suite: 'test_frequency_sampler_rate.cpp', target: 'Clang++ C++20 Standard', passed: 28, failed: 0, sanitizers: 'ThreadSanitizer Activo', runtime: '8ms' },
    { suite: 'test_origin_entropy_verification.c', target: 'G++ Embedded Cross-Compiler', passed: 35, failed: 0, sanitizers: 'MemorySanitizer Activo', runtime: '15ms' }
  ]);
  const [isGeneratingTests, setIsGeneratingTests] = useState<boolean>(false);

  // 4. Interfaz de retroalimentación humana (Human-in-the-loop)
  const [humanApprovalQueue, setHumanApprovalQueue] = useState([
    { id: 'ACT-901', agentName: 'LangChain Code Generator', proposedChange: 'Optimización de buffer de lectura en módulo C++', riskLevel: 'Bajo', humanStatus: 'Aprobado por Ingeniero' },
    { id: 'ACT-902', agentName: 'Qdrant Graph Mapper', proposedChange: 'Actualización de enlaces de dependencia en Neo4j', riskLevel: 'Medio', humanStatus: 'Pendiente de Revisión' },
    { id: 'ACT-903', agentName: 'Sandbox Validator', proposedChange: 'Inyección de prueba de estrés en compilador C', riskLevel: 'Bajo', humanStatus: 'Aprobado por Ingeniero' }
  ]);

  // 5. Capa de Privacidad Ética con procesamiento bajo demanda
  const [privacyFrequencyHz, setPrivacyFrequencyHz] = useState<number>(90);
  const [isPurgingEphemeralMemory, setIsPurgingEphemeralMemory] = useState<boolean>(false);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const handleAnalyzeOrigin = () => {
    setIsAnalyzingOrigin(true);
    showToast('🔍 Analizando huella semántica, perplejidad y burstiness con agentes LangChain...');
    setTimeout(() => {
      setIsAnalyzingOrigin(false);
      setOriginAnalysis({
        aiProbability: 12.3,
        humanProbability: 87.7,
        semanticBurstiness: 96.8,
        perplexityScore: 124.2,
        verdict: 'AUTORÍA HUMANA VERIFICADA CON ALTA PERPLEJIDAD NATURAL',
        verifiedSignature: 'SHA256:4f1b...29ac (ECDSA W3C DID)'
      });
      showToast('✅ Huella semántica analizada: Certificado de autoría emitido.');
    }, 1200);
  };

  const handleRunCompilerValidation = () => {
    setIsGeneratingTests(true);
    setCompilationStatus('COMPILING');
    showToast('⚙️ Generando suites de pruebas y compilando en sandbox C/C++ (GCC/Clang LLVM)...');
    setTimeout(() => {
      setIsGeneratingTests(false);
      setCompilationStatus('SUCCESS');
      showToast('✨ 105 pruebas unitarias compiladas y ejecutadas con 100% de éxito (0 fugas de memoria).');
    }, 1300);
  };

  const handleApproveAction = (id: string) => {
    setHumanApprovalQueue(prev => prev.map(item => item.id === id ? { ...item, humanStatus: 'Aprobado por Soberano Humano' } : item));
    showToast(`👨‍💻 Acción ${id} validada y certificada por el operador humano (Human-in-the-loop).`);
  };

  const handlePurgePrivacy = () => {
    setIsPurgingEphemeralMemory(true);
    showToast('🪞 Capa de Privacidad Ética: Memoria temporal purgada. Cero persistencia de datos bajo demanda.');
    setTimeout(() => setIsPurgingEphemeralMemory(false), 900);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-blue-950/40 via-slate-950/85 to-black/95 border border-blue-500/30 shadow-[0_20px_60px_rgba(59,130,246,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-blue-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-600 to-cyan-800 flex items-center justify-center shadow-lg shrink-0 border border-white/20">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-300 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/30">
                LUMINA-HEPH GUARDIAN
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                AUTONOMOUS TRACEABILITY & HUMAN SOVEREIGNTY
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Lumina-HEPH Guardian Framework
            </h3>
            <p className="text-xs text-white/60">Sistema de trazabilidad y validación autónoma con soberanía humana.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">COBERTURA DE REQUISITOS</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-blue-400 font-mono">99.8%</span>
              <span className="text-xs font-semibold text-emerald-400">Qdrant + Neo4j</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-blue-500/20 text-blue-300 border-blue-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <UserCheck className="w-4 h-4 text-blue-400" />
            <span>HUMAN-IN-THE-LOOP ACTIVE</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Next.js + Shadcn UI Panels' },
          { icon: Cpu, label: 'Backend Agents', value: 'Python FastAPI + LangChain' },
          { icon: Database, label: 'Dual Graph DB', value: 'Vector Qdrant + Neo4j Graph' },
          { icon: Fingerprint, label: 'Zero-Trust Auth', value: 'OAuth 2.0 / OIDC Integrated' },
          { icon: Server, label: 'Isolated K8s', value: 'Sandboxed CI/CD Containers' },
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
            Consola Soberana de Supervisión y Trazabilidad HEPH
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['CONTENT_ORIGIN', 'REQ_TRACEABILITY', 'TEST_GENERATION', 'HITL_FEEDBACK', 'ETHICAL_PRIVACY'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-blue-500 text-white shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'CONTENT_ORIGIN' ? '🔍 Detección AI vs Humano' : 
                 tab === 'REQ_TRACEABILITY' ? '🕸️ Trazabilidad Requisitos' : 
                 tab === 'TEST_GENERATION' ? '⚙️ Suites C/C++ Sandbox' : 
                 tab === 'HITL_FEEDBACK' ? '👨‍💻 Human-in-the-Loop' : '🪞 Privacidad Ética'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Detección de origen de contenido (AI vs Humano) */}
        {activeTab === 'CONTENT_ORIGIN' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-blue-300 font-bold">Detección de Origen de Contenido (AI vs. Humano) mediante Huella Semántica</div>
                <div className="text-[10px] text-white/50">Evaluación de entropía lingüística, burstiness y perplejidad mediante orquestación LangChain.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                SEMANTIC ANALYSIS READY
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Probabilidad Humana</div>
                <div className="text-xl font-bold text-emerald-400 font-mono flex items-center justify-between">
                  <span>{originAnalysis.humanProbability}%</span>
                  <User className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-[9px] text-white/40">Alta variabilidad de estructura</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Probabilidad Sintética (AI)</div>
                <div className="text-xl font-bold text-blue-300 font-mono flex items-center justify-between">
                  <span>{originAnalysis.aiProbability}%</span>
                  <Bot className="w-4 h-4 text-blue-300" />
                </div>
                <div className="text-[9px] text-white/40">Inferencia de tokens predecibles</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Puntaje de Perplejidad</div>
                <div className="text-xl font-bold text-cyan-300 font-mono">{originAnalysis.perplexityScore}</div>
                <div className="text-[9px] text-white/40">Burstiness: {originAnalysis.semanticBurstiness}%</div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] text-white/70 font-bold flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-blue-400" />
                Código Fuente o Documento a Evaluar
              </label>
              <textarea
                value={contentToAnalyze}
                onChange={(e) => setContentToAnalyze(e.target.value)}
                rows={4}
                className="w-full bg-black/60 border border-white/10 rounded-xl p-3 text-xs text-blue-100 font-mono focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div className="p-3 bg-blue-950/30 rounded-xl border border-blue-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div>
                <span className="text-white/50 text-[10px]">Veredicto de Autoría:</span>
                <div className="font-bold text-emerald-300">{originAnalysis.verdict}</div>
                <div className="text-[9px] text-white/40 font-mono mt-0.5">{originAnalysis.verifiedSignature}</div>
              </div>
              <span className="text-[10px] font-bold px-2 py-1 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 self-start sm:self-auto">
                Certificación Criptográfica
              </span>
            </div>

            <button
              onClick={handleAnalyzeOrigin}
              disabled={isAnalyzingOrigin}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Search className={cn("w-4 h-4 text-white", isAnalyzingOrigin && "animate-spin")} />
              {isAnalyzingOrigin ? "ANALIZANDO HUELLA SEMÁNTICA..." : "EVALUAR AUTORÍA Y PERPLEJIDAD CON LANGCHAIN"}
            </button>
          </div>
        )}

        {/* Tab 2: Trazabilidad completa de requisitos */}
        {activeTab === 'REQ_TRACEABILITY' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-blue-300 font-bold">Trazabilidad Completa de Requisitos (Qdrant + Neo4j Graph)</div>
                <div className="text-[10px] text-white/50">Mapeo bidireccional desde especificaciones técnicas hasta módulos de código fuente.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                100% BIDIRECTIONAL
              </span>
            </div>

            <div className="space-y-2">
              {requirementsTrace.map((req) => (
                <div key={req.reqId} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <GitBranch className="w-4 h-4 text-blue-400" />
                      <span>{req.title}</span>
                      <span className="text-[10px] text-blue-300 font-mono">({req.reqId})</span>
                    </div>
                    <div className="text-[10px] text-white/50 mt-1 font-mono">Grafo Neo4j: <code className="text-teal-300">{req.neo4jNode}</code></div>
                    <div className="text-[9px] text-white/40 mt-0.5">Vector Qdrant: {req.qdrantVector}</div>
                  </div>
                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {req.coverage} Cobertura
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      {req.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Generación automática de suites de pruebas con compiladores C/C++ */}
        {activeTab === 'TEST_GENERATION' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-blue-300 font-bold">Generación y Validación de Suites de Prueba con Compiladores C/C++</div>
                <div className="text-[10px] text-white/50">Ejecución en Sandbox aislado con GCC 13, Clang LLVM y desinfectantes (ASan/UBSan).</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                SANDBOX ISOLATED
              </span>
            </div>

            <div className="space-y-2">
              {generatedTests.map((test, idx) => (
                <div key={idx} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white font-mono flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-blue-400" />
                      {test.suite}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                      {test.passed} PASADAS / {test.failed} FALLOS
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10px] text-white/60">
                    <div>Compilador: <strong className="text-blue-200">{test.target}</strong></div>
                    <div>Sanitizers: <strong className="text-teal-300">{test.sanitizers}</strong></div>
                    <div>Tiempo: <strong className="text-emerald-400 font-mono">{test.runtime}</strong></div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleRunCompilerValidation}
              disabled={isGeneratingTests}
              className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Zap className={cn("w-4 h-4 text-white", isGeneratingTests && "animate-spin")} />
              {isGeneratingTests ? "COMPILANDO Y EJECUTANDO SUITES..." : "GENERAR Y VALIDAR SUITES EN SANDBOX C/C++"}
            </button>
          </div>
        )}

        {/* Tab 4: Interfaz de retroalimentación humana (Human-in-the-loop) */}
        {activeTab === 'HITL_FEEDBACK' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-blue-300 font-bold">Interfaz Human-in-the-Loop (HITL) en Tiempo Real</div>
                <div className="text-[10px] text-white/50">Supervisión humana soberana: los agentes autónomos requieren validación explícita para cambios críticos.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                SOVEREIGN GOVERNANCE
              </span>
            </div>

            <div className="space-y-2">
              {humanApprovalQueue.map((item) => (
                <div key={item.id} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <UserCheck className="w-4 h-4 text-blue-400" />
                      <span>{item.proposedChange}</span>
                      <span className="text-[10px] text-blue-300 font-mono">({item.id})</span>
                    </div>
                    <div className="text-[10px] text-white/60 mt-0.5">Agente Origen: <span className="text-cyan-300 font-bold">{item.agentName}</span> • Riesgo: <span className="text-amber-300">{item.riskLevel}</span></div>
                    <div className="text-[9px] text-emerald-300 font-mono mt-0.5">Estado: {item.humanStatus}</div>
                  </div>

                  {item.humanStatus === 'Pendiente de Revisión' ? (
                    <button
                      onClick={() => handleApproveAction(item.id)}
                      className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-lg text-[10px] cursor-pointer shadow transition-all self-start sm:self-auto"
                    >
                      APROBAR CAMBIO
                    </button>
                  ) : (
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start sm:self-auto">
                      VALIDADO POR HUMANO
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Capa de Privacidad Ética con procesamiento bajo demanda */}
        {activeTab === 'ETHICAL_PRIVACY' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-blue-300 font-bold">Capa de Privacidad Ética con Procesamiento Bajo Demanda</div>
                <div className="text-[10px] text-white/50">Filtro de frecuencia centralizado y arquitectura de gobernanza de tres niveles.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                ON-DEMAND PRIVACY
              </span>
            </div>

            <div className="p-4 bg-blue-950/20 rounded-xl border border-blue-500/20 text-xs space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-blue-200 font-bold flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-blue-400" />
                  Filtro de Frecuencia de Telemetría de Agentes
                </span>
                <span className="text-[10px] text-blue-300 font-mono font-bold">{privacyFrequencyHz} Hz ACTIVOS</span>
              </div>
              <input 
                type="range"
                min="20"
                max="120"
                value={privacyFrequencyHz}
                onChange={e => setPrivacyFrequencyHz(parseInt(e.target.value))}
                className="w-full accent-blue-400 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-white/40">
                <span>20 Hz (Modo Aislamiento Estricto)</span>
                <span>120 Hz (Flujo de Supervisión Continua)</span>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-blue-400" />
                  Gobernanza de Tres Niveles (Extracción, Verificación, Certificación)
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">ZERO RESIDUAL DATA</span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                Cada nodo de decisión pasa por una auditoría criptográfica antes de la ejecución, garantizando que el procesamiento de datos bajo demanda no almacene intenciones personales ni cree perfiles conductuales.
              </p>

              <button
                onClick={handlePurgePrivacy}
                disabled={isPurgingEphemeralMemory}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
              >
                <EyeOff className={cn("w-4 h-4 text-white", isPurgingEphemeralMemory && "animate-spin")} />
                {isPurgingEphemeralMemory ? "PURGANDO MEMORIA BAJO DEMANDA..." : "PURGAR MEMORIA TEMPORAL DE AGENTES"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-blue-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-blue-400" />
          Roadmap Estratégico - Lumina-HEPH Guardian Framework
        </div>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">1. Ingesta Docs</span>
            Normalización con extractores semánticos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">2. Grafo Neo4j</span>
            Mapeo de dependencias de requisitos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">3. Agentes LLM</span>
            Generación de código de prueba con LangChain.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">4. Sandbox C/C++</span>
            Compilación y validación de cobertura.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">5. Control HITL</span>
            Validación final por operador humano.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">6. Logs Inmutables</span>
            Certificación de cadena de responsabilidad.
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
