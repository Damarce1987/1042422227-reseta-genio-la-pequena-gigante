import React, { useState } from 'react';
import { HeartPulse, Activity, ShieldCheck, Database, Zap, Cpu, BarChart3, Radio, RefreshCw, Lock, Globe, AlertTriangle } from 'lucide-react';
import { cn } from '../lib/utils';

export const VidaEstasSentimentMirror = () => {
  const [frequencyFilter, setFrequencyFilter] = useState(true);
  const [sentimentPhase, setSentimentPhase] = useState<'trust' | 'fear' | 'stress' | 'equilibrium'>('trust');
  const [regionalRegion, setRegionalRegion] = useState<'LATAM' | 'EUROPA' | 'NORTEAMERICA' | 'ASIA'>('LATAM');

  const [mirrorMetrics, setMirrorMetrics] = useState({
    clickhouseThroughput: '1.42M rows/s',
    fastifyLatency: '1.12 ms (WebSockets)',
    sentimentIndex: '88.4 / 100 (Confianza Alta)',
    stressAlerts: '0 PUNTOS CRÍTICOS',
    dataMinimization: '100% EFÍMERO (ZKP)'
  });

  const handleAuditSentiment = () => {
    setMirrorMetrics({
      clickhouseThroughput: (1.35 + Math.random() * 0.25).toFixed(2) + 'M rows/s',
      fastifyLatency: (0.95 + Math.random() * 0.35).toFixed(2) + ' ms (WebSockets)',
      sentimentIndex: (82 + Math.random() * 15).toFixed(1) + ' / 100 (' + (sentimentPhase === 'fear' ? 'Miedo Estratégico' : sentimentPhase === 'stress' ? 'Estrés Detectado' : 'Confianza Alta') + ')',
      stressAlerts: sentimentPhase === 'stress' ? '2 PUNTOS DE ESTRÉS DETECTADOS' : '0 PUNTOS CRÍTICOS',
      dataMinimization: '100% EFÍMERO & ANONIMIZADO'
    });
  };

  return (
    <div className="p-6 rounded-3xl border border-rose-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 via-pink-600 to-red-600 flex items-center justify-center shadow-lg shrink-0">
            <HeartPulse className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              VidaEstas Sentiment Mirror
            </h3>
            <p className="text-xs text-rose-400 font-mono">ARQUITECTURA PREDICTIVA DE SENTIMIENTO & PRIVACIDAD DE MARCA UNIPERSONAL</p>
          </div>
        </div>

        <button
          onClick={() => setFrequencyFilter(!frequencyFilter)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            frequencyFilter
              ? "bg-rose-500/20 border-rose-500/50 text-rose-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Lock className="w-3.5 h-3.5" />
          {frequencyFilter ? "FILTRO DE FRECUENCIA ZKP: ACTIVO" : "FILTRO ZKP: INACTIVO"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend UI', value: 'Next.js 14 RSC' },
          { icon: Zap, label: 'Backend Kernel', value: 'Node.js + Fastify WS' },
          { icon: Database, label: 'Analítica OLAP', value: 'ClickHouse TimeSeries' },
          { icon: ShieldCheck, label: 'Autenticación', value: 'Auth0 + ZKP Anon' },
          { icon: Cpu, label: 'Despliegue', value: 'Kubernetes Horizontal' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-rose-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Sentiment Phase & Regional Market Selector */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-rose-400" />
            Inferencia Predictiva On-Device & Nodos Regionales
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['trust', 'fear', 'stress', 'equilibrium'] as const).map(phase => (
              <button
                key={phase}
                onClick={() => setSentimentPhase(phase)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  sentimentPhase === phase ? "bg-rose-500 text-white font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {phase === 'trust' ? 'Confianza' : phase === 'fear' ? 'Miedo' : phase === 'stress' ? 'Estrés' : 'Equilibrio'}
              </button>
            ))}
          </div>
        </div>

        {/* Region selection */}
        <div className="flex items-center gap-2 pt-1 border-t border-white/5">
          <span className="text-[10px] font-mono text-white/40 uppercase">Región de Ingesta:</span>
          {(['LATAM', 'EUROPA', 'NORTEAMERICA', 'ASIA'] as const).map(reg => (
            <button
              key={reg}
              onClick={() => setRegionalRegion(reg)}
              className={cn(
                "px-2 py-0.5 text-[10px] font-mono rounded border transition-all",
                regionalRegion === reg ? "border-rose-500 bg-rose-500/20 text-rose-300 font-bold" : "border-white/10 text-white/50 hover:text-white"
              )}
            >
              {reg}
            </button>
          ))}
        </div>

        <div className="bg-white/5 p-3 rounded-lg font-mono text-xs text-rose-200/90 leading-relaxed border border-rose-500/20">
          {sentimentPhase === 'trust' && `[${regionalRegion}] Estado de Confianza Alta: Inferencia predictiva detecta estabilidad en la intención de consumo de la marca unipersonal.`}
          {sentimentPhase === 'fear' && `[${regionalRegion}] Miedo Estratégico Detectado: El pipeline efímero capta dudas en el mercado sin almacenar identidades.`}
          {sentimentPhase === 'stress' && `[${regionalRegion}] Puntos de Estrés Activos: Alerta temprana enviada a ClickHouse para mitigar cuellos de botella en la oferta.`}
          {sentimentPhase === 'equilibrium' && `[${regionalRegion}] Estado de Equilibrio: Métrica de Data Minimization en cero retención y máxima precisión analítica.`}
        </div>
      </div>

      {/* Live Observability Telemetry */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-rose-400" />
            Telemetría de Pipeline Efímero & OLAP ClickHouse
          </span>
          <button
            onClick={handleAuditSentiment}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-rose-500/40 bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            EVALUAR ESPEJO DE SENTIMIENTO
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Rendimiento ClickHouse</div>
            <div className="text-sm font-bold text-rose-300">{mirrorMetrics.clickhouseThroughput}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Latencia Fastify WS</div>
            <div className="text-sm font-bold text-rose-300">{mirrorMetrics.fastifyLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Índice de Sentimiento</div>
            <div className="text-sm font-bold text-rose-300">{mirrorMetrics.sentimentIndex}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[10px] text-white/40 uppercase">Alertas de Estrés</div>
            <div className="text-sm font-bold text-rose-300">{mirrorMetrics.stressAlerts}</div>
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-rose-500/10 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
        <div>
          <strong>Arquitectura Ephemeral & Mirroring:</strong> Los datos no se almacenan permanentemente en disco; se transforman instantáneamente en vectores de tendencia en memoria RAM antes de su purga automática (Data Minimization).
        </div>
      </div>
    </div>
  );
};
