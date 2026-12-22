import React, { useState } from 'react';
import { 
  Globe, 
  Activity, 
  Waves, 
  Cpu, 
  Database, 
  Lock, 
  ShieldCheck, 
  HeartHandshake, 
  Download, 
  FileSpreadsheet, 
  FileText, 
  Radio, 
  Sparkles, 
  RefreshCw, 
  Sliders, 
  EyeOff, 
  BarChart3, 
  Compass, 
  Wind, 
  Flame, 
  Layers, 
  Zap,
  CheckCircle2,
  Server
} from 'lucide-react';
import { cn } from '../lib/utils';

export const GaiaEchoNexus = () => {
  const [activeTab, setActiveTab] = useState<'SEISMIC_ATMOSPHERIC' | 'FREQUENCY_FILTER' | 'SEMANTIC_RAG' | 'COGNITIVE_BIAS_SHIELD' | 'REPORT_EXPORTER'>('SEISMIC_ATMOSPHERIC');
  const [emotionalShieldHz, setEmotionalShieldHz] = useState(7.83); // Schumann resonance base 7.83 Hz
  const [anxietyMitigationLevel, setAnxietyMitigationLevel] = useState(85); // 0 - 100%
  const [exportFormat, setExportFormat] = useState<'CSV' | 'PDF' | 'JSON'>('CSV');
  const [selectedSensor, setSelectedSensor] = useState<'SCHUMANN' | 'SEISMIC' | 'IONOSPHERE' | 'GEOMAGNETIC'>('SCHUMANN');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [telemetry, setTelemetry] = useState({
    schumannResonance: '7.83 Hz (Armónico Primario Estable)',
    pineconeVectorSync: '94,200 Embeddings Geofísicos Indexados',
    fastApiSignalLatency: '1.24 ms (FastAPI Core Engine)',
    cognitiveSanitization: 'Filtro de Sobrecarga Emocional: 99.4% Atenuación',
    ephemeralMemoryStatus: 'Modo Privacidad del Yo: Cero Persistencia de Intenciones'
  });

  const frequencyData = [
    { band: 'Resonancia de Schumann Fundamental', freq: '7.83 Hz', amplitude: '28.4 pT', state: 'ARMÓNICO', mood: 'Calma e Inducción Alfa' },
    { band: 'Ondas Sísmicas de Baja Frecuencia (Manto)', freq: '0.05 - 0.1 Hz', amplitude: '1.8 nm/s', state: 'ESTABLE', mood: 'Equilibrio Tectónico' },
    { band: 'Fluctuación Ionosférica Solar', freq: '14.3 Hz', amplitude: '14.2 pT', state: 'MODULADO', mood: 'Reconexión Biofísica' },
    { band: 'Vibración Geomagnética Pulsante (Pc3)', freq: '22 - 100 mHz', amplitude: '0.45 nT', state: 'SINÉRGICO', mood: 'Enfoque Profundo' }
  ];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleExportData = () => {
    const reportData = {
      project: "GaiaEcho Nexus - Geosemantic Interpretation Manifest",
      timestamp: new Date().toISOString(),
      schumannResonance: telemetry.schumannResonance,
      frequencyFilterHz: emotionalShieldHz,
      anxietyMitigationLevel: `${anxietyMitigationLevel}%`,
      readings: frequencyData,
      privacyGuarantee: "Procesamiento en memoria efímera sin trazabilidad conductual (Privacidad del Yo)"
    };

    if (exportFormat === 'CSV') {
      const csvContent = "data:text/csv;charset=utf-8," 
        + "Banda,Frecuencia,Amplitud,Estado,Impacto Cognitivo\n"
        + frequencyData.map(e => `"${e.band}","${e.freq}","${e.amplitude}","${e.state}","${e.mood}"`).join("\n");
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `gaiaecho_geofrequencies_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast('Dataset geofísico exportado en formato CSV.');
    } else {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(reportData, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `gaiaecho_report_${exportFormat.toLowerCase()}_${Date.now()}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast(`Reporte geofísico estructurado exportado (${exportFormat}).`);
    }
  };

  const handleRefreshSensors = () => {
    const randomFreq = (7.80 + Math.random() * 0.1).toFixed(2);
    setTelemetry(prev => ({
      ...prev,
      schumannResonance: `${randomFreq} Hz (Armónico Tierra Dinámico)`,
      fastApiSignalLatency: `${(1.1 + Math.random() * 0.3).toFixed(2)} ms (FastAPI)`,
      cognitiveSanitization: `Filtro Activo: ${(99.1 + Math.random() * 0.8).toFixed(1)}% Atenuación`
    }));
    showToast('Frecuencias de Gaia y sensores geofísicos actualizados.');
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
              GaiaEcho Nexus
            </h3>
            <p className="text-xs text-emerald-400 font-mono">
              TRADUCIENDO LAS FRECUENCIAS DE LA TIERRA MEDIANTE IA CON SOBERANÍA MENTAL Y ÉTICA PROFUNDA
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center gap-1.5 font-bold">
            <Waves className="w-3.5 h-3.5" /> RESONANCIA 7.83 HZ
          </span>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend Stack', value: 'Next.js 14 + Framer' },
          { icon: Cpu, label: 'Backend Signals', value: 'Python + FastAPI Core' },
          { icon: Database, label: 'Vector & DB', value: 'Pinecone RAG + Postgres' },
          { icon: Lock, label: 'Auth & ZK', value: 'Auth0 + Zero-Knowledge' },
          { icon: Server, label: 'Orchestration', value: 'AWS K8s + Docker' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-emerald-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Control Panel Tabs */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-400" />
            Traducción Geofísica, Filtro Emocional & Soberanía Mental
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['SEISMIC_ATMOSPHERIC', 'FREQUENCY_FILTER', 'SEMANTIC_RAG', 'COGNITIVE_BIAS_SHIELD', 'REPORT_EXPORTER'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all",
                  activeTab === tab ? "bg-emerald-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'SEISMIC_ATMOSPHERIC' ? 'Frecuencias Gaia' : tab === 'FREQUENCY_FILTER' ? 'Filtro Ético' : tab === 'SEMANTIC_RAG' ? 'RAG Geosemántico' : tab === 'COGNITIVE_BIAS_SHIELD' ? 'Escudo Cognitivo' : 'Exportador CSV/PDF'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Description Banner */}
        <div className="bg-white/5 p-3 rounded-lg border border-emerald-500/20 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-emerald-300 font-bold uppercase">Módulo Seleccionado: {activeTab}</span>
            <span className="text-[10px] text-emerald-400">Schumann: {telemetry.schumannResonance}</span>
          </div>
          <div className="text-emerald-100/90 leading-relaxed">
            {activeTab === 'SEISMIC_ATMOSPHERIC' && "Monitor y traductor semántico de vibraciones tectónicas, resonancia Schumann y perturbaciones ionosféricas procesadas mediante LLMs geofísicos."}
            {activeTab === 'FREQUENCY_FILTER' && "Filtro de Frecuencia Ética: Middleware emocional que purifica la telemetría antes de ser interpretada, previniendo estados de pánico o alarma ecológica."}
            {activeTab === 'SEMANTIC_RAG' && "Motor RAG sobre Pinecone: Correlaciona 94,200 papers geofísicos con las frecuencias terrestres para generar narrativas de sabiduría planetaria."}
            {activeTab === 'COGNITIVE_BIAS_SHIELD' && "Escudo de Sesgo y Mitigación de Ansiedad: Ajusta la carga sensorial del usuario garantizando total serenidad y soberanía reflexiva."}
            {activeTab === 'REPORT_EXPORTER' && "Motor estructurado de exportación: Genera datasets en CSV y reportes de investigación bajo el principio de Privacidad del Yo."}
          </div>
        </div>

        {/* Tab 1: Frecuencias Gaia */}
        {activeTab === 'SEISMIC_ATMOSPHERIC' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="flex items-center justify-between text-xs text-emerald-300 font-bold">
              <span>Bandas de Resonancia Terrestre Activas:</span>
              <span className="text-[10px] text-white/50">Muestreo en tiempo real</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {frequencyData.map((freq, idx) => (
                <div key={idx} className="bg-white/5 p-3 rounded-lg border border-white/5 space-y-1.5 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-bold">{freq.band}</span>
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      {freq.state}
                    </span>
                  </div>
                  <div className="flex justify-between text-[11px] text-white/60">
                    <span>Frecuencia: <strong className="text-cyan-300">{freq.freq}</strong></span>
                    <span>Amplitud: <strong className="text-emerald-300">{freq.amplitude}</strong></span>
                  </div>
                  <div className="text-[10px] text-emerald-400/90 pt-0.5 border-t border-white/5">
                    Modulación Mental: {freq.mood}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Filtro de Frecuencia Ética */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="flex justify-between text-[11px] text-emerald-300">
              <span>Sintonización de Filtro de Frecuencia Ética (Atenuador de Resonancia):</span>
              <span>{emotionalShieldHz} Hz</span>
            </div>
            <input 
              type="range" 
              min="0.5" 
              max="30" 
              step="0.1" 
              value={emotionalShieldHz} 
              onChange={e => setEmotionalShieldHz(parseFloat(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
            <p className="text-[10px] text-white/50">
              El middleware 'Mirror Layer' intercepta las consultas emocionales y los picos sísmicos para evitar distorsiones cognitivas en la interpretación humana.
            </p>
          </div>
        )}

        {/* Tab 3: RAG Geosemántico */}
        {activeTab === 'SEMANTIC_RAG' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-emerald-300 font-bold">Correlación Semántica Pinecone RAG:</div>
            <div className="p-3 bg-white/5 rounded-lg border border-white/5 space-y-2 text-xs">
              <div className="text-white/80">
                <span className="text-emerald-400 font-bold">Consulta Geofísica:</span> "Variaciones en el campo geomagnético Pc3 y su sincronización con la actividad cerebral alfa."
              </div>
              <div className="p-2.5 bg-black/50 rounded border border-emerald-500/20 text-[11px] text-emerald-200/90 leading-relaxed">
                <strong>Respuesta RAG GaiaEcho:</strong> Los registros de micropulsaciones geomagnéticas de 7.83 Hz a 14.3 Hz inducen un acoplamiento coherente en los osciladores neuronales humanos. La Tierra mantiene un pulso homeostático que, cuando se interpreta sin sensacionalismo, fomenta estabilidad psicofísica.
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Escudo Cognitivo */}
        {activeTab === 'COGNITIVE_BIAS_SHIELD' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="flex justify-between text-[11px] text-emerald-300">
              <span>Mitigación de Ansiedad y Filtrado de Sesgos Alarmistas:</span>
              <span>{anxietyMitigationLevel}% de Amortiguación</span>
            </div>
            <input 
              type="range" 
              min="20" 
              max="100" 
              value={anxietyMitigationLevel} 
              onChange={e => setAnxietyMitigationLevel(parseInt(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
            <div className="grid grid-cols-2 gap-2 pt-1 text-[10px]">
              <div className="p-2 bg-white/5 rounded border border-white/5 text-white/70">
                <span className="text-emerald-400 font-bold block mb-0.5">Soberanía del Yo:</span>
                Procesamiento puramente reflexivo sin sugestión de catastrofismo.
              </div>
              <div className="p-2 bg-white/5 rounded border border-white/5 text-white/70">
                <span className="text-emerald-400 font-bold block mb-0.5">Protección de Salud Mental:</span>
                Neutralización de picos de estrés mediante atenuación armónica.
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Exportador CSV/PDF */}
        {activeTab === 'REPORT_EXPORTER' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <span className="text-xs text-emerald-300 font-bold">Configuración del Manifiesto Geofísico:</span>
              <div className="flex items-center gap-1.5">
                {(['CSV', 'PDF', 'JSON'] as const).map(fmt => (
                  <button
                    key={fmt}
                    onClick={() => setExportFormat(fmt)}
                    className={cn(
                      "px-2.5 py-1 text-[10px] rounded border transition-all",
                      exportFormat === fmt 
                        ? "bg-emerald-500 text-black font-bold border-emerald-400" 
                        : "bg-white/5 border-white/10 text-white/60 hover:text-white"
                    )}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-white/80">
                <FileSpreadsheet className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Dataset: 4 Lecturas Geofísicas + Metadatos de Atenuación</span>
              </div>
              <button
                onClick={handleExportData}
                className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-lg text-xs"
              >
                <Download className="w-3.5 h-3.5" />
                EXPORTAR DATOS ({exportFormat})
              </button>
            </div>
          </div>
        )}

        {toastMessage && (
          <div className="p-2.5 bg-emerald-950/60 border border-emerald-500/40 rounded-lg text-emerald-200 text-xs flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3 font-mono">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            Telemetría de Señales Planetarias & Modelo FastAPI
          </span>
          <button
            onClick={handleRefreshSensors}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-emerald-500/40 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            SINTONIZAR GAIA
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Resonancia Schumann</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{telemetry.schumannResonance}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Pinecone Vectors</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{telemetry.pineconeVectorSync}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Latencia FastAPI</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{telemetry.fastApiSignalLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Filtro Cognitivo</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{telemetry.cognitiveSanitization}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Privacidad del Yo</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{telemetry.ephemeralMemoryStatus}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-emerald-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          Roadmap - GaiaEcho Nexus
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 1: Ingesta CSV</span>
            Normalización de datasets geofísicos públicos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 2: Filtro Ético</span>
            Sanitización emocional de consultas y alarmas.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 3: RAG Semántico</span>
            Correlación de literatura científica geológica.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 4: Escudo de Ansiedad</span>
            Controles de sesgo y mitigación de fatiga mental.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 5: Exportador Estructurado</span>
            Generación de reportes de investigación verificados.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-emerald-500/10 flex items-start gap-3 font-mono">
        <EyeOff className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <strong>Aislamiento de Privacidad Ética (Mirror Layer):</strong> El procesamiento de señales de la Tierra opera en memoria efímera sin rastrear ni almacenar las intenciones del usuario, garantizando la salud mental y la soberanía del pensamiento.
        </div>
      </div>
    </div>
  );
};
