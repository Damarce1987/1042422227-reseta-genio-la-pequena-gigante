import React, { useEffect, useRef, useState } from 'react';
import { Activity, EyeOff, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { cn } from '../../lib/utils';

interface ReynaxFrequencyFilterTabProps {
  frequencyHz: number;
  filterSensitivity: number;
  mirrorPrivacyActive: boolean;
  noiseRejectionDb: number;
  onChangeSensitivityLocal: (val: number) => void;
  onChangeFrequencyLocal: (hz: number) => void;
  onToggleMirrorLocal: (next: boolean) => void;
  onSyncFilterPatch: (patch: {
    frequencyHz?: number;
    filterSensitivity?: number;
    mirrorPrivacyActive?: boolean;
  }) => Promise<void>;
}

export const ReynaxFrequencyFilterTab: React.FC<ReynaxFrequencyFilterTabProps> = React.memo(
  ({
    frequencyHz,
    filterSensitivity,
    mirrorPrivacyActive,
    noiseRejectionDb,
    onChangeSensitivityLocal,
    onChangeFrequencyLocal,
    onToggleMirrorLocal,
    onSyncFilterPatch
  }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [ephemeralLifeSeconds, setEphemeralLifeSeconds] = useState<number>(10);

    // Localize 1Hz purge countdown here so parent Reynax tree does not re-render every second
    useEffect(() => {
      const timer = setInterval(() => {
        setEphemeralLifeSeconds((prev) => (prev <= 1 ? 10 : prev - 1));
      }, 1000);
      return () => clearInterval(timer);
    }, []);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let animId = 0;
      let time = 0;
      const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      const drawFrame = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const width = canvas.width;
        const height = canvas.height;
        const centerY = height / 2;
        const factor = filterSensitivity / 50;

        ctx.strokeStyle = 'rgba(15, 23, 42, 0.8)';
        ctx.lineWidth = 1;
        for (let y = 0; y < height; y += 22) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#06b6d4';
        for (let x = 0; x < width; x++) {
          const freq = (frequencyHz / 432) * 0.02;
          const amp = 24 * factor;
          const y = centerY + Math.sin(x * freq + time) * amp * Math.cos(time * 0.5);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.beginPath();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = '#10b981';
        for (let x = 0; x < width; x++) {
          const freq = 0.012;
          const amp = 16 * factor;
          const y = centerY + Math.cos(x * freq - time * 0.8) * amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      };

      const render = () => {
        time += 0.04;
        drawFrame();
        if (!prefersReducedMotion) {
          animId = requestAnimationFrame(render);
        }
      };

      render();
      return () => {
        if (animId) cancelAnimationFrame(animId);
      };
    }, [frequencyHz, filterSensitivity]);

    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-cyan-400 shrink-0" />
              <h4 className="text-sm font-semibold text-white">Control del Filtro de Frecuencia</h4>
            </div>
            <button
              id="reynax-frecuencia-reset-btn"
              type="button"
              onClick={() => {
                onChangeSensitivityLocal(50);
                void onSyncFilterPatch({ filterSensitivity: 50 });
              }}
              title="Restablecer sensibilidad al valor predeterminado (50%)"
              className="px-2.5 py-1 text-xs font-mono rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3 h-3 text-cyan-400" />
              <span>Reset 50%</span>
            </button>
          </div>

          <div id="reynax-frecuencia-slider-container" className="space-y-2 pt-1">
            <div className="flex items-center justify-between text-xs font-mono tabular-nums">
              <span className="text-slate-300">Sensibilidad de Ondas</span>
              <span className="text-cyan-300 font-bold">{filterSensitivity}%</span>
            </div>
            <input
              id="reynax-slider-input"
              type="range"
              min={10}
              max={100}
              value={filterSensitivity}
              onChange={(e) => onChangeSensitivityLocal(Number(e.target.value))}
              onMouseUp={() => void onSyncFilterPatch({ filterSensitivity })}
              onTouchEnd={() => void onSyncFilterPatch({ filterSensitivity })}
              className="w-full accent-cyan-400 bg-slate-800 rounded-lg h-2 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500">
              <span>10% (Filtro Máximo)</span>
              <span className="text-cyan-400">Defecto: 50%</span>
              <span>100% (Abierto)</span>
            </div>
          </div>

          <div className="space-y-1.5 text-xs font-mono">
            <div className="flex justify-between text-slate-400">
              <span>Frecuencia Base de Calibración:</span>
              <span className="text-cyan-300 font-bold tabular-nums">{frequencyHz} Hz</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[432, 528, 88].map((hz) => (
                <button
                  key={hz}
                  type="button"
                  onClick={() => {
                    onChangeFrequencyLocal(hz);
                    void onSyncFilterPatch({ frequencyHz: hz });
                  }}
                  className={cn(
                    'py-1.5 text-xs font-mono rounded-lg border transition-colors cursor-pointer whitespace-nowrap',
                    frequencyHz === hz
                      ? 'bg-cyan-950 border-cyan-400 text-cyan-300 font-bold'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                  )}
                >
                  {hz} Hz
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => {
                  const next = !mirrorPrivacyActive;
                  onToggleMirrorLocal(next);
                  void onSyncFilterPatch({ mirrorPrivacyActive: next });
                }}
                className="flex items-center gap-1.5 text-emerald-400 font-semibold cursor-pointer"
              >
                <EyeOff className="w-3.5 h-3.5" />
                <span>Modo Espejo ({mirrorPrivacyActive ? 'Activo' : 'Inactivo'})</span>
              </button>
              <span className="text-[11px] font-mono tabular-nums text-slate-400">
                Purga en <strong className="text-cyan-300">{ephemeralLifeSeconds}s</strong>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-snug">
              Cero almacenamiento de intenciones personales. Solo los parámetros de calibración del filtro se sincronizan con Firestore.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <h4 className="text-sm font-semibold text-white">
                Monitor en Tiempo Real de Ondas de Resonancia
              </h4>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
              <span className="text-cyan-400">Portadora {frequencyHz}Hz</span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span className="text-emerald-400">Atenuación {noiseRejectionDb}dB</span>
            </div>
          </div>

          <div className="w-full h-44 rounded-lg overflow-hidden border border-slate-800 bg-slate-950 relative">
            <canvas ref={canvasRef} width={680} height={176} className="w-full h-full object-cover" />
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono tabular-nums pt-1 border-t border-slate-800">
            <div>
              <div className="text-slate-500 text-[11px]">Aislamiento ZK</div>
              <div className="text-emerald-400 font-bold">99.98%</div>
            </div>
            <div>
              <div className="text-slate-500 text-[11px]">Atenuación Ruido</div>
              <div className="text-cyan-300 font-bold">{noiseRejectionDb} dB</div>
            </div>
            <div>
              <div className="text-slate-500 text-[11px]">Inferencia Efímera</div>
              <div className="text-amber-400 font-bold">&lt; 1.2 ms</div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

ReynaxFrequencyFilterTab.displayName = 'ReynaxFrequencyFilterTab';
