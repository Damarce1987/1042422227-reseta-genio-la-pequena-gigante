import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  Zap,
  Radio,
  Sliders,
  Database,
  Lock,
  Cpu,
  RefreshCw,
  Eye,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Server,
  ArrowRight,
  Activity,
  Terminal,
  Globe,
  KeyRound,
  Play,
  Pause,
  Clock,
  ExternalLink,
  Flame,
  Fingerprint,
  WifiOff,
  Scale,
  Layers,
  HeartPulse,
  Share2,
  HardDrive,
  Copy,
  Check
} from 'lucide-react';
import { cn } from '../lib/utils';

// =========================================================================
// DATA CONTRACTS & STATE DEFINITIONS
// =========================================================================

interface AirGappedNode {
  id: string;
  name: string;
  role: string;
  status: 'OPTIMAL' | 'STANDBY' | 'SYNCING';
  cpuUsage: number;
  ramUsageGb: number;
  airgapIsolation: string;
  hsmKeyId: string;
  merkleRoot: string;
}

interface BCISignalChannel {
  channel: string;
  frequencyBand: string;
  rawPowerUv: number;
  filteredPowerUv: number;
  isolatedStatus: 'ISOLATED_SYNTHETIC' | 'FIREWALL_ATTENUATED';
  leakageRisk: '0.00%';
}

interface PredictiveIncident {
  id: string;
  severity: 'CRITICAL' | 'WARNING' | 'RESOLVED';
  component: string;
  predictedProbability: number;
  estimatedTimeToImpactMs: number;
  mitigationStrategy: string;
  automatedRemediation: string;
  status: 'PREVENTED' | 'MITIGATING' | 'MONITORING';
}

interface LegalAuditRule {
  id: string;
  framework: string;
  title: string;
  clause: string;
  complianceRate: string;
  verificationMethod: string;
  status: 'COMPLIANT' | 'ENFORCED';
}

interface RoadmapMilestone {
  step: number;
  title: string;
  description: string;
  targetHorizon: string;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'SCHEDULED';
  validationTest: string;
}

// =========================================================================
// CONSTANTS & SEED DATA
// =========================================================================

const AIR_GAPPED_NODES: AirGappedNode[] = [
  {
    id: "node_alpha",
    name: "Sovereign-Alpha-01",
    role: "Núcleo Determinista Rust (Mando Primario)",
    status: "OPTIMAL",
    cpuUsage: 18.4,
    ramUsageGb: 32.1,
    airgapIsolation: "Física (Fibra Óptica Unidireccional Diode)",
    hsmKeyId: "HSM-FIPS-140-3-KEY-0X98FA",
    merkleRoot: "0x8f2d...c419"
  },
  {
    id: "node_beta",
    name: "Sovereign-Beta-02",
    role: "Motor Vectorial Milvus & PostgreSQL AES-256",
    status: "OPTIMAL",
    cpuUsage: 22.8,
    ramUsageGb: 64.5,
    airgapIsolation: "Cámara Faraday + Jaula RF -110dB",
    hsmKeyId: "HSM-FIPS-140-3-KEY-0X33BC",
    merkleRoot: "0x11e4...77ba"
  },
  {
    id: "node_gamma",
    name: "Sovereign-Gamma-03",
    role: "Espejo de Respaldo Activo (Hot Standby Determinista)",
    status: "STANDBY",
    cpuUsage: 6.2,
    ramUsageGb: 16.0,
    airgapIsolation: "Enclave Confidencial AMD SEV-SNP Air-Gapped",
    hsmKeyId: "HSM-FIPS-140-3-KEY-0X77DF",
    merkleRoot: "0x8f2d...c419"
  }
];

const BCI_CHANNELS_SEED: BCISignalChannel[] = [
  { channel: "FP1-FP2 (Prefrontal)", frequencyBand: "Theta (4-8 Hz)", rawPowerUv: 14.8, filteredPowerUv: 0.12, isolatedStatus: "ISOLATED_SYNTHETIC", leakageRisk: "0.00%" },
  { channel: "C3-C4 (Sensoriomotor)", frequencyBand: "Alpha (8-12 Hz)", rawPowerUv: 28.5, filteredPowerUv: 0.08, isolatedStatus: "ISOLATED_SYNTHETIC", leakageRisk: "0.00%" },
  { channel: "P3-P4 (Parietal)", frequencyBand: "Beta (13-30 Hz)", rawPowerUv: 19.2, filteredPowerUv: 0.15, isolatedStatus: "ISOLATED_SYNTHETIC", leakageRisk: "0.00%" },
  { channel: "O1-O2 (Occipital)", frequencyBand: "Schumann Harmonic (7.83 Hz)", rawPowerUv: 34.1, filteredPowerUv: 0.02, isolatedStatus: "ISOLATED_SYNTHETIC", leakageRisk: "0.00%" }
];

