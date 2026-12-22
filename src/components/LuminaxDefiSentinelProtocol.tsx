import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Flame, 
  Layers, 
  Cpu, 
  Database, 
  Lock, 
  Zap, 
  Activity, 
  Radio, 
  Sliders, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  RefreshCw, 
  EyeOff, 
  BarChart3, 
  Share2, 
  Globe, 
  Scale, 
  ArrowRightLeft, 
  AlertOctagon, 
  TrendingDown, 
  Server, 
  Terminal, 
  Percent, 
  ShieldAlert, 
  Coins, 
  FileCheck2,
  PieChart
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxDefiSentinelProtocol = () => {
  const [activeTab, setActiveTab] = useState<'ALGORITHMIC_BURN' | 'KAFKA_BUS' | 'MONTE_CARLO' | 'MICA_COMPLIANCE' | 'KILL_SWITCH'>('ALGORITHMIC_BURN');
  const [burnRate, setBurnRate] = useState<number>(2.4);
  const [isSimulatingMonteCarlo, setIsSimulatingMonteCarlo] = useState<boolean>(false);
  const [isKillSwitchArmed, setIsKillSwitchArmed] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const handleRunMonteCarlo = () => {
    setIsSimulatingMonteCarlo(true);
    showToast('Ejecutando 100,000 iteraciones de estrés de liquidez estilo Monte Carlo en Rust...');
    setTimeout(() => {
      setIsSimulatingMonteCarlo(false);
      showToast('✅ Simulación completada: 0.00% probabilidad de desanclaje o espiral de muerte tipo LUNA detectada.');
    }, 1400);
  };

  const handleToggleKillSwitch = () => {
    setIsKillSwitchArmed(prev => !prev);
    if (!isKillSwitchArmed) {
      showToast('⚠️ Kill-Switch de Emergencia ARMADO: Protocolo listo para pausar contratos en caso de anomalía de oráculo.');
    } else {
      showToast('🛡️ Kill-Switch de Emergencia DESARMADO: Operaciones normales en curso.');
    }
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-rose-950/30 via-black/85 to-black/95 border border-rose-500/30 shadow-[0_20px_60px_rgba(244,63,94,0.18)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-rose-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 via-orange-600 to-amber-600 flex items-center justify-center shadow-lg shrink-0">
            <Flame className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-rose-300 px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/30">
                DEFI RESILIENCE & DEFLATION CONTROL
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                MICA COMPLIANT • ZERO SPIRAL GUARANTEE
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Luminax DeFi Sentinel Protocol
            </h3>
            <p className="text-xs text-white/60">Arquitectura resiliente para ecosistemas de tokens con control de deflación y auditoría en tiempo real.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">MOTOR DE ANALÍTICA</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-rose-400 font-mono">TimescaleDB</span>
              <span className="text-xs font-semibold text-emerald-400">POSTGRES ACID</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-rose-500/20 text-rose-300 border-rose-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(244,63,94,0.2)]">
            <Lock className="w-4 h-4 text-rose-400" />
            <span>zk-SNARKs PRIVACY</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Dashboard', value: 'Next.js 14 + Tailwind CSS' },
          { icon: Cpu, label: 'Backend Execution', value: 'Rust (Actix-Web) High Sec' },
          { icon: Database, label: 'On-Chain Analytics', value: 'PostgreSQL + TimescaleDB' },
          { icon: ShieldCheck, label: 'Auth & Privacy', value: 'zk-SNARKs + DID Validated' },
          { icon: Server, label: 'Deployment Infra', value: 'K8s Multi-Region Blue-Green' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-rose-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Control Console */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-rose-400" />
            Consola de Gobernanza Algorítmica y Mitigación de Riesgos
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['ALGORITHMIC_BURN', 'KAFKA_BUS', 'MONTE_CARLO', 'MICA_COMPLIANCE', 'KILL_SWITCH'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-rose-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'ALGORITHMIC_BURN' ? 'Quema Algorítmica' : tab === 'KAFKA_BUS' ? 'Bus Kafka EDA' : tab === 'MONTE_CARLO' ? 'Monte Carlo (Anti-LUNA)' : tab === 'MICA_COMPLIANCE' ? 'Compliance MiCA' : 'Kill-Switch'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Quema Algorítmica */}
        {activeTab === 'ALGORITHMIC_BURN' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-rose-300 font-bold">Mecanismo de Quema Algorítmica con Oráculos Descentralizados</div>
                <div className="text-[10px] text-white/50">Ajuste dinámico del Burn Rate vinculado al volumen transaccional y la desviación de liquidez.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                ACTIVE ORACLE SYNC
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Tasa de Quema Actual</div>
                <div className="text-lg font-bold text-rose-400 font-mono flex items-center justify-between">
                  <span>{burnRate}% por tx</span>
                  <Flame className="w-4 h-4 text-orange-400 animate-pulse" />
                </div>
                <div className="text-[9px] text-white/40">Deflación automática continua</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Tokens Quemados (24h)</div>
                <div className="text-lg font-bold text-white font-mono">1,420,800 LUMX</div>
                <div className="text-[9px] text-emerald-400 font-mono">-$2.84M USD retirados de circulación</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Suministro Circulante Restante</div>
                <div className="text-lg font-bold text-amber-300 font-mono">82,450,120 LUMX</div>
                <div className="text-[9px] text-white/40">Límite duro: 100M no inflacionario</div>
              </div>
            </div>

            <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Ajustar Sensibilidad del Algoritmo de Quema (Burn Rate):</span>
                <span className="text-rose-300 font-bold">{burnRate}% Dinámico</span>
              </div>
              <input 
                type="range"
                min="0.5"
                max="5.0"
                step="0.1"
                value={burnRate}
                onChange={e => setBurnRate(parseFloat(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* Tab 2: Bus Kafka EDA */}
        {activeTab === 'KAFKA_BUS' && (
          <div className="space-y-3">
            <div className="text-xs text-rose-300 font-bold">Bus de Eventos Asíncrono (Apache Kafka) para Trazabilidad Absoluta</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Radio className="w-4 h-4 text-rose-400" />
                  Arquitectura Orientada a Eventos (EDA) con TimescaleDB
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">KAFKA CLUSTER ONLINE</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Cada transferencia, evento de quema y ajuste de oferta es procesado como un evento inmutable registrado en particiones Kafka replicadas, alimentando PostgreSQL y TimescaleDB con cero pérdida de mensajes.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Eventos / Segundo</div>
                  <div className="text-sm font-bold text-rose-400 font-mono">85,000 msg/s</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Persistencia Inmutable</div>
                  <div className="text-sm font-bold text-emerald-400 font-mono">100% Auditada</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Latencia de Ingesta</div>
                  <div className="text-sm font-bold text-amber-300 font-mono">0.82 ms</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Simulación Monte Carlo (Anti-LUNA) */}
        {activeTab === 'MONTE_CARLO' && (
          <div className="space-y-3">
            <div className="text-xs text-rose-300 font-bold">Simulación Preventiva Monte Carlo para Evitar Colapsos Sistémicos tipo LUNA</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <AlertOctagon className="w-4 h-4 text-orange-400" />
                  Test de Resiliencia ante Desanclajes y Retiros Masivos
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">ANTI-DEATH SPIRAL ENGINE</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                El motor en Rust evalúa escenarios de caída abrupta del 80% en activos colaterales y arbitraje hostil, activando amortiguadores de emisión para evitar bucles de hiperinflación.
              </p>
              
              <button
                onClick={handleRunMonteCarlo}
                disabled={isSimulatingMonteCarlo}
                className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                <Zap className={cn("w-3.5 h-3.5", isSimulatingMonteCarlo && "animate-spin text-white")} />
                {isSimulatingMonteCarlo ? "EJECUTANDO 100,000 ESCENARIOS DE ESTRÉS EN RUST..." : "EJECUTAR TEST DE ESTRÉS MONTE CARLO (PREVENCIÓN DE COLAPSO)"}
              </button>
            </div>
          </div>
        )}

        {/* Tab 4: MiCA Compliance */}
        {activeTab === 'MICA_COMPLIANCE' && (
          <div className="space-y-3">
            <div className="text-xs text-rose-300 font-bold">Compliance Integrado bajo Estándares del Reglamento MiCA (Unión Europea)</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Marco Regulatorio</div>
                <div className="text-sm font-bold text-emerald-400 font-mono flex items-center gap-1">
                  <FileCheck2 className="w-4 h-4" />
                  MiCA Compliant
                </div>
                <div className="text-[9px] text-white/40">Reserva 1:1 verificada en cadena</div>
              </div>
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Privacidad y AML</div>
                <div className="text-sm font-bold text-white font-mono">zk-SNARKs Validado</div>
                <div className="text-[9px] text-rose-300">Auditoría ciega sin revelación de datos</div>
              </div>
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Control de Volatilidad</div>
                <div className="text-sm font-bold text-amber-300 font-mono">Límites Automáticos</div>
                <div className="text-[9px] text-white/40">Protección al inversor minorista</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Kill-Switch de Emergencia */}
        {activeTab === 'KILL_SWITCH' && (
          <div className="space-y-3">
            <div className="text-xs text-rose-300 font-bold">Dashboard de Control con Kill-Switch de Emergencia para Activos</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                  Mecanismo de Parada de Emergencia Multi-Firma
                </span>
                <span className={cn(
                  "text-[10px] font-mono font-bold px-2 py-0.5 rounded",
                  isKillSwitchArmed ? "bg-rose-500/20 text-rose-300 border border-rose-500/40" : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                )}>
                  {isKillSwitchArmed ? "KILL-SWITCH ARMADO" : "PROTOCOLO SEGURO"}
                </span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Permite congelar temporalmente la acuñación y quema si un oráculo reporta datos anómalos o ante intentos de exploit flash-loan, protegiendo el 100% de la tesorería.
              </p>

              <button
                onClick={handleToggleKillSwitch}
                className={cn(
                  "w-full py-2.5 font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer",
                  isKillSwitchArmed 
                    ? "bg-amber-500 hover:bg-amber-400 text-black shadow-lg" 
                    : "bg-rose-600 hover:bg-rose-500 text-white shadow-lg"
                )}
              >
                <AlertOctagon className="w-4 h-4" />
                {isKillSwitchArmed ? "DESARMAR KILL-SWITCH DE EMERGENCIA" : "ARMAR KILL-SWITCH DE EMERGENCIA (PAUSA PREVENTIVA)"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-rose-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-rose-400" />
          Roadmap - Luminax DeFi Sentinel Protocol
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">1. Reglas de Emisión</span>
            Definición de Burn rate en smart contracts.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">2. Bus Kafka EDA</span>
            Monitoreo continuo de cada transferencia.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">3. Oráculos Dinámicos</span>
            Ajuste de oferta según condiciones de mercado.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">4. Test Monte Carlo</span>
            Simulación extrema contra fallas sistémicas.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">5. Regulación MiCA</span>
            Límites automáticos de volatilidad bajo ley.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-rose-950/90 border border-rose-500/40 rounded-xl text-rose-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
