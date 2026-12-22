import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  ShieldCheck,
  Cpu,
  Layers,
  Search,
  Database,
  Lock,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  Server,
  DollarSign,
  Scale,
  Key,
  Globe,
  Award,
  Hash,
  Activity,
  Sliders,
  Play,
  FileCheck,
  Terminal,
  ExternalLink,
  ChevronRight,
  SlidersHorizontal,
  Workflow,
  Eye,
  EyeOff,
  Radio,
  FileText,
  Boxes,
  Compass,
  Zap,
  BarChart3,
  Network
} from 'lucide-react';
import { cn } from '../lib/utils';

type GovernanceTab = 
  | 'FREQUENCY_FILTER' 
  | 'EVENT_SOURCING' 
  | 'ROYALTY_ENGINE' 
  | 'CUSTOMS_CIUD' 
  | 'ZERO_TRUST_ABAC' 
  | 'HYBRID_K8S' 
  | 'ROADMAP_9_PHASES';

interface StrategicResourceRecord {
  code: string;
  name: string;
  category: 'MINERAL_CRITICO' | 'HIDROCARBURO_GAS' | 'SUPERCONDUCTOR';
  hsCode: string; // Harmonized System Code
  ciudCode: string;
  baseMarketPriceUsd: number;
  unit: string;
  royaltyBasePct: number;
  windfallSurchargeThresholdUsd: number;
  windfallTaxRatePct: number;
  originDeposit: string;
}

interface EventSourcingLog {
  id: string;
  timestamp: string;
  topic: string;
  resourceCode: string;
  volume: number;
  eventAction: string;
  actorRole: string;
  cryptoSignature: string;
  status: 'COMMITTED_INMUTABLE' | 'VERIFIED_HSM';
}

