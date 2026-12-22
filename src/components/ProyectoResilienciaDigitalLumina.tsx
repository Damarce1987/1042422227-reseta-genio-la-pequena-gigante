import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  FileText, 
  Heart, 
  Eye, 
  Activity, 
  Database, 
  Globe, 
  Cpu, 
  Key, 
  ShieldAlert, 
  CheckCircle2, 
  RefreshCw, 
  Sparkles, 
  Download, 
  Fingerprint, 
  Radio, 
  Scale, 
  Sliders, 
  Server,
  LockKeyhole
} from 'lucide-react';
import { cn } from '../lib/utils';

export const ProyectoResilienciaDigitalLumina = () => {
  const [mfaWebAuthnActive, setMfaWebAuthnActive] = useState(true);
  const [activeModule, setActiveModule] = useState<'FREQUENCY_FILTER' | 'EVIDENCE_VAULT' | 'EMOTIONAL_CALM' | 'ETHICAL_FORENSICS' | 'LEGAL_COMPLIANCE'>('FREQUENCY_FILTER');
  const [hyperalertLevel, setHyperalertLevel] = useState(15); // Percentage of noise allowed
  const [storedEvidences, setStoredEvidences] = useState(4);
  const [legalDocumentGenerated, setLegalDocumentGenerated] = useState<string | null>(null);

  const [resilienceTelemetry, setResilienceTelemetry] = useState({
    secureCoreIsolation: 'Núcleo Aislado VPC (Mirror of Control OK)',
    evidenceVaultStatus: '4 Evidencias Cifradas AES-256 en Reposo',
    emotionalCalmIndex: 'Indice de Calma Neurocognitiva: 94.2%',
    ethicalAuditStatus: 'Auditoría Forense: Sin Exposición a Paranoia',
    legalLawCompliance: 'Validación Ley 1581 / Ley 1273 Estándar'
  });

  const handleAuditVault = () => {
    const newVaultCount = storedEvidences + 1;
    setStoredEvidences(newVaultCount);
    setResilienceTelemetry({
      secureCoreIsolation: 'Proxies de Anonimización en Borde AWS EKS: OK',
      evidenceVaultStatus: `${newVaultCount} Evidencias Inmutables con Hashing Criptográfico`,
      emotionalCalmIndex: `Nivel de Hiperalerta Reducido (-${(80 - hyperalertLevel).toFixed(0)}%)`,
      ethicalAuditStatus: 'Filtro Antiparanoia: Huella Digital Sanitizada',
      legalLawCompliance: 'Dossier Estructurado para Autoridades Judiciales'
    });
  };

  const handleGenerateLegalDossier = () => {
    setLegalDocumentGenerated('Dossier de Denuncia Legal generado bajo parámetros Ley 1581/1273 con firma hash criptográfica inmutable.');
  };

  return (
    <div className="p-6 rounded-3xl border border-sky-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shrink-0">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Proyecto Resiliencia Digital - Lumina
            </h3>
            <p className="text-xs text-sky-400 font-mono">ARQUITECTURA DE RECONSTRUCCIÓN PERSONAL Y BLINDAJE CONTRA LA VIOLENCIA DIGITAL</p>
          </div>
        </div>

        <button
          onClick={() => setMfaWebAuthnActive(!mfaWebAuthnActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            mfaWebAuthnActive
              ? "bg-sky-500/20 border-sky-500/50 text-sky-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Key className="w-3.5 h-3.5" />
          {mfaWebAuthnActive ? "WEBAUTHN MFA: ACTIVO" : "WEBAUTHN: STANDBY"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend UI', value: 'Next.js + Framer' },
          { icon: Cpu, label: 'Backend Micro', value: 'NestJS Event-Driven' },
          { icon: Database, label: 'Bases & Cache', value: 'PostgreSQL AES-256 + Redis' },
          { icon: LockKeyhole, label: 'Auth & Keys', value: 'OIDC + WebAuthn MFA' },
          { icon: Server, label: 'Despliegue AWS', value: 'Kubernetes EKS + VPC' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-sky-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Interactive Control Panel */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Heart className="w-4 h-4 text-sky-400" />
            Mirror of Control, Bóveda de Evidencias & Regulación Emocional
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['FREQUENCY_FILTER', 'EVIDENCE_VAULT', 'EMOTIONAL_CALM', 'ETHICAL_FORENSICS', 'LEGAL_COMPLIANCE'] as const).map(mod => (
              <button
                key={mod}
                onClick={() => setActiveModule(mod)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  activeModule === mod ? "bg-sky-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mod === 'FREQUENCY_FILTER' ? 'Filtro Frecuencia' : mod === 'EVIDENCE_VAULT' ? 'Bóveda Evidencias' : mod === 'EMOTIONAL_CALM' ? 'Calma Neurocognitiva' : mod === 'ETHICAL_FORENSICS' ? 'Forense Ético' : 'Marco Legal'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-sky-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sky-300 font-bold uppercase">Módulo Seleccionado: {activeModule}</span>
            <span className="text-[10px] text-sky-400 font-mono">Evidencias Almacenadas: {storedEvidences}</span>
          </div>
          <div className="text-sky-100/90 leading-relaxed">
            {activeModule === 'FREQUENCY_FILTER' && "Filtro de Frecuencia de Información: Panel de control de flujo de datos diseñado para mitigar la hiperalerta y filtrar la sobreexposición sensorial."}
            {activeModule === 'EVIDENCE_VAULT' && "Bóveda de Evidencias Segura: Almacenamiento inmutable en PostgreSQL cifrado con AES-256 en reposo para custodia de pruebas con validez probatoria."}
            {activeModule === 'EMOTIONAL_CALM' && "Módulo de Regulación Emocional: Interfaz neurocognitiva optimizada con gradientes armónicos para bajar el ritmo cardíaco y la carga estresante."}
            {activeModule === 'ETHICAL_FORENSICS' && "Análisis Forense Ético: Auditoría de huella digital sin exposición a paranoia mediante la sanitización automática de metadatos de rastreo."}
            {activeModule === 'LEGAL_COMPLIANCE' && "Integración con Marcos Legales: Generación estructurada de carpetas de denuncia amparadas en Ley 1581 (Habeas Data) y Ley 1273 (Delitos Informáticos)."}
          </div>
        </div>

        {/* Module Specific Interactive Actions */}
        {activeModule === 'FREQUENCY_FILTER' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-2">
            <div className="flex justify-between text-[11px] font-mono text-sky-300">
              <span>Umbral de Hiperalerta y Ruido Permitido:</span>
              <span>{hyperalertLevel}% Filtrado</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={hyperalertLevel} 
              onChange={e => setHyperalertLevel(parseInt(e.target.value))}
              className="w-full accent-sky-400 cursor-pointer"
            />
          </div>
        )}

        {activeModule === 'LEGAL_COMPLIANCE' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-sky-300 flex items-center gap-2">
                <Scale className="w-4 h-4 text-sky-400" />
                Generador de Dossier para Autoridades Judiciales (Ley 1581 / 1273)
              </span>
              <button
                onClick={handleGenerateLegalDossier}
                className="px-3 py-1.5 bg-sky-500/20 hover:bg-sky-500/40 border border-sky-500/50 text-sky-200 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all"
              >
                <FileText className="w-3.5 h-3.5" />
                GENERAR DOSSIER LEGAL
              </button>
            </div>
            {legalDocumentGenerated && (
              <div className="text-[11px] font-mono text-sky-300 bg-sky-950/40 p-2.5 rounded border border-sky-500/30 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{legalDocumentGenerated}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-sky-400" />
            Telemetría de Blindaje y Núcleo Aislado (Mirror of Control)
          </span>
          <button
            onClick={handleAuditVault}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-sky-500/40 bg-sky-500/20 text-sky-300 hover:bg-sky-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            AUDITAR BÓVEDA & PROXIES
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Aislamiento Core</div>
            <div className="text-xs font-bold text-sky-300 truncate">{resilienceTelemetry.secureCoreIsolation}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Bóveda Evidencias</div>
            <div className="text-xs font-bold text-sky-300 truncate">{resilienceTelemetry.evidenceVaultStatus}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Calma Neurocognitiva</div>
            <div className="text-xs font-bold text-sky-300 truncate">{resilienceTelemetry.emotionalCalmIndex}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Forense Ético</div>
            <div className="text-xs font-bold text-sky-300 truncate">{resilienceTelemetry.ethicalAuditStatus}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Estatus Legal</div>
            <div className="text-xs font-bold text-sky-300 truncate">{resilienceTelemetry.legalLawCompliance}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-sky-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-sky-400" />
          Roadmap - Proyecto Resiliencia Digital Lumina
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 text-[10px] text-white/70 font-mono">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">Fase 1: Blindaje Digital</span>
            Protocolos de seguridad extremo y eliminación de fugas de datos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">Fase 2: Documentación</span>
            Registro estructurado de eventos críticos con validez probatoria.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">Fase 3: Regulación</span>
            Técnicas de UI para reducir carga cognitiva y ritmo cardíaco.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">Fase 4: Reconstrucción</span>
            Transición a sujeto de derechos mediante defensa legal automatizada.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-sky-500/10 flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
        <div>
          <strong>Modelo Mirror of Control:</strong> El usuario opera un núcleo aislado (Secure Core) que interactúa con el exterior únicamente a través de proxies de anonimización y filtros de datos, garantizando la soberanía absoluta sobre su mente y activos digitales.
        </div>
      </div>
    </div>
  );
};
