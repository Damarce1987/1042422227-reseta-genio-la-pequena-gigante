import React, { useState } from 'react';
import {
  Shield,
  Activity,
  Key,
  EyeOff,
  Sliders,
  ShieldAlert,
  Zap,
  Server,
  Terminal,
  Cpu,
  CheckCircle2,
  Lock,
  Unlock,
  Radio,
  ExternalLink,
  ChevronRight,
  Layers,
  Sparkles
} from 'lucide-react';
import { cn } from '../lib/utils';
import { FaultGeometryMap } from './geo-shield/FaultGeometryMap';
import { GeniusRecipeShamirVault } from './geo-shield/GeniusRecipeShamirVault';
import { EphemeralMirrorPrivacy } from './geo-shield/EphemeralMirrorPrivacy';
import { ActiveFrequencyFilter } from './geo-shield/ActiveFrequencyFilter';
import {
  FrequencyFilterState,
  getInitialFilterState,
  SeismicAnomaly,
  getSeismicFaultAnomalies
} from '../services/geoShieldService';

export const LaPequenaGigante: React.FC = () => {
  // Master Active Sub-Tab
  const [activeTab, setActiveTab] = useState<
    'ANOMALIAS_PREDAMICAS' | 'BOVEDA_RECETA' | 'PRIVACIDAD_DEL_YO' | 'FILTRO_FRECUENCIA' | 'ENCLAVE_NITRO'
  >('ANOMALIAS_PREDAMICAS');

  // Global Kill Switch (Air-gap isolation)
  const [isAirGapKillSwitchActive, setIsAirGapKillSwitchActive] = useState<boolean>(false);

  // Dynamic filter state shared across components
  const [filterState, setFilterState] = useState<FrequencyFilterState>(getInitialFilterState);
  const [selectedAnomaly, setSelectedAnomaly] = useState<SeismicAnomaly>(getSeismicFaultAnomalies()[0]);

  return (
    <div className="space-y-6 font-mono text-white">
      {/* Master Top Header Banner */}
      <div className="p-5 md:p-6 rounded-3xl border border-white/10 bg-slate-950/90 backdrop-blur-xl shadow-2xl relative overflow-hidden">
        {/* Glow ambient background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded bg-amber-500 text-black font-extrabold text-[10px] tracking-wider uppercase flex items-center gap-1 shadow-sm">
                <Shield className="w-3.5 h-3.5" />
                LUMINAX GEO-SHIELD
              </span>
              <span className="text-[10px] text-teal-300 font-bold px-2 py-0.5 rounded bg-teal-500/20 border border-teal-500/30">
                AWS NITRO ENCLAVES • EKS
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                TELEMETRÍA SÍSMICA EN TIEMPO REAL
              </span>
            </div>

            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
              <span>Pequeña Gigante Geo-Shield</span>
            </h2>

            <p className="text-xs md:text-sm text-white/70 max-w-4xl leading-relaxed">
              Salvaguarda criptográfica y análisis predictivo sismológico con protección de propiedad intelectual bajo el estándar de privacidad ética Luminax.
            </p>
          </div>

          {/* Master Sovereign Kill Switch */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              onClick={() => setIsAirGapKillSwitchActive(!isAirGapKillSwitchActive)}
              className={cn(
                "flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl font-extrabold text-xs transition-all border shadow-lg cursor-pointer",
                isAirGapKillSwitchActive
                  ? "bg-red-500/30 border-red-500 text-red-300 shadow-red-500/20 animate-pulse"
                  : "bg-emerald-500/20 border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/30"
              )}
            >
              <ShieldAlert className="w-4 h-4" />
              <span>
                {isAirGapKillSwitchActive ? "KILL-SWITCH ACTIVO: AIR-GAP TOTAL" : "SISTEMA SEGURO: ENLACE NORMAL"}
              </span>
            </button>
          </div>
        </div>

        {/* Global Telemetry Metrics Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-4 border-t border-white/10">
          <div className="p-3 bg-black/50 rounded-xl border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Frecuencia Regulada</div>
            <div className="text-base font-bold text-amber-300 font-mono mt-0.5">
              {filterState.currentHertz.toFixed(1)} Hz
            </div>
            <div className="text-[9px] text-white/50">{filterState.frequencyBand.replace(/_/g, ' ')}</div>
          </div>

          <div className="p-3 bg-black/50 rounded-xl border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Bóveda La Receta (Shamir)</div>
            <div className="text-base font-bold text-emerald-400 font-mono mt-0.5 flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>Quórum 3/5 OK</span>
            </div>
            <div className="text-[9px] text-emerald-300">5 Enclaves Globales Activos</div>
          </div>

          <div className="p-3 bg-black/50 rounded-xl border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Privacidad del Yo</div>
            <div className="text-base font-bold text-blue-300 font-mono mt-0.5 flex items-center gap-1.5">
              <EyeOff className="w-4 h-4 text-blue-400" />
              <span>Zero-Trace</span>
            </div>
            <div className="text-[9px] text-blue-300">0 bytes en base de datos</div>
          </div>

          <div className="p-3 bg-black/50 rounded-xl border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Yacimiento Activo</div>
            <div className="text-base font-bold text-white truncate font-mono mt-0.5">
              {selectedAnomaly.faultName.split(' ')[0]} {selectedAnomaly.faultName.split(' ')[1]}
            </div>
            <div className="text-[9px] text-amber-400 font-mono">M {selectedAnomaly.magnitude} • {selectedAnomaly.depthKm} km</div>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-amber-500/30">
        {[
          {
            key: 'ANOMALIAS_PREDAMICAS',
            label: '1. Anomalías Predámicas',
            subtitle: 'Deck.gl & TimescaleDB',
            icon: Activity
          },
          {
            key: 'BOVEDA_RECETA',
            label: '2. Bóveda La Receta Genio',
            subtitle: 'Shamir Secret Sharing (k=3/5)',
            icon: Key
          },
          {
            key: 'PRIVACIDAD_DEL_YO',
            label: '3. Privacidad del Yo (Mirror)',
            subtitle: 'Procesamiento Efímero Zero-Trace',
            icon: EyeOff
          },
          {
            key: 'FILTRO_FRECUENCIA',
            label: '4. Filtro de Frecuencia',
            subtitle: 'Regulador Soberano Hertz',
            icon: Sliders
          },
          {
            key: 'ENCLAVE_NITRO',
            label: '5. Enclaves AWS Nitro EKS',
            subtitle: 'Topología & mTLS vsock',
            icon: Cpu
          }
        ].map((tab) => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={cn(
                "px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2.5 border shrink-0",
                isSelected
                  ? "bg-amber-500 text-black border-amber-400 font-extrabold shadow-lg shadow-amber-500/20"
                  : "bg-slate-950/70 text-white/70 hover:text-white border-white/10 hover:border-white/20"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <div className="text-left">
                <div>{tab.label}</div>
                <div className={cn("text-[9px] font-normal", isSelected ? "text-black/80 font-bold" : "text-white/40")}>
                  {tab.subtitle}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Dynamic Tab Views */}
      <div className="transition-all">
        {/* TAB 1: Monitoreo de Anomalías Predámicas */}
        {activeTab === 'ANOMALIAS_PREDAMICAS' && (
          <FaultGeometryMap
            frequencyHz={filterState.currentHertz}
            onSelectAnomaly={(anomaly) => setSelectedAnomaly(anomaly)}
          />
        )}

        {/* TAB 2: Bóveda de la Receta Genio */}
        {activeTab === 'BOVEDA_RECETA' && (
          <GeniusRecipeShamirVault />
        )}

        {/* TAB 3: Privacidad del Yo (Acting as a Mirror) */}
        {activeTab === 'PRIVACIDAD_DEL_YO' && (
          <EphemeralMirrorPrivacy />
        )}

        {/* TAB 4: Filtro de Frecuencia Activo */}
        {activeTab === 'FILTRO_FRECUENCIA' && (
          <ActiveFrequencyFilter
            onFilterChange={(newFilter) => setFilterState(newFilter)}
          />
        )}

        {/* TAB 5: Arquitectura AWS Nitro Enclaves & Kubernetes */}
        {activeTab === 'ENCLAVE_NITRO' && (
          <div className="p-6 bg-slate-950/90 rounded-3xl border border-white/10 space-y-6">
            <div className="space-y-1">
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-extrabold uppercase">
                AISLAMIENTO DE HARDWARE ABSOLUTO
              </span>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-amber-400" />
                Topología de Despliegue en AWS Nitro Enclaves con Kubernetes (EKS)
              </h3>
              <p className="text-xs text-white/60 max-w-3xl">
                El motor algorítmico ('La Receta') reside en enclaves de hardware confidencial desacoplados de la red pública, comunicándose exclusivamente vía sockets virtuales (VSOCK CID 3).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-black/60 rounded-2xl border border-white/5 space-y-2">
                <div className="text-xs font-bold text-teal-300 flex items-center gap-2">
                  <Server className="w-4 h-4" />
                  <span>Kubernetes EKS Worker Pod</span>
                </div>
                <div className="text-[11px] text-white/70 space-y-1 font-mono">
                  <div>OS: Amazon Linux 2023 (Nitro-enabled)</div>
                  <div>Inference API: FastAPI + Rust microservice</div>
                  <div>Network: VPC CNI Cifrada WireGuard</div>
                  <div>Attestation Role: IAM Role with KMS Decrypt</div>
                </div>
              </div>

              <div className="p-4 bg-black/60 rounded-2xl border border-amber-500/30 space-y-2">
                <div className="text-xs font-bold text-amber-400 flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  <span>AWS Nitro Enclave (Isolated)</span>
                </div>
                <div className="text-[11px] text-white/70 space-y-1 font-mono">
                  <div>CPU: 4 vCPUs dedicadas (No SMT)</div>
                  <div>Memoria: 16 GB ECC bloqueada</div>
                  <div>Almacenamiento: 0 GB (Solo RAM volátil)</div>
                  <div>Canal: vsock://cid:3:5000 (Sin IP/Ethernet)</div>
                </div>
              </div>

              <div className="p-4 bg-black/60 rounded-2xl border border-white/5 space-y-2">
                <div className="text-xs font-bold text-blue-300 flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span>Medición Criptográfica PCR</span>
                </div>
                <div className="text-[11px] text-white/70 space-y-1 font-mono">
                  <div>PCR0: Medición imagen enclave EIF</div>
                  <div>PCR1: Medición kernel y RAM disk</div>
                  <div>PCR2: Medición aplicación 'La Receta'</div>
                  <div>Firma: AWS Nitro Attestation PKI</div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-900 rounded-2xl border border-white/10 text-xs text-white/80 space-y-2">
              <div className="font-bold text-amber-300">Flujo de Ejecución Homomórfico:</div>
              <ol className="list-decimal list-inside space-y-1 text-white/60 text-[11px] leading-relaxed">
                <li>El pod EKS recibe la telemetría sismológica cifrada desde TimescaleDB.</li>
                <li>Los datos cifrados se envían mediante canal VSOCK al interior del Nitro Enclave sin pasar por red externa.</li>
                <li>Dentro del enclave, el quórum de Shamir ($k \ge 3$) reconstituye en RAM efímera los coeficientes de 'La Receta'.</li>
                <li>Se computa la probabilidad de ruptura predámica y se devuelve únicamente la reflexión vectorial analítica al usuario.</li>
                <li>La memoria RAM del enclave se sobreescribe inmediatamente, cumpliendo el principio de Privacidad del Yo.</li>
              </ol>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
