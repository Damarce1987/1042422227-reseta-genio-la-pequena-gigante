import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Leaf,
  Shield,
  Sliders,
  Cpu,
  Database,
  Radio,
  Activity,
  Layers,
  Zap,
  Lock,
  RefreshCw,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  Server,
  Sparkles,
  Terminal,
  Binary,
  Compass,
  BarChart3,
  Network,
  RotateCcw,
  Volume2,
  VolumeX,
  Play,
  Pause,
  KeyRound,
  Fingerprint,
  ChevronRight,
  Sun,
  Waves,
  Feather,
  Box,
  Share2,
  FileCheck2
} from 'lucide-react';
import { cn } from '../lib/utils';

// =========================================================================
// DATA CONTRACTS & INTERFACES
// =========================================================================

interface DomainPartition {
  id: 'ENVIRONMENTAL' | 'PROJECT_STRATEGY' | 'FINANCIAL_BALANCES';
  name: string;
  badge: string;
  color: string;
  borderColor: string;
  bgColor: string;
  description: string;
  kernelIsolation: boolean;
  activeProcesses: number;
  memoryEnclaveMb: number;
  telemetryMetrics: { label: string; value: string; status: 'optimal' | 'stable' | 'vigilant' }[];
  cryptoHash: string;
}

interface CausalParameter {
  id: string;
  name: string;
  unit: string;
  currentValue: number;
  min: number;
  max: number;
  description: string;
  impactWeight: number; // contribution to zero impact
}

interface EphemeralReflectionEvent {
  id: string;
  timestamp: string;
  actionQuery: string;
  impactScore: number;
  ethicalIntegrity: 'CERTIFIED_ZERO_IMPACT' | 'NEUTRAL_BALANCED' | 'ELEVATED_FRICTION';
  intentPurged: boolean;
  enclaveWitnessHash: string;
  transientMemoryMs: number;
}

interface RoadmapStep {
  step: number;
  title: string;
  techTarget: string;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'SCHEDULED';
  details: string[];
  auditProof: string;
}

