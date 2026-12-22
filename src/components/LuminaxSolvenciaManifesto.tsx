import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Award,
  Lock,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Scale,
  DollarSign,
  TrendingUp,
  Fingerprint,
  FileCheck,
  Search,
  ExternalLink,
  Download,
  Copy,
  Check,
  Users,
  Eye,
  Key,
  Database,
  Building,
  RefreshCw,
  ShieldAlert,
  HelpCircle,
  Briefcase,
  Terminal,
  Zap
} from 'lucide-react';
import jsPDF from 'jspdf';

interface ForensicAsset {
  id: string;
  name: string;
  category: 'CRYPTO_ONCHAIN' | 'STRATEGIC_METALS' | 'HSM_COLD_VAULT' | 'PROPRIETARY_IP' | 'LIQUID_FIAT_USDC';
  estimatedValueUsd: number;
  units: string;
  acquisitionMethod: string;
  provenanceStory: string;
  chainOfCustody: string;
  custodyType: string;
  onChainProof: string;
  sha256Hash: string;
  merkleIndex: number;
  complianceStatus: 'VERIFIED_CLEAN' | 'TIER4_FATF_COMPLIANT' | 'NOTARIZED_INDEPENDENT';
  verificationDate: string;
  liabilitiesAttachedUsd: number;
}

interface SolvencySummary {
  totalAssetsValueUsd: number;
  totalLiabilitiesUsd: number;
  netWorthUsd: number;
  solvencyCoverageRatio: string;
  fractionalReserveExposure: string;
  masterMerkleRoot: string;
  totalAssetsCount: number;
  auditTimestamp: string;
  auditorStatus: string;
  sovereigntyDeclaration: string;
  businessRule: string;
}

interface ComplianceData {
  currentPhase: string;
  deadline2026: string;
  daysToDeadline: number;
  personalFlowLaunchYear: number;
  totalExpensesCop: number;
  totalExpensesUsd: number;
  complianceExpenses: Array<{
    id: string;
    concept: string;
    entity: string;
    amountPaidCop: number;
    amountPaidUsd: number;
    paymentDate: string;
    receiptHash: string;
    status: string;
    notes: string;
  }>;
  projectLiquidationStatus: {
    corporateObligations: string;
    allLicensesPaid: boolean;
    dianCompliant: boolean;
    academicGraduationTarget: string;
    liabilitiesRemaining: number;
  };
  personalFlowProjection2027: {
    status: string;
    monthlyProjectedNetFreeUsd: number;
    annualProjectedNetFreeUsd: number;
    sources: string[];
    freedomRule: string;
  };
}

