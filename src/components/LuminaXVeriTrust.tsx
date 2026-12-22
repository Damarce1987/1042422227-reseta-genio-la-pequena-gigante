import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Cloud, 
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
  Sparkles, 
  Boxes, 
  Binary, 
  Trash2, 
  Shield, 
  Globe, 
  Network, 
  Compass, 
  Lock, 
  Link2, 
  RadioTower,
  Cpu as Microchip,
  Waves,
  Search,
  FileCheck2
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaXVeriTrust = () => {
  const [activeTab, setActiveTab] = useState<'MULTI_CLOUD_ROUTER' | 'CLIMATE_RISK' | 'QKD_POST_QUANTUM' | 'WATSON_DISCOVERY' | 'BLOCKCHAIN_ANCHOR'>('MULTI_CLOUD_ROUTER');
  
  // Multi-Cloud Synchronizer & HA Router (London eu-gb primary)
  const [activeRegion, setActiveRegion] = useState<string>('London (eu-gb)');
  const [clusterLatency, setClusterLatency] = useState<number>(4.1);
  const [syncStatus, setSyncStatus] = useState<string>('IBM Cloud Pak Sincronizado');
  const [isRebalancing, setIsRebalancing] = useState<boolean>(false);

  // Climate Risk Modeling via IBM Environmental Intelligence
  const [climateIndices, setClimateIndices] = useState<Array<{ region: string; hazardType: string; vulnerabilityScore: number; status: string }>>([
    { region: 'Corredor Industrial Europeo Norte', hazardType: 'Estrés Térmico & Inundación Pluvial', vulnerabilityScore: 24.2, status: 'Riesgo Mitigado (Resiliencia Alta)' },
    { region: 'Cuenca Geotérmica y Minera Andina', hazardType: 'Actividad Sísmica & Sequía Estacional', vulnerabilityScore: 31.8, status: 'Monitoreo Predictivo Activo' },
    { region: 'Hub Tecnológico Thames Estuary', hazardType: 'Subida de Nivel de Marea & Sobrecarga', vulnerabilityScore: 18.5, status: 'Operación Segura 99.99%' }
  ]);
  const [isSimulatingClimate, setIsSimulatingClimate] = useState<boolean>(false);

  // Quantum Key Distribution (QKD) & Post-Quantum Cryptography
  const [qkdEntropyRate, setQkdEntropyRate] = useState<number>(99.9998);
  const [activeQkdChannels, setActiveQkdChannels] = useState<number>(12);
  const [photonicKeysRotated, setPhotonicKeysRotated] = useState<number>(2410);

  // Neural Semantic Search with Watson Discovery
  const [semanticEntitiesIndexed, setSemanticEntitiesIndexed] = useState<number>(849200);
  const [queryConfidence, setQueryConfidence] = useState<number>(99.4);
  const [isSearchingWatson, setIsSearchingWatson] = useState<boolean>(false);

  // Blockchain Anchor Ledger for Transaction Integrity
  const [anchorBlocks, setAnchorBlocks] = useState<Array<{ blockHeight: number; txHash: string; qkdProof: string; timestamp: string; verification: string }>>([
    { blockHeight: 742180, txHash: '0x99a4...31ff', qkdProof: 'QKD-BB84-Enclave-01', timestamp: '12:35:10', verification: 'Validado Inmutable' },
    { blockHeight: 742181, txHash: '0x32e1...88ac', qkdProof: 'QKD-BB84-Enclave-02', timestamp: '12:36:44', verification: 'Validado Inmutable' },
    { blockHeight: 742182, txHash: '0x7c99...42bb', qkdProof: 'QKD-BB84-Enclave-03', timestamp: '12:38:02', verification: 'Validado Inmutable' }
  ]);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const handleTriggerRebalance = () => {
    setIsRebalancing(true);
    showToast('🌐 Sincronizando nodos multi-cloud en London (eu-gb) e IBM Cloud Pak...');
    setTimeout(() => {
      setIsRebalancing(false);
      setClusterLatency(+(3.8 + Math.random() * 0.4).toFixed(1));
      showToast('✅ Router de alta disponibilidad sincronizado con éxito.');
    }, 1100);
  };

  const handleSimulateClimate = () => {
    setIsSimulatingClimate(true);
    showToast('🌦️ Ejecutando modelado geoclimático con IBM Environmental Intelligence Suite...');
    setTimeout(() => {
      setIsSimulatingClimate(false);
      showToast('🌍 Índices climáticos y geoprocesamiento cuántico actualizados.');
    }, 1200);
  };

  const handleRunWatsonDiscovery = () => {
    setIsSearchingWatson(true);
    showToast('🧠 Ejecutando búsqueda semántica neuronal en corpus distribuido con Watson...');
    setTimeout(() => {
      setIsSearchingWatson(false);
      setSemanticEntitiesIndexed(prev => prev + 1500);
      showToast('🔍 1,500 nuevas entidades neuronales correlacionadas con 99.4% de confianza.');
    }, 1200);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-indigo-950/40 via-black/85 to-black/95 border border-indigo-500/30 shadow-[0_20px_60px_rgba(99,102,241,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-indigo-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-400 via-blue-600 to-purple-800 flex items-center justify-center shadow-lg shrink-0 border border-white/20">
            <Globe className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/30">
                LUMINAX VERITRUST
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                IBM CLOUD PAK (EU-GB) • QUANTUM KEY DISTRIBUTION (QKD)
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              LuminaX VeriTrust
            </h3>
            <p className="text-xs text-white/60">Arquitectura soberana de procesamiento cognitivo y geoprocesamiento cuántico.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">REGIÓN PRIMARIA CLOUD</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-indigo-400 font-mono">{activeRegion}</span>
              <span className="text-xs font-semibold text-teal-400">{clusterLatency}ms</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-indigo-500/20 text-indigo-300 border-indigo-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
            <span>QKD POST-QUANTUM</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Next.js 14 + Tailwind + Motion' },
          { icon: Cpu, label: 'Backend Core', value: 'NestJS + Real-time WebSockets' },
          { icon: Database, label: 'IBM Cloud Storage', value: 'IBM Cloud Databases + PostgreSQL' },
          { icon: Key, label: 'Auth & OIDC', value: 'OAuth 2.0 + IBM Cloud Pak IAM' },
          { icon: Server, label: 'Multi-Cloud K8s', value: 'IBM Cloud Pak for Integration (London)' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-indigo-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-indigo-400" />
            Consola Soberana LuminaX VeriTrust
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['MULTI_CLOUD_ROUTER', 'CLIMATE_RISK', 'QKD_POST_QUANTUM', 'WATSON_DISCOVERY', 'BLOCKCHAIN_ANCHOR'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-indigo-500 text-white shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'MULTI_CLOUD_ROUTER' ? '🌐 Router Multi-Cloud' : 
                 tab === 'CLIMATE_RISK' ? '🌦️ Riesgo Climático IBM' : 
                 tab === 'QKD_POST_QUANTUM' ? '🔒 Criptografía QKD' : 
                 tab === 'WATSON_DISCOVERY' ? '🧠 Watson Discovery' : '⛓️ Blockchain Anchor'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Sincronización Multi-Cloud con Router de Alta Disponibilidad */}
        {activeTab === 'MULTI_CLOUD_ROUTER' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Sincronización Multi-Cloud y Router de Alta Disponibilidad</div>
                <div className="text-[10px] text-white/50">Orquestación de microservicios en IBM Cloud Pak for Integration (Región London eu-gb).</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                MULTI-CLOUD ACTIVE-ACTIVE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Región Primaria Desplegada</div>
                <div className="text-xl font-bold text-indigo-400 font-mono flex items-center justify-between">
                  <span>{activeRegion}</span>
                  <Cloud className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="text-[9px] text-white/40">IBM Cloud Pak London Cluster</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Latencia de Enrutamiento</div>
                <div className="text-xl font-bold text-teal-300 font-mono">{clusterLatency} ms</div>
                <div className="text-[9px] text-white/40">Canales de WebSockets de ultra-baja latencia</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Estado de Sincronización</div>
                <div className="text-sm font-bold text-emerald-400 font-mono truncate">{syncStatus}</div>
                <div className="text-[9px] text-white/40">Conectividad 100% tolerante a fallas</div>
              </div>
            </div>

            <button
              onClick={handleTriggerRebalance}
              disabled={isRebalancing}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <RefreshCw className={cn("w-4 h-4 text-white", isRebalancing && "animate-spin")} />
              {isRebalancing ? "REBALANCEANDO RUTAS MULTI-CLOUD..." : "SINCRONIZAR Y REBALANCEAR ROUTER MULTI-CLOUD"}
            </button>
          </div>
        )}

        {/* Tab 2: Modelado de Riesgo Climático vía IBM Environmental Intelligence */}
        {activeTab === 'CLIMATE_RISK' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Modelado de Riesgo Climático vía IBM Environmental Intelligence Suite</div>
                <div className="text-[10px] text-white/50">Geoprocesamiento predictivo con tensores climáticos para infraestructuras críticas.</div>
              </div>
              <span className="text-[10px] text-teal-400 font-bold bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                IBM EIS INTEGRATED
              </span>
            </div>

            <div className="space-y-2">
              {climateIndices.map((item, idx) => (
                <div key={idx} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-3">
                    <Compass className="w-4 h-4 text-indigo-400 shrink-0" />
                    <div>
                      <div className="font-bold text-white flex items-center gap-2">
                        <span>{item.region}</span>
                        <span className="text-[10px] text-indigo-300 font-mono">(Score: {item.vulnerabilityScore})</span>
                      </div>
                      <div className="text-[10px] text-white/40">Amenaza: <strong className="text-white/80">{item.hazardType}</strong></div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start sm:self-auto">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={handleSimulateClimate}
              disabled={isSimulatingClimate}
              className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Sparkles className={cn("w-4 h-4 text-white", isSimulatingClimate && "animate-spin")} />
              {isSimulatingClimate ? "COMPUTANDO TENSORES CLIMÁTICOS..." : "EJECUTAR MODELADO PREDICTIVO DE RIESGO CLIMÁTICO"}
            </button>
          </div>
        )}

        {/* Tab 3: Criptografía Cuántica Post-Abducción (QKD) */}
        {activeTab === 'QKD_POST_QUANTUM' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Criptografía Cuántica Post-Abducción (QKD - Distribución Cuántica de Claves)</div>
                <div className="text-[10px] text-white/50">Fotones polarizados y canales de comunicación blindados contra ataques de computación cuántica.</div>
              </div>
              <span className="text-[10px] text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                BB84 / E91 QKD PROTOCOLS
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Tasa de Entropía QKD</div>
                <div className="text-xl font-bold text-indigo-400 font-mono">{qkdEntropyRate}%</div>
                <div className="text-[9px] text-white/40">Impenetrabilidad termodinámica</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Canales Fotónicos Activos</div>
                <div className="text-xl font-bold text-teal-300 font-mono">{activeQkdChannels} Enlaces</div>
                <div className="text-[9px] text-white/40">Fibras ópticas oscuras dedicadas</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Llaves Fotónicas Rotadas</div>
                <div className="text-xl font-bold text-emerald-400 font-mono">{photonicKeysRotated}</div>
                <div className="text-[9px] text-white/40">Rotación cada 30 segundos</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Búsqueda Semántica Neuronal con Watson Discovery */}
        {activeTab === 'WATSON_DISCOVERY' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Búsqueda Semántica Neuronal con IBM Watson Discovery</div>
                <div className="text-[10px] text-white/50">Minería de patrones no estructurados, ontologías industriales y grafos de conocimiento.</div>
              </div>
              <span className="text-[10px] text-teal-400 font-bold bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                WATSON DISCOVERY ENGINE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                <div className="text-xs font-bold text-indigo-300 flex items-center gap-2">
                  <Search className="w-4 h-4 text-indigo-400" />
                  Corpus Semántico Neuronal
                </div>
                <div className="text-[11px] text-white/70 space-y-1">
                  <div>Entidades Indexadas: <strong className="text-white">{semanticEntitiesIndexed.toLocaleString()}</strong></div>
                  <div>Confianza Media: <strong className="text-emerald-400 font-mono">{queryConfidence}%</strong></div>
                  <div>Ontología: <strong className="text-indigo-300">Geoprocesamiento e Infraestructura Crítica</strong></div>
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                <div className="text-xs font-bold text-indigo-300 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-indigo-400" />
                  Capacidades Cognitivas
                </div>
                <p className="text-[10px] text-white/60 leading-relaxed">
                  Extracción de relaciones causales entre variables climáticas y estados transaccionales del ledger para prevención de disrupciones operativas.
                </p>
              </div>
            </div>

            <button
              onClick={handleRunWatsonDiscovery}
              disabled={isSearchingWatson}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Search className={cn("w-4 h-4 text-white", isSearchingWatson && "animate-spin")} />
              {isSearchingWatson ? "BUSCANDO EN GRAFOS NEURONALES WATSON..." : "EJECUTAR BÚSQUEDA SEMÁNTICA NEURONAL"}
            </button>
          </div>
        )}

        {/* Tab 5: Blockchain Anchor Ledger para integridad de transacciones */}
        {activeTab === 'BLOCKCHAIN_ANCHOR' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Blockchain Anchor Ledger para Integridad de Transacciones</div>
                <div className="text-[10px] text-white/50">Anclaje inmutable de estados y balances en IBM Cloud Databases (PostgreSQL con Ledger).</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                LEDGER ANCHOR IMMUTABLE
              </span>
            </div>

            <div className="space-y-2">
              {anchorBlocks.map((block) => (
                <div key={block.blockHeight} className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-3">
                    <FileCheck2 className="w-4 h-4 text-indigo-400 shrink-0" />
                    <div>
                      <div className="font-bold text-white flex items-center gap-2">
                        <span>Bloque #{block.blockHeight}</span>
                        <span className="text-[10px] text-indigo-300 font-mono">({block.txHash})</span>
                      </div>
                      <div className="text-[10px] text-white/40">Prueba QKD: <code className="text-teal-300">{block.qkdProof}</code> • Hora: {block.timestamp}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start sm:self-auto">
                    {block.verification}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-indigo-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-indigo-400" />
          Roadmap Estratégico - LuminaX VeriTrust
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">1. Nodo London (eu-gb)</span>
            Despliegue regional de alta disponibilidad.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">2. Handshake IBM Cloud</span>
            Integración con IBM Cloud Pak for Integration.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">3. IA Climática & Watson</span>
            Modelos de riesgo y búsqueda semántica.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">4. Canales QKD</span>
            Protección cuántica activa del ledger.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">5. Sincronización Final</span>
            Validación de bloques en Blockchain Anchor.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-indigo-950/90 border border-indigo-500/40 rounded-xl text-indigo-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
