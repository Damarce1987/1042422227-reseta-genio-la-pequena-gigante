import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Globe,
  Radio,
  Shield,
  Layers,
  Zap,
  Server,
  Database,
  Lock,
  Cpu,
  RefreshCw,
  Eye,
  CheckCircle2,
  AlertTriangle,
  Activity,
  HardDrive,
  Network,
  Sliders,
  Terminal,
  Clock,
  ArrowRight,
  Wifi,
  Sparkles,
  Link as LinkIcon,
  Play,
  RotateCcw
} from 'lucide-react';
import { cn } from '../lib/utils';

// =========================================================================
// DATA CONTRACTS & STATE DEFINITIONS
// =========================================================================

export type RiskLevel = 'LR-0' | 'LR-1' | 'LR-2' | 'LR-3' | 'LR-4' | 'LR-5';

interface EdgeNode {
  id: string;
  name: string;
  region: string;
  flag: string;
  ipEndpoint: string;
  status: 'LEADER' | 'HOT_STANDBY' | 'ACTIVE_MESH' | 'FAILOVER_ENGAGED' | 'ISOLATED';
  latencyMs: number;
  wireguardStatus: 'TUNNEL_UP' | 'RE-KEYING' | 'FAILOVER_BYPASS';
  consulHealth: 'PASSING' | 'WARNING' | 'FAILING';
  grpcStreams: number;
  cpuLoad: number;
  hashChainHeight: number;
}

interface HashChainBlock {
  height: number;
  blockHash: string;
  prevHash: string;
  timestamp: string;
  originNode: string;
  eventType: string;
  signatureZkp: string;
  verified: boolean;
}

interface HardwareSensorChannel {
  id: string;
  name: string;
  driver: string;
  interfaceType: string;
  samplingRateHz: number;
  currentReading: string;
  health: 'OPTIMAL' | 'CALIBRATING' | 'ATTENUATED';
  halStatus: string;
}

interface GemaRoadmapMilestone {
  step: number;
  title: string;
  description: string;
  targetDate: string;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'SCHEDULED';
  validationCode: string;
}

// =========================================================================
// INITIAL SEED DATA
// =========================================================================

const INITIAL_EDGE_NODES: EdgeNode[] = [
  {
    id: "node-tokyo",
    name: "GEMA-EDGE-NRT01",
    region: "Tokio, Japón",
    flag: "🇯🇵",
    ipEndpoint: "wg0://10.240.1.1:51820",
    status: "LEADER",
    latencyMs: 8.2,
    wireguardStatus: "TUNNEL_UP",
    consulHealth: "PASSING",
    grpcStreams: 1420,
    cpuLoad: 24.5,
    hashChainHeight: 489201
  },
  {
    id: "node-singapore",
    name: "GEMA-EDGE-SIN02",
    region: "Singapur",
    flag: "🇸🇬",
    ipEndpoint: "wg0://10.240.2.1:51820",
    status: "HOT_STANDBY",
    latencyMs: 14.7,
    wireguardStatus: "TUNNEL_UP",
    consulHealth: "PASSING",
    grpcStreams: 980,
    cpuLoad: 18.2,
    hashChainHeight: 489201
  },
  {
    id: "node-colombia",
    name: "GEMA-EDGE-BOG03",
    region: "Bogotá, Colombia",
    flag: "🇨🇴",
    ipEndpoint: "wg0://10.240.3.1:51820",
    status: "ACTIVE_MESH",
    latencyMs: 41.5,
    wireguardStatus: "TUNNEL_UP",
    consulHealth: "PASSING",
    grpcStreams: 620,
    cpuLoad: 29.8,
    hashChainHeight: 489201
  },
  {
    id: "node-london",
    name: "GEMA-EDGE-LHR04",
    region: "Londres, Reino Unido",
    flag: "🇬🇧",
    ipEndpoint: "wg0://10.240.4.1:51820",
    status: "ACTIVE_MESH",
    latencyMs: 21.3,
    wireguardStatus: "TUNNEL_UP",
    consulHealth: "PASSING",
    grpcStreams: 840,
    cpuLoad: 21.0,
    hashChainHeight: 489201
  }
];

