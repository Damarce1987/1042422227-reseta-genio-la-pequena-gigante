import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, AlertTriangle, Radio, Activity, Lock, EyeOff, 
  Flame, Server, Database, HeartPulse, RefreshCw, CheckCircle2, 
  Sliders, Zap, Terminal, FileText, AlertOctagon, Skull, PowerOff,
  Crosshair, Disc, Compass, Layers, WifiOff, FileCheck
} from 'lucide-react';
import { MirrorClearingEffect } from './MirrorClearingEffect';

type RiskLevel = 'LR-0' | 'LR-1' | 'LR-2' | 'LR-3' | 'LR-4' | 'LR-5';

interface RiskDefinition {
  level: RiskLevel;
  title: string;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
  actionRequired: string;
}

const RISK_LEVELS: RiskDefinition[] = [
  { level: 'LR-0', title: 'Normal / Fondo Base', color: 'text-emerald-400', bgColor: 'bg-emerald-950/40', borderColor: 'border-emerald-500/40', description: 'Sin anomalías detectadas en los materiales ni en el campo EM.', actionRequired: 'Monitoreo pasivo continuo' },
  { level: 'LR-1', title: 'Fluctuación Menor', color: 'text-cyan-400', bgColor: 'bg-cyan-950/40', borderColor: 'border-cyan-500/40', description: 'Leve perturbación de resonancia de fondo, dentro de márgenes estadísticos.', actionRequired: 'Registro en bitácora PostgreSQL' },
  { level: 'LR-2', title: 'Anomalía Espectral Moderada', color: 'text-yellow-400', bgColor: 'bg-yellow-950/40', borderColor: 'border-yellow-500/40', description: 'Interferencia EM armónica atípica emanando del material desconocido.', actionRequired: 'Activación de blindaje RF de contención Nivel 2' },
  { level: 'LR-3', title: 'Resonancia Crítica Inestable', color: 'text-amber-400', bgColor: 'bg-amber-950/40', borderColor: 'border-amber-500/40', description: 'Desfase de frecuencia piezoeléctrica no armónica. Alerta de radiación no ionizante.', actionRequired: 'Evacuación de personal no blindado' },
  { level: 'LR-4', title: 'Perturbación Bio-EM Severa', color: 'text-orange-400', bgColor: 'bg-orange-950/40', borderColor: 'border-orange-500/40', description: 'Afectación directa en parámetros biológicos del equipo y distorsión de sensores.', actionRequired: 'Sellado hermético de compuertas neumáticas' },
  { level: 'LR-5', title: 'Brecha de Contención Inminente', color: 'text-rose-500', bgColor: 'bg-rose-950/50', borderColor: 'border-rose-500/60', description: 'Transición de fase del material, ruptura de resonancia con riesgo de colapso.', actionRequired: 'Ejecución obligatoria de Kill-Switch de Emergencia' },
];

interface ResearcherHealth {
  id: string;
  codename: string;
  role: string;
  heartRate: number;
  hrv: number;
  emExposureMicroT: number;
  cognitiveFatiguePercent: number;
  status: 'Nominal' | 'Alerta' | 'Retirado';
}

const INITIAL_TEAM: ResearcherHealth[] = [
  { id: 'EXP-01', codename: 'Dr. V. Arispe', role: 'Físico Principal de Resonancias', heartRate: 72, hrv: 64, emExposureMicroT: 0.18, cognitiveFatiguePercent: 18, status: 'Nominal' },
  { id: 'EXP-02', codename: 'Ing. M. Salcedo', role: 'Operador de Contención Blindada', heartRate: 78, hrv: 58, emExposureMicroT: 0.24, cognitiveFatiguePercent: 26, status: 'Nominal' },
  { id: 'EXP-03', codename: 'Dra. S. Thorne', role: 'Bio-Monitoreo y Frecuencias', heartRate: 84, hrv: 49, emExposureMicroT: 0.31, cognitiveFatiguePercent: 32, status: 'Nominal' },
  { id: 'EXP-04', codename: 'Tec. K. Osorio', role: 'Telemetría de Bajas Frecuencias', heartRate: 70, hrv: 70, emExposureMicroT: 0.12, cognitiveFatiguePercent: 14, status: 'Nominal' },
];

interface AuditLogEntry {
  id: string;
  timestamp: string;
  riskLevel: RiskLevel;
  sensorNode: string;
  deltaFreqHz: string;
  hash: string;
  mirrorSanitized: boolean;
}

