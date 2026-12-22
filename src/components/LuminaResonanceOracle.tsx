import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Radio, Shield, FileCheck, Sliders, Lock, Cpu, Eye, EyeOff,
  Activity, CheckCircle, AlertCircle, FileText, Database, Server,
  Download, RefreshCw, BarChart2, Layers, Search, Sparkles,
  Zap, HardDrive, Key, Compass, ShieldAlert, GitBranch, Terminal,
  Share2, Award, Scale, Trash2, CheckCircle2, ChevronRight, Play, Pause
} from 'lucide-react';
import { MirrorClearingEffect } from './MirrorClearingEffect';

interface ResonancePattern {
  id: string;
  name: string;
  frequencyKhz: number;
  qFactor: number;
  phaseShiftDeg: number;
  snrDb: number;
  origin: 'Ionospheric' | 'Lithospheric' | 'Bioelectromagnetic' | 'Anomalous';
  scientificValidation: 'EPOS Certificado' | 'En Validación FFT' | 'Calibrado Lab';
  fairClassification: 'FAIRmat Abierto' | 'Patente Industrial Protegida' | 'Custodia Restringida';
  sha256Hash: string;
}

const ENTERPRISE_PATTERNS: ResonancePattern[] = [
  { 
    id: 'LRO-EM-001', 
    name: 'Cavidad Schumann Modulada (Modo Fundamental)', 
    frequencyKhz: 7.83, 
    qFactor: 16.4, 
    phaseShiftDeg: 11.2, 
    snrDb: 34.2,
    origin: 'Ionospheric', 
    scientificValidation: 'EPOS Certificado',
    fairClassification: 'FAIRmat Abierto',
    sha256Hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
  },
  { 
    id: 'LRO-EM-002', 
    name: 'Frecuencia Piezoeléctrica Litosférica (Falla San Andrés)', 
    frequencyKhz: 42.15, 
    qFactor: 32.1, 
    phaseShiftDeg: 44.8, 
    snrDb: 28.7,
    origin: 'Lithospheric', 
    scientificValidation: 'EPOS Certificado',
    fairClassification: 'Patente Industrial Protegida',
    sha256Hash: '7d793037a0760186574b0282f2f435e7b1e50774690f697e4ace4d4ef0a85c21'
  },
  { 
    id: 'LRO-EM-003', 
    name: 'Microoscilación Bioelectromagnética Celular Reflejada', 
    frequencyKhz: 14.88, 
    qFactor: 58.2, 
    phaseShiftDeg: -12.4, 
    snrDb: 22.1,
    origin: 'Bioelectromagnetic', 
    scientificValidation: 'En Validación FFT',
    fairClassification: 'Custodia Restringida',
    sha256Hash: '2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae'
  },
  { 
    id: 'LRO-EM-004', 
    name: 'Armónico VLF Trans-Ionosférico Anomalous-X', 
    frequencyKhz: 21.40, 
    qFactor: 74.0, 
    phaseShiftDeg: 89.1, 
    snrDb: 41.5,
    origin: 'Anomalous', 
    scientificValidation: 'Calibrado Lab',
    fairClassification: 'FAIRmat Abierto',
    sha256Hash: 'fcde2b2edba56bf408601fb721fe9b5c338d10ee429ea04fae5511b68fbf8fb9'
  }
];

