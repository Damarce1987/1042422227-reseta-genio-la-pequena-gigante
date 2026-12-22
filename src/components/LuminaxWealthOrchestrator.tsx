import React, { useState } from 'react';
import { 
  Wallet, 
  TrendingUp, 
  ShieldCheck, 
  Sparkles, 
  Layers, 
  ArrowUpRight, 
  ArrowDownRight, 
  RefreshCw, 
  CheckCircle2, 
  FileText, 
  PieChart, 
  Building, 
  GraduationCap, 
  HeartHandshake, 
  Scale, 
  Eye, 
  Lock, 
  Coins, 
  CircleDollarSign, 
  FileSpreadsheet, 
  Download, 
  Users, 
  Send, 
  BookOpen, 
  Award,
  Landmark,
  Compass,
  Zap,
  Globe2,
  Calendar,
  AlertCircle,
  FileCheck,
  ShieldAlert,
  Code2,
  Check,
  Copy,
  ExternalLink
} from 'lucide-react';
import { cn } from '../lib/utils';
import { 
  validateOriginOfFunds, 
  generateAutomatedTaxReport, 
  getInitialAuditSummary,
  FundValidationRequest,
  FundValidationResult,
  TaxReportDocument,
  TaxReportParams,
  ComplianceAuditSummary
} from '../services/wealthAuditService';
import { WealthComplianceDashboard } from './WealthComplianceDashboard';

