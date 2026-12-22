import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  Terminal, 
  Cpu, 
  Radio, 
  Globe, 
  Fingerprint, 
  Trash2 
} from 'lucide-react';
import { GUARDIAN_ROADMAP, RoadmapMilestone } from '../../services/guardianCoreService';

interface Props {
  onSelectStep?: (step: number) => void;
}

export const GuardianRoadmapTimeline: React.FC<Props> = ({ onSelectStep }) => {
  const getStepIcon = (step: number) => {
    switch (step) {
      case 1: return <Cpu className="w-4 h-4 text-cyan-400" />;
      case 2: return <Radio className="w-4 h-4 text-cyan-400" />;
      case 3: return <Globe className="w-4 h-4 text-blue-400" />;
      case 4: return <Fingerprint className="w-4 h-4 text-emerald-400" />;
      case 5: return <Trash2 className="w-4 h-4 text-teal-400" />;
      default: return <ShieldCheck className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <div id="guardian-roadmap-timeline" className="p-5 md:p-6 rounded-2xl bg-zinc-900/80 border border-white/10 backdrop-blur-md space-y-5">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 font-mono">Hoja de Ruta Tecnológica</span>
          <h3 className="text-lg font-bold text-white tracking-tight">Hitos de Ejecución de Luminax Guardian Core</h3>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-white/50">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span>Completado / Activo</span>
        </div>
      </div>

      <div className="relative border-l-2 border-cyan-500/30 ml-4 pl-6 space-y-6">
        {GUARDIAN_ROADMAP.map((milestone) => (
          <div key={milestone.step} className="relative group">
            {/* Step node indicator */}
            <div className={`absolute -left-[35px] top-1 w-6 h-6 rounded-full flex items-center justify-center border text-xs font-bold font-mono transition-all ${
              milestone.status === 'COMPLETED'
                ? 'bg-emerald-500 text-black border-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.5)]'
                : 'bg-cyan-500/20 text-cyan-300 border-cyan-400'
            }`}>
              {milestone.status === 'COMPLETED' ? '✓' : milestone.step}
            </div>

            <div className="p-4 rounded-xl bg-black/40 border border-white/10 hover:border-cyan-500/40 transition-all">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-white/5">
                    {getStepIcon(milestone.step)}
                  </div>
                  <h4 className="text-sm font-bold text-white font-mono">
                    Hito {milestone.step}: {milestone.title}
                  </h4>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono self-start sm:self-auto ${
                  milestone.status === 'COMPLETED'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                }`}>
                  {milestone.status}
                </span>
              </div>

              <p className="text-xs text-white/70 mt-2 font-mono leading-relaxed">
                {milestone.description}
              </p>

              <div className="mt-3 pt-2.5 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-white/40">
                <span>Estándar: <strong className="text-cyan-300/80">{milestone.implementationStandard}</strong></span>
                <span>Hash Verificación: <strong className="text-white/60">{milestone.verificationHash}</strong></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
