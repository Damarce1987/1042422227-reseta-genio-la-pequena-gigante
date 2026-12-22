import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Lock, 
  Fingerprint, 
  Radio, 
  Cpu, 
  Database, 
  EyeOff, 
  Eye, 
  Activity, 
  Zap, 
  Sparkles, 
  Terminal, 
  CheckCircle2, 
  RefreshCw, 
  Boxes, 
  Layers, 
  Binary, 
  Key, 
  Coins, 
  Server, 
  Compass, 
  Sliders, 
  AlertTriangle,
  HardDrive,
  Radar,
  WifiOff,
  PlaneTakeoff,
  Clock,
  Send,
  Workflow
} from 'lucide-react';
import { cn } from '../lib/utils';
import { MirrorClearingEffect } from './MirrorClearingEffect';

interface BiometricPulse {
  id: string;
  dnaSequenceHash: string;
  satoshiSignature: string;
  entropyEntropyScore: number;
  status: 'VALIDATED' | 'ENCLAVE_LOCKED';
  timestamp: string;
}

interface DecoyBeacon {
  id: string;
  decoyType: string;
  frequencyBand: string;
  airVigilanceDeterrence: number;
  simulatedPayload: string;
  active: boolean;
}

export const SatoshiShieldGuardianCore: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'BIOMETRIC_E2EE' | 'DECOY_SURVEILLANCE' | 'BLACK_BOX' | 'STEALTH_ALERTS' | 'SATOSHI_CUSTODY' | 'ROADMAP'>('BIOMETRIC_E2EE');

  // Frequency Filter & Mirror State
  const [frequencyFilterActive, setFrequencyFilterActive] = useState<boolean>(true);
  const [stealthModeActive, setStealthModeActive] = useState<boolean>(true);
  const [airGappedIsolation, setAirGappedIsolation] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Biometric Functional DNA State
  const [dnaHashInput, setDnaHashInput] = useState<string>("ATGC-9942-F81A-CC44-ECHO-SATOSHI");
  const [satoshiSignValid, setSatoshiSignValid] = useState<boolean>(true);
  const [biometricPulses, setBiometricPulses] = useState<BiometricPulse[]>([
    {
      id: "BIO-HASH-01",
      dnaSequenceHash: "0x3f98a2...88dfb91 (Secp256k1)",
      satoshiSignature: "SIG-SATOSHI-ECDSA-v1-GENESIS",
      entropyEntropyScore: 99.8,
      status: "VALIDATED",
      timestamp: "18:04:12"
    },
    {
      id: "BIO-HASH-02",
      dnaSequenceHash: "0x77c19e...342bb0a (Wasm Enclave)",
      satoshiSignature: "SIG-SATOSHI-SCHNORR-AIRGAP",
      entropyEntropyScore: 99.9,
      status: "VALIDATED",
      timestamp: "18:04:29"
    }
  ]);

  // Decoy & Anti-Surveillance
  const [decoys, setDecoys] = useState<DecoyBeacon[]>([
    {
      id: "DECOY-UAV-01",
      decoyType: "Espectro RF Sintético & Señuelo Telemetría GPS",
      frequencyBand: "433 MHz / L1 Pseudorango",
      airVigilanceDeterrence: 98.7,
      simulatedPayload: "Transmisión Civil Falsa (Dummy Node)",
      active: true
    },
    {
      id: "DECOY-RAD-02",
      decoyType: "Evasión Térmica y Modulación de Paquetes LPI",
      frequencyBand: "Banda ISM 2.4 GHz Ofuscada",
      airVigilanceDeterrence: 99.2,
      simulatedPayload: "Tráfico de Navegación Aleatorio",
      active: true
    }
  ]);

  // Black Box Enclave State
  const [blackBoxPurgeInterval, setBlackBoxPurgeInterval] = useState<number>(300);
  const [blackBoxActiveExecutions, setBlackBoxActiveExecutions] = useState<number>(7);
  const [tidbShardsEncrypted, setTidbShardsEncrypted] = useState<number>(12);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const executeFunctionalDnaSign = () => {
    const newPulse: BiometricPulse = {
      id: `BIO-HASH-0${biometricPulses.length + 1}`,
      dnaSequenceHash: `0x${Math.random().toString(16).substring(2, 8)}...${Math.random().toString(16).substring(2, 6)} (Secp256k1)`,
      satoshiSignature: `SIG-SATOSHI-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
      entropyEntropyScore: Number((99.5 + Math.random() * 0.49).toFixed(2)),
      status: "VALIDATED",
      timestamp: new Date().toLocaleTimeString()
    };
    setBiometricPulses([newPulse, ...biometricPulses]);
    showToast("Hash de ADN funcional validado con firma de Satoshi");
  };

  const toggleDecoy = (id: string) => {
    setDecoys(prev => prev.map(d => d.id === id ? { ...d, active: !d.active } : d));
    showToast("Estado de señuelo de vigilancia aérea modificado");
  };

  return (
    <div className="relative p-6 rounded-3xl border border-amber-500/25 bg-gradient-to-b from-stone-950 via-zinc-950 to-amber-950/20 backdrop-blur-md space-y-6 overflow-hidden">
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-950/90 border border-amber-500/50 text-amber-200 text-xs font-mono shadow-2xl backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fluid Clearing / Mirroring Transition Effect */}
      <MirrorClearingEffect 
        isTriggered={frequencyFilterActive} 
        themeColor="amber" 
        label="Satoshi-Shield: Saneamiento Especular y Aislamiento Air-Gapped Activo"
      />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 via-yellow-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-950/50 shrink-0">
            <Coins className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white tracking-wide">
                Satoshi-Shield Guardian Core
              </h3>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                AIR-GAPPED STEALTH 2026
              </span>
            </div>
            <p className="text-xs text-amber-200/70 font-mono mt-0.5">
              Arquitectura de resiliencia soberana con encriptación biométrica y aislamiento de caja negra
            </p>
          </div>
        </div>

        {/* Action Controls Header */}
        <div className="flex items-center gap-2">
          {/* Stealth Mode Pill */}
          <button
            onClick={() => {
              setStealthModeActive(!stealthModeActive);
              showToast(stealthModeActive ? "Modo Sigilo DESACTIVADO: Emisión Normal" : "Modo Sigilo ACTIVADO: Silencio de Radio LPI");
            }}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer",
              stealthModeActive 
                ? "bg-amber-500/20 border-amber-500/50 text-amber-300" 
                : "bg-white/5 border-white/10 text-white/40"
            )}
          >
            <EyeOff className="w-4 h-4 text-amber-400" />
            <span>{stealthModeActive ? "SIGILO: ACTIVO" : "SIGILO: INACTIVO"}</span>
          </button>

          {/* Master Frequency Filter Toggle Button */}
          <button
            onClick={() => {
              const next = !frequencyFilterActive;
              setFrequencyFilterActive(next);
              showToast(next ? "Filtro de Frecuencia ACTIVO: Aislamiento Criptográfico" : "Filtro de Frecuencia: DESACTIVADO");
            }}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs transition-all border cursor-pointer shadow-lg active:scale-95 font-mono",
              frequencyFilterActive
                ? "bg-amber-500/20 border-amber-500/60 text-amber-300 shadow-amber-950/50"
                : "bg-white/5 border-white/10 text-white/40 hover:text-white"
            )}
          >
            <Radio className={cn("w-4 h-4", frequencyFilterActive ? "animate-pulse text-amber-400" : "")} />
            <span>{frequencyFilterActive ? "FILTRO FRECUENCIA: ACTIVO" : "FILTRO: OFF"}</span>
          </button>
        </div>
      </div>

      {/* Tech Stack Spec Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 font-mono text-xs">
        {[
          { label: 'Frontend', val: 'Next.js + Wasm (Ofuscación)' },
          { label: 'Backend', val: 'Rust Actix-Web (In-Memory)' },
          { label: 'Database', val: 'TiDB AES-256 Sharded' },
          { label: 'Auth', val: 'ADN Funcional + Firmas Satoshi' },
          { label: 'Deployment', val: 'Nodos Soberanos Air-Gapped' },
        ].map((item, idx) => (
          <div key={idx} className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-0.5">
            <span className="text-[10px] text-white/40">{item.label}</span>
            <span className="text-[11px] font-bold text-amber-300 truncate">{item.val}</span>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-white/5 pb-2 font-mono text-xs">
        {[
          { id: 'BIOMETRIC_E2EE', label: 'Cifrado Biométrico E2EE', icon: Fingerprint },
          { id: 'DECOY_SURVEILLANCE', label: 'Señuelo Anti-Vigilancia Aérea', icon: Radar },
          { id: 'BLACK_BOX', label: 'Caja Negra Aislada', icon: HardDrive },
          { id: 'STEALTH_ALERTS', label: 'Alertas Sigilosas P2P', icon: Radio },
          { id: 'SATOSHI_CUSTODY', label: 'Custodia Tipo Satoshi', icon: Lock },
          { id: 'ROADMAP', label: 'Roadmap Soberano', icon: Compass },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-3 py-1.5 rounded-xl flex items-center gap-1.5 border transition-all cursor-pointer",
                isActive 
                  ? "bg-amber-500/20 border-amber-500/50 text-amber-300 shadow-md font-bold" 
                  : "bg-white/5 border-transparent text-white/60 hover:text-white hover:bg-white/10"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Content Body with Specular Transition */}
      <motion.div
        key={`satoshi-shield-${activeTab}-${frequencyFilterActive}`}
        initial={{ opacity: 0.85, filter: 'blur(3px) brightness(1.2)' }}
        animate={{ opacity: 1, filter: 'blur(0px) brightness(1)' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-5"
      >
        {/* TAB 1: CIFRADO E2EE BASADO EN BIOMETRÍA FUNCIONAL */}
        {activeTab === 'BIOMETRIC_E2EE' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-amber-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Fingerprint className="w-4 h-4 text-amber-400" />
                    Cifrado Extremo a Extremo con Hash Biométrico de ADN Funcional
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Generación de claves privadas efímeras mediante curvas secp256k1 selladas criptográficamente con patrones de ADN.
                  </p>
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded bg-amber-950/60 border border-amber-500/40 text-amber-300 font-bold">
                  SECP256K1 ENCLAVE Wasm
                </span>
              </div>

              {/* Functional DNA Input Simulator */}
              <div className="space-y-2">
                <label className="text-white/70 text-[11px]">Secuencia de ADN Funcional / Semilla Criptográfica:</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={dnaHashInput}
                    onChange={(e) => setDnaHashInput(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-black/80 border border-white/10 text-amber-300 font-mono text-xs focus:outline-none focus:border-amber-500/50"
                  />
                  <button
                    onClick={executeFunctionalDnaSign}
                    className="px-5 py-2.5 rounded-xl bg-amber-500/25 hover:bg-amber-500/35 text-amber-300 border border-amber-500/50 font-bold cursor-pointer transition-all flex items-center justify-center gap-2 active:scale-95"
                  >
                    <Key className="w-3.5 h-3.5" />
                    <span>Firmar con Hash de Satoshi</span>
                  </button>
                </div>
              </div>

              {/* Validated Signatures List */}
              <div className="space-y-2 pt-2">
                <div className="text-[11px] text-white/60">Registros de firmas biométricas en enclave efímero:</div>
                <div className="space-y-2">
                  {biometricPulses.map((pulse) => (
                    <div key={pulse.id} className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-amber-500/30 transition-all">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-amber-400 font-bold">{pulse.id}</span>
                          <span className="text-white/30">|</span>
                          <span className="text-white/90">{pulse.dnaSequenceHash}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-white/40">
                          <span>Firma: <span className="text-cyan-300">{pulse.satoshiSignature}</span></span>
                          <span>•</span>
                          <span>Entropía: <span className="text-emerald-300">{pulse.entropyEntropyScore}%</span></span>
                          <span>•</span>
                          <span>Timestamp: {pulse.timestamp}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] px-2.5 py-1 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-500/40 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          {pulse.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MECANISMO DE ENGAÑO (SEÑUELO LOCAL) */}
        {activeTab === 'DECOY_SURVEILLANCE' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-amber-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Radar className="w-4 h-4 text-amber-400" />
                    Mecanismo de Engaño (Señuelo Local) para Mitigación de Vigilancia Aérea
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Generación de firmas electromagnéticas falsas para desviar drones, radares de apertura sintética (SAR) y escaneo satelital.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setDecoys(d => [...d, {
                      id: `DECOY-UAV-0${d.length + 1}`,
                      decoyType: "Baliza de Dispersión Espectral LPI/LPD",
                      frequencyBand: "915 MHz Pseudo-Ruido",
                      airVigilanceDeterrence: 99.4,
                      simulatedPayload: "Emisión de Nodo Estándar",
                      active: true
                    }]);
                    showToast("Nueva baliza de señuelo desplegada en red perimetral");
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-bold cursor-pointer transition-all active:scale-95"
                >
                  Desplegar Señuelo Adicional
                </button>
              </div>

              {/* Decoys Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {decoys.map((decoy) => (
                  <div key={decoy.id} className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-amber-400 font-bold">{decoy.id}</span>
                      <button
                        onClick={() => toggleDecoy(decoy.id)}
                        className={cn(
                          "px-2.5 py-1 rounded text-[10px] font-bold border transition-all cursor-pointer",
                          decoy.active 
                            ? "bg-emerald-950/60 text-emerald-300 border-emerald-500/40"
                            : "bg-red-950/60 text-red-300 border-red-500/40"
                        )}
                      >
                        {decoy.active ? "EMITIENDO SEÑUELO" : "MUTED"}
                      </button>
                    </div>
                    <div className="space-y-1">
                      <div className="text-white font-bold">{decoy.decoyType}</div>
                      <div className="text-[11px] text-white/50">Banda: <span className="text-cyan-300">{decoy.frequencyBand}</span></div>
                      <div className="text-[11px] text-white/50">Carga Simulada: <span className="text-amber-200">{decoy.simulatedPayload}</span></div>
                    </div>
                    <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px]">
                      <span className="text-white/40">Efectividad Anti-Vigilancia:</span>
                      <span className="text-emerald-400 font-bold">{decoy.airVigilanceDeterrence}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ARQUITECTURA DE CAJA NEGRA */}
        {activeTab === 'BLACK_BOX' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-amber-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <HardDrive className="w-4 h-4 text-amber-400" />
                    Arquitectura de Caja Negra para Procesos Críticos
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Ejecución ultra-segura en micro-enclaves volátiles en RAM con TiDB en shards independientes y purga instantánea.
                  </p>
                </div>
                <button
                  onClick={() => {
                    showToast("Purga instantánea de memoria de caja negra completada (0 trazas)");
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-red-950/60 text-red-300 border border-red-500/40 font-bold cursor-pointer transition-all active:scale-95 flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Purgar Caja Negra</span>
                </button>
              </div>

              {/* Status Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Ejecuciones en RAM Aislada</div>
                  <div className="text-xl font-bold text-amber-300">{blackBoxActiveExecutions} Enclaves</div>
                  <div className="text-[10px] text-emerald-400">Sin acceso a swap de disco</div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Shards TiDB AES-256</div>
                  <div className="text-xl font-bold text-cyan-300">{tidbShardsEncrypted} Fragmentos</div>
                  <div className="text-[10px] text-white/60">Aislamiento por celda</div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Auto-Purga por Inactividad</div>
                  <div className="text-xl font-bold text-emerald-300">{blackBoxPurgeInterval} ms</div>
                  <div className="text-[10px] text-white/60">Destrucción forzada de memoria</div>
                </div>
              </div>

              {/* Architecture Detail */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                <div className="font-bold text-white text-xs">Especificación de Caja Negra en Rust:</div>
                <p className="text-[11px] text-white/60 leading-relaxed">
                  Las operaciones criptográficas de custodia y transmisión crítica se ejecutan en microservicios Actix-Web con asignadores de memoria customizados que impiden la lectura mediante volcados de memoria (core dumps), garantizando cero persistencia en servidores de terceros.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SISTEMA DE ALERTAS DESCENTRALIZADO CON LÓGICA DE SIGILO */}
        {activeTab === 'STEALTH_ALERTS' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-amber-500/30 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Radio className="w-4 h-4 text-amber-400" />
                    Sistema de Alertas Descentralizado con Lógica de Sigilo (Stealth Layer)
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Transmisión encriptada a través de canales P2P de baja probabilidad de intercepción (LPI).
                  </p>
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded bg-amber-950/60 border border-amber-500/40 text-amber-300 font-bold">
                  MALLA P2P SIGILOSA
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { title: "Alerta de Discrepancia Espectral", time: "Hace 2 min", severity: "BAJA", detail: "Detección de escaneo perimetral en banda comercial; señuelo activado de forma transparente." },
                  { title: "Verificación de Firma Satoshi", time: "Hace 5 min", severity: "NORMAL", detail: "Firma de umbral multifirma recibida sin metadatos de IP." },
                  { title: "Sincronización Air-Gapped", time: "Hace 12 min", severity: "SEGURO", detail: "Descarga de bloques de validación vía canal óptico sin cableado de red." },
                  { title: "Aislamiento de Shard TiDB", time: "Hace 25 min", severity: "SEGURO", detail: "Claves maestras rotadas periódicamente en memoria RAM." }
                ].map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{item.title}</span>
                      <span className="text-[10px] text-white/40">{item.time}</span>
                    </div>
                    <p className="text-[11px] text-white/60">{item.detail}</p>
                    <div className="text-[10px] text-amber-300 font-bold pt-1">Nivel: {item.severity}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: INTEGRACIÓN NATIVA CON PROTOCOLOS DE CUSTODIA TIPO SATOSHI */}
        {activeTab === 'SATOSHI_CUSTODY' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-amber-500/30 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Lock className="w-4 h-4 text-amber-400" />
                    Protocolos de Custodia Tipo Satoshi (Multifirma & Timelock)
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Mecanismo de custodia inmutable con contratos de bloqueo temporal y esquemas t-de-n sin intermediarios.
                  </p>
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded bg-amber-950/60 border border-amber-500/40 text-amber-300 font-bold">
                  TAPROOT & SCHNORR READY
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="text-amber-300 font-bold flex items-center gap-1.5">
                    <Key className="w-4 h-4" />
                    Multifirma 3-de-5
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    Las transacciones requieren quorum biométrico funcional y firmas de hardware sin contacto.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="text-cyan-300 font-bold flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    Timelock de Seguridad
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    Retraso forzado de bloques para cancelación de operaciones no autorizadas en caso de coacción física.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="text-emerald-300 font-bold flex items-center gap-1.5">
                    <WifiOff className="w-4 h-4" />
                    Aislamiento Air-Gapped
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    Las claves de gasto nunca tocan una máquina conectada a Internet, interactuando sólo por códigos QR animados.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2 text-white/80">
                  <Coins className="w-4 h-4 text-amber-400" />
                  <span>Estado de la Bóveda de Custodia:</span>
                  <span className="text-emerald-300 font-bold">BLINDADA (100% Soberanía)</span>
                </div>
                <span className="text-[10px] text-white/40">Firma Genesis: VÁLIDA</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: ROADMAP SOBERANO */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-3 font-mono text-xs">
            {[
              {
                step: 'Hito 1',
                title: 'Entorno de Ejecución Aislado con Cifrado Biométrico',
                desc: 'Configuración del entorno de ejecución aislado con cifrado biométrico de ADN funcional y WebAssembly.',
                status: 'COMPLETADO'
              },
              {
                step: 'Hito 2',
                title: 'Protocolo de Señuelo Anti-Vigilancia Aérea',
                desc: 'Implementación del protocolo de señuelo para detección y evasión de vigilancia externa y escaneo electromagnético.',
                status: 'OPERATIVO'
              },
              {
                step: 'Hito 3',
                title: 'Despliegue de la Capa de Caja Negra',
                desc: 'Despliegue de la capa de \'Caja Negra\' para la gestión de activos y registros vitales en shards TiDB encriptados.',
                status: 'ACTIVO'
              },
              {
                step: 'Hito 4',
                title: 'Auditoría de Seguridad e Integridad Local',
                desc: 'Ejecución de auditoría de seguridad para validación de la integridad del sistema contra interferencias locales.',
                status: 'EN EJECUCIÓN'
              },
              {
                step: 'Hito 5',
                title: 'Activación del Nodo Soberano Air-Gapped',
                desc: 'Activación del nodo soberano para garantizar la soberanía de los datos bajo el estándar de privacidad absoluta.',
                status: 'PLANIFICADO 2026'
              }
            ].map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between gap-3 hover:border-amber-500/30 transition-all">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">{item.step}</span>
                    <span className="font-bold text-white text-sm">{item.title}</span>
                  </div>
                  <div className="text-[11px] text-white/60">{item.desc}</div>
                </div>
                <span className={cn(
                  "text-[10px] font-bold px-2.5 py-1 rounded shrink-0 border",
                  item.status === 'COMPLETADO' || item.status === 'OPERATIVO' || item.status === 'ACTIVO'
                    ? "bg-amber-950/60 text-amber-300 border-amber-500/40"
                    : "bg-white/5 text-amber-300 border-amber-500/30"
                )}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};
