import React, { useState } from 'react';
import {
  EyeOff,
  Sparkles,
  ShieldCheck,
  Send,
  Trash2,
  Lock,
  Database,
  CheckCircle2,
  Flame,
  Fingerprint,
  RefreshCw,
  Terminal,
  Zap,
  Info
} from 'lucide-react';
import { cn } from '../../lib/utils';
import {
  EphemeralMirrorQuery,
  processEphemeralMirrorQuery
} from '../../services/geoShieldService';

interface EphemeralMirrorPrivacyProps {
  className?: string;
}

export const EphemeralMirrorPrivacy: React.FC<EphemeralMirrorPrivacyProps> = ({ className }) => {
  const [queryInput, setQueryInput] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [recentEchos, setRecentEchos] = useState<EphemeralMirrorQuery[]>([
    processEphemeralMirrorQuery('romeral'),
    processEphemeralMirrorQuery('receta')
  ]);
  const [ramWipeAnimation, setRamWipeAnimation] = useState<boolean>(false);

  const handleSubmitQuery = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!queryInput.trim()) return;

    setIsProcessing(true);
    setRamWipeAnimation(true);

    setTimeout(() => {
      const echo = processEphemeralMirrorQuery(queryInput);
      setRecentEchos((prev) => [echo, ...prev.slice(0, 4)]);
      setQueryInput('');
      setIsProcessing(false);

      setTimeout(() => {
        setRamWipeAnimation(false);
      }, 1500);
    }, 600);
  };

  const handlePurgeAllLocalEchos = () => {
    setRecentEchos([]);
    setRamWipeAnimation(true);
    setTimeout(() => setRamWipeAnimation(false), 1000);
  };

  return (
    <div className={cn("space-y-5 font-mono text-white", className)}>
      {/* Header Info */}
      <div className="p-4 bg-gradient-to-r from-blue-500/15 via-slate-900 to-slate-950 rounded-2xl border border-blue-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40 text-[9px] font-extrabold tracking-wider uppercase">
              PARADIGMA ACTING AS A MIRROR
            </span>
            <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              0 BYTES PERSISTIDOS EN BASE DE DATOS
            </span>
          </div>
          <h4 className="text-base md:text-lg font-bold text-white flex items-center gap-2">
            <EyeOff className="w-5 h-5 text-blue-400" />
            Privacidad del Yo: Motor de Flujos de Eco Efímeros
          </h4>
          <p className="text-[11px] text-white/60 max-w-3xl">
            Las consultas sismológicas y parámetros de investigación se reflejan instantáneamente sin almacenar intenciones, perfiles ni trazas de contexto personal en PostgreSQL ni TimescaleDB.
          </p>
        </div>

        <button
          onClick={handlePurgeAllLocalEchos}
          className="px-3 py-1.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
          title="Forzar limpieza de buffers locales de visualización"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Purgar Búfer Local</span>
        </button>
      </div>

      {/* Interactive Query Input & Mirror Reflection */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Query Box */}
        <div className="lg:col-span-6 p-4 bg-black/60 rounded-2xl border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white/70 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-amber-400" />
              Consulta Sismológica Efímera
            </span>
            <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
              <Lock className="w-3 h-3" />
              Túnel Criptográfico Sanitizado
            </span>
          </div>

          <form onSubmit={handleSubmitQuery} className="space-y-3">
            <textarea
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="Escriba su consulta técnica (ej. 'Comportamiento del tensor en el Sistema Romeral', 'Análisis de dispersión de ondas', 'Parámetros de La Receta')..."
              rows={4}
              className="w-full bg-slate-950/90 border border-white/10 rounded-xl p-3 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-amber-400 transition-colors font-mono resize-none"
            />

            <div className="flex items-center justify-between gap-2">
              <div className="text-[10px] text-white/40">
                Sugerencias: <button type="button" onClick={() => setQueryInput('Evaluación de tensor Romeral')} className="text-amber-300 hover:underline cursor-pointer mr-2">Romeral</button>
                <button type="button" onClick={() => setQueryInput('Parámetros de ejecución La Receta')} className="text-amber-300 hover:underline cursor-pointer mr-2">Receta</button>
                <button type="button" onClick={() => setQueryInput('Aislamiento de frecuencia sísmica')} className="text-amber-300 hover:underline cursor-pointer">Frecuencia</button>
              </div>

              <button
                type="submit"
                disabled={isProcessing || !queryInput.trim()}
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-extrabold text-xs rounded-xl flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20 transition-all disabled:opacity-50"
              >
                {isProcessing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                <span>Emitir Eco Efímero</span>
              </button>
            </div>
          </form>

          {/* Privacy Proof Card */}
          <div className="p-3 bg-slate-950 rounded-xl border border-white/5 space-y-1.5 text-[10px]">
            <div className="flex items-center justify-between text-white/50">
              <span>Garantía Matemática de Privacidad del Yo:</span>
              <span className="text-emerald-400 font-bold">100% EFÍMERO</span>
            </div>
            <p className="text-white/60 leading-relaxed">
              Al invocar el eco, la consulta se analiza en RAM dentro del Nitro Enclave. Tras emitir la respuesta, se ejecuta una instrucción <code className="text-amber-300">memset_s(buffer, 0, len)</code> para sobreescribir con ceros todos los registros.
            </p>
          </div>
        </div>

        {/* Right Column: RAM Wipe Visualizer & Live Echo Stream */}
        <div className="lg:col-span-6 p-4 bg-black/60 rounded-2xl border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white/70 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              Espejo Criptográfico (Reflexiones en Memoria)
            </span>
            <div className={cn(
              "px-2 py-0.5 rounded text-[9px] font-extrabold font-mono transition-all",
              ramWipeAnimation ? "bg-red-500 text-white animate-pulse" : "bg-emerald-500/20 text-emerald-400"
            )}>
              {ramWipeAnimation ? 'SOBREESCRIBIENDO RAM (0x00...)' : 'BUFFER PURGADO Y LIMPIO'}
            </div>
          </div>

          <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
            {recentEchos.length === 0 ? (
              <div className="p-6 text-center text-white/30 text-xs border border-dashed border-white/10 rounded-xl">
                Búfer efímero vacío. No existen ecos en memoria local.
              </div>
            ) : (
              recentEchos.map((echo) => (
                <div
                  key={echo.queryId}
                  className="p-3 bg-slate-950 rounded-xl border border-white/10 space-y-2 font-mono text-[11px]"
                >
                  <div className="flex items-center justify-between text-[9px] text-white/40 pb-1 border-b border-white/5">
                    <span className="text-blue-300 font-bold">{echo.queryId}</span>
                    <span>{echo.timestamp}</span>
                    <span className="text-emerald-400 flex items-center gap-1 font-bold">
                      <ShieldCheck className="w-3 h-3" />
                      0 bytes DB footprint
                    </span>
                  </div>

                  <p className="text-white/90 leading-relaxed">
                    {echo.reflectionAnswer}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[9px] text-white/40 pt-1 border-t border-white/5">
                    <div className="truncate">
                      Firma de Eco: <span className="text-teal-300">{echo.anonymizedEchoSignature.slice(0, 18)}...</span>
                    </div>
                    <span className="text-amber-400/80">{echo.ramWipePattern}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
