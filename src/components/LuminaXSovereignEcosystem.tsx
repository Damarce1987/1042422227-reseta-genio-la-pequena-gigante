import React, { useState } from 'react';
import { 
  Gem, 
  Globe, 
  TrendingUp, 
  ShieldCheck, 
  Layers, 
  Cpu, 
  Database, 
  Sliders, 
  Zap, 
  Activity, 
  CheckCircle2, 
  Lock, 
  Network, 
  Radio, 
  Scale, 
  Compass, 
  ArrowUpRight, 
  RefreshCw, 
  FileCheck2, 
  PieChart, 
  Pickaxe,
  Share2
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaXSovereignEcosystem = () => {
  const [activeDomain, setActiveDomain] = useState<'CRITICAL_MINERALS' | 'GEO_MINING' | 'ALGO_TRADING' | 'SOVEREIGN_GOVERNANCE'>('CRITICAL_MINERALS');
  const [frequencyFilter, setFrequencyFilter] = useState<number>(88);
  const [isOracleSyncing, setIsOracleSyncing] = useState<boolean>(false);
  const [oracleSyncTimestamp, setOracleSyncTimestamp] = useState<string>('Hace 1s');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleSyncMultiSectorOracle = () => {
    setIsOracleSyncing(true);
    showToast('Sincronizando oráculos multisectoriales en Neo4j + Pinecone Vector DB...');
    setTimeout(() => {
      setIsOracleSyncing(false);
      setOracleSyncTimestamp('En vivo');
      showToast('Sincronización completada: Activos minerales, trading algorítmico y gobernanza en balance óptimo.');
    }, 1200);
  };

  const domainData = {
    CRITICAL_MINERALS: {
      title: 'Oráculos de Clasificación & Minerales Críticos',
      tag: 'ACTIVOS ESTRATÉGICOS GLOBALES',
      items: [
        { name: 'Litio Grado Batería (Li2CO3)', purity: '99.95% Grado Puro', reserveVal: '$42.8M USD', health: 'Óptimo' },
        { name: 'Tierras Raras Pesadas (NdFeB / Dy)', purity: '99.82% Espectro Aislado', reserveVal: '$18.4M USD', health: 'Validado' },
        { name: 'Cobre Catódico Grado A', purity: '99.99% Certificado LME', reserveVal: '$89.1M USD', health: 'Auditoría ZKP' }
      ],
      desc: 'Clasificación oracular mediante espectrometría cuántica y vectorización en Pinecone para indexación de pureza.'
    },
    GEO_MINING: {
      title: 'Motor de Geointeligencia & Minería Sostenible',
      tag: 'GEO-MAPPING & HUELLA HÍDRICA CERO',
      items: [
        { name: 'Yacimiento Andino Salar Sur (Chile)', purity: 'Extracción Directa DLE', reserveVal: '0.00% Impacto Freático', health: 'Sostenible' },
        { name: 'Complejo Minero Katanga (África)', purity: 'Trazabilidad TEE', reserveVal: '100% Sin Trabajo Infantil', health: 'Certificado' },
        { name: 'Hub Geodésico Atacama 4.0', purity: 'Energía 100% Solar', reserveVal: 'Zero Net Carbon', health: 'Auditado' }
      ],
      desc: 'Mapeo geoespacial satelital con verificación de licencias éticas y gobernanza descentralizada.'
    },
    ALGO_TRADING: {
      title: 'Panel de Trading Algorítmico & Señales de Mercado',
      tag: 'MOTOR DE BAJA LATENCIA RUST/GO',
      items: [
        { name: 'Señal SOL/USD High-Frequency', purity: 'Convergencia 98.4%', reserveVal: '+$142,500 24h', health: 'Activo' },
        { name: 'Spread Arbitraje Oro Tokenizado', purity: 'Tasa Rendimiento 14.2% APY', reserveVal: '$12.4M Volumen', health: 'Ejecución' },
        { name: 'Cobertura Dinámica de Commodities', purity: 'Riesgo Delta-Neutral', reserveVal: '0.02% Varianza', health: 'Protegido' }
      ],
      desc: 'Ejecución algorítmica de señales con microservicios en Go y Rust sobre memoria compartida.'
    },
    SOVEREIGN_GOVERNANCE: {
      title: 'Auditoría Financiera & Gobernanza de Datos',
      tag: 'IDENTITY-MIRROR & ZERO-KNOWLEDGE PROOFS',
      items: [
        { name: 'Enclave de Auditoría Hexagonal', purity: 'ISO-20022 / MiCA Compliant', reserveVal: '100% Trazable', health: 'Inmutable' },
        { name: 'DID Soberana Descentralizada', purity: 'Identidad Cero-Rastros', reserveVal: 'Sin Logs de Usuario', health: 'Blindado' },
        { name: 'Reserva Geodésica Transparente', purity: 'Custodia Multi-Sig TEE', reserveVal: '$150.3M Respaldado', health: 'Verificado' }
      ],
      desc: 'Capa central de gobernanza soberana con arquitectura Mirror-Node: cómputo en el borde sin persistencia de perfiles.'
    }
  };

  const current = domainData[activeDomain];

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-amber-950/20 via-black/80 to-black/95 border border-amber-500/30 shadow-[0_20px_60px_rgba(245,158,11,0.2)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-amber-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-amber-700 flex items-center justify-center shadow-lg shrink-0">
            <Gem className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                ECOSISTEMA SOBERANO MULTISECTORIAL
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                NEO4J + PINECONE MESH ACTIVO
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              LuminaX Sovereign Ecosystem
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">NODOS SOBERANOS DISTRIBUIDOS</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-amber-400">Hubs Globales</span>
              <span className="text-xs font-semibold text-emerald-400">LATAM · ÁFRICA · ASIA · ME</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-amber-500/20 text-amber-300 border-amber-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>DID ZK-PROOFS ACTIVA</span>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>MOTOR DE CONCURRENCIA</span>
            <Cpu className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-amber-300 font-mono">Go + Rust Core</div>
          <div className="text-[10px] text-white/40">Microservicios de alta frecuencia.</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>GRAFO + VECTOR DB</span>
            <Database className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-cyan-300 font-mono">Neo4j + Pinecone</div>
          <div className="text-[10px] text-white/40">Análisis semántico de señales.</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>ORÁCULOS SOBERANOS</span>
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400 font-mono">Multisectorial</div>
          <div className="text-[10px] text-white/40">Sync: {oracleSyncTimestamp}</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-1">
          <div className="text-[10px] text-white/50 flex items-center justify-between">
            <span>ARQUITECTURA</span>
            <Network className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="text-2xl font-black text-purple-300 font-mono">Mirror-Node</div>
          <div className="text-[10px] text-white/40">Cómputo en el borde sin trazas.</div>
        </div>
      </div>

      {/* Main Grid: Multi-Sector Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Domain Selector & Live Registry */}
        <div className="lg:col-span-7 p-5 bg-black/40 rounded-2xl border border-white/10 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold text-amber-300 flex items-center gap-2">
              <Share2 className="w-4 h-4 text-amber-400" />
              Sintonizador Multisectorial LuminaX
            </span>
            <span className="text-[10px] text-white/40 font-mono">K8s Sovereign Mesh</span>
          </div>

          {/* Domain Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'CRITICAL_MINERALS', label: '1. Minerales', icon: Gem },
              { id: 'GEO_MINING', label: '2. Geo-Mining', icon: Pickaxe },
              { id: 'ALGO_TRADING', label: '3. Trading Algo', icon: TrendingUp },
              { id: 'SOVEREIGN_GOVERNANCE', label: '4. Gobernanza', icon: ShieldCheck }
            ].map(dom => {
              const Icon = dom.icon;
              return (
                <button
                  key={dom.id}
                  onClick={() => {
                    setActiveDomain(dom.id as any);
                    showToast(`Sintonizando sector: ${dom.label}`);
                  }}
                  className={cn(
                    "p-3 rounded-xl text-center border font-bold text-xs transition-all cursor-pointer flex flex-col items-center gap-1",
                    activeDomain === dom.id 
                      ? "bg-amber-500/20 border-amber-500/60 text-white shadow-md" 
                      : "bg-white/5 border-white/5 text-white/50 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Icon className={cn("w-4 h-4", activeDomain === dom.id ? "text-amber-400" : "text-white/40")} />
                  <span>{dom.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Domain Card */}
          <div className="p-4 bg-white/[0.03] rounded-2xl border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">{current.title}</span>
              <span className="text-[9px] font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                {current.tag}
              </span>
            </div>

            <div className="space-y-2">
              {current.items.map((item, idx) => (
                <div key={idx} className="p-2.5 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{item.name}</div>
                    <div className="text-[10px] text-white/50">{item.purity}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-amber-300 font-mono">{item.reserveVal}</div>
                    <span className="text-[9px] text-emerald-400 font-bold">{item.health}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-white/60 leading-relaxed pt-1">
              {current.desc}
            </p>
          </div>

          {/* Action Trigger */}
          <button
            onClick={handleSyncMultiSectorOracle}
            disabled={isOracleSyncing}
            className="w-full py-3 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-yellow-400 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
          >
            <Zap className={cn("w-4 h-4", isOracleSyncing && "animate-spin text-black")} />
            {isOracleSyncing ? "SINCRONIZANDO NODOS MULTISECTORIALES..." : "SINCRONIZAR ORÁCULOS MULTISECTORIALES EN TIEMPO REAL"}
          </button>
        </div>

        {/* Right: Frequency Filter & Sovereign Governance */}
        <div className="lg:col-span-5 p-5 bg-black/40 rounded-2xl border border-white/10 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-400" />
                Filtro de Frecuencia de Datos Soberano
              </span>
              <span className="text-[10px] text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                CONTROL DEL USUARIO
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Atenuación de Ruido & Filtrado de Señales:</span>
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
                <span>Flujo de Datos Puro</span>
                <span>Máximo Aislamiento Mirror</span>
              </div>
            </div>

            {/* Regional Sovereign Hubs */}
            <div className="space-y-2 pt-2">
              <label className="text-[11px] text-white/60 block">Hubs Estratégicos de Escalado Global:</label>
              <div className="space-y-1.5">
                {[
                  { hub: 'LatAm Strategic Hub (Santiago / Atacama)', role: 'Validación de Minerales Críticos', status: 'Activo (99.9%)' },
                  { hub: 'Africa Mining Gateway (Johannesburgo)', role: 'Trazabilidad Ética GeoMining', status: 'Activo (99.6%)' },
                  { hub: 'Asia Pacific Edge (Tokio / Singapur)', role: 'Trading Algorítmico Ultrarrápido', status: 'Activo (100%)' },
                  { hub: 'Middle East Sovereign Enclave (Dubai)', role: 'Custodia TEE & Gobernanza ZKP', status: 'En Despliegue' }
                ].map((hub, i) => (
                  <div key={i} className="p-2.5 bg-white/5 rounded-xl border border-white/5 text-xs space-y-0.5">
                    <div className="flex justify-between font-bold text-white">
                      <span>{hub.hub}</span>
                      <span className="text-[10px] text-emerald-400 font-mono">{hub.status}</span>
                    </div>
                    <div className="text-[10px] text-white/50">{hub.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Privacy Note */}
          <div className="p-3.5 bg-amber-950/30 border border-amber-500/20 rounded-xl text-[10px] text-amber-200/80 space-y-1">
            <div className="text-amber-300 font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              Arquitectura Mirror-Node & Privacidad:
            </div>
            <p>
              Cada nodo de procesamiento opera de manera autónoma en el borde, garantizando que el usuario mantenga el control total de sus datos e intenciones sin persistencia centralizada.
            </p>
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-amber-950/90 border border-amber-500/40 rounded-xl text-amber-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
