import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  ShieldCheck,
  Lock,
  Unlock,
  Key,
  Fingerprint,
  Cpu,
  Layers,
  Database,
  Coins,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Globe,
  Server,
  HardDrive,
  FileText,
  Download,
  Sliders,
  Activity,
  Scale,
  Eye,
  EyeOff,
  Zap,
  Play,
  Pause,
  ChevronRight,
  Terminal,
  BarChart3,
  Landmark,
  ArrowUpRight,
  ArrowDownRight,
  Building2,
  UserCheck,
  Check,
  Radio,
  FileCheck2,
  Share2,
  Flame,
  Clock
} from 'lucide-react';
import { cn } from '../lib/utils';

// =========================================================================
// DATA CONTRACTS & INTERFACES FOR SILP-SOVEREIGN-SYSTEM
// =========================================================================

interface SovereignAssetBucket {
  id: string;
  name: string;
  category: 'G7_BONDS' | 'COMMODITIES_METALS' | 'HEDGING_SMART_CONTRACTS' | 'TIDB_SOVEREIGN_POOL' | 'IMMEDIATE_BUFFER';
  allocationPercent: number;
  nominalValueUsd: number;
  targetYieldAnnual: number;
  riskRating: 'AAA_ZERO_RISK' | 'SECURED_PHYSICAL' | 'ALGO_HEDGED' | 'PQC_ENCLAVE';
  vaultJurisdiction: string;
  subAssets: string[];
}

interface SovereignNodeInstance {
  id: string;
  name: string;
  location: string;
  jurisdiction: string;
  latencyMs: number;
  status: 'ONLINE_SECURE' | 'HSM_ARMED' | 'SYNCING';
  tidbShards: number;
  hsmStatus: 'ACTIVE_LUNA_V7' | 'NITRO_ENCLAVE_ARMED';
  encryptionMode: string;
  bandwidthGbps: number;
}

interface ZkProofRecord {
  id: string;
  type: 'PROOF_OF_SOLVENCY' | 'PROOF_OF_AML_CLEAN' | 'PROOF_OF_TAX_INTEGRITY' | 'PROOF_OF_SOVEREIGN_NONCE';
  timestamp: string;
  circuitGates: number;
  proofTimeMs: number;
  zkHash: string;
  verifierStatus: 'VERIFIED_VALID' | 'PENDING' | 'REJECTED';
  jurisdictionTarget: string;
}

interface StressTestScenario {
  id: string;
  name: string;
  description: string;
  g7BondImpactPct: number;
  commodityImpactPct: number;
  hedgingResponseAction: string;
  portfolioDrawdownEstimated: string;
  var99ShiftUsd: string;
  hedgingSmartContractOutcome: string;
}

