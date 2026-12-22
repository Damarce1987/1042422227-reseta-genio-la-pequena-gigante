import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Activity, 
  Globe, 
  Database, 
  Cpu, 
  CheckCircle2, 
  RefreshCw, 
  Radio, 
  Layers, 
  Server,
  ArrowLeftRight,
  Send,
  FileText,
  AlertCircle,
  EyeOff,
  Sparkles,
  Upload,
  Coins,
  Check,
  ExternalLink,
  MessageSquare,
  Lock,
  Wallet
} from 'lucide-react';
import { cn } from '../lib/utils';

export const RaydiumSentinelV3 = () => {
  const [activeTab, setActiveTab] = useState<'DIAGNOSTIC' | 'TALLY_BUG_REPORT' | 'CLMM_POSITION_SIMULATOR' | 'RPC_HEALTH'>('TALLY_BUG_REPORT');
  
  // Tally Bug Report State
  const [walletAddress, setWalletAddress] = useState('7xKq...9P2m (SPL Anonimizada)');
  const [bugType, setBugType] = useState<'A' | 'B' | 'C'>('B');
  const [pageCategory, setPageCategory] = useState<'A' | 'B' | 'C' | 'D' | 'E' | 'F'>('C');
  const [interfaceVersion, setInterfaceVersion] = useState('V3.10.38');
  const [bugDescription, setBugDescription] = useState(
    "En mis posiciones en la página de cartera, noté que cambiar la base de precio de cotización a base afectaba a los rangos que se mostraban en mis posiciones. Al pulsar el botón de 'doble flecha' mi posición cambia de 'En rango' a 'Fuera de alcance'."
  );
  const [evidenceFileUploaded, setEvidenceFileUploaded] = useState(true);
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [submittedIpfsHash, setSubmittedIpfsHash] = useState<string | null>(null);

  // CLMM Position Toggle Simulator
  const [isBaseSwapped, setIsBaseSwapped] = useState(false);
  const [simulatedStatus, setSimulatedStatus] = useState<'EN_RANGO' | 'FUERA_DE_ALCANCE'>('EN_RANGO');

  const [sentinelTelemetry, setSentinelTelemetry] = useState({
    solanaCongestionLevel: 'Bajo (TPS: 3,420 | Slot: 284,912,040)',
    rpcLatency: '24ms (Nodos RPC Privados Helius/QuickNode)',
    dappBugDetection: 'V3.10.38 Discrepancia de Cotización Detectada',
    ipfsReportHash: 'ipfs://bafybeig...34a7 (CIFRADO)',
    siwsAuth: 'SIWS (Sign-in with Solana) Verificado'
  });

  const handleToggleQuoteBase = () => {
    const nextSwapped = !isBaseSwapped;
    setIsBaseSwapped(nextSwapped);
    // Simulating the bug described in Raydium V3 position base change
    if (nextSwapped) {
      setSimulatedStatus('FUERA_DE_ALCANCE');
    } else {
      setSimulatedStatus('EN_RANGO');
    }
  };

  const handleSubmitBugReport = () => {
    if (!bugDescription.trim()) return;
    const fakeIpfs = `ipfs://bafybeih${Math.random().toString(36).substring(2, 12)}...`;
    setSubmittedIpfsHash(fakeIpfs);
    setReportSubmitted(true);
    
    // Update telemetry
    setSentinelTelemetry(prev => ({
      ...prev,
      ipfsReportHash: fakeIpfs,
      dappBugDetection: 'Ticket enviado a Discord Webhook (#support)'
    }));

    setTimeout(() => {
      setReportSubmitted(false);
    }, 5000);
  };

  return (
    <div className="p-6 rounded-3xl border border-purple-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 via-indigo-600 to-cyan-500 flex items-center justify-center shadow-lg shrink-0">
            <ShieldAlert className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Raydium Sentinel V3
            </h3>
            <p className="text-xs text-purple-400 font-mono">
              SISTEMA DE MONITOREO, DIAGNÓSTICO Y REPORTE DE ERRORES DE ALTA FIDELIDAD PARA SOLANA DEFI
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-300 flex items-center gap-1.5 font-bold">
            <Activity className="w-3.5 h-3.5 text-purple-400" /> RAYDIUM V3.10.38
          </span>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend Stack', value: 'Next.js 14 + Zustand' },
          { icon: Cpu, label: 'Backend & Anchor', value: 'NestJS + WebSockets + Rust' },
          { icon: Database, label: 'Storage & IPFS', value: 'Postgres Prisma + IPFS Blobs' },
          { icon: Wallet, label: 'Auth & SIWS', value: 'Solana Wallet Adapter (SIWS)' },
          { icon: Server, label: 'Infraestructura', value: 'Vercel Serverless + Private RPC' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-purple-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2 font-mono">
            <Radio className="w-4 h-4 text-purple-400" />
            Módulo de Diagnóstico, Reporte de Bugs V3.10.38 & Simulador de Posición CLMM
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['TALLY_BUG_REPORT', 'CLMM_POSITION_SIMULATOR', 'DIAGNOSTIC', 'RPC_HEALTH'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  activeTab === tab ? "bg-purple-500 text-white font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'TALLY_BUG_REPORT' ? 'Formulario Reporte Bug' : tab === 'CLMM_POSITION_SIMULATOR' ? 'Simulador Base/Quote' : tab === 'DIAGNOSTIC' ? 'Diagnóstico dApp' : 'Salud RPC'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Banner */}
        <div className="bg-white/5 p-3 rounded-lg border border-purple-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-purple-300 font-bold uppercase">Módulo Seleccionado: {activeTab}</span>
            <span className="text-[10px] text-purple-400 font-mono">Versión Interfaz: {interfaceVersion}</span>
          </div>
          <div className="text-purple-100/90 leading-relaxed">
            {activeTab === 'TALLY_BUG_REPORT' && "Formulario oficial de reporte de errores para Raydium V3 con captura de firma SIWS, anonimización SPL y generación de manifest cifrado en IPFS."}
            {activeTab === 'CLMM_POSITION_SIMULATOR' && "Replicador de discrepancias en pools de liquidez concentrada (CLMM): Diagnóstico del cambio de rango 'En Rango' vs 'Fuera de Alcance' al invertir base/cotización."}
            {activeTab === 'DIAGNOSTIC' && "Motor heurístico de diferenciación en tiempo real: Separa problemas de congestión en la red Solana de fallos funcionales en los contratos de Raydium."}
            {activeTab === 'RPC_HEALTH' && "Inspección de nodos RPC privados con medición de latencia, slot sync y simulación de transacciones previa a emisión del ticket."}
          </div>
        </div>

        {/* Form Tab: Tally Bug Report V3.10.38 */}
        {activeTab === 'TALLY_BUG_REPORT' && (
          <div className="p-4 bg-black/40 rounded-xl border border-white/10 space-y-4 font-mono">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-bold text-purple-300 flex items-center gap-2">
                <FileText className="w-4 h-4 text-purple-400" />
                Formulario de Diagnóstico V3.10.38 - Raydium Sentinel
              </span>
              <span className="text-[10px] text-white/40">Soporte Discord #support</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-[11px] text-purple-300 block mb-1">
                  Dirección de cartera SPL (opcional - anonimizada):
                </label>
                <input
                  type="text"
                  value={walletAddress}
                  onChange={e => setWalletAddress(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-[11px] text-purple-300 block mb-1">
                  Versión de la interfaz (*):
                </label>
                <input
                  type="text"
                  value={interfaceVersion}
                  readOnly
                  className="w-full bg-white/10 border border-white/10 rounded-lg px-3 py-1.5 text-purple-300 font-bold"
                />
              </div>
            </div>

            {/* Tipo de Insecto / Bug */}
            <div className="space-y-1">
              <label className="text-[11px] text-purple-300 block">Tipo de problema (*):</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: 'A', label: 'A. Funcionalidad (Intercambio / Liquidez / Farm)' },
                  { id: 'B', label: 'B. Visualización de datos (Rangos / Precios / TAE)' },
                  { id: 'C', label: 'C. Problema visual / Interfaz (Botones / Layout)' },
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => setBugType(item.id as 'A' | 'B' | 'C')}
                    className={cn(
                      "p-2 rounded-lg border text-[10px] text-left transition-all",
                      bugType === item.id 
                        ? "bg-purple-500/20 border-purple-500 text-purple-200 font-bold" 
                        : "bg-white/5 border-white/5 text-white/60 hover:text-white"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Página */}
            <div className="space-y-1">
              <label className="text-[11px] text-purple-300 block">Página afectada (*):</label>
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-1.5">
                {[
                  { id: 'A', label: 'A. Intercambio' },
                  { id: 'B', label: 'B. Liquidez' },
                  { id: 'C', label: 'C. Cartera' },
                  { id: 'D', label: 'D. Staking' },
                  { id: 'E', label: 'E. Ajustes' },
                  { id: 'F', label: 'F. Otros' },
                ].map(page => (
                  <button
                    key={page.id}
                    onClick={() => setPageCategory(page.id as any)}
                    className={cn(
                      "p-1.5 rounded-lg border text-[10px] text-center transition-all",
                      pageCategory === page.id 
                        ? "bg-purple-500 text-white font-bold border-purple-400" 
                        : "bg-white/5 border-white/5 text-white/60 hover:text-white"
                    )}
                  >
                    {page.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Descripción */}
            <div>
              <label className="text-[11px] text-purple-300 block mb-1">
                Descripción profunda del error (*):
              </label>
              <textarea
                rows={3}
                value={bugDescription}
                onChange={e => setBugDescription(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Attached Screenshot Evidence */}
            <div className="p-3 bg-white/5 rounded-lg border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-purple-200">
                <Upload className="w-4 h-4 text-purple-400" />
                <span>Captura adjunta: <code className="text-cyan-300">Screenshot-2024-03-19-at-13.13.52.png</code> (3.2 MB)</span>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded font-bold">
                VERIFICADO IPFS
              </span>
            </div>

            {/* Submit Action */}
            <div className="flex justify-end gap-2 pt-1">
              <button
                onClick={handleSubmitBugReport}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-all shadow-lg"
              >
                <Send className="w-3.5 h-3.5" />
                ENVIAR REPORTE CIFRADO (#SUPPORT)
              </button>
            </div>

            {reportSubmitted && (
              <div className="p-3 bg-emerald-950/40 border border-emerald-500/40 rounded-xl text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  Ticket de diagnóstico registrado con éxito. IPFS Blob: <code className="text-white">{submittedIpfsHash}</code>. Transmitido a Discord #support.
                </span>
              </div>
            )}
          </div>
        )}

        {/* Tab: CLMM Position Toggle Simulator */}
        {activeTab === 'CLMM_POSITION_SIMULATOR' && (
          <div className="p-4 bg-black/40 rounded-xl border border-white/10 space-y-4 font-mono">
            <div className="text-xs font-bold text-purple-300 flex items-center justify-between">
              <span>Simulador de Posición de Liquidez Concentrada (Raydium V3 CLMM)</span>
              <span className="text-[10px] text-white/40">Pool: RAY / SOL</span>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-purple-500/20 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs text-white/60">Moneda Base Seleccionada:</div>
                <div className="text-base font-bold text-white flex items-center gap-2">
                  <span>{isBaseSwapped ? "SOL por RAY" : "RAY por SOL"}</span>
                  <span className="text-xs text-purple-400">({isBaseSwapped ? "Base: SOL" : "Base: RAY"})</span>
                </div>
              </div>

              {/* Double Arrow Button */}
              <button
                onClick={handleToggleQuoteBase}
                className="p-3 bg-purple-500/20 hover:bg-purple-500/40 border border-purple-500/50 rounded-2xl text-purple-300 transition-all flex items-center gap-2 shadow-lg"
              >
                <ArrowLeftRight className="w-5 h-5 text-purple-300" />
                <span className="text-xs font-bold">Invertir Base (Doble Flecha)</span>
              </button>

              <div className="space-y-1 text-right">
                <div className="text-xs text-white/60">Estado Calculado de Posición:</div>
                <div className={cn(
                  "text-sm font-bold px-3 py-1 rounded-lg border inline-block uppercase",
                  simulatedStatus === 'EN_RANGO' 
                    ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300" 
                    : "bg-rose-500/20 border-rose-500/50 text-rose-300 animate-pulse"
                )}>
                  {simulatedStatus === 'EN_RANGO' ? '● En Rango' : '▲ Fuera de Alcance (Invertido)'}
                </div>
              </div>
            </div>

            <div className="p-3 bg-purple-950/30 rounded-xl border border-purple-500/20 text-xs text-purple-200/90 leading-relaxed">
              <strong>Diagnóstico Heurístico Sentinel:</strong> Detectada inconsistencia en la conversión de los ticks de precio de corte min/max al conmutar la relación Base/Quote en la interfaz V3.10.38. La posición no ha perdido liquidez en la cadena de bloques, sino que su cálculo matemático de rango en el cliente React presenta desalineación visual.
            </div>
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2 font-mono">
            <Activity className="w-4 h-4 text-purple-400" />
            Telemetría de Red Solana, RPC & Contratos V3
          </span>
          <button
            onClick={() => {
              setSentinelTelemetry(prev => ({
                ...prev,
                solanaCongestionLevel: `Normal (TPS: ${(3200 + Math.random() * 600).toFixed(0)} | Slot: ${284912040 + Math.floor(Math.random() * 500)})`,
                rpcLatency: `${(18 + Math.random() * 12).toFixed(0)}ms (Nodos Privados OK)`
              }));
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-purple-500/40 bg-purple-500/20 text-purple-300 hover:bg-purple-500/30 transition-all font-mono"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            RESCANEAR RED SOLANA
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Congestión Solana</div>
            <div className="text-xs font-bold text-purple-300 truncate">{sentinelTelemetry.solanaCongestionLevel}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Latencia RPC Privado</div>
            <div className="text-xs font-bold text-purple-300 truncate">{sentinelTelemetry.rpcLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Diagnóstico dApp</div>
            <div className="text-xs font-bold text-purple-300 truncate">{sentinelTelemetry.dappBugDetection}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Manifest IPFS Blob</div>
            <div className="text-xs font-bold text-purple-300 truncate">{sentinelTelemetry.ipfsReportHash}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Autenticación Auth</div>
            <div className="text-xs font-bold text-purple-300 truncate">{sentinelTelemetry.siwsAuth}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-purple-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2 font-mono">
          <Sparkles className="w-4 h-4 text-purple-400" />
          Roadmap - Raydium Sentinel V3
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70 font-mono">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-purple-400 font-bold block mb-1">Paso 1: SDK Captura</span>
            Monitoreo de cambios en rangos de precios en Raydium.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-purple-400 font-bold block mb-1">Paso 2: Ingesta Tally</span>
            Validación de esquemas de reportes y almacenamiento IPFS.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-purple-400 font-bold block mb-1">Paso 3: Motor Comparación</span>
            Identificación de desalineaciones en base/cotización.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-purple-400 font-bold block mb-1">Paso 4: Discord Webhooks</span>
            Ticketing automatizado para el canal #support con contexto.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-purple-400 font-bold block mb-1">Paso 5: Privacidad del Yo</span>
            Auditoría de datos sin persistencia de claves ni rastros.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-purple-500/10 flex items-start gap-3">
        <Lock className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
        <div>
          <strong>Aislamiento de Diagnóstico & Privacidad del Yo:</strong> Los datos del reporte de fallas se anonimizan mediante firmas SIWS sin exponer claves privadas ni saldos de la cartera SPL del usuario.
        </div>
      </div>
    </div>
  );
};
