import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Key,
  Fingerprint,
  Radio,
  Server,
  Terminal,
  Activity,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Ghost,
  Layers,
  Cpu,
  Database,
  Binary,
  RotateCcw,
  Sparkles,
  Scan,
  Compass,
  Play,
  Pause,
  KeyRound,
  ShieldCheck,
  ShieldAlert,
  Sliders,
  FileCheck2
} from 'lucide-react';
import { cn } from '../lib/utils';

// =========================================================================
// DATA CONTRACTS & INTERFACES FOR LUMINAOFSOL BLOCKCHAIN NETWORK
// =========================================================================

interface DarkNode {
  id: string;
  name: string;
  region: string;
  visibilityState: 'NULL_VOID' | 'EPHEMERAL_MANIFEST' | 'VANISHED';
  zkProofStatus: 'VERIFIED' | 'CHALLENGE_PENDING' | 'NULL';
  handshakeLatencyMs: number;
  ephemeralShardTtlSeconds: number;
  shardsCount: number;
  stealthEncryptionType: 'LATTICE_KYBER1024' | 'CHACHA20_POLY1305_STEALTH';
}

interface StealthHandshakeEvent {
  id: string;
  timestamp: string;
  sourceNode: string;
  handshakeResult: 'VERIFIED_MANIFEST' | 'UNAUTHORIZED_AUTO_VANISH' | 'MASKED_PATTERN';
  zkChallengeHash: string;
  biometricVerification: 'SOVEREIGN_PASSED' | 'ZERO_INTENT_CONFIRMED';
  bytesPurged: number;
}

interface AuditRecord {
  blockHeight: number;
  stealthHash: string;
  timestamp: string;
  witnessCount: number;
  stateOfVisibility: 'NULL_VISIBILITY' | 'AUTHORIZED_WITNESS';
  auditIntegrity: 'IMMUTABLE_VERIFIED';
}

