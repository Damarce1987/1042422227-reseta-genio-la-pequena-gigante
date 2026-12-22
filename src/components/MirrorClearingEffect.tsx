import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Waves, ShieldCheck, Radio } from 'lucide-react';

interface MirrorClearingEffectProps {
  isTriggered: boolean;
  intensity?: 'subtle' | 'medium' | 'high';
  themeColor?: 'cyan' | 'emerald' | 'violet' | 'amber' | 'sky';
  label?: string;
}

export const MirrorClearingEffect: React.FC<MirrorClearingEffectProps> = ({
  isTriggered,
  intensity = 'medium',
  themeColor = 'cyan',
  label = 'Filtro de Frecuencia: Saneamiento Especular Activo'
}) => {
  const [animating, setAnimating] = useState(false);
  const [cycleCount, setCycleCount] = useState(0);

  useEffect(() => {
    setAnimating(true);
    setCycleCount(c => c + 1);
    const timeout = setTimeout(() => {
      setAnimating(false);
    }, 900);
    return () => clearTimeout(timeout);
  }, [isTriggered]);

  const colorStyles = {
    cyan: {
      beam: 'from-transparent via-cyan-400/40 via-white/70 to-transparent',
      glow: 'rgba(6, 182, 212, 0.18)',
      ring: 'border-cyan-400/60',
      badge: 'bg-cyan-950/80 border-cyan-500/40 text-cyan-300'
    },
    emerald: {
      beam: 'from-transparent via-emerald-400/40 via-white/70 to-transparent',
      glow: 'rgba(16, 185, 129, 0.18)',
      ring: 'border-emerald-400/60',
      badge: 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300'
    },
    violet: {
      beam: 'from-transparent via-violet-400/40 via-white/70 to-transparent',
      glow: 'rgba(139, 92, 246, 0.18)',
      ring: 'border-violet-400/60',
      badge: 'bg-violet-950/80 border-violet-500/40 text-violet-300'
    },
    amber: {
      beam: 'from-transparent via-amber-400/40 via-white/70 to-transparent',
      glow: 'rgba(245, 158, 11, 0.18)',
      ring: 'border-amber-400/60',
      badge: 'bg-amber-950/80 border-amber-500/40 text-amber-300'
    },
    sky: {
      beam: 'from-transparent via-sky-400/40 via-white/70 to-transparent',
      glow: 'rgba(14, 165, 233, 0.18)',
      ring: 'border-sky-400/60',
      badge: 'bg-sky-950/80 border-sky-500/40 text-sky-300'
    }
  }[themeColor];

  return (
    <AnimatePresence>
      {animating && (
        <motion.div
          key={`mirror-overlay-${cycleCount}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 pointer-events-none z-40 overflow-hidden rounded-inherit"
          style={{ borderRadius: 'inherit' }}
        >
          {/* Subtle Flash Bloom / Mirror Glare */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: [0, 0.6, 0], scale: [0.98, 1.01, 1] }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 backdrop-brightness-125"
            style={{ backgroundColor: colorStyles.glow }}
          />

          {/* Diagonal Refractive Sweeping Mirror Sheen */}
          <motion.div
            initial={{ x: '-150%', skewX: -25, opacity: 0 }}
            animate={{ x: '250%', skewX: -25, opacity: [0, 1, 1, 0] }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute inset-y-0 w-2/5 bg-gradient-to-r ${colorStyles.beam} backdrop-blur-[1.5px] shadow-[0_0_40px_rgba(255,255,255,0.4)]`}
          />

          {/* Secondary Counter-Reflection (Mirroring Ripple Wave) */}
          <motion.div
            initial={{ scale: 0.3, opacity: 0.8 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border ${colorStyles.ring} shadow-[0_0_30px_${colorStyles.glow}]`}
          />

          {/* Ephemeral Clearing Pill */}
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: [0, 1, 1, 0], y: [8, 0, 0, -6], scale: [0.9, 1, 1, 0.95] }}
            transition={{ duration: 0.85, times: [0, 0.2, 0.75, 1] }}
            className="absolute top-4 right-4 z-50 flex items-center gap-2 px-3 py-1 rounded-full shadow-2xl backdrop-blur-md text-[11px] font-mono border border-white/20"
          >
            <div className="w-2 h-2 rounded-full bg-white animate-ping" />
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span className="font-semibold text-white tracking-wide">
              {isTriggered ? 'ESPEJO SANEADO (FILTRO ACTIVO)' : 'ESTADO RESTAURADO'}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
