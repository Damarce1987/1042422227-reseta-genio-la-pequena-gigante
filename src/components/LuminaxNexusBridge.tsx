import React, { useState } from 'react';
import { 
  CreditCard, 
  QrCode, 
  Layers, 
  Cpu, 
  Database, 
  ShieldCheck, 
  Zap, 
  Activity, 
  Radio, 
  Sliders, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  RefreshCw, 
  Lock, 
  KeyRound, 
  BarChart3, 
  Share2, 
  Globe, 
  Scale, 
  ArrowRightLeft, 
  Smartphone, 
  Store, 
  Code2, 
  Fingerprint, 
  EyeOff
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxNexusBridge = () => {
  const [activeTab, setActiveTab] = useState<'VISA_GATEWAY' | 'DYNAMIC_QR' | 'BRIDGE_ALGO' | 'POS_API' | 'MIRRORING_PRIVACY'>('VISA_GATEWAY');
  const [frequencyFilter, setFrequencyFilter] = useState<number>(95);
  const [posAmount, setPosAmount] = useState<string>('120.00');
  const [posFiatCurrency, setPosFiatCurrency] = useState<'USD' | 'EUR' | 'COP' | 'MXN'>('USD');
  const [selectedCrypto, setSelectedCrypto] = useState<'USDC' | 'SOL' | 'BTC' | 'ETH'>('USDC');
  const [isProcessingTx, setIsProcessingTx] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleSimulateCardOrQR = () => {
    setIsProcessingTx(true);
    showToast('Procesando transacción a través del orquestador Luminax Nexus (NestJS + Redis)...');
    setTimeout(() => {
      setIsProcessingTx(false);
      showToast(`✅ Conversión exitosa: ${posAmount} ${posFiatCurrency} liquidado instantáneamente en ${selectedCrypto} (0.19 ms, MPC Secure).`);
    }, 1200);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-blue-950/25 via-black/85 to-black/95 border border-blue-500/30 shadow-[0_20px_60px_rgba(59,130,246,0.2)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-blue-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 via-indigo-500 to-blue-700 flex items-center justify-center shadow-lg shrink-0">
            <CreditCard className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-300 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/30">
                PASARELA FIAT-CRYPTO & TERMINAL POS MÓVIL
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                VISA/MC + NESTJS MICROSERVICES
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Luminax Nexus Bridge
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">REDIS IN-MEMORY CACHE</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-blue-400 font-mono">0.19 ms</span>
              <span className="text-xs font-semibold text-emerald-400">LIQUIDACIÓN INSTANT</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-blue-500/20 text-blue-300 border-blue-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <Fingerprint className="w-4 h-4 text-blue-400" />
            <span>OAUTH 2.0 + BIOMETRÍA MPC</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Smartphone, label: 'Frontend Móvil', value: 'React Native + Expo' },
          { icon: Cpu, label: 'Backend Microservices', value: 'Node.js + NestJS (Event-Driven)' },
          { icon: Database, label: 'Storage & Cache', value: 'PostgreSQL + Redis Cluster' },
          { icon: Lock, label: 'Auth & Key Custody', value: 'OAuth 2.0 + Biometría (MPC)' },
          { icon: Radio, label: 'Deployment Infra', value: 'Kubernetes AWS Multi-Region' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-blue-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Control Console */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Store className="w-4 h-4 text-blue-400" />
            Centro de Operaciones Nexus Bridge
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['VISA_GATEWAY', 'DYNAMIC_QR', 'BRIDGE_ALGO', 'POS_API', 'MIRRORING_PRIVACY'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-blue-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'VISA_GATEWAY' ? 'Pasarelas VISA/MC' : tab === 'DYNAMIC_QR' ? 'QR Dinámico POS' : tab === 'BRIDGE_ALGO' ? 'Algoritmo Bridge' : tab === 'POS_API' ? 'API Pública POS' : 'Mirroring Ético'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Pasarelas VISA/MC */}
        {activeTab === 'VISA_GATEWAY' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-blue-300 font-bold">Integración Nativa con Pasarelas VISA & Mastercard</div>
                <div className="text-[10px] text-white/50">APIs de cumplimiento regulatorio y liquidación directa en criptoactivos.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                PCI-DSS LEVEL 1 COMPLIANT
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] text-white/50 block mb-1">Monto en Punto de Venta:</label>
                <input 
                  type="text"
                  value={posAmount}
                  onChange={e => setPosAmount(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:border-blue-400 outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] text-white/50 block mb-1">Moneda Fiat:</label>
                <select
                  value={posFiatCurrency}
                  onChange={e => setPosFiatCurrency(e.target.value as any)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:border-blue-400 outline-none"
                >
                  <option value="USD">USD (Dólares)</option>
                  <option value="EUR">EUR (Euros)</option>
                  <option value="COP">COP (Pesos Colombianos)</option>
                  <option value="MXN">MXN (Pesos Mexicanos)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-white/50 block mb-1">Liquidación Cripto:</label>
                <select
                  value={selectedCrypto}
                  onChange={e => setSelectedCrypto(e.target.value as any)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:border-blue-400 outline-none"
                >
                  <option value="USDC">USDC (Solana / Polygon)</option>
                  <option value="SOL">SOL (Solana Native)</option>
                  <option value="BTC">BTC (Lightning / On-Chain)</option>
                  <option value="ETH">ETH (Arbitrum / L2)</option>
                </select>
              </div>
            </div>

            <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <div className="text-white font-bold flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-blue-400" />
                  Ruta de Liquidación: Tarjeta VISA/MC → NestJS Orquestador → MPC Escrow → Liquidación {selectedCrypto}
                </div>
                <div className="text-[10px] text-white/50">Cifrado de extremo a extremo con oráculos de alta fidelidad y 0 almacenamiento de PAN.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-500/10 px-2.5 py-1 rounded">Fee de Red: 0.15%</span>
            </div>

            <button
              onClick={handleSimulateCardOrQR}
              disabled={isProcessingTx}
              className="w-full py-3 bg-gradient-to-r from-blue-500 via-indigo-600 to-blue-700 hover:from-blue-400 hover:to-indigo-500 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
            >
              <Zap className={cn("w-4 h-4", isProcessingTx && "animate-spin text-black")} />
              {isProcessingTx ? "ORQUESTANDO CONVERSIÓN EN NESTJS + REDIS..." : "SIMULAR PAGO VISA/MC CON LIQUIDACIÓN CRIPTO EN TIEMPO REAL"}
            </button>
          </div>
        )}

        {/* Tab 2: QR Dinámico POS */}
        {activeTab === 'DYNAMIC_QR' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-blue-300 font-bold">Generación de Códigos QR Dinámicos para Puntos de Venta (POS)</div>
                <div className="text-[10px] text-white/50">Permite a los comercios cobrar en fiat y recibir criptoactivos en segundos.</div>
              </div>
              <span className="text-[10px] text-blue-400 font-bold bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                DYNAMIC QR V3
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 flex items-center gap-4">
                <div className="w-20 h-20 bg-white/10 rounded-xl flex items-center justify-center border border-white/10 shrink-0">
                  <QrCode className="w-12 h-12 text-blue-400" />
                </div>
                <div className="space-y-1">
                  <div className="font-bold text-white">QR Token: 0x8A...3F19</div>
                  <div className="text-[10px] text-emerald-400 font-bold">Monto: {posAmount} {posFiatCurrency} ({selectedCrypto})</div>
                  <div className="text-[9px] text-white/50">Expira en: 04:59 min | Dynamic Rate Lock</div>
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                <div className="font-bold text-white flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-blue-400" />
                  App Móvil React Native / Expo
                </div>
                <p className="text-[10px] text-white/60 leading-relaxed">
                  Los dependientes y cajeros de almacenes pueden generar cobros instantáneos desde cualquier smartphone o tableta sin hardware costoso adicional.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Algoritmo Bridge */}
        {activeTab === 'BRIDGE_ALGO' && (
          <div className="space-y-3">
            <div className="text-xs text-blue-300 font-bold">Algoritmo Luminax Bridge para Conversión Fiat-Crypto On-Chain</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {[
                { title: 'Enrutamiento de Liquidez', value: 'AMM Multi-Pool', status: 'Bajo Deslizamiento (<0.01%)', color: 'text-blue-400' },
                { title: 'Oráculos de Alta Fidelidad', value: 'Sub-second Feed', status: 'Pyth + Chainlink Sync', color: 'text-emerald-400' },
                { title: 'Escrow Descentralizado', value: 'MPC Enclave TEE', status: 'Claves Fragmentadas', color: 'text-indigo-400' }
              ].map((item, idx) => (
                <div key={idx} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/50">{item.title}</div>
                  <div className={cn("text-base font-bold font-mono", item.color)}>{item.value}</div>
                  <div className="text-[9px] text-white/40">{item.status}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: API Pública POS */}
        {activeTab === 'POS_API' && (
          <div className="space-y-3">
            <div className="text-xs text-blue-300 font-bold">API Pública para Integración Directa en Puntos de Venta (POS)</div>
            <div className="p-4 bg-black/60 rounded-xl border border-white/10 font-mono text-[11px] text-blue-300/90 space-y-2 overflow-x-auto">
              <div className="text-white/40">// Endpoint POST /api/v1/bridge/charge</div>
              <div><span className="text-emerald-400">POST</span> https://api.luminaxnexus.io/v1/bridge/charge</div>
              <div className="text-white/60 pl-2">
                {`{
  "pos_terminal_id": "POS_BOGOTA_042",
  "amount_fiat": 120.00,
  "currency_fiat": "USD",
  "settlement_asset": "USDC",
  "qr_mode": "DYNAMIC_ON_DEMAND",
  "mpc_signature": "0x98f4a12..."
}`}
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Mirroring Ético */}
        {activeTab === 'MIRRORING_PRIVACY' && (
          <div className="space-y-3">
            <div className="text-xs text-blue-300 font-bold">Arquitectura 'Mirroring' para Privacidad Ética del Usuario</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-blue-400" />
                  Aislamiento Sensible y Cero Huella Persistente de Identidad
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">MIRRORING ACTIVE</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                El sistema aísla los datos sensibles mediante cifrado de extremo a extremo y enrutamiento en memoria efímera. Los oráculos y el libro mayor procesan únicamente los hashes criptográficos de la transacción sin asociar el historial personal de consumo.
              </p>
            </div>
          </div>
        )}

        {/* Frequency Filter Slider */}
        <div className="p-3.5 bg-white/5 rounded-xl border border-white/10 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-white/70">Filtro de Frecuencia de Telemetría POS:</span>
            <span className="text-blue-300 font-bold">{frequencyFilter}% Aislamiento</span>
          </div>
          <input 
            type="range"
            min="50"
            max="99"
            value={frequencyFilter}
            onChange={e => setFrequencyFilter(parseInt(e.target.value))}
            className="w-full accent-blue-400 cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-white/40">
            <span>Telemetría Transaccional Abierta</span>
            <span>Modo Espejo Privacidad del Yo (Zero-Log MPC)</span>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-blue-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-blue-400" />
          Roadmap - Luminax Nexus Bridge
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">1. Legal KYC/AML</span>
            Infraestructura para cadenas de almacenes.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">2. Protocolo Bridge</span>
            Conversión on-chain de activos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">3. Módulo QR POS</span>
            Soporte dinámico para wallets cripto.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">4. API Pública POS</span>
            Integración directa en puntos de venta.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">5. Auditoría Bancaria</span>
            Pruebas de carga y estándares internacionales.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-blue-950/90 border border-blue-500/40 rounded-xl text-blue-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
