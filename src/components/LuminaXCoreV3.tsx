import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Brain, 
  ShieldCheck, 
  Database, 
  Activity, 
  Zap, 
  Dna, 
  Sparkles, 
  RefreshCw, 
  Layers, 
  Lock, 
  Eye, 
  Workflow, 
  AlertCircle,
  Cpu,
  ChevronRight,
  Fingerprint
} from 'lucide-react';
import { cn } from '../lib/utils';

interface AuditLog {
  id: string;
  action: string;
  status: string;
  hash: string;
}

interface CognitiveMetrics {
  loadPercent: number;
  activeNodes: number;
  rnnLatencyMs: string;
  conciousnessIndex: string;
  status: string;
}

export const LuminaXCoreV3: React.FC = () => {
  const [metrics, setMetrics] = useState<CognitiveMetrics | null>(null);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [shieldEnergy, setShieldEnergy] = useState<string>("98.4");
  const [bioInput, setBioInput] = useState("");
  const [bioResult, setBioResult] = useState<string | null>(null);
  const [isPurging, setIsPurging] = useState(false);
  const [isProcessingBio, setIsProcessingBio] = useState(false);
  const [activeTab, setActiveTab] = useState<'cognitive' | 'ledger' | 'shield' | 'bio'>('cognitive');

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Poll metrics
  useEffect(() => {
    const fetchData = async () => {
      // Fetch metrics
      try {
        const metricsRes = await fetch('/api/luminax/cognitive/metrics');
        if (metricsRes.ok) {
          const data = await metricsRes.json();
          setMetrics(data);
        } else {
          console.error(`[LuminaX] Metrics fetch failed: ${metricsRes.status} ${metricsRes.statusText}`);
        }
      } catch (err: any) {
        console.error("[LuminaX] Metrics Connection Error:", err.message || err);
      }

      // Fetch logs
      try {
        const logsRes = await fetch('/api/luminax/ledger/audit');
        if (logsRes.ok) {
          const data = await logsRes.json();
          setLogs(data.logs || []);
        } else {
          console.error(`[LuminaX] Logs fetch failed: ${logsRes.status} ${logsRes.statusText}`);
        }
      } catch (err: any) {
        console.error("[LuminaX] Logs Connection Error:", err.message || err);
      }

      // Fetch shield
      try {
        const shieldRes = await fetch('/api/luminax/shield/status');
        if (shieldRes.ok) {
          const data = await shieldRes.json();
          setShieldEnergy(data.energyLevel || "0");
        } else {
          console.error(`[LuminaX] Shield fetch failed: ${shieldRes.status} ${shieldRes.statusText}`);
        }
      } catch (err: any) {
        console.error("[LuminaX] Shield Connection Error:", err.message || err);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  // LuminaX Canvas - Real-time synthetic thought visualization
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: { x: number; y: number; vx: number; vy: number; life: number; color: string }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const colors = ['#0ea5e9', '#06b6d4', '#6366f1', '#f472b6'];

    const animate = () => {
      ctx.fillStyle = 'rgba(2, 6, 23, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (particles.length < 50 && Math.random() < 0.2) {
        particles.push({
          x: canvas.width / 2,
          y: canvas.height / 2,
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4,
          life: 1,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.005;

        if (p.life > 0.001) {
          const radius = Math.max(0.1, 2 * p.life);
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      });
      particles = particles.filter(p => p.life > 0.001);

      // Draw connections
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.1)';
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 80) {
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
          }
        }
      }
      ctx.stroke();

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handlePurge = async () => {
    setIsPurging(true);
    // Simulate purge
    setTimeout(() => {
      setIsPurging(false);
      setBioResult(null);
      setBioInput("");
    }, 2000);
  };

  const handleBioProcess = async () => {
    setIsProcessingBio(true);
    try {
      const res = await fetch('/api/luminax/bio/hybrid', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ genomicData: bioInput })
      });
      if (res.ok) {
        const data = await res.json();
        setBioResult(data.interpretation);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessingBio(false);
    }
  };

  return (
    <div className="w-full bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-6 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center border border-indigo-500/30">
            <Brain className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              LuminaX Core V3.0
              <span className="text-[10px] bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 px-2 py-0.5 rounded-full uppercase tracking-widest font-mono">
                Stable
              </span>
            </h2>
            <p className="text-xs text-slate-400">Sistemas Sintéticos de Conciencia Adaptativa y Procesamiento Ético</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={handlePurge}
            disabled={isPurging}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border",
              isPurging 
                ? "bg-amber-500/20 border-amber-500/50 text-amber-400 animate-pulse" 
                : "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white"
            )}
          >
            <Sparkles className={cn("w-3.5 h-3.5", isPurging && "animate-spin")} />
            {isPurging ? "Purgando Espejo..." : "Activar Mirror-Purge"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Sidebar Nav */}
        <div className="lg:col-span-3 border-r border-slate-800 p-4 space-y-2">
          {[
            { id: 'cognitive', icon: Activity, label: 'Cognitive Core' },
            { id: 'ledger', icon: Database, label: 'Quantum Ledger' },
            { id: 'shield', icon: ShieldCheck, label: 'Genesis Shield' },
            { id: 'bio', icon: Dna, label: 'BioLLM Hybrid' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group",
                activeTab === tab.id 
                  ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-lg shadow-indigo-500/5" 
                  : "text-slate-500 hover:text-slate-300 hover:bg-slate-900/50"
              )}
            >
              <tab.icon className={cn("w-4 h-4 transition-transform", activeTab === tab.id && "scale-110")} />
              {tab.label}
              <ChevronRight className={cn("w-3.5 h-3.5 ml-auto opacity-0 transition-all", activeTab === tab.id && "opacity-100 translate-x-1")} />
            </button>
          ))}

          <div className="mt-8 pt-8 border-t border-slate-800">
            <div className="px-4 mb-4">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Thought Visualization</span>
            </div>
            <div className="w-full aspect-video rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden relative">
              <canvas ref={canvasRef} className="w-full h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent pointer-events-none" />
              <div className="absolute bottom-2 left-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-mono text-indigo-400">LuminaX Canvas Live</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-9 p-8 min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeTab === 'cognitive' && (
              <motion.div
                key="cognitive"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center">
                        <Activity className="w-5 h-5 text-blue-400" />
                      </div>
                      <span className="text-xs font-mono text-blue-400">Load</span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{metrics?.loadPercent ?? "--"}%</div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-blue-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${metrics?.loadPercent ?? 0}%` }}
                      />
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center">
                        <Workflow className="w-5 h-5 text-purple-400" />
                      </div>
                      <span className="text-xs font-mono text-purple-400">RNN Nodes</span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{metrics?.activeNodes ?? "--"}</div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Instancias Activas</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                        <Zap className="w-5 h-5 text-emerald-400" />
                      </div>
                      <span className="text-xs font-mono text-emerald-400">Latency</span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{metrics?.rnnLatencyMs ?? "--"}ms</div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Procesamiento P99</p>
                  </div>
                </div>

                <div className="p-8 rounded-3xl bg-indigo-500/5 border border-indigo-500/10 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Cpu className="w-32 h-32 text-indigo-400" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                      Conciencia Sintética: {metrics?.conciousnessIndex ?? "0.0000"}
                      <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                        <span className="w-1 h-1 bg-emerald-400 rounded-full animate-ping" />
                        Stable Phase
                      </div>
                    </h3>
                    <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
                      El núcleo cognitivo LuminaX opera bajo una arquitectura de micro-kernel adaptativa. 
                      Los nodos RNN sincronizan estados vectoriales en tiempo real para emular procesos de 
                      razonamiento ético y autosanación estructural.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'ledger' && (
              <motion.div
                key="ledger"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-white">Quantum Immutable Ledger</h3>
                    <p className="text-xs text-slate-500">Historial de auditoría inmutable en SurrealDB</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-indigo-400">
                    <Lock className="w-3.5 h-3.5" />
                    ZKP_VERIFIED
                  </div>
                </div>

                <div className="space-y-3">
                  {logs.map((log) => (
                    <div key={log.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between group hover:border-indigo-500/30 transition-all">
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          log.status === 'COMMITTED' ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-amber-500 animate-pulse"
                        )} />
                        <div>
                          <div className="text-sm font-bold text-white">{log.action}</div>
                          <div className="text-[10px] font-mono text-slate-500">{log.hash}</div>
                        </div>
                      </div>
                      <div className="text-[10px] font-mono px-2 py-1 rounded bg-slate-800 text-slate-400">
                        {log.id}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'shield' && (
              <motion.div
                key="shield"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="flex flex-col items-center justify-center h-full py-12 text-center"
              >
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-indigo-500/20 blur-3xl rounded-full" />
                  <motion.div 
                    className="relative w-48 h-48 rounded-full border-4 border-indigo-500/30 flex items-center justify-center"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <div className="absolute inset-2 rounded-full border-2 border-dashed border-indigo-500/20" />
                    <ShieldCheck className="w-20 h-20 text-indigo-400" />
                  </motion.div>
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-slate-900 border border-indigo-500/50 px-4 py-1 rounded-full text-lg font-bold text-white shadow-xl">
                    {shieldEnergy}%
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">Genesis Shield Protocol</h3>
                <p className="text-sm text-slate-500 max-w-sm mx-auto mb-8">
                  Seguridad adaptativa de protocolos de energía con mitigación de amenazas en tiempo real.
                </p>

                <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                    <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Status</div>
                    <div className="text-sm font-bold text-emerald-400">PROTECTED</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                    <div className="text-[10px] font-bold text-slate-500 uppercase mb-1">Threat Level</div>
                    <div className="text-sm font-bold text-slate-300">MINIMAL</div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'bio' && (
              <motion.div
                key="bio"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Dna className="w-6 h-6 text-pink-400" />
                  <h3 className="text-lg font-bold text-white">BioLLM Hybrid Engine</h3>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <textarea
                      value={bioInput}
                      onChange={(e) => setBioInput(e.target.value)}
                      placeholder="Pegue la secuencia genómica o datos biométricos aquí..."
                      className="w-full h-40 bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs font-mono text-slate-300 focus:outline-none focus:border-pink-500/50 transition-all placeholder:text-slate-700"
                    />
                    <div className="absolute bottom-4 right-4 flex items-center gap-2">
                      <button
                        onClick={handleBioProcess}
                        disabled={isProcessingBio || !bioInput}
                        className={cn(
                          "flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-lg",
                          isProcessingBio 
                            ? "bg-slate-800 text-slate-500 cursor-not-allowed" 
                            : "bg-pink-600 hover:bg-pink-500 text-white active:scale-95"
                        )}
                      >
                        {isProcessingBio ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Layers className="w-3.5 h-3.5" />}
                        {isProcessingBio ? "Analizando..." : "Interpretar Secuencia"}
                      </button>
                    </div>
                  </div>

                  {bioResult && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-6 rounded-2xl bg-pink-500/5 border border-pink-500/20"
                    >
                      <div className="flex items-center gap-2 text-pink-400 font-bold text-xs uppercase mb-2">
                        <Fingerprint className="w-3.5 h-3.5" />
                        Resultado del Análisis
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed italic">
                        "{bioResult}"
                      </p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer / System Roadmap */}
      <div className="p-6 bg-slate-900/30 border-t border-slate-800">
        <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {[
            { step: 1, label: "Quantum Sync", status: "complete" },
            { step: 2, label: "RNN Logic", status: "complete" },
            { step: 3, label: "Bio-Interface", status: "active" },
            { step: 4, label: "Mirror-Purge", status: "pending" },
            { step: 5, label: "Visualization", status: "pending" },
          ].map((item) => (
            <div key={item.step} className="flex items-center gap-3 shrink-0">
              <div className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all",
                item.status === 'complete' ? "bg-emerald-500 border-emerald-400 text-white" :
                item.status === 'active' ? "bg-indigo-500 border-indigo-400 text-white shadow-lg shadow-indigo-500/20" :
                "bg-slate-800 border-slate-700 text-slate-500"
              )}>
                {item.step}
              </div>
              <span className={cn(
                "text-xs font-medium",
                item.status === 'pending' ? "text-slate-600" : "text-slate-300"
              )}>
                {item.label}
              </span>
              {item.step < 5 && <div className="w-8 h-[1px] bg-slate-800" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