const INITIAL_HASH_CHAIN: HashChainBlock[] = [
  {
    height: 489201,
    blockHash: "0x8f4c2e...b91a",
    prevHash: "0x3d7a9b...c14e",
    timestamp: "2026-09-21 16:30:12 UTC",
    originNode: "GEMA-EDGE-NRT01 (Tokio)",
    eventType: "CONSUL_RAFT_LEADER_ELECTED",
    signatureZkp: "zk-SNARK/pgcrypto-SHA256",
    verified: true
  },
  {
    height: 489200,
    blockHash: "0x3d7a9b...c14e",
    prevHash: "0x91e2f4...a870",
    timestamp: "2026-09-21 16:29:48 UTC",
    originNode: "GEMA-EDGE-BOG03 (Bogotá)",
    eventType: "HAL_SEISMIC_TELEMETRY_SYNC",
    signatureZkp: "zk-SNARK/pgcrypto-SHA256",
    verified: true
  },
  {
    height: 489199,
    blockHash: "0x91e2f4...a870",
    prevHash: "0x44a1b0...ef22",
    timestamp: "2026-09-21 16:29:15 UTC",
    originNode: "GEMA-EDGE-LHR04 (Londres)",
    eventType: "WIREGUARD_DYNAMIC_REKEY",
    signatureZkp: "zk-SNARK/pgcrypto-SHA256",
    verified: true
  }
];

const INITIAL_SENSORS: HardwareSensorChannel[] = [
  {
    id: "sens-rf",
    name: "Antena SDR & Espectro RF",
    driver: "rust-sdr-driver (ioctl/zero-copy)",
    interfaceType: "SDR USB3 / PCIe DMA",
    samplingRateHz: 2400000,
    currentReading: "7.83 Hz Resonancia Carrier (Limpio)",
    health: "OPTIMAL",
    halStatus: "HAL_REGISTER_STREAMING"
  },
  {
    id: "sens-seismic",
    name: "Sensor Telúrico Geofísico",
    driver: "cpp-telluric-hal (Kernel Module)",
    interfaceType: "SPI / Modbus RTU",
    samplingRateHz: 1000,
    currentReading: "0.012 m/s² Oscilación Ionosférica",
    health: "OPTIMAL",
    halStatus: "HAL_CALIBRATED_NOMINAL"
  },
  {
    id: "sens-trng",
    name: "Generador de Entropía TRNG Cuántica",
    driver: "rust-quantum-entropy (DMA Ring)",
    interfaceType: "PCIe Enclave FIPS 140-3",
    samplingRateHz: 48000000,
    currentReading: "Entropía Pura: 7.99998 bits/byte",
    health: "OPTIMAL",
    halStatus: "HAL_ENTROPY_LOCKED"
  },
  {
    id: "sens-grid",
    name: "Monitor Armónico de Red Eléctrica",
    driver: "cpp-power-grid-sentry",
    interfaceType: "Isolated RS485 / Optical",
    samplingRateHz: 50000,
    currentReading: "60.002 Hz (Distorsión THD < 0.2%)",
    health: "OPTIMAL",
    halStatus: "HAL_ZERO_CROSS_SYNC"
  }
];

const GEMA_ROADMAP: GemaRoadmapMilestone[] = [
  {
    step: 1,
    title: "Desplegar clústeres de Kubernetes en regiones objetivo mediante Helm",
    description: "Orquestación multi-región en Tokio, Singapur, Colombia y Londres con aislamiento total de pods y configuración GitOps.",
    targetDate: "Q1 2026",
    status: "COMPLETED",
    validationCode: "HELM_DEPLOY_VERIFIED_ALL_REGIONS"
  },
  {
    step: 2,
    title: "Establecer la malla de enrutamiento con Consul y WireGuard para failover instantáneo",
    description: "Túneles VPN seguros con re-keying dinámico, discovery de servicios con Consul y conmutación automática sub-15ms.",
    targetDate: "Q2 2026",
    status: "COMPLETED",
    validationCode: "WIREGUARD_CONSUL_MESH_ACTIVE"
  },
  {
    step: 3,
    title: "Implementar la capa de auditoría en PostgreSQL usando triggers de hash-chain",
    description: "Triggers nativos en PostgreSQL con extensión pgcrypto para encadenamiento inmutable bloque a bloque sin dependencias externas.",
    targetDate: "Q3 2026",
    status: "COMPLETED",
    validationCode: "PGCRYPTO_HASH_CHAIN_ENFORCED"
  },
  {
    step: 4,
    title: "Desarrollar y calibrar drivers de bajo nivel (C++/Rust) para hardware de campo",
    description: "Capa de Abstracción de Hardware (HAL) con controladores de DMA y zero-copy para antenas SDR, sensores sísmicos y módulos TRNG.",
    targetDate: "Q4 2026",
    status: "IN_PROGRESS",
    validationCode: "HAL_DRIVERS_CALIBRATION_84PCT"
  },
  {
    step: 5,
    title: "Ajustar los umbrales de respuesta del sistema para la escala de riesgos LR-0 a LR-5",
    description: "Políticas automáticas de contención, desde re-enrutamiento preventivo en LR-1 hasta autodestrucción criptográfica de claves en LR-5.",
    targetDate: "2027",
    status: "IN_PROGRESS",
    validationCode: "RISK_SCALE_POLICY_ENGINE_ACTIVE"
  }
];

