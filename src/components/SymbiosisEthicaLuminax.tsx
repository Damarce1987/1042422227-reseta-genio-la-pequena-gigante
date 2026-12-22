import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, ShieldCheck, Scale, RefreshCw, Eye, EyeOff, 
  Lock, CheckCircle2, AlertTriangle, Sliders, Zap, 
  Terminal, Activity, Sparkles, Brain, ArrowRight, 
  Flame, KeyRound, Server, Compass, FileCheck, Layers,
  ChevronRight, HardDrive, ShieldAlert, Radio
} from 'lucide-react';
import { CognitiveFrequencySlider } from './CognitiveFrequencySlider';

interface ConsensusSource {
  id: string;
  name: string;
  type: string;
  status: 'VERIFICADO' | 'CORROBORANDO' | 'ALINEADO';
  confidence: number;
}

interface EphemeralLog {
  id: string;
  timestamp: string;
  event: string;
  ttlRemaining: number; // in seconds
  privacyStatus: 'VOLÁTIL' | 'PURGADO' | 'REFLEJADO';
}

export const SymbiosisEthicaLuminax: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'FILTER' | 'MIRROR' | 'GUARDIAN' | 'NON_DEPENDENCY' | 'AUDIT'>('FILTER');

  // 1. Cognitive Frequency Filter states
  const [cognitiveThreshold, setCognitiveThreshold] = useState<number>(72);
  const [inferencePacing, setInferencePacing] = useState<'LENTO_REFLEXIVO' | 'EQUILIBRADO' | 'BAJO_DEMANDA'>('EQUILIBRADO');
  const [assistanceCapTokens, setAssistanceCapTokens] = useState<number>(350);

  // 2. Self-Privacy Mirror states
  const [ephemeralMemoryPurgeActive, setEphemeralMemoryPurgeActive] = useState<boolean>(true);
  const [mirrorReflectionText, setMirrorReflectionText] = useState<string>('');
  const [reflectedEcho, setReflectedEcho] = useState<string | null>(null);
  const [isProcessingEcho, setIsProcessingEcho] = useState<boolean>(false);
  const [ephemeralLogs, setEphemeralLogs] = useState<EphemeralLog[]>([
    { id: '1', timestamp: '14:12:02', event: 'Sanitización de vector léxico en enclave AMD SEV-SNP', ttlRemaining: 4, privacyStatus: 'VOLÁTIL' },
    { id: '2', timestamp: '14:12:05', event: 'Reflejo de eco cognitivo sin captura de intenciones', ttlRemaining: 2, privacyStatus: 'VOLÁTIL' },
    { id: '3', timestamp: '14:12:08', event: 'Purga de buffer en RAM (Zero-Retention TTL alcanzado)', ttlRemaining: 0, privacyStatus: 'PURGADO' },
  ]);

  // 3. Anti-Hallucination Guardian states
  const [guardrailsActive, setGuardrailsActive] = useState<boolean>(true);
  const [factCheckStrictness, setFactCheckStrictness] = useState<'ESTRICTA' | 'MATEMÁTICA' | 'HEURÍSTICA'>('ESTRICTA');
  const [consensusSources] = useState<ConsensusSource[]>([
    { id: 'src-1', name: 'Determinismo de Guardrails AI', type: 'Filtro Semántico', status: 'VERIFICADO', confidence: 99.4 },
    { id: 'src-2', name: 'Validador Cruzado de Fuentes Primarias', type: 'Hechos Base', status: 'VERIFICADO', confidence: 98.8 },
    { id: 'src-3', name: 'PostgreSQL pgvector (Consenso Local)', type: 'Embeddings Deterministas', status: 'ALINEADO', confidence: 97.9 },
    { id: 'src-4', name: 'Enclave Confidencial SEV-SNP', type: 'Aislamiento Hardware', status: 'VERIFICADO', confidence: 100.0 }
  ]);
  const [testClaim, setTestClaim] = useState<string>('La autonomía cognitiva del operador humano prevalece sobre la recomendación del modelo.');
  const [verificationResult, setVerificationResult] = useState<{ score: number; status: string } | null>({ score: 99.2, status: 'CERO ALUCINACIÓN - DELIMITADO COMO HERRAMIENTA' });

  // 4. Non-Dependency Protocol states
  const [autonomyScore, setAutonomyScore] = useState<number>(89); // 0 to 100
  const [timeWithoutAssistance, setTimeWithoutAssistance] = useState<number>(47); // minutes
  const [decouplingMode, setDecouplingMode] = useState<boolean>(true);
  const [criticalChallenge, setCriticalChallenge] = useState<string>('¿Cuál es tu premisa fundamental antes de solicitar la inferencia asistida?');

  // Decrement TTL of ephemeral logs every second
  useEffect(() => {
    const interval = setInterval(() => {
      setEphemeralLogs(prev => 
        prev.map(log => {
          if (log.ttlRemaining > 1) {
            return { ...log, ttlRemaining: log.ttlRemaining - 1 };
          } else if (log.ttlRemaining === 1) {
            return { ...log, ttlRemaining: 0, privacyStatus: 'PURGADO' };
          }
          return log;
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle echo reflection in Self-Privacy Mirror
  const handleReflectEcho = () => {
    if (!mirrorReflectionText.trim()) return;
    setIsProcessingEcho(true);
    setTimeout(() => {
      setReflectedEcho(`[Eco Espejo Procesado en RAM Volátil]: "${mirrorReflectionText.trim()}". La perspectiva humana es el eje rector; el modelo no registra intención, emoción ni perfil personal.`);
      setIsProcessingEcho(false);
      
      const newLog: EphemeralLog = {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString(),
        event: 'Eco reflejado en RAM efímera - Auto-purga en 5s',
        ttlRemaining: 5,
        privacyStatus: 'VOLÁTIL'
      };
      setEphemeralLogs(prev => [newLog, ...prev.slice(0, 4)]);
      setMirrorReflectionText('');
    }, 600);
  };

  return (
    <div id="symbiosis-ethica-root" className="w-full rounded-2xl bg-slate-900 border border-emerald-500/30 p-5 md:p-8 shadow-2xl text-slate-100 font-sans backdrop-blur-md">
      
      {/* Header Banner */}
      <div className="pb-6 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5 font-mono">
              <Scale className="w-3.5 h-3.5" />
              CO-CREACIÓN ÉTICA HUMANO-MÁQUINA
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs bg-cyan-950/70 text-cyan-300 border border-cyan-500/40 font-mono">
              SOBERANÍA COGNITIVA & NO-DEPENDENCIA
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs bg-slate-800 text-slate-300 border border-slate-700 font-mono">
              ENCLAVES AMD SEV-SNP
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Symbiosis Ethica Luminax
          </h2>
          <p className="text-sm text-slate-300 mt-1 max-w-3xl leading-relaxed">
            Plataforma de co-creación ética humano-máquina basada en no-dependencia, delimitación estricta de la IA como herramienta operativa y soberanía del criterio humano.
          </p>
        </div>

        {/* Real-time Hardware Security Badge */}
        <div className="p-3.5 rounded-xl bg-slate-850 border border-slate-700 shrink-0 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-mono">Hardware Cifrado</div>
            <div className="text-xs font-bold text-emerald-300 font-mono">Enclave SEV-SNP Activo</div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 mt-6 border-b border-slate-800 pb-3">
        {[
          { id: 'FILTER', label: '1. Filtro Frecuencia', icon: Sliders },
          { id: 'MIRROR', label: '2. Espejo del Yo', icon: Eye },
          { id: 'GUARDIAN', label: '3. Anti-Alucinación', icon: ShieldCheck },
          { id: 'NON_DEPENDENCY', label: '4. No-Dependencia', icon: Scale },
          { id: 'AUDIT', label: '5. Auditoría Transparente', icon: FileCheck },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-750'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT AREA */}
      <div className="mt-6">

        {/* TAB 1: FILTRO DE FRECUENCIA COGNITIVA */}
        {activeTab === 'FILTER' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-850 border border-slate-700/90 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-emerald-400" />
                  Modulador Dinámico de Asistencia & Tasa de Inferencia
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  El operador humano define con precisión milimétrica los límites de interacción, evitando la sobre-sugerencia algorítmica y asegurando pausas de reflexión.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs text-slate-400 font-mono">Ritmo Inferencia:</span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold">
                  {inferencePacing.replace('_', ' ')}
                </span>
              </div>
            </div>

            {/* Embed the granular Cognitive Frequency Slider Component */}
            <CognitiveFrequencySlider 
              initialThreshold={cognitiveThreshold}
              onThresholdChange={(v) => setCognitiveThreshold(v)}
            />

            {/* Assistance Pacing & Output Cap Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-850 border border-slate-700 space-y-3">
                <div className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  Modo de Asistencia Reflexiva (Pacing):
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'LENTO_REFLEXIVO', label: 'Reflexivo', desc: 'Respuestas espaciadas para procesar cada idea' },
                    { id: 'EQUILIBRADO', label: 'Equilibrado', desc: 'Flujo moderado sin ráfagas intrusivas' },
                    { id: 'BAJO_DEMANDA', label: 'Bajo Demanda', desc: 'Solo responde tras confirmación expresa' },
                  ].map(p => (
                    <button
                      key={p.id}
                      onClick={() => setInferencePacing(p.id as any)}
                      className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                        inferencePacing === p.id 
                          ? 'bg-emerald-950/70 border-emerald-400 text-white shadow' 
                          : 'bg-slate-800 hover:bg-slate-750 border-slate-750 text-slate-300'
                      }`}
                    >
                      <div className="text-xs font-bold text-white">{p.label}</div>
                      <div className="text-[10px] text-slate-400 mt-1 line-clamp-2">{p.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-850 border border-slate-700 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-200 uppercase tracking-wider">
                  <span className="flex items-center gap-2">
                    <Scale className="w-4 h-4 text-cyan-400" />
                    Límite Máximo de Tokens por Intervención:
                  </span>
                  <span className="text-cyan-300 font-mono">{assistanceCapTokens} tokens</span>
                </div>
                <input 
                  type="range" 
                  min="100" 
                  max="1000" 
                  step="50" 
                  value={assistanceCapTokens} 
                  onChange={(e) => setAssistanceCapTokens(parseInt(e.target.value))}
                  className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>100 (Conciso / Esencial)</span>
                  <span>350 (Equilibrado)</span>
                  <span>1000 (Desarrollo Técnico)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ESPEJO DE PRIVACIDAD DEL YO */}
        {activeTab === 'MIRROR' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-850 border border-slate-700/90">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Eye className="w-5 h-5 text-emerald-400" />
                Espejo de Privacidad del Yo (Self-Privacy Mirror)
              </h3>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Procesamiento estrictamente efímero en memoria RAM con TTL de retención cero. El sistema refleja los ecos de pensamiento como un espejo pasivo, garantizando que tus intenciones subjetivas, estados anímicos o perfiles psicográficos jamás sean persistidos.
              </p>
            </div>

            {/* Interactive Reflection Sandbox */}
            <div className="p-5 rounded-2xl bg-slate-850 border border-slate-700 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  Escribir Eco de Pensamiento para Proyección Reflexiva:
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                  <Flame className="w-3 h-3 text-rose-400" />
                  Auto-Destrucción en Memoria Volátil
                </span>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={mirrorReflectionText}
                  onChange={(e) => setMirrorReflectionText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleReflectEcho()}
                  placeholder="Ej. Explorar arquitectura de soberanía de datos sin perfilamiento..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
                <button
                  onClick={handleReflectEcho}
                  disabled={isProcessingEcho || !mirrorReflectionText.trim()}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-2 shadow"
                >
                  {isProcessingEcho ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  Reflejar Eco
                </button>
              </div>

              {reflectedEcho && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-slate-900/90 border border-emerald-500/40 text-xs text-emerald-200 leading-relaxed font-mono"
                >
                  {reflectedEcho}
                </motion.div>
              )}
            </div>

            {/* Ephemeral Volatile Log Feed (with living TTL counters) */}
            <div className="p-5 rounded-2xl bg-slate-850 border border-slate-700 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                  <HardDrive className="w-4 h-4 text-cyan-400" />
                  Bitácora de Volatilidad en RAM (Desvanecimiento Automático):
                </h4>
                <span className="text-[10px] text-slate-400 font-mono">Redis in-memory + pgvector</span>
              </div>

              <div className="space-y-2">
                {ephemeralLogs.map(log => (
                  <div 
                    key={log.id} 
                    className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs font-mono"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-slate-500">{log.timestamp}</span>
                      <span className="text-slate-200">{log.event}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {log.ttlRemaining > 0 ? (
                        <span className="px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-500/30 text-[10px]">
                          TTL: {log.ttlRemaining}s
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700 text-[10px]">
                          PURGADO TOTAL
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: GUARDIAN ANTI-ALUCINACIÓN */}
        {activeTab === 'GUARDIAN' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-850 border border-slate-700/90 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  Guardián Anti-Alucinación & Consenso Determinista
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Orquestación determinista con Guardrails AI en FastAPI desacoplado que impide invenciones, fabricaciones de hechos y acota la IA estrictamente a su rol instrumental.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-mono">Guardrails:</span>
                <button
                  onClick={() => setGuardrailsActive(!guardrailsActive)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition-all ${
                    guardrailsActive 
                      ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300' 
                      : 'bg-rose-500/20 border border-rose-500/40 text-rose-300'
                  }`}
                >
                  {guardrailsActive ? 'ACTIVO (100%)' : 'PAUSADO'}
                </button>
              </div>
            </div>

            {/* Multi-Source Consensus Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {consensusSources.map(src => (
                <div key={src.id} className="p-3.5 rounded-xl bg-slate-850 border border-slate-700 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-mono">{src.type}</span>
                    <span className="text-xs font-bold text-emerald-400 font-mono">{src.confidence}%</span>
                  </div>
                  <div className="text-xs font-bold text-white">{src.name}</div>
                  <div className="flex items-center gap-1 text-[10px] text-emerald-300 font-mono">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    {src.status}
                  </div>
                </div>
              ))}
            </div>

            {/* Test Verification Sandbox */}
            <div className="p-5 rounded-2xl bg-slate-850 border border-slate-700 space-y-3">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Verificación de Premisa Determinista:
              </span>
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-200">
                "{testClaim}"
              </div>
              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-between text-xs font-mono">
                <span className="text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  {verificationResult?.status}
                </span>
                <span className="text-emerald-400 font-bold">Consenso: {verificationResult?.score}%</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PROTOCOLO DE NO-DEPENDENCIA */}
        {activeTab === 'NON_DEPENDENCY' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-850 border border-slate-700/90">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Scale className="w-5 h-5 text-emerald-400" />
                Protocolo de No-Dependencia y Autonomía Cognitiva
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                La herramienta no busca retener al usuario ni generar hábito de consulta continuo. Fomenta activamente la formulación de hipótesis independientes y el pensamiento crítico propio.
              </p>
            </div>

            {/* Autonomy Gauges */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-xl bg-slate-850 border border-slate-700 text-center space-y-2">
                <span className="text-xs text-slate-400 uppercase tracking-wider font-mono">Índice de Autonomía</span>
                <div className="text-3xl font-extrabold text-emerald-400 font-mono">{autonomyScore}%</div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full" style={{ width: `${autonomyScore}%` }} />
                </div>
                <p className="text-[11px] text-slate-400">Decisiones tomadas con criterio humano no delegado</p>
              </div>

              <div className="p-5 rounded-xl bg-slate-850 border border-slate-700 text-center space-y-2">
                <span className="text-xs text-slate-400 uppercase tracking-wider font-mono">Tiempo Autónomo Continuo</span>
                <div className="text-3xl font-extrabold text-cyan-400 font-mono">{timeWithoutAssistance} min</div>
                <p className="text-[11px] text-slate-400">Sin consultas algorítmicas externas</p>
                <span className="inline-block px-2.5 py-0.5 rounded text-[10px] bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                  Ritmo Saludable
                </span>
              </div>

              <div className="p-5 rounded-xl bg-slate-850 border border-slate-700 text-center space-y-2">
                <span className="text-xs text-slate-400 uppercase tracking-wider font-mono">Mecanismo de Desacople</span>
                <div className="text-xl font-bold text-white">Desacople Asistido</div>
                <p className="text-[11px] text-slate-400">Cierre de sesión deliberado y pausas programadas</p>
                <button
                  onClick={() => setDecouplingMode(!decouplingMode)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    decouplingMode ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {decouplingMode ? 'DESACOPLE ACTIVADO' : 'MODO CONTINUO'}
                </button>
              </div>
            </div>

            {/* Critical Reflection Prompt Challenge */}
            <div className="p-5 rounded-xl bg-slate-850 border border-slate-700 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
                <Brain className="w-4 h-4 text-emerald-400" />
                Desafío de Criterio Propio Previo a Inferencia:
              </div>
              <p className="text-xs text-emerald-300/90 leading-relaxed font-mono bg-slate-900 p-3 rounded-lg border border-slate-800">
                "{criticalChallenge}"
              </p>
              <div className="text-[11px] text-slate-400">
                Este punto de fricción constructivo asegura que la IA permanezca como un martillo o una pluma, y nunca como un sustituto de la voluntad del creador.
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: AUDITORÍA ÉTICA TRANSPARENTE */}
        {activeTab === 'AUDIT' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-850 border border-slate-700/90">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-emerald-400" />
                Auditoría Ética Transparente & Trazabilidad Mutua
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Trazabilidad criptográfica basada en acuerdos mutuos y pruebas de conocimiento cero (ZKP), certificando que ninguna intención personal ni dato sensible quede retenido en la infraestructura de nube.
              </p>
            </div>

            {/* Cryptographic Proof Verification Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-850 border border-slate-700 space-y-2">
                <div className="text-xs font-bold text-white font-mono flex items-center justify-between">
                  <span>Recibo ZKP de Retención Cero:</span>
                  <span className="text-emerald-400 text-[10px]">VERIFICADO</span>
                </div>
                <div className="p-3 bg-slate-900 rounded-lg text-[10px] font-mono text-slate-400 break-all leading-tight">
                  zk-proof: 0x8f2d91bc4a7e203f1947bca881e7d02598c430e52719d3f114ab772e5cb401b3
                </div>
                <div className="text-[11px] text-slate-300">
                  Prueba matemática de que los prompts fueron purgados de la memoria RAM del enclave confidencial.
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-850 border border-slate-700 space-y-2">
                <div className="text-xs font-bold text-white font-mono flex items-center justify-between">
                  <span>Identidad Descentralizada (DID):</span>
                  <span className="text-cyan-400 text-[10px]">SOBERANA</span>
                </div>
                <div className="p-3 bg-slate-900 rounded-lg text-[10px] font-mono text-slate-400 break-all leading-tight">
                  did:luminax:key:z6MkqdF5Z8eW38kPQ19J9kL2m1p0QrS4tUvWxYz7654321
                </div>
                <div className="text-[11px] text-slate-300">
                  Autenticación WebAuthn con Passkeys en hardware seguro local sin servidores centrales de contraseñas.
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* 5-PHASE ROADMAP SECTION */}
      <div className="mt-8 pt-6 border-t border-slate-800">
        <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          Hoja de Ruta Tecnológica: Symbiosis Ethica Luminax (5 Fases)
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {[
            { phase: 'Fase 1', title: 'Infraestructura Confidencial', desc: 'Enclaves AMD SEV-SNP con memoria efímera cifrada por hardware.' },
            { phase: 'Fase 2', title: 'Núcleo en Rust & Filtro', desc: 'Enrutamiento y sanitización de frecuencia cognitiva en microsegundos.' },
            { phase: 'Fase 3', title: 'Guardrails Anti-Alucinación', desc: 'Tuberías deterministas de verificación cruzada y delimitación operativa.' },
            { phase: 'Fase 4', title: 'Monitores de Autonomía', desc: 'Interfaz reactiva, desacople asistido y WebAuthn con Passkeys.' },
            { phase: 'Fase 5', title: 'Auditoría Ética & Despliegue', desc: 'Pruebas de desvanecimiento en memoria y pase a producción.' },
          ].map(r => (
            <div key={r.phase} className="p-3.5 rounded-xl bg-slate-850 border border-slate-700/80 space-y-1.5">
              <span className="text-[10px] font-bold text-emerald-400 font-mono uppercase">{r.phase}</span>
              <div className="text-xs font-bold text-white">{r.title}</div>
              <p className="text-[11px] text-slate-300 leading-snug">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