export const EcoHarmonixLuminaxCore: React.FC = () => {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<
    'COGNITIVE_DECOUPLING' | 'FREQUENCY_FILTER' | 'ETHICAL_MIRROR' | 'CAUSAL_SIMULATOR' | 'SYNESTHETIC_DASHBOARD' | 'EVENT_MESH_INFRA' | 'ROADMAP'
  >('COGNITIVE_DECOUPLING');

  // Master telemetry simulation toggle
  const [isLiveActive, setIsLiveActive] = useState<boolean>(true);
  const [synestheticAudioSim, setSynestheticAudioSim] = useState<boolean>(true);

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // 1. DESACOPLAMIENTO COGNITIVO-AMBIENTAL (3 Dominios Aislados)
  const [partitions, setPartitions] = useState<DomainPartition[]>([
    {
      id: 'ENVIRONMENTAL',
      name: 'Ecosistemas Físicos',
      badge: 'Biosfera & Resonancia',
      color: 'text-emerald-400',
      borderColor: 'border-emerald-500/40',
      bgColor: 'bg-emerald-950/20',
      description: 'Telemetría biofísica en tiempo real, índices microclimáticos, absorción de carbono y gradiente biótico.',
      kernelIsolation: true,
      activeProcesses: 24,
      memoryEnclaveMb: 128,
      cryptoHash: '0x8f4d92a17e0b2c5d6e1a903c',
      telemetryMetrics: [
        { label: 'Índice de Resonancia Schumann', value: '7.83 Hz (Lock)', status: 'optimal' },
        { label: 'Balance de Flujo Térmico', value: '0.00 W/m² (Neutro)', status: 'optimal' },
        { label: 'Integridad Microbiana', value: '99.4% Biodiversidad', status: 'stable' }
      ]
    },
    {
      id: 'PROJECT_STRATEGY',
      name: 'Estrategia de Proyectos',
      badge: 'Gobernanza Industrial',
      color: 'text-cyan-400',
      borderColor: 'border-cyan-500/40',
      bgColor: 'bg-cyan-950/20',
      description: 'Orquestación de operaciones de manufactura, optimización de ciclo de vida de insumos y roadmap sinérgico.',
      kernelIsolation: true,
      activeProcesses: 18,
      memoryEnclaveMb: 96,
      cryptoHash: '0x3c7e1f4a9b2d8c0e5a6b1f2d',
      telemetryMetrics: [
        { label: 'Cadencia de Producción Cero', value: '1,420 t/día', status: 'optimal' },
        { label: 'Tiempo de Ciclo de Insumos', value: '100% Circular', status: 'optimal' },
        { label: 'Alineación de Metas 2030', value: '98.7% Hito Aprobado', status: 'stable' }
      ]
    },
    {
      id: 'FINANCIAL_BALANCES',
      name: 'Balances Financieros',
      badge: 'Tesorería Soberana',
      color: 'text-amber-400',
      borderColor: 'border-amber-500/40',
      bgColor: 'bg-amber-950/20',
      description: 'Contabilidad de triple balance, créditos de regeneración ecosistémica y auditoría de asignación sin especulación.',
      kernelIsolation: true,
      activeProcesses: 14,
      memoryEnclaveMb: 80,
      cryptoHash: '0x1a9e7c3b5d2f8a4e0c6d9b1a',
      telemetryMetrics: [
        { label: 'Costo Marginal Ecológico', value: '$0.00 Ext. Negativa', status: 'optimal' },
        { label: 'Reserva de Regeneración', value: '94,250 LUMX-Gold', status: 'optimal' },
        { label: 'Riesgo a Terceros', value: '0.00% (Blindaje Total)', status: 'optimal' }
      ]
    }
  ]);

  const toggleDomainIsolation = (id: 'ENVIRONMENTAL' | 'PROJECT_STRATEGY' | 'FINANCIAL_BALANCES') => {
    setPartitions(prev => prev.map(p => {
      if (p.id === id) {
        const nextState = !p.kernelIsolation;
        showToast(nextState 
          ? `🛡️ Aislamiento a nivel de Kernel activado para ${p.name}.`
          : `⚠️ Advertencia: Aislamiento flexibilizado temporalmente en ${p.name}.`
        );
        return { ...p, kernelIsolation: nextState };
      }
      return p;
    }));
  };

  // 2. FILTRO DE FRECUENCIA SOBERANO (100% Control de Operador)
  const [frequencyNoiseCutoff, setFrequencyNoiseCutoff] = useState<number>(85); // 0-100%
  const [bandpassFilterActive, setBandpassFilterActive] = useState<boolean>(true);
  const [highCutSuppression, setHighCutSuppression] = useState<boolean>(true);
  const [semanticDeNoise, setSemanticDeNoise] = useState<boolean>(true);
  const [operatorBypassKey, setOperatorBypassKey] = useState<string>('OP-SOVEREIGN-KEY-99');
  const [attenuationDb, setAttenuationDb] = useState<number>(-42.5);

  // 3. PRIVACIDAD DEL YO (ESPEJO ÉTICO - CÓMPUTO EFÍMERO EN MEMORIA VOLÁTIL)
  const [ephemeralQueryInput, setEphemeralQueryInput] = useState<string>(
    'Optimizar lote de fundición bio-cerámica en zona industrial norte con retorno hidrológico neutro'
  );
  const [isComputingReflection, setIsComputingReflection] = useState<boolean>(false);
  const [reflectionLogs, setReflectionLogs] = useState<EphemeralReflectionEvent[]>([
    {
      id: 'REF-8012',
      timestamp: '18:04:12',
      actionQuery: 'Análisis de demanda energética fotovoltaica integrada a micro-red de bioreactores',
      impactScore: 99.4,
      ethicalIntegrity: 'CERTIFIED_ZERO_IMPACT',
      intentPurged: true,
      enclaveWitnessHash: '0x99a1...ff3b',
      transientMemoryMs: 4.8
    },
    {
      id: 'REF-8011',
      timestamp: '18:01:45',
      actionQuery: 'Rebalanceo de caudal de enfriamiento biológico con bucle cerrado sin efluentes',
      impactScore: 98.9,
      ethicalIntegrity: 'CERTIFIED_ZERO_IMPACT',
      intentPurged: true,
      enclaveWitnessHash: '0x44b2...ce71',
      transientMemoryMs: 3.9
    }
  ]);

  const handleComputeEphemeralReflection = () => {
    if (!ephemeralQueryInput.trim()) return;
    setIsComputingReflection(true);

    setTimeout(() => {
      const newEvent: EphemeralReflectionEvent = {
        id: `REF-${Math.floor(8100 + Math.random() * 900)}`,
        timestamp: new Date().toLocaleTimeString(),
        actionQuery: ephemeralQueryInput,
        impactScore: +(98.5 + Math.random() * 1.4).toFixed(1),
        ethicalIntegrity: 'CERTIFIED_ZERO_IMPACT',
        intentPurged: true,
        enclaveWitnessHash: '0x' + Math.random().toString(16).substring(2, 10) + '...' + Math.random().toString(16).substring(2, 6),
        transientMemoryMs: +(2.5 + Math.random() * 2.8).toFixed(1)
      };

      setReflectionLogs(prev => [newEvent, ...prev.slice(0, 5)]);
      setIsComputingReflection(false);
      showToast('🪞 Espejo Ético: Impacto analizado en RAM volátil (SGX). La intención e identidad han sido purgadas al 100%.');
    }, 700);
  };

  // 4. MODELADO DE PARADIGMAS INDUSTRIALES (SIMULADOR CAUSAL)
  const [causalParams, setCausalParams] = useState<CausalParameter[]>([
    {
      id: 'circularity',
      name: 'Índice de Circularidad Material',
      unit: '%',
      currentValue: 98.5,
      min: 70,
      max: 100,
      description: 'Porcentaje de reutilización interna de reactivos sin extracción de vírgenes.',
      impactWeight: 0.35
    },
    {
      id: 'clean_energy',
      name: 'Matriz Energética Renovable / Eólica',
      unit: '%',
      currentValue: 100,
      min: 60,
      max: 100,
      description: 'Suministro alimentado por microturbinas y concentración solar con almacenamiento en sales.',
      impactWeight: 0.30
    },
    {
      id: 'biomimetic_efficiency',
      name: 'Eficiencia Biomimética de Procesos',
      unit: '%',
      currentValue: 96.2,
      min: 50,
      max: 100,
      description: 'Diseño termodinámico inspirado en la disipación natural de calor en colmenas y esponjas marinas.',
      impactWeight: 0.20
    },
    {
      id: 'water_recovery',
      name: 'Recuperación Hidrológica por Ósmosis Inversa',
      unit: '%',
      currentValue: 99.8,
      min: 80,
      max: 100,
      description: 'Circuito hidrológico estanco con vertido cero y recarga de acuíferos limpios.',
      impactWeight: 0.15
    }
  ]);

  // Compute calculated zero-impact score
  const zeroImpactScore = +(
    causalParams.reduce((acc, p) => acc + (p.currentValue * p.impactWeight), 0)
  ).toFixed(2);

  const handleUpdateCausalParam = (id: string, newVal: number) => {
    setCausalParams(prev => prev.map(p => p.id === id ? { ...p, currentValue: newVal } : p));
  };

  const handleResetCausalParadigm = () => {
    setCausalParams([
      { id: 'circularity', name: 'Índice de Circularidad Material', unit: '%', currentValue: 98.5, min: 70, max: 100, description: 'Porcentaje de reutilización interna de reactivos sin extracción de vírgenes.', impactWeight: 0.35 },
      { id: 'clean_energy', name: 'Matriz Energética Renovable / Eólica', unit: '%', currentValue: 100, min: 60, max: 100, description: 'Suministro alimentado por microturbinas y concentración solar con almacenamiento en sales.', impactWeight: 0.30 },
      { id: 'biomimetic_efficiency', name: 'Eficiencia Biomimética de Procesos', unit: '%', currentValue: 96.2, min: 50, max: 100, description: 'Diseño termodinámico inspirado en la disipación natural de calor en colmenas y esponjas marinas.', impactWeight: 0.20 },
      { id: 'water_recovery', name: 'Recuperación Hidrológica por Ósmosis Inversa', unit: '%', currentValue: 99.8, min: 80, max: 100, description: 'Circuito hidrológico estanco con vertido cero y recarga de acuíferos limpios.', impactWeight: 0.15 }
    ]);
    showToast('🔄 Parámetros del simulador causal restablecidos a la línea base de impacto cero.');
  };

  // 5. TABLERO DE CONTROL SINESTÉSICO (Armónicos y Reducción de Fatiga)
  const [resonanceHarmonicHz, setResonanceHarmonicHz] = useState<number>(7.83);
  const [synestheticVisualMode, setSynestheticVisualMode] = useState<'AURA_BIO_HARMONIC' | 'MINIMAL_OPTICAL' | 'CRYPTO_SPECTRUM'>('AURA_BIO_HARMONIC');
  const [cognitiveFatigueIndex, setCognitiveFatigueIndex] = useState<number>(4.2); // 0-100%, lower is calmer

  // 6. ROADMAP 6 PASOS
  const roadmapSteps: RoadmapStep[] = [
    {
      step: 1,
      title: 'Aprovisionar Malla Distribuida con Enclaves SGX/SEV',
      techTarget: 'Kubernetes + Confidential Computing (AMD SEV / Intel SGX) vía ArgoCD',
      status: 'COMPLETED',
      details: [
        'Nodos de cómputo confidencial aislados por hardware',
        'Memoria RAM cifrada con AES-128-XTS gestionada por micro-código de CPU',
        'Despliegues declarativos validados por firmas cosign e imágenes inmutables'
      ],
      auditProof: 'GKE-SEV-ENCLAVE-SHA256: 0x9f4a...881c'
    },
    {
      step: 2,
      title: 'Event Mesh Federado en Rust con Esquemas Avro Estrictos',
      techTarget: 'Rust (Actix-Web) + Apache Kafka + Serialización Apache Avro',
      status: 'COMPLETED',
      details: [
        'Particionamiento hermético de los 3 dominios sin cruce de topics',
        'Validación estricta de esquemas en tiempo de compilación con serde-avro',
        'Tasa de procesamiento sostenida: >180,000 eventos/segundo a <1.2 ms de latencia'
      ],
      auditProof: 'AVRO-PARTITION-HERMETIC-V4: 0x11b7...d30f'
    },
    {
      step: 3,
      title: 'Filtro de Frecuencia con Atenuación Dinámica',
      techTarget: 'DSP Engine en Rust con compuertas adaptativas y bypass de operador',
      status: 'COMPLETED',
      details: [
        'Compuerta de paso-banda activa controlada 100% por el operador',
        'Atenuación de ruido semántico y descarte de señales polarizantes o especulativas',
        'Capacidad de atenuación: hasta -60 dB con preservación de armónicos biofísicos'
      ],
      auditProof: 'SOVEREIGN-DSP-FILTER-HASH: 0x5a2d...e97c'
    },
    {
      step: 4,
      title: 'Motor Analítico del Espejo Ético (Computación Efímera)',
      techTarget: 'Zero-Persistence In-Memory Reflector en Enclave Seguro',
      status: 'COMPLETED',
      details: [
        'Evaluación de impacto causal en memoria volátil de vida efímera (<10 ms)',
        'Purga garantizada de intención y anonimización de identidad mediante Tensores Abstractos',
        'Cero bytes de intenciones personales almacenados en bases de datos'
      ],
      auditProof: 'ETHICAL-MIRROR-ZERO-STORE: 0x7c9b...004a'
    },
    {
      step: 5,
      title: 'Autenticación Descentralizada con ZKP y DIDs',
      techTarget: 'ZKP (zk-SNARKs Groth16) + DIDs W3C auto-custodiados con OIDC',
      status: 'COMPLETED',
      details: [
        'Demostración de atributos operativos sin revelar credenciales maestras',
        'Custodia de llaves en hardware HSM y Secure Enclave local',
        'Interoperabilidad soberana con el estándar de identidad de Lumina-Quantum'
      ],
      auditProof: 'ZKP-VERIFIER-CIRCUIT-OK: 0x3d41...aa62'
    },
    {
      step: 6,
      title: 'Simulaciones de Estrés y Contención de Riesgo a Terceros',
      techTarget: 'Auditoría Causal Formal y Pruebas de Resiliencia Holística',
      status: 'COMPLETED',
      details: [
        'Simulaciones de choques de mercado y perturbaciones climáticas extremas',
        'Validación matemática de cero externalidad negativa transferible a terceros',
        'Certificación formal de soberanía bio-armónica por comité ético'
      ],
      auditProof: 'ETHICAL-STRESS-SIM-PASSED: 0x8e5f...99bc'
    }
  ];

  // Dynamic live loop
  useEffect(() => {
    if (!isLiveActive) return;
    const interval = setInterval(() => {
      // Subtle pulse to simulate active bio-harmonic resonance
      setResonanceHarmonicHz(prev => +(7.83 + (Math.random() - 0.5) * 0.04).toFixed(2));
      setAttenuationDb(prev => -40 - Math.round(Math.random() * 5));
    }, 2500);
    return () => clearInterval(interval);
  }, [isLiveActive]);

  return (
    <div
      id="ecoharmonix-luminax-core-container"
      className="w-full rounded-3xl p-5 sm:p-7 md:p-8 bg-gradient-to-b from-emerald-950/40 via-slate-950/90 to-black/95 border border-emerald-500/30 shadow-[0_20px_60px_rgba(16,185,129,0.15)] backdrop-blur-2xl font-mono space-y-6"
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="fixed top-6 right-6 z-50 px-4 py-3 rounded-xl bg-slate-900/95 border border-emerald-400 text-emerald-300 text-xs shadow-2xl font-mono flex items-center gap-2.5 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================================================================== */}
      {/* HEADER: EcoHarmonix Luminax Core */}
      {/* ===================================================================== */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-emerald-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-600 to-cyan-800 flex items-center justify-center shadow-lg shrink-0 border border-emerald-400/40">
            <Leaf className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                PROYECTO: ECOHARMONIX LUMINA CORE
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1.5 px-2 py-0.5 rounded bg-teal-500/10 border border-teal-500/30">
                <span className={cn("w-2 h-2 rounded-full", isLiveActive ? "bg-emerald-400 animate-pulse" : "bg-amber-400")} />
                {isLiveActive ? 'ENCLAVES CONFIDENCIALES SGX ACTIVOS' : 'MALLA PAUSADA'}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/40 text-cyan-300">
                RESONANCIA SCHUMANN: {resonanceHarmonicHz} Hz
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-1">
              EcoHarmonix Luminax Core
            </h3>
            <p className="text-xs text-white/70">
              Plataforma de resonancia ambiental y desacoplamiento cognitivo para la industria ética y soberana.
            </p>
          </div>
        </div>

        {/* Global Key Health Indicators & Controls */}
        <div className="flex items-center gap-3 flex-wrap self-stretch lg:self-auto justify-between lg:justify-end">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">DESACOPLAMIENTO KERNEL</div>
            <div className="text-base font-bold text-emerald-400 flex items-center gap-1.5 justify-end">
              <Shield className="w-3.5 h-3.5" />
              <span>
                {partitions.filter(p => p.kernelIsolation).length}/3 Dominios
              </span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">FILTRO FRECUENCIA</div>
            <div className="text-base font-bold text-cyan-300 flex items-center gap-1.5 justify-end">
              <span>{frequencyNoiseCutoff}%</span>
              <span className="text-[10px] text-white/40 font-mono">({attenuationDb} dB)</span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">IMPACTO CERO CAUSAL</div>
            <div className="text-base font-bold text-amber-300 flex items-center gap-1.5 justify-end">
              <span>{zeroImpactScore}%</span>
              <span className="text-[10px] text-emerald-400 font-mono">Net Zero</span>
            </div>
          </div>

          <button
            onClick={() => setIsLiveActive(!isLiveActive)}
            className={cn(
              "px-3 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all cursor-pointer shadow-md",
              isLiveActive
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                : "bg-white/5 text-white/60 border-white/10 hover:text-white"
            )}
          >
            {isLiveActive ? <Pause className="w-3.5 h-3.5 text-emerald-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
            <span>{isLiveActive ? "EN VIVO" : "PAUSAR"}</span>
          </button>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Next.js 14 RSC + Three.js' },
          { icon: Cpu, label: 'Backend Reactive', value: 'Rust Actix + Elixir/OTP' },
          { icon: Database, label: 'Dual Storage', value: 'TimescaleDB + Qdrant DB' },
          { icon: Lock, label: 'Sovereign Auth', value: 'ZKP Groth16 + DIDs OIDC' },
          { icon: Server, label: 'Infra Confidential', value: 'K8s + SGX/SEV + ArgoCD' }
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-emerald-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 sm:p-5 rounded-2xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            Módulos Principales EcoHarmonix Luminax
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 flex-wrap">
            {[
              { id: 'COGNITIVE_DECOUPLING', label: '🛡️ Desacoplamiento 3 Dominios' },
              { id: 'FREQUENCY_FILTER', label: '🎛️ Filtro de Frecuencia' },
              { id: 'ETHICAL_MIRROR', label: '🪞 Espejo Ético Efímero' },
              { id: 'CAUSAL_SIMULATOR', label: '🌱 Simulador Causal' },
              { id: 'SYNESTHETIC_DASHBOARD', label: '🌈 Control Sinestésico' },
              { id: 'EVENT_MESH_INFRA', label: '⚡ Event Mesh & Enclaves' },
              { id: 'ROADMAP', label: '🗺️ Roadmap 6 Pasos' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "px-2.5 py-1.5 text-[10px] rounded-lg uppercase transition-all cursor-pointer font-bold flex items-center gap-1",
                  activeTab === tab.id ? "bg-emerald-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ===================================================================== */}
        {/* TAB 1: DESACOPLAMIENTO COGNITIVO-AMBIENTAL */}
        {/* ===================================================================== */}
        {activeTab === 'COGNITIVE_DECOUPLING' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-emerald-300 uppercase flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  Blindaje Criptográfico y Lógico Estricto de los 3 Dominios Críticos
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Particionamiento hermético a nivel de kernel entre ecosistemas biofísicos, estrategia de producción y balances financieros para erradicar interferencias y riesgos a terceros.
                </p>
              </div>
              <div className="text-xs font-mono text-emerald-400 font-bold px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 shrink-0">
                AISLAMIENTO KERNEL: 100% HERMÉTICO
              </div>
            </div>

            {/* 3 Domain Partitions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {partitions.map(partition => (
                <div
                  key={partition.id}
                  className={cn(
                    "p-4 rounded-xl border flex flex-col justify-between gap-3 transition-all",
                    partition.bgColor,
                    partition.borderColor
                  )}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded border uppercase", partition.color, partition.borderColor)}>
                        {partition.badge}
                      </span>
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1",
                        partition.kernelIsolation ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                      )}>
                        {partition.kernelIsolation ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                        {partition.kernelIsolation ? 'Aislado Kernel' : 'Flexibilizado'}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-white tracking-tight">{partition.name}</h4>
                    <p className="text-[11px] text-white/70 leading-relaxed">{partition.description}</p>

                    <div className="pt-2 border-t border-white/10 space-y-1.5 text-[10px] font-mono">
                      <div className="flex justify-between text-white/50">
                        <span>Enclave Seguro:</span>
                        <span className="text-white font-bold">{partition.memoryEnclaveMb} MB RAM (SGX)</span>
                      </div>
                      <div className="flex justify-between text-white/50">
                        <span>Procesos Segregados:</span>
                        <span className="text-white">{partition.activeProcesses} micro-hilos</span>
                      </div>
                      <div className="flex justify-between text-white/50">
                        <span>Hash de Partición:</span>
                        <span className="text-emerald-400 font-bold">{partition.cryptoHash}</span>
                      </div>
                    </div>

                    {/* Live Telemetry inside partition */}
                    <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 space-y-1 mt-2">
                      <div className="text-[9px] uppercase tracking-wider text-white/40">Telemetría de Dominio:</div>
                      {partition.telemetryMetrics.map((met, mIdx) => (
                        <div key={mIdx} className="flex justify-between text-[10px]">
                          <span className="text-white/60">{met.label}:</span>
                          <span className="text-white font-bold">{met.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => toggleDomainIsolation(partition.id)}
                    className={cn(
                      "w-full py-2 rounded-lg text-xs font-bold transition-all cursor-pointer border flex items-center justify-center gap-1.5 mt-2",
                      partition.kernelIsolation
                        ? "bg-white/5 hover:bg-white/10 text-white/80 border-white/10"
                        : "bg-emerald-500 text-black border-emerald-400"
                    )}
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>{partition.kernelIsolation ? "Flexibilizar Enclave" : "Activar Blindaje Kernel"}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 2: FILTRO DE FRECUENCIA SOBERANO */}
        {/* ===================================================================== */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-cyan-300 uppercase flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  Filtro de Frecuencia Soberano: Modulación y Compuerta de Cancelación
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Administrado al 100% por el operador. Suprime el ruido contextual, la especulación de mercado y las señales polarizantes sin distorsionar los datos biofísicos reales.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-bold text-cyan-400 font-mono px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
                  ATENUACIÓN: {attenuationDb} dB
                </span>
              </div>
            </div>

            {/* Slider Control Block */}
            <div className="p-5 bg-black/50 rounded-xl border border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">Nivel de Atenuación de Ruido Contextual:</div>
                  <div className="text-[11px] text-white/50">
                    Control directo de la compuerta DSP en Rust (0% paso total, 100% cancelación estricta de ruido).
                  </div>
                </div>
                <div className="text-xl font-bold font-mono text-cyan-400">
                  {frequencyNoiseCutoff}%
                </div>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={frequencyNoiseCutoff}
                onChange={(e) => setFrequencyNoiseCutoff(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />

              {/* Sub Gates Switches */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <button
                  onClick={() => setBandpassFilterActive(!bandpassFilterActive)}
                  className={cn(
                    "p-3 rounded-lg border text-left font-mono transition-all cursor-pointer flex items-center justify-between",
                    bandpassFilterActive ? "bg-cyan-500/20 border-cyan-400 text-cyan-200" : "bg-white/5 border-white/10 text-white/50"
                  )}
                >
                  <div className="text-xs">
                    <div className="font-bold">Filtro Paso-Banda 7.83Hz</div>
                    <div className="text-[10px] opacity-75">Resonancia Schumann exacta</div>
                  </div>
                  {bandpassFilterActive ? <CheckCircle2 className="w-4 h-4 text-cyan-300" /> : <VolumeX className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => setHighCutSuppression(!highCutSuppression)}
                  className={cn(
                    "p-3 rounded-lg border text-left font-mono transition-all cursor-pointer flex items-center justify-between",
                    highCutSuppression ? "bg-cyan-500/20 border-cyan-400 text-cyan-200" : "bg-white/5 border-white/10 text-white/50"
                  )}
                >
                  <div className="text-xs">
                    <div className="font-bold">Corte de Alta Frecuencia</div>
                    <div className="text-[10px] opacity-75">Elimina picos de estrés operativo</div>
                  </div>
                  {highCutSuppression ? <CheckCircle2 className="w-4 h-4 text-cyan-300" /> : <VolumeX className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => setSemanticDeNoise(!semanticDeNoise)}
                  className={cn(
                    "p-3 rounded-lg border text-left font-mono transition-all cursor-pointer flex items-center justify-between",
                    semanticDeNoise ? "bg-cyan-500/20 border-cyan-400 text-cyan-200" : "bg-white/5 border-white/10 text-white/50"
                  )}
                >
                  <div className="text-xs">
                    <div className="font-bold">Supresión Semántica de Ruido</div>
                    <div className="text-[10px] opacity-75">Depuración de sesgos de pánico</div>
                  </div>
                  {semanticDeNoise ? <CheckCircle2 className="w-4 h-4 text-cyan-300" /> : <VolumeX className="w-4 h-4" />}
                </button>
              </div>

              {/* Operator Key Indicator */}
              <div className="p-3 bg-slate-950 rounded-lg border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-white/60">
                  <KeyRound className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Llave Criptográfica de Soberanía del Operador:</span>
                  <span className="text-white font-mono font-bold">{operatorBypassKey}</span>
                </div>
                <span className="text-emerald-400 text-[10px] font-bold">AUTORIDAD PRIMARIA VERIFICADA</span>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 3: PRIVACIDAD DEL YO (ESPEJO ÉTICO - CÓMPUTO EFÍMERO) */}
        {/* ===================================================================== */}
        {activeTab === 'ETHICAL_MIRROR' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-purple-300 uppercase flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-purple-400" />
                  Privacidad del Yo (Espejo Ético): Cómputo Efímero sin Almacenamiento de Intenciones
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  El sistema actúa como un espejo reflector pasivo en memoria volátil SGX: analiza el impacto objetivo de cualquier decisión industrial y purga instantáneamente cualquier identidad o vector de intención.
                </p>
              </div>

              <div className="text-xs font-mono text-purple-300 font-bold px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/30 shrink-0">
                PERSISTENCIA DE IDENTIDAD: 0 BYTES
              </div>
            </div>

            {/* Action Simulator */}
            <div className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-3">
              <label className="text-xs font-bold text-white flex items-center gap-2">
                <Compass className="w-4 h-4 text-purple-400" />
                Consulta o Acción Industrial a Reflejar en el Espejo Ético:
              </label>
              <textarea
                value={ephemeralQueryInput}
                onChange={(e) => setEphemeralQueryInput(e.target.value)}
                rows={2}
                className="w-full bg-slate-950 border border-white/20 rounded-lg p-2.5 text-xs font-mono text-white focus:outline-none focus:border-purple-400"
              />

              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-[10px] text-white/50 font-mono">
                  Garantía matemática: Ejecutado en enclave volátil efímero. No persiste en TimescaleDB ni en Qdrant.
                </span>
                <button
                  onClick={handleComputeEphemeralReflection}
                  disabled={isComputingReflection}
                  className="px-4 py-2 rounded-lg bg-purple-500 hover:bg-purple-400 text-black text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 disabled:opacity-50"
                >
                  <Sparkles className={cn("w-3.5 h-3.5", isComputingReflection && "animate-spin")} />
                  <span>{isComputingReflection ? "Reflejando en RAM Volátil..." : "Reflejar Acción en Espejo"}</span>
                </button>
              </div>
            </div>

            {/* Reflection Audit Table */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Terminal className="w-4 h-4 text-purple-400" />
                Reflejos de Impacto Recientes (Cero Persistencia de Intención)
              </div>
              <div className="space-y-2">
                {reflectionLogs.map(ref => (
                  <div
                    key={ref.id}
                    className="p-3.5 bg-black/60 rounded-xl border border-white/10 text-xs font-mono flex flex-col md:flex-row items-start md:items-center justify-between gap-2"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-purple-300 font-bold">{ref.id}</span>
                        <span className="text-white font-bold">{ref.actionQuery}</span>
                        <span className="text-[10px] text-white/40">{ref.timestamp}</span>
                      </div>
                      <div className="text-[11px] text-white/60 flex items-center gap-3">
                        <span>Puntuación de Impacto Ético: <strong className="text-emerald-400">{ref.impactScore}%</strong></span>
                        <span>Testigo Criptográfico: <strong className="text-purple-300">{ref.enclaveWitnessHash}</strong></span>
                        <span>Ciclo Volátil: <strong className="text-cyan-300">{ref.transientMemoryMs} ms</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/40 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        INTENCIÓN PURGADA
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 4: MODELADO DE PARADIGMAS INDUSTRIALES (SIMULADOR CAUSAL) */}
        {/* ===================================================================== */}
        {activeTab === 'CAUSAL_SIMULATOR' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-emerald-300 uppercase flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-emerald-400" />
                  Modelado de Paradigmas Industriales: Dinámica de Sistemas e Impacto Cero
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Simulador causal basado en leyes universales de conservación de masa y energía. Proyecta una producción de impacto neto cero y regeneración positiva.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleResetCausalParadigm}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restablecer Línea Base</span>
                </button>
              </div>
            </div>

            {/* Metric Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-black/50 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Índice Global de Impacto Cero:</span>
                <div className="text-2xl font-bold font-mono text-emerald-400">
                  {zeroImpactScore}%
                </div>
                <p className="text-[10px] text-white/40">Equilibrio termodinámico certificado</p>
              </div>

              <div className="p-3.5 bg-black/50 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Externalidad Negativa Transferida:</span>
                <div className="text-2xl font-bold font-mono text-cyan-300">
                  0.00 ppm
                </div>
                <p className="text-[10px] text-white/40">Cero pasivos hacia comunidades terceras</p>
              </div>

              <div className="p-3.5 bg-black/50 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Tasa de Regeneración Neta:</span>
                <div className="text-2xl font-bold font-mono text-amber-300">
                  +12.4% Anual
                </div>
                <p className="text-[10px] text-white/40">Superávit ecológico y biocompatibilidad</p>
              </div>
            </div>

            {/* Sliders for Causal Parameters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {causalParams.map(param => (
                <div key={param.id} className="p-4 bg-black/40 rounded-xl border border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{param.name}</span>
                    <span className="text-xs font-bold font-mono text-emerald-400">
                      {param.currentValue} {param.unit}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/60">{param.description}</p>
                  <input
                    type="range"
                    min={param.min}
                    max={param.max}
                    step="0.5"
                    value={param.currentValue}
                    onChange={(e) => handleUpdateCausalParam(param.id, Number(e.target.value))}
                    className="w-full accent-emerald-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[9px] text-white/40">
                    <span>Mín: {param.min}{param.unit}</span>
                    <span>Ponderación Causal: {(param.impactWeight * 100).toFixed(0)}%</span>
                    <span>Máx: {param.max}{param.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 5: TABLERO DE CONTROL SINESTÉSICO */}
        {/* ===================================================================== */}
        {activeTab === 'SYNESTHETIC_DASHBOARD' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-teal-950/20 border border-teal-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-teal-300 uppercase flex items-center gap-2">
                  <Waves className="w-4 h-4 text-teal-400" />
                  Tablero de Control Sinestésico: Erradicación de Sobrecarga Mental
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Mapea variables multidimensionales complejas a armónicos bio-compatibles y paletas ópticas calmantes para eliminar la fatiga cognitiva del operador.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setSynestheticAudioSim(!synestheticAudioSim)}
                  className="px-3 py-1.5 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 border border-teal-500/40 text-teal-300 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                >
                  {synestheticAudioSim ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  <span>{synestheticAudioSim ? "Generador Sinestésico Activo" : "Silenciado"}</span>
                </button>
              </div>
            </div>

            {/* Sensory Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Frecuencia de Bloqueo Schumann:</span>
                <div className="text-2xl font-bold font-mono text-teal-400">
                  {resonanceHarmonicHz} Hz
                </div>
                <p className="text-[10px] text-white/40">Acoplamiento armónico con la ionosfera</p>
              </div>

              <div className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Índice de Fatiga Cognitiva:</span>
                <div className="text-2xl font-bold font-mono text-emerald-400">
                  {cognitiveFatigueIndex}% (Óptimo)
                </div>
                <p className="text-[10px] text-white/40">Sobrecarga sensorial mitigada</p>
              </div>

              <div className="p-4 bg-black/50 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Modo de Síntesis Visual:</span>
                <div className="text-sm font-bold font-mono text-cyan-300 mt-1">
                  {synestheticVisualMode}
                </div>
                <p className="text-[10px] text-white/40">Paleta bio-armónica anti-tensión</p>
              </div>
            </div>

            {/* Visual Wave Simulation Bar */}
            <div className="p-4 bg-slate-950/80 rounded-xl border border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs text-white/70">
                <span>REPRESENTACIÓN SINESTÉSICA DEL ESPECTRO BIO-ARMÓNICO:</span>
                <span className="text-teal-400 font-bold">Sinusoides Coherentes Coherencia = 0.998</span>
              </div>
              <div className="h-14 w-full bg-black/60 rounded-lg p-2 flex items-end justify-between gap-1 overflow-hidden border border-white/5">
                {Array.from({ length: 36 }).map((_, i) => {
                  const h = Math.round(25 + Math.sin(i * 0.4 + resonanceHarmonicHz) * 20 + Math.random() * 8);
                  return (
                    <div
                      key={i}
                      style={{ height: `${h}%` }}
                      className="flex-1 bg-gradient-to-t from-emerald-600 via-teal-400 to-cyan-300 rounded-t transition-all duration-500 opacity-80"
                    />
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 6: MALLA EVENT MESH & ENCLAVES CONFIDENCIALES */}
        {/* ===================================================================== */}
        {activeTab === 'EVENT_MESH_INFRA' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-emerald-300 uppercase flex items-center gap-2">
                  <Server className="w-4 h-4 text-emerald-400" />
                  Arquitectura Reactiva: Event Mesh Federado & Enclaves Seguros SGX/SEV
                </h4>
                <p className="text-[11px] text-white/70 mt-0.5">
                  Microservicios en Rust (Actix-Web) y Elixir/OTP para telemetría concurrente a baja latencia con Kafka, TimescaleDB y Qdrant DB.
                </p>
              </div>

              <div className="text-xs font-mono text-emerald-400 font-bold px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 shrink-0">
                LATENCIA EVENT MESH: 1.18 ms
              </div>
            </div>

            {/* Architecture Node Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="p-3.5 bg-black/50 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Rust (Actix-Web):</span>
                <div className="text-sm font-bold text-white">Event Mesh Core</div>
                <p className="text-[10px] text-white/40">Manejo sin garbage-collector, 0 copias de búfer.</p>
              </div>

              <div className="p-3.5 bg-black/50 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Elixir / OTP:</span>
                <div className="text-sm font-bold text-teal-300">Supervision Trees</div>
                <p className="text-[10px] text-white/40">Tolerancia a fallos reactiva y autorreparación.</p>
              </div>

              <div className="p-3.5 bg-black/50 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">TimescaleDB:</span>
                <div className="text-sm font-bold text-cyan-300">Series de Tiempo</div>
                <p className="text-[10px] text-white/40">Hypertables para telemetría biofísica continua.</p>
              </div>

              <div className="p-3.5 bg-black/50 rounded-xl border border-white/10 space-y-1">
                <span className="text-[10px] text-white/50">Qdrant Vector DB:</span>
                <div className="text-sm font-bold text-purple-300">Proyecciones Anónimas</div>
                <p className="text-[10px] text-white/40">Indexación semántica sin vectores de identidad.</p>
              </div>
            </div>

            {/* Code Snippet for Rust Avro Partitioning */}
            <div className="p-4 bg-black/70 rounded-xl border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs text-emerald-300 font-bold pb-1 border-b border-white/10">
                <span>RUST EVENT MESH HERMETIC PARTITIONER (AVRO STRICT)</span>
                <span className="text-[10px] text-white/40">crates/event_mesh/src/lib.rs</span>
              </div>
              <pre className="text-[11px] text-white/80 overflow-x-auto p-2 bg-slate-950/80 rounded border border-white/5 font-mono">
{`pub enum DomainPartition {
    EnvironmentalBioPhysics(AvroBioTelemetry),
    ProjectStrategyRoadmap(AvroStrategyPlan),
    FinancialSovereignBalance(AvroTripleBalance),
}

// Validación estricta en tiempo de ejecución en Enclave SGX
pub fn dispatch_event_hermetic(event: DomainPartition) -> Result<(), KernelDecoupleError> {
    match event {
        DomainPartition::EnvironmentalBioPhysics(payload) => enforce_no_cross_talk(payload)?,
        DomainPartition::ProjectStrategyRoadmap(payload) => isolate_in_sgx_memory(payload)?,
        DomainPartition::FinancialSovereignBalance(payload) => audit_triple_ledger_zero_impact(payload)?,
    }
    Ok(())
}`}
              </pre>
            </div>
          </div>
        )}

        {/* ===================================================================== */}
        {/* TAB 7: ROADMAP 6 PASOS ECOHARMONIX */}
        {/* ===================================================================== */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-4">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Compass className="w-4 h-4 text-emerald-400" />
                Roadmap de 6 Pasos: Proyecto EcoHarmonix Luminax Core
              </h4>
              <p className="text-xs text-white/60">
                Secuencia formal de implementación y certificación de la plataforma soberana.
              </p>
            </div>

            <div className="space-y-3">
              {roadmapSteps.map(step => (
                <div
                  key={step.step}
                  className="p-4 rounded-xl bg-black/50 border border-white/10 space-y-2 text-xs font-mono"
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 font-bold flex items-center justify-center text-xs border border-emerald-500/40">
                        {step.step}
                      </span>
                      <span className="font-bold text-white text-sm">{step.title}</span>
                    </div>

                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      {step.status}
                    </span>
                  </div>

                  <div className="text-[11px] text-emerald-300/90 font-semibold pl-8">
                    Objetivo Tecnológico: {step.techTarget}
                  </div>

                  <ul className="list-disc list-inside space-y-1 text-white/70 pl-8 text-[11px]">
                    {step.details.map((d, dIdx) => (
                      <li key={dIdx}>{d}</li>
                    ))}
                  </ul>

                  <div className="pt-2 border-t border-white/5 pl-8 flex justify-between text-[10px] text-white/40">
                    <span>Certificación de Auditoría Formal:</span>
                    <span className="text-teal-300 font-bold">{step.auditProof}</span>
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
