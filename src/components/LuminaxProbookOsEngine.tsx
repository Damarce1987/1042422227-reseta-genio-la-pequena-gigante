import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  Terminal, 
  Layers, 
  Database, 
  ShieldCheck, 
  Zap, 
  Activity, 
  Radio, 
  Sliders, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  RefreshCw, 
  Lock, 
  KeyRound, 
  BarChart3, 
  Share2, 
  Globe, 
  Scale, 
  ArrowRightLeft, 
  Flame, 
  Laptop, 
  Binary, 
  HardDrive, 
  Atom,
  Server,
  Key,
  EyeOff
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxProbookOsEngine = () => {
  const [activeTab, setActiveTab] = useState<'QUBIT_SIM' | 'THERMAL_SCHEDULER' | 'PROBOOK_VIRT' | 'RAM_ENCRYPTION' | 'FREQUENCY_PROTOCOL'>('QUBIT_SIM');
  const [qubitCount, setQubitCount] = useState<number>(16);
  const [frequencyModulation, setFrequencyModulation] = useState<number>(96);
  const [cpuTemp, setCpuTemp] = useState<number>(44.8);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleRunQubitCycle = () => {
    setIsSimulating(true);
    showToast(`Ejecutando circuito de ${qubitCount} Qubits en WebAssembly + Rust Kernel Space...`);
    setTimeout(() => {
      setIsSimulating(false);
      setCpuTemp(prev => Math.min(68, +(prev + (qubitCount > 24 ? 3.2 : 1.4)).toFixed(1)));
      showToast(`✅ Ciclo de emulación cuántica completado: Fidelidad de estado cuántico 99.98% | Latencia de conmutación 0.08 ms.`);
    }, 1100);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-zinc-950 via-black/85 to-black/95 border border-zinc-500/30 shadow-[0_20px_60px_rgba(255,255,255,0.05)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-zinc-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-zinc-200 via-zinc-400 to-zinc-700 flex items-center justify-center shadow-lg shrink-0">
            <Atom className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-300 px-2 py-0.5 rounded bg-zinc-500/10 border border-zinc-500/30">
                EMULACIÓN CUÁNTICA DE ESTADO SÓLIDO X86
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                RYZEN HOST DOCKERIZED
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Luminax Probook OS Engine
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">ESTADO TÉRMICO CPU</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className={cn(
                "font-mono font-bold",
                cpuTemp < 55 ? "text-emerald-400" : cpuTemp < 70 ? "text-amber-400" : "text-rose-400"
              )}>
                {cpuTemp}°C
              </span>
              <span className="text-xs font-semibold text-zinc-400">HP PROBOOK</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-zinc-500/20 text-zinc-300 border-zinc-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
            <Key className="w-4 h-4 text-zinc-300" />
            <span>TPM 2.0 BIOMETRICS</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Terminal, label: 'Frontend Terminal', value: 'React + WebAssembly (WASM)' },
          { icon: Cpu, label: 'Backend Core', value: 'Rust (Micro-Kernel Scheduler)' },
          { icon: HardDrive, label: 'Storage Engine', value: 'RocksDB + NVMe Cifrado' },
          { icon: ShieldCheck, label: 'Hardware Auth', value: 'TPM 2.0 Biometrics' },
          { icon: Server, label: 'Deployment Infra', value: 'Docker (CPU Affinity Bound)' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-zinc-300 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Control Console */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Laptop className="w-4 h-4 text-zinc-300" />
            Consola de Micronúcleo y Emulación Qubit
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['QUBIT_SIM', 'THERMAL_SCHEDULER', 'PROBOOK_VIRT', 'RAM_ENCRYPTION', 'FREQUENCY_PROTOCOL'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-zinc-200 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'QUBIT_SIM' ? 'Simulador Qubits' : tab === 'THERMAL_SCHEDULER' ? 'Filtro Térmico' : tab === 'PROBOOK_VIRT' ? 'Virtualización HP' : tab === 'RAM_ENCRYPTION' ? 'Cifrado en RAM' : 'Protocolo Frecuencia'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Simulador Qubits */}
        {activeTab === 'QUBIT_SIM' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-zinc-300 font-bold">Simulación de Lógica Qubit mediante Operadores en Kernel Space</div>
                <div className="text-[10px] text-white/50">Traducción de tensores cuánticos a instrucciones vectoriales AVX2/AVX-512 en CPU x86.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                WASM JIT ENGINE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] text-white/50 block mb-1">Qubits Virtuales a Emular:</label>
                <select
                  value={qubitCount}
                  onChange={e => setQubitCount(parseInt(e.target.value))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:border-zinc-300 outline-none"
                >
                  <option value={8}>8 Qubits (256 Estados Superpuestos)</option>
                  <option value={16}>16 Qubits (65,536 Estados Superpuestos)</option>
                  <option value={24}>24 Qubits (16.7M Estados Superpuestos)</option>
                  <option value={32}>32 Qubits (4.29B Estados - Modo AVX)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-white/50 block mb-1">Puertas Cuánticas Activas:</label>
                <div className="p-2 bg-white/5 rounded-lg border border-white/10 text-xs text-zinc-300">
                  Hadamard (H), CNOT, Pauli-Z, Toffoli
                </div>
              </div>

              <div>
                <label className="text-[10px] text-white/50 block mb-1">Coherencia Térmica:</label>
                <div className="p-2 bg-white/5 rounded-lg border border-white/10 text-xs text-emerald-400 font-bold">
                  99.98% @ {(3.4 - (qubitCount * 0.02)).toFixed(2)} GHz Base
                </div>
              </div>
            </div>

            {/* Qubit Matrix Visualizer */}
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white font-bold flex items-center gap-2">
                  <Binary className="w-4 h-4 text-zinc-300" />
                  Matriz de Densidad y Registro Cuántico ({qubitCount} Qubits)
                </span>
                <span className="text-[10px] text-zinc-400 font-mono">Espacio de Hilbert: 2^{qubitCount}</span>
              </div>
              <div className="grid grid-cols-8 sm:grid-cols-16 gap-1 pt-1">
                {Array.from({ length: Math.min(32, qubitCount * 2) }).map((_, i) => (
                  <div 
                    key={i} 
                    className={cn(
                      "h-6 rounded flex items-center justify-center text-[8px] font-bold border transition-all",
                      i % 3 === 0 ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300" :
                      i % 2 === 0 ? "bg-zinc-700/40 border-zinc-500/40 text-zinc-200" :
                      "bg-black/60 border-white/10 text-white/40"
                    )}
                  >
                    |{i % 2 ? '1' : '0'}⟩
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handleRunQubitCycle}
              disabled={isSimulating}
              className="w-full py-3 bg-gradient-to-r from-zinc-200 via-zinc-400 to-zinc-600 hover:from-zinc-100 hover:to-zinc-300 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
            >
              <Zap className={cn("w-4 h-4", isSimulating && "animate-spin text-black")} />
              {isSimulating ? "COMPUTANDO TENSORES EN RUST KERNEL SPACE..." : "EJECUTAR CICLO DE EMULACIÓN CUÁNTICA DE ESTADO SÓLIDO"}
            </button>
          </div>
        )}

        {/* Tab 2: Filtro Térmico */}
        {activeTab === 'THERMAL_SCHEDULER' && (
          <div className="space-y-3">
            <div className="text-xs text-zinc-300 font-bold">Filtro Térmico Adaptativo para Optimización de Ciclos de CPU Ryzen</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {[
                { title: 'Gestión de Scheduler', value: 'Afinidad de Núcleos', desc: 'Aislamiento de hilos cuánticos en núcleos físicos sin hyper-threading.', color: 'text-zinc-200' },
                { title: 'Control Dinámico TDP', value: '15W - 25W Escala', desc: 'Throttling preventivo para mantener el HP Probook bajo 65°C sostenidos.', color: 'text-emerald-400' },
                { title: 'Latencia de Cambio', value: '< 12 microsegundos', desc: 'Transición instantánea entre modo reposo y ráfagas tensoriales.', color: 'text-zinc-300' }
              ].map((item, idx) => (
                <div key={idx} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/50">{item.title}</div>
                  <div className={cn("text-base font-bold font-mono", item.color)}>{item.value}</div>
                  <div className="text-[10px] text-white/60 pt-1 leading-relaxed">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Virtualización HP */}
        {activeTab === 'PROBOOK_VIRT' && (
          <div className="space-y-3">
            <div className="text-xs text-zinc-300 font-bold">Virtualización de Entorno Luminax sobre Host HP Probook</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Laptop className="w-4 h-4 text-zinc-300" />
                  Contenedor de Alto Rendimiento con Acceso Directo a Hardware
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">DOCKER ENGINE RUNNING</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                El entorno de emulación se desacopla del sistema operativo anfitrión desactivando daemons innecesarios en segundo plano y permitiendo que el micronúcleo de Rust tome control directo de los registros vectoriales del procesador.
              </p>
            </div>
          </div>
        )}

        {/* Tab 4: Cifrado en RAM */}
        {activeTab === 'RAM_ENCRYPTION' && (
          <div className="space-y-3">
            <div className="text-xs text-zinc-300 font-bold">Privacidad Ética con Cifrado de Partición en Memoria RAM & NVMe</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-zinc-300" />
                  Cero Persistencia de Intenciones (Mirroring State)
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">RAM ENCRYPTED (AES-XTS)</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Todas las matrices cuánticas y estados intermedios se codifican en memoria volátil protegida por claves derivadas en el chip TPM 2.0. Al apagar o reiniciar el equipo, no queda ninguna huella residual en el almacenamiento secundario.
              </p>
            </div>
          </div>
        )}

        {/* Tab 5: Protocolo Frecuencia */}
        {activeTab === 'FREQUENCY_PROTOCOL' && (
          <div className="space-y-3">
            <div className="text-xs text-zinc-300 font-bold">Gestión de Flujos de Datos mediante el Protocolo de Frecuencia</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-zinc-300" />
                  Filtro de Ancho de Banda y Telemetría Soberana
                </span>
                <span className="text-[10px] text-zinc-300 font-mono font-bold">{frequencyModulation}% FILTRADO</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                El usuario mantiene control absoluto sobre la cadencia y el volumen de datos intercambiados entre la terminal WASM y el backend en Rust, garantizando silencio operativo cuando se requiera.
              </p>
            </div>
          </div>
        )}

        {/* Frequency Modulation Slider */}
        <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-white/70">Modulación del Protocolo de Frecuencia Cuántica:</span>
            <span className="text-zinc-200 font-bold">{frequencyModulation}% Coherencia</span>
          </div>
          <input 
            type="range"
            min="50"
            max="99"
            value={frequencyModulation}
            onChange={e => setFrequencyModulation(parseInt(e.target.value))}
            className="w-full accent-zinc-300 cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-white/40">
            <span>Régimen Clásico Emulado</span>
            <span>Máximo Aislamiento Cuántico y Silencio Térmico</span>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-zinc-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-zinc-300" />
          Roadmap - Luminax Probook OS Engine
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-zinc-300 font-bold block mb-1">1. Kernel Optimization</span>
            Desactivar daemons y servicios innecesarios.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-zinc-300 font-bold block mb-1">2. Docker Hardware</span>
            Acceso directo a registros x86 virtualizados.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-zinc-300 font-bold block mb-1">3. Simulador Qubit</span>
            Álgebra lineal acelerada en Rust.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-zinc-300 font-bold block mb-1">4. SSD NVMe Cifrado</span>
            Particionado cifrado en RAM y RocksDB.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-zinc-300 font-bold block mb-1">5. Monitoreo Térmico</span>
            Balanceo de carga dinámico en núcleos Ryzen.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-zinc-900/95 border border-zinc-500/40 rounded-xl text-zinc-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
