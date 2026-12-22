import React, { useState } from 'react';
import { 
  Globe, 
  Scale, 
  ShieldCheck, 
  Building2, 
  AlertTriangle, 
  Cpu, 
  Database, 
  Sliders, 
  Zap, 
  Activity, 
  Eye, 
  CheckCircle2, 
  Layers, 
  Lock, 
  Network, 
  Radio, 
  Compass, 
  ArrowUpRight,
  RefreshCw,
  FileCheck2,
  Bell
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaGlobalComplianceExpansionEngine = () => {
  const [activeRegion, setActiveRegion] = useState<'LATAM' | 'EU_MICA' | 'ASIA_PACIFIC' | 'AFRICA_FRIENDLY'>('LATAM');
  const [privacyFilterLevel, setPrivacyFilterLevel] = useState<number>(90);
  const [isOracleSyncing, setIsOracleSyncing] = useState<boolean>(false);
  const [oracleSyncTimestamp, setOracleSyncTimestamp] = useState<string>('Hace 2s');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleSyncOracle = () => {
    setIsOracleSyncing(true);
    showToast('Consultando Neo4j Regulatory Graph y actualizando alertas legales en tiempo real...');
    setTimeout(() => {
      setIsOracleSyncing(false);
      setOracleSyncTimestamp('En vivo');
      showToast('Cumplimiento regulatorio global 100% sincronizado con MiCA, SEC y Ley Fintech.');
    }, 1200);
  };

  const regulatoryRegions = {
    LATAM: {
      title: 'Latinoamérica (Fase de Expansión Piloto)',
      framework: 'Ley Fintech & Sandbox Regulatorios (Chile, Brasil, México)',
      complianceScore: '99.4%',
      activeNodes: 84,
      status: 'EXPANSIÓN ACTIVA',
      alert: 'Ninguna restricción crítica detectada en el flujo de pagos soberanos.',
      color: 'border-amber-500/40 text-amber-300'
    },
    EU_MICA: {
      title: 'Unión Europea (Normativa MiCA)',
      framework: 'Markets in Crypto-Assets (MiCA) & GDPR Tier-1',
      complianceScore: '100.0%',
      activeNodes: 112,
      status: 'CERTIFICACIÓN PLENA',
      alert: 'Requerimiento de trazabilidad ZKP en transferencias interbancarias cumplido.',
      color: 'border-cyan-500/40 text-cyan-300'
    },
    ASIA_PACIFIC: {
      title: 'Asia-Pacífico & Hubs Amigables',
      framework: 'VASP Hong Kong / Singapur MAS Standards',
      complianceScore: '98.8%',
      activeNodes: 68,
      status: 'ESCALAMIENTO',
      alert: 'Enrutamiento optimizado mediante nodos de baja latencia en Tokio y Singapur.',
      color: 'border-emerald-500/40 text-emerald-300'
    },
    AFRICA_FRIENDLY: {
      title: 'África Emergente & Soberanía',
      framework: 'Corredores P2P Regulados & Mobile Money Integration',
      complianceScore: '97.5%',
      activeNodes: 36,
      status: 'FASE PREPARATORIA',
      alert: 'Mapeo de jurisdicciones favorables completado en Neo4j Graph DB.',
      color: 'border-purple-500/40 text-purple-300'
    }
  };

  const currentReg = regulatoryRegions[activeRegion];

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-blue-950/25 via-black/75 to-black/95 border border-blue-500/30 shadow-[0_20px_60px_rgba(59,130,246,0.2)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-blue-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-600 to-cyan-500 flex items-center justify-center shadow-lg shrink-0">
            <Globe className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-300 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/30">
                EXPANSIÓN GLOBAL & CUMPLIMIENTO REGULATORIO
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                NEO4J LEGAL GRAPH ACTIVO
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Lumina Global Compliance & Expansion Engine
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">NODOS ESTRATÉGICOS GLOBALES</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-cyan-400">300 Nodos</span>
              <span className="text-xs font-semibold text-emerald-400">100% REGULADOS</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-blue-500/20 text-blue-300 border-blue-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            <span>PRIVACIDAD DEL YO (E2EE)</span>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>MOTOR DE REGLAS</span>
            <Scale className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div className="text-2xl font-black text-blue-300 font-mono">Geolocalizado</div>
          <div className="text-[10px] text-white/40">Decisiones automáticas por país.</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>BASE DE GRAFOS</span>
            <Database className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="text-2xl font-black text-purple-300 font-mono">Neo4j + Postgres</div>
          <div className="text-[10px] text-white/40">Mapeo ontológico de leyes globales.</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>ORACLE DE CUMPLIMIENTO</span>
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400 font-mono">Tiempo Real</div>
          <div className="text-[10px] text-white/40">Sincronización: {oracleSyncTimestamp}</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>PRIVACIDAD ÉTICA</span>
            <Lock className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-cyan-300 font-mono">Pre-Sync Filter</div>
          <div className="text-[10px] text-white/40">Filtrado local bajo control usuario.</div>
        </div>
      </div>

      {/* Main Grid: Regional Expansion & Compliance Oracles */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Jurisdiction Matrix & Live Oracle Control */}
        <div className="lg:col-span-7 p-5 bg-black/40 rounded-2xl border border-white/10 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold text-blue-300 flex items-center gap-2">
              <Scale className="w-4 h-4 text-blue-400" />
              Matriz de Jurisdicciones & Expansión Regional
            </span>
            <span className="text-[10px] text-white/40 font-mono">NestJS Microservices</span>
          </div>

          {/* Region Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'LATAM', label: '1. LatAm', nodes: '84 Nodos' },
              { id: 'EU_MICA', label: '2. UE MiCA', nodes: '112 Nodos' },
              { id: 'ASIA_PACIFIC', label: '3. Asia-Pacífico', nodes: '68 Nodos' },
              { id: 'AFRICA_FRIENDLY', label: '4. África', nodes: '36 Nodos' }
            ].map(reg => (
              <button
                key={reg.id}
                onClick={() => {
                  setActiveRegion(reg.id as any);
                  showToast(`Cambiando foco regulatorio a: ${reg.label}`);
                }}
                className={cn(
                  "p-3 rounded-xl text-center border font-bold text-xs transition-all cursor-pointer",
                  activeRegion === reg.id 
                    ? "bg-blue-500/20 border-blue-500/60 text-white shadow-md" 
                    : "bg-white/5 border-white/5 text-white/50 hover:bg-white/10 hover:text-white"
                )}
              >
                <div>{reg.label}</div>
                <div className="text-[9px] text-white/40 font-mono mt-0.5">{reg.nodes}</div>
              </button>
            ))}
          </div>

          {/* Active Jurisdiction Status Card */}
          <div className="p-4 bg-white/[0.03] rounded-2xl border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">{currentReg.title}</span>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Score: {currentReg.complianceScore}
              </span>
            </div>

            <div className="text-[11px] text-white/70">
              Marco Normativo Base: <strong className="text-blue-300">{currentReg.framework}</strong>
            </div>

            <div className="p-3 bg-blue-950/40 rounded-xl border border-blue-500/30 text-xs text-blue-200 flex items-start gap-2">
              <Bell className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span>{currentReg.alert}</span>
            </div>
          </div>

          {/* Action Trigger */}
          <button
            onClick={handleSyncOracle}
            disabled={isOracleSyncing}
            className="w-full py-3 bg-gradient-to-r from-blue-500 via-indigo-600 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
          >
            <Zap className={cn("w-4 h-4", isOracleSyncing && "animate-spin text-amber-300")} />
            {isOracleSyncing ? "SINCRONIZANDO CON NEO4J GRAPH ORACLE..." : "CONSULTAR ORACLE DE CUMPLIMIENTO EN TIEMPO REAL"}
          </button>
        </div>

        {/* Right: Ethical Privacy Filter & 300 Global Nodes */}
        <div className="lg:col-span-5 p-5 bg-black/40 rounded-2xl border border-white/10 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-cyan-400" />
                Modo Privacidad Ética (Pre-Sync)
              </span>
              <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                CONTROL DEL USUARIO
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Nivel de Filtrado Previo a Sincronización:</span>
                <span className="text-blue-300 font-bold">{privacyFilterLevel}% Blindaje</span>
              </div>
              <input 
                type="range"
                min="50"
                max="99"
                value={privacyFilterLevel}
                onChange={e => setPrivacyFilterLevel(parseInt(e.target.value))}
                className="w-full accent-blue-400 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-white/40">
                <span>Modo Transparente (AML Directo)</span>
                <span>Máxima Anonimización (ZKP)</span>
              </div>
            </div>

            {/* Early Warning Feed */}
            <div className="space-y-2 pt-2">
              <label className="text-[11px] text-white/60 block">Alertas Tempranas de Cambios Legislativos:</label>
              <div className="space-y-1.5">
                {[
                  { country: 'Chile / CMF', update: 'Aprobación de norma de emisión de tokens de activos reales.', impact: 'Favorable (+100% Uptime)' },
                  { country: 'Brasil / BCB', update: 'Integración de DREX en rieles de liquidación instantánea.', impact: 'Conforme' },
                  { country: 'Singapur / MAS', update: 'Actualización en guías de custodia para enclaves TEE.', impact: 'Validado en Neo4j' }
                ].map((item, i) => (
                  <div key={i} className="p-2.5 bg-white/5 rounded-xl border border-white/5 text-xs space-y-0.5">
                    <div className="flex justify-between font-bold text-white">
                      <span>{item.country}</span>
                      <span className="text-[10px] text-emerald-400">{item.impact}</span>
                    </div>
                    <div className="text-[10px] text-white/50">{item.update}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Privacy Note */}
          <div className="p-3.5 bg-blue-950/30 border border-blue-500/20 rounded-xl text-[10px] text-blue-200/80 space-y-1">
            <div className="text-blue-300 font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              Principio de 'Privacidad del Yo':
            </div>
            <p>
              El motor de trading está 100% desacoplado de las reglas de cumplimiento. Los datos de usuario se anonimizan localmente antes de consultar los oráculos.
            </p>
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-blue-950/90 border border-blue-500/40 rounded-xl text-blue-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