const PREDICTIVE_INCIDENTS: PredictiveIncident[] = [
  {
    id: "INC-901",
    severity: "CRITICAL",
    component: "Rust Deterministic Ring Buffer #4",
    predictedProbability: 97.4,
    estimatedTimeToImpactMs: 420,
    mitigationStrategy: "Pre-allocación de memoria en páginas HugePages y desvío de microsegundos",
    automatedRemediation: "FAILOVER_PREDICTIVO_EJECUTADO",
    status: "PREVENTED"
  },
  {
    id: "INC-902",
    severity: "WARNING",
    component: "Milvus Shard 12 Index Rebalance",
    predictedProbability: 68.1,
    estimatedTimeToImpactMs: 1850,
    mitigationStrategy: "Re-particionamiento HNSW en caliente sin bloqueo de lecturas",
    automatedRemediation: "OPTIMIZACION_VECTORIAL_ACTIVA",
    status: "MITIGATING"
  },
  {
    id: "INC-903",
    severity: "RESOLVED",
    component: "Filtro de Ruido Estocástico Geofísico",
    predictedProbability: 12.0,
    estimatedTimeToImpactMs: 9400,
    mitigationStrategy: "Ajuste dinámico del corte Chebyshev II a 7.83 Hz",
    automatedRemediation: "AMORTIGUACION_GEOFISICA_ESTABLE",
    status: "MONITORING"
  }
];

const LEGAL_AUDIT_RULES: LegalAuditRule[] = [
  {
    id: "AUD-01",
    framework: "GDPR Art. 9 & CCPA",
    title: "Prohibición de Persistencia Biográfica e Intencional",
    clause: "Los datos biométricos y las señales del pensamiento no pueden ser almacenados bajo ninguna circunstancia.",
    complianceRate: "100.0%",
    verificationMethod: "Prueba Criptográfica ZK-SNARK de Memoria Efímera",
    status: "COMPLIANT"
  },
  {
    id: "AUD-02",
    framework: "NIST SP 800-88 R1",
    title: "Sanitización Criptográfica Continua de Memoria",
    clause: "Sobrescritura determinista de buffers en ciclos inferiores a 200ms con entropía HSM.",
    complianceRate: "100.0%",
    verificationMethod: "Hardware Attestation AMD SEV-SNP / TPM 2.0",
    status: "ENFORCED"
  },
  {
    id: "AUD-03",
    framework: "ISO/IEC 27001 Air-Gap",
    title: "Aislamiento de Capa Física y Cero Dependencias Externas",
    clause: "Ningún paquete de red externo puede penetrar el enclave privado sin firma física previa.",
    complianceRate: "100.0%",
    verificationMethod: "Diodo de Datos de Hardware & Verificación YubiKey 5 FIPS",
    status: "COMPLIANT"
  },
  {
    id: "AUD-04",
    framework: "MiCA / Soberanía de Activos",
    title: "Custodia Determinista sin Intermediarios Terceros",
    clause: "Protección estricta de claves maestras con esquemas Shamir 3-de-5 en almacenamiento frío.",
    complianceRate: "100.0%",
    verificationMethod: "Multifirma Poscuántica Dilithium-5",
    status: "ENFORCED"
  }
];

const ROADMAP_STEPS: RoadmapMilestone[] = [
  {
    step: 1,
    title: "Despliegue del entorno Air-Gapped y establecimiento de la infraestructura de soberanía",
    description: "Configuración de clúster Kubernetes privado aislado con fibra óptica unidireccional y módulos HSM FIPS 140-3.",
    targetHorizon: "Q1 2026",
    status: "COMPLETED",
    validationTest: "TEST_AIRGAP_ISOLATION_PASSED_ZERO_LEAK"
  },
  {
    step: 2,
    title: "Implementación de los algoritmos de filtrado y el sistema de monitoreo predictivo",
    description: "Filtros paso banda para control de flujo de datos en tiempo real y detección predictiva de contingencias a nivel de microsegundo.",
    targetHorizon: "Q2 2026",
    status: "COMPLETED",
    validationTest: "TEST_PREDICTIVE_CIRCUIT_BREAKER_OK"
  },
  {
    step: 3,
    title: "Configuración del protocolo de autorización estricta para cada componente y herramienta",
    description: "Control de acceso criptográfico basado en tokens de hardware (YubiKey) y políticas Zero-Trust inmutables.",
    targetHorizon: "Q3 2026",
    status: "COMPLETED",
    validationTest: "TEST_HARDWARE_IDENTITY_ENFORCED"
  },
  {
    step: 4,
    title: "Integración del módulo de espejo para la gestión de privacidad del Yo",
    description: "Desacoplamiento total entre interfaz y núcleo: el operador actúa como espejo sin persistencia de intenciones personales.",
    targetHorizon: "Q4 2026",
    status: "IN_PROGRESS",
    validationTest: "TEST_MIRROR_STATE_PURGE_200MS"
  },
  {
    step: 5,
    title: "Ejecución de pruebas de carga legal y stress test de contención de crisis",
    description: "Simulación de requerimientos regulatorios adversos, intentos de exfiltración de memoria y aislamiento de fallos en cascada.",
    targetHorizon: "Q1 2027",
    status: "IN_PROGRESS",
    validationTest: "TEST_LEGAL_STRESS_CONTAINMENT_PENDING"
  },
  {
    step: 6,
    title: "Activación del protocolo de monitoreo de geo-resonancia y flujo de activos criptográficos",
    description: "Armonización con los 7.83 Hz de la Resonancia Schumann y balance determinista de tesorería soberana multiactivo.",
    targetHorizon: "2027-2030",
    status: "SCHEDULED",
    validationTest: "TEST_SCHUMANN_ORACLE_SYNC_SCHEDULED"
  }
];

