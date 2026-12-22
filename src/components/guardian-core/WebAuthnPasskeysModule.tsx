import React, { useState } from 'react';
import { 
  Fingerprint, 
  KeyRound, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  Lock, 
  RefreshCw, 
  HardDrive, 
  Smartphone, 
  Database,
  Check,
  AlertCircle
} from 'lucide-react';
import { PasskeyCredential, INITIAL_PASSKEYS } from '../../services/guardianCoreService';

export const WebAuthnPasskeysModule: React.FC = () => {
  const [credentials, setCredentials] = useState<PasskeyCredential[]>(INITIAL_PASSKEYS);
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const [authSuccess, setAuthSuccess] = useState<boolean | null>(null);
  const [selectedAuthenticator, setSelectedAuthenticator] = useState<'TouchID / FaceID' | 'YubiKey 5 FIDO2' | 'Titan Security Key'>('TouchID / FaceID');
  const [logText, setLogText] = useState<string>('Passkeys FIDO2 vinculadas en Turso LibSQL con encriptación AES-256 en reposo.');

  const handleSimulateChallenge = () => {
    setIsVerifying(true);
    setAuthSuccess(null);
    setLogText('🔑 Generando desafío criptográfico (challenge) aleatorio de 32 bytes...');

    setTimeout(() => {
      setIsVerifying(false);
      setAuthSuccess(true);
      setCredentials(prev => prev.map((cred, idx) => idx === 0 ? {
        ...cred,
        signCounter: cred.signCounter + 1,
        lastVerifiedAt: 'Justo ahora'
      } : cred));
      setLogText('✅ Atestación de hardware exitosa: Firma ECDSA P-256 validada sin contraseñas.');
    }, 1100);
  };

  const handleRegisterNewPasskey = () => {
    setIsRegistering(true);
    setLogText('📲 Solicitando atestación de credencial a enclave de seguridad del dispositivo...');

    setTimeout(() => {
      const newCred: PasskeyCredential = {
        credentialId: `cred_pk_${Math.floor(1000000 + Math.random() * 9000000)}`,
        userHandle: `sovereign_node_${Math.floor(10 + Math.random() * 90)}`,
        rpId: 'guardian.luminax.internal',
        authenticatorType: selectedAuthenticator,
        publicKeyAlgorithm: selectedAuthenticator === 'YubiKey 5 FIDO2' ? 'Ed25519' : 'ES256',
        signCounter: 1,
        attestationFormat: 'fido-hardware-enclave',
        lastVerifiedAt: 'Recién creada',
        status: 'ACTIVE_BOUND'
      };

      setCredentials(prev => [newCred, ...prev]);
      setIsRegistering(false);
      setLogText(`✨ Nueva Passkey inmutable registrada: ${newCred.credentialId} almacenada en Turso.`);
    }, 1200);
  };

  return (
    <div id="webauthn-passkeys-module" className="space-y-6">
      <div className="p-5 md:p-6 rounded-2xl bg-zinc-900/80 border border-emerald-500/30 backdrop-blur-md">
        {/* Module Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
              <Fingerprint className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Paso 4 del Roadmap</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-300 font-mono border border-emerald-500/30 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> ZERO-PASSWORD
                </span>
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">Autenticación Biométrica Inmutable (WebAuthn / Passkeys)</h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="verify-passkey-challenge-btn"
              onClick={handleSimulateChallenge}
              disabled={isVerifying}
              className="px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              <Fingerprint className={`w-3.5 h-3.5 ${isVerifying ? 'animate-pulse text-yellow-400' : ''}`} />
              {isVerifying ? 'Verificando...' : 'Verificar Desafío'}
            </button>
          </div>
        </div>

        {/* Informative Row */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
          <div className="p-4 rounded-xl bg-black/50 border border-white/10">
            <span className="text-white/50 block text-[11px]">Estándar de Autenticación</span>
            <span className="text-sm font-bold text-emerald-300 mt-1 block">W3C WebAuthn Level 3</span>
            <p className="text-white/40 text-[10px] mt-1">Erradicación de hashes de contraseñas. Solo criptografía asimétrica.</p>
          </div>
          <div className="p-4 rounded-xl bg-black/50 border border-white/10">
            <span className="text-white/50 block text-[11px]">Almacenamiento Seguro</span>
            <span className="text-sm font-bold text-teal-300 mt-1 block">Turso (LibSQL) TDE</span>
            <p className="text-white/40 text-[10px] mt-1">Cifrado de datos en reposo y cliente-side con claves CMEK.</p>
          </div>
          <div className="p-4 rounded-xl bg-black/50 border border-white/10">
            <span className="text-white/50 block text-[11px]">Protección Anti-Replay</span>
            <span className="text-sm font-bold text-cyan-300 mt-1 block">Sign Counter Criptográfico</span>
            <p className="text-white/40 text-[10px] mt-1">Incremento monotónico estricto verificado por Rust Axum.</p>
          </div>
        </div>

        {/* Register Passkey Bar */}
        <div className="mt-5 p-4 rounded-xl bg-black/40 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="text-white/70">Añadir Autenticador de Hardware:</span>
            <select
              value={selectedAuthenticator}
              onChange={(e) => setSelectedAuthenticator(e.target.value as any)}
              className="px-2.5 py-1.5 rounded-lg bg-zinc-800 border border-white/20 text-emerald-300 text-xs font-mono focus:outline-none"
            >
              <option value="TouchID / FaceID">TouchID / FaceID (Biométrico)</option>
              <option value="YubiKey 5 FIDO2">YubiKey 5 FIDO2 (Hardware Token)</option>
              <option value="Titan Security Key">Titan Security Key (FIDO2/NFC)</option>
            </select>
          </div>

          <button
            id="register-passkey-btn"
            onClick={handleRegisterNewPasskey}
            disabled={isRegistering}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-medium flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
          >
            <Sparkles className={`w-3.5 h-3.5 ${isRegistering ? 'animate-spin' : ''}`} />
            {isRegistering ? 'Registrando...' : 'Registrar Passkey'}
          </button>
        </div>

        {/* Registered Credentials List */}
        <div className="mt-5 space-y-2.5 font-mono text-xs">
          <div className="flex items-center justify-between text-white/50 pb-1 text-[11px]">
            <span>Credenciales Biométricas Activas</span>
            <span>Total: {credentials.length} Passkeys</span>
          </div>

          {credentials.map((cred) => (
            <div 
              key={cred.credentialId}
              className="p-3.5 rounded-xl bg-black/40 border border-white/10 hover:border-emerald-500/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white">{cred.authenticatorType}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {cred.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-[11px] text-white/40">
                  <span>ID: <code className="text-white/80">{cred.credentialId}</code></span>
                  <span>Algoritmo: <strong className="text-teal-300">{cred.publicKeyAlgorithm}</strong></span>
                  <span>Contador Firmas: <strong className="text-emerald-400">#{cred.signCounter}</strong></span>
                  <span>Última Validación: {cred.lastVerifiedAt}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-emerald-400 text-[11px] flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Hardware Bound
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Telemetry Status Bar */}
        <div className="mt-4 p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 text-xs font-mono text-emerald-200/90 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{logText}</span>
        </div>
      </div>
    </div>
  );
};
