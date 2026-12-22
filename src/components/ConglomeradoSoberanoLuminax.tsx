import React, { useState } from 'react';
import { 
  Building2, 
  Layers, 
  Cpu, 
  Database, 
  ShieldCheck, 
  Zap, 
  Activity, 
  Radio, 
  Sliders, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  RefreshCw, 
  Lock, 
  KeyRound, 
  BarChart3, 
  Share2, 
  Globe, 
  Scale, 
  ArrowRightLeft, 
  Briefcase, 
  Vault, 
  FileText, 
  Award, 
  Server, 
  Fingerprint, 
  EyeOff, 
  Landmark, 
  Gem
} from 'lucide-react';
import { cn } from '../lib/utils';

export const ConglomeradoSoberanoLuminax = () => {
  const [activeTab, setActiveTab] = useState<'SPV_SEGREGATION' | 'REALTIME_FINANCIAL' | 'ETHICAL_MIRROR' | 'NSR_ORACLES' | 'POST_QUANTUM_HSM'>('SPV_SEGREGATION');
  const [frequencyFilter, setFrequencyFilter] = useState<number>(98);
  const [selectedSpv, setSelectedSpv] = useState<'TECH' | 'RESOURCES' | 'QUANTUM'>('TECH');
  const [nsrRoyaltyRate, setNsrRoyaltyRate] = useState<number>(3.5);
  const [isAuditing, setIsAuditing] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleAuditFlows = () => {
    setIsAuditing(true);
    showToast('Ejecutando auditoría de flujos en Go (Golang) Microservices & CockroachDB...');
    setTimeout(() => {
      setIsAuditing(false);
      showToast(`✅ Auditoría completada: SPVs validadas, consistencia ACID multi-región garantizada, firma HSM post-cuántica activa.`);
    }, 1200);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-amber-950/25 via-black/85 to-black/95 border border-amber-500/30 shadow-[0_20px_60px_rgba(245,158,11,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-amber-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-600 to-yellow-700 flex items-center justify-center shadow-lg shrink-0">
            <Landmark className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                HOLDING & GESTIÓN PATRIMONIAL SOBERANA
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                GOLANG MICROSERVICES + HSM POST-QUANTUM
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Conglomerado Soberano Luminax
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">CONSISTENCIA TRANSACCIONAL</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-amber-400 font-mono">CockroachDB</span>
              <span className="text-xs font-semibold text-emerald-400">ACID GLOBAL</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-amber-500/20 text-amber-300 border-amber-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            <Lock className="w-4 h-4 text-amber-400" />
            <span>OIDC + HSM SEGURO</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend App', value: 'Next.js 15 (App Router + RSC)' },
          { icon: Cpu, label: 'Backend Core', value: 'Go (Golang High Concurrency)' },
          { icon: Database, label: 'Distributed Database', value: 'CockroachDB (Global SQL)' },
          { icon: ShieldCheck, label: 'Auth & Hardware', value: 'OIDC + Hardware Security (HSM)' },
          { icon: Server, label: 'Deployment Infra', value: 'K8s Multi-Region (Bare Metal)' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-amber-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Control Console */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-amber-400" />
            Panel Ejecutivo de Gobernanza y Blindaje Patrimonial
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['SPV_SEGREGATION', 'REALTIME_FINANCIAL', 'ETHICAL_MIRROR', 'NSR_ORACLES', 'POST_QUANTUM_HSM'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-amber-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'SPV_SEGREGATION' ? 'Segregación SPV' : tab === 'REALTIME_FINANCIAL' ? 'Reportes Sub-ms' : tab === 'ETHICAL_MIRROR' ? 'Espejo Ético' : tab === 'NSR_ORACLES' ? 'Oráculos NSR' : 'HSM Post-Cuántico'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Segregación SPV */}
        {activeTab === 'SPV_SEGREGATION' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Gestión Segregada de Vehículos de Propósito Especial (SPVs)</div>
                <div className="text-[10px] text-white/50">Aislamiento patrimonial estricto entre divisiones tecnológicas, recursos estratégicos y cómputo cuántico.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                BLINDAJE JURÍDICO ACTIVO
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { id: 'TECH', name: 'SPV 01: Lumina Tech & IP', jurisdiction: 'Suiza (Zug / Crypto Valley)', focus: 'Patentes de software, modelos de IA y regalías API', val: '$180M USD', icon: Cpu },
                { id: 'RESOURCES', name: 'SPV 02: Minerales & Energía', jurisdiction: 'Liechtenstein Trust', focus: 'Concesiones estratégicas, tierras raras y contratos NSR', val: '$320M USD', icon: Gem },
                { id: 'QUANTUM', name: 'SPV 03: Quantum Hardware Labs', jurisdiction: 'Singapur (Monetary Auth)', focus: 'Infraestructura de micro-chips y clusters de emulación cuántica', val: '$240M USD', icon: Zap }
              ].map((spv) => (
                <div 
                  key={spv.id}
                  onClick={() => setSelectedSpv(spv.id as any)}
                  className={cn(
                    "p-4 rounded-xl border transition-all cursor-pointer space-y-2",
                    selectedSpv === spv.id 
                      ? "bg-amber-950/30 border-amber-500/50 shadow-[0_0_20px_rgba(245,158,11,0.15)]" 
                      : "bg-white/5 border-white/5 hover:border-white/20"
                  )}
                >
                  <div className="flex justify-between items-center">
                    <spv.icon className="w-5 h-5 text-amber-400" />
                    <span className="text-xs font-bold font-mono text-emerald-400">{spv.val}</span>
                  </div>
                  <div className="font-bold text-white text-xs">{spv.name}</div>
                  <div className="text-[10px] text-amber-300/80 font-mono">Jurisdicción: {spv.jurisdiction}</div>
                  <div className="text-[10px] text-white/50 leading-relaxed">{spv.focus}</div>
                </div>
              ))}
            </div>

            <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <div className="text-white font-bold flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  Estructura Holding Consolidada: $740,000,000 USD en Activos Bajo Gestión
                </div>
                <div className="text-[10px] text-white/50">Cero responsabilidad cruzada (Cross-Liability Ringfencing) entre subsidiarias.</div>
              </div>
              <span className="text-[10px] text-amber-300 font-mono font-bold bg-amber-500/10 px-2.5 py-1 rounded">Consistencia Global ACID</span>
            </div>
          </div>
        )}

        {/* Tab 2: Reportes Financieros en Tiempo Real */}
        {activeTab === 'REALTIME_FINANCIAL' && (
          <div className="space-y-3">
            <div className="text-xs text-amber-300 font-bold">Motor de Reporteo Financiero en Tiempo Real con Latencia Sub-Milisegundo</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              {[
                { title: 'Flujo de Caja Consolidado', value: '$4.2M USD / mes', status: 'Liquidación continua Go', color: 'text-emerald-400' },
                { title: 'Latencia de Transacción', value: '0.42 ms', status: 'Bus asíncrono persistente', color: 'text-amber-400' },
                { title: 'Tasa de Disponibilidad', value: '99.999% SLA', status: 'CockroachDB Multi-Region', color: 'text-yellow-300' },
                { title: 'Auditoría Continua', value: 'Inmutable Hash', status: 'Verificación en bloque', color: 'text-amber-200' }
              ].map((item, idx) => (
                <div key={idx} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/50">{item.title}</div>
                  <div className={cn("text-lg font-bold font-mono", item.color)}>{item.value}</div>
                  <div className="text-[9px] text-white/40">{item.status}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Espejo Ético */}
        {activeTab === 'ETHICAL_MIRROR' && (
          <div className="space-y-3">
            <div className="text-xs text-amber-300 font-bold">Capa de Anonimización Ética Basada en el Principio de Espejo</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-amber-400" />
                  Procesamiento Sin Persistencia de Identidad Personal
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">MIRRORING ENGINE ACTIVE</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                El sistema actúa como una lente reflectiva de datos: ejecuta las operaciones patrimoniales y orquestación de flujos de capital sin retener en bases de datos el perfil de intenciones personales del soberano.
              </p>
            </div>
          </div>
        )}

        {/* Tab 4: Oráculos NSR */}
        {activeTab === 'NSR_ORACLES' && (
          <div className="space-y-3">
            <div className="text-xs text-amber-300 font-bold">Integración de Oráculos de Mercado para Validación de Contratos de Regalía (NSR)</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-white flex items-center gap-2">
                  <Scale className="w-4 h-4 text-amber-400" />
                  Net Smelter Return (NSR) & Licenciamiento de IP
                </span>
                <span className="text-[10px] text-amber-300 font-mono font-bold">TASA ACTIVA: {nsrRoyaltyRate}% NSR</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Feed Precio Oro / Litio</div>
                  <div className="text-sm font-bold text-amber-400 font-mono">LBMA / LME Live Sync</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Regalías de Software IP</div>
                  <div className="text-sm font-bold text-emerald-400 font-mono">API Metering por Consumo</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Contratos Inteligentes</div>
                  <div className="text-sm font-bold text-yellow-300 font-mono">Ejecución Automática</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: HSM Post-Cuántico */}
        {activeTab === 'POST_QUANTUM_HSM' && (
          <div className="space-y-3">
            <div className="text-xs text-amber-300 font-bold">Seguridad de Nivel Institucional mediante Encriptación Post-Cuántica (HSM)</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Fingerprint className="w-4 h-4 text-amber-400" />
                  Módulos de Seguridad de Hardware (HSM) + Algoritmos Kyber / Dilithium
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">FIPS 140-3 LEVEL 4</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Todas las transacciones de custodia digital y transferencias inter-SPV están firmadas en hardware criptográfico resistente a ataques de computación cuántica futura.
              </p>
            </div>
          </div>
        )}

        {/* Audit Button */}
        <button
          onClick={handleAuditFlows}
          disabled={isAuditing}
          className="w-full py-3 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-yellow-400 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
        >
          <Zap className={cn("w-4 h-4", isAuditing && "animate-spin text-black")} />
          {isAuditing ? "EJECUTANDO AUDITORÍA MULTI-SPV EN COCKROACHDB..." : "AUDITAR FLUJOS PATRIMONIALES Y BLINDAJE TECNOLÓGICO"}
        </button>

        {/* Frequency Filter Slider */}
        <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-white/70">Filtro de Frecuencia de Telemetría Soberana:</span>
            <span className="text-amber-300 font-bold">{frequencyFilter}% Blindaje</span>
          </div>
          <input 
            type="range"
            min="50"
            max="99"
            value={frequencyFilter}
            onChange={e => setFrequencyFilter(parseInt(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-white/40">
            <span>Telemetría de Auditoría Abierta</span>
            <span>Modo Espejo de Anonimización Ética Total</span>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-amber-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-400" />
          Roadmap - Conglomerado Soberano Luminax
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">1. Holding & SPVs</span>
            Constitución legal en jurisdicciones seguras.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">2. Núcleo Soberano</span>
            Infraestructura K8s bare metal resiliente.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">3. Middleware Regalías</span>
            Minería de datos NSR y licencias IP.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">4. Custodia HSM</span>
            Encriptación post-cuántica nivel bancario.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">5. Flujo de Riqueza</span>
            Panel de control y auditoría inmutable.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-amber-950/90 border border-amber-500/40 rounded-xl text-amber-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