export const LuminaxStrategicResourcesGovernance: React.FC = () => {
  const [activeTab, setActiveTab] = useState<GovernanceTab>('FREQUENCY_FILTER');

  // 1. FILTRO DE FRECUENCIA & PRIVACIDAD DEL 'YO' (ACTING AS A MIRROR)
  const [frequencyLevel, setFrequencyLevel] = useState<number>(75); // 0% to 100%
  const [privacyEchoMode, setPrivacyEchoMode] = useState<boolean>(true);
  const [obfuscatePii, setObfuscatePii] = useState<boolean>(true);
  const [noiseTolerance, setNoiseTolerance] = useState<number>(12); // dB

  // 2. CÁLCULO DINÁMICO DE REGALÍAS & ARANCELES
  const [selectedResourceCode, setSelectedResourceCode] = useState<string>('LITIO-BAT-01');
  const [extractionVolume, setExtractionVolume] = useState<number>(2500); // Unidades (e.g., Tons o Barriles)
  const [currentMarketPrice, setCurrentMarketPrice] = useState<number>(18500); // USD per unit
  const [dianCustomsTariffPct, setDianCustomsTariffPct] = useState<number>(4.5); // %
  const [greenSustainabilityCreditPct, setGreenSustainabilityCreditPct] = useState<number>(1.2); // % deducción por descarbonización

  // 3. ZERO TRUST & KEYCLOAK ABAC / RBAC
  const [currentRole, setCurrentRole] = useState<'AUDITOR_FISCAL_DIAN' | 'SUPERVISOR_OPERATIVO' | 'OFICIAL_ADUANERO' | 'OBSERVADOR_ETICO'>('AUDITOR_FISCAL_DIAN');
  const [mfaStatus, setMfaStatus] = useState<'FIDO2_HARDWARE_VERIFIED' | 'TOTP_VERIFIED'>('FIDO2_HARDWARE_VERIFIED');
  const [dataClearance, setDataClearance] = useState<'NIVEL_4_ESTRATÉGICO' | 'NIVEL_3_CONFIDENCIAL'>('NIVEL_4_ESTRATÉGICO');

  // 4. EVENT SOURCING KAFKA & POSTGRESQL PARTITIONING
  const [isVerifyingProof, setIsVerifyingProof] = useState<boolean>(false);
  const [lastVerifiedMerkleRoot, setLastVerifiedMerkleRoot] = useState<string>('0x9d4a82b184ef...77c1');
  const [activeKafkaOffset, setActiveKafkaOffset] = useState<number>(849201);

  // 5. HYBRID KUBERNETES & MODULE FEDERATION
  const [outpostLatencyMs, setOutpostLatencyMs] = useState<number>(1.2);
  const [activeK8sCluster, setActiveK8sCluster] = useState<'AWS_OUTPOSTS_ON_PREM' | 'PUBLIC_ELASTIC_CLOUD'>('AWS_OUTPOSTS_ON_PREM');

  // Catálogo de Recursos Estratégicos y Armonización CIUD
  const strategicResources: StrategicResourceRecord[] = useMemo(() => [
    {
      code: 'LITIO-BAT-01',
      name: 'Carbonato de Litio Grado Batería (Li2CO3 ≥99.5%)',
      category: 'MINERAL_CRITICO',
      hsCode: '2836.91.00.00',
      ciudCode: 'CIUD-MIN-0891-B',
      baseMarketPriceUsd: 18500,
      unit: 'Toneladas Métricas (TM)',
      royaltyBasePct: 8.0,
      windfallSurchargeThresholdUsd: 16000,
      windfallTaxRatePct: 4.0,
      originDeposit: 'Salar Andino Bloque Norte (Poza #4)'
    },
    {
      code: 'COLTAN-NB-02',
      name: 'Concentrado de Coltán (Columbita-Tantalita Pura)',
      category: 'MINERAL_CRITICO',
      hsCode: '2615.90.00.00',
      ciudCode: 'CIUD-MIN-0724-T',
      baseMarketPriceUsd: 220000,
      unit: 'Toneladas Métricas (TM)',
      royaltyBasePct: 10.0,
      windfallSurchargeThresholdUsd: 190000,
      windfallTaxRatePct: 5.0,
      originDeposit: 'Macizo Oriental Soberano (Vena #12)'
    },
    {
      code: 'GAS-NAT-03',
      name: 'Gas Natural Licuado & Metano No Convencional',
      category: 'HIDROCARBURO_GAS',
      hsCode: '2711.11.00.00',
      ciudCode: 'CIUD-GAS-0610-H',
      baseMarketPriceUsd: 3.4,
      unit: 'Millones de BTU (MMBTU)',
      royaltyBasePct: 6.5,
      windfallSurchargeThresholdUsd: 4.0,
      windfallTaxRatePct: 2.5,
      originDeposit: 'Cuenca Marítima Profunda Guajira'
    },
    {
      code: 'SUPER-GRAF-04',
      name: 'Grafeno Dopado Superconductor Alta Temperatura (YBCO)',
      category: 'SUPERCONDUCTOR',
      hsCode: '3801.10.00.00',
      ciudCode: 'CIUD-TECH-0994-Q',
      baseMarketPriceUsd: 450000,
      unit: 'Kilogramos Puros (Kg)',
      royaltyBasePct: 12.0,
      windfallSurchargeThresholdUsd: 400000,
      windfallTaxRatePct: 6.0,
      originDeposit: 'Reactor de Síntesis Nanotecnológica Luminax-01'
    }
  ], []);

  const selectedResource = strategicResources.find(r => r.code === selectedResourceCode) || strategicResources[0];

  // Cálculo Dinámico de Regalías y Aranceles
  const royaltyCalculation = useMemo(() => {
    const grossValueUsd = extractionVolume * currentMarketPrice;
    const baseRoyaltyUsd = grossValueUsd * (selectedResource.royaltyBasePct / 100);

    // Sobretasa por Precios Extraordinarios (Windfall Profits)
    let windfallSurchargeUsd = 0;
    if (currentMarketPrice > selectedResource.windfallSurchargeThresholdUsd) {
      const priceSpread = currentMarketPrice - selectedResource.windfallSurchargeThresholdUsd;
      const windfallBase = extractionVolume * priceSpread;
      windfallSurchargeUsd = windfallBase * (selectedResource.windfallTaxRatePct / 100);
    }

    // Arancel Aduanero DIAN
    const dianTariffUsd = grossValueUsd * (dianCustomsTariffPct / 100);

    // Deducción por Sostenibilidad Ambiental / Descarbonización
    const greenCreditUsd = grossValueUsd * (greenSustainabilityCreditPct / 100);

    // Total Liquidación Fiscal Soberana
    const netFiscalRevenueUsd = baseRoyaltyUsd + windfallSurchargeUsd + dianTariffUsd - greenCreditUsd;
    const effectiveTaxRatePct = grossValueUsd > 0 ? (netFiscalRevenueUsd / grossValueUsd) * 100 : 0;

    return {
      grossValueUsd,
      baseRoyaltyUsd,
      windfallSurchargeUsd,
      dianTariffUsd,
      greenCreditUsd,
      netFiscalRevenueUsd,
      effectiveTaxRatePct: +effectiveTaxRatePct.toFixed(2)
    };
  }, [
    extractionVolume, 
    currentMarketPrice, 
    selectedResource, 
    dianCustomsTariffPct, 
    greenSustainabilityCreditPct
  ]);

  // Lista de Event Sourcing inmutables
  const eventLogs: EventSourcingLog[] = useMemo(() => [
    {
      id: 'EVT-LMNX-894101',
      timestamp: '2026-09-03 23:24:12 UTC',
      topic: 'luminax.governance.royalties.settlement',
      resourceCode: 'LITIO-BAT-01',
      volume: 2500,
      eventAction: 'LIQUIDACION_REGALIAS_CONFIRMADA',
      actorRole: 'AUDITOR_FISCAL_DIAN',
      cryptoSignature: '0x3f4a8e91...b819f_HSM_X509',
      status: 'COMMITTED_INMUTABLE'
    },
    {
      id: 'EVT-LMNX-894102',
      timestamp: '2026-09-03 23:28:45 UTC',
      topic: 'luminax.customs.ciud.harmonization',
      resourceCode: 'COLTAN-NB-02',
      volume: 180,
      eventAction: 'DESPACHO_ADUANERO_CIUD_AUTORIZADO',
      actorRole: 'OFICIAL_ADUANERO',
      cryptoSignature: '0x7a2c1109...44a9e_HSM_X509',
      status: 'VERIFIED_HSM'
    },
    {
      id: 'EVT-LMNX-894103',
      timestamp: '2026-09-03 23:31:02 UTC',
      topic: 'luminax.superconductors.telemetry',
      resourceCode: 'SUPER-GRAF-04',
      volume: 45,
      eventAction: 'VERIFICACION_ORIGEN_SINTESIS',
      actorRole: 'SUPERVISOR_OPERATIVO',
      cryptoSignature: '0x1c8b3321...90d1f_HSM_X509',
      status: 'COMMITTED_INMUTABLE'
    }
  ], []);

  const handleVerifyMerkle = () => {
    setIsVerifyingProof(true);
    setTimeout(() => {
      setIsVerifyingProof(false);
      setLastVerifiedMerkleRoot('0x' + Math.random().toString(16).substring(2, 10) + '...89f4');
      setActiveKafkaOffset(prev => prev + 1);
    }, 600);
  };

  return (
    <div id="luminax-strategic-resources-governance" className="w-full bg-slate-950 text-slate-100 rounded-2xl border border-emerald-500/25 shadow-2xl overflow-hidden font-sans">
      {/* Cabecera Principal */}
      <div className="bg-gradient-to-r from-slate-950 via-emerald-950/40 to-slate-950 border-b border-emerald-500/20 p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400">
                <ShieldCheck className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                    Plataforma de Gobernanza y Trazabilidad de Recursos Estratégicos Luminax
                  </h1>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-semibold">
                    Soberanía Fiscal & Privacidad del 'Yo'
                  </span>
                </div>
                <p className="text-sm text-slate-400 mt-1 max-w-2xl">
                  Orquestación integral para la soberanía fiscal, cálculo dinámico de regalías y trazabilidad inmutable de minerales críticos, hidrocarburos y superconductores, operando como un Espejo Ético desacoplado.
                </p>
              </div>
            </div>
          </div>

          {/* Métricas en Tiempo Real */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-slate-900/90 border border-emerald-500/30 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-xs text-emerald-300 mb-1">
                <Radio className="w-3.5 h-3.5" />
                <span>Filtro de Frecuencia</span>
              </div>
              <div className="text-lg font-bold text-emerald-400 font-mono flex items-baseline gap-1">
                {frequencyLevel}% <span className="text-[10px] text-slate-400 font-normal">Paso de Datos</span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                <Server className="w-3.5 h-3.5 text-cyan-400" />
                <span>AWS Outposts K8s</span>
              </div>
              <div className="text-lg font-bold text-cyan-300 font-mono">
                {outpostLatencyMs} <span className="text-[10px] text-slate-400">ms (gRPC)</span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 col-span-2 sm:col-span-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Espejo Ético</span>
              </div>
              <div className="text-lg font-bold text-amber-300 font-mono">
                0 <span className="text-[10px] text-slate-400">Intenciones Guardadas</span>
              </div>
            </div>
          </div>
        </div>

        {/* Barra de Navegación de Micro-Frontends */}
        <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-slate-800">
          <button
            id="tab-frequency-filter"
            onClick={() => setActiveTab('FREQUENCY_FILTER')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'FREQUENCY_FILTER'
                ? "bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Radio className="w-4 h-4" />
            Filtro de Frecuencia & Espejo Ético
          </button>

          <button
            id="tab-royalty-engine"
            onClick={() => setActiveTab('ROYALTY_ENGINE')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'ROYALTY_ENGINE'
                ? "bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <DollarSign className="w-4 h-4" />
            Cálculo de Regalías & Aranceles
          </button>

          <button
            id="tab-event-sourcing"
            onClick={() => setActiveTab('EVENT_SOURCING')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'EVENT_SOURCING'
                ? "bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Database className="w-4 h-4" />
            Trazabilidad Inmutable & Kafka
          </button>

          <button
            id="tab-customs-ciud"
            onClick={() => setActiveTab('CUSTOMS_CIUD')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'CUSTOMS_CIUD'
                ? "bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <FileText className="w-4 h-4" />
            Manifiestos & Armonización CIUD
          </button>

          <button
            id="tab-zero-trust-abac"
            onClick={() => setActiveTab('ZERO_TRUST_ABAC')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'ZERO_TRUST_ABAC'
                ? "bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Key className="w-4 h-4" />
            Zero Trust & Keycloak ABAC
          </button>

          <button
            id="tab-hybrid-k8s"
            onClick={() => setActiveTab('HYBRID_K8S')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'HYBRID_K8S'
                ? "bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Server className="w-4 h-4" />
            Nube Híbrida (AWS Outposts K8s)
          </button>

          <button
            id="tab-roadmap-9-phases"
            onClick={() => setActiveTab('ROADMAP_9_PHASES')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'ROADMAP_9_PHASES'
                ? "bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <TrendingUp className="w-4 h-4" />
            Roadmap 9 Fases
          </button>
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="p-6 md:p-8 space-y-6">

        {/* 1. MÓDULO FILTRO DE FRECUENCIA & PRIVACIDAD DEL 'YO' */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Radio className="w-5 h-5 text-emerald-400" />
                    Filtro de Frecuencia: Soberanía de Datos y Privacidad del 'Yo'
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Control granular sobre el ancho de banda y nivel de exposición de los datos emitidos por el usuario hacia el ecosistema. Actúa como un Espejo Ético: procesa ecos de pensamiento en memoria sin persistir intenciones personales.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-slate-400">Modo Espejo Ético:</span>
                  <button
                    id="toggle-privacy-echo-mode"
                    onClick={() => setPrivacyEchoMode(!privacyEchoMode)}
                    className={cn(
                      "px-3 py-1 rounded-full text-xs font-mono font-bold transition-all border",
                      privacyEchoMode
                        ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                        : "bg-slate-800 text-slate-400 border-slate-700"
                    )}
                  >
                    {privacyEchoMode ? "ACTIVO (Cero Persistencia de Intención)" : "DESACTIVADO"}
                  </button>
                </div>
              </div>

              {/* Slider de Filtro de Frecuencia */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-300">Paso de Frecuencia de Telemetría:</span>
                    <span className="font-mono text-emerald-400 font-bold text-sm">{frequencyLevel}%</span>
                  </div>
                  <input
                    id="slider-frequency-level"
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={frequencyLevel}
                    onChange={(e) => setFrequencyLevel(parseInt(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-500">
                    <span>0% (Aislamiento Hermético)</span>
                    <span>50% (Agregación Anónima)</span>
                    <span>100% (Transmisión Plena)</span>
                  </div>

                  <div className="p-3 bg-slate-900/90 rounded-lg border border-slate-800 space-y-1">
                    <div className="text-[10px] font-mono text-slate-400">ESTADO DEL FILTRO:</div>
                    <p className="text-xs text-slate-300">
                      {frequencyLevel <= 25 && "Modo Hermético: Solo hashes criptográficos SHA-256 de verificación viajan por la red. Cero metadatos operativos."}
                      {frequencyLevel > 25 && frequencyLevel <= 70 && "Modo Anónimo Agregado: Los datos de extracción de minerales se agrupan en macro-lotes sin revelar las coordenadas exactas de la bocamina."}
                      {frequencyLevel > 70 && "Modo Transparencia Fiscal: Telemetría de producción continua con certificación X.509 transmitida en tiempo real a la DIAN."}
                    </p>
                  </div>
                </div>

                {/* Espectro Visual de Ecos y Supresión de Ruido */}
                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-300">Tolerancia a Inferencia de Intención:</span>
                    <span className="font-mono text-cyan-400 font-bold">{noiseTolerance} dB</span>
                  </div>
                  <input
                    id="slider-noise-tolerance"
                    type="range"
                    min="3"
                    max="30"
                    step="1"
                    value={noiseTolerance}
                    onChange={(e) => setNoiseTolerance(parseInt(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-500">
                    <span>3 dB (Estricto ZKP)</span>
                    <span>15 dB (Equilibrado)</span>
                    <span>30 dB (Alta Permisividad)</span>
                  </div>

                  <div className="p-3 bg-slate-900/90 rounded-lg border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>DESACOPLAMIENTO DE IDENTIDAD:</span>
                      <span className="text-emerald-400 font-bold">100% GARANTIZADO</span>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full rounded-full transition-all"
                        style={{ width: `${100 - (frequencyLevel * 0.3)}%` }}
                      ></div>
                    </div>
                    <p className="text-[10px] text-slate-400">
                      La capa de transporte gRPC descarta los identificadores de sesión antes de serializar hacia el bus Kafka.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. MÓDULO CÁLCULO DINÁMICO DE REGALÍAS & ARANCELES */}
        {activeTab === 'ROYALTY_ENGINE' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <DollarSign className="w-5 h-5 text-emerald-400" />
                    Motor Configurable de Cálculo de Regalías, Aranceles y Tarifas
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Modelado algorítmico de liquidación fiscal con sobretasa por precios extraordinarios internacionales y compensación por descarbonización.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-400">Recurso:</span>
                  <select
                    id="select-strategic-resource"
                    value={selectedResourceCode}
                    onChange={(e) => {
                      const code = e.target.value;
                      setSelectedResourceCode(code);
                      const res = strategicResources.find(r => r.code === code);
                      if (res) setCurrentMarketPrice(res.baseMarketPriceUsd);
                    }}
                    className="bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded-lg px-3 py-2 outline-none font-mono"
                  >
                    {strategicResources.map((res) => (
                      <option key={res.code} value={res.code}>
                        {res.name} ({res.category})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Parámetros de Entrada de la Transacción */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-[10px] font-mono text-slate-500 block">VOLUMEN EXTRAÍDO / DECLARADO:</span>
                  <div className="flex items-center gap-2">
                    <input
                      id="input-extraction-volume"
                      type="number"
                      value={extractionVolume}
                      onChange={(e) => setExtractionVolume(Math.max(1, parseFloat(e.target.value) || 0))}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs font-mono text-white outline-none"
                    />
                  </div>
                  <span className="text-[10px] text-slate-400">{selectedResource.unit}</span>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-[10px] font-mono text-slate-500 block">PRECIO INTERNACIONAL ÍNDICE:</span>
                  <div className="flex items-center gap-2">
                    <input
                      id="input-market-price"
                      type="number"
                      value={currentMarketPrice}
                      onChange={(e) => setCurrentMarketPrice(Math.max(0.1, parseFloat(e.target.value) || 0))}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs font-mono text-white outline-none"
                    />
                  </div>
                  <span className="text-[10px] text-slate-400">USD por {selectedResource.unit}</span>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-[10px] font-mono text-slate-500 block">ARANCEL ADUANERO DIAN (%):</span>
                  <div className="flex items-center gap-2">
                    <input
                      id="input-dian-tariff"
                      type="number"
                      step="0.1"
                      value={dianCustomsTariffPct}
                      onChange={(e) => setDianCustomsTariffPct(parseFloat(e.target.value) || 0)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs font-mono text-white outline-none"
                    />
                  </div>
                  <span className="text-[10px] text-slate-400">Gravamen a la Exportación</span>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <span className="text-[10px] font-mono text-slate-500 block">CRÉDITO VERDE / ESG (%):</span>
                  <div className="flex items-center gap-2">
                    <input
                      id="input-green-credit"
                      type="number"
                      step="0.1"
                      value={greenSustainabilityCreditPct}
                      onChange={(e) => setGreenSustainabilityCreditPct(parseFloat(e.target.value) || 0)}
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs font-mono text-white outline-none"
                    />
                  </div>
                  <span className="text-[10px] text-emerald-400">Deducción Huella de Carbono</span>
                </div>
              </div>

              {/* Desglose de Liquidación Fiscal Soberana */}
              <div className="mt-6 p-5 bg-slate-950 rounded-xl border border-emerald-500/30 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-850 pb-3">
                  <div className="flex items-center gap-2">
                    <Scale className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                      Liquidación Fiscal Soberana ({selectedResource.code})
                    </span>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-800/60">
                    Tasa Efectiva: {royaltyCalculation.effectiveTaxRatePct}%
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">Valor Bruto de Extracción:</span>
                    <span className="font-mono text-white font-bold text-sm">
                      ${royaltyCalculation.grossValueUsd.toLocaleString()} USD
                    </span>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">Regalía Base ({selectedResource.royaltyBasePct}%):</span>
                    <span className="font-mono text-emerald-400 font-bold text-sm">
                      ${royaltyCalculation.baseRoyaltyUsd.toLocaleString()} USD
                    </span>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">Sobretasa Precios Extraordinarios:</span>
                    <span className="font-mono text-amber-400 font-bold text-sm">
                      ${royaltyCalculation.windfallSurchargeUsd.toLocaleString()} USD
                    </span>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">Total Recaudo Soberano Neto:</span>
                    <span className="font-mono text-cyan-300 font-bold text-sm">
                      ${royaltyCalculation.netFiscalRevenueUsd.toLocaleString()} USD
                    </span>
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 leading-relaxed pt-2 border-t border-slate-850">
                  Fórmula aplicada: <code className="text-emerald-400 font-mono">Total = (Volumen × P_Index × %RegaliaBase) + Windfall_Surcharge + Arancel_DIAN - Credito_Verde</code>. Todos los eventos de cálculo son despachados al tópico Kafka inmutable con partición territorial de PostgreSQL.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. MÓDULO TRAZABILIDAD INMUTABLE & EVENT SOURCING */}
        {activeTab === 'EVENT_SOURCING' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Database className="w-5 h-5 text-emerald-400" />
                    Motor de Trazabilidad Inmutable (Event Sourcing & Apache Kafka)
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Registro auditable con pruebas criptográficas Merkle Tree. Cada movimiento fiscal o físico es un evento inmutable particionado en PostgreSQL y distribuido en Kafka.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-slate-400">Offset Kafka: #{activeKafkaOffset}</span>
                  <button
                    id="btn-verify-merkle-proof"
                    onClick={handleVerifyMerkle}
                    disabled={isVerifyingProof}
                    className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-all flex items-center gap-2 shadow-md shadow-emerald-500/20"
                  >
                    <RefreshCw className={cn("w-3.5 h-3.5", isVerifyingProof && "animate-spin")} />
                    {isVerifyingProof ? "Verificando Merkle Root..." : "Auditar Prueba Criptográfica"}
                  </button>
                </div>
              </div>

              {/* Registro Inmutable de Eventos */}
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 font-mono text-[10px] uppercase border-b border-slate-800">
                    <tr>
                      <th className="p-3">ID Evento</th>
                      <th className="p-3">Marca de Tiempo (UTC)</th>
                      <th className="p-3">Tópico Kafka</th>
                      <th className="p-3">Recurso & Volumen</th>
                      <th className="p-3">Acción Fiscal</th>
                      <th className="p-3">Firma HSM X.509</th>
                      <th className="p-3">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    {eventLogs.map((evt) => (
                      <tr key={evt.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="p-3 font-bold text-emerald-400">{evt.id}</td>
                        <td className="p-3 text-slate-300">{evt.timestamp}</td>
                        <td className="p-3 text-cyan-300">{evt.topic}</td>
                        <td className="p-3 text-white">
                          {evt.resourceCode} ({evt.volume} U)
                        </td>
                        <td className="p-3 text-slate-300">{evt.eventAction}</td>
                        <td className="p-3 text-slate-400">{evt.cryptoSignature}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            {evt.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Raíz Merkle de Auditoría */}
              <div className="mt-6 p-4 bg-slate-950 rounded-xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <Key className="w-4 h-4 text-amber-400" />
                  <span className="text-slate-400">RAÍZ MERKLE COMPROMETIDA EN BLOQUE:</span>
                  <span className="text-white font-bold">{lastVerifiedMerkleRoot}</span>
                </div>
                <div className="text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Consenso Zero Trust Validado</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. MÓDULO MANIFIESTOS & ARMONIZACIÓN CIUD */}
        {activeTab === 'CUSTOMS_CIUD' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="pb-4 border-b border-slate-800">
                <h3 className="text-base font-semibold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-emerald-400" />
                  Gestión Integral de Manifiestos Aduaneros y Armonización de Códigos CIUD
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Estandarización y compatibilidad directa entre la Clasificación Industrial Uniforme (CIUD), Códigos Arancelarios del Sistema Armonizado (HS) y conectores DIAN.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                {strategicResources.map((res) => (
                  <div key={res.code} className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                      <span className="text-xs font-bold text-white font-mono">{res.name}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-850 text-cyan-300 border border-slate-700">
                        {res.category}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                      <div className="p-2.5 bg-slate-900 rounded border border-slate-800">
                        <span className="text-[10px] text-slate-500 block">CÓDIGO ARANCELARIO (HS):</span>
                        <span className="text-emerald-400 font-bold">{res.hsCode}</span>
                      </div>
                      <div className="p-2.5 bg-slate-900 rounded border border-slate-800">
                        <span className="text-[10px] text-slate-500 block">CÓDIGO CIUD LUMINAX:</span>
                        <span className="text-amber-300 font-bold">{res.ciudCode}</span>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800 text-[11px] space-y-1">
                      <div className="text-[10px] font-mono text-slate-400">YACIMIENTO / ORIGEN CERTIFICADO:</div>
                      <p className="text-slate-300 font-semibold">{res.originDeposit}</p>
                      <div className="text-[10px] text-slate-500 flex justify-between pt-1">
                        <span>Firma Manifiesto: UBL 2.1 XML</span>
                        <span className="text-emerald-400 font-mono">Inspección No Intrusiva OK</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 5. MÓDULO ZERO TRUST & KEYCLOAK ABAC */}
        {activeTab === 'ZERO_TRUST_ABAC' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Key className="w-5 h-5 text-emerald-400" />
                    Identidad Digital y Control de Acceso Basado en Atributos (ABAC) & Keycloak
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Autenticación federada OpenID Connect con tokens JWT cifrados, MFA FIDO2 y evaluación continua de políticas Zero Trust.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-400">Rol Activo:</span>
                  <select
                    id="select-user-role"
                    value={currentRole}
                    onChange={(e) => setCurrentRole(e.target.value as any)}
                    className="bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded-lg px-3 py-2 outline-none font-mono"
                  >
                    <option value="AUDITOR_FISCAL_DIAN">Auditor Fiscal DIAN (Acceso Total a Regalías)</option>
                    <option value="SUPERVISOR_OPERATIVO">Supervisor Operativo (Telemetría de Mina)</option>
                    <option value="OFICIAL_ADUANERO">Oficial Aduanero (Aprobación Manifiestos)</option>
                    <option value="OBSERVADOR_ETICO">Observador Ético (Solo Lectura de Ecos)</option>
                  </select>
                </div>
              </div>

              {/* Visor de Token JWT & Políticas ABAC */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-850">
                    <span className="text-xs font-bold text-white font-mono">TOKEN JWT DECODIFICADO (KEYCLOAK)</span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded">
                      Firma RS256 Validada
                    </span>
                  </div>

                  <pre className="p-3.5 bg-slate-900 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto leading-relaxed">
{`{
  "iss": "https://auth.luminax.gov/auth/realms/sovereign",
  "sub": "usr_88194_auditor_soberano",
  "realm_access": {
    "roles": ["${currentRole}", "MFA_VERIFIED"]
  },
  "attributes": {
    "data_clearance": "${dataClearance}",
    "mfa_method": "${mfaStatus}",
    "jurisdiction": "CO-SVR-REG-2026",
    "frequency_pass_enabled": true
  },
  "exp": 1756951200
}`}
                  </pre>
                </div>

                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-4">
                  <h4 className="text-xs font-bold text-white font-mono uppercase tracking-wider">
                    Políticas de Acceso Zero Trust Aplicadas:
                  </h4>

                  <div className="space-y-3 text-xs">
                    <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-white block">Aislamiento de Cifrado en Reposo</span>
                        <p className="text-[11px] text-slate-400">
                          Bases de datos PostgreSQL particionadas cifradas con llaves AES-256 gestionadas en CloudHSM virtual.
                        </p>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-white block">Evaluación de Contexto ABAC</span>
                        <p className="text-[11px] text-slate-400">
                          Las solicitudes fuera del rango de IP del centro de comando minero son rechazadas de forma determinista.
                        </p>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-white block">Privacidad del Yo Activa</span>
                        <p className="text-[11px] text-slate-400">
                          Ninguna consulta analítica almacena el historial de búsquedas ni la intención del operador.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. MÓDULO NUBE HÍBRIDA (AWS OUTPOSTS K8S) */}
        {activeTab === 'HYBRID_K8S' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Server className="w-5 h-5 text-emerald-400" />
                    Arquitectura de Nube Híbrida: Kubernetes en AWS Outposts
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Soberanía y localidad de datos críticos con microservicios Go + gRPC desplegados en hardware on-premise, con escalamiento elástico a nube pública.
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveK8sCluster('AWS_OUTPOSTS_ON_PREM')}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-mono transition-all",
                      activeK8sCluster === 'AWS_OUTPOSTS_ON_PREM'
                        ? "bg-emerald-500 text-slate-950 font-bold"
                        : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                    )}
                  >
                    AWS Outposts (Soberano On-Prem)
                  </button>
                  <button
                    onClick={() => setActiveK8sCluster('PUBLIC_ELASTIC_CLOUD')}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-mono transition-all",
                      activeK8sCluster === 'PUBLIC_ELASTIC_CLOUD'
                        ? "bg-emerald-500 text-slate-950 font-bold"
                        : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                    )}
                  >
                    Elastic Public Pods (Cargas No Sensibles)
                  </button>
                </div>
              </div>

              {/* Topology de Microservicios Go / gRPC */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white font-mono">GO gRPC ENGINE</span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded">
                      Protocol Buffers v3
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Microservicios de alto rendimiento escritos en Golang para el cálculo concurrente de regalías y transacciones con latencia de 1.2ms.
                  </p>
                  <div className="p-2.5 bg-slate-900 rounded text-[10px] font-mono text-cyan-300 border border-slate-800">
                    rpc CalculateRoyalties(RoyaltyRequest) returns (RoyaltyResponse);
                  </div>
                </div>

                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white font-mono">POSTGRESQL PARTITIONING</span>
                    <span className="text-[10px] font-mono text-amber-400 bg-amber-950 px-2 py-0.5 rounded">
                      Partición Territorial
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Tablas transaccionales particionadas por año fiscal y jurisdicción geográfica de los yacimientos mineros e hidrocarburos.
                  </p>
                  <div className="p-2.5 bg-slate-900 rounded text-[10px] font-mono text-slate-300 border border-slate-800">
                    PARTITION BY RANGE (extract_date, region_code);
                  </div>
                </div>

                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white font-mono">MODULE FEDERATION</span>
                    <span className="text-[10px] font-mono text-purple-400 bg-purple-950 px-2 py-0.5 rounded">
                      Webpack Micro-frontends
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Desacoplamiento total de la interfaz en micro-frontends independientes: MFE de Regalías, MFE de Auditoría y MFE de Telemetría.
                  </p>
                  <div className="p-2.5 bg-slate-900 rounded text-[10px] font-mono text-purple-300 border border-slate-800">
                    remotes: &#123; tariffMfe: 'tariff@https://...' &#125;
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 7. MÓDULO ROADMAP 9 FASES */}
        {activeTab === 'ROADMAP_9_PHASES' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="pb-4 border-b border-slate-800">
                <h3 className="text-base font-semibold text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                  Roadmap Estratégico de Implementación (9 Fases de Evolución)
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Plan integral de desarrollo desde la conceptualización ética hasta la operación continua DevSecOps en nube híbrida.
                </p>
              </div>

              <div className="space-y-3 mt-6">
                {[
                  {
                    phase: '1',
                    title: 'Fase de Conceptualización y Diseño Ético',
                    desc: 'Talleres intensivos para desglosar requisitos, modelar los datos, definir flujos de proceso y establecer los principios de "Privacidad Ética (Acting as a Mirror)" y "Privacidad del Yo".',
                    status: 'COMPLETADO',
                    color: 'text-emerald-400 border-emerald-500/30'
                  },
                  {
                    phase: '2',
                    title: 'Diseño e Implementación de la Arquitectura de Seguridad',
                    desc: 'Establecimiento del "Zero Trust Model", configuración de Keycloak, diseño de la gestión de claves (KMS) y tokens (JWT) con MFA.',
                    status: 'COMPLETADO',
                    color: 'text-emerald-400 border-emerald-500/30'
                  },
                  {
                    phase: '3',
                    title: 'Desarrollo de Microservicios Fundamentales',
                    desc: 'Construcción de servicios Go/gRPC para autenticación, autorización, gestión de transacciones críticas, motor de reglas de cálculo y gestión de datos maestros (CIUD).',
                    status: 'EN PRODUCCIÓN',
                    color: 'text-emerald-400 border-emerald-500/30'
                  },
                  {
                    phase: '4',
                    title: 'Implementación de la Plataforma de Datos Escalable',
                    desc: 'Configuración de PostgreSQL para datos transaccionales particionados y Apache Kafka para el registro inmutable de eventos (Event Sourcing) y analítica en tiempo real.',
                    status: 'ACTIVO',
                    color: 'text-cyan-400 border-cyan-500/30'
                  },
                  {
                    phase: '5',
                    title: 'Desarrollo de la Interfaz de Usuario y Experiencia (UI/UX)',
                    desc: 'Construcción de los micro-frontends con React.js, priorizando la usabilidad, la visualización de datos complejos y la implementación del "Filtro de Frecuencia".',
                    status: 'ACTIVO',
                    color: 'text-cyan-400 border-cyan-500/30'
                  },
                  {
                    phase: '6',
                    title: 'Integración y Conectividad Externa',
                    desc: 'Desarrollo de APIs seguras (gRPC/REST) y conectores para sistemas regulatorios externos (ej. DIAN) y cadenas de suministro basadas en blockchain.',
                    status: 'INTEGRADO',
                    color: 'text-amber-400 border-amber-500/30'
                  },
                  {
                    phase: '7',
                    title: 'Pruebas Exhaustivas y Auditorías de Conformidad',
                    desc: 'Ejecución de pruebas de carga, estrés, seguridad (pentesting), auditorías de código y validación de cumplimiento normativo aduanero.',
                    status: 'EN AUDITORÍA',
                    color: 'text-amber-400 border-amber-500/30'
                  },
                  {
                    phase: '8',
                    title: 'Despliegue en Entorno de Nube Híbrida y DevSecOps',
                    desc: 'Automatización de CI/CD via GitLab CI, configuración de monitoreo avanzado en AWS Outposts K8s, logging centralizado y establecimiento de SLAs.',
                    status: 'DESPLEGADO',
                    color: 'text-purple-400 border-purple-500/30'
                  },
                  {
                    phase: '9',
                    title: 'Capacitación del Cliente y Adopción Sostenible',
                    desc: 'Formación técnica y funcional del equipo institucional, soporte continuo y evolución de la plataforma hacia nuevos minerales críticos.',
                    status: 'EN EJECUCIÓN',
                    color: 'text-purple-400 border-purple-500/30'
                  }
                ].map((item) => (
                  <div key={item.phase} className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-start gap-4">
                    <span className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center font-bold text-sm font-mono text-white shrink-0 border border-slate-700">
                      {item.phase}
                    </span>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs md:text-sm font-semibold text-white">{item.title}</h4>
                        <span className={cn("text-[10px] font-mono px-2 py-0.5 rounded border", item.color)}>
                          {item.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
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