export const LuminaResonanceOracle: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'telemetry' | 'mirror' | 'filter' | 'privacy' | 'epos' | 'fair' | 'roadmap'>('telemetry');
  
  // Real-time telemetry simulation
  const [telemetryStreaming, setTelemetryStreaming] = useState<boolean>(true);
  const [frequencyKhz, setFrequencyKhz] = useState<number>(7.83);
  const [bandwidthKhz, setBandwidthKhz] = useState<number>(25.0);
  const [qFactorThreshold, setQFactorThreshold] = useState<number>(24);
  const [notchFilter50Hz, setNotchFilter50Hz] = useState<boolean>(true);
  const [notchVlfMilitary, setNotchVlfMilitary] = useState<boolean>(true);

  // Sovereignty switch: frequency filter active or bypassed
  const [frequencyFilterActive, setFrequencyFilterActive] = useState<boolean>(true);
  const [purgeTriggered, setPurgeTriggered] = useState<boolean>(false);
  const [actingAsMirrorActive, setActingAsMirrorActive] = useState<boolean>(true);
  const [zkpVerified, setZkpVerified] = useState<boolean>(true);

  // Selected pattern
  const [patterns, setPatterns] = useState<ResonancePattern[]>(ENTERPRISE_PATTERNS);
  const [selectedPattern, setSelectedPattern] = useState<ResonancePattern>(ENTERPRISE_PATTERNS[0]);
  const [notification, setNotification] = useState<string | null>(null);

  // Live FFT spectrum bar arrays (32 points)
  const [fftSpectrum, setFftSpectrum] = useState<number[]>(() =>
    Array.from({ length: 32 }, (_, i) => Math.sin(i * 0.35) * 35 + 48)
  );

  // Simulated metrics
  const [metrics, setMetrics] = useState({
    ingestRate: '1.82 GB/s',
    tokioLatency: '0.14 ms',
    fftThroughput: '128k pts/s',
    timescaleRows: '48.9M series',
    minioEncryptedSize: '1.42 TB',
    zkpAttestations: '14,280 proofs',
    activePeers: 18
  });

  // Telemetry stream generator
  useEffect(() => {
    if (!telemetryStreaming) return;
    const interval = setInterval(() => {
      const offset = Date.now() * 0.0025;
      setFftSpectrum(() =>
        Array.from({ length: 32 }, (_, i) => {
          const base = Math.sin(i * 0.38 + offset) * 28 + 45;
          const noise = (Math.random() - 0.5) * (frequencyFilterActive ? 4 : 18);
          return Math.max(8, Math.min(95, Math.round(base + noise)));
        })
      );
      setMetrics(prev => ({
        ...prev,
        ingestRate: (1.75 + Math.random() * 0.15).toFixed(2) + ' GB/s',
        tokioLatency: (0.12 + Math.random() * 0.04).toFixed(2) + ' ms',
        activePeers: 18 + Math.floor(Math.random() * 3)
      }));
    }, 700);

    return () => clearInterval(interval);
  }, [telemetryStreaming, frequencyFilterActive]);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 4500);
  };

  const handleInstantPurge = () => {
    setPurgeTriggered(true);
    showNotification('Soberanía Criptográfica: Telemetría en buffer volátil purgada instantáneamente. Cero retención persistida.');
    setTimeout(() => setPurgeTriggered(false), 2000);
  };

  return (
    <div id="lumina-resonance-oracle-root" className="w-full rounded-2xl bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border border-indigo-500/30 p-5 md:p-8 shadow-2xl text-slate-100 font-sans relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -z-0" />

      {/* Fluid Mirror Clearing Effect for Frequency Purges */}
      <MirrorClearingEffect 
        isTriggered={purgeTriggered} 
        themeColor="violet" 
        label="Soberanía Total: Purga Instantánea de Flujo EM en Buffer"
      />

      {/* Header bar */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 uppercase tracking-wider">
              Lumina Enterprise
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-purple-500/15 text-purple-300 border border-purple-500/30">
              Rust Tokio + Axum / FastAPI FFT
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              TimescaleDB + MinIO AES-256-GCM
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              mTLS SPIFFE/SPIRE Zero-Trust
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white mt-2 flex items-center gap-3">
            <Radio className="w-7 h-7 text-indigo-400 animate-pulse" />
            Lumina Resonance Oracle
          </h2>
          <p className="text-xs md:text-sm text-slate-400 mt-1 max-w-3xl">
            Infraestructura enterprise para telemetría electromagnética, trazabilidad científica inmutable y soberanía bioética <span className="text-indigo-300 font-semibold">Acting as a Mirror</span>.
          </p>
        </div>

        {/* Global Control Switches */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={() => {
              setActingAsMirrorActive(!actingAsMirrorActive);
              showNotification(actingAsMirrorActive ? 'Modo Mirror Desactivado: Cambiando a vista directa de laboratorio.' : 'Modo Mirror Activo: Garantizada la no emisión de dictámenes clínicos directos.');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium flex items-center gap-1.5 border transition-all cursor-pointer ${
              actingAsMirrorActive
                ? 'bg-indigo-950/80 text-indigo-300 border-indigo-500/50 shadow-sm'
                : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-white'
            }`}
          >
            {actingAsMirrorActive ? <EyeOff className="w-3.5 h-3.5 text-indigo-400" /> : <Eye className="w-3.5 h-3.5" />}
            Mirror: {actingAsMirrorActive ? 'BLINDADO' : 'ESTÁNDAR'}
          </button>

          <button
            onClick={() => setTelemetryStreaming(!telemetryStreaming)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium flex items-center gap-1.5 border transition-all cursor-pointer ${
              telemetryStreaming
                ? 'bg-purple-950/80 text-purple-300 border-purple-500/50'
                : 'bg-amber-950/80 text-amber-300 border-amber-500/50'
            }`}
          >
            {telemetryStreaming ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {telemetryStreaming ? 'Telemetría: ONLINE' : 'Telemetría: PAUSA'}
          </button>

          <button
            onClick={handleInstantPurge}
            className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-500/40 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Purga Soberana
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="relative z-10 flex flex-wrap items-center gap-1.5 mt-5 border-b border-slate-800 pb-3">
        {[
          { id: 'telemetry', label: 'Telemetría EM & FFT', icon: Radio },
          { id: 'mirror', label: 'Acting as a Mirror', icon: EyeOff },
          { id: 'filter', label: 'Filtro de Frecuencia', icon: Sliders },
          { id: 'privacy', label: 'Privacidad del Yo (ZKP)', icon: Lock },
          { id: 'epos', label: 'Trazabilidad EPOS', icon: FileCheck },
          { id: 'fair', label: 'Gestor FAIR & Patentes', icon: Scale },
          { id: 'roadmap', label: 'Roadmap Enterprise 2026', icon: GitBranch },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                isActive
                  ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-500/50 shadow-md font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Notification Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="relative z-20 mt-3 p-3 bg-indigo-950/95 border border-indigo-500/50 rounded-lg text-xs font-mono text-indigo-200 flex items-center justify-between shadow-lg"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>{notification}</span>
            </div>
            <button 
              onClick={() => setNotification(null)}
              className="text-slate-400 hover:text-white text-xs ml-4 cursor-pointer"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Tab Content Panels */}
      <div className="relative z-10 mt-6 space-y-6">
        
        {/* TAB 1: TELEMETRÍA EM & FFT */}
        {activeTab === 'telemetry' && (
          <div className="space-y-6">
            {/* Live Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { label: 'Ingesta Tokio/Axum', val: metrics.ingestRate, icon: Zap, color: 'text-amber-400' },
                { label: 'Latencia In-Memory', val: metrics.tokioLatency, icon: Activity, color: 'text-emerald-400' },
                { label: 'Cálculo FFT', val: metrics.fftThroughput, icon: Cpu, color: 'text-indigo-400' },
                { label: 'TimescaleDB Series', val: metrics.timescaleRows, icon: Database, color: 'text-cyan-400' },
                { label: 'MinIO Cifrado', val: metrics.minioEncryptedSize, icon: HardDrive, color: 'text-purple-400' },
                { label: 'Atestaciones ZKP', val: metrics.zkpAttestations, icon: Shield, color: 'text-teal-400' },
              ].map((m, idx) => (
                <div key={idx} className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-[11px] font-mono">{m.label}</span>
                    <m.icon className={`w-3.5 h-3.5 ${m.color}`} />
                  </div>
                  <div className="text-sm md:text-base font-bold text-white font-mono">{m.val}</div>
                </div>
              ))}
            </div>

            {/* FFT Live Spectrogram & Controls */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 md:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm md:text-base font-bold text-white flex items-center gap-2">
                    <BarChart2 className="w-4 h-4 text-indigo-400" />
                    Espectrograma FFT en Tiempo Real (WebSockets Stream)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Descomposición armónica de sub-bandas EM (0.1 Hz – 100 kHz) con mitigación de sesgos.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                    Frecuencia Central: {frequencyKhz.toFixed(2)} kHz
                  </span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-purple-500/15 text-purple-300 border border-purple-500/30">
                    Ancho de Banda: {bandwidthKhz.toFixed(1)} kHz
                  </span>
                </div>
              </div>

              {/* Spectral Bars */}
              <div className="bg-slate-950/90 p-4 rounded-xl border border-slate-800/80">
                <div className="h-36 flex items-end gap-1 sm:gap-1.5 justify-between">
                  {fftSpectrum.map((val, idx) => {
                    const isPeak = val > 70;
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1 group relative">
                        <div 
                          style={{ height: `${val}%` }}
                          className={`w-full rounded-t transition-all duration-300 ${
                            isPeak 
                              ? 'bg-gradient-to-t from-indigo-600 via-purple-500 to-cyan-300 shadow-[0_0_8px_rgba(129,140,248,0.7)]' 
                              : 'bg-gradient-to-t from-slate-800 to-indigo-600/70'
                          }`}
                        />
                        <span className="text-[9px] font-mono text-slate-500 hidden sm:inline">
                          {idx % 4 === 0 ? `${(idx * 3.1).toFixed(0)}k` : ''}
                        </span>
                        {/* Hover Tooltip */}
                        <div className="absolute -top-7 hidden group-hover:block z-30 bg-slate-800 text-[10px] font-mono text-cyan-300 px-1.5 py-0.5 rounded border border-slate-700 pointer-events-none whitespace-nowrap">
                          Bin {idx}: {val}% ({(idx * 3.12).toFixed(1)} kHz)
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>0.1 kHz (VLF Sub-ionosférico)</span>
                  <span>Harmónico Central {frequencyKhz} kHz</span>
                  <span>100 kHz (Borde HF)</span>
                </div>
              </div>

              {/* Detected Anomalous Patterns Table */}
              <div className="pt-2">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                  Resonancias Espectrales Catalogadas en Streaming
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {patterns.map(pat => {
                    const isSelected = selectedPattern.id === pat.id;
                    return (
                      <div
                        key={pat.id}
                        onClick={() => setSelectedPattern(pat)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-indigo-950/60 border-indigo-500/70 shadow-md'
                            : 'bg-slate-950/50 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="text-[10px] font-mono text-indigo-400 font-bold">{pat.id}</span>
                            <h5 className="text-xs font-bold text-white mt-0.5">{pat.name}</h5>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                            pat.origin === 'Ionospheric' ? 'bg-cyan-950/60 text-cyan-300 border-cyan-500/30' :
                            pat.origin === 'Lithospheric' ? 'bg-amber-950/60 text-amber-300 border-amber-500/30' :
                            pat.origin === 'Bioelectromagnetic' ? 'bg-purple-950/60 text-purple-300 border-purple-500/30' :
                            'bg-rose-950/60 text-rose-300 border-rose-500/30'
                          }`}>
                            {pat.origin}
                          </span>
                        </div>

                        <div className="mt-2 grid grid-cols-3 gap-2 text-[11px] font-mono text-slate-400">
                          <div>Freq: <span className="text-slate-200">{pat.frequencyKhz} kHz</span></div>
                          <div>Factor Q: <span className="text-slate-200">{pat.qFactor}</span></div>
                          <div>SNR: <span className="text-slate-200">{pat.snrDb} dB</span></div>
                        </div>

                        <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono">
                          <span className="text-slate-400 truncate max-w-[180px]">SHA: {pat.sha256Hash.substring(0, 14)}...</span>
                          <span className="text-emerald-400 font-semibold">{pat.scientificValidation}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ACTING AS A MIRROR */}
        {activeTab === 'mirror' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <EyeOff className="w-5 h-5 text-indigo-400" />
                    Módulo 'Acting as a Mirror': Neutralidad Bioética Sin Diagnóstico
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-2xl">
                    Abstracción algorítmica diseñada para reflejar correlaciones espectrales objetivas sin emitir dictámenes, prescripciones ni diagnósticos clínicos directos.
                  </p>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono">
                  Certificación GDPR / EDPB 1/2026
                </div>
              </div>

              {/* Principles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold font-mono">
                    <Scale className="w-4 h-4 text-indigo-400" />
                    PRINCIPIO 1: REFLEJO PASIVO
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    El oráculo no emite juicios médicos. Las correlaciones electromagnéticas se presentan exclusivamente como distribuciones espectrales de energía, densidad espectral de potencia y fase relativa.
                  </p>
                  <div className="text-[11px] font-mono text-emerald-400 pt-1">
                    ✓ Sin clasificación de patologías
                  </div>
                </div>

                <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-purple-300 text-xs font-bold font-mono">
                    <Lock className="w-4 h-4 text-purple-400" />
                    PRINCIPIO 2: DESACOPLAMIENTO COGNITIVO
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Cualquier registro que coincida con patrones cerebrales o intencionales es transformado a vectores de frecuencia normalizados antes de salir de la memoria volátil en Rust.
                  </p>
                  <div className="text-[11px] font-mono text-emerald-400 pt-1">
                    ✓ Cero retención de intenciones
                  </div>
                </div>

                <div className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold font-mono">
                    <Shield className="w-4 h-4 text-cyan-400" />
                    PRINCIPIO 3: RECTITUD ÉTICA INMUTABLE
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Las atestaciones de los experimentos se firman criptográficamente para auditorías científicas de replicabilidad, garantizando que el sujeto nunca sea identificado como objeto de experimentación no consentida.
                  </p>
                  <div className="text-[11px] font-mono text-emerald-400 pt-1">
                    ✓ Trazabilidad en TimescaleDB
                  </div>
                </div>
              </div>

              {/* Interactive Mirror Reflection Chamber */}
              <div className="bg-slate-950/90 border border-slate-800 p-5 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-mono uppercase">
                    Cámara de Reflejo Espectral Activa
                  </span>
                  <span className="text-xs font-mono text-indigo-400">
                    Patrón Enlazado: {selectedPattern.name}
                  </span>
                </div>
                
                <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs text-slate-400">Dato Crudo Recibido:</div>
                    <div className="text-xs font-mono text-slate-200">
                      Entrada analógica EM a {selectedPattern.frequencyKhz} kHz (Fase: {selectedPattern.phaseShiftDeg}°)
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-indigo-400 hidden md:block" />
                  <div className="space-y-1">
                    <div className="text-xs text-indigo-400 font-semibold">Reflejo Espectral Objetivo (Mirror):</div>
                    <div className="text-xs font-mono text-emerald-300">
                      |Ψ_em| = A·cos(2π·{selectedPattern.frequencyKhz}k·t + Φ) [Sin etiquetado diagnóstico]
                    </div>
                  </div>
                  <button
                    onClick={() => showNotification('Reflejo de resonancia verificado: Ningún biomarcador personal persistido en TimescaleDB.')}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium font-mono cursor-pointer transition-colors shrink-0"
                  >
                    Verificar Neutralidad
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FILTRO DE FRECUENCIA CON SOBERANÍA TOTAL */}
        {activeTab === 'filter' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Sliders className="w-5 h-5 text-indigo-400" />
                    Filtro de Frecuencia con Soberanía Total
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Conmutador criptográfico del usuario para modular, pausar o purgar flujos de telemetría de forma granular e instantánea.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setFrequencyFilterActive(!frequencyFilterActive);
                      showNotification(`Filtro de Frecuencia ${!frequencyFilterActive ? 'ACTIVADO: Supresión de ruido y soberanía activa.' : 'DESACTIVADO: Flujo directo sin atenuación.'}`);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer ${
                      frequencyFilterActive
                        ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50 shadow-md'
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    Filtro: {frequencyFilterActive ? 'HABILITADO' : 'BYPASS'}
                  </button>
                </div>
              </div>

              {/* Sliders & Toggles */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Frequency Center Slider */}
                <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-300 font-medium">Frecuencia de Sintonización EM</span>
                    <span className="text-indigo-400 font-mono font-bold text-sm">{frequencyKhz.toFixed(2)} kHz</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="60.0"
                    step="0.1"
                    value={frequencyKhz}
                    onChange={(e) => setFrequencyKhz(Number(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>0.5 kHz (Extremo VLF)</span>
                    <span>Schumann (7.83)</span>
                    <span>60 kHz (LF Superior)</span>
                  </div>
                </div>

                {/* Q-Factor Selectivity Slider */}
                <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-300 font-medium">Factor de Selectividad Q (Resonancia)</span>
                    <span className="text-purple-400 font-mono font-bold text-sm">{qFactorThreshold}</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    value={qFactorThreshold}
                    onChange={(e) => setQFactorThreshold(Number(e.target.value))}
                    className="w-full accent-purple-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>Banda Ancha (5)</span>
                    <span>Estándar (24)</span>
                    <span>Ultra-Selectivo (100)</span>
                  </div>
                </div>
              </div>

              {/* Industrial Notch Filters & Purge Command */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-950/70 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white block">Notch 50/60 Hz</span>
                    <span className="text-[11px] text-slate-400">Atenuación red eléctrica</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={notchFilter50Hz}
                    onChange={(e) => setNotchFilter50Hz(e.target.checked)}
                    className="w-4 h-4 accent-indigo-500 cursor-pointer"
                  />
                </div>

                <div className="bg-slate-950/70 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-white block">Balizas Militares VLF</span>
                    <span className="text-[11px] text-slate-400">Supresión 18–24 kHz</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={notchVlfMilitary}
                    onChange={(e) => setNotchVlfMilitary(e.target.checked)}
                    className="w-4 h-4 accent-purple-500 cursor-pointer"
                  />
                </div>

                <div className="bg-rose-950/40 p-3.5 rounded-xl border border-rose-500/30 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-rose-300 block">Purga Criptográfica</span>
                    <span className="text-[11px] text-rose-400/80">Vaciado instantáneo de RAM</span>
                  </div>
                  <button
                    onClick={handleInstantPurge}
                    className="px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold font-mono transition-colors cursor-pointer"
                  >
                    PURGAR
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CAPA DE PRIVACIDAD DEL 'YO' (zk-SNARKs) */}
        {activeTab === 'privacy' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Lock className="w-5 h-5 text-indigo-400" />
                    Capa de Privacidad del 'Yo' con zk-SNARKs
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Verificación matemática sin revelación: validez científica probada sin persistir intenciones cognitivas ni biomarcadores identificables.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Prueba Groth16 Verificada
                </span>
              </div>

              {/* ZKP Circuit Schema */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-3">
                  <span className="text-xs font-bold text-indigo-300 font-mono uppercase block">
                    Entradas Privadas (Blindadas en el Cliente)
                  </span>
                  <div className="space-y-2 text-xs font-mono text-slate-300">
                    <div className="p-2 bg-slate-900 rounded border border-slate-800 flex justify-between">
                      <span className="text-slate-400">Identidad del Sujeto:</span>
                      <span className="text-rose-400">[NUNCA TRANSMITIDO / ZERO-KNOWLEDGE]</span>
                    </div>
                    <div className="p-2 bg-slate-900 rounded border border-slate-800 flex justify-between">
                      <span className="text-slate-400">Señal EEG/EM Cruda:</span>
                      <span className="text-amber-300">Ofuscada localmente en Wasm</span>
                    </div>
                    <div className="p-2 bg-slate-900 rounded border border-slate-800 flex justify-between">
                      <span className="text-slate-400">Intención Cognitiva:</span>
                      <span className="text-emerald-400">[SIN ALMACENAMIENTO]</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-3">
                  <span className="text-xs font-bold text-purple-300 font-mono uppercase block">
                    Salidas Públicas (Verificables por Terceros)
                  </span>
                  <div className="space-y-2 text-xs font-mono text-slate-300">
                    <div className="p-2 bg-slate-900 rounded border border-slate-800 flex justify-between">
                      <span className="text-slate-400">Hash de Validez Espectral:</span>
                      <span className="text-cyan-300">0x7f4e...c901</span>
                    </div>
                    <div className="p-2 bg-slate-900 rounded border border-slate-800 flex justify-between">
                      <span className="text-slate-400">Atributo Frecuencia:</span>
                      <span className="text-white">{selectedPattern.frequencyKhz} kHz ± 0.05</span>
                    </div>
                    <div className="p-2 bg-slate-900 rounded border border-slate-800 flex justify-between">
                      <span className="text-slate-400">Certificado zk-SNARK:</span>
                      <span className="text-emerald-400">SNARK_PROOF_VALID (Keycloak)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Proof generator banner */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-950/40 via-purple-950/30 to-slate-900 border border-indigo-500/30 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-xs">
                  <span className="font-bold text-white block">Atestación de Privacidad del 'Yo' Activa</span>
                  <span className="text-slate-400">Cumplimiento estricto de no intrusión en la psique del usuario bajo la directiva ética Lumina.</span>
                </div>
                <button
                  onClick={() => {
                    setZkpVerified(true);
                    showNotification('Circuito zk-SNARK ejecutado exitosamente. Certificado criptográfico generado.');
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-medium transition-colors cursor-pointer shrink-0"
                >
                  Regenerar Prueba ZKP
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: TRAZABILIDAD CIENTÍFICA ESTILO EPOS */}
        {activeTab === 'epos' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-indigo-400" />
                    Pipeline de Trazabilidad Científica Estilo EPOS
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Metadatos reproducibles, linaje de transformación de datos crudos a procesados, sellado de tiempo ISO 8601 y firmas SHA-256.
                  </p>
                </div>
                <span className="px-3 py-1 rounded bg-indigo-950 border border-indigo-500/40 text-xs font-mono text-indigo-300">
                  Estándar EPOS-GeoRes v2.4
                </span>
              </div>

              {/* Pipeline Steps */}
              <div className="space-y-3 pt-1">
                {[
                  {
                    step: '01',
                    name: 'Ingesta de Señal Analógica y Digitalización',
                    tech: 'Rust Tokio Gateway (Latencia: 0.14 ms)',
                    artifact: 'raw_em_signal_buffer.bin',
                    sha: 'a1b2c3d4e5f607182930415263748596a7b8c9d0e1f2a3b4c5d6e7f8091a2b3c',
                    status: 'Completado'
                  },
                  {
                    step: '02',
                    name: 'Transformada Rápida de Fourier (FFT) & Filtros Pasabanda',
                    tech: 'FastAPI / Python Scipy / NumPy Kernel',
                    artifact: 'fft_harmonics_matrix_v1.parquet',
                    sha: 'f8e7d6c5b4a392817061524334251607a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6',
                    status: 'Completado'
                  },
                  {
                    step: '03',
                    name: 'Atestación de Identidad y Zero-Knowledge Proofs',
                    tech: 'Keycloak OIDC + mTLS SPIRE + zk-SNARKs',
                    artifact: 'zkp_attestation_proof.json',
                    sha: '5e4d3c2b1a09f8e7d6c5b4a392817061a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6',
                    status: 'Verificado'
                  },
                  {
                    step: '04',
                    name: 'Persistencia en Serie Temporal y Almacenamiento Cifrado',
                    tech: 'TimescaleDB (Hypertable) + MinIO S3 AES-256-GCM',
                    artifact: 'timescale_hypertable_chunk_202609.db',
                    sha: '9f8e7d6c5b4a39281706152433425160a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6',
                    status: 'Persistido'
                  }
                ].map(item => (
                  <div key={item.step} className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl space-y-2 hover:border-slate-700 transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-black text-indigo-400 w-6">{item.step}</span>
                        <div>
                          <h4 className="text-xs font-bold text-white">{item.name}</h4>
                          <span className="text-[11px] text-slate-400 font-mono">{item.tech}</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                        {item.status}
                      </span>
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-850 flex flex-col sm:flex-row sm:items-center justify-between text-[10px] font-mono text-slate-400 gap-1">
                      <span>Artefacto: <span className="text-cyan-300">{item.artifact}</span></span>
                      <span className="truncate max-w-xs">SHA-256: {item.sha.substring(0, 24)}...</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: GESTOR DE PROPIEDAD INTELECTUAL & FAIR DATA */}
        {activeTab === 'fair' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Scale className="w-5 h-5 text-indigo-400" />
                    Gestor de Propiedad Intelectual y FAIR Data
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Clasificación automática de activos para bifurcación legal: Patentes Industriales vs. Publicación Abierta FAIRmat con acuerdos de custodia.
                  </p>
                </div>
                <button
                  onClick={() => showNotification('Dossier FAIRmat exportado con metadatos reproducibles y hash de custodia.')}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Exportar Acuerdo FAIR
                </button>
              </div>

              {/* Bifurcation cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-300 font-mono uppercase flex items-center gap-1.5">
                      <Share2 className="w-4 h-4 text-cyan-400" />
                      FAIRmat Datos Abiertos (Findable, Accessible, Interoperable, Reusable)
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                      Licencia CC BY 4.0
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Publicación de barridos ionosféricos y resonancias de fondo natural para la comunidad científica global, sin restricciones propietarias.
                  </p>
                  <div className="pt-2 border-t border-slate-800 text-[11px] font-mono text-slate-400 space-y-1">
                    <div>• Repositorio: Zenodo / FAIRmat Hub</div>
                    <div>• Identificador DOI: 10.5281/zenodo.lumina.2026</div>
                    <div>• Atestación: Hash TimescaleDB sellado</div>
                  </div>
                </div>

                <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-300 font-mono uppercase flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-purple-400" />
                      Patente Industrial & Custodia Criptográfica
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-950 text-purple-300 border border-purple-500/30">
                      WIPO / PCT Blindado
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Protección de resonancias industriales y transductores piezoeléctricos específicos bajo cifrado AES-256-GCM y custodia en HashiCorp Vault.
                  </p>
                  <div className="pt-2 border-t border-slate-800 text-[11px] font-mono text-slate-400 space-y-1">
                    <div>• Almacenamiento: MinIO S3 cifrado en reposo</div>
                    <div>• Custodia: Claves rotativas en HashiCorp Vault</div>
                    <div>• Control de Acceso: RBAC en Keycloak OIDC</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: ROADMAP ENTERPRISE 2026 */}
        {activeTab === 'roadmap' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <GitBranch className="w-5 h-5 text-indigo-400" />
                    Roadmap de Despliegue Enterprise 2026
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Cronograma de las 5 fases críticas de validación técnica, criptográfica y regulatoria.
                  </p>
                </div>
                <span className="px-3 py-1 rounded bg-indigo-500/20 text-indigo-300 text-xs font-mono border border-indigo-500/30 font-bold">
                  Hacia Producción Global
                </span>
              </div>

              {/* 5 Phases Roadmap */}
              <div className="space-y-3 pt-2">
                {[
                  {
                    phase: 'Fase 1',
                    title: 'Núcleo Criptográfico & TimescaleDB',
                    desc: 'Implementación del núcleo criptográfico y base de datos temporal en TimescaleDB con políticas de aislamiento de tenants y rotación de llaves en Vault.',
                    status: '100% Completado',
                    statusColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  },
                  {
                    phase: 'Fase 2',
                    title: 'Motor de Ingesta Rust & FFT Scipy',
                    desc: 'Construcción del motor de ingesta EM en Rust y pipelines de procesamiento espectral (FFT, filtros pasabanda) con atestación de integridad digital (SHA-256/mTLS).',
                    status: '100% Completado',
                    statusColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  },
                  {
                    phase: 'Fase 3',
                    title: 'Protocolos Mirror & Filtro de Frecuencia',
                    desc: 'Integración del protocolo \'Acting as a Mirror\' y \'Filtro de Frecuencia\' en la capa de frontend para otorgar control directo y visualización reflexiva sin juicios algorítmicos.',
                    status: '100% Operacional',
                    statusColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  },
                  {
                    phase: 'Fase 4',
                    title: 'Circuitos zk-SNARK & Verificación Cero-Conocimiento',
                    desc: 'Despliegue de los circuitos zk-SNARK para verificar datasets científicos con terceros sin exponer datos biométricos crudos o personales.',
                    status: 'En Ejecución Activa',
                    statusColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                  },
                  {
                    phase: 'Fase 5',
                    title: 'Matriz FAIRmat, EPOS & Pase a Producción',
                    desc: 'Configuración de la matriz de gobernanza legal-documental (licencias FAIRmat, directrices EPOS, consentimiento informado digital) y auditoría de seguridad perimetral.',
                    status: 'Fase Final Q4 2026',
                    statusColor: 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl space-y-2 hover:border-slate-700 transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-indigo-950 text-indigo-300 border border-indigo-500/30">
                          {item.phase}
                        </span>
                        <h4 className="text-xs font-bold text-white">{item.title}</h4>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${item.statusColor}`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 pl-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Footer architecture summary */}
      <div className="relative z-10 mt-8 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 font-mono gap-3">
        <div className="flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-indigo-400" />
          <span>K8s Cilium CNI · Istio Service Mesh · HashiCorp Vault · ArgoCD GitOps</span>
        </div>
        <div className="flex items-center gap-3">
          <span>TimescaleDB (PG 16)</span>
          <span>•</span>
          <span>MinIO AES-256-GCM</span>
          <span>•</span>
          <span>Keycloak OIDC / mTLS</span>
          <span>•</span>
          <span>zk-SNARKs</span>
        </div>
      </div>
    </div>
  );
};

export default LuminaResonanceOracle;
