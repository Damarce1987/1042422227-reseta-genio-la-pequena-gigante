import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Cpu, 
  Database, 
  Sliders, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Sparkles, 
  Layers, 
  Lock, 
  Key, 
  EyeOff, 
  Server, 
  Boxes, 
  RefreshCw, 
  Zap, 
  Scale, 
  Terminal, 
  UserCheck, 
  Fingerprint, 
  Network, 
  FileCode, 
  FileText, 
  SlidersHorizontal,
  Bot,
  User,
  GitBranch,
  Search,
  Code2,
  Bug,
  Shield,
  Radio,
  Eye,
  KeyRound,
  FileCheck2,
  Bomb,
  HardDrive
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaGuardianSystem = () => {
  const [activeTab, setActiveTab] = useState<'DFF_FILTER' | 'HONEYPOT_SYSTEM' | 'THOUGHT_ENCRYPTION' | 'LOG_AS_MIRROR' | 'INTRUSION_CONTAINMENT'>('DFF_FILTER');

  // 1. Filtro Dinámico de Frecuencia (DFF) para bloqueo preventivo
  const [dffFrequencyHz, setDffFrequencyHz] = useState<number>(104);
  const [dffThreshold, setDffThreshold] = useState<number>(98.9);
  const [blockedThreatsCount, setBlockedThreatsCount] = useState<number>(342);
  const [isCalibratingDff, setIsCalibratingDff] = useState<boolean>(false);

  // 2. Sistema de Señuelos (HoneyPot) con trazabilidad de auditoría
  const [honeypots, setHoneypots] = useState([
    { id: 'HPOT-ORBIT-01', decoyType: 'Falso Servidor de Claves Cuánticas', targetVector: 'Inyección de Cargas No Autenticadas', trappedIntruders: 19, status: 'Activo / Aislando', captureRate: '99.9%' },
    { id: 'HPOT-DB-02', decoyType: 'Clúster Turso Espejo Sintético', targetVector: 'Sondeo Exfiltración SQL', trappedIntruders: 43, status: 'Activo / Aislando', captureRate: '100%' },
    { id: 'HPOT-AUTH-03', decoyType: 'Portal Falso WebAuthn Passkeys', targetVector: 'Ataques Heurísticos de Diccionario', trappedIntruders: 88, status: 'Activo / Aislando', captureRate: '99.7%' }
  ]);
  const [isDeployingDecoy, setIsDeployingDecoy] = useState<boolean>(false);

  // 3. Cifrado de ecos de pensamiento sin persistencia de intenciones
  const [volatileEchos, setVolatileEchos] = useState([
    { id: 'ECHO-SEC-01', context: 'Comando de cifrado AES-256 en memoria volátil de Rust', hash: 'BLAKE3:9f1c...81da', ephemeralExpiry: '3.2s restantes' },
    { id: 'ECHO-SEC-02', context: 'Atestación de identidad vía Passkey WebAuthn', hash: 'BLAKE3:3a4b...c09e', ephemeralExpiry: '1.8s restantes' },
    { id: 'ECHO-SEC-03', context: 'Aislamiento de micro-región privada Fly.io', hash: 'BLAKE3:88de...7710', ephemeralExpiry: '4.5s restantes' }
  ]);
  const [isPurgingEchos, setIsPurgingEchos] = useState<boolean>(false);

  // 4. Auditoría inmutable de accesos internos (Log-as-a-Mirror)
  const [accessLogs, setAccessLogs] = useState([
    { id: 'LOG-MR-101', timestamp: '22:20:11.401', actor: 'WebAuthn Root Node', action: 'Atestación biométrica de hardware', state: 'Verificado', latency: '0.8ms' },
    { id: 'LOG-MR-102', timestamp: '22:21:45.890', actor: 'Turso LibSQL Client', action: 'Consulta transitoria con TDE AES-256', state: 'Auditado', latency: '1.2ms' },
    { id: 'LOG-MR-103', timestamp: '22:23:02.112', actor: 'Actix-Web Core Dispatcher', action: 'Enrutamiento aislado en red privada', state: 'Verificado', latency: '0.4ms' }
  ]);

  // 5. Protocolo de contención de intrusiones de baja latencia
  const [containmentMode, setContainmentMode] = useState<'AUTO_DEFENSE' | 'MAXIMUM_ISOLATION' | 'SILENT_MIRROR'>('AUTO_DEFENSE');
  const [containmentLatencyMs, setContainmentLatencyMs] = useState<number>(0.24);
  const [isExecutingContainment, setIsExecutingContainment] = useState<boolean>(false);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const handleCalibrateDff = () => {
    setIsCalibratingDff(true);
    showToast('🛡️ Calibrando Filtro Dinámico de Frecuencia (DFF) y actualizando umbral...');
    setTimeout(() => {
      setIsCalibratingDff(false);
      setBlockedThreatsCount(prev => prev + 8);
      showToast('✅ Filtro DFF calibrado a 104 Hz: 8 sondas no autorizadas neutralizadas.');
    }, 1200);
  };

  const handleDeployDecoy = () => {
    setIsDeployingDecoy(true);
    showToast('🪤 Generando señuelo cuántico (HoneyPot) con trazabilidad de auditoría...');
    setTimeout(() => {
      setIsDeployingDecoy(false);
      showToast('✨ Señuelo desplegado en Fly.io: Monitoreando vectores de ataque en tiempo real.');
    }, 1100);
  };

  const handlePurgeEchos = () => {
    setIsPurgingEchos(true);
    setVolatileEchos([]);
    showToast('🪞 Cifrado de Ecos: Memoria efímera purgada. Cero persistencia de intenciones.');
    setTimeout(() => setIsPurgingEchos(false), 900);
  };

  const handleTriggerContainment = () => {
    setIsExecutingContainment(true);
    showToast('⚡ Ejecutando protocolo de contención de intrusiones de sub-milisegundo en Rust...');
    setTimeout(() => {
      setIsExecutingContainment(false);
      setContainmentMode(prev => prev === 'AUTO_DEFENSE' ? 'MAXIMUM_ISOLATION' : 'AUTO_DEFENSE');
      showToast('🔒 Contención completada: Red privada aislada y tráfico hostil neutralizado.');
    }, 1200);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-cyan-950/40 via-zinc-950/85 to-black/95 border border-cyan-500/30 shadow-[0_20px_60px_rgba(6,182,212,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-cyan-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 via-teal-600 to-blue-800 flex items-center justify-center shadow-lg shrink-0 border border-white/20">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30">
                LUMINA GUARDIAN SYSTEM
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                SOVEREIGN CYBER-INTELLIGENCE & QUANTUM MIRROR
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Lumina Guardian System
            </h3>
            <p className="text-xs text-white/60">Arquitectura de ciber-inteligencia soberana y protección de identidad digital mediante espejos cuánticos.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">AMENAZAS NEUTRALIZADAS</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-cyan-400 font-mono">{blockedThreatsCount}</span>
              <span className="text-xs font-semibold text-emerald-400">DFF 100% SLA</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-cyan-500/20 text-cyan-300 border-cyan-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <Fingerprint className="w-4 h-4 text-cyan-400" />
            <span>WEBAUTHN PASSKEYS</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Next.js RSC + E2E Encryption' },
          { icon: Cpu, label: 'Backend Speed', value: 'Rust (Actix-Web) High Perf' },
          { icon: Database, label: 'Database Storage', value: 'Turso (LibSQL) AES-256' },
          { icon: KeyRound, label: 'Passwordless Auth', value: 'WebAuthn (Passkeys Native)' },
          { icon: Server, label: 'Deployment Matrix', value: 'Fly.io Private Isolated Regions' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-cyan-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            Centro de Operaciones de Ciber-Defensa Lumina Guardian
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['DFF_FILTER', 'HONEYPOT_SYSTEM', 'THOUGHT_ENCRYPTION', 'LOG_AS_MIRROR', 'INTRUSION_CONTAINMENT'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-cyan-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'DFF_FILTER' ? '🛡️ Filtro DFF Dinámico' : 
                 tab === 'HONEYPOT_SYSTEM' ? '🪤 Sistema de Señuelos' : 
                 tab === 'THOUGHT_ENCRYPTION' ? '🔒 Cifrado de Ecos' : 
                 tab === 'LOG_AS_MIRROR' ? '🪞 Log-as-a-Mirror' : '⚡ Contención Intrusión'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Filtro Dinámico de Frecuencia (DFF) para bloqueo preventivo */}
        {activeTab === 'DFF_FILTER' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Filtro Dinámico de Frecuencia (DFF) para Bloqueo Preventivo</div>
                <div className="text-[10px] text-white/50">Filtrado espectral en tiempo real para neutralizar sondas y anomalías antes del bus de memoria.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                DFF ACTIVE: {dffFrequencyHz} Hz
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Frecuencia DFF</div>
                <div className="text-xl font-bold text-cyan-400 font-mono flex items-center justify-between">
                  <span>{dffFrequencyHz} Hz</span>
                  <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="text-[9px] text-white/40">Corte preventivo espectral</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Umbral de Precisión</div>
                <div className="text-xl font-bold text-emerald-400 font-mono">{dffThreshold}%</div>
                <div className="text-[9px] text-white/40">Cero falsos positivos</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Amenazas Bloqueadas</div>
                <div className="text-xl font-bold text-teal-300 font-mono">{blockedThreatsCount}</div>
                <div className="text-[9px] text-white/40">Neutralizadas en el borde</div>
              </div>
            </div>

            <div className="p-4 bg-cyan-950/20 rounded-xl border border-cyan-500/20 text-xs space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-cyan-200 font-bold flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  Calibrador Espectral DFF
                </span>
                <span className="text-[10px] text-cyan-300 font-mono font-bold">{dffFrequencyHz} Hz SELECCIONADOS</span>
              </div>
              <input 
                type="range"
                min="30"
                max="150"
                value={dffFrequencyHz}
                onChange={e => setDffFrequencyHz(parseInt(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-white/40">
                <span>30 Hz (Aislamiento Extremo / Modo Silencioso)</span>
                <span>150 Hz (Filtrado de Alta Velocidad en Tiempo Real)</span>
              </div>
            </div>

            <button
              onClick={handleCalibrateDff}
              disabled={isCalibratingDff}
              className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <RefreshCw className={cn("w-4 h-4 text-black", isCalibratingDff && "animate-spin")} />
              {isCalibratingDff ? "CALIBRANDO FILTRO DFF..." : "CALIBRAR UMBRAL DINÁMICO Y REFORZAR BLOQUEO"}
            </button>
          </div>
        )}

        {/* Tab 2: Sistema de Señuelos (HoneyPot) con trazabilidad de auditoría */}
        {activeTab === 'HONEYPOT_SYSTEM' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Sistema de Señuelos (HoneyPot) con Trazabilidad Cuántica</div>
                <div className="text-[10px] text-white/50">Redirección y aislamiento de intrusos en entornos sandbox sintéticos de alta fidelidad.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                HONEYPOTS DEPLOYED
              </span>
            </div>

            <div className="space-y-2">
              {honeypots.map((hp) => (
                <div key={hp.id} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <Bug className="w-4 h-4 text-cyan-400" />
                      <span>{hp.decoyType}</span>
                      <span className="text-[10px] text-cyan-300 font-mono">({hp.id})</span>
                    </div>
                    <div className="text-[10px] text-white/60 mt-0.5">Vector Objetivo: <span className="text-cyan-200 font-bold">{hp.targetVector}</span></div>
                  </div>
                  <div className="flex items-center gap-3 self-start sm:self-auto">
                    <div className="text-right">
                      <div className="text-[9px] text-white/40">Intrusos Atrapados</div>
                      <div className="text-xs font-bold text-emerald-400 font-mono">{hp.trappedIntruders}</div>
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      {hp.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleDeployDecoy}
              disabled={isDeployingDecoy}
              className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Boxes className={cn("w-4 h-4 text-black", isDeployingDecoy && "animate-spin")} />
              {isDeployingDecoy ? "DESPLEGANDO ENTORNO SEÑUELO..." : "DESPLEGAR NUEVO SEÑUELO SINTÉTICO EN REGIONES PRIVADAS"}
            </button>
          </div>
        )}

        {/* Tab 3: Cifrado de ecos de pensamiento sin persistencia de intenciones */}
        {activeTab === 'THOUGHT_ENCRYPTION' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Cifrado de Ecos de Pensamiento (Zero-Intent Persistence)</div>
                <div className="text-[10px] text-white/50">Procesamiento en memoria tipo lobo solitario sin persistencia en disco ni almacenamiento en la nube.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                EPHEMERAL VOLATILE ONLY
              </span>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <Lock className="w-4 h-4 text-cyan-400" />
                  Ecos de Pensamiento Cifrados en Memoria Volátil
                </div>
                <button
                  onClick={handlePurgeEchos}
                  disabled={isPurgingEchos || volatileEchos.length === 0}
                  className="px-3 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 rounded-lg text-[10px] font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 transition-all"
                >
                  <EyeOff className="w-3 h-3 text-red-400" />
                  PURGAR ECOS
                </button>
              </div>

              {volatileEchos.length > 0 ? (
                <div className="space-y-2">
                  {volatileEchos.map((echo) => (
                    <div key={echo.id} className="p-3 bg-black/40 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <div className="font-bold text-white flex items-center gap-2">
                          <span className="text-cyan-400">{echo.id}</span>
                          <span className="text-cyan-100">{echo.context}</span>
                        </div>
                        <div className="text-[10px] text-teal-300 font-mono mt-0.5">Digest: {echo.hash}</div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 self-start sm:self-auto font-mono">
                        {echo.ephemeralExpiry}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-xs text-white/50 bg-black/30 rounded-lg border border-dashed border-white/10">
                  ✨ Memoria de sesión completamente purgada. Cero intenciones almacenadas.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 4: Auditoría inmutable de accesos internos (Log-as-a-Mirror) */}
        {activeTab === 'LOG_AS_MIRROR' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Auditoría Inmutable de Accesos Internos (Log-as-a-Mirror)</div>
                <div className="text-[10px] text-white/50">Reflejo de auditoría cifrado en reposo con AES-256 en Turso LibSQL.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                IMMUTABLE AUDIT ACTIVE
              </span>
            </div>

            <div className="space-y-2">
              {accessLogs.map((log) => (
                <div key={log.id} className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2 font-mono">
                      <FileCheck2 className="w-4 h-4 text-cyan-400" />
                      <span>{log.actor}</span>
                      <span className="text-[10px] text-white/40">({log.timestamp})</span>
                    </div>
                    <div className="text-[10px] text-white/60 mt-0.5">{log.action}</div>
                  </div>
                  <div className="flex items-center gap-3 self-start sm:self-auto">
                    <span className="text-[10px] text-white/50 font-mono">Latencia: <strong className="text-teal-300">{log.latency}</strong></span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {log.state}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Protocolo de contención de intrusiones de baja latencia */}
        {activeTab === 'INTRUSION_CONTAINMENT' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Protocolo de Contención de Intrusiones de Ultra Baja Latencia</div>
                <div className="text-[10px] text-white/50">Mecanismo reactivo en Rust (Actix-Web) con aislamiento instantáneo de red.</div>
              </div>
              <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                LATENCIA: {containmentLatencyMs} ms
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Modo de Contención</div>
                <div className="text-sm font-bold text-cyan-300 font-mono">{containmentMode}</div>
                <div className="text-[9px] text-white/40">Respuesta sub-milisegundo</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Bus de Comunicación</div>
                <div className="text-sm font-bold text-emerald-400 font-mono">Cifrado E2E Rust Bus</div>
                <div className="text-[9px] text-white/40">Interceptación en memoria</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Infraestructura Aislada</div>
                <div className="text-sm font-bold text-teal-300 font-mono">Fly.io Private VPC</div>
                <div className="text-[9px] text-white/40">Aislamiento por hardware</div>
              </div>
            </div>

            <button
              onClick={handleTriggerContainment}
              disabled={isExecutingContainment}
              className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-400 hover:to-teal-500 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Zap className={cn("w-4 h-4 text-black", isExecutingContainment && "animate-spin")} />
              {isExecutingContainment ? "CONCENTRANDO BARRERA Y REDIRIGIENDO TRÁFICO..." : "ACTIVAR PROTOCOLO DE CONTENCIÓN Y AISLAMIENTO"}
            </button>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-cyan-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-cyan-400" />
          Roadmap Estratégico - Lumina Guardian System
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">1. Núcleo Rust</span>
            Seguridad resiliente de alta performance.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">2. Protocolo Mirror</span>
            Neutralización de agentes externos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">3. Señuelos Cuánticos</span>
            Telemetría y honeypots activos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">4. Panel de Mando</span>
            Reglas de negocio soberanas del usuario.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">5. Hardening Total</span>
            Garantía de anonimato y soberanía.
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
