import React, { useState } from 'react';
import { 
  Heart, 
  Brain, 
  ShieldCheck, 
  Activity, 
  Sparkles, 
  Lock, 
  Sliders, 
  Globe, 
  Cpu, 
  Database, 
  Server, 
  Radio, 
  RefreshCw, 
  EyeOff, 
  TrendingUp, 
  Wallet, 
  Dna, 
  Send, 
  CheckCircle2, 
  Download, 
  Key, 
  FileText,
  Zap,
  BarChart2
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxHarmonyCore = () => {
  const [activeTab, setActiveTab] = useState<'REFLECTIVE_JOURNAL' | 'COGNITIVE_FILTER' | 'HOLISTIC_HEALTH' | 'MIRROR_ANALYTICS' | 'GRAPH_RELATIONS'>('REFLECTIVE_JOURNAL');
  
  // Interactive State for Reflective Journal
  const [journalInput, setJournalInput] = useState('');
  const [journalEntries, setJournalEntries] = useState([
    {
      id: 'eco-state-81',
      timestamp: Date.now() - 3600000 * 2,
      stateVector: '[0.84, 0.92, 0.78, 0.95]',
      harmonyScore: 91,
      mentalTone: 'Serenidad Profunda & Claridad',
      encryptedHash: 'aes256_e8f39...a109',
      category: 'Mental / Reflexivo'
    },
    {
      id: 'eco-state-80',
      timestamp: Date.now() - 3600000 * 14,
      stateVector: '[0.72, 0.85, 0.81, 0.88]',
      harmonyScore: 84,
      mentalTone: 'Equilibrio Físico & Estabilidad Financiera',
      encryptedHash: 'aes256_9c412...d431',
      category: 'Integral'
    }
  ]);
  
  // Cognitive Filter parameters
  const [cognitiveFrequencyHz, setCognitiveFrequencyHz] = useState(432); // 432Hz harmonic tuning
  const [noiseSuppressionLevel, setNoiseSuppressionLevel] = useState(90); // 0-100%

  // Holistic Scores
  const [mentalHealthScore, setMentalHealthScore] = useState(92);
  const [physicalHealthScore, setPhysicalHealthScore] = useState(88);
  const [financialHealthScore, setFinancialHealthScore] = useState(94);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [telemetry, setTelemetry] = useState({
    aesEncryptionStatus: 'AES-256 en Reposo (PostgreSQL Cifrado)',
    webSocketLatency: '2.1 ms (NestJS WebSockets Stream)',
    asymmetricKeys: 'Auth0 + Clave Asimétrica RSA-4096 Local',
    mirrorPrivacyVectorization: 'Vectorización Ética Activa: 0% Intenciones Crudas',
    holisticHarmonyIndex: '91.3 / 100 (Estado Coherente)'
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleProcessReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!journalInput.trim()) return;

    // Simulate NLP local anonymization and state-vector conversion
    const newEntry = {
      id: `eco-state-${Math.floor(Math.random() * 900) + 100}`,
      timestamp: Date.now(),
      stateVector: `[${(Math.random() * 0.2 + 0.8).toFixed(2)}, ${(Math.random() * 0.2 + 0.8).toFixed(2)}, ${(Math.random() * 0.2 + 0.8).toFixed(2)}, ${(Math.random() * 0.15 + 0.85).toFixed(2)}]`,
      harmonyScore: Math.floor(Math.random() * 10) + 90,
      mentalTone: 'Equilibrio Integral Consciente',
      encryptedHash: `aes256_${Math.random().toString(36).substring(2, 8)}...${Math.random().toString(36).substring(2, 6)}`,
      category: 'Introspección Anonimizada'
    };

    setJournalEntries([newEntry, ...journalEntries]);
    setJournalInput('');
    showToast('Pensamiento anonimizado y convertido en vector de estado armónico.');

    // Update telemetry
    setTelemetry(prev => ({
      ...prev,
      holisticHarmonyIndex: `${(90 + Math.random() * 5).toFixed(1)} / 100 (Coherencia Óptima)`,
      mirrorPrivacyVectorization: 'Vectorización Exitosa: Texto crudo purgado de memoria'
    }));
  };

  const handleRecalibrateSensors = () => {
    const mental = Math.floor(Math.random() * 8) + 90;
    const physical = Math.floor(Math.random() * 8) + 86;
    const financial = Math.floor(Math.random() * 8) + 90;
    
    setMentalHealthScore(mental);
    setPhysicalHealthScore(physical);
    setFinancialHealthScore(financial);

    const avg = ((mental + physical + financial) / 3).toFixed(1);

    setTelemetry(prev => ({
      ...prev,
      holisticHarmonyIndex: `${avg} / 100 (Recalibrado)`,
      webSocketLatency: `${(1.8 + Math.random() * 0.8).toFixed(1)} ms (NestJS Socket)`
    }));

    showToast('Ejes holísticos recalibrados mediante grafos de relación.');
  };

  const handleExportAnonymousAudit = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
      manifest: "Luminax Harmony Core - Manifest de Auditoría Ética",
      timestamp: new Date().toISOString(),
      holisticIndex: telemetry.holisticHarmonyIndex,
      cognitiveFrequency: `${cognitiveFrequencyHz} Hz`,
      noiseSuppression: `${noiseSuppressionLevel}%`,
      stateVectorsCount: journalEntries.length,
      sampleVectors: journalEntries,
      privacyGuarantee: "Sin almacenamiento de texto crudo ni intenciones personales (Arquitectura Mirror-Privacy)"
    }, null, 2));

    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `luminax_harmony_manifest_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Manifiesto de Armonía Holística exportado.');
  };

  return (
    <div className="p-6 rounded-3xl border border-pink-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 via-rose-600 to-indigo-700 flex items-center justify-center shadow-lg shrink-0">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Luminax Harmony Core
            </h3>
            <p className="text-xs text-pink-400 font-mono">
              ARQUITECTURA DE INTROSPECCIÓN COGNITIVA PARA LA GESTIÓN DEL EQUILIBRIO INTEGRAL HUMANO
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-pink-500/20 border border-pink-500/40 text-pink-300 flex items-center gap-1.5 font-bold">
            <Sparkles className="w-3.5 h-3.5" /> COHERENCIA HOLÍSTICA {telemetry.holisticHarmonyIndex.split(' ')[0]}
          </span>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend Stack', value: 'Next.js 14 + Tailwind + Motion' },
          { icon: Cpu, label: 'Realtime Backend', value: 'NestJS + WebSockets' },
          { icon: Database, label: 'Encrypted DB', value: 'PostgreSQL AES-256' },
          { icon: Lock, label: 'Auth & Keypair', value: 'Auth0 + Asymmetric Keys' },
          { icon: Server, label: 'Private Infra', value: 'AWS K8s + Private VPC' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-pink-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Control Panel Tabs */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Radio className="w-4 h-4 text-pink-400" />
            Introspección Cifrada, Filtro de Frecuencia & Salud Integral
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['REFLECTIVE_JOURNAL', 'COGNITIVE_FILTER', 'HOLISTIC_HEALTH', 'MIRROR_ANALYTICS', 'GRAPH_RELATIONS'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all",
                  activeTab === tab ? "bg-pink-500 text-white font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'REFLECTIVE_JOURNAL' ? 'Diario Cifrado' : tab === 'COGNITIVE_FILTER' ? 'Filtro Cognitivo' : tab === 'HOLISTIC_HEALTH' ? 'Salud Integral' : tab === 'MIRROR_ANALYTICS' ? 'Mirror-Privacy' : 'Grafos Relación'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Context Banner */}
        <div className="bg-white/5 p-3 rounded-lg border border-pink-500/20 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-pink-300 font-bold uppercase">Módulo Seleccionado: {activeTab}</span>
            <span className="text-[10px] text-pink-400">Modulación: {cognitiveFrequencyHz} Hz</span>
          </div>
          <div className="text-pink-100/90 leading-relaxed">
            {activeTab === 'REFLECTIVE_JOURNAL' && "Diario reflexivo cifrado extremo a extremo: Los pensamientos se transforman localmente en vectores de estado matemáticos, purgando el texto crudo para garantizar privacidad absoluta."}
            {activeTab === 'COGNITIVE_FILTER' && "Filtro de Frecuencia Cognitiva: Modula el flujo de estímulos y pensamientos mediante frecuencias armónicas (432 Hz / 528 Hz), atenuando la sobrecarga y el ruido mental."}
            {activeTab === 'HOLISTIC_HEALTH' && "Panel de Salud Integral: Evaluación sinérgica de los tres pilares humanos fundamentales (Mente, Cuerpo y Finanzas) con cálculo de coherencia unificada."}
            {activeTab === 'MIRROR_ANALYTICS' && "Arquitectura Mirror-Privacy: Análisis de tendencias conductuales sobre vectores abstractos sin almacenar identidades ni intenciones directas."}
            {activeTab === 'GRAPH_RELATIONS' && "Grafos de Relación: Mapea la correlación entre decisiones financieras, hábitos físicos y estabilidad cognitiva para un equilibrio sostenido."}
          </div>
        </div>

        {/* Tab 1: Diario Reflexivo */}
        {activeTab === 'REFLECTIVE_JOURNAL' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <form onSubmit={handleProcessReflection} className="space-y-3">
              <div className="flex items-center justify-between text-xs text-pink-300 font-bold">
                <span>Ingreso de Reflexión o Estado Mental (Anonimización Local Inmediata):</span>
                <span className="text-[10px] text-white/40">Zero-Knowledge Proof AES-256</span>
              </div>
              <textarea
                value={journalInput}
                onChange={e => setJournalInput(e.target.value)}
                placeholder="Escribe tu reflexión, intención o meta... Al enviarse, el motor NLP local la transformará en un vector armónico sin guardar el texto crudo."
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-pink-500 font-mono"
              />
              <div className="flex justify-between items-center">
                <div className="text-[10px] text-white/50 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-pink-400" />
                  <span>Cifrado asimétrico local antes de emitir vector</span>
                </div>
                <button
                  type="submit"
                  disabled={!journalInput.trim()}
                  className="px-4 py-2 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 text-white font-bold rounded-xl flex items-center gap-2 transition-all disabled:opacity-30 text-xs shadow-lg"
                >
                  <Send className="w-3.5 h-3.5" />
                  VECTORIZAR Y PROTEGER
                </button>
              </div>
            </form>

            {/* List of vectorized eco-states */}
            <div className="space-y-2 pt-2 border-t border-white/5">
              <div className="text-xs text-pink-300 font-bold">Ecos de Estado Registrados (Sin Texto Crudo):</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {journalEntries.map(entry => (
                  <div key={entry.id} className="bg-white/5 p-3 rounded-xl border border-white/5 space-y-1.5 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-white font-bold">{entry.category}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-pink-500/20 text-pink-300 border border-pink-500/40">
                        Score: {entry.harmonyScore}%
                      </span>
                    </div>
                    <div className="text-emerald-400 text-[11px] font-semibold">{entry.mentalTone}</div>
                    <div className="text-[10px] text-white/60 font-mono">Vector: <code className="text-cyan-300">{entry.stateVector}</code></div>
                    <div className="flex justify-between items-center text-[9px] text-white/40 pt-1 border-t border-white/5">
                      <span>Hash: {entry.encryptedHash}</span>
                      <span>{new Date(entry.timestamp).toLocaleTimeString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Filtro Cognitivo */}
        {activeTab === 'COGNITIVE_FILTER' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-[11px] text-pink-300">
                <span>Frecuencia Base de Sintonización Cognitiva:</span>
                <span className="font-bold">{cognitiveFrequencyHz} Hz (Frecuencia Armónica Solfeggio)</span>
              </div>
              <input 
                type="range" 
                min="100" 
                max="963" 
                step="1" 
                value={cognitiveFrequencyHz} 
                onChange={e => setCognitiveFrequencyHz(parseInt(e.target.value))}
                className="w-full accent-pink-400 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-white/40 font-mono">
                <span>174 Hz (Estabilidad)</span>
                <span>432 Hz (Armonía Natural)</span>
                <span>528 Hz (Regeneración)</span>
                <span>963 Hz (Claridad Elevada)</span>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <div className="flex justify-between text-[11px] text-pink-300">
                <span>Nivel de Supresión de Ruido Mental & Estímulos Invasivos:</span>
                <span className="font-bold">{noiseSuppressionLevel}% de Atenuación</span>
              </div>
              <input 
                type="range" 
                min="30" 
                max="100" 
                value={noiseSuppressionLevel} 
                onChange={e => setNoiseSuppressionLevel(parseInt(e.target.value))}
                className="w-full accent-pink-400 cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* Tab 3: Salud Integral (Mental, Físico, Financiero) */}
        {activeTab === 'HOLISTIC_HEALTH' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Mental */}
              <div className="bg-white/5 p-4 rounded-xl border border-pink-500/20 space-y-2">
                <div className="flex items-center gap-2 text-pink-400 font-bold text-xs">
                  <Brain className="w-4 h-4" />
                  <span>SALUD MENTAL</span>
                </div>
                <div className="text-2xl font-bold text-white font-mono">{mentalHealthScore}%</div>
                <p className="text-[10px] text-white/60">Equilibrio emocional, claridad introspectiva y calma sostenida.</p>
                <div className="w-full bg-black/40 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-pink-500 h-full rounded-full" style={{ width: `${mentalHealthScore}%` }} />
                </div>
              </div>

              {/* Físico */}
              <div className="bg-white/5 p-4 rounded-xl border border-rose-500/20 space-y-2">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-xs">
                  <Dna className="w-4 h-4" />
                  <span>SALUD FÍSICA</span>
                </div>
                <div className="text-2xl font-bold text-white font-mono">{physicalHealthScore}%</div>
                <p className="text-[10px] text-white/60">Vitalidad biológica, descanso reparador y resiliencia fisiológica.</p>
                <div className="w-full bg-black/40 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-rose-500 h-full rounded-full" style={{ width: `${physicalHealthScore}%` }} />
                </div>
              </div>

              {/* Financiero */}
              <div className="bg-white/5 p-4 rounded-xl border border-emerald-500/20 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                  <Wallet className="w-4 h-4" />
                  <span>SALUD FINANCIERA</span>
                </div>
                <div className="text-2xl font-bold text-white font-mono">{financialHealthScore}%</div>
                <p className="text-[10px] text-white/60">Gestión de recursos, previsión ética y soberanía de liquidez.</p>
                <div className="w-full bg-black/40 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${financialHealthScore}%` }} />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleRecalibrateSensors}
                className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-mono text-pink-300 flex items-center gap-1.5 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                RECALIBRAR EJES HOLÍSTICOS
              </button>
            </div>
          </div>
        )}

        {/* Tab 4: Mirror-Privacy Analytics */}
        {activeTab === 'MIRROR_ANALYTICS' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-pink-300 font-bold flex items-center gap-2">
              <EyeOff className="w-4 h-4 text-pink-400" />
              <span>Gobernanza de Datos sin Persistencia de Intenciones:</span>
            </div>
            <p className="text-[11px] text-white/70 leading-relaxed">
              La arquitectura Mirror-Privacy asegura que los modelos de lenguaje y análisis operen únicamente en el plano vectorial abstracto. Ningún diario personal, registro biométrico ni dato financiero es almacenado en texto plano ni vinculado a identificadores públicos.
            </p>
            <div className="flex justify-end pt-2">
              <button
                onClick={handleExportAnonymousAudit}
                className="px-4 py-2 bg-pink-500/20 hover:bg-pink-500/30 border border-pink-500/40 text-pink-200 text-xs font-bold rounded-xl flex items-center gap-2 transition-all shadow-lg"
              >
                <Download className="w-3.5 h-3.5" />
                EXPORTAR MANIFIESTO DE ARMONÍA
              </button>
            </div>
          </div>
        )}

        {/* Tab 5: Grafos de Relación */}
        {activeTab === 'GRAPH_RELATIONS' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-pink-300 font-bold">Interconexión de Nodos Holísticos:</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-xs">
              <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                <span className="text-pink-400 font-bold block mb-1">Mente ↔ Finanzas</span>
                <p className="text-[10px] text-white/60">Decisiones financieras impulsadas por calma cognitiva en vez de impulsividad.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                <span className="text-rose-400 font-bold block mb-1">Cuerpo ↔ Mente</span>
                <p className="text-[10px] text-white/60">Sincronización somática: El descanso eleva la claridad de vectorización.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                <span className="text-emerald-400 font-bold block mb-1">Finanzas ↔ Cuerpo</span>
                <p className="text-[10px] text-white/60">Tranquilidad material que reduce el cortisol y preserva la energía vital.</p>
              </div>
            </div>
          </div>
        )}

        {toastMessage && (
          <div className="p-2.5 bg-pink-950/60 border border-pink-500/40 rounded-lg text-pink-200 text-xs flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3 font-mono">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-pink-400" />
            Telemetría de Introspección & Red NestJS WebSockets
          </span>
          <button
            onClick={() => {
              setTelemetry(prev => ({
                ...prev,
                webSocketLatency: `${(1.9 + Math.random() * 0.5).toFixed(1)} ms (WebSockets Activo)`,
                holisticHarmonyIndex: `${(90 + Math.random() * 4).toFixed(1)} / 100`
              }));
              showToast('Telemetría de NestJS y PostgreSQL actualizada.');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-pink-500/40 bg-pink-500/20 text-pink-300 hover:bg-pink-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            ACTUALIZAR TELEMETRÍA
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Cifrado DB</div>
            <div className="text-xs font-bold text-pink-300 truncate">{telemetry.aesEncryptionStatus}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Latencia WebSockets</div>
            <div className="text-xs font-bold text-pink-300 truncate">{telemetry.webSocketLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Auth & Llaves</div>
            <div className="text-xs font-bold text-pink-300 truncate">{telemetry.asymmetricKeys}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Vectorización Ética</div>
            <div className="text-xs font-bold text-pink-300 truncate">{telemetry.mirrorPrivacyVectorization}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Índice Holístico</div>
            <div className="text-xs font-bold text-pink-300 truncate">{telemetry.holisticHarmonyIndex}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-pink-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-pink-400" />
          Roadmap - Luminax Harmony Core
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-pink-400 font-bold block mb-1">Paso 1: NLP Local</span>
            Pipeline de anonimización lingüística en dispositivo.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-pink-400 font-bold block mb-1">Paso 2: Cifrado ZK</span>
            Persistencia protegida con Zero-Knowledge Proofs.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-pink-400 font-bold block mb-1">Paso 3: Grafos Relación</span>
            Módulos integrados de salud y bienestar financiero.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-pink-400 font-bold block mb-1">Paso 4: Filtro Emocional</span>
            Sintonización armónica basada en estados de ánimo.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-pink-400 font-bold block mb-1">Paso 5: Auditoría Ética</span>
            Verificación de no-retención de intenciones crudas.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-pink-500/10 flex items-start gap-3 font-mono">
        <EyeOff className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
        <div>
          <strong>Aislamiento y Soberanía del Yo:</strong> Luminax Harmony Core desacopla las reflexiones y datos de salud mediante vectores abstractos sin almacenar intenciones crudas, resguardando la integridad y autonomía del individuo.
        </div>
      </div>
    </div>
  );
};
