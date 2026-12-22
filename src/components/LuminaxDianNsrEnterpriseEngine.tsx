import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Shield,
  ShieldCheck,
  Cpu,
  Zap,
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
  Workflow
} from 'lucide-react';
import { cn } from '../lib/utils';

type ActiveEngineTab = 'WSDL_DIAN' | 'ERC1400_RWA' | 'AI_RISK_LTV' | 'EVENT_ISOLATION' | 'HYBRID_RAG' | 'ROADMAP_ORATORY';

interface DianInvoiceRecord {
  cufe: string;
  invoiceNumber: string;
  emitterName: string;
  payerName: string;
  nominalValueCop: number;
  nominalValueUsd: number;
  issueDate: string;
  dueDate: string;
  dianStatus: 'VALIDADO_DIAN' | 'EN_PROCESAMIENTO_WSDL' | 'RECHAZADO';
  tokenizedStatus: 'TOKENIZADO_ERC1400' | 'LISTO_PARA_MINT' | 'EN_AUDITORIA';
  spvContract: string;
  calculatedLtv: number;
  sha256Signature: string;
}

export const LuminaxDianNsrEnterpriseEngine: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveEngineTab>('WSDL_DIAN');

  // 1. WSDL DIAN & SHA-256 HSM
  const [isWsdlConnecting, setIsWsdlConnecting] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<number>(0);
  const [hsmKeyStatus, setHsmKeyStatus] = useState<'PROTECTED_HARDWARE' | 'ROTATING' | 'READY'>('PROTECTED_HARDWARE');
  const [lastCufeSignature, setLastCufeSignature] = useState<string>('a8f9c47e8b21109dc7613e5b389f41d06e23b1859c20a94d8e12f0739c941e7a');
  const [wsdlResponseTime, setWsdlResponseTime] = useState<number>(7.2); // ms

  // 2. TOKENIZACIÓN ERC-1400 RWA
  const [targetL2Network, setTargetL2Network] = useState<'POLYGON_POS' | 'COSMOS_IBC' | 'ARBITRUM_ONE'>('POLYGON_POS');
  const [partitionType, setPartitionType] = useState<'SENIOR_TRANCHE' | 'MEZZANINE' | 'JUNIOR_EQUITY'>('SENIOR_TRANCHE');
  const [tokenizedAmount, setTokenizedAmount] = useState<number>(1450000); // USD
  const [isMintingToken, setIsMintingToken] = useState(false);

  // 3. MOTOR DE RIESGO DE IA & AJUSTE DINÁMICO DE LTV
  const [payerCreditScore, setPayerCreditScore] = useState<number>(885);
  const [sectorVolatility, setSectorVolatility] = useState<number>(14); // %
  const [dsoDays, setDsoDays] = useState<number>(38); // Días de rotación de cartera (DSO)
  const [macroLiquidityIndex, setMacroLiquidityIndex] = useState<number>(92); // %

  // 4. EVENT PAYLOAD ISOLATION (KAFKA + PYTHON BYTESIO)
  const [kafkaOffset, setKafkaOffset] = useState<number>(498214);
  const [bytesIoBufferMemory, setBytesIoBufferMemory] = useState<number>(0.0); // 0 bytes persistidos
  const [gdprComplianceScore, setGdprComplianceScore] = useState<number>(100);

  // 5. HYBRID RAG (PINECONE + TIMESCALEDB)
  const [ragQuery, setRagQuery] = useState<string>('Resolución 000165 de 2023 sobre factoring de títulos valores en RADIAN');
  const [isSearchingRag, setIsSearchingRag] = useState<boolean>(false);
  const [ragFidelity, setRagFidelity] = useState<number>(96.4); // %

  // 6. ROADMAP & MIRROR-ACTING ORATORY
  const [pitchStage, setPitchStage] = useState<'PITCH_OPENING' | 'STRATEGIC_PAUSE' | 'COMMITTEE_OBJECTION' | 'SOVEREIGN_CLOSING'>('STRATEGIC_PAUSE');
  const [fftPauseDuration, setFftPauseDuration] = useState<number>(3.2); // Segundos de silencio
  const [retainedEnergyRatio, setRetainedEnergyRatio] = useState<number>(65); // 65% retenido, 35% proyectado
  const [selectedSnippet, setSelectedSnippet] = useState<'PRISMA_SINGLETON' | 'BYTESIO_STREAM' | 'KAFKA_REFERENTIAL'>('PRISMA_SINGLETON');

  // Mock Facturas Electrónicas
  const invoicesList: DianInvoiceRecord[] = useMemo(() => [
    {
      invoiceNumber: 'FE-LMNX-2026-9041',
      cufe: 'a8f9c47e8b21109dc7613e5b389f41d06e23b1859c20a94d8e12f0739c941e7a',
      emitterName: 'Grupo Industrial Minero & Energético S.A.S.',
      payerName: 'Consorcio Cuprífero Andino E.S.P.',
      nominalValueCop: 3850000000,
      nominalValueUsd: 962500,
      issueDate: '2026-08-28',
      dueDate: '2026-11-26',
      dianStatus: 'VALIDADO_DIAN',
      tokenizedStatus: 'TOKENIZADO_ERC1400',
      spvContract: '0x71C...8e9A_SPV_COL',
      calculatedLtv: 86.5,
      sha256Signature: 'X.509 HSM Sovereign SHA256withRSA-4096'
    },
    {
      invoiceNumber: 'FE-LMNX-2026-9042',
      cufe: '7d32e185ab90432f8101cd663bfa2384a5118943e9a0c32b55f1013498a9bc71',
      emitterName: 'AgroTech Exportaciones Premium del Pacífico',
      payerName: 'Global Commodities Trading Hub Zurich',
      nominalValueCop: 1980000000,
      nominalValueUsd: 495000,
      issueDate: '2026-09-01',
      dueDate: '2026-10-31',
      dianStatus: 'VALIDADO_DIAN',
      tokenizedStatus: 'LISTO_PARA_MINT',
      spvContract: '0x43F...22bC_SPV_INT',
      calculatedLtv: 89.0,
      sha256Signature: 'X.509 HSM Sovereign SHA256withRSA-4096'
    },
    {
      invoiceNumber: 'FE-LMNX-2026-9043',
      cufe: '9bc54320fa189c4d281938504a7e91238491cba0e9481230d9a8c715b948a201',
      emitterName: 'Infraestructura Tecnológica Lumina Corp',
      payerName: 'Alianza Fiduciaria Bancaria Nacional',
      nominalValueCop: 5200000000,
      nominalValueUsd: 1300000,
      issueDate: '2026-09-02',
      dueDate: '2026-12-02',
      dianStatus: 'VALIDADO_DIAN',
      tokenizedStatus: 'EN_AUDITORIA',
      spvContract: '0x99A...14eF_SPV_FID',
      calculatedLtv: 91.2,
      sha256Signature: 'X.509 HSM Sovereign SHA256withRSA-4096'
    }
  ], []);

  const currentInvoice = invoicesList[selectedInvoice];

  // Cálculo Dinámico de LTV mediante IA
  const calculatedAiLtv = useMemo(() => {
    // Base 80%
    const scoreFactor = ((payerCreditScore - 700) / 200) * 8; // hasta +8%
    const volatilityPenalty = (sectorVolatility / 30) * 6; // hasta -6%
    const dsoFactor = dsoDays <= 45 ? +3 : -3;
    const liquidityBonus = (macroLiquidityIndex / 100) * 4; // hasta +4%

    const ltv = 78 + scoreFactor - volatilityPenalty + dsoFactor + liquidityBonus;
    return Math.min(94, Math.max(65, +ltv.toFixed(1)));
  }, [payerCreditScore, sectorVolatility, dsoDays, macroLiquidityIndex]);

  // Simulación de envío WSDL
  const handleTestWsdlTransmission = () => {
    setIsWsdlConnecting(true);
    setTimeout(() => {
      setIsWsdlConnecting(false);
      setWsdlResponseTime(+(6.8 + Math.random() * 0.8).toFixed(1));
      setKafkaOffset(prev => prev + 1);
    }, 600);
  };

  // Simulación de Minting ERC-1400
  const handleMintErc1400 = () => {
    setIsMintingToken(true);
    setTimeout(() => {
      setIsMintingToken(false);
    }, 800);
  };

  return (
    <div id="luminax-dian-nsr-enterprise-engine" className="w-full bg-slate-950 text-slate-100 rounded-2xl border border-emerald-500/25 shadow-2xl overflow-hidden font-sans">
      {/* Cabecera Principal del Motor DIAN-NSR */}
      <div className="bg-gradient-to-r from-slate-950 via-emerald-950/40 to-slate-950 border-b border-emerald-500/20 p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400">
                <FileCheck className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                    Luminax DIAN-NSR Enterprise Engine
                  </h1>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-semibold">
                    WSDL UBL 2.1 & ERC-1400
                  </span>
                </div>
                <p className="text-sm text-slate-400 mt-1 max-w-2xl">
                  Arquitectura de facturación electrónica soberana con tokenización de activos reales (RWA) de alta frecuencia. Aislamiento de payload en memoria, latencia de 7.2ms y firma digital X.509 en HSM.
                </p>
              </div>
            </div>
          </div>

          {/* Indicadores Clave de Desempeño y Latencia */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-slate-900/90 border border-emerald-500/30 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-xs text-emerald-300 mb-1">
                <Zap className="w-3.5 h-3.5" />
                <span>Latencia WSDL</span>
              </div>
              <div className="text-lg font-bold text-emerald-400 font-mono flex items-baseline gap-1">
                {wsdlResponseTime} <span className="text-[10px] text-slate-400 font-normal">ms (AWS Lambda)</span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>GDPR / Payload Isolation</span>
              </div>
              <div className="text-lg font-bold text-cyan-300 font-mono">
                {bytesIoBufferMemory} <span className="text-[10px] text-slate-400">Bytes en Disco</span>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 col-span-2 sm:col-span-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>Fidelidad HybridRAG</span>
              </div>
              <div className="text-lg font-bold text-amber-300 font-mono">
                {ragFidelity}% <span className="text-[10px] text-slate-400">Auditoría</span>
              </div>
            </div>
          </div>
        </div>

        {/* Barra de Pestañas del Sistema */}
        <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-slate-800">
          <button
            id="tab-wsdl-dian"
            onClick={() => setActiveTab('WSDL_DIAN')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'WSDL_DIAN'
                ? "bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <FileText className="w-4 h-4" />
            Conector WSDL DIAN & Firma HSM
          </button>

          <button
            id="tab-erc1400-rwa"
            onClick={() => setActiveTab('ERC1400_RWA')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'ERC1400_RWA'
                ? "bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Layers className="w-4 h-4" />
            Tokenización ERC-1400 & SPVs
          </button>

          <button
            id="tab-ai-risk-ltv"
            onClick={() => setActiveTab('AI_RISK_LTV')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'AI_RISK_LTV'
                ? "bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Scale className="w-4 h-4" />
            Motor de Riesgo IA (Ajuste LTV)
          </button>

          <button
            id="tab-event-isolation"
            onClick={() => setActiveTab('EVENT_ISOLATION')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'EVENT_ISOLATION'
                ? "bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Workflow className="w-4 h-4" />
            Event Payload Isolation (GDPR)
          </button>

          <button
            id="tab-hybrid-rag"
            onClick={() => setActiveTab('HYBRID_RAG')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'HYBRID_RAG'
                ? "bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Search className="w-4 h-4" />
            HybridRAG (Pinecone + TimescaleDB)
          </button>

          <button
            id="tab-roadmap-oratory"
            onClick={() => setActiveTab('ROADMAP_ORATORY')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'ROADMAP_ORATORY'
                ? "bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <TrendingUp className="w-4 h-4" />
            Roadmap 2026-2030 & Oratoria
          </button>
        </div>
      </div>

      {/* Contenido de Cada Módulo */}
      <div className="p-6 md:p-8 space-y-6">

        {/* 1. MÓDULO WSDL DIAN & FIRMA HSM */}
        {activeTab === 'WSDL_DIAN' && (
          <div className="space-y-6">
            {/* Panel de Control del Emisor y Validación */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-slate-300">Seleccionar Factura Electrónica UBL 2.1:</span>
                  <div className="flex gap-2">
                    {invoicesList.map((inv, idx) => (
                      <button
                        key={inv.invoiceNumber}
                        onClick={() => setSelectedInvoice(idx)}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-xs font-mono transition-all",
                          selectedInvoice === idx
                            ? "bg-emerald-500 text-slate-950 font-bold"
                            : "bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
                        )}
                      >
                        {inv.invoiceNumber}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    id="btn-test-wsdl-transmission"
                    onClick={handleTestWsdlTransmission}
                    disabled={isWsdlConnecting}
                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-all flex items-center gap-2 disabled:opacity-50 shadow-md shadow-emerald-500/20"
                  >
                    <RefreshCw className={cn("w-3.5 h-3.5", isWsdlConnecting && "animate-spin")} />
                    {isWsdlConnecting ? "Transmitiendo a WSDL DIAN..." : "Transmitir Factura vía WSDL SOAP"}
                  </button>
                </div>
              </div>
            </div>

            {/* Inspección de CUFE y Firma Digital X.509 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Detalle de la Factura y Parámetros UBL */}
              <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Hash className="w-4 h-4 text-emerald-400" />
                    <span className="text-sm font-bold text-white font-mono">{currentInvoice.invoiceNumber}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    DIAN VALIDADO: 100% CONFORME
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono text-slate-500">EMISOR FACTURA:</span>
                    <p className="font-semibold text-white">{currentInvoice.emitterName}</p>
                    <span className="text-[10px] text-slate-400">NIT: 901.849.201-4 • Responsable IVA</span>
                  </div>

                  <div className="p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono text-slate-500">ADQUIRENTE / PAGADOR:</span>
                    <p className="font-semibold text-white">{currentInvoice.payerName}</p>
                    <span className="text-[10px] text-slate-400">NIT: 860.002.964-1 • Gran Contribuyente</span>
                  </div>

                  <div className="p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono text-slate-500">VALOR NOMINAL COP:</span>
                    <p className="font-mono text-emerald-400 font-bold text-sm">
                      ${currentInvoice.nominalValueCop.toLocaleString()} COP
                    </p>
                    <span className="text-[10px] text-slate-400">≈ ${currentInvoice.nominalValueUsd.toLocaleString()} USD (TRM Fija)</span>
                  </div>

                  <div className="p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono text-slate-500">VIGENCIA / VENCIMIENTO:</span>
                    <p className="font-mono text-white">{currentInvoice.issueDate} ➔ {currentInvoice.dueDate}</p>
                    <span className="text-[10px] text-emerald-400 font-medium">Plazo: 90 días comerciales</span>
                  </div>
                </div>

                {/* Código Único de Facturación Electrónica (CUFE) */}
                <div className="p-4 bg-slate-950 rounded-xl border border-emerald-500/20 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                      <Key className="w-3.5 h-3.5" />
                      CUFE (CÓDIGO ÚNICO DE FACTURACIÓN ELECTRÓNICA):
                    </span>
                    <span className="text-slate-500 text-[10px]">SHA-384 / SHA-256 Digest</span>
                  </div>
                  <p className="font-mono text-xs text-slate-300 break-all bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
                    {currentInvoice.cufe}
                  </p>
                  <div className="text-[10px] text-slate-500 flex items-center justify-between">
                    <span>Firma Digital: Certificado X.509 Soberano emitido por Autoridad de Certificación Abierta</span>
                    <span className="text-emerald-400 font-mono">HSM FIPS 140-2 Nivel 3</span>
                  </div>
                </div>
              </div>

              {/* Arquitectura de Conexión WSDL SOAP */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="pb-3 border-b border-slate-800 flex items-center justify-between">
                  <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Server className="w-4 h-4 text-cyan-400" />
                    WSDL Gateway DIAN
                  </h3>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
                    Endpoint Oficial
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                    <div className="text-[10px] font-mono text-slate-400">SERVICIO WSDL ACTIVO:</div>
                    <p className="font-mono text-[11px] text-cyan-300 break-all">
                      https://vpfe.dian.gov.co/WcfDianCustomerServices.svc?wsdl
                    </p>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                    <div className="flex justify-between text-[10px] font-mono">
                      <span className="text-slate-400">MÉTODO SOAP:</span>
                      <span className="text-emerald-400 font-bold">SendBillSync</span>
                    </div>
                    <p className="text-slate-300 text-[11px]">
                      Aislamiento en memoria RAM de AWS Lambda usando Python BytesIO (sin almacenamiento temporal de XML en disco).
                    </p>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                    <div className="flex justify-between text-[10px] font-mono">
                      <span className="text-slate-400">ESTADO RADIAN:</span>
                      <span className="text-amber-400 font-bold">Inscrito como Título Valor</span>
                    </div>
                    <p className="text-slate-400 text-[10px]">
                      Circulación habilitada para factoring electrónico sin riesgo de doble endoso.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. MÓDULO TOKENIZACIÓN ERC-1400 & SPVs */}
        {activeTab === 'ERC1400_RWA' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Layers className="w-5 h-5 text-emerald-400" />
                    Tokenización ERC-1400 vinculada a Vehículos de Propósito Especial (SPVs)
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Estándar de Security Tokens institucionales con particiones de liquidez, cumplimiento normativo on-chain y liquidación atómica en Layer 2.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    id="select-l2-network"
                    value={targetL2Network}
                    onChange={(e) => setTargetL2Network(e.target.value as any)}
                    className="bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded-lg px-3 py-2 outline-none font-mono"
                  >
                    <option value="POLYGON_POS">Polygon PoS (Alta Frecuencia & Bajas Tarifas)</option>
                    <option value="COSMOS_IBC">Cosmos Hub / Osmosis (Interoperabilidad Soberana IBC)</option>
                    <option value="ARBITRUM_ONE">Arbitrum One (EVM Rollup de Máxima Seguridad)</option>
                  </select>
                </div>
              </div>

              {/* Panel de Configuración de Particiones ERC-1400 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                {/* Tranche Senior */}
                <div
                  onClick={() => setPartitionType('SENIOR_TRANCHE')}
                  className={cn(
                    "p-5 rounded-xl border transition-all cursor-pointer space-y-3",
                    partitionType === 'SENIOR_TRANCHE'
                      ? "bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-500/10"
                      : "bg-slate-950 border-slate-800 hover:border-slate-700"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 font-mono">TRANCHE SENIOR (AAA)</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">
                      Retorno 8.5% APY
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Prioridad absoluta de cobro sobre los flujos de la factura validada por DIAN. Protección con sobrecolateral del 115%.
                  </p>
                  <div className="text-[10px] text-slate-500 pt-2 border-t border-slate-800 flex justify-between font-mono">
                    <span>Partición:</span>
                    <span className="text-white font-bold">0x53454e494f5200...</span>
                  </div>
                </div>

                {/* Tranche Mezzanine */}
                <div
                  onClick={() => setPartitionType('MEZZANINE')}
                  className={cn(
                    "p-5 rounded-xl border transition-all cursor-pointer space-y-3",
                    partitionType === 'MEZZANINE'
                      ? "bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-500/10"
                      : "bg-slate-950 border-slate-800 hover:border-slate-700"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-400 font-mono">TRANCHE MEZZANINE (BBB)</span>
                    <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono">
                      Retorno 13.2% APY
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Rendimiento subordinado para fondos de crédito privado con absorción secundaria de impago.
                  </p>
                  <div className="text-[10px] text-slate-500 pt-2 border-t border-slate-800 flex justify-between font-mono">
                    <span>Partición:</span>
                    <span className="text-white font-bold">0x4d455a5a414e00...</span>
                  </div>
                </div>

                {/* Junior Equity */}
                <div
                  onClick={() => setPartitionType('JUNIOR_EQUITY')}
                  className={cn(
                    "p-5 rounded-xl border transition-all cursor-pointer space-y-3",
                    partitionType === 'JUNIOR_EQUITY'
                      ? "bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-500/10"
                      : "bg-slate-950 border-slate-800 hover:border-slate-700"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-400 font-mono">JUNIOR EQUITY (ORIGINADOR)</span>
                    <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded font-mono">
                      Retorno Variable
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Primer tramo de pérdida asumido por el emisor originador, alineando incentivos con los inversores de la SPV.
                  </p>
                  <div className="text-[10px] text-slate-500 pt-2 border-t border-slate-800 flex justify-between font-mono">
                    <span>Partición:</span>
                    <span className="text-white font-bold">0x4a554e494f5200...</span>
                  </div>
                </div>
              </div>

              {/* Emisión y Despliegue On-Chain */}
              <div className="mt-6 p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono text-slate-400">VEHÍCULO DE PROPÓSITO ESPECIAL (SPV):</span>
                    <h4 className="text-sm font-bold text-white mt-0.5">
                      LuminaX RWA Trust Fund I (Contrato {currentInvoice.spvContract})
                    </h4>
                  </div>

                  <button
                    id="btn-mint-erc1400"
                    onClick={handleMintErc1400}
                    disabled={isMintingToken}
                    className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-all flex items-center gap-2"
                  >
                    <Layers className={cn("w-4 h-4", isMintingToken && "animate-spin")} />
                    {isMintingToken ? "Ejecutando Minting ERC-1400..." : `Mintear ${currentInvoice.invoiceNumber} en ${targetL2Network}`}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs pt-3 border-t border-slate-850">
                  <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">Total Liquidez RWA:</span>
                    <span className="font-mono text-emerald-400 font-bold text-sm">$4,850,000 USD</span>
                  </div>
                  <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">Facturas Tokenizadas:</span>
                    <span className="font-mono text-white font-bold text-sm">18 Documentos</span>
                  </div>
                  <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">Velocidad de Liquidación:</span>
                    <span className="font-mono text-cyan-300 font-bold text-sm">2.4 seg (Bloque L2)</span>
                  </div>
                  <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800">
                    <span className="text-[10px] text-slate-500 block">Cumplimiento KYC/AML:</span>
                    <span className="font-mono text-emerald-400 font-bold text-sm">ZKP Verificado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. MÓDULO MOTOR DE RIESGO DE IA & AJUSTE DINÁMICO DE LTV */}
        {activeTab === 'AI_RISK_LTV' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Scale className="w-5 h-5 text-emerald-400" />
                    Motor de Riesgo de IA con Ajuste Dinámico de LTV (Loan-to-Value)
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Evaluación en tiempo real de solvencia crediticia, concentración de cartera y volatilidad sectorial para regular el colateral desembolsado.
                  </p>
                </div>

                <div className="text-xs font-mono text-slate-300 bg-slate-950 px-4 py-2 rounded-lg border border-emerald-500/30">
                  LTV Óptimo Sugerido:{' '}
                  <span className="text-emerald-400 font-bold text-sm">{calculatedAiLtv}%</span>
                </div>
              </div>

              {/* Sliders Interactivos de Simulación de Riesgo */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                {/* Score Crediticio del Pagador */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-300">Score Crediticio del Pagador:</span>
                    <span className="font-mono text-emerald-400 font-bold">{payerCreditScore} / 950</span>
                  </div>
                  <input
                    id="slider-payer-credit-score"
                    type="range"
                    min="650"
                    max="950"
                    step="5"
                    value={payerCreditScore}
                    onChange={(e) => setPayerCreditScore(parseInt(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-500">
                    <span>650 (Riesgo Alto)</span>
                    <span>800 (Institucional)</span>
                    <span>950 (Soberano AAA)</span>
                  </div>
                </div>

                {/* Volatilidad Sectorial */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-300">Volatilidad del Sector Económico:</span>
                    <span className="font-mono text-amber-400 font-bold">{sectorVolatility}%</span>
                  </div>
                  <input
                    id="slider-sector-volatility"
                    type="range"
                    min="5"
                    max="35"
                    step="1"
                    value={sectorVolatility}
                    onChange={(e) => setSectorVolatility(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-500">
                    <span>5% (Servicios Públicos)</span>
                    <span>18% (Minería/Comercio)</span>
                    <span>35% (Alta Frecuencia)</span>
                  </div>
                </div>

                {/* Días de Rotación (DSO) */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-300">Plazo Promedio de Cobro (DSO):</span>
                    <span className="font-mono text-cyan-300 font-bold">{dsoDays} días</span>
                  </div>
                  <input
                    id="slider-dso-days"
                    type="range"
                    min="20"
                    max="90"
                    step="2"
                    value={dsoDays}
                    onChange={(e) => setDsoDays(parseInt(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-500">
                    <span>20 días (Inmediato)</span>
                    <span>45 días (Comercial)</span>
                    <span>90 días (Diferido)</span>
                  </div>
                </div>

                {/* Liquidez Macroeconómica */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-300">Índice de Liquidez Macro:</span>
                    <span className="font-mono text-emerald-400 font-bold">{macroLiquidityIndex}%</span>
                  </div>
                  <input
                    id="slider-macro-liquidity"
                    type="range"
                    min="50"
                    max="100"
                    step="1"
                    value={macroLiquidityIndex}
                    onChange={(e) => setMacroLiquidityIndex(parseInt(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-500">
                    <span>50% (Restricción)</span>
                    <span>80% (Neutral)</span>
                    <span>100% (Expansión)</span>
                  </div>
                </div>
              </div>

              {/* Dictamen del Modelo de Inteligencia Artificial */}
              <div className="mt-6 p-5 bg-slate-950 rounded-xl border border-emerald-500/20 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-emerald-400 font-bold">DICTAMEN DE TESORERÍA DEFI:</span>
                  <span className="text-slate-400">Modelo Reinforcement Learning v2.4</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Para la factura {currentInvoice.invoiceNumber} por valor de ${currentInvoice.nominalValueUsd.toLocaleString()} USD, el algoritmo asigna un desembolso seguro del <strong className="text-emerald-400 font-mono">{calculatedAiLtv}%</strong> (${(currentInvoice.nominalValueUsd * (calculatedAiLtv / 100)).toLocaleString()} USD). El restante {(100 - calculatedAiLtv).toFixed(1)}% queda retenido como fondo de garantía hasta la liquidación total en el banco pagador.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 4. MÓDULO EVENT PAYLOAD ISOLATION (KAFKA + PYTHON BYTESIO) */}
        {activeTab === 'EVENT_ISOLATION' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Workflow className="w-5 h-5 text-cyan-400" />
                    Event Payload Isolation (Cumplimiento GDPR & Habeas Data)
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Arquitectura desacoplada en Kafka donde los eventos transmiten únicamente hashes referenciales y punteros efímeros. Cero datos personales sensibles almacenados en logs.
                  </p>
                </div>

                <div className="text-xs font-mono text-emerald-400 bg-emerald-950/60 px-3 py-1.5 rounded-lg border border-emerald-800/60">
                  Kafka Offset: #{kafkaOffset}
                </div>
              </div>

              {/* Diagrama de Flujo de Aislamiento de Memoria */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center font-bold">1</span>
                    INGESTA EN AWS LAMBDA
                  </div>
                  <h4 className="text-xs font-semibold text-white">Python io.BytesIO en Memoria</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    El archivo XML se decodifica en un stream de bytes en memoria volátil. No se escribe nada en el disco local (/tmp = 0 Bytes).
                  </p>
                  <div className="p-2 bg-slate-900 rounded text-[10px] font-mono text-slate-400 border border-slate-800">
                    payload_stream = io.BytesIO(raw_bytes)
                  </div>
                </div>

                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                    <span className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center font-bold">2</span>
                    PUBLICACIÓN EN KAFKA
                  </div>
                  <h4 className="text-xs font-semibold text-white">Eventos de Suscripción Referencial</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    El mensaje Kafka contiene solo el CUFE hash y el ID del SPV. Los nombres de empresas y NITs son ofuscados mediante hashes criptográficos salados.
                  </p>
                  <div className="p-2 bg-slate-900 rounded text-[10px] font-mono text-slate-400 border border-slate-800">
                    {`{"event": "INVOICE_VALIDATED", "cufe_hash": "a8f9c..."}`}
                  </div>
                </div>

                <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center font-bold">3</span>
                    AUDITORÍA INMUTABLE
                  </div>
                  <h4 className="text-xs font-semibold text-white">TimescaleDB Hypertable</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Solo los metadatos de tiempo, monto y validación se registran en series temporales inmutables con particiones automáticas por día.
                  </p>
                  <div className="p-2 bg-slate-900 rounded text-[10px] font-mono text-slate-400 border border-slate-800">
                    SELECT add_retention_policy('dian_logs', INTERVAL '5 years');
                  </div>
                </div>
              </div>

              {/* Visor de Código de Inicialización Global y Aislamiento de Payload */}
              <div className="mt-6 p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-850">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                      Telemetría de Código: AWS Lambda & Python BytesIO
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedSnippet('PRISMA_SINGLETON')}
                      className={cn(
                        "px-2.5 py-1 text-[11px] font-mono rounded transition-all",
                        selectedSnippet === 'PRISMA_SINGLETON'
                          ? "bg-emerald-500 text-slate-950 font-bold"
                          : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                      )}
                    >
                      Global PrismaClient
                    </button>
                    <button
                      onClick={() => setSelectedSnippet('BYTESIO_STREAM')}
                      className={cn(
                        "px-2.5 py-1 text-[11px] font-mono rounded transition-all",
                        selectedSnippet === 'BYTESIO_STREAM'
                          ? "bg-emerald-500 text-slate-950 font-bold"
                          : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                      )}
                    >
                      Python BytesIO (RAM)
                    </button>
                    <button
                      onClick={() => setSelectedSnippet('KAFKA_REFERENTIAL')}
                      className={cn(
                        "px-2.5 py-1 text-[11px] font-mono rounded transition-all",
                        selectedSnippet === 'KAFKA_REFERENTIAL'
                          ? "bg-emerald-500 text-slate-950 font-bold"
                          : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                      )}
                    >
                      Kafka Ref Payload
                    </button>
                  </div>
                </div>

                <pre className="p-4 bg-slate-900/90 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto leading-relaxed">
                  {selectedSnippet === 'PRISMA_SINGLETON' && (
`// AWS Lambda: Inicialización Global de PrismaClient en Contexto de Contenedor Reutilizable
// Previene el agotamiento del pool de conexiones en TimescaleDB y mitiga cold starts a <0.8ms
import { PrismaClient } from '@prisma/client';

declare global {
  var __prisma: PrismaClient | undefined;
}

export const prisma = global.__prisma || new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error'] : ['error'],
  datasources: { db: { url: process.env.DATABASE_TIMESCALE_URL } }
});

if (process.env.NODE_ENV !== 'production') global.__prisma = prisma;`
                  )}
                  {selectedSnippet === 'BYTESIO_STREAM' && (
`# AWS Lambda (Python 3.12): Event Payload Isolation para cumplimiento estricto GDPR
# Aislamiento volátil en memoria sin persistencia en sistema de archivos (/tmp = 0 Bytes)
import io
import hashlib

def process_dian_ubl_invoice(event_bytes: bytes) -> dict:
    # Buffer efímero en memoria RAM: destruido al salir del contexto
    with io.BytesIO(event_bytes) as payload_stream:
        raw_xml = payload_stream.getvalue()
        cufe_digest = hashlib.sha256(raw_xml).hexdigest()
        
    # Retorna solo referencia criptográfica; cero PII almacenada
    return {
        "status": "ISOLATED_IN_MEMORY",
        "cufe_digest": cufe_digest,
        "persisted_disk_bytes": 0
    }`
                  )}
                  {selectedSnippet === 'KAFKA_REFERENTIAL' && (
`// Kafka Producer: Suscripción Referencial y Aislamiento de Identidad (GDPR & Ley 1581)
{
  "topic": "co.dian.invoice.events.v1",
  "partition": 3,
  "offset": 498214,
  "key": "a8f9c47e8b21109dc7613e5b389f41d06e23b1859c20a94d8e12f0739c941e7a",
  "payload": {
    "cufe_ref": "a8f9c...941e7a",
    "spv_contract_id": "0x71C...8e9A_SPV_COL",
    "timestamp": 1756944000,
    "pii_encrypted_envelope": null, // Cero datos personales en el broker
    "latency_benchmark_ms": 7.2
  }
}`
                  )}
                </pre>

                {/* Desglose de Latencia del Pipeline a 7.2ms */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-2">
                  <div className="p-2.5 bg-slate-900 rounded border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-500 block">Lambda Warm Init</span>
                    <span className="font-mono text-emerald-400 font-bold">0.8 ms</span>
                  </div>
                  <div className="p-2.5 bg-slate-900 rounded border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-500 block">BytesIO Stream RAM</span>
                    <span className="font-mono text-cyan-300 font-bold">1.3 ms</span>
                  </div>
                  <div className="p-2.5 bg-slate-900 rounded border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-500 block">HSM X.509 SHA-256</span>
                    <span className="font-mono text-amber-400 font-bold">3.4 ms</span>
                  </div>
                  <div className="p-2.5 bg-slate-900 rounded border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-500 block">WSDL SOAP Transport</span>
                    <span className="font-mono text-emerald-400 font-bold">1.7 ms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. MÓDULO HYBRID RAG (PINECONE + TIMESCALEDB) */}
        {activeTab === 'HYBRID_RAG' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Search className="w-5 h-5 text-amber-400" />
                    HybridRAG: Recuperación Híbrida Vectorial para Auditorías DIAN
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Fusión de embeddings densos en Pinecone con búsqueda de texto completo BM25 en TimescaleDB con fidelidad del 96.4%.
                  </p>
                </div>

                <div className="text-xs font-mono text-amber-400 bg-amber-950/60 px-3 py-1.5 rounded-lg border border-amber-800/60">
                  Fidelidad Auditada: 96.4%
                </div>
              </div>

              {/* Buscador de Consultas Normativas */}
              <div className="mt-6 space-y-4">
                <div className="flex gap-2">
                  <input
                    id="input-rag-query"
                    type="text"
                    value={ragQuery}
                    onChange={(e) => setRagQuery(e.target.value)}
                    placeholder="Ej. Requisitos para el endoso electrónico en RADIAN según Resolución 000165"
                    className="flex-1 bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                  />
                  <button
                    id="btn-execute-rag"
                    onClick={() => {
                      setIsSearchingRag(true);
                      setTimeout(() => setIsSearchingRag(false), 500);
                    }}
                    className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition-all flex items-center gap-2"
                  >
                    <Search className="w-4 h-4" />
                    Consultar Normativa
                  </button>
                </div>

                {/* Resultados Recuperados de la Base de Conocimiento */}
                <div className="space-y-3 pt-2">
                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-amber-400 font-bold">
                        Resolución DIAN 000165 de 2023 - Artículo 28 (RADIAN)
                      </span>
                      <span className="text-[10px] text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded">
                        Similitud 98.2%
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      "Para que la factura electrónica de venta se constituya en título valor y pueda circular en el sistema RADIAN, requiere el acuse de recibo de la factura, el recibo de las mercancías o servicios prestados y la aceptación expresa o tácita del adquirente debidamente firmada."
                    </p>
                  </div>

                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-amber-400 font-bold">
                        Anexo Técnico de Factura Electrónica v1.9 - Firmas Digitales
                      </span>
                      <span className="text-[10px] text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded">
                        Similitud 95.8%
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      "La firma digital debe emplear el estándar XAdES-EPES o superior, utilizando certificados digitales emitidos por entidades de certificación abiertas debidamente acreditadas por ONAC, con algoritmo SHA-256 o superior."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. MÓDULO ROADMAP 2026-2030 & ORATORIA */}
        {activeTab === 'ROADMAP_ORATORY' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="pb-4 border-b border-slate-800">
                <h3 className="text-base font-semibold text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                  Roadmap Tecnológico 2026-2030 & Oratoria Soberana ante Inversores
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Los cinco hitos críticos para el escalamiento de la infraestructura y el despliegue del estándar institucional.
                </p>
              </div>

              <div className="space-y-4 mt-6">
                {[
                  {
                    num: '1',
                    title: 'Configuración del Entorno AWS en Región Unificada',
                    desc: 'Despliegue de AWS Lambda, RDS TimescaleDB y clúster Kafka en us-east-1 para erradicar latencias interregionales y alcanzar el benchmark de 7.2ms.',
                    status: 'COMPLETADO',
                    color: 'text-emerald-400 border-emerald-500/30'
                  },
                  {
                    num: '2',
                    title: 'Implementación del Conector WSDL con Llaves Privadas Soberanas',
                    desc: 'Integración del cliente SOAP WSDL de la DIAN con firma digital X.509 alojada en CloudHSM con certificación FIPS 140-2 Nivel 3.',
                    status: 'EN PRODUCCIÓN',
                    color: 'text-emerald-400 border-emerald-500/30'
                  },
                  {
                    num: '3',
                    title: 'Despliegue de la Capa de Tokenización ERC-1400',
                    desc: 'Contratos inteligentes de security tokens auditados con particiones Senior, Mezzanine y Junior en redes Polygon y Cosmos IBC.',
                    status: 'AUDITADO',
                    color: 'text-cyan-400 border-cyan-500/30'
                  },
                  {
                    num: '4',
                    title: 'Motor de Riesgo con Aprendizaje por Refuerzo',
                    desc: 'Optimización algorítmica de LTV dinámico y tesorería DeFi basada en series temporales de liquidez e historial de pagos.',
                    status: 'OPTIMIZADO',
                    color: 'text-amber-400 border-amber-500/30'
                  },
                  {
                    num: '5',
                    title: 'Entrenamiento en Oratoria de Alto Impacto (Pausas FFT & Mirror-Acting)',
                    desc: 'Defensa del modelo ante comités de inversión y fondos institucionales aplicando silencios estratégicos y contención energética del 65%.',
                    status: 'ACTIVO',
                    color: 'text-purple-400 border-purple-500/30'
                  }
                ].map((step) => (
                  <div key={step.num} className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-start gap-4">
                    <span className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center font-bold text-sm font-mono text-white shrink-0 border border-slate-700">
                      {step.num}
                    </span>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs md:text-sm font-semibold text-white">{step.title}</h4>
                        <span className={cn("text-[10px] font-mono px-2 py-0.5 rounded border", step.color)}>
                          {step.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Simulador Interactivo: Mirror-Acting & Pausas FFT para Comités de Inversión */}
              <div className="mt-8 p-5 bg-slate-950 rounded-xl border border-purple-500/30 space-y-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-purple-400" />
                    <div>
                      <h4 className="text-xs md:text-sm font-bold text-white uppercase tracking-wider font-mono">
                        Simulador de Oratoria Soberana: Técnica Mirror-Acting & Pausas FFT
                      </h4>
                      <p className="text-[11px] text-slate-400">
                        Entrenamiento de presencia ante fondos de inversión institucional con gestión de silencios gravitacionales y contención energética.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-purple-300 bg-purple-950/60 px-2.5 py-1 rounded border border-purple-800/60">
                      Energía Retenida: {retainedEnergyRatio}% / Proyectada: {100 - retainedEnergyRatio}%
                    </span>
                  </div>
                </div>

                {/* Selector de Etapa del Pitch */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  {[
                    { id: 'PITCH_OPENING', label: '1. Apertura Soberana', time: '0:00 - 0:45' },
                    { id: 'STRATEGIC_PAUSE', label: '2. Pausa FFT Gravitacional', time: '3.2s Silencio' },
                    { id: 'COMMITTEE_OBJECTION', label: '3. Objeción de Riesgo', time: 'Due Diligence' },
                    { id: 'SOVEREIGN_CLOSING', label: '4. Cierre & Despliegue L2', time: 'Compromiso RWA' }
                  ].map((st) => (
                    <button
                      key={st.id}
                      onClick={() => setPitchStage(st.id as any)}
                      className={cn(
                        "p-3 rounded-lg text-left transition-all border font-mono",
                        pitchStage === st.id
                          ? "bg-purple-950/60 border-purple-500 text-white font-bold shadow-md shadow-purple-500/10"
                          : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                      )}
                    >
                      <div className="text-[11px]">{st.label}</div>
                      <div className="text-[10px] text-purple-400 mt-0.5">{st.time}</div>
                    </button>
                  ))}
                </div>

                {/* Panel de Telemetría y Guion de la Etapa Seleccionada */}
                <div className="p-4 bg-slate-900/90 rounded-lg border border-slate-800 space-y-3">
                  {pitchStage === 'PITCH_OPENING' && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-purple-400 font-bold">GUION DE APERTURA:</span>
                        <span className="text-slate-400">Cadencia: 110 palabras/minuto</span>
                      </div>
                      <p className="text-xs text-slate-200 italic leading-relaxed border-l-2 border-purple-500 pl-3">
                        "Señores del comité: En Colombia, 38 billones de pesos en liquidez comercial quedan inmovilizados cada trimestre por la fricción del factoring tradicional. Luminax DIAN-NSR Enterprise Engine no es un intermediario financiero; es una infraestructura soberana de código abierto que valida la factura en el WSDL de la DIAN en 7.2 milisegundos y la convierte inmediatamente en un Security Token ERC-1400 respaldado por SPVs legalmente inmutables."
                      </p>
                    </div>
                  )}

                  {pitchStage === 'STRATEGIC_PAUSE' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-emerald-400 font-bold">DETECCIÓN DE SILENCIO ESTRATÉGICO (FFT):</span>
                        <span className="text-emerald-300 font-bold">{fftPauseDuration} segundos detectados</span>
                      </div>
                      <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
                        <div className="bg-emerald-500 h-full rounded-full transition-all" style={{ width: '88%' }}></div>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        <strong className="text-emerald-400">Principio de Absorción del Espejo:</strong> El orador mantiene silencio absoluto durante 3.2 segundos con la mirada anclada en el Director de Inversiones. La tensión acústica fuerza al auditorio a procesar la magnitud del número antes de presentar la arquitectura técnica.
                      </p>
                    </div>
                  )}

                  {pitchStage === 'COMMITTEE_OBJECTION' && (
                    <div className="space-y-3">
                      <div className="p-3 bg-red-950/30 border border-red-800/40 rounded-lg">
                        <span className="text-[11px] font-mono text-red-400 font-bold block">PREGUNTA DEL COMITÉ DE RIESGO:</span>
                        <p className="text-xs text-slate-200 mt-1">
                          "¿Cómo garantizan que ante una quiebra judicial del emisor de la factura, los tenedores del Security Token ERC-1400 mantengan prelación de pago sin disputas de concurso de acreedores?"
                        </p>
                      </div>
                      <div className="p-3 bg-emerald-950/30 border border-emerald-800/40 rounded-lg">
                        <span className="text-[11px] font-mono text-emerald-400 font-bold block">RESPUESTA SOBERANA CONTRAPUESTA:</span>
                        <p className="text-xs text-slate-200 mt-1">
                          "Bajo la Ley 1231 de 2008 y el Código de Comercio de Colombia, la factura electrónica aceptada expresamente en el RADIAN pierde la relación causal con el contrato de origen y se convierte en título valor autónomo. La SPV opera como Patrimonio Autónomo Inembargable regido por fiducia mercantil; el flujo de caja del pagador se deposita directamente en la cuenta escrow fiduciaria, blindando el 100% del activo frente a acreedores concursales del emisor."
                        </p>
                      </div>
                    </div>
                  )}

                  {pitchStage === 'SOVEREIGN_CLOSING' && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-purple-400 font-bold">CIERRE Y OFERTA DE COLOCACIÓN:</span>
                        <span className="text-slate-400">Términos L2 & RWA</span>
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed border-l-2 border-emerald-500 pl-3">
                        "No estamos solicitando capital para desarrollo especulativo. La infraestructura WSDL está conectada a la DIAN y validando documentos en producción. Invitamos a su fondo a originar los primeros $15 millones de dólares en tranches senior AAA con rendimiento neto del 8.5% en USDC a través de nuestras particiones ERC-1400 en Polygon y Cosmos IBC."
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
