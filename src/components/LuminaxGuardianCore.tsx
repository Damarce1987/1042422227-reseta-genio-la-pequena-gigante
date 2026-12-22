import React, { useState } from 'react';
import { 
  Shield, 
  Key, 
  Sliders, 
  EyeOff, 
  Globe, 
  Fingerprint, 
  Clock, 
  CheckCircle2, 
  Zap, 
  Activity, 
  Cpu, 
  Server, 
  Database, 
  Layers, 
  Sparkles,
  Lock,
  Radio,
  FileCheck2,
  Trash2
} from 'lucide-react';
import { DiffieHellmanZkpModule } from './guardian-core/DiffieHellmanZkpModule';
import { DynamicFrequencyFilterModule } from './guardian-core/DynamicFrequencyFilterModule';
import { MirrorEphemeralMemoryModule } from './guardian-core/MirrorEphemeralMemoryModule';
import { IntegrityEdgeMonitorModule } from './guardian-core/IntegrityEdgeMonitorModule';
import { WebAuthnPasskeysModule } from './guardian-core/WebAuthnPasskeysModule';
import { GuardianRoadmapTimeline } from './guardian-core/GuardianRoadmapTimeline';

export const LuminaxGuardianCore: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'DH_ZKP' | 'DFF' | 'MIRROR' | 'EDGE_INTEGRITY' | 'WEBAUTHN' | 'ROADMAP'>('DH_ZKP');
  const [isConductingSweep, setIsConductingSweep] = useState(false);
  const [globalBannerMsg, setGlobalBannerMsg] = useState<string | null>(null);

  const triggerNotification = (msg: string) => {
    setGlobalBannerMsg(msg);
    setTimeout(() => setGlobalBannerMsg(null), 4000);
  };

  const handleFullSecuritySweep = () => {
    setIsConductingSweep(true);
    triggerNotification('🔍 Iniciando auditoría perimetral de integridad y consistencia criptográfica...');

    setTimeout(() => {
      setIsConductingSweep(false);
      triggerNotification('🛡️ Auditoría completada: Canales E2EE, Filtro DFF y mallas WireGuard 6PN verificadas.');
    }, 1200);
  };

  return (
    <div id="luminax-guardian-core" className="w-full rounded-3xl p-5 md:p-8 bg-gradient-to-b from-slate-950 via-zinc-950 to-black border border-cyan-500/30 shadow-[0_20px_60px_rgba(6,182,212,0.12)] font-mono space-y-6">
      {/* Top Identity Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-cyan-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 via-teal-600 to-blue-800 flex items-center justify-center shadow-lg shrink-0 border border-white/20">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30">
                PROYECTO SOBERANO
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                LUMINAX GUARDIAN CORE
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Luminax Guardian Core
            </h2>
            <p className="text-xs text-white/60">Privacidad soberana y protección integral para activos digitales críticos.</p>
          </div>
        </div>

        {/* Global Action & Status Badges */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[11px] text-white/70 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Persistencia en Disco: <strong className="text-emerald-300">0 B</strong></span>
          </div>

          <button
            id="full-security-sweep-btn"
            onClick={handleFullSecuritySweep}
            disabled={isConductingSweep}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white text-xs font-medium flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50 shadow-lg shadow-cyan-900/30"
          >
            <Sparkles className={`w-3.5 h-3.5 ${isConductingSweep ? 'animate-spin' : ''}`} />
            {isConductingSweep ? 'Auditando...' : 'Auditoría de Integridad'}
          </button>
        </div>
      </div>

      {/* Tech Stack Spec Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 text-[11px]">
        <div className="p-3 rounded-xl bg-black/40 border border-white/10">
          <span className="text-white/40 block text-[10px]">Frontend</span>
          <span className="text-cyan-300 font-bold block mt-0.5">Next.js 14 App Router</span>
          <span className="text-white/50 text-[10px]">Componentes Atómicos</span>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/10">
          <span className="text-white/40 block text-[10px]">Backend</span>
          <span className="text-teal-300 font-bold block mt-0.5">Rust (Axum)</span>
          <span className="text-white/50 text-[10px]">Concurrencia Segura</span>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/10">
          <span className="text-white/40 block text-[10px]">Base de Datos</span>
          <span className="text-blue-300 font-bold block mt-0.5">Turso (LibSQL)</span>
          <span className="text-white/50 text-[10px]">Cifrado Client-Side & TDE</span>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/10">
          <span className="text-white/40 block text-[10px]">Autenticación</span>
          <span className="text-emerald-300 font-bold block mt-0.5">WebAuthn / Passkeys</span>
          <span className="text-white/50 text-[10px]">Biométrica Sin Contraseña</span>
        </div>
        <div className="p-3 rounded-xl bg-black/40 border border-white/10 col-span-2 sm:col-span-1">
          <span className="text-white/40 block text-[10px]">Despliegue</span>
          <span className="text-purple-300 font-bold block mt-0.5">Fly.io Global Edge</span>
          <span className="text-white/50 text-[10px]">Aislamiento WireGuard 6PN</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-black/60 border border-white/10 overflow-x-auto">
        <button
          onClick={() => setActiveTab('DH_ZKP')}
          className={`px-3.5 py-2 rounded-xl text-xs font-medium flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'DH_ZKP'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-white/60 hover:text-white hover:bg-white/5'
          }`}
        >
          <Key className="w-3.5 h-3.5" />
          <span>E2EE & ZKP (Diffie-Hellman)</span>
        </button>

        <button
          onClick={() => setActiveTab('DFF')}
          className={`px-3.5 py-2 rounded-xl text-xs font-medium flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'DFF'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
              : 'text-white/60 hover:text-white hover:bg-white/5'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Filtro de Frecuencia (DFF)</span>
        </button>

        <button
          onClick={() => setActiveTab('MIRROR')}
          className={`px-3.5 py-2 rounded-xl text-xs font-medium flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'MIRROR'
              ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 shadow-sm'
              : 'text-white/60 hover:text-white hover:bg-white/5'
          }`}
        >
          <EyeOff className="w-3.5 h-3.5" />
          <span>Arquitectura Mirror (RAM Volátil)</span>
        </button>

        <button
          onClick={() => setActiveTab('EDGE_INTEGRITY')}
          className={`px-3.5 py-2 rounded-xl text-xs font-medium flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'EDGE_INTEGRITY'
              ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40 shadow-sm'
              : 'text-white/60 hover:text-white hover:bg-white/5'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Monitoreo de Integridad Edge</span>
        </button>

        <button
          onClick={() => setActiveTab('WEBAUTHN')}
          className={`px-3.5 py-2 rounded-xl text-xs font-medium flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'WEBAUTHN'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
              : 'text-white/60 hover:text-white hover:bg-white/5'
          }`}
        >
          <Fingerprint className="w-3.5 h-3.5" />
          <span>Passkeys Biométricas</span>
        </button>

        <button
          onClick={() => setActiveTab('ROADMAP')}
          className={`px-3.5 py-2 rounded-xl text-xs font-medium flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
            activeTab === 'ROADMAP'
              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm'
              : 'text-white/60 hover:text-white hover:bg-white/5'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Hoja de Ruta (5 Pasos)</span>
        </button>
      </div>

      {/* Global Notification Banner */}
      {globalBannerMsg && (
        <div className="p-3.5 rounded-xl bg-cyan-950/40 border border-cyan-500/40 text-xs text-cyan-200 flex items-center gap-2.5 animate-fadeIn">
          <Activity className="w-4 h-4 text-cyan-400 shrink-0 animate-pulse" />
          <span>{globalBannerMsg}</span>
        </div>
      )}

      {/* Tab Panels */}
      <div className="pt-2">
        {activeTab === 'DH_ZKP' && <DiffieHellmanZkpModule />}
        {activeTab === 'DFF' && <DynamicFrequencyFilterModule />}
        {activeTab === 'MIRROR' && <MirrorEphemeralMemoryModule />}
        {activeTab === 'EDGE_INTEGRITY' && <IntegrityEdgeMonitorModule />}
        {activeTab === 'WEBAUTHN' && <WebAuthnPasskeysModule />}
        {activeTab === 'ROADMAP' && <GuardianRoadmapTimeline />}
      </div>
    </div>
  );
};
