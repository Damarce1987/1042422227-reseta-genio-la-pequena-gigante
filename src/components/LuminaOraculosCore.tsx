import React, { useState } from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Database, 
  Zap, 
  RefreshCw, 
  Activity, 
  Lock, 
  LineChart, 
  Layers, 
  Globe, 
  Coins, 
  Cpu, 
  TrendingUp, 
  Server, 
  EyeOff
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaOraculosCore = () => {
  const [ephemeralAuthActive, setEphemeralAuthActive] = useState(true);
  const [selectedAssetCategory, setSelectedAssetCategory] = useState<'TECH_INDEX' | 'LUMINA_INVENTORY' | 'GOOGLE_FINANCE_FEED' | 'ECHO_PROJECTIONS'>('TECH_INDEX');
  const [oracleSyncStatus, setOracleSyncStatus] = useState<'VERCEL_EDGE_OK' | 'SUPABASE_ECHO_SYNC' | 'REDIS_CACHE_HIT'>('VERCEL_EDGE_OK');

  const [oracleTelemetry, setOracleTelemetry] = useState({
    googleFinanceFeed: 'NASDAQ Tech: +1.42% (Sincronizado en tiempo real)',
    inventoryValuation: '$12.4M USD (Inventario Luminaofsol Activo)',
    redisLatencyMs: '1.2 ms (Redis Cache Edge)',
    supabaseEchoState: 'Persistencia Efímera de Estados OK',
    auth0Session: 'Sesión Efímera Anónima Activa'
  });

  const handleSimulateOracleScan = () => {
    setOracleTelemetry({
      googleFinanceFeed: `NASDAQ Tech: ${(Math.random() > 0.4 ? '+' : '-')}${(1 + Math.random() * 1.5).toFixed(2)}% (Google Finance API)`,
      inventoryValuation: `$${(12.1 + Math.random() * 0.8).toFixed(2)}M USD (Valoración en tiempo real)`,
      redisLatencyMs: `${(0.8 + Math.random() * 0.9).toFixed(1)} ms (Vercel Edge Redis)`,
      supabaseEchoState: 'Espejo de Datos: Anónimo & Sin Perfiles',
      auth0Session: 'Auth0 Zero-Behavioral Footprint'
    });
  };

  return (
    <div className="p-6 rounded-3xl border border-cyan-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-blue-600 flex items-center justify-center shadow-lg shrink-0">
            <Sparkles className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              LuminaOraculos Core
            </h3>
            <p className="text-xs text-cyan-400 font-mono">MOTOR DE INTELIGENCIA FINANCIERA & MONITOREO DE ACTIVOS PARA ECOSISTEMAS LUMINA</p>
          </div>
        </div>

        <button
          onClick={() => setEphemeralAuthActive(!ephemeralAuthActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            ephemeralAuthActive
              ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Lock className="w-3.5 h-3.5" />
          {ephemeralAuthActive ? "SESIÓN EFÍMERA AUTH0: ACTIVA" : "SESIÓN EFÍMERA: INACTIVA"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend Edge', value: 'Next.js 14 + Tailwind' },
          { icon: Zap, label: 'Backend Ingestion', value: 'Node.js NestJS' },
          { icon: Database, label: 'Persistencia & Cache', value: 'Supabase + Redis' },
          { icon: ShieldCheck, label: 'Auth Anónima', value: 'Auth0 Efímero' },
          { icon: Layers, label: 'Despliegue', value: 'Vercel Edge Functions' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-cyan-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Financial Oracles & Inventory Dashboard */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <LineChart className="w-4 h-4 text-cyan-400" />
            Google Finance Ingest Pipeline & Control de Inventario
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['TECH_INDEX', 'LUMINA_INVENTORY', 'GOOGLE_FINANCE_FEED', 'ECHO_PROJECTIONS'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedAssetCategory(cat)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  selectedAssetCategory === cat ? "bg-cyan-400 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {cat === 'TECH_INDEX' ? 'Índice Tech' : cat === 'LUMINA_INVENTORY' ? 'Inventario' : cat === 'GOOGLE_FINANCE_FEED' ? 'Google Finance' : 'Proyección Ecos'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-cyan-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-cyan-300 font-bold uppercase">Módulo: {selectedAssetCategory}</span>
            <span className="text-[10px] text-cyan-400 font-mono">Respuesta Vercel Edge: OK</span>
          </div>
          <div className="text-cyan-100/90 leading-relaxed">
            {selectedAssetCategory === 'TECH_INDEX' && "Índice de Activos Tecnológicos: Seguimiento adaptativo de semiconductores, minerales sintéticos y hardware de cómputo cuántico."}
            {selectedAssetCategory === 'LUMINA_INVENTORY' && "Dashboard de Inventario Luminaofsol: Auditoría contable automatizada con verificación de existencias y flujo monetario mediante Supabase."}
            {selectedAssetCategory === 'GOOGLE_FINANCE_FEED' && "Pipeline de Ingesta Google Finance: Conexión de baja latencia con APIs financieras globales a través de Redis Cache en el borde."}
            {selectedAssetCategory === 'ECHO_PROJECTIONS' && "Análisis de Crecimiento Proyectado: Modelo 'Espejo de Datos' que procesa información sin rastreo de perfiles ni almacenamiento de intenciones."}
          </div>
        </div>

        {/* Echo Processing & Oracle Status */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-white/5">
          <div className="flex items-center gap-2 text-xs font-mono text-white/70">
            <Coins className="w-4 h-4 text-cyan-400" />
            <span>Procesamiento de Ecos & Caché Edge:</span>
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
            {(['VERCEL_EDGE_OK', 'SUPABASE_ECHO_SYNC', 'REDIS_CACHE_HIT'] as const).map(status => (
              <button
                key={status}
                onClick={() => setOracleSyncStatus(status)}
                className={cn(
                  "px-2 py-0.5 text-[10px] font-mono rounded transition-all",
                  oracleSyncStatus === status ? "bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40" : "text-white/50 hover:text-white"
                )}
              >
                {status === 'VERCEL_EDGE_OK' ? 'Vercel Edge' : status === 'SUPABASE_ECHO_SYNC' ? 'Supabase Sync' : 'Redis Cache'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Telemetry */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            Telemetría de Oráculos y Privacidad del Yo
          </span>
          <button
            onClick={handleSimulateOracleScan}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-cyan-500/40 bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            SINCRONIZAR CON GOOGLE FINANCE
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Feed Financiero</div>
            <div className="text-xs font-bold text-cyan-300 truncate">{oracleTelemetry.googleFinanceFeed}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Valor Inventario</div>
            <div className="text-xs font-bold text-cyan-300 truncate">{oracleTelemetry.inventoryValuation}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Latencia Redis</div>
            <div className="text-xs font-bold text-cyan-300 truncate">{oracleTelemetry.redisLatencyMs}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Supabase Echoes</div>
            <div className="text-xs font-bold text-cyan-300 truncate">{oracleTelemetry.supabaseEchoState}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Auth0 Session</div>
            <div className="text-xs font-bold text-cyan-300 truncate">{oracleTelemetry.auth0Session}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-cyan-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-cyan-400" />
          Roadmap - LuminaOraculos Core
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px] text-white/70 font-mono">
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">Paso 1: Pipeline Ingesta</span>
            Configuración de conector Google Finance y APIs de activos tecnológicos.
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">Paso 2: Vercel & Supabase</span>
            Dashboard de inventario en Vercel Edge con caché Redis y Supabase.
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">Paso 3: Privacidad Ética</span>
            Procesamiento de ecos sin almacenamiento de perfiles ni sesgos conductuales.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-cyan-500/10 flex items-start gap-3">
        <EyeOff className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <strong>Modelo 'Espejo de Datos' & Anonimato Absoluto:</strong> El usuario actúa como el filtro primario. Los datos de entrada son procesados de forma volátil en el Edge garantizando el cumplimiento de las políticas de privacidad ética.
        </div>
      </div>
    </div>
  );
};
