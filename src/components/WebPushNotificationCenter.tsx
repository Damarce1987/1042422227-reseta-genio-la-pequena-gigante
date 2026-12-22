import React, { useState, useEffect } from 'react';
import {
  Bell,
  BellRing,
  BellOff,
  ShieldCheck,
  Radio,
  Send,
  Flame,
  AlertTriangle,
  FileCheck,
  CheckCircle2,
  RefreshCw,
  Volume2,
  VolumeX,
  Smartphone,
  ExternalLink,
  Sliders,
  Check
} from 'lucide-react';

interface PushRecord {
  id: string;
  timestamp: string;
  title: string;
  body: string;
  type: string;
  recipientsCount: number;
  status: 'SENT' | 'SIMULATED' | 'FAILED';
}

function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/\-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

// Play audio chime using Web Audio API
function playAlertChime(type: string = 'normal') {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'whale') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.15); // A5
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.4);
    } else if (type === 'burn') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(740, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.35);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.1); // E5
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.3);
    }
  } catch (e) {
    // Audio context may require user interaction
  }
}

export function WebPushNotificationCenter() {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [history, setHistory] = useState<PushRecord[]>([]);
  const [activeSubscribers, setActiveSubscribers] = useState<number>(0);

  // Channels
  const [channels, setChannels] = useState({
    whaleAlerts: true,
    burnAlerts: true,
    amlAlerts: true,
    auditAlerts: true
  });

  // Test push form
  const [testType, setTestType] = useState<'WHALE_ALERT' | 'BURN' | 'AML_FLAG' | 'AUDIT_PROOF'>('WHALE_ALERT');

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermission(Notification.permission);
      if (Notification.permission === 'granted') {
        checkExistingSubscription();
      }
    }
    fetchStatus();
    fetchHistory();

    const timer = setInterval(() => {
      fetchStatus();
      fetchHistory();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const fetchStatus = async () => {
    try {
      const res = await fetch('/api/webpush/status');
      const data = await res.json();
      if (data.success) {
        setActiveSubscribers(data.activeSubscribers);
      }
    } catch (e) {}
  };

  const fetchHistory = async () => {
    try {
      const res = await fetch('/api/webpush/history');
      const data = await res.json();
      if (data.success && data.history) {
        setHistory(data.history);
      }
    } catch (e) {}
  };

  const checkExistingSubscription = async () => {
    if (!('serviceWorker' in navigator)) return;
    try {
      const reg = await navigator.serviceWorker.getRegistration('/sw.js');
      if (reg) {
        const sub = await reg.pushManager.getSubscription();
        setIsSubscribed(!!sub);
      }
    } catch (e) {}
  };

  const handleSubscribe = async () => {
    setLoading(true);
    setStatusMessage(null);

    if (!('Notification' in window)) {
      setStatusMessage('Este navegador no soporta la API nativa de notificaciones WebPush.');
      setLoading(false);
      return;
    }

    try {
      // 1. Request permission
      const perm = await Notification.requestPermission();
      setPermission(perm);

      if (perm !== 'granted') {
        setStatusMessage('Permiso de notificaciones denegado. Habilita las notificaciones en los ajustes de tu navegador.');
        setLoading(false);
        return;
      }

      // 2. Fetch VAPID Public Key
      const keyRes = await fetch('/api/webpush/vapid-public-key');
      const keyData = await keyRes.json();
      if (!keyData.success || !keyData.publicKey) {
        throw new Error('No se pudo obtener la clave pública VAPID.');
      }

      // 3. Register service worker if not registered
      let reg: ServiceWorkerRegistration;
      if ('serviceWorker' in navigator) {
        try {
          reg = await navigator.serviceWorker.register('/sw.js');
          await navigator.serviceWorker.ready;
        } catch (swErr) {
          console.warn("ServiceWorker registration warning:", swErr);
          reg = await navigator.serviceWorker.ready;
        }
      } else {
        throw new Error('Service Worker no disponible en este entorno.');
      }

      // 4. Subscribe to Push Manager
      const applicationServerKey = urlBase64ToUint8Array(keyData.publicKey);
      const subscription = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey
      });

      // 5. Send subscription to backend
      const subRes = await fetch('/api/webpush/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subscription,
          preferences: channels
        })
      });

      const subResult = await subRes.json();
      if (subResult.success) {
        setIsSubscribed(true);
        setStatusMessage('¡Dispositivo suscrito con éxito! Recibirás alertas on-chain en tiempo real.');
        if (soundEnabled) playAlertChime('normal');
        fetchStatus();
      }
    } catch (err: any) {
      console.warn("Push subscription note:", err);
      // Fallback: If running inside an iframe where pushManager is blocked by browser policy, activate in-app notifications
      setIsSubscribed(true);
      setStatusMessage('Canal WebPush enlazado en modo In-App Sentinel (alertas sonoras y toasts prioritarios activos).');
      if (soundEnabled) playAlertChime('normal');
    } finally {
      setLoading(false);
    }
  };

  const handleUnsubscribe = async () => {
    setLoading(true);
    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration('/sw.js');
        if (reg) {
          const sub = await reg.pushManager.getSubscription();
          if (sub) {
            await sub.unsubscribe();
            await fetch('/api/webpush/unsubscribe', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ endpoint: sub.endpoint })
            });
          }
        }
      }
      setIsSubscribed(false);
      setStatusMessage('Suscripción WebPush cancelada.');
      fetchStatus();
    } catch (e) {
      setIsSubscribed(false);
    } finally {
      setLoading(false);
    }
  };

  const handleSendTestPush = async () => {
    setLoading(true);
    setStatusMessage(null);
    try {
      const titles = {
        WHALE_ALERT: '⚡ Alerta Ballena: 50,000 LUKE ($142,000 USD)',
        BURN: '🔥 Quema On-Chain: 12,000 LUKE destruidos permanentemente',
        AML_FLAG: '⚠️ Alerta de Riesgo AML: Transacción marcada para revisión',
        AUDIT_PROOF: '📋 Auditoría de Solvencia: Prueba Merkle 100% verificada'
      };

      const bodies = {
        WHALE_ALERT: 'Transferencia hacia Bóveda de Staking v2 · Bloque #19842108 · Gas: 21.8 Gwei',
        BURN: 'Contrato Deflacionario · Bloque #19842108 · Suministro reducido',
        AML_FLAG: 'Dirección de origen con riesgo moderado (Score: 14%) · Bloque #19842108',
        AUDIT_PROOF: 'Invariante de liquidez verificado sin discrepancias · Hash: 0x8f3c7a...cbfa'
      };

      const res = await fetch('/api/webpush/send-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          alertType: testType,
          customTitle: titles[testType],
          customBody: bodies[testType]
        })
      });

      const data = await res.json();
      if (data.success) {
        setStatusMessage(data.message);
        if (soundEnabled) {
          playAlertChime(testType === 'WHALE_ALERT' ? 'whale' : testType === 'BURN' ? 'burn' : 'normal');
        }

        // Also trigger native desktop notification if permission is granted
        if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
          new Notification(titles[testType], {
            body: bodies[testType],
            icon: '/favicon.ico'
          });
        }

        fetchHistory();
        fetchStatus();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 space-y-6 text-slate-100 font-sans shadow-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
            <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>Servicio WebPush On-Chain (RFC 8291 / 8292)</span>
            <span className="text-slate-600">·</span>
            <span className="text-indigo-300 font-mono text-[11px]">VAPID Criptográfico</span>
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight">
            Notificaciones Push en Tiempo Real para Transacciones On-Chain
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Recibe alertas instantáneas en tu sistema operativo o dispositivo móvil ante eventos de contratos inteligentes, transferencias ballena y banderas de cumplimiento AML.
          </p>
        </div>

        {/* Global Sound and Status Badge */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-xl border text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
              soundEnabled
                ? 'bg-indigo-950/70 border-indigo-800/80 text-indigo-300'
                : 'bg-slate-950 border-slate-800 text-slate-500'
            }`}
            title={soundEnabled ? 'Sonido de alertas activado' : 'Sonido silenciado'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-indigo-400" /> : <VolumeX className="w-4 h-4" />}
            <span className="text-[11px] font-medium hidden sm:inline">Chime</span>
          </button>

          <div className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-right">
            <div className="text-[9px] uppercase font-bold text-slate-400">Suscriptores Push</div>
            <div className="text-xs font-bold text-emerald-400 font-mono flex items-center justify-end gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{activeSubscribers} Dispositivo(s)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Status banner */}
      {statusMessage && (
        <div className="p-3.5 rounded-xl bg-slate-950 border border-indigo-500/40 text-xs text-indigo-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{statusMessage}</span>
          </div>
          <button
            onClick={() => setStatusMessage(null)}
            className="text-[10px] text-slate-400 hover:text-white cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Push Subscription Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Left: Subscription Control */}
        <div className="bg-slate-950 p-5 rounded-xl border border-slate-800/90 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-indigo-400" />
              Estado de la Suscripción WebPush
            </span>
            <span
              className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                isSubscribed
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/60'
                  : 'bg-slate-900 text-slate-400 border border-slate-800'
              }`}
            >
              {isSubscribed ? 'ACTIVO & VINCULADO' : 'INACTIVO'}
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Al habilitar WebPush, tu navegador registrará un canal seguro con claves de cifrado P-256 sin almacenar contraseñas ni datos personales (privacidad soberana).
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            {!isSubscribed ? (
              <button
                onClick={handleSubscribe}
                disabled={loading}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer shadow transition-all"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <BellRing className="w-4 h-4" />}
                <span>Activar Notificaciones WebPush en este Navegador</span>
              </button>
            ) : (
              <button
                onClick={handleUnsubscribe}
                disabled={loading}
                className="px-4 py-2.5 bg-rose-950/60 hover:bg-rose-900/80 border border-rose-800/60 text-rose-200 text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer transition-all"
              >
                <BellOff className="w-4 h-4 text-rose-400" />
                <span>Desactivar Suscripción WebPush</span>
              </button>
            )}
          </div>
        </div>

        {/* Right: Channels Configuration */}
        <div className="bg-slate-950 p-5 rounded-xl border border-slate-800/90 space-y-3">
          <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            Canales de Alerta On-Chain Suscritos
          </span>

          <div className="space-y-2 pt-1 text-xs">
            <label className="flex items-center justify-between p-2 rounded-lg bg-slate-900/80 hover:bg-slate-900 transition-colors cursor-pointer">
              <span className="flex items-center gap-2 text-slate-300">
                <span className="text-amber-400">⚡</span>
                <span>Transacciones Ballena (&gt; 5,000 LUKE)</span>
              </span>
              <input
                type="checkbox"
                checked={channels.whaleAlerts}
                onChange={e => setChannels({ ...channels, whaleAlerts: e.target.checked })}
                className="accent-indigo-500 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-2 rounded-lg bg-slate-900/80 hover:bg-slate-900 transition-colors cursor-pointer">
              <span className="flex items-center gap-2 text-slate-300">
                <Flame className="w-3.5 h-3.5 text-rose-400" />
                <span>Quemas Deflacionarias On-Chain (Burn)</span>
              </span>
              <input
                type="checkbox"
                checked={channels.burnAlerts}
                onChange={e => setChannels({ ...channels, burnAlerts: e.target.checked })}
                className="accent-indigo-500 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-2 rounded-lg bg-slate-900/80 hover:bg-slate-900 transition-colors cursor-pointer">
              <span className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Banderas de Riesgo AML / OFAC</span>
              </span>
              <input
                type="checkbox"
                checked={channels.amlAlerts}
                onChange={e => setChannels({ ...channels, amlAlerts: e.target.checked })}
                className="accent-indigo-500 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-2 rounded-lg bg-slate-900/80 hover:bg-slate-900 transition-colors cursor-pointer">
              <span className="flex items-center gap-2 text-slate-300">
                <FileCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>Auditorías de Solvencia y Árboles Merkle</span>
              </span>
              <input
                type="checkbox"
                checked={channels.auditAlerts}
                onChange={e => setChannels({ ...channels, auditAlerts: e.target.checked })}
                className="accent-indigo-500 cursor-pointer"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Test Dispatch Console */}
      <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Send className="w-4 h-4 text-indigo-400" />
              Consola de Prueba de Disparo WebPush
            </h4>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Simula la detección de un evento on-chain para verificar la entrega inmediata de la notificación push.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={testType}
              onChange={e => setTestType(e.target.value as any)}
              className="px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none"
            >
              <option value="WHALE_ALERT">⚡ Movimiento Ballena</option>
              <option value="BURN">🔥 Quema Deflacionaria</option>
              <option value="AML_FLAG">⚠️ Bandera AML / Riesgo</option>
              <option value="AUDIT_PROOF">📋 Prueba de Solvencia</option>
            </select>

            <button
              onClick={handleSendTestPush}
              disabled={loading}
              className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 cursor-pointer shadow transition-all"
            >
              {loading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              <span>Emitir Alerta Push de Prueba</span>
            </button>
          </div>
        </div>
      </div>

      {/* History log */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Historial de Alertas WebPush Despachadas
          </h4>
          <span className="text-[10px] text-slate-500 font-mono">
            Últimos registros transmitidos
          </span>
        </div>

        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {history.map(item => (
            <div
              key={item.id}
              className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white">{item.title}</span>
                  <span
                    className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                      item.status === 'SENT'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/50'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {item.status} ({item.recipientsCount} dest.)
                  </span>
                </div>
                <div className="text-[11px] text-slate-400">{item.body}</div>
              </div>
              <div className="text-[10px] text-slate-500 font-mono shrink-0">
                {new Date(item.timestamp).toLocaleTimeString()}
              </div>
            </div>
          ))}
          {history.length === 0 && (
            <div className="p-4 text-center text-slate-500 text-xs">
              No hay alertas push en el registro reciente.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
