import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  EyeOff, 
  Lock, 
  Zap, 
  Globe, 
  Cpu, 
  Database, 
  Activity, 
  WifiOff, 
  UserCheck,
  Binary,
  Layers,
  ChevronRight,
  ShieldCheck,
  Clock,
  Map,
  Key,
  Terminal,
  RefreshCw
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const LuminaxEspejoSilente = () => {
  const [frequency, setFrequency] = useState(42);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showKeyGen, setShowKeyGen] = useState(false);
  const [isolationStatus, setIsolationStatus] = useState<'ACTIVE' | 'ISOLATING'>('ACTIVE');

  // Simulate ephemeral processing
  const [memSignals, setMemSignals] = useState<{id: number, type: string, life: number}[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMemSignals(prev => 
        prev.map(s => ({ ...s, life: s.life - 10 }))
            .filter(s => s.life > 0)
      );
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const triggerProcess = () => {
    setIsProcessing(true);
    const newSignal = {
      id: Date.now(),
      type: ['INTENT_ECHO', 'REFLECT_LOGIC', 'WASM_COMPUTE'][Math.floor(Math.random() * 3)],
      life: 100
    };
    setMemSignals(prev => [...prev, newSignal]);
    setTimeout(() => setIsProcessing(false), 800);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-black border border-zinc-800 shadow-[0_0_50px_rgba(255,255,255,0.03)] backdrop-blur-3xl font-mono text-zinc-400">
      {/* Top Banner: Sovereignty Status */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 border-b border-zinc-900 pb-8">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-inner overflow-hidden">
              <Shield className="w-8 h-8 text-zinc-100 opacity-20 absolute" />
              <div className="relative z-10 w-full h-full flex items-center justify-center bg-gradient-to-tr from-zinc-950 to-zinc-900">
                <div className="w-8 h-8 rounded-full border-2 border-zinc-100 border-t-transparent animate-spin opacity-40" />
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-4 border-black" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase">Espejo Silente v1.0</span>
              <span className="px-1.5 py-0.5 rounded-sm bg-zinc-900 border border-zinc-800 text-[8px] font-bold text-emerald-400">JURISDICCIÓN SUIZA</span>
            </div>
            <h2 className="text-2xl font-bold text-zinc-100 tracking-tighter uppercase">Luminax Espejo Silente</h2>
            <div className="flex items-center gap-2 mt-1">
              <EyeOff className="w-3 h-3 text-zinc-600" />
              <span className="text-[10px] text-zinc-600 italic">Arquitectura de Procesamiento Efímero</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <div className="px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col items-end">
            <span className="text-[9px] font-bold text-zinc-600 uppercase">Routing Policy</span>
            <span className="text-xs font-bold text-zinc-400 flex items-center gap-2">
              <WifiOff className="w-3 h-3 text-rose-500" />
              UK_EXCLUSION_ACTIVE
            </span>
          </div>
          <div className="px-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col items-end">
            <span className="text-[9px] font-bold text-zinc-600 uppercase">Compute Mode</span>
            <span className="text-xs font-bold text-zinc-400 flex items-center gap-2">
              <Binary className="w-3 h-3 text-zinc-500" />
              CLIENT_WASM
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Frequency & Privacy Controls */}
        <div className="lg:col-span-5 space-y-6">
          {/* Frequency Filter */}
          <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2 text-xs font-bold text-zinc-300">
                <Activity className="w-4 h-4 text-zinc-500" />
                FILTRO DE FRECUENCIA
              </div>
              <span className="text-xs font-bold text-zinc-500">{frequency}% Authorized</span>
            </div>
            <input 
              type="range"
              min="0"
              max="100"
              value={frequency}
              onChange={(e) => setFrequency(parseInt(e.target.value))}
              className="w-full h-1 bg-zinc-900 appearance-none rounded-full accent-zinc-100 cursor-pointer"
            />
            <p className="text-[10px] text-zinc-600 leading-relaxed uppercase tracking-tighter">
              Modula el volumen de flujo de datos autorizado. El control soberano reside exclusivamente en el dispositivo final.
            </p>
          </div>

          {/* Ethical Privacy Mirror */}
          <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900 space-y-4 relative overflow-hidden group">
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-300">
              <EyeOff className="w-4 h-4 text-zinc-500" />
              PRIVACIDAD DEL YO
            </div>
            <div className="h-24 bg-zinc-900/50 rounded-xl border border-zinc-800 relative flex items-center justify-center overflow-hidden">
              <AnimatePresence>
                {memSignals.map(signal => (
                  <motion.div
                    key={signal.id}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: signal.life / 100, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="px-3 py-1 rounded bg-zinc-100/5 border border-zinc-100/10 text-[9px] text-zinc-100/40">
                      {signal.type} -- TTL: {signal.life}ms
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {!isProcessing && memSignals.length === 0 && (
                <span className="text-[9px] text-zinc-700 italic">Esperando reflejo de pensamiento...</span>
              )}
            </div>
            <button 
              onClick={triggerProcess}
              className="w-full py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-[10px] font-bold text-zinc-400 hover:text-zinc-100 transition-colors uppercase"
            >
              Simular Procesamiento Efímero
            </button>
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <ShieldCheck className="w-12 h-12 text-zinc-100/5" />
            </div>
          </div>
        </div>

        {/* Right Column: Infra & Isolation */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Geo Isolation */}
            <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-zinc-300 uppercase">
                <Globe className="w-4 h-4 text-zinc-500" />
                Aislamiento Geográfico
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-zinc-500">Exit Node</span>
                  <span className="text-zinc-300 font-bold">CH_ZURICH_01</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-zinc-500">Exclusion Zone</span>
                  <span className="text-rose-500 font-bold uppercase">UK_TERRITORY_BLOCK</span>
                </div>
                <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ x: [-20, 100] }} 
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="w-1/4 h-full bg-zinc-100 opacity-20" 
                  />
                </div>
              </div>
            </div>

            {/* Auth: Passkeys */}
            <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-zinc-300 uppercase">
                <Key className="w-4 h-4 text-zinc-500" />
                Auth: Local Passkeys
              </div>
              <button 
                onClick={() => setShowKeyGen(true)}
                className="w-full h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center gap-2 text-[10px] font-bold text-zinc-400 hover:bg-zinc-800 transition-all"
              >
                <UserCheck className="w-3 h-3" />
                AUTENTICAR LOCALMENTE
              </button>
              <div className="text-[8px] text-zinc-700 uppercase tracking-widest text-center">
                Sin proveedores de identidad externos. 100% Peer-to-Peer.
              </div>
            </div>
          </div>

          {/* Tech Spec Terminal */}
          <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-900 space-y-4 relative">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-zinc-300 uppercase">
                <Terminal className="w-4 h-4 text-zinc-500" />
                System_Core_Log
              </div>
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-800" />
              </div>
            </div>
            <div className="font-mono text-[10px] space-y-1.5 overflow-hidden max-h-32">
              <div className="text-zinc-600">[INFO] Initializing sovereign environment (k3s)...</div>
              <div className="text-zinc-600">[INFO] Apply E2E local encryption on client node.</div>
              <div className="text-rose-900">[WARN] Dropping packets from GB-origin (UK Exclusion).</div>
              <div className="text-zinc-100">[EXEC] WASM_ENGINE_READY: Processing reflections in local memory.</div>
              <div className="text-zinc-600">[INFO] Intent discarded. Zero-persistence verified.</div>
              <div className="text-zinc-100">[EXEC] REDIS_VOLATILE: TTL set to 500ms. Non-persistent mode active.</div>
            </div>
          </div>
        </div>
      </div>

      {/* Roadmap Mini Display */}
      <div className="mt-8 pt-6 border-t border-zinc-900">
        <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 mb-4 uppercase tracking-[0.3em]">
          <Clock className="w-3 h-3" />
          Roadmap de Ejecución Ética
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            'E2E_ISOLATION',
            'UK_FIREWALL',
            'RUST_SILENCE',
            'FREQ_MODULATION',
            'ETHICAL_AUDIT'
          ].map((step, i) => (
            <div key={i} className="px-3 py-2 rounded border border-zinc-900 bg-zinc-950/50 flex flex-col gap-1">
              <span className="text-[8px] text-zinc-700 font-bold">STEP_0{i+1}</span>
              <span className="text-[9px] text-zinc-500 font-bold truncate">{step}</span>
              <div className="w-full h-0.5 bg-zinc-900 mt-1">
                <div className={cn("h-full bg-zinc-600", i < 3 ? "w-full" : i === 3 ? "w-1/2" : "w-0")} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Auth Success Overlay Simulation */}
      <AnimatePresence>
        {showKeyGen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowKeyGen(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-sm p-8 bg-zinc-950 border border-zinc-800 rounded-3xl shadow-2xl space-y-6"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                <RefreshCw className="w-8 h-8 text-zinc-100 animate-spin" />
              </div>
              <div className="text-center space-y-2">
                <h4 className="text-zinc-100 font-bold uppercase tracking-widest">Generando Par de Claves</h4>
                <p className="text-[10px] text-zinc-500 leading-relaxed">
                  Cifrado de extremo a extremo inicializado localmente. Verificando integridad del nodo cliente en entorno soberano.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 font-mono text-[8px] text-zinc-600 break-all">
                SEC_PUB_KEY: 0x4f...8a2b...91c3...e7d4...22b1...55a9...00c1...f3b2
              </div>
              <button 
                onClick={() => setShowKeyGen(false)}
                className="w-full py-3 bg-zinc-100 text-black font-bold rounded-xl text-xs uppercase"
              >
                Confirmar Soberanía
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
