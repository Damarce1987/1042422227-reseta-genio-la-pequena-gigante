import React, { useState, useEffect, useRef } from 'react';
import {
  Sliders,
  Radio,
  Wifi,
  Shield,
  Zap,
  Volume2,
  Gauge,
  Layers,
  ArrowRight,
  Server,
  Database,
  CheckCircle2,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';
import { cn } from '../../lib/utils';
import {
  FrequencyFilterState,
  getInitialFilterState
} from '../../services/geoShieldService';

interface ActiveFrequencyFilterProps {
  onFilterChange?: (state: FrequencyFilterState) => void;
  className?: string;
}

export const ActiveFrequencyFilter: React.FC<ActiveFrequencyFilterProps> = ({
  onFilterChange,
  className
}) => {
  const [filterState, setFilterState] = useState<FrequencyFilterState>(getInitialFilterState);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (onFilterChange) {
      onFilterChange(filterState);
    }
  }, [filterState, onFilterChange]);

  // Waveform canvas simulator responding to Hz, throttle and noise suppression
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let phase = 0;

    const render = () => {
      phase += 0.04;
      const width = canvas.width;
      const height = canvas.height;

      // Dark background
      ctx.fillStyle = '#030712';
      ctx.fillRect(0, 0, width, height);

      // Grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let y = 0; y < height; y += 25) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const centerY = height / 2;
      const hz = filterState.currentHertz;
      const throttleFactor = filterState.bandwidthThrottlePercent / 100;

      // Draw unfiltered raw seismic noise background
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x < width; x += 3) {
        const rawNoise = (Math.sin(x * 0.08 + phase * 2) + Math.sin(x * 0.3 + phase * 4)) * 14;
        const y = centerY + rawNoise;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw active sovereign filtered wave
      ctx.strokeStyle = '#f59e0b'; // Amber-400
      ctx.lineWidth = 2.5;
      ctx.beginPath();

      const samples = Math.floor(width * throttleFactor);
      for (let x = 0; x < samples; x += 2) {
        // Frequency wave equation
        const omega = (hz / 10) * 0.25;
        const amplitude = 32 * throttleFactor;
        const wave = Math.sin(x * omega + phase * (hz / 3)) * amplitude;
        const filteredNoise = (Math.sin(x * 0.6) * 3) / (filterState.noiseSuppressionDb / 10);
        const y = centerY + wave + filteredNoise;

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw sample points if throttled
      if (samples < width) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.fillRect(samples, 0, width - samples, height);
        ctx.fillStyle = '#ef4444';
        ctx.font = '10px monospace';
        ctx.fillText('ANCHO DE BANDA RESTRINGIDO POR USUARIO', samples + 10, 20);
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationId);
  }, [filterState]);

  const handleHertzChange = (newHz: number) => {
    let band: FrequencyFilterState['frequencyBand'] = 'CRUSTAL_SHEAR_1_10HZ';
    if (newHz < 1.0) band = 'INFRASOUND_SUB_1HZ';
    else if (newHz <= 10.0) band = 'CRUSTAL_SHEAR_1_10HZ';
    else if (newHz <= 30.0) band = 'TECTONIC_RESONANCE_10_30HZ';
    else band = 'ACOUSTIC_EMISSION_30_50HZ';

    setFilterState((prev) => ({
      ...prev,
      currentHertz: newHz,
      frequencyBand: band,
      sampleRatePerSec: Math.round(newHz * 120)
    }));
  };

  const toggleDestination = (dest: keyof FrequencyFilterState['destinationRoutes']) => {
    setFilterState((prev) => ({
      ...prev,
      destinationRoutes: {
        ...prev.destinationRoutes,
        [dest]: !prev.destinationRoutes[dest]
      }
    }));
  };

  const handleResetToOptimal = () => {
    setFilterState(getInitialFilterState());
  };

  return (
    <div className={cn("space-y-5 font-mono text-white", className)}>
      {/* Header Info */}
      <div className="p-4 bg-gradient-to-r from-amber-500/15 via-slate-900 to-slate-950 rounded-2xl border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-extrabold tracking-wider uppercase">
              SOBERANÍA DEL FLUJO DE DATOS
            </span>
            <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              REGULADOR HERTZIANO ACTIVO
            </span>
          </div>
          <h4 className="text-base md:text-lg font-bold text-white flex items-center gap-2">
            <Sliders className="w-5 h-5 text-amber-400" />
            Filtro de Frecuencia Activo & Matriz de Enrutamiento
          </h4>
          <p className="text-[11px] text-white/60 max-w-3xl">
            El usuario mantiene el control absoluto y soberano sobre la velocidad de muestreo, el volumen y los destinos finales del flujo de telemetría geológica.
          </p>
        </div>

        <button
          onClick={handleResetToOptimal}
          className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border border-white/10"
        >
          <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
          <span>Restablecer Óptimo</span>
        </button>
      </div>

      {/* Main Grid: Controls & Waveform Monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Frequency & Throttle Controls */}
        <div className="lg:col-span-6 p-4 bg-black/60 rounded-2xl border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white/70 uppercase tracking-wider flex items-center gap-2">
              <Gauge className="w-4 h-4 text-amber-400" />
              Regulación de Frecuencia Tectónica
            </span>
            <span className="text-sm font-extrabold text-amber-300 font-mono">
              {filterState.currentHertz.toFixed(1)} Hz
            </span>
          </div>

          {/* Slider Hertz */}
          <div className="space-y-2">
            <input
              type="range"
              min={0.1}
              max={50.0}
              step={0.1}
              value={filterState.currentHertz}
              onChange={(e) => handleHertzChange(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[9px] text-white/40">
              <span>0.1 Hz (Infrasonido)</span>
              <span>10 Hz (Cizalla)</span>
              <span>30 Hz (Resonancia)</span>
              <span>50 Hz (Acústica)</span>
            </div>
          </div>

          {/* Frequency Band Badges */}
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            {[
              { key: 'INFRASOUND_SUB_1HZ', label: 'Infrasonido Sub-1Hz', desc: 'Movimientos basales de placas' },
              { key: 'CRUSTAL_SHEAR_1_10HZ', label: 'Cizalla Cortical 1-10Hz', desc: 'Ondas S y micro-sismicidad' },
              { key: 'TECTONIC_RESONANCE_10_30HZ', label: 'Resonancia 10-30Hz', desc: 'Vibraciones de cavidad' },
              { key: 'ACOUSTIC_EMISSION_30_50HZ', label: 'Emisión 30-50Hz', desc: 'Micro-fracturamiento de roca' }
            ].map((b) => (
              <div
                key={b.key}
                onClick={() => {
                  if (b.key === 'INFRASOUND_SUB_1HZ') handleHertzChange(0.6);
                  if (b.key === 'CRUSTAL_SHEAR_1_10HZ') handleHertzChange(8.4);
                  if (b.key === 'TECTONIC_RESONANCE_10_30HZ') handleHertzChange(22.0);
                  if (b.key === 'ACOUSTIC_EMISSION_30_50HZ') handleHertzChange(44.0);
                }}
                className={cn(
                  "p-2 rounded-xl border transition-all cursor-pointer",
                  filterState.frequencyBand === b.key
                    ? "bg-amber-500/20 border-amber-400 text-white"
                    : "bg-black/40 border-white/5 text-white/50 hover:text-white"
                )}
              >
                <div className="font-bold">{b.label}</div>
                <div className="text-[8px] opacity-70 truncate">{b.desc}</div>
              </div>
            ))}
          </div>

          {/* Bandwidth Throttle */}
          <div className="space-y-2 pt-3 border-t border-white/5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-white/70 font-bold">Límite de Ancho de Banda & Muestreo:</span>
              <span className="text-teal-300 font-mono font-bold">
                {filterState.bandwidthThrottlePercent}% ({filterState.sampleRatePerSec.toLocaleString()} pkt/s)
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              step={5}
              value={filterState.bandwidthThrottlePercent}
              onChange={(e) =>
                setFilterState((prev) => ({
                  ...prev,
                  bandwidthThrottlePercent: parseInt(e.target.value)
                }))
              }
              className="w-full accent-teal-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
          </div>

          {/* Noise Suppression */}
          <div className="flex items-center justify-between text-[11px] p-2 bg-slate-950 rounded-xl border border-white/5">
            <span className="text-white/60">Supresión de Ruido Antrópico:</span>
            <span className="text-emerald-400 font-mono font-bold">
              -{filterState.noiseSuppressionDb.toFixed(1)} dB (Activo)
            </span>
          </div>
        </div>

        {/* Right Column: Destination Matrix & Live Waveform Monitor */}
        <div className="lg:col-span-6 p-4 bg-black/60 rounded-2xl border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white/70 uppercase tracking-wider flex items-center gap-2">
              <Radio className="w-4 h-4 text-emerald-400" />
              Monitor Espectral de Frecuencia Filtrada
            </span>
            <span className="text-[10px] text-amber-300 font-mono">
              Filtro Pasa-Banda Chebyshev II
            </span>
          </div>

          {/* Visual Canvas Waveform */}
          <div className="rounded-xl overflow-hidden border border-white/10 relative">
            <canvas ref={canvasRef} width={500} height={160} className="w-full h-[140px] block" />
            <div className="absolute bottom-2 left-2 text-[8px] text-white/50 bg-black/60 px-2 py-0.5 rounded">
              Amplitud Normalizada: {filterState.bandwidthThrottlePercent}%
            </div>
          </div>

          {/* Destination Routing Matrix */}
          <div className="space-y-2 pt-2">
            <div className="text-xs font-bold text-white/70 flex items-center justify-between">
              <span>Matriz de Enrutamiento de Destino Soberano</span>
              <span className="text-[9px] text-white/40">Interruptores de flujo</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px]">
              {/* Route 1: Ephemeral Local Mirror */}
              <div
                onClick={() => toggleDestination('ephemeralMirror')}
                className={cn(
                  "p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between",
                  filterState.destinationRoutes.ephemeralMirror
                    ? "bg-blue-500/20 border-blue-400 text-blue-200"
                    : "bg-black/40 border-white/5 text-white/40"
                )}
              >
                <div>
                  <div className="font-bold">Espejo Efímero Local</div>
                  <div className="text-[8px] opacity-70">RAM Zero-Trace</div>
                </div>
                <div className={cn("w-2 h-2 rounded-full", filterState.destinationRoutes.ephemeralMirror ? "bg-blue-400" : "bg-white/20")} />
              </div>

              {/* Route 2: AWS Nitro Enclave */}
              <div
                onClick={() => toggleDestination('nitroEnclaveVsock')}
                className={cn(
                  "p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between",
                  filterState.destinationRoutes.nitroEnclaveVsock
                    ? "bg-amber-500/20 border-amber-400 text-amber-200"
                    : "bg-black/40 border-white/5 text-white/40"
                )}
              >
                <div>
                  <div className="font-bold">AWS Nitro Enclave</div>
                  <div className="text-[8px] opacity-70">vsock aislado</div>
                </div>
                <div className={cn("w-2 h-2 rounded-full", filterState.destinationRoutes.nitroEnclaveVsock ? "bg-amber-400" : "bg-white/20")} />
              </div>

              {/* Route 3: Encrypted Timescale */}
              <div
                onClick={() => toggleDestination('encryptedTimescaleSink')}
                className={cn(
                  "p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between",
                  filterState.destinationRoutes.encryptedTimescaleSink
                    ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                    : "bg-black/40 border-white/5 text-white/40"
                )}
              >
                <div>
                  <div className="font-bold">TimescaleDB Cifrado</div>
                  <div className="text-[8px] opacity-70">Telemetría de Series</div>
                </div>
                <div className={cn("w-2 h-2 rounded-full", filterState.destinationRoutes.encryptedTimescaleSink ? "bg-emerald-400" : "bg-white/20")} />
              </div>

              {/* Route 4: Airgap Void */}
              <div
                onClick={() => toggleDestination('airgapVoidBlackhole')}
                className={cn(
                  "p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between",
                  filterState.destinationRoutes.airgapVoidBlackhole
                    ? "bg-red-500/30 border-red-500 text-red-200 font-extrabold"
                    : "bg-black/40 border-white/5 text-white/40"
                )}
              >
                <div>
                  <div className="font-bold">Air-Gap Total Void</div>
                  <div className="text-[8px] opacity-70">Descarte instantáneo</div>
                </div>
                <div className={cn("w-2 h-2 rounded-full", filterState.destinationRoutes.airgapVoidBlackhole ? "bg-red-400 animate-ping" : "bg-white/20")} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