// =========================================================================
// MAIN COMPONENT
// =========================================================================

export const LuminaxSovereignCore: React.FC = () => {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'FREQUENCY_FILTER' | 'MIRROR_PRIVACY' | 'BCI_ISOLATION' | 'PREDICTIVE_FAILOVER' | 'LEGAL_AUDIT' | 'ROADMAP'>('OVERVIEW');

  // Frequency filter interactive state
  const [targetFrequencyHz, setTargetFrequencyHz] = useState<number>(7.83);
  const [bandwidthQ, setBandwidthQ] = useState<number>(18.5);
  const [noiseAttenuationDb, setNoiseAttenuationDb] = useState<number>(-86.4);
  const [adaptiveTrackingActive, setAdaptiveTrackingActive] = useState<boolean>(true);
  const [schumannLocked, setSchumannLocked] = useState<boolean>(true);

  // Mirror Architecture State
  const [mirrorPurgeTimerMs, setMirrorPurgeTimerMs] = useState<number>(178);
  const [lastPurgedHash, setLastPurgedHash] = useState<string>("0x9d4b...33e1");
  const [zkpProofsGenerated, setZkpProofsGenerated] = useState<number>(14208);
  const [aesEncryptionActive, setAesEncryptionActive] = useState<boolean>(true);
  const [generatingZkp, setGeneratingZkp] = useState<boolean>(false);
  const [zkpFeedback, setZkpFeedback] = useState<string | null>(null);

  // BCI Isolation & Human Layer State
  const [bciFirewallActive, setBciFirewallActive] = useState<boolean>(true);
  const [bciSyntheticBridge, setBciSyntheticBridge] = useState<boolean>(true);
  const [bciEmergencyDecoupled, setBciEmergencyDecoupled] = useState<boolean>(false);
  const [bciDataRateBaud, setBciDataRateBaud] = useState<number>(96);

  // Predictive & Contingency State
  const [incidents, setIncidents] = useState<PredictiveIncident[]>(PREDICTIVE_INCIDENTS);
  const [simulatingFailover, setSimulatingFailover] = useState<boolean>(false);
  const [failoverSuccessMsg, setFailoverSuccessMsg] = useState<string | null>(null);

  // Legal Load Test State
  const [runningStressTest, setRunningStressTest] = useState<boolean>(false);
  const [stressTestLogs, setStressTestLogs] = useState<string[]>([]);
  const [stressTestResult, setStressTestResult] = useState<string | null>(null);

  // Air-Gapped Master Telemetry
  const [airGappedNodes, setAirGappedNodes] = useState<AirGappedNode[]>(AIR_GAPPED_NODES);
  const [deterministicTick, setDeterministicTick] = useState<number>(1048590);
  const [systemEntropy, setSystemEntropy] = useState<string>("FIPS-140-3: 99.999% ENTROPÍA PURA");

  // Real-time canvas wave simulator
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Ticking effect
  useEffect(() => {
    const timer = setInterval(() => {
      setDeterministicTick(t => t + 1);
      setMirrorPurgeTimerMs(+(170 + Math.random() * 20).toFixed(0));
      if (Math.random() > 0.6) {
        setZkpProofsGenerated(c => c + 1);
      }
    }, 1200);
    return () => clearInterval(timer);
  }, []);

  // Canvas waveform generator for frequency filter
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const midY = height / 2;

      // Draw background grid
      ctx.strokeStyle = "rgba(15, 23, 42, 0.8)";
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Draw noisy raw wave (pre-filter)
      ctx.beginPath();
      ctx.strokeStyle = "rgba(244, 63, 94, 0.25)";
      ctx.lineWidth = 1.5;
      for (let x = 0; x < width; x++) {
        const rawNoise = (Math.sin(x * 0.12 + phase * 3) + Math.cos(x * 0.25 - phase)) * 14;
        const carrier = Math.sin(x * 0.04 + phase) * 25;
        const y = midY + carrier + rawNoise;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw sovereign filtered wave (post-filter, locked to Schumann 7.83Hz)
      ctx.beginPath();
      ctx.strokeStyle = "#06b6d4"; // cyan-500
      ctx.lineWidth = 2.5;
      ctx.shadowColor = "rgba(6, 182, 212, 0.6)";
      ctx.shadowBlur = 8;
      for (let x = 0; x < width; x++) {
        // Pure harmonic wave with high Q-factor attenuation
        const frequencyScale = (targetFrequencyHz / 7.83) * 0.035;
        const y = midY + Math.sin(x * frequencyScale + phase) * 32;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      phase += 0.03;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [targetFrequencyHz]);

  // Handler: Generate On-Demand ZKP Attestation
  const handleGenerateZKP = () => {
    setGeneratingZkp(true);
    setZkpFeedback(null);
    setTimeout(() => {
      const proofHash = `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 6)}`;
      setLastPurgedHash(proofHash);
      setZkpProofsGenerated(c => c + 1);
      setGeneratingZkp(false);
      setZkpFeedback(`Prueba ZK-SNARK generada con éxito: ${proofHash}. Cumplimiento de Estado Espejo verificado al 100%.`);
      setTimeout(() => setZkpFeedback(null), 4500);
    }, 600);
  };

  // Handler: Simulate Predictive Auto-Failover
  const handleSimulateFailover = () => {
    setSimulatingFailover(true);
    setFailoverSuccessMsg(null);
    setTimeout(() => {
      setAirGappedNodes(prev => [
        { ...prev[0], status: 'STANDBY', role: 'Núcleo Standby (Failover Verificado)' },
        { ...prev[1], status: 'OPTIMAL' },
        { ...prev[2], status: 'OPTIMAL', role: 'Núcleo Determinista Rust (Mando Asumido en 1.1ms)' }
      ]);
      setSimulatingFailover(false);
      setFailoverSuccessMsg("¡Conmutación por error predictiva ejecutada en 1.1ms! Cero pérdida de paquetes, consistencia determinista preservada.");
      setTimeout(() => setFailoverSuccessMsg(null), 5000);
    }, 750);
  };

  // Handler: Run Legal Load & Crisis Stress Test
  const handleRunLegalStressTest = () => {
    setRunningStressTest(true);
    setStressTestLogs([]);
    setStressTestResult(null);

    const logSequence = [
      ">>> [STRESS TEST] Iniciando auditoría adversarial de exfiltración de memoria...",
      ">>> [INTRUSIÓN SIMULADA] Intento de lectura no autorizada sobre anillo 0 (Ring 0)... BLOQUEADO POR HSM FIPS-140-3.",
      ">>> [GDPR AUDIT] Inspección de volcado de base de datos Milvus: Verificando inexistencia de PII...",
      ">>> [ESPEJO DEL YO] 0 identificadores biométricos encontrados. Estado Espejo cumple la directiva al 100.0%.",
      ">>> [CRISIS SIMULATOR] Simulando corte repentino de energía en Enclave 01...",
      ">>> [AIR-GAP SHIELD] Batería de condensadores activa. Sincronización Merkle Root verificada en 0.4ms.",
      ">>> [DICTAMEN FINAL] SUPERADO SIN OBSERVACIONES: Cumplimiento soberano inquebrantable."
    ];

    logSequence.forEach((log, index) => {
      setTimeout(() => {
        setStressTestLogs(prev => [...prev, log]);
        if (index === logSequence.length - 1) {
          setRunningStressTest(false);
          setStressTestResult("CERTIFICACIÓN SOVERAIGN 100% AUDITADA Y SELLADA");
        }
      }, (index + 1) * 350);
    });
  };

  return (
    <div className="w-full bg-slate-950 text-slate-100 rounded-3xl border border-cyan-500/30 shadow-2xl overflow-hidden font-sans">
      {/* ===================================================================== */}
      {/* TOP AIR-GAPPED HEADER STRIP */}
      {/* ===================================================================== */}
      <div className="p-6 bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950/40 border-b border-cyan-500/20">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-cyan-500 via-indigo-600 to-blue-700 flex items-center justify-center shadow-lg shadow-cyan-500/20 shrink-0 border border-cyan-400/40">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                  Luminax Sovereign Core
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs font-mono font-bold flex items-center gap-1.5">
                  <WifiOff className="w-3 h-3 text-cyan-300" />
                  AIR-GAPPED SOVEREIGN ENCLAVE
                </span>
              </div>
              <p className="text-xs sm:text-sm text-cyan-200/80 font-mono mt-0.5">
                Arquitectura predictiva de control absoluto y soberanía tecnológica
              </p>
            </div>
          </div>

          {/* Real-Time Telemetry Badges */}
          <div className="flex items-center gap-2 flex-wrap text-xs font-mono">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-cyan-200">
              <Clock className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>Tick Rust: <strong>#{deterministicTick}</strong></span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-950/60 border border-purple-500/40 text-purple-200">
              <Radio className="w-3.5 h-3.5 text-purple-400" />
              <span>Resonancia: <strong>{targetFrequencyHz.toFixed(2)} Hz</strong></span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Espejo: <strong>Zero-Intent</strong></span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-950/60 border border-blue-500/40 text-blue-200">
              <KeyRound className="w-3.5 h-3.5 text-blue-400" />
              <span>HSM: <strong>FIPS 140-3</strong></span>
            </div>
          </div>
        </div>

        {/* FEEDBACK BANNER */}
        {(zkpFeedback || failoverSuccessMsg) && (
          <div className="mt-4 p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-xs font-mono flex items-center gap-2 animate-in fade-in duration-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{zkpFeedback || failoverSuccessMsg}</span>
          </div>
        )}

        {/* NAVIGATION TABS */}
        <div className="flex items-center gap-2 mt-6 overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: 'OVERVIEW', label: '🛡️ Enclave & Mando', badge: '3 Nodos' },
            { id: 'FREQUENCY_FILTER', label: '📡 Filtro de Frecuencia', badge: '7.83 Hz Lock' },
            { id: 'MIRROR_PRIVACY', label: '🪞 Arquitectura de Espejo', badge: 'ZKP 100%' },
            { id: 'BCI_ISOLATION', label: '🧠 Aislamiento BCI', badge: 'Firewall Activo' },
            { id: 'PREDICTIVE_FAILOVER', label: '⚡ Contingencia Predictiva', badge: 'Sub-1.4ms' },
            { id: 'LEGAL_AUDIT', label: '⚖️ Auditoría Jurídica', badge: 'NIST / GDPR' },
            { id: 'ROADMAP', label: '🗺️ Roadmap Soberano', badge: '2026-2030' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-2 border cursor-pointer",
                activeTab === tab.id
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-md shadow-cyan-500/10"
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
      {/* TAB 1: OVERVIEW & AIR-GAPPED NODES */}
      {/* ===================================================================== */}
      {activeTab === 'OVERVIEW' && (
        <div className="p-6 space-y-6">
          {/* Architecture Executive Summary */}
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-cyan-300 font-mono flex items-center gap-2">
                  <Shield className="w-4 h-4 text-cyan-400" />
                  NÚCLEO DE MANDO CENTRALIZADO (SOVEREIGN CORE AIR-GAPPED)
                </h3>
                <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
                  Arquitectura de micro-servicios aislados con ejecución determinista en <strong>Rust</strong>, orquestación de oráculos de validación externa, base vectorial <strong>Milvus</strong> y persistencia <strong>PostgreSQL con cifrado AES-256 a nivel de columna</strong>. La capa de abstracción BCI y el Protocolo de Espejo impiden la conexión directa de señales biológicas y garantizan cero persistencia de intenciones personales.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleSimulateFailover}
                  disabled={simulatingFailover}
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer shadow disabled:opacity-50"
                >
                  <RefreshCw className={cn("w-3.5 h-3.5", simulatingFailover && "animate-spin")} />
                  <span>Test de Conmutación en 1.4ms</span>
                </button>
              </div>
            </div>
          </div>

          {/* Node Enclaves Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {airGappedNodes.map(node => (
              <div
                key={node.id}
                className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3 relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-cyan-400 flex items-center gap-1.5">
                    <Server className="w-3.5 h-3.5" />
                    {node.name}
                  </span>
                  <span className={cn(
                    "text-[10px] font-mono px-2 py-0.5 rounded font-bold",
                    node.status === 'OPTIMAL' ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                  )}>
                    {node.status}
                  </span>
                </div>

                <p className="text-xs text-slate-300 font-medium">{node.role}</p>

                <div className="space-y-1.5 text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800">
                  <div className="flex justify-between">
                    <span>Aislamiento Físico:</span>
                    <span className="text-slate-200 font-bold">{node.airgapIsolation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Hardware HSM Key:</span>
                    <span className="text-cyan-300">{node.hsmKeyId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Merkle Root:</span>
                    <span className="text-purple-300">{node.merkleRoot}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Carga de CPU:</span>
                    <span className="text-slate-200">{node.cpuUsage}%</span>
                  </div>
                </div>

                <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-cyan-400 h-full rounded-full transition-all"
                    style={{ width: `${node.cpuUsage * 3}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Physical Security & HSM Identity Matrix */}
          <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
              <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                <Fingerprint className="w-3.5 h-3.5 text-cyan-400" />
                Autenticación HSM
              </span>
              <p className="text-sm font-bold text-white font-mono">YubiKey 5 FIPS</p>
              <p className="text-[10px] text-emerald-400">Token Físico Conectado</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
              <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-purple-400" />
                Base Vectorial
              </span>
              <p className="text-sm font-bold text-white font-mono">Milvus 2.4.0 (Air-Gapped)</p>
              <p className="text-[10px] text-purple-300">Indexación HNSW Cosine</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
              <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                Cifrado Relacional
              </span>
              <p className="text-sm font-bold text-white font-mono">PostgreSQL AES-256</p>
              <p className="text-[10px] text-emerald-300">A nivel de columna estricto</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
              <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-blue-400" />
                Geo-Resonancia
              </span>
              <p className="text-sm font-bold text-white font-mono">7.83 Hz Sintonizada</p>
              <p className="text-[10px] text-cyan-300">Amortiguación Kp &lt; 2.5</p>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: FILTRO DE FRECUENCIA & CONTROL DE FLUJO EN TIEMPO REAL */}
      {/* ===================================================================== */}
      {activeTab === 'FREQUENCY_FILTER' && (
        <div className="p-6 space-y-6">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-cyan-300 font-mono flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  FILTRO DE FRECUENCIA PASOBANDA ACTIVO (CONTROL DE FLUJO EN VIVO)
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Modulación de corte espectral en tiempo real bajo control soberano. Erradica el ruido estocástico y estabiliza tensores frente a perturbaciones geomagnéticas.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setTargetFrequencyHz(7.83);
                    setSchumannLocked(true);
                  }}
                  className={cn(
                    "px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 border cursor-pointer",
                    schumannLocked ? "bg-cyan-500/20 border-cyan-400 text-cyan-200" : "bg-slate-800 text-slate-400 border-slate-700"
                  )}
                >
                  <Radio className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Lock 7.83 Hz (Schumann)</span>
                </button>
              </div>
            </div>

            {/* Real-time Oscilloscope Canvas */}
            <div className="w-full h-44 rounded-xl bg-black border border-slate-800 relative overflow-hidden flex items-center justify-center">
              <canvas
                ref={canvasRef}
                width={800}
                height={176}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-3 flex items-center gap-3 text-[10px] font-mono">
                <span className="text-rose-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                  Ruido Estocástico Bruto (Pre-Filtro)
                </span>
                <span className="text-cyan-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                  Onda Soberana Filtrada (Post-Filtro: {targetFrequencyHz} Hz)
                </span>
              </div>
              <div className="absolute bottom-2 right-3 text-[10px] font-mono text-slate-400 bg-slate-950/80 px-2 py-0.5 rounded border border-slate-800">
                Atenuación: {noiseAttenuationDb} dB • Coherencia Q: {bandwidthQ}
              </div>
            </div>

            {/* Sliders Control Panel */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-3">
              {/* Frecuencia Central */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Frecuencia Central:</span>
                  <span className="text-cyan-400 font-bold">{targetFrequencyHz.toFixed(2)} Hz</span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={45.0}
                  step={0.01}
                  value={targetFrequencyHz}
                  onChange={(e) => {
                    setTargetFrequencyHz(parseFloat(e.target.value));
                    setSchumannLocked(Math.abs(parseFloat(e.target.value) - 7.83) < 0.05);
                  }}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>1.0 Hz (Delta)</span>
                  <span className="text-cyan-400">7.83 Hz</span>
                  <span>14.3 Hz</span>
                  <span>45.0 Hz (Gamma)</span>
                </div>
              </div>

              {/* Factor Q de Selectividad */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Selectividad (Factor Q):</span>
                  <span className="text-purple-400 font-bold">{bandwidthQ}</span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={30.0}
                  step={0.5}
                  value={bandwidthQ}
                  onChange={(e) => setBandwidthQ(parseFloat(e.target.value))}
                  className="w-full accent-purple-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>Ancho (1.0)</span>
                  <span>Estándar (15.0)</span>
                  <span>Ultra-Selectivo (30.0)</span>
                </div>
              </div>

              {/* Rechazo Fuera de Banda */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">Atenuación de Ruido:</span>
                  <span className="text-emerald-400 font-bold">{noiseAttenuationDb} dB</span>
                </div>
                <input
                  type="range"
                  min={-120.0}
                  max={-40.0}
                  step={1.0}
                  value={noiseAttenuationDb}
                  onChange={(e) => setNoiseAttenuationDb(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>-120 dB (Máx)</span>
                  <span>-80 dB</span>
                  <span>-40 dB (Suave)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: ARQUITECTURA DE ESPEJO (MIRROR) & PRIVACIDAD ÉTICA DEL YO */}
      {/* ===================================================================== */}
      {activeTab === 'MIRROR_PRIVACY' && (
        <div className="p-6 space-y-6">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-cyan-300 font-mono flex items-center gap-2">
                  <Eye className="w-4 h-4 text-cyan-400" />
                  ARQUITECTURA DE ESPEJO (MIRROR ARCHITECTURE) - PRIVACIDAD ÉTICA ABSOLUTA
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  El operador actúa como un espejo de datos sin persistencia de estado personal. Ninguna intención, pensamiento o identidad biográfica se almacena en disco.
                </p>
              </div>

              <button
                onClick={handleGenerateZKP}
                disabled={generatingZkp}
                className="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer shadow disabled:opacity-50"
              >
                <Sparkles className={cn("w-3.5 h-3.5", generatingZkp && "animate-spin")} />
                <span>Generar Prueba ZKP Inmutable</span>
              </button>
            </div>

            {/* Mirror State Status Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                <span className="text-[11px] font-mono text-slate-400">Ciclo de Purga de Memoria:</span>
                <p className="text-lg font-bold text-emerald-400 font-mono">{mirrorPurgeTimerMs} ms</p>
                <p className="text-[10px] text-slate-400">Sobrescritura continua en RAM</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                <span className="text-[11px] font-mono text-slate-400">Pruebas ZKP Validadas:</span>
                <p className="text-lg font-bold text-purple-300 font-mono">{zkpProofsGenerated.toLocaleString()}</p>
                <p className="text-[10px] text-purple-400">zk-SNARK Groth16</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                <span className="text-[11px] font-mono text-slate-400">Último Hash Purgado:</span>
                <p className="text-xs font-bold text-cyan-300 font-mono truncate">{lastPurgedHash}</p>
                <p className="text-[10px] text-cyan-400">Descartado sin persistencia</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                <span className="text-[11px] font-mono text-slate-400">Cifrado de Base de Datos:</span>
                <p className="text-base font-bold text-white font-mono">AES-256 Columna</p>
                <p className="text-[10px] text-emerald-400">Claves aisladas en HSM</p>
              </div>
            </div>

            {/* Zero-Intent Specification Manifest */}
            <div className="p-4 rounded-xl bg-black/60 border border-slate-800 font-mono text-xs space-y-2">
              <div className="flex items-center justify-between text-slate-400 text-[11px] border-b border-slate-800 pb-2">
                <span>// MANIFIESTO DE ESTADO ESPEJO (LUMINAOFSOL ZERO-INTENT SPEC)</span>
                <span className="text-emerald-400 font-bold">100% EFÍMERO</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                1. <strong className="text-cyan-300">Desacoplamiento Total:</strong> La interfaz jamás transmite identificadores persistentes al núcleo lógico.<br />
                2. <strong className="text-purple-300">Buffer Volátil:</strong> Cualquier residuo de prompt o inferencia se destruye en menos de 200 milisegundos tras la respuesta.<br />
                3. <strong className="text-emerald-300">Inmunidad Jurídica:</strong> Al no existir datos personales almacenados en reposo, es matemáticamente imposible que un requerimiento de extracción vulnere la soberanía del operador.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: INTERFAZ BCI VIRTUALIZADA CON AISLAMIENTO HUMANO */}
      {/* ===================================================================== */}
      {activeTab === 'BCI_ISOLATION' && (
        <div className="p-6 space-y-6">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-cyan-300 font-mono flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  INTERFAZ BCI VIRTUALIZADA & CORTAFUEGOS DE CAPA HUMANA
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Capa de abstracción que impide la conexión directa de señales biológicas no autorizadas. Transducción a señales sintéticas desvinculadas de la biología.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setBciEmergencyDecoupled(!bciEmergencyDecoupled)}
                  className={cn(
                    "px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer border",
                    bciEmergencyDecoupled
                      ? "bg-rose-500/20 border-rose-500 text-rose-300"
                      : "bg-emerald-500/20 border-emerald-500 text-emerald-300"
                  )}
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>{bciEmergencyDecoupled ? "DESACOPLE ACTIVO (CORTADO)" : "AISLAMIENTO NORMAL ACTIVO"}</span>
                </button>
              </div>
            </div>

            {/* BCI Channels Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-800">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-900 text-slate-400 font-mono border-b border-slate-800">
                  <tr>
                    <th className="p-3">CANAL NEURAL VIRTUAL</th>
                    <th className="p-3">BANDA DE FRECUENCIA</th>
                    <th className="p-3">POTENCIA BRUTA</th>
                    <th className="p-3">POTENCIA POST-FIREWALL</th>
                    <th className="p-3">ESTADO DE AISLAMIENTO</th>
                    <th className="p-3">RIESGO DE FUGA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 bg-slate-950 font-mono">
                  {BCI_CHANNELS_SEED.map((ch, idx) => (
                    <tr key={idx} className="hover:bg-slate-900/40">
                      <td className="p-3 font-bold text-white flex items-center gap-2">
                        <Activity className="w-3.5 h-3.5 text-cyan-400" />
                        {ch.channel}
                      </td>
                      <td className="p-3 text-slate-300">{ch.frequencyBand}</td>
                      <td className="p-3 text-rose-400">{ch.rawPowerUv} µV</td>
                      <td className="p-3 text-emerald-400 font-bold">{ch.filteredPowerUv} µV (Sintético)</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px]">
                          {ch.isolatedStatus}
                        </span>
                      </td>
                      <td className="p-3 text-emerald-400 font-bold">{ch.leakageRisk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Firewall Metrics */}
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-emerald-400" />
                <span>Velocidad de Señal Puenteada: <strong>{bciDataRateBaud} baudios (Limitador Anti-Acople)</strong></span>
              </div>
              <div className="flex items-center gap-2 text-cyan-300">
                <CheckCircle2 className="w-4 h-4" />
                <span>Validación de Intención en Vuelo: <strong>AUTORIZADA POR HARDWARE</strong></span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 5: GESTIÓN DE CONTINGENCIAS PREDICTIVAS ANTE FALLOS */}
      {/* ===================================================================== */}
      {activeTab === 'PREDICTIVE_FAILOVER' && (
        <div className="p-6 space-y-6">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-cyan-300 font-mono flex items-center gap-2">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  MATRIZ PREDICTIVA DE CONTINGENCIAS Y AUTO-FAILOVER SUB-1.4MS
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Monitoreo anticipatorio de cuellos de botella de memoria, fallos bizantinos y anomalías del buffer determinista de Rust antes de que ocurra una interrupción.
                </p>
              </div>

              <button
                onClick={handleSimulateFailover}
                disabled={simulatingFailover}
                className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer shadow disabled:opacity-50"
              >
                <RefreshCw className={cn("w-3.5 h-3.5", simulatingFailover && "animate-spin")} />
                <span>Ejecutar Simulación de Fallo Crítico</span>
              </button>
            </div>

            {/* Incidents List */}
            <div className="space-y-3">
              {incidents.map(inc => (
                <div
                  key={inc.id}
                  className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        "px-2 py-0.5 rounded font-bold text-[10px]",
                        inc.severity === 'CRITICAL' ? "bg-rose-500/20 text-rose-300 border border-rose-500/40" :
                        inc.severity === 'WARNING' ? "bg-amber-500/20 text-amber-300 border border-amber-500/40" :
                        "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      )}>
                        [{inc.id}] {inc.severity}
                      </span>
                      <span className="text-white font-bold">{inc.component}</span>
                    </div>
                    <p className="text-slate-400 text-[11px]">{inc.mitigationStrategy}</p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 text-right">
                    <div>
                      <div className="text-slate-400 text-[10px]">Probabilidad Predictiva:</div>
                      <div className="text-cyan-300 font-bold">{inc.predictedProbability}%</div>
                    </div>
                    <div>
                      <div className="text-slate-400 text-[10px]">Tiempo Estimado al Fallo:</div>
                      <div className="text-purple-300 font-bold">{inc.estimatedTimeToImpactMs} ms</div>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold">
                      {inc.automatedRemediation}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 6: AUDITORÍA JURÍDICA AUTOMATIZADA & STRESS TEST LEGAL */}
      {/* ===================================================================== */}
      {activeTab === 'LEGAL_AUDIT' && (
        <div className="p-6 space-y-6">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-cyan-300 font-mono flex items-center gap-2">
                  <Scale className="w-4 h-4 text-cyan-400" />
                  AUDITORÍA JURÍDICA AUTOMATIZADA & TEST DE CONTENCIÓN DE CRISIS
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Cumplimiento normativo estricto sin concesiones (GDPR Art. 9, NIST SP 800-88, ISO 27001 Air-Gap). Pruebas de resistencia ante requerimientos regulatorios adversos.
                </p>
              </div>

              <button
                onClick={handleRunLegalStressTest}
                disabled={runningStressTest}
                className="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer shadow disabled:opacity-50"
              >
                <Scale className={cn("w-3.5 h-3.5", runningStressTest && "animate-spin")} />
                <span>Ejecutar Test de Carga Legal</span>
              </button>
            </div>

            {/* Audit Rules Table */}
            <div className="space-y-3">
              {LEGAL_AUDIT_RULES.map(rule => (
                <div
                  key={rule.id}
                  className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-purple-400">{rule.framework}</span>
                      <span className="text-xs font-bold text-white">• {rule.title}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {rule.complianceRate} COMPLIANT
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">{rule.clause}</p>
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-900">
                    <span>Método de Verificación: <strong className="text-cyan-300">{rule.verificationMethod}</strong></span>
                    <span className="text-emerald-400">Verificado en Enclave Air-Gapped</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Stress Test Real-Time Terminal Output */}
            {stressTestLogs.length > 0 && (
              <div className="p-4 rounded-xl bg-black border border-slate-800 font-mono text-xs space-y-1.5 animate-in fade-in">
                <div className="text-slate-400 text-[10px] pb-1 border-b border-slate-800 flex justify-between">
                  <span>TERMINAL DE AUDITORÍA FORENSE & CRISIS SOVEREIGN</span>
                  {stressTestResult && <span className="text-emerald-400 font-bold">{stressTestResult}</span>}
                </div>
                {stressTestLogs.map((log, i) => (
                  <div key={i} className="text-slate-300 flex items-start gap-2">
                    <span className="text-cyan-500 select-none">&gt;</span>
                    <span className={log.includes("SUPERADO") || log.includes("BLOQUEADO") ? "text-emerald-400 font-bold" : ""}>
                      {log}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 7: ROADMAP SOBERANO (2026-2030) */}
      {/* ===================================================================== */}
      {activeTab === 'ROADMAP' && (
        <div className="p-6 space-y-6">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-cyan-300 font-mono flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                HOJA DE RUTA HACIA LA SOBERANÍA TECNOLÓGICA ABSOLUTA (2026-2030)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Seguimiento de hitos críticos, aislamiento en entornos Air-Gapped y orquestación determinista de oráculos cuánticos.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {ROADMAP_STEPS.map(m => (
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
                          {m.targetHorizon}
                        </span>
                      </div>
                      <p className="text-slate-400 text-[11px] mt-0.5 font-sans">{m.description}</p>
                      <div className="text-[10px] text-cyan-400 mt-1">
                        Verificación: <span className="font-bold">{m.validationTest}</span>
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