export const LuminaOfSolBlockchainNetwork: React.FC = () => {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<
    'STEALTH_MIRROR' | 'ALGO_MASKING' | 'DATA_VANISHING' | 'GATEKEEPER' | 'IMMUTABLE_TRAIL' | 'ROADMAP'
  >('STEALTH_MIRROR');

  // Master Network Status
  const [isLiveActive, setIsLiveActive] = useState<boolean>(true);
  const [globalVisibilityMode, setGlobalVisibilityMode] = useState<'NULL_VOID' | 'SELECTIVE_MANIFEST' | 'FULL_STEALTH'>('FULL_STEALTH');
  const [biometricSovereignAuth, setBiometricSovereignAuth] = useState<boolean>(true);

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  // 1. Dark Nodes Matrix
  const [darkNodes, setDarkNodes] = useState<DarkNode[]>([
    {
      id: 'NODE-VOID-01',
      name: 'Dark Node Alpha',
      region: 'Enclave-SEV-EU',
      visibilityState: 'EPHEMERAL_MANIFEST',
      zkProofStatus: 'VERIFIED',
      handshakeLatencyMs: 1.2,
      ephemeralShardTtlSeconds: 12,
      shardsCount: 64,
      stealthEncryptionType: 'LATTICE_KYBER1024'
    },
    {
      id: 'NODE-VOID-02',
      name: 'Dark Node Beta',
      region: 'Enclave-SGX-US',
      visibilityState: 'NULL_VOID',
      zkProofStatus: 'VERIFIED',
      handshakeLatencyMs: 1.8,
      ephemeralShardTtlSeconds: 15,
      shardsCount: 48,
      stealthEncryptionType: 'CHACHA20_POLY1305_STEALTH'
    },
    {
      id: 'NODE-VOID-03',
      name: 'Dark Node Gamma',
      region: 'Self-Hosted Iceland MicroDC',
      visibilityState: 'NULL_VOID',
      zkProofStatus: 'VERIFIED',
      handshakeLatencyMs: 0.9,
      ephemeralShardTtlSeconds: 8,
      shardsCount: 32,
      stealthEncryptionType: 'LATTICE_KYBER1024'
    },
    {
      id: 'NODE-VOID-04',
      name: 'Dark Node Delta (External Probe)',
      region: 'Untrusted Public Route',
      visibilityState: 'VANISHED',
      zkProofStatus: 'NULL',
      handshakeLatencyMs: 0.0,
      ephemeralShardTtlSeconds: 0,
      shardsCount: 0,
      stealthEncryptionType: 'CHACHA20_POLY1305_STEALTH'
    }
  ]);

  // 2. Automated Handshake Simulator
  const [handshakeLogs, setHandshakeLogs] = useState<StealthHandshakeEvent[]>([
    {
      id: 'HS-7019',
      timestamp: '18:01:42',
      sourceNode: 'Dark Node Alpha ⟷ Node Beta',
      handshakeResult: 'VERIFIED_MANIFEST',
      zkChallengeHash: '0x0000...a91f',
      biometricVerification: 'SOVEREIGN_PASSED',
      bytesPurged: 0
    },
    {
      id: 'HS-7018',
      timestamp: '17:59:15',
      sourceNode: 'Unauthorized AI Scraper (IP: 198.51.100.23)',
      handshakeResult: 'UNAUTHORIZED_AUTO_VANISH',
      zkChallengeHash: '0xVOID...0000',
      biometricVerification: 'ZERO_INTENT_CONFIRMED',
      bytesPurged: 102400
    },
    {
      id: 'HS-7017',
      timestamp: '17:56:04',
      sourceNode: 'External Network Crawler Probe',
      handshakeResult: 'UNAUTHORIZED_AUTO_VANISH',
      zkChallengeHash: '0xVOID...NULL',
      biometricVerification: 'ZERO_INTENT_CONFIRMED',
      bytesPurged: 204800
    }
  ]);

  // 3. Immutable Audit Trail
  const [auditRecords, setAuditRecords] = useState<AuditRecord[]>([
    {
      blockHeight: 894210,
      stealthHash: '0x4f8e...92a1',
      timestamp: '18:00:22',
      witnessCount: 16,
      stateOfVisibility: 'NULL_VISIBILITY',
      auditIntegrity: 'IMMUTABLE_VERIFIED'
    },
    {
      blockHeight: 894209,
      stealthHash: '0x1b7c...d30e',
      timestamp: '17:58:10',
      witnessCount: 16,
      stateOfVisibility: 'NULL_VISIBILITY',
      auditIntegrity: 'IMMUTABLE_VERIFIED'
    },
    {
      blockHeight: 894208,
      stealthHash: '0x99a2...fe84',
      timestamp: '17:55:54',
      witnessCount: 16,
      stateOfVisibility: 'NULL_VISIBILITY',
      auditIntegrity: 'IMMUTABLE_VERIFIED'
    }
  ]);

  // Obfuscation parameters
  const [obfuscationEntropy, setObfuscationEntropy] = useState<number>(99.8);
  const [aiScraperResistance, setAiScraperResistance] = useState<number>(100);
  const [ephemeralTimeToLive, setEphemeralTimeToLive] = useState<number>(10); // seconds

  // Trigger Instant Data Vanish Simulation
  const handleTriggerVanish = () => {
    showToast('💨 Disparador de Auto-Vanish ejecutado: Shards en nodos no autorizados purgados a cero bytes.');
    setDarkNodes(prev => prev.map(n => n.id === 'NODE-VOID-04' ? { ...n, visibilityState: 'VANISHED', shardsCount: 0 } : n));
    const vanishEvent: StealthHandshakeEvent = {
      id: `HS-${Math.floor(7020 + Math.random() * 50)}`,
      timestamp: new Date().toLocaleTimeString(),
      sourceNode: 'Disparador Forzado de Purga Criptográfica',
      handshakeResult: 'UNAUTHORIZED_AUTO_VANISH',
      zkChallengeHash: '0xVOID...PURGED',
      biometricVerification: 'ZERO_INTENT_CONFIRMED',
      bytesPurged: 524288
    };
    setHandshakeLogs(prev => [vanishEvent, ...prev]);
  };

  // Trigger Cryptographic Handshake Simulation
  const handleExecuteHandshake = () => {
    showToast('🤝 Handshake Stealth-Mirror iniciado con prueba Zero-Knowledge y desafío biométrico...');
    setTimeout(() => {
      const newEvent: StealthHandshakeEvent = {
        id: `HS-${Math.floor(7020 + Math.random() * 50)}`,
        timestamp: new Date().toLocaleTimeString(),
        sourceNode: 'Operador Soberano ⟷ Cluster Dark Nodes',
        handshakeResult: 'VERIFIED_MANIFEST',
        zkChallengeHash: '0x' + Math.random().toString(16).substring(2, 8) + '...' + Math.random().toString(16).substring(2, 6),
        biometricVerification: 'SOVEREIGN_PASSED',
        bytesPurged: 0
      };
      setHandshakeLogs(prev => [newEvent, ...prev]);
      showToast('🛡️ Handshake exitoso: Datos manifestados exclusivamente en memoria volátil efímera (TTL 10s).');
    }, 700);
  };

  // Dynamic TTL & Shard tick simulation
  useEffect(() => {
    if (!isLiveActive) return;
    const interval = setInterval(() => {
      setDarkNodes(prev =>
        prev.map(n => {
          if (n.visibilityState === 'EPHEMERAL_MANIFEST') {
            const nextTtl = n.ephemeralShardTtlSeconds <= 1 ? 15 : n.ephemeralShardTtlSeconds - 1;
            return { ...n, ephemeralShardTtlSeconds: nextTtl };
          }
          return n;
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, [isLiveActive]);

  return (
    <div
      id="luminaofsol-blockchain-container"
      className="w-full rounded-3xl p-5 sm:p-7 md:p-8 bg-gradient-to-b from-purple-950/40 via-zinc-950/95 to-black border border-purple-500/30 shadow-[0_20px_60px_rgba(168,85,247,0.15)] backdrop-blur-2xl font-mono space-y-6"
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="fixed top-6 right-6 z-50 px-4 py-3 rounded-xl bg-zinc-900/95 border border-purple-400 text-purple-300 text-xs shadow-2xl font-mono flex items-center gap-2.5 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================================================================== */}
      {/* HEADER: LuminaOfSol Blockchain Network */}
      {/* ===================================================================== */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-purple-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-purple-500 via-indigo-700 to-black flex items-center justify-center shadow-lg shrink-0 border border-purple-400/40">
            <Ghost className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-widest text-purple-300 px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30">
                LUMINAOFSOL BLOCKCHAIN NETWORK
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                <span className={cn("w-2 h-2 rounded-full", isLiveActive ? "bg-purple-400 animate-ping" : "bg-zinc-500")} />
                {isLiveActive ? 'THE IMMUTABLE VOID ACTIVE' : 'STEALTH PAUSED'}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-400/40 text-indigo-300 flex items-center gap-1">
                <EyeOff className="w-3 h-3 text-indigo-400" />
                NULL-VISIBILITY TO EXTERNAL OBSERVERS
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-1">
              LuminaOfSol Blockchain Network
            </h3>
            <p className="text-xs text-white/70">
              The Immutable Void: Stealth-First Sovereign Data Architecture
            </p>
          </div>
        </div>

        {/* Global Key Health Indicators & Controls */}
        <div className="flex items-center gap-3 flex-wrap self-stretch lg:self-auto justify-between lg:justify-end">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">RESISTENCIA A SCRAPERS IA</div>
            <div className="text-base font-bold text-purple-300 flex items-center gap-1.5 justify-end">
              <ShieldCheck className="w-4 h-4 text-purple-400" />
              <span>{aiScraperResistance}% NULL-STATE</span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">ENTROPÍA DE OFUSCACIÓN</div>
            <div className="text-base font-bold text-emerald-400 flex items-center gap-1.5 justify-end">
              <span>{obfuscationEntropy}%</span>
            </div>
          </div>

          <button
            onClick={() => setIsLiveActive(!isLiveActive)}
            className={cn(
              "px-3 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all cursor-pointer shadow-md",
              isLiveActive
                ? "bg-purple-500/20 text-purple-300 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                : "bg-white/5 text-white/60 border-white/10 hover:text-white"
            )}
          >
            {isLiveActive ? <Pause className="w-3.5 h-3.5 text-purple-400" /> : <Play className="w-3.5 h-3.5 text-purple-400" />}
            <span>{isLiveActive ? "EN VIVO" : "PAUSAR"}</span>
          </button>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Rust-Wasm Stealth UI' },
          { icon: Cpu, label: 'Backend Cluster', value: 'Zero-Knowledge Proof Node' },
          { icon: Database, label: 'Encrypted Ledger', value: 'Ephemeral Data Shards' },
          { icon: Fingerprint, label: 'Biometric Auth', value: 'Sovereign Multi-Factor' },
          { icon: Server, label: 'Network Deployment', value: 'Self-Hosting Dark Nodes' }
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-purple-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 sm:p-5 rounded-2xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-purple-400" />
            Consola de Seguridad Stealth-First
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 flex-wrap">
            {[
              { id: 'STEALTH_MIRROR', label: '🪞 Stealth-Mirror Handshake' },
              { id: 'ALGO_MASKING', label: '🎭 Algorithmic Masking' },
              { id: 'DATA_VANISHING', label: '💨 Automated Data Vanishing' },
              { id: 'GATEKEEPER', label: '🛡️ Sovereign Gatekeeper' },
              { id: 'IMMUTABLE_TRAIL', label: '⛓️ Immutable Audit Trail' },
              { id: 'ROADMAP', label: '🗺️ Roadmap 5 Pasos' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "px-2.5 py-1.5 text-[10px] rounded-lg uppercase transition-all cursor-pointer font-bold flex items-center gap-1",
                  activeTab === tab.id ? "bg-purple-600 text-white shadow" : "text-white/60 hover:text-white"
                )}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ===================================================================== */}
        {/* TAB 1: STEALTH-MIRROR PROTOCOL & DARK NODES */}
        {/* ===================================================================== */}
        {activeTab === 'STEALTH_MIRROR' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-purple-300 uppercase flex items-center gap-2">
                  <Ghost className="w-4 h-4 text-purple-400" />
                  Mecanismo Dinámico Stealth-Mirror: Estado de Null-Visibility
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Los nodos existen en estado de vacío absoluto ('The Immutable Void') y solo manifiestan datos cuando se verifica un handshake criptográfico riguroso. Para observadores o scrapers externos, el ledger no existe.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleExecuteHandshake}
                  className="px-3.5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Ejecutar Handshake Criptográfico</span>
                </button>
              </div>
            </div>

            {/* Dark Nodes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {darkNodes.map(node => (
                <div
                  key={node.id}
                  className={cn(
                    "p-4 rounded-xl border flex flex-col justify-between gap-3 transition-all",
                    node.visibilityState === 'EPHEMERAL_MANIFEST'
                      ? "bg-purple-950/30 border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.15)]"
                      : node.visibilityState === 'NULL_VOID'
                      ? "bg-black/60 border-zinc-800"
                      : "bg-rose-950/20 border-rose-500/30"
                  )}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-white/50">{node.id}</span>
                      <span className={cn(
                        "text-[9px] font-bold px-2 py-0.5 rounded border uppercase flex items-center gap-1",
                        node.visibilityState === 'EPHEMERAL_MANIFEST'
                          ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                          : node.visibilityState === 'NULL_VOID'
                          ? "bg-purple-500/20 text-purple-300 border-purple-500/40"
                          : "bg-rose-500/20 text-rose-300 border-rose-500/40"
                      )}>
                        {node.visibilityState === 'EPHEMERAL_MANIFEST' && <Eye className="w-3 h-3 text-emerald-400" />}
                        {node.visibilityState === 'NULL_VOID' && <Ghost className="w-3 h-3 text-purple-400" />}
                        {node.visibilityState === 'VANISHED' && <Flame className="w-3 h-3 text-rose-400" />}
                        <span>{node.visibilityState}</span>
                      </span>
                    </div>

                    <h4 className="text-xs font-bold text-white">{node.name}</h4>
                    <div className="text-[10px] text-white/40">{node.region}</div>

                    <div className="pt-2 border-t border-white/5 space-y-1 text-[10px]">
                      <div className="flex justify-between text-white/60">
                        <span>Cifrado Stealth:</span>
                        <span className="text-white font-bold">{node.stealthEncryptionType}</span>
                      </div>
                      <div className="flex justify-between text-white/60">
                        <span>Shards Efímeros:</span>
                        <span className="text-purple-300 font-bold">{node.shardsCount} Shards</span>
                      </div>
                      <div className="flex justify-between text-white/60">
                        <span>TTL de Manifestación:</span>
                        <span className="text-emerald-400 font-bold">{node.ephemeralShardTtlSeconds}s</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-2 rounded bg-black/40 border border-white/5 text-[9px] text-white/50 flex items-center justify-between">
                    <span>Estado ZK-Proof:</span>
                    <span className="text-purple-300 font-bold">{node.zkProofStatus}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 2: ALGORITHMIC MASKING (OBFUSCATION LAYER) */}
        {/* ===================================================================== */}
        {activeTab === 'ALGO_MASKING' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-indigo-300 uppercase flex items-center gap-2">
                  <Binary className="w-4 h-4 text-indigo-400" />
                  Zero-Knowledge Algorithm Masking: Capa Antirreeconocimiento de Patrones
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Previene que modelos de IA de terceros o análisis heurísticos correlacionen volúmenes de transacción, tiempos de respuesta o topologías de red.
                </p>
              </div>

              <div className="text-xs font-mono text-indigo-300 font-bold px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/30 shrink-0">
                ENTROPÍA POST-CUÁNTICA: {obfuscationEntropy}%
              </div>
            </div>

            <div className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-3 bg-zinc-950 rounded-lg border border-white/5 space-y-2">
                  <div className="text-xs font-bold text-white">Inyección de Jitter Estocástico</div>
                  <p className="text-[10px] text-white/60">
                    Añade variabilidad microtemporal a cada paquete para desarticular inferencias por análisis de tráfico.
                  </p>
                  <span className="text-xs font-bold text-emerald-400">ACTIVO (0.1ms - 3.4ms)</span>
                </div>

                <div className="p-3 bg-zinc-950 rounded-lg border border-white/5 space-y-2">
                  <div className="text-xs font-bold text-white">Padding Criptográfico Homomórfico</div>
                  <p className="text-[10px] text-white/60">
                    Iguala todos los tamaños de payload a fragmentos idénticos de 4096 bytes sin revelar longitud real.
                  </p>
                  <span className="text-xs font-bold text-emerald-400">HERMÉTICO (4096B Constant)</span>
                </div>

                <div className="p-3 bg-zinc-950 rounded-lg border border-white/5 space-y-2">
                  <div className="text-xs font-bold text-white">Enrutamiento Ciego Onion-Routing</div>
                  <p className="text-[10px] text-white/60">
                    Saltos cifrados de 3 capas a través de dark nodes sin logs de origen o destino intermedio.
                  </p>
                  <span className="text-xs font-bold text-emerald-400">3 SALTOS SEV ACTIVOS</span>
                </div>
              </div>

              {/* Entropy slider */}
              <div className="space-y-1 pt-2 border-t border-white/5">
                <div className="flex justify-between text-xs">
                  <span className="text-white/60">Nivel de Ofuscación Algorítmica:</span>
                  <span className="text-indigo-400 font-bold">{obfuscationEntropy}%</span>
                </div>
                <input
                  type="range"
                  min="90.0"
                  max="100.0"
                  step="0.1"
                  value={obfuscationEntropy}
                  onChange={(e) => setObfuscationEntropy(Number(e.target.value))}
                  className="w-full accent-indigo-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 3: AUTOMATED DATA VANISHING */}
        {/* ===================================================================== */}
        {activeTab === 'DATA_VANISHING' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-rose-300 uppercase flex items-center gap-2">
                  <Flame className="w-4 h-4 text-rose-400" />
                  Automated Data Vanishing for Unauthorized Nodes: Purga Inmediata
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Cualquier intento de conexión sin credenciales biométricas multi-factor o prueba ZK válida desencadena la autodestrucción instantánea del shard de datos en memoria volátil.
                </p>
              </div>

              <button
                onClick={handleTriggerVanish}
                className="px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-[0_0_15px_rgba(244,63,94,0.3)] shrink-0"
              >
                <Flame className="w-3.5 h-3.5" />
                <span>Forzar Purga de Nodos No Autorizados</span>
              </button>
            </div>

            {/* Handshake & Vanishing Audit Logs */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Terminal className="w-4 h-4 text-rose-400" />
                Registro de Eventos de Handshake y Purga Automática
              </div>

              <div className="space-y-2">
                {handshakeLogs.map(log => (
                  <div
                    key={log.id}
                    className="p-3 bg-black/60 rounded-xl border border-white/10 text-xs font-mono flex flex-col md:flex-row items-start md:items-center justify-between gap-2"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-purple-400 font-bold">{log.id}</span>
                        <span className="text-white font-bold">{log.sourceNode}</span>
                        <span className="text-[10px] text-white/40">{log.timestamp}</span>
                      </div>
                      <div className="text-[10px] text-white/50 flex items-center gap-3">
                        <span>Desafío ZK: <strong className="text-purple-300">{log.zkChallengeHash}</strong></span>
                        <span>Verificación Biométrica: <strong className="text-emerald-400">{log.biometricVerification}</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {log.handshakeResult === 'UNAUTHORIZED_AUTO_VANISH' ? (
                        <span className="px-2.5 py-1 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold border border-rose-500/40 flex items-center gap-1">
                          <Flame className="w-3 h-3 text-rose-400" />
                          AUTO-VANISHED ({log.bytesPurged / 1024} KB PURGADOS)
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/40 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          VERIFIED MANIFEST
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 4: SOVEREIGN AUTHORIZATION GATEKEEPER */}
        {/* ===================================================================== */}
        {activeTab === 'GATEKEEPER' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-purple-300 uppercase flex items-center gap-2">
                  <Fingerprint className="w-4 h-4 text-purple-400" />
                  Sovereign Authorization Gatekeeper: Identidad Biométrica Multi-Factor
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Autenticación sin estado basada en pruebas de conocimiento cero (ZKP) vinculadas a firmas biométricas descentralizadas. El gatekeeper valida el derecho de acceso sin exponer la identidad real.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-mono text-emerald-400 font-bold px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  GATEKEEPER SOBERANO ACTIVO
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-3">
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <Scan className="w-4 h-4 text-purple-400" />
                  Factores de Autorización Soberana
                </div>

                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded bg-zinc-950 border border-white/5 flex items-center justify-between">
                    <span>1. Firma Criptográfica ZKP Groth16:</span>
                    <span className="text-emerald-400 font-bold">VÁLIDA</span>
                  </div>
                  <div className="p-2.5 rounded bg-zinc-950 border border-white/5 flex items-center justify-between">
                    <span>2. Desafío Biométrico Local en Enclave:</span>
                    <span className="text-emerald-400 font-bold">VERIFICADO</span>
                  </div>
                  <div className="p-2.5 rounded bg-zinc-950 border border-white/5 flex items-center justify-between">
                    <span>3. Retención de Intenciones Privadas:</span>
                    <span className="text-purple-300 font-bold">0 BYTES (PURGADO)</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-3">
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-purple-400" />
                  Modo de Visibilidad On-Demand
                </div>
                <p className="text-[11px] text-white/60">
                  Define el comportamiento de visualización del ledger para el operador autorizado:
                </p>

                <div className="grid grid-cols-3 gap-2">
                  {(['FULL_STEALTH', 'SELECTIVE_MANIFEST', 'NULL_VOID'] as const).map(mode => (
                    <button
                      key={mode}
                      onClick={() => setGlobalVisibilityMode(mode)}
                      className={cn(
                        "p-2 rounded text-[9px] font-bold border transition-all cursor-pointer text-center",
                        globalVisibilityMode === mode
                          ? "bg-purple-600 text-white border-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.3)]"
                          : "bg-white/5 text-white/50 border-white/10"
                      )}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 5: IMMUTABLE AUDIT TRAIL */}
        {/* ===================================================================== */}
        {activeTab === 'IMMUTABLE_TRAIL' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-zinc-950/40 border border-purple-500/30 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-purple-300 uppercase flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-purple-400" />
                  Immutable Audit Trail with Stealth Encryption
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Trazabilidad criptográfica sellada con hash-chain poscuántica. Cada bloque mantiene la condición de visibilidad nula ante agentes no autenticados.
                </p>
              </div>

              <span className="text-xs font-mono text-emerald-400 font-bold px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                100% INMUTABLE
              </span>
            </div>

            <div className="space-y-2">
              {auditRecords.map(rec => (
                <div
                  key={rec.blockHeight}
                  className="p-3.5 bg-black/60 rounded-xl border border-white/10 text-xs font-mono flex flex-col md:flex-row items-start md:items-center justify-between gap-2"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-purple-300 font-bold">Bloque #{rec.blockHeight}</span>
                      <span className="text-white font-bold">{rec.stealthHash}</span>
                      <span className="text-[10px] text-white/40">{rec.timestamp}</span>
                    </div>
                    <div className="text-[10px] text-white/50">
                      Testigos Distribuidos: <strong className="text-white">{rec.witnessCount} Dark Nodes</strong> | Estado: <strong className="text-purple-300">{rec.stateOfVisibility}</strong>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 text-[10px] font-bold border border-purple-500/40 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-purple-400" />
                    {rec.auditIntegrity}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 6: ROADMAP 5 PASOS */}
        {/* ===================================================================== */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-purple-300 uppercase flex items-center gap-2">
                  <Compass className="w-4 h-4 text-purple-400" />
                  Roadmap de Implementación The Immutable Void
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Plan de 5 fases para arquitectura de datos soberana y sigilosa de nivel industrial.
                </p>
              </div>

              <span className="text-xs font-mono text-emerald-400 font-bold px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                FASE 5/5 OPERACIONAL
              </span>
            </div>

            <div className="space-y-3">
              {[
                {
                  step: 1,
                  title: 'Implementation of the Stealth-Mirror handshake protocol for node discovery',
                  status: 'COMPLETED',
                  desc: 'Desarrollo de protocolo de descubrimiento sigiloso en Rust-Wasm donde los dark nodes permanecen inertes e invisibles hasta verificar el handshake criptográfico.',
                  proof: 'STEALTH-MIRROR-HS-V1: 0x9f8e...110a'
                },
                {
                  step: 2,
                  title: 'Development of the Algorithmic Obfuscation Layer to prevent pattern recognition',
                  status: 'COMPLETED',
                  desc: 'Capa de ofuscación que neutraliza la correlación de tráfico por scrapers de IA mediante inyección estocástica de microretardos y fragmentación uniforme.',
                  proof: 'ALGO-MASKING-ENTROPY-99.8: 0x4a2c...881e'
                },
                {
                  step: 3,
                  title: 'Integration of the Sovereign Access Control module for real-time authorization',
                  status: 'COMPLETED',
                  desc: 'Compuerta de autorización biométrica multi-factor descentralizada con pruebas ZKP sin persistencia de identidad.',
                  proof: 'SOVEREIGN-GATEKEEPER-ZKP: 0x3d41...77cb'
                },
                {
                  step: 4,
                  title: 'Deployment of the Ephemeral Sharding engine for zero-footprint data persistence',
                  status: 'COMPLETED',
                  desc: 'Motor de sharding volátil en memoria RAM cifrada (SEV/SGX) con caducidad TTL automática y autodestrucción ante accesos anómalos.',
                  proof: 'EPHEMERAL-SHARD-ENGINE-OK: 0x5e2b...90ff'
                },
                {
                  step: 5,
                  title: 'Configuration of the hardened network exit nodes for absolute privacy',
                  status: 'COMPLETED',
                  desc: 'Aislamiento de nodos de salida y blindaje perimetral de red contra ataques de correlación y análisis de metadatos.',
                  proof: 'HARDENED-EXIT-NODES-CERT: 0x8e5f...bb21'
                }
              ].map((step, idx) => (
                <div key={idx} className="p-4 bg-black/60 rounded-xl border border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center text-xs font-bold border border-purple-500/40">
                        {step.step}
                      </div>
                      <span className="text-xs font-bold text-white">{step.title}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/40 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      COMPLETED
                    </span>
                  </div>

                  <p className="text-[11px] text-white/70">{step.desc}</p>

                  <div className="p-2 bg-zinc-950 rounded border border-white/5 flex items-center justify-between text-[10px] font-mono">
                    <span className="text-white/40">Prueba Criptográfica:</span>
                    <span className="text-purple-300 font-bold">{step.proof}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
