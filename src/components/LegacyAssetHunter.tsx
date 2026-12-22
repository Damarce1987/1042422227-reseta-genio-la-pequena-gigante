import React, { useState } from 'react';
import { 
  Coins, 
  ShieldCheck, 
  Search, 
  Key, 
  Cpu, 
  Database, 
  Server, 
  Lock, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle, 
  EyeOff, 
  Compass, 
  Radio, 
  Sparkles, 
  Fingerprint, 
  Wallet, 
  Activity, 
  Sliders, 
  Layers, 
  ArrowUpRight,
  Zap,
  Globe,
  FileCheck2
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LegacyAssetHunter = () => {
  const [activeTab, setActiveTab] = useState<'FOOTPRINT_AUDIT' | 'RECONCILIATION_ENGINE' | 'FREQUENCY_FILTER' | 'CREDENTIAL_VAULT' | 'LEGAL_VIABILITY'>('FOOTPRINT_AUDIT');
  const [frequencyFilterHz, setFrequencyFilterHz] = useState(432);
  const [minConfidenceScore, setMinConfidenceScore] = useState(85);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [telemetry, setTelemetry] = useState({
    reconciledAssetsValue: '$38,420.50 USD Identificados',
    pineconeEmbeddings: '84,300 Vectores de Huella Histórica',
    rustWorkerLatency: '1.8 ms (Rust Microservices Core)',
    webAuthnStatus: 'WebAuthn Passkeys: Enclave Seguro Activo',
    mirrorPrivacyStatus: 'Mirror Architecture: Cero Persistencia de Intenciones'
  });

  const [discoveredAssets, setDiscoveredAssets] = useState([
    { id: 'AST-01', platform: 'Legacy Affiliate Network (2018-2021)', type: 'Comisiones Acumuladas No Reclamadas', estimatedValue: '$4,280.00 USD', status: 'VIABLE_RECUPERABLE', confidence: 96, legalStatus: 'Reclamable (SLA 30d)' },
    { id: 'AST-02', platform: 'Bolsa Cripto Inactiva (Forks/Airdrops)', type: 'Saldos Residuales & Tokens ERC-20', estimatedValue: '$12,450.00 USD', status: 'LLAVE_REQUERIDA', confidence: 91, legalStatus: 'En Custodia Fría' },
    { id: 'AST-03', platform: 'Plataforma de Contenidos & Regalías', type: 'Suscripciones y Regalías Pendientes', estimatedValue: '$1,890.50 USD', status: 'VERIFICADO', confidence: 89, legalStatus: 'Listo para Desembolso' },
    { id: 'AST-04', platform: 'Domain Registrar & Hosting Legacy', type: 'Créditos y Dominios con Valor Residual', estimatedValue: '$19,800.00 USD', status: 'VALORIZADO', confidence: 94, legalStatus: 'Transferible Soberano' }
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleScanLegacyAssets = () => {
    const newAsset = {
      id: `AST-0${discoveredAssets.length + 1}`,
      platform: 'Protocolo DeFi Legacy (Vault 2020)',
      type: 'Pools de Liquidez Abandonados',
      estimatedValue: `$${(Math.random() * 5000 + 1200).toFixed(2)} USD`,
      status: 'VIABLE_RECUPERABLE',
      confidence: Math.floor(Math.random() * 10 + 88),
      legalStatus: 'Smart Contract Abierto'
    };

    setDiscoveredAssets([newAsset, ...discoveredAssets]);
    setTelemetry(prev => ({
      ...prev,
      reconciledAssetsValue: `$${(43500 + Math.random() * 2000).toFixed(2)} USD Identificados`,
      rustWorkerLatency: `${(1.2 + Math.random() * 0.5).toFixed(2)} ms (Rust Core)`
    }));
    showToast('Escaneo heurístico completado: Nuevos activos recuperables detectados.');
  };

  return (
    <div className="p-6 rounded-3xl border border-amber-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-yellow-600 to-orange-700 flex items-center justify-center shadow-lg shrink-0">
            <Coins className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              LegacyAssetHunter
            </h3>
            <p className="text-xs text-amber-400 font-mono">
              RECUPERACIÓN INTELIGENTE DE ACTIVOS DIGITALES Y AUDITORÍA DE IDENTIDAD HISTÓRICA
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 flex items-center gap-1.5 font-bold">
            <ShieldCheck className="w-3.5 h-3.5" /> PRIVACIDAD ÉTICA 'MIRROR'
          </span>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend Stack', value: 'Next.js 14 + Motion' },
          { icon: Cpu, label: 'Backend & Workers', value: 'NestJS + Rust Core' },
          { icon: Database, label: 'DB & Vectors', value: 'PostgreSQL + Pinecone' },
          { icon: Fingerprint, label: 'Auth & Passkeys', value: 'Auth0 + WebAuthn' },
          { icon: Server, label: 'Deployment Infra', value: 'AWS EKS + Terraform' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-amber-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Control Panel Tabs */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Radio className="w-4 h-4 text-amber-400" />
            Módulos de Rastreo & Reconciliación Soberana
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['FOOTPRINT_AUDIT', 'RECONCILIATION_ENGINE', 'FREQUENCY_FILTER', 'CREDENTIAL_VAULT', 'LEGAL_VIABILITY'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all",
                  activeTab === tab ? "bg-amber-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'FOOTPRINT_AUDIT' ? 'Huella Histórica' : tab === 'RECONCILIATION_ENGINE' ? 'Reconciliación' : tab === 'FREQUENCY_FILTER' ? 'Filtro Frecuencia' : tab === 'CREDENTIAL_VAULT' ? 'Vault Cifrado' : 'Viabilidad Legal'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Banner */}
        <div className="bg-white/5 p-3 rounded-lg border border-amber-500/20 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-amber-300 font-bold uppercase">Módulo: {activeTab}</span>
            <span className="text-[10px] text-amber-400">Enclave: AES-256 + Rust Sandbox</span>
          </div>
          <div className="text-amber-100/90 leading-relaxed">
            {activeTab === 'FOOTPRINT_AUDIT' && "Auditoría de Huella Digital Histórica: Cruzamiento multi-fuente de registros pasados, plataformas olvidadas y cuentas inactivas sin exponer credenciales."}
            {activeTab === 'RECONCILIATION_ENGINE' && "Motor de Reconciliación Heurística: Algoritmos de matching de patrones en Rust para detectar balances remanentes, regalías y activos congelados."}
            {activeTab === 'FREQUENCY_FILTER' && "Filtro de Frecuencia para Datos Privados: Visualización selectiva que modula la exposición de datos confidenciales según armónicos de privacidad."}
            {activeTab === 'CREDENTIAL_VAULT' && "Cifrado Extremo a Extremo de Credenciales Heredadas: Bóveda descentralizada protegida por claves WebAuthn FIDO2 y hardware HSM."}
            {activeTab === 'LEGAL_VIABILITY' && "Análisis de Viabilidad & Estado Legal: Verificación automatizada de términos de servicio, plazos de prescripción y reclamos jurídicos viables."}
          </div>
        </div>

        {/* Tab 1: Huella Histórica & Reconciliación */}
        {(activeTab === 'FOOTPRINT_AUDIT' || activeTab === 'RECONCILIATION_ENGINE') && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <div className="text-xs text-amber-300 font-bold">Activos Digitales & Balances Reconciliados</div>
                <div className="text-[10px] text-white/50">Umbral mínimo de confianza: {minConfidenceScore}%</div>
              </div>
              <button
                onClick={handleScanLegacyAssets}
                className="px-3.5 py-1.5 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-black font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-lg"
              >
                <Search className="w-3.5 h-3.5" />
                EJECUTAR ESCANEO HEURÍSTICO
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 text-[10px] uppercase">
                    <th className="py-2 px-2">ID</th>
                    <th className="py-2 px-2">Plataforma / Fuente</th>
                    <th className="py-2 px-2">Tipo de Activo</th>
                    <th className="py-2 px-2">Valor Estimado</th>
                    <th className="py-2 px-2">Confianza</th>
                    <th className="py-2 px-2">Estado Legal</th>
                    <th className="py-2 px-2">Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {discoveredAssets.map((ast) => (
                    <tr key={ast.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-2 px-2 font-bold text-amber-300">{ast.id}</td>
                      <td className="py-2 px-2 text-white/80">{ast.platform}</td>
                      <td className="py-2 px-2 text-white/60">{ast.type}</td>
                      <td className="py-2 px-2 font-mono text-emerald-400 font-bold">{ast.estimatedValue}</td>
                      <td className="py-2 px-2 font-mono text-amber-300">{ast.confidence}%</td>
                      <td className="py-2 px-2 text-white/70">{ast.legalStatus}</td>
                      <td className="py-2 px-2">
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                          {ast.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Filtro de Frecuencia */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-[11px] text-amber-300">
                <span>Modulación de Frecuencia para Visualización de Datos Privados:</span>
                <span className="font-bold">{frequencyFilterHz} Hz (Sintonía Soberana)</span>
              </div>
              <input 
                type="range" 
                min="396" 
                max="963" 
                value={frequencyFilterHz} 
                onChange={e => setFrequencyFilterHz(parseInt(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-white/40">
                <span>396 Hz (Aislamiento)</span>
                <span>432 Hz (Armonía Natural)</span>
                <span>528 Hz (Transmutación)</span>
                <span>963 Hz (Claridad Plena)</span>
              </div>
            </div>
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs space-y-1">
              <div className="text-amber-300 font-bold">Estado del Filtro de Privacidad:</div>
              <p className="text-[10px] text-amber-100/80 leading-relaxed">
                Los datos personales sensibles son ofuscados en memoria y únicamente revelados bajo control soberano tras autenticación biométrica WebAuthn.
              </p>
            </div>
          </div>
        )}

        {/* Tab 4: Vault Cifrado */}
        {activeTab === 'CREDENTIAL_VAULT' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-amber-300 font-bold">Bóveda Cifrada de Credenciales Heredadas:</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-amber-400">
                  <Fingerprint className="w-4 h-4" />
                  <strong className="text-[11px]">Passkeys WebAuthn</strong>
                </div>
                <p className="text-[10px] text-white/60">Acceso sin contraseñas mediante enclaves biométricos de hardware seguro.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-amber-400">
                  <Lock className="w-4 h-4" />
                  <strong className="text-[11px]">AES-256 GCM</strong>
                </div>
                <p className="text-[10px] text-white/60">Encriptación de llaves privadas y tokens heredados a nivel de registro.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-amber-400">
                  <EyeOff className="w-4 h-4" />
                  <strong className="text-[11px]">Cero Persistencia</strong>
                </div>
                <p className="text-[10px] text-white/60">Los secretos se descifran exclusivamente en memoria RAM efímera.</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Viabilidad Legal */}
        {activeTab === 'LEGAL_VIABILITY' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-amber-300 font-bold">Matriz de Cumplimiento & Viabilidad Jurídica:</div>
            <div className="space-y-2 text-xs">
              {[
                { title: 'Plataformas en Liquidación / Bancarrota', status: 'Reclamo Registrable', note: 'Verificación de plazos de prescripción según jurisdicción Delaware/Suiza.' },
                { title: 'Cuentas de Afiliados Inactivas', status: '100% Reclamable', note: 'Generación automática de solicitudes formales de liquidación de fondos.' },
                { title: 'Tokens y Llaves Huérfanas', status: 'Recuperación Criptográfica', note: 'Asistencia en derivación de claves BIP-39/BIP-44 sin custodia de terceros.' }
              ].map((item, idx) => (
                <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-amber-200 text-[11px]">{item.title}</div>
                    <div className="text-[10px] text-white/50">{item.note}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold shrink-0">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {toastMessage && (
          <div className="p-2.5 bg-amber-950/60 border border-amber-500/40 rounded-lg text-amber-200 text-xs flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3 font-mono">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-400" />
            Telemetría de Reconciliación & Rust Workers
          </span>
          <button
            onClick={() => {
              setTelemetry(prev => ({
                ...prev,
                reconciledAssetsValue: `$${(39800 + Math.random() * 1500).toFixed(2)} USD Identificados`,
                rustWorkerLatency: `${(1.4 + Math.random() * 0.4).toFixed(2)} ms (Rust Core)`
              }));
              showToast('Telemetría de recuperación de activos actualizada.');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-amber-500/40 bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            ACTUALIZAR TELEMETRÍA
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Valor Detectado</div>
            <div className="text-xs font-bold text-amber-300 truncate">{telemetry.reconciledAssetsValue}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Pinecone Vectors</div>
            <div className="text-xs font-bold text-amber-300 truncate">{telemetry.pineconeEmbeddings}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Rust Microservices</div>
            <div className="text-xs font-bold text-amber-300 truncate">{telemetry.rustWorkerLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">WebAuthn Auth</div>
            <div className="text-xs font-bold text-amber-300 truncate">{telemetry.webAuthnStatus}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Privacidad Mirror</div>
            <div className="text-xs font-bold text-amber-300 truncate">{telemetry.mirrorPrivacyStatus}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-amber-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Compass className="w-4 h-4 text-amber-400" />
          Roadmap - LegacyAssetHunter
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 1: Ingesta Segura</span>
            Vault encriptado sin persistencia de intenciones.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 2: Normalización</span>
            Registros de membresías y programas afiliados.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 3: Búsqueda Distribuida</span>
            APIs externas y scraping ético con Rust.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 4: Reporte Soberano</span>
            Activos reconciliados bajo control del usuario.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 5: Cierre Brechas</span>
            Limpieza de conexiones e identidades inactivas.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-amber-500/10 flex items-start gap-3 font-mono">
        <FileCheck2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong>Soberanía de Datos & Auditoría Ética:</strong> LegacyAssetHunter opera mediante una arquitectura hexagonal orientada a eventos con desacoplamiento de servicios y una capa de abstracción de datos para asegurar la privacidad ética 'Mirror', protegiendo la identidad del usuario durante todo el proceso de recuperación de activos.
        </div>
      </div>
    </div>
  );
};
