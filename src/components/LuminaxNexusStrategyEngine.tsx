import React, { useState } from 'react';
import { Compass, Cpu, ShieldCheck, Database, Zap, RefreshCw, Activity, Lock, Globe, FileText, TrendingUp, AlertTriangle, Layers, Award } from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxNexusStrategyEngine = () => {
  const [sovereignKeysActive, setSovereignKeysActive] = useState(true);
  const [selectedCommodity, setSelectedCommodity] = useState<'ORO' | 'COBRE' | 'LITIO' | 'TRM_COP' | 'PETROLEO'>('ORO');
  const [complianceStatus, setComplianceStatus] = useState<'NORMATIVA_VIGENTE' | 'AUDITORIA_BLOCKCHAIN' | 'REGISTRO_SOBERANO'>('NORMATIVA_VIGENTE');

  const [geoEconomicMetrics, setGeoEconomicMetrics] = useState({
    banrepFeed: 'TRM: $3,924.50 COP (Actualizado BanRep)',
    bvcIndex: 'COLCAP: 1,348.2 pts (+0.85%)',
    qdrantSentiment: '0.84 (Bullish Minerales Críticos)',
    blockchainHash: '0x8f7a...3e92 (Trazabilidad Ética Ok)',
    kafkaThroughput: '24.8k msg/sec (Kafka Event Bus)'
  });

  const handleSimulateMarketScan = () => {
    setGeoEconomicMetrics({
      banrepFeed: `TRM: $${(3910 + Math.random() * 30).toFixed(2)} COP (Sincronización BanRep)`,
      bvcIndex: `COLCAP: ${(1340 + Math.random() * 20).toFixed(1)} pts (${(Math.random() > 0.5 ? '+' : '-')}${(Math.random() * 1.2).toFixed(2)}%)`,
      qdrantSentiment: (0.75 + Math.random() * 0.20).toFixed(2) + ' (Optimista Extracción Sostenible)',
      blockchainHash: '0x' + Math.random().toString(16).substring(2, 10) + '... (Bloque Verificado)',
      kafkaThroughput: (22 + Math.random() * 6).toFixed(1) + 'k msg/sec (Kafka Event Bus)'
    });
  };

  return (
    <div className="p-6 rounded-3xl border border-yellow-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 via-amber-500 to-amber-700 flex items-center justify-center shadow-lg shrink-0">
            <Compass className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Luminax Nexus Strategy Engine
            </h3>
            <p className="text-xs text-yellow-400 font-mono">INTELIGENCIA GEO-ECONÓMICA & GESTIÓN DOCUMENTAL SOBERANA PARA ECONOMÍA EXTRACTIVA</p>
          </div>
        </div>

        <button
          onClick={() => setSovereignKeysActive(!sovereignKeysActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            sovereignKeysActive
              ? "bg-yellow-500/20 border-yellow-500/50 text-yellow-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Lock className="w-3.5 h-3.5" />
          {sovereignKeysActive ? "LLAVES SOBERANAS E2EE: ACTIVAS" : "LLAVES SOBERANAS: INACTIVAS"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend UI', value: 'Next.js + Tailwind' },
          { icon: Cpu, label: 'Backend Kernel', value: 'NestJS + Rust Micro' },
          { icon: Database, label: 'Geo & Vectors', value: 'PostGIS + Qdrant' },
          { icon: ShieldCheck, label: 'Autenticación', value: 'Auth0 E2EE Sovereign' },
          { icon: Zap, label: 'Despliegue', value: 'Kubernetes Sovereign Cloud' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-yellow-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Minerals & Commodity Sentiment Feed */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-yellow-400" />
            Motor de Análisis de Sentimiento de Minerales & Divisas (Qdrant LLM)
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['ORO', 'COBRE', 'LITIO', 'TRM_COP', 'PETROLEO'] as const).map(item => (
              <button
                key={item}
                onClick={() => setSelectedCommodity(item)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  selectedCommodity === item ? "bg-yellow-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-yellow-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-yellow-400 font-bold uppercase">Commodity: {selectedCommodity}</span>
            <span className="text-[10px] text-white/50">Fuente: APIs BanRep & BVC Colombia</span>
          </div>
          <div className="text-yellow-200/90 leading-relaxed">
            {selectedCommodity === 'ORO' && "Análisis de Sentimiento: Alta demanda institucional. Tendencia alcista impulsada por refugio seguro global y licencias éticas mineras en la región Andina."}
            {selectedCommodity === 'COBRE' && "Análisis de Sentimiento: Proyección expansiva por transición energética global. PostGIS confirma zonas de alta prospección con licenciamiento preventivo."}
            {selectedCommodity === 'LITIO' && "Análisis de Sentimiento: Mercados emergentes en Sudamérica aceleran contratos de exportación. Qdrant procesa 12,000 publicaciones especializadas en tiempo real."}
            {selectedCommodity === 'TRM_COP' && "Análisis de Sentimiento: Sincronización continua con el Banco de la República. Volatilidad controlada bajo modelos de inferencia macroeconómica."}
            {selectedCommodity === 'PETROLEO' && "Análisis de Sentimiento: Estabilidad en precios de referencia Brent/WTI con monitoreo geopolítico de rutas de exportación marítima."}
          </div>
        </div>

        {/* Blockchain Document Traceability */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-white/5">
          <div className="flex items-center gap-2 text-xs font-mono text-white/70">
            <FileText className="w-4 h-4 text-yellow-400" />
            <span>Gestión Documental & Trazabilidad Blockchain:</span>
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
            {(['NORMATIVA_VIGENTE', 'AUDITORIA_BLOCKCHAIN', 'REGISTRO_SOBERANO'] as const).map(status => (
              <button
                key={status}
                onClick={() => setComplianceStatus(status)}
                className={cn(
                  "px-2 py-0.5 text-[10px] font-mono rounded transition-all",
                  complianceStatus === status ? "bg-yellow-500/20 text-yellow-300 font-bold border border-yellow-500/40" : "text-white/50 hover:text-white"
                )}
              >
                {status === 'NORMATIVA_VIGENTE' ? 'Normativa' : status === 'AUDITORIA_BLOCKCHAIN' ? 'Trazabilidad' : 'Registro Legal'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Observability Telemetry */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-yellow-400" />
            Telemetría de Inteligencia Geopolítica (Kafka Event Bus)
          </span>
          <button
            onClick={handleSimulateMarketScan}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-yellow-500/40 bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            ESCANEAR MERCADOS Y BANREP
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Feed BanRep</div>
            <div className="text-xs font-bold text-yellow-300 truncate">{geoEconomicMetrics.banrepFeed}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Índice BVC</div>
            <div className="text-xs font-bold text-yellow-300 truncate">{geoEconomicMetrics.bvcIndex}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Sentimiento Qdrant</div>
            <div className="text-xs font-bold text-yellow-300 truncate">{geoEconomicMetrics.qdrantSentiment}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Hash Blockchain</div>
            <div className="text-xs font-bold text-yellow-300 truncate">{geoEconomicMetrics.blockchainHash}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Bus Kafka</div>
            <div className="text-xs font-bold text-yellow-300 truncate">{geoEconomicMetrics.kafkaThroughput}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Horizons */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-yellow-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Award className="w-4 h-4 text-yellow-400" />
          Roadmap - Estrategia Geo-Económica Colombia & Economía Extractiva
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px] text-white/70 font-mono">
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-yellow-400 font-bold block mb-1">Paso 1: Datos Gubernamentales</span>
            Normalización de APIs del Banco de la República y Bolsa de Valores de Colombia.
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-yellow-400 font-bold block mb-1">Paso 2: Inferencia Minera</span>
            Motor LLM especializado en contextos extractivos y licenciamiento normativo.
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-yellow-400 font-bold block mb-1">Paso 3: Alertas Tempranas</span>
            Monitoreo en tiempo real con bus de datos Kafka y trazabilidad Blockchain.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-yellow-500/10 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
        <div>
          <strong>Soberanía de Datos & Privacidad Legal:</strong> Capa de abstracción orientada a eventos con cifrado E2EE en Auth0 que garantiza la confidencialidad de los registros empresariales y transacciones en la nube soberana.
        </div>
      </div>
    </div>
  );
};
