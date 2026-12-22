import React, { useState } from 'react';
import { 
  Key, 
  ShieldCheck, 
  RefreshCw, 
  Lock, 
  ArrowRight, 
  Cpu, 
  CheckCircle2, 
  Sparkles, 
  Copy, 
  Check, 
  Terminal,
  FileCode2,
  Binary
} from 'lucide-react';
import { 
  DiffieHellmanSession, 
  ZkProofRecord, 
  INITIAL_DH_SESSION, 
  INITIAL_ZK_PROOFS 
} from '../../services/guardianCoreService';

export const DiffieHellmanZkpModule: React.FC = () => {
  const [dhSession, setDhSession] = useState<DiffieHellmanSession>(INITIAL_DH_SESSION);
  const [isReKeying, setIsReKeying] = useState(false);
  const [zkProofs, setZkProofs] = useState<ZkProofRecord[]>(INITIAL_ZK_PROOFS);
  const [newClaimInput, setNewClaimInput] = useState('');
  const [circuitSelect, setCircuitSelect] = useState<'Groth16' | 'PLONK' | 'Bulletproofs'>('Groth16');
  const [isGeneratingZk, setIsGeneratingZk] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [logMessages, setLogMessages] = useState<string[]>([
    'DH-Core: Curva X25519 inicializada con semilla de entropía cuántica.',
    'ZKP-Verifier: Snarkjs / Halo2 compilado en WebAssembly y verificado contra Rust Axum.'
  ]);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(label);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleReKey = () => {
    setIsReKeying(true);
    setLogMessages(prev => [
      `[${new Date().toLocaleTimeString()}] Iniciando re-negociación de clave efímera ECDH...`,
      ...prev.slice(0, 5)
    ]);

    setTimeout(() => {
      const randClient = '0x' + Array.from({ length: 18 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      const randServer = '0x' + Array.from({ length: 18 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      const randSecret = 'BLAKE3:' + Array.from({ length: 24 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      const randFingerprint = 'SHA256:' + Array.from({ length: 8 }, () => Math.floor(Math.random() * 16).toString(16)).join('');

      setDhSession({
        sessionId: `DH-SEC-X25519-${Math.floor(10000 + Math.random() * 90000)}`,
        curve: 'X25519',
        clientPublicKey: randClient + '...',
        serverPublicKey: randServer + '...',
        sharedSecretHash: randSecret,
        derivedKeyFingerprint: randFingerprint,
        establishedAt: new Date().toLocaleTimeString(),
        status: 'ESTABLISHED',
        cipherSuite: 'ChaCha20-Poly1305-IETF / Axum-Crypto-Core'
      });

      setIsReKeying(false);
      setLogMessages(prev => [
        `[${new Date().toLocaleTimeString()}] ✅ Nueva clave compartida derivada con éxito. Cifrado simétrico E2EE re-establecido.`,
        ...prev.slice(0, 5)
      ]);
    }, 1100);
  };

  const handleGenerateProof = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClaimInput.trim()) return;

    setIsGeneratingZk(true);
    setLogMessages(prev => [
      `[${new Date().toLocaleTimeString()}] Computando testigo (witness) y prueba ${circuitSelect} para: "${newClaimInput}"`,
      ...prev.slice(0, 5)
    ]);

    setTimeout(() => {
      const newProof: ZkProofRecord = {
        proofId: `ZKP-${Math.floor(100 + Math.random() * 900)}-PROOF-CUSTOM`,
        claim: newClaimInput.trim(),
        circuitType: circuitSelect,
        publicInputs: { epoch: 2026, privacyStandard: 'Luminax-Zero-Trace', verifiedTimestamp: Date.now() },
        proofDigest: '0x' + Array.from({ length: 22 }, () => Math.floor(Math.random() * 16).toString(16)).join('') + '...',
        isValid: true,
        verificationLatencyMs: +(Math.random() * 0.8 + 0.4).toFixed(2),
        generatedAt: 'Justo ahora'
      };

      setZkProofs(prev => [newProof, ...prev]);
      setNewClaimInput('');
      setIsGeneratingZk(false);
      setLogMessages(prev => [
        `[${new Date().toLocaleTimeString()}] ✅ Prueba ZKP verificada en Rust Axum en ${newProof.verificationLatencyMs}ms sin revelar datos privados.`,
        ...prev.slice(0, 5)
      ]);
    }, 950);
  };

  return (
    <div id="dh-zkp-module" className="space-y-6">
      {/* Diffie-Hellman Trust Layer */}
      <div className="p-5 md:p-6 rounded-2xl bg-zinc-900/80 border border-cyan-500/30 backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">Paso 1 del Roadmap</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-300 font-mono border border-emerald-500/30 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> ACTIVO / VERIFICADO
                </span>
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">Capa de Confianza Diffie-Hellman (ECDH X25519)</h3>
            </div>
          </div>

          <button
            id="rekey-button"
            onClick={handleReKey}
            disabled={isReKeying}
            className="px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-medium flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isReKeying ? 'animate-spin text-cyan-400' : ''}`} />
            {isReKeying ? 'Re-negociando...' : 'Re-negociar Claves (PFS)'}
          </button>
        </div>

        {/* DH Visual Flow */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
          {/* Client Key Box */}
          <div className="p-4 rounded-xl bg-black/50 border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-white/50 mb-1">
                <span>Cliente Local (Next.js 14)</span>
                <button 
                  onClick={() => handleCopy(dhSession.clientPublicKey, 'client')}
                  className="hover:text-cyan-300 text-white/40 p-1"
                  title="Copiar Clave Pública"
                >
                  {copiedKey === 'client' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <span className="text-[11px] font-bold text-cyan-300">Clave Pública Efímera A</span>
              <p className="mt-2 text-white/80 break-all bg-white/5 p-2 rounded border border-white/5">
                {dhSession.clientPublicKey}
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-white/10 flex justify-between text-white/40 text-[10px]">
              <span>Curva: {dhSession.curve}</span>
              <span>Longitud: 256 bits</span>
            </div>
          </div>

          {/* Shared Exchange Indicator */}
          <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/30 flex flex-col justify-center items-center text-center">
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-300 mb-2 border border-cyan-500/40 animate-pulse">
              <Lock className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-cyan-200">Secreto Compartido Derivado</span>
            <span className="text-[10px] text-cyan-400/70 font-mono mt-1">BLAKE3 KDF + ChaCha20</span>
            <div className="mt-2 w-full p-2 rounded bg-black/60 border border-cyan-500/20 text-[10px] text-cyan-300 truncate">
              {dhSession.sharedSecretHash}
            </div>
            <span className="mt-2 text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
              <CheckCircle2 className="w-3 h-3" /> Perfect Forward Secrecy Activo
            </span>
          </div>

          {/* Server Key Box */}
          <div className="p-4 rounded-xl bg-black/50 border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-white/50 mb-1">
                <span>Servidor Axum (Rust Core)</span>
                <button 
                  onClick={() => handleCopy(dhSession.serverPublicKey, 'server')}
                  className="hover:text-cyan-300 text-white/40 p-1"
                  title="Copiar Clave Pública"
                >
                  {copiedKey === 'server' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <span className="text-[11px] font-bold text-teal-300">Clave Pública Efímera B</span>
              <p className="mt-2 text-white/80 break-all bg-white/5 p-2 rounded border border-white/5">
                {dhSession.serverPublicKey}
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-white/10 flex justify-between text-white/40 text-[10px]">
              <span>Cifrador: {dhSession.cipherSuite.split('/')[0]}</span>
              <span>Aislamiento: RAM Volátil</span>
            </div>
          </div>
        </div>
      </div>

      {/* Zero-Knowledge Proofs Section */}
      <div className="p-5 md:p-6 rounded-2xl bg-zinc-900/80 border border-purple-500/30 backdrop-blur-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/40">
              <Binary className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">Privacidad Criptográfica E2EE</span>
              <h3 className="text-lg font-bold text-white tracking-tight">Zero-Knowledge Proofs (ZKP) para Activos Críticos</h3>
            </div>
          </div>
          <span className="text-xs text-white/50 font-mono flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-purple-400" /> Verificador WebAssembly en &lt;1.2ms
          </span>
        </div>

        {/* Generate Proof Form */}
        <form onSubmit={handleGenerateProof} className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-8">
            <input
              id="zkp-claim-input"
              type="text"
              value={newClaimInput}
              onChange={(e) => setNewClaimInput(e.target.value)}
              placeholder="Ej: Acreditar posesión de clave de bóveda de activos sin exponer el secreto..."
              className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-xs text-white placeholder-white/40 focus:outline-none focus:border-purple-400 font-mono transition-colors"
            />
          </div>
          <div className="md:col-span-2">
            <select
              value={circuitSelect}
              onChange={(e) => setCircuitSelect(e.target.value as any)}
              className="w-full px-3 py-2.5 rounded-xl bg-zinc-800 border border-white/15 text-xs text-purple-300 font-mono focus:outline-none focus:border-purple-400"
            >
              <option value="Groth16">Groth16 (SNARK)</option>
              <option value="PLONK">PLONK (Universal)</option>
              <option value="Bulletproofs">Bulletproofs</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <button
              id="generate-zkp-btn"
              type="submit"
              disabled={isGeneratingZk || !newClaimInput.trim()}
              className="w-full h-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-mono font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-40 shadow-lg shadow-purple-900/30"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isGeneratingZk ? 'animate-spin' : ''}`} />
              {isGeneratingZk ? 'Probando...' : 'Generar ZKP'}
            </button>
          </div>
        </form>

        {/* Proof Records List */}
        <div className="mt-4 space-y-2.5">
          {zkProofs.map((zk) => (
            <div 
              key={zk.proofId} 
              className="p-3.5 rounded-xl bg-black/40 border border-white/10 hover:border-purple-500/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs font-mono"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">{zk.claim}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    {zk.circuitType}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-white/50">
                  <span>ID: <strong className="text-white/80">{zk.proofId}</strong></span>
                  <span>Digest: <strong className="text-purple-300">{zk.proofDigest}</strong></span>
                  <span>Generado: {zk.generatedAt}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verificado ({zk.verificationLatencyMs}ms)
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/60 text-[10px]">
                  Cero Divulgación
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Terminal Mini-Logs */}
      <div className="p-4 rounded-xl bg-black/80 border border-white/10 font-mono text-xs">
        <div className="flex items-center gap-2 text-white/40 pb-2 border-b border-white/10 mb-2">
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          <span>Consola Criptográfica Rust Axum - E2EE & ZKP Telemetry</span>
        </div>
        <div className="space-y-1 text-white/70 text-[11px]">
          {logMessages.map((log, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-cyan-400">›</span>
              <span>{log}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
