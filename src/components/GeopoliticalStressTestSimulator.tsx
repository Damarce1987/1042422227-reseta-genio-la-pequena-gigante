import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AlertTriangle, 
  ShieldAlert, 
  ShieldCheck, 
  RefreshCw, 
  Flame, 
  WifiOff, 
  Lock, 
  CheckCircle2, 
  Terminal, 
  Globe2, 
  Radio, 
  Cpu, 
  Server, 
  ArrowRight, 
  Activity, 
  Zap, 
  FileCheck, 
  Layers
} from 'lucide-react';
import { cn } from '../lib/utils';
import { MirrorClearingEffect } from './MirrorClearingEffect';
import { QuantumViz } from './QuantumViz';

export type StressScenarioId = 
  | 'UK_BLACKOUT' 
  | 'SG_BUREAUCRATIC_SEIZURE' 
  | 'DUAL_UK_SG_INTERFERENCE' 
  | 'STATE_DPI_HIJACK';

export interface StressScenario {
  id: StressScenarioId;
  title: string;
  affectedRegion: string;
  flag: string;
  threatType: 'Infraestructura / Red' | 'Interferencia Regulatoria' | 'Geopolítica Dual' | 'Ciberguerra Estatal';
  description: string;
  vector: string;
  defenseMechanism: string;
  failoverDestination: string;
}

export const SCENARIOS: StressScenario[] = [
  {
    id: 'UK_BLACKOUT',
    title: 'Desconexión Abrupta en Reino Unido (Equinix LD4)',
    affectedRegion: 'Londres, Reino Unido',
    flag: '🇬🇧',
    threatType: 'Infraestructura / Red',
    description: 'Corte masivo de cables transatlánticos submarinos o secuestro BGP que aísla de forma instantánea el clúster bare-metal de Londres.',
    vector: 'Pérdida de enlace upstream L1/L2 a nivel de carrier sin aviso previo.',
    defenseMechanism: 'Detección en sub-10ms por heartbeat eBPF, conmutación automática de la malla WireGuard hacia Montreal (YUL2) y Singapur (SG1), y crypto-shredding preventivo de buffers de memoria volátil.',
    failoverDestination: 'Montreal, Canadá (YUL2) & Singapur (SG1)'
  },
  {
    id: 'SG_BUREAUCRATIC_SEIZURE',
    title: 'Interferencia Burocrática en Singapur (Subpoena & Audit Seizure)',
    affectedRegion: 'Singapur (SG)',
    flag: '🇸🇬',
    threatType: 'Interferencia Regulatoria',
    description: 'Intento de inspección forense gubernamental o congelamiento preventivo forzoso de nodos y almacenamiento por parte de agencias estatales.',
    vector: 'Acceso físico no autorizado a centro de datos o solicitud de embargo de claves de enclaves confidenciales.',
    defenseMechanism: 'Atestación remota AMD SEV / Nitro rota; activación inmediata de Air-Gap local, destrucción automática de llaves simétricas en RAM, y migración de quórum BFT hacia Reino Unido y Canadá sin retención de intenciones.',
    failoverDestination: 'Londres (LD4) & Montreal (YUL2)'
  },
  {
    id: 'DUAL_UK_SG_INTERFERENCE',
    title: 'Corte Bipolar Simultáneo (UK + Singapur Coordinado)',
    affectedRegion: 'Londres (UK) y Singapur (SG)',
    flag: '🇬🇧 🇸🇬',
    threatType: 'Geopolítica Dual',
    description: 'Sanciones extraterritoriales coordinadas de bloques estatales y sabotaje simultáneo de enlaces en las dos jurisdicciones primarias.',
    vector: 'Bloqueo multidireccional de tráfico IP y requerimientos regulatorios simultáneos.',
    defenseMechanism: 'Failover al anillo secundario soberano en Montreal (Canadá YUL2) y Tokio (Japón TYO3). Reconfiguración a quórum de emergencia 2-de-2 y descarte total de ecos previos.',
    failoverDestination: 'Montreal (Canadá YUL2) & Tokio (Japón TYO3)'
  },
  {
    id: 'STATE_DPI_HIJACK',
    title: 'Ataque de Inspección Profunda de Paquetes (DPI) & Metadatos',
    affectedRegion: 'Túneles Inter-Enclave Globales',
    flag: '🌐',
    threatType: 'Ciberguerra Estatal',
    description: 'Intentos de agencias de inteligencia para correlacionar transacciones de minerales críticos mediante análisis de tamaño y temporización de paquetes.',
    vector: 'Monitoreo masivo de enlaces satelitales y de fibra óptica con correlación estadística.',
    defenseMechanism: 'Ofuscación de tráfico WireGuard con paquetes de longitud constante (constant-rate padding), inyección de ruido cuántico y rotación efímera de llaves cada 30 segundos.',
    failoverDestination: 'Enrutamiento multi-salto ofuscado Cilium Mesh'
  }
];

