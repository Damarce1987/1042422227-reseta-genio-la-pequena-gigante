import React, { useState } from 'react';
import { 
  Sparkles, 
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
  RefreshCw, 
  Lock, 
  KeyRound, 
  BarChart3, 
  Share2, 
  Globe, 
  Scale, 
  ArrowRightLeft, 
  TrendingUp, 
  Compass, 
  EyeOff, 
  Fingerprint, 
  Terminal, 
  Server, 
  Award, 
  Building2,
  TrendingDown,
  DollarSign
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaXEcosystemEngine = () => {
  const [activeTab, setActiveTab] = useState<'SYNTHESIS_ENGINE' | 'FREQUENCY_FILTER' | 'SELF_PRIVACY' | 'EXECUTIVE_BRAND' | 'ECHO_ARCHITECTURE'>('SYNTHESIS_ENGINE');
  const [frequencyValue, setFrequencyValue] = useState<number>(92);
  const [isSynthesizing, setIsSynthesizing] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleTriggerSynthesis = () => {
    setIsSynthesizing(true);
    showToast('Ejecutando Synthesis Engine: Sincronizando con CoinMarketCap & Finance feeds...');
    setTimeout(() => {
      setIsSynthesizing(false);
      showToast('✅ Síntesis completada: Vectores en Pinecone actualizados, métricas de visibilidad consolidadas en Edge.');
    }, 1200);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-cyan-950/30 via-black/85 to-black/95 border border-cyan-500/30 shadow-[0_20px_60px_rgba(6,182,212,0.18)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-cyan-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 via-teal-500 to-blue-600 flex items-center justify-center shadow-lg shrink-0">
            <Sparkles className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30">
                LUMINAX ECOSYSTEM
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                EDGE SERVERLESS COMPUTING
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              LuminaX Ecosystem
            </h3>
            <p className="text-xs text-white/60">El motor de síntesis de identidad y visibilidad técnica.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">VECTOR DATABASE</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-cyan-400 font-mono">Pinecone</span>
              <span className="text-xs font-semibold text-emerald-400">ECOS 1536-D</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-cyan-500/20 text-cyan-300 border-cyan-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>CLERK ZK-AUTH</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Framework', value: 'Next.js + Tailwind + Motion' },
          { icon: Cpu, label: 'Backend Runtime', value: 'Node.js Serverless (TS)' },
          { icon: Database, label: 'Vector Database', value: 'Pinecone (Ecos de Pensamiento)' },
          { icon: ShieldCheck, label: 'Auth Security', value: 'Clerk con Zero-Knowledge' },
          { icon: Server, label: 'Deployment Infra', value: 'Vercel Enterprise Edge' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-cyan-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Control Console */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            Panel Ejecutivo de Síntesis y Visibilidad Técnica
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['SYNTHESIS_ENGINE', 'FREQUENCY_FILTER', 'SELF_PRIVACY', 'EXECUTIVE_BRAND', 'ECHO_ARCHITECTURE'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-cyan-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'SYNTHESIS_ENGINE' ? 'Synthesis Engine' : tab === 'FREQUENCY_FILTER' ? 'Filtro Frecuencia' : tab === 'SELF_PRIVACY' ? 'Privacidad del Yo' : tab === 'EXECUTIVE_BRAND' ? 'Panel de Marca' : 'Arquitectura Ecos'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Synthesis Engine */}
        {activeTab === 'SYNTHESIS_ENGINE' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Synthesis Engine impulsado por IA para Análisis de Mercado en Tiempo Real</div>
                <div className="text-[10px] text-white/50">Integración directa con oráculos financieros, CoinMarketCap y telemetría de activos.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                LIVE MARKET FEED
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { name: 'Índice de Visibilidad Tecnológica', val: '98.4 / 100', trend: '+14.2%', note: 'Consolidación de autoridad ejecutiva', positive: true },
                { name: 'Sincronía de Liquidez Global', val: '$2.84B USD', trend: '+8.7%', note: 'Volumen indexado en Pinecone', positive: true },
                { name: 'Latencia Edge Serverless', val: '18 ms', trend: '-35%', note: 'Vercel Edge Global Network', positive: true }
              ].map((metric, idx) => (
                <div key={idx} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1.5">
                  <div className="text-[10px] text-white/50">{metric.name}</div>
                  <div className="text-lg font-bold font-mono text-cyan-400 flex items-center justify-between">
                    <span>{metric.val}</span>
                    <span className="text-xs text-emerald-400 flex items-center gap-0.5">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {metric.trend}
                    </span>
                  </div>
                  <div className="text-[9px] text-white/40">{metric.note}</div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-cyan-950/20 border border-cyan-500/20 rounded-xl flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span className="text-white/80">Conectores de Datos Activos:</span>
                <span className="text-cyan-300 font-bold">CoinMarketCap API • Yahoo Finance • Pinecone Vector Store</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-mono font-bold">ESTADO ÓPTIMO</span>
            </div>
          </div>
        )}

        {/* Tab 2: Filtro de Frecuencia */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-3">
            <div className="text-xs text-cyan-300 font-bold">Filtro de Frecuencia para Control Granular del Flujo de Datos</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <p className="text-[11px] text-white/60 leading-relaxed">
                Permite al usuario modular con precisión qué porcentaje de telemetría y flujo de información ingresa o egresa de su nodo central de identidad digital.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 bg-black/40 rounded-lg border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/50">Frecuencia de Absorción</div>
                  <div className="text-base font-bold text-cyan-400 font-mono">{frequencyValue}% Filtrado Activo</div>
                  <div className="text-[9px] text-white/40">Aísla el ruido externo antes de vectorizar en Pinecone.</div>
                </div>
                <div className="p-3 bg-black/40 rounded-lg border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/50">Capa de Orquestación</div>
                  <div className="text-base font-bold text-emerald-400 font-mono">Zero Intent Retention</div>
                  <div className="text-[9px] text-white/40">Garantiza total soberanía frente a redes públicas.</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Privacidad del Yo */}
        {activeTab === 'SELF_PRIVACY' && (
          <div className="space-y-3">
            <div className="text-xs text-cyan-300 font-bold">Privacidad del Yo mediante Procesamiento Local (Edge Computing)</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-cyan-400" />
                  Blindaje del Núcleo de Identidad Soberana
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">EDGE LOCAL EXECUTION</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Los cálculos de identidad y razonamiento se procesan en nodos perimetrales (Edge) sin almacenar perfiles psicológicos, intenciones del usuario ni historiales no autorizados.
              </p>
            </div>
          </div>
        )}

        {/* Tab 4: Panel de Marca */}
        {activeTab === 'EXECUTIVE_BRAND' && (
          <div className="space-y-3">
            <div className="text-xs text-cyan-300 font-bold">Panel de Marca Dinámico para Narrativa Ejecutiva</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Autoridad de Marca</div>
                <div className="text-base font-bold text-white font-mono">Nivel Soberano</div>
                <div className="text-[9px] text-cyan-300">Posicionamiento en mercados de alto valor</div>
              </div>
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Vectorización Narrativa</div>
                <div className="text-base font-bold text-white font-mono">100% Coherente</div>
                <div className="text-[9px] text-emerald-300">Indexado en Pinecone sin sesgo</div>
              </div>
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Alcance Multi-Dispositivo</div>
                <div className="text-base font-bold text-white font-mono">Cross-Device Gateway</div>
                <div className="text-[9px] text-purple-300">Sincronización segura vía Clerk</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Arquitectura de Ecos */}
        {activeTab === 'ECHO_ARCHITECTURE' && (
          <div className="space-y-3">
            <div className="text-xs text-cyan-300 font-bold">Arquitectura de Ecos: Almacenamiento No Persistente de Intenciones</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Fingerprint className="w-4 h-4 text-cyan-400" />
                  Ecos de Pensamiento en Base de Datos Vectorial (Pinecone)
                </span>
                <span className="text-[10px] text-cyan-300 font-mono font-bold">EVENT-DRIVEN ARCHITECTURE</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                El sistema transforma las intenciones en ecos de cómputo efímeros que se descartan una vez ejecutada la síntesis analítica, preservando intacta la privacidad soberana del usuario.
              </p>
            </div>
          </div>
        )}

        {/* Synthesis Action Button */}
        <button
          onClick={handleTriggerSynthesis}
          disabled={isSynthesizing}
          className="w-full py-3 bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
        >
          <Zap className={cn("w-4 h-4", isSynthesizing && "animate-spin text-black")} />
          {isSynthesizing ? "SINTETIZANDO EN EDGE SERVERLESS (PINECONE VECTORS)..." : "EJECUTAR SYNTHESIS ENGINE & ANÁLISIS DE MERCADO EN TIEMPO REAL"}
        </button>

        {/* Frequency Slider */}
        <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-white/70">Control Granular del Filtro de Frecuencia:</span>
            <span className="text-cyan-300 font-bold">{frequencyValue}% Blindaje</span>
          </div>
          <input 
            type="range"
            min="40"
            max="99"
            value={frequencyValue}
            onChange={e => setFrequencyValue(parseInt(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-white/40">
            <span>Mayor Apertura de Flujo Externo</span>
            <span>Máximo Aislamiento de Privacidad del Yo</span>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-cyan-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-cyan-400" />
          Roadmap - LuminaX Ecosystem
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">1. LuminaX Core</span>
            Configuración del entorno seguro de datos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">2. Motor de Síntesis</span>
            Conexión a CoinMarketCap & Finance feeds.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">3. Panel de Marca</span>
            Despliegue de identidad y narrativa ejecutiva.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">4. Privacidad del Yo</span>
            Integración del filtro de frecuencia.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">5. Cross-Device</span>
            Consolidación mediante API Gateways seguras.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-cyan-950/90 border border-cyan-500/40 rounded-xl text-cyan-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
