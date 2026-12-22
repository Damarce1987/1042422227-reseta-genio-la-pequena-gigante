import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Lock, 
  Radio, 
  Cpu, 
  Database, 
  Activity, 
  Sparkles, 
  RefreshCw, 
  Terminal, 
  CheckCircle2, 
  Layers, 
  Binary, 
  Key, 
  Boxes, 
  Server, 
  Eye, 
  EyeOff, 
  Compass, 
  HardDrive, 
  WifiOff, 
  AlertTriangle, 
  Zap, 
  Sliders, 
  Fingerprint, 
  RotateCw, 
  Share2, 
  FileCheck2, 
  Globe 
} from 'lucide-react';
import { cn } from '../lib/utils';
import { MirrorClearingEffect } from './MirrorClearingEffect';

interface QldbBlock {
  blockHeight: number;
  txId: string;
  assetHash: string;
  cryptographicProof: string;
  status: 'INMUTABLE' | 'VERIFICADO';
  timestamp: string;
}

interface FunctionalDnaAsset {
  id: string;
  name: string;
  dnaEncapsulation: string;
  keyRotationInterval: string;
  encryptionState: string;
  riskScore: number;
}

export const ProyectoEscudoLuminax: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'FORENSIC_QLDB' | 'FUNCTIONAL_DNA' | 'ACTIVE_SURVIVAL' | 'FREQUENCY_FILTER' | 'MIRROR_ARCHITECTURE' | 'ROADMAP'>('FORENSIC_QLDB');

  // Frequency Filter & Mirror state
  const [frequencyFilterActive, setFrequencyFilterActive] = useState<boolean>(true);
  const [activeSurvivalMode, setActiveSurvivalMode] = useState<boolean>(false);
  const [airGappedIsolationStatus, setAirGappedIsolationStatus] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // QLDB Blocks State
  const [qldbBlocks, setQldbBlocks] = useState<QldbBlock[]>([
    {
      blockHeight: 10482,
      txId: "0x98f2...c31b",
      assetHash: "QLDB-ACTIVO-PATRIMONIAL-01",
      cryptographicProof: "Merkle-Ion-Proof (SHA-256)",
      status: "INMUTABLE",
      timestamp: "18:38:10"
    },
    {
      blockHeight: 10483,
      txId: "0x44a1...e782",
      assetHash: "QLDB-PATENTE-LUMINA-CORE",
      cryptographicProof: "Merkle-Ion-Proof (ZKP-Snark)",
      status: "VERIFICADO",
      timestamp: "18:38:25"
    }
  ]);

  // Functional DNA Assets State
  const [dnaAssets, setDnaAssets] = useState<FunctionalDnaAsset[]>([
    {
      id: "ASSET-LUM-01",
      name: "Bóveda de Propiedad Digital & Contratos Soberanos",
      dnaEncapsulation: "DNA-ENC-77X-AES256-CLIENT",
      keyRotationInterval: "Cada 60 seg (Rust Enclave)",
      encryptionState: "Rotación Activa (0 Fugas)",
      riskScore: 0.02
    },
    {
      id: "ASSET-LUM-02",
      name: "Registros Vitales de Identidad Descentralizada (DID)",
      dnaEncapsulation: "DNA-ENC-99A-DID-W3C",
      keyRotationInterval: "Por Transacción",
      encryptionState: "ZKP Verificado",
      riskScore: 0.01
    }
  ]);

  const [threatEventsNeutralized, setThreatEventsNeutralized] = useState<number>(142);
  const [anonimizationRatio, setAnonimizationRatio] = useState<number>(99.7);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const executeForensicRecovery = () => {
    const nextHeight = qldbBlocks[qldbBlocks.length - 1].blockHeight + 1;
    const newBlock: QldbBlock = {
      blockHeight: nextHeight,
      txId: `0x${Math.random().toString(16).substring(2, 6)}...${Math.random().toString(16).substring(2, 6)}`,
      assetHash: `QLDB-RESTORE-ASSET-${nextHeight}`,
      cryptographicProof: "Merkle-Ion-Proof (Verificado)",
      status: "INMUTABLE",
      timestamp: new Date().toLocaleTimeString()
    };
    setQldbBlocks([...qldbBlocks, newBlock]);
    showToast(`Recuperación forense completada en Bloque #${nextHeight} de QLDB`);
  };

  const triggerKeyRotation = () => {
    setDnaAssets(prev => prev.map(a => ({
      ...a,
      dnaEncapsulation: `DNA-ROT-${Math.random().toString(36).substring(2, 6).toUpperCase()}-AES256`
    })));
    showToast("Rotación de claves de ADN Funcional completada en Rust");
  };

  return (
    <div className="relative p-6 rounded-3xl border border-sky-500/25 bg-gradient-to-b from-stone-950 via-zinc-950 to-sky-950/20 backdrop-blur-md space-y-6 overflow-hidden">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-950/90 border border-sky-500/50 text-sky-200 text-xs font-mono shadow-2xl backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-sky-400 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fluid Clearing / Specular Transition Effect */}
      <MirrorClearingEffect 
        isTriggered={frequencyFilterActive} 
        themeColor="sky" 
        label="Escudo Luminax: Saneamiento Especular y Blindaje QLDB Activo"
      />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-400 via-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-950/50 shrink-0">
            <ShieldCheck className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white tracking-wide">
                Proyecto Escudo Luminax
              </h3>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30">
                QLDB RESILIENCE 2026
              </span>
            </div>
            <p className="text-xs text-sky-200/70 font-mono mt-0.5">
              Resiliencia operativa y protección de activos bajo arquitectura de soberanía digital
            </p>
          </div>
        </div>

        {/* Action Controls Header */}
        <div className="flex items-center gap-2">
          {/* Active Survival Mode Toggle */}
          <button
            onClick={() => {
              const next = !activeSurvivalMode;
              setActiveSurvivalMode(next);
              showToast(next ? "MODO DE SUPERVIVENCIA ACTIVA: Disipación y Auto-Aislamiento" : "Modo Supervivencia: NORMALIZADO");
            }}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer",
              activeSurvivalMode 
                ? "bg-red-500/20 border-red-500/50 text-red-300 animate-pulse shadow-lg shadow-red-950/50" 
                : "bg-white/5 border-white/10 text-white/50 hover:text-white"
            )}
          >
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span>{activeSurvivalMode ? "SUPERVIVENCIA: ACTIVA" : "SUPERVIVENCIA: STANDBY"}</span>
          </button>

          {/* Master Frequency Filter Toggle Button */}
          <button
            onClick={() => {
              const next = !frequencyFilterActive;
              setFrequencyFilterActive(next);
              showToast(next ? "Filtro de Frecuencia ACTIVO: Anonimización Especular" : "Filtro de Frecuencia: DESACTIVADO");
            }}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs transition-all border cursor-pointer shadow-lg active:scale-95 font-mono",
              frequencyFilterActive
                ? "bg-sky-500/20 border-sky-500/60 text-sky-300 shadow-sky-950/50"
                : "bg-white/5 border-white/10 text-white/40 hover:text-white"
            )}
          >
            <Radio className={cn("w-4 h-4", frequencyFilterActive ? "animate-pulse text-sky-400" : "")} />
            <span>{frequencyFilterActive ? "FILTRO DE FRECUENCIA: ON" : "FILTRO: OFF"}</span>
          </button>
        </div>
      </div>

      {/* Tech Stack Specs Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 font-mono text-xs">
        {[
          { label: 'Frontend', val: 'Next.js + AES-256 Cliente' },
          { label: 'Backend', val: 'Rust (Baja Latencia & Enclave)' },
          { label: 'Database', val: 'Quantum Ledger DB (QLDB)' },
          { label: 'Auth', val: 'ZKP + Identidad DID' },
          { label: 'Deployment', val: 'IPFS + Nodos Globales Replicados' },
        ].map((item, idx) => (
          <div key={idx} className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-0.5">
            <span className="text-[10px] text-white/40">{item.label}</span>
            <span className="text-[11px] font-bold text-sky-300 truncate">{item.val}</span>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-white/5 pb-2 font-mono text-xs">
        {[
          { id: 'FORENSIC_QLDB', label: 'Recuperación QLDB', icon: Database },
          { id: 'FUNCTIONAL_DNA', label: 'ADN Funcional & Claves', icon: Fingerprint },
          { id: 'ACTIVE_SURVIVAL', label: 'Modo Supervivencia', icon: AlertTriangle },
          { id: 'FREQUENCY_FILTER', label: 'Filtro Anonimizador', icon: Radio },
          { id: 'MIRROR_ARCHITECTURE', label: 'Arquitectura Espejo', icon: Layers },
          { id: 'ROADMAP', label: 'Roadmap de Resiliencia', icon: Compass },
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
                  ? "bg-sky-500/20 border-sky-500/50 text-sky-300 shadow-md font-bold" 
                  : "bg-white/5 border-transparent text-white/60 hover:text-white hover:bg-white/10"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Content Panel */}
      <motion.div
        key={`escudo-luminax-${activeTab}-${frequencyFilterActive}`}
        initial={{ opacity: 0.85, filter: 'blur(3px) brightness(1.2)' }}
        animate={{ opacity: 1, filter: 'blur(0px) brightness(1)' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-5"
      >
        {/* TAB 1: RECUPERACIÓN FORENSE BASADA EN QLDB */}
        {activeTab === 'FORENSIC_QLDB' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-sky-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Database className="w-4 h-4 text-sky-400" />
                    Recuperación Forense de Activos basada en Quantum Ledger (QLDB)
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Registro inmutable y verificable criptográficamente que garantiza la restitución exacta del estado de propiedad digital ante incidentes.
                  </p>
                </div>
                <button
                  onClick={executeForensicRecovery}
                  className="px-4 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/40 font-bold cursor-pointer transition-all active:scale-95 flex items-center gap-1.5"
                >
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>Auditar & Reconstruir Bloque</span>
                </button>
              </div>

              {/* Status Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Inmutabilidad de Registro</div>
                  <div className="text-xl font-bold text-sky-300">100% (Verificable)</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Bloques Replicados IPFS</div>
                  <div className="text-xl font-bold text-emerald-300">10,483 Bloques</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Latencia de Verificación</div>
                  <div className="text-xl font-bold text-indigo-300">0.8 ms (Rust)</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Resiliencia ante Desastre</div>
                  <div className="text-xl font-bold text-white">Tier-4 Sobrenatural</div>
                </div>
              </div>

              {/* Blocks Table */}
              <div className="space-y-2 pt-1">
                <div className="text-[11px] text-white/60">Trazabilidad del libro mayor QLDB (Merkle Tree Cryptographic Proof):</div>
                <div className="space-y-2">
                  {qldbBlocks.map((block) => (
                    <div key={block.blockHeight} className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-sky-500/30 transition-all">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sky-400 font-bold">Bloque #{block.blockHeight}</span>
                          <span className="text-white/30">|</span>
                          <span className="text-white font-bold">{block.assetHash}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-white/40">
                          <span>TxID: <span className="text-amber-300 font-mono">{block.txId}</span></span>
                          <span>•</span>
                          <span>Prueba: <span className="text-cyan-300">{block.cryptographicProof}</span></span>
                          <span>•</span>
                          <span>Hora: {block.timestamp}</span>
                        </div>
                      </div>
                      <span className="text-[10px] px-2.5 py-1 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-500/40 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        {block.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ADN FUNCIONAL ENCRIPTADO CON ROTACIÓN DE CLAVES */}
        {activeTab === 'FUNCTIONAL_DNA' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-sky-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Fingerprint className="w-4 h-4 text-sky-400" />
                    ADN Funcional Encriptado con Rotación de Claves en Tiempo Real
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Encapsulación de activos críticos en encriptación AES-256 en el cliente y rotación efímera continua gestionada en microservicios Rust.
                  </p>
                </div>
                <button
                  onClick={triggerKeyRotation}
                  className="px-4 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/40 font-bold cursor-pointer transition-all active:scale-95 flex items-center gap-1.5"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Rotar Claves Ahora</span>
                </button>
              </div>

              {/* Assets Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {dnaAssets.map((asset) => (
                  <div key={asset.id} className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sky-400 font-bold">{asset.id}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-sky-950/60 text-sky-300 border border-sky-500/30 font-bold">
                        {asset.encryptionState}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="text-white font-bold">{asset.name}</div>
                      <div className="text-[11px] text-white/50">Cápsula: <span className="text-amber-300">{asset.dnaEncapsulation}</span></div>
                      <div className="text-[11px] text-white/50">Frecuencia: <span className="text-cyan-300">{asset.keyRotationInterval}</span></div>
                    </div>
                    <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px]">
                      <span className="text-white/40">Probabilidad de Exfiltración:</span>
                      <span className="text-emerald-400 font-bold">{asset.riskScore}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MODO DE SUPERVIVENCIA ACTIVA */}
        {activeTab === 'ACTIVE_SURVIVAL' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-red-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                    Modo de Supervivencia Activa ante Ataques de Exfiltración
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Aislamiento inmediato de clústeres tipo Air-Gapped, destrucción de sesiones volátiles y dispersión de esquirlas de datos cifrados.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setThreatEventsNeutralized(t => t + 12);
                    showToast("12 intentos de intrusión bloqueados por el circuito de corte");
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-red-950/60 text-red-300 border border-red-500/40 font-bold cursor-pointer transition-all active:scale-95"
                >
                  Pulsar Contramedida Activa
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-red-400 font-bold">
                    <WifiOff className="w-4 h-4" />
                    Aislamiento Inmediato (Air-Gapped)
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    Desconexión automática de compuertas externas para impedir la comunicación del atacante con servidores de comando y control (C2).
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-amber-300 font-bold">
                    <Boxes className="w-4 h-4" />
                    Dispersión Sharded (IPFS)
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    Los fragmentos de datos se dividen y distribuyen criptográficamente; ningún nodo individual posee la clave completa para reconstruir el archivo.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-300 font-bold">
                    <HardDrive className="w-4 h-4" />
                    Cero Trazas en Servidores
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    La memoria volátil se sobreescribe con secuencias pseudoaleatorias al primer indicio de compromiso o forzado de hardware.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2 text-white/80">
                  <ShieldAlert className="w-4 h-4 text-red-400" />
                  <span>Ataques Neutralizados en Tiempo Real:</span>
                  <span className="text-red-400 font-bold">{threatEventsNeutralized} Intentos</span>
                </div>
                <span className="text-[10px] text-white/40">Integridad de Clúster: 100% BLINDADO</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: FILTRO DE FRECUENCIA PARA ANONIMIZACIÓN DE DATOS */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-sky-500/30 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Radio className="w-4 h-4 text-sky-400" />
                    Filtro de Frecuencia para Anonimización de Datos en Tiempo Real
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Modula el flujo de telemetría eliminando huellas dactilares de red, cabeceras de protocolo y firmas de hardware.
                  </p>
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded bg-sky-950/60 border border-sky-500/40 text-sky-300 font-bold">
                  HUELLA SANITIZADA
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Índice de Anonimización</div>
                  <div className="text-xl font-bold text-sky-300">{anonimizationRatio}%</div>
                  <div className="text-[10px] text-white/50">Cero fuga de metadatos</div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Latencia de Saneamiento</div>
                  <div className="text-xl font-bold text-emerald-300">0.12 ms</div>
                  <div className="text-[10px] text-white/50">Procesamiento en Rust</div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Canal Criptográfico</div>
                  <div className="text-xl font-bold text-indigo-300">ZKP-Tunnel</div>
                  <div className="text-[10px] text-white/50">Sin IP expuesta</div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                <div className="font-bold text-white text-xs">Mecanismo de Filtrado de Frecuencias:</div>
                <p className="text-[11px] text-white/60 leading-relaxed">
                  El filtro atenúa y normaliza los patrones de frecuencia de envío de paquetes para prevenir el análisis de tráfico estadístico por adversarios externos, acoplándose al efecto de saneamiento especular al conmutar el estado del filtro.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: ARQUITECTURA ESPEJO PARA REDUNDANCIA */}
        {activeTab === 'MIRROR_ARCHITECTURE' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-sky-500/30 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Layers className="w-4 h-4 text-sky-400" />
                    Arquitectura Espejo para Redundancia ante Hostilidad Externa
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Réplicas gemelas pasivas sincronizadas en clústeres aislados geográficamente que asumen la carga operativa sin degradación.
                  </p>
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded bg-sky-950/60 border border-sky-500/40 text-sky-300 font-bold">
                  IPFS GLOBAL MESH
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { name: "Espejo Primario: Clúster Alfa (Nórdico)", status: "ACTIVO & SINCRONIZADO", latency: "14ms", desc: "Nodo primario de conmutación rápida con almacenamiento inmutable QLDB." },
                  { name: "Espejo Secundario: Clúster Beta (Andino)", status: "ACTIVO & PASIVO", latency: "22ms", desc: "Copia gemela aislada en red oscura con respaldo IPFS descentralizado." },
                  { name: "Espejo Terciario: Clúster Gamma (Marítimo)", status: "ACTIVO & AISLADO", latency: "38ms", desc: "Nodo autónomo alimentado por energía solar con conexión satelital LPI." },
                  { name: "Espejo Delta: Bóveda Fría Air-Gapped", status: "STANDBY CRIPTOGRÁFICO", latency: "N/A", desc: "Respaldo físico en memoria óptica inmutable sin conexión eléctrica directa." }
                ].map((mirror, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{mirror.name}</span>
                      <span className="text-[10px] text-sky-300 font-bold">{mirror.latency}</span>
                    </div>
                    <p className="text-[11px] text-white/60">{mirror.desc}</p>
                    <div className="text-[10px] text-emerald-400 font-bold pt-1">{mirror.status}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: ROADMAP DE RESILIENCIA */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-3 font-mono text-xs">
            {[
              {
                step: 'Hito 1',
                title: 'Nodos Distribuidos con Validación Criptográfica',
                desc: 'Despliegue de nodos distribuidos con validación de integridad criptográfica y consenso verifiable.',
                status: 'COMPLETADO'
              },
              {
                step: 'Hito 2',
                title: 'Protocolo ADN Funcional para Encapsulación de Activos',
                desc: 'Implementación del protocolo ADN Funcional para encapsulación de activos críticos y rotación dinámica de claves.',
                status: 'OPERATIVO'
              },
              {
                step: 'Hito 3',
                title: 'Sistema de Monitoreo Pasivo \'Mirror\'',
                desc: 'Configuración del sistema de monitoreo pasivo \'Mirror\' para detección de anomalías y hostilidad externa.',
                status: 'ACTIVO'
              },
              {
                step: 'Hito 4',
                title: 'Protocolos de Recuperación ante Contingencia (DR)',
                desc: 'Activación de protocolos de recuperación ante contingencia (Disaster Recovery) y auto-aislamiento.',
                status: 'EN EJECUCIÓN'
              },
              {
                step: 'Hito 5',
                title: 'Auditoría Continua mediante Quantum Ledger',
                desc: 'Auditoría continua de estados mediante el Quantum Ledger para trazabilidad de activos y certificación forense.',
                status: 'PLANIFICADO 2026'
              }
            ].map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between gap-3 hover:border-sky-500/30 transition-all">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold">{item.step}</span>
                    <span className="font-bold text-white text-sm">{item.title}</span>
                  </div>
                  <div className="text-[11px] text-white/60">{item.desc}</div>
                </div>
                <span className={cn(
                  "text-[10px] font-bold px-2.5 py-1 rounded shrink-0 border",
                  item.status === 'COMPLETADO' || item.status === 'OPERATIVO' || item.status === 'ACTIVO'
                    ? "bg-sky-950/60 text-sky-300 border-sky-500/40"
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
