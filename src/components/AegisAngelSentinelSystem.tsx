import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Lock, 
  Cpu, 
  Database, 
  Sliders, 
  Activity, 
  Radio, 
  Zap, 
  Key, 
  Server, 
  Layers, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  EyeOff, 
  Clock, 
  Fingerprint, 
  Sparkles, 
  Boxes, 
  Binary, 
  Trash2, 
  Shield, 
  RadioTower,
  Network,
  RotateCcw,
  Flame
} from 'lucide-react';
import { cn } from '../lib/utils';

export const AegisAngelSentinelSystem = () => {
  const [activeTab, setActiveTab] = useState<'FREQUENCY_FILTER' | 'ANCESTRAL_INTEGRITY' | 'MIRROR_ISOLATION' | 'DEEP_ANONYMIZATION' | 'REBOUND_DEFENSE'>('FREQUENCY_FILTER');
  
  // Frequency Filter (Proactive against code injection & social engineering)
  const [frequencyIsolationLevel, setFrequencyIsolationLevel] = useState<number>(96);
  const [injectedPayloadsBlocked, setInjectedPayloadsBlocked] = useState<number>(412);
  const [socialEngineeringFilterActive, setSocialEngineeringFilterActive] = useState<boolean>(true);

  // Ancestral Integrity Signatures
  const [ancestralAssets, setAncestralAssets] = useState<Array<{ id: string; name: string; lineageProof: string; signature: string; status: string }>>([
    { id: 'AST-AEL-001', name: 'Bóveda de Identidad Soberana (DID)', lineageProof: 'Merkle-Ancestry-Genesis-01', signature: '0x9e12...44fa', status: 'Inmutablemente Validado' },
    { id: 'AST-AEL-002', name: 'Tokenización de Activos de Reserva', lineageProof: 'Genesis-Block-Lumina-Core', signature: '0x7b33...90cd', status: 'Inmutablemente Validado' },
    { id: 'AST-AEL-003', name: 'Contrato de Consenso Air-Gapped', lineageProof: 'Hardware-Enclave-HSM-Level3', signature: '0x22f1...11ae', status: 'Inmutablemente Validado' }
  ]);

  // Mirror Isolation (Zero intention storage & auto-destruction)
  const [ephemeralThoughts, setEphemeralThoughts] = useState<Array<{ id: string; query: string; ttl: string; status: string }>>([
    { id: 'thought-991', query: 'Verificación de Integridad de Nodo FIDO2', ttl: '2s restantes', status: 'En Memoria Volátil RAM' },
    { id: 'thought-992', query: 'Comprobación de Enrutamiento Homomórfico', ttl: '6s restantes', status: 'Aislamiento Criptográfico' }
  ]);
  const [isPurging, setIsPurging] = useState<boolean>(false);

  // Deep Anonymization & Anti-Tracking
  const [onionHops, setOnionHops] = useState<number>(5);
  const [zkpEntropy, setZkpEntropy] = useState<number>(99.999);
  const [stateActorTraceShield, setStateActorTraceShield] = useState<'MAXIMUM_OBSCURATION' | 'HERMETIC_ZERO_LOG'>('HERMETIC_ZERO_LOG');

  // Rebound (Zero-Fail) Defense & Air-Gapped Logical Layer
  const [reboundActive, setReboundActive] = useState<boolean>(true);
  const [neutralizedAttacks, setNeutralizedAttacks] = useState<number>(89);
  const [isSimulatingAttack, setIsSimulatingAttack] = useState<boolean>(false);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const handlePurgeEchoes = () => {
    setIsPurging(true);
    setEphemeralThoughts([]);
    showToast('🧹 Modo "Mirror": Memoria volátil destruida. Cero intenciones personales retenidas.');
    setTimeout(() => setIsPurging(false), 1200);
  };

  const handleTriggerReboundDefense = () => {
    setIsSimulatingAttack(true);
    showToast('⚡ Detectando vector de penetración maliciosa en micro-fortaleza...');
    setTimeout(() => {
      setIsSimulatingAttack(false);
      setNeutralizedAttacks(prev => prev + 1);
      setInjectedPayloadsBlocked(prev => prev + 1);
      showToast('🛡️ Sistema "Rebote" ejecutado con éxito: Tráfico anómalo reflejado al origen sin degradar la infraestructura.');
    }, 1100);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-sky-950/40 via-black/85 to-black/95 border border-sky-500/30 shadow-[0_20px_60px_rgba(14,165,233,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-sky-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shrink-0">
            <Shield className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-sky-300 px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/30">
                AEGIS-ANGEL SENTINEL SYSTEM
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                MICRO-FORTALEZAS AIR-GAPPED • SURREALDB HOMOMÓRFICA
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Aegis-Angel Sentinel System
            </h3>
            <p className="text-xs text-white/60">Arquitectura de blindaje soberano y protección de activos digitales con enfoque en discernimiento.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">RESPUESTAS REBOTE (ZERO-FAIL)</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-sky-400 font-mono">{neutralizedAttacks} Bloqueos</span>
              <span className="text-xs font-semibold text-teal-400">100% Hermético</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-sky-500/20 text-sky-300 border-sky-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(14,165,233,0.2)]">
            <Fingerprint className="w-4 h-4 text-sky-400" />
            <span>FIDO2 HARDWARE AUTH</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Client', value: 'Next.js + WebAssembly (Wasm Crypto)' },
          { icon: Cpu, label: 'Backend Core', value: 'Rust Isolated Zero-Trust Services' },
          { icon: Database, label: 'Homomorphic Storage', value: 'SurrealDB (Encrypted + Immutable Graph)' },
          { icon: Fingerprint, label: 'Auth & Biometrics', value: 'Decentralized DID + FIDO2 Hardware' },
          { icon: Server, label: 'Physical Infra', value: 'Bare Metal On-Premise + Physical Air-Gap' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-sky-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-sky-400" />
            Consola de Fortificación Aegis-Angel
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['FREQUENCY_FILTER', 'ANCESTRAL_INTEGRITY', 'MIRROR_ISOLATION', 'DEEP_ANONYMIZATION', 'REBOUND_DEFENSE'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-sky-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'FREQUENCY_FILTER' ? '🎛️ Filtro de Frecuencia Proactivo' : 
                 tab === 'ANCESTRAL_INTEGRITY' ? '🧬 Integridad & Ancestría Digital' : 
                 tab === 'MIRROR_ISOLATION' ? '🪞 Modo Mirror (Sin Intenciones)' : 
                 tab === 'DEEP_ANONYMIZATION' ? '🛡️ Anonimización Profunda' : '⚡ Sistema Rebote (Zero-Fail)'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Filtro de Frecuencia Proactivo contra inyección de código y ataques de ingeniería social */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-sky-300 font-bold">Filtro de Frecuencia Proactivo contra Inyección de Código e Ingeniería Social</div>
                <div className="text-[10px] text-white/50">Inspección determinista de paquetes mediante heurísticas de comportamiento no intrusivo.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                PROACTIVE HEURISTIC DEFENSE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Nivel de Filtrado de Frecuencia</div>
                <div className="text-xl font-bold text-sky-400 font-mono flex items-center justify-between">
                  <span>{frequencyIsolationLevel}% Aislado</span>
                  <Sliders className="w-4 h-4 text-sky-400" />
                </div>
                <div className="text-[9px] text-white/40">Inmunidad a inyección SQL/XSS/Wasm</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Payloads Inyectados Neutralizados</div>
                <div className="text-xl font-bold text-teal-300 font-mono">{injectedPayloadsBlocked} Bloqueos</div>
                <div className="text-[9px] text-white/40">Inspección de sintaxis en tiempo real</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Escudo ante Ingeniería Social</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">100% Activo</div>
                <div className="text-[9px] text-white/40">Detección de patrones de manipulación semántica</div>
              </div>
            </div>

            <div className="p-4 bg-sky-950/25 rounded-xl border border-sky-500/20 text-xs space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-sky-200 font-bold flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-sky-400" />
                  Ajuste Soberano del Filtro de Frecuencia
                </span>
                <span className="text-[10px] text-sky-300 font-mono font-bold">{frequencyIsolationLevel}% HERMETICIDAD</span>
              </div>
              <input 
                type="range"
                min="70"
                max="99"
                value={frequencyIsolationLevel}
                onChange={e => setFrequencyIsolationLevel(parseInt(e.target.value))}
                className="w-full accent-sky-400 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-white/40">
                <span>70% (Tráfico Verificado Estándar)</span>
                <span>99% (Máximo Blindaje Militar Anti-Exfiltración)</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Monitoreo de integridad de activos mediante firmas criptográficas de ancestría digital */}
        {activeTab === 'ANCESTRAL_INTEGRITY' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-sky-300 font-bold">Monitoreo de Integridad de Activos mediante Firmas de Ancestría Digital</div>
                <div className="text-[10px] text-white/50">Árboles de linaje criptográfico verificados en almacenamiento distribuido inmutable SurrealDB.</div>
              </div>
              <span className="text-[10px] text-sky-400 font-bold bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                HOMOMORPHIC SURREALDB
              </span>
            </div>

            <div className="space-y-2">
              {ancestralAssets.map((asset) => (
                <div key={asset.id} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-3">
                    <Boxes className="w-4 h-4 text-sky-400 shrink-0" />
                    <div>
                      <div className="font-bold text-white flex items-center gap-2">
                        <span>{asset.name}</span>
                        <span className="text-[10px] text-sky-300 font-mono">({asset.id})</span>
                      </div>
                      <div className="text-[10px] text-white/40">Linaje: <code className="text-teal-300">{asset.lineageProof}</code> • Firma: <code className="text-sky-300">{asset.signature}</code></div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start sm:self-auto">
                    {asset.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Aislamiento de flujo de datos en modo 'Mirror' sin persistencia de intenciones */}
        {activeTab === 'MIRROR_ISOLATION' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-sky-300 font-bold">Modo 'Mirror' de Aislamiento: Autodestrucción de Ecos sin Persistencia de Intenciones</div>
                <div className="text-[10px] text-white/50">Las peticiones son procesadas como un reflejo en memoria volátil de Rust y purgadas automáticamente.</div>
              </div>
              <span className="text-[10px] text-sky-400 font-bold bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                ACTING AS A MIRROR
              </span>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <EyeOff className="w-4 h-4 text-sky-400" />
                  Ecos de Pensamiento en Memoria Volátil
                </div>
                <button
                  onClick={handlePurgeEchoes}
                  disabled={isPurging || ephemeralThoughts.length === 0}
                  className="px-3 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 rounded-lg text-[10px] font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-40 transition-all"
                >
                  <Trash2 className="w-3 h-3 text-red-400" />
                  PURGAR ECOS MANUALMENTE
                </button>
              </div>

              {ephemeralThoughts.length > 0 ? (
                <div className="space-y-2">
                  {ephemeralThoughts.map((echo) => (
                    <div key={echo.id} className="p-2.5 bg-black/40 rounded-lg border border-white/5 flex items-center justify-between text-[10px]">
                      <div className="flex items-center gap-2">
                        <span className="text-sky-400 font-mono font-bold">{echo.id}</span>
                        <span className="text-white/80">{echo.query}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-white/40">{echo.ttl}</span>
                        <span className="text-teal-300 font-mono">{echo.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 text-center text-xs text-white/50 bg-black/30 rounded-lg border border-dashed border-white/10">
                  ✨ Memoria volátil completamente limpia. Cero intenciones guardadas.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 4: Capa de anonimización profunda para evitar rastreo por actores estatales o externos */}
        {activeTab === 'DEEP_ANONYMIZATION' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-sky-300 font-bold">Capa de Anonimización Profunda Anti-Rastreo Estatal y Externo</div>
                <div className="text-[10px] text-white/50">Enrutamiento en cebolla de {onionHops} saltos aislados con pruebas Zero-Knowledge Proofs.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                ESTADO: {stateActorTraceShield}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Saltos de Anonimización Criptográfica</div>
                <div className="text-lg font-bold text-sky-400 font-mono">{onionHops} Nodos Blindados</div>
                <div className="text-[9px] text-white/40">Sin correlación de IPs ni metadatos</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Entropía Zero-Knowledge (ZKP)</div>
                <div className="text-lg font-bold text-teal-300 font-mono">{zkpEntropy}%</div>
                <div className="text-[9px] text-white/40">Pruebas generadas localmente en Wasm</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Aislamiento Físico de Red</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">Air-Gapped Real</div>
                <div className="text-[9px] text-white/40">Servidores Bare Metal sin puente público</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Sistema de respuesta 'Rebote' (Zero-Fail) ante intentos de intrusión */}
        {activeTab === 'REBOUND_DEFENSE' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-sky-300 font-bold">Sistema de Respuesta 'Rebote' (Zero-Fail) y Micro-Fortalezas Air-Gapped</div>
                <div className="text-[10px] text-white/50">Reflejo activo de vectores hostiles sin exponer el estado interno de la infraestructura.</div>
              </div>
              <span className="text-[10px] text-sky-400 font-bold bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                REBOUND RESPONSE ONLINE
              </span>
            </div>

            <div className="p-4 bg-sky-950/25 rounded-xl border border-sky-500/20 text-xs space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-bold text-white flex items-center gap-2">
                  <Zap className="w-4 h-4 text-sky-400" />
                  Arquitectura de Micro-Fortalezas con Bus Encapsulado
                </span>
                <span className="text-[10px] text-teal-300 font-mono">ZERO-FAIL RESILIENCE</span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                Ante cualquier intento de penetración o análisis heurístico no autorizado, el nodo responde enviando una trampa de espejo sintético que neutraliza el sondeo y mantiene el núcleo en total silencio electromagnético.
              </p>

              <button
                onClick={handleTriggerReboundDefense}
                disabled={isSimulatingAttack}
                className="w-full py-2.5 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
              >
                <Sparkles className={cn("w-4 h-4 text-black", isSimulatingAttack && "animate-spin")} />
                {isSimulatingAttack ? "EJECUTANDO REFLEJO REBOTE..." : "SIMULAR RESPUESTA 'REBOTE' ANTE INTRUSIÓN"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-sky-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-sky-400" />
          Roadmap Estratégico - Aegis-Angel Sentinel System
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">1. Nodos de Inspección</span>
            Lógica de discernimiento de tráfico en tiempo real.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">2. Contenedores Inmutables</span>
            Manejo blindado de activos y datos sensibles.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">3. Filtro de Frecuencia</span>
            Heurísticas de comportamiento no intrusivo.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">4. Autodestrucción Ecos</span>
            Borrado de intenciones tras el procesamiento.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">5. Auditoría Continua</span>
            Blindaje permanente ante ingeniería inversa.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-sky-950/90 border border-sky-500/40 rounded-xl text-sky-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
