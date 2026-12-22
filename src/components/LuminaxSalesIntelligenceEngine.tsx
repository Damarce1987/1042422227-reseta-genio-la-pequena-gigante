import React, { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  TrendingUp, 
  Layers, 
  Cpu, 
  Database, 
  ShieldCheck, 
  Zap, 
  Activity, 
  Radio, 
  Sliders, 
  MessageSquare, 
  Users, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  Share2, 
  Fingerprint, 
  BarChart3, 
  Mic, 
  Briefcase,
  Target
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxSalesIntelligenceEngine = () => {
  const [activeTab, setActiveTab] = useState<'AGENT_ORCHESTRATOR' | 'PITCH_GENERATOR' | 'VOICE_RAG' | 'PRIVACY_FILTER'>('AGENT_ORCHESTRATOR');
  const [privacyNoiseFilter, setPrivacyNoiseFilter] = useState<number>(90);
  const [selectedAgent, setSelectedAgent] = useState<'CLOSER' | 'PROSPECTOR' | 'INVESTOR_PITCH' | 'OBJECTION_HANDLER'>('CLOSER');
  const [isSimulatingLead, setIsSimulatingLead] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const agentProfiles = {
    CLOSER: {
      name: 'Agent Maverick (High-Ticket Closer)',
      methodology: 'Modelo Brian Tracy + Cierre Consultivo',
      status: 'Activo (LangGraph Ready)',
      metrics: 'Conversión: 38.4% | Ticket Prom: $45,000 USD',
      desc: 'Especialista en identificación de dolor del cliente, generación de urgencia ética y acuerdos win-win de alto valor.'
    },
    PROSPECTOR: {
      name: 'Agent Scout (B2B Lead Qualifier)',
      methodology: 'Scoring Predictivo en Pinecone Vector DB',
      status: 'En Malla NATS',
      metrics: 'Calificación: 92% Precisión | 1,400 Leads/h',
      desc: 'Orquestación de señales en tiempo real para encontrar decisores institucionales y C-Level executives.'
    },
    INVESTOR_PITCH: {
      name: 'Agent Lumina-Pitch (Investor Deck Copilot)',
      methodology: 'Storytelling Financiero + Métricas Dinámicas',
      status: 'Model Fine-Tuned',
      metrics: 'Retención de Atención: 94.2% | ROI Match',
      desc: 'Genera simulaciones interactivas de tracción, tokenomics y proyecciones de gobernanza para VCs y ángeles.'
    },
    OBJECTION_HANDLER: {
      name: 'Agent Aegis (Reframing & Objeciones)',
      methodology: 'RAG Dinámico + Neuro-Persuasión Ética',
      status: 'Memoria Efímera ZK',
      metrics: 'Tasa de Reframing Positivo: 88.7%',
      desc: 'Desactiva fricciones de precios, compliance y tiempos de implementación con datos auditables.'
    }
  };

  const handleSimulateLeadFlow = () => {
    setIsSimulatingLead(true);
    showToast('Orquestando agentes en LangGraph & bus de mensajería NATS...');
    setTimeout(() => {
      setIsSimulatingLead(false);
      showToast('✅ Flujo de venta completado. Propuesta generada y métricas enviadas a PostgreSQL con 0 persistencia de PII.');
    }, 1200);
  };

  const activeAgent = agentProfiles[selectedAgent];

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-amber-950/20 via-black/80 to-black/95 border border-amber-500/30 shadow-[0_20px_60px_rgba(245,158,11,0.2)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-amber-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-amber-700 flex items-center justify-center shadow-lg shrink-0">
            <Bot className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                ORQUESTACIÓN DE AGENTES IA & SALES INTELLIGENCE
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                LANGGRAPH + NATS BUS ACTIVE
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Luminax Sales Intelligence Engine
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">BUS ASÍNCRONO NATS</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-amber-400 font-mono">0.14 ms</span>
              <span className="text-xs font-semibold text-emerald-400">AWS EKS MULTI-REG</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-amber-500/20 text-amber-300 border-amber-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            <Fingerprint className="w-4 h-4 text-amber-400" />
            <span>FIDO2 + BIOMETRÍA</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend', value: 'Next.js 14 + Framer Motion' },
          { icon: Cpu, label: 'Backend & Orchestrator', value: 'FastAPI + LangGraph' },
          { icon: Database, label: 'Vector & Relational', value: 'Pinecone + PostgreSQL' },
          { icon: ShieldCheck, label: 'Auth & Security', value: 'Auth0 + FIDO2 Security Keys' },
          { icon: Radio, label: 'Deployment Infra', value: 'AWS EKS Multi-Region' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-amber-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Control Tabs */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-amber-400" />
            Centro de Operaciones de Inteligencia Comercial
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['AGENT_ORCHESTRATOR', 'PITCH_GENERATOR', 'VOICE_RAG', 'PRIVACY_FILTER'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-amber-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'AGENT_ORCHESTRATOR' ? 'Orquestador de Agentes' : tab === 'PITCH_GENERATOR' ? 'Pitch de Inversor' : tab === 'VOICE_RAG' ? 'Voz & RAG' : 'Privacidad Local'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Orquestador de Agentes */}
        {activeTab === 'AGENT_ORCHESTRATOR' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Agentes Autónomos Coordinados por LangGraph & Metodología Brian Tracy</div>
                <div className="text-[10px] text-white/50">Coordinación de agentes especializados en captación, negociación y cierre institucional.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                4 AGENTES ONLINE
              </span>
            </div>

            {/* Agent Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['CLOSER', 'PROSPECTOR', 'INVESTOR_PITCH', 'OBJECTION_HANDLER'] as const).map(ag => (
                <button
                  key={ag}
                  onClick={() => setSelectedAgent(ag)}
                  className={cn(
                    "p-3 rounded-xl text-left border transition-all cursor-pointer",
                    selectedAgent === ag
                      ? "bg-amber-500/20 border-amber-500/60 shadow-lg text-white"
                      : "bg-white/5 border-white/5 text-white/50 hover:text-white"
                  )}
                >
                  <div className="text-xs font-bold">{agentProfiles[ag].name.split(' (')[0]}</div>
                  <div className="text-[10px] text-amber-300 font-mono mt-0.5">{agentProfiles[ag].name.split(' (')[1]?.replace(')', '')}</div>
                </button>
              ))}
            </div>

            {/* Selected Agent Details */}
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-white font-bold">{activeAgent.name}</span>
                <span className="text-[10px] text-emerald-400 font-bold">{activeAgent.status}</span>
              </div>
              <div className="text-[11px] text-white/70">
                Metodología Base: <strong className="text-amber-300">{activeAgent.methodology}</strong>
              </div>
              <div className="text-[11px] text-white/70">
                Métricas Clave: <strong className="text-cyan-300">{activeAgent.metrics}</strong>
              </div>
              <p className="text-[10px] text-white/50 pt-1 leading-relaxed">
                {activeAgent.desc}
              </p>
            </div>

            {/* Simulation Action */}
            <button
              onClick={handleSimulateLeadFlow}
              disabled={isSimulatingLead}
              className="w-full py-3 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
            >
              <Zap className={cn("w-4 h-4", isSimulatingLead && "animate-spin text-black")} />
              {isSimulatingLead ? "ORQUESTANDO PIPELINE EN LANGGRAPH..." : "SIMULAR FLUJO DE PROSPECCIÓN & CIERRE DE ALTO RENDIMIENTO"}
            </button>
          </div>
        )}

        {/* Tab 2: Pitch de Inversor */}
        {activeTab === 'PITCH_GENERATOR' && (
          <div className="space-y-3">
            <div className="text-xs text-amber-300 font-bold">Dashboard de Investor Pitch & Generación de Métricas Dinámicas</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {[
                { label: 'Ecosistema TAM / SAM', value: '$1.4T USD Global Market', status: 'Verificado por Pinecone RAG', color: 'text-amber-400' },
                { label: 'Proyección de Tracción 24M', value: '14.2x LTV/CAC Ratio', status: 'Simulación Monte Carlo', color: 'text-cyan-400' },
                { label: 'Gobernanza & Retención', value: '99.98% SLA Soberano', status: 'Despliegue EKS Multi-Reg', color: 'text-emerald-400' }
              ].map((card, i) => (
                <div key={i} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/50">{card.label}</div>
                  <div className={cn("text-lg font-bold font-mono", card.color)}>{card.value}</div>
                  <div className="text-[9px] text-white/40">{card.status}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Voz & RAG */}
        {activeTab === 'VOICE_RAG' && (
          <div className="space-y-3">
            <div className="text-xs text-amber-300 font-bold">Módulo de Entrenamiento de Voz y Personalidad con RAG</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1.5">
                <div className="flex items-center gap-2 text-white font-bold">
                  <Mic className="w-4 h-4 text-amber-400" />
                  <span>Síntesis de Tonalidad Ejecutiva</span>
                </div>
                <p className="text-[10px] text-white/50">Modulación adaptativa de cadencia y empatía para llamadas de venta y negociaciones estratégicas.</p>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1.5">
                <div className="flex items-center gap-2 text-white font-bold">
                  <Database className="w-4 h-4 text-cyan-400" />
                  <span>Corpus Vectorizado en Pinecone</span>
                </div>
                <p className="text-[10px] text-white/50">Base de conocimiento enriquecida con casos de éxito, frameworks de objeción y datos de producto en tiempo real.</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Privacidad Local */}
        {activeTab === 'PRIVACY_FILTER' && (
          <div className="space-y-4">
            <div className="flex justify-between text-xs">
              <span className="text-white/70">Filtro de Privacidad Local & Memoria Efímera:</span>
              <span className="text-amber-300 font-bold">{privacyNoiseFilter}% Anonimizado</span>
            </div>
            <input 
              type="range"
              min="50"
              max="99"
              value={privacyNoiseFilter}
              onChange={e => setPrivacyNoiseFilter(parseInt(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="flex justify-between text-[9px] text-white/40">
              <span>Modo Operativo Directo</span>
              <span>Privacy-First Zero Footprint (Memoria Efímera)</span>
            </div>
            <div className="p-3 bg-amber-950/30 border border-amber-500/20 rounded-xl text-[10px] text-amber-200/80">
              Arquitectura 'Privacy-First': Los datos personales y transcripciones se filtran localmente antes de invocar los modelos de lenguaje, manteniendo los metadatos en PostgreSQL y las intenciones de usuario en memoria efímera sin rastros persistentes.
            </div>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-amber-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-400" />
          Roadmap - Luminax Sales Intelligence Engine
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">1. Modelos & Vectores</span>
            Técnicas de venta de alto nivel en Pinecone.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">2. Bus de Eventos NATS</span>
            Comunicación entre agentes y control de privacidad.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">3. Fine-Tuning & RAG</span>
            Corpus especializado en estrategias de venta.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">4. LangGraph Engine</span>
            Manejo de estados y memoria efímera.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">5. Pruebas Piloto</span>
            Validación de pitch y conversión de leads.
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