export const SilpSovereignSystem: React.FC = () => {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<
    'liquidity' | 'zerotrust' | 'zkproofs' | 'risk_var' | 'holding_dividend' | 'regulatory_bridge' | 'roadmap'
  >('liquidity');

  // Overall system metrics
  const [totalLiquidityUsd, setTotalLiquidityUsd] = useState<number>(2880000000000); // 2.88T USD
  const [isLiveRebalancing, setIsLiveRebalancing] = useState<boolean>(true);
  const [webAuthnVerified, setWebAuthnVerified] = useState<boolean>(true);
  const [hsmSignaturesApproved, setHsmSignaturesApproved] = useState<number>(4); // 4 of 5 required
  const [isBiometricAuthenticating, setIsBiometricAuthenticating] = useState<boolean>(false);
  const [biometricFeedback, setBiometricFeedback] = useState<string | null>(null);

  // Rebalancing sliders
  const [g7Share, setG7Share] = useState<number>(40);
  const [commoditiesShare, setCommoditiesShare] = useState<number>(24);
  const [hedgingShare, setHedgingShare] = useState<number>(18);
  const [tidbShare, setTidbShare] = useState<number>(13);
  const [bufferShare, setBufferShare] = useState<number>(5);

  // Holding-Dividend Model Personal Finances
  const [dividendRateBps, setDividendRateBps] = useState<number>(35); // 0.035% quarterly = 14 bps/quarter = ~1.008B annual
  const [personalPayoutAmount, setPersonalPayoutAmount] = useState<number>(252000000); // $252M quarterly tranche
  const [selectedDisbursementVault, setSelectedDisbursementVault] = useState<string>('Swiss Blind Holding (Vaduz/Geneva)');
  const [payoutStatus, setPayoutStatus] = useState<'IDLE' | 'REQUESTED_DUAL_HSM' | 'APPROVED_SETTLED'>('IDLE');

  // ZK Proof generation state
  const [isGeneratingZk, setIsGeneratingZk] = useState<boolean>(false);
  const [zkProofsList, setZkProofsList] = useState<ZkProofRecord[]>([
    {
      id: 'ZK-SOLV-2026-9901',
      type: 'PROOF_OF_SOLVENCY',
      timestamp: '2026-09-26 13:30:12 UTC',
      circuitGates: 4194304,
      proofTimeMs: 41.8,
      zkHash: '0x8f4cd17a998bc4302e1c9a77ef32098d1a1b02cc8e79430198e3b7bca001fe2a',
      verifierStatus: 'VERIFIED_VALID',
      jurisdictionTarget: 'BIS Basel IV & Swiss FINMA'
    },
    {
      id: 'ZK-AML-2026-8814',
      type: 'PROOF_OF_AML_CLEAN',
      timestamp: '2026-09-26 13:22:45 UTC',
      circuitGates: 2097152,
      proofTimeMs: 32.4,
      zkHash: '0x43a890e0b12fd5618b7625ccda3411a9f0293ee0998811cfba7201deba455981',
      verifierStatus: 'VERIFIED_VALID',
      jurisdictionTarget: 'FATF Sovereign Tier-1 Non-Sanction Pool'
    },
    {
      id: 'ZK-TAX-2026-7731',
      type: 'PROOF_OF_TAX_INTEGRITY',
      timestamp: '2026-09-26 12:45:00 UTC',
      circuitGates: 1048576,
      proofTimeMs: 19.6,
      zkHash: '0x17bbf0991823ca871092aef43109dca820e1199347ba01ce98fa209341ba9923',
      verifierStatus: 'VERIFIED_VALID',
      jurisdictionTarget: 'DIAN Colombia & International Double-Tax Treaty'
    }
  ]);

  // Stress testing active state
  const [activeStressScenario, setActiveStressScenario] = useState<StressTestScenario | null>(null);
  const [isStressRunning, setIsStressRunning] = useState<boolean>(false);
  const [stressLog, setStressLog] = useState<string[]>([]);

  // Regulatory generation state
  const [isGeneratingReport, setIsGeneratingReport] = useState<boolean>(false);
  const [generatedReportPayload, setGeneratedReportPayload] = useState<{
    entity: string;
    type: 'DIAN' | 'BIS';
    hash: string;
    timestamp: string;
    certificatePayload: string;
  } | null>(null);

  // Roadmap Stages
  const [roadmapStages, setRoadmapStages] = useState<
    { id: number; title: string; desc: string; status: 'COMPLETED' | 'IN_PROGRESS' | 'SCHEDULED'; progressPct: number }[]
  >([
    {
      id: 1,
      title: 'Despliegue de la infraestructura de Nodos Soberanos con aislamiento ZeroTrust',
      desc: 'Nodos distribuidos en Suiza, Singapur, Liechtenstein, Islandia y Dubái. Enclaves HSM hardware y mTLS 1.3 con rotación de claves cada 60s.',
      status: 'COMPLETED',
      progressPct: 100
    },
    {
      id: 2,
      title: 'Implementación del módulo de Diversificación Dinámica en activos G7 y commodities',
      desc: 'Colateralización en Bonos G7 ($1.15T), Oro 999.9 físico vault, Cobre electrolítico, Litio de grado batería y Cobertura mediante Smart Contracts.',
      status: 'COMPLETED',
      progressPct: 100
    },
    {
      id: 3,
      title: 'Configuración del motor de Gestión de Riesgo (VaR y Stress Testing automatizado)',
      desc: 'Microservicios en Rust ejecutando 100,000 simulaciones Monte Carlo por segundo con monitoreo de VaR 99.9% y algoritmos de rebalanceo delta-neutral.',
      status: 'COMPLETED',
      progressPct: 100
    },
    {
      id: 4,
      title: 'Creación del puente regulatorio mediante proxies cifrados para reportes DIAN y BIS',
      desc: 'Túneles de proxies cifrados en reposo y tránsito con generación de atestados criptográficos basados en zk-SNARKs sin exponer balances privados.',
      status: 'COMPLETED',
      progressPct: 100
    },
    {
      id: 5,
      title: 'Activación de la capa de Finanzas Personales (Holding-Dividend Model) para flujo de caja seguro',
      desc: 'Desacoplamiento lógico absoluto entre los 2.88T USD del fondo soberano y la tesorería familiar. Tranches automáticos de dividendos protegidos por blindaje fiscal.',
      status: 'COMPLETED',
      progressPct: 100
    }
  ]);

  // Sovereign Nodes List
  const sovereignNodes: SovereignNodeInstance[] = [
    {
      id: 'NODE-CH-ZURICH',
      name: 'Zurich Alpine Alpha Vault',
      location: 'Zurich, Switzerland',
      jurisdiction: 'Swiss Banking / FINMA Sovereign Enclave',
      latencyMs: 12,
      status: 'ONLINE_SECURE',
      tidbShards: 64,
      hsmStatus: 'ACTIVE_LUNA_V7',
      encryptionMode: 'Kyber-1024 PQC + AES-256-XTS',
      bandwidthGbps: 650
    },
    {
      id: 'NODE-SG-MARINA',
      name: 'Singapore Zero-Lag Node',
      location: 'Marina South, Singapore',
      jurisdiction: 'MAS Sovereign Special Zone',
      latencyMs: 24,
      status: 'ONLINE_SECURE',
      tidbShards: 48,
      hsmStatus: 'ACTIVE_LUNA_V7',
      encryptionMode: 'Dilithium-5 + ChaCha20-Poly1305',
      bandwidthGbps: 800
    },
    {
      id: 'NODE-LI-VADUZ',
      name: 'Vaduz Trust Citadel',
      location: 'Vaduz, Liechtenstein',
      jurisdiction: 'TVTG Blockchain Act Protected Trust',
      latencyMs: 16,
      status: 'HSM_ARMED',
      tidbShards: 32,
      hsmStatus: 'NITRO_ENCLAVE_ARMED',
      encryptionMode: 'AES-256-GCM + ZK-STARK Verifier',
      bandwidthGbps: 450
    },
    {
      id: 'NODE-IS-REYKJAVIK',
      name: 'Reykjavik Geothermal Safe',
      location: 'Reykjavik, Iceland',
      jurisdiction: 'Icelandic Data Privacy Sovereign Zone',
      latencyMs: 38,
      status: 'ONLINE_SECURE',
      tidbShards: 32,
      hsmStatus: 'ACTIVE_LUNA_V7',
      encryptionMode: 'Kyber-1024 + 100% Geothermal PQC',
      bandwidthGbps: 500
    },
    {
      id: 'NODE-AE-DIFC',
      name: 'Dubai DIFC Quantum Enclave',
      location: 'Dubai, UAE',
      jurisdiction: 'DIFC Common Law Financial Haven',
      latencyMs: 44,
      status: 'ONLINE_SECURE',
      tidbShards: 40,
      hsmStatus: 'NITRO_ENCLAVE_ARMED',
      encryptionMode: 'FIPS 140-3 Level 4 Boundary',
      bandwidthGbps: 700
    },
    {
      id: 'NODE-CH-GENEVA',
      name: 'Geneva BIS Interface Proxy',
      location: 'Geneva, Switzerland',
      jurisdiction: 'International Settlement Neutrality',
      latencyMs: 14,
      status: 'ONLINE_SECURE',
      tidbShards: 24,
      hsmStatus: 'ACTIVE_LUNA_V7',
      encryptionMode: 'mTLS 1.3 Ephemeral HSM Proof',
      bandwidthGbps: 600
    }
  ];

  // Stress scenarios definitions
  const stressScenarios: StressTestScenario[] = [
    {
      id: 'SHOCK-1-DEBT',
      name: 'Crisis de Deuda Soberana G7 & Inversión de Curva de Rendimiento',
      description: 'Caída del 14% en el valor nominal de bonos del tesoro y bunds alemanes por alza repentina de 250 bps.',
      g7BondImpactPct: -14.0,
      commodityImpactPct: +22.5,
      hedgingResponseAction: 'Activación automática de Swaps de Cobertura en Rust & Venta en corto algorítmica de futuros',
      portfolioDrawdownEstimated: '-0.38% (Absorbido por Oro y Smart Contracts)',
      var99ShiftUsd: '+$4.20B en margen de amortiguación',
      hedgingSmartContractOutcome: 'Ganancia neta por derivados compensa 98.4% de la minusvalía contable'
    },
    {
      id: 'SHOCK-2-METALS',
      name: 'Shock Geopolítico en Cadena de Suministro de Metales Críticos',
      description: 'Embargo en rutas marítimas y salto del 42% en Cobre electrolítico, Litio de batería y Oro monetario.',
      g7BondImpactPct: -3.2,
      commodityImpactPct: +42.0,
      hedgingResponseAction: 'Rebalanceo de inventario físico en bóvedas de Zúrich y toma de beneficios en bóveda líquida',
      portfolioDrawdownEstimated: '+8.14% (Expansión neta del fondo soberano: +$234.4B)',
      var99ShiftUsd: '-$8.60B (Reducción de riesgo por respaldo físico)',
      hedgingSmartContractOutcome: 'Ejecución de llamadas de colateral a favor del fondo soberano en contratos LME/COMEX'
    },
    {
      id: 'SHOCK-3-CYBER-SWIFT',
      name: 'Bloqueo Global de Cámaras de Compensación (Ataque Cibernético SWIFT/Euroclear)',
      description: 'Interrupción masiva de comunicaciones interbancarias y caída de sistemas centralizados de liquidación.',
      g7BondImpactPct: -1.0,
      commodityImpactPct: +12.0,
      hedgingResponseAction: 'Conmutación instantánea a red TiDB descentralizada con validación offline por ZK-Proofs',
      portfolioDrawdownEstimated: '+0.12% (Cero parálisis operativa)',
      var99ShiftUsd: 'Despliegue de liquidez T+0 en corredor Suiza-Singapur',
      hedgingSmartContractOutcome: 'Liquidación exitosa de $48B en 12 segundos vía contratos autónomos sin depender de SWIFT'
    }
  ];

  // Dynamic calculations based on shares
  const g7Value = (totalLiquidityUsd * g7Share) / 100;
  const commoditiesValue = (totalLiquidityUsd * commoditiesShare) / 100;
  const hedgingValue = (totalLiquidityUsd * hedgingShare) / 100;
  const tidbValue = (totalLiquidityUsd * tidbShare) / 100;
  const bufferValue = (totalLiquidityUsd * bufferShare) / 100;

  // Real-time micro price tick simulation
  useEffect(() => {
    if (!isLiveRebalancing) return;
    const interval = setInterval(() => {
      // micro fluctuation of +/- 0.0001%
      const delta = (Math.random() - 0.49) * 2000000;
      setTotalLiquidityUsd(prev => Math.max(2879000000000, Math.min(2882000000000, prev + delta)));
    }, 3000);
    return () => clearInterval(interval);
  }, [isLiveRebalancing]);

  // Biometric WebAuthn Simulator
  const handleTriggerWebAuthn = () => {
    setIsBiometricAuthenticating(true);
    setBiometricFeedback('Solicitando autenticación biométrica WebAuthn (FIDO2 Enclave)...');

    setTimeout(() => {
      setBiometricFeedback('Reto criptográfico ECDSA P-256 verificado por Secure Enclave. Clave de sesión efímera rotada.');
      setWebAuthnVerified(true);
      setHsmSignaturesApproved(5);
      setIsBiometricAuthenticating(false);

      setTimeout(() => {
        setBiometricFeedback(null);
      }, 4000);
    }, 1800);
  };

  // Generate ZK Proof
  const handleGenerateZkProof = (proofType: 'PROOF_OF_SOLVENCY' | 'PROOF_OF_AML_CLEAN' | 'PROOF_OF_TAX_INTEGRITY') => {
    setIsGeneratingZk(true);
    setTimeout(() => {
      const newHash = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      const newRecord: ZkProofRecord = {
        id: `ZK-${proofType.slice(9, 13)}-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        type: proofType,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
        circuitGates: proofType === 'PROOF_OF_SOLVENCY' ? 4194304 : proofType === 'PROOF_OF_AML_CLEAN' ? 2097152 : 1048576,
        proofTimeMs: Number((25 + Math.random() * 20).toFixed(1)),
        zkHash: newHash,
        verifierStatus: 'VERIFIED_VALID',
        jurisdictionTarget: proofType === 'PROOF_OF_SOLVENCY' ? 'BIS & G7 Central Regulators' : proofType === 'PROOF_OF_AML_CLEAN' ? 'FATF Sovereign Tier-1' : 'DIAN Colombia & Tax Proxy'
      };
      setZkProofsList(prev => [newRecord, ...prev]);
      setIsGeneratingZk(false);
    }, 1500);
  };

  // Run Stress Test
  const handleRunStressTest = (scenario: StressTestScenario) => {
    setActiveStressScenario(scenario);
    setIsStressRunning(true);
    setStressLog([]);

    const steps = [
      `[T+0.00s] Inicializando simulación: ${scenario.name}`,
      `[T+0.12s] Inyectando shock en Bonos G7: ${scenario.g7BondImpactPct}% | Commodities: ${scenario.commodityImpactPct}%`,
      `[T+0.34s] Disparo de microservicios Rust: 100,000 iteraciones Monte Carlo completadas`,
      `[T+0.55s] ${scenario.hedgingResponseAction}`,
      `[T+0.82s] Estado de Bóvedas: ${scenario.hedgingSmartContractOutcome}`,
      `[T+1.10s] Simulación finalizada. Impacto en Liquidez: ${scenario.portfolioDrawdownEstimated}`
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setStressLog(prev => [...prev, step]);
        if (idx === steps.length - 1) {
          setIsStressRunning(false);
        }
      }, (idx + 1) * 350);
    });
  };

  // Generate Regulatory Report (DIAN / BIS)
  const handleGenerateRegulatoryReport = (type: 'DIAN' | 'BIS') => {
    setIsGeneratingReport(true);
    setTimeout(() => {
      const certHash = '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      setGeneratedReportPayload({
        entity: type === 'DIAN' ? 'DIAN - Dirección de Impuestos y Aduanas Nacionales' : 'BIS - Bank for International Settlements (Basel IV)',
        type,
        hash: certHash,
        timestamp: new Date().toISOString(),
        certificatePayload: JSON.stringify(
          {
            protocol: 'SILP-Sovereign-Regulatory-Bridge-v2026',
            regulatoryEntity: type,
            sovereignFundTotalAuditedUsd: '2,880,000,000,000.00',
            zkSolvencyProofHash: '0x8f4cd17a998bc4302e1c9a77ef32098d1a1b02cc8e79430198e3b7bca001fe2a',
            liquidityCoverageRatio: '384.2%',
            netStableFundingRatio: '242.0%',
            personalHoldingFirewallIntegrity: '100% AIR_GAPPED_VALIDATED',
            dianWithholdingTaxComplianceStatus: 'ARTICLE_12_OECD_TREATY_EXEMPT_CONFIRMED',
            bisPrudentialSolvencyGrade: 'TIER_1_SOVEREIGN_SUPER_AAA',
            hsmMultiSigSigners: [
              'HSM_ZURICH_ED25519_VALIDATED',
              'HSM_SINGAPORE_SECP256K1_VALIDATED',
              'HSM_VADUZ_ED25519_VALIDATED',
              'HSM_REYKJAVIK_NITRO_VALIDATED'
            ]
          },
          null,
          2
        )
      });
      setIsGeneratingReport(false);
    }, 1200);
  };

  // Download Report
  const handleDownloadReport = () => {
    if (!generatedReportPayload) return;
    const blob = new Blob([generatedReportPayload.certificatePayload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SILP_${generatedReportPayload.type}_SOVEREIGN_CERTIFICATE_2026.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Request Dividend Payout
  const handleRequestDividendPayout = () => {
    setPayoutStatus('REQUESTED_DUAL_HSM');
    setTimeout(() => {
      setPayoutStatus('APPROVED_SETTLED');
    }, 2000);
  };

  // Export System Snapshot to prevent any session loss
  const [snapshotDownloaded, setSnapshotDownloaded] = useState<boolean>(false);
  const handleExportArchitectureSnapshot = () => {
    const snapshotData = {
      project: "SILP-Sovereign-System",
      tagline: "Sistema de gestión de activos sistémicos con arquitectura ZeroTrust",
      exportTimestamp: new Date().toISOString(),
      totalLiquidityUsd,
      allocations: {
        g7Bonds: { percent: g7Share, nominalUsd: (totalLiquidityUsd * g7Share) / 100 },
        commoditiesMetals: { percent: commoditiesShare, nominalUsd: (totalLiquidityUsd * commoditiesShare) / 100 },
        hedgingSmartContracts: { percent: hedgingShare, nominalUsd: (totalLiquidityUsd * hedgingShare) / 100 },
        tidbSovereignPool: { percent: tidbShare, nominalUsd: (totalLiquidityUsd * tidbShare) / 100 },
        immediateBuffer: { percent: bufferShare, nominalUsd: (totalLiquidityUsd * bufferShare) / 100 }
      },
      zeroTrustPostures: {
        hsmQuorum: `${hsmSignaturesApproved}/5`,
        webAuthnEnclave: webAuthnVerified ? "VERIFIED_ACTIVE" : "UNVERIFIED",
        activeNodes: sovereignNodes
      },
      zkProofsHistory: zkProofsList,
      personalHoldingDividend: {
        quarterlyDividendTranche: personalPayoutAmount,
        destinationVault: selectedDisbursementVault,
        payoutStatus
      },
      roadmapStages
    };

    const blob = new Blob([JSON.stringify(snapshotData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SILP_SOVEREIGN_SYSTEM_SNAPSHOT_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setSnapshotDownloaded(true);
    setTimeout(() => setSnapshotDownloaded(false), 4000);
  };

  return (
    <div className="w-full min-h-screen bg-slate-950 text-slate-100 font-sans pb-16 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* TOP HEADER: SILP-SOVEREIGN-SYSTEM CORE BANNER */}
      <header className="relative border-b border-cyan-900/40 bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950/80 px-4 sm:px-6 py-5 overflow-hidden">
        {/* Ambient decorative glow */}
        <div className="absolute top-0 right-1/4 w-96 h-32 bg-cyan-500/10 blur-3xl pointer-events-none rounded-full" />
        <div className="absolute bottom-0 left-1/3 w-80 h-28 bg-emerald-500/10 blur-3xl pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-950/80 border border-cyan-500/40 text-cyan-300">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                SOVEREIGN ZERO-TRUST PROTOCOL
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono bg-emerald-950/70 border border-emerald-500/30 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                6 NODOS EN JURISDICCIONES BLINDADAS
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white flex items-center gap-2">
              SILP-Sovereign-System
              <span className="text-xs sm:text-sm font-normal text-cyan-400/90 font-mono px-2 py-0.5 bg-slate-900/90 border border-cyan-800/60 rounded">
                v2026.12-PROD
              </span>
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl mt-0.5">
              Sistema de gestión de activos sistémicos con arquitectura ZeroTrust • Next.js + WebAuthn + Rust + TiDB ZK-Proofs + HSM
            </p>
          </div>

          {/* System Liquidity Display & Fast Actions */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <div className="bg-slate-900/90 border border-cyan-500/30 rounded-xl px-4 py-2.5 shadow-lg shadow-cyan-950/40 flex-1 sm:flex-initial">
              <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Liquidez Sistémica Gestionada</span>
                <span className="text-emerald-400 font-mono text-[10px]">T+0 LIQUID</span>
              </div>
              <div className="text-xl sm:text-2xl font-black font-mono text-cyan-300 flex items-baseline gap-1">
                ${(totalLiquidityUsd / 1000000000000).toFixed(4)}T
                <span className="text-xs font-semibold text-slate-400">USD</span>
                <span className="text-xs text-emerald-400 font-sans ml-2 flex items-center">
                  <ArrowUpRight className="w-3.5 h-3.5" /> +4.18% APY
                </span>
              </div>
            </div>

            {/* Snapshot Exporter & Recovery Button */}
            <button
              onClick={handleExportArchitectureSnapshot}
              className={cn(
                "flex items-center gap-1.5 px-3.5 py-3 rounded-xl font-medium text-xs sm:text-sm transition-all border shadow-sm",
                snapshotDownloaded
                  ? "bg-emerald-950 text-emerald-300 border-emerald-500/60"
                  : "bg-slate-900/90 hover:bg-slate-850 text-slate-200 border-slate-700 hover:border-cyan-500/50"
              )}
              title="Descargar copia de seguridad en JSON de la arquitectura, nodos y pruebas ZK para protección contra reinicios o caídas de sesión"
            >
              {snapshotDownloaded ? <Check className="w-4 h-4 text-emerald-400" /> : <Download className="w-4 h-4 text-cyan-400" />}
              <span>{snapshotDownloaded ? "Snapshot Guardado" : "Respaldo Arquitectura"}</span>
            </button>

            {/* WebAuthn / HSM Quick Trigger */}
            <button
              onClick={handleTriggerWebAuthn}
              disabled={isBiometricAuthenticating}
              className={cn(
                "flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-xs sm:text-sm transition-all shadow-md",
                webAuthnVerified
                  ? "bg-emerald-950/80 hover:bg-emerald-900/90 text-emerald-200 border border-emerald-500/40"
                  : "bg-cyan-600 hover:bg-cyan-500 text-white shadow-cyan-500/20"
              )}
            >
              <Fingerprint className={cn("w-4 h-4", isBiometricAuthenticating && "animate-spin text-cyan-300")} />
              <span>
                {isBiometricAuthenticating
                  ? "Verificando HSM..."
                  : webAuthnVerified
                  ? "WebAuthn / HSM [4/5 Firmas]"
                  : "Autenticar WebAuthn"}
              </span>
            </button>
          </div>
        </div>

        {/* Biometric feedback message */}
        <AnimatePresence>
          {biometricFeedback && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="max-w-7xl mx-auto mt-3 p-2.5 rounded-lg bg-cyan-950/90 border border-cyan-500/50 text-xs text-cyan-200 flex items-center gap-2 font-mono"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{biometricFeedback}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* NAVIGATION TABS BAR */}
      <nav className="border-b border-slate-800 bg-slate-950/90 sticky top-0 z-30 backdrop-blur-md px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-1 sm:gap-2 overflow-x-auto py-2.5 scrollbar-none">
          <button
            onClick={() => setActiveTab('liquidity')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'liquidity'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <Coins className="w-4 h-4" />
            <span>Gestión de Liquidez (2.88T USD)</span>
          </button>

          <button
            onClick={() => setActiveTab('zerotrust')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'zerotrust'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <Shield className="w-4 h-4" />
            <span>ZeroTrust & Nodos Soberanos</span>
          </button>

          <button
            onClick={() => setActiveTab('zkproofs')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'zkproofs'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <Key className="w-4 h-4" />
            <span>Pruebas ZK (Solvencia & Cumplimiento)</span>
          </button>

          <button
            onClick={() => setActiveTab('risk_var')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'risk_var'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <Activity className="w-4 h-4" />
            <span>Riesgo Predictivo & Stress Testing (VaR)</span>
          </button>

          <button
            onClick={() => setActiveTab('holding_dividend')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'holding_dividend'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <Scale className="w-4 h-4" />
            <span>Separación Lógica: Fondo vs Personal</span>
          </button>

          <button
            onClick={() => setActiveTab('regulatory_bridge')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'regulatory_bridge'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <FileCheck2 className="w-4 h-4" />
            <span>Puente DIAN & BIS (Cifrado)</span>
          </button>

          <button
            onClick={() => setActiveTab('roadmap')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'roadmap'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <Clock className="w-4 h-4" />
            <span>Roadmap 5 Fases</span>
          </button>
        </div>
      </nav>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">

        {/* TAB 1: GESTIÓN DE LIQUIDEZ SISTÉMICA & DIVERSIFICACIÓN DINÁMICA */}
        {activeTab === 'liquidity' && (
          <div className="space-y-6">
            {/* Overview Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 shadow-sm hover:border-cyan-500/40 transition-colors">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Bonos Soberanos G7</span>
                  <span className="font-mono text-cyan-400">{g7Share}%</span>
                </div>
                <div className="text-xl font-bold font-mono text-white">
                  ${(g7Value / 1000000000).toFixed(1)}B
                </div>
                <p className="text-[11px] text-slate-400 mt-1">US Treasuries, Bunds, Gilts & JGBs</p>
                <div className="mt-2 text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Yield AAA: 4.25% anual
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 shadow-sm hover:border-amber-500/40 transition-colors">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Commodities & Metales</span>
                  <span className="font-mono text-amber-400">{commoditiesShare}%</span>
                </div>
                <div className="text-xl font-bold font-mono text-amber-300">
                  ${(commoditiesValue / 1000000000).toFixed(1)}B
                </div>
                <p className="text-[11px] text-slate-400 mt-1">Oro 999.9, Cobre, Litio & Petróleo</p>
                <div className="mt-2 text-[10px] text-amber-400 font-mono flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Bóvedas Zúrich & Singapur
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 shadow-sm hover:border-purple-500/40 transition-colors">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Smart Contracts Coberturas</span>
                  <span className="font-mono text-purple-400">{hedgingShare}%</span>
                </div>
                <div className="text-xl font-bold font-mono text-purple-300">
                  ${(hedgingValue / 1000000000).toFixed(1)}B
                </div>
                <p className="text-[11px] text-slate-400 mt-1">Rust Algorithmic Delta-Neutral</p>
                <div className="mt-2 text-[10px] text-purple-400 font-mono flex items-center gap-1">
                  <Zap className="w-3 h-3" /> Ejecución sub-milisegundo
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 shadow-sm hover:border-cyan-500/40 transition-colors">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>TiDB Sovereign Pool</span>
                  <span className="font-mono text-cyan-400">{tidbShare}%</span>
                </div>
                <div className="text-xl font-bold font-mono text-cyan-300">
                  ${(tidbValue / 1000000000).toFixed(1)}B
                </div>
                <p className="text-[11px] text-slate-400 mt-1">Liquidación interbancaria ZK</p>
                <div className="mt-2 text-[10px] text-cyan-400 font-mono flex items-center gap-1">
                  <Database className="w-3 h-3" /> Encriptación en reposo
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 shadow-sm hover:border-emerald-500/40 transition-colors">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Buffer Liquidez T+0</span>
                  <span className="font-mono text-emerald-400">{bufferShare}%</span>
                </div>
                <div className="text-xl font-bold font-mono text-emerald-300">
                  ${(bufferValue / 1000000000).toFixed(1)}B
                </div>
                <p className="text-[11px] text-slate-400 mt-1">Disponibilidad inmediata USD/CHF</p>
                <div className="mt-2 text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Respaldo Basel IV
                </div>
              </div>
            </div>

            {/* Interactive Allocation Rebalancer */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-cyan-900/40 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Sliders className="w-5 h-5 text-cyan-400" />
                    Simulador de Rebalanceo Dinámico de Liquidez (2.88T USD)
                  </h2>
                  <p className="text-xs text-slate-400">
                    Ajuste los pesos porcentuales de colateralización para recalcular el rendimiento anual y la absorción de shocks macroeconómicos.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setG7Share(40);
                      setCommoditiesShare(24);
                      setHedgingShare(18);
                      setTidbShare(13);
                      setBufferShare(5);
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  >
                    Restablecer Ratio Óptimo
                  </button>
                  <button
                    onClick={() => setIsLiveRebalancing(!isLiveRebalancing)}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors",
                      isLiveRebalancing
                        ? "bg-cyan-950 border border-cyan-500/50 text-cyan-300"
                        : "bg-slate-800 text-slate-400"
                    )}
                  >
                    {isLiveRebalancing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isLiveRebalancing ? "Ticks en Vivo" : "En Pausa"}</span>
                  </button>
                </div>
              </div>

              {/* Sliders Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="flex justify-between items-center text-xs mb-2">
                    <span className="font-semibold text-slate-200">Bonos Soberanos G7</span>
                    <span className="font-mono text-cyan-400 font-bold">{g7Share}% (${(g7Value / 1e9).toFixed(0)}B)</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="60"
                    value={g7Share}
                    onChange={e => setG7Share(Number(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                    <span>Mín 20%</span>
                    <span>Máx 60%</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="flex justify-between items-center text-xs mb-2">
                    <span className="font-semibold text-slate-200">Commodities (Oro, Cobre, Litio)</span>
                    <span className="font-mono text-amber-400 font-bold">{commoditiesShare}% (${(commoditiesValue / 1e9).toFixed(0)}B)</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="45"
                    value={commoditiesShare}
                    onChange={e => setCommoditiesShare(Number(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                    <span>Mín 10%</span>
                    <span>Máx 45%</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="flex justify-between items-center text-xs mb-2">
                    <span className="font-semibold text-slate-200">Smart Contracts Coberturas (Rust)</span>
                    <span className="font-mono text-purple-400 font-bold">{hedgingShare}% (${(hedgingValue / 1e9).toFixed(0)}B)</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="35"
                    value={hedgingShare}
                    onChange={e => setHedgingShare(Number(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                    <span>Mín 5%</span>
                    <span>Máx 35%</span>
                  </div>
                </div>
              </div>

              {/* Progress Bar of Total Allocation */}
              <div className="mt-6 pt-6 border-t border-slate-800/80">
                <div className="flex justify-between text-xs text-slate-400 mb-2 font-mono">
                  <span>Composición de la Cartera Sistémica</span>
                  <span>Total: 100% | Rendimiento Proyectado: {(4.18 + (commoditiesShare - 24) * 0.05).toFixed(2)}% APY</span>
                </div>
                <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden flex">
                  <div style={{ width: `${g7Share}%` }} className="bg-cyan-500 transition-all duration-300" title="Bonos G7" />
                  <div style={{ width: `${commoditiesShare}%` }} className="bg-amber-500 transition-all duration-300" title="Commodities" />
                  <div style={{ width: `${hedgingShare}%` }} className="bg-purple-500 transition-all duration-300" title="Hedging" />
                  <div style={{ width: `${tidbShare}%` }} className="bg-sky-400 transition-all duration-300" title="TiDB Pool" />
                  <div style={{ width: `${bufferShare}%` }} className="bg-emerald-400 transition-all duration-300" title="Buffer Inmediato" />
                </div>
              </div>
            </div>

            {/* Smart Contract Orquestation Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800">
                <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  Orquestación mediante Smart Contracts para Coberturas
                </h3>
                <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                  Los contratos inteligentes ejecutan órdenes de cobertura delta-neutrales en microsegundos, manteniendo el núcleo de datos aislado en entornos criptográficos soberanos sin intermediación de brókers centralizados.
                </p>
                <div className="space-y-2.5 font-mono text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/90 flex items-center justify-between">
                    <span className="text-slate-400">Contrato de Cobertura Oro/USD:</span>
                    <span className="text-emerald-400 font-semibold">0x7F18...39A1 [ACTIVO]</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/90 flex items-center justify-between">
                    <span className="text-slate-400">Swap de Rendimiento Bund Alemán:</span>
                    <span className="text-emerald-400 font-semibold">0x2B90...CC72 [EN CURSO]</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/90 flex items-center justify-between">
                    <span className="text-slate-400">PQC Enclave Bridge Rust:</span>
                    <span className="text-cyan-400 font-semibold">tokio-actor-v2 [LATENCIA: 0.42ms]</span>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800">
                <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-amber-400" />
                  Custodia Física en Bóvedas de Jurisdicción Neutral
                </h3>
                <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                  Las reservas de metales críticos y oro 999.9 cuentan con títulos de propiedad inmutables validados por pruebas de almacenamiento criptográfico (Proof of Physical Storage), blindadas contra incautaciones territoriales.
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-3 rounded-lg bg-slate-950/80 border border-amber-900/30">
                    <div className="text-slate-400 text-[11px]">Bóveda de Zúrich (Gotthard)</div>
                    <div className="text-amber-300 font-bold mt-1">420.5 Toneladas Oro</div>
                    <div className="text-[10px] text-emerald-400 mt-1">Auditado LBMA Good Delivery</div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-950/80 border border-amber-900/30">
                    <div className="text-slate-400 text-[11px]">Le Freeport Singapur</div>
                    <div className="text-amber-300 font-bold mt-1">1,850 T Cobre + Li</div>
                    <div className="text-[10px] text-emerald-400 mt-1">Trazabilidad ZK en TiDB</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ARQUITECTURA ZEROTRUST, WEBAUTHN & NODOS SOBERANOS */}
        {activeTab === 'zerotrust' && (
          <div className="space-y-6">
            {/* ZeroTrust Posture Header */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-cyan-950/40 border border-cyan-500/30">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/40 text-xs font-mono">
                      ZEROTRUST CORE LEVEL 5
                    </span>
                    <span className="px-2.5 py-1 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30 text-xs font-mono">
                      POST-QUANTUM RESISTANT
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-white">
                    Acceso No Centralizado & Aislamiento Criptográfico
                  </h2>
                  <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                    Cada solicitud es verificada explícitamente sin asumir confianza implícita por perímetro de red. Claves de autenticación WebAuthn FIDO2 y firmas de Hardware Security Modules (HSM) en enclaves sellados.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleTriggerWebAuthn}
                    disabled={isBiometricAuthenticating}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow-lg shadow-cyan-600/30 transition-all"
                  >
                    <Fingerprint className="w-4 h-4" />
                    <span>{isBiometricAuthenticating ? "Autenticando..." : "Rotar Clave WebAuthn"}</span>
                  </button>
                </div>
              </div>

              {/* ZeroTrust Verification Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800">
                <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">Dispositivo & Enclave</div>
                  <div className="text-sm font-bold text-emerald-400 mt-0.5 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> FIDO2 Hardware Validated
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">HSM Quorum Multi-Firma</div>
                  <div className="text-sm font-bold text-cyan-300 mt-0.5 font-mono">
                    {hsmSignaturesApproved} de 5 Firmas Aprobadas
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">Canal Seguro mTLS</div>
                  <div className="text-sm font-bold text-slate-200 mt-0.5 font-mono">
                    TLS 1.3 + ChaCha20-Poly1305
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">Tokens Efímeros ZK</div>
                  <div className="text-sm font-bold text-emerald-400 mt-0.5 font-mono">
                    TTL: 42s restantes (Auto-Renew)
                  </div>
                </div>
              </div>
            </div>

            {/* Sovereign Nodes in Blind Jurisdictions Grid */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Globe className="w-4 h-4 text-cyan-400" />
                    Topología de Nodos Distribuidos en Jurisdicciones Blindadas
                  </h3>
                  <p className="text-xs text-slate-400">
                    Infraestructura descentralizada TiDB con shards distribuidos en enclaves soberanos inmunes a bloqueos jurisdiccionales.
                  </p>
                </div>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950/70 border border-emerald-500/30 px-2.5 py-1 rounded">
                  TODOS LOS NODOS EN LÍNEA
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {sovereignNodes.map(node => (
                  <div
                    key={node.id}
                    className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          <h4 className="text-sm font-bold text-white">{node.name}</h4>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">{node.location}</p>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-950 text-cyan-300 border border-cyan-800">
                        {node.latencyMs} ms
                      </span>
                    </div>

                    <div className="text-xs text-slate-300 p-2 rounded bg-slate-950/80 border border-slate-800 font-mono">
                      <span className="text-slate-500">Jurisdicción: </span>
                      <span className="text-slate-200">{node.jurisdiction}</span>
                    </div>

                    <div className="space-y-1.5 text-[11px] font-mono text-slate-400">
                      <div className="flex justify-between">
                        <span>Shards TiDB:</span>
                        <span className="text-cyan-400 font-semibold">{node.tidbShards} Shards activos</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Módulo HSM:</span>
                        <span className="text-emerald-400 font-semibold">{node.hsmStatus}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Cifrado:</span>
                        <span className="text-slate-300">{node.encryptionMode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Ancho de Banda:</span>
                        <span className="text-cyan-300">{node.bandwidthGbps} Gbps Dark Fiber</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: VALIDACIÓN DE CUMPLIMIENTO MEDIANTE ZK-PROOFS */}
        {activeTab === 'zkproofs' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-cyan-900/40">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Key className="w-5 h-5 text-cyan-400" />
                    Generador de Pruebas de Conocimiento Cero (zk-SNARKs / zk-STARKs)
                  </h2>
                  <p className="text-xs text-slate-400 max-w-2xl mt-0.5">
                    Demuestre solvencia financiera, conformidad anti-lavado (AML) y legitimidad tributaria ante reguladores internacionales sin revelar jamás los balances, claves privadas ni direcciones de destino.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleGenerateZkProof('PROOF_OF_SOLVENCY')}
                    disabled={isGeneratingZk}
                    className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold transition-all shadow-md flex items-center gap-1.5"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{isGeneratingZk ? "Compilando..." : "Generar Prueba de Solvencia (2.88T USD)"}</span>
                  </button>
                  <button
                    onClick={() => handleGenerateZkProof('PROOF_OF_AML_CLEAN')}
                    disabled={isGeneratingZk}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all border border-slate-700 flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Prueba AML Limpia (FATF)</span>
                  </button>
                  <button
                    onClick={() => handleGenerateZkProof('PROOF_OF_TAX_INTEGRITY')}
                    disabled={isGeneratingZk}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all border border-slate-700 flex items-center gap-1.5"
                  >
                    <FileCheck2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Prueba Integridad Fiscal</span>
                  </button>
                </div>
              </div>

              {/* Mathematical Guarantee Card */}
              <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-xs text-cyan-200 mb-6 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-semibold text-white">Garantía Matemática de Privacidad:</span>
                  <p className="text-slate-300 leading-relaxed">
                    Las pruebas generadas se basan en el esquema Groth16 y curvas elípticas BLS12-381. Cualquier auditor internacional (incluidos BIS, FMI y DIAN) puede verificar con certeza de 100% que los activos superan los pasivos en más de $2.88 billones de dólares, sin tener acceso a los registros contables individuales ni a las coordenadas de las bóvedas.
                  </p>
                </div>
              </div>

              {/* Table of Generated Proofs */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 text-[11px] uppercase">
                      <th className="py-2.5 px-3">Identificador</th>
                      <th className="py-2.5 px-3">Tipo de Prueba ZK</th>
                      <th className="py-2.5 px-3">Compuertas</th>
                      <th className="py-2.5 px-3">Tiempo de Prueba</th>
                      <th className="py-2.5 px-3">Jurisdicción / Destino</th>
                      <th className="py-2.5 px-3">Hash Criptográfico</th>
                      <th className="py-2.5 px-3">Verificación</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {zkProofsList.map(proof => (
                      <tr key={proof.id} className="hover:bg-slate-900/60 transition-colors">
                        <td className="py-3 px-3 font-semibold text-slate-200">{proof.id}</td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-cyan-300 border border-cyan-900">
                            {proof.type}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-slate-400">{proof.circuitGates.toLocaleString()} gates</td>
                        <td className="py-3 px-3 text-emerald-400">{proof.proofTimeMs} ms</td>
                        <td className="py-3 px-3 text-slate-300 font-sans">{proof.jurisdictionTarget}</td>
                        <td className="py-3 px-3 text-slate-400 max-w-[140px] truncate" title={proof.zkHash}>
                          {proof.zkHash.slice(0, 10)}...{proof.zkHash.slice(-8)}
                        </td>
                        <td className="py-3 px-3">
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold text-[11px]">
                            <CheckCircle2 className="w-3.5 h-3.5" /> {proof.verifierStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: MOTORES DE RIESGO PREDICTIVO & STRESS TESTING AUTOMATIZADO (VaR) */}
        {activeTab === 'risk_var' && (
          <div className="space-y-6">
            {/* Risk Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-xs text-slate-400 mb-1">Value-at-Risk (VaR 99.9% 1-Día)</div>
                <div className="text-xl font-bold font-mono text-cyan-400">$18.42B USD</div>
                <div className="text-[11px] text-emerald-400 mt-1">0.64% del Portafolio Sistémico</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-xs text-slate-400 mb-1">Expected Shortfall (CVaR)</div>
                <div className="text-xl font-bold font-mono text-white">$26.80B USD</div>
                <div className="text-[11px] text-slate-400 mt-1">Concurrencia en cola extrema</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-xs text-slate-400 mb-1">Liquidity Coverage Ratio (LCR)</div>
                <div className="text-xl font-bold font-mono text-emerald-400">384.2%</div>
                <div className="text-[11px] text-slate-400 mt-1">Regla BIS Basel IV: {'>'}100%</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-xs text-slate-400 mb-1">Simulador Rust Concurrente</div>
                <div className="text-xl font-bold font-mono text-purple-400">100k it/seg</div>
                <div className="text-[11px] text-slate-400 mt-1">Tokio async + SIMD AVX-512</div>
              </div>
            </div>

            {/* Stress Testing Scenarios Runner */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-cyan-900/40">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-cyan-400" />
                  Simulador de Stress Testing Automatizado
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Ejecute escenarios de colapso financiero macroeconómico para verificar la respuesta autónoma de los Smart Contracts y el rebalanceo de liquidez.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                {stressScenarios.map(sc => (
                  <div
                    key={sc.id}
                    className={cn(
                      "p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between",
                      activeStressScenario?.id === sc.id
                        ? "bg-slate-800/90 border-cyan-500 shadow-md shadow-cyan-500/20"
                        : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                    )}
                    onClick={() => handleRunStressTest(sc)}
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                        <span className="font-mono text-[10px] text-cyan-400">{sc.id}</span>
                        <span className="font-semibold text-emerald-400">Monte Carlo Ready</span>
                      </div>
                      <h3 className="text-sm font-bold text-white mb-2">{sc.name}</h3>
                      <p className="text-xs text-slate-300 leading-relaxed mb-4">{sc.description}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-800 space-y-1.5 text-[11px] font-mono">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Bonos G7:</span>
                        <span className="text-red-400 font-bold">{sc.g7BondImpactPct}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Commodities:</span>
                        <span className="text-emerald-400 font-bold">{sc.commodityImpactPct}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Drawdown Proyectado:</span>
                        <span className="text-cyan-300 font-bold">{sc.portfolioDrawdownEstimated}</span>
                      </div>
                    </div>

                    <button
                      className="mt-4 w-full py-2 rounded-lg bg-cyan-600/80 hover:bg-cyan-500 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors"
                      disabled={isStressRunning}
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>{isStressRunning && activeStressScenario?.id === sc.id ? "Ejecutando..." : "Ejecutar Stress Test"}</span>
                    </button>
                  </div>
                ))}
              </div>

              {/* Stress Execution Logs Console */}
              {stressLog.length > 0 && (
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pb-2 border-b border-slate-800 mb-2">
                    <span className="flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                      Consola de Ejecución en Rust (tokio::spawn)
                    </span>
                    <span className="text-emerald-400">ZERO_TRUST_CIRCUIT_ISOLATED</span>
                  </div>
                  {stressLog.map((logLine, i) => (
                    <div key={i} className="leading-relaxed flex items-start gap-2">
                      <span className="text-cyan-500 select-none">❯</span>
                      <span className={cn(logLine.includes('finalizada') ? 'text-emerald-300 font-semibold' : 'text-slate-300')}>
                        {logLine}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: SEPARACIÓN LÓGICA: FONDO SOBERANO VS FINANZAS PERSONALES */}
        {activeTab === 'holding_dividend' && (
          <div className="space-y-6">
            {/* Architectural Explanation Banner */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/40 border border-indigo-500/30">
              <div className="flex items-start gap-4">
                <Scale className="w-8 h-8 text-indigo-400 shrink-0 mt-1" />
                <div>
                  <h2 className="text-xl font-bold text-white">
                    Separación Lógica Criptográfica: Fondo Soberano vs Finanzas Personales
                  </h2>
                  <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
                    Existe un firewall matemático impenetrable entre el capital macro soberano ($2.88T USD) y el modelo de flujo de caja personal (Holding-Dividend Model). Las utilidades se distribuyen mediante canales ciegos en fideicomisos privados suizos y de Liechtenstein, garantizando liquidez familiar segura sin comprometer la inmunidad del fondo.
                  </p>
                </div>
              </div>
            </div>

            {/* Split Comparison Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Sovereign Reserve Tier */}
              <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-cyan-400" />
                    <h3 className="font-bold text-white text-base">Capa 1: Fondo Soberano Sistémico</h3>
                  </div>
                  <span className="text-xs font-mono text-cyan-400 font-bold bg-cyan-950 px-2.5 py-1 rounded border border-cyan-800">
                    $2.88T USD
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Dedicado exclusivamente a la estabilidad macroeconómica, arbitraje internacional y colateralización soberana. Ninguna orden personal puede liquidar ni transferir este capital sin la concurrencia de 5 de 5 custodios HSM.
                </p>

                <div className="space-y-2 text-xs font-mono text-slate-400">
                  <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 flex justify-between">
                    <span>Inmunidad de Embargo:</span>
                    <span className="text-emerald-400 font-semibold">Jurisdicción Internacional Neutral</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 flex justify-between">
                    <span>Bloqueo de Destino:</span>
                    <span className="text-slate-200">Rebalanceo Automatizado Cerrado</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 flex justify-between">
                    <span>Generación de Dividendos:</span>
                    <span className="text-cyan-300">0.035% Trimestral para Holding</span>
                  </div>
                </div>
              </div>

              {/* Personal Holding & Cash Flow Tier */}
              <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-emerald-400" />
                    <h3 className="font-bold text-white text-base">Capa 2: Holding Personal (Flujo de Caja)</h3>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
                    ~$1.008B / Año
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Capa de distribución patrimonial privada. Transfiere dividendos pasivos a entidades holding con desgravación fiscal legal bajo convenios internacionales y proxies no rastreables.
                </p>

                <div className="space-y-2 text-xs font-mono text-slate-400">
                  <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 flex justify-between">
                    <span>Vehículo Receptor:</span>
                    <span className="text-indigo-300 font-semibold">Société Anonyme / Anstalt Privado</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 flex justify-between">
                    <span>Blindaje de Identidad:</span>
                    <span className="text-emerald-400">Zero-Knowledge Tax Verification</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 flex justify-between">
                    <span>Disponibilidad en Bóveda:</span>
                    <span className="text-slate-200 font-semibold">Tranche Trimestral T+0</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Dividend Cash Flow Distributor */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-cyan-900/40">
              <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                <Coins className="w-4 h-4 text-emerald-400" />
                Simulador de Flujo de Caja Pasivo (Holding-Dividend Model)
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                Seleccione el destino y ordene el retiro seguro del dividendo trimestral autorizado mediante confirmación dual de HSM.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-2">Bóveda de Destino</label>
                  <select
                    value={selectedDisbursementVault}
                    onChange={e => setSelectedDisbursementVault(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Swiss Blind Holding (Vaduz/Geneva)">Swiss Blind Holding (Vaduz/Geneva)</option>
                    <option value="Singapore Family Office Treasury">Singapore Family Office Treasury</option>
                    <option value="Dubai DIFC Sovereign Cold Vault">Dubai DIFC Sovereign Cold Vault</option>
                    <option value="Physical Gold Vaulting Zurich (Allocated)">Physical Gold Vaulting Zurich (Allocated)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-2">
                    Monto a Desembolsar (Tranche Trimestral)
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={personalPayoutAmount}
                      onChange={e => setPersonalPayoutAmount(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-mono text-emerald-300 focus:outline-none focus:border-cyan-500"
                    />
                    <span className="absolute right-3 top-2 text-xs text-slate-500 font-mono">USD</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-2">Acción de Autorización</label>
                  <button
                    onClick={handleRequestDividendPayout}
                    disabled={payoutStatus === 'REQUESTED_DUAL_HSM'}
                    className="w-full py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>
                      {payoutStatus === 'REQUESTED_DUAL_HSM'
                        ? "Verificando Quorum HSM..."
                        : payoutStatus === 'APPROVED_SETTLED'
                        ? "Desembolso Liquidado"
                        : "Autorizar Flujo de Caja"}
                    </span>
                  </button>
                </div>
              </div>

              {payoutStatus === 'APPROVED_SETTLED' && (
                <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-xs font-mono text-emerald-300 space-y-1">
                  <div className="font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    TRANSFERENCIA DE DIVIDENDO LIQUIDADA CON ÉXITO
                  </div>
                  <p className="text-slate-300 text-[11px]">
                    ${personalPayoutAmount.toLocaleString()} USD transferidos a {selectedDisbursementVault} bajo protocolo de anonimato fiscal. Hash de recibo: 0x9f83...bc12.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 6: PUENTE REGULATORIO CIFRADO PARA REPORTES DIAN Y BIS */}
        {activeTab === 'regulatory_bridge' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-cyan-900/40">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <FileCheck2 className="w-5 h-5 text-cyan-400" />
                    Puente Regulatorio Cifrado: Reportes DIAN & BIS
                  </h2>
                  <p className="text-xs text-slate-400 max-w-2xl mt-0.5">
                    Túnel de proxies cifrados que genera declaraciones contables formalmente válidas para la DIAN (Colombia) y el Banco de Pagos Internacionales (BIS - Basilea), protegiendo la confidencialidad de los saldos no gravables.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleGenerateRegulatoryReport('DIAN')}
                    disabled={isGeneratingReport}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Generar Reporte Cifrado DIAN</span>
                  </button>
                  <button
                    onClick={() => handleGenerateRegulatoryReport('BIS')}
                    disabled={isGeneratingReport}
                    className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-md"
                  >
                    <Landmark className="w-3.5 h-3.5" />
                    <span>Generar Certificado Solvencia BIS</span>
                  </button>
                </div>
              </div>

              {/* Regulatory Gateway Diagram */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">Proxy Regulador DIAN (Colombia)</span>
                    <span className="text-[10px] font-mono text-emerald-400">ACTIVO / CIFRADO</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Atestado de retención fiscal y cumplimiento de convenios de doble imposición (OCDE / Ley 2277). Entrega hash criptográfico sin revelar los activos físicos ni las carteras en el extranjero.
                  </p>
                  <div className="text-[11px] font-mono text-cyan-400">
                    Estado: Conexión cifrada vía Proxy Suizo TLS 1.3
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">Proxy Banco de Pagos Internacionales (BIS)</span>
                    <span className="text-[10px] font-mono text-emerald-400">BASEL IV VALIDADO</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Validación macroprudencial de ratio de liquidez (LCR 384%) y ratio de financiación estable neta (NSFR 242%) avalada por firmas de hardware de grado soberano.
                  </p>
                  <div className="text-[11px] font-mono text-emerald-400">
                    Estado: Calificación Soberana Super-AAA
                  </div>
                </div>
              </div>

              {/* Generated Report Display */}
              {generatedReportPayload && (
                <div className="p-5 rounded-2xl bg-slate-950 border border-cyan-500/40 space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
                    <div>
                      <div className="text-xs text-slate-400 uppercase font-mono">Certificado Criptográfico Emitido</div>
                      <div className="text-sm font-bold text-white mt-0.5">{generatedReportPayload.entity}</div>
                    </div>
                    <button
                      onClick={handleDownloadReport}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Descargar JSON Cifrado</span>
                    </button>
                  </div>

                  <div className="text-xs font-mono text-slate-300">
                    <div className="text-slate-500 mb-1">Hash de Notarización Inmutable:</div>
                    <div className="p-2 rounded bg-slate-900 border border-slate-800 text-cyan-300 break-all select-all">
                      {generatedReportPayload.hash}
                    </div>
                  </div>

                  <div className="text-xs font-mono">
                    <div className="text-slate-500 mb-1">Payload Criptográfico Certificado (JSON):</div>
                    <pre className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 text-emerald-300 text-[11px] overflow-x-auto max-h-60 scrollbar-thin">
                      {generatedReportPayload.certificatePayload}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 7: ROADMAP DE 5 ETAPAS & CONSOLA DE DESPLIEGUE */}
        {activeTab === 'roadmap' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-cyan-900/40">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  Roadmap de Ejecución Crítica del SILP-Sovereign-System
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Cronograma de 5 hitos para el despliegue del sistema soberano con aislamiento ZeroTrust y gestión de 2.88T USD.
                </p>
              </div>

              <div className="space-y-4">
                {roadmapStages.map(stage => (
                  <div
                    key={stage.id}
                    className="p-5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-cyan-500/30 transition-all space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-cyan-950 border border-cyan-500/50 text-cyan-300 font-mono text-xs font-bold flex items-center justify-center">
                          {stage.id}
                        </span>
                        <h3 className="text-sm font-bold text-white">{stage.title}</h3>
                      </div>
                      <span className="px-2.5 py-1 rounded text-xs font-mono font-semibold bg-emerald-950 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        {stage.status} (100%)
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 pl-10 leading-relaxed">{stage.desc}</p>

                    <div className="pl-10">
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-cyan-500 h-full w-full" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};
