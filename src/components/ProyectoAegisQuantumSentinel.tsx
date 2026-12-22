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
  Terminal, 
  Clock, 
  FileCode2, 
  Flame, 
  Sparkles, 
  Search, 
  Boxes,
  Binary,
  Fingerprint,
  HardDrive
} from 'lucide-react';
import { cn } from '../lib/utils';

export const ProyectoAegisQuantumSentinel = () => {
  const [activeTab, setActiveTab] = useState<'QLDB_IMMUTABLE' | 'HEURISTIC_AI' | 'POST_QUANTUM' | 'PHYSICAL_ASSETS' | 'MIRRORING_INTEGRITY'>('QLDB_IMMUTABLE');
  
  // Ledger Block state
  const [blockHeight, setBlockHeight] = useState<number>(4892041);
  const [merkleRoot, setMerkleRoot] = useState<string>('0x7f8a9e...c3b4d1');
  const [isSyncingLedger, setIsSyncingLedger] = useState<boolean>(false);

  // Heuristic Intrusion Detection AI
  const [threatLevel, setThreatLevel] = useState<'NORMAL' | 'ELEVATED' | 'CRITICAL'>('NORMAL');
  const [detectedAnomalies, setDetectedAnomalies] = useState<number>(0);
  const [isScanningAI, setIsScanningAI] = useState<boolean>(false);

  // Post-Quantum Kyber / Dilithium State
  const [latticeEntropy, setLatticeEntropy] = useState<number>(99.98);
  const [keyRotationInterval, setKeyRotationInterval] = useState<string>('Cada 300s (HSM Level 3)');

  // Physical Strategic Assets
  const [selectedAsset, setSelectedAsset] = useState<'PETROLEUM' | 'LITHIUM' | 'RARE_EARTHS' | 'GOLD_RESERVE'>('LITHIUM');
  const [assetTelemetry, setAssetTelemetry] = useState({
    location: 'Salar de Atacama - Depósito Alfa',
    custodyHash: '0x99a4fc8812e9b0487a32190c',
    physicalIntegrity: '100% Inalterada (Sensores IoT Resilientes)',
    auditStatus: 'Certificado bajo QLDB'
  });

  // Mirroring Protocol without Intention Persistence
  const [mirrorStreamStatus, setMirrorStreamStatus] = useState<boolean>(true);
  const [frequencyFilter, setFrequencyFilter] = useState<number>(94);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const handleVerifyLedgerHash = () => {
    setIsSyncingLedger(true);
    showToast('🛡️ Verificando prueba criptográfica en Quantum Ledger Database (QLDB)...');
    setTimeout(() => {
      setIsSyncingLedger(false);
      setBlockHeight(prev => prev + 1);
      setMerkleRoot(`0x${Math.random().toString(16).substring(2, 8)}...${Math.random().toString(16).substring(2, 8)}`);
      showToast('✅ Raíz de Merkle verificada: Bloque inmutable sellado criptográficamente.');
    }, 1100);
  };

  const handleRunHeuristicScan = () => {
    setIsScanningAI(true);
    showToast('🤖 Ejecutando escaneo heurístico de vectores Zero-Trust en malla...');
    setTimeout(() => {
      setIsScanningAI(false);
      setDetectedAnomalies(0);
      setThreatLevel('NORMAL');
      showToast('🛡️ Malla Aegis neutralizada: 0 vectores de exfiltración activos.');
    }, 1200);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-cyan-950/40 via-black/85 to-black/95 border border-cyan-500/30 shadow-[0_20px_60px_rgba(6,182,212,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-cyan-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-600 to-blue-700 flex items-center justify-center shadow-lg shrink-0">
            <ShieldCheck className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30">
                PROYECTO AEGIS QUANTUM SENTINEL
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                QUANTUM LEDGER IMMUTABILITY • POST-QUANTUM ZKP
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Proyecto Aegis Quantum Sentinel
            </h3>
            <p className="text-xs text-white/60">Blindaje criptográfico soberano para activos estratégicos bajo tecnología Quantum Ledger.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">ESTADO DEL LEDGER</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-cyan-400 font-mono">#{blockHeight.toLocaleString()}</span>
              <span className="text-xs font-semibold text-teal-400">100% Inmutable</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-cyan-500/20 text-cyan-300 border-cyan-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <Lock className="w-4 h-4 text-cyan-400" />
            <span>HSM LEVEL 3 PROTECTED</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Client', value: 'Next.js + WebAssembly (Wasm)' },
          { icon: Cpu, label: 'Resilient Backend', value: 'Rust Memory-Safe Microservices' },
          { icon: Database, label: 'Audit Storage', value: 'Quantum Ledger Database (QLDB)' },
          { icon: Fingerprint, label: 'Identity & Auth', value: 'Zero-Knowledge Proofs + SSI' },
          { icon: Server, label: 'Isolated Infra', value: 'Kubernetes Nodes + Hardware HSM' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-cyan-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            Consola de Blindaje y Malla Defensiva Aegis
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['QLDB_IMMUTABLE', 'HEURISTIC_AI', 'POST_QUANTUM', 'PHYSICAL_ASSETS', 'MIRRORING_INTEGRITY'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-cyan-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'QLDB_IMMUTABLE' ? '⛓️ Quantum Ledger Inmutable' : 
                 tab === 'HEURISTIC_AI' ? '🤖 Detección Heurística IA' : 
                 tab === 'POST_QUANTUM' ? '🔐 Cifrado Post-Cuántico' : 
                 tab === 'PHYSICAL_ASSETS' ? '🛢️ Auditoría de Activos Físicos' : '🪞 Protocolo de Mirroring'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Quantum Ledger Database Inmutable */}
        {activeTab === 'QLDB_IMMUTABLE' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Ledger Criptográfico Inmutable y Auditado en Tiempo Real</div>
                <div className="text-[10px] text-white/50">Diario de transacciones secuencial verificado criptográficamente por árboles de Merkle.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                MERKLE PROOF: VALIDATED
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Altura de Bloque Actual</div>
                <div className="text-xl font-bold text-cyan-400 font-mono flex items-center justify-between">
                  <span>#{blockHeight.toLocaleString()}</span>
                  <HardDrive className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="text-[9px] text-white/40">Secuencia monótona verificada</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Raíz de Merkle Activa</div>
                <div className="text-lg font-bold text-teal-300 font-mono truncate">{merkleRoot}</div>
                <div className="text-[9px] text-white/40">SHA-256 / Post-Quantum Hash</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Garantía de No-Repudio</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">100% Criptográfica</div>
                <div className="text-[9px] text-white/40">Firmas multifirma ZKP en HSM</div>
              </div>
            </div>

            <div className="p-4 bg-cyan-950/25 rounded-xl border border-cyan-500/20 text-xs space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-cyan-200 font-bold flex items-center gap-1.5">
                  <Binary className="w-4 h-4 text-cyan-400" />
                  Verificación de Integridad de Estado Global (Mesh Defense)
                </span>
                <span className="text-[10px] text-teal-400 font-mono font-bold">RUST WASM RUNTIME</span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                Cada nodo en la malla valida la historia completa del ledger antes de asentar un cambio de estado, impidiendo ataques de bifurcación o manipulación retroactiva.
              </p>
              <button
                onClick={handleVerifyLedgerHash}
                disabled={isSyncingLedger}
                className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
              >
                <RefreshCw className={cn("w-4 h-4 text-black", isSyncingLedger && "animate-spin")} />
                {isSyncingLedger ? "VERIFICANDO ÁRBOL DE MERKLE..." : "VALIDAR INTEGRIDAD DEL LEDGER (AUDITORÍA QLDB)"}
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Detección de Intrusos Heurística con IA */}
        {activeTab === 'HEURISTIC_AI' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Detección de Intrusos basada en Comportamiento Heurístico con IA</div>
                <div className="text-[10px] text-white/50">Modelado continuo de patrones de acceso para neutralización automática de amenazas Zero-Trust.</div>
              </div>
              <span className={cn(
                "text-[10px] font-bold px-2 py-0.5 rounded border",
                threatLevel === 'NORMAL' ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-red-500/10 text-red-400 border-red-500/30"
              )}>
                ESTADO: {threatLevel} (0 VECTORES ACTIVOS)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Nivel de Amenaza Global</div>
                <div className="text-lg font-bold text-emerald-400 font-mono flex items-center justify-between">
                  <span>NORMAL (Seguro)</span>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-[9px] text-white/40">Monitoreo heurístico en tiempo real</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Anomalías Detectadas</div>
                <div className="text-lg font-bold text-cyan-400 font-mono">{detectedAnomalies} Eventos</div>
                <div className="text-[9px] text-white/40">Filtrado inteligente en nodos periféricos</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Tiempo de Neutralización</div>
                <div className="text-lg font-bold text-teal-300 font-mono">&lt; 4 ms</div>
                <div className="text-[9px] text-white/40">Aislamiento automático de sockets</div>
              </div>
            </div>

            <button
              onClick={handleRunHeuristicScan}
              disabled={isScanningAI}
              className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Sparkles className={cn("w-4 h-4 text-black", isScanningAI && "animate-spin")} />
              {isScanningAI ? "ESCANEANDO PATRONES HEURÍSTICOS..." : "EJECUTAR ESCANEO ZERO-TRUST EN MALLA AEGIS"}
            </button>
          </div>
        )}

        {/* Tab 3: Cifrado de Extremo a Extremo con Resistencia Post-Cuántica */}
        {activeTab === 'POST_QUANTUM' && (
          <div className="space-y-4">
            <div className="text-xs text-cyan-300 font-bold">Cifrado de Extremo a Extremo con Resistencia Post-Cuántica (PQC)</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Lock className="w-4 h-4 text-cyan-400" />
                  Algoritmos Basados en Retículos (CRYSTALS-Kyber / Dilithium)
                </span>
                <span className="text-[10px] text-teal-400 font-mono font-bold">{latticeEntropy}% ENTROPÍA CUÁNTICA</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed font-sans">
                Protección contra ataques 'Harvest Now, Decrypt Later'. Las claves efímeras son encapsuladas mediante hardware seguro HSM nivel 3 para garantizar confidencialidad a perpetuidad.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Mecanismo KEM</div>
                  <div className="text-sm font-bold text-cyan-400 font-mono">Kyber-1024 (NIST Nivel 5)</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Firmas Digitales PQC</div>
                  <div className="text-sm font-bold text-teal-400 font-mono">Dilithium-5 / SPHINCS+</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Rotación de Claves</div>
                  <div className="text-sm font-bold text-white font-mono">{keyRotationInterval}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Auditoría en Tiempo Real para Activos Físicos (Petróleo/Litio/Minerales) */}
        {activeTab === 'PHYSICAL_ASSETS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Auditoría en Tiempo Real para Activos Estratégicos Físicos</div>
                <div className="text-[10px] text-white/50">Trazabilidad física respaldada por sensores IoT criptográficos e inmutabilidad en QLDB.</div>
              </div>
              <div className="flex gap-1">
                {(['LITHIUM', 'PETROLEUM', 'RARE_EARTHS', 'GOLD_RESERVE'] as const).map(asset => (
                  <button
                    key={asset}
                    onClick={() => {
                      setSelectedAsset(asset);
                      if (asset === 'LITHIUM') {
                        setAssetTelemetry({
                          location: 'Salar de Atacama - Depósito Alfa',
                          custodyHash: '0x99a4fc8812e9b0487a32190c',
                          physicalIntegrity: '100% Inalterada (Sensores IoT Resilientes)',
                          auditStatus: 'Certificado bajo QLDB'
                        });
                      } else if (asset === 'PETROLEUM') {
                        setAssetTelemetry({
                          location: 'Terminal Marítima de Exportación Golfo',
                          custodyHash: '0x33b81109dcfae8901237a119',
                          physicalIntegrity: 'Monitoreo de Caudalímetro en Vivo (99.99%)',
                          auditStatus: 'Certificado bajo QLDB'
                        });
                      } else if (asset === 'RARE_EARTHS') {
                        setAssetTelemetry({
                          location: 'Complejo Minero Estratégico Tierras Raras',
                          custodyHash: '0x77c220199eef11082348aa21',
                          physicalIntegrity: 'Bóveda de Concentrado Protegida por ZKP',
                          auditStatus: 'Certificado bajo QLDB'
                        });
                      } else {
                        setAssetTelemetry({
                          location: 'Bóveda de Reserva Central Soberana',
                          custodyHash: '0x11e550912abcf0928371cc88',
                          physicalIntegrity: 'Auditoría de Masa Gravimétrica Continua',
                          auditStatus: 'Certificado bajo QLDB'
                        });
                      }
                    }}
                    className={cn(
                      "px-2 py-0.5 text-[9px] rounded font-bold cursor-pointer transition-all",
                      selectedAsset === asset ? "bg-cyan-500 text-black" : "bg-white/5 text-white/60 hover:text-white"
                    )}
                  >
                    {asset === 'LITHIUM' ? 'Litio' : asset === 'PETROLEUM' ? 'Petróleo' : asset === 'RARE_EARTHS' ? 'Tierras Raras' : 'Oro de Reserva'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                <div className="text-xs font-bold text-cyan-300 flex items-center gap-2">
                  <Boxes className="w-4 h-4 text-cyan-400" />
                  Telemetría de Custodia Física
                </div>
                <div className="space-y-1.5 text-[11px] text-white/70">
                  <div className="flex justify-between">
                    <span>Ubicación:</span>
                    <strong className="text-white">{assetTelemetry.location}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Hash de Custodia:</span>
                    <strong className="text-cyan-300 font-mono">{assetTelemetry.custodyHash}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Estado Físico:</span>
                    <strong className="text-teal-400">{assetTelemetry.physicalIntegrity}</strong>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                <div className="text-xs font-bold text-cyan-300 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-teal-400" />
                  Certificación de Auditoría Inmutable
                </div>
                <p className="text-[10px] text-white/60 leading-relaxed">
                  Los registros de movimiento de inventario son firmados con pruebas ZKP e incorporados al Quantum Ledger sin posibilidad de alteración por parte de operadores locales.
                </p>
                <div className="text-[9px] text-emerald-400 font-bold bg-emerald-500/10 p-1.5 rounded border border-emerald-500/20">
                  ESTADO: {assetTelemetry.auditStatus}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Protocolo de Mirroring para Integridad sin Almacenamiento de Intenciones */}
        {activeTab === 'MIRRORING_INTEGRITY' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Protocolo de Mirroring: Integridad de Datos sin Almacenamiento de Intenciones</div>
                <div className="text-[10px] text-white/50">El usuario actúa como un espejo: las consultas se resuelven en memoria volátil de Rust y se destruyen inmediatamente.</div>
              </div>
              <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                ACTIVE MIRRORING ZERO-LEAK
              </span>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  Segregación de Frecuencia y Control de Flujo de Datos
                </span>
                <span className="text-[10px] text-cyan-300 font-mono font-bold">{frequencyFilter}% AISLAMIENTO SOBERANO</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed font-sans">
                El flujo de datos se filtra de manera determinista en el cliente para garantizar que ninguna meta-intención o vector de perfilado sea inferido ni almacenado en bases de datos secundarias.
              </p>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Nivel de Filtrado de Telemetría:</span>
                  <span className="text-cyan-300 font-bold">{frequencyFilter}% Blindaje Hermético</span>
                </div>
                <input 
                  type="range"
                  min="50"
                  max="99"
                  value={frequencyFilter}
                  onChange={e => setFrequencyFilter(parseInt(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-white/40">
                  <span>Modo Transparente</span>
                  <span>Modo Blindaje Total de Intención (Zero Profiling)</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-cyan-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-cyan-400" />
          Roadmap Estratégico - Proyecto Aegis Quantum Sentinel
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">1. Nodo Quantum Ledger</span>
            Despliegue en infraestructura soberana para trazabilidad inalterable.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">2. Filtro de Frecuencia</span>
            Segregación de datos de usuario en tiempo real bajo control soberano.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">3. Capa Aegis Zero-Trust</span>
            Neutralización de vectores de ataque y blindaje en malla defensiva.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">4. Pruebas de Estrés</span>
            Validación de resiliencia ante penetración y exfiltración de activos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">5. Reporte de Integridad</span>
            Establecimiento del sistema de reporte inmutable para confianza final.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-cyan-950/90 border border-cyan-500/40 rounded-xl text-cyan-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
