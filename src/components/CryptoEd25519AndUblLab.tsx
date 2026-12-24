import React, { useState, useEffect } from 'react';
import {
  KeyRound,
  FileCode2,
  FileText,
  BookOpen,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ExternalLink,
  Upload,
  ShieldCheck
} from 'lucide-react';
import { cn } from '../lib/utils';

interface CryptoLabOverview {
  ed25519: {
    canonicalName: string;
    commonTypoNote: string;
    rfcStandard: string;
    equation: string;
    primeP: string;
    cofactor: number;
    publicKeyBytes: number;
    privateSeedBytes: number;
    signatureBytes: number;
    hashFunction: string;
    securityLevelBits: number;
    keyExchangeCompanion: string;
    solanaUsage: string;
    solidityUsage: string;
    dianUsage: string;
  };
  repoEd25519Audit: Array<{
    file: string;
    line: number;
    status: string;
    note: string;
  }>;
  zkpGuide: {
    sourceUrl: string;
    definition: string;
    properties: Array<{ name: string; desc: string }>;
    ssiBridge: string;
  };
  comparisonMatrix: Array<{
    domain: string;
    signatureAlgo: string;
    hashAlgo: string;
    identityFormat: string;
    zkNote: string;
  }>;
}

interface Ed25519SignResult {
  algorithm: string;
  message: string;
  messageSha256: string;
  publicKeyRawHex: string;
  publicKeyBase58: string;
  publicKeyBytes: number;
  publicKeyPem: string;
  signatureHex: string;
  signatureBase64: string;
  signatureBytes: number;
  verifiedOriginal: boolean;
  verifiedTampered: boolean;
  privateKeyStored: boolean;
  verifiedAt: string;
}

interface Ed25519VerifyResult {
  algorithm: string;
  valid: boolean;
  signatureBytes: number;
  messageSha256: string;
  verifiedAt: string;
}

interface DianUblResult {
  rootElement: string | null;
  ublVersion: string | null;
  invoiceId: string | null;
  issueDate: string | null;
  issueTime: string | null;
  currency: string | null;
  supplierNit: string | null;
  supplierComputedDv: number | null;
  customerId: string | null;
  lineExtensionAmount: string | null;
  taxAmount: string | null;
  payableAmount: string | null;
  cufeUuid: string | null;
  isCufe96Hex: boolean;
  xmlSha256: string;
  xmlSha384: string;
  signatureInfo: {
    hasDsSignature: boolean;
    hasSignatureValue: boolean;
    hasX509Certificate: boolean;
    hasXadesQualifying: boolean;
    signatureMethodAlgo: string | null;
    digestMethodAlgo: string | null;
    usesEd25519: boolean;
    note: string;
  };
  cufeRecalculation: {
    attempted: boolean;
    computedSha384: string | null;
    matchesXmlUuid: boolean | null;
    formulaNote: string;
  };
  checks: Array<{ id: string; label: string; ok: boolean; value: string }>;
  passedChecks: number;
  totalChecks: number;
  warnings: string[];
}

interface ContractInspectResult {
  detectedEcosystem: 'SOLIDITY_EVM' | 'SOLANA_SVM' | 'AMBIGUOUS' | 'UNKNOWN';
  expectedCurve: string;
  lineCount: number;
  sourceSha256: string;
  cryptoSignals: string[];
  hygieneFindings: Array<{ severity: 'ALTA' | 'MEDIA' | 'INFO'; message: string }>;
  note: string;
}

