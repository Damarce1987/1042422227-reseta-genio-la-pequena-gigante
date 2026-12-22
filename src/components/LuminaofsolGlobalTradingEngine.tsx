import React, { useState } from 'react';
import { 
  TrendingUp, 
  ShieldCheck, 
  Database, 
  Zap, 
  RefreshCw, 
  Activity, 
  Lock, 
  DollarSign, 
  FileCheck, 
  Bot, 
  BarChart3, 
  CheckCircle2, 
  Building2,
  Layers,
  Globe
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaofsolGlobalTradingEngine = () => {
  const [dianComplianceActive, setDianComplianceActive] = useState(true);
  const [activeAsset, setActiveAsset] = useState<'ORO_LEGAL' | 'NICKEL_EX' | 'COP_USD' | 'REGALIAS_MIN' | 'CASH_FLOW'>('ORO_LEGAL');
  const [dianStatus, setDianStatus] = useState<'INVOICE_OK' | 'TAX_REPORT_READY' | 'DIAN_SYNC'>('INVOICE_OK');

  const [tradingTelemetry, setTradingTelemetry] = useState({
    tradingLatencyMs: '4.2 ms (Low-Latency)',
    pineconeSentiment: '0.91 (Alcista Minerales)',
    kafkaBusThroughput: '48.5k events/s',
    clerkComplianceAuth: 'Clerk E2EE Audit OK',
    dianInvoiceSync: 'Facturación Electrónica DIAN 100%'
  });

  const handleSimulateTradingOperations = () => {
    setTradingTelemetry({
      tradingLatencyMs: `${(3.5 + Math.random() * 2.1).toFixed(1)} ms (Ultra-Low Latency)`,
      pineconeSentiment: (0.82 + Math.random() * 0.15).toFixed(2) + ' (Vector DB Pinecone OK)',
      kafkaBusThroughput: (45 + Math.random() * 10).toFixed(1) + 'k events/s (Apache Kafka)',
      clerkComplianceAuth: 'Clerk Auth Verified (Jurisdicción Colombia)',
      dianInvoiceSync: 'Sincronización DIAN & Regulaciones OK'
    });
  };

  return (
    <div className="p-6 rounded-3xl border border-emerald-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 flex items-center justify-center shadow-lg shrink-0">
            <TrendingUp className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Luminaofsol Global Trading & Exchange Engine
            </h3>
            <p className="text-xs text-emerald-400 font-mono">ECOSISTEMA DESCENTRALIZADO DE TRADING & CUMPLIMIENTO FINANCIERO AUTOMATIZADO</p>
          </div>
        </div>

        <button
          onClick={() => setDianComplianceActive(!dianComplianceActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            dianComplianceActive
              ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Lock className="w-3.5 h-3.5" />
          {dianComplianceActive ? "CUMPLIMIENTO DIAN: ACTIVO" : "CUMPLIMIENTO DIAN: DESACTIVADO"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend UI', value: 'Remix.run + TS' },
          { icon: Zap, label: 'Backend Micro', value: 'NestJS Node.js' },
          { icon: Database, label: 'DB & Vectors', value: 'PostgreSQL + Pinecone' },
          { icon: ShieldCheck, label: 'Autenticación', value: 'Clerk Compliance' },
          { icon: Layers, label: 'Despliegue GCP', value: 'Cloud Run & Build' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-emerald-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Real-Time Trading Engine & Asset Liquidation */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            Gestión de Regalías & Liquidación de Activos Minerales
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['ORO_LEGAL', 'NICKEL_EX', 'COP_USD', 'REGALIAS_MIN', 'CASH_FLOW'] as const).map(asset => (
              <button
                key={asset}
                onClick={() => setActiveAsset(asset)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  activeAsset === asset ? "bg-emerald-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {asset === 'ORO_LEGAL' ? 'Oro Legal' : asset === 'NICKEL_EX' ? 'Níquel' : asset === 'COP_USD' ? 'USD/COP' : asset === 'REGALIAS_MIN' ? 'Regalías' : 'Flujo Caja'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-emerald-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-emerald-300 font-bold uppercase">Activo Seleccionado: {activeAsset}</span>
            <span className="text-[10px] text-emerald-400 font-mono">Respuesta Pinecone VectorDB: OK</span>
          </div>
          <div className="text-emerald-100/90 leading-relaxed">
            {activeAsset === 'ORO_LEGAL' && "Liquidación de Activo Mineral: Contratos de oro certificado con trazabilidad ambiental en Blockchain. Liquidación automática de regalías según normativas vigentes."}
            {activeAsset === 'NICKEL_EX' && "Exportación de Níquel: Procesamiento de transacciones ACID en PostgreSQL con monitoreo de riesgo geopolítico y análisis de mercado en tiempo real."}
            {activeAsset === 'COP_USD' && "Mercado Cambiario USD/COP: Conexión con pasarelas bancarias y filtrado automático de transacciones bajo reglas de la DIAN y regulaciones internacionales."}
            {activeAsset === 'REGALIAS_MIN' && "Matriz Automatizada de Regalías: Cálculo directo sobre extracción mineral con emisión instantánea de certificados de impuestos y reportes fiscales."}
            {activeAsset === 'CASH_FLOW' && "Dashboard de Flujo de Caja: Monitoreo en vivo para proveedores y liquidez corporativa impulsado por bus de eventos Apache Kafka."}
          </div>
        </div>

        {/* DIAN Compliance Module & Bot Monitoring */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-white/5">
          <div className="flex items-center gap-2 text-xs font-mono text-white/70">
            <FileCheck className="w-4 h-4 text-emerald-400" />
            <span>Módulo de Cumplimiento DIAN & Auditoría Bot:</span>
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
            {(['INVOICE_OK', 'TAX_REPORT_READY', 'DIAN_SYNC'] as const).map(status => (
              <button
                key={status}
                onClick={() => setDianStatus(status)}
                className={cn(
                  "px-2 py-0.5 text-[10px] font-mono rounded transition-all",
                  dianStatus === status ? "bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/40" : "text-white/50 hover:text-white"
                )}
              >
                {status === 'INVOICE_OK' ? 'Facturación' : status === 'TAX_REPORT_READY' ? 'Reportes Fiscales' : 'Sincronización DIAN'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Telemetry */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            Telemetría de Microservicios NestJS & GCP Cloud Run
          </span>
          <button
            onClick={handleSimulateTradingOperations}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-emerald-500/40 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            EJECUTAR AUDITORÍA DE TRADING
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Latencia Engine</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{tradingTelemetry.tradingLatencyMs}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Pinecone Vector</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{tradingTelemetry.pineconeSentiment}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Kafka Bus</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{tradingTelemetry.kafkaBusThroughput}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Auth Clerk</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{tradingTelemetry.clerkComplianceAuth}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Facturación DIAN</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{tradingTelemetry.dianInvoiceSync}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-emerald-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-emerald-400" />
          Roadmap - Luminaofsol Global Trading & Exchange Engine
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px] text-white/70 font-mono">
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 1: Remix & Core Trading</span>
            Refactorización del core en Remix.run y conectores bancarios API.
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 2: Sentimiento & GCP</span>
            Motor de sentimiento en Pinecone y despliegue en GCP Cloud Run.
          </div>
          <div className="bg-black/30 p-2.5 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 3: Cumplimiento DIAN</span>
            Facturación electrónica automática, pasarelas de pago e inventarios Blockchain.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-emerald-500/10 flex items-start gap-3">
        <Building2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <strong>Arquitectura Hexagonal & Trazabilidad Kafka:</strong> Microservicios desacoplados con auditoría de bots en tiempo real y conectividad bancaria normada para garantizar absoluta seguridad transaccional en la economía extractiva.
        </div>
      </div>
    </div>
  );
};
