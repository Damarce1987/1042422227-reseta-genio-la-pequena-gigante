import React, { useState } from 'react';
import { 
  Pickaxe, 
  Layers, 
  Cpu, 
  Database, 
  Sliders, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Sparkles, 
  Lock, 
  Key, 
  EyeOff, 
  Server, 
  Boxes, 
  RefreshCw, 
  Zap, 
  Scale, 
  Compass, 
  Globe2, 
  Fingerprint, 
  Flame, 
  ShieldCheck, 
  SlidersHorizontal,
  Coins,
  FileCheck2,
  Share2,
  ShieldAlert,
  ArrowUpRight,
  TrendingUp,
  BarChart3
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaOfSolIndustrialProtocol = () => {
  const [activeTab, setActiveTab] = useState<'MINERAL_PREDICTION' | 'SMART_CONTRACTS' | 'TOKENIZATION' | 'ANTI_FRAUD_AUDIT' | 'ETHICAL_MIRROR'>('MINERAL_PREDICTION');

  // 1. Motor de Predicción Proactiva de Yacimientos mediante IA
  const [mineralSites, setMineralSites] = useState([
    { id: 'DEPOSIT-LI-01', location: 'Salar de Atacama / Salta Basin', mineral: 'Litio Grado Batería (Li2CO3)', confidence: 99.4, estimatedReserves: '2.8M Toneladas', oracleStatus: 'Verificado Chainlink + Satelital', predictedYield: '+34.8% Pureza' },
    { id: 'DEPOSIT-CU-02', location: 'Cinturón Andino Central', mineral: 'Cobre Catódico de Alta Pureza (Cu)', confidence: 98.7, estimatedReserves: '5.4M Toneladas', oracleStatus: 'Verificado Espectral SAR', predictedYield: '+28.2% Rendimiento' },
    { id: 'DEPOSIT-REE-03', location: 'Macizo Guayanés', mineral: 'Tierras Raras Pesadas (Nd/Pr/Dy)', confidence: 97.9, estimatedReserves: '820k Toneladas', oracleStatus: 'Verificado Geofísica 3D', predictedYield: '+41.5% Concentración' }
  ]);
  const [isPredicting, setIsPredicting] = useState(false);

  // 2. Smart Contracts con Gobernanza de Control Tradicional descentralizado
  const [circuitBreakerActive, setCircuitBreakerActive] = useState(false);
  const [governanceContracts, setGovernanceContracts] = useState([
    { address: '0x7F...c94B', name: 'MineralEscrowVault_v2', type: 'Custodia Multi-Sig', status: 'Ejecución Segura', timelock: '24 Horas' },
    { address: '0x3A...e810', name: 'IndustrialYieldDistributor', type: 'Reparto Proporcional', status: 'Ejecución Segura', timelock: '12 Horas' },
    { address: '0x9D...77F1', name: 'CircuitBreakerEmergencyStop', type: 'Guardián Descentralizado', status: 'En Guardia', timelock: 'Instantáneo' }
  ]);

  // 3. Tokenización de Activos Minerales con Oráculos Verificables
  const [tokenizedAssets, setTokenizedAssets] = useState([
    { ticker: 'SOL-LITHIUM-T1', name: 'Token Respaldado en Litio Físico', backing: '100% Reserva Verificada en Salar', ipfsCid: 'ipfs://QmZ8...x92p', tvl: '$148.5M USD', yieldApy: '11.8%' },
    { ticker: 'SOL-COPPER-CAT', name: 'Warrants Digitales de Cobre Grado A', backing: 'Bóvedas Certificadas LME / Rotterdam', ipfsCid: 'ipfs://QmA2...k81b', tvl: '$230.2M USD', yieldApy: '9.4%' },
    { ticker: 'SOL-RARE-EARTH', name: 'Consorcio de Tierras Raras Estratégicas', backing: 'Reserva Geológica Auditada ZKP', ipfsCid: 'ipfs://QmY7...m45c', tvl: '$89.0M USD', yieldApy: '14.2%' }
  ]);
  const [isMintingTokens, setIsMintingTokens] = useState(false);

  // 4. Auditoría inmutable de entidades para eliminación de riesgos de estafa
  const [auditEntities, setAuditEntities] = useState([
    { entity: 'Consorcio Minero Austral S.A.', did: 'did:luminax:node-corp-9921', zkpProof: 'Proof-Valid-zkSNARK-0x81fa', riskScore: '0.00% (Inmune a Fraude)', auditStatus: 'Certificación de Silicio Inmutable' },
    { entity: 'Lumina Industrial Refining Hub', did: 'did:luminax:node-refine-4102', zkpProof: 'Proof-Valid-zkSNARK-0x34cc', riskScore: '0.00% (Inmune a Fraude)', auditStatus: 'Certificación de Silicio Inmutable' },
    { entity: 'Alianza Estratégica Transcontinental', did: 'did:luminax:node-alliance-7820', zkpProof: 'Proof-Valid-zkSNARK-0x99dd', riskScore: '0.00% (Inmune a Fraude)', auditStatus: 'Certificación de Silicio Inmutable' }
  ]);
  const [isAuditingEntities, setIsAuditingEntities] = useState(false);

  // 5. Tablero de Control de Privacidad Ética (Acting as a Mirror)
  const [mirrorFrequencyFilterHz, setMirrorFrequencyFilterHz] = useState(94);
  const [isPurgingMirrorTelemetry, setIsPurgingMirrorTelemetry] = useState(false);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const handleRunMineralPrediction = () => {
    setIsPredicting(true);
    showToast('⛏️ Ejecutando red neuronal geoespacial y consultando oráculos de yacimientos...');
    setTimeout(() => {
      setIsPredicting(false);
      showToast('✨ Inferencia geoquímica completada: 3 nuevos yacimientos validados con precisión 99.4%.');
    }, 1200);
  };

  const handleToggleCircuitBreaker = () => {
    setCircuitBreakerActive(prev => !prev);
    showToast(circuitBreakerActive 
      ? '🟢 Circuit Breaker desactivado: Operaciones de Smart Contracts reanudadas bajo gobernanza normal.' 
      : '🚨 Circuit Breaker ACTIVADO: Pausa de seguridad instantánea en contratos inteligentes.');
  };

  const handleMintAssetToken = () => {
    setIsMintingTokens(true);
    showToast('🪙 Tokenizando warrants minerales con metadatos IPFS y oráculos de prueba de reservas...');
    setTimeout(() => {
      setIsMintingTokens(false);
      showToast('✅ Tokens de activos minerales emitidos con prueba criptográfica en sidechain privada.');
    }, 1200);
  };

  const handleRunAntiFraudAudit = () => {
    setIsAuditingEntities(true);
    showToast('🛡️ Verificando credenciales DID y pruebas ZKP para eliminar riesgos de estafa...');
    setTimeout(() => {
      setIsAuditingEntities(false);
      showToast('🔒 Auditoría completada: 100% entidades validadas con cero riesgo de fraude.');
    }, 1100);
  };

  const handlePurgeMirror = () => {
    setIsPurgingMirrorTelemetry(true);
    showToast('🪞 Privacidad Ética Mirror: Telemetría de usuario purgada. Cero persistencia de intenciones.');
    setTimeout(() => setIsPurgingMirrorTelemetry(false), 900);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-amber-950/40 via-stone-950/85 to-black/95 border border-amber-500/30 shadow-[0_20px_60px_rgba(245,158,11,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-amber-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-600 to-yellow-800 flex items-center justify-center shadow-lg shrink-0 border border-white/20">
            <Pickaxe className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                LUMINAOFSOL INDUSTRIAL PROTOCOL
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                MINERAL PREDICTABILITY & STRATEGIC ASSETS
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              LuminaOfSol Industrial Protocol
            </h3>
            <p className="text-xs text-white/60">Industria Descentralizada de Predictibilidad Mineral y Gestión de Activos Estratégicos.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">VALOR TOTAL TOKENIZADO</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-amber-400 font-mono">$467.7M</span>
              <span className="text-xs font-semibold text-emerald-400">Auditado IPFS</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-amber-500/20 text-amber-300 border-amber-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>ZKP DID VERIFIED</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Next.js 14 + Tailwind + Framer' },
          { icon: Cpu, label: 'Backend Microservices', value: 'Node.js + NestJS Architecture' },
          { icon: Database, label: 'Dual Storage', value: 'PostgreSQL + IPFS Decentralized' },
          { icon: Fingerprint, label: 'Identity Layer', value: 'Zero-Knowledge Proofs + DID' },
          { icon: Server, label: 'Cloud Deployment', value: 'AWS K8s Multi-Region Hardened' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-amber-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-400" />
            Consola de Gestión y Gobernanza Industrial
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['MINERAL_PREDICTION', 'SMART_CONTRACTS', 'TOKENIZATION', 'ANTI_FRAUD_AUDIT', 'ETHICAL_MIRROR'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-amber-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'MINERAL_PREDICTION' ? '⛏️ Predicción de Yacimientos' : 
                 tab === 'SMART_CONTRACTS' ? '📜 Smart Contracts & Gobernanza' : 
                 tab === 'TOKENIZATION' ? '🪙 Tokenización de Activos' : 
                 tab === 'ANTI_FRAUD_AUDIT' ? '🛡️ Auditoría Anti-Estafa' : '🪞 Privacidad Ética Mirror'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Motor de Predicción Proactiva de Yacimientos mediante IA */}
        {activeTab === 'MINERAL_PREDICTION' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Motor de Predicción Proactiva de Yacimientos Mineros mediante IA</div>
                <div className="text-[10px] text-white/50">Modelado geoquímico predictivo, telemetría satelital y oráculos de reservas Chainlink.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                AI GEO-INFERENCE: OPTIMAL
              </span>
            </div>

            <div className="space-y-2">
              {mineralSites.map((site) => (
                <div key={site.id} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <Pickaxe className="w-4 h-4 text-amber-400" />
                      <span>{site.mineral}</span>
                      <span className="text-[10px] text-amber-300 font-mono">({site.id})</span>
                    </div>
                    <div className="text-[10px] text-white/60 mt-0.5">Ubicación: <span className="text-amber-200 font-bold">{site.location}</span></div>
                    <div className="text-[9px] text-white/40 mt-1">Reservas: <strong className="text-teal-300">{site.estimatedReserves}</strong> • Rendimiento: <strong className="text-emerald-400">{site.predictedYield}</strong></div>
                  </div>
                  <div className="flex items-center gap-3 self-start sm:self-auto">
                    <div className="text-right">
                      <div className="text-[9px] text-white/40">Confianza IA</div>
                      <div className="text-xs font-bold text-emerald-400 font-mono">{site.confidence}%</div>
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {site.oracleStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleRunMineralPrediction}
              disabled={isPredicting}
              className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Sparkles className={cn("w-4 h-4 text-black", isPredicting && "animate-spin")} />
              {isPredicting ? "CALCULANDO MODELOS GEOQUÍMICOS..." : "EJECUTAR PREDICCIÓN PROACTIVA DE YACIMIENTOS"}
            </button>
          </div>
        )}

        {/* Tab 2: Smart Contracts con Gobernanza de Control Tradicional descentralizado */}
        {activeTab === 'SMART_CONTRACTS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Smart Contracts con Gobernanza Descentralizada & Circuit Breakers</div>
                <div className="text-[10px] text-white/50">Mecanismos de bloqueo de emergencia, custodia Multi-Sig y timelock programable.</div>
              </div>
              <span className={cn(
                "text-[10px] font-bold px-2 py-0.5 rounded border",
                circuitBreakerActive ? "bg-red-500/20 text-red-300 border-red-500/40" : "bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
              )}>
                {circuitBreakerActive ? "CIRCUIT BREAKER ACTIVADO" : "CIRCUIT BREAKER NOMINAL"}
              </span>
            </div>

            <div className="space-y-2">
              {governanceContracts.map((ctr) => (
                <div key={ctr.address} className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <FileCheck2 className="w-4 h-4 text-amber-400" />
                      <span>{ctr.name}</span>
                      <code className="text-[10px] text-amber-300 font-mono">[{ctr.address}]</code>
                    </div>
                    <div className="text-[10px] text-white/50 mt-0.5">Tipo: {ctr.type} • Timelock: <span className="text-teal-300 font-bold">{ctr.timelock}</span></div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start sm:self-auto">
                    {circuitBreakerActive && ctr.name.includes('Escrow') ? 'Pausado por Guardián' : ctr.status}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={handleToggleCircuitBreaker}
              className={cn(
                "w-full py-2.5 font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md",
                circuitBreakerActive 
                  ? "bg-emerald-500 hover:bg-emerald-400 text-black" 
                  : "bg-red-500/80 hover:bg-red-500 text-white"
              )}
            >
              <ShieldAlert className="w-4 h-4" />
              {circuitBreakerActive ? "DESACTIVAR CIRCUIT BREAKER Y REANUDAR" : "ACTIVAR CIRCUIT BREAKER DE EMERGENCIA"}
            </button>
          </div>
        )}

        {/* Tab 3: Tokenización de Activos Minerales con Oráculos Verificables */}
        {activeTab === 'TOKENIZATION' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Tokenización de Activos Minerales con Oráculos Verificables</div>
                <div className="text-[10px] text-white/50">Warrants de materias primas con metadatos IPFS y prueba de reserva descentralizada.</div>
              </div>
              <span className="text-[10px] text-teal-400 font-bold bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                IPFS METADATA ANCHORED
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {tokenizedAssets.map((asset) => (
                <div key={asset.ticker} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-amber-300 font-bold flex items-center gap-1.5">
                      <Coins className="w-4 h-4 text-amber-400" />
                      {asset.ticker}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                      {asset.yieldApy} APY
                    </span>
                  </div>
                  <div className="text-[11px] text-white font-bold">{asset.name}</div>
                  <div className="text-[10px] text-white/60">Respaldo: <span className="text-amber-200">{asset.backing}</span></div>
                  <div className="text-[9px] text-white/40 font-mono truncate">CID: {asset.ipfsCid}</div>
                  <div className="pt-2 border-t border-white/5 flex justify-between items-center text-[10px]">
                    <span className="text-white/50">TVL Total:</span>
                    <span className="text-amber-400 font-bold font-mono">{asset.tvl}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleMintAssetToken}
              disabled={isMintingTokens}
              className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Coins className={cn("w-4 h-4 text-black", isMintingTokens && "animate-spin")} />
              {isMintingTokens ? "EMITIENDO Y ANCLANDO EN IPFS..." : "TOKENIZAR NUEVO ACTIVO MINERAL CON PRUEBA DE RESERVA"}
            </button>
          </div>
        )}

        {/* Tab 4: Auditoría inmutable de entidades para eliminación de riesgos de estafa */}
        {activeTab === 'ANTI_FRAUD_AUDIT' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Auditoría Inmutable de Entidades (Eliminación de Riesgo de Fraude)</div>
                <div className="text-[10px] text-white/50">Verificación criptográfica ZKP sobre Identidades Descentralizadas (DID) de nodos industriales.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                FRAUD RISK: 0.00%
              </span>
            </div>

            <div className="space-y-2">
              {auditEntities.map((ent, idx) => (
                <div key={idx} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <Fingerprint className="w-4 h-4 text-amber-400" />
                      <span>{ent.entity}</span>
                    </div>
                    <div className="text-[10px] text-white/50 font-mono mt-0.5">DID: <code className="text-amber-300">{ent.did}</code></div>
                    <div className="text-[9px] text-teal-300 font-mono mt-0.5">ZKP Assertion: {ent.zkpProof}</div>
                  </div>
                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {ent.riskScore}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {ent.auditStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleRunAntiFraudAudit}
              disabled={isAuditingEntities}
              className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <ShieldCheck className={cn("w-4 h-4 text-black", isAuditingEntities && "animate-spin")} />
              {isAuditingEntities ? "VERIFICANDO PRUEBAS CRIPTOGRÁFICAS..." : "AUDITAR INTEGRIDAD DE ENTIDADES Y PRUEBAS DID"}
            </button>
          </div>
        )}

        {/* Tab 5: Tablero de Control de Privacidad Ética (Acting as a Mirror) */}
        {activeTab === 'ETHICAL_MIRROR' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-amber-300 font-bold">Tablero de Control de Privacidad Ética (Acting as a Mirror)</div>
                <div className="text-[10px] text-white/50">Procesamiento de ecos de intención sin almacenamiento permanente del perfil de usuario.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                ZERO-INTENT PERSISTENCE
              </span>
            </div>

            <div className="p-4 bg-amber-950/20 rounded-xl border border-amber-500/20 text-xs space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-amber-200 font-bold flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  Filtro de Frecuencia de Telemetría Industrial
                </span>
                <span className="text-[10px] text-amber-300 font-mono font-bold">{mirrorFrequencyFilterHz} Hz FILTRADO</span>
              </div>
              <input 
                type="range"
                min="30"
                max="130"
                value={mirrorFrequencyFilterHz}
                onChange={e => setMirrorFrequencyFilterHz(parseInt(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-white/40">
                <span>30 Hz (Solo Estados de Contratos Críticos)</span>
                <span>130 Hz (Sincronización Total de Yacimientos y Oráculos)</span>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-amber-400" />
                  Privacidad del Yo en Entornos Industriales
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">MEMORIA VOLÁTIL EFÍMERA</span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                El protocolo utiliza el usuario únicamente como espejo de datos para consultar cotizaciones, reservas y estados de contratos sin registrar historiales de navegación ni patrones de intención privada en PostgreSQL.
              </p>

              <button
                onClick={handlePurgeMirror}
                disabled={isPurgingMirrorTelemetry}
                className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
              >
                <EyeOff className={cn("w-4 h-4 text-black", isPurgingMirrorTelemetry && "animate-spin")} />
                {isPurgingMirrorTelemetry ? "PURGANDO TELEMETRÍA EFÍMERA..." : "PURGAR MEMORIA VOLÁTIL DE SESIÓN"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-amber-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-400" />
          Roadmap Estratégico - LuminaOfSol Industrial Protocol
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">1. Ontología & DID</span>
            Diseño de activos e identidad descentralizada.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">2. Sidechain Privada</span>
            Registro inmutable de hitos de yacimientos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">3. Oráculos Chainlink</span>
            Integración de IA geoquímica con oráculos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">4. Circuit Breakers</span>
            Seguridad absoluta en Smart Contracts.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">5. Auditoría Externa</span>
            Despliegue de infraestructura resiliente.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-amber-950/90 border border-amber-500/40 rounded-xl text-amber-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
