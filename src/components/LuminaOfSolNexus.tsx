import React, { useState, useEffect } from 'react';
import { 
  Globe, 
  Coins, 
  Bot, 
  ShieldCheck, 
  Cpu, 
  Database, 
  Sliders, 
  TrendingUp, 
  Zap, 
  Layers, 
  Server, 
  Key, 
  Activity, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRightLeft, 
  Radar, 
  Radio, 
  Lock, 
  Clock, 
  FileCode2, 
  Sparkles, 
  Flame, 
  DollarSign, 
  Compass, 
  Scale, 
  EyeOff,
  BarChart3,
  Network
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaOfSolNexus = () => {
  const [activeTab, setActiveTab] = useState<'TOKENIZATION_300' | 'AI_AGENTS' | 'GEOPOLITICAL_DASH' | 'FREQUENCY_FILTER' | 'CROSS_CHAIN'>('TOKENIZATION_300');
  
  // Dynamic 300-point Tokenization Simulator
  const [pointsAllocated, setPointsAllocated] = useState<number>(300);
  const [royaltyDistribution, setRoyaltyDistribution] = useState({
    creatorsPool: 120,
    ecosystemLiquidity: 90,
    sovereignTreasury: 60,
    validatorStaking: 30
  });

  // Frequency Isolation Filter State
  const [frequencyIsolation, setFrequencyIsolation] = useState<number>(96);

  // Geopolitical Risk Indicators
  const [selectedRegion, setSelectedRegion] = useState<'GLOBAL' | 'LATAM' | 'EMEA' | 'APAC' | 'NA'>('GLOBAL');
  const [countryRiskIndex, setCountryRiskIndex] = useState({
    sovereigntyScore: '94.8/100',
    regulatoryStability: 'A+ (ZKP Compliant)',
    liquidityResilience: '99.98%',
    geopoliticalIndex: 'Low Vulnerability (Decentralized Multi-Node)'
  });

  // Interactive AI Agent State
  const [agentStatus, setAgentStatus] = useState<'BALANCED' | 'DEFENSIVE' | 'EXPANSIVE'>('BALANCED');
  const [auditRunning, setAuditRunning] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const handleRecalculateRoyalties = () => {
    showToast('⚖️ Recalculando asignación dinámica de los 300 puntos en smart contracts de Rust...');
    setTimeout(() => {
      showToast('✅ Modelo de regalías 300 Puntos sincronizado con TimescaleDB y Smart Accounts.');
    }, 1200);
  };

  const handleTriggerAIAudit = () => {
    setAuditRunning(true);
    showToast('🤖 Agentes autónomos de IA ejecutando análisis determinista de liquidez cross-chain...');
    setTimeout(() => {
      setAuditRunning(false);
      showToast('🛡️ Auditoría certificada completada: 0 riesgos de descolateralización detectados.');
    }, 1400);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-amber-950/35 via-black/85 to-black/95 border border-amber-500/30 shadow-[0_20px_60px_rgba(245,158,11,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-amber-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-600 to-yellow-600 flex items-center justify-center shadow-lg shrink-0">
            <Globe className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                SOVEREIGN ASSETS & GEOPOLITICAL AI
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                300 POINTS TOKENIZATION • ZKP SMART ACCOUNTS
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              LuminaOfSol Nexus
            </h3>
            <p className="text-xs text-white/60">Arquitectura soberana de activos tokenizados e inteligencia geopolítica.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">MOTOR DE TOKENIZACIÓN</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-amber-400 font-mono">300 Puntos</span>
              <span className="text-xs font-semibold text-emerald-400">100% Asignados</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-amber-500/20 text-amber-300 border-amber-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>ZKP SOVEREIGN</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Next.js 15 (RSC) + Tailwind' },
          { icon: Cpu, label: 'Backend Execution', value: 'Rust Microservices (Deterministic)' },
          { icon: Database, label: 'Time-Series Engine', value: 'PostgreSQL + TimescaleDB' },
          { icon: Lock, label: 'Auth & Identity', value: 'Zero-Knowledge Proofs + Smart Accounts' },
          { icon: Server, label: 'Deployment Infra', value: 'Sovereign Multi-Nodes & K8s' },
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
            Consola Operativa LuminaOfSol
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['TOKENIZATION_300', 'AI_AGENTS', 'GEOPOLITICAL_DASH', 'FREQUENCY_FILTER', 'CROSS_CHAIN'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-amber-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'TOKENIZATION_300' ? '🪙 Tokenización 300 Pts' : 
                 tab === 'AI_AGENTS' ? '🤖 Agentes IA de Riesgo' : 
                 tab === 'GEOPOLITICAL_DASH' ? '🌍 Inteligencia Geopolítica' : 
                 tab === 'FREQUENCY_FILTER' ? '📡 Filtro de Frecuencia' : '⚡ Interoperabilidad Cross-Chain'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Tokenización Dinámica de Regalías (300 Puntos) */}
        {activeTab === 'TOKENIZATION_300' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Sistema de Tokenización Dinámica de Regalías (300 Puntos de Valor)</div>
                <div className="text-[10px] text-white/50">Distribución determinista en smart contracts de Rust con registro inmutable en TimescaleDB.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                ACTIVE REPARTITION (300/300)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Pool de Creadores & Artistas</div>
                <div className="text-xl font-bold text-amber-400 font-mono flex items-center justify-between">
                  <span>{royaltyDistribution.creatorsPool} Pts</span>
                  <span className="text-xs text-white/60">40.0%</span>
                </div>
                <div className="text-[9px] text-white/40">Liquidación en tiempo real por streaming</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Liquidez de Ecosistema</div>
                <div className="text-xl font-bold text-yellow-400 font-mono flex items-center justify-between">
                  <span>{royaltyDistribution.ecosystemLiquidity} Pts</span>
                  <span className="text-xs text-white/60">30.0%</span>
                </div>
                <div className="text-[9px] text-white/40">AMM Cross-Chain de bajo slippage</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Tesorería Soberana</div>
                <div className="text-xl font-bold text-orange-400 font-mono flex items-center justify-between">
                  <span>{royaltyDistribution.sovereignTreasury} Pts</span>
                  <span className="text-xs text-white/60">20.0%</span>
                </div>
                <div className="text-[9px] text-white/40">Fondo de reserva y estabilización</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Staking de Validadores</div>
                <div className="text-xl font-bold text-emerald-400 font-mono flex items-center justify-between">
                  <span>{royaltyDistribution.validatorStaking} Pts</span>
                  <span className="text-xs text-white/60">10.0%</span>
                </div>
                <div className="text-[9px] text-white/40">Incentivos de consenso descentralizado</div>
              </div>
            </div>

            <div className="p-4 bg-amber-950/30 rounded-xl border border-amber-500/20 text-xs space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-amber-200 font-bold flex items-center gap-1.5">
                  <Coins className="w-4 h-4 text-amber-400" />
                  Mecanismo de Conversión y Emisión de Activos Tokenizados
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">100% DETERMINISTIC RUST SMART CONTRACT</span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                Cada unidad de valor tokenizada representa una fracción auditable en el ledger distribuido, asegurando que los 300 puntos se rebalanceen de forma autónoma sin intermediarios financieros centralizados.
              </p>
              <button
                onClick={handleRecalculateRoyalties}
                className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
              >
                <RefreshCw className="w-4 h-4 text-black" />
                RECALCULAR Y EMITIR COMPROBANTE ZK-ROYALTIES
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Agentes Autónomos de IA para Gestión de Riesgos y Liquidez */}
        {activeTab === 'AI_AGENTS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Agentes Autónomos de IA para Gestión de Riesgos y Liquidez de Mercado</div>
                <div className="text-[10px] text-white/50">Modelos de IA certificados que optimizan curvas de liquidez y previenen liquidaciones abruptas.</div>
              </div>
              <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                ACTIVE AI RISK SENTINEL
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Modo de Agente Activo</div>
                <div className="text-lg font-bold text-amber-400 font-mono flex items-center justify-between">
                  <span>{agentStatus}</span>
                  <Bot className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-[9px] text-white/40">Auto-rebalanceo adaptativo</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Mitigación de Impermanent Loss</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">98.4% Cobertura</div>
                <div className="text-[9px] text-white/40">Cobertura dinámica con spreads variables</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Frecuencia de Inferencia IA</div>
                <div className="text-lg font-bold text-white font-mono">10 ms (Rust Sub-engine)</div>
                <div className="text-[9px] text-amber-300">Auditoría certificada en tiempo real</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={() => setAgentStatus('DEFENSIVE')}
                className={cn(
                  "flex-1 py-2.5 font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer",
                  agentStatus === 'DEFENSIVE' ? "bg-amber-500 text-black shadow" : "bg-white/10 text-white hover:bg-white/20"
                )}
              >
                MODO DEFENSIVO (ALTO RIESGO)
              </button>
              <button
                onClick={() => setAgentStatus('BALANCED')}
                className={cn(
                  "flex-1 py-2.5 font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer",
                  agentStatus === 'BALANCED' ? "bg-amber-500 text-black shadow" : "bg-white/10 text-white hover:bg-white/20"
                )}
              >
                MODO BALANCEADO (ÓPTIMO)
              </button>
              <button
                onClick={handleTriggerAIAudit}
                disabled={auditRunning}
                className="flex-1 py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                <Sparkles className={cn("w-4 h-4 text-black", auditRunning && "animate-spin")} />
                {auditRunning ? "AUDITANDO CURVAS..." : "EJECUTAR AUDITORÍA DE LIQUIDEZ"}
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Dashboard de Inteligencia Geopolítica y Análisis de Riesgo País */}
        {activeTab === 'GEOPOLITICAL_DASH' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Dashboard de Inteligencia Geopolítica & Riesgo País</div>
                <div className="text-[10px] text-white/50">Mapeo de variables regulatorias, fluctuaciones macroeconómicas y soberanía de datos por nodo.</div>
              </div>
              <div className="flex gap-1">
                {(['GLOBAL', 'LATAM', 'EMEA', 'APAC', 'NA'] as const).map(reg => (
                  <button
                    key={reg}
                    onClick={() => setSelectedRegion(reg)}
                    className={cn(
                      "px-2 py-0.5 text-[9px] rounded font-bold cursor-pointer transition-all",
                      selectedRegion === reg ? "bg-amber-500 text-black" : "bg-white/5 text-white/60 hover:text-white"
                    )}
                  >
                    {reg}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                <div className="text-xs font-bold text-amber-300 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-amber-400" />
                  Indicador de Soberanía Financiera ({selectedRegion})
                </div>
                <div className="space-y-1.5 text-[11px] text-white/70">
                  <div className="flex justify-between">
                    <span>Puntuación de Soberanía:</span>
                    <strong className="text-emerald-400">{countryRiskIndex.sovereigntyScore}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Estabilidad Regulatoria ZKP:</span>
                    <strong className="text-white">{countryRiskIndex.regulatoryStability}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Resiliencia de Nodos:</span>
                    <strong className="text-amber-300">{countryRiskIndex.liquidityResilience}</strong>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                <div className="text-xs font-bold text-amber-300 flex items-center gap-2">
                  <Radar className="w-4 h-4 text-yellow-400" />
                  Matriz de Detección de Fricción Geopolítica
                </div>
                <p className="text-[10px] text-white/60 leading-relaxed">
                  Los datos geoespaciales y los flujos financieros se correlacionan con eventos de sanción y volatilidad cambiaria para aislar preventivamente los canales de liquidación.
                </p>
                <div className="text-[9px] text-emerald-400 font-bold bg-emerald-500/10 p-1.5 rounded border border-emerald-500/20">
                  ESTADO: Nodos en enrutamiento soberano cifrado (Zero Central Choke Points)
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Filtro de Frecuencia para el Control Soberano del Flujo de Datos */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-3">
            <div className="text-xs text-amber-300 font-bold">Filtro de Frecuencia para el Control Soberano del Flujo de Datos</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  Segregación de Ruido Externo & Protección de Privacidad del 'Yo'
                </span>
                <span className="text-[10px] text-amber-300 font-mono font-bold">{frequencyIsolation}% FILTRADO SOBERANO</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed font-sans">
                El flujo de telemetría y las transacciones entrantes son depuradas en el borde (*Edge*) antes de ingresar al núcleo de microservicios en Rust, garantizando que ninguna intención ni dato personal quede almacenado sin consentimiento expreso.
              </p>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Ajuste de Aislamiento de Frecuencia:</span>
                  <span className="text-amber-300 font-bold">{frequencyIsolation}% Blindaje Activo</span>
                </div>
                <input 
                  type="range"
                  min="60"
                  max="99"
                  value={frequencyIsolation}
                  onChange={e => setFrequencyIsolation(parseInt(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-white/40">
                  <span>Modo Interconexión Pública</span>
                  <span>Modo Blindaje Hermético (Aislamiento de Privacidad Total)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Motor de Interoperabilidad Cross-Chain */}
        {activeTab === 'CROSS_CHAIN' && (
          <div className="space-y-3">
            <div className="text-xs text-amber-300 font-bold">Motor de Interoperabilidad Cross-Chain con Auditoría Inteligente</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <ArrowRightLeft className="w-4 h-4 text-amber-400" />
                  Puentes Deterministas Validados por ZK-Rollups & Rust
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">BRIDGES SYNCHRONIZED</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed font-sans">
                Enrutamiento atómico entre múltiples blockchains con verificación de pruebas ZK en tiempo real, garantizando transferencias sin custodia y mitigando riesgos de drenaje de liquidez.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Protocolos Soportados</div>
                  <div className="text-sm font-bold text-amber-400 font-mono">Solana, Ethereum, Cosmos</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Latencia de Liquidación Cross-Chain</div>
                  <div className="text-sm font-bold text-emerald-400 font-mono">1.2 s (Finalidad Atómica)</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Seguridad de Puente</div>
                  <div className="text-sm font-bold text-yellow-300 font-mono">ZK-Proof Multi-Party (MPC)</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-amber-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-400" />
          Roadmap Estratégico - LuminaOfSol Nexus
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">1. Núcleo Soberano</span>
            Despliegue de identidad universal y privacidad ZK.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">2. Motor 300 Puntos</span>
            Implementación de tokenización dinámica de regalías.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">3. Agentes de IA</span>
            Optimización autónoma de mercado y gestión de riesgo.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">4. Sincronización Reynax</span>
            Integración operativa con Reynax OS y gobernanza.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">5. Auditorías Continuas</span>
            Validación de smart contracts con modelos de IA certificados.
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
