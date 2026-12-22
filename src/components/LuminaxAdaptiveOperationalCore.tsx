import React, { useState } from 'react';
import { 
  Activity, 
  ShieldCheck, 
  CreditCard, 
  Cpu, 
  Database, 
  Layers, 
  Lock, 
  Server, 
  Sliders, 
  RefreshCw, 
  CheckCircle2, 
  Zap, 
  Radio, 
  SlidersHorizontal, 
  ArrowRightLeft, 
  Globe, 
  Workflow, 
  Clock, 
  Fingerprint,
  PieChart
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxAdaptiveOperationalCore = () => {
  const [activeTab, setActiveTab] = useState<'OPERATIONAL_PANEL' | 'PAYMENT_GATEWAY' | 'TELEMETRY_24_7' | 'BLUE_GREEN_DEPLOY'>('OPERATIONAL_PANEL');
  const [frequencyNoiseFilter, setFrequencyNoiseFilter] = useState<number>(88);
  const [blueGreenStatus, setBlueGreenStatus] = useState<'GREEN_ACTIVE' | 'BLUE_STANDBY' | 'SWAPPING'>('GREEN_ACTIVE');
  const [paymentAmount, setPaymentAmount] = useState<string>('12500.00');
  const [paymentCurrency, setPaymentCurrency] = useState<'USD' | 'EUR' | 'SOL' | 'USDC'>('USDC');
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleProcessPayment = () => {
    setIsProcessingPayment(true);
    showToast(`Iniciando liquidación segura de ${paymentAmount} ${paymentCurrency} con cifrado AES-256...`);
    setTimeout(() => {
      setIsProcessingPayment(false);
      showToast(`✅ Pago de ${paymentAmount} ${paymentCurrency} liquidado con éxito. MFA Adaptativo verificado.`);
    }, 1000);
  };

  const handleSwapBlueGreen = () => {
    setBlueGreenStatus('SWAPPING');
    showToast('Iniciando conmutación de tráfico Blue-Green (Zero-Downtime Deployment)...');
    setTimeout(() => {
      setBlueGreenStatus(prev => prev === 'SWAPPING' ? 'BLUE_STANDBY' : 'GREEN_ACTIVE');
      showToast('✅ Despliegue Blue-Green completado. Tráfico al 100% en clúster v2.4.0 sin interrupciones.');
    }, 1500);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-emerald-950/25 via-black/80 to-black/95 border border-emerald-500/30 shadow-[0_20px_60px_rgba(16,185,129,0.2)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-emerald-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-700 flex items-center justify-center shadow-lg shrink-0">
            <Activity className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                RESILIENCIA OPERATIVA 24/7 & PAGOS SOBERANOS
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                MERCADOS EN VIVO 24/7
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Luminax Adaptive Operational Core
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">ESTADO CLOUDFRONT EDGE</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-emerald-400 font-mono">100% Uptime</span>
              <span className="text-xs font-semibold text-cyan-400">BLUE-GREEN</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-emerald-500/20 text-emerald-300 border-emerald-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <Fingerprint className="w-4 h-4 text-emerald-400" />
            <span>MFA BIOMÉTRICO ADAPTATIVO</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend RSC', value: 'Next.js 14 + Tailwind' },
          { icon: Cpu, label: 'Backend Modular', value: 'NestJS Microservices' },
          { icon: Database, label: 'Database Cifrada', value: 'Postgres (AES-256)' },
          { icon: Lock, label: 'Auth & Biometría', value: 'Auth0 MFA Adaptativo' },
          { icon: Server, label: 'Deployment Infra', value: 'AWS AutoScale + CloudFront' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-emerald-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Control Panel Tabs */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-400" />
            Centro de Operaciones Adaptativo
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['OPERATIONAL_PANEL', 'PAYMENT_GATEWAY', 'TELEMETRY_24_7', 'BLUE_GREEN_DEPLOY'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer",
                  activeTab === tab ? "bg-emerald-500 text-black font-bold shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'OPERATIONAL_PANEL' ? 'Panel Operativo' : tab === 'PAYMENT_GATEWAY' ? 'Pasarela de Pagos' : tab === 'TELEMETRY_24_7' ? 'Telemetría 24/7' : 'Despliegue Blue-Green'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Panel Operativo */}
        {activeTab === 'OPERATIONAL_PANEL' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
              <div className="text-xs font-bold text-white flex items-center justify-between">
                <span>Resiliencia de Nodos</span>
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold text-emerald-400 font-mono">99.999%</div>
              <p className="text-[10px] text-white/50">Cero tiempo de inactividad con balanceo multi-zona.</p>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
              <div className="text-xs font-bold text-white flex items-center justify-between">
                <span>Colas de Mensajes</span>
                <Workflow className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-2xl font-bold text-cyan-300 font-mono">0.18 ms</div>
              <p className="text-[10px] text-white/50">Desacoplamiento total entre nodos operativos.</p>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
              <div className="text-xs font-bold text-white flex items-center justify-between">
                <span>Filtro de Frecuencia</span>
                <Sliders className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-bold text-amber-400 font-mono">{frequencyNoiseFilter}% Blindado</div>
              <p className="text-[10px] text-white/50">Control soberano de datos sin persistencia.</p>
            </div>
          </div>
        )}

        {/* Tab 2: Pasarela de Pagos */}
        {activeTab === 'PAYMENT_GATEWAY' && (
          <div className="p-4 bg-black/30 rounded-xl border border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-emerald-300 font-bold">Liquidación de Pagos Soberanos Seguros</div>
                <div className="text-[10px] text-white/50">Cifrado de extremo a extremo AES-256 y cumplimiento ISO-20022.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                100% REGULADO
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] text-white/50 block mb-1">Monto a Liquidar:</label>
                <input 
                  type="text"
                  value={paymentAmount}
                  onChange={e => setPaymentAmount(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:border-emerald-400 outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] text-white/50 block mb-1">Moneda / Activo:</label>
                <select
                  value={paymentCurrency}
                  onChange={e => setPaymentCurrency(e.target.value as any)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:border-emerald-400 outline-none"
                >
                  <option value="USDC">USDC (Dólar Digital Soberano)</option>
                  <option value="SOL">SOL (Solana Native)</option>
                  <option value="USD">USD (Transferencia Interbancaria)</option>
                  <option value="EUR">EUR (SEPA Instant)</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  onClick={handleProcessPayment}
                  disabled={isProcessingPayment}
                  className="w-full py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-all shadow cursor-pointer disabled:opacity-50"
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  {isProcessingPayment ? "LIQUIDANDO..." : "PROCESAR PAGO SEGURO"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Telemetría 24/7 */}
        {activeTab === 'TELEMETRY_24_7' && (
          <div className="p-4 bg-black/30 rounded-xl border border-white/5 space-y-3">
            <div className="text-xs text-emerald-300 font-bold">Monitoreo Continuo de Activos Globales (24/7):</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 text-xs">
              {[
                { name: 'Core NestJS Pods', status: '12/12 Operativos', latency: '0.24 ms' },
                { name: 'PostgreSQL Relacional', status: 'AES-256 Sincronizado', latency: '0.38 ms' },
                { name: 'CloudFront Ingress Edge', status: 'Global (52 PoPs)', latency: '1.2 ms' },
                { name: 'Auth0 MFA Gateway', status: 'Biometría Activa', latency: '2.1 ms' }
              ].map((item, idx) => (
                <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">{item.name}</div>
                  <div className="text-xs font-bold text-emerald-400">{item.status}</div>
                  <div className="text-[10px] text-cyan-300 font-mono">{item.latency} latencia</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Despliegue Blue-Green */}
        {activeTab === 'BLUE_GREEN_DEPLOY' && (
          <div className="p-4 bg-black/30 rounded-xl border border-white/5 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs text-emerald-300 font-bold">Arquitectura de Despliegue Blue-Green (Zero Downtime)</div>
                <div className="text-[10px] text-white/50">Permite actualizaciones de código y auditorías sin suspender las operaciones 24/7.</div>
              </div>
              <button
                onClick={handleSwapBlueGreen}
                disabled={blueGreenStatus === 'SWAPPING'}
                className="px-3.5 py-1.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-bold text-xs rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow disabled:opacity-50"
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
                {blueGreenStatus === 'SWAPPING' ? 'CONMUTANDO...' : 'EJECUTAR CONMUTACIÓN BLUE-GREEN'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/30 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-300">Entorno Green (Producción Activa)</span>
                  <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">100% TRÁFICO</span>
                </div>
                <div className="text-[10px] text-white/50 mt-1">Versión v2.4.0 · Telemetría 24/7 en vivo</div>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white/80">Entorno Blue (Standby / Warm)</span>
                  <span className="text-[9px] px-2 py-0.5 rounded bg-white/10 text-white/60 font-bold">0% TRÁFICO</span>
                </div>
                <div className="text-[10px] text-white/50 mt-1">Versión v2.4.1 (Ready for Swap)</div>
              </div>
            </div>
          </div>
        )}

        {/* Frequency Filter Slider */}
        <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-white/70">Filtro de Frecuencia para Control Soberano:</span>
            <span className="text-emerald-300 font-bold">{frequencyNoiseFilter}% Filtrado</span>
          </div>
          <input 
            type="range"
            min="50"
            max="99"
            value={frequencyNoiseFilter}
            onChange={e => setFrequencyNoiseFilter(parseInt(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-white/40">
            <span>Flujo Operativo en Tiempo Real</span>
            <span>Aislamiento Total Privacidad Mirror</span>
          </div>
        </div>

        {toastMsg && (
          <div className="p-2.5 bg-emerald-950/60 border border-emerald-500/40 rounded-lg text-emerald-200 text-xs flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-emerald-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-400" />
          Roadmap - Luminax Adaptive Operational Core
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 1: Auditoría</span>
            Maduración técnica de código y activos actuales.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 2: Seguridad 100%</span>
            Protocolos normativos y autenticación biométrica.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 3: Refactorización</span>
            Flujo de usuario simplificado y limpio.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 4: Monitoreo 24/7</span>
            Despliegue de telemetría de baja latencia.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 5: Blue-Green</span>
            Lanzamiento sin interrupciones operativas.
          </div>
        </div>
      </div>
    </div>
  );
};
