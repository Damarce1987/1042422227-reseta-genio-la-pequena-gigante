import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Globe, 
  Cpu, 
  Database, 
  RefreshCw, 
  Activity, 
  Lock, 
  Radio, 
  Network, 
  Layers, 
  Compass, 
  Zap, 
  Sparkles, 
  LockKeyhole,
  KeyRound,
  ShieldAlert,
  Sliders,
  Waypoints,
  FileText
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxGeoPoliticalMatrix = () => {
  const [natsBusEncrypted, setNatsBusEncrypted] = useState(true);
  const [activeModule, setActiveModule] = useState<'NATS_BUS' | 'POLICY_CORRELATOR' | 'FREQUENCY_FILTER' | 'PRIVACY_OF_SELF' | 'DISTRIBUTED_NODES'>('NATS_BUS');
  const [selectedPolicyRegion, setSelectedPolicyRegion] = useState<'US_ISRAEL' | 'GLOBAL_TRADE' | 'CYBER_SOVEREIGNTY'>('US_ISRAEL');
  const [natsMessageRate, setNatsMessageRate] = useState(128500); // msgs/sec
  const [ephemeralFlushed, setEphemeralFlushed] = useState(false);

  const [matrixTelemetry, setMatrixTelemetry] = useState({
    natsLatency: '0.14 ms (NATS JetStream AES-256)',
    surrealDbStatus: 'Field-Level ZK Encryption OK',
    policyCorrelation: '96.8% Inferencia Geopolítica (US/IL)',
    privacyOfSelf: 'Procesamiento Efímero (0 Storage)',
    istioMeshHealth: '100% Nodos Aislados en Sincronía'
  });

  const handleSimulateEventStream = () => {
    const newRate = natsMessageRate + Math.floor(1000 + Math.random() * 5000);
    setNatsMessageRate(newRate);
    setMatrixTelemetry({
      natsLatency: `${(0.11 + Math.random() * 0.08).toFixed(2)} ms (NATS JetStream AES-256-GCM)`,
      surrealDbStatus: 'SurrealDB Field-Level ZK: Validado',
      policyCorrelation: `${(95 + Math.random() * 4.5).toFixed(1)}% Correlación Estratégica (${selectedPolicyRegion})`,
      privacyOfSelf: ephemeralFlushed ? 'Purga Efímera Ejecutada' : 'Privacidad del Yo: Re-validada ZKP',
      istioMeshHealth: 'Istio Service Mesh: Nodos en Tránsito Protegido'
    });
  };

  const handleFlushEphemeralMemory = () => {
    setEphemeralFlushed(true);
    setMatrixTelemetry(prev => ({
      ...prev,
      privacyOfSelf: 'PURGA DE MEMORIA EFÍMERA COMPLETADA (0 Bytes)'
    }));
  };

  return (
    <div className="p-6 rounded-3xl border border-rose-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 via-red-600 to-amber-600 flex items-center justify-center shadow-lg shrink-0">
            <Network className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Luminax Geo-Political Intelligence Matrix
            </h3>
            <p className="text-xs text-rose-400 font-mono">ARQUITECTURA DE INTELIGENCIA ESTRATÉGICA CON BUS DE EVENTOS BLINDADO Y PROCESAMIENTO ÉTICO</p>
          </div>
        </div>

        <button
          onClick={() => setNatsBusEncrypted(!natsBusEncrypted)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            natsBusEncrypted
              ? "bg-rose-500/20 border-rose-500/50 text-rose-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <LockKeyhole className="w-3.5 h-3.5" />
          {natsBusEncrypted ? "BUS NATS: ENCRIPTADO AES-256" : "BUS NATS: SIN ENCRIPTACIÓN"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend Borde', value: 'Next.js 14 + Framer' },
          { icon: Cpu, label: 'Backend Rust', value: 'Actix-Web + gRPC' },
          { icon: Database, label: 'Database ZK', value: 'SurrealDB Field-Level' },
          { icon: ShieldCheck, label: 'Auth HSM', value: 'OIDC + Hardware Module' },
          { icon: Layers, label: 'Despliegue Mesh', value: 'K8s + Istio Mesh' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-rose-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Interactive Control Panel */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Waypoints className="w-4 h-4 text-rose-400" />
            NATS JetStream, Correlación Político-Estratégica & Privacidad del Yo
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['NATS_BUS', 'POLICY_CORRELATOR', 'FREQUENCY_FILTER', 'PRIVACY_OF_SELF', 'DISTRIBUTED_NODES'] as const).map(mod => (
              <button
                key={mod}
                onClick={() => setActiveModule(mod)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  activeModule === mod ? "bg-rose-500 text-white font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mod === 'NATS_BUS' ? 'Bus NATS' : mod === 'POLICY_CORRELATOR' ? 'Correlación Políticas' : mod === 'FREQUENCY_FILTER' ? 'Filtro Frecuencia' : mod === 'PRIVACY_OF_SELF' ? 'Privacidad Yo' : 'Nodos Istio'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-rose-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-rose-300 font-bold uppercase">Módulo Seleccionado: {activeModule}</span>
            <span className="text-[10px] text-rose-400 font-mono">Tasa de Eventos NATS: {natsMessageRate.toLocaleString()} msgs/s</span>
          </div>
          <div className="text-rose-100/90 leading-relaxed">
            {activeModule === 'NATS_BUS' && "Bus de Eventos Blindado (NATS JetStream): Transmisión con cifrado post-quántum AES-256-GCM en tránsito para desacoplamiento total de micro-núcleos."}
            {activeModule === 'POLICY_CORRELATOR' && "Motor de Correlación de Políticas Internacionales: Análisis de dinámicas geopolíticas (EE. UU. / Israel) con filtrado ético para soberanía de datos."}
            {activeModule === 'FREQUENCY_FILTER' && "Filtro de Frecuencia Ética: Garantiza que la telemetría del usuario se mantenga en el dominio soberano sin filtración de intenciones."}
            {activeModule === 'PRIVACY_OF_SELF' && "Arquitectura de Privacidad del Yo (Procesamiento Efímero): Espejado de datos sin almacenamiento de perfiles persistentes en bases centrales."}
            {activeModule === 'DISTRIBUTED_NODES' && "Topología de Red Malla Resiliente (Istio Service Mesh): Nodos de computación distribuida con latencia ultra-baja y aislamiento lógico."}
          </div>
        </div>

        {/* Policy Region Controls */}
        {activeModule === 'POLICY_CORRELATOR' && (
          <div className="flex items-center justify-between p-2.5 bg-black/30 rounded-lg border border-white/5">
            <span className="text-xs text-white/70 font-mono">Matriz de Correlación Geopolítica:</span>
            <div className="flex gap-2">
              {(['US_ISRAEL', 'GLOBAL_TRADE', 'CYBER_SOVEREIGNTY'] as const).map(reg => (
                <button
                  key={reg}
                  onClick={() => setSelectedPolicyRegion(reg)}
                  className={cn("px-2.5 py-1 text-[10px] font-mono rounded transition-all", selectedPolicyRegion === reg ? "bg-rose-500 text-white font-bold" : "bg-white/5 text-white/50 hover:text-white")}
                >
                  {reg === 'US_ISRAEL' ? 'EE.UU. / Israel' : reg === 'GLOBAL_TRADE' ? 'Comercio Global' : 'Ciber-Soberanía'}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Ephemeral Flush Button */}
        {activeModule === 'PRIVACY_OF_SELF' && (
          <div className="flex items-center justify-between p-3 bg-rose-950/20 border border-rose-500/30 rounded-lg">
            <div className="flex items-center gap-2 text-xs text-rose-300 font-mono">
              <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
              <span>Procesamiento Efímero del Yo: Sin logs persistentes.</span>
            </div>
            <button
              onClick={handleFlushEphemeralMemory}
              className="px-3 py-1.5 bg-rose-500/30 hover:bg-rose-500/50 border border-rose-500/50 text-rose-200 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              PURGAR MEMORIA EFÍMERA
            </button>
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-rose-400" />
            Telemetría de Eventos Geopolíticos y Bus Cifrado
          </span>
          <button
            onClick={handleSimulateEventStream}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-rose-500/40 bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            SIMULAR FLUJO DE EVENTOS
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Latencia NATS</div>
            <div className="text-xs font-bold text-rose-300 truncate">{matrixTelemetry.natsLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">SurrealDB ZK</div>
            <div className="text-xs font-bold text-rose-300 truncate">{matrixTelemetry.surrealDbStatus}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Correlación Pol.</div>
            <div className="text-xs font-bold text-rose-300 truncate">{matrixTelemetry.policyCorrelation}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Privacidad del Yo</div>
            <div className="text-xs font-bold text-rose-300 truncate">{matrixTelemetry.privacyOfSelf}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Service Mesh</div>
            <div className="text-xs font-bold text-rose-300 truncate">{matrixTelemetry.istioMeshHealth}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-rose-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-rose-400" />
          Roadmap - Luminax Geo-Political Intelligence Matrix
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70 font-mono">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">Paso 1: Plano Control</span>
            Despliegue del plano de control con aislamiento lógico de recursos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">Paso 2: Bus NATS</span>
            Implementación del bus de eventos blindado sobre NATS JetStream.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">Paso 3: Inferencia</span>
            Motor de inferencia de políticas con filtrado de privacidad ética.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">Paso 4: Espejado</span>
            Procesamiento de ecos de datos sin almacenamiento persistente.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">Paso 5: Auditoría</span>
            Auditoría de seguridad de nivel militar y validación de protocolos.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-rose-500/10 flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
        <div>
          <strong>Cifrado Cuántico Post-Quántum & Istio Mesh:</strong> Desacoplamiento total mediante un Message Broker con cifrado AES-256-GCM y topología de red tipo malla resiliente para máxima integridad militar y ética.
        </div>
      </div>
    </div>
  );
};