export const CryptoEd25519AndUblLab: React.FC = () => {
  const [section, setSection] = useState<'ED25519' | 'DIAN_UBL' | 'CONTRACTS' | 'ZKP_GUIDE'>('ED25519');
  const [overview, setOverview] = useState<CryptoLabOverview | null>(null);
  const [overviewErr, setOverviewErr] = useState<string | null>(null);

  // Ed25519 sign & verify demo state
  const [signMessage, setSignMessage] = useState('Prueba Ed25519 — LuminaOfSol / verificación local');
  const [signLoading, setSignLoading] = useState(false);
  const [signErr, setSignErr] = useState<string | null>(null);
  const [signResult, setSignResult] = useState<Ed25519SignResult | null>(null);

  // External Ed25519 verify state
  const [extMessage, setExtMessage] = useState('');
  const [extPubKey, setExtPubKey] = useState('');
  const [extSig, setExtSig] = useState('');
  const [extLoading, setExtLoading] = useState(false);
  const [extErr, setExtErr] = useState<string | null>(null);
  const [extResult, setExtResult] = useState<Ed25519VerifyResult | null>(null);

  // DIAN UBL 2.1 XML validator state
  const [xmlContent, setXmlContent] = useState('');
  const [clTec, setClTec] = useState('');
  const [envType, setEnvType] = useState<'1' | '2'>('2');
  const [xmlLoading, setXmlLoading] = useState(false);
  const [xmlErr, setXmlErr] = useState<string | null>(null);
  const [xmlResult, setXmlResult] = useState<DianUblResult | null>(null);

  // Contract snippet analyzer state
  const [contractSrc, setContractSrc] = useState('');
  const [contractLoading, setContractLoading] = useState(false);
  const [contractErr, setContractErr] = useState<string | null>(null);
  const [contractResult, setContractResult] = useState<ContractInspectResult | null>(null);

  // Live Solana Mainnet-Beta check for Ed25519 Base58 public keys
  const [solanaCheckLoading, setSolanaCheckLoading] = useState(false);
  const [solanaCheckErr, setSolanaCheckErr] = useState<string | null>(null);
  const [solanaCheckResult, setSolanaCheckResult] = useState<{
    target: string;
    foundOnChain: boolean;
    executable?: boolean | null;
    ownerProgram?: string | null;
    solBalance?: number | null;
    slot: number | null;
    explorerUrl: string;
  } | null>(null);

  useEffect(() => {
    fetch('/api/crypto-lab/overview')
      .then(async res => {
        const data = await res.json();
        if (!res.ok || !data?.overview) throw new Error(data?.error || 'Error cargando especificaciones.');
        setOverview(data.overview as CryptoLabOverview);
      })
      .catch(err => setOverviewErr(err instanceof Error ? err.message : 'Error de red'));
  }, []);

  const handleEd25519SignDemo = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignLoading(true);
    setSignErr(null);
    setSignResult(null);
    try {
      const res = await fetch('/api/crypto-lab/ed25519/sign-and-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: signMessage })
      });
      const data = await res.json();
      if (!res.ok || !data?.success) throw new Error(data?.error || 'Error generando firma Ed25519.');
      setSignResult(data.result as Ed25519SignResult);
      // Pre-fill external verifier with Solana Base58 format so user can test altering 1 char or querying Mainnet
      setExtMessage(data.result.message);
      setExtPubKey(data.result.publicKeyBase58);
      setExtSig(data.result.signatureHex);
      setExtResult(null);
      setExtErr(null);
      setSolanaCheckResult(null);
      setSolanaCheckErr(null);
    } catch (err) {
      setSignErr(err instanceof Error ? err.message : 'Error ejecutando prueba Ed25519.');
    } finally {
      setSignLoading(false);
    }
  };

  const handleVerifyExternal = async (e: React.FormEvent) => {
    e.preventDefault();
    setExtLoading(true);
    setExtErr(null);
    setExtResult(null);
    try {
      const res = await fetch('/api/crypto-lab/ed25519/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: extMessage, publicKey: extPubKey, signature: extSig })
      });
      const data = await res.json();
      if (!res.ok || !data?.success) throw new Error(data?.error || 'Error verificando firma.');
      setExtResult(data.result as Ed25519VerifyResult);
    } catch (err) {
      setExtErr(err instanceof Error ? err.message : 'No fue posible verificar la firma.');
    } finally {
      setExtLoading(false);
    }
  };

  const handleCheckOnSolana = async (addressRaw: string) => {
    const target = addressRaw.trim();
    if (!target) {
      setSolanaCheckErr('Ingresa una clave pública Ed25519 en Base58 (dirección Solana).');
      return;
    }
    setSolanaCheckLoading(true);
    setSolanaCheckErr(null);
    setSolanaCheckResult(null);
    try {
      const res = await fetch('/api/verifiable-audit/solana/inspect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target })
      });
      const data = await res.json();
      if (!res.ok || !data?.success) throw new Error(data?.error || 'Error consultando Solana Mainnet-Beta.');
      setSolanaCheckResult(data.result);
    } catch (err) {
      setSolanaCheckErr(err instanceof Error ? err.message : 'No fue posible consultar Solana Mainnet-Beta.');
    } finally {
      setSolanaCheckLoading(false);
    }
  };

  const handleXmlFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 260_000) {
      setXmlErr('El archivo XML excede 260 KB.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setXmlContent(typeof reader.result === 'string' ? reader.result : '');
      setXmlErr(null);
    };
    reader.readAsText(file, 'utf-8');
    // Allow re-uploading the same file after editing
    e.target.value = '';
  };

  const handleValidateXml = async (e: React.FormEvent) => {
    e.preventDefault();
    setXmlLoading(true);
    setXmlErr(null);
    setXmlResult(null);
    try {
      const res = await fetch('/api/crypto-lab/dian-ubl/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          xmlContent,
          technicalKey: clTec.trim() || undefined,
          environmentType: envType
        })
      });
      const data = await res.json();
      if (!res.ok || !data?.success) throw new Error(data?.error || 'Error validando XML UBL 2.1.');
      setXmlResult(data.result as DianUblResult);
    } catch (err) {
      setXmlErr(err instanceof Error ? err.message : 'Error validando documento XML.');
    } finally {
      setXmlLoading(false);
    }
  };

  const handleInspectContract = async (e: React.FormEvent) => {
    e.preventDefault();
    setContractLoading(true);
    setContractErr(null);
    setContractResult(null);
    try {
      const res = await fetch('/api/crypto-lab/contract/inspect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source: contractSrc })
      });
      const data = await res.json();
      if (!res.ok || !data?.success) throw new Error(data?.error || 'Error inspeccionando contrato.');
      setContractResult(data.result as ContractInspectResult);
    } catch (err) {
      setContractErr(err instanceof Error ? err.message : 'Error analizando código.');
    } finally {
      setContractLoading(false);
    }
  };

  return (
    <div className="space-y-5 text-xs">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: 'ED25519', label: 'Curva Ed25519 (Real)', icon: KeyRound },
          { id: 'DIAN_UBL', label: 'Validador XML UBL 2.1 (DIAN)', icon: FileText },
          { id: 'CONTRACTS', label: 'Analizador .sol vs .rs', icon: FileCode2 },
          { id: 'ZKP_GUIDE', label: 'Guía ZKP (Extrimian) & Tabla', icon: BookOpen }
        ].map(tab => {
          const Icon = tab.icon;
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSection(tab.id as typeof section)}
              className={cn(
                'px-3 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer transition-colors',
                active
                  ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200'
                  : 'bg-transparent border-white/10 text-zinc-400 hover:text-white'
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {overviewErr && (
        <div className="p-3 rounded-lg border border-rose-500/30 bg-rose-950/20 text-rose-300">
          {overviewErr}
        </div>
      )}

      {/* ================================================================= */}
      {/* 1. ED25519 CURVE REVIEW + REAL SIGN/VERIFY                        */}
      {/* ================================================================= */}
      {section === 'ED25519' && overview && (
        <div className="space-y-5">
          {/* Curve Facts */}
          <div className="rounded-xl border border-white/10 bg-zinc-900/40 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-bold text-white uppercase tracking-wider">
                {overview.ed25519.canonicalName} — {overview.ed25519.rfcStandard}
              </h4>
              <span className="text-[11px] text-amber-300 font-semibold">
                Nota: se escribe Ed25519 (no “Ed255519”)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2.5 text-[11px]">
              <div className="p-2.5 rounded-lg bg-black/50 border border-white/5">
                <div className="text-zinc-500">Ecuación Edwards torcida</div>
                <div className="text-zinc-100 mt-0.5">{overview.ed25519.equation}</div>
              </div>
              <div className="p-2.5 rounded-lg bg-black/50 border border-white/5">
                <div className="text-zinc-500">Clave pública / semilla / firma</div>
                <div className="text-zinc-100 font-semibold tabular-nums mt-0.5">
                  {overview.ed25519.publicKeyBytes}B / {overview.ed25519.privateSeedBytes}B / {overview.ed25519.signatureBytes}B
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-black/50 border border-white/5">
                <div className="text-zinc-500">Hash interno / Seguridad</div>
                <div className="text-zinc-100 mt-0.5">SHA-512 · ~{overview.ed25519.securityLevelBits} bits</div>
              </div>
              <div className="p-2.5 rounded-lg bg-black/50 border border-white/5">
                <div className="text-zinc-500">Intercambio de claves</div>
                <div className="text-zinc-100 mt-0.5">X25519 (RFC 7748)</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[11px] pt-1">
              <div className="p-2.5 rounded-lg border border-emerald-500/20 bg-emerald-950/10 text-zinc-300">
                <span className="text-emerald-300 font-bold">Solana: </span>
                {overview.ed25519.solanaUsage}
              </div>
              <div className="p-2.5 rounded-lg border border-amber-500/20 bg-amber-950/10 text-zinc-300">
                <span className="text-amber-300 font-bold">Solidity (.sol): </span>
                {overview.ed25519.solidityUsage}
              </div>
              <div className="p-2.5 rounded-lg border border-rose-500/20 bg-rose-950/10 text-zinc-300">
                <span className="text-rose-300 font-bold">DIAN XML UBL: </span>
                {overview.ed25519.dianUsage}
              </div>
            </div>
          </div>

          {/* Repo Ed25519 Audit */}
          <div className="rounded-xl border border-white/10 bg-zinc-900/30 p-4 space-y-2.5">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Revisión real de Ed25519 en este repositorio
            </h4>
            <div className="divide-y divide-white/5">
              {overview.repoEd25519Audit.map(item => (
                <div key={`${item.file}:${item.line}`} className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
                  <div>
                    <span className="text-white font-semibold">{item.file}:{item.line}</span>
                    <p className="text-zinc-400">{item.note}</p>
                  </div>
                  <span
                    className={cn(
                      'font-bold uppercase shrink-0 text-[10px]',
                      item.status === 'REAL_ED25519'
                        ? 'text-emerald-400'
                        : item.status === 'ETIQUETA_NO_ED25519'
                          ? 'text-rose-300'
                          : 'text-zinc-400'
                    )}
                  >
                    {item.status.replace(/_/g, ' ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Real Ephemeral Sign + Tamper Test */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <form onSubmit={handleEd25519SignDemo} className="rounded-xl border border-white/10 bg-zinc-900/40 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-white uppercase text-[11px] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>1. Firmar &amp; probar integridad (OpenSSL Ed25519)</span>
                </h4>
                <span className="text-[10px] text-zinc-500">Clave efímera en RAM</span>
              </div>
              <textarea
                rows={3}
                value={signMessage}
                onChange={e => setSignMessage(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-black border border-white/15 text-zinc-100 focus:outline-none focus:border-zinc-300"
              />
              <button
                type="submit"
                disabled={signLoading}
                className="px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-bold cursor-pointer disabled:opacity-50"
              >
                {signLoading ? 'Firmando...' : 'Generar par Ed25519 y firmar'}
              </button>

              {signErr && <div className="text-rose-300 text-[11px]">{signErr}</div>}

              {signResult && (
                <div className="space-y-2 pt-2 border-t border-white/10 text-[11px]">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 text-emerald-400 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Original: {signResult.verifiedOriginal ? 'VÁLIDA' : 'INVÁLIDA'}
                    </span>
                    <span className="flex items-center gap-1 text-rose-300 font-bold">
                      <XCircle className="w-3.5 h-3.5" />
                      +1 bit alterado: {signResult.verifiedTampered ? 'VÁLIDA' : 'RECHAZADA'}
                    </span>
                  </div>
                  <div>
                    <div className="text-zinc-500">Dirección Solana (Base58, 32 bytes Ed25519):</div>
                    <div className="text-emerald-300 break-all bg-black/60 p-2 rounded border border-emerald-500/20">{signResult.publicKeyBase58}</div>
                  </div>
                  <div>
                    <div className="text-zinc-500">Clave pública (32 bytes hex):</div>
                    <div className="text-zinc-200 break-all bg-black/60 p-2 rounded border border-white/5">{signResult.publicKeyRawHex}</div>
                  </div>
                  <div>
                    <div className="text-zinc-500">SHA-256 del mensaje:</div>
                    <div className="text-zinc-300 break-all bg-black/60 p-2 rounded border border-white/5">{signResult.messageSha256}</div>
                  </div>
                  <div>
                    <div className="text-zinc-500">Firma Ed25519 (64 bytes hex):</div>
                    <div className="text-zinc-200 break-all bg-black/60 p-2 rounded border border-white/5">{signResult.signatureHex}</div>
                  </div>
                  <div className="text-[10px] text-zinc-500">Clave privada descartada en servidor (privateKeyStored: false).</div>
                </div>
              )}
            </form>

            {/* External Signature Verifier */}
            <form onSubmit={handleVerifyExternal} className="rounded-xl border border-white/10 bg-zinc-900/40 p-4 space-y-3">
              <h4 className="font-bold text-white uppercase text-[11px]">
                2. Verificar firma Ed25519 externa
              </h4>
              <input
                type="text"
                value={extMessage}
                onChange={e => setExtMessage(e.target.value)}
                placeholder="Mensaje exacto (UTF-8)"
                className="w-full px-3 py-2 rounded-lg bg-black border border-white/15 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-300"
              />
              <input
                type="text"
                value={extPubKey}
                onChange={e => setExtPubKey(e.target.value)}
                placeholder="Clave pública Ed25519 (Base58 Solana, 64 hex o PEM)"
                className="w-full px-3 py-2 rounded-lg bg-black border border-white/15 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-300"
              />
              <input
                type="text"
                value={extSig}
                onChange={e => setExtSig(e.target.value)}
                placeholder="Firma Ed25519 (128 chars hex o Base64)"
                className="w-full px-3 py-2 rounded-lg bg-black border border-white/15 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-300"
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="submit"
                  disabled={extLoading}
                  className="px-4 py-2 rounded-lg border border-white/20 hover:bg-white/10 text-white font-bold cursor-pointer disabled:opacity-50"
                >
                  {extLoading ? 'Verificando...' : 'Verificar firma con node:crypto'}
                </button>
                <button
                  type="button"
                  disabled={solanaCheckLoading || !extPubKey.trim()}
                  onClick={() => handleCheckOnSolana(extPubKey)}
                  className="px-3 py-2 rounded-lg border border-emerald-500/30 hover:bg-emerald-500/10 text-emerald-300 font-semibold cursor-pointer disabled:opacity-50"
                >
                  {solanaCheckLoading ? 'Consultando...' : 'Consultar en Solana Mainnet'}
                </button>
              </div>
              <p className="text-[10px] text-zinc-500">
                Nota: LuminaOfSol no tiene cadena/validadores propios desplegados en este repositorio; la consulta RPC va directo a api.mainnet-beta.solana.com.
              </p>

              {extErr && <div className="text-rose-300 text-[11px]">{extErr}</div>}
              {extResult && (
                <div
                  className={cn(
                    'p-3 rounded-lg border text-[11px] flex items-center gap-2',
                    extResult.valid
                      ? 'border-emerald-500/40 bg-emerald-950/20 text-emerald-300'
                      : 'border-rose-500/40 bg-rose-950/20 text-rose-300'
                  )}
                >
                  {extResult.valid ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
                  <span>
                    {extResult.valid
                      ? 'FIRMA ED25519 VÁLIDA — coincide matemáticamente con mensaje y clave pública.'
                      : 'FIRMA ED25519 INVÁLIDA — el mensaje, la clave o la firma no coinciden.'}
                  </span>
                </div>
              )}
              {solanaCheckErr && <div className="text-rose-300 text-[11px]">{solanaCheckErr}</div>}
              {solanaCheckResult && (
                <div className="p-3 rounded-lg border border-white/10 bg-black/60 space-y-1 text-[11px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className={solanaCheckResult.foundOnChain ? 'text-emerald-400 font-bold' : 'text-amber-300 font-bold'}>
                      {solanaCheckResult.foundOnChain ? 'ENCONTRADA EN SOLANA MAINNET' : 'NO EXISTE ON-CHAIN (clave local/sin fondos)'}
                    </span>
                    <a
                      href={solanaCheckResult.explorerUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-zinc-300 hover:text-white underline flex items-center gap-1"
                    >
                      <span>Solscan</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="text-zinc-400 tabular-nums">
                    Slot: {solanaCheckResult.slot ?? '—'} · Ejecutable: {solanaCheckResult.executable ? 'Sí (programa)' : 'No'} · Balance: {solanaCheckResult.solBalance ?? 0} SOL
                  </div>
                  {solanaCheckResult.ownerProgram && (
                    <div className="text-zinc-500 break-all">Owner: {solanaCheckResult.ownerProgram}</div>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 2. DIAN XML UBL 2.1 VALIDATOR                                     */}
      {/* ================================================================= */}
      {section === 'DIAN_UBL' && (
        <div className="space-y-4">
          <form onSubmit={handleValidateXml} className="rounded-xl border border-white/10 bg-zinc-900/40 p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="font-bold text-white uppercase text-[11px]">
                  Validador estructural DIAN XML UBL 2.1 (XXE bloqueado)
                </h4>
                <p className="text-[11px] text-zinc-400">
                  Inspecciona etiquetas UBL 2.1, NIT Mod-11, CUFE (SHA-384), presencia XMLDSig/XAdES-EPES y calcula SHA-256/SHA-384 sin ejecutar DTDs externas.
                </p>
              </div>
              <label className="px-3 py-1.5 rounded-lg border border-white/15 hover:bg-white/5 text-zinc-200 cursor-pointer flex items-center gap-1.5 shrink-0 self-start">
                <Upload className="w-3.5 h-3.5" />
                <span>Cargar .xml local</span>
                <input type="file" accept=".xml,text/xml,application/xml" onChange={handleXmlFileUpload} className="hidden" />
              </label>
            </div>

            <textarea
              rows={7}
              value={xmlContent}
              onChange={e => setXmlContent(e.target.value)}
              placeholder="Pega aquí el contenido XML de la factura electrónica (Invoice, CreditNote, DebitNote o AttachedDocument)..."
              className="w-full px-3 py-2 rounded-lg bg-black border border-white/15 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-300"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input
                type="text"
                value={clTec}
                onChange={e => setClTec(e.target.value)}
                placeholder="Clave Técnica ClTec (opcional, para recalcular CUFE)"
                className="sm:col-span-2 px-3 py-2 rounded-lg bg-black border border-white/15 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-300"
              />
              <select
                value={envType}
                onChange={e => setEnvType(e.target.value as '1' | '2')}
                className="px-3 py-2 rounded-lg bg-black border border-white/15 text-zinc-100 focus:outline-none"
              >
                <option value="2">Ambiente 2 (Habilitación / Pruebas)</option>
                <option value="1">Ambiente 1 (Producción)</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={xmlLoading}
              className="px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-bold cursor-pointer disabled:opacity-50"
            >
              {xmlLoading ? 'Validando XML...' : 'Validar estructura UBL 2.1'}
            </button>

            {xmlErr && (
              <div className="p-2.5 rounded-lg border border-rose-500/30 bg-rose-950/20 text-rose-300 text-[11px]">
                {xmlErr}
              </div>
            )}
          </form>

          {xmlResult && (
            <div className="rounded-xl border border-white/10 bg-black/60 p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10">
                <span className="font-bold text-white uppercase">
                  Resultado: {xmlResult.passedChecks} / {xmlResult.totalChecks} verificaciones estructurales aprobadas
                </span>
                <span className="text-[11px] text-amber-300">
                  {xmlResult.signatureInfo.note}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
                {xmlResult.checks.map(chk => (
                  <div key={chk.id} className="p-2.5 rounded-lg bg-zinc-900/60 border border-white/5 flex items-start justify-between gap-2">
                    <div>
                      <div className="text-white font-semibold">{chk.label}</div>
                      <div className="text-zinc-400 break-all">{chk.value}</div>
                    </div>
                    {chk.ok ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    )}
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 text-[11px]">
                <div>
                  <span className="text-zinc-500">SHA-256 XML: </span>
                  <span className="text-zinc-200 break-all">{xmlResult.xmlSha256}</span>
                </div>
                <div>
                  <span className="text-zinc-500">SHA-384 XML: </span>
                  <span className="text-zinc-200 break-all">{xmlResult.xmlSha384}</span>
                </div>
                {xmlResult.cufeRecalculation.attempted && xmlResult.cufeRecalculation.computedSha384 && (
                  <div className="p-2.5 rounded-lg border border-white/10 bg-zinc-900/50 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">CUFE recalculado (SHA-384):</span>
                      <span className={xmlResult.cufeRecalculation.matchesXmlUuid ? 'text-emerald-400 font-bold' : 'text-amber-300 font-bold'}>
                        {xmlResult.cufeRecalculation.matchesXmlUuid === null
                          ? 'XML sin UUID'
                          : xmlResult.cufeRecalculation.matchesXmlUuid
                            ? 'COINCIDE CON UUID'
                            : 'NO COINCIDE (revisar múltiples impuestos/ClTec)'}
                      </span>
                    </div>
                    <div className="break-all text-zinc-300">{xmlResult.cufeRecalculation.computedSha384}</div>
                    <div className="text-[10px] text-zinc-500 leading-relaxed">{xmlResult.cufeRecalculation.formulaNote}</div>
                  </div>
                )}
              </div>

              {xmlResult.warnings.map((w, i) => (
                <div key={i} className="text-[11px] text-amber-200/90 leading-relaxed">
                  • {w}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* 3. CONTRACT SNIPPET INSPECTOR (.sol vs .rs)                       */}
      {/* ================================================================= */}
      {section === 'CONTRACTS' && (
        <div className="space-y-4">
          <form onSubmit={handleInspectContract} className="rounded-xl border border-white/10 bg-zinc-900/40 p-4 space-y-3">
            <div>
              <h4 className="font-bold text-white uppercase text-[11px]">
                Inspector estático: Solidity (.sol / EVM) vs. Solana Rust/Anchor (.rs)
              </h4>
              <p className="text-[11px] text-zinc-400">
                Analiza texto de solo lectura (no compila ni ejecuta código) para identificar el ecosistema, la curva de firma correcta y señales básicas de revisión.
              </p>
            </div>
            <textarea
              rows={7}
              value={contractSrc}
              onChange={e => setContractSrc(e.target.value)}
              placeholder="Pega un fragmento Solidity (.sol) o Solana Rust/Anchor (.rs)..."
              className="w-full px-3 py-2 rounded-lg bg-black border border-white/15 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-300"
            />
            <button
              type="submit"
              disabled={contractLoading}
              className="px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-bold cursor-pointer disabled:opacity-50"
            >
              {contractLoading ? 'Analizando...' : 'Analizar fragmento'}
            </button>
            {contractErr && <div className="text-rose-300 text-[11px]">{contractErr}</div>}
          </form>

          {contractResult && (
            <div className="rounded-xl border border-white/10 bg-black/60 p-4 space-y-3 text-[11px]">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-white/5">
                  <div className="text-zinc-500">Ecosistema detectado</div>
                  <div className="font-bold text-white mt-0.5">{contractResult.detectedEcosystem}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-white/5">
                  <div className="text-zinc-500">Curva esperada</div>
                  <div className="font-bold text-emerald-300 mt-0.5">{contractResult.expectedCurve}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-white/5">
                  <div className="text-zinc-500">Líneas / SHA-256</div>
                  <div className="font-bold text-zinc-200 tabular-nums mt-0.5">
                    {contractResult.lineCount} · {contractResult.sourceSha256.slice(0, 12)}...
                  </div>
                </div>
              </div>

              {contractResult.cryptoSignals.length > 0 && (
                <div>
                  <div className="text-zinc-500 mb-1">Señales criptográficas encontradas:</div>
                  <ul className="space-y-1 text-zinc-200">
                    {contractResult.cryptoSignals.map((sig, i) => (
                      <li key={i}>• {sig}</li>
                    ))}
                  </ul>
                </div>
              )}

              {contractResult.hygieneFindings.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-white/10">
                  {contractResult.hygieneFindings.map((f, i) => (
                    <div
                      key={i}
                      className={cn(
                        'p-2 rounded border',
                        f.severity === 'ALTA'
                          ? 'border-rose-500/35 bg-rose-950/20 text-rose-200'
                          : f.severity === 'MEDIA'
                            ? 'border-amber-500/35 bg-amber-950/20 text-amber-200'
                            : 'border-white/10 bg-zinc-900/40 text-zinc-300'
                      )}
                    >
                      <span className="font-bold">[{f.severity}] </span>
                      {f.message}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* 4. EXTRIMIAN ZKP GUIDE & COMPARISON MATRIX                        */}
      {/* ================================================================= */}
      {section === 'ZKP_GUIDE' && overview && (
        <div className="space-y-4">
          <div className="rounded-xl border border-white/10 bg-zinc-900/40 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-bold text-white uppercase text-[11px]">
                Pruebas de Conocimiento Cero (ZKP) — Referencia Extrimian
              </h4>
              <a
                href={overview.zkpGuide.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="text-emerald-300 hover:text-emerald-200 underline flex items-center gap-1 text-[11px]"
              >
                <span>Abrir wiki de Extrimian</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <p className="text-zinc-300 leading-relaxed">{overview.zkpGuide.definition}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {overview.zkpGuide.properties.map(p => (
                <div key={p.name} className="p-3 rounded-lg bg-black/50 border border-white/5 space-y-1">
                  <div className="font-bold text-white">{p.name}</div>
                  <div className="text-[11px] text-zinc-400 leading-relaxed">{p.desc}</div>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-zinc-400 leading-relaxed">{overview.zkpGuide.ssiBridge}</p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr className="bg-zinc-900/80 text-zinc-400 uppercase text-[10px] border-b border-white/10">
                  <th className="py-2.5 px-3">Dominio</th>
                  <th className="py-2.5 px-3">Firma / Curva</th>
                  <th className="py-2.5 px-3">Hash</th>
                  <th className="py-2.5 px-3">Identidad</th>
                  <th className="py-2.5 px-3">Relación con ZKP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {overview.comparisonMatrix.map(row => (
                  <tr key={row.domain} className="bg-black/30">
                    <td className="py-3 px-3 font-semibold text-white align-top">{row.domain}</td>
                    <td className="py-3 px-3 text-emerald-300 align-top">{row.signatureAlgo}</td>
                    <td className="py-3 px-3 text-zinc-300 align-top">{row.hashAlgo}</td>
                    <td className="py-3 px-3 text-zinc-300 align-top">{row.identityFormat}</td>
                    <td className="py-3 px-3 text-zinc-400 align-top leading-relaxed">{row.zkNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