interface LogEntry {
  timestamp: string;
  text: string;
  type: 'info' | 'warn' | 'threat' | 'defense' | 'success';
}

export const GeopoliticalStressTestSimulator: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<StressScenario>(SCENARIOS[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentPhase, setCurrentPhase] = useState<'IDLE' | 'INJECTION' | 'DETECTION' | 'SHREDDING' | 'REROUTING' | 'BFT_STABILIZED'>('IDLE');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [metrics, setMetrics] = useState({
    rtoMs: 0,
    rpoLoss: 0,
    bftHealth: 100,
    dataLeakedBytes: 0,
    activeQuorum: '4/4 Nodos (UK, SG, CA, JP)',
    resilienceScore: '99.98%'
  });
  const [triggerPurgeEffect, setTriggerPurgeEffect] = useState(false);
  const logContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Initial logs
  useEffect(() => {
    setLogs([
      { timestamp: '00:00.000', text: 'Topología Soberana Inicializada: Enclaves Londres (LD4), Singapur (SG1), Montreal (YUL2), Tokio (TYO3).', type: 'info' },
      { timestamp: '00:00.015', text: 'Túneles WireGuard + Cilium eBPF enlazados con encriptación post-cuántica y padding de tamaño constante.', type: 'info' },
      { timestamp: '00:00.040', text: 'Consenso BFT operando a 100% de tolerancia con rotación efímera de claves cada 60s.', type: 'success' },
      { timestamp: '00:00.060', text: 'Listo para inyección de estrés geopolítico o simulación de desconexión abrupta regional.', type: 'info' }
    ]);
  }, []);

  const runSimulation = () => {
    if (isRunning) return;
    setIsRunning(true);
    setProgress(0);
    setCurrentPhase('INJECTION');
    setTriggerPurgeEffect(false);

    const now = () => {
      const d = new Date();
      return `${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}.${d.getMilliseconds().toString().padStart(3, '0')}`;
    };

    // Phase 1: Injection
    setLogs(prev => [
      ...prev,
      { timestamp: now(), text: `[INICIO STRESS TEST] Inyectando anomalía: "${selectedScenario.title}"`, type: 'threat' },
      { timestamp: now(), text: `[VECTOR] ${selectedScenario.vector}`, type: 'warn' },
      { timestamp: now(), text: `[ALERTA REGIONAL] Pérdida súbita de conectividad detectada en ${selectedScenario.affectedRegion}.`, type: 'threat' }
    ]);

    // Timeline execution
    setTimeout(() => {
      setProgress(25);
      setCurrentPhase('DETECTION');
      setLogs(prev => [
        ...prev,
        { timestamp: now(), text: `[DETECCIÓN eBPF] Cilium Kernel Filter identifica ruptura de latencia (Heartbeat timeout > 12ms).`, type: 'warn' },
        { timestamp: now(), text: `[INTEGRIDAD] Atestación remota de nodo regional suspendida inmediatamente. Modo Air-Gap forzado.`, type: 'defense' }
      ]);
    }, 700);

    setTimeout(() => {
      setProgress(50);
      setCurrentPhase('SHREDDING');
      setTriggerPurgeEffect(true);
      setLogs(prev => [
        ...prev,
        { timestamp: now(), text: `[CRYPTO-SHREDDING] Sobrescritura criptográfica de buffers volátiles en enclave afectado (3 pases pseudoaleatorios).`, type: 'defense' },
        { timestamp: now(), text: `[PRIVACIDAD DEL YO] 0 bytes de historial o intenciones del operador quedaron accesibles en hardware físico.`, type: 'success' }
      ]);
    }, 1500);

    setTimeout(() => {
      setProgress(75);
      setCurrentPhase('REROUTING');
      setLogs(prev => [
        ...prev,
        { timestamp: now(), text: `[MALLA WIREGUARD] Re-enrutando túneles de comunicación confidencial hacia ${selectedScenario.failoverDestination}.`, type: 'info' },
        { timestamp: now(), text: `[BFT REBALANCE] Actualizando topología de votantes de consenso sin comprometer finalidad de contratos de litio/níquel.`, type: 'defense' }
      ]);
    }, 2300);

    setTimeout(() => {
      setProgress(100);
      setCurrentPhase('BFT_STABILIZED');
      setIsRunning(false);
      
      const isDual = selectedScenario.id === 'DUAL_UK_SG_INTERFERENCE';
      const isSg = selectedScenario.id === 'SG_BUREAUCRATIC_SEIZURE';
      const isUk = selectedScenario.id === 'UK_BLACKOUT';

      const simulatedRto = Math.floor(28 + Math.random() * 14);
      setMetrics({
        rtoMs: simulatedRto,
        rpoLoss: 0,
        bftHealth: 100,
        dataLeakedBytes: 0,
        activeQuorum: isDual ? '2/2 Nodos (Montreal YUL2, Tokio TYO3)' : isUk ? '3/4 Nodos (SG1, YUL2, TYO3)' : isSg ? '3/4 Nodos (LD4, YUL2, TYO3)' : '4/4 Nodos (Ofuscación Activa)',
        resilienceScore: '100% INMUNE'
      });

      setLogs(prev => [
        ...prev,
        { timestamp: now(), text: `[STRESS TEST COMPLETADO] Resiliencia certificada: RTO = ${simulatedRto}ms | RPO = 0 transacciones perdidas.`, type: 'success' },
        { timestamp: now(), text: `[DICTAMEN ÉTICO] Inmunidad geopolítica garantizada bajo protocolo Talos Linux Bare-Metal y Privacidad del Yo.`, type: 'success' }
      ]);
    }, 3200);
  };

  return (
    <div id="geopolitical-stress-test-simulator" className="p-6 rounded-2xl bg-[#090c16]/95 border border-purple-500/30 text-white space-y-6 shadow-2xl relative overflow-hidden">
      {/* Mirror Clearing Effect on Crypto-Shred */}
      <MirrorClearingEffect 
        isTriggered={triggerPurgeEffect} 
        themeColor="violet" 
        label="Simulación de Purga: Trituración de Memoria en Enclave Comprometido" 
      />

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 via-amber-600 to-purple-600 flex items-center justify-center p-0.5 shadow-lg shadow-red-500/20 shrink-0">
            <div className="w-full h-full bg-[#0d111d] rounded-[10px] flex items-center justify-center">
              <ShieldAlert className="w-6 h-6 text-amber-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-xl font-bold text-white font-mono uppercase tracking-wide">
                Simulador de Stress-Test Geopolítico
              </h3>
              <span className="font-mono text-[9px] px-2 py-0.5 rounded-full bg-red-500/20 border border-red-500/40 text-red-300 font-bold">
                FASE 5 ROADMAP • RESILIENCIA BARE-METAL
              </span>
            </div>
            <p className="text-xs text-white/50 mt-0.5">
              Evaluación de tolerancia de la infraestructura de Reino Unido y Singapur ante desconexiones abruptas de red e interferencia regulatoria estatal.
            </p>
          </div>
        </div>

        {/* Action Button */}
        <button
          id="btn-run-stress-test"
          onClick={runSimulation}
          disabled={isRunning}
          className={cn(
            "flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-xl font-mono text-xs font-bold transition-all shadow-lg border cursor-pointer shrink-0",
            isRunning
              ? "bg-amber-500/20 border-amber-500 text-amber-300 animate-pulse cursor-not-allowed"
              : "bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 border-red-500/50 text-white hover:shadow-[0_0_20px_rgba(239,68,68,0.3)]"
          )}
        >
          {isRunning ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
              <span>SIMULANDO STRESS TEST ({progress}%)...</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4 text-amber-300" />
              <span>INICIAR SIMULACRO DE ESTRÉS GEOPOLÍTICO</span>
            </>
          )}
        </button>
      </div>

      {/* Scenario Selector Grid */}
      <div className="space-y-3">
        <label className="text-xs font-mono text-white/70 flex items-center justify-between">
          <span className="font-bold">1. Seleccionar Escenario de Crisis o Interferencia:</span>
          <span className="text-[10px] text-purple-400">Pruebas Geopolíticas Tier-1</span>
        </label>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {SCENARIOS.map((scen) => {
            const isSelected = selectedScenario.id === scen.id;
            return (
              <button
                key={scen.id}
                onClick={() => !isRunning && setSelectedScenario(scen)}
                disabled={isRunning}
                className={cn(
                  "p-3.5 rounded-xl border text-left transition-all font-mono flex flex-col justify-between cursor-pointer",
                  isSelected
                    ? "bg-purple-950/40 border-purple-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.2)] ring-1 ring-purple-500/50"
                    : "bg-white/[0.02] border-white/5 text-white/60 hover:border-white/15 hover:bg-white/[0.04]"
                )}
              >
                <div>
                  <div className="flex items-center justify-between text-base mb-1">
                    <span>{scen.flag}</span>
                    <span className={cn(
                      "text-[9px] px-1.5 py-0.5 rounded font-bold border",
                      isSelected ? "bg-purple-500/20 text-purple-200 border-purple-500/40" : "bg-white/5 text-white/40 border-white/10"
                    )}>
                      {scen.threatType}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-white leading-snug line-clamp-2">{scen.title}</h4>
                  <p className="text-[10px] text-white/50 mt-1 line-clamp-2">{scen.description}</p>
                </div>

                <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[10px]">
                  <span className="text-white/40">Destino Failover:</span>
                  <span className="font-bold text-purple-300 truncate max-w-[120px]">{scen.failoverDestination}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Simulation Progress Strip */}
      {isRunning && (
        <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/40 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-white font-bold flex items-center gap-2">
              <Activity className="w-4 h-4 text-purple-400 animate-spin" />
              <span>FASE ACTIVA: {
                currentPhase === 'INJECTION' ? 'INYECCIÓN DE AMENAZA / CORTE DE ENLACE' :
                currentPhase === 'DETECTION' ? 'DETECCIÓN POR KERNEL eBPF & AIR-GAP' :
                currentPhase === 'SHREDDING' ? 'TRITURACIÓN CRIPTOGRÁFICA EN RAM VOLÁTIL' :
                currentPhase === 'REROUTING' ? 'RE-ENRUTAMIENTO WIREGUARD MALLADO' : 'CONSENSO BFT ESTABILIZADO'
              }</span>
            </span>
            <span className="text-amber-400 font-bold">{progress}%</span>
          </div>

          <div className="w-full h-2 bg-black/50 rounded-full overflow-hidden border border-white/10">
            <motion.div 
              className="h-full bg-gradient-to-r from-red-500 via-amber-500 to-purple-500 rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      )}

      {/* 3D Quantum Topology & Latency Visualization via QuantumViz */}
      {(() => {
        const isUkTarget = selectedScenario.id === 'UK_BLACKOUT' || selectedScenario.id === 'DUAL_UK_SG_INTERFERENCE';
        const isSgTarget = selectedScenario.id === 'SG_BUREAUCRATIC_SEIZURE' || selectedScenario.id === 'DUAL_UK_SG_INTERFERENCE';
        const ukStatus = (isUkTarget && (isRunning || currentPhase === 'BFT_STABILIZED')) ? 'DISCONNECTED' : 'ONLINE';
        const sgStatus = (isSgTarget && (isRunning || currentPhase === 'BFT_STABILIZED')) ? 'AIR_GAPPED' : 'ONLINE';
        const ukLatency = ukStatus === 'ONLINE' ? 16.4 : null;
        const sgLatency = sgStatus === 'ONLINE' ? 22.8 : null;

        return (
          <QuantumViz
            ukStatus={ukStatus}
            sgStatus={sgStatus}
            ukLatency={ukLatency}
            sgLatency={sgLatency}
            isSimulating={isRunning}
            activeScenario={selectedScenario.id}
            onSimulateAbruptCut={(mode) => {
              if (mode === 'DUAL') {
                const scen = SCENARIOS.find(s => s.id === 'DUAL_UK_SG_INTERFERENCE');
                if (scen) setSelectedScenario(scen);
              } else if (mode === 'UK') {
                const scen = SCENARIOS.find(s => s.id === 'UK_BLACKOUT');
                if (scen) setSelectedScenario(scen);
              } else if (mode === 'SG') {
                const scen = SCENARIOS.find(s => s.id === 'SG_BUREAUCRATIC_SEIZURE');
                if (scen) setSelectedScenario(scen);
              }
              runSimulation();
            }}
            onResetNetwork={() => {
              setCurrentPhase('IDLE');
              setProgress(0);
            }}
          />
        );
      })()}

      {/* Dynamic Topology Node Visualizer */}
      <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-purple-400" />
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Estado de Nodos en Topología de Resiliencia en Tiempo Real:
            </span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
            FAILOVER AUTOMÁTICO ACTIVO
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          {/* Node 1: UK LD4 */}
          {(() => {
            const isTarget = selectedScenario.id === 'UK_BLACKOUT' || selectedScenario.id === 'DUAL_UK_SG_INTERFERENCE';
            const isCompromised = isTarget && isRunning;
            const isIsolatedAfter = isTarget && currentPhase === 'BFT_STABILIZED';
            return (
              <div className={cn(
                "p-4 rounded-xl border space-y-2 transition-all",
                isCompromised 
                  ? "bg-red-950/40 border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.2)] animate-pulse" 
                  : isIsolatedAfter
                  ? "bg-amber-950/20 border-amber-500/40"
                  : "bg-white/[0.02] border-white/10"
              )}>
                <div className="flex items-center justify-between">
                  <span className="text-xl">🇬🇧</span>
                  <span className={cn(
                    "text-[9px] px-2 py-0.5 rounded font-bold border",
                    isCompromised ? "bg-red-500/30 text-red-200 border-red-500" :
                    isIsolatedAfter ? "bg-amber-500/20 text-amber-300 border-amber-500/40" :
                    "bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
                  )}>
                    {isCompromised ? "AMENAZA ACTIVA" : isIsolatedAfter ? "AIR-GAPPED SEGURO" : "EN LÍNEA (LD4)"}
                  </span>
                </div>
                <div>
                  <div className="font-bold text-white text-xs">Londres (Equinix LD4)</div>
                  <div className="text-[10px] text-white/50">Baremetal AMD SEV-SNP</div>
                </div>
                <div className="pt-2 border-t border-white/5 text-[10px] text-white/60 flex justify-between">
                  <span>Memoria Volátil:</span>
                  <span className={isCompromised || isIsolatedAfter ? "text-red-400 font-bold" : "text-emerald-400"}>
                    {isCompromised || isIsolatedAfter ? "SHREDDED (0B)" : "ACTIVA (AES)"}
                  </span>
                </div>
              </div>
            );
          })()}

          {/* Node 2: SG1 */}
          {(() => {
            const isTarget = selectedScenario.id === 'SG_BUREAUCRATIC_SEIZURE' || selectedScenario.id === 'DUAL_UK_SG_INTERFERENCE';
            const isCompromised = isTarget && isRunning;
            const isIsolatedAfter = isTarget && currentPhase === 'BFT_STABILIZED';
            return (
              <div className={cn(
                "p-4 rounded-xl border space-y-2 transition-all",
                isCompromised 
                  ? "bg-red-950/40 border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.2)] animate-pulse" 
                  : isIsolatedAfter
                  ? "bg-amber-950/20 border-amber-500/40"
                  : "bg-white/[0.02] border-white/10"
              )}>
                <div className="flex items-center justify-between">
                  <span className="text-xl">🇸🇬</span>
                  <span className={cn(
                    "text-[9px] px-2 py-0.5 rounded font-bold border",
                    isCompromised ? "bg-red-500/30 text-red-200 border-red-500" :
                    isIsolatedAfter ? "bg-amber-500/20 text-amber-300 border-amber-500/40" :
                    "bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
                  )}>
                    {isCompromised ? "INSPECCIÓN DETECTADA" : isIsolatedAfter ? "CLAVES TRITURADAS" : "EN LÍNEA (SG1)"}
                  </span>
                </div>
                <div>
                  <div className="font-bold text-white text-xs">Singapur (SG Enclave)</div>
                  <div className="text-[10px] text-white/50">Confidential Nitro / MAS Vault</div>
                </div>
                <div className="pt-2 border-t border-white/5 text-[10px] text-white/60 flex justify-between">
                  <span>Acceso Gubernamental:</span>
                  <span className="text-emerald-400 font-bold">RECHAZADO (0B)</span>
                </div>
              </div>
            );
          })()}

          {/* Node 3: Canada YUL2 (Survivor / Fallback Anchor) */}
          <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xl">🇨🇦</span>
              <span className="text-[9px] px-2 py-0.5 rounded font-bold bg-purple-500/20 text-purple-200 border border-purple-500/40">
                BARE-METAL ANCLA
              </span>
            </div>
            <div>
              <div className="font-bold text-white text-xs">Montreal (Canadá YUL2)</div>
              <div className="text-[10px] text-white/50">Cilium Mesh Node Sólido</div>
            </div>
            <div className="pt-2 border-t border-white/5 text-[10px] text-white/60 flex justify-between">
              <span>Carga Asumida:</span>
              <span className="text-purple-300 font-bold">
                {currentPhase === 'BFT_STABILIZED' || isRunning ? "+84% FAILOVER" : "ESTÁNDAR"}
              </span>
            </div>
          </div>

          {/* Node 4: Japan TYO3 (Disaster Recovery Quorum) */}
          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xl">🇯🇵</span>
              <span className="text-[9px] px-2 py-0.5 rounded font-bold bg-cyan-500/20 text-cyan-200 border border-cyan-500/40">
                RESERVA ESTRATÉGICA
              </span>
            </div>
            <div>
              <div className="font-bold text-white text-xs">Tokio (Japón TYO3)</div>
              <div className="text-[10px] text-white/50">Confidential METI Node</div>
            </div>
            <div className="pt-2 border-t border-white/5 text-[10px] text-white/60 flex justify-between">
              <span>Quórum BFT:</span>
              <span className="text-cyan-300 font-bold">VOTANTE ACTIVO</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stress Test Metrics & Terminal Console */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Metric Cards Col */}
        <div className="space-y-3 font-mono">
          <span className="text-xs text-white/70 uppercase tracking-wider font-bold block">
            Métricas de Certificación de Resiliencia:
          </span>

          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="text-[10px] text-white/40">Tiempo de Recuperación (RTO):</div>
              <div className="text-base font-bold text-emerald-400">
                {metrics.rtoMs > 0 ? `${metrics.rtoMs} ms` : '< 40 ms (Est.)'}
              </div>
            </div>
            <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-bold border border-emerald-500/20">
              ULTRA-BAJA LATENCIA
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="text-[10px] text-white/40">Punto de Recuperación (RPO):</div>
              <div className="text-base font-bold text-purple-300">
                {metrics.rpoLoss} Transacciones Perdidas
              </div>
            </div>
            <span className="text-[9px] px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 font-bold border border-purple-500/20">
              CERO PÉRDIDA
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="text-[10px] text-white/40">Fugas de Datos / Metadatos:</div>
              <div className="text-base font-bold text-cyan-300">
                {metrics.dataLeakedBytes} Bytes (Zero Leak)
              </div>
            </div>
            <span className="text-[9px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 font-bold border border-cyan-500/20">
              PRIVACIDAD DEL YO
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-500/20 space-y-1">
            <div className="text-[10px] text-purple-300 font-bold flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              <span>Quórum BFT Post-Crisis:</span>
            </div>
            <div className="text-xs font-bold text-white">{metrics.activeQuorum}</div>
          </div>
        </div>

        {/* Live Terminal Logs (Col 2 & 3) */}
        <div className="lg:col-span-2 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-white/80">
              <Terminal className="w-4 h-4 text-purple-400" />
              <span>Telemetría de Red Bare-Metal y Registros de Trituración Criptográfica:</span>
            </div>
            <span className="text-[10px] font-mono text-white/40">
              LIVE BUFFER ({logs.length} EVENTOS)
            </span>
          </div>

          <div 
            ref={logContainerRef}
            className="p-4 rounded-xl bg-black/80 border border-white/10 font-mono text-[11px] h-64 overflow-y-auto space-y-1.5 scrollbar-thin scrollbar-thumb-white/10"
          >
            {logs.map((lg, i) => (
              <div key={i} className="flex items-start gap-2.5 leading-relaxed">
                <span className="text-white/30 shrink-0 text-[10px]">[{lg.timestamp}]</span>
                <span className={cn(
                  lg.type === 'threat' ? 'text-red-400 font-bold' :
                  lg.type === 'warn' ? 'text-amber-300' :
                  lg.type === 'defense' ? 'text-purple-300' :
                  lg.type === 'success' ? 'text-emerald-400 font-bold' :
                  'text-white/70'
                )}>
                  {lg.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
