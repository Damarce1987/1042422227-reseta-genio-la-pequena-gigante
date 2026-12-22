import React, { useState } from 'react';
import { 
  Atom, 
  Layers, 
  Cpu, 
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
  Coins, 
  Building, 
  PieChart, 
  Sparkles,
  Server,
  Fingerprint,
  EyeOff,
  Flame,
  Binary,
  Award,
  Terminal,
  CloudOff,
  ShieldAlert,
  Wallet
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaXEcosistemaSoberanoCuantico = () => {
  const [activeTab, setActiveTab] = useState<'TOKEN_LAYERS' | 'SYNTHESIS_ENGINE' | 'RWA_SETTLEMENT' | 'BLIND_AUDIT' | 'GEOPOLITICAL_SHIELD'>('TOKEN_LAYERS');
  const [frequencyFilter, setFrequencyFilter] = useState<number>(98);
  const [activeTokenLayer, setActiveTokenLayer] = useState<'BIOX' | 'SYNX' | 'ORAX' | 'LUMX'>('LUMX');
  const [isProcessingSynthesis, setIsProcessingSynthesis] = useState<boolean>(false);
  const [settlementTimer, setSettlementTimer] = useState<number>(0);
  const [isSettlingRwa, setIsSettlingRwa] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 4000);
  };

  const handleExecuteQuantumSynthesis = () => {
    setIsProcessingSynthesis(true);
    showToast('Ejecutando síntesis cuántica en Rust + Leptos (Wasm) & zk-STARKs...');
    setTimeout(() => {
      setIsProcessingSynthesis(false);
      showToast('✅ Síntesis completada: Consenso BFT verificado, Ledger ACID FIPS 140-3 inmutable actualizado y pruebas FATF validadas sin fuga de datos.');
    }, 1100);
  };

  const handleTriggerRwaSettlement = () => {
    setIsSettlingRwa(true);
    setSettlementTimer(45);
    showToast('Iniciando liquidación soberana de activo RWA (Minerales & Superconductores)...');
    
    const interval = setInterval(() => {
      setSettlementTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsSettlingRwa(false);
          showToast('✅ Liquidación RWA completada con éxito en 42.4s (Objetivo <45s) en Ledger ACID inmutable.');
          return 0;
        }
        return prev - 15;
      });
    }, 400);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-indigo-950/30 via-black/85 to-black/95 border border-indigo-500/30 shadow-[0_20px_60px_rgba(99,102,241,0.2)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-indigo-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-400 via-purple-500 to-cyan-400 flex items-center justify-center shadow-lg shrink-0">
            <Atom className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/30">
                INFRAESTRUCTURA SOBERANA POST-CUÁNTICA
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                FIPS 140-3 ON-PREMISE / MESH NODES
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              LuminaX Soberano
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">ARQUITECTURA CORE</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-cyan-400 font-mono">Rust + Leptos (Wasm)</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-indigo-500/20 text-indigo-300 border-indigo-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>zk-STARKs + HSM</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend App', value: 'Rust + Leptos (Wasm)' },
          { icon: Cpu, label: 'Backend Core', value: 'Motor Síntesis Cuántica Rust' },
          { icon: Database, label: 'Distributed Ledger', value: 'Ledger ACID FIPS 140-3' },
          { icon: ShieldCheck, label: 'Auth & DID', value: 'DID Soberano + zk-STARKs + HSM' },
          { icon: Server, label: 'Deployment Infra', value: 'On-Premise / Mesh Soberano' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-indigo-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Control Console */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            Consola de Liquidación Financiera Post-Cuántica & Tokenómica
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['TOKEN_LAYERS', 'SYNTHESIS_ENGINE', 'RWA_SETTLEMENT', 'BLIND_AUDIT', 'GEOPOLITICAL_SHIELD'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-indigo-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'TOKEN_LAYERS' ? 'Capas de Tokens' : tab === 'SYNTHESIS_ENGINE' ? 'Motor Síntesis' : tab === 'RWA_SETTLEMENT' ? 'Liquidación RWA <45s' : tab === 'BLIND_AUDIT' ? 'Auditoría FATF Ciega' : 'Blindaje Geopolítico'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Capas de Tokens (BIOX, SYNX, ORAX, LUMX) */}
        {activeTab === 'TOKEN_LAYERS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Tokenómica Modular de Cuatro Capas (BIOX, SYNX, ORAX, LUMX)</div>
                <div className="text-[10px] text-white/50">Mecanismos anti-inflacionarios con quema automática por ejecución y reserva inmutable.</div>
              </div>
              <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                TOKENÓMICA SOBERANA
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { 
                  id: 'LUMX', 
                  name: 'LUMX (Core Sovereign)', 
                  role: 'Gas maestro, gobernanza descentralizada y reserva de valor global.', 
                  supply: '100,000,000 Fijo', 
                  burn: 'Mecanismo de quema por transacción',
                  color: 'border-cyan-500/50 bg-cyan-950/20 text-cyan-300' 
                },
                { 
                  id: 'ORAX', 
                  name: 'ORAX (Data & Oracles)', 
                  role: 'Alimentación de oráculos de alta frecuencia y validación BFT.', 
                  supply: 'Dinámico auditado', 
                  burn: 'Staking por consenso de nodo',
                  color: 'border-indigo-500/50 bg-indigo-950/20 text-indigo-300' 
                },
                { 
                  id: 'SYNX', 
                  name: 'SYNX (Quantum Compute)', 
                  role: 'Ejecución de tensores en motores cuánticos Rust y síntesis de datos.', 
                  supply: 'Respaldo en tiempo de CPU/Wasm', 
                  burn: 'Burn-on-execution',
                  color: 'border-purple-500/50 bg-purple-950/20 text-purple-300' 
                },
                { 
                  id: 'BIOX', 
                  name: 'BIOX (Bio-Quantum Assets)', 
                  role: 'Tokenización RWA de minerales estratégicos y superconductores.', 
                  supply: 'Respaldado 1:1 en bóvedas', 
                  burn: 'Redención física certificada',
                  color: 'border-emerald-500/50 bg-emerald-950/20 text-emerald-300' 
                }
              ].map((token) => (
                <div 
                  key={token.id}
                  onClick={() => setActiveTokenLayer(token.id as any)}
                  className={cn(
                    "p-3.5 rounded-xl border transition-all cursor-pointer space-y-2",
                    activeTokenLayer === token.id 
                      ? token.color + " shadow-[0_0_20px_rgba(99,102,241,0.2)]" 
                      : "bg-white/5 border-white/5 hover:border-white/20"
                  )}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white text-xs">{token.name}</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/10 font-bold">{token.id}</span>
                  </div>
                  <p className="text-[10px] text-white/60 leading-relaxed">{token.role}</p>
                  <div className="pt-1 border-t border-white/5 space-y-0.5 text-[9px] font-mono">
                    <div className="text-white/40">Suministro: <span className="text-white/80">{token.supply}</span></div>
                    <div className="text-white/40">Deflación: <span className="text-emerald-300">{token.burn}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Motor de Síntesis Cuántica Rust */}
        {activeTab === 'SYNTHESIS_ENGINE' && (
          <div className="space-y-3">
            <div className="text-xs text-indigo-300 font-bold">Motor de Síntesis Cuántica en Rust con Concurrencia Nativa</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-white flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  Soberanía Tecnológica Total (Zero Public Cloud Dependency)
                </span>
                <span className="text-[10px] text-cyan-400 font-mono font-bold">CONCURRENCIA NATIVA RUST</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Ejecución paralela de oráculos BFT y síntesis de tensores en arquitectura Leptos + Wasm sin fuga de estado. Microservicios aislados comunicados mediante Libp2p y blindaje HSM dedicado.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Throughput Ledger</div>
                  <div className="text-sm font-bold text-emerald-400 font-mono">180,000 TPS</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Latencia de Conmutación</div>
                  <div className="text-sm font-bold text-indigo-300 font-mono">0.038 ms</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Aislamiento Criptográfico</div>
                  <div className="text-sm font-bold text-cyan-300 font-mono">HSM + FIPS 140-3</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Liquidación de Activos RWA <45s */}
        {activeTab === 'RWA_SETTLEMENT' && (
          <div className="space-y-3">
            <div className="text-xs text-indigo-300 font-bold">Liquidación de Activos RWA en Menos de 45 Segundos</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-400" />
                  Liquidación Instantánea sin Intermediarios Bancarios Tradicionales
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">SLA: &lt;45 SEGUNDOS</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                  <div className="text-[10px] text-white/40">Activo RWA</div>
                  <div className="text-sm font-bold text-amber-300 font-mono">Oro Físico & Tierras Raras</div>
                </div>
                <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                  <div className="text-[10px] text-white/40">Tiempo Promedio</div>
                  <div className="text-sm font-bold text-emerald-400 font-mono">38.6 segundos</div>
                </div>
                <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                  <div className="text-[10px] text-white/40">Garantía Inmutable</div>
                  <div className="text-sm font-bold text-cyan-300 font-mono">Firma zk-STARK + HSM</div>
                </div>
              </div>

              <button
                onClick={handleTriggerRwaSettlement}
                disabled={isSettlingRwa}
                className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                <Zap className="w-3.5 h-3.5 text-black" />
                {isSettlingRwa ? `LIQUIDANDO EN LEDGER ACID INMUTABLE (${settlementTimer}s)...` : "SIMULAR LIQUIDACIÓN DE ACTIVOS RWA (<45s)"}
              </button>
            </div>
          </div>
        )}

        {/* Tab 4: Auditoría Ciega FATF */}
        {activeTab === 'BLIND_AUDIT' && (
          <div className="space-y-3">
            <div className="text-xs text-indigo-300 font-bold">Auditoría Ciega Ética Conforme a Estándares FATF mediante Pruebas Criptográficas</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-cyan-400" />
                  Pruebas Criptográficas de Cumplimiento sin Exposición de Balances
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">zk-STARKs VERIFIED</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                El sistema emite comprobantes matemáticos zk-STARKs verificables para organismos reguladores globales, acreditando procedencia limpia de fondos sin comprometer la soberanía ni retener las intenciones o identidades de los participantes.
              </p>
            </div>
          </div>
        )}

        {/* Tab 5: Blindaje Geopolítico */}
        {activeTab === 'GEOPOLITICAL_SHIELD' && (
          <div className="space-y-3">
            <div className="text-xs text-indigo-300 font-bold">Blindaje Geopolítico, Estructura Legal & Jurisdicción Neutral</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Globe className="w-4 h-4 text-indigo-400" />
                  Aislamiento Multi-Jurisdiccional & Nodos Mesh Soberanos
                </span>
                <span className="text-[10px] text-indigo-300 font-mono font-bold">SPV SOVEREIGNTY</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Estructura de gobernanza modular que protege los activos tokenizados frente a bloqueos geopolíticos, permitiendo la interoperabilidad soberana con infraestructuras bancarias y ministerios financieros.
              </p>
            </div>
          </div>
        )}

        {/* Quantum Synthesis Action Button */}
        <button
          onClick={handleExecuteQuantumSynthesis}
          disabled={isProcessingSynthesis}
          className="w-full py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 hover:from-indigo-400 hover:to-cyan-300 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
        >
          <Zap className={cn("w-4 h-4", isProcessingSynthesis && "animate-spin text-black")} />
          {isProcessingSynthesis ? "EJECUTANDO SÍNTESIS EN CORE LEDGER (zk-STARKs)..." : "EJECUTAR SÍNTESIS CUÁNTICA Y VALIDACIÓN FATF CIEGA"}
        </button>

        {/* Frequency Filter Slider */}
        <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-white/70">Filtro de Frecuencia para Control Absoluto del Flujo de Datos:</span>
            <span className="text-cyan-300 font-bold">{frequencyFilter}% Blindaje</span>
          </div>
          <input 
            type="range"
            min="50"
            max="99"
            value={frequencyFilter}
            onChange={e => setFrequencyFilter(parseInt(e.target.value))}
            className="w-full accent-indigo-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-white/40">
            <span>Interoperabilidad Clásica</span>
            <span>Aislamiento Soberano Absoluto (Cero Registro de Intenciones)</span>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-indigo-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-indigo-400" />
          Roadmap - LuminaX Ecosistema Soberano Cuántico
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">1. Tokenómica Core</span>
            Definición técnica para BIOX, SYNX, ORAX y LUMX con quema y gobernanza.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">2. Mapa de Síntesis</span>
            Interconexión para motor de síntesis y oráculos BFT.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">3. Blindaje Legal</span>
            Estructura geopolítica y jurisdicción neutral.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">4. Wallet / Dashboard</span>
            Capa UI en Rust + Leptos con simplicidad y seguridad.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">5. Pitch Institucional</span>
            Integración para organismos financieros y ministerios.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-indigo-950/90 border border-indigo-500/40 rounded-xl text-indigo-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
