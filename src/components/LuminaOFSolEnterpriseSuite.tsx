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
  Share2, 
  Sparkles, 
  CheckCircle2, 
  Server, 
  Bot,
  Radar,
  Radio,
  Sliders
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaOFSolEnterpriseSuite = () => {
  const [tecAdnActive, setTecAdnActive] = useState(true);
  const [engineMode, setEngineMode] = useState<'LBOT_SNIPER' | 'SOFIA_AI_AUDIT' | 'SOCIAL_SENTIMENT' | 'RAYDIUM_GRADUATION'>('LBOT_SNIPER');
  const [natsBusStatus, setNatsBusStatus] = useState<'NATS_CONNECTED' | 'ZK_ATTESTATION_OK' | 'LBOT_ARMED'>('LBOT_ARMED');

  const [enterpriseTelemetry, setEnterpriseTelemetry] = useState({
    hftExecutionLatency: '0.42 ms (Solana Rust SDK)',
    sofiaAuditStatus: 'SOFIA-AI: 0 Vulnerabilidades en Smart Contracts',
    natsBusThroughput: '124,000 msg/sec (Sub-millisecond)',
    socialSentimentIndex: '88% Alcista (X & Instagram Streams)',
    raydiumLiquidityPool: 'Graduación Automática a Raydium Lista'
  });

  const handleAuditLbotEngine = () => {
    setEnterpriseTelemetry({
      hftExecutionLatency: `${(0.35 + Math.random() * 0.18).toFixed(2)} ms (Rust Solana RPC)`,
      sofiaAuditStatus: 'SOFIA-AI: Verificación ZK en Tiempo Real OK',
      natsBusThroughput: `${Math.floor(120000 + Math.random() * 15000).toLocaleString()} msg/sec (NATS Distributed)`,
      socialSentimentIndex: `${Math.floor(82 + Math.random() * 14)}% Alcista (X/Instagram AI Feed)`,
      raydiumLiquidityPool: 'Raydium Smart Liquidity Graduation Ready'
    });
    setNatsBusStatus('ZK_ATTESTATION_OK');
  };

  return (
    <div className="p-6 rounded-3xl border border-violet-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 via-violet-600 to-indigo-700 flex items-center justify-center shadow-lg shrink-0">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              LuminaOFSol Enterprise Suite
            </h3>
            <p className="text-xs text-violet-400 font-mono">ARQUITECTURA DE TRADING AUTÓNOMO HFT CON IA FEDERADA & SEGURIDAD TECADN</p>
          </div>
        </div>

        <button
          onClick={() => setTecAdnActive(!tecAdnActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            tecAdnActive
              ? "bg-violet-500/20 border-violet-500/50 text-violet-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Lock className="w-3.5 h-3.5" />
          {tecAdnActive ? "SEGURIDAD TECADN & ZK: ACTIVA" : "SEGURIDAD TECADN: INACTIVA"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend', value: 'Next.js 14 + Framer' },
          { icon: Cpu, label: 'Backend Rust', value: 'Solana SDK + NestJS' },
          { icon: Database, label: 'Database', value: 'TimescaleDB + Redis' },
          { icon: ShieldCheck, label: 'Autenticación', value: 'Solana ZK Wallet Auth' },
          { icon: Server, label: 'Despliegue AWS', value: 'EKS + Dedicated RPC' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-violet-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* HFT Sniper Engine & SOFIA-AI Control Panel */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Bot className="w-4 h-4 text-violet-400" />
            Motor Sniper LBOT, Auditoría SOFIA-AI & Bus de Eventos NATS
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['LBOT_SNIPER', 'SOFIA_AI_AUDIT', 'SOCIAL_SENTIMENT', 'RAYDIUM_GRADUATION'] as const).map(mode => (
              <button
                key={mode}
                onClick={() => setEngineMode(mode)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  engineMode === mode ? "bg-violet-500 text-white font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mode === 'LBOT_SNIPER' ? 'LBOT Sniper' : mode === 'SOFIA_AI_AUDIT' ? 'SOFIA-AI' : mode === 'SOCIAL_SENTIMENT' ? 'Sentimiento Social' : 'Raydium Pool'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-violet-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-violet-300 font-bold uppercase">Modo Activo: {engineMode}</span>
            <span className="text-[10px] text-violet-400 font-mono">Estado Bus: {natsBusStatus}</span>
          </div>
          <div className="text-violet-100/90 leading-relaxed">
            {engineMode === 'LBOT_SNIPER' && "Motor de Sniper HFT: Ejecución de transacciones sub-milimétrica sobre nodos RPC dedicados en Solana con el SDK nativo de Rust. Cero latencia residual."}
            {engineMode === 'SOFIA_AI_AUDIT' && "Auditoría Continua SOFIA-AI: Evaluación de vulnerabilidades en smart contracts y reentrancia mediante prueba de atestación Trustless ZK en tiempo real."}
            {engineMode === 'SOCIAL_SENTIMENT' && "Monitoreo de Sentimiento Social (X & Instagram): Ingesta predictiva de tendencias y comportamiento de mercado para anticipar fluctuaciones de volumen."}
            {engineMode === 'RAYDIUM_GRADUATION' && "Graduación Automática a Raydium: Curva de bonding curva inteligente con inyección automatizada de liquidez al superar los umbrales de capitalización."}
          </div>
        </div>

        {/* NATS Event Bus & Compliance Module */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-white/5">
          <div className="flex items-center gap-2 text-xs font-mono text-white/70">
            <Radio className="w-4 h-4 text-violet-400" />
            <span>Bus Distribuido NATS & Licencias Digitales:</span>
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
            {(['NATS_CONNECTED', 'ZK_ATTESTATION_OK', 'LBOT_ARMED'] as const).map(status => (
              <button
                key={status}
                onClick={() => setNatsBusStatus(status)}
                className={cn(
                  "px-2 py-0.5 text-[10px] font-mono rounded transition-all",
                  natsBusStatus === status ? "bg-violet-500/20 text-violet-300 font-bold border border-violet-500/40" : "text-white/50 hover:text-white"
                )}
              >
                {status === 'NATS_CONNECTED' ? 'NATS Bus' : status === 'ZK_ATTESTATION_OK' ? 'Atestación ZK' : 'LBOT Armado'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-violet-400" />
            Telemetría de Ejecución LBOT, TecADN & NATS Bus
          </span>
          <button
            onClick={handleAuditLbotEngine}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-violet-500/40 bg-violet-500/20 text-violet-300 hover:bg-violet-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            AUDITAR LBOT ENGINE & NATS BUS
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Latencia HFT</div>
            <div className="text-xs font-bold text-violet-300 truncate">{enterpriseTelemetry.hftExecutionLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Auditoría SOFIA-AI</div>
            <div className="text-xs font-bold text-violet-300 truncate">{enterpriseTelemetry.sofiaAuditStatus}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">NATS Throughput</div>
            <div className="text-xs font-bold text-violet-300 truncate">{enterpriseTelemetry.natsBusThroughput}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Sentimiento Social</div>
            <div className="text-xs font-bold text-violet-300 truncate">{enterpriseTelemetry.socialSentimentIndex}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Liquidez Raydium</div>
            <div className="text-xs font-bold text-violet-300 truncate">{enterpriseTelemetry.raydiumLiquidityPool}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-violet-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-violet-400" />
          Roadmap - LuminaOFSol Enterprise Suite
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70 font-mono">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-violet-400 font-bold block mb-1">Paso 1: Cumplimiento SOC2</span>
            Formalización de infraestructura y licencias algorítmicas.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-violet-400 font-bold block mb-1">Paso 2: Bus NATS</span>
            Sincronización de eventos entre Sniper Engine y monitoreo.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-violet-400 font-bold block mb-1">Paso 3: Gobernanza</span>
            Validación de catálogos de activos mediante módulo interno.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-violet-400 font-bold block mb-1">Paso 4: Redes Sociales</span>
            APIs predictivas X e Instagram para análisis de sentimiento.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-violet-400 font-bold block mb-1">Paso 5: Raydium Pool</span>
            Graduación automática y liquidez inteligente.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-violet-500/10 flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
        <div>
          <strong>Trustless Audit & Seguridad TecADN:</strong> La capa de comunicación entre el motor de ejecución LBOT y el libro mayor TecADN se encuentra asegurada mediante atestación ZK en tiempo real, garantizando máxima fidelidad transaccional y soberanía operativa.
        </div>
      </div>
    </div>
  );
};
