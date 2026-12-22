import React, { useState } from 'react';
import { 
  Fingerprint, 
  ShieldCheck, 
  Lock, 
  Globe, 
  Database, 
  Cpu, 
  FileText, 
  Activity, 
  EyeOff, 
  Sparkles, 
  RefreshCw, 
  CheckCircle2, 
  Radio, 
  Layers, 
  Key, 
  Server,
  QrCode,
  Share2,
  Sliders
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxIdentityLedger = () => {
  const [zkpProofActive, setZkpProofActive] = useState(true);
  const [activeModule, setActiveModule] = useState<'W3C_DID' | 'ZKP_ANONYMITY' | 'FREQUENCY_FILTER' | 'IMMUTABLE_AUDIT' | 'PRIVACY_OF_SELF'>('W3C_DID');
  const [consentExposureLevel, setConsentExposureLevel] = useState(10); // Percentage of selective disclosure
  const [issuedVCs, setIssuedVCs] = useState(3);
  const [didString, setDidString] = useState('did:indy:baremetal:8f3a9b2c1d0e4f7a');
  const [auditMessage, setAuditMessage] = useState<string | null>(null);

  const [ledgerTelemetry, setLedgerTelemetry] = useState({
    hyperledgerIndyStatus: 'Nodo Indy Bare-Metal Sincronizado (Consenso Plenum)',
    rustHyperLatency: '0.015 ms (Microservicio Rust Hyper)',
    offchainPostgres: 'PostgreSQL Off-Chain: Cifrado Homomórfico & Metadatos Limpios',
    w3cVcValidation: '3 Credenciales Verificables W3C Activas',
    zeroKnowledgeProof: 'Prueba ZKP: Anonimato Verificado sin Traza Conductual'
  });

  const handleSimulateAudit = () => {
    const randomHex = Math.random().toString(16).substring(2, 10);
    setDidString(`did:indy:baremetal:${randomHex}`);
    setLedgerTelemetry({
      hyperledgerIndyStatus: 'Indy Ledger: Transacción Validada por Nodos Soberanos',
      rustHyperLatency: `${(0.01 + Math.random() * 0.01).toFixed(3)} ms (Rust Hyper Async Core)`,
      offchainPostgres: 'Off-Chain Metadata Hash Verificado sin Exposición',
      w3cVcValidation: `${issuedVCs} Credenciales Firmadas con Clave Criptográfica ECDSA`,
      zeroKnowledgeProof: 'Prueba ZKP Emitida: Revelación Selectiva <18 Años (OK)'
    });
    setAuditMessage(`Prueba ZKP generada exitosamente para ${didString.substring(0, 22)}...`);
  };

  const handleIssueCredential = () => {
    const newCount = issuedVCs + 1;
    setIssuedVCs(newCount);
    setAuditMessage(`Nueva Credencial Verificable W3C emitida (#VC-00${newCount}) con revocación descentralizada.`);
  };

  return (
    <div className="p-6 rounded-3xl border border-teal-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 via-emerald-600 to-cyan-700 flex items-center justify-center shadow-lg shrink-0">
            <Fingerprint className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Luminax Identity Ledger
            </h3>
            <p className="text-xs text-teal-400 font-mono">ARQUITECTURA DE IDENTIDAD AUTO-SOBERANA PARA UN ECOSISTEMA DESCENTRALIZADO Y PRIVADO</p>
          </div>
        </div>

        <button
          onClick={() => setZkpProofActive(!zkpProofActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            zkpProofActive
              ? "bg-teal-500/20 border-teal-500/50 text-teal-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Lock className="w-3.5 h-3.5" />
          {zkpProofActive ? "PRUEBAS ZKP: ACTIVAS" : "ZKP: STANDBY"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend UI', value: 'Next.js 14 + TS + Tailwind' },
          { icon: Cpu, label: 'Backend Rust', value: 'Rust Hyper Framework' },
          { icon: Database, label: 'Ledger & DB', value: 'Hyperledger Indy + Postgres' },
          { icon: ShieldCheck, label: 'Auth Standard', value: 'W3C VCs & DIDs' },
          { icon: Server, label: 'Despliegue K8s', value: 'Bare-Metal K8s P2P' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-teal-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Interactive Control Panel */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Radio className="w-4 h-4 text-teal-400" />
            W3C Verifiable Credentials, Pruebas ZKP & Filtro de Consentimiento
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['W3C_DID', 'ZKP_ANONYMITY', 'FREQUENCY_FILTER', 'IMMUTABLE_AUDIT', 'PRIVACY_OF_SELF'] as const).map(mod => (
              <button
                key={mod}
                onClick={() => setActiveModule(mod)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  activeModule === mod ? "bg-teal-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mod === 'W3C_DID' ? 'Identidad W3C' : mod === 'ZKP_ANONYMITY' ? 'Anonimato ZKP' : mod === 'FREQUENCY_FILTER' ? 'Filtro Frecuencia' : mod === 'IMMUTABLE_AUDIT' ? 'Auditoría Inmutable' : 'Privacidad del Yo'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-teal-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-teal-300 font-bold uppercase">Módulo Seleccionado: {activeModule}</span>
            <span className="text-[10px] text-teal-400 font-mono">DID Activo: {didString}</span>
          </div>
          <div className="text-teal-100/90 leading-relaxed">
            {activeModule === 'W3C_DID' && "Identidad Auto-Soberana basada en estándares W3C: Gestión de Identificadores Descentralizados (DIDs) y Credenciales Verificables sin intermediarios."}
            {activeModule === 'ZKP_ANONYMITY' && "Arquitectura de Zero-Knowledge Proofs (ZKP): Verificación de atributos (edad, residencia, acreditaciones) sin revelar información subyacente."}
            {activeModule === 'FREQUENCY_FILTER' && "Filtro de Frecuencia: Middleware para la gestión de consentimiento en tiempo real, regulando qué atributos son visibles por fracción de segundo."}
            {activeModule === 'IMMUTABLE_AUDIT' && "Registro Inmutable Hyperledger Indy: Trazabilidad descentralizada con validación criptográfica P2P sobre infraestructura bare-metal."}
            {activeModule === 'PRIVACY_OF_SELF' && "Privacidad del Yo: Procesamiento estrictamente efímero en microservicios Rust Hyper, garantizando la eliminación de perfiles conductuales."}
          </div>
        </div>

        {/* Module Interactive Features */}
        {activeModule === 'FREQUENCY_FILTER' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-2">
            <div className="flex justify-between text-[11px] font-mono text-teal-300">
              <span>Ajustar Revelación Selectiva de Datos:</span>
              <span>{consentExposureLevel}% Exposición Máxima</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="50" 
              value={consentExposureLevel} 
              onChange={e => setConsentExposureLevel(parseInt(e.target.value))}
              className="w-full accent-teal-400 cursor-pointer"
            />
          </div>
        )}

        {activeModule === 'W3C_DID' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-teal-300">
              <QrCode className="w-4 h-4 text-teal-400 shrink-0" />
              <span>Wallet de Credenciales: {issuedVCs} Credenciales Emitidas</span>
            </div>
            <button
              onClick={handleIssueCredential}
              className="px-3 py-1.5 bg-teal-500/20 hover:bg-teal-500/40 border border-teal-500/50 text-teal-200 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all"
            >
              <FileText className="w-3.5 h-3.5" />
              EMITIR NUEVA CREDENCIAL W3C
            </button>
          </div>
        )}

        {auditMessage && (
          <div className="text-[11px] font-mono text-teal-300 bg-teal-950/40 p-2.5 rounded border border-teal-500/30 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
            <span>{auditMessage}</span>
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-teal-400" />
            Telemetría de Ledger Indy y Microservicios Rust
          </span>
          <button
            onClick={handleSimulateAudit}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-teal-500/40 bg-teal-500/20 text-teal-300 hover:bg-teal-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            AUDITAR REGISTRO INDY
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Consenso Indy</div>
            <div className="text-xs font-bold text-teal-300 truncate">{ledgerTelemetry.hyperledgerIndyStatus}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Latencia Rust</div>
            <div className="text-xs font-bold text-teal-300 truncate">{ledgerTelemetry.rustHyperLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Metadatos Postgres</div>
            <div className="text-xs font-bold text-teal-300 truncate">{ledgerTelemetry.offchainPostgres}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Estatus W3C VC</div>
            <div className="text-xs font-bold text-teal-300 truncate">{ledgerTelemetry.w3cVcValidation}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Prueba ZKP</div>
            <div className="text-xs font-bold text-teal-300 truncate">{ledgerTelemetry.zeroKnowledgeProof}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-teal-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-teal-400" />
          Roadmap - Luminax Identity Ledger
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70 font-mono">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">Paso 1: Esquemas W3C</span>
            Ontologías de identidad y esquemas de credenciales verificables.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">Paso 2: Protocolo Indy</span>
            Despliegue del ledger privado en Hyperledger Indy.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">Paso 3: Filtro Frecuencia</span>
            Middleware para gestión de consentimiento en tiempo real.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">Paso 4: Wallet ZKP</span>
            Integración de billetera de identidad con soporte Zero-Knowledge.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-teal-400 font-bold block mb-1">Paso 5: Auditoría Ética</span>
            Pruebas de penetración sin almacenamiento de ecos de pensamiento.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-teal-500/10 flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
        <div>
          <strong>Modelo Mirroring & Descentralización:</strong> Los nodos de validación soberana separan la identidad del dato transaccional, garantizando que ninguna entidad centralizada pueda rastrear o perfilar la vida digital del usuario.
        </div>
      </div>
    </div>
  );
};
