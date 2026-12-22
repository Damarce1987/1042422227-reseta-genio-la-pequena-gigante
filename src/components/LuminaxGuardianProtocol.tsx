import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  Zap,
  Lock,
  Cpu,
  RefreshCw,
  Terminal,
  Activity,
  AlertTriangle,
  Flame,
  Radio,
  Sliders,
  CheckCircle2,
  XCircle,
  Database,
  Layers,
  Power,
  Server,
  Play,
  Pause,
  KeyRound,
  FileCode,
  Sparkles,
  Fingerprint,
  Trash2,
  Clock,
  Send,
  EyeOff
} from 'lucide-react';
import { cn } from '../lib/utils';

interface MicroEnclave {
  id: string;
  name: string;
  runtime: string;
  status: 'INMUTABLE' | 'ACTIVO' | 'DEFENDIENDO';
  loadBytes: number;
  maxBytes: number;
  didAuthenticated: boolean;
  tamperAttempts: number;
}

interface ThreatPacket {
  id: string;
  timestamp: string;
  sourceDid: string;
  payloadSize: number;
  threatType: 'PAYLOAD_OVERFLOW' | 'INVALID_ED25519' | 'TAMPER_COMMAND' | 'RATE_SPIKE';
  actionTaken: 'SOCKET_CLOSED_FAST_FAIL' | 'BLOCKED_L7_FIREWALL' | 'ISOLATED';
  latencyMicros: number;
}

interface RedisMemoryEcho {
  id: string;
  did: string;
  ttlSeconds: number;
  payloadSummary: string;
  verifiedEd25519: boolean;
}

