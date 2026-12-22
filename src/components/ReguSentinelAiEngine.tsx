import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Scale, 
  FileText, 
  Layers, 
  Cpu, 
  Database, 
  ShieldCheck, 
  Zap, 
  Activity, 
  Radio, 
  Sliders, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  Search, 
  BellRing, 
  Lock, 
  Sparkles, 
  BarChart3, 
  EyeOff, 
  FileSearch,
  ExternalLink
} from 'lucide-react';
import { cn } from '../lib/utils';

export const ReguSentinelAi = () => {
  const [activeTab, setActiveTab] = useState<'REGULATORY_RADAR' | 'SEC_CFTC_SIM' | 'FREQUENCY_SOURCES' | 'ETHICAL_PRIVACY'>('REGULATORY_RADAR');
  const [frequencySourceFilter, setFrequencySourceFilter] = useState<number>(95);
  const [selectedAgency, setSelectedAgency] = useState<'SEC' | 'CFTC' | 'FED_REGISTER' | 'FINRA'>('SEC');
  const [isSimulatingNLP, setIsSimulatingNLP] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const regulatoryFeeds = {
    SEC: {
      agency: 'Securities and Exchange Commission (SEC)',
      recentAction: 'Rule 3b-16(a) Exemption Guidance Update',
      impact: 'Riesgo Moderado en DEX Protocols',
      confidence: '98.7% Vector Match (Qdrant)',
      tag: 'CUSTODIA & CLEARING',
      color: 'from-amber-500 to-orange-600'
    },
    CFTC: {
      agency: 'Commodity Futures Trading Commission (CFTC)',
      recentAction: 'Digital Commodity Derivative Clearing Framework',
      impact: 'Claridad Positiva en Swaps Descentralizados',
      confidence: '99.1% NLP Score',
      tag: 'DERIVADOS & COMMODITIES',
      color: 'from-blue-500 to-cyan-600'
    },
    FED_REGISTER: {
      agency: 'Federal Register Official Gazette',
      recentAction: 'Executive Order on Quantum-Resistant Financial Ledgering',
      impact: 'Requisito de Migración PQC hacia 2030',
      confidence: '99.9% Ingested Gazette',
      tag: 'NORMATIVA FEDERAL',
      color: 'from-purple-500 to-indigo-600'
    },
    FINRA: {
      agency: 'Financial Industry Regulatory Authority (FINRA)',
      recentAction: 'Notice 24-09: Tokenized RWA Broker-Dealer Disclosures',
      impact: 'Estándar para Ofertas Institucionales',
      confidence: '97.8% Vector Match',
      tag: 'BROKER-DEALER RWA',
      color: 'from-emerald-500 to-teal-600'
    }
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleRunNlpSimulation = () => {
    setIsSimulatingNLP(true);
    showToast('Analizando vectores regulatorios en Qdrant & pipeline NLP NestJS...');
    setTimeout(() => {
      setIsSimulatingNLP(false);
      showToast('✅ Simulación de impacto completada: 0 rastros de identidad persistidos (Privacidad del Yo Activa).');
    }, 1200);
  };

  const activeFeed = regulatoryFeeds[selectedAgency];

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-indigo-950/25 via-black/80 to-black/95 border border-indigo-500/30 shadow-[0_20px_60px_rgba(99,102,241,0.2)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-indigo-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-400 via-blue-500 to-indigo-700 flex items-center justify-center shadow-lg shrink-0">
            <Scale className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/30">
                INTELIGENCIA REGULATORIA & CUMPLIMIENTO DESCENTRALIZADO
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                QDRANT VECTOR RADAR ACTIVO
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              ReguSentinel AI
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">COBERTURA FEDERAL REGISTRY</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-indigo-400 font-mono">100% Indexado</span>
              <span className="text-xs font-semibold text-emerald-400">SEC + CFTC</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-indigo-500/20 text-indigo-300 border-indigo-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            <EyeOff className="w-4 h-4 text-indigo-400" />
            <span>PRIVACIDAD DEL YO (EFÍMERO)</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend App', value: 'Next.js 14 + Framer Motion' },
          { icon: Cpu, label: 'Backend Core', value: 'NestJS Microservices (EDA)' },
          { icon: Database, label: 'Vector & Relational', value: 'Qdrant + PostgreSQL' },
          { icon: Lock, label: 'Auth & Web3', value: 'Clerk Descentralizado' },
          { icon: Radio, label: 'Deployment Infra', value: 'Kubernetes AWS (EKS) CI/CD' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-indigo-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Control Console */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-indigo-400" />
            Consola de Monitoreo & Simulación Normativa
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['REGULATORY_RADAR', 'SEC_CFTC_SIM', 'FREQUENCY_SOURCES', 'ETHICAL_PRIVACY'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-indigo-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'REGULATORY_RADAR' ? 'Radar Normativo' : tab === 'SEC_CFTC_SIM' ? 'Simulador SEC/CFTC' : tab === 'FREQUENCY_SOURCES' ? 'Filtro de Fuentes' : 'Privacidad del Yo'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Radar Normativo */}
        {activeTab === 'REGULATORY_RADAR' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Ingestión Continua del Registro Federal & Cambios Regulatorios NLP</div>
                <div className="text-[10px] text-white/50">Detección de jurisprudencia y actualizaciones normativas sin almacenamiento de identidad del operador.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                100% EN TIEMPO REAL
              </span>
            </div>

            {/* Agency Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['SEC', 'CFTC', 'FED_REGISTER', 'FINRA'] as const).map(ag => (
                <button
                  key={ag}
                  onClick={() => setSelectedAgency(ag)}
                  className={cn(
                    "p-3 rounded-xl text-left border transition-all cursor-pointer",
                    selectedAgency === ag
                      ? "bg-indigo-500/20 border-indigo-500/60 shadow-lg text-white"
                      : "bg-white/5 border-white/5 text-white/50 hover:text-white"
                  )}
                >
                  <div className="text-xs font-bold">{ag}</div>
                  <div className="text-[9px] text-indigo-300 font-mono mt-0.5">{regulatoryFeeds[ag].tag}</div>
                </button>
              ))}
            </div>

            {/* Active Feed Inspector */}
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-white font-bold">{activeFeed.agency}</span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">{activeFeed.confidence}</span>
              </div>
              <div className="text-sm font-bold text-indigo-300">
                {activeFeed.recentAction}
              </div>
              <div className="flex items-center justify-between text-[10px] text-white/70 pt-1">
                <span>Impacto Operativo: <strong className="text-amber-400">{activeFeed.impact}</strong></span>
                <span className="text-white/40">Registro Federal Doc #2026-8941</span>
              </div>
            </div>

            {/* Simulation Trigger */}
            <button
              onClick={handleRunNlpSimulation}
              disabled={isSimulatingNLP}
              className="w-full py-3 bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-600 hover:from-indigo-400 hover:to-blue-400 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
            >
              <Zap className={cn("w-4 h-4", isSimulatingNLP && "animate-spin text-black")} />
              {isSimulatingNLP ? "PROCESANDO MODELO NLP EN QDRANT..." : "EJECUTAR SIMULACIÓN DE IMPACTO REGULATORIO (NLP + QDRANT)"}
            </button>
          </div>
        )}

        {/* Tab 2: Simulador SEC/CFTC */}
        {activeTab === 'SEC_CFTC_SIM' && (
          <div className="space-y-3">
            <div className="text-xs text-indigo-300 font-bold">Simulación de Impacto Regulatorio (Marcos Propuestos SEC & CFTC)</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {[
                { label: 'Descentralización & Safe Harbor', value: 'Nivel Verde (94%)', desc: 'Sin control centralizado identificable en gobernanza on-chain.', color: 'text-emerald-400' },
                { label: 'Clasificación de Tokenomics', value: 'Utility / Commodity', desc: 'No califica como contrato de inversión bajo el Test de Howey.', color: 'text-indigo-400' },
                { label: 'Exposición Cross-Border', value: '0.00% Fricción KYC', desc: 'Enrutamiento ZKP sin custodia de PII para cumplimiento global.', color: 'text-cyan-400' }
              ].map((card, i) => (
                <div key={i} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/50">{card.label}</div>
                  <div className={cn("text-base font-bold font-mono", card.color)}>{card.value}</div>
                  <div className="text-[10px] text-white/60 pt-1 leading-relaxed">{card.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Filtro de Fuentes */}
        {activeTab === 'FREQUENCY_SOURCES' && (
          <div className="space-y-4">
            <div className="flex justify-between text-xs">
              <span className="text-white/70">Filtro de Frecuencia de Fuentes (Control Soberano sin Perfilamiento):</span>
              <span className="text-indigo-300 font-bold">{frequencySourceFilter}% Precisión</span>
            </div>
            <input 
              type="range"
              min="50"
              max="99"
              value={frequencySourceFilter}
              onChange={e => setFrequencySourceFilter(parseInt(e.target.value))}
              className="w-full accent-indigo-400 cursor-pointer"
            />
            <div className="flex justify-between text-[9px] text-white/40">
              <span>Fuentes Generales</span>
              <span>Filtrado Crítico Exclusivo SEC / CFTC / Federal Register</span>
            </div>
            <div className="p-3 bg-indigo-950/30 border border-indigo-500/20 rounded-xl text-[10px] text-indigo-200/80">
              El usuario selecciona manualmente sus fuentes de telemetría regulatoria. El sistema jamás perfila ni categoriza las consultas del operador en bases de datos comerciales.
            </div>
          </div>
        )}

        {/* Tab 4: Privacidad del Yo */}
        {activeTab === 'ETHICAL_PRIVACY' && (
          <div className="space-y-3">
            <div className="text-xs text-indigo-300 font-bold">Arquitectura de Privacidad Ética ('Acting as a Mirror')</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-indigo-400" />
                  Procesamiento Efímero sin Almacenamiento de Intenciones
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">100% CERO RESIDUOS</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                ReguSentinel opera en contenedores aislados de microservicios. Todas las consultas de impacto regulatorio se procesan en memoria volátil y se descartan inmediatamente tras entregar el veredicto, asegurando que el operador actúe como un espejo sin persistencia de estado personal.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-indigo-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-indigo-400" />
          Roadmap - ReguSentinel AI
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">1. Ingestión Normativa</span>
            Fuentes oficiales y Registro Federal.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">2. Pipeline NLP</span>
            Extracción de insights SEC y CFTC.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">3. Filtro Frecuencia</span>
            Control de entrada sin perfilamiento.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">4. Privacidad del Yo</span>
            Procesamiento de señales sin identidades.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">5. Producción Enterprise</span>
            Visualización de riesgos y cumplimiento.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-indigo-950/90 border border-indigo-500/40 rounded-xl text-indigo-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
