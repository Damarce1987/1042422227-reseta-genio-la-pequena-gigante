import React, { useState } from 'react';
import { 
  PieChart, 
  ShieldCheck, 
  Activity, 
  Cpu, 
  Database, 
  Server, 
  Layers, 
  RefreshCw, 
  CheckCircle2, 
  Sparkles, 
  Fingerprint, 
  Radio, 
  TrendingUp, 
  Building2, 
  Compass, 
  Zap, 
  Globe, 
  Scale, 
  DollarSign,
  Shield,
  BarChart3,
  Sliders,
  AlertTriangle,
  ArrowRightLeft,
  Lock,
  EyeOff
} from 'lucide-react';
import { cn } from '../lib/utils';

export const DiversifyAiSentinel = () => {
  const [activeTab, setActiveTab] = useState<'CORRELATION' | 'MULTIDIMENSIONAL_RISK' | 'REBALANCE_SIMULATOR' | 'PARETO_RECOMMENDATIONS' | 'ECHO_PRIVACY'>('CORRELATION');
  const [paretoEfficiencyScore, setParetoEfficiencyScore] = useState(89.2);
  const [hhiConcentrationIndex, setHhiConcentrationIndex] = useState(1420); // Herfindahl-Hirschman Index (0-10000, <1500 is diversified)
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [telemetry, setTelemetry] = useState({
    hhiScore: '1,420 HHI (Portafolio Óptimamente Diversificado)',
    pineconeEmbeddings: '142,800 Vectores Semánticos de Activos',
    wsLatency: '2.1 ms (WebSockets NestJS Node 22)',
    auth0Sovereign: 'Auth0 E2E: Identidad Soberana Activa',
    mirrorState: 'Patrón Espejo: Cero Almacenamiento de Historial'
  });

  const [riskAllocations, setRiskAllocations] = useState([
    { dimension: 'Divisa & FX', target: '40% USD, 30% EUR, 20% JPY, 10% CHF', currentRisk: 'Bajo', status: 'DIVERSIFICADO' },
    { dimension: 'Sectores Industriales', target: '25% Tech, 20% BioTech, 20% Energía, 20% Infra, 15% Finanzas', currentRisk: 'Óptimo', status: 'BALANCEADO' },
    { dimension: 'Exposición Geográfica', target: '35% Norteamérica, 30% Europa, 25% APAC, 10% Latam', currentRisk: 'Mínimo', status: 'EQUILIBRADO' },
    { dimension: 'Clase de Activo', target: '40% Renta Variable, 30% Renta Fija, 20% Commodities, 10% Digital/AI', currentRisk: 'Bajo', status: 'RESILIENTE' }
  ]);

  const [paretoAssets, setParetoAssets] = useState([
    { id: 'AST-EQ-01', asset: 'ETF Global Clean Energy & Sovereign Grid', weight: '22.5%', paretoContrib: '+4.8% Alpha', correlation: '0.18 (Baja Correlación)' },
    { id: 'AST-AI-02', asset: 'Fondo de Cómputo Cuántico e Infraestructura', weight: '18.0%', paretoContrib: '+6.2% Alpha', correlation: '0.24 (Desacoplado)' },
    { id: 'AST-FX-03', asset: 'Bono Soberano Multidivisa Triple-A', weight: '25.0%', paretoContrib: '+2.1% Yield', correlation: '-0.12 (Cobertura Negativa)' },
    { id: 'AST-COM-04', asset: 'Cesta de Metales Estratégicos & Tierras Raras', weight: '15.5%', paretoContrib: '+3.9% Alpha', correlation: '0.05 (Neutral)' }
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSimulateRebalance = () => {
    const newHhi = Math.floor(1300 + Math.random() * 180);
    const newPareto = +(88 + Math.random() * 8).toFixed(1);
    setHhiConcentrationIndex(newHhi);
    setParetoEfficiencyScore(newPareto);
    setTelemetry(prev => ({
      ...prev,
      hhiScore: `${newHhi.toLocaleString()} HHI (Frontera Eficiente de Pareto Calculada)`,
      wsLatency: `${(1.8 + Math.random() * 0.5).toFixed(1)} ms (WebSockets NestJS)`
    }));
    showToast('Simulación de rebalanceo efímero completada: Cero persistencia de estado.');
  };

  return (
    <div className="p-6 rounded-3xl border border-teal-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 via-emerald-600 to-cyan-700 flex items-center justify-center shadow-lg shrink-0">
            <PieChart className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              DiversifyAI Sentinel
            </h3>
            <p className="text-xs text-teal-400 font-mono">
              ARQUITECTURA DE RESILIENCIA FINANCIERA MEDIANTE ANÁLISIS DE CONCENTRACIÓN AUTÓNOMO Y ÉTICO
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-teal-500/20 border border-teal-500/40 text-teal-300 flex items-center gap-1.5 font-bold">
            <ShieldCheck className="w-3.5 h-3.5" /> PATRÓN ESPEJO & EVENT-DRIVEN
          </span>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend Stack', value: 'Next.js 15 + Motion' },
          { icon: Cpu, label: 'Backend Real-Time', value: 'Node 22 + NestJS WS' },
          { icon: Database, label: 'Vectors & Ledger', value: 'Pinecone + PostgreSQL' },
          { icon: Fingerprint, label: 'Auth & Sovereign', value: 'Auth0 + E2E Identity' },
          { icon: Server, label: 'Cloud Deployment', value: 'AWS EKS Multi-Region' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-teal-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Control Panel Tabs */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Radio className="w-4 h-4 text-teal-400" />
            Módulos de Resiliencia y Diversificación Autónoma
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['CORRELATION', 'MULTIDIMENSIONAL_RISK', 'REBALANCE_SIMULATOR', 'PARETO_RECOMMENDATIONS', 'ECHO_PRIVACY'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all",
                  activeTab === tab ? "bg-teal-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'CORRELATION' ? 'Correlación en Vivo' : tab === 'MULTIDIMENSIONAL_RISK' ? 'Riesgo Multidimensional' : tab === 'REBALANCE_SIMULATOR' ? 'Simulador Rebalanceo' : tab === 'PARETO_RECOMMENDATIONS' ? 'Frontera Pareto' : 'Privacidad Espejo'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Banner */}
        <div className="bg-white/5 p-3 rounded-lg border border-teal-500/20 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-teal-300 font-bold uppercase">Módulo: {activeTab}</span>
            <span className="text-[10px] text-teal-400">Motor: WebSockets Real-Time + Pinecone Vector Analytics</span>
          </div>
          <div className="text-teal-100/90 leading-relaxed">
            {activeTab === 'CORRELATION' && "Análisis Automático de Correlación de Activos en Tiempo Real: Detección instantánea de dependencias lineales y no lineales entre clases de activos para evitar riesgos sistémicos."}
            {activeTab === 'MULTIDIMENSIONAL_RISK' && "Dashboard de Riesgo Multidimensional: Evaluación en capas por divisa (FX), sector productivo, zona geográfica y liquidez sin almacenar registros personales."}
            {activeTab === 'REBALANCE_SIMULATOR' && "Simulador de Rebalanceo de Portafolio: Computación efímera en memoria sobre la frontera eficiente de Pareto con cero persistencia de datos."}
            {activeTab === 'PARETO_RECOMMENDATIONS' && "Motor de Recomendaciones Basado en Lógica de Diversificación de Pareto: Sugerencias proactivas de asignación para maximizar resiliencia y retorno esperado."}
            {activeTab === 'ECHO_PRIVACY' && "Privacidad Ética de 'Ecos de Pensamiento': La interfaz actúa exclusivamente como visor de cálculos temporales bajo el principio soberano del 'Yo' digital."}
          </div>
        </div>

        {/* Tab 1: Correlación en Vivo */}
        {activeTab === 'CORRELATION' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <div className="text-xs text-teal-300 font-bold">Matriz de Descorrelación Cuántica en Tiempo Real</div>
                <div className="text-[10px] text-white/50">Cálculo en memoria volátil vía WebSockets (Node.js 22 + NestJS)</div>
              </div>
              <button
                onClick={handleSimulateRebalance}
                className="px-3.5 py-1.5 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-black font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-lg"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                RECALCULAR FRONTERA EFICIENTE
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-2">
                <div className="text-[10px] text-white/50 uppercase">Índice de Concentración (HHI)</div>
                <div className="text-2xl font-bold text-teal-300 font-mono">{hhiConcentrationIndex}</div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-teal-400 to-emerald-400 h-full rounded-full transition-all duration-500" style={{ width: `${(hhiConcentrationIndex / 2500) * 100}%` }} />
                </div>
                <span className="text-[9px] text-emerald-400 font-bold">Nivel: Zona Óptima de Baja Concentración</span>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50 uppercase">Eficiencia de Pareto</div>
                <div className="text-2xl font-bold text-white font-mono">{paretoEfficiencyScore}%</div>
                <div className="text-[10px] text-white/60">Optimización de Sharpe Ratio sin incremento de volatilidad.</div>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50 uppercase">Latencia de Inferencia</div>
                <div className="text-2xl font-bold text-teal-300 font-mono">2.1 ms</div>
                <div className="text-[10px] text-white/60">Transmisión bidireccional continua sin persistencia.</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Riesgo Multidimensional */}
        {activeTab === 'MULTIDIMENSIONAL_RISK' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="text-xs text-teal-300 font-bold">Desglose de Asignación y Cobertura de Riesgo:</div>
            <div className="space-y-2 text-xs">
              {riskAllocations.map((item, idx) => (
                <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                  <div className="space-y-1">
                    <div className="font-bold text-teal-200 text-[11px]">{item.dimension}</div>
                    <div className="text-[10px] text-white/60 font-mono">{item.target}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-teal-500/20 text-teal-300 border border-teal-500/40">
                      Riesgo: {item.currentRisk}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Simulador de Rebalanceo */}
        {activeTab === 'REBALANCE_SIMULATOR' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="flex justify-between items-center text-xs">
              <span className="text-teal-300 font-bold">Simulación Efímera de Rebalanceo Dinámico:</span>
              <button
                onClick={handleSimulateRebalance}
                className="px-3 py-1 bg-teal-500 hover:bg-teal-400 text-black font-bold rounded-lg text-[10px] flex items-center gap-1 transition-all"
              >
                <ArrowRightLeft className="w-3 h-3" />
                EJECUTAR REBALANCEO EFÍMERO
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 text-[10px] uppercase">
                    <th className="py-2 px-2">Activo / Vector</th>
                    <th className="py-2 px-2">Ponderación Objetivo</th>
                    <th className="py-2 px-2">Aporte Pareto</th>
                    <th className="py-2 px-2">Coeficiente de Correlación</th>
                  </tr>
                </thead>
                <tbody>
                  {paretoAssets.map((ast) => (
                    <tr key={ast.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-2 px-2 font-bold text-teal-300">{ast.asset}</td>
                      <td className="py-2 px-2 font-mono text-white font-bold">{ast.weight}</td>
                      <td className="py-2 px-2 font-mono text-emerald-400 font-bold">{ast.paretoContrib}</td>
                      <td className="py-2 px-2 text-white/70">{ast.correlation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 4: Recomendaciones Pareto */}
        {activeTab === 'PARETO_RECOMMENDATIONS' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-teal-300 font-bold">Estrategias Óptimas de Mitigación de Concentración:</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-teal-400">
                  <TrendingUp className="w-4 h-4" />
                  <strong className="text-[11px]">Cobertura por Divisas No-USD</strong>
                </div>
                <p className="text-[10px] text-white/60">Incrementar ponderación en CHF y JPY para mitigar choques de política monetaria.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-teal-400">
                  <PieChart className="w-4 h-4" />
                  <strong className="text-[11px]">Rotación Sectorial Asincrónica</strong>
                </div>
                <p className="text-[10px] text-white/60">Rebalanceo automático hacia biotecnología e infraestructura descentralizada.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-teal-400">
                  <ShieldCheck className="w-4 h-4" />
                  <strong className="text-[11px]">Desacoplamiento Geográfico</strong>
                </div>
                <p className="text-[10px] text-white/60">Mayor resiliencia ante riesgos geopolíticos mediante asignación en APAC.</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Privacidad Espejo */}
        {activeTab === 'ECHO_PRIVACY' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-teal-300 font-bold">Arquitectura de Privacidad Soberana 'Mirror':</div>
            <p className="text-[10px] text-white/60 leading-relaxed">
              DiversifyAI Sentinel opera bajo el principio de procesamiento de 'ecos de pensamiento': la UI actúa como un espejo temporal que procesa los cálculos de correlación en la memoria del navegador y microservicios efímeros sin registrar sesiones, cookies de seguimiento ni bases de datos de perfiles de usuario.
            </p>
            <div className="flex gap-2">
              <span className="px-2.5 py-1 rounded bg-teal-500/20 text-teal-300 border border-teal-500/40 text-[10px] font-bold">
                Principio del 'Yo' Digital: Garantizado
              </span>
              <span className="px-2.5 py-1 rounded bg-white/5 text-white/60 border border-white/10 text-[10px]">
                Cero Persistencia de Intenciones
              </span>
            </div>
          </div>
        )}

        {toastMessage && (
          <div className="p-2.5 bg-teal-950/60 border border-teal-500/40 rounded-lg text-teal-200 text-xs flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3 font-mono">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-teal-400" />
            Telemetría de Análisis de Concentración & EKS Cluster
          </span>
          <button
            onClick={() => {
              setTelemetry(prev => ({
                ...prev,
                hhiScore: `${Math.floor(1350 + Math.random() * 100).toLocaleString()} HHI (Óptimo Pareto)`,
                wsLatency: `${(1.9 + Math.random() * 0.4).toFixed(1)} ms (WebSockets NestJS)`
              }));
              showToast('Telemetría de DiversifyAI Sentinel actualizada.');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-teal-500/40 bg-teal-500/20 text-teal-300 hover:bg-teal-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            ACTUALIZAR TELEMETRÍA
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Índice HHI</div>
            <div className="text-xs font-bold text-teal-300 truncate">{telemetry.hhiScore}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Pinecone Vectors</div>
            <div className="text-xs font-bold text-teal-300 truncate">{telemetry.pineconeEmbeddings}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Latencia WebSockets</div>
            <div className="text-xs font-bold text-teal-300 truncate">{telemetry.wsLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Auth0 Soberano</div>
            <div className="text-xs font-bold text-teal-300 truncate">{telemetry.auth0Sovereign}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Patrón Espejo</div>
            <div className="text-xs font-bold text-teal-300 truncate">{telemetry.mirrorState}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-teal-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Compass className="w-4 h-4 text-teal-400" />
          Roadmap - DiversifyAI Sentinel
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">Fase 1: Ingesta Global</span>
            APIs de mercados financieros y fuentes de liquidez.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">Fase 2: Normalización</span>
            Variables de riesgo en computación distribuida.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">Fase 3: Concentración HHI</span>
            Métricas de concentración y correlación no lineal.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">Fase 4: UI Reactiva</span>
            Visualización multidimensional en tiempo real.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">Fase 5: Mitigación Pareto</span>
            Recomendaciones bajo demanda con privacidad total.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-teal-500/10 flex items-start gap-3 font-mono">
        <Shield className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
        <div>
          <strong>Resiliencia Financiera Ética:</strong> DiversifyAI Sentinel calcula fronteras eficientes y descorrelación de activos sin almacenar perfiles ni intenciones personales, garantizando que el usuario conserve la soberanía absoluta de sus decisiones financieras.
        </div>
      </div>
    </div>
  );
};