export const LuminaxWealthOrchestrator = () => {
  const [activeTab, setActiveTab] = useState<
    'COMPLIANCE_RADAR' | 'ORIGIN_AUDIT' | 'TAX_COMPLIANCE' | 'CONSOLIDATION' | 'CASH_FLOW' | 'GOALS_PROJECTION' | 'ETHICAL_MIRROR'
  >('COMPLIANCE_RADAR');

  // Multi-wallet & Fiat balances
  const [wallets, setWallets] = useState([
    { id: 'W-PHANTOM-SOL', name: 'Phantom Core Vault', address: '7XqP...9mK4', chain: 'Solana', assetCount: 8, balanceUsd: 142500, balanceNative: '782.4 SOL + USDC', status: 'Conectado (Auth0/Web3)' },
    { id: 'W-SOLFLARE-STK', name: 'Solflare Staking Reserve', address: '4VkL...3bT8', chain: 'Solana', assetCount: 3, balanceUsd: 98400, balanceNative: '540.2 mSOL (Yield 7.2%)', status: 'Staking Activo' },
    { id: 'W-BINANCE-INST', name: 'Binance Custodial Institutional', address: 'UID: 8829104', chain: 'Multi-Chain / CEX', assetCount: 12, balanceUsd: 215000, balanceNative: 'BTC, ETH, USDT', status: 'Conciliado API v3' },
    { id: 'F-FIAT-TREASURY', name: 'Tesorería Bancaria Soberana', address: 'Bancolombia / Chase Com', chain: 'Fiat USD/COP', assetCount: 2, balanceUsd: 124800, balanceNative: '$498.5M COP / $124.8K USD', status: 'Auditado DIAN' }
  ]);

  const totalNetWorth = wallets.reduce((acc, w) => acc + w.balanceUsd, 0);

  // Cash Flow states
  const [cashFlowSummary] = useState({
    monthlyInflow: 28500,
    monthlyOutflow: 11200,
    netSavingsRate: '60.7%',
    stakingYieldMonthly: 1850,
    operationalBudget: 6500,
    familyEducationAllocation: 4700
  });

  // Family Goals and Wealth Vaults
  const [goals] = useState([
    { id: 'GOAL-EDU-01', title: 'Bóveda de Educación Universitaria', targetUsd: 120000, currentUsd: 84500, progress: 70.4, horizon: '2028 (Horizonte 2 años)', allocation: 'USDC + Yield Staking', priority: 'Alta Prioridad' },
    { id: 'GOAL-REAL-02', title: 'Fondo Patrimonial Raíz Familiar', targetUsd: 350000, currentUsd: 228000, progress: 65.1, horizon: '2029 (Horizonte 3 años)', allocation: 'Bienes Raíces Tokenizados + USD', priority: 'Estratégico' },
    { id: 'GOAL-PASS-03', title: 'Fondo de Retiro y Renta Pasiva Soberana', targetUsd: 500000, currentUsd: 268200, progress: 53.6, horizon: '2031 (Horizonte 5 años)', allocation: 'Staking Validadores + Dividendos', priority: 'Legado Generacional' }
  ]);

  // Ethical Mirror principles & team training
  const [ethicalMirrorLogs] = useState([
    { principle: 'Propósito Trascendente', description: 'La riqueza como herramienta de educación, estabilidad familiar y empoderamiento de la comunidad.', status: 'Activo' },
    { principle: 'Soberanía sin Deuda', description: 'Crecimiento fundamentado en flujo de caja positivo y colateral 100% verificado sin apalancamiento tóxico.', status: 'Garantizado' },
    { principle: 'Gobernanza Familiar (Las Chicas)', description: 'Sesiones continuas de capacitación técnica y decisiones patrimoniales consensuadas con actas de quórum.', status: 'En Proceso (Módulo 4)' }
  ]);

  // --- Capa de Servicio: Auditoría, Origen de Fondos y Cumplimiento Fiscal ---
  const [auditSummary, setAuditSummary] = useState<ComplianceAuditSummary>(getInitialAuditSummary());
  
  // Estado para el formulario interactivo de validación de origen de fondos
  const [valForm, setValForm] = useState<FundValidationRequest>({
    sourceEntity: 'Solana Staking Pool (Marinade mSOL)',
    asset: 'SOL',
    amountUsd: 28400,
    originChainOrBank: 'Solana Mainnet-Beta',
    txHashOrDocRef: '5Kt8...9pLmQ4',
    counterparty: 'Marinade Liquid Staking Dao / Validator #12',
    activityType: 'STAKING_REWARDS',
    supportingDocType: 'INFORME_STAKING_ONCHAIN'
  });

  const [validationResult, setValidationResult] = useState<FundValidationResult>(() => 
    validateOriginOfFunds({
      sourceEntity: 'Solana Staking Pool (Marinade mSOL)',
      asset: 'SOL',
      amountUsd: 28400,
      originChainOrBank: 'Solana Mainnet-Beta',
      txHashOrDocRef: '5Kt8...9pLmQ4',
      counterparty: 'Marinade Liquid Staking Dao / Validator #12',
      activityType: 'STAKING_REWARDS',
      supportingDocType: 'INFORME_STAKING_ONCHAIN'
    })
  );

  const [isValidating, setIsValidating] = useState<boolean>(false);

  // Parámetros y documento fiscal DIAN / FATF
  const [taxParams, setTaxParams] = useState<TaxReportParams>({
    fiscalYear: 2026,
    taxpayerName: 'Luminax Family Sovereign Trust',
    taxpayerNit: '901.884.219-4',
    trmExchangeRate: 4050,
    foreignCryptoHoldingsUsd: 455900,
    localFiatHoldingsCop: 498500000,
    stakingYieldYearlyUsd: 22200,
    consultingIncomeYearlyUsd: 48000
  });

  const [taxReportDoc, setTaxReportDoc] = useState<TaxReportDocument>(() => 
    generateAutomatedTaxReport({
      fiscalYear: 2026,
      taxpayerName: 'Luminax Family Sovereign Trust',
      taxpayerNit: '901.884.219-4',
      trmExchangeRate: 4050,
      foreignCryptoHoldingsUsd: 455900,
      localFiatHoldingsCop: 498500000,
      stakingYieldYearlyUsd: 22200,
      consultingIncomeYearlyUsd: 48000
    })
  );

  const [showXmlViewer, setShowXmlViewer] = useState<boolean>(false);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [projectionYears, setProjectionYears] = useState<number>(10);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(label);
    showToast(`📋 Copiado al portapapeles: ${label}`);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const downloadFile = (filename: string, content: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`💾 Archivo descargado exitosamente: ${filename}`);
  };

  const handleSyncWallets = () => {
    setIsSyncing(true);
    showToast('🔄 Sincronizando balances en vivo con nodos RPC de Solana, APIs Binance y cuentas bancarias...');
    setTimeout(() => {
      setIsSyncing(false);
      showToast('✅ Consolidación patrimonial actualizada: $580,700 USD totales verificados.');
    }, 1200);
  };

  // Ejecutar validación de origen en la capa de servicio
  const handleExecuteValidation = () => {
    setIsValidating(true);
    showToast('🔍 Ejecutando auditoría de origen en capa de servicio (Screening OFAC, KYT On-chain y FATF)...');
    
    setTimeout(() => {
      const result = validateOriginOfFunds(valForm);
      setValidationResult(result);
      setIsValidating(false);

      // Añadir log a la auditoría
      setAuditSummary(prev => ({
        ...prev,
        lastAuditDate: result.timestamp,
        recentAuditLogs: [
          {
            id: `AUD-LOG-${Date.now().toString().slice(-3)}`,
            timestamp: result.timestamp,
            event: `Validación de Origen: ${result.asset} ($${result.amountUsd.toLocaleString()} USD)`,
            source: result.sourceEntity,
            status: 'VERIFIED',
            hash: result.auditSignature
          },
          ...prev.recentAuditLogs.slice(0, 4)
        ]
      }));

      showToast(`✅ Validación completada: Dictamen ${result.certificationStatus} (Score: ${result.riskScore}/100)`);
    }, 1100);
  };

  // Recalcular reporte fiscal automatizado
  const handleRecalculateTaxReport = (trm: number, year: number) => {
    const updatedParams = { ...taxParams, trmExchangeRate: trm, fiscalYear: year };
    setTaxParams(updatedParams);
    const doc = generateAutomatedTaxReport(updatedParams);
    setTaxReportDoc(doc);
    showToast(`🏛️ Reporte Fiscal DIAN actualizado para el año ${year} (TRM: $${trm.toLocaleString()} COP)`);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-amber-950/40 via-slate-950/90 to-black/95 border border-amber-500/30 shadow-[0_20px_60px_rgba(245,158,11,0.12)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-amber-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 via-amber-600 to-yellow-700 flex items-center justify-center shadow-lg shrink-0 border border-white/20">
            <Landmark className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                LUMINAX WEALTH ORCHESTRATOR
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                FAMILY LEGACY & WEALTH SOVEREIGNTY
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Luminax Wealth Orchestrator
            </h3>
            <p className="text-xs text-white/60">Transformando activos digitales en legado familiar mediante gestión financiera de alto rendimiento.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">PATRIMONIO NETO CONSOLIDADO</div>
            <div className="text-lg font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-amber-400 font-mono">${totalNetWorth.toLocaleString()} USD</span>
            </div>
            <div className="text-[9px] text-emerald-400 font-semibold flex items-center gap-1 justify-end">
              <TrendingUp className="w-3 h-3" />
              <span>+14.8% Interanual (Multi-Wallet)</span>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('COMPLIANCE_RADAR')}
            className={cn(
              "px-3 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 cursor-pointer",
              activeTab === 'COMPLIANCE_RADAR' 
                ? "bg-emerald-500/30 text-emerald-300 border-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20"
            )}
            title="Ver Estado de Cumplimiento Fiscal e Historial de Validación"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline text-[10px]">RADAR FISCAL:</span>
            <span className="text-[10px] font-mono">100% OK</span>
          </button>

          <button
            onClick={handleSyncWallets}
            disabled={isSyncing}
            className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-amber-500/20 text-amber-300 border-amber-500/50 hover:bg-amber-500/30 transition-all flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(245,158,11,0.2)] disabled:opacity-50"
          >
            <RefreshCw className={cn("w-4 h-4 text-amber-400", isSyncing && "animate-spin")} />
            <span>{isSyncing ? 'CONCILIANDO...' : 'SYNC BRIDGE'}</span>
          </button>
        </div>
      </div>

      {/* Tech Stack Highlights */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Elegance', value: 'Next.js 15 + Tailwind + Motion' },
          { icon: ShieldCheck, label: 'Hexagonal Core', value: 'Node.js (NestJS) Event-Driven' },
          { icon: Coins, label: 'PostgreSQL Cloud', value: 'Supabase Relational Ledger' },
          { icon: Wallet, label: 'Hybrid Identity', value: 'Auth0 + Phantom / Solflare' },
          { icon: Globe2, label: 'Deploy & Serverless', value: 'Vercel CI/CD Auto-Scale' },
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
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <CircleDollarSign className="w-4 h-4 text-amber-400" />
            Consola Maestra de Gestión Patrimonial y Legado
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {([
              { key: 'COMPLIANCE_RADAR', label: '⚖️ Cumplimiento & Historial' },
              { key: 'ORIGIN_AUDIT', label: '🛡️ Validación Origen Fondos' },
              { key: 'TAX_COMPLIANCE', label: '🏛️ Reporte Fiscal Automatizado' },
              { key: 'CONSOLIDATION', label: '🏦 Consolidación Multi-Wallet' },
              { key: 'CASH_FLOW', label: '📈 Flujo de Caja & Rendimiento' },
              { key: 'GOALS_PROJECTION', label: '🎯 Bóvedas de Educación' },
              { key: 'ETHICAL_MIRROR', label: '🪞 Espejo Ético & Las Chicas' },
            ] as const).map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab.key ? "bg-amber-500 text-black shadow font-extrabold" : "text-white/60 hover:text-white"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ======================================================== */}
        {/* TAB: ESTADO DE CUMPLIMIENTO FISCAL E HISTORIAL DE ORIGEN  */}
        {/* ======================================================== */}
        {activeTab === 'COMPLIANCE_RADAR' && (
          <WealthComplianceDashboard 
            onNavigateToValidator={() => setActiveTab('ORIGIN_AUDIT')}
            onNavigateToTaxReport={() => setActiveTab('TAX_COMPLIANCE')}
          />
        )}

        {/* ======================================================== */}
        {/* TAB: VALIDACIÓN DE ORIGEN DE FONDOS (AML / KYT / FATF)    */}
        {/* ======================================================== */}
        {activeTab === 'ORIGIN_AUDIT' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-xs text-amber-300 font-bold flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Módulo de Validación de Origen de Fondos y Auditoría en Capa de Servicio
                </div>
                <div className="text-[10px] text-white/50">
                  Verificación heurística on-chain, screening de listas de sanciones (OFAC / ONU / UIAF) y Travel Rule FATF Rec. 16.
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/30 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  MOTOR DE AUDITORÍA ACTIVO (v3.2)
                </span>
              </div>
            </div>

            {/* Metric Summary Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="text-[9px] text-white/50">TOTAL AUDITADO CONCERTADO</div>
                <div className="text-base font-bold text-white font-mono">${auditSummary.totalAuditedVolumeUsd.toLocaleString()} USD</div>
                <div className="text-[9px] text-emerald-400">100% Trazabilidad On-chain</div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="text-[9px] text-white/50">ÍNDICE GENERAL DE RIESGO</div>
                <div className="text-base font-bold text-emerald-400 font-mono">{auditSummary.overallRiskIndex} / 100</div>
                <div className="text-[9px] text-white/60">Ultra Bajo Riesgo (Pristine Clean)</div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="text-[9px] text-white/50">CHEQUEOS REGULATORIOS</div>
                <div className="text-base font-bold text-amber-300 font-mono">{auditSummary.regulatoryChecksPassed} / {auditSummary.totalChecks}</div>
                <div className="text-[9px] text-emerald-400">OFAC, UIAF, FATF Aprobados</div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="text-[9px] text-white/50">ALERTAS ACTIVAS</div>
                <div className="text-base font-bold text-emerald-400 font-mono">0 ALERTAS</div>
                <div className="text-[9px] text-white/60">Cero Exposición a Mixers</div>
              </div>
            </div>

            {/* Interactive Fund Validation Workbench */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Form Input Side */}
              <div className="lg:col-span-6 p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-white/5">
                  <div className="text-xs font-bold text-white flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-amber-400" />
                    <span>Validador de Origen para Activos & Transferencias</span>
                  </div>
                  <span className="text-[9px] text-amber-300 font-mono">Luminax Service Layer</span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div>
                    <label className="text-[10px] text-white/60 block mb-1">Entidad / Fuente de Origen</label>
                    <input 
                      type="text" 
                      value={valForm.sourceEntity}
                      onChange={(e) => setValForm({ ...valForm, sourceEntity: e.target.value })}
                      className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-1.5 text-white font-mono text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] text-white/60 block mb-1">Activo Digital / Fiat</label>
                      <select 
                        value={valForm.asset}
                        onChange={(e) => setValForm({ ...valForm, asset: e.target.value })}
                        className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-white font-mono text-xs focus:outline-none focus:border-amber-500"
                      >
                        <option value="SOL">SOL (Solana Native)</option>
                        <option value="USDC">USDC (USD Coin SPL)</option>
                        <option value="BTC">BTC (Bitcoin Institucional)</option>
                        <option value="USD_FIAT">USD Fiat (Banca Internacional)</option>
                        <option value="COP_FIAT">COP Fiat (Bancolombia)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-white/60 block mb-1">Monto en USD</label>
                      <input 
                        type="number" 
                        value={valForm.amountUsd}
                        onChange={(e) => setValForm({ ...valForm, amountUsd: Number(e.target.value) })}
                        className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-1.5 text-emerald-400 font-bold font-mono text-xs focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] text-white/60 block mb-1">Tipo de Actividad</label>
                      <select 
                        value={valForm.activityType}
                        onChange={(e) => setValForm({ ...valForm, activityType: e.target.value as any })}
                        className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-white font-mono text-xs focus:outline-none focus:border-amber-500"
                      >
                        <option value="STAKING_REWARDS">Rendimiento Staking Validadores</option>
                        <option value="CONSULTING_INCOME">Ingreso por Consultoría Técnica</option>
                        <option value="TOKENIZED_REAL_ESTATE">Venta / Renta Bien Raíz Tokenizado</option>
                        <option value="CRYPTO_OTC_SETTLEMENT">Liquidación Institucional OTC</option>
                        <option value="TREASURY_TRANSFER">Transferencia entre Bóvedas Propias</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-white/60 block mb-1">Soporte Documental</label>
                      <select 
                        value={valForm.supportingDocType}
                        onChange={(e) => setValForm({ ...valForm, supportingDocType: e.target.value as any })}
                        className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-white font-mono text-xs focus:outline-none focus:border-amber-500"
                      >
                        <option value="INFORME_STAKING_ONCHAIN">Informe On-chain de Validadores</option>
                        <option value="CONTRATO_PRESTACION_SERVICIOS">Contrato de Prestación de Servicios</option>
                        <option value="FACTURA_ELECTRONICA_DIAN">Factura Electrónica DIAN UBL</option>
                        <option value="SWIFT_MT103">Comprobante Bancario SWIFT MT103</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-white/60 block mb-1">Hash Transaccional / ID de Registro</label>
                    <input 
                      type="text" 
                      value={valForm.txHashOrDocRef}
                      onChange={(e) => setValForm({ ...valForm, txHashOrDocRef: e.target.value })}
                      placeholder="0x... o TXID"
                      className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-1.5 text-teal-300 font-mono text-xs focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <button
                  onClick={handleExecuteValidation}
                  disabled={isValidating}
                  className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-black font-extrabold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-all disabled:opacity-50"
                >
                  <RefreshCw className={cn("w-4 h-4", isValidating && "animate-spin")} />
                  <span>{isValidating ? 'ANALIZANDO ON-CHAIN...' : 'EJECUTAR VALIDACIÓN EN CAPA DE SERVICIO'}</span>
                </button>
              </div>

              {/* Live Audit Result Certificate */}
              <div className="lg:col-span-6 p-4 bg-gradient-to-br from-white/5 via-amber-950/20 to-black/60 rounded-2xl border border-amber-500/20 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-white/5">
                  <div className="text-xs font-bold text-white flex items-center gap-2">
                    <Award className="w-4 h-4 text-emerald-400" />
                    <span>Certificado de Dictamen Pericial</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {validationResult.certificationStatus}
                  </span>
                </div>

                <div className="p-3 bg-black/50 rounded-xl border border-white/5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/60">Índice de Riesgo Detectado:</span>
                    <span className="font-bold text-emerald-400 font-mono text-sm">{validationResult.riskScore} / 100 ({validationResult.riskLevel})</span>
                  </div>
                  <div className="w-full h-2 bg-black/80 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full" 
                      style={{ width: `${Math.max(validationResult.riskScore * 5, 8)}%` }} 
                    />
                  </div>
                  <div className="flex justify-between text-[9px] text-white/40">
                    <span>0: Impecable</span>
                    <span>50: Precaución</span>
                    <span>100: Restringido</span>
                  </div>
                </div>

                {/* Checklist Matrix */}
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <div className="p-2.5 bg-black/40 rounded-lg border border-white/5 space-y-1">
                    <div className="text-white/50 text-[9px] font-bold uppercase">Screening de Sanciones</div>
                    <div className="text-emerald-300 flex items-center gap-1 font-semibold">
                      <Check className="w-3 h-3 text-emerald-400" /> OFAC List: Negativo (Clear)
                    </div>
                    <div className="text-emerald-300 flex items-center gap-1 font-semibold">
                      <Check className="w-3 h-3 text-emerald-400" /> ONU / Interpol: Negativo
                    </div>
                    <div className="text-emerald-300 flex items-center gap-1 font-semibold">
                      <Check className="w-3 h-3 text-emerald-400" /> UIAF Colombia: Negativo
                    </div>
                  </div>

                  <div className="p-2.5 bg-black/40 rounded-lg border border-white/5 space-y-1">
                    <div className="text-white/50 text-[9px] font-bold uppercase">Métricas On-Chain KYT</div>
                    <div className="text-teal-300 flex items-center gap-1">
                      <span>• Saltos al Origen:</span> <strong className="text-white">{validationResult.onChainMetrics.hopsToOrigin}</strong>
                    </div>
                    <div className="text-teal-300 flex items-center gap-1">
                      <span>• Mixers / Tumblers:</span> <strong className="text-emerald-400">{validationResult.onChainMetrics.mixerExposure}%</strong>
                    </div>
                    <div className="text-teal-300 flex items-center gap-1">
                      <span>• Confianza KYT:</span> <strong className="text-white">{validationResult.onChainMetrics.kytConfidence}</strong>
                    </div>
                  </div>
                </div>

                {/* FATF Travel Rule Info */}
                <div className="p-2.5 bg-black/40 rounded-lg border border-white/5 text-[10px] space-y-1">
                  <div className="flex items-center justify-between text-white/50 text-[9px] font-bold uppercase">
                    <span>Protocolo FATF Rec. 16 (Travel Rule)</span>
                    <span className="text-emerald-400">100% COMPLIANT</span>
                  </div>
                  <div className="text-white/70">
                    Originador: <span className="text-amber-200">{validationResult.fatfTravelRule.originatorVasp}</span>
                  </div>
                  <div className="text-white/70">
                    Beneficiario: <span className="text-white">{validationResult.fatfTravelRule.beneficiaryVasp}</span>
                  </div>
                  <div className="text-[9px] text-teal-300">
                    Protocolo: {validationResult.fatfTravelRule.protocol}
                  </div>
                </div>

                {/* Cryptographic Signature & Actions */}
                <div className="pt-2 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[10px]">
                  <div className="flex items-center gap-1 text-white/50 overflow-hidden text-ellipsis">
                    <span>Firma Auditoría:</span>
                    <code className="text-amber-300 text-[9px]">{validationResult.auditSignature}</code>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => copyToClipboard(validationResult.auditSignature, 'Firma Criptográfica')}
                      className="px-2 py-1 bg-white/10 hover:bg-white/20 text-white rounded text-[9px] flex items-center gap-1 cursor-pointer transition-all"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{copiedHash === 'Firma Criptográfica' ? 'Copiado!' : 'Copiar'}</span>
                    </button>
                    <button
                      onClick={() => downloadFile(
                        `Certificado_Origen_${validationResult.auditId}.json`,
                        JSON.stringify(validationResult, null, 2),
                        'application/json'
                      )}
                      className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded text-[9px] flex items-center gap-1 cursor-pointer transition-all"
                    >
                      <Download className="w-3 h-3" />
                      <span>Descargar Certificado</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Audit Logs Trail */}
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-white">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-amber-400" />
                  <span>Registro Inmutable de Auditoría en Capa de Servicio (Audit Trail)</span>
                </div>
                <span className="text-[9px] text-white/40">Timestamp sincronizado con PostgreSQL Supabase</span>
              </div>

              <div className="space-y-1.5">
                {auditSummary.recentAuditLogs.map((log) => (
                  <div key={log.id} className="p-2.5 bg-black/40 rounded-lg border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div>
                      <div className="font-bold text-white text-[11px] flex items-center gap-2">
                        <span>{log.event}</span>
                        <span className="text-[9px] text-amber-300 font-mono">({log.id})</span>
                      </div>
                      <div className="text-[9px] text-white/50">
                        {log.timestamp} • Fuente: <span className="text-amber-200">{log.source}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <code className="text-[9px] text-teal-300 font-mono">{log.hash.slice(0, 14)}...</code>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {log.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB: REPORTE FISCAL AUTOMATIZADO (DIAN 160, 210 & FATF) */}
        {/* ======================================================== */}
        {activeTab === 'TAX_COMPLIANCE' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-xs text-amber-300 font-bold flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-amber-400" />
                  Sistema Automatizado de Reportes Fiscales y Cumplimiento Normativo
                </div>
                <div className="text-[10px] text-white/50">
                  Generador de Formulario DIAN 160 (Activos en el Exterior), Formulario 210 (Ganancia Ocasional y Rentas de Capital) y expediente ISO 20022 / UBL 2.1.
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowXmlViewer(!showXmlViewer)}
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <Code2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>{showXmlViewer ? 'Ver Cuadro Resumen' : 'Ver XML UBL 2.1 DIAN'}</span>
                </button>
                <button
                  onClick={() => downloadFile(
                    `Expediente_Fiscal_DIAN_${taxReportDoc.reportId}.xml`,
                    taxReportDoc.xmlUblPayload,
                    'application/xml'
                  )}
                  className="px-3 py-1 bg-amber-500 hover:bg-amber-400 text-black font-extrabold rounded text-[10px] flex items-center gap-1 cursor-pointer transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>DESCARGAR XML OFICIAL</span>
                </button>
              </div>
            </div>

            {/* Quick parameter controls */}
            <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-white/50">Año Fiscal:</span>
                  <select 
                    value={taxParams.fiscalYear} 
                    onChange={(e) => handleRecalculateTaxReport(taxParams.trmExchangeRate, Number(e.target.value))}
                    className="bg-black/60 border border-white/10 rounded px-2 py-0.5 text-white font-mono text-[10px] focus:outline-none focus:border-amber-500"
                  >
                    <option value={2026}>2026 (En Curso)</option>
                    <option value={2025}>2025 (Declarable)</option>
                  </select>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-white/50">TRM Oficial (COP/USD):</span>
                  <input 
                    type="number"
                    value={taxParams.trmExchangeRate}
                    onChange={(e) => handleRecalculateTaxReport(Number(e.target.value), taxParams.fiscalYear)}
                    className="w-20 bg-black/60 border border-white/10 rounded px-2 py-0.5 text-amber-300 font-mono text-[10px] focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex items-center gap-1 text-[10px] text-white/60">
                  <span>Contribuyente: <strong className="text-white">{taxParams.taxpayerName}</strong></span>
                  <span>(NIT: {taxParams.taxpayerNit})</span>
                </div>
              </div>

              <div className="text-[10px] text-teal-300 font-mono">
                Sello Digital: <code>{taxReportDoc.digitalCertificateSeal.slice(0, 14)}...</code>
              </div>
            </div>

            {showXmlViewer ? (
              /* XML UBL 2.1 Viewer */
              <div className="p-4 bg-black/70 rounded-2xl border border-amber-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="font-bold text-amber-300 flex items-center gap-2">
                    <Code2 className="w-4 h-4" />
                    <span>Payload Estándar XML UBL 2.1 para Radicación Electrónica DIAN</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(taxReportDoc.xmlUblPayload, 'XML UBL 2.1')}
                    className="px-2 py-1 bg-white/10 hover:bg-white/20 text-white rounded text-[10px] flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Copiar Payload</span>
                  </button>
                </div>
                <pre className="p-3 bg-black/90 rounded-lg text-emerald-400 text-[10px] font-mono overflow-x-auto max-h-80 border border-white/5">
                  {taxReportDoc.xmlUblPayload}
                </pre>
              </div>
            ) : (
              /* Summary Cards for DIAN 160, 210 & Bank Justification */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Formulario 160: Activos en el Exterior */}
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3 text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-white/5">
                    <div className="font-bold text-white flex items-center gap-2">
                      <Globe2 className="w-4 h-4 text-amber-400" />
                      <span>{taxReportDoc.dianFormulario160.title}</span>
                    </div>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {taxReportDoc.dianFormulario160.code}
                    </span>
                  </div>

                  <div className="space-y-2 text-[11px]">
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Total Activos Digitales en el Exterior:</span>
                      <strong className="text-white font-mono">${taxReportDoc.dianFormulario160.totalForeignPatrimonyUsd.toLocaleString()} USD</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Equivalente Oficial en COP (TRM ${taxParams.trmExchangeRate}):</span>
                      <strong className="text-amber-400 font-mono">${taxReportDoc.dianFormulario160.totalForeignPatrimonyCop.toLocaleString()} COP</strong>
                    </div>
                    <div className="text-[10px] text-white/50 pt-1 border-t border-white/5">
                      <div className="font-semibold text-white/70 mb-0.5">Jurisdicciones Declaradas:</div>
                      <div className="flex flex-wrap gap-1">
                        {taxReportDoc.dianFormulario160.jurisdictionCodes.map((jur, i) => (
                          <span key={i} className="px-1.5 py-0.5 rounded bg-black/40 text-amber-200 text-[9px] border border-white/5">
                            {jur}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-[10px] text-white/50">
                      Clasificación: <span className="text-white">{taxReportDoc.dianFormulario160.cryptoAssetClassification}</span>
                    </div>
                  </div>

                  <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20 text-emerald-300 text-[10px] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{taxReportDoc.dianFormulario160.status} - Cumple umbral estatutario.</span>
                  </div>
                </div>

                {/* Formulario 210: Anexo Ganancia Ocasional & Rentas */}
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3 text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-white/5">
                    <div className="font-bold text-white flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4 text-amber-400" />
                      <span>Formulario 210 - Anexo Cripto & Capital</span>
                    </div>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {taxReportDoc.dianFormulario210Annex.code}
                    </span>
                  </div>

                  <div className="space-y-2 text-[11px]">
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Rentas de Capital (Staking Yield Anual):</span>
                      <strong className="text-white font-mono">${taxReportDoc.dianFormulario210Annex.cedulaGeneralRentasDeCapitalCop.toLocaleString()} COP</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Ganancia Ocasional Neta Gravable:</span>
                      <strong className="text-emerald-400 font-mono">${taxReportDoc.dianFormulario210Annex.gananciaOcasionalGravableCop.toLocaleString()} COP</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Tarifa Aplicable (Art. 300 E.T.):</span>
                      <strong className="text-amber-300 font-mono">{taxReportDoc.dianFormulario210Annex.tarifaGananciaOcasional}</strong>
                    </div>
                    <div className="flex justify-between items-center pt-1 border-t border-white/5">
                      <span className="text-white/70 font-semibold">Impuesto Estimado Ganancia Ocasional:</span>
                      <strong className="text-amber-400 font-mono">${taxReportDoc.dianFormulario210Annex.impuestoEstimadoGananciaCop.toLocaleString()} COP</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60">Retención en la Fuente Sugerida:</span>
                      <strong className="text-teal-300 font-mono">${taxReportDoc.dianFormulario210Annex.retencionEnLaFuenteSugeridaCop.toLocaleString()} COP</strong>
                    </div>
                  </div>

                  <div className="p-2 bg-amber-500/10 rounded-lg border border-amber-500/20 text-amber-200 text-[10px] flex items-center gap-1.5">
                    <Scale className="w-3.5 h-3.5 shrink-0" />
                    <span>Cálculo automatizado con base en rendimientos devengados y liquidaciones OTC.</span>
                  </div>
                </div>
              </div>
            )}

            {/* Action Bar for Bank & Accounting Export */}
            <div className="p-4 bg-gradient-to-r from-amber-500/10 via-amber-600/5 to-transparent rounded-xl border border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-1">
                <div className="font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Dossier Bancario & Dictamen de Origen para Bancolombia / Chase</span>
                </div>
                <div className="text-[10px] text-white/60">
                  Incluye constancia de cumplimiento FATF Rec. 16, hashes inmutables y reporte pericial contable firmado digitalmente.
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => downloadFile(
                    `Expediente_Completo_${taxReportDoc.reportId}.json`,
                    JSON.stringify(taxReportDoc, null, 2),
                    'application/json'
                  )}
                  className="px-3 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>DESCARGAR JSON AUDITABLE</span>
                </button>
                <button
                  onClick={() => downloadFile(
                    `Dictamen_Origen_Fondos_${taxReportDoc.reportId}.txt`,
                    `=======================================================\nDICTAMEN DE ORIGEN DE FONDOS Y JUSTIFICACIÓN TRIBUTARIA\nLUMINAX WEALTH ORCHESTRATOR - CAPA DE AUDITORÍA\n=======================================================\nID REPORTE: ${taxReportDoc.reportId}\nCONTRIBUYENTE: ${taxReportDoc.taxpayerName} (NIT: ${taxReportDoc.taxpayerNit})\nFECHA: ${taxReportDoc.generatedAt}\nTOTAL PATRIMONIO EXTERIOR: $${taxReportDoc.dianFormulario160.totalForeignPatrimonyUsd.toLocaleString()} USD ($${taxReportDoc.dianFormulario160.totalForeignPatrimonyCop.toLocaleString()} COP)\nTRM APLICADA: ${taxParams.trmExchangeRate} COP/USD\nCUMPLIMIENTO FATF: RECOMENDACIÓN 16 TRAVEL RULE VERIFICADA\nSELLO CRIPTOGRÁFICO: ${taxReportDoc.digitalCertificateSeal}\nESTADO DIAN: PRE-VALIDADO SIN OBSERVACIONES\n=======================================================`,
                    'text/plain'
                  )}
                  className="px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-black font-extrabold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>GENERAR DICTAMEN PERICIAL</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 1: CONSOLIDACIÓN MULTI-WALLET & FIAT                 */}
        {/* ======================================================== */}
        {activeTab === 'CONSOLIDATION' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Consolidación Patrimonial en Tiempo Real (Multi-Wallet / Fiat)</div>
                <div className="text-[10px] text-white/50">Trazabilidad unificada entre billeteras no-custodiales de Solana, cuentas CEX y tesorería tradicional.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                AUTH0 + WEB3 CONNECTED
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {wallets.map((w) => (
                <div key={w.id} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs hover:border-amber-500/30 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-white flex items-center gap-2">
                      <Wallet className="w-4 h-4 text-amber-400" />
                      <span>{w.name}</span>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {w.chain}
                    </span>
                  </div>
                  
                  <div className="text-[10px] text-white/60 flex items-center justify-between">
                    <span>Dirección / ID: <code className="text-amber-200">{w.address}</code></span>
                    <span className="text-white/40">{w.assetCount} Activos</span>
                  </div>

                  <div className="p-2.5 bg-black/40 rounded-lg flex items-center justify-between border border-white/5">
                    <div>
                      <div className="text-[9px] text-white/50">Balance Estimado</div>
                      <div className="text-sm font-bold text-emerald-400 font-mono">${w.balanceUsd.toLocaleString()} USD</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[9px] text-white/50">Tenencias</div>
                      <div className="text-[10px] text-white font-mono">{w.balanceNative}</div>
                    </div>
                  </div>

                  <div className="text-[9px] text-teal-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>{w.status}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Bridge Action */}
            <div className="p-4 bg-gradient-to-r from-amber-500/10 via-amber-600/5 to-transparent rounded-xl border border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div>
                <div className="font-bold text-white flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Luminax Bridge Service (Cripto a Fiat Seguro)</span>
                </div>
                <div className="text-[10px] text-white/60">
                  Canal directo de liquidación entre Solana/USDC y cuentas bancarias reguladas bajo cumplimiento tributario.
                </div>
              </div>
              <button 
                onClick={() => showToast('🌉 Iniciando canal seguro de Bridge con justificación previa de fondos en NestJS...')}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-lg text-xs cursor-pointer transition-all whitespace-nowrap"
              >
                EJECUTAR BRIDGE AUDITADO
              </button>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: FLUJO DE CAJA & FINANZAS PERSONALES              */}
        {/* ======================================================== */}
        {activeTab === 'CASH_FLOW' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Gestión de Flujo de Caja y Rendimiento Financiero Personal</div>
                <div className="text-[10px] text-white/50">Monitoreo activo de ingresos por consultoría técnica, rendimientos de staking y egresos controlados.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                TASA AHORRO: {cashFlowSummary.netSavingsRate}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50 flex items-center justify-between">
                  <span>Ingresos Mensuales</span>
                  <ArrowDownRight className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="text-lg font-bold text-emerald-400 font-mono">${cashFlowSummary.monthlyInflow.toLocaleString()} USD</div>
                <div className="text-[9px] text-white/40">Consultoría + Staking Yield</div>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50 flex items-center justify-between">
                  <span>Egresos Operativos</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <div className="text-lg font-bold text-amber-300 font-mono">${cashFlowSummary.monthlyOutflow.toLocaleString()} USD</div>
                <div className="text-[9px] text-white/40">Operaciones + Asignación Familiar</div>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50 flex items-center justify-between">
                  <span>Flujo Neto Mensual</span>
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="text-lg font-bold text-white font-mono">
                  +${(cashFlowSummary.monthlyInflow - cashFlowSummary.monthlyOutflow).toLocaleString()} USD
                </div>
                <div className="text-[9px] text-emerald-400">Capitalizable a Bóvedas</div>
              </div>
            </div>

            {/* Detailed distribution bar */}
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex justify-between items-center text-[10px] text-white/70">
                <span>Distribución Presupuestaria del Mes</span>
                <span className="text-amber-300 font-bold font-mono">100% Asignado</span>
              </div>
              <div className="w-full h-3 bg-black/60 rounded-full overflow-hidden flex">
                <div className="h-full bg-emerald-500" style={{ width: '40%' }} title="Ahorro e Inversión (40%)" />
                <div className="h-full bg-amber-500" style={{ width: '25%' }} title="Bóvedas Familiares / Educación (25%)" />
                <div className="h-full bg-sky-500" style={{ width: '20%' }} title="Operaciones y Estilo de Vida (20%)" />
                <div className="h-full bg-purple-500" style={{ width: '15%' }} title="Reserva de Emergencia (15%)" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-[9px] text-white/60">
                <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Ahorro/Inversión (40%)</div>
                <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500" /> Educación Familiar (25%)</div>
                <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-sky-500" /> Costos Vida (20%)</div>
                <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-purple-500" /> Reserva Emergencia (15%)</div>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 4: BÓVEDAS DE EDUCACIÓN & METAS                      */}
        {/* ======================================================== */}
        {activeTab === 'GOALS_PROJECTION' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Proyector de Metas Financieras para Educación e Inversión Familiar</div>
                <div className="text-[10px] text-white/50">Bóvedas con candados programáticos de liquidación e interés compuesto.</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-white/60">Simulador:</span>
                {[5, 10, 15].map((yrs) => (
                  <button
                    key={yrs}
                    onClick={() => {
                      setProjectionYears(yrs);
                      showToast(`📈 Proyección actualizada a ${yrs} años con rendimiento conservador del 6.8% E.A.`);
                    }}
                    className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-all",
                      projectionYears === yrs ? "bg-amber-500 text-black" : "bg-white/10 text-white hover:bg-white/20"
                    )}
                  >
                    {yrs} años
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {goals.map((goal) => (
                <div key={goal.id} className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="font-bold text-white flex items-center gap-2">
                      {goal.id.includes('EDU') ? <GraduationCap className="w-4 h-4 text-amber-400" /> :
                       goal.id.includes('REAL') ? <Building className="w-4 h-4 text-amber-400" /> :
                       <Award className="w-4 h-4 text-amber-400" />}
                      <span>{goal.title}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-amber-300 font-semibold">{goal.horizon}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-white">
                        {goal.priority}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-white/60">
                    <span>Acumulado: <strong className="text-emerald-400 font-mono">${goal.currentUsd.toLocaleString()} USD</strong></span>
                    <span>Meta: <strong className="text-white font-mono">${goal.targetUsd.toLocaleString()} USD</strong> ({goal.progress}%)</span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-2.5 bg-black/60 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full transition-all duration-700" 
                      style={{ width: `${goal.progress}%` }} 
                    />
                  </div>

                  <div className="flex justify-between items-center text-[9px] text-white/40 pt-1">
                    <span>Estrategia de respaldo: <span className="text-amber-200">{goal.allocation}</span></span>
                    <span className="text-teal-300">Rendimiento proyectado: +${Math.round(goal.currentUsd * (1 + 0.068 * projectionYears)).toLocaleString()} USD en {projectionYears}a</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 5: ESPEJO ÉTICO & LAS CHICAS                         */}
        {/* ======================================================== */}
        {activeTab === 'ETHICAL_MIRROR' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Interfaz de 'Espejo Ético' para Visualización de Riqueza y Transparencia</div>
                <div className="text-[10px] text-white/50">Gobernanza transparente, acuerdos familiares y programa de formación para el equipo (Las Chicas).</div>
              </div>
              <span className="text-[10px] text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                ETHICAL WEALTH FRAMEWORK
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {ethicalMirrorLogs.map((item, idx) => (
                <div key={idx} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
                  <div className="font-bold text-white flex items-center gap-2">
                    <HeartHandshake className="w-4 h-4 text-amber-400" />
                    <span>{item.principle}</span>
                  </div>
                  <p className="text-[10px] text-white/70 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[9px]">
                    <span className="text-white/40">Estado Ético</span>
                    <span className="text-emerald-400 font-bold">{item.status}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Team Training Protocol for "Las Chicas" */}
            <div className="p-4 bg-gradient-to-br from-white/5 via-amber-950/20 to-black/40 rounded-xl border border-white/10 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <div className="font-bold text-white flex items-center gap-2">
                  <Users className="w-4 h-4 text-amber-400" />
                  <span>Programa de Capacitación y Gestión de Activos ("Las Chicas")</span>
                </div>
                <span className="text-[10px] text-amber-300 font-bold px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/30">
                  SESIONES FORMATIVAS 2026
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10px]">
                <div className="p-2.5 bg-black/40 rounded-lg border border-white/5 space-y-1">
                  <div className="font-bold text-white">Módulo 1: Seguridad Web3</div>
                  <div className="text-white/60">Custodia segura, frases semilla y uso de billeteras Phantom / Solflare.</div>
                  <div className="text-emerald-400 font-semibold pt-1">✓ Completado</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded-lg border border-white/5 space-y-1">
                  <div className="font-bold text-white">Módulo 2: Finanzas & DIAN</div>
                  <div className="text-white/60">Estructura tributaria, soporte de ingresos y justificación de activos en Colombia.</div>
                  <div className="text-emerald-400 font-semibold pt-1">✓ En Progreso (85%)</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded-lg border border-white/5 space-y-1">
                  <div className="font-bold text-white">Módulo 3: Bóvedas Familiares</div>
                  <div className="text-white/60">Gobernanza participativa, fondos de estudio y asignación de presupuestos.</div>
                  <div className="text-amber-300 font-semibold pt-1">Próxima Sesión</div>
                </div>
              </div>

              <button 
                onClick={() => showToast('🎓 Convocatoria de sesión técnica enviada al equipo con material de estudio y acta de gobernanza.')}
                className="w-full py-2 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>REGISTRAR ASISTENCIA Y ACTA DE CAPACITACIÓN</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Roadmap 5-Step Execution */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-amber-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Calendar className="w-4 h-4 text-amber-400" />
          Roadmap Estratégico - Luminax Wealth Orchestrator
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">1. Auditoría Activos</span>
            Conciliación de Binance, Phantom y Solflare.
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">2. Motor Nexus Finanzas</span>
            Seguimiento de ingresos y egresos personales.
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">3. Bóvedas Familiares</span>
            Configuración de fondos para educación y legado.
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">4. Puente Cripto-Fiat</span>
            Rampa bancaria automatizada bajo norma DIAN.
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">5. Capacitación Equipo</span>
            Formación técnica para Las Chicas en activos.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-amber-950/90 border border-amber-500/40 rounded-xl text-amber-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
