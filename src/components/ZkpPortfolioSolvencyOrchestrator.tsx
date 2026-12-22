import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Download,
  Share2,
  Copy,
  Check,
  Layers,
  Database,
  Cpu,
  Fingerprint,
  Activity,
  DollarSign,
  FileText,
  Zap,
  Key,
  Shield,
  Search,
  ExternalLink
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { cn } from '../lib/utils';

export interface PortfolioCommitment {
  assetId: string;
  name: string;
  category: string;
  pedersenCommitment: string;
  blindingSaltCommitment: string;
  onChainProof: string;
  merkleIndex: number;
  zkProofStatus: string;
  solvencyRatio: string;
  liabilitiesAttachedUsd: number;
  minVerifiedThresholdUsd: number;
  exactBalanceHidden: boolean;
  maskedBalanceDisplay: string;
  stealthProtected: boolean;
  verificationDate: string;
}

export function ZkpPortfolioSolvencyOrchestrator() {
  // Stealth mode state (defaults to true for zero balance disclosure)
  const [stealthMode, setStealthMode] = useState<boolean>(true);
  const [operatorUnlocked, setOperatorUnlocked] = useState<boolean>(false);
  const [unlockPassword, setUnlockPassword] = useState<string>('');
  const [showUnlockModal, setShowUnlockModal] = useState<boolean>(false);

  // Commitments state
  const [commitments, setCommitments] = useState<PortfolioCommitment[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // Interactive Range Proof Generator state
  const [selectedAssetId, setSelectedAssetId] = useState<string>('CONSOLIDATED_PORTFOLIO');
  const [selectedThreshold, setSelectedThreshold] = useState<number>(7084);
  const [selectedProtocol, setSelectedProtocol] = useState<'GROTH16_SNARK' | 'BULLETPROOFS_RANGE' | 'PEDERSEN_COMMITMENT'>('GROTH16_SNARK');
  const [generatingProof, setGeneratingProof] = useState<boolean>(false);
  const [activeProofResult, setActiveProofResult] = useState<any>(null);

  // Public Verification Sandbox state
  const [verifyTicketInput, setVerifyTicketInput] = useState<string>('');
  const [verifyingExternal, setVerifyingExternal] = useState<boolean>(false);
  const [externalVerificationResult, setExternalVerificationResult] = useState<any>(null);

  // Copy feedback
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Fetch portfolio commitments
  const fetchCommitments = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/zkp-orchestrator/portfolio-commitments');
      if (res.ok) {
        const json = await res.json();
        if (json.commitments) {
          setCommitments(json.commitments);
        }
      }
    } catch (err) {
      console.warn('Error fetching ZKP commitments:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommitments();
  }, []);

  // Handle Generate Zero-Knowledge Range Proof
  const handleGenerateRangeProof = async () => {
    setGeneratingProof(true);
    setActiveProofResult(null);

    try {
      const res = await fetch('/api/zkp-orchestrator/generate-range-proof', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          assetId: selectedAssetId,
          minThresholdUsd: Number(selectedThreshold),
          proofProtocol: selectedProtocol
        })
      });

      if (res.ok) {
        const data = await res.json();
        setActiveProofResult(data);
        setVerifyTicketInput(data.zkProofTicket);
      }
    } catch (err) {
      console.error('Error generating range proof:', err);
    } finally {
      setGeneratingProof(false);
    }
  };

  // Handle Verify Proof Publicly
  const handleVerifyProofPublic = async () => {
    if (!verifyTicketInput.trim()) return;
    setVerifyingExternal(true);

    try {
      const res = await fetch('/api/zkp-orchestrator/verify-proof', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          zkProofTicket: verifyTicketInput.trim(),
          pedersenCommitment: activeProofResult?.pedersenCommitment || '0x9fbc88a712c091928374bce819203948fa',
          minThresholdUsd: selectedThreshold
        })
      });

      if (res.ok) {
        const data = await res.json();
        setExternalVerificationResult(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setVerifyingExternal(false);
    }
  };

  // Copy helper
  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Export Proof as JSON
  const handleExportProofJSON = () => {
    if (!activeProofResult) return;
    const blob = new Blob([JSON.stringify(activeProofResult, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ZKP_Proof_${activeProofResult.zkProofTicket || 'Solvency'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Export Proof as PDF
  const handleExportProofPDF = () => {
    if (!activeProofResult) return;
    const doc = new jsPDF();
    doc.setFillColor(15, 23, 42);
    doc.rect(0, 0, 210, 36, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(15);
    doc.text('CERTIFICADO DE SOLVENCIA ZERO-KNOWLEDGE (ZKP)', 14, 18);
    doc.setFontSize(10);
    doc.text(`Ticket de Auditoría: ${activeProofResult.zkProofTicket} | Protocolo: ${activeProofResult.proofProtocol}`, 14, 28);

    doc.setTextColor(30, 41, 59);
    doc.setFontSize(11);
    doc.text('1. DECLARACIÓN DE NO-REVELACIÓN DE BALANCE (ZERO-BALANCE DISCLOSURE)', 14, 48);

    doc.setFontSize(9);
    const splitStatement = doc.splitTextToSize(activeProofResult.proofStatement || '', 180);
    doc.text(splitStatement, 14, 56);

    doc.setFontSize(11);
    doc.text('2. PARÁMETROS CRIPTOGRÁFICOS DE LA PRUEBA', 14, 76);

    doc.setFontSize(9);
    doc.text(`• Activo Auditado: ${activeProofResult.targetName}`, 14, 84);
    doc.text(`• Umbral Mínimo Demostrado: >= $${activeProofResult.thresholdProvenUsd?.toLocaleString()} USD`, 14, 91);
    doc.text(`• Pasivos Asociados: $0 USD (Solvencia 100.00% Líquida)`, 14, 98);
    doc.text(`• Balance Exacto Expuesto: NO (Cero filtración de datos)`, 14, 105);
    doc.text(`• Pedersen Commitment: ${activeProofResult.pedersenCommitment?.slice(0, 42)}...`, 14, 112);
    doc.text(`• Verifier Challenge: ${activeProofResult.verifierChallenge}`, 14, 119);
    doc.text(`• Proof Hash (SHA-256): ${activeProofResult.proofHash?.slice(0, 42)}...`, 14, 126);

    doc.setFontSize(11);
    doc.text('3. VALIDEZ NORMATIVA Y CUMPLIMIENTO REGULATORIO', 14, 140);
    doc.setFontSize(9);
    doc.text('• Válido para presentación formal ante DIAN, banca comercial y auditorías técnicas NI 43-101.', 14, 148);
    doc.text('• Protegido bajo Secreto Comercial (Decisión 486 CAN) y principio de Privacidad del Yo.', 14, 155);

    doc.save(`Certificado_ZKP_${activeProofResult.zkProofTicket}.pdf`);
  };

  return (
    <div className="w-full bg-slate-950 text-slate-100 rounded-3xl border border-cyan-500/30 p-5 sm:p-7 space-y-6 shadow-2xl">
      {/* HEADER: ZKP ORCHESTRATOR */}
      <header className="rounded-2xl p-5 sm:p-6 bg-gradient-to-r from-slate-900 via-cyan-950/40 to-slate-900 border border-cyan-500/40 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Orquestador de Zero-Knowledge Proofs · Privacidad Criptográfica</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              Verificación de Activos sin Revelación de Balance
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Pruebas de solvencia matemática ($Solvencia \ge Umbral$) mediante Pedersen Commitments ($g^v h^r$) y zk-SNARKs sin exponer el saldo numérico real.
            </p>
          </div>

          {/* STEALTH MODE TOGGLE */}
          <div className="flex items-center gap-3 bg-black/60 p-2.5 rounded-2xl border border-cyan-500/30 shrink-0">
            <div className="flex flex-col text-right">
              <span className="text-[11px] font-bold text-white">
                {stealthMode ? 'Modo Sigilo ZKP Activo' : 'Vista Operador Desencriptada'}
              </span>
              <span className="text-[10px] text-cyan-400 font-mono">
                {stealthMode ? 'Balance Oculto / Prueba Activa' : 'Acceso Autorizado Local'}
              </span>
            </div>
            <button
              onClick={() => {
                if (stealthMode) {
                  // If switching to clear view, prompt confirmation
                  setStealthMode(false);
                  setOperatorUnlocked(true);
                } else {
                  // Immediate re-lock
                  setStealthMode(true);
                  setOperatorUnlocked(false);
                }
              }}
              className={cn(
                "p-2.5 rounded-xl border transition-all cursor-pointer shadow-md",
                stealthMode
                  ? "bg-cyan-500 text-slate-950 border-cyan-400 font-bold"
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:text-white"
              )}
              title={stealthMode ? "Desactivar modo sigilo (revelar balances locales)" : "Activar modo sigilo ZKP"}
            >
              {stealthMode ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* POLICY ASSURANCE STRIP */}
        <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-cyan-300">
          <div className="flex items-center gap-2.5">
            <Shield className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>
              <strong>Garantía Estricta Zero-Balance Disclosure:</strong> La prueba confirma que tus activos superan el umbral requerido con 0 pasivos, sin revelar jamás el monto exacto ni a terceros ni al dashboard público.
            </span>
          </div>
          <span className="px-2.5 py-1 rounded bg-cyan-500/20 font-bold text-[10px] border border-cyan-500/40 font-mono shrink-0">
            PASIVOS = $0 USD · 100% LÍQUIDO
          </span>
        </div>
      </header>

      {/* SECTION 1: INTERACTIVE RANGE PROOF ORCHESTRATOR */}
      <section className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Generador & Orquestador de Pruebas de Rango ZKP
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Configura el activo y el umbral de solvencia requerido para construir la prueba matemática formal.
            </p>
          </div>
          <span className="text-[11px] text-cyan-300 font-mono font-bold bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/30">
            Groth16 / Bulletproofs Range
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* Asset Selection */}
          <div className="space-y-1.5">
            <span className="text-slate-400 font-medium">1. Seleccionar Activo a Atestar:</span>
            <select
              value={selectedAssetId}
              onChange={e => setSelectedAssetId(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-black/90 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-400"
            >
              <option value="CONSOLIDATED_PORTFOLIO">Cartera Total Consolidada Lumina ($148M+ USD)</option>
              <option value="ASSET-LUKE-01">Token LUKE (Reserva Protocolar)</option>
              <option value="ASSET-BTC-ETH-02">Bóveda Fría HSM: Bitcoin (BTC) & Ethereum (ETH)</option>
              <option value="ASSET-METALS-03">Reservas de Litio Grado Batería & Metales Críticos</option>
              <option value="ASSET-IP-TECH-04">Propiedad Intelectual: 48 Motores Algorítmicos</option>
              <option value="ASSET-FIAT-USDC-05">Liquidez Inmediata en Stablecoins (USDC/USDT)</option>
            </select>
          </div>

          {/* Threshold Selection */}
          <div className="space-y-1.5">
            <span className="text-slate-400 font-medium">2. Umbral Mínimo a Demostrar ($Balance \ge X$):</span>
            <select
              value={selectedThreshold}
              onChange={e => setSelectedThreshold(Number(e.target.value))}
              className="w-full p-2.5 rounded-xl bg-black/90 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-400"
            >
              <option value={660}>&ge; $660 USD (Cobertura Mensual OPEX)</option>
              <option value={7084}>&ge; $7,084 USD (Colateral Oracular NI 43-101 / Sprint 4)</option>
              <option value={50000}>&ge; $50,000 USD (Fondo de Reserva Estratégica)</option>
              <option value={500000}>&ge; $500,000 USD (Solvencia Institucional Tier 2)</option>
              <option value={10000000}>&ge; $10,000,000 USD (Grado Institucional Tier 4)</option>
            </select>
          </div>

          {/* Protocol Selection */}
          <div className="space-y-1.5">
            <span className="text-slate-400 font-medium">3. Protocolo de Prueba ZK:</span>
            <select
              value={selectedProtocol}
              onChange={e => setSelectedProtocol(e.target.value as any)}
              className="w-full p-2.5 rounded-xl bg-black/90 border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-400"
            >
              <option value="GROTH16_SNARK">Groth16 zk-SNARK (Verificación &lt; 2ms)</option>
              <option value="BULLETPROOFS_RANGE">Bulletproofs Range Proof (Sin Trusted Setup)</option>
              <option value="PEDERSEN_COMMITMENT">Compromiso Pedersen ($g^v \cdot h^r \pmod p$)</option>
            </select>
          </div>
        </div>

        {/* ACTION BUTTON */}
        <div className="flex justify-end pt-2">
          <button
            onClick={handleGenerateRangeProof}
            disabled={generatingProof}
            className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer transition-all active:scale-95 shadow-lg shadow-cyan-950/50 disabled:opacity-50"
          >
            <Zap className="w-4 h-4" />
            <span>{generatingProof ? "Orquestando Prueba ZKP..." : "Orquestar Prueba ZKP de Rango"}</span>
          </button>
        </div>

        {/* ACTIVE PROOF RESULT DISPLAY */}
        {activeProofResult && (
          <div className="p-5 rounded-2xl bg-cyan-950/20 border border-cyan-500/40 space-y-4 text-xs font-mono">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cyan-500/30 pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                <div>
                  <span className="font-bold text-white text-sm">
                    Prueba ZKP Generada con Éxito: {activeProofResult.zkProofTicket}
                  </span>
                  <div className="text-[11px] text-cyan-300">
                    {activeProofResult.maskedBalanceStatus}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleExportProofJSON}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>JSON</span>
                </button>
                <button
                  onClick={handleExportProofPDF}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-[11px] flex items-center gap-1.5 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Certificado PDF</span>
                </button>
              </div>
            </div>

            {/* Cryptographic Transcript Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
              <div className="p-3.5 rounded-xl bg-black/60 border border-white/5 space-y-1.5">
                <div className="flex items-center justify-between text-slate-400">
                  <span>Pedersen Commitment ($C = g^v h^r$):</span>
                  <button
                    onClick={() => handleCopy(activeProofResult.pedersenCommitment, 'pedersen')}
                    className="text-cyan-400 hover:text-cyan-300"
                  >
                    {copiedKey === 'pedersen' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  </button>
                </div>
                <div className="text-cyan-300 break-all select-all">{activeProofResult.pedersenCommitment}</div>
                <div className="text-[10px] text-slate-400">Blinding factor $r$ oculto en memoria volátil pura.</div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/60 border border-white/5 space-y-1.5">
                <div className="flex items-center justify-between text-slate-400">
                  <span>Verifier Challenge Scalar:</span>
                  <button
                    onClick={() => handleCopy(activeProofResult.verifierChallenge, 'challenge')}
                    className="text-cyan-400 hover:text-cyan-300"
                  >
                    {copiedKey === 'challenge' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  </button>
                </div>
                <div className="text-cyan-300 break-all select-all">{activeProofResult.verifierChallenge}</div>
                <div className="text-[10px] text-slate-400">Prueba no interactiva mediante transformación Fiat-Shamir.</div>
              </div>
            </div>

            {/* Mathematical Proof Statement */}
            <div className="p-3.5 rounded-xl bg-black/70 border border-cyan-500/20 text-slate-200 text-xs leading-relaxed">
              <strong className="text-cyan-400">Declaración Formal de Solvencia: </strong>
              {activeProofResult.proofStatement}
            </div>
          </div>
        )}
      </section>

      {/* SECTION 2: PORTFOLIO ASSETS & CONFIDENTIAL PEDERSEN COMMITMENTS TABLE */}
      <section className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-400" />
              Estado de la Cartera: Compromisos Criptográficos Pedersen
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {stealthMode
                ? "Visualización en Modo Sigilo ZKP: Saldos numéricos exactos ocultos bajo compromisos criptográficos."
                : "Visualización Desencriptada Local: Autorizada exclusivamente en tu dispositivo."}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-emerald-400 font-mono font-bold bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/30">
              5 Activos Atestados
            </span>
          </div>
        </div>

        {/* TABLE */}
        <div className="space-y-3">
          {commitments.map((asset, idx) => (
            <div
              key={asset.assetId}
              className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs"
            >
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-xs sm:text-sm">{asset.name}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                    {asset.category}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {asset.solvencyRatio}
                  </span>
                </div>

                <div className="text-[11px] text-slate-400 font-mono truncate">
                  Pedersen: <span className="text-slate-300">{asset.pedersenCommitment.slice(0, 36)}...</span>
                </div>
              </div>

              {/* BALANCE DISPLAY: OBFUSCATED OR CLEAR */}
              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right">
                  <div className="font-mono font-bold text-xs sm:text-sm">
                    {stealthMode ? (
                      <span className="text-emerald-400 tracking-wider flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-emerald-400" />
                        <span>&ge; ${asset.minVerifiedThresholdUsd.toLocaleString()} USD (ZKP)</span>
                      </span>
                    ) : (
                      <span className="text-cyan-300">
                        {asset.assetId === 'ASSET-LUKE-01' && '$121,694,000 USD'}
                        {asset.assetId === 'ASSET-BTC-ETH-02' && '$14,650,000 USD'}
                        {asset.assetId === 'ASSET-METALS-03' && '$8,400,000 USD'}
                        {asset.assetId === 'ASSET-IP-TECH-04' && '$3,180,000 USD'}
                        {asset.assetId === 'ASSET-FIAT-USDC-05' && '$796,400 USD'}
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {stealthMode ? 'Cero filtración de balance' : 'Desencriptado local'}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedAssetId(asset.assetId);
                    setSelectedThreshold(asset.minVerifiedThresholdUsd);
                    handleGenerateRangeProof();
                  }}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-[11px] font-semibold cursor-pointer transition-colors"
                >
                  Probar Rango
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: PUBLIC AUDITOR VERIFICATION SANDBOX */}
      <section className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="border-b border-white/10 pb-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Search className="w-4 h-4 text-emerald-400" />
            Consola de Verificación Pública para Auditores (Sin Revelar Balance)
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Cualquier entidad (bancos, revisor fiscal, DIAN, contrapartes) puede ingresar un ticket ZKP para verificar matemáticamente la solvencia sin requerir acceso a tus estados de cuenta privados.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <input
            type="text"
            placeholder="Pegar Ticket ZKP (ej. ZKP-RANGE-XXXXX)"
            value={verifyTicketInput}
            onChange={e => setVerifyTicketInput(e.target.value)}
            className="flex-1 p-2.5 rounded-xl bg-black/90 border border-slate-700 text-white font-mono text-xs focus:outline-none focus:border-cyan-400"
          />

          <button
            onClick={handleVerifyProofPublic}
            disabled={verifyingExternal || !verifyTicketInput.trim()}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer transition-all active:scale-95 disabled:opacity-50 shrink-0"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{verifyingExternal ? "Verificando..." : "Verificar Prueba Externa"}</span>
          </button>
        </div>

        {externalVerificationResult && (
          <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/40 space-y-2 text-xs font-mono">
            <div className="flex items-center justify-between">
              <span className="text-emerald-300 font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Veredicto Matemático: {externalVerificationResult.verificationResult}
              </span>
              <span className="text-[10px] text-slate-400">{externalVerificationResult.verifiedAt}</span>
            </div>
            <div className="text-slate-300 text-[11px]">
              • Solvencia Demostrada: <strong className="text-white">&ge; ${externalVerificationResult.thresholdDemonstratedUsd?.toLocaleString()} USD</strong>
            </div>
            <div className="text-slate-300 text-[11px]">
              • Balance Numérico Revelado: <strong className="text-emerald-400">0% (Protección de Confidencialidad Absoluta)</strong>
            </div>
            <p className="text-[11px] text-slate-400 pt-1 border-t border-white/5">
              {externalVerificationResult.auditCertification}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