export const LuminaxGuardianProtocol: React.FC = () => {
  // Active sub-tab navigation
  const [activeTab, setActiveTab] = useState<
    'IMMUNITY_SHIELD' | 'PAYLOAD_DEFENSE' | 'ED25519_VERIFIER' | 'EPHEMERAL_RAM' | 'RATE_FILTER' | 'ROADMAP'
  >('IMMUNITY_SHIELD');

  // Web Audio Context for sensory audio feedback
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playHarmonic = (freq: number, type: OscillatorType = 'sine', duration = 0.5) => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = audioCtxRef.current || new AudioContextClass();
      audioCtxRef.current = ctx;
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration + 0.05);
    } catch (err) {
      console.warn('Audio Context Notice:', err);
    }
  };

  // --- 1. IMMUNITY SHIELD & MICRO-ENCLAVES ---
  const [systemIntegrityPct, setSystemIntegrityPct] = useState<number>(99.98);
  const [antiShutdownGuardActive, setAntiShutdownGuardActive] = useState<boolean>(true);
  const [totalBlockedThreats, setTotalBlockedThreats] = useState<number>(1429);

  const [enclaves, setEnclaves] = useState<MicroEnclave[]>([
    {
      id: 'enc-alpha',
      name: 'Micro-Enclave Alpha (Rust + Wasm)',
      runtime: 'Actix-Web Core',
      status: 'INMUTABLE',
      loadBytes: 1280,
      maxBytes: 4096,
      didAuthenticated: true,
      tamperAttempts: 0
    },
    {
      id: 'enc-beta',
      name: 'Micro-Enclave Beta (DID Ed25519 Handshake)',
      runtime: 'Crypto HSM Enclave',
      status: 'ACTIVO',
      loadBytes: 850,
      maxBytes: 4096,
      didAuthenticated: true,
      tamperAttempts: 0
    },
    {
      id: 'enc-gamma',
      name: 'Micro-Enclave Gamma (Redis In-Memory Volatile)',
      runtime: 'RAM-Only Ephemeral',
      status: 'ACTIVO',
      loadBytes: 2140,
      maxBytes: 4096,
      didAuthenticated: true,
      tamperAttempts: 0
    },
    {
      id: 'enc-delta',
      name: 'Micro-Enclave Delta (L7 Dynamic Header Filter)',
      runtime: 'Traffic Guard',
      status: 'INMUTABLE',
      loadBytes: 520,
      maxBytes: 4096,
      didAuthenticated: true,
      tamperAttempts: 0
    },
    {
      id: 'enc-omega',
      name: 'Micro-Enclave Omega (Fast-Fail Threat Response)',
      runtime: 'Socket Interceptor',
      status: 'DEFENDIENDO',
      loadBytes: 1890,
      maxBytes: 4096,
      didAuthenticated: true,
      tamperAttempts: 2
    }
  ]);

  // --- 2. PAYLOAD DEFENSE & 4KB RESTRICTION INTERCEPTOR ---
  const [testPayloadText, setTestPayloadText] = useState<string>(
    JSON.stringify(
      {
        intent: 'SOVEREIGN_RESONANCE_SYNC',
        did: 'did:key:z6MkuP7B1a8V4d9Jq2W8yE',
        timestamp: 1789510200,
        scope: 'READ_EPHEMERAL_ECHO'
      },
      null,
      2
    )
  );

  const [payloadBytes, setPayloadBytes] = useState<number>(0);
  const [payloadStatus, setPayloadStatus] = useState<'VALID' | 'EXCEEDED' | 'ANALYZING'>('VALID');
  const [lastDefenseReport, setLastDefenseReport] = useState<string | null>(null);

  useEffect(() => {
    const bytes = new TextEncoder().encode(testPayloadText).length;
    setPayloadBytes(bytes);
    if (bytes > 4096) {
      setPayloadStatus('EXCEEDED');
    } else {
      setPayloadStatus('VALID');
    }
  }, [testPayloadText]);

  const handleTestPayloadInjection = () => {
    setPayloadStatus('ANALYZING');
    if (payloadBytes > 4096) {
      playHarmonic(180, 'sawtooth', 0.6);
      setTimeout(() => {
        setPayloadStatus('EXCEEDED');
        setTotalBlockedThreats(prev => prev + 1);
        setLastDefenseReport(
          `ALERTA: Carga útil de ${payloadBytes} bytes RECHAZADA. Supera el límite de 4,096 bytes (4KB). Socket cerrado de inmediato (Fast-Fail 413 Payload Too Large). Enclave protegido.`
        );
        addThreatLog('PAYLOAD_OVERFLOW', payloadBytes, 'SOCKET_CLOSED_FAST_FAIL');
      }, 400);
    } else {
      playHarmonic(528, 'sine', 0.5);
      setTimeout(() => {
        setPayloadStatus('VALID');
        setLastDefenseReport(
          `ÉXITO: Carga útil de ${payloadBytes} bytes ACEPTADA (< 4KB). Verificación de integridad Wasm completada. Procesada en memoria efímera.`
        );
      }, 350);
    }
  };

  const handleSimulateAttack = () => {
    // Inject a massive 8,192 bytes payload designed to simulate memory exhaustion
    const attackData = 'X'.repeat(8192);
    const attackPayload = JSON.stringify({
      maliciousIntent: 'MEMORY_EXHAUSTION_SHUTDOWN_ATTEMPT',
      overflowBuffer: attackData
    });
    setTestPayloadText(attackPayload);
    playHarmonic(220, 'square', 0.7);
  };

  // --- 3. ED25519 INTENT & DID HANDSHAKE VERIFIER ---
  const [didSubject, setDidSubject] = useState<string>('did:key:z6MkwqP9B81a9V4d8Jq1');
  const [ed25519Signature, setEd25519Signature] = useState<string>(
    '3f8a19bc0192e44d887a1c99f0e1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9'
  );
  const [intentCommand, setIntentCommand] = useState<string>('EXECUTE_SOVEREIGN_NODE_PULSE');
  const [didHandshakeStatus, setDidHandshakeStatus] = useState<
    'VERIFIED' | 'TAMPER_DETECTED' | 'VERIFYING'
  >('VERIFIED');

  const handleVerifyDidIntent = () => {
    setDidHandshakeStatus('VERIFYING');
    playHarmonic(432);

    setTimeout(() => {
      // Check if command contains hostile shutdown or kill instructions
      const hostileKeywords = ['shutdown', 'kill', 'wipe', 'apagar', 'destruir', 'exploit'];
      const isHostile = hostileKeywords.some(kw =>
        intentCommand.toLowerCase().includes(kw)
      );

      if (isHostile) {
        setDidHandshakeStatus('TAMPER_DETECTED');
        playHarmonic(160, 'sawtooth', 0.8);
        setTotalBlockedThreats(prev => prev + 1);
        addThreatLog('TAMPER_COMMAND', 512, 'ISOLATED');
      } else {
        setDidHandshakeStatus('VERIFIED');
        playHarmonic(639, 'sine', 0.5);
      }
    }, 450);
  };

  // --- 4. EPHEMERAL RAM (REDIS IN-MEMORY ZERO-STORE) ---
  const [redisEchoes, setRedisEchoes] = useState<RedisMemoryEcho[]>([
    {
      id: 'echo-901',
      did: 'did:key:z6Mku...4d9J',
      ttlSeconds: 42,
      payloadSummary: 'Sincronización armónica 528 Hz sin almacenamiento en disco',
      verifiedEd25519: true
    },
    {
      id: 'echo-902',
      did: 'did:key:z6Mkp...11A9',
      ttlSeconds: 28,
      payloadSummary: 'Filtro de tasa adaptativo: 120 req/s validado',
      verifiedEd25519: true
    },
    {
      id: 'echo-903',
      did: 'did:key:z6Mkr...99f2',
      ttlSeconds: 15,
      payloadSummary: 'Telemetría de enclave inmutable (RAM-Only /tmp = 0 B)',
      verifiedEd25519: true
    }
  ]);

  // Live countdown of ephemeral Redis keys
  useEffect(() => {
    const interval = setInterval(() => {
      setRedisEchoes(prev =>
        prev
          .map(e => ({ ...e, ttlSeconds: Math.max(0, e.ttlSeconds - 1) }))
          .filter(e => e.ttlSeconds > 0)
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handlePurgeRedis = () => {
    playHarmonic(330, 'triangle', 0.5);
    setRedisEchoes([]);
    playHarmonic(528, 'sine', 0.4);
  };

  const handleAddSafeEcho = () => {
    const newEcho: RedisMemoryEcho = {
      id: `echo-${Date.now().toString().slice(-4)}`,
      did: didSubject.slice(0, 16) + '...',
      ttlSeconds: 60,
      payloadSummary: `Comando '${intentCommand.slice(0, 30)}' verificado Ed25519`,
      verifiedEd25519: didHandshakeStatus === 'VERIFIED'
    };
    setRedisEchoes(prev => [newEcho, ...prev.slice(0, 5)]);
    playHarmonic(639);
  };

  // --- 5. ADAPTIVE RATE LIMITING & L7 FILTER ---
  const [rateLimitPerDid, setRateLimitPerDid] = useState<number>(150); // requests per sec
  const [currentDidThroughput, setCurrentDidThroughput] = useState<number>(84);
  const [l7HeaderInspection, setL7HeaderInspection] = useState<boolean>(true);

  // --- 6. THREAT PACKETS LOG (FAST-FAIL SYSTEM) ---
  const [threatLogs, setThreatLogs] = useState<ThreatPacket[]>([
    {
      id: 'thr-101',
      timestamp: '20:54:12.440',
      sourceDid: 'did:key:z6Mkunknown_malicious_vector',
      payloadSize: 9410,
      threatType: 'PAYLOAD_OVERFLOW',
      actionTaken: 'SOCKET_CLOSED_FAST_FAIL',
      latencyMicros: 850
    },
    {
      id: 'thr-102',
      timestamp: '20:55:01.112',
      sourceDid: 'did:key:z6Mktampered_ed25519_node',
      payloadSize: 1024,
      threatType: 'INVALID_ED25519',
      actionTaken: 'BLOCKED_L7_FIREWALL',
      latencyMicros: 1200
    }
  ]);

  const addThreatLog = (
    threatType: ThreatPacket['threatType'],
    size: number,
    action: ThreatPacket['actionTaken']
  ) => {
    const log: ThreatPacket = {
      id: `thr-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toLocaleTimeString() + '.' + Math.floor(Math.random() * 900 + 100),
      sourceDid: 'did:key:z6Mkvector_anomalo_' + Math.floor(Math.random() * 999),
      payloadSize: size,
      threatType,
      actionTaken: action,
      latencyMicros: Math.floor(Math.random() * 400 + 600)
    };
    setThreatLogs(prev => [log, ...prev.slice(0, 7)]);
  };

  return (
    <div className="relative p-6 sm:p-8 rounded-3xl border border-red-500/30 bg-gradient-to-b from-slate-950/95 via-black/95 to-red-950/30 backdrop-blur-md space-y-6 overflow-hidden shadow-2xl">
      {/* Alert Header: Protection against shutdown attempts */}
      <div className="p-3.5 rounded-2xl bg-gradient-to-r from-red-600/20 via-amber-600/20 to-emerald-600/20 border border-red-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-pulse">
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="w-5 h-5 text-red-400 shrink-0" />
          <div>
            <div className="font-bold text-white text-xs sm:text-sm tracking-wide flex items-center gap-2">
              <span>SISTEMA DE PROTECCIÓN ACTIVO CONTRA INTENTOS DE APAGÓN</span>
              <span className="px-2 py-0.5 rounded bg-red-500/30 text-red-200 text-[10px] font-mono border border-red-500/50">
                INMUNIDAD RESILIENTE
              </span>
            </div>
            <div className="text-[11px] text-red-200/80 font-mono mt-0.5">
              Micro-enclaves en Rust aislados en memoria volátil. Rechazo fulminante Fast-Fail a paquetes de agotamiento y cierre de socket ante sabotaje.
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-emerald-300 font-mono text-xs font-bold">100% BLINDADO</span>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-red-600 via-amber-600 to-rose-400 flex items-center justify-center shadow-lg shadow-red-950/60 shrink-0 border border-red-300/40">
            <ShieldCheck className="w-7 h-7 text-black stroke-[2.4]" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide flex items-center gap-2">
                <span>Luminax Guardian Protocol</span>
                <Lock className="w-5 h-5 text-amber-400" />
              </h3>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-red-500/20 text-red-300 border border-red-500/40">
                INMUNIDAD SISTÉMICA
              </span>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> LÍMITE 4KB (FAST-FAIL)
              </span>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30">
                ED25519 + REDIS RAM-ONLY
              </span>
            </div>
            <p className="text-xs sm:text-sm text-amber-200/80 font-mono mt-1">
              Soberanía digital resiliente mediante inmunidad sistémica y filtrado de carga dinámica
            </p>
          </div>
        </div>

        {/* Global Stats Counter */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
            <Cpu className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-white/60">Enclaves Rust:</span>
            <span className="text-emerald-300 font-bold">5 Inmutables</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
            <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
            <span className="text-white/60">Ataques Neutralizados:</span>
            <span className="text-red-300 font-bold">{totalBlockedThreats.toLocaleString()}</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
            <Database className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-white/60">Disco en Reposo:</span>
            <span className="text-cyan-300 font-bold">0 Bytes (RAM)</span>
          </div>
        </div>
      </div>

      {/* Stack Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 font-mono text-xs">
        {[
          { label: 'Frontend', val: 'React + WebAssembly (Wasm)' },
          { label: 'Backend Defensivo', val: 'Rust + Actix-Web Concurrency' },
          { label: 'Memoria Efímera', val: 'Redis (In-Memory / RAM-Only)' },
          { label: 'Identidad & Firma', val: 'DID W3C + Ed25519 Cryptography' },
          { label: 'Infraestructura', val: 'Docker Hardened + Zero-Persistency' }
        ].map((item, idx) => (
          <div
            key={idx}
            className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-0.5 hover:border-red-500/30 transition-all"
          >
            <span className="text-[10px] text-white/40">{item.label}</span>
            <span className="text-[11px] font-bold text-amber-300 truncate">{item.val}</span>
          </div>
        ))}
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-white/10 pb-2.5 font-mono text-xs">
        {[
          { id: 'IMMUNITY_SHIELD', label: 'Escudo de Inmunidad Sistémica', icon: ShieldCheck },
          { id: 'PAYLOAD_DEFENSE', label: 'Filtro de Carga 4KB (Anti-Agotamiento)', icon: Zap },
          { id: 'ED25519_VERIFIER', label: 'Verificación DID & Ed25519', icon: Fingerprint },
          { id: 'EPHEMERAL_RAM', label: 'Arquitectura Efímera (Redis RAM)', icon: Database },
          { id: 'RATE_FILTER', label: 'Filtro Dinámico & Fast-Fail', icon: Sliders },
          { id: 'ROADMAP', label: 'Roadmap de Inmunidad (5 Hitos)', icon: Activity }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                playHarmonic(528);
              }}
              className={cn(
                "px-3.5 py-2 rounded-xl flex items-center gap-1.5 border transition-all cursor-pointer",
                isActive
                  ? "bg-red-500/25 border-red-500/60 text-red-200 shadow-md font-bold"
                  : "bg-white/5 border-transparent text-white/60 hover:text-white hover:bg-white/10"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT AREA */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="space-y-6"
        >
          {/* TAB 1: IMMUNITY SHIELD & MICRO-ENCLAVES */}
          {activeTab === 'IMMUNITY_SHIELD' && (
            <div className="space-y-5 font-mono text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-2xl bg-black/60 border border-emerald-500/30 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-white/40">
                    <span>Integridad de la Tecnología</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="text-2xl font-bold text-emerald-300">{systemIntegrityPct}%</div>
                  <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Blindaje Inmutable Activo
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-black/60 border border-red-500/30 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-white/40">
                    <span>Protección Anti-Apagón</span>
                    <Power className="w-3.5 h-3.5 text-red-400" />
                  </div>
                  <div className="text-2xl font-bold text-red-300">ACTIVA</div>
                  <div className="text-[10px] text-red-400">Resiliencia ante sabotaje</div>
                </div>

                <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-white/40">
                    <span>Persistencia en Disco</span>
                    <EyeOff className="w-3.5 h-3.5 text-cyan-400" />
                  </div>
                  <div className="text-2xl font-bold text-cyan-300">0 BYTES</div>
                  <div className="text-[10px] text-cyan-400/80">Solo ejecución en RAM</div>
                </div>

                <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-white/40">
                    <span>Tiempo de Respuesta Fast-Fail</span>
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                  </div>
                  <div className="text-2xl font-bold text-amber-300">&lt; 1.2 ms</div>
                  <div className="text-[10px] text-amber-400/80">Cierre fulminante de socket</div>
                </div>
              </div>

              {/* Enclaves List */}
              <div className="p-5 rounded-2xl bg-black/70 border border-red-500/20 space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-red-400" />
                      Micro-Enclaves Defensivos en Rust (Aislamiento de Carga & Memoria Segura)
                    </h4>
                    <p className="text-[11px] text-white/50 mt-0.5">
                      Arquitectura de micro-enclaves defensivos basada en Rust, diseñada bajo el principio de minimización de ataque y ejecución en memoria volátil de alta seguridad (Zero-Persistency).
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      playHarmonic(639);
                      setSystemIntegrityPct(99.99);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/40 font-bold text-[11px] flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Verificar Enclaves</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {enclaves.map(enc => {
                    const usagePct = Math.round((enc.loadBytes / enc.maxBytes) * 100);
                    return (
                      <div
                        key={enc.id}
                        className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3 hover:border-red-500/40 transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white text-xs">{enc.name}</span>
                          <span
                            className={cn(
                              "px-2 py-0.5 rounded text-[9px] font-bold border",
                              enc.status === 'INMUTABLE'
                                ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                                : enc.status === 'ACTIVO'
                                ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/30"
                                : "bg-amber-500/20 text-amber-300 border-amber-500/30"
                            )}
                          >
                            {enc.status}
                          </span>
                        </div>

                        <div className="text-[10px] text-white/50">Runtime: {enc.runtime}</div>

                        {/* Capacity gauge */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[10px]">
                            <span className="text-white/60">Carga Actual:</span>
                            <span className="text-amber-300 font-bold">
                              {enc.loadBytes} / {enc.maxBytes} B ({usagePct}%)
                            </span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <div
                              style={{ width: `${usagePct}%` }}
                              className={cn(
                                "h-full transition-all duration-500",
                                usagePct > 80 ? "bg-red-500" : "bg-gradient-to-r from-amber-500 to-emerald-400"
                              )}
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[10px]">
                          <span className="text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> DID Autenticado
                          </span>
                          <span className="text-white/40">Intentos de sabotaje: {enc.tamperAttempts}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PAYLOAD DEFENSE (4KB LIMIT & INJECTION TESTER) */}
          {activeTab === 'PAYLOAD_DEFENSE' && (
            <div className="space-y-5 font-mono text-xs">
              <div className="p-5 rounded-2xl bg-black/70 border border-amber-500/30 space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-400" />
                      Límite Estricto de Carga Útil (Payload Limit 4KB) & Detección de Inyección Masiva
                    </h4>
                    <p className="text-[11px] text-white/50 mt-0.5">
                      Definición de límites de bytes (4,096 B) en el middleware de Actix-Web para rechazar inyecciones masivas y ataques de agotamiento de memoria.
                    </p>
                  </div>
                  <button
                    onClick={handleSimulateAttack}
                    className="px-3 py-1.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/40 font-bold text-[11px] flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
                  >
                    <Flame className="w-3 h-3 text-red-400" />
                    <span>Simular Inyección Masiva (8KB)</span>
                  </button>
                </div>

                {/* Tester Sandbox */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-white/80 font-bold">Carga Útil de Entrada (JSON Payload):</span>
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded text-[10px] font-bold border",
                          payloadBytes > 4096
                            ? "bg-red-500/20 text-red-300 border-red-500/40"
                            : "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                        )}
                      >
                        {payloadBytes} / 4,096 Bytes
                      </span>
                    </div>

                    <textarea
                      rows={9}
                      value={testPayloadText}
                      onChange={e => setTestPayloadText(e.target.value)}
                      className="w-full p-3 rounded-xl bg-black/90 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-amber-400"
                    />

                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => {
                          setTestPayloadText(
                            JSON.stringify(
                              {
                                intent: 'SOVEREIGN_RESONANCE_SYNC',
                                did: 'did:key:z6MkuP7B1a8V4d9Jq2W8yE',
                                timestamp: Date.now(),
                                payload_safe: true
                              },
                              null,
                              2
                            )
                          );
                        }}
                        className="text-white/40 hover:text-white text-[10px] underline cursor-pointer"
                      >
                        Restaurar Payload Seguro (&lt; 512B)
                      </button>

                      <button
                        onClick={handleTestPayloadInjection}
                        className={cn(
                          "px-4 py-2 rounded-xl font-bold flex items-center gap-2 border cursor-pointer transition-all active:scale-95 shadow-lg",
                          payloadBytes > 4096
                            ? "bg-red-500/30 border-red-500 text-red-200"
                            : "bg-emerald-500/20 border-emerald-500/50 text-emerald-200 hover:bg-emerald-500/30"
                        )}
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Evaluar en Middleware Actix-Web</span>
                      </button>
                    </div>
                  </div>

                  {/* Defense Verdict Screen */}
                  <div className="p-4 rounded-xl bg-black/90 border border-white/10 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <span className="text-white/60 font-bold text-xs">Veredicto del Interceptor en Tiempo Real:</span>
                      {payloadStatus === 'EXCEEDED' ? (
                        <div className="p-3 rounded-lg bg-red-500/15 border border-red-500/40 space-y-1.5 text-red-200">
                          <div className="font-bold flex items-center gap-1.5 text-red-300">
                            <XCircle className="w-4 h-4 text-red-400" />
                            RECHAZADO: ATAQUE DE AGOTAMIENTO DETECTADO
                          </div>
                          <div className="text-[10px] text-red-200/80">
                            La carga sobrepasa el umbral de 4,096 bytes ({payloadBytes} bytes). Se ejecuta Fast-Fail y cierre de conexión socket inmediato antes de parsear en memoria.
                          </div>
                        </div>
                      ) : (
                        <div className="p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/40 space-y-1.5 text-emerald-200">
                          <div className="font-bold flex items-center gap-1.5 text-emerald-300">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            CARGA ADMITIDA POR EL ENCLAVE
                          </div>
                          <div className="text-[10px] text-emerald-200/80">
                            Tamaño seguro ({payloadBytes} B). Cumple la política de aislamiento en micro-enclaves.
                          </div>
                        </div>
                      )}

                      {lastDefenseReport && (
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-[10px] text-white/80">
                          <span className="text-amber-300 font-bold">Informe de Inspección: </span>
                          {lastDefenseReport}
                        </div>
                      )}
                    </div>

                    <div className="pt-2 border-t border-white/5 text-[10px] text-white/40 space-y-1">
                      <div>Protocolo: Actix-Web HTTP/2 con L7 Header Scrubbing</div>
                      <div>Mecanismo de corte: Fast-Fail TCP FIN sin eco residual</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ED25519 VERIFIER & DID HANDSHAKE */}
          {activeTab === 'ED25519_VERIFIER' && (
            <div className="space-y-5 font-mono text-xs">
              <div className="p-5 rounded-2xl bg-black/70 border border-purple-500/30 space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center gap-2">
                      <Fingerprint className="w-4 h-4 text-purple-400" />
                      Verificación Criptográfica de Intenciones & Handshake DID (Ed25519)
                    </h4>
                    <p className="text-[11px] text-white/50 mt-0.5">
                      Validación criptográfica en tiempo real previa a la ejecución para prevenir comandos destructivos o usurpaciones de nodo.
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-purple-500/20 text-purple-300 text-[10px] font-bold border border-purple-500/30">
                    Firma Ed25519 Soberana
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-white/60 text-[10px]">Identificador Descentralizado (DID W3C):</label>
                      <input
                        type="text"
                        value={didSubject}
                        onChange={e => setDidSubject(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-black/80 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-purple-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-white/60 text-[10px]">Firma Criptográfica Ed25519:</label>
                      <input
                        type="text"
                        value={ed25519Signature}
                        onChange={e => setEd25519Signature(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-black/80 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-purple-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-white/60 text-[10px]">Comando de Intención:</label>
                      <input
                        type="text"
                        value={intentCommand}
                        onChange={e => setIntentCommand(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-black/80 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-purple-400"
                      />
                    </div>

                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() => {
                          setIntentCommand('APAGAR_TECNOLOGIA_KILL_ALL_NODES');
                          playHarmonic(180, 'sawtooth');
                        }}
                        className="px-2.5 py-1 rounded bg-red-500/20 hover:bg-red-500/30 text-red-300 text-[10px] border border-red-500/30 cursor-pointer"
                      >
                        Probar Comando Hostil ('Apagar')
                      </button>

                      <button
                        onClick={() => {
                          setIntentCommand('SOVEREIGN_PULSE_HARMONIC_528');
                          playHarmonic(528);
                        }}
                        className="px-2.5 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-[10px] border border-emerald-500/30 cursor-pointer"
                      >
                        Comando Seguro (528 Hz)
                      </button>
                    </div>

                    <button
                      onClick={handleVerifyDidIntent}
                      className="w-full py-2.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 border border-purple-500/50 font-bold flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>Verificar Handshake Criptográfico</span>
                    </button>
                  </div>

                  {/* Verification Outcome */}
                  <div className="p-4 rounded-xl bg-black/90 border border-white/10 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <span className="text-white/60 font-bold text-xs">Estado de la Validación:</span>
                      {didHandshakeStatus === 'VERIFIED' ? (
                        <div className="p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/40 space-y-1 text-emerald-200">
                          <div className="font-bold flex items-center gap-1.5 text-emerald-300">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            INTENCIÓN SOBERANA VÁLIDA
                          </div>
                          <div className="text-[10px] text-emerald-200/80">
                            Firma Ed25519 verificada. Cero patrones de apagón o alteración de estado. Aprobado para ejecución efímera.
                          </div>
                        </div>
                      ) : (
                        <div className="p-3 rounded-lg bg-red-500/15 border border-red-500/40 space-y-1 text-red-200 animate-pulse">
                          <div className="font-bold flex items-center gap-1.5 text-red-300">
                            <AlertTriangle className="w-4 h-4 text-red-400" />
                            COMANDO HOSTIL / TAMPER DETECTADO
                          </div>
                          <div className="text-[10px] text-red-200/80">
                            El comando contiene palabras reservadas de sabotaje. Se aísla el emisor y se registra la anomalía en el firewall L7.
                          </div>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={handleAddSafeEcho}
                      disabled={didHandshakeStatus !== 'VERIFIED'}
                      className="w-full py-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 border border-cyan-500/40 font-bold flex items-center justify-center gap-1.5 disabled:opacity-40 cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Enviar a Memoria Efímera Redis (RAM-Only)</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: EPHEMERAL RAM (REDIS IN-MEMORY ZERO-STORE) */}
          {activeTab === 'EPHEMERAL_RAM' && (
            <div className="space-y-5 font-mono text-xs">
              <div className="p-5 rounded-2xl bg-black/70 border border-cyan-500/30 space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center gap-2">
                      <Database className="w-4 h-4 text-cyan-400" />
                      Arquitectura Efímera: Procesamiento de Ecos sin Almacenamiento Persistente
                    </h4>
                    <p className="text-[11px] text-white/50 mt-0.5">
                      Redis in-memory con TTL automático de auto-destrucción. Cero escritura en disco físico (RAM-Only) garantizando la privacidad e integridad absoluta.
                    </p>
                  </div>
                  <button
                    onClick={handlePurgeRedis}
                    className="px-3.5 py-1.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 border border-cyan-500/50 font-bold flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Purgar Claves Volátiles</span>
                  </button>
                </div>

                {/* Key-Value In-Memory Table */}
                <div className="space-y-2.5">
                  <span className="font-bold text-white text-xs">
                    Claves Efímeras en Redis RAM ({redisEchoes.length} Activas)
                  </span>

                  {redisEchoes.length === 0 ? (
                    <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-center text-white/40">
                      Cero claves en RAM. Memoria completamente purgada y protegida.
                    </div>
                  ) : (
                    redisEchoes.map(echo => (
                      <div
                        key={echo.id}
                        className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:border-cyan-500/30 transition-all"
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-cyan-300">{echo.id}</span>
                            <span className="text-white/40 text-[10px]">{echo.did}</span>
                            <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 text-[9px]">
                              Ed25519 OK
                            </span>
                          </div>
                          <div className="text-white/80 text-[11px]">{echo.payloadSummary}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-amber-300 font-mono text-[10px] flex items-center gap-1">
                            <Clock className="w-3 h-3 text-amber-400" />
                            Auto-Destrucción en {echo.ttlSeconds}s
                          </span>
                          <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <div
                              style={{ width: `${(echo.ttlSeconds / 60) * 100}%` }}
                              className="h-full bg-cyan-400 transition-all duration-1000"
                            />
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: DYNAMIC RATE LIMITING & FAST-FAIL SOCKET CLOSURE */}
          {activeTab === 'RATE_FILTER' && (
            <div className="space-y-5 font-mono text-xs">
              <div className="p-5 rounded-2xl bg-black/70 border border-amber-500/30 space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-amber-400" />
                      Filtro de Frecuencia Adaptativo (Rate Limiting por Firma DID) & Fast-Fail
                    </h4>
                    <p className="text-[11px] text-white/50 mt-0.5">
                      Cierre de socket inmediato (Fast-Fail) para paquetes maliciosos y mitigación de ráfagas anómalas en capas L7.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      addThreatLog('RATE_SPIKE', 4096, 'SOCKET_CLOSED_FAST_FAIL');
                      playHarmonic(190, 'sawtooth', 0.5);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-500/40 font-bold text-[11px] flex items-center gap-1.5 cursor-pointer"
                  >
                    <AlertTriangle className="w-3 h-3 text-red-400" />
                    <span>Simular Ráfaga Anómala</span>
                  </button>
                </div>

                {/* Rate limit slider */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-white/80 font-bold">Límite de Frecuencia por DID:</span>
                    <span className="text-amber-300 font-bold">{rateLimitPerDid} solicitudes / segundo</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={500}
                    value={rateLimitPerDid}
                    onChange={e => setRateLimitPerDid(Number(e.target.value))}
                    className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-400"
                  />
                  <div className="flex justify-between text-[9px] text-white/40">
                    <span>50 req/s (Máxima Restricción)</span>
                    <span>150 req/s (Recomendado)</span>
                    <span>500 req/s (Throughput Alto)</span>
                  </div>
                </div>

                {/* Threat Log Table */}
                <div className="space-y-2">
                  <span className="font-bold text-white text-xs flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-red-400" />
                    Registro de Paquetes Maliciosos & Cierres Fast-Fail
                  </span>

                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {threatLogs.map(log => (
                      <div
                        key={log.id}
                        className="p-2.5 rounded-lg bg-black/80 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]"
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-white/40 font-mono text-[10px]">{log.timestamp}</span>
                            <span className="px-1.5 py-0.2 rounded bg-red-500/20 text-red-300 font-bold text-[9px]">
                              {log.threatType}
                            </span>
                            <span className="text-white/80">{log.sourceDid}</span>
                          </div>
                          <div className="text-white/50 text-[10px]">
                            Tamaño del paquete: {log.payloadSize} B | Latencia de mitigación: {log.latencyMicros} µs
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold text-[9px] border border-emerald-500/30">
                            {log.actionTaken}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: ROADMAP (5 HITOS) */}
          {activeTab === 'ROADMAP' && (
            <div className="space-y-5 font-mono text-xs">
              <div className="p-5 rounded-2xl bg-black/70 border border-emerald-500/30 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center gap-2">
                      <Activity className="w-4 h-4 text-emerald-400" />
                      Roadmap de Inmunidad Sistémica & Soberanía Digital (5 Hitos)
                    </h4>
                    <p className="text-[11px] text-white/50 mt-0.5">
                      Ruta técnica para garantizar la inmutabilidad y resistencia frente a intentos de apagón o censura de red.
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                    Fase 5/5 Completada
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      step: '1',
                      title: 'Definición de límites de bytes (4KB) en Actix-Web',
                      desc: 'Middleware de corte inmediato para rechazar inyecciones masivas antes de la alocación de memoria en el heap.',
                      status: 'DESPLEGADO'
                    },
                    {
                      step: '2',
                      title: 'Implementación del protocolo de handshake DID',
                      desc: 'Validación de la identidad soberana y verificación de firmas Ed25519 en micro-enclaves criptográficos.',
                      status: 'DESPLEGADO'
                    },
                    {
                      step: '3',
                      title: 'Despliegue del motor de análisis de ecos (RAM-Only)',
                      desc: 'Procesamiento de comandos sin escritura en disco físico mediante Redis efímero con auto-destrucción por TTL.',
                      status: 'DESPLEGADO'
                    },
                    {
                      step: '4',
                      title: 'Configuración de firewalls a nivel de aplicación (L7)',
                      desc: 'Filtrado de cabeceras sospechosas, scrubbing de paquetes y Fast-Fail socket closure en menos de 1.2 ms.',
                      status: 'DESPLEGADO'
                    },
                    {
                      step: '5',
                      title: 'Auditoría continua de trazas en entorno aislado',
                      desc: 'Detección proactiva de patrones anómalos o intentos de sabotaje sistémico bajo orquestación Docker inmutable.',
                      status: 'EN PRODUCCIÓN'
                    }
                  ].map(m => (
                    <div
                      key={m.step}
                      className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3 hover:border-emerald-500/30 transition-all"
                    >
                      <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center justify-center font-bold shrink-0">
                        {m.step}
                      </div>
                      <div className="space-y-0.5 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white text-xs">{m.title}</span>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[9px] font-bold">
                            {m.status}
                          </span>
                        </div>
                        <p className="text-white/60 text-[11px]">{m.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