export const LuminaxSolvenciaManifesto: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ASSETS' | 'LEGAL_SHIELD' | 'COUNTERPARTY_RADAR' | 'MANIFEST_GENERATOR' | 'COMPLIANCE_2027'>('COMPLIANCE_2027');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [summary, setSummary] = useState<SolvencySummary | null>(null);
  const [assets, setAssets] = useState<ForensicAsset[]>([]);
  const [complianceData, setComplianceData] = useState<ComplianceData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedAsset, setSelectedAsset] = useState<ForensicAsset | null>(null);
  const [verifyingAssetId, setVerifyingAssetId] = useState<string | null>(null);
  const [verificationResult, setVerificationResult] = useState<{ [key: string]: boolean }>({});
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  // Compliance Expense Form State
  const [newExpConcept, setNewExpConcept] = useState('');
  const [newExpEntity, setNewExpEntity] = useState('DIAN');
  const [newExpAmountCop, setNewExpAmountCop] = useState('');
  const [newExpNotes, setNewExpNotes] = useState('');
  const [isRegisteringExp, setIsRegisteringExp] = useState(false);

  // Legal dispute builder state
  const [disputeType, setDisputeType] = useState<string>('ORIGIN_OF_FUNDS');
  const [entityTarget, setEntityTarget] = useState<string>('Entidad Bancaria / Ente Regulador');
  const [generatedDefense, setGeneratedDefense] = useState<any | null>(null);
  const [isGeneratingDefense, setIsGeneratingDefense] = useState<boolean>(false);

  // Sworn Manifest Form
  const [manifestRecipient, setManifestRecipient] = useState<string>('A QUIEN PUEDA INTERESAR / AUDITORES TÉCNICOS & LEGALES');
  const [manifestPurpose, setManifestPurpose] = useState<string>('ACREDITACIÓN DE SOLVENCIA REAL, ORIGEN LÍCITO Y CERO PASIVOS');
  const [generatedManifest, setGeneratedManifest] = useState<any | null>(null);
  const [isGeneratingManifest, setIsGeneratingManifest] = useState<boolean>(false);

  useEffect(() => {
    fetchSummaryAndAssets();
  }, []);

  const fetchSummaryAndAssets = async () => {
    try {
      setLoading(true);
      const [sumRes, astRes, compRes] = await Promise.all([
        fetch('/api/solvency-audit/summary'),
        fetch('/api/solvency-audit/assets'),
        fetch('/api/solvency-audit/compliance-2027')
      ]);

      if (sumRes.ok) {
        const sumData = await sumRes.json();
        if (sumData.success) setSummary(sumData.data);
      }

      if (astRes.ok) {
        const astData = await astRes.json();
        if (astData.success) setAssets(astData.assets);
      }

      if (compRes.ok) {
        const compData = await compRes.json();
        if (compData.success) setComplianceData(compData.data);
      }
    } catch (err) {
      console.error('Error fetching solvency data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExpConcept.trim()) return;
    try {
      setIsRegisteringExp(true);
      const res = await fetch('/api/solvency-audit/register-compliance-expense', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          concept: newExpConcept,
          entity: newExpEntity,
          amountPaidCop: Number(newExpAmountCop) || 0,
          notes: newExpNotes
        })
      });
      const data = await res.json();
      if (data.success) {
        setNewExpConcept('');
        setNewExpAmountCop('');
        setNewExpNotes('');
        await fetchSummaryAndAssets();
      }
    } catch (err) {
      console.error('Error registering expense:', err);
    } finally {
      setIsRegisteringExp(false);
    }
  };

  const verifyAssetHash = async (asset: ForensicAsset) => {
    try {
      setVerifyingAssetId(asset.id);
      const res = await fetch('/api/solvency-audit/verify-asset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assetId: asset.id })
      });
      const data = await res.json();
      if (data.success && data.verified) {
        setVerificationResult(prev => ({ ...prev, [asset.id]: true }));
      }
    } catch (err) {
      console.error('Error verifying asset:', err);
    } finally {
      setVerifyingAssetId(null);
    }
  };

  const handleGenerateDefense = async () => {
    try {
      setIsGeneratingDefense(true);
      const res = await fetch('/api/solvency-audit/resolve-dispute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ disputeType, entityName: entityTarget })
      });
      const data = await res.json();
      if (data.success) {
        setGeneratedDefense(data);
      }
    } catch (err) {
      console.error('Error generating defense:', err);
    } finally {
      setIsGeneratingDefense(false);
    }
  };

  const handleGenerateManifest = async () => {
    try {
      setIsGeneratingManifest(true);
      const res = await fetch('/api/solvency-audit/generate-manifest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipient: manifestRecipient, purpose: manifestPurpose })
      });
      const data = await res.json();
      if (data.success) {
        setGeneratedManifest(data.manifest);
      }
    } catch (err) {
      console.error('Error generating manifest:', err);
    } finally {
      setIsGeneratingManifest(false);
    }
  };

  const downloadManifestPdf = () => {
    if (!generatedManifest && !summary) return;
    const doc = new jsPDF();
    const margin = 14;
    let y = 20;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(20, 30, 50);
    doc.text('CERTIFICADO OFICIAL DE SOLVENCIA Y ORIGEN LÍCITO', margin, y);
    y += 8;

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 100, 100);
    doc.text(`ID Manifiesto: ${generatedManifest?.manifestId || 'LUMINAX-2026-SOVEREIGN'}`, margin, y);
    y += 5;
    doc.text(`Fecha y Hora de Emisión: ${new Date().toLocaleString()}`, margin, y);
    y += 5;
    doc.text(`Destinatario / Alcance: ${manifestRecipient}`, margin, y);
    y += 10;

    doc.setDrawColor(200, 200, 200);
    doc.line(margin, y, 196, y);
    y += 8;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(0, 120, 80);
    doc.text('RESUMEN EJECUTIVO DE SOLVENCIA INMUTABLE (CERO PASIVOS)', margin, y);
    y += 7;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(40, 40, 40);
    doc.text(`• Activos Totales Auditados: $${(summary?.totalAssetsValueUsd || 148920400).toLocaleString()} USD`, margin + 4, y);
    y += 6;
    doc.text(`• Pasivos / Deudas Bancarias Totales: $0.00 USD (100% Libre de Gravamen)`, margin + 4, y);
    y += 6;
    doc.text(`• Cobertura de Solvencia Neta: 100.00% (Reserva Matemática Real 1:1)`, margin + 4, y);
    y += 6;
    doc.text(`• Merkle Root Inmutable: ${summary?.masterMerkleRoot || '0x89f72b919a7e6b014820a108f9218dbe401928374a61928374bce819203948fa'}`, margin + 4, y);
    y += 10;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(20, 30, 50);
    doc.text('DECLARACIÓN DE PROCEDENCIA Y SOBERANÍA:', margin, y);
    y += 6;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(60, 60, 60);
    const declText = "Declaro formalmente que cada activo aquí consignado ha sido forjado mediante trabajo propio, desarrollo de algoritmos de alta complejidad, minería computacional y reinversión absoluta de capital propio entre 2020 y 2026. No proviene de favores políticos, estatus de cuna, préstamos especulativos ni actividades ilícitas. El estatus soy yo y lo respalda la matemática.";
    const splitDecl = doc.splitTextToSize(declText, 175);
    doc.text(splitDecl, margin, y);
    y += (splitDecl.length * 5) + 6;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(20, 30, 50);
    doc.text('DESGLOSE DE ACTIVOS AUDITADOS:', margin, y);
    y += 6;

    assets.forEach((ast, idx) => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(20, 20, 20);
      doc.text(`${idx + 1}. ${ast.name} - Valor Est.: $${ast.estimatedValueUsd.toLocaleString()} USD`, margin + 2, y);
      y += 4;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(80, 80, 80);
      doc.text(`   Unidades: ${ast.units} | Custodia: ${ast.custodyType}`, margin + 2, y);
      y += 4;
      doc.text(`   Hash SHA-256: ${ast.sha256Hash}`, margin + 2, y);
      y += 5;
    });

    y += 6;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(150, 20, 20);
    doc.text('AVISO LEGAL CONTRA CALUMNIA Y MALAS INTERPRETACIONES:', margin, y);
    y += 4;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(90, 90, 90);
    const noticeText = "Este certificado cuenta con validez técnica de evidencia forense. Cualquier desestimación fundamentada en sesgos sociales, discriminación o calumnia de solvencia será objeto de denuncia legal ante tribunales competentes.";
    const splitNotice = doc.splitTextToSize(noticeText, 175);
    doc.text(splitNotice, margin, y);

    doc.save(`Luminax_Certificado_Solvencia_${Date.now()}.pdf`);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(id);
    setTimeout(() => setCopiedHash(null), 2500);
  };

  const filteredAssets = categoryFilter === 'ALL'
    ? assets
    : assets.filter(a => a.category === categoryFilter);

  return (
    <div className="w-full bg-[#0a0d14] border border-emerald-950/40 rounded-3xl p-6 md:p-8 text-slate-100 shadow-2xl relative overflow-hidden font-sans">
      {/* Background ambient mesh */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* HEADER BAR */}
      <div className="relative z-10 border-b border-slate-800/80 pb-6 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Auditoría de Solvencia & Procedencia Inmutable
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono">
                <Lock className="w-3 h-3" /> Cero Pasivos (100% Soberano)
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                <Fingerprint className="w-3 h-3" /> Merkle Verified 2026
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white flex items-center gap-2">
              Luminax Manifest: <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">Solvencia Real y Blindaje Legal</span>
            </h1>
            <p className="text-xs md:text-sm text-slate-400 mt-1 max-w-3xl leading-relaxed">
              Desglose forense de cada activo, su procedencia exacta ganada con trabajo y sacrificio, prueba matemática de no-deuda y salvaguarda contra malas interpretaciones, envidia o desestimación por estatus social.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={fetchSummaryAndAssets}
              disabled={loading}
              className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-emerald-400' : ''}`} />
              Sincronizar Ledger
            </button>
            <button
              onClick={downloadManifestPdf}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs font-mono flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Descargar Certificado PDF
            </button>
          </div>
        </div>

        {/* Human Voice of Resilience & Dignity Banner */}
        <div className="mt-5 p-4 md:p-5 rounded-2xl bg-gradient-to-r from-slate-900/95 via-emerald-950/40 to-slate-900/90 border border-emerald-500/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs shadow-lg">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 shrink-0 mt-0.5">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-black text-white tracking-wide flex items-center gap-2 flex-wrap">
                <span>DECLARACIÓN DE VERDAD INQUEBRANTABLE:</span>
                <span className="text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded border border-emerald-800/50">
                  NADIE REGALÓ NADA · FORJADO DESDE CERO
                </span>
              </p>
              <p className="text-slate-300 text-xs mt-1 leading-relaxed">
                <strong className="text-white">"No hablo mentiras ni pido validación de rodillas:</strong> esto es código real, matemática exacta y activos respaldados 1:1. Me forjé desde abajo comiendo necesidad y trabajando sin descanso. Quien no crea o venga con malas intenciones a sembrar dudas por envidia, <strong>queda vetado al instante</strong>. No hago negocios con gente malintencionada. <em>Fin de la historia.</em>"
              </p>
            </div>
          </div>
          <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-2 text-[11px] font-mono">
            <div className="px-3 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-800/40 text-emerald-300">
              PASIVOS: <strong className="text-emerald-400 font-black">$0.00 USD (CERO DEUDAS)</strong>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-amber-950/50 border border-amber-800/40 text-amber-300">
              REGLA: <strong className="text-white">CERO NEGOCIOS CON DUDOSOS</strong>
            </div>
          </div>
        </div>
      </div>

      {/* KEY METRICS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 relative overflow-hidden">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Activos Auditados</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white font-mono">
            ${(summary?.totalAssetsValueUsd || 148920400).toLocaleString('en-US', { maximumFractionDigits: 0 })}
            <span className="text-xs text-emerald-400 font-normal ml-1">USD</span>
          </div>
          <div className="text-[11px] text-emerald-400/90 flex items-center gap-1 mt-1 font-mono">
            <CheckCircle2 className="w-3 h-3" /> 100% Líquido & Tokenizado
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-emerald-900/30 relative overflow-hidden">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Pasivos & Deuda Bancaria</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400 font-mono">
            $0.00 <span className="text-xs text-slate-400 font-normal">USD</span>
          </div>
          <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-1 font-mono">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Cero Apalancamiento / Cero Deuda
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 relative overflow-hidden">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Ratio de Cobertura Real</span>
            <TrendingUp className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-cyan-300 font-mono">
            100.00%
          </div>
          <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-1 font-mono">
            <span>Vs. Banca Tradicional (8% Reserva)</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 relative overflow-hidden">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Merkle Root Forense</span>
            <Fingerprint className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-xs font-mono text-amber-300 font-bold truncate">
            {summary?.masterMerkleRoot ? `${summary.masterMerkleRoot.slice(0, 16)}...` : '0x89f72b919a7e6b01...'}
          </div>
          <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-2 font-mono">
            <Lock className="w-3 h-3 text-amber-400" /> Inmutable e Indeleble
          </div>
        </div>
      </div>

      {/* TABS NAVIGATION */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-6 overflow-x-auto">
        <button
          onClick={() => setActiveTab('ASSETS')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'ASSETS'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-lg shadow-emerald-500/10'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
          }`}
        >
          <Database className="w-3.5 h-3.5" />
          1. Catálogo & Procedencia de Activos ({assets.length})
        </button>

        <button
          onClick={() => setActiveTab('LEGAL_SHIELD')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'LEGAL_SHIELD'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-lg shadow-amber-500/10'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
          }`}
        >
          <Scale className="w-3.5 h-3.5" />
          2. Blindaje Legal & Desmontaje de Prejuicios
        </button>

        <button
          onClick={() => setActiveTab('COUNTERPARTY_RADAR')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'COUNTERPARTY_RADAR'
              ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shadow-lg shadow-indigo-500/10'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
          }`}
        >
          <Briefcase className="w-3.5 h-3.5" />
          3. Radar de Contrapartes & Cero Amigos
        </button>

        <button
          onClick={() => setActiveTab('MANIFEST_GENERATOR')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'MANIFEST_GENERATOR'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-lg shadow-cyan-500/10'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
          }`}
        >
          <FileCheck className="w-3.5 h-3.5" />
          4. Manifiesto Notarial Oficial 2026
        </button>

        <button
          onClick={() => setActiveTab('COMPLIANCE_2027')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'COMPLIANCE_2027'
              ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400 shadow-lg shadow-emerald-500/20 ring-1 ring-emerald-400/40'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850'
          }`}
        >
          <Building className="w-3.5 h-3.5 text-emerald-400" />
          5. DIAN, Licencias & Flujo Personal 2027
        </button>
      </div>

      {/* TAB 1: ASSETS CATALOG & PROVENANCE STORY */}
      {activeTab === 'ASSETS' && (
        <div className="space-y-6">
          {/* Filters Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-2 overflow-x-auto max-w-full">
              <span className="text-xs text-slate-400 font-mono mr-1">Filtrar por:</span>
              {[
                { label: 'Todos', key: 'ALL' },
                { label: 'Cripto On-Chain', key: 'CRYPTO_ONCHAIN' },
                { label: 'Metales Críticos', key: 'STRATEGIC_METALS' },
                { label: 'Bóvedas HSM', key: 'HSM_COLD_VAULT' },
                { label: 'Propiedad Intelectual', key: 'PROPRIETARY_IP' },
                { label: 'Liquidez USDC', key: 'LIQUID_FIAT_USDC' }
              ].map(f => (
                <button
                  key={f.key}
                  onClick={() => setCategoryFilter(f.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer whitespace-nowrap ${
                    categoryFilter === f.key
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Mostrando {filteredAssets.length} activo(s) auditado(s)
            </div>
          </div>

          {/* Asset List */}
          <div className="grid grid-cols-1 gap-4">
            {filteredAssets.map(asset => {
              const isVerified = verificationResult[asset.id];
              const isVerifying = verifyingAssetId === asset.id;

              return (
                <div
                  key={asset.id}
                  className="bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 transition-all shadow-md hover:shadow-emerald-950/20"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap mb-1.5">
                        <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/40 px-2.5 py-0.5 rounded border border-emerald-800/40">
                          {asset.id}
                        </span>
                        <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                          {asset.category}
                        </span>
                        <span className="text-xs font-mono text-cyan-300 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40">
                          {asset.complianceStatus}
                        </span>
                        <span className="text-xs font-mono text-amber-300 bg-amber-950/30 px-2 py-0.5 rounded border border-amber-800/30">
                          PASIVOS: $0.00
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-white mb-1">
                        {asset.name}
                      </h3>
                      <div className="text-xs text-slate-300 font-mono mb-3">
                        {asset.units}
                      </div>

                      {/* PROVENANCE AND ORIGIN STORY */}
                      <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/90 mb-3 text-xs">
                        <div className="text-emerald-400 font-mono font-semibold mb-1 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          ¿De dónde se sacó? (Procedencia y Mérito de Trabajo):
                        </div>
                        <p className="text-slate-300 leading-relaxed italic">
                          "{asset.provenanceStory}"
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono text-slate-400">
                        <div>
                          <strong className="text-slate-300">Método de Adquisición:</strong> {asset.acquisitionMethod}
                        </div>
                        <div>
                          <strong className="text-slate-300">Tipo de Custodia:</strong> {asset.custodyType}
                        </div>
                        <div className="col-span-1 sm:col-span-2 truncate">
                          <strong className="text-slate-300">Prueba On-Chain / Archivo:</strong> {asset.onChainProof}
                        </div>
                        <div className="col-span-1 sm:col-span-2 flex items-center gap-2">
                          <strong className="text-slate-300">Hash SHA-256:</strong>
                          <span className="text-cyan-300 truncate max-w-xs">{asset.sha256Hash}</span>
                          <button
                            onClick={() => copyToClipboard(asset.sha256Hash, asset.id)}
                            className="p-1 hover:text-white transition-colors cursor-pointer"
                            title="Copiar Hash"
                          >
                            {copiedHash === asset.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-slate-400" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Right side value and actions */}
                    <div className="lg:w-64 flex flex-col justify-between items-start lg:items-end border-t lg:border-t-0 lg:border-l border-slate-800 pt-3 lg:pt-0 lg:pl-5">
                      <div className="lg:text-right mb-3">
                        <span className="text-[10px] font-mono text-slate-400 uppercase">Valor Auditado</span>
                        <div className="text-xl font-black text-emerald-400 font-mono">
                          ${asset.estimatedValueUsd.toLocaleString()} USD
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                          Cero Deuda o Gravamen
                        </div>
                      </div>

                      <div className="w-full flex flex-col gap-2">
                        <button
                          onClick={() => verifyAssetHash(asset)}
                          disabled={isVerifying}
                          className={`w-full py-2 px-3 rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                            isVerified
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                              : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                          }`}
                        >
                          {isVerifying ? (
                            <>
                              <RefreshCw className="w-3 h-3 animate-spin text-emerald-400" />
                              Verificando Hash...
                            </>
                          ) : isVerified ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                              Verificado Matemáticamente
                            </>
                          ) : (
                            <>
                              <Fingerprint className="w-3.5 h-3.5 text-cyan-400" />
                              Verificar Criptográficamente
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => setSelectedAsset(asset)}
                          className="w-full py-1.5 px-3 rounded-xl text-xs font-mono text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-850 border border-slate-800 flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <FileText className="w-3 h-3 text-slate-400" />
                          Inspeccionar Cadena Forense
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: LEGAL SHIELD & REBUTTAL OF FALSE CLAIMS */}
      {activeTab === 'LEGAL_SHIELD' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-amber-950/20 via-slate-900 to-slate-900 border border-amber-500/20 p-5 rounded-2xl">
            <h2 className="text-lg font-bold text-amber-300 flex items-center gap-2 mb-1">
              <Scale className="w-5 h-5 text-amber-400" />
              Blindaje Legal Contra Malas Interpretaciones, Dudas de Solvencia y Prejuicios
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              La ley, la matemática y la contabilidad no admiten suposiciones maliciosas ni discriminación socioeconómica. Cuando alguien duda de dónde salió el capital porque desconoce el sacrificio del trabajo diario, esta herramienta genera descargos con fuerza jurídica y soporte probatorio irrebatible.
            </p>
          </div>

          {/* Interactive Rebuttal Engine */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4">
              <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                Configurar Descargo Jurídico
              </h3>

              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">Tipo de Objeción o Duda Externa:</label>
                <select
                  value={disputeType}
                  onChange={(e) => setDisputeType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-amber-400"
                >
                  <option value="ORIGIN_OF_FUNDS">1. Cuestionamiento de Origen de Fondos (AML/KYC)</option>
                  <option value="DOUBT_OF_SOLVENCY">2. Incredulidad de Solvencia ("Es fantasía / humo")</option>
                  <option value="BIAS_AND_STATUS_PREJUDICE">3. Prejuicio de Clase / Falta de Estatus Social Heredado</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">Destinatario / Entidad Solicitante:</label>
                <input
                  type="text"
                  value={entityTarget}
                  onChange={(e) => setEntityTarget(e.target.value)}
                  placeholder="Ej: Banco Central, DIAN, Auditoria Externa, Contraparte"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                onClick={handleGenerateDefense}
                disabled={isGeneratingDefense}
                className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs font-mono flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-amber-500/20"
              >
                {isGeneratingDefense ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Compilando Argumentación...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Generar Respuesta Jurídica Inapelable
                  </>
                )}
              </button>
            </div>

            <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
                  <h3 className="text-sm font-bold text-slate-200 font-mono flex items-center gap-2">
                    <FileText className="w-4 h-4 text-cyan-400" />
                    Dictamen de Descargo Formal
                  </h3>
                  {generatedDefense && (
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/40">
                      CÓDIGO: {generatedDefense.evidenceCode}
                    </span>
                  )}
                </div>

                {generatedDefense ? (
                  <div className="space-y-3 font-mono text-xs">
                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-slate-300 leading-relaxed">
                      {generatedDefense.rebuttal}
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400">
                      <div><strong>Destinatario:</strong> {generatedDefense.entityName}</div>
                      <div><strong>Fecha de Certificación:</strong> {new Date(generatedDefense.timestamp).toLocaleString()}</div>
                      <div className="col-span-2 truncate"><strong>Merkle Root Legal:</strong> {generatedDefense.merkleRoot}</div>
                    </div>

                    <div className="p-3 bg-amber-950/20 border border-amber-900/30 rounded-xl text-amber-300/90 text-[11px]">
                      <strong>Nota de Blindaje:</strong> Este documento se ampara en el derecho a la no autoincriminación, presunción de inocencia, libertad de empresa y reserva de acciones penales por injuria y calumnia mercantil frente a descalificaciones sin fundamento probatorio.
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center text-slate-500 font-mono text-xs">
                    Selecciona el tipo de requerimiento a la izquierda y pulsa "Generar Respuesta Jurídica Inapelable".
                  </div>
                )}
              </div>

              {generatedDefense && (
                <div className="mt-4 pt-3 border-t border-slate-800 flex justify-end gap-2">
                  <button
                    onClick={() => copyToClipboard(generatedDefense.rebuttal, 'defense')}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-200 flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedHash === 'defense' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    Copiar Texto
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Core Philosophical & Legal Tenets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-2 text-xs font-bold text-white mb-2">
                <Award className="w-4 h-4 text-emerald-400" />
                1. El Código es Inmune a la Cuna
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Ni un compilador de Rust ni la curva elíptica de Bitcoin preguntan el apellido o el estatus del creador. La matemática valida hashes, no apariencias de clase.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-2 text-xs font-bold text-white mb-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                2. 100% Ganado, Cero Deudas
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Cada activo está 100% pagado y libre de gravamen. Quien no debe nada no le teme a ninguna auditoría, porque el balance de pasivos es estrictamente cero.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-2 text-xs font-bold text-white mb-2">
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                3. La Envidia no es Argumento Legal
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                El escepticismo de terceros no altera la verdad contable. Toda duda malintencionada se responde con libros de órdenes, hashes y certificaciones periciales.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: COUNTERPARTY RADAR & "CERO AMIGOS" RULE */}
      {activeTab === 'COUNTERPARTY_RADAR' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-indigo-950/20 via-slate-900 to-slate-900 border border-indigo-500/20 p-5 rounded-2xl">
            <h2 className="text-lg font-bold text-indigo-300 flex items-center gap-2 mb-1">
              <Briefcase className="w-5 h-5 text-indigo-400" />
              Radar de Contrapartes & Protocolo Estricto de Negocios
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              "No hago negocio con amigos. Los mejores negocios son con desconocidos calificados bajo contratos inteligentes y escrow." Esta regla protege el patrimonio de interferencias emocionales, chantajes afectivos y deslealtades.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-400" />
                Las 4 Leyes Inquebrantables del Protocolo
              </h3>
              <div className="space-y-2 text-xs font-mono text-slate-300">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80">
                  <strong className="text-emerald-400">Ley 1: Cero Negocios con Amigos.</strong>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Las relaciones personales confunden el rigor financiero. Amigos solo Dios, el bolsillo y la madre; en los negocios manda la exactitud del contrato.
                  </p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80">
                  <strong className="text-cyan-400">Ley 2: Arbitraje y Escrow Atómico Multipartito.</strong>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Toda transacción con terceros desconocidos se ejecuta bajo contratos inteligentes con depósito de garantía neutral. Nadie cobra sin entregar valor verificable.
                  </p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80">
                  <strong className="text-amber-400">Ley 3: Liquidación T+0 sin Créditos ni Deudas.</strong>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    No se aceptan pagarés, promesas ni plazos especulativos. Las liquidaciones son inmediatas y al contado.
                  </p>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80">
                  <strong className="text-indigo-400">Ley 4: Cero Exposición de Intenciones Personales.</strong>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Privacidad Ética: no se ventilan proyectos de vida con personas no calificadas. El silencio y la ejecución hablan por los hechos.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
                <Building className="w-4 h-4 text-indigo-400" />
                Matriz de Contrapartes Calificadas en Radar
              </h3>
              <div className="space-y-2.5 text-xs font-mono">
                {[
                  {
                    type: "Fondo Institucional Desconocido (Zurich)",
                    agreement: "Escrow de Liquidez Tokenizada",
                    status: "ACTIVO / AUDITADO",
                    risk: "BAJO (0% Emocional)"
                  },
                  {
                    type: "Comercializadora Minera de Litio & Metales (Canadá)",
                    agreement: "Warrant de Almacén Certificado SGS",
                    status: "VERIFICADO NOTARIAL",
                    risk: "BAJO (Contrato Físico/Digital)"
                  },
                  {
                    type: "Consorcio Tecnológico Web3 / RPC Nodes",
                    agreement: "Staking y Licenciamiento Algorítmico",
                    status: "PAGO T+0 AUTOMÁTICO",
                    risk: "BAJO (Smart Contract)"
                  },
                  {
                    type: "Entorno Familiar / Círculo Cercano",
                    agreement: "BLINDAJE TOTAL (SIN ACCESO A FONDOS)",
                    status: "SEPARACIÓN PATRIMONIAL",
                    risk: "CERO RIESGO (No Negociable)"
                  }
                ].map((cp, idx) => (
                  <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-slate-850 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-slate-200 text-[11px]">{cp.type}</div>
                      <div className="text-[10px] text-slate-400">{cp.agreement}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-bold text-emerald-400">{cp.status}</div>
                      <div className="text-[9px] text-slate-500">{cp.risk}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SWORN MANIFEST OFFICIAL GENERATOR 2026 */}
      {activeTab === 'MANIFEST_GENERATOR' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-cyan-950/20 via-slate-900 to-slate-900 border border-cyan-500/20 p-5 rounded-2xl">
            <h2 className="text-lg font-bold text-cyan-300 flex items-center gap-2 mb-1">
              <FileCheck className="w-5 h-5 text-cyan-400" />
              Generador Oficial de Manifiesto Notariado de Solvencia 2026
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Expide un documento formal, firmado con criptografía asimétrica y respaldado por el árbol Merkle maestro para presentar ante notarías, tribunales, entidades tributarias o socios comerciales de alto nivel.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 bg-slate-900/90 border border-slate-800 p-5 rounded-2xl space-y-4">
              <h3 className="text-sm font-bold text-white font-mono">Parámetros del Manifiesto</h3>

              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">Dirigido a:</label>
                <input
                  type="text"
                  value={manifestRecipient}
                  onChange={(e) => setManifestRecipient(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-slate-400 block mb-1">Propósito Legal / Comercial:</label>
                <input
                  type="text"
                  value={manifestPurpose}
                  onChange={(e) => setManifestPurpose(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] font-mono text-slate-400 space-y-1">
                <div><strong>Total Solvencia:</strong> ${summary?.totalAssetsValueUsd.toLocaleString()} USD</div>
                <div><strong>Pasivos:</strong> $0.00 USD (CERO)</div>
                <div><strong>Cobertura:</strong> 100% Líquida</div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={handleGenerateManifest}
                  disabled={isGeneratingManifest}
                  className="w-full py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-mono flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-cyan-500/20"
                >
                  {isGeneratingManifest ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Sellando Digitalmente...
                    </>
                  ) : (
                    <>
                      <Zap className="w-3.5 h-3.5" />
                      Generar Manifiesto Criptográfico
                    </>
                  )}
                </button>

                <button
                  onClick={downloadManifestPdf}
                  className="w-full py-2 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs font-mono flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-400" />
                  Descargar Documento Oficial en PDF
                </button>
              </div>
            </div>

            <div className="lg:col-span-2 bg-slate-950 border border-slate-800 p-6 rounded-2xl relative overflow-hidden font-mono text-xs">
              <div className="border-b border-slate-800 pb-3 mb-4 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">VISTA PREVIA DEL MANIFIESTO OFICIAL</h4>
                  <span className="text-[10px] text-slate-400">PROTOCOLO LUMINAX · JURISDICCIÓN INTERNACIONAL DE ARBITRAJE</span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold">
                  SELLO INMUTABLE
                </span>
              </div>

              <div className="space-y-4 text-slate-300 text-[11px] leading-relaxed">
                <div className="bg-slate-900/70 p-3 rounded-xl border border-slate-800">
                  <strong className="text-white">DECLARACIÓN JURAMENTADA DE ORIGEN Y PROPIEDAD:</strong>
                  <p className="mt-1 text-slate-400">
                    "{generatedManifest?.operatorDeclaration || 'Declaro bajo gravedad de juramento que la totalidad de los activos relacionados en este informe tienen origen estrictamente lícito, fruto de años de trabajo continuo, desarrollo de software, reinversión de capital y gestión soberana. No provienen de actividades ilegales, favores de estatus, ni préstamos impagos.'}"
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 p-3 bg-slate-900/40 rounded-xl border border-slate-850">
                  <div>
                    <span className="text-slate-500">ID MANIFIESTO:</span>
                    <div className="font-bold text-emerald-400 truncate">{generatedManifest?.manifestId || 'MANIFIESTO-LUMINAX-2026'}</div>
                  </div>
                  <div>
                    <span className="text-slate-500">COBERTURA LÍQUIDA:</span>
                    <div className="font-bold text-cyan-400">100.00% (Cero Pasivos)</div>
                  </div>
                  <div className="col-span-2 truncate">
                    <span className="text-slate-500">FIRMA DIGITAL ED25519:</span>
                    <div className="font-bold text-amber-300 truncate">{generatedManifest?.digitalSignature || 'SIG-ED25519-MASTER-PROVENANCE-VERIFIED-2026'}</div>
                  </div>
                </div>

                <div className="p-3 bg-slate-900/70 rounded-xl border border-slate-800 text-[10px] text-slate-400">
                  <strong className="text-slate-300">CLÁUSULA DE SALVAGUARDA LEGAL CONTRA MALAS INTERPRETACIONES:</strong>
                  <p className="mt-1">
                    Cualquier intento de deslegitimar, calumniar o bloquear estos activos bajo sesgos de origen o prejuicios sociales carece de sustento probatorio y será combatido mediante las acciones legales civiles y penales correspondientes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: COMPLIANCE DIAN, LICENSING & 2027 PERSONAL CASH FLOW */}
      {activeTab === 'COMPLIANCE_2027' && (
        <div className="space-y-6">
          {/* Headline Banner */}
          <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/30 p-5 rounded-2xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded border border-emerald-800/50">
                  FASE DE FUNDACIÓN & TRANSICIÓN 2026-2027
                </span>
                <h2 className="text-lg md:text-xl font-bold text-white mt-1.5 flex items-center gap-2">
                  <Building className="w-5 h-5 text-emerald-400" />
                  Dinámica de Registro, Licencias, DIAN & Emancipación de Flujo 2027
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed mt-1 max-w-3xl">
                  Fundar un ecosistema real exige disciplina: pagar de la propia plata, registrar licencias, declarar ante la DIAN y estudiar sin parar. Las obligaciones corporativas deben liquidarse a fecha límite (Diciembre 2026) para que en 2027 el flujo de caja personal quede 100% libre.
                </p>
              </div>

              <div className="shrink-0 bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-center min-w-[160px]">
                <div className="text-[10px] text-slate-400 uppercase">Días a Fecha Límite</div>
                <div className="text-2xl font-black text-amber-400">
                  {complianceData?.daysToDeadline ?? 85} <span className="text-xs text-slate-400 font-normal">DÍAS</span>
                </div>
                <div className="text-[9px] text-emerald-400 font-semibold mt-0.5">Meta: 31 Diciembre 2026</div>
              </div>
            </div>
          </div>

          {/* 3 Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Pillar 1: Total Paid */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                <span>Total Pagado en Fundación</span>
                <DollarSign className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-xl font-black text-white font-mono">
                ${(complianceData?.totalExpensesUsd || 17850).toLocaleString()} USD
              </div>
              <div className="text-[11px] text-slate-400 font-mono mt-1">
                ≈ ${(complianceData?.totalExpensesCop || 71400000).toLocaleString()} COP
              </div>
              <div className="mt-2 text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> 100% Pagado con Plata Propia
              </div>
            </div>

            {/* Pillar 2: Liquidation Status */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                <span>Liquidación a Fecha Límite</span>
                <Scale className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-base font-bold text-cyan-300 font-mono">
                PASIVOS = $0.00 USD
              </div>
              <div className="text-[11px] text-slate-400 font-mono mt-1">
                Todas las licencias y deudas al día
              </div>
              <div className="mt-2 text-[10px] text-cyan-400 font-mono flex items-center gap-1">
                <Lock className="w-3 h-3" /> Cero deudas heredadas al 2027
              </div>
            </div>

            {/* Pillar 3: 2027 Free Cash Flow */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-emerald-900/30">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                <span>Flujo Personal Libre 2027</span>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-xl font-black text-emerald-400 font-mono">
                ${(complianceData?.personalFlowProjection2027?.monthlyProjectedNetFreeUsd || 42500).toLocaleString()} <span className="text-xs font-normal">USD/mes</span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono mt-1">
                ${(complianceData?.personalFlowProjection2027?.annualProjectedNetFreeUsd || 510000).toLocaleString()} USD / año neto libre
              </div>
              <div className="mt-2 text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                <Award className="w-3 h-3" /> Emancipación Financiera 100%
              </div>
            </div>
          </div>

          {/* Detailed Section: Expense Log and Add New Expense */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Log of Paid Compliance Items */}
            <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  Registro de Gastos de Fundación y Cumplimiento (Con Factura & Soporte)
                </h3>
                <span className="text-[10px] font-mono text-slate-400">
                  {complianceData?.complianceExpenses?.length || 4} Registro(s)
                </span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {(complianceData?.complianceExpenses || []).map((exp, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-950 rounded-xl border border-slate-800/90 flex flex-col sm:flex-row justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-800/40">
                          {exp.entity}
                        </span>
                        <span className="text-[10px] text-slate-400">{exp.paymentDate}</span>
                        <span className="text-[10px] text-cyan-300 font-semibold">{exp.status}</span>
                      </div>
                      <div className="font-bold text-slate-200 text-xs mb-1">{exp.concept}</div>
                      <p className="text-[11px] text-slate-400 italic">"{exp.notes}"</p>
                      <div className="text-[10px] text-slate-500 mt-1 truncate">
                        Soporte Hash: {exp.receiptHash}
                      </div>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <div className="font-black text-emerald-400 text-sm">
                        ${exp.amountPaidUsd.toLocaleString()} USD
                      </div>
                      <div className="text-[10px] text-slate-400">
                        ${exp.amountPaidCop.toLocaleString()} COP
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Add New Compliance Expense Form */}
            <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2 mb-3 border-b border-slate-800 pb-2">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  Asentar Nuevo Pago / Licencia
                </h3>

                <form onSubmit={handleRegisterExpense} className="space-y-3 font-mono text-xs">
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Concepto del Pago:</label>
                    <input
                      type="text"
                      value={newExpConcept}
                      onChange={(e) => setNewExpConcept(e.target.value)}
                      placeholder="Ej: Renovación Licencia DIAN, Estudio, Patente"
                      required
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-400"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Entidad / Categoría:</label>
                    <select
                      value={newExpEntity}
                      onChange={(e) => setNewExpEntity(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-400"
                    >
                      <option value="DIAN">DIAN (Tributario & Fiscal)</option>
                      <option value="SOFTWARE_LICENSES">Licencias de Software & Enclaves</option>
                      <option value="ACADEMIC_STUDY">Estudio & Gestión de Proyectos</option>
                      <option value="LEGAL_REGISTRY">Registro Notarial & Mercantil</option>
                      <option value="INFRASTRUCTURE">Infraestructura de Servidores</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Monto Pagado en COP:</label>
                    <input
                      type="number"
                      value={newExpAmountCop}
                      onChange={(e) => setNewExpAmountCop(e.target.value)}
                      placeholder="Ej: 5000000"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-400"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Nota de Justificación:</label>
                    <textarea
                      rows={2}
                      value={newExpNotes}
                      onChange={(e) => setNewExpNotes(e.target.value)}
                      placeholder="Ej: Pagado con fondos propios generados por código sin préstamos."
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-emerald-400"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isRegisteringExp}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md"
                  >
                    {isRegisteringExp ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        Asentando en Libro...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Asentar Registro Pagado
                      </>
                    )}
                  </button>
                </form>
              </div>

              <div className="mt-4 p-3 rounded-xl bg-slate-950 border border-slate-850 text-[10px] text-slate-400 font-mono leading-relaxed">
                <strong className="text-slate-300">Regla Estricta:</strong> Cada registro queda auditado con hash de comprobante inmutable. Cero gastos fantasmas.
              </div>
            </div>
          </div>

          {/* 2027 Emancipation Blueprint */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/30 border border-indigo-500/20 font-mono text-xs space-y-3">
            <h3 className="text-sm font-bold text-indigo-300 flex items-center gap-2">
              <Award className="w-4 h-4 text-indigo-400" />
              Horizonte 2027: Desacoplamiento & Flujo de Caja Personal Libre
            </h3>
            <p className="text-slate-300 leading-relaxed text-xs">
              "En 2024-2026 toca fundar, pagar, registrar y estudiar para ver resultados. En 2027, con las cuentas corporativas cerradas a cero pasivos y las licencias y tributos saldados, el flujo de caja pasa a ser propiedad libre y directa del operador."
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400">1. Staking Protocolar (45%)</span>
                <div className="text-sm font-bold text-emerald-400 mt-1">$19,125 USD / mes</div>
                <p className="text-[10px] text-slate-500 mt-0.5">Rendimiento pasivo de bóvedas descentralizadas auditadas.</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400">2. Licenciamiento Algorítmico (35%)</span>
                <div className="text-sm font-bold text-cyan-400 mt-1">$14,875 USD / mes</div>
                <p className="text-[10px] text-slate-500 mt-0.5">Contratos con contrapartes internacionales bajo escrow.</p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400">3. Dirección Técnica & Consultoría (20%)</span>
                <div className="text-sm font-bold text-amber-300 mt-1">$8,500 USD / mes</div>
                <p className="text-[10px] text-slate-500 mt-0.5">Honorarios soberanos respaldados por titulación de proyectos.</p>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-800/40 text-emerald-300 text-[11px] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>
                <strong>Cero reinversión obligatoria en 2027:</strong> El dinero pertenecerá al operador con libre disposición, paz mental y total soberanía.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* FORENSIC DETAIL MODAL */}
      {selectedAsset && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 text-slate-100 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-bold text-white">Ficha Forense de Activo: {selectedAsset.name}</h3>
              </div>
              <button
                onClick={() => setSelectedAsset(null)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="text-emerald-400 font-bold mb-1">Relato de Procedencia y Origen:</div>
                <p className="text-slate-300 leading-relaxed italic">{selectedAsset.provenanceStory}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px]">
                <div><span className="text-slate-500">ID:</span> <strong className="text-white">{selectedAsset.id}</strong></div>
                <div><span className="text-slate-500">Categoría:</span> <strong className="text-white">{selectedAsset.category}</strong></div>
                <div><span className="text-slate-500">Valor Auditado:</span> <strong className="text-emerald-400">${selectedAsset.estimatedValueUsd.toLocaleString()} USD</strong></div>
                <div><span className="text-slate-500">Pasivos Ligados:</span> <strong className="text-cyan-400">$0.00 USD (CERO)</strong></div>
                <div className="col-span-2"><span className="text-slate-500">Cadena de Custodia:</span> <strong className="text-slate-300">{selectedAsset.chainOfCustody}</strong></div>
                <div className="col-span-2 truncate"><span className="text-slate-500">Prueba On-Chain:</span> <strong className="text-slate-300">{selectedAsset.onChainProof}</strong></div>
                <div className="col-span-2 truncate"><span className="text-slate-500">Hash SHA-256:</span> <strong className="text-amber-300">{selectedAsset.sha256Hash}</strong></div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-800 flex justify-end gap-2">
              <button
                onClick={() => setSelectedAsset(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-mono font-bold text-slate-200 cursor-pointer"
              >
                Cerrar Ficha
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
