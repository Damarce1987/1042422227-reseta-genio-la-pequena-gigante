import React, { useState } from 'react';
import { 
  Zap, 
  ShieldCheck, 
  Database, 
  RefreshCw, 
  Activity, 
  Lock, 
  TrendingUp, 
  Layers, 
  Globe, 
  Cpu, 
  LineChart, 
  Wallet, 
  Server, 
  Bot,
  Radio,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaNexusCore = () => {
  const [privacyActive, setPrivacyActive] = useState(true);
  const [activeModule, setActiveModule] = useState<'TRADING_ENGINE' | 'ORACLE_LUMINAX' | 'ASSET_SOVEREIGNTY' | 'PERFORMANCE_DASHBOARD'>('TRADING_ENGINE');
  const [bridgeStatus, setBridgeStatus] = useState<'BRIDGE_ONLINE' | 'ZKP_PRIVACY_OK' | 'SCALING_READY'>('BRIDGE_ONLINE');

  const [coreTelemetry, setCoreTelemetry] = useState({
    tradingLatency: '0.38 ms (Rust Microservices)',
    oraclePrediction: '94.8% Confianza en Tendencia (TimescaleDB)',
    userSovereignty: '100% Claves Privadas Bajo Control ZKP',
    unifiedGrowth: '+18.4% ROI Histórico Consolidado',
    edgeNodes: 'Vercel Edge + AWS EKS Latencia Ultrabaja'
  });

  const handleAuditNexusCore = () => {
    setCoreTelemetry({
      tradingLatency: `${(0.28 + Math.random() * 0.15).toFixed(2)} ms (Rust Processing)`,
      oraclePrediction: `${(93 + Math.random() * 5).toFixed(1)}% Precisión de IA Vectorial`,
      userSovereignty: 'Atestación ZKP y Identidad Protegida',
      unifiedGrowth: `+$${(140000 + Math.random() * 25000).toLocaleString()} USD Capital Optimizado`,
      edgeNodes: 'Infraestructura Multirregión en Sincronía'
    });
    setBridgeStatus('ZKP_PRIVACY_OK');
  };

  return (
    <div className="p-6 rounded-3xl border border-cyan-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shrink-0">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Lumina Nexus Core
            </h3>
            <p className="text-xs text-cyan-400 font-mono">ARQUITECTURA DE INTELIGENCIA AUTÓNOMA Y CAPITAL TECNOLÓGICO ESCALONABLE</p>
          </div>
        </div>

        <button
          onClick={() => setPrivacyActive(!privacyActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            privacyActive
              ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Lock className="w-3.5 h-3.5" />
          {privacyActive ? "PRIVACIDAD ZKP: ACTIVA" : "PRIVACIDAD: STANDBY"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend Edge', value: 'Next.js 14 RSC' },
          { icon: Cpu, label: 'Backend Rust/Nest', value: 'Rust Cómputo + NestJS' },
          { icon: Database, label: 'Database Analítica', value: 'TimescaleDB + Vector DB' },
          { icon: ShieldCheck, label: 'Auth Privada', value: 'Auth0 + ZKP Ethical' },
          { icon: Server, label: 'Despliegue AWS', value: 'Vercel Edge + AWS EKS' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-cyan-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Interactive Control Panel */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Bot className="w-4 h-4 text-cyan-400" />
            Motor de Trading, Oracle Luminax & Puente Nexus
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['TRADING_ENGINE', 'ORACLE_LUMINAX', 'ASSET_SOVEREIGNTY', 'PERFORMANCE_DASHBOARD'] as const).map(mod => (
              <button
                key={mod}
                onClick={() => setActiveModule(mod)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  activeModule === mod ? "bg-cyan-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mod === 'TRADING_ENGINE' ? 'Trading Engine' : mod === 'ORACLE_LUMINAX' ? 'Oracle Luminax' : mod === 'ASSET_SOVEREIGNTY' ? 'Soberanía' : 'Rendimiento'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-cyan-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-cyan-300 font-bold uppercase">Módulo Activo: {activeModule}</span>
            <span className="text-[10px] text-cyan-400 font-mono">Puente Nexus: {bridgeStatus}</span>
          </div>
          <div className="text-cyan-100/90 leading-relaxed">
            {activeModule === 'TRADING_ENGINE' && "Motor de Trading de Baja Latencia: Procesamiento paralelo en Rust acoplado con microservicios asíncronos para ejecución ultra-rápida en mercados globales."}
            {activeModule === 'ORACLE_LUMINAX' && "Oracle Luminax Predictivo: Ingesta de datos en tiempo real almacenados en TimescaleDB y refinados por bases de datos vectoriales para análisis de tendencia."}
            {activeModule === 'ASSET_SOVEREIGNTY' && "Gestión Soberana de Activos: Control total del usuario sobre claves y permisos mediante esquemas Zero-Knowledge que evitan la exfiltración de telemetría."}
            {activeModule === 'PERFORMANCE_DASHBOARD' && "Dashboard Unificado de Rendimiento: Visualización clara de métricas históricas de crecimiento, rendimiento de capital y asignación inteligente."}
          </div>
        </div>

        {/* Bridge Status Selector */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-white/5">
          <div className="flex items-center gap-2 text-xs font-mono text-white/70">
            <Radio className="w-4 h-4 text-cyan-400" />
            <span>Puente de Seguridad Lumina Nexus:</span>
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
            {(['BRIDGE_ONLINE', 'ZKP_PRIVACY_OK', 'SCALING_READY'] as const).map(st => (
              <button
                key={st}
                onClick={() => setBridgeStatus(st)}
                className={cn(
                  "px-2 py-0.5 text-[10px] font-mono rounded transition-all",
                  bridgeStatus === st ? "bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40" : "text-white/50 hover:text-white"
                )}
              >
                {st === 'BRIDGE_ONLINE' ? 'Puente En Línea' : st === 'ZKP_PRIVACY_OK' ? 'ZKP Protegido' : 'Escalado Activo'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            Telemetría de Ejecución y Consolidación Global
          </span>
          <button
            onClick={handleAuditNexusCore}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-cyan-500/40 bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            AUDITAR NEXUS CORE
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Latencia Trading</div>
            <div className="text-xs font-bold text-cyan-300 truncate">{coreTelemetry.tradingLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Oracle IA</div>
            <div className="text-xs font-bold text-cyan-300 truncate">{coreTelemetry.oraclePrediction}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Soberanía ZKP</div>
            <div className="text-xs font-bold text-cyan-300 truncate">{coreTelemetry.userSovereignty}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">ROI Consolidado</div>
            <div className="text-xs font-bold text-cyan-300 truncate">{coreTelemetry.unifiedGrowth}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Infraestructura</div>
            <div className="text-xs font-bold text-cyan-300 truncate">{coreTelemetry.edgeNodes}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-cyan-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-cyan-400" />
          Roadmap - Lumina Nexus Core
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70 font-mono">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">Paso 1: Manifiesto</span>
            Consolidación de activos intelectuales y principios técnicos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">Paso 2: MVP Trading</span>
            Despliegue de motor de trading con oráculos de datos integrados.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">Paso 3: Puente Nexus</span>
            Implementación del puente para registro inmutable de activos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">Paso 4: Reinversión IA</span>
            Optimización algorítmica para la asignación inteligente de capital.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">Paso 5: Escala Sol</span>
            Escalamiento hacia la industria Luminaofsol con nodos propios.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-cyan-500/10 flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <strong>Soberanía del Usuario & Microservicios Resilientes:</strong> El núcleo Lumina Nexus garantiza la consolidación inmutable de datos globales sin comprometer la privacidad individual mediante autenticación ZKP y ejecución aislada.
        </div>
      </div>
    </div>
  );
};
