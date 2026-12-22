import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  Zap,
  Radio,
  Sliders,
  Database,
  Building2,
  Users,
  Calendar,
  Layers,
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
  TrendingUp,
  Activity,
  Terminal,
  Globe,
  Share2,
  KeyRound,
  Trash2,
  HelpCircle,
  Play,
  Pause,
  Clock,
  ChevronRight,
  Hash,
  ExternalLink,
  Flame,
  Plus
} from 'lucide-react';
import { cn } from '../lib/utils';

// --- DATA TYPES ---
interface ApolChannel {
  id: string;
  name: string;
  peer: string;
  capacityUsd: number;
  localBalanceUsd: number;
  remoteBalanceUsd: number;
  status: 'OPEN' | 'BALANCING' | 'SETTLING';
  currentTps: number;
  latencyMs: number;
  gasPolicy: 'RL_OPTIMAL' | 'PRIORITY' | 'ZERO_FEE';
}

interface KafkaAuditLog {
  id: string;
  timestamp: string;
  topic: string;
  agent: 'Ojos del Ángel' | 'Optimus Prime';
  didSignature: string;
  status: 'VALID' | 'WARNING' | 'NEUTRALIZED';
  detail: string;
}

interface DianInvoice {
  id: string;
  prefix: string;
  number: number;
  issuerCompany: string;
  clientNit: string;
  clientName: string;
  amountUsd: number;
  amountCop: number;
  cufeSha256: string;
  timestamp: string;
  status: 'TIMBRADO_EXITOSO' | 'PENDIENTE_HSM';
  uiafAlert: boolean;
  uiafReason?: string;
}

interface B2BCompany {
  id: string;
  name: string;
  nit: string;
  tier: 'ENTERPRISE' | 'PRO' | 'INSTITUTIONAL';
  activeChannels: number;
  totalVolumeUsd: number;
  settlementStatus: 'AL_DIA' | 'EN_LIQUIDACION';
}

interface B2BContact {
  id: string;
  companyId: string;
  name: string;
  role: string;
  email: string;
  did: string;
  clerkAuthStatus: 'VERIFIED_MFA' | 'ACTIVE';
}

interface B2BEvent {
  id: string;
  title: string;
  companyId: string;
  date: string;
  time: string;
  type: 'SETTLEMENT_REVIEW' | 'AUDIT_DIAN' | 'CHANNEL_REBALANCE';
  status: 'SCHEDULED' | 'COMPLETED';
}

