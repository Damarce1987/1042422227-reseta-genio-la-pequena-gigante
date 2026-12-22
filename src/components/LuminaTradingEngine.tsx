import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Cpu, 
  Database, 
  ShieldCheck, 
  Zap, 
  Activity, 
  Layers, 
  Lock, 
  Radio, 
  Server, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight, 
  RefreshCw, 
  Sliders, 
  Compass, 
  BarChart2, 
  Share2, 
  Play, 
  Pause,
  SlidersHorizontal
} from 'lucide-react';
import { cn } from '../lib/utils';

export interface OrderBookItem {
  id: string;
  side: 'BUY' | 'SELL';
  price: number;
  amount: number;
  total: number;
  latencyMs: number;
  status: 'FILLED' | 'MATCHED' | 'ROUTING';
  timestamp: string;
}

export const LuminaTradingEngine = () => {
  const [activeTab, setActiveTab] = useState<'ORDER_ROUTER' | 'EVENT_BUS' | 'AUDIT_COMPLIANCE' | 'SYSTEM_TELEMETRY'>('ORDER_ROUTER');
  const [selectedPair, setSelectedPair] = useState<'SOL/USD' | 'BTC/USD' | 'ETH/USD' | 'LUMINA/USDC'>('SOL/USD');
  const [orderType, setOrderType] = useState<'LIMIT' | 'MARKET' | 'IOC'>('MARKET');
  const [orderAmount, setOrderAmount] = useState<string>('25.5');
  const [orderPrice, setOrderPrice] = useState<string>('178.45');
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  const [eventMeshLatency, setEventMeshLatency] = useState<number>(0.38);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Live Simulated Orders
  const [orders, setOrders] = useState<OrderBookItem[]>([
    { id: 'ORD-8921', side: 'BUY', price: 178.45, amount: 15.0, total: 2676.75, latencyMs: 0.35, status: 'FILLED', timestamp: '15:07:08.120' },
    { id: 'ORD-8920', side: 'SELL', price: 178.50, amount: 42.8, total: 7639.80, latencyMs: 0.41, status: 'MATCHED', timestamp: '15:07:07.890' },
    { id: 'ORD-8919', side: 'BUY', price: 178.40, amount: 8.5, total: 1516.40, latencyMs: 0.28, status: 'FILLED', timestamp: '15:07:06.540' },
    { id: 'ORD-8918', side: 'SELL', price: 178.55, amount: 120.0, total: 21426.00, latencyMs: 0.39, status: 'FILLED', timestamp: '15:07:05.210' }
  ]);

  // Live WebSocket Tick Simulation
  useEffect(() => {
    if (!isStreaming) return;
    const interval = setInterval(() => {
      setEventMeshLatency(+(0.28 + Math.random() * 0.22).toFixed(2));
      const sides: ('BUY' | 'SELL')[] = ['BUY', 'SELL'];
      const randomSide = sides[Math.floor(Math.random() * sides.length)];
      const basePrice = selectedPair === 'SOL/USD' ? 178.45 : selectedPair === 'BTC/USD' ? 68420.0 : selectedPair === 'ETH/USD' ? 3620.0 : 12.85;
      const delta = (Math.random() - 0.48) * (basePrice * 0.002);
      const newPrice = +(basePrice + delta).toFixed(2);
      const amount = +(Math.random() * 30 + 5).toFixed(1);
      const newOrder: OrderBookItem = {
        id: `ORD-${Math.floor(8925 + Math.random() * 500)}`,
        side: randomSide,
        price: newPrice,
        amount,
        total: +(newPrice * amount).toFixed(2),
        latencyMs: +(0.25 + Math.random() * 0.2).toFixed(2),
        status: 'FILLED',
        timestamp: new Date().toISOString().split('T')[1].slice(0, 12)
      };
      setOrders(prev => [newOrder, ...prev.slice(0, 7)]);
    }, 3000);
    return () => clearInterval(interval);
  }, [isStreaming, selectedPair]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleExecuteOrder = (side: 'BUY' | 'SELL') => {
    setIsExecuting(true);
    showToast(`Enrutando orden ${side} ${selectedPair} a través del Message Broker NestJS...`);
    setTimeout(() => {
      setIsExecuting(false);
      const p = parseFloat(orderPrice) || 178.45;
      const a = parseFloat(orderAmount) || 10;
      const created: OrderBookItem = {
        id: `ORD-${Math.floor(9000 + Math.random() * 1000)}`,
        side,
        price: p,
        amount: a,
        total: +(p * a).toFixed(2),
        latencyMs: +(0.22 + Math.random() * 0.15).toFixed(2),
        status: 'FILLED',
        timestamp: new Date().toISOString().split('T')[1].slice(0, 12)
      };
      setOrders(prev => [created, ...prev.slice(0, 7)]);
      showToast(`✅ Orden ${side} ejecutada con éxito en ${created.latencyMs} ms | Encriptación AES-256 verificada.`);
    }, 800);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-cyan-950/25 via-black/80 to-black/95 border border-cyan-500/30 shadow-[0_20px_60px_rgba(6,182,212,0.2)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-cyan-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 via-teal-500 to-blue-600 flex items-center justify-center shadow-lg shrink-0">
            <Zap className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30">
                TRADING NATIVO & ALTA FRECUENCIA
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                EVENT-DRIVEN NESTJS ACTIVO
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Lumina Trading Engine
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">LATENCIA MESSAGE BROKER</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-cyan-400 font-mono">{eventMeshLatency} ms</span>
              <span className="text-xs font-semibold text-emerald-400">EDGE NATIVE</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-cyan-500/20 text-cyan-300 border-cyan-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>AES-256 + RBAC</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend App Router', value: 'Next.js 14 + Zustand' },
          { icon: Cpu, label: 'Backend Core', value: 'NestJS Microservices' },
          { icon: Database, label: 'Database & Cache', value: 'Postgres (Prisma) + Redis' },
          { icon: Lock, label: 'Auth & RBAC', value: 'Auth0 Regulatory Audit' },
          { icon: Server, label: 'Deployment Infra', value: 'Vercel Edge + CI/CD' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-cyan-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Grid: Live Order Execution & Event Mesh */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Order Terminal */}
        <div className="lg:col-span-7 p-5 bg-black/40 rounded-2xl border border-white/10 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-bold text-white">Terminal de Ejecución de Órdenes</span>
            </div>
            {/* Pair Selector */}
            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
              {(['SOL/USD', 'BTC/USD', 'ETH/USD', 'LUMINA/USDC'] as const).map(pair => (
                <button
                  key={pair}
                  onClick={() => setSelectedPair(pair)}
                  className={cn(
                    "px-2 py-0.5 text-[10px] rounded font-bold transition-all cursor-pointer",
                    selectedPair === pair ? "bg-cyan-500 text-black shadow" : "text-white/60 hover:text-white"
                  )}
                >
                  {pair}
                </button>
              ))}
            </div>
          </div>

          {/* Order Configuration */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-[10px] text-white/50 block mb-1">Tipo de Orden:</label>
              <div className="flex bg-white/5 rounded-lg p-1 border border-white/10">
                {(['LIMIT', 'MARKET', 'IOC'] as const).map(t => (
                  <button
                    key={t}
                    onClick={() => setOrderType(t)}
                    className={cn(
                      "flex-1 py-1 text-[10px] rounded font-bold transition-all cursor-pointer",
                      orderType === t ? "bg-white/20 text-white" : "text-white/40 hover:text-white"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] text-white/50 block mb-1">Precio Objetivo (USD):</label>
              <input
                type="text"
                value={orderPrice}
                onChange={e => setOrderPrice(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-xs text-white font-mono focus:border-cyan-400 outline-none"
              />
            </div>

            <div>
              <label className="text-[10px] text-white/50 block mb-1">Monto de Operación:</label>
              <input
                type="text"
                value={orderAmount}
                onChange={e => setOrderAmount(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-xs text-white font-mono focus:border-cyan-400 outline-none"
              />
            </div>
          </div>

          {/* Buy & Sell Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              onClick={() => handleExecuteOrder('BUY')}
              disabled={isExecuting}
              className="py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
            >
              <ArrowUpRight className="w-4 h-4" />
              {isExecuting ? "ENRUTANDO ORDEN..." : `COMPRAR ${selectedPair.split('/')[0]}`}
            </button>

            <button
              onClick={() => handleExecuteOrder('SELL')}
              disabled={isExecuting}
              className="py-3 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-400 hover:to-pink-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
            >
              <ArrowDownRight className="w-4 h-4" />
              {isExecuting ? "ENRUTANDO ORDEN..." : `VENDER ${selectedPair.split('/')[0]}`}
            </button>
          </div>

          {/* Live Order Book Feed */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between text-[11px] text-white/60">
              <span>Libro de Órdenes & Enrutamiento (Event Mesh):</span>
              <button 
                onClick={() => setIsStreaming(!isStreaming)}
                className="text-[10px] text-cyan-400 flex items-center gap-1 hover:underline cursor-pointer"
              >
                {isStreaming ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {isStreaming ? 'Pausar WebSocket' : 'Reanudar WebSocket'}
              </button>
            </div>

            <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
              {orders.map(ord => (
                <div key={ord.id} className="p-2 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "text-[9px] font-bold px-1.5 py-0.5 rounded",
                      ord.side === 'BUY' ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                    )}>
                      {ord.side}
                    </span>
                    <span className="text-white font-bold">${ord.price.toFixed(2)}</span>
                    <span className="text-[10px] text-white/40">x{ord.amount}</span>
                  </div>

                  <div className="flex items-center gap-3 text-right">
                    <span className="text-cyan-300 text-[11px]">${ord.total.toLocaleString()}</span>
                    <span className="text-[10px] text-emerald-400">{ord.latencyMs} ms</span>
                    <span className="text-[9px] text-white/40">{ord.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Architecture, Redis Cache & Audit Compliance */}
        <div className="lg:col-span-5 p-5 bg-black/40 rounded-2xl border border-white/10 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                Auditoría Regulatoria & Message Broker
              </span>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                100% AUDITADO
              </span>
            </div>

            {/* Architecture Pillars */}
            <div className="space-y-2">
              {[
                { label: 'Event-Driven Message Broker', value: 'RabbitMQ / Kafka Bridge', desc: 'Desacoplamiento total entre trading core y UI.' },
                { label: 'Redis Data Caching', value: '0.12 ms In-Memory Sync', desc: 'Suscripciones Pub/Sub para book depth en tiempo real.' },
                { label: 'Seguridad de Datos AES-256', value: 'Cifrado de Extremo a Extremo', desc: 'Firma de transacciones sin exposición de claves privadas.' },
                { label: 'Auth0 + RBAC Compliance', value: 'ISO / MiCA Audit Logging', desc: 'Control de acceso granular para operadores institucionales.' }
              ].map((item, i) => (
                <div key={i} className="p-2.5 bg-white/5 rounded-xl border border-white/5 text-xs space-y-0.5">
                  <div className="flex justify-between font-bold text-white">
                    <span className="text-cyan-300">{item.label}</span>
                    <span className="text-[10px] text-emerald-400 font-mono">{item.value}</span>
                  </div>
                  <div className="text-[10px] text-white/50">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Compliance & Resilience Note */}
          <div className="p-3.5 bg-cyan-950/30 border border-cyan-500/20 rounded-xl text-[10px] text-cyan-200/80 space-y-1">
            <div className="text-cyan-300 font-bold flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              Resiliencia y Alta Frecuencia:
            </div>
            <p>
              El motor dirigida por eventos garantiza que ningún pico de volatilidad degrade el rendimiento de la interfaz de usuario, manteniendo la integridad transaccional mediante Prisma ORM y PostgreSQL.
            </p>
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-cyan-950/90 border border-cyan-500/40 rounded-xl text-cyan-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
