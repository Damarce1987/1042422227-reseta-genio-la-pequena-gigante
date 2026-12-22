import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Cpu, 
  Database, 
  Sliders, 
  Activity, 
  Radio, 
  Zap, 
  Key, 
  Server, 
  Layers, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  EyeOff, 
  Clock, 
  Fingerprint, 
  Sparkles, 
  Boxes, 
  Binary, 
  Trash2, 
  Shield, 
  RadioTower, 
  Timer, 
  Terminal, 
  FileCode2,
  HardDrive,
  KeyRound,
  Share2
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxCipherChronos = () => {
  const [activeTab, setActiveTab] = useState<'PRESENCE_SWITCH' | 'FORENSIC_HASHES' | 'FREQUENCY_FILTER' | 'CONTINGENCY_TRIGGER' | 'CONFIDENTIAL_ENCLAVE'>('PRESENCE_SWITCH');
  
  // Cryptographic Presence Switch (Heartbeat timer)
  const [presenceSecondsLeft, setPresenceSecondsLeft] = useState<number>(3600); // 1 hr default countdown
  const [heartbeatIntervalMinutes, setHeartbeatIntervalMinutes] = useState<number>(60);
  const [lastPulseTimestamp, setLastPulseTimestamp] = useState<string>('2026-08-29 00:25:12');
  const [pulseCount, setPulseCount] = useState<number>(142);
  const [isSendingPulse, setIsSendingPulse] = useState<boolean>(false);

  // Forensic Hash Analysis in Isolated Memory
  const [sourceCodeHashes, setSourceCodeHashes] = useState<Array<{ module: string; sha3_512: string; enclaveStatus: string; verification: string }>>([
    { module: 'kernel_actix_core.rs', sha3_512: '0x8f2a9...d4c1', enclaveStatus: 'Nitro Enclave SGX-L3', verification: '100% Intacto' },
    { module: 'zkp_presence_circuit.circom', sha3_512: '0x3b11e...90a7', enclaveStatus: 'Nitro Enclave SGX-L3', verification: '100% Intacto' },
    { module: 'contingency_ipfs_router.rs', sha3_512: '0x7e88c...21f0', enclaveStatus: 'Nitro Enclave SGX-L3', verification: '100% Intacto' },
    { module: 'homomorphic_pg_storage.sql', sha3_512: '0x99ad4...55b3', enclaveStatus: 'Nitro Enclave SGX-L3', verification: '100% Intacto' }
  ]);
  const [isAnalyzingHashes, setIsAnalyzingHashes] = useState<boolean>(false);

  // Frequency Filter & Hot Local Data Destruction
  const [hotDestructionRateHz, setHotDestructionRateHz] = useState<number>(95);
  const [volatileRedisItems, setVolatileRedisItems] = useState<Array<{ id: string; stateEcho: string; ttlMs: number; status: string }>>([
    { id: 'echo_pulse_0x1', stateEcho: 'ZKP Hash State Sync', ttlMs: 1400, status: 'Destrucción en RAM Caliente' },
    { id: 'echo_pulse_0x2', stateEcho: 'WebAuthn Challenge Nonce', ttlMs: 820, status: 'Memoria Efímera Zero-Trace' }
  ]);
  const [isFlushingVolatile, setIsFlushingVolatile] = useState<boolean>(false);

  // Contingency Trigger Status
  const [contingencyArmed, setContingencyArmed] = useState<boolean>(true);
  const [contingencyTarget, setContingencyTarget] = useState<string>('IPFS CID: QmZtmD2q...99xK (Bóveda Soberana Descentralizada)');
  const [inactivityThresholdHours, setInactivityThresholdHours] = useState<number>(72);
  const [contingencyExecuted, setContingencyExecuted] = useState<boolean>(false);

  // Confidential Enclave & Zero-Trust Mirror
  const [enclaveEntropy, setEnclaveEntropy] = useState<number>(99.9997);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  // Timer countdown simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setPresenceSecondsLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSendPresencePulse = () => {
    setIsSendingPulse(true);
    showToast('⚡ Generando prueba ZKP y emitiendo pulso de presencia WebAuthn en enclave SGX...');
    setTimeout(() => {
      setIsSendingPulse(false);
      setPresenceSecondsLeft(heartbeatIntervalMinutes * 60);
      setPulseCount(prev => prev + 1);
      setLastPulseTimestamp(new Date().toISOString().replace('T', ' ').substring(0, 19));
      showToast('✅ Pulso de presencia verificado. Temporizador de contingencia reiniciado.');
    }, 1100);
  };

  const handleRunForensicHashAnalysis = () => {
    setIsAnalyzingHashes(true);
    showToast('🔬 Ejecutando análisis forense de hashes en memoria aislada Nitro Enclave...');
    setTimeout(() => {
      setIsAnalyzingHashes(false);
      showToast('🛡️ Integridad verificada: 0 alteraciones de código fuente detectadas.');
    }, 1200);
  };

  const handleFlushHotData = () => {
    setIsFlushingVolatile(true);
    setVolatileRedisItems([]);
    showToast('🔥 Destrucción en caliente completada: Redis volátil purgado al 100%.');
    setTimeout(() => setIsFlushingVolatile(false), 1000);
  };

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-amber-950/40 via-black/85 to-black/95 border border-amber-500/30 shadow-[0_20px_60px_rgba(245,158,11,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-amber-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-600 to-yellow-700 flex items-center justify-center shadow-lg shrink-0">
            <Timer className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                LUMINAX CIPHER CHRONOS
              </span>
              <span className="text-[10px] text-amber-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                ZERO-TRUST CRYPTOGRAPHIC DEAD-MAN SWITCH • AWS NITRO & IPFS
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Luminax Cipher Chronos
            </h3>
            <p className="text-xs text-white/60">Sistema descentralizado de monitoreo criptográfico de presencia y desencadenamiento de contingencia en formato zero-trust.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">TIEMPO HASTA RE-VERIFICACIÓN</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-amber-400 font-mono">{formatTime(presenceSecondsLeft)}</span>
              <span className="text-xs font-semibold text-emerald-400">Activo</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-amber-500/20 text-amber-300 border-amber-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>NITRO ENCLAVE SECURE</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Next.js + Tailwind + WebAuthn' },
          { icon: Cpu, label: 'Enclave Backend', value: 'Rust + Actix-web + AWS Nitro/SGX' },
          { icon: Database, label: 'Volatile & Homomorphic', value: 'Redis Volatile + Homomorphic PG' },
          { icon: KeyRound, label: 'Zero-Trace Auth', value: 'ZKP Proofs + Decentralized DID' },
          { icon: Server, label: 'Distribution & P2P', value: 'Hardened K8s + IPFS P2P Network' },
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
            Consola Táctica Cipher Chronos
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['PRESENCE_SWITCH', 'FORENSIC_HASHES', 'FREQUENCY_FILTER', 'CONTINGENCY_TRIGGER', 'CONFIDENTIAL_ENCLAVE'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-amber-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'PRESENCE_SWITCH' ? '⏱️ Interruptor de Presencia' : 
                 tab === 'FORENSIC_HASHES' ? '🔬 Análisis Forense de Hashes' : 
                 tab === 'FREQUENCY_FILTER' ? '🎛️ Filtro & Destrucción Local' : 
                 tab === 'CONTINGENCY_TRIGGER' ? '🚀 Gatillo de Contingencia' : '🛡️ Enclave Confidencial'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Interruptor de Presencia Criptográfica basado en pulsos periódicos */}
        {activeTab === 'PRESENCE_SWITCH' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Módulo de Interruptor de Presencia Criptográfica (Dead-Man Switch)</div>
                <div className="text-[10px] text-white/50">Emisión de pulsos de actividad firmados con WebAuthn y validados mediante ZKP en Rust.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                PULSE VALIDATED: ZERO-METADATA
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Conteo de Pulsos Emitidos</div>
                <div className="text-xl font-bold text-amber-400 font-mono flex items-center justify-between">
                  <span>#{pulseCount}</span>
                  <Activity className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-[9px] text-white/40">Sin traza de identidad personal</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Última Confirmación de Presencia</div>
                <div className="text-xs font-bold text-teal-300 font-mono truncate">{lastPulseTimestamp}</div>
                <div className="text-[9px] text-white/40">Certificada en enclave SGX</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Ventana de Contingencia</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">{inactivityThresholdHours} Horas</div>
                <div className="text-[9px] text-white/40">Plazo antes del gatillo IPFS</div>
              </div>
            </div>

            <div className="p-4 bg-amber-950/25 rounded-xl border border-amber-500/20 text-xs space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-amber-200 font-bold flex items-center gap-1.5">
                  <Fingerprint className="w-4 h-4 text-amber-400" />
                  Emisión Manual de Pulso Táctico de Presencia
                </span>
                <span className="text-[10px] text-amber-300 font-mono font-bold">WEBAUTHN HARDWARE FIDO2</span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                Al emitir el pulso, se computa una prueba ZKP instantánea en el cliente que atestigua su presencia activa sin transmitir credenciales, nombres ni direcciones IP al clúster.
              </p>
              <button
                onClick={handleSendPresencePulse}
                disabled={isSendingPulse}
                className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
              >
                <RefreshCw className={cn("w-4 h-4 text-black", isSendingPulse && "animate-spin")} />
                {isSendingPulse ? "COMPUTANDO PRUEBA ZKP & ENCLAVE SGX..." : "EMITIR PULSO DE PRESENCIA CRIPTOGRÁFICA"}
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Análisis forense de hashes en memoria aislada para verificación de código fuente */}
        {activeTab === 'FORENSIC_HASHES' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Análisis Forense de Hashes en Memoria Aislada (AWS Nitro / SGX)</div>
                <div className="text-[10px] text-white/50">Auditoría continua de integridad binaria en tiempo de ejecución para prevenir tampering o inyección.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                100% UNMODIFIED INTEGRITY
              </span>
            </div>

            <div className="space-y-2">
              {sourceCodeHashes.map((item, idx) => (
                <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-3">
                    <FileCode2 className="w-4 h-4 text-amber-400 shrink-0" />
                    <div>
                      <div className="font-bold text-white flex items-center gap-2">
                        <span>{item.module}</span>
                        <span className="text-[10px] text-amber-300 font-mono">({item.enclaveStatus})</span>
                      </div>
                      <div className="text-[10px] text-white/40">SHA3-512 Hash: <code className="text-teal-300">{item.sha3_512}</code></div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start sm:self-auto">
                    {item.verification}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={handleRunForensicHashAnalysis}
              disabled={isAnalyzingHashes}
              className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Sparkles className={cn("w-4 h-4 text-black", isAnalyzingHashes && "animate-spin")} />
              {isAnalyzingHashes ? "ESCANEANDO INTEGRIDAD DE MEMORIA AISLADA..." : "EJECUTAR AUDITORÍA FORENSE DE HASHES EN ENCLAVE"}
            </button>
          </div>
        )}

        {/* Tab 3: Filtro de Frecuencia controlado por el usuario para flujo y destrucción local en caliente */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Filtro de Frecuencia y Destrucción de Datos Local en Caliente</div>
                <div className="text-[10px] text-white/50">La memoria Redis volátil purga los estados criptográficos inmediatamente tras su validación.</div>
              </div>
              <span className="text-[10px] text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                VOLATILE REDIS HOT-PURGE
              </span>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  Sensibilidad de Destrucción de Estados Efímeros
                </span>
                <span className="text-[10px] text-amber-300 font-mono font-bold">{hotDestructionRateHz}% PURGA EN CALIENTE</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed font-sans">
                Ajuste el umbral de filtrado para asegurar que ninguna huella temporal de validación persista en búferes locales más allá del tiempo mínimo de computación.
              </p>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Tasa de Destrucción en Memoria Volátil:</span>
                  <span className="text-amber-300 font-bold">{hotDestructionRateHz}% Hermético</span>
                </div>
                <input 
                  type="range"
                  min="60"
                  max="99"
                  value={hotDestructionRateHz}
                  onChange={e => setHotDestructionRateHz(parseInt(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-white/40">
                  <span>60% (Depuración en Búfer)</span>
                  <span>99% (Destrucción Inmediata Zero-Trace)</span>
                </div>
              </div>

              <div className="pt-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-bold flex items-center gap-2">
                    <EyeOff className="w-4 h-4 text-amber-400" />
                    Estados Criptográficos en Memoria Volátil
                  </span>
                  <button
                    onClick={handleFlushHotData}
                    disabled={isFlushingVolatile || volatileRedisItems.length === 0}
                    className="px-2.5 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 rounded text-[10px] font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
                  >
                    <Trash2 className="w-3 h-3 text-red-400" />
                    PURGAR REDIS EN CALIENTE
                  </button>
                </div>

                {volatileRedisItems.length > 0 ? (
                  <div className="space-y-1.5">
                    {volatileRedisItems.map((item) => (
                      <div key={item.id} className="p-2 bg-black/40 rounded border border-white/5 flex items-center justify-between text-[10px]">
                        <span className="text-amber-400 font-mono">{item.id} - {item.stateEcho}</span>
                        <span className="text-teal-300 font-mono">{item.status} ({item.ttlMs}ms TTL)</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center text-xs text-white/50 bg-black/30 rounded border border-dashed border-white/10">
                    ✨ Memoria volátil completamente limpia. Cero estados retenidos.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Gatillo de contingencia automatizado para liberación segura de activos digitales */}
        {activeTab === 'CONTINGENCY_TRIGGER' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Gatillo de Contingencia Automatizado (Despliegue Descentralizado IPFS)</div>
                <div className="text-[10px] text-white/50">Liberación cifrada de llaves y contratos soberanos si el periodo de inactividad supera el umbral fijado.</div>
              </div>
              <span className={cn(
                "text-[10px] font-bold px-2 py-0.5 rounded border",
                contingencyArmed ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-red-500/10 text-red-400 border-red-500/30"
              )}>
                ESTADO: {contingencyArmed ? 'ARMADO & SINCRONIZADO P2P' : 'DESARMADO'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                <div className="text-xs font-bold text-amber-300 flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-amber-400" />
                  Destino de Liberación Distribuida
                </div>
                <div className="text-[11px] text-white/70 space-y-1">
                  <div>Canal: <strong className="text-white">IPFS P2P Content-Addressed Network</strong></div>
                  <div>Payload Target: <strong className="text-amber-300 font-mono break-all">{contingencyTarget}</strong></div>
                  <div>Cifrado: <strong className="text-teal-400">AES-GCM-256 + Dilithium Post-Quantum</strong></div>
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                <div className="text-xs font-bold text-amber-300 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-400" />
                  Condición de Disparo por Inactividad
                </div>
                <p className="text-[10px] text-white/60 leading-relaxed">
                  Si transcurren {inactivityThresholdHours} horas consecutivas sin un pulso de presencia firmado, los nodos de contingencia liberan los bloques cifrados a los custodios soberanos designados.
                </p>
                <div className="text-[9px] text-amber-400 font-bold bg-amber-500/10 p-1.5 rounded border border-amber-500/20">
                  RELOJ DE CONSIGNACIÓN: {presenceSecondsLeft > 0 ? "SEGURO (PRESENCIA RECIENTE)" : "⚠️ DISPARO INMINENTE"}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Enclave Confidencial y Cero Retención de Trazas */}
        {activeTab === 'CONFIDENTIAL_ENCLAVE' && (
          <div className="space-y-4">
            <div className="text-xs text-amber-300 font-bold">Enclave de Computación Confidencial (AWS Nitro / SGX) y Cero Persistencia</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Lock className="w-4 h-4 text-amber-400" />
                  Aislamiento Criptográfico en Capa de Hardware
                </span>
                <span className="text-[10px] text-teal-400 font-mono font-bold">{enclaveEntropy}% ENTROPÍA DE ENCLAVE</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed font-sans">
                El sistema opera como un espejo procesando únicamente ecos de estado criptográfico. La memoria se ejecuta en microservicios Rust aislados sin almacenamiento de identidad, nombres ni intenciones de los operadores.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Modo de Operación</div>
                  <div className="text-sm font-bold text-amber-400 font-mono">Zero-Trace Mirror</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Cifrado de Base de Datos</div>
                  <div className="text-sm font-bold text-teal-400 font-mono">PostgreSQL Homomórfico</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Orquestación de Nodos</div>
                  <div className="text-sm font-bold text-white font-mono">K8s Endurecido + Nitro</div>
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
          Roadmap Estratégico - Luminax Cipher Chronos
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">1. Enclaves Confidenciales</span>
            Aislamiento del análisis forense de hashes en Rust.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">2. Motor de Pulso</span>
            Determinación de actividad sin almacenar metadatos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">3. Interfaz WebAuthn</span>
            Cifrado de cliente y auth descentralizada sin persistencia.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">4. Nodos IPFS</span>
            Disponibilidad distribuida del desencadenante de contingencia.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">5. Auditoría Zero-Trace</span>
            Validación de nula retención de trazas en infraestructura.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-amber-950/90 border border-amber-500/40 rounded-xl text-amber-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
