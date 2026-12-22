import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Brain, Activity, Zap, ShieldCheck } from 'lucide-react';

export const NeuroSyncDashboard = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const y = canvas.height / 2 + Math.sin(x * 0.05 + time) * 50 * Math.sin(time * 0.2);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      time += 0.05;
      animationFrameId = requestAnimationFrame(render);
    };
    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="p-6 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-md space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Brain className="w-6 h-6 text-cyan-400" />
          NeuroSync Cognitive Optimizer
        </h3>
        <span className="text-xs font-mono text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded">ACTIVE</span>
      </div>

      <canvas ref={canvasRef} className="w-full h-32 border border-white/5 rounded-xl" />

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white/5 p-4 rounded-xl flex items-center gap-3">
          <Activity className="text-amber-400 w-5 h-5" />
          <div className="text-xs text-white/50">Pensamientos Segregados: <span className="text-white">84%</span></div>
        </div>
        <div className="bg-white/5 p-4 rounded-xl flex items-center gap-3">
          <Zap className="text-emerald-400 w-5 h-5" />
          <div className="text-xs text-white/50">Neuroplasticidad: <span className="text-white">High</span></div>
        </div>
        <div className="bg-white/5 p-4 rounded-xl flex items-center gap-3">
          <ShieldCheck className="text-rose-400 w-5 h-5" />
          <div className="text-xs text-white/50">Reflect Mode: <span className="text-white">On</span></div>
        </div>
      </div>
    </div>
  );
};
