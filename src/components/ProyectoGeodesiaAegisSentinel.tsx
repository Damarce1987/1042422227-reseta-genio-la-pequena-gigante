import React, { useState } from 'react';
import { 
  Globe, 
  ShieldCheck, 
  Database, 
  RefreshCw, 
  Activity, 
  Lock, 
  MapPin, 
  Layers, 
  Cpu, 
  FileText, 
  Radio, 
  Sparkles, 
  AlertTriangle,
  Download,
  Server,
  Zap,
  CheckCircle2,
  Sliders,
  Rss
} from 'lucide-react';
import { cn } from '../lib/utils';

export const ProyectoGeodesiaAegisSentinel = () => {
  const [homomorphicEncActive, setHomomorphicEncActive] = useState(true);
  const [activeModule, setActiveModule] = useState<'SENTINEL_APIS' | 'KAFKA_BUS' | 'RICHTER_AFTERSHOCKS' | 'PDF_CSV_REPORTS' | 'EARLY_WARNING'>('SENTINEL_APIS');
  const [seismicMagnitude, setSeismicMagnitude] = useState(5.8);
  const [satelliteSync, setSatelliteSync] = useState<'SENTINEL_1A' | 'SENTINEL_2B' | 'IN_SAR_GEO'>('SENTINEL_1A');
  const [exportingReport, setExportingReport] = useState(false);
  const [reportSuccess, setReportSuccess] = useState<string | null>(null);

  const [geodesiaTelemetry, setGeodesiaTelemetry] = useState({
    sentinelDataStream: 'Flujo Continuo Sentinel-1A InSAR (100 Hz)',
    kafkaBusLatency: '0.04 ms (Apache Kafka Multi-Region Cluster)',
    seismicRichterCalc: 'Magnitud M 5.8 (TimescaleDB PostGIS Geo)',
    earlyWarningSpeed: 'Alerta Temprana en 0.8s (Edge Processing)',
    homomorphicSecurity: 'Encriptación Homomórfica Activa (OpenID)'
  });

  const handleSimulateSeismicEvent = () => {
    const newMag = +(4.2 + Math.random() * 3.5).toFixed(1);
    setSeismicMagnitude(newMag);
    setGeodesiaTelemetry({
      sentinelDataStream: `Sentinel ${satelliteSync}: Ingesta Geoespacial ${(120 + Math.random() * 35).toFixed(0)} MB/s`,
      kafkaBusLatency: `${(0.02 + Math.random() * 0.04).toFixed(3)} ms (Apache Kafka Consumer Group)`,
      seismicRichterCalc: `Magnitud M ${newMag} (PostGIS: ${ (4.120 + Math.random() * 0.05).toFixed(4)}°N, -${(73.800 + Math.random() * 0.05).toFixed(4)}°W)`,
      earlyWarningSpeed: `Ondas P Detección: ${(0.6 + Math.random() * 0.4).toFixed(2)}s (Respuesta Edge)`,
      homomorphicSecurity: 'Firmas Criptográficas Inmutables Verificadas'
    });
  };

  const handleGenerateReport = (type: 'PDF' | 'CSV') => {
    setExportingReport(true);
    setReportSuccess(null);
    setTimeout(() => {
      setExportingReport(false);
      setReportSuccess(`Reporte Técnico ${type} generado con firma criptográfica WGS84 y hash inmutable.`);
    }, 800);
  };

  return (
    <div className="p-6 rounded-3xl border border-emerald-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-600 to-cyan-700 flex items-center justify-center shadow-lg shrink-0">
            <Globe className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Proyecto Geodesia Aegis-Sentinel
            </h3>
            <p className="text-xs text-emerald-400 font-mono">MONITOREO TECTÓNICO INTELIGENTE Y ANÁLISIS SISMOLÓGICO DE ALTA PRECISIÓN EN TIEMPO REAL</p>
          </div>
        </div>

        <button
          onClick={() => setHomomorphicEncActive(!homomorphicEncActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            homomorphicEncActive
              ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Lock className="w-3.5 h-3.5" />
          {homomorphicEncActive ? "CIFRADO HOMOMÓRFICO: ACTIVO" : "CIFRADO: STANDBY"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend Geo', value: 'Next.js 14 + Mapbox GL' },
          { icon: Cpu, label: 'Backend Micro', value: 'Go Microservices (EDA)' },
          { icon: Database, label: 'Bases Geo/Time', value: 'PostGIS + TimescaleDB' },
          { icon: ShieldCheck, label: 'Auth Cifrada', value: 'OAuth2 + Homomorphic' },
          { icon: Server, label: 'Despliegue K8s', value: 'K8s Multi-Region + Terraform' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-emerald-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Interactive Control Panel */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-400" />
            Flujo Satelital Sentinel, Bus Kafka & Alerta Temprana
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['SENTINEL_APIS', 'KAFKA_BUS', 'RICHTER_AFTERSHOCKS', 'PDF_CSV_REPORTS', 'EARLY_WARNING'] as const).map(mod => (
              <button
                key={mod}
                onClick={() => setActiveModule(mod)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  activeModule === mod ? "bg-emerald-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mod === 'SENTINEL_APIS' ? 'APIs Sentinel' : mod === 'KAFKA_BUS' ? 'Bus Kafka' : mod === 'RICHTER_AFTERSHOCKS' ? 'Escala Richter' : mod === 'PDF_CSV_REPORTS' ? 'Reportes PDF/CSV' : 'Alerta Temprana'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-emerald-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-emerald-300 font-bold uppercase">Módulo Seleccionado: {activeModule}</span>
            <span className="text-[10px] text-emerald-400 font-mono">Magnitud Actual: M {seismicMagnitude}</span>
          </div>
          <div className="text-emerald-100/90 leading-relaxed">
            {activeModule === 'SENTINEL_APIS' && "Integración directa con satélites Sentinel de la ESA mediante APIs de flujo continuo e interferometría InSAR en tiempo real."}
            {activeModule === 'KAFKA_BUS' && "Bus de eventos distribuido Apache Kafka para ingestión masiva y resiliente de ondas P y S con aislamiento de réplicas sísmicas."}
            {activeModule === 'RICHTER_AFTERSHOCKS' && "Motores de análisis sismológico de alta resolución para estimación Richter y predicción espacio-temporal de réplicas."}
            {activeModule === 'PDF_CSV_REPORTS' && "Generación automática de reportes técnicos ejecutivos en PDF y exportación estructurada en CSV para organismos de emergencia."}
            {activeModule === 'EARLY_WARNING' && "Sistema de alerta temprana basado en análisis de frecuencia de ondas con latencia inferior a 1 segundo en nodos Edge."}
          </div>
        </div>

        {/* Module Specific Actions */}
        {activeModule === 'RICHTER_AFTERSHOCKS' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-2">
            <div className="flex justify-between text-[11px] font-mono text-emerald-300">
              <span>Ajustar Magnitud de Evento Sísmico:</span>
              <span>M {seismicMagnitude.toFixed(1)} Richter</span>
            </div>
            <input 
              type="range" 
              min="2.0" 
              max="9.0" 
              step="0.1"
              value={seismicMagnitude} 
              onChange={e => setSeismicMagnitude(parseFloat(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>
        )}

        {activeModule === 'SENTINEL_APIS' && (
          <div className="flex items-center justify-between p-2.5 bg-black/30 rounded-lg border border-white/5">
            <span className="text-xs text-white/70 font-mono">Constelación Satelital Activa:</span>
            <div className="flex gap-2">
              {(['SENTINEL_1A', 'SENTINEL_2B', 'IN_SAR_GEO'] as const).map(sat => (
                <button
                  key={sat}
                  onClick={() => setSatelliteSync(sat)}
                  className={cn("px-2.5 py-1 text-[10px] font-mono rounded transition-all", satelliteSync === sat ? "bg-emerald-500 text-black font-bold" : "bg-white/5 text-white/50 hover:text-white")}
                >
                  {sat}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeModule === 'PDF_CSV_REPORTS' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs font-mono text-emerald-300">Generación Automática de Documentos Técnicos:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleGenerateReport('PDF')}
                  disabled={exportingReport}
                  className="px-3 py-1.5 bg-emerald-500/20 hover:bg-emerald-500/40 border border-emerald-500/50 text-emerald-200 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  EXPORTAR PDF
                </button>
                <button
                  onClick={() => handleGenerateReport('CSV')}
                  disabled={exportingReport}
                  className="px-3 py-1.5 bg-cyan-500/20 hover:bg-cyan-500/40 border border-cyan-500/50 text-cyan-200 text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all"
                >
                  <FileText className="w-3.5 h-3.5" />
                  EXPORTAR CSV
                </button>
              </div>
            </div>
            {reportSuccess && (
              <div className="text-[11px] font-mono text-emerald-300 bg-emerald-950/40 p-2 rounded border border-emerald-500/30 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{reportSuccess}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            Telemetría de Sismicidad Tectónica y Flujo Kafka
          </span>
          <button
            onClick={handleSimulateSeismicEvent}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-emerald-500/40 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            CAPTURAR EVENTO SÍSMICO
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Flujo Sentinel</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{geodesiaTelemetry.sentinelDataStream}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Latencia Kafka</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{geodesiaTelemetry.kafkaBusLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Magnitud Richter</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{geodesiaTelemetry.seismicRichterCalc}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Alerta Temprana</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{geodesiaTelemetry.earlyWarningSpeed}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Seguridad Homomórfica</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{geodesiaTelemetry.homomorphicSecurity}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-emerald-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          Roadmap - Proyecto Geodesia Aegis-Sentinel
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70 font-mono">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 1: Ingesta Red</span>
            Topología de red para datos satelitales e ingesta terrestre.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 2: Bus Kafka</span>
            Resiliencia en la captura de sismos y eventos tectónicos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 3: Motores Richter</span>
            Cálculo de réplicas y escala de Richter en tiempo real.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 4: Pipeline Reportes</span>
            Exportación automatizada PDF/CSV con firma criptográfica.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 5: Kubernetes</span>
            Contenedores multiregión escalables ante picos tectónicos.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-emerald-500/10 flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <strong>Event-Driven Architecture (EDA) & Edge Resilience:</strong> Procesamiento descentralizado en el borde que garantiza baja latencia en la detección de ondas sísmicas con estricto aislamiento ético de datos.
        </div>
      </div>
    </div>
  );
};