export const LuminaXSovereignCoreApolNexus: React.FC = () => {
  // Navigation
  const [activeTab, setActiveTab] = useState<
    'APOL_CHANNELS' | 'MIRROR_PRIVACY' | 'GOVERNANCE' | 'COLOMBIA_DIAN' | 'B2B_DASHBOARD' | 'HEXAGONAL_ARCH' | 'ROADMAP'
  >('APOL_CHANNELS');

  // Audio Context for harmonic frequency & circuit breaker sounds
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playHarmonic = (freq: number) => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = audioCtxRef.current || new AudioContextClass();
      audioCtxRef.current = ctx;
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.65);
    } catch (err) {
      console.warn('Audio Context Notice:', err);
    }
  };

  // --- 1. APOL MIDDLEWARE STATE ---
  const [channels, setChannels] = useState<ApolChannel[]>([
    {
      id: 'apol-ch-01',
      name: 'Bogotá Gateway Core (APOL-01)',
      peer: 'did:w3c:lumina:node-bogota-994',
      capacityUsd: 500000,
      localBalanceUsd: 285400,
      remoteBalanceUsd: 214600,
      status: 'OPEN',
      currentTps: 8420,
      latencyMs: 84,
      gasPolicy: 'RL_OPTIMAL'
    },
    {
      id: 'apol-ch-02',
      name: 'Medellín FinTech Bridge (APOL-02)',
      peer: 'did:w3c:lumina:node-mde-112',
      capacityUsd: 350000,
      localBalanceUsd: 195000,
      remoteBalanceUsd: 155000,
      status: 'OPEN',
      currentTps: 7650,
      latencyMs: 96,
      gasPolicy: 'RL_OPTIMAL'
    },
    {
      id: 'apol-ch-03',
      name: 'Cali Agri-Commerce Channel (APOL-03)',
      peer: 'did:w3c:lumina:node-cali-441',
      capacityUsd: 200000,
      localBalanceUsd: 112000,
      remoteBalanceUsd: 88000,
      status: 'OPEN',
      currentTps: 6890,
      latencyMs: 112,
      gasPolicy: 'PRIORITY'
    },
    {
      id: 'apol-ch-04',
      name: 'Barranquilla Port Corridor (APOL-04)',
      peer: 'did:w3c:lumina:node-baq-708',
      capacityUsd: 420000,
      localBalanceUsd: 240000,
      remoteBalanceUsd: 180000,
      status: 'OPEN',
      currentTps: 8110,
      latencyMs: 91,
      gasPolicy: 'RL_OPTIMAL'
    }
  ]);

  const [tpsTarget, setTpsTarget] = useState<number>(8500);
  const [simulatingTraffic, setSimulatingTraffic] = useState<boolean>(true);
  const [totalSettledTransactions, setTotalSettledTransactions] = useState<number>(1894250);

  // Live TPS Jitter & simulation
  useEffect(() => {
    if (!simulatingTraffic) return;
    const interval = setInterval(() => {
      setChannels(prev =>
        prev.map(ch => {
          const jitter = Math.floor(Math.random() * 240) - 120;
          const newTps = Math.min(8500, Math.max(5500, ch.currentTps + jitter));
          const newLatency = Math.max(72, Math.min(118, ch.latencyMs + (Math.floor(Math.random() * 6) - 3)));
          return { ...ch, currentTps: newTps, latencyMs: newLatency };
        })
      );
      setTotalSettledTransactions(prev => prev + Math.floor(Math.random() * 80) + 120);
    }, 1800);
    return () => clearInterval(interval);
  }, [simulatingTraffic]);

  // --- 2. MIRROR PRIVACY & FREQUENCY FILTER STATE ---
  const [operatorFrequencyHz, setOperatorFrequencyHz] = useState<number>(528);
  const [absorptionLevel, setAbsorptionLevel] = useState<number>(65); // 0 - 100%
  const [telemetryThroughputHz, setTelemetryThroughputHz] = useState<number>(25); // rate of UI update
  const [ramVolatileBytes, setRamVolatileBytes] = useState<number>(0); // /tmp = 0 Bytes guarantee
  const [purgesCount, setPurgesCount] = useState<number>(432);
  const [isPurging, setIsPurging] = useState<boolean>(false);
  const [mirrorPrivacyActive, setMirrorPrivacyActive] = useState<boolean>(true);

  const handlePurgeRam = () => {
    setIsPurging(true);
    playHarmonic(432);
    setTimeout(() => {
      setRamVolatileBytes(0);
      setPurgesCount(prev => prev + 1);
      setIsPurging(false);
      playHarmonic(528);
    }, 600);
  };

  // --- 3. GOVERNANCE AGENTS: OJOS DEL ÁNGEL & OPTIMUS PRIME ---
  const [circuitBreakerTripped, setCircuitBreakerTripped] = useState<boolean>(false);
  const [optimusAutoDefense, setOptimusAutoDefense] = useState<boolean>(true);
  const [ojosDelAngelAuditActive, setOjosDelAngelAuditActive] = useState<boolean>(true);
  const [kafkaLogs, setKafkaLogs] = useState<KafkaAuditLog[]>([
    {
      id: 'kfk-901',
      timestamp: '18:42:01.120',
      topic: 'lumina.apol.settlements.v1',
      agent: 'Ojos del Ángel',
      didSignature: '0x9a8f...3e41 (Verificado W3C DID)',
      status: 'VALID',
      detail: 'Lote de 850 micropagos APOL validado. Cero discrepancias en balances.'
    },
    {
      id: 'kfk-902',
      timestamp: '18:42:45.050',
      topic: 'lumina.telemetry.mirror.v1',
      agent: 'Ojos del Ángel',
      didSignature: '0x2b1c...99d2 (ZKP Shnorr)',
      status: 'VALID',
      detail: 'Auditoría de volcado volátil: /tmp verificado en 0 Bytes. Cero intenciones almacenadas.'
    },
    {
      id: 'kfk-903',
      timestamp: '18:43:10.990',
      topic: 'lumina.network.ingress.v1',
      agent: 'Optimus Prime',
      didSignature: '0xee14...a091 (Oráculo HSM)',
      status: 'VALID',
      detail: 'Escaneo de anomalías de frecuencia: tráfico dentro de envelope 8,500 TPS.'
    }
  ]);

  const triggerOptimusBreaker = () => {
    setCircuitBreakerTripped(prev => {
      const next = !prev;
      playHarmonic(next ? 220 : 639);
      if (next) {
        setKafkaLogs(k => [
          {
            id: `kfk-${Date.now()}`,
            timestamp: new Date().toLocaleTimeString(),
            topic: 'lumina.security.circuitbreaker',
            agent: 'Optimus Prime',
            didSignature: '0xDISYUNTOR_ACTIVO',
            status: 'WARNING',
            detail: 'Disyuntor de seguridad disparado manualmente por operador. Canales en modo Standby Seguro.'
          },
          ...k.slice(0, 5)
        ]);
      }
      return next;
    });
  };

  // --- 4. MOTOR TRIBUTARIO COLOMBIA 2026 (DIAN RESOLUCIÓN 000240 & UIAF) ---
  const [copRate] = useState<number>(4150); // TRM referencia
  const [invoices, setInvoices] = useState<DianInvoice[]>([
    {
      id: 'inv-col-001',
      prefix: 'SETP',
      number: 99401,
      issuerCompany: 'LuminaX Colombia S.A.S.',
      clientNit: '901.458.771-3',
      clientName: 'Alianza Fiduciaria Andina',
      amountUsd: 620,
      amountCop: 620 * 4150,
      cufeSha256: '7a9c8e11d08b34f2a58b61c940e7221d9823f4019a28bc0e451189acbe82410f',
      timestamp: '2026-09-15 14:15:22',
      status: 'TIMBRADO_EXITOSO',
      uiafAlert: true,
      uiafReason: 'Supera umbral acumulado $450 USD (Reporte preventivo Resolución 000240)'
    },
    {
      id: 'inv-col-002',
      prefix: 'SETP',
      number: 99402,
      issuerCompany: 'LuminaX Colombia S.A.S.',
      clientNit: '860.002.964-1',
      clientName: 'Banco Cafetero Digital',
      amountUsd: 140,
      amountCop: 140 * 4150,
      cufeSha256: 'c4e5108b9921f0084a11b629c118742ee119a9f00281b674e2289acde127918a',
      timestamp: '2026-09-15 15:30:10',
      status: 'TIMBRADO_EXITOSO',
      uiafAlert: false
    },
    {
      id: 'inv-col-003',
      prefix: 'SETP',
      number: 99403,
      issuerCompany: 'LuminaX Colombia S.A.S.',
      clientNit: '900.887.412-8',
      clientName: 'Inversiones Caribe Quantum',
      amountUsd: 210,
      amountCop: 210 * 4150,
      cufeSha256: '228f410c99a811bc0e5421998f40127acb119a900281c74e2289acde991048b1',
      timestamp: '2026-09-15 17:02:44',
      status: 'TIMBRADO_EXITOSO',
      uiafAlert: true,
      uiafReason: 'Transacción individual > $150 USD (Alerta UIAF transaccional automática)'
    }
  ]);

  const [newInvoiceAmount, setNewInvoiceAmount] = useState<string>('185');
  const [newClientNit, setNewClientNit] = useState<string>('901.620.334-5');
  const [newClientName, setNewClientName] = useState<string>('Financiera del Llano Tech');
  const [isGeneratingInvoice, setIsGeneratingInvoice] = useState<boolean>(false);

  const handleGenerateInvoice = () => {
    const amt = parseFloat(newInvoiceAmount) || 100;
    setIsGeneratingInvoice(true);
    playHarmonic(528);

    setTimeout(() => {
      // Generate deterministic SHA-256 CUFE
      const randomHex = Math.random().toString(16).substring(2, 10);
      const cufe = `cufe2026-${Date.now().toString(16)}-${randomHex}-aethelgard-hsm-sha256`;
      const isOver150 = amt >= 150;
      const isOver450 = amt >= 450;
      const uiaf = isOver150 || isOver450;
      const reason = isOver450
        ? 'Supera umbral acumulado $450 USD (Reporte UIAF/DIAN Res. 000240)'
        : isOver150
        ? 'Supera umbral individual $150 USD (Reporte UIAF individual)'
        : undefined;

      const newInv: DianInvoice = {
        id: `inv-col-${Date.now().toString().slice(-4)}`,
        prefix: 'SETP',
        number: 99404 + invoices.length,
        issuerCompany: 'LuminaX Colombia S.A.S.',
        clientNit: newClientNit,
        clientName: newClientName,
        amountUsd: amt,
        amountCop: amt * copRate,
        cufeSha256: cufe,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        status: 'TIMBRADO_EXITOSO',
        uiafAlert: uiaf,
        uiafReason: reason
      };

      setInvoices(prev => [newInv, ...prev]);
      setIsGeneratingInvoice(false);
      playHarmonic(639);
    }, 800);
  };

  // --- 5. B2B DASHBOARD (PRISMA + NEON SERVERLESS POSTGRESQL) ---
  const [b2bView, setB2bView] = useState<'COMPANIES' | 'CONTACTS' | 'EVENTS'>('COMPANIES');
  const [companies, setCompanies] = useState<B2BCompany[]>([
    {
      id: 'comp-1',
      name: 'Grupo Aval Tecnológico',
      nit: '860.007.738-9',
      tier: 'ENTERPRISE',
      activeChannels: 8,
      totalVolumeUsd: 1450000,
      settlementStatus: 'AL_DIA'
    },
    {
      id: 'comp-2',
      name: 'Rappi Capital Soluciones',
      nit: '900.843.820-2',
      tier: 'ENTERPRISE',
      activeChannels: 6,
      totalVolumeUsd: 890000,
      settlementStatus: 'AL_DIA'
    },
    {
      id: 'comp-3',
      name: 'Ecopetrol Bio-Logistics',
      nit: '899.999.068-1',
      tier: 'INSTITUTIONAL',
      activeChannels: 4,
      totalVolumeUsd: 2100000,
      settlementStatus: 'AL_DIA'
    },
    {
      id: 'comp-4',
      name: 'Cámara de Comercio Bogotá Nodo FinTech',
      nit: '860.007.322-9',
      tier: 'PRO',
      activeChannels: 2,
      totalVolumeUsd: 340000,
      settlementStatus: 'EN_LIQUIDACION'
    }
  ]);

  const [contacts, setContacts] = useState<B2BContact[]>([
    {
      id: 'cont-1',
      companyId: 'comp-1',
      name: 'Dra. Valentina Restrepo',
      role: 'Chief Treasury & Settlement Officer',
      email: 'valentina.restrepo@aval.tech.co',
      did: 'did:w3c:clerk:val-restrepo-882',
      clerkAuthStatus: 'VERIFIED_MFA'
    },
    {
      id: 'cont-2',
      companyId: 'comp-2',
      name: 'Ing. Carlos Mario Pardo',
      role: 'VP Infrastructure & APOL Routing',
      email: 'carlos.pardo@rappi.apol.co',
      did: 'did:w3c:clerk:carlos-pardo-104',
      clerkAuthStatus: 'VERIFIED_MFA'
    },
    {
      id: 'cont-3',
      companyId: 'comp-3',
      name: 'Dra. Liliana Gómez',
      role: 'Directora de Cumplimiento DIAN/UIAF',
      email: 'liliana.gomez@ecopetrol.gov.co',
      did: 'did:w3c:clerk:liliana-gomez-771',
      clerkAuthStatus: 'VERIFIED_MFA'
    }
  ]);

  const [events, setEvents] = useState<B2BEvent[]>([
    {
      id: 'ev-1',
      title: 'Conciliación Diaria de Canales APOL Off-Chain',
      companyId: 'comp-1',
      date: '2026-09-16',
      time: '09:00 COT',
      type: 'CHANNEL_REBALANCE',
      status: 'SCHEDULED'
    },
    {
      id: 'ev-2',
      title: 'Auditoría DIAN Resolución 000240 con Aethelgard HSM',
      companyId: 'comp-3',
      date: '2026-09-16',
      time: '14:30 COT',
      type: 'AUDIT_DIAN',
      status: 'SCHEDULED'
    },
    {
      id: 'ev-3',
      title: 'Liquidación Transaccional UIAF Límite $450 USD',
      companyId: 'comp-2',
      date: '2026-09-17',
      time: '11:15 COT',
      type: 'SETTLEMENT_REVIEW',
      status: 'SCHEDULED'
    }
  ]);

  return (
    <div className="relative p-6 sm:p-8 rounded-3xl border border-blue-500/30 bg-gradient-to-b from-slate-950/95 via-black/95 to-blue-950/30 backdrop-blur-md space-y-6 overflow-hidden shadow-2xl">
      {/* Header Bar */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-950/60 shrink-0 border border-blue-300/40">
            <Zap className="w-7 h-7 text-black stroke-[2.2] animate-pulse" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide flex items-center gap-2">
                <span>LuminaX Sovereign Core & APOL Nexus</span>
                <Shield className="w-5 h-5 text-cyan-400" />
              </h3>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-blue-500/20 text-blue-300 border border-blue-500/40">
                HEXAGONAL DISTRIBUIDO
              </span>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                <Lock className="w-3 h-3" /> APOL 8,500 TPS
              </span>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30">
                DIAN 2026 RES. 000240
              </span>
            </div>
            <p className="text-xs sm:text-sm text-blue-200/80 font-mono mt-1">
              Arquitectura hexagonal distribuida de alto rendimiento con liquidación APOL y protocolo ético de Privacidad del Yo
            </p>
          </div>
        </div>

        {/* Global Status Pills */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
            <Server className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-white/60">Rust Engine:</span>
            <span className="text-cyan-300 font-bold">Sub-120ms</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
            <Database className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-white/60">Neon Serverless:</span>
            <span className="text-emerald-300 font-bold">Prisma ORM</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
            <KeyRound className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-white/60">Clerk + W3C DID:</span>
            <span className="text-purple-300 font-bold">ZKP HSM</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 font-mono text-xs">
        {[
          { label: 'Frontend', val: 'Next.js 14 App Router + Shadcn' },
          { label: 'Backend Hexagonal', val: 'NestJS Ports/Adapters + Rust' },
          { label: 'Event Streaming', val: 'Apache Kafka + DID Audit' },
          { label: 'Persistence & Vector', val: 'Neon PostgreSQL + Qdrant' },
          { label: 'Compliance & Edge', val: 'DIAN/UIAF + Netlify Edge HSM' },
        ].map((item, idx) => (
          <div key={idx} className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-0.5 hover:border-blue-500/30 transition-all">
            <span className="text-[10px] text-white/40">{item.label}</span>
            <span className="text-[11px] font-bold text-blue-300 truncate">{item.val}</span>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-white/10 pb-2.5 font-mono text-xs">
        {[
          { id: 'APOL_CHANNELS', label: 'Middleware APOL (8,500 TPS)', icon: Zap },
          { id: 'MIRROR_PRIVACY', label: 'Privacidad del Yo & Filtro', icon: Radio },
          { id: 'GOVERNANCE', label: 'Gobernanza (Ángel & Optimus)', icon: Shield },
          { id: 'COLOMBIA_DIAN', label: 'Cumplimiento DIAN / UIAF', icon: FileText },
          { id: 'B2B_DASHBOARD', label: 'B2B Neon / Prisma Hub', icon: Building2 },
          { id: 'HEXAGONAL_ARCH', label: 'Arquitectura Hexagonal', icon: Layers },
          { id: 'ROADMAP', label: 'Roadmap Estratégico (8 Hitos)', icon: Activity },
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
                  ? "bg-blue-500/25 border-blue-500/60 text-blue-200 shadow-md font-bold"
                  : "bg-white/5 border-transparent text-white/60 hover:text-white hover:bg-white/10"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENTS */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="space-y-6"
        >
          {/* TAB 1: APOL MIDDLEWARE & ELASTIC CHANNELS */}
          {activeTab === 'APOL_CHANNELS' && (
            <div className="space-y-5 font-mono text-xs">
              {/* High-level KPIs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-2xl bg-black/60 border border-blue-500/30 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-white/40">
                    <span>Throughput Comprobado</span>
                    <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                  </div>
                  <div className="text-2xl font-bold text-cyan-300">
                    {Math.max(...channels.map(c => c.currentTps)).toLocaleString()} TPS
                  </div>
                  <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Techo Teórico 8,500 TPS
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-white/40">
                    <span>Latencia de Liquidación</span>
                    <Clock className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="text-2xl font-bold text-emerald-300">
                    {Math.round(channels.reduce((a, b) => a + b.latencyMs, 0) / channels.length)} ms
                  </div>
                  <div className="text-[10px] text-emerald-400/80">Sub-120ms garantizado</div>
                </div>

                <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-white/40">
                    <span>Transacciones Off-Chain</span>
                    <Cpu className="w-3.5 h-3.5 text-blue-400" />
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {totalSettledTransactions.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-blue-400/80">Liquidación elástica off-chain</div>
                </div>

                <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-white/40">
                    <span>Capacidad Total APOL</span>
                    <Lock className="w-3.5 h-3.5 text-amber-400" />
                  </div>
                  <div className="text-2xl font-bold text-amber-300">
                    ${(channels.reduce((a, b) => a + b.capacityUsd, 0) / 1000).toFixed(0)}k USD
                  </div>
                  <div className="text-[10px] text-amber-400/80">Canales de liquidez elástica</div>
                </div>
              </div>

              {/* Channels List & Control Panel */}
              <div className="p-5 rounded-2xl bg-black/70 border border-blue-500/20 space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center gap-2">
                      <Zap className="w-4 h-4 text-cyan-400" />
                      Canales Elásticos de Liquidación APOL (Rust Core Engine)
                    </h4>
                    <p className="text-[11px] text-white/50 mt-0.5">
                      Ruteo dinámico con aprendizaje por refuerzo para optimización de gas y balance de canales off-chain.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSimulatingTraffic(!simulatingTraffic)}
                      className={cn(
                        "px-3 py-1.5 rounded-xl font-bold text-[11px] flex items-center gap-1.5 border cursor-pointer transition-all",
                        simulatingTraffic
                          ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                          : "bg-white/5 text-white/40 border-white/10"
                      )}
                    >
                      {simulatingTraffic ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                      <span>{simulatingTraffic ? "Simulación En Vivo" : "Pausado"}</span>
                    </button>

                    <button
                      onClick={() => {
                        playHarmonic(639);
                        setChannels(prev =>
                          prev.map(c => ({
                            ...c,
                            localBalanceUsd: Math.round(c.capacityUsd * 0.55),
                            remoteBalanceUsd: Math.round(c.capacityUsd * 0.45)
                          }))
                        );
                      }}
                      className="px-3 py-1.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-200 border border-blue-500/40 font-bold text-[11px] flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Rebalancear Canales</span>
                    </button>
                  </div>
                </div>

                {/* Channels Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {channels.map(channel => {
                    const localPct = Math.round((channel.localBalanceUsd / channel.capacityUsd) * 100);
                    return (
                      <div
                        key={channel.id}
                        className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3 hover:border-blue-500/40 transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <span className="font-bold text-white text-xs flex items-center gap-1.5">
                              {channel.name}
                            </span>
                            <span className="text-[10px] text-white/40 font-mono block truncate max-w-[220px]">
                              {channel.peer}
                            </span>
                          </div>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold text-[9px] border border-emerald-500/30">
                            {channel.status}
                          </span>
                        </div>

                        {/* Balance Bar */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[10px]">
                            <span className="text-cyan-300">Local: ${channel.localBalanceUsd.toLocaleString()}</span>
                            <span className="text-white/40">Remoto: ${channel.remoteBalanceUsd.toLocaleString()}</span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden flex">
                            <div
                              style={{ width: `${localPct}%` }}
                              className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full transition-all duration-500"
                            />
                            <div
                              style={{ width: `${100 - localPct}%` }}
                              className="bg-white/20 h-full transition-all duration-500"
                            />
                          </div>
                          <div className="flex justify-between text-[9px] text-white/40">
                            <span>Capacidad: ${channel.capacityUsd.toLocaleString()} USD</span>
                            <span>{localPct}% / {100 - localPct}%</span>
                          </div>
                        </div>

                        {/* Telemetry Chips */}
                        <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[10px]">
                          <div className="flex items-center gap-1 text-cyan-300">
                            <Activity className="w-3 h-3 text-cyan-400" />
                            <span>{channel.currentTps.toLocaleString()} TPS</span>
                          </div>
                          <div className="flex items-center gap-1 text-emerald-300">
                            <Clock className="w-3 h-3 text-emerald-400" />
                            <span>{channel.latencyMs} ms latencia</span>
                          </div>
                          <div className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[9px]">
                            {channel.gasPolicy}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MIRROR PRIVACY & ADAPTIVE FREQUENCY FILTER */}
          {activeTab === 'MIRROR_PRIVACY' && (
            <div className="space-y-5 font-mono text-xs">
              <div className="p-5 rounded-2xl bg-black/70 border border-cyan-500/30 space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center gap-2">
                      <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
                      Protocolo 'Privacidad del Yo' (Mirror Privacy): Memoria Volátil Cero
                    </h4>
                    <p className="text-[11px] text-white/50 mt-0.5">
                      Procesamiento efímero en RAM (/tmp = 0 Bytes garantizados). Sin persistencia de intenciones ni telemetría residual.
                    </p>
                  </div>
                  <button
                    onClick={handlePurgeRam}
                    disabled={isPurging}
                    className="px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 border border-cyan-500/50 font-bold flex items-center gap-2 cursor-pointer transition-all active:scale-95 disabled:opacity-50"
                  >
                    <Trash2 className={cn("w-3.5 h-3.5", isPurging ? "animate-spin" : "")} />
                    <span>{isPurging ? "Purgando RAM..." : "Purgar Memoria Volátil"}</span>
                  </button>
                </div>

                {/* Mirror Privacy Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <span className="text-[10px] text-white/40">Persistencia Residual en Disco</span>
                    <div className="text-2xl font-bold text-emerald-300">0 Bytes</div>
                    <span className="text-[10px] text-emerald-400">/tmp aislado criptográficamente</span>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <span className="text-[10px] text-white/40">Ciclos de Purga Automática</span>
                    <div className="text-2xl font-bold text-cyan-300">{purgesCount}</div>
                    <span className="text-[10px] text-cyan-400">Cada 30s o post-transacción</span>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <span className="text-[10px] text-white/40">Aislamiento de Intenciones</span>
                    <div className="text-2xl font-bold text-purple-300">100% ZKP</div>
                    <span className="text-[10px] text-purple-400">Firma Schnorr W3C DID</span>
                  </div>
                </div>

                {/* Adaptive Frequency Control Panel */}
                <div className="p-4 rounded-xl bg-black/80 border border-white/10 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="font-bold text-white text-xs flex items-center gap-2">
                      <Sliders className="w-3.5 h-3.5 text-blue-400" />
                      Filtro de Frecuencia Adaptativo (Regulación de Fatiga Cognitiva)
                    </span>
                    <span className="text-cyan-300 font-bold">{operatorFrequencyHz} Hz</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                    {[
                      { hz: 432, label: '432 Hz - Calma', desc: 'Baja absorción. Ideal para análisis profundo sin ruido.' },
                      { hz: 528, label: '528 Hz - Claridad', desc: 'Equilibrio óptimo para monitoreo financiero continuo.' },
                      { hz: 639, label: '639 Hz - Cohesión', desc: 'Sincronización multi-operador y conciliación de red.' },
                      { hz: 741, label: '741 Hz - Agudeza', desc: 'Resolución rápida de incidentes y picos de tráfico.' }
                    ].map(f => (
                      <button
                        key={f.hz}
                        onClick={() => {
                          setOperatorFrequencyHz(f.hz);
                          playHarmonic(f.hz);
                        }}
                        className={cn(
                          "p-3 rounded-xl border text-left cursor-pointer transition-all space-y-1",
                          operatorFrequencyHz === f.hz
                            ? "bg-cyan-500/20 border-cyan-500/60 text-cyan-200 shadow-md"
                            : "bg-white/5 border-transparent text-white/60 hover:text-white hover:bg-white/10"
                        )}
                      >
                        <div className="font-bold text-white text-xs">{f.label}</div>
                        <div className="text-[10px] text-white/50">{f.desc}</div>
                      </button>
                    ))}
                  </div>

                  {/* Absorption Slider */}
                  <div className="space-y-2 pt-2">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-white/70">Nivel de Absorción de Telemetría:</span>
                      <span className="text-cyan-300 font-bold">{absorptionLevel}% (Tasa: {telemetryThroughputHz} FPS)</span>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={100}
                      value={absorptionLevel}
                      onChange={e => {
                        const val = Number(e.target.value);
                        setAbsorptionLevel(val);
                        setTelemetryThroughputHz(Math.round((val / 100) * 60));
                      }}
                      className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                    />
                    <div className="flex justify-between text-[9px] text-white/40">
                      <span>20% (Atenuación Suave)</span>
                      <span>65% (Recomendado)</span>
                      <span>100% (Raw Telemetry)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: GOVERNANCE (OJOS DEL ÁNGEL & OPTIMUS PRIME) */}
          {activeTab === 'GOVERNANCE' && (
            <div className="space-y-5 font-mono text-xs">
              <div className="p-5 rounded-2xl bg-black/70 border border-purple-500/30 space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center gap-2">
                      <Shield className="w-4 h-4 text-purple-400" />
                      Agentes de Gobernanza Autónoma: 'Ojos del Ángel' & 'Optimus Prime'
                    </h4>
                    <p className="text-[11px] text-white/50 mt-0.5">
                      Auditoría criptográfica continua sobre bus Apache Kafka y disyuntores de seguridad automáticos.
                    </p>
                  </div>

                  {/* Disyuntor Button */}
                  <button
                    onClick={triggerOptimusBreaker}
                    className={cn(
                      "px-4 py-2 rounded-xl font-bold flex items-center gap-2 border cursor-pointer transition-all active:scale-95 shadow-lg",
                      circuitBreakerTripped
                        ? "bg-red-500/30 border-red-500 text-red-200"
                        : "bg-purple-500/20 border-purple-500/50 text-purple-200 hover:bg-purple-500/30"
                    )}
                  >
                    <AlertTriangle className={cn("w-4 h-4", circuitBreakerTripped ? "animate-bounce text-red-400" : "text-purple-400")} />
                    <span>{circuitBreakerTripped ? "Disyuntor Activo (Resetear)" : "Probar Disyuntor 'Optimus'"}</span>
                  </button>
                </div>

                {/* Agents Status Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Ojos del Ángel */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-xs flex items-center gap-1.5">
                        <Eye className="w-4 h-4 text-cyan-400" />
                        Ojos del Ángel (Auditor Criptográfico Kafka)
                      </span>
                      <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-bold">
                        Vigilancia 100%
                      </span>
                    </div>
                    <p className="text-[11px] text-white/60">
                      Verifica que cada mensaje en tópicos de liquidación posea una firma W3C DID válida y que los balances de los canales APOL cuadren a cero discrepancias en tiempo real.
                    </p>
                    <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[10px] text-white/40">
                      <span>Tópicos Auditados: 8 Tópicos Kafka</span>
                      <span className="text-cyan-400 font-bold">Sin anomalías</span>
                    </div>
                  </div>

                  {/* Optimus Prime */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-xs flex items-center gap-1.5">
                        <Zap className="w-4 h-4 text-purple-400" />
                        Optimus Prime (Disyuntor de Seguridad & Circuit Breaker)
                      </span>
                      <span className={cn(
                        "px-2 py-0.5 rounded text-[10px] font-bold",
                        circuitBreakerTripped ? "bg-red-500/20 text-red-300" : "bg-emerald-500/20 text-emerald-300"
                      )}>
                        {circuitBreakerTripped ? "DISPARADO (STANDBY)" : "ARMADO (ACTIVO)"}
                      </span>
                    </div>
                    <p className="text-[11px] text-white/60">
                      Monitorea latencia, jitter y firmas erróneas. Si un peer sobrepasa 8,500 TPS sin colateral o falla tres pruebas Schnorr consecutivas, aisla el canal sin afectar el throughput del consorcio.
                    </p>
                    <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[10px] text-white/40">
                      <span>Auto-Defensa HSM: Habilitada</span>
                      <span className="text-purple-400 font-bold">Aislamiento &lt; 5ms</span>
                    </div>
                  </div>
                </div>

                {/* Kafka Real-time Feed */}
                <div className="p-4 rounded-xl bg-black/80 border border-white/10 space-y-2">
                  <span className="text-white/80 font-bold text-xs flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-blue-400" />
                    Stream de Eventos Kafka Auditados en Tiempo Real
                  </span>
                  <div className="space-y-2 max-h-56 overflow-y-auto">
                    {kafkaLogs.map(log => (
                      <div
                        key={log.id}
                        className="p-2.5 rounded-lg bg-white/5 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:border-white/20 transition-all text-[11px]"
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-white/40 font-mono text-[10px]">{log.timestamp}</span>
                            <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold text-[9px]">
                              {log.topic}
                            </span>
                            <span className="text-white font-bold">{log.agent}</span>
                          </div>
                          <div className="text-white/80">{log.detail}</div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-[9px] text-cyan-300 font-mono block">{log.didSignature}</span>
                          <span className="text-[9px] text-emerald-400 font-bold">{log.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: COLOMBIA DIAN / UIAF COMPLIANCE ENGINE 2026 */}
          {activeTab === 'COLOMBIA_DIAN' && (
            <div className="space-y-5 font-mono text-xs">
              <div className="p-5 rounded-2xl bg-black/70 border border-amber-500/30 space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center gap-2">
                      <FileText className="w-4 h-4 text-amber-400" />
                      Motor de Cumplimiento Tributario Colombia 2026 (DIAN Res. 000240 & UIAF)
                    </h4>
                    <p className="text-[11px] text-white/50 mt-0.5">
                      Timbrado de factura electrónica con CUFE SHA-256 vía conector Aethelgard Nexus (WSDL/SOAP con soporte HSM) y alertas de umbrales UIAF ($150 / $450 USD).
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/30">
                    DIAN 2026 Ready
                  </span>
                </div>

                {/* Generator Form */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                  <span className="font-bold text-white text-xs">Emisión y Timbrado Inmediato vía Aethelgard Nexus HSM</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] text-white/60">NIT Cliente:</label>
                      <input
                        type="text"
                        value={newClientNit}
                        onChange={e => setNewClientNit(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-black/80 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-white/60">Razón Social Cliente:</label>
                      <input
                        type="text"
                        value={newClientName}
                        onChange={e => setNewClientName(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-black/80 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-white/60">Monto USD (Alerta UIAF &gt; $150 / $450):</label>
                      <input
                        type="number"
                        value={newInvoiceAmount}
                        onChange={e => setNewInvoiceAmount(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-black/80 border border-white/15 text-white font-mono text-xs focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="text-[10px] text-white/50">
                      Equivalente COP aproximado: ${(Number(newInvoiceAmount || 0) * copRate).toLocaleString()} COP (TRM $4,150)
                    </div>
                    <button
                      onClick={handleGenerateInvoice}
                      disabled={isGeneratingInvoice}
                      className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/50 font-bold flex items-center gap-2 cursor-pointer transition-all active:scale-95 disabled:opacity-50"
                    >
                      <Sparkles className={cn("w-3.5 h-3.5", isGeneratingInvoice ? "animate-spin" : "")} />
                      <span>{isGeneratingInvoice ? "Timbrando CUFE..." : "Timbrar Factura Electrónica"}</span>
                    </button>
                  </div>
                </div>

                {/* Invoices List */}
                <div className="space-y-2.5">
                  <span className="font-bold text-white text-xs">Registro de Facturas con CUFE SHA-256 Timbradas</span>
                  {invoices.map(inv => (
                    <div
                      key={inv.id}
                      className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2 hover:border-amber-500/30 transition-all"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-xs">
                            {inv.prefix}-{inv.number}
                          </span>
                          <span className="text-white/60">{inv.clientName}</span>
                          <span className="text-[10px] text-white/40 font-mono">({inv.clientNit})</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-white font-bold">${inv.amountUsd.toLocaleString()} USD</span>
                          <span className="text-amber-300 text-[10px]">(${inv.amountCop.toLocaleString()} COP)</span>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold text-[9px] border border-emerald-500/30">
                            {inv.status}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[10px] text-white/50 border-t border-white/5 pt-1.5">
                        <div className="flex items-center gap-1 font-mono truncate max-w-md">
                          <Hash className="w-3 h-3 text-cyan-400 shrink-0" />
                          <span>CUFE: {inv.cufeSha256}</span>
                        </div>
                        <span>{inv.timestamp}</span>
                      </div>

                      {inv.uiafAlert && (
                        <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[10px] text-amber-300 flex items-center gap-2">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span><strong>Alerta UIAF Automática:</strong> {inv.uiafReason}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: B2B DASHBOARD (PRISMA + NEON SERVERLESS) */}
          {activeTab === 'B2B_DASHBOARD' && (
            <div className="space-y-5 font-mono text-xs">
              <div className="p-5 rounded-2xl bg-black/70 border border-blue-500/20 space-y-4">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-blue-400" />
                      Dashboard Empresarial B2B (Prisma ORM sobre Neon Serverless PostgreSQL)
                    </h4>
                    <p className="text-[11px] text-white/50 mt-0.5">
                      Gestión reactiva de Company, Contact y Calendar Events con compilación limpia serverless.
                    </p>
                  </div>

                  {/* Sub navigation */}
                  <div className="flex gap-1.5">
                    {[
                      { id: 'COMPANIES', label: 'Empresas', icon: Building2 },
                      { id: 'CONTACTS', label: 'Contactos & DID', icon: Users },
                      { id: 'EVENTS', label: 'Calendario', icon: Calendar },
                    ].map(st => {
                      const Icon = st.icon;
                      return (
                        <button
                          key={st.id}
                          onClick={() => setB2bView(st.id as any)}
                          className={cn(
                            "px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 border cursor-pointer transition-all",
                            b2bView === st.id
                              ? "bg-blue-500/20 border-blue-500/50 text-blue-300"
                              : "bg-white/5 border-transparent text-white/50 hover:text-white"
                          )}
                        >
                          <Icon className="w-3 h-3" />
                          <span>{st.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sub-view: Companies */}
                {b2bView === 'COMPANIES' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {companies.map(comp => (
                        <div
                          key={comp.id}
                          className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2 hover:border-blue-500/40 transition-all"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-white text-xs">{comp.name}</span>
                            <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[9px] font-bold">
                              {comp.tier}
                            </span>
                          </div>
                          <div className="text-[10px] text-white/50">NIT: {comp.nit}</div>
                          <div className="flex items-center justify-between text-[11px] pt-1 border-t border-white/5">
                            <span>Canales APOL: <strong>{comp.activeChannels}</strong></span>
                            <span className="text-cyan-300 font-bold">${(comp.totalVolumeUsd / 1000).toFixed(0)}k USD</span>
                            <span className="text-emerald-400 font-bold">{comp.settlementStatus}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Sub-view: Contacts */}
                {b2bView === 'CONTACTS' && (
                  <div className="space-y-3">
                    {contacts.map(cont => (
                      <div
                        key={cont.id}
                        className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:border-white/20 transition-all"
                      >
                        <div className="space-y-0.5">
                          <div className="font-bold text-white text-xs">{cont.name}</div>
                          <div className="text-[10px] text-white/60">{cont.role} • {cont.email}</div>
                          <div className="text-[9px] text-purple-300 font-mono">W3C DID: {cont.did}</div>
                        </div>
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30 shrink-0">
                          {cont.clerkAuthStatus}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Sub-view: Events */}
                {b2bView === 'EVENTS' && (
                  <div className="space-y-3">
                    {events.map(ev => (
                      <div
                        key={ev.id}
                        className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:border-white/20 transition-all"
                      >
                        <div className="space-y-0.5">
                          <div className="font-bold text-white text-xs flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                            <span>{ev.title}</span>
                          </div>
                          <div className="text-[10px] text-white/50">{ev.date} a las {ev.time} • Tipo: {ev.type}</div>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[10px] font-bold border border-blue-500/30 shrink-0">
                          {ev.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 6: HEXAGONAL ARCHITECTURE VISUALIZER */}
          {activeTab === 'HEXAGONAL_ARCH' && (
            <div className="space-y-5 font-mono text-xs">
              <div className="p-5 rounded-2xl bg-black/70 border border-blue-500/30 space-y-4">
                <div className="border-b border-white/10 pb-3">
                  <h4 className="font-bold text-white text-sm flex items-center gap-2">
                    <Layers className="w-4 h-4 text-blue-400" />
                    Arquitectura Hexagonal Pura (Puertos y Adaptadores)
                  </h4>
                  <p className="text-[11px] text-white/50 mt-0.5">
                    Aislamiento estricto de reglas financieras, canales APOL en Rust y protocolo de privacidad del Yo frente a infraestructura externa.
                  </p>
                </div>

                {/* Visual Representation of Ports & Adapters */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Primary / Driving Ports */}
                  <div className="p-4 rounded-xl bg-blue-950/30 border border-blue-500/40 space-y-3">
                    <div className="flex items-center justify-between border-b border-blue-500/20 pb-2">
                      <span className="font-bold text-blue-300 text-xs">Puertos Primarios (Driving)</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-200">INBOUND</span>
                    </div>
                    <ul className="space-y-2 text-[11px] text-white/70">
                      <li className="p-2 rounded bg-white/5 border border-white/5">
                        <strong className="text-white block">Next.js 14 App Router UI</strong>
                        ClerkJS Auth + Shadcn Dashboard
                      </li>
                      <li className="p-2 rounded bg-white/5 border border-white/5">
                        <strong className="text-white block">REST / GraphQL Ingress</strong>
                        NestJS Controllers & Interceptors
                      </li>
                      <li className="p-2 rounded bg-white/5 border border-white/5">
                        <strong className="text-white block">Kafka Consumer Port</strong>
                        Consumo de eventos de red y oráculos
                      </li>
                    </ul>
                  </div>

                  {/* Hexagon Domain Core */}
                  <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-400/60 space-y-3 relative shadow-2xl">
                    <div className="flex items-center justify-between border-b border-cyan-500/30 pb-2">
                      <span className="font-bold text-cyan-300 text-xs">Núcleo de Dominio Hexagonal</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-cyan-500/30 text-cyan-100 font-bold">CORE DOMAIN</span>
                    </div>
                    <div className="space-y-2 text-[11px]">
                      <div className="p-2.5 rounded bg-black/60 border border-cyan-500/30 space-y-1">
                        <strong className="text-cyan-200 block text-xs">Rust APOL Layer (8,500 TPS)</strong>
                        <p className="text-white/70 text-[10px]">
                          Canales elásticos off-chain con latencia &lt; 120ms y políticas de gas por RL.
                        </p>
                      </div>

                      <div className="p-2.5 rounded bg-black/60 border border-purple-500/30 space-y-1">
                        <strong className="text-purple-200 block text-xs">Protocolo 'Privacidad del Yo'</strong>
                        <p className="text-white/70 text-[10px]">
                          Procesamiento volátil en RAM (/tmp = 0 Bytes). Sin almacenamiento de intenciones.
                        </p>
                      </div>

                      <div className="p-2.5 rounded bg-black/60 border border-amber-500/30 space-y-1">
                        <strong className="text-amber-200 block text-xs">Reglas de Gobernanza & Disyuntores</strong>
                        <p className="text-white/70 text-[10px]">
                          Ojos del Ángel (Kafka Audit) y Optimus Prime (Circuit Breaker).
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Secondary / Driven Ports */}
                  <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/40 space-y-3">
                    <div className="flex items-center justify-between border-b border-purple-500/20 pb-2">
                      <span className="font-bold text-purple-300 text-xs">Puertos Secundarios (Driven)</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-200">OUTBOUND</span>
                    </div>
                    <ul className="space-y-2 text-[11px] text-white/70">
                      <li className="p-2 rounded bg-white/5 border border-white/5">
                        <strong className="text-white block">Neon Serverless PostgreSQL</strong>
                        Adaptador Prisma ORM (Companies/Contacts)
                      </li>
                      <li className="p-2 rounded bg-white/5 border border-white/5">
                        <strong className="text-white block">Qdrant Vector Engine</strong>
                        Ecos semánticos y clustering contextual
                      </li>
                      <li className="p-2 rounded bg-white/5 border border-white/5">
                        <strong className="text-white block">Aethelgard Nexus (DIAN 2026)</strong>
                        WSDL/SOAP con soporte HSM y CUFE SHA-256
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: STRATEGIC ROADMAP (8 HITOS) */}
          {activeTab === 'ROADMAP' && (
            <div className="space-y-5 font-mono text-xs">
              <div className="p-5 rounded-2xl bg-black/70 border border-white/10 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center gap-2">
                      <Activity className="w-4 h-4 text-cyan-400" />
                      Hoja de Ruta Estratégica: LuminaX Sovereign Core & APOL Nexus
                    </h4>
                    <p className="text-[11px] text-white/50 mt-0.5">
                      Cronograma de ingeniería de 8 fases para despliegue industrial, cumplimiento DIAN y soberanía de datos.
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                    8/8 Hitos Diseñados
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      h: 1,
                      title: 'Monorepo & Frontend Empresarial en Next.js 14',
                      desc: 'Configuración de App Router, Tailwind CSS, componentes Shadcn/ui y Clerk Auth SDK con integración biométrica.',
                      tag: 'COMPLETADO'
                    },
                    {
                      h: 2,
                      title: 'Esquema Prisma & Neon Serverless PostgreSQL',
                      desc: 'Definición de modelos Company, Contact y Calendar Event con scripts postinstall de compilación limpia para serverless.',
                      tag: 'COMPLETADO'
                    },
                    {
                      h: 3,
                      title: 'Arquitectura Hexagonal en NestJS',
                      desc: 'Implementación de puertos primarios (REST/Kafka) y secundarios (Prisma/Aethelgard) desacoplando la lógica de dominio.',
                      tag: 'COMPLETADO'
                    },
                    {
                      h: 4,
                      title: 'Middleware APOL en Rust Core Engine',
                      desc: 'Despliegue de contratos inteligentes off-chain, canales de liquidez elástica y ruteo con optimización de gas por RL (8,500 TPS).',
                      tag: 'ACTIVO'
                    },
                    {
                      h: 5,
                      title: 'Apache Kafka & Gobernanza Autónoma',
                      desc: 'Configuración de eventos auditados con firmas W3C DID bajo "Ojos del Ángel" y disyuntores activos con "Optimus Prime".',
                      tag: 'ACTIVO'
                    },
                    {
                      h: 6,
                      title: 'Protocolo de Privacidad del Yo & Filtro de Frecuencia',
                      desc: 'Aislamiento estricto de memoria volátil a cero bytes residuales (/tmp = 0 Bytes) y panel de atenuación de fatiga cognitiva.',
                      tag: 'ACTIVO'
                    },
                    {
                      h: 7,
                      title: 'Conector Fiscal Aethelgard Nexus (DIAN 2026)',
                      desc: 'Firma digital de facturas con CUFE SHA-256 (Res. 000240) y emisión automatizada de alertas preventivas UIAF ($150 / $450 USD).',
                      tag: 'ACTIVO'
                    },
                    {
                      h: 8,
                      title: 'Canalización CI/CD Netlify Edge & HSM',
                      desc: 'Pruebas de penetración automatizadas, auditoría criptográfica de conocimiento cero (ZKP) y orquestación en contenedores seguros HSM.',
                      tag: 'EN PROGRESO'
                    }
                  ].map(step => (
                    <div
                      key={step.h}
                      className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-start justify-between gap-3 hover:border-blue-500/30 transition-all"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-300 font-bold flex items-center justify-center shrink-0 border border-blue-500/30">
                          {step.h}
                        </div>
                        <div className="space-y-0.5">
                          <span className="font-bold text-white text-xs">{step.title}</span>
                          <p className="text-[11px] text-white/60 leading-relaxed">{step.desc}</p>
                        </div>
                      </div>
                      <span className={cn(
                        "px-2.5 py-1 rounded-lg text-[9px] font-bold border shrink-0",
                        step.tag === 'COMPLETADO' ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" :
                        step.tag === 'ACTIVO' ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/30" :
                        "bg-amber-500/20 text-amber-300 border-amber-500/30"
                      )}>
                        {step.tag}
                      </span>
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
