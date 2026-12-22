import React, { useState, useEffect, useRef } from 'react';
import {
  Activity,
  AlertTriangle,
  Compass,
  Layers,
  Maximize2,
  TrendingDown,
  Waves,
  Zap,
  Radio,
  Gauge,
  Info,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { SeismicAnomaly, getSeismicFaultAnomalies } from '../../services/geoShieldService';

interface FaultGeometryMapProps {
  onSelectAnomaly?: (anomaly: SeismicAnomaly) => void;
  frequencyHz?: number;
}

export const FaultGeometryMap: React.FC<FaultGeometryMapProps> = ({
  onSelectAnomaly,
  frequencyHz = 8.4
}) => {
  const anomalies = getSeismicFaultAnomalies();
  const [selectedAnomaly, setSelectedAnomaly] = useState<SeismicAnomaly>(anomalies[0]);
  const [viewMode, setViewMode] = useState<'2D_SURFACE' | '3D_SLIP_TENSOR' | 'DEPTH_PROFILE'>('3D_SLIP_TENSOR');
  const [isSimulatingPulse, setIsSimulatingPulse] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (onSelectAnomaly) {
      onSelectAnomaly(selectedAnomaly);
    }
  }, [selectedAnomaly, onSelectAnomaly]);

  // Canvas visualizer for fault rupture geometry & wave propagation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let t = 0;

    const render = () => {
      t += 0.03;
      const width = canvas.width;
      const height = canvas.height;

      // Dark seismic grid background
      ctx.fillStyle = '#050a14';
      ctx.fillRect(0, 0, width, height);

      // Draw coordinate grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const cx = width / 2;
      const cy = height / 2;

      if (viewMode === '3D_SLIP_TENSOR') {
        // Draw 3D Isometric Fault Plane
        const planeAngle = (selectedAnomaly.stressTensor.orientationDegrees * Math.PI) / 180;
        
        ctx.save();
        ctx.translate(cx, cy);

        // Ground reference oval
        ctx.beginPath();
        ctx.ellipse(0, 40, width * 0.4, height * 0.25, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
        ctx.setLineDash([4, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Fault line cut
        ctx.beginPath();
        ctx.moveTo(-160, -40);
        ctx.lineTo(160, 60);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3;
        ctx.stroke();

        // 3D Isometric Block: Hanging Wall & Footwall
        // Footwall block
        ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
        ctx.beginPath();
        ctx.moveTo(-160, -40);
        ctx.lineTo(0, -90);
        ctx.lineTo(160, 60);
        ctx.lineTo(0, 110);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.6)';
        ctx.stroke();

        // Slip Vector Arrow
        const slipLength = 40 + Math.sin(t * 3) * 6;
        const slipX = Math.cos(planeAngle) * slipLength;
        const slipY = Math.sin(planeAngle) * slipLength;
        ctx.beginPath();
        ctx.moveTo(0, 10);
        ctx.lineTo(slipX, 10 + slipY);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Arrowhead
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(slipX, 10 + slipY, 5, 0, Math.PI * 2);
        ctx.fill();

        // Radiating seismic waves based on frequency
        if (isSimulatingPulse) {
          const waveCount = 4;
          for (let i = 0; i < waveCount; i++) {
            const phase = (t * (frequencyHz / 4) + i * 1.5) % 6;
            const radius = phase * 32;
            const alpha = Math.max(0, 1 - radius / 180);
            ctx.beginPath();
            ctx.ellipse(0, 10, radius * 1.4, radius * 0.7, 0, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(239, 68, 68, ${alpha * 0.8})`;
            ctx.lineWidth = 2;
            ctx.stroke();
          }
        }

        // Stress Tensor Axes
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 10);
        ctx.lineTo(0, -60);
        ctx.stroke();
        ctx.fillStyle = '#10b981';
        ctx.font = '10px monospace';
        ctx.fillText(`σ1: ${selectedAnomaly.stressTensor.sigma1Mpa} MPa`, 8, -50);

        ctx.restore();
      } else if (viewMode === 'DEPTH_PROFILE') {
        // Cross-section depth profile
        const depthY = cy + (selectedAnomaly.depthKm / 30) * (height * 0.35);

        // Surface line
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(40, cy - 60);
        ctx.lineTo(width - 40, cy - 60);
        ctx.stroke();
        ctx.fillStyle = '#38bdf8';
        ctx.font = '10px monospace';
        ctx.fillText('Superficie del Terreno (0 km)', 45, cy - 70);

        // Depth markers
        [5, 10, 15, 20, 25].forEach((d) => {
          const y = cy - 60 + (d / 30) * (height * 0.35);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
          ctx.beginPath();
          ctx.moveTo(40, y);
          ctx.lineTo(width - 40, y);
          ctx.stroke();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
          ctx.font = '9px monospace';
          ctx.fillText(`-${d} km`, 12, y + 3);
        });

        // Dipping Fault Line
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(width * 0.3, cy - 60);
        ctx.lineTo(width * 0.7, cy - 60 + (height * 0.35));
        ctx.stroke();

        // Hypocenter Point
        ctx.beginPath();
        ctx.arc(width * 0.52, depthY, 8 + Math.sin(t * 4) * 2, 0, Math.PI * 2);
        ctx.fillStyle = '#ef4444';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = '11px monospace';
        ctx.fillText(`Hipocentro: ${selectedAnomaly.depthKm} km`, width * 0.55, depthY - 5);
        ctx.fillStyle = '#f59e0b';
        ctx.font = '10px monospace';
        ctx.fillText(`M ${selectedAnomaly.magnitude} | b-value: ${selectedAnomaly.bValue}`, width * 0.55, depthY + 12);
      } else {
        // 2D Epicentral Heatmap
        ctx.save();
        ctx.translate(cx, cy);

        // Fault trace
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-180, -30);
        ctx.bezierCurveTo(-60, 40, 60, -40, 180, 50);
        ctx.stroke();

        // Micro-seismic cluster points
        for (let i = 0; i < 24; i++) {
          const px = Math.sin(i * 1.7 + t * 0.2) * 110 + (i % 2 === 0 ? 20 : -20);
          const py = Math.cos(i * 2.3 + t * 0.2) * 50;
          ctx.beginPath();
          ctx.arc(px, py, 3 + (i % 3), 0, Math.PI * 2);
          ctx.fillStyle = i % 4 === 0 ? '#ef4444' : '#38bdf8';
          ctx.fill();
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [selectedAnomaly, viewMode, isSimulatingPulse, frequencyHz]);

  return (
    <div className="space-y-4 font-mono text-white">
      {/* Top Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-950/80 rounded-2xl border border-white/10">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/30 text-[9px] font-extrabold uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-ping" />
              DETECCIÓN PREDÁMICA ACTIVA
            </span>
            <span className="text-white/40 text-[10px]">
              Frecuencia Infrasónica: <strong className="text-amber-300">{frequencyHz.toFixed(1)} Hz</strong>
            </span>
          </div>
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-red-400" />
            Monitoreo de Anomalías Predámicas y Geometría de Fallas
          </h4>
          <p className="text-[11px] text-white/60">
            Detección temprana de micro-sismos en yacimientos tecnológicos y análisis del tensor de esfuerzos mediante TimescaleDB.
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1.5 bg-black/60 p-1 rounded-xl border border-white/10 self-start sm:self-auto">
          {[
            { key: '3D_SLIP_TENSOR', label: 'Tensor 3D', icon: Compass },
            { key: 'DEPTH_PROFILE', label: 'Perfil Profundidad', icon: Layers },
            { key: '2D_SURFACE', label: 'Mapa 2D', icon: Waves }
          ].map((mode) => {
            const Icon = mode.icon;
            const isSelected = viewMode === mode.key;
            return (
              <button
                key={mode.key}
                onClick={() => setViewMode(mode.key as any)}
                className={cn(
                  "px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer",
                  isSelected
                    ? "bg-amber-500 text-black font-extrabold shadow-sm"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Fault Selector & Visual Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Col: Fault Anomaly Cards */}
        <div className="lg:col-span-4 space-y-2.5">
          <div className="text-xs font-bold text-white/50 uppercase tracking-wider flex items-center justify-between px-1">
            <span>Yacimientos y Fallas Monitoreadas</span>
            <span className="text-amber-400 font-bold">{anomalies.length} Nodos</span>
          </div>

          <div className="space-y-2">
            {anomalies.map((anomaly) => {
              const isSelected = selectedAnomaly.id === anomaly.id;
              const isCritical = anomaly.predamRiskStatus === 'CRITICAL_ACCUMULATION';

              return (
                <div
                  key={anomaly.id}
                  onClick={() => setSelectedAnomaly(anomaly)}
                  className={cn(
                    "p-3.5 rounded-xl border transition-all cursor-pointer space-y-2 relative overflow-hidden",
                    isSelected
                      ? "bg-slate-900/90 border-amber-400/80 shadow-lg shadow-amber-500/10"
                      : "bg-slate-950/50 border-white/10 hover:border-white/20 hover:bg-slate-900/40"
                  )}
                >
                  {isCritical && (
                    <div className="absolute top-0 right-0 w-2 h-full bg-red-500" />
                  )}

                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-bold text-white group-hover:text-amber-300">
                        {anomaly.faultName}
                      </div>
                      <div className="text-[10px] text-white/50">{anomaly.region}</div>
                    </div>

                    <span className={cn(
                      "text-[9px] font-extrabold px-2 py-0.5 rounded uppercase font-mono",
                      isCritical
                        ? "bg-red-500/20 text-red-300 border border-red-500/40 animate-pulse"
                        : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                    )}>
                      {anomaly.predamRiskStatus.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-[10px] pt-1 border-t border-white/5 font-mono">
                    <div>
                      <span className="text-white/40 block">Magnitud</span>
                      <strong className="text-amber-300 text-xs">M {anomaly.magnitude}</strong>
                    </div>
                    <div>
                      <span className="text-white/40 block">Profundidad</span>
                      <strong className="text-white">{anomaly.depthKm} km</strong>
                    </div>
                    <div>
                      <span className="text-white/40 block">b-value</span>
                      <strong className={anomaly.bValue < 0.8 ? "text-red-400" : "text-emerald-400"}>
                        {anomaly.bValue}
                      </strong>
                    </div>
                  </div>

                  <div className="text-[9px] text-white/40 flex items-center justify-between">
                    <span>{anomaly.technologicalBasin}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-white/30" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Col: Interactive Canvas & Realtime Metrics */}
        <div className="lg:col-span-8 space-y-3">
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-slate-950 shadow-2xl">
            {/* Canvas view */}
            <canvas
              ref={canvasRef}
              width={720}
              height={380}
              className="w-full h-[320px] md:h-[380px] block"
            />

            {/* Overlay Status */}
            <div className="absolute top-3 left-3 flex items-center gap-2 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-[10px]">
              <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>Stream TimescaleDB:</span>
              <strong className="text-teal-300 font-mono">
                {selectedAnomaly.timescaleDataPoints.toLocaleString()} telemetry frames
              </strong>
            </div>

            <div className="absolute top-3 right-3 flex items-center gap-2 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-[10px]">
              <button
                onClick={() => setIsSimulatingPulse(!isSimulatingPulse)}
                className="text-amber-300 hover:text-white font-bold cursor-pointer"
              >
                {isSimulatingPulse ? 'Pausar Ondas' : 'Reanudar Ondas'}
              </button>
            </div>
          </div>

          {/* Detailed Metric Cards of the Selected Anomaly */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 bg-black/50 rounded-xl border border-white/10">
              <div className="text-[9px] text-white/40 uppercase">Tasa Emisión Acústica</div>
              <div className="text-sm md:text-base font-bold text-amber-300 font-mono mt-0.5">
                {selectedAnomaly.acousticEmissionRateKHz} kHz
              </div>
              <div className="text-[9px] text-white/50">Micro-fisuración precursora</div>
            </div>

            <div className="p-3 bg-black/50 rounded-xl border border-white/10">
              <div className="text-[9px] text-white/40 uppercase">Tasa Deslizamiento</div>
              <div className="text-sm md:text-base font-bold text-emerald-400 font-mono mt-0.5">
                {selectedAnomaly.slipRateMmYear} mm/año
              </div>
              <div className="text-[9px] text-white/50">Acumulación elástica basal</div>
            </div>

            <div className="p-3 bg-black/50 rounded-xl border border-white/10">
              <div className="text-[9px] text-white/40 uppercase">Tensor Esfuerzo σ1</div>
              <div className="text-sm md:text-base font-bold text-red-400 font-mono mt-0.5">
                {selectedAnomaly.stressTensor.sigma1Mpa} MPa
              </div>
              <div className="text-[9px] text-white/50">Azimut {selectedAnomaly.stressTensor.orientationDegrees}°</div>
            </div>

            <div className="p-3 bg-black/50 rounded-xl border border-white/10">
              <div className="text-[9px] text-white/40 uppercase">Índice Gutenberg-Richter</div>
              <div className="text-sm md:text-base font-bold text-white font-mono mt-0.5">
                b = {selectedAnomaly.bValue}
              </div>
              <div className="text-[9px] text-amber-400">
                {selectedAnomaly.bValue < 0.8 ? '⚠️ Alto estrés confinante' : 'Rango estándar'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
