import React from 'react';
import { Layers, Cpu, Database, ShieldCheck, Cloud, Code2, RefreshCw, Terminal, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

interface QuantumCardSkeletonProps {
  className?: string;
  isGenerating?: boolean;
  promptText?: string;
}

export const QuantumCardSkeleton: React.FC<QuantumCardSkeletonProps> = ({ 
  className,
  isGenerating = true,
  promptText
}) => {
  return (
    <div className={cn("w-full max-w-7xl mx-auto space-y-8 animate-fadeIn", className)}>
      {/* Skeleton Header Notice */}
      <div className="p-6 rounded-[28px] bg-gradient-to-r from-cyan-950/30 via-purple-950/20 to-black/60 border border-cyan-500/20 shadow-[0_10px_40px_rgba(0,0,0,0.6)] backdrop-blur-2xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-cyan-400 animate-ping" />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-cyan-400 font-bold">
                SINTETIZANDO ARQUITECTURA MAESTRA...
              </span>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 animate-pulse">
                TENSORES CUÁNTICOS EN EJECUCIÓN
              </span>
            </div>
            <div className="h-6 w-72 md:w-96 bg-white/10 rounded-lg quantum-shimmer mt-1.5" />
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-cyan-300/70">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
          <span>Calculando modelo óptimo...</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Summary & Stack Skeleton */}
        <div className="lg:col-span-4 space-y-8">
          <div className="quantum-card p-8 rounded-[32px] shadow-2xl relative overflow-hidden border border-white/10">
            <div className="absolute top-0 right-0 w-48 h-48 luminax-gradient opacity-10 blur-3xl pointer-events-none" />
            
            {/* Badge Skeleton */}
            <div className="w-28 h-5 bg-cyan-500/15 rounded-md quantum-shimmer mb-3 border border-cyan-500/20" />

            {/* Title Skeleton */}
            <div className="w-4/5 h-9 bg-white/15 rounded-xl quantum-shimmer mb-3" />
            
            {/* Tagline Skeleton */}
            <div className="space-y-2 mb-8">
              <div className="w-full h-3.5 bg-white/10 rounded-md quantum-shimmer" />
              <div className="w-3/4 h-3.5 bg-white/10 rounded-md quantum-shimmer" />
            </div>

            {/* Stack Items Skeletons */}
            <div className="space-y-4 pt-2">
              {[
                { icon: Layers, label: 'Frontend' },
                { icon: Cpu, label: 'Backend' },
                { icon: Database, label: 'Database' },
                { icon: ShieldCheck, label: 'Auth' },
                { icon: Cloud, label: 'Deployment' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/5">
                  <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-white/40 shrink-0">
                    <item.icon className="w-4 h-4 text-cyan-400/60" />
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <div className="w-16 h-2.5 bg-white/20 rounded quantum-shimmer" />
                    <div className="w-40 sm:w-48 h-3.5 bg-white/10 rounded quantum-shimmer" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture Skeleton */}
          <div className="titanium-gradient text-white p-8 rounded-[32px] shadow-2xl border border-white/15 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-4">
              <Terminal className="w-5 h-5 text-cyan-400" />
              <div className="w-44 h-4 bg-cyan-400/20 rounded quantum-shimmer" />
            </div>
            <div className="space-y-2.5">
              <div className="w-full h-3 bg-white/10 rounded quantum-shimmer" />
              <div className="w-full h-3 bg-white/10 rounded quantum-shimmer" />
              <div className="w-5/6 h-3 bg-white/10 rounded quantum-shimmer" />
              <div className="w-4/6 h-3 bg-white/10 rounded quantum-shimmer" />
            </div>
          </div>
        </div>

        {/* Right Column: Features & Steps Skeleton */}
        <div className="lg:col-span-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Features Skeleton Card */}
            <div className="quantum-card p-8 rounded-[32px] shadow-2xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-center gap-2 mb-6">
                <Code2 className="w-5 h-5 text-cyan-400" />
                <div className="w-48 h-5 bg-white/15 rounded-lg quantum-shimmer" />
              </div>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-cyan-400/40 quantum-shimmer shrink-0" />
                    <div className="flex-1 space-y-1.5">
                      <div className={cn(
                        "h-3 bg-white/10 rounded quantum-shimmer",
                        i % 2 === 0 ? "w-full" : "w-11/12"
                      )} />
                      {i % 3 === 0 && <div className="w-3/4 h-3 bg-white/10 rounded quantum-shimmer" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Steps Skeleton Card */}
            <div className="quantum-card p-8 rounded-[32px] shadow-2xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-center gap-2 mb-6">
                <RefreshCw className="w-5 h-5 text-purple-400" />
                <div className="w-48 h-5 bg-white/15 rounded-lg quantum-shimmer" />
              </div>
              <div className="space-y-5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex gap-4 relative">
                    {i !== 5 && (
                      <div className="absolute left-[11px] top-6 w-[1px] h-full bg-white/10" />
                    )}
                    <div className="w-6 h-6 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-[10px] font-bold shrink-0 text-purple-300 font-mono quantum-shimmer">
                      0{i}
                    </div>
                    <div className="flex-1 space-y-1.5 pt-0.5">
                      <div className={cn(
                        "h-3 bg-white/10 rounded quantum-shimmer",
                        i % 2 === 0 ? "w-full" : "w-10/12"
                      )} />
                      {i % 2 === 1 && <div className="w-2/3 h-3 bg-white/10 rounded quantum-shimmer" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Export Bar Skeleton */}
          <div className="relative p-8 rounded-[32px] bg-gradient-to-r from-white/[0.08] via-white/[0.03] to-transparent border border-white/15 shadow-2xl backdrop-blur-2xl flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 quantum-shimmer shrink-0" />
              <div className="space-y-2">
                <div className="w-48 h-4 bg-white/15 rounded quantum-shimmer" />
                <div className="w-64 h-3 bg-white/10 rounded quantum-shimmer" />
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-28 h-10 bg-white/10 rounded-xl quantum-shimmer" />
              <div className="w-28 h-10 bg-white/10 rounded-xl quantum-shimmer" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
