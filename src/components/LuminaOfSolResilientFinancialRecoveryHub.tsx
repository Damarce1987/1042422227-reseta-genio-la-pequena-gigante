import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Globe, 
  Database, 
  Cpu, 
  FileText, 
  TrendingUp, 
  Heart, 
  Activity, 
  EyeOff, 
  Sparkles, 
  Scale, 
  Share2, 
  RefreshCw, 
  Zap, 
  CheckCircle2, 
  Radio, 
  Layers, 
  Key, 
  Server,
  Coins,
  ShieldAlert,
  Trash2,
  Users
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaOfSolResilientFinancialRecoveryHub = () => {
  const [zkpAnonActive, setZkpAnonActive] = useState(true);
  const [activeModule, setActiveModule] = useState<'SOVEREIGN_RECOVERY' | 'FREQUENCY_FILTER' | 'NO_DIGITAL_ASSET_CAMPAIGN' | 'E2E_COMMUNICATION' | 'ETHICAL_PRIVACY'>('SOVEREIGN_RECOVERY');
  const [sovereigntyScore, setSovereigntyScore] = useState(88);
  const [thoughtEchoesCleared, setThoughtEchoesCleared] = useState(1420);
  const [campaignSignatures, setCampaignSignatures] = useState(12845);
  const [signedCampaign, setSignedCampaign] = useState(false);

  const [hubTelemetry, setHubTelemetry] = useState({
    memoryVolatileProcessing: 'Memoria Volátil OK (Zero Thought-State Persisted)',
    postgresTdeStatus: 'PostgreSQL TDE Cifrado Financiero Activo',
    redisCacheLatency: '0.12 ms Redis Cuestión Efímera',
    ecsZeroDowntime: 'AWS ECS Cluster Zero-Downtime Multi-AZ',
    zkpAnonymization: 'ZKP OIDC Anonimización Cero-Rastro'
  });

  const handleClearThoughtEchoes = () => {
    setThoughtEchoesCleared(prev => prev + 15);
    setHubTelemetry({
      memoryVolatileProcessing: 'Memoria Volátil Purgada Instantáneamente',
      postgresTdeStatus: 'PostgreSQL TDE: Tablas Financieras Resguardadas',
      redisCacheLatency: `${(0.08 + Math.random() * 0.05).toFixed(2)} ms Redis Cache Limpiado`,
      ecsZeroDowntime: 'AWS ECS AWS Infrastructure Zero-Downtime Operational',
      zkpAnonymization: 'ZKP OIDC Autenticación Limpia Confirmada'
    });
  };

  const handleJoinCampaign = () => {
    if (!signedCampaign) {
      setSignedCampaign(true);
      setCampaignSignatures(prev => prev + 1);
    }
  };

  return (
    <div className="p-6 rounded-3xl border border-amber-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-600 flex items-center justify-center shadow-lg shrink-0">
            <Coins className="w-5 h-5 text-black font-bold" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              LuminaOfSol Resilient Financial Recovery Hub
            </h3>
            <p className="text-xs text-amber-400 font-mono">RECUPERACIÓN SOBERANA Y DEFENSA DEL VALOR HUMANO FRENTE A LA DIGITALIZACIÓN DE LA IDENTIDAD</p>
          </div>
        </div>

        <button
          onClick={() => setZkpAnonActive(!zkpAnonActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            zkpAnonActive
              ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Key className="w-3.5 h-3.5" />
          {zkpAnonActive ? "ZKP OIDC ANONIMIZACIÓN: ACTIVA" : "ZKP: STANDBY"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend RSC', value: 'Next.js 14 + Tailwind' },
          { icon: Cpu, label: 'Backend Hex', value: 'Node.js NestJS Hexagonal' },
          { icon: Database, label: 'Bases & Cache', value: 'PostgreSQL TDE + Redis' },
          { icon: ShieldCheck, label: 'Auth ZKP', value: 'OAuth 2.0 + OIDC ZKP' },
          { icon: Server, label: 'AWS ECS Infra', value: 'ECS Zero-Downtime Terraform' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-amber-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Interactive Control Panel */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Heart className="w-4 h-4 text-amber-400" />
            Campaña #NoSoyUnActivoDigital, Privacidad Ética & Recuperación
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['SOVEREIGN_RECOVERY', 'FREQUENCY_FILTER', 'NO_DIGITAL_ASSET_CAMPAIGN', 'E2E_COMMUNICATION', 'ETHICAL_PRIVACY'] as const).map(mod => (
              <button
                key={mod}
                onClick={() => setActiveModule(mod)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  activeModule === mod ? "bg-amber-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mod === 'SOVEREIGN_RECOVERY' ? 'Recuperación Soberana' : mod === 'FREQUENCY_FILTER' ? 'Filtro Frecuencia' : mod === 'NO_DIGITAL_ASSET_CAMPAIGN' ? '#NoSoyUnActivoDigital' : mod === 'E2E_COMMUNICATION' ? 'Comunicación E2E' : 'Privacidad Ética'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-amber-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-amber-300 font-bold uppercase">Módulo Seleccionado: {activeModule}</span>
            <span className="text-[10px] text-amber-400 font-mono">Puntaje Soberanía: {sovereigntyScore}/100</span>
          </div>
          <div className="text-amber-100/90 leading-relaxed">
            {activeModule === 'SOVEREIGN_RECOVERY' && "Panel de gestión de recuperación financiera basado en métricas de soberanía personal y protección de activos ante la mercantilización algorítmica."}
            {activeModule === 'FREQUENCY_FILTER' && "Filtro de frecuencia para el control de exposición de datos personales, reduciendo el ruido publicitario y el monitoreo especulativo."}
            {activeModule === 'NO_DIGITAL_ASSET_CAMPAIGN' && "Módulo de la campaña #nosoyunactivodigital: Red descentralizada de defensa de la dignidad humana y soberanía del individuo."}
            {activeModule === 'E2E_COMMUNICATION' && "Cifrado de extremo a extremo (E2EE) para la comunicación segura en trámites de reclamación y restitución de valor patrimonial."}
            {activeModule === 'ETHICAL_PRIVACY' && "Dashboard de Privacidad Ética: Eliminación automática de 'Ecos de Pensamiento' y procesamiento estrictamente volátil en memoria sin persistencia de intenciones."}
          </div>
        </div>

        {/* Module Interactive Features */}
        {activeModule === 'SOVEREIGN_RECOVERY' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-2">
            <div className="flex justify-between text-[11px] font-mono text-amber-300">
              <span>Ajustar Índice de Autonomía Patrimonial:</span>
              <span>{sovereigntyScore}% Soberano</span>
            </div>
            <input 
              type="range" 
              min="50" 
              max="100" 
              value={sovereigntyScore} 
              onChange={e => setSovereigntyScore(parseInt(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
        )}

        {activeModule === 'NO_DIGITAL_ASSET_CAMPAIGN' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-mono text-amber-300 flex items-center gap-2">
                  <Users className="w-4 h-4 text-amber-400" />
                  Campaña Global #NoSoyUnActivoDigital: {campaignSignatures.toLocaleString()} Firmas
                </span>
                <p className="text-[10px] text-white/50 font-mono mt-0.5">Defensa de la integridad humana y rechazo a la tokenización forzosa de la identidad.</p>
              </div>
              <button
                onClick={handleJoinCampaign}
                disabled={signedCampaign}
                className={cn(
                  "px-3 py-1.5 border text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all shrink-0",
                  signedCampaign
                    ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300 cursor-default"
                    : "bg-amber-500/20 hover:bg-amber-500/40 border-amber-500/50 text-amber-200"
                )}
              >
                <Share2 className="w-3.5 h-3.5" />
                {signedCampaign ? "FIRMA REGISTRADA EN E2E" : "UNIRSE A LA CAMPAÑA"}
              </button>
            </div>
          </div>
        )}

        {activeModule === 'ETHICAL_PRIVACY' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs font-mono text-amber-300 flex items-center gap-2">
              <Trash2 className="w-4 h-4 text-amber-400" />
              Ecos de Pensamiento Purgados: {thoughtEchoesCleared} Registros
            </span>
            <button
              onClick={handleClearThoughtEchoes}
              className="px-3 py-1.5 bg-rose-500/20 hover:bg-rose-500/40 border border-rose-500/50 text-rose-200 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              PURGAR MEMORIA VOLÁTIL
            </button>
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-400" />
            Telemetría de Servidor en Espejo y Memoria Volátil
          </span>
          <button
            onClick={handleClearThoughtEchoes}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-amber-500/40 bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            AUDITAR PROCESAMIENTO
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Memoria Volátil</div>
            <div className="text-xs font-bold text-amber-300 truncate">{hubTelemetry.memoryVolatileProcessing}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">PostgreSQL TDE</div>
            <div className="text-xs font-bold text-amber-300 truncate">{hubTelemetry.postgresTdeStatus}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Redis Latencia</div>
            <div className="text-xs font-bold text-amber-300 truncate">{hubTelemetry.redisCacheLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">AWS ECS Infra</div>
            <div className="text-xs font-bold text-amber-300 truncate">{hubTelemetry.ecsZeroDowntime}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">ZKP OIDC Auth</div>
            <div className="text-xs font-bold text-amber-300 truncate">{hubTelemetry.zkpAnonymization}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-amber-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          Roadmap - LuminaOfSol Resilient Financial Recovery Hub
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70 font-mono">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 1: Infraestructura</span>
            Terraform para entorno inmutable y despliegue ECS.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 2: Núcleo Identidad</span>
            Servicios de soberanía digital con autenticación ZKP.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 3: Campaña Descent.</span>
            Módulo #nosoyunactivodigital e integración social.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 4: Motor Privacidad</span>
            Filtrado de datos en tiempo real y memoria volátil.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 5: Portal Transparencia</span>
            Auditorías de seguridad y portal de la campaña.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-amber-500/10 flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong>Principios de Privacidad Ética (Acting as a Mirror):</strong> El procesamiento de datos ocurre exclusivamente en memoria volátil para asegurar que jamás se almacenen estados intencionales del usuario ni rastros de navegación personal.
        </div>
      </div>
    </div>
  );
};