// =========================================================================
// MAIN COMPONENT
// =========================================================================

export const SistemaGemaResiliente: React.FC = () => {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'FAILOVER_MESH' | 'HASH_LEDGER' | 'MIRROR_ZERO_TRUST' | 'HARDWARE_HAL' | 'RISK_SCALE' | 'ROADMAP'>('OVERVIEW');

  // Edge Nodes State
  const [nodes, setNodes] = useState<EdgeNode[]>(INITIAL_EDGE_NODES);
  const [failoverExecuting, setFailoverExecuting] = useState(false);
  const [failoverLog, setFailoverLog] = useState<string | null>(null);

  // Hash-Chained Ledger State
  const [ledger, setLedger] = useState<HashChainBlock[]>(INITIAL_HASH_CHAIN);
  const [newPayloadText, setNewPayloadText] = useState("");
  const [isAppendingBlock, setIsAppendingBlock] = useState(false);
  const [ledgerVerified, setLedgerVerified] = useState(true);

  // Mirror-Zero-Trust Intent Filter State
  const [rawIntentInput, setRawIntentInput] = useState("Ejecutar balanceo de tesorería y verificar telemetría en nodo Bogotá sin dejar rastro de mi identidad.");
  const [processedEcho, setProcessedEcho] = useState<string | null>(null);
  const [mztScrubTimer, setMztScrubTimer] = useState(132);
  const [mztProofsCount, setMztProofsCount] = useState(8920);

  // Hardware HAL Sensors State
  const [sensors, setSensors] = useState<HardwareSensorChannel[]>(INITIAL_SENSORS);
  const [calibratingSensors, setCalibratingSensors] = useState(false);

  // Risk Scale State (LR-0 to LR-5)
  const [currentRiskLevel, setCurrentRiskLevel] = useState<RiskLevel>('LR-0');
  const [riskActionLog, setRiskActionLog] = useState<string | null>(null);

  // Ticking effects for real-time telemetry
  useEffect(() => {
    const interval = setInterval(() => {
      setMztScrubTimer(120 + Math.floor(Math.random() * 25));
      if (Math.random() > 0.6) {
        setMztProofsCount(c => c + 1);
      }
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  // Handler: Transcontinental Failover Simulation
  const handleTriggerFailover = () => {
    setFailoverExecuting(true);
    setFailoverLog(">>> INICIANDO TEST DE FAILOVER TRANSCONTINENTAL: Simulando corte de fibra óptica en nodo Tokio (NRT-01)...");

    setTimeout(() => {
      setNodes(prev => prev.map(n => {
        if (n.id === "node-tokyo") {
          return { ...n, status: "FAILOVER_ENGAGED", consulHealth: "WARNING", wireguardStatus: "FAILOVER_BYPASS" };
        }
        if (n.id === "node-singapore") {
          return { ...n, status: "LEADER", latencyMs: 9.1, grpcStreams: n.grpcStreams + 1420 };
        }
        return n;
      }));
      setFailoverLog(">>> [CONSUL HEALTH] NRT-01 no responde. Consenso Raft ejecutado en 11.4ms. GEMA-EDGE-SIN02 asume liderazgo regional.");
    }, 800);

    setTimeout(() => {
      setFailoverLog(">>> [WIREGUARD MESH] Túneles re-enrutados sin pérdida de paquetes (0.00%). Ledger hash-chain intacto.");
      setFailoverExecuting(false);
    }, 1800);
  };

  // Handler: Restore Mesh to Optimal State
  const handleRestoreMesh = () => {
    setNodes(INITIAL_EDGE_NODES);
    setFailoverLog(">>> Malla restaurada a topología óptima nominal. Tokio (NRT-01) activo como Líder.");
  };

  // Handler: Append Block to Hash-Chained Ledger
  const handleAppendLedgerBlock = () => {
    if (!newPayloadText.trim()) return;
    setIsAppendingBlock(true);

    setTimeout(() => {
      const topBlock = ledger[0];
      const newHeight = topBlock.height + 1;
      const pseudoHash = `0x${Math.random().toString(16).substring(2, 8)}...${Math.random().toString(16).substring(2, 6)}`;

      const newBlock: HashChainBlock = {
        height: newHeight,
        blockHash: pseudoHash,
        prevHash: topBlock.blockHash,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC',
        originNode: "GEMA-EDGE-SIN02 (Singapur)",
        eventType: newPayloadText.trim(),
        signatureZkp: "zk-SNARK/pgcrypto-SHA256",
        verified: true
      };

      setLedger([newBlock, ...ledger]);
      setNewPayloadText("");
      setIsAppendingBlock(false);
    }, 600);
  };

  // Handler: Mirror-Zero-Trust Intent Filter Process
  const handleProcessIntentEcho = () => {
    if (!rawIntentInput.trim()) return;
    const strippedIntent = rawIntentInput
      .replace(/mi identidad|mi|yo|personal/gi, "[IDENTIDAD_ELIMINADA]")
      .replace(/Bogotá|Colombia/gi, "NODO_REGIONAL_3");

    const echoOutput = `[MZT-ECHO-PAYLOAD]:\n- Token Simbólico: 0x${Math.random().toString(16).substring(2, 10)}\n- Intención Desacoplada: "${strippedIntent}"\n- Metadatos Biográficos: 0 BYTES PERSISTIDOS\n- Certificado ZK-SNARK: Verificado en 1.2ms (Memoria Efímera Purga en ${mztScrubTimer}ms)`;
    setProcessedEcho(echoOutput);
  };

  // Handler: Change Risk Level LR-0 to LR-5
  const handleSetRiskLevel = (level: RiskLevel) => {
    setCurrentRiskLevel(level);
    const descriptions: Record<RiskLevel, string> = {
      'LR-0': 'MODO NOMINAL: Malla global sincronizada con latencia mínima y auditoría pasiva continua.',
      'LR-1': 'RIESGO ELEVADO: Firma dual criptográfica activada en todos los flujos gRPC inter-nodo.',
      'LR-2': 'DEGRADACIÓN DE RED: Ajuste dinámico de MTU en WireGuard y balanceo multi-ruta agresivo.',
      'LR-3': 'SONDEO HOSTIL DETECTADO: Aislamiento preventivo de enclaves y purga de buffers de entrada.',
      'LR-4': 'PARTICIÓN DE INFRAESTRUCTURA: Desconexión de enlaces externos; operación 100% autónoma en nodos.',
      'LR-5': 'BRECHA EXISTENCIAL CRÍTICA: Destrucción instantánea de claves maestras volátiles en hardware.'
    };
    setRiskActionLog(`[POLÍTICA ${level} ACTIVADA]: ${descriptions[level]}`);
  };

  return (
    <div className="w-full bg-slate-950 text-slate-100 rounded-3xl border border-emerald-500/30 shadow-2xl overflow-hidden font-sans">
      {/* ===================================================================== */}
      {/* HEADER: SISTEMA GEMA RESILIENTE */}
      {/* ===================================================================== */}
      <div className="p-6 bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950/40 border-b border-emerald-500/20">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-700 flex items-center justify-center shadow-lg shadow-emerald-500/20 shrink-0 border border-emerald-400/40">
              <Globe className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                  Sistema GEMA RESILIENTE
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-mono font-bold flex items-center gap-1.5">
                  <Network className="w-3 h-3 text-emerald-300" />
                  EDGE COMPUTING TRANSCONTINENTAL
                </span>
                <span className={cn(
                  "px-2.5 py-0.5 rounded-full text-xs font-mono font-bold border",
                  currentRiskLevel === 'LR-0' ? "bg-emerald-500/20 border-emerald-400 text-emerald-300" :
                  currentRiskLevel === 'LR-1' || currentRiskLevel === 'LR-2' ? "bg-amber-500/20 border-amber-400 text-amber-300" :
                  "bg-rose-500/20 border-rose-400 text-rose-300 animate-pulse"
                )}>
                  ESTADO: {currentRiskLevel}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-200/80 font-mono mt-0.5">
                Arquitectura soberana de Edge Computing con trazabilidad criptográfica y failover transcontinental
              </p>
            </div>
          </div>

          {/* Telemetry quick badges */}
          <div className="flex items-center gap-2 flex-wrap text-xs font-mono">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200">
              <Server className="w-3.5 h-3.5 text-emerald-400" />
              <span>Nodos: <strong>4 Multi-Región</strong></span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-cyan-200">
              <Shield className="w-3.5 h-3.5 text-cyan-400" />
              <span>Túneles: <strong>WireGuard + Consul</strong></span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-950/60 border border-purple-500/40 text-purple-200">
              <Database className="w-3.5 h-3.5 text-purple-400" />
              <span>Ledger: <strong>pgcrypto Encadenado</strong></span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-950/60 border border-blue-500/40 text-blue-200">
              <Eye className="w-3.5 h-3.5 text-blue-400" />
              <span>Auth: <strong>Mirror-Zero-Trust</strong></span>
            </div>
          </div>
        </div>

        {/* Action log banner */}
        {(failoverLog || riskActionLog) && (
          <div className="mt-4 p-3 rounded-xl bg-slate-900 border border-emerald-500/30 text-emerald-200 text-xs font-mono flex items-center gap-2 animate-in fade-in duration-200">
            <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="truncate">{failoverLog || riskActionLog}</span>
          </div>
        )}

        {/* NAVIGATION TABS */}
        <div className="flex items-center gap-2 mt-6 overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: 'OVERVIEW', label: '🌐 Malla Edge Global', badge: '4 Nodos' },
            { id: 'FAILOVER_MESH', label: '⚡ Failover WireGuard & Consul', badge: 'Sub-15ms' },
            { id: 'HASH_LEDGER', label: '🔗 Hash-Chained Ledger', badge: 'pgcrypto' },
            { id: 'MIRROR_ZERO_TRUST', label: '🪞 Protocolo Mirror-Zero-Trust', badge: 'MZT Activo' },
            { id: 'HARDWARE_HAL', label: '📡 Drivers de Campo HAL', badge: 'C++/Rust' },
            { id: 'RISK_SCALE', label: '🛡️ Escala de Riesgos (LR-0 a LR-5)', badge: currentRiskLevel },
            { id: 'ROADMAP', label: '🗺️ Roadmap Soberano', badge: '2026-2027' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 border cursor-pointer",
                activeTab === tab.id
                  ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 shadow-md shadow-emerald-500/10"
                  : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800/50"
              )}
            >
              <span>{tab.label}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/10 text-white/70">
                {tab.badge}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: OVERVIEW & MULTI-REGION MESH */}
      {/* ===================================================================== */}
      {activeTab === 'OVERVIEW' && (
        <div className="p-6 space-y-6">
          {/* Executive Architecture Summary */}
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-emerald-300 font-mono flex items-center gap-2">
                  <Network className="w-4 h-4 text-emerald-400" />
                  ORQUESTACIÓN DISTRIBUIDA (EDGE COMPUTING) MULTI-REGIÓN
                </h3>
                <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
                  Arquitectura descentralizada de nodos globales operando bajo un modelo de red en malla (Mesh), donde cada nodo mantiene independencia soberana pero sincroniza eventos a través de un ledger distribuido inmutable con <strong>PostgreSQL (pgcrypto)</strong>, enrutamiento dinámico mediante <strong>WireGuard + Consul</strong> y protocolo de privacidad <strong>Mirror-Zero-Trust (MZT)</strong>.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleTriggerFailover}
                  disabled={failoverExecuting}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer shadow disabled:opacity-50"
                >
                  <RefreshCw className={cn("w-3.5 h-3.5", failoverExecuting && "animate-spin")} />
                  <span>Simular Failover Transcontinental</span>
                </button>
                <button
                  onClick={handleRestoreMesh}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-bold transition-all cursor-pointer border border-slate-700"
                  title="Restaurar estado nominal"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* 4 Nodes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {nodes.map(node => (
              <div
                key={node.id}
                className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3 relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5">
                    <span className="text-base">{node.flag}</span>
                    {node.name}
                  </span>
                  <span className={cn(
                    "text-[10px] font-mono px-2 py-0.5 rounded font-bold",
                    node.status === 'LEADER' ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" :
                    node.status === 'FAILOVER_ENGAGED' ? "bg-rose-500/20 text-rose-300 border border-rose-500/40" :
                    "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                  )}>
                    {node.status}
                  </span>
                </div>

                <p className="text-xs text-slate-200 font-medium">{node.region}</p>

                <div className="space-y-1.5 text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800">
                  <div className="flex justify-between">
                    <span>Endpoint WireGuard:</span>
                    <span className="text-slate-200 font-bold">{node.ipEndpoint}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Latencia Malla:</span>
                    <span className="text-emerald-300 font-bold">{node.latencyMs} ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Streams gRPC:</span>
                    <span className="text-cyan-300">{node.grpcStreams} conn</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Consul Health:</span>
                    <span className={node.consulHealth === 'PASSING' ? "text-emerald-400 font-bold" : "text-amber-400"}>
                      {node.consulHealth}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Hash-Chain Altura:</span>
                    <span className="text-purple-300 font-mono">#{node.hashChainHeight}</span>
                  </div>
                </div>

                <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-emerald-400 h-full rounded-full transition-all"
                    style={{ width: `${node.cpuLoad * 2.5}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Infrastructure Specs Grid */}
          <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
              <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                Backend de Ejecución
              </span>
              <p className="text-sm font-bold text-white font-mono">Go + Node.js (gRPC)</p>
              <p className="text-[10px] text-emerald-400">Microservicios Aislados</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
              <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-purple-400" />
                Ledger Criptográfico
              </span>
              <p className="text-sm font-bold text-white font-mono">PostgreSQL (pgcrypto)</p>
              <p className="text-[10px] text-purple-300">Hash-Chaining Inmutable</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
              <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-cyan-400" />
                Autenticación y Privacidad
              </span>
              <p className="text-sm font-bold text-white font-mono">Mirror-Zero-Trust (MZT)</p>
              <p className="text-[10px] text-cyan-300">Zero-Storage de Intenciones</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
              <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-blue-400" />
                Despliegue Multi-Nodo
              </span>
              <p className="text-sm font-bold text-white font-mono">K8s + Helm + Consul</p>
              <p className="text-[10px] text-emerald-300">Failover Sub-15ms</p>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: FAILOVER WIREGUARD & CONSUL */}
      {/* ===================================================================== */}
      {activeTab === 'FAILOVER_MESH' && (
        <div className="p-6 space-y-6">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-emerald-300 font-mono flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-400" />
                  MALLA TRANSCONTINENTAL WIREGUARD & DESCUBRIMIENTO CONSUL
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Conexiones punto a punto cifradas mediante WireGuard (ChaCha20-Poly1305) con control de consenso Raft distribuido y conmutación automática ante particiones de red.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleTriggerFailover}
                  disabled={failoverExecuting}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer shadow disabled:opacity-50"
                >
                  <RefreshCw className={cn("w-3.5 h-3.5", failoverExecuting && "animate-spin")} />
                  <span>Probar Failover Instantáneo</span>
                </button>
              </div>
            </div>

            {/* Mesh Topology Visualization */}
            <div className="p-4 rounded-xl bg-black border border-slate-800 font-mono text-xs space-y-3">
              <div className="flex items-center justify-between text-slate-400 pb-2 border-b border-slate-800 text-[11px]">
                <span>TOPOLOGÍA DE MALLA EN TIEMPO REAL (PEERING gRPC & WIREGUARD)</span>
                <span className="text-emerald-400 font-bold">4/4 NODOS SINCRONIZADOS</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between text-emerald-400 font-bold">
                    <span>Tokio (NRT01) &lt;==&gt; Singapur (SIN02)</span>
                    <span>8.2 ms</span>
                  </div>
                  <p className="text-[11px] text-slate-400">Túnel Primario Activo • Ancho de Banda: 10 Gbps • Pérdida: 0.00%</p>
                </div>

                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between text-emerald-400 font-bold">
                    <span>Singapur (SIN02) &lt;==&gt; Londres (LHR04)</span>
                    <span>18.5 ms</span>
                  </div>
                  <p className="text-[11px] text-slate-400">Ruta Transcontinental Euro-Asia • Cifrado WireGuard ChaCha20</p>
                </div>

                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between text-emerald-400 font-bold">
                    <span>Londres (LHR04) &lt;==&gt; Bogotá (BOG03)</span>
                    <span>38.2 ms</span>
                  </div>
                  <p className="text-[11px] text-slate-400">Ruta Atlántica Segura • Sincronización gRPC de Sensores</p>
                </div>

                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-1">
                  <div className="flex items-center justify-between text-emerald-400 font-bold">
                    <span>Bogotá (BOG03) &lt;==&gt; Tokio (NRT01)</span>
                    <span>41.5 ms</span>
                  </div>
                  <p className="text-[11px] text-slate-400">Anillo Transpacífico de Respaldo • Failover Automático por Consul</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: HASH-CHAINED LEDGER (pgcrypto) */}
      {/* ===================================================================== */}
      {activeTab === 'HASH_LEDGER' && (
        <div className="p-6 space-y-6">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-emerald-300 font-mono flex items-center gap-2">
                  <Database className="w-4 h-4 text-emerald-400" />
                  LEDGER DE AUDITORÍA CON ENCADENAMIENTO POR HASH (pgcrypto)
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Cada evento se sella en PostgreSQL con un trigger criptográfico `digest(prev_hash || payload, 'sha256')`, garantizando inmutabilidad matemática absoluta.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-xl bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-mono font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  CADENA ÍNTEGRA Y VERIFICADA
                </span>
              </div>
            </div>

            {/* Append Event Input */}
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
              <label className="text-xs font-mono text-slate-300 font-bold flex items-center gap-1.5">
                <LinkIcon className="w-3.5 h-3.5 text-emerald-400" />
                Registrar Nuevo Evento en el Hash-Chain:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newPayloadText}
                  onChange={(e) => setNewPayloadText(e.target.value)}
                  placeholder="Ej: CALIBRACION_SENSOR_RF_433MHZ_COMPLETA"
                  className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-xs font-mono text-white focus:outline-none focus:border-emerald-400"
                />
                <button
                  onClick={handleAppendLedgerBlock}
                  disabled={isAppendingBlock || !newPayloadText.trim()}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold font-mono transition-all disabled:opacity-50 cursor-pointer flex items-center gap-1.5"
                >
                  <Sparkles className={cn("w-3.5 h-3.5", isAppendingBlock && "animate-spin")} />
                  <span>Sellar Bloque</span>
                </button>
              </div>
            </div>

            {/* Blocks List */}
            <div className="space-y-3">
              {ledger.map((blk) => (
                <div
                  key={blk.height}
                  className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-xs space-y-2 hover:border-emerald-500/40 transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                        BLOQUE #{blk.height}
                      </span>
                      <span className="text-white font-bold">{blk.eventType}</span>
                    </div>
                    <span className="text-[10px] text-slate-400">{blk.timestamp}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px] text-slate-400 pt-1 border-t border-slate-900">
                    <div>
                      <span>Hash de Bloque: </span>
                      <strong className="text-emerald-300">{blk.blockHash}</strong>
                    </div>
                    <div>
                      <span>Hash Anterior: </span>
                      <strong className="text-purple-300">{blk.prevHash}</strong>
                    </div>
                    <div>
                      <span>Nodo Origen: </span>
                      <strong className="text-cyan-300">{blk.originNode}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: PROTOCOLO MIRROR-ZERO-TRUST (MZT) */}
      {/* ===================================================================== */}
      {activeTab === 'MIRROR_ZERO_TRUST' && (
        <div className="p-6 space-y-6">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-emerald-300 font-mono flex items-center gap-2">
                  <Eye className="w-4 h-4 text-emerald-400" />
                  PROTOCOLO MIRROR-ZERO-TRUST (MZT) & FILTRADO DE INTENCIONES
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Desacoplamiento total entre la identidad del operador y el cómputo lógico. Las intenciones se procesan como ecos abstractos en memoria efímera sin persistencia biográfica.
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono">
                <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                  <span>Purga de Memoria: <strong className="text-emerald-400">{mztScrubTimer} ms</strong></span>
                </div>
                <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                  <span>Pruebas ZKP: <strong className="text-purple-300">{mztProofsCount.toLocaleString()}</strong></span>
                </div>
              </div>
            </div>

            {/* Interactive Intent Neutralization Tester */}
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
              <label className="text-xs font-mono text-slate-300 font-bold">
                Simulador de Filtrado de Intención de Entrada:
              </label>
              <textarea
                value={rawIntentInput}
                onChange={(e) => setRawIntentInput(e.target.value)}
                rows={3}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs font-mono text-white focus:outline-none focus:border-emerald-400"
              />
              <button
                onClick={handleProcessIntentEcho}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-2 shadow"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Desacoplar Intención & Generar Eco Simbólico</span>
              </button>

              {processedEcho && (
                <div className="p-4 rounded-xl bg-black border border-emerald-500/30 font-mono text-xs text-emerald-300 whitespace-pre-wrap animate-in fade-in">
                  {processedEcho}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 5: HARDWARE ABSTRACTION LAYER (HAL) */}
      {/* ===================================================================== */}
      {activeTab === 'HARDWARE_HAL' && (
        <div className="p-6 space-y-6">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-emerald-300 font-mono flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-emerald-400" />
                  CAPA DE ABSTRACCIÓN DE HARDWARE (HAL) PARA SENSORES Y ANTENAS
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Controladores de bajo nivel desarrollados en C++ y Rust para interfacing con receptores de radio definida por software (SDR), monitores sísmicos y módulos TRNG cuánticos.
                </p>
              </div>

              <button
                onClick={() => {
                  setCalibratingSensors(true);
                  setTimeout(() => setCalibratingSensors(false), 800);
                }}
                disabled={calibratingSensors}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold font-mono transition-all cursor-pointer disabled:opacity-50 flex items-center gap-2"
              >
                <RefreshCw className={cn("w-3.5 h-3.5", calibratingSensors && "animate-spin")} />
                <span>Calibrar Sensores DMA</span>
              </button>
            </div>

            {/* Sensor Channels Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sensors.map(s => (
                <div
                  key={s.id}
                  className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2 font-mono text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white flex items-center gap-2">
                      <Radio className="w-4 h-4 text-emerald-400" />
                      {s.name}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                      {s.health}
                    </span>
                  </div>

                  <p className="text-cyan-300 text-[11px] font-bold">{s.currentReading}</p>

                  <div className="space-y-1 text-[11px] text-slate-400 pt-1 border-t border-slate-900">
                    <div className="flex justify-between">
                      <span>Driver:</span>
                      <span className="text-slate-200">{s.driver}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Interfaz de Bus:</span>
                      <span className="text-purple-300">{s.interfaceType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Frecuencia de Muestreo:</span>
                      <span className="text-emerald-400">{(s.samplingRateHz / 1000).toLocaleString()} kHz</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Estado HAL:</span>
                      <span className="text-slate-300">{s.halStatus}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 6: ESCALA DE RIESGOS (LR-0 A LR-5) */}
      {/* ===================================================================== */}
      {activeTab === 'RISK_SCALE' && (
        <div className="p-6 space-y-6">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-emerald-300 font-mono flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                MATRIZ DE UMBRALES DE RESPUESTA & ESCALA DE RIESGOS (LR-0 A LR-5)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Políticas de defensa en profundidad graduadas: conmutación dinámica de rutas en niveles bajos hasta el aislamiento total y saneamiento de claves en niveles críticos.
              </p>
            </div>

            {/* Risk Level Selector Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-2">
              {(['LR-0', 'LR-1', 'LR-2', 'LR-3', 'LR-4', 'LR-5'] as RiskLevel[]).map(level => (
                <button
                  key={level}
                  onClick={() => handleSetRiskLevel(level)}
                  className={cn(
                    "p-3 rounded-xl border text-center transition-all cursor-pointer font-mono font-bold",
                    currentRiskLevel === level
                      ? level === 'LR-0' ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                        : level === 'LR-1' || level === 'LR-2' ? "bg-amber-500/20 border-amber-400 text-amber-300"
                        : "bg-rose-500/20 border-rose-400 text-rose-300 shadow-lg shadow-rose-500/20"
                      : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white"
                  )}
                >
                  <div className="text-sm">{level}</div>
                  <div className="text-[10px] mt-0.5 font-normal opacity-80">
                    {level === 'LR-0' ? 'Nominal' :
                     level === 'LR-1' ? 'Elevado' :
                     level === 'LR-2' ? 'Degradación' :
                     level === 'LR-3' ? 'Sondeo Hostil' :
                     level === 'LR-4' ? 'Partición' : 'Brecha Crítica'}
                  </div>
                </button>
              ))}
            </div>

            {/* Action Output */}
            {riskActionLog && (
              <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 font-mono text-xs text-emerald-300 animate-in fade-in">
                {riskActionLog}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 7: ROADMAP SOBERANO */}
      {/* ===================================================================== */}
      {activeTab === 'ROADMAP' && (
        <div className="p-6 space-y-6">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-emerald-300 font-mono flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                HOJA DE RUTA DEL SISTEMA GEMA RESILIENTE (2026-2027)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Evolución de la orquestación distribuida, auditoría criptográfica en base de datos y calibración de hardware de campo.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {GEMA_ROADMAP.map(m => (
                <div
                  key={m.step}
                  className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono text-xs"
                >
                  <div className="flex items-start gap-3">
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center font-bold shrink-0",
                      m.status === 'COMPLETED' ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" :
                      m.status === 'IN_PROGRESS' ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40" :
                      "bg-slate-800 text-slate-400 border border-slate-700"
                    )}>
                      {m.step}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-white font-bold">{m.title}</span>
                        <span className="text-[10px] px-2 py-0.2 rounded bg-white/5 text-slate-400">
                          {m.targetDate}
                        </span>
                      </div>
                      <p className="text-slate-400 text-[11px] mt-0.5 font-sans">{m.description}</p>
                      <div className="text-[10px] text-emerald-400 mt-1">
                        Código de Validación: <span className="font-bold">{m.validationCode}</span>
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold border",
                      m.status === 'COMPLETED' ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-300" :
                      m.status === 'IN_PROGRESS' ? "bg-cyan-500/10 border-cyan-500/40 text-cyan-300" :
                      "bg-slate-800/40 border-slate-700 text-slate-400"
                    )}>
                      {m.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
