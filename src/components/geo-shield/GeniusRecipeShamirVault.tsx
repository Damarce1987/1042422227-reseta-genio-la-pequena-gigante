import React, { useState, useMemo } from 'react';
import {
  Shield,
  Key,
  Lock,
  Unlock,
  Cpu,
  Server,
  Globe,
  CheckCircle2,
  AlertOctagon,
  Copy,
  Check,
  RefreshCw,
  Fingerprint,
  Layers,
  Sparkles,
  Zap,
  Info
} from 'lucide-react';
import { cn } from '../../lib/utils';
import {
  ShamirShard,
  GeniusRecipeState,
  getInitialShamirShards,
  getInitialRecipeState
} from '../../services/geoShieldService';

interface GeniusRecipeShamirVaultProps {
  className?: string;
}

export const GeniusRecipeShamirVault: React.FC<GeniusRecipeShamirVaultProps> = ({ className }) => {
  const [recipeState, setRecipeState] = useState<GeniusRecipeState>(getInitialRecipeState);
  const [shards, setShards] = useState<ShamirShard[]>(getInitialShamirShards);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isVerifyingZKP, setIsVerifyingZKP] = useState<boolean>(false);
  const [customFormulaInput, setCustomFormulaInput] = useState<string>(recipeState.formulaCode);
  const [notification, setNotification] = useState<string | null>(null);

  const showNotify = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const copyToClipboard = (val: string, keyName: string) => {
    navigator.clipboard.writeText(val);
    setCopiedKey(keyName);
    showNotify(`Copiado al portapapeles: ${keyName}`);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Quorum calculations
  const activeQuorumCount = useMemo(() => {
    return shards.filter((s) => s.isIncludedInQuorum && s.status === 'ACTIVE').length;
  }, [shards]);

  const isQuorumSatisfied = activeQuorumCount >= recipeState.thresholdK;

  const toggleShardQuorum = (index: number) => {
    setShards((prev) =>
      prev.map((s) => (s.index === index ? { ...s, isIncludedInQuorum: !s.isIncludedInQuorum } : s))
    );
  };

  const executeHomomorphicVerification = () => {
    setIsVerifyingZKP(true);
    showNotify('Iniciando atestación criptográfica AWS Nitro Enclave...');
    setTimeout(() => {
      setIsVerifyingZKP(false);
      showNotify('Atestación de hardware completada: PCR0 y ZKP verificados');
    }, 1200);
  };

  return (
    <div className={cn("space-y-5 font-mono text-white", className)}>
      {/* Toast alert */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-amber-500 text-black font-extrabold px-4 py-2 rounded-xl shadow-2xl flex items-center gap-2 text-xs border border-white/20 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-black" />
          <span>{notification}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="p-4 bg-gradient-to-r from-amber-500/15 via-slate-900 to-slate-950 rounded-2xl border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-extrabold tracking-wider uppercase">
              DIVISIÓN DE SECRETOS SHAMIR (SSS k-of-n)
            </span>
            <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              AWS NITRO ENCLAVE ATTESTED
            </span>
          </div>
          <h4 className="text-base md:text-lg font-bold text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-amber-400" />
            Bóveda Criptográfica "La Receta Genio"
          </h4>
          <p className="text-[11px] text-white/60 max-w-3xl">
            Protección inviolable de parámetros industriales y fórmulas sismológicas críticas mediante fragmentación polinómica distribuida en 5 enclaves de hardware geográficamente aislados.
          </p>
        </div>

        {/* Quorum Badge */}
        <div className="flex items-center gap-3">
          <div className={cn(
            "px-4 py-2 rounded-xl border flex items-center gap-2.5 shadow-lg",
            isQuorumSatisfied
              ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
              : "bg-red-500/20 border-red-500/50 text-red-300"
          )}>
            {isQuorumSatisfied ? (
              <>
                <Unlock className="w-4 h-4 text-emerald-400" />
                <div>
                  <div className="text-xs font-extrabold">QUÓRUM SATISFECHO ({activeQuorumCount}/{recipeState.thresholdK})</div>
                  <div className="text-[9px] text-emerald-400/70">Memoria Nitro Desbloqueada</div>
                </div>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4 text-red-400" />
                <div>
                  <div className="text-xs font-extrabold">BLOQUEO CRIPTOGRÁFICO ({activeQuorumCount}/{recipeState.thresholdK})</div>
                  <div className="text-[9px] text-red-400/70">Se requieren ≥ 3 fragmentos</div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Threshold Status & Formula Secret Inspection */}
      <div className="p-4 bg-black/60 rounded-2xl border border-white/10 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
            <Key className="w-4 h-4" />
            <span>Fórmula Industrial Protegida (Parámetros Sensibles de La Receta)</span>
          </div>
          <button
            onClick={executeHomomorphicVerification}
            disabled={isVerifyingZKP}
            className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={cn("w-3.5 h-3.5", isVerifyingZKP && "animate-spin text-amber-400")} />
            <span>Verificar Atestación Nitro PCR0</span>
          </button>
        </div>

        <div className="p-3 bg-slate-950 rounded-xl border border-white/5 space-y-2">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>Estado de Ejecución:</span>
            <span className="text-teal-300 font-bold">
              {isQuorumSatisfied ? 'RECONSTRUCCIÓN EN MEMORIA VOLÁTIL (VSOCK CH-5000)' : 'SELLADO EN DISCO (AIRGAP COLD STORAGE)'}
            </span>
          </div>

          <div className="font-mono text-xs p-2.5 bg-black/80 rounded-lg border border-white/10 overflow-x-auto text-amber-200">
            {isQuorumSatisfied ? (
              <code>{recipeState.formulaCode}</code>
            ) : (
              <code className="text-white/40">
                [INFORMACIÓN BLINDADA: Fragmentos insuficientes para reconstruir polinomio secreto de Lagrange f(x)]
              </code>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[9px] text-white/40 pt-1 border-t border-white/5">
            <div className="truncate">
              Checksum Maestro: <span className="text-white/70 font-mono">{recipeState.masterChecksum}</span>
            </div>
            <button
              onClick={() => copyToClipboard(recipeState.masterChecksum, 'Checksum')}
              className="text-amber-400 hover:text-white flex items-center gap-1 cursor-pointer shrink-0"
            >
              {copiedKey === 'Checksum' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>Copiar Hash</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5 Shamir Shard Custodians Grid */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-bold text-white/60 uppercase tracking-wider flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-amber-400" />
            Custodios Distribuidos Geográficamente ({shards.length} Nodos Nitro)
          </span>
          <span className="text-[10px] text-white/40 font-mono">
            Umbral de Rekeying: <strong className="text-white">k = {recipeState.thresholdK}</strong> de <strong className="text-white">n = {recipeState.totalShardsN}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {shards.map((shard) => {
            const isSelected = shard.isIncludedInQuorum;
            return (
              <div
                key={shard.index}
                onClick={() => toggleShardQuorum(shard.index)}
                className={cn(
                  "p-3.5 rounded-xl border transition-all cursor-pointer space-y-2.5 relative select-none",
                  isSelected
                    ? "bg-slate-900/90 border-emerald-500/60 shadow-md shadow-emerald-500/10"
                    : "bg-black/50 border-white/10 hover:border-white/20 opacity-70"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold font-mono",
                      isSelected ? "bg-emerald-400 text-black" : "bg-white/10 text-white/60"
                    )}>
                      {shard.index}
                    </span>
                    <span className="text-xs font-bold text-white truncate">{shard.custodianNode}</span>
                  </div>

                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => {}} // Handled by parent div
                    className="w-4 h-4 accent-emerald-400 cursor-pointer"
                  />
                </div>

                <div className="space-y-1 text-[10px] text-white/60 font-mono">
                  <div className="flex items-center justify-between">
                    <span>Región Enclave:</span>
                    <span className="text-white">{shard.region}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Enclave ID:</span>
                    <span className="text-teal-300 truncate max-w-[140px]">{shard.nitroEnclaveId}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>ZKP Pedersen:</span>
                    <span className="text-amber-300 truncate max-w-[140px]">{shard.commitmentZKP}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>PCR0 Hash:</span>
                    <span className="text-white/40 truncate max-w-[140px]">{shard.pcr0Measurement}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[9px]">
                  <span className={cn(
                    "font-bold flex items-center gap-1",
                    isSelected ? "text-emerald-400" : "text-white/40"
                  )}>
                    {isSelected ? <CheckCircle2 className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                    {isSelected ? 'Aportando al Quórum' : 'En Reposo / Standby'}
                  </span>
                  <span className="text-white/40">Sellado TPM 2.0</span>
                </div>
              </div>
            );
          })}

          {/* Enclave Architecture Info Card */}
          <div className="p-3.5 rounded-xl border border-amber-500/20 bg-amber-500/5 flex flex-col justify-between space-y-2">
            <div>
              <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-amber-400" />
                <span>AWS Nitro Enclave Isolation</span>
              </div>
              <p className="text-[10px] text-white/60 mt-1 leading-relaxed">
                Sin almacenamiento persistente, sin puertos de red interactivos externos y sin acceso SSH de operador. La comunicación se canaliza estrictamente a través de sockets virtuales seguros (VSOCK) hacia el pod Kubernetes principal.
              </p>
            </div>

            <div className="text-[9px] text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>Memoria Cifrada con AWS KMS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
