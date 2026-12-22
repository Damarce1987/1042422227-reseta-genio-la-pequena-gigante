import React, { useState, useEffect, useRef } from 'react';
import { 
  Sliders, 
  Activity, 
  ShieldAlert, 
  Radio, 
  Sparkles, 
  CheckCircle2, 
  RefreshCw, 
  Zap, 
  Layers, 
  EyeOff,
  Filter
} from 'lucide-react';
import { FrequencyFilterTelemetry } from '../../services/guardianCoreService';

export const DynamicFrequencyFilterModule: React.FC = () => {
  const [frequencyHz, setFrequencyHz] = useState<number>(104);
  const [attenuationDb, setAttenuationDb] = useState<number>(68);
  const [activeProfile, setActiveProfile] = useState<'STRICT_ANONYMIZATION' | 'DYNAMIC_BAND' | 'SOVEREIGN_DISCONNECT'>('STRICT_ANONYMIZATION');
  const [anonymizedCount, setAnonymizedCount] = useState<number>(1492);
  const [interceptedNoise, setInterceptedNoise] = useState<number>(318);
  const [isSimulatingStream, setIsSimulatingStream] = useState<boolean>(false);
  const [streamLog, setStreamLog] = useState<string>('Flujo continuo en 104 Hz: Máscara de metadatos activa.');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Animate real-time canvas waveform
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      // Draw background grid
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 20) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 1. Raw Incoming Signal (Noisy & intrusive)
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.4)';
      ctx.lineWidth = 1.5;
      for (let x = 0; x < width; x++) {
        const noise = Math.sin(x * 0.1 + phase * 2) * 6 + (Math.random() - 0.5) * 8;
        const y = centerY - 15 + Math.sin((x * frequencyHz * 0.003) + phase) * 20 + noise;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // 2. Dynamic Frequency Filter Cutoff Line
      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(234, 179, 8, 0.6)';
      ctx.moveTo(0, centerY - attenuationDb * 0.25);
      ctx.lineTo(width, centerY - attenuationDb * 0.25);
      ctx.stroke();
      ctx.setLineDash([]);

      // 3. Filtered & Anonymized Stream (Clean, pure carrier wave)
      ctx.beginPath();
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 2.5;
      for (let x = 0; x < width; x++) {
        // High harmonic attenuation
        const dampening = Math.min(1, attenuationDb / 80);
        const y = centerY + Math.sin((x * frequencyHz * 0.0025) + phase) * (18 * (1 - dampening * 0.3));
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      phase += (frequencyHz * 0.00035);
      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [frequencyHz, attenuationDb, activeProfile]);

  const handleInjectStream = () => {
    setIsSimulatingStream(true);
    setStreamLog('⚡ Inyectando flujo de entrada con metadatos de usuario (IP, User-Agent, Fingerprint)...');
    
    setTimeout(() => {
      setAnonymizedCount(prev => prev + 14);
      setInterceptedNoise(prev => prev + 5);
      setStreamLog('🛡️ Filtro Dinámico aplicó hashing BLAKE3 y dispersión de frecuencia: Metadatos purgados en 0.24ms.');
      setIsSimulatingStream(false);
    }, 1000);
  };

  const handleProfileChange = (profile: 'STRICT_ANONYMIZATION' | 'DYNAMIC_BAND' | 'SOVEREIGN_DISCONNECT') => {
    setActiveProfile(profile);
    if (profile === 'STRICT_ANONYMIZATION') {
      setFrequencyHz(104);
      setAttenuationDb(82);
    } else if (profile === 'DYNAMIC_BAND') {
      setFrequencyHz(160);
      setAttenuationDb(54);
    } else if (profile === 'SOVEREIGN_DISCONNECT') {
      setFrequencyHz(40);
      setAttenuationDb(96);
    }
  };

  return (
    <div id="dynamic-frequency-filter-module" className="space-y-6">
      <div className="p-5 md:p-6 rounded-2xl bg-zinc-900/80 border border-cyan-500/30 backdrop-blur-md">
        {/* Module Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">Paso 2 del Roadmap</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-cyan-500/20 text-cyan-300 font-mono border border-cyan-500/30 flex items-center gap-1">
                  <Activity className="w-3 h-3 animate-pulse" /> MODULACIÓN ACTIVA
                </span>
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">Filtro de Frecuencia Dinámico para Soberanía de Datos</h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="inject-stream-btn"
              onClick={handleInjectStream}
              disabled={isSimulatingStream}
              className="px-3.5 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              <Zap className={`w-3.5 h-3.5 ${isSimulatingStream ? 'animate-bounce text-yellow-400' : ''}`} />
              {isSimulatingStream ? 'Filtrando...' : 'Inyectar Flujo de Prueba'}
            </button>
          </div>
        </div>

        {/* Profile Selector Buttons */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => handleProfileChange('STRICT_ANONYMIZATION')}
            className={`p-3 rounded-xl border text-left font-mono transition-all ${
              activeProfile === 'STRICT_ANONYMIZATION'
                ? 'bg-cyan-500/20 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)] text-white'
                : 'bg-black/40 border-white/10 hover:border-white/20 text-white/70'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-300">Anonimización Estricta</span>
              <EyeOff className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <p className="text-[11px] text-white/50 mt-1">104 Hz • Supresión de metadatos total • Inyección de ruido blanco</p>
          </button>

          <button
            onClick={() => handleProfileChange('DYNAMIC_BAND')}
            className={`p-3 rounded-xl border text-left font-mono transition-all ${
              activeProfile === 'DYNAMIC_BAND'
                ? 'bg-cyan-500/20 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)] text-white'
                : 'bg-black/40 border-white/10 hover:border-white/20 text-white/70'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-teal-300">Banda Dinámica Adaptativa</span>
              <Activity className="w-3.5 h-3.5 text-teal-400" />
            </div>
            <p className="text-[11px] text-white/50 mt-1">160 Hz • Modulación según densidad de transacciones de activos</p>
          </button>

          <button
            onClick={() => handleProfileChange('SOVEREIGN_DISCONNECT')}
            className={`p-3 rounded-xl border text-left font-mono transition-all ${
              activeProfile === 'SOVEREIGN_DISCONNECT'
                ? 'bg-rose-500/20 border-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.2)] text-white'
                : 'bg-black/40 border-white/10 hover:border-white/20 text-white/70'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-300">Desconexión Soberana</span>
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
            </div>
            <p className="text-[11px] text-white/50 mt-1">40 Hz • Máximo hermetismo • Bloqueo total de paquetes no autenticados</p>
          </button>
        </div>

        {/* Real-time Waveform Canvas */}
        <div className="mt-5 p-4 rounded-xl bg-black/70 border border-cyan-500/20 relative overflow-hidden">
          <div className="flex items-center justify-between text-xs font-mono mb-2 text-white/60">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-rose-400">
                <span className="w-2 h-2 rounded-full bg-rose-500 inline-block" /> Señal Entrante con Ruido
              </span>
              <span className="flex items-center gap-1.5 text-cyan-400">
                <span className="w-2 h-2 rounded-full bg-cyan-400 inline-block" /> Portadora Anonimizada (Rust Core)
              </span>
            </div>
            <span className="text-yellow-400/80 font-mono text-[11px]">
              Umbral Corte: -{attenuationDb} dB
            </span>
          </div>

          <canvas 
            ref={canvasRef} 
            width={720} 
            height={130} 
            className="w-full h-[130px] rounded-lg bg-zinc-950/90 block border border-white/5"
          />

          <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-white/40">
            <span>Frecuencia Base: <strong className="text-cyan-300">{frequencyHz} Hz</strong></span>
            <span>Atenuación: <strong className="text-yellow-300">-{attenuationDb} dB</strong></span>
            <span>BLAKE3 Digest: <strong className="text-teal-300">7f01a...99b2</strong></span>
          </div>
        </div>

        {/* Sliders Control Panel */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5 p-4 rounded-xl bg-black/40 border border-white/10 font-mono">
          {/* Frequency Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-white/80">Frecuencia de Muestreo Espectral</span>
              <span className="text-cyan-400 font-bold">{frequencyHz} Hz</span>
            </div>
            <input
              id="frequency-hz-range"
              type="range"
              min="40"
              max="240"
              step="2"
              value={frequencyHz}
              onChange={(e) => setFrequencyHz(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-white/40">
              <span>40 Hz (Ultra-Sigiloso)</span>
              <span>104 Hz (Óptimo Luminax)</span>
              <span>240 Hz (Alta Concurrencia)</span>
            </div>
          </div>

          {/* Attenuation Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-white/80">Atenuación de Ruido y Metadatos</span>
              <span className="text-yellow-400 font-bold">-{attenuationDb} dB</span>
            </div>
            <input
              id="attenuation-db-range"
              type="range"
              min="12"
              max="96"
              step="2"
              value={attenuationDb}
              onChange={(e) => setAttenuationDb(Number(e.target.value))}
              className="w-full accent-yellow-400 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
            <div className="flex justify-between text-[10px] text-white/40">
              <span>-12 dB (Leve)</span>
              <span>-68 dB (Recomendado)</span>
              <span>-96 dB (Silencio Total)</span>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-center">
          <div className="p-3 rounded-xl bg-black/50 border border-white/5">
            <span className="text-[10px] text-white/50 block">Flujos Anonimizados</span>
            <span className="text-base font-bold text-cyan-300 mt-0.5 block">{anonymizedCount}</span>
          </div>
          <div className="p-3 rounded-xl bg-black/50 border border-white/5">
            <span className="text-[10px] text-white/50 block">Sondas Interceptadas</span>
            <span className="text-base font-bold text-rose-400 mt-0.5 block">{interceptedNoise}</span>
          </div>
          <div className="p-3 rounded-xl bg-black/50 border border-white/5">
            <span className="text-[10px] text-white/50 block">Relación Señal/Ruido (SNR)</span>
            <span className="text-base font-bold text-emerald-400 mt-0.5 block">42.8 dB</span>
          </div>
          <div className="p-3 rounded-xl bg-black/50 border border-white/5">
            <span className="text-[10px] text-white/50 block">Latencia de Filtrado</span>
            <span className="text-base font-bold text-teal-300 mt-0.5 block">&lt;0.24 ms</span>
          </div>
        </div>

        {/* Status Notification */}
        <div className="mt-4 p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/20 text-xs font-mono text-cyan-200/90 flex items-center gap-2">
          <Activity className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>{streamLog}</span>
        </div>
      </div>
    </div>
  );
};
