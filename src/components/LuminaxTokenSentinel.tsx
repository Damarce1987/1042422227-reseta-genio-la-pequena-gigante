import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Layers, 
  Cpu, 
  Database, 
  Lock, 
  Zap, 
  Activity, 
  Radio, 
  Sliders, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  RefreshCw, 
  EyeOff, 
  KeyRound, 
  BarChart3, 
  Share2, 
  Globe, 
  Scale, 
  ArrowRightLeft, 
  Calendar, 
  Coins, 
  AlertTriangle, 
  Fingerprint, 
  Server, 
  Terminal, 
  BellRing
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxTokenSentinel = () => {
  const [activeTab, setActiveTab] = useState<'UNLOCK_MONITOR' | 'FREQUENCY_FILTER' | 'MIRROR_PRIVACY' | 'QUESTDB_METRICS' | 'WEBAUTHN_PASSKEYS'>('UNLOCK_MONITOR');
  const [frequencyFilter, setFrequencyFilter] = useState<number>(95);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [liveWebSocketLogs, setLiveWebSocketLogs] = useState<string[]>([
    "WS-CONN [tokio-actor-01]: Conectado a nodo validador on-chain (latencia 1.4ms)",
    "QUESTDB-TS [series]: Ingesta de 48,000 eventos de desbloqueo históricos verificada",
    "MIRROR-ENG: Telemetría de comportamiento bloqueada en el cliente",
    "WEBAUTHN: Sesión criptográfica sin almacenamiento de credenciales activa"
  ]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleScanOnChain = () => {
    setIsScanning(true);
    showToast('Validando eventos de desbloqueo on-chain mediante Rust (Tokio) & QuestDB...');
    setTimeout(() => {
      setIsScanning(false);
      setLiveWebSocketLogs(prev => [
        `WS-EVENT [block #21984210]: Desbloqueo de 12.5M tokens verificado sin fuga de datos (${new Date().toLocaleTimeString()})`,
        ...prev.slice(0, 4)
      ]);
      showToast('✅ Validación completada: Datos de series temporales sincronizados sin retención de identidad.');
    }, 1200);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-emerald-950/30 via-black/85 to-black/95 border border-emerald-500/30 shadow-[0_20px_60px_rgba(16,185,129,0.18)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-emerald-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-500 to-green-700 flex items-center justify-center shadow-lg shrink-0">
            <ShieldCheck className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                TOKEN UNLOCK MONITORING
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                RUST + TOKIO REALTIME WEBSOCKETS
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Luminax Token Sentinel
            </h3>
            <p className="text-xs text-white/60">Monitorización ética y transparente de eventos de desbloqueo de activos digitales.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">BASE DE SERIES TEMPORALES</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-emerald-400 font-mono">QuestDB</span>
              <span className="text-xs font-semibold text-teal-400">HIGH-THROUGHPUT</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-emerald-500/20 text-emerald-300 border-emerald-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <Fingerprint className="w-4 h-4 text-emerald-400" />
            <span>WEBAUTHN PASSKEYS</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend App', value: 'Next.js 14 (RSC + Tailwind)' },
          { icon: Cpu, label: 'Backend Concurrency', value: 'Rust (Tokio High Perf)' },
          { icon: Database, label: 'Time-Series DB', value: 'QuestDB (Fast Ingestion)' },
          { icon: Lock, label: 'Auth & Passkeys', value: 'WebAuthn (Zero Password)' },
          { icon: Server, label: 'Deployment Infra', value: 'Kubernetes Descentralizado' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-emerald-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Control Console */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            Consola de Monitorización y Validación On-Chain
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['UNLOCK_MONITOR', 'FREQUENCY_FILTER', 'MIRROR_PRIVACY', 'QUESTDB_METRICS', 'WEBAUTHN_PASSKEYS'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-emerald-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'UNLOCK_MONITOR' ? 'Desbloqueos On-Chain' : tab === 'FREQUENCY_FILTER' ? 'Filtro Frecuencia' : tab === 'MIRROR_PRIVACY' ? 'Arquitectura Espejo' : tab === 'QUESTDB_METRICS' ? 'Series QuestDB' : 'WebAuthn Passkeys'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Unlock Monitor */}
        {activeTab === 'UNLOCK_MONITOR' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-emerald-300 font-bold">Eventos de Desbloqueo Validados en Tiempo Real</div>
                <div className="text-[10px] text-white/50">Ingesta continua mediante WebSockets Tokio con verificación criptográfica en cadena.</div>
              </div>
              <span className="text-[10px] text-teal-400 font-bold bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                WEBSOCKET FEED LIVE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { token: 'LUMX Core', amount: '12,500,000 LUMX', unlockDate: 'En 4 días (14:00 UTC)', impact: 'Circulante +2.1%', cliff: 'Cliff 12m superado' },
                { token: 'ORAX Oracles', amount: '3,200,000 ORAX', unlockDate: 'En 12 días (00:00 UTC)', impact: 'Circulante +0.8%', cliff: 'Vesting lineal diario' },
                { token: 'SYNX Compute', amount: '8,400,000 SYNX', unlockDate: 'En 19 días (08:30 UTC)', impact: 'Circulante +1.4%', cliff: 'Ecosistema de staking' }
              ].map((item, idx) => (
                <div key={idx} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white text-xs">{item.token}</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">{item.impact}</span>
                  </div>
                  <div className="text-base font-bold text-emerald-400 font-mono">{item.amount}</div>
                  <div className="text-[10px] text-white/60 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-teal-400" />
                    <span>{item.unlockDate}</span>
                  </div>
                  <div className="text-[9px] text-white/40 pt-1 border-t border-white/5">{item.cliff}</div>
                </div>
              ))}
            </div>

            {/* Live WebSockets Log Stream */}
            <div className="p-3 bg-black/60 rounded-xl border border-white/10 space-y-1.5 text-xs font-mono">
              <div className="text-[10px] text-white/50 flex items-center gap-1.5">
                <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
                Flujo de Eventos WebSocket Tokio (Rust Backend):
              </div>
              <div className="space-y-1">
                {liveWebSocketLogs.map((log, i) => (
                  <div key={i} className="text-[10px] text-emerald-300/80 flex items-center gap-2">
                    <span className="text-white/30 font-mono">&gt;</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Filtro de Frecuencia */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-3">
            <div className="text-xs text-emerald-300 font-bold">Filtro de Frecuencia Personalizable para Alertas de Mercado</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <p className="text-[11px] text-white/60 leading-relaxed">
                Permite al usuario graduar la sensibilidad de las alertas de desbloqueo y volatilidad, suprimiendo ruidos espurios y preservando la atención ejecutiva.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 bg-black/40 rounded-lg border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/50">Umbral de Relevancia</div>
                  <div className="text-base font-bold text-emerald-400 font-mono">{frequencyFilter}% de Filtrado</div>
                  <div className="text-[9px] text-white/40">Solo eventos con impacto de mercado &gt; 1% son notificados.</div>
                </div>
                <div className="p-3 bg-black/40 rounded-lg border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/50">Modo de Alerta</div>
                  <div className="text-base font-bold text-teal-400 font-mono">Cero Telemetría</div>
                  <div className="text-[9px] text-white/40">Las reglas de filtrado se ejecutan 100% en el cliente.</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Arquitectura de Espejo */}
        {activeTab === 'MIRROR_PRIVACY' && (
          <div className="space-y-3">
            <div className="text-xs text-emerald-300 font-bold">Arquitectura de Espejo para Privacidad Absoluta del Usuario</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-emerald-400" />
                  Visualización Agnóstica Sin Telemetría de Comportamiento
                </span>
                <span className="text-[10px] text-teal-400 font-mono font-bold">CLIENT-SIDE PRIVACY</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                El sistema no registra analíticas, rutas de clics ni huellas digitales del usuario. El cliente actúa como un espejo reflectivo que procesa la información de la blockchain sin emitir retroalimentación que pueda desanonimizarlo.
              </p>
            </div>
          </div>
        )}

        {/* Tab 4: QuestDB Metrics */}
        {activeTab === 'QUESTDB_METRICS' && (
          <div className="space-y-3">
            <div className="text-xs text-emerald-300 font-bold">QuestDB: Series Temporales de Activos & Alto Rendimiento</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Tasa de Ingesta SQL</div>
                <div className="text-base font-bold text-emerald-400 font-mono">1,200,000 ops/s</div>
                <div className="text-[9px] text-white/40">Throughput nativo en QuestDB</div>
              </div>
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Compresión de Series</div>
                <div className="text-base font-bold text-teal-400 font-mono">92.4% Ratio</div>
                <div className="text-[9px] text-white/40">Almacenamiento columnar optimizado</div>
              </div>
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Latencia de Consulta</div>
                <div className="text-base font-bold text-emerald-300 font-mono">0.68 ms</div>
                <div className="text-[9px] text-white/40">Consultas temporales instantáneas</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: WebAuthn Passkeys */}
        {activeTab === 'WEBAUTHN_PASSKEYS' && (
          <div className="space-y-3">
            <div className="text-xs text-emerald-300 font-bold">WebAuthn / Passkeys: Autenticación Criptográfica sin Contraseñas</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Fingerprint className="w-4 h-4 text-emerald-400" />
                  FIDO2 / WebAuthn Hardware Security
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">ZERO PASSWORD STORAGE</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                El acceso a la plataforma está protegido mediante claves públicas/privadas almacenadas exclusivamente en el Secure Enclave del dispositivo del usuario, impidiendo ataques de phishing o filtración de bases de datos.
              </p>
            </div>
          </div>
        )}

        {/* Scan Action Button */}
        <button
          onClick={handleScanOnChain}
          disabled={isScanning}
          className="w-full py-3 bg-gradient-to-r from-emerald-500 via-teal-500 to-green-600 hover:from-emerald-400 hover:to-teal-400 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
        >
          <Zap className={cn("w-4 h-4", isScanning && "animate-spin text-black")} />
          {isScanning ? "VALIDANDO DESBLOQUEOS EN NODO RUST & QUESTDB..." : "VALIDAR EVENTOS DE DESBLOQUEO ON-CHAIN (REALTIME)"}
        </button>

        {/* Frequency Slider */}
        <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-white/70">Filtro de Frecuencia de Alertas On-Chain:</span>
            <span className="text-emerald-300 font-bold">{frequencyFilter}% Supresión de Ruido</span>
          </div>
          <input 
            type="range"
            min="50"
            max="99"
            value={frequencyFilter}
            onChange={e => setFrequencyFilter(parseInt(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-white/40">
            <span>Flujo Completo de Micro-Alertas</span>
            <span>Máxima Focalización (Solo Grandes Desbloqueos)</span>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-emerald-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-400" />
          Roadmap - Luminax Token Sentinel
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">1. Validador On-Chain</span>
            Implementación de nodo para desbloqueos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">2. Motor Rust Tokio</span>
            Despliegue de filtrado de baja latencia.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">3. Frontend Privacidad</span>
            Configuración con enfoque de privacidad extrema.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">4. Bus de Eventos WS</span>
            Notificaciones en tiempo real vía WebSockets.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">5. Auditoría Ética</span>
            Eliminación total de logs innecesarios.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-emerald-950/90 border border-emerald-500/40 rounded-xl text-emerald-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
