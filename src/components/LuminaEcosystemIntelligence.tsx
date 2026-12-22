import React, { useState } from 'react';
import { 
  BrainCircuit, 
  ShieldCheck, 
  LineChart, 
  Sliders, 
  Cpu, 
  Database, 
  Server, 
  Lock, 
  RefreshCw, 
  CheckCircle2, 
  Sparkles, 
  Fingerprint, 
  Radio, 
  Activity, 
  Layers, 
  TrendingUp, 
  Building2, 
  Compass, 
  Zap, 
  Globe, 
  Scale, 
  FileText,
  DollarSign,
  Shield,
  BarChart3
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaEcosystemIntelligence = () => {
  const [activeTab, setActiveTab] = useState<'NEURO_SENTIMENT' | 'UNIFIED_ASSETS' | 'FREQUENCY_FILTER' | 'TREASURY_REPORTS' | 'REGULATORY_SIM'>('NEURO_SENTIMENT');
  const [frequencyFilterHz, setFrequencyFilterHz] = useState(528);
  const [neuroSentimentScore, setNeuroSentimentScore] = useState(88.4);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [telemetry, setTelemetry] = useState({
    treasuryAssetsValue: '$14,892,300.00 USD Activos Bajo Gestión',
    pineconeEmbeddings: '192,400 Embeddings de Sentimiento & Mercado',
    gcpKubernetesCluster: 'GCP GKE: 16 Nodos Auto-escalables Activos',
    auth0Identity: 'Auth0 Soberano: Cifrado E2E & Zero-Knowledge Proofs',
    mirrorPrivacyStatus: 'Mirror Event Bus: Cero Persistencia de Intenciones'
  });

  const [assetPortfolio, setAssetPortfolio] = useState([
    { id: 'AST-IP-01', name: 'Patente Algoritmo de Consenso Bio-Cuántico', category: 'Propiedad Intelectual', valuation: '$6,450,000.00 USD', ytdReturn: '+34.2%', status: 'REGISTRADO_SEGURO', riskScore: 'Bajo' },
    { id: 'AST-FIN-02', name: 'Fondo de Tesorería Estratégica Multi-Moneda', category: 'Tesorería Líquida', valuation: '$4,120,500.00 USD', ytdReturn: '+18.7%', status: 'RECONCILIADO_TIEMPO_REAL', riskScore: 'Mínimo' },
    { id: 'AST-IP-03', name: 'Arquitectura de Privacidad del Yo (Mirror)', category: 'Software & Protocolo', valuation: '$2,850,000.00 USD', ytdReturn: '+42.8%', status: 'CERTIFICADO_CRIPTOGRÁFICO', riskScore: 'Bajo' },
    { id: 'AST-FIN-04', name: 'Reserva Cuántica Colateralizada', category: 'Activos Digitales', valuation: '$1,471,800.00 USD', ytdReturn: '+26.5%', status: 'CUSTODIA_DESCENTRALIZADA', riskScore: 'Moderado' }
  ]);

  const [regulatoryScenarios, setRegulatoryScenarios] = useState([
    { region: 'Unión Europea (MiCA & AI Act)', compliance: '99.2%', impact: 'Favorable (Alineación con Soberanía de Datos)', action: 'Auditoría Continua Activa' },
    { region: 'Estados Unidos (SEC & CFTC Framework)', compliance: '97.8%', impact: 'Neutral-Positivo (Separación Estricta de Utilidad y Seguridad)', action: 'Monitoreo de Enmiendas' },
    { region: 'Asia-Pacífico (MAS Singapur & HKMA)', compliance: '99.5%', impact: 'Óptimo (Facilidad para Hubs de Finanzas Digitales)', action: 'Enrutamiento Prioritario' }
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleRecalculateNeuroCorrelation = () => {
    const newScore = +(84 + Math.random() * 12).toFixed(1);
    setNeuroSentimentScore(newScore);
    setTelemetry(prev => ({
      ...prev,
      treasuryAssetsValue: `$${(14800000 + Math.random() * 250000).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD Activos Bajo Gestión`,
      pineconeEmbeddings: `${(192000 + Math.floor(Math.random() * 3000)).toLocaleString()} Embeddings de Sentimiento & Mercado`
    }));
    showToast('Correlación neuro-algorítmica y sentimiento de mercado actualizados con éxito.');
  };

  return (
    <div className="p-6 rounded-3xl border border-cyan-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-teal-600 to-emerald-700 flex items-center justify-center shadow-lg shrink-0">
            <BrainCircuit className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Lumina Ecosystem Intelligence
            </h3>
            <p className="text-xs text-cyan-400 font-mono">
              SOBERANÍA DE DATOS Y ANÁLISIS CUÁNTICO PARA LA TOMA DE DECISIONES FINANCIERAS AUTÓNOMAS
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 flex items-center gap-1.5 font-bold">
            <ShieldCheck className="w-3.5 h-3.5" /> PRIVACIDAD DEL YO & EVENT-DRIVEN
          </span>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend Stack', value: 'Next.js 15 + Motion' },
          { icon: Cpu, label: 'Backend Microservices', value: 'NestJS + Event-Driven' },
          { icon: Database, label: 'Financial DB & Vectors', value: 'PostgreSQL + Pinecone' },
          { icon: Fingerprint, label: 'Auth & Encryption', value: 'Auth0 + E2E Soberano' },
          { icon: Server, label: 'Cloud Infrastructure', value: 'GCP GKE + CI/CD' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-cyan-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Control Panel Tabs */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-400" />
            Módulos de Inteligencia Financiera & Gobernanza
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['NEURO_SENTIMENT', 'UNIFIED_ASSETS', 'FREQUENCY_FILTER', 'TREASURY_REPORTS', 'REGULATORY_SIM'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all",
                  activeTab === tab ? "bg-cyan-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'NEURO_SENTIMENT' ? 'Neuro-Sentimiento' : tab === 'UNIFIED_ASSETS' ? 'Activos & IP' : tab === 'FREQUENCY_FILTER' ? 'Filtro Frecuencia' : tab === 'TREASURY_REPORTS' ? 'Tesorería' : 'Simulación Regulatoria'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Banner */}
        <div className="bg-white/5 p-3 rounded-lg border border-cyan-500/20 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-cyan-300 font-bold uppercase">Módulo: {activeTab}</span>
            <span className="text-[10px] text-cyan-400">Motor: NestJS Event Bus + Pinecone Vector Core</span>
          </div>
          <div className="text-cyan-100/90 leading-relaxed">
            {activeTab === 'NEURO_SENTIMENT' && "Motor de Neuro-Algoritmos para Correlación de Sentimiento de Mercado: Análisis en tiempo real de flujos de liquidez, sentimiento global y tensores macroeconómicos."}
            {activeTab === 'UNIFIED_ASSETS' && "Dashboard Unificado de Activos Financieros y Propiedad Intelectual: Consolidación de patentes, tesorería líquida, reservas cuánticas y métricas YTD comparativas."}
            {activeTab === 'FREQUENCY_FILTER' && "Filtro de Frecuencia de Datos con Privacidad Ética: Ajuste armónico que previene la persistencia de estados de intención y protege la identidad del usuario."}
            {activeTab === 'TREASURY_REPORTS' && "Automatización de Reportes de Activos y Gestión de Tesorería: Generación instantánea de estados de posición financiera auditados y balances soberanos."}
            {activeTab === 'REGULATORY_SIM' && "Simulación de Impacto Regulatorio mediante Modelos Predictivos: Evaluación preventiva frente a normativas globales (MiCA, SEC, Basel IV, AI Act)."}
          </div>
        </div>

        {/* Tab 1: Neuro-Sentimiento */}
        {activeTab === 'NEURO_SENTIMENT' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Índice Neuro-Algorítmico de Confianza de Mercado</div>
                <div className="text-[10px] text-white/50">Correlación vectorial en tiempo real vía Pinecone + NestJS</div>
              </div>
              <button
                onClick={handleRecalculateNeuroCorrelation}
                className="px-3.5 py-1.5 bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-400 hover:to-teal-500 text-black font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-lg"
              >
                <TrendingUp className="w-3.5 h-3.5" />
                RECALCULAR CORRELACIÓN NEURO-CUÁNTICA
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-2">
                <div className="text-[10px] text-white/50 uppercase">Score de Sentimiento Global</div>
                <div className="text-2xl font-bold text-cyan-300 font-mono">{neuroSentimentScore} / 100</div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-full rounded-full transition-all duration-500" style={{ width: `${neuroSentimentScore}%` }} />
                </div>
                <span className="text-[9px] text-emerald-400 font-bold">Estado: Alta Confianza Expansiva</span>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50 uppercase">Flujos de Capital Cuántico</div>
                <div className="text-xs font-bold text-white font-mono mt-1">Entradas Netas: +$4.8M USD / 24h</div>
                <div className="text-[10px] text-white/60">Volumen procesado sin rastros de telemetría de usuario.</div>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50 uppercase">Alineación de Modelos Predictivos</div>
                <div className="text-xs font-bold text-white font-mono mt-1">Convergencia Tensorial: 99.4%</div>
                <div className="text-[10px] text-white/60">Predicciones macroeconómicas a 30, 90 y 365 días.</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Dashboard Unificado de Activos & IP */}
        {activeTab === 'UNIFIED_ASSETS' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="flex justify-between items-center">
              <div className="text-xs text-cyan-300 font-bold">Activos Financieros, Tesorería & Propiedad Intelectual</div>
              <div className="text-[10px] text-emerald-400 font-bold">Rendimiento Consolidado YTD: +28.6%</div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 text-[10px] uppercase">
                    <th className="py-2 px-2">Código</th>
                    <th className="py-2 px-2">Activo / Patente</th>
                    <th className="py-2 px-2">Categoría</th>
                    <th className="py-2 px-2">Valoración</th>
                    <th className="py-2 px-2">Retorno YTD</th>
                    <th className="py-2 px-2">Riesgo</th>
                    <th className="py-2 px-2">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {assetPortfolio.map((ast) => (
                    <tr key={ast.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-2 px-2 font-bold text-cyan-300">{ast.id}</td>
                      <td className="py-2 px-2 text-white/90 font-medium">{ast.name}</td>
                      <td className="py-2 px-2 text-white/60">{ast.category}</td>
                      <td className="py-2 px-2 font-mono text-emerald-400 font-bold">{ast.valuation}</td>
                      <td className="py-2 px-2 font-mono text-cyan-300 font-bold">{ast.ytdReturn}</td>
                      <td className="py-2 px-2 text-white/70">{ast.riskScore}</td>
                      <td className="py-2 px-2">
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                          {ast.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Filtro de Frecuencia */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-[11px] text-cyan-300">
                <span>Frecuencia Armónica del Filtro de Privacidad:</span>
                <span className="font-bold">{frequencyFilterHz} Hz (Sintonía Ética)</span>
              </div>
              <input 
                type="range" 
                min="432" 
                max="963" 
                value={frequencyFilterHz} 
                onChange={e => setFrequencyFilterHz(parseInt(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-white/40">
                <span>432 Hz (Equilibrio)</span>
                <span>528 Hz (Transformación & ADN)</span>
                <span>639 Hz (Conexión Soberana)</span>
                <span>963 Hz (Consciencia Pura)</span>
              </div>
            </div>
            <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-xs space-y-1">
              <div className="text-cyan-300 font-bold">Privacidad del Yo (Self Privacy Paradigm):</div>
              <p className="text-[10px] text-cyan-100/80 leading-relaxed">
                El flujo de datos se desacopla totalmente de la identidad real del usuario mediante un bus de eventos en memoria sin persistencia de intenciones, asegurando anonimato estricto y total control soberano.
              </p>
            </div>
          </div>
        )}

        {/* Tab 4: Gestión de Tesorería & Reportes */}
        {activeTab === 'TREASURY_REPORTS' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-cyan-300 font-bold">Automatización de Reportes Financieros & Tesorería Soberana:</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-cyan-400">
                  <FileText className="w-4 h-4" />
                  <strong className="text-[11px]">Reporte YTD Automático</strong>
                </div>
                <p className="text-[10px] text-white/60">Generación y firma criptográfica de balances con trazabilidad completa.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-cyan-400">
                  <DollarSign className="w-4 h-4" />
                  <strong className="text-[11px]">Optimización de Tesorería</strong>
                </div>
                <p className="text-[10px] text-white/60">Rebalanceo algorítmico continuo entre liquidez fiduciaria y activos digitales.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-cyan-400">
                  <BarChart3 className="w-4 h-4" />
                  <strong className="text-[11px]">Auditoría Ética PostgreSQL</strong>
                </div>
                <p className="text-[10px] text-white/60">Inmutabilidad en el libro de transacciones con encriptación a nivel de campo.</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Simulación Regulatoria */}
        {activeTab === 'REGULATORY_SIM' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-cyan-300 font-bold">Matriz Predictiva de Impacto Regulatorio Global:</div>
            <div className="space-y-2 text-xs">
              {regulatoryScenarios.map((item, idx) => (
                <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-cyan-200 text-[11px]">{item.region}</div>
                    <div className="text-[10px] text-white/50">{item.impact}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[10px] font-bold shrink-0">
                      Cumplimiento: {item.compliance}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {toastMessage && (
          <div className="p-2.5 bg-cyan-950/60 border border-cyan-500/40 rounded-lg text-cyan-200 text-xs flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3 font-mono">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            Telemetría de Inteligencia Financiera & Cluster GKE
          </span>
          <button
            onClick={() => {
              setTelemetry(prev => ({
                ...prev,
                treasuryAssetsValue: `$${(14900000 + Math.random() * 150000).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD Activos Bajo Gestión`,
                pineconeEmbeddings: `${(192500 + Math.floor(Math.random() * 2000)).toLocaleString()} Embeddings de Sentimiento & Mercado`
              }));
              showToast('Telemetría de Lumina Ecosystem Intelligence actualizada.');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-cyan-500/40 bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            ACTUALIZAR TELEMETRÍA
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Activos Gestionados</div>
            <div className="text-xs font-bold text-cyan-300 truncate">{telemetry.treasuryAssetsValue}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Pinecone Vectors</div>
            <div className="text-xs font-bold text-cyan-300 truncate">{telemetry.pineconeEmbeddings}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">GCP Kubernetes</div>
            <div className="text-xs font-bold text-cyan-300 truncate">{telemetry.gcpKubernetesCluster}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Auth0 Identity</div>
            <div className="text-xs font-bold text-cyan-300 truncate">{telemetry.auth0Identity}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Privacidad Mirror</div>
            <div className="text-xs font-bold text-cyan-300 truncate">{telemetry.mirrorPrivacyStatus}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-cyan-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Compass className="w-4 h-4 text-cyan-400" />
          Roadmap - Lumina Ecosystem Intelligence
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">Fase 1: Ingestión de Datos</span>
            Motor de ingestión para análisis y agregación financiera.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">Fase 2: Etiquetado de Activos</span>
            Módulo de catalogación para activos financieros e IP.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">Fase 3: Métricas & YTD</span>
            Pipeline de visualización comparativa y tendencias de mercado.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">Fase 4: Protección de IP</span>
            Protección de propiedad intelectual mediante registros seguros.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">Fase 5: Privacidad del Yo</span>
            Panel de soberanía de datos sin almacenamiento de intenciones.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-cyan-500/10 flex items-start gap-3 font-mono">
        <Shield className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <strong>Soberanía Ética y Análisis Cuántico:</strong> Lumina Ecosystem Intelligence ejecuta una arquitectura de microservicios distribuida con Event-Driven Design en GCP GKE, garantizando la toma de decisiones autónoma y la total privacidad de los estados de intención mediante el paradigma de Privacidad del Yo.
        </div>
      </div>
    </div>
  );
};