export const LuminaCoreGeoResonanceMirrorProtocol: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'monitor' | 'classifier' | 'audit' | 'filter' | 'health' | 'killswitch' | 'roadmap'>('monitor');
  const [currentRisk, setCurrentRisk] = useState<RiskLevel>('LR-1');
  const [killSwitchActive, setKillSwitchActive] = useState<boolean>(false);
  const [purgeTriggered, setPurgeTriggered] = useState<boolean>(false);
  const [frequencyFilterActive, setFrequencyFilterActive] = useState<boolean>(true);
  const [actingAsMirrorMode, setActingAsMirrorMode] = useState<boolean>(true);
  const [notification, setNotification] = useState<string | null>(null);

  // Live telemetry metrics
  const [emSpectrum, setEmSpectrum] = useState<number[]>(() => 
    Array.from({ length: 24 }, (_, i) => Math.sin(i * 0.4) * 25 + 40)
  );
  const [sampleFluxT, setSampleFluxT] = useState<number>(1.42);
  const [redisLatencyMs, setRedisLatencyMs] = useState<number>(0.38);
  const [bunkerPressureKPa, setBunkerPressureKPa] = useState<number>(101.4);
  const [teamHealth, setTeamHealth] = useState<ResearcherHealth[]>(INITIAL_TEAM);
  
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([
    { id: 'AUD-8821', timestamp: '16:24:02 UTC', riskLevel: 'LR-1', sensorNode: 'Nodo-Búnker-Alpha', deltaFreqHz: '+0.12 Hz (7.95 Hz)', hash: '0x8f2d...4a1e', mirrorSanitized: true },
    { id: 'AUD-8820', timestamp: '16:20:45 UTC', riskLevel: 'LR-1', sensorNode: 'Cámara-Faraday-02', deltaFreqHz: '-0.04 Hz (7.79 Hz)', hash: '0x3c71...99e2', mirrorSanitized: true },
    { id: 'AUD-8819', timestamp: '16:15:10 UTC', riskLevel: 'LR-0', sensorNode: 'Sensor-Criogénico-4', deltaFreqHz: '0.00 Hz (7.83 Hz)', hash: '0xe14a...bf80', mirrorSanitized: true },
  ]);

  // Live simulation tick
  useEffect(() => {
    if (killSwitchActive) return;
    const interval = setInterval(() => {
      setEmSpectrum(prev => 
        prev.map(v => {
          const delta = (Math.random() - 0.48) * 10;
          return Math.max(10, Math.min(95, Math.round(v + delta)));
        })
      );
      setSampleFluxT(prev => +(prev + (Math.random() - 0.5) * 0.04).toFixed(3));
      setRedisLatencyMs(prev => +(0.35 + Math.random() * 0.08).toFixed(2));

      // Small variation on team health
      setTeamHealth(prev => 
        prev.map(member => ({
          ...member,
          heartRate: Math.min(120, Math.max(60, member.heartRate + Math.floor((Math.random() - 0.49) * 3))),
          emExposureMicroT: +(member.emExposureMicroT + (Math.random() - 0.48) * 0.01).toFixed(2)
        }))
      );
    }, 1200);

    return () => clearInterval(interval);
  }, [killSwitchActive]);

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleExecuteKillSwitch = () => {
    setKillSwitchActive(true);
    setPurgeTriggered(true);
    triggerNotification('🚨 PROTOCOLO KILL-SWITCH EJECUTADO: Contención física de compuertas activada, bobinas desenergizadas y buffers volátiles de Redis purgados.');
    setTimeout(() => setPurgeTriggered(false), 2500);
  };

  const handleResetKillSwitch = () => {
    setKillSwitchActive(false);
    triggerNotification('Protocolo de contención rearmado: Sensores de telemetría y aislamiento de red en línea.');
  };

  const handlePurgeBuffers = () => {
    setPurgeTriggered(true);
    triggerNotification('Purga de buffers completada: Cero retención de intenciones ni datos biométricos.');
    setTimeout(() => setPurgeTriggered(false), 2000);
  };

  const currentDef = RISK_LEVELS.find(r => r.level === currentRisk) || RISK_LEVELS[0];

  return (
    <div id="lumina-geo-resonance-mirror-protocol-root" className="w-full rounded-2xl bg-gradient-to-b from-slate-950 via-zinc-950 to-slate-950 border border-amber-500/30 p-5 md:p-8 shadow-2xl text-slate-100 font-sans relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none -z-0" />

      {/* Fluid Mirror Clearing Effect for Purges */}
      <MirrorClearingEffect 
        isTriggered={purgeTriggered} 
        themeColor="amber" 
        label="Protocolo de Seguridad: Purga Inmediata de Telemetría y Desacoplamiento"
      />

      {/* Header bar */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-zinc-800 gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase tracking-wider flex items-center gap-1.5">
              <Shield className="w-3 h-3" />
              Mirror-Zero-Trust
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-zinc-800 text-zinc-300 border border-zinc-700">
              NestJS + Redis EM Ingest
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
              PostgreSQL Bitácoras Inmutables
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-rose-950/80 text-rose-300 border border-rose-500/30">
              Búnker On-Premise Blindado
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white mt-2 flex items-center gap-3">
            <Radio className="w-7 h-7 text-amber-400 animate-pulse" />
            Lumina Core: The Geo-Resonance Mirror Protocol
          </h2>
          <p className="text-xs md:text-sm text-zinc-400 mt-1 max-w-3xl">
            Arquitectura de seguridad preventiva para el análisis de fenómenos anómalos y materiales desconocidos bajo aislamiento 'Mirror-Zero-Trust'.
          </p>
        </div>

        {/* Global Controls & Kill-Switch button */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className={`px-3 py-1.5 rounded-xl border flex items-center gap-2 ${currentDef.bgColor} ${currentDef.borderColor}`}>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
            <span className={`text-xs font-mono font-bold ${currentDef.color}`}>
              Nivel Activo: {currentRisk}
            </span>
          </div>

          {!killSwitchActive ? (
            <button
              onClick={handleExecuteKillSwitch}
              className="px-4 py-2 rounded-xl text-xs font-mono font-bold bg-rose-950/80 hover:bg-rose-900 text-rose-200 border border-rose-500/60 shadow-[0_0_15px_rgba(244,63,94,0.4)] transition-all flex items-center gap-2 cursor-pointer"
            >
              <PowerOff className="w-4 h-4 text-rose-400 animate-bounce" />
              KILL-SWITCH
            </button>
          ) : (
            <button
              onClick={handleResetKillSwitch}
              className="px-4 py-2 rounded-xl text-xs font-mono font-bold bg-emerald-950/80 hover:bg-emerald-900 text-emerald-200 border border-emerald-500/60 transition-all flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-emerald-400" />
              Rearmar Sistema
            </button>
          )}
        </div>
      </div>

      {/* Kill Switch Alert Banner if Active */}
      <AnimatePresence>
        {killSwitchActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="relative z-20 mt-4 p-4 rounded-xl bg-rose-950/90 border border-rose-500/80 text-rose-100 flex items-center justify-between shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <AlertOctagon className="w-7 h-7 text-rose-400 shrink-0 animate-pulse" />
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider font-mono">
                  SISTEMA EN AISLAMIENTO CRÍTICO: KILL-SWITCH DISPARADO
                </h4>
                <p className="text-xs text-rose-200/90">
                  Todas las compuertas de Faraday cerradas, circuitos de resonancia cortados y buffers temporales desacoplados.
                </p>
              </div>
            </div>
            <button 
              onClick={handleResetKillSwitch}
              className="px-3 py-1.5 rounded-lg bg-rose-800 hover:bg-rose-700 text-white text-xs font-mono font-bold cursor-pointer transition-colors shrink-0"
            >
              Restablecer
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Tabs */}
      <div className="relative z-10 flex flex-wrap items-center gap-1.5 mt-5 border-b border-zinc-800 pb-3">
        {[
          { id: 'monitor', label: 'Monitor de Búnker & EM', icon: Radio },
          { id: 'classifier', label: 'Clasificador Riesgo (LR-0 a LR-5)', icon: AlertTriangle },
          { id: 'audit', label: 'Auditoría Inmutable', icon: FileCheck },
          { id: 'filter', label: 'Filtro de Frecuencia Ético', icon: Sliders },
          { id: 'health', label: 'Salud Biológica del Equipo', icon: HeartPulse },
          { id: 'killswitch', label: 'Protocolo Kill-Switch', icon: PowerOff },
          { id: 'roadmap', label: 'Roadmap de Seguridad', icon: Layers },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                isActive
                  ? 'bg-amber-500/20 text-amber-200 border border-amber-500/50 shadow-md font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 border border-transparent'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Notification Banner */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="relative z-20 mt-3 p-3 bg-amber-950/90 border border-amber-500/50 rounded-lg text-xs font-mono text-amber-200 flex items-center justify-between shadow-lg"
          >
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{notification}</span>
            </div>
            <button onClick={() => setNotification(null)} className="text-zinc-400 hover:text-white text-xs ml-4">✕</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TAB CONTENT */}
      <div className="relative z-10 mt-6 space-y-6">

        {/* TAB 1: MONITOR DE BÚNKER & EM */}
        {activeTab === 'monitor' && (
          <div className="space-y-6">
            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-zinc-900/90 border border-zinc-800 p-3.5 rounded-xl">
                <div className="flex items-center justify-between text-zinc-400 mb-1">
                  <span className="text-[11px] font-mono">Densidad Flujo Magnético</span>
                  <Activity className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <div className="text-base font-bold text-white font-mono">{sampleFluxT} µT</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Límite seguridad: &lt; 5.0 µT</div>
              </div>

              <div className="bg-zinc-900/90 border border-zinc-800 p-3.5 rounded-xl">
                <div className="flex items-center justify-between text-zinc-400 mb-1">
                  <span className="text-[11px] font-mono">Latencia Redis EM Bus</span>
                  <Zap className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="text-base font-bold text-white font-mono">{redisLatencyMs} ms</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Ingesta sub-milisegundo</div>
              </div>

              <div className="bg-zinc-900/90 border border-zinc-800 p-3.5 rounded-xl">
                <div className="flex items-center justify-between text-zinc-400 mb-1">
                  <span className="text-[11px] font-mono">Presión Búnker Estanca</span>
                  <Disc className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <div className="text-base font-bold text-white font-mono">{bunkerPressureKPa} kPa</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Presión positiva activa</div>
              </div>

              <div className="bg-zinc-900/90 border border-zinc-800 p-3.5 rounded-xl">
                <div className="flex items-center justify-between text-zinc-400 mb-1">
                  <span className="text-[11px] font-mono">Blindaje Faraday</span>
                  <Lock className="w-3.5 h-3.5 text-indigo-400" />
                </div>
                <div className="text-base font-bold text-emerald-400 font-mono">100% Hermético</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">Atenuación 120 dB</div>
              </div>
            </div>

            {/* Real-time EM Spectrum Visualizer */}
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-5 md:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm md:text-base font-bold text-white flex items-center gap-2">
                    <Radio className="w-4 h-4 text-amber-400" />
                    Espectro de Emisiones Electromagnéticas de Baja Latencia
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Captura en tiempo real del material bajo prueba en cámara sellada mediante bus Redis.
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded text-xs font-mono bg-zinc-800 border border-zinc-700 text-zinc-300">
                  Frecuencia Base: 7.83 Hz Schumann
                </span>
              </div>

              {/* Spectral Bars */}
              <div className="bg-zinc-950/90 p-4 rounded-xl border border-zinc-800/80">
                <div className="h-36 flex items-end gap-1 sm:gap-2 justify-between">
                  {emSpectrum.map((val, idx) => {
                    const isHigh = val > 65;
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1 group relative">
                        <div 
                          style={{ height: `${val}%` }}
                          className={`w-full rounded-t transition-all duration-300 ${
                            isHigh 
                              ? 'bg-gradient-to-t from-amber-600 via-yellow-500 to-amber-300 shadow-[0_0_8px_rgba(245,158,11,0.7)]' 
                              : 'bg-gradient-to-t from-zinc-800 to-amber-600/70'
                          }`}
                        />
                        <span className="text-[9px] font-mono text-zinc-500 hidden sm:inline">
                          {idx * 4}Hz
                        </span>
                        <div className="absolute -top-7 hidden group-hover:block z-30 bg-zinc-800 text-[10px] font-mono text-amber-300 px-1.5 py-0.5 rounded border border-zinc-700 pointer-events-none whitespace-nowrap">
                          {val}% a {idx * 4} Hz
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-3 pt-2 border-t border-zinc-800/60 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                  <span>0 Hz (DC / Estático)</span>
                  <span>48 Hz (Zona Crítica)</span>
                  <span>96 Hz (Harmónico Alto)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CLASIFICADOR DE NIVELES DE RIESGO LR-0 A LR-5 */}
        {activeTab === 'classifier' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-400" />
                    Clasificador Automatizado de Niveles de Riesgo LR-0 a LR-5
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Evaluación continua de estabilidad del material anómalo y activación automática de contención.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-zinc-400">Simular Nivel:</span>
                  <select
                    value={currentRisk}
                    onChange={(e) => {
                      const lvl = e.target.value as RiskLevel;
                      setCurrentRisk(lvl);
                      triggerNotification(`Nivel de riesgo conmutado a ${lvl}: ${RISK_LEVELS.find(r => r.level === lvl)?.title}`);
                    }}
                    className="bg-zinc-800 border border-zinc-700 rounded-lg px-2.5 py-1 text-xs font-mono text-white cursor-pointer"
                  >
                    {RISK_LEVELS.map(r => (
                      <option key={r.level} value={r.level}>{r.level} - {r.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Levels Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {RISK_LEVELS.map(def => {
                  const isCurrent = def.level === currentRisk;
                  return (
                    <div
                      key={def.level}
                      onClick={() => {
                        setCurrentRisk(def.level);
                        triggerNotification(`Nivel seleccionado: ${def.level}`);
                      }}
                      className={`p-4 rounded-xl border transition-all cursor-pointer ${def.bgColor} ${
                        isCurrent 
                          ? `${def.borderColor} border-2 shadow-lg ring-1 ring-amber-500/50` 
                          : 'border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-base font-black font-mono ${def.color}`}>{def.level}</span>
                        {isCurrent && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                            ACTIVO
                          </span>
                        )}
                      </div>
                      <h4 className="text-xs font-bold text-white mb-1">{def.title}</h4>
                      <p className="text-xs text-zinc-300 leading-relaxed mb-3">{def.description}</p>
                      <div className="pt-2 border-t border-zinc-800/80 text-[11px] font-mono text-zinc-400">
                        <span className="text-zinc-500">Acción: </span>
                        <span className={def.color}>{def.actionRequired}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: AUDITORÍA INMUTABLE */}
        {activeTab === 'audit' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-amber-400" />
                    Motor de Auditoría Continua con Trazabilidad Inmutable
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Bitácoras persistidas en PostgreSQL con firma SHA-256 sin almacenar intenciones personales.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const newEntry: AuditLogEntry = {
                      id: `AUD-${Math.floor(Math.random() * 9000) + 1000}`,
                      timestamp: new Date().toISOString().substring(11, 19) + ' UTC',
                      riskLevel: currentRisk,
                      sensorNode: 'Sensor-Faraday-Live',
                      deltaFreqHz: `+${(Math.random() * 0.3).toFixed(2)} Hz`,
                      hash: `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 6)}`,
                      mirrorSanitized: true
                    };
                    setAuditLogs(prev => [newEntry, ...prev.slice(0, 9)]);
                    triggerNotification(`Entrada de auditoría inmutable ${newEntry.id} sellada en PostgreSQL.`);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs font-mono transition-colors cursor-pointer"
                >
                  Registrar Evento
                </button>
              </div>

              {/* Logs Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="border-b border-zinc-800 text-zinc-400">
                      <th className="pb-3 px-3">ID Evento</th>
                      <th className="pb-3 px-3">Timestamp</th>
                      <th className="pb-3 px-3">Nivel LR</th>
                      <th className="pb-3 px-3">Nodo Sensor</th>
                      <th className="pb-3 px-3">Delta Frecuencia</th>
                      <th className="pb-3 px-3">Hash Criptográfico</th>
                      <th className="pb-3 px-3">Privacidad Mirror</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/60">
                    {auditLogs.map(log => (
                      <tr key={log.id} className="hover:bg-zinc-850/50">
                        <td className="py-2.5 px-3 font-bold text-amber-300">{log.id}</td>
                        <td className="py-2.5 px-3 text-zinc-300">{log.timestamp}</td>
                        <td className="py-2.5 px-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            log.riskLevel === 'LR-0' ? 'bg-emerald-950 text-emerald-300' :
                            log.riskLevel === 'LR-1' ? 'bg-cyan-950 text-cyan-300' :
                            log.riskLevel === 'LR-2' ? 'bg-yellow-950 text-yellow-300' :
                            'bg-rose-950 text-rose-300'
                          }`}>
                            {log.riskLevel}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-zinc-300">{log.sensorNode}</td>
                        <td className="py-2.5 px-3 text-zinc-300">{log.deltaFreqHz}</td>
                        <td className="py-2.5 px-3 text-zinc-400">{log.hash}</td>
                        <td className="py-2.5 px-3 text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Sanitizado
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: FILTRO DE FRECUENCIA ÉTICO */}
        {activeTab === 'filter' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Sliders className="w-5 h-5 text-amber-400" />
                    Filtro de Frecuencia de Datos: Desacoplamiento de Intenciones
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Mecanismo matemático que neutraliza cualquier correlación con la mente del usuario, limitando el registro a oscilaciones puramente físicas.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setFrequencyFilterActive(!frequencyFilterActive);
                    triggerNotification(`Filtro de frecuencia ${!frequencyFilterActive ? 'ACTIVADO' : 'DESACTIVADO'}.`);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer ${
                    frequencyFilterActive 
                      ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50' 
                      : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                  }`}
                >
                  Filtro: {frequencyFilterActive ? 'ACTIVO' : 'INACTIVO'}
                </button>
              </div>

              {/* Filter Pillars */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="bg-zinc-950/70 p-4 rounded-xl border border-zinc-800 space-y-2">
                  <div className="text-xs font-bold text-amber-300 font-mono">1. BARRIDO SELECTIVO</div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Aísla las bandas de emisión del material (0.5 Hz a 120 Hz) descartando patrones de ondas biológicas cerebrales (Alfa, Beta, Theta).
                  </p>
                </div>

                <div className="bg-zinc-950/70 p-4 rounded-xl border border-zinc-800 space-y-2">
                  <div className="text-xs font-bold text-cyan-300 font-mono">2. MEMBRANA DE ESPEJO</div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    El operador observa el experimento como un espejo reflexivo sin bidireccionalidad. La intención no interactúa con la matriz física.
                  </p>
                </div>

                <div className="bg-zinc-950/70 p-4 rounded-xl border border-zinc-800 space-y-2">
                  <div className="text-xs font-bold text-rose-300 font-mono">3. PURGA VOLÁTIL</div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Cero retención de micro-estados. Cada paquete no clasificado como material inerte es purgado de la memoria en milisegundos.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
                <span className="text-xs text-zinc-300">
                  Ejecutar purga manual de buffers volátiles de Redis y memorias intermedias:
                </span>
                <button
                  onClick={handlePurgeBuffers}
                  className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs font-mono transition-colors cursor-pointer"
                >
                  Purga de Buffers
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SALUD BIOLÓGICA DEL EQUIPO */}
        {activeTab === 'health' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <HeartPulse className="w-5 h-5 text-rose-400" />
                    Dashboard de Monitoreo Biológico y de Salud del Equipo
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Telemetría no invasiva de signos vitales para detectar fatiga mental y exposición bioelectromagnética en tiempo real.
                  </p>
                </div>
                <span className="px-3 py-1 rounded bg-rose-950/60 border border-rose-500/40 text-xs font-mono text-rose-300">
                  4 Operadores Conectados
                </span>
              </div>

              {/* Researchers Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {teamHealth.map(member => (
                  <div key={member.id} className="p-4 rounded-xl bg-zinc-950/70 border border-zinc-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-amber-400 font-bold">{member.id}</span>
                        <h4 className="text-xs font-bold text-white">{member.codename}</h4>
                        <span className="text-[11px] text-zinc-400">{member.role}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                        {member.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-zinc-850 text-xs font-mono">
                      <div className="bg-zinc-900 p-2 rounded">
                        <span className="text-[10px] text-zinc-500 block">Ritmo Cardíaco</span>
                        <span className="font-bold text-white">{member.heartRate} BPM</span>
                      </div>
                      <div className="bg-zinc-900 p-2 rounded">
                        <span className="text-[10px] text-zinc-500 block">Exposición EM</span>
                        <span className="font-bold text-amber-300">{member.emExposureMicroT} µT</span>
                      </div>
                      <div className="bg-zinc-900 p-2 rounded">
                        <span className="text-[10px] text-zinc-500 block">Fatiga Mental</span>
                        <span className="font-bold text-cyan-300">{member.cognitiveFatiguePercent}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: PROTOCOLO KILL-SWITCH */}
        {activeTab === 'killswitch' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/80 border border-rose-500/30 rounded-xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <PowerOff className="w-5 h-5 text-rose-500" />
                    Protocolo de Emergencia 'Kill-Switch' Físico y Digital
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Interrupción absoluta de alimentación en la celda de prueba, desacoplamiento de interfaces de red y purga total de memoria.
                  </p>
                </div>
                <div className="px-3 py-1 rounded bg-rose-950/80 border border-rose-500/60 text-xs font-mono font-bold text-rose-300">
                  ESTADO: {killSwitchActive ? 'DESENCADENADO (BLOQUEADO)' : 'ARMADO & LISTO'}
                </div>
              </div>

              {/* Protocol Action Stages */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                  <span className="text-xs font-mono font-bold text-rose-400">PASO 1: CORTE DE POTENCIA</span>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Apertura de disyuntores de vacío en sub-milisegundos, eliminando cualquier excitación resonante sobre la muestra desconocida.
                  </p>
                </div>

                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                  <span className="text-xs font-mono font-bold text-amber-400">PASO 2: SELLADO NEUMÁTICO</span>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Cierre hermético de compuertas de blindaje multicapa para evitar fugas electromagnéticas o de partículas.
                  </p>
                </div>

                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-2">
                  <span className="text-xs font-mono font-bold text-cyan-400">PASO 3: PURGA VOLÁTIL</span>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    Sobrescritura inmediata de claves temporales de sesión en Redis y corte del túnel mTLS hacia la red exterior.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-xl bg-rose-950/30 border border-rose-500/40">
                <span className="text-xs text-rose-200">
                  En caso de detección de anomalía de nivel LR-4 o LR-5, el sistema ejecutará este procedimiento automáticamente.
                </span>
                {!killSwitchActive ? (
                  <button
                    onClick={handleExecuteKillSwitch}
                    className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-mono font-black text-xs transition-all shadow-lg cursor-pointer shrink-0"
                  >
                    EJECUTAR KILL-SWITCH MANUAL
                  </button>
                ) : (
                  <button
                    onClick={handleResetKillSwitch}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-black text-xs transition-all shadow-lg cursor-pointer shrink-0"
                  >
                    REARMAR SISTEMA NORMAL
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: ROADMAP DE SEGURIDAD */}
        {activeTab === 'roadmap' && (
          <div className="space-y-6">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Layers className="w-5 h-5 text-amber-400" />
                    Roadmap de Seguridad Preventiva y Contención
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Cronograma de las 5 fases estratégicas de ingeniería e integridad operativa.
                  </p>
                </div>
                <span className="px-3 py-1 rounded bg-amber-500/20 text-amber-300 text-xs font-mono border border-amber-500/30 font-bold">
                  Estándar ISO 27001 / Búnker Blindado
                </span>
              </div>

              <div className="space-y-3 pt-2">
                {[
                  { phase: '1', title: 'Entorno de Aislamiento y Blindaje de Infraestructura', desc: 'Despliegue del búnker físico Faraday con Kubernetes On-Premise y micro-segmentación de redes.', status: 'Completado' },
                  { phase: '2', title: 'Módulo de Registro de Incidentes y Clasificación LR', desc: 'Implementación del algoritmo de clasificación de riesgos LR-0 a LR-5 y persistencia inmutable en PostgreSQL.', status: 'Completado' },
                  { phase: '3', title: 'Motor de Análisis de Emisiones EM con Sensores Externos', desc: 'Integración del pipeline Redis de latencia ultra-baja para lecturas piezoeléctricas y espectro EM.', status: 'Completado' },
                  { phase: '4', title: 'Sistema de Auditoría Inmutable para Trazabilidad Científica', desc: 'Firmado criptográfico de eventos y trazabilidad reproducible sin retención de intenciones.', status: 'En Operación' },
                  { phase: '5', title: 'Protocolos de Seguridad Humana y Evacuación Automática', desc: 'Activación del monitoreo biofísico de investigadores y enlace directo con el Kill-Switch de contención.', status: 'En Operación' },
                ].map(item => (
                  <div key={item.phase} className="p-4 bg-zinc-950/70 border border-zinc-800 rounded-xl flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-xs font-black text-amber-400 w-6 mt-0.5">0{item.phase}</span>
                      <div>
                        <h4 className="text-xs font-bold text-white">{item.title}</h4>
                        <p className="text-xs text-zinc-400 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-500/30 shrink-0">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
