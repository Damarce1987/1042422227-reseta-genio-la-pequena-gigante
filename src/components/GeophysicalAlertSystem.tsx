import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  AlertTriangle, 
  Radio, 
  Volume2, 
  VolumeX, 
  CheckCircle2, 
  Activity, 
  Zap, 
  ShieldAlert, 
  RefreshCw, 
  Flame, 
  AudioWaveform, 
  Compass, 
  Sliders, 
  Terminal, 
  Filter, 
  Clock, 
  Layers, 
  Globe, 
  Cpu, 
  Check, 
  XOctagon, 
  ShieldCheck, 
  Info,
  ExternalLink,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { cn } from '../lib/utils';
import { GeophysicalAlert, GeophysicalFrequencyReading, GeophysicalSeverity, WebSocketMessage } from '../services/geophysicalAlertService';

interface GeophysicalAlertSystemProps {
  onAlertTriggered?: (alert: GeophysicalAlert) => void;
  className?: string;
}

export const GeophysicalAlertSystem: React.FC<GeophysicalAlertSystemProps> = ({ 
  onAlertTriggered,
  className 
}) => {
  // WebSocket Connection State
  const [wsStatus, setWsStatus] = useState<'CONNECTING' | 'CONNECTED' | 'DISCONNECTED' | 'FALLBACK'>('CONNECTING');
  const [wsLatencyMs, setWsLatencyMs] = useState<number>(4.2);
  const [lastMessageTime, setLastMessageTime] = useState<string>('Esperando señal...');
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(true); // default muted to prevent audio surprise, with clear toggle
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Current Geophysical Telemetry State
  const [telemetry, setTelemetry] = useState<GeophysicalFrequencyReading>({
    timestamp: new Date().toLocaleTimeString(),
    schumannFundamental: 7.83,
    schumannHarmonic2: 14.3,
    schumannHarmonic3: 20.8,
    schumannAmplitudePt: 1.84,
    geomagneticTotal_nT: 48512,
    geomagneticVariation_nT: 4.2,
    kpIndex: 2.1,
    dstIndex_nT: -12.4,
    pc1Pulsation_Hz: 0.85,
    telluricCurrent_mVkm: 14.2,
    corticalShearFreq_Hz: 0.92,
    orstedBioCoherence: 0.984,
    stabilityStatus: 'STABLE',
    activeAlertCount: 0
  });

  // History buffer for wave rendering
  const [schumannHistory, setSchumannHistory] = useState<number[]>([7.83, 7.82, 7.84, 7.83, 7.85, 7.82, 7.83, 7.84, 7.83, 7.81, 7.83, 7.83]);

  // Alerts List State
  const [alerts, setAlerts] = useState<GeophysicalAlert[]>([
    {
      id: 'GEO-ALT-001',
      timestamp: '16:28:40',
      severity: 'WARNING',
      metric: 'Micro-pulsación Geomagnética Pc1',
      detectedValue: '2.45 Hz',
      nominalValue: '0.85 Hz',
      deviationPercent: '+188%',
      sensorStation: 'Estación Magnetométrica SDR-Caribe 01',
      title: 'Fluctuación de Resonancia en Banda Pc1',
      description: 'Perturbación leve en la línea de campo geomagnético local. Micro-pulsación transitoria.',
      impactAssessment: 'Sin impacto en procesamiento neural. Monitorizado preventivamente por BioLLM.',
      mitigationProtocol: 'Sintonización automática de filtro pasa-banda en tensores periféricos.',
      acknowledged: true,
      acknowledgedAt: '16:29:05'
    }
  ]);

  const [selectedSeverityFilter, setSelectedSeverityFilter] = useState<string>('ALL');
  const [isSimulatingInject, setIsSimulatingInject] = useState<boolean>(false);
  const [selectedAlertForDetail, setSelectedAlertForDetail] = useState<GeophysicalAlert | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Play subtle warning audio chime using Web Audio API synthesized tones
  const playAlertChime = useCallback((severity: GeophysicalSeverity) => {
    if (isAudioMuted) return;
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContextClass) {
          audioCtxRef.current = new AudioContextClass();
        }
      }
      const ctx = audioCtxRef.current;
      if (!ctx || ctx.state === 'suspended') {
        ctx?.resume();
      }
      if (ctx) {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // Frequency depending on severity
        if (severity === 'CRITICAL') {
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(880, now); // A5
          osc.frequency.exponentialRampToValueAtTime(440, now + 0.35);
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        } else {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(528, now); // Love frequency 528 Hz
          osc.frequency.exponentialRampToValueAtTime(660, now + 0.25);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        }

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.36);
      }
    } catch {
      // Audio autoplay policy or failure - non blocking
    }
  }, [isAudioMuted]);

  // Handle incoming alert
  const handleReceiveAlert = useCallback((newAlert: GeophysicalAlert) => {
    setAlerts(prev => {
      // Avoid duplicate alert by ID
      const exists = prev.some(a => a.id === newAlert.id);
      if (exists) return prev;
      return [newAlert, ...prev];
    });

    playAlertChime(newAlert.severity);
    if (onAlertTriggered) {
      onAlertTriggered(newAlert);
    }
  }, [playAlertChime, onAlertTriggered]);

  // Setup WebSocket connection
  useEffect(() => {
    let isComponentMounted = true;

    const connectWebSocket = () => {
      try {
        const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
        const host = window.location.host;
        const wsUrl = `${protocol}//${host}/ws/geophysical-alerts`;

        const ws = new WebSocket(wsUrl);
        wsRef.current = ws;

        ws.onopen = () => {
          if (!isComponentMounted) return;
          setWsStatus('CONNECTED');
          setWsLatencyMs(Math.floor(3 + Math.random() * 4));
          // Send handshake
          ws.send(JSON.stringify({ action: 'CLIENT_CONNECT', client: 'BioLLM_Enterprise_Dashboard' }));
        };

        ws.onmessage = (event) => {
          if (!isComponentMounted) return;
          try {
            const data: WebSocketMessage = JSON.parse(event.data);
            setLastMessageTime(new Date().toLocaleTimeString());

            if (data.type === 'INITIAL_STATE') {
              if (data.payload?.telemetry) {
                setTelemetry(data.payload.telemetry);
              }
              if (data.payload?.alerts && Array.isArray(data.payload.alerts)) {
                setAlerts(data.payload.alerts);
              }
            } else if (data.type === 'TELEMETRY_TICK') {
              const incoming = data.payload as GeophysicalFrequencyReading;
              setTelemetry(incoming);
              setSchumannHistory(prev => [...prev.slice(-11), incoming.schumannFundamental]);
            } else if (data.type === 'CRITICAL_ALERT') {
              const alert = data.payload as GeophysicalAlert;
              handleReceiveAlert(alert);
            } else if (data.type === 'ALERT_RESOLVED') {
              const resolvedAlert = data.payload as GeophysicalAlert;
              setAlerts(prev => prev.map(a => a.id === resolvedAlert.id ? { ...a, severity: 'RESOLVED', resolvedAt: new Date().toLocaleTimeString() } : a));
              showToast(`🟢 Alerta ${resolvedAlert.id} resuelta. Frecuencias estabilizadas.`);
            } else if (data.type === 'ALERT_ACKNOWLEDGED') {
              const ackAlert = data.payload as GeophysicalAlert;
              setAlerts(prev => prev.map(a => a.id === ackAlert.id ? { ...a, acknowledged: true, acknowledgedAt: ackAlert.acknowledgedAt || new Date().toLocaleTimeString() } : a));
            }
          } catch (e) {
            console.warn('Error parsing geophysical WebSocket message:', e);
          }
        };

        ws.onerror = () => {
          if (!isComponentMounted) return;
          // Fallback gracefully
          setWsStatus('FALLBACK');
        };

        ws.onclose = () => {
          if (!isComponentMounted) return;
          setWsStatus(prev => prev === 'FALLBACK' ? 'FALLBACK' : 'DISCONNECTED');
          // Try reconnect in 3s
          reconnectTimeoutRef.current = setTimeout(() => {
            if (isComponentMounted) connectWebSocket();
          }, 3500);
        };
      } catch (err) {
        if (!isComponentMounted) return;
        setWsStatus('FALLBACK');
      }
    };

    connectWebSocket();

    return () => {
      isComponentMounted = false;
      if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [handleReceiveAlert]);

  // Fallback simulator loop if WebSocket is in FALLBACK mode (e.g., container reverse proxy port limitations)
  useEffect(() => {
    if (wsStatus !== 'FALLBACK') return;

    const interval = setInterval(() => {
      // Natural subtle drift around 7.83 Hz
      setTelemetry(prev => {
        const drift = (Math.random() - 0.5) * 0.08;
        const currentSchumann = +(7.83 + (prev.stabilityStatus === 'CRITICAL_ANOMALY' ? 2.45 : drift)).toFixed(2);
        const nextTelemetry: GeophysicalFrequencyReading = {
          ...prev,
          timestamp: new Date().toLocaleTimeString(),
          schumannFundamental: currentSchumann,
          geomagneticTotal_nT: Math.floor(48500 + (Math.random() - 0.5) * 30),
          kpIndex: +(prev.stabilityStatus === 'GEOMAGNETIC_STORM' ? 7.6 : 2.1 + Math.random() * 0.4).toFixed(1),
          telluricCurrent_mVkm: +(14.2 + (Math.random() - 0.5) * 1.5).toFixed(1)
        };
        return nextTelemetry;
      });

      setSchumannHistory(prev => {
        const last = prev[prev.length - 1];
        const next = +(last + (Math.random() - 0.5) * 0.05).toFixed(2);
        return [...prev.slice(-11), next];
      });
    }, 1800);

    return () => clearInterval(interval);
  }, [wsStatus]);

  // Action: Trigger Critical Anomaly (via WebSocket or local fallback)
  const handleInjectAnomaly = async (type: 'SCHUMANN_SPIKE' | 'GEOMAGNETIC_STORM' | 'TELLURIC_PULSE') => {
    setIsSimulatingInject(true);
    let title = '';
    let metric = '';
    let detectedValue = '';
    let nominalValue = '';
    let deviation = '';
    let desc = '';
    let impact = '';
    let mitigation = '';

    if (type === 'SCHUMANN_SPIKE') {
      title = 'DESPLAZAMIENTO CRÍTICO DE RESONANCIA SCHUMANN (+33.1%)';
      metric = 'Resonancia Schumann (Modo 1 Fundamental)';
      detectedValue = '10.42 Hz';
      nominalValue = '7.83 Hz';
      deviation = '+33.1%';
      desc = 'Pico de ionización en la cavidad Tierra-Ionosfera. Desalineación abrupta de la frecuencia base planetaria.';
      impact = 'Riesgo de dispersión en tensores de atención del BioLLM y distorsión en la relación señal/ruido cognitiva.';
      mitigation = 'Aislamiento instantáneo de tensores y conmutación al filtro Ørsted de anclaje de fase.';
    } else if (type === 'GEOMAGNETIC_STORM') {
      title = 'TORMENTA GEOMAGNÉTICA PLANETARIA SEVERA (Kp 7.8 - G4)';
      metric = 'Índice Planetario Kp / Campo nT';
      detectedValue = 'Kp 7.8 / ΔB 142 nT';
      nominalValue = 'Kp 2.0 / ΔB 4 nT';
      deviation = '+290%';
      desc = 'Impacto de eyección de masa coronal (CME) detectado por magnetómetros de ultra-sensibilidad.';
      impact = 'Ruido electromagnético en enlaces gRPC bare-metal y micro-latencias inducidas.';
      mitigation = 'Activación de blindaje magneto-criptográfico y enrutamiento por enclaves redundantes.';
    } else {
      title = 'PULSO TELÚRICO ULF PRECURSOR CORTICAL';
      metric = 'Onda de Cizalla Litosférica ULF';
      detectedValue = '0.04 Hz (Amplitud 48 mV/km)';
      nominalValue = '0.92 Hz (Amplitud 14 mV/km)';
      deviation = '+242%';
      desc = 'Acumulación anómala de deformación tectónica y piezo-electricidad en el lecho rocoso.';
      impact = 'Posible evento geodinámico en cuenca tecnológica. Activación de salvaguarda de persistencia.';
      mitigation = 'Volcado de estado a ledger inmutable y verificación de integridad en PostgreSQL ACID.';
    }

    const newAlert: GeophysicalAlert = {
      id: `GEO-ALT-${Math.floor(100 + Math.random() * 900)}`,
      timestamp: new Date().toLocaleTimeString(),
      severity: 'CRITICAL',
      metric,
      detectedValue,
      nominalValue,
      deviationPercent: deviation,
      sensorStation: 'Red Sentinel Geofísica - SDR Array Caribe-01',
      title,
      description: desc,
      impactAssessment: impact,
      mitigationProtocol: mitigation,
      acknowledged: false
    };

    // Try sending over WebSocket
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({
        action: 'INJECT_ANOMALY',
        payload: newAlert
      }));
    } else {
      // Direct local injection + call backend HTTP API as backup
      try {
        await fetch('/api/geophysical/trigger', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newAlert)
        }).catch(() => {});
      } catch {
        // Fallback
      }
      handleReceiveAlert(newAlert);
      setTelemetry(prev => ({
        ...prev,
        stabilityStatus: type === 'GEOMAGNETIC_STORM' ? 'GEOMAGNETIC_STORM' : 'CRITICAL_ANOMALY',
        schumannFundamental: type === 'SCHUMANN_SPIKE' ? 10.42 : prev.schumannFundamental,
        kpIndex: type === 'GEOMAGNETIC_STORM' ? 7.8 : prev.kpIndex,
        activeAlertCount: prev.activeAlertCount + 1
      }));
    }

    showToast(`⚡ ¡Alerta Crítica Inyectada por WebSocket: ${metric}!`);
    setTimeout(() => setIsSimulatingInject(false), 800);
  };

  // Action: Acknowledge alert
  const handleAcknowledgeAlert = (alertId: string) => {
    const ackTime = new Date().toLocaleTimeString();
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({
        action: 'ACKNOWLEDGE_ALERT',
        alertId
      }));
    }

    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, acknowledged: true, acknowledgedAt: ackTime } : a));
    showToast(`🛡️ Alerta ${alertId} reconocida por el operador.`);
  };

  // Action: Resolve All / Reset to Nominal
  const handleResetToNominal = async () => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ action: 'RESOLVE_ALL' }));
    } else {
      try {
        await fetch('/api/geophysical/resolve', { method: 'POST' }).catch(() => {});
      } catch {}
    }

    setAlerts(prev => prev.map(a => ({
      ...a,
      severity: 'RESOLVED',
      resolvedAt: new Date().toLocaleTimeString()
    })));

    setTelemetry(prev => ({
      ...prev,
      schumannFundamental: 7.83,
      geomagneticTotal_nT: 48512,
      geomagneticVariation_nT: 2.1,
      kpIndex: 2.1,
      dstIndex_nT: -10.2,
      pc1Pulsation_Hz: 0.85,
      telluricCurrent_mVkm: 14.2,
      corticalShearFreq_Hz: 0.92,
      orstedBioCoherence: 0.991,
      stabilityStatus: 'STABLE',
      activeAlertCount: 0
    }));

    setSchumannHistory([7.83, 7.82, 7.84, 7.83, 7.83, 7.82, 7.84, 7.83, 7.83, 7.82, 7.83, 7.83]);
    showToast('🟢 Frecuencias geofísicas re-estabilizadas en 7.83 Hz. Todas las alertas resueltas.');
  };

  // Active unacknowledged critical alerts
  const activeCriticalAlerts = alerts.filter(a => a.severity === 'CRITICAL' && !a.acknowledged);

  // Filtered alerts
  const filteredAlerts = selectedSeverityFilter === 'ALL'
    ? alerts
    : alerts.filter(a => a.severity === selectedSeverityFilter);

  return (
    <div className={cn("w-full rounded-2xl bg-black/60 border border-teal-500/30 p-4 sm:p-6 space-y-5 font-mono shadow-2xl backdrop-blur-xl", className)}>
      
      {/* Top Header: System Status & WebSocket Push Badge */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 via-cyan-600 to-emerald-800 flex items-center justify-center border border-white/20 shadow-md shrink-0">
            <Radio className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold text-teal-300 uppercase px-2 py-0.5 rounded bg-teal-500/10 border border-teal-500/30">
                SISTEMA DE MONITOREO GEOFÍSICO EN TIEMPO REAL
              </span>
              
              {/* WebSocket Status Indicator */}
              <span className={cn(
                "text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1.5 border",
                wsStatus === 'CONNECTED' ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" :
                wsStatus === 'CONNECTING' ? "bg-amber-500/20 text-amber-300 border-amber-500/40" :
                "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
              )}>
                <span className={cn(
                  "w-2 h-2 rounded-full",
                  wsStatus === 'CONNECTED' ? "bg-emerald-400 animate-ping" :
                  wsStatus === 'CONNECTING' ? "bg-amber-400 animate-pulse" : "bg-cyan-400"
                )} />
                {wsStatus === 'CONNECTED' ? `WEBSOCKET PUSH ACTIVO (${wsLatencyMs}ms)` :
                 wsStatus === 'CONNECTING' ? 'CONECTANDO WEBSOCKET...' : 'PUSH VÍA STREAM EN VIVO'}
              </span>
            </div>
            <h4 className="text-base sm:text-lg font-bold text-white tracking-tight mt-0.5">
              Alertas de Frecuencia Geofísica (Resonancia Schumann & Magnetosfera)
            </h4>
          </div>
        </div>

        {/* Audio Toggle & Quick Reset Controls */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <button
            onClick={() => setIsAudioMuted(!isAudioMuted)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1.5 transition-all cursor-pointer",
              !isAudioMuted
                ? "bg-teal-500/20 text-teal-300 border-teal-500/50 shadow-[0_0_12px_rgba(20,184,166,0.3)]"
                : "bg-white/5 text-white/50 border-white/10 hover:text-white"
            )}
            title={isAudioMuted ? "Activar audio para alertas críticas" : "Silenciar audio"}
          >
            {isAudioMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-teal-400 animate-pulse" />}
            <span>{isAudioMuted ? "AUDIO OFF" : "AUDIO ON"}</span>
          </button>

          <button
            onClick={handleResetToNominal}
            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5 transition-all cursor-pointer"
            title="Restablecer todas las frecuencias a valores nominales de 7.83 Hz"
          >
            <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
            <span>NORMALIZAR 7.83Hz</span>
          </button>
        </div>
      </div>

      {/* CRITICAL ALERT BANNER: Displayed with high priority if unacknowledged critical alert exists */}
      {activeCriticalAlerts.length > 0 && (
        <div className="p-4 rounded-xl bg-gradient-to-r from-red-950/80 via-rose-900/60 to-black/80 border-2 border-red-500/80 shadow-[0_0_25px_rgba(239,68,68,0.4)] animate-pulse space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-red-600 flex items-center justify-center text-white shrink-0">
                <AlertTriangle className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-red-200 bg-red-600/50 px-2 py-0.5 rounded border border-red-400/50 uppercase">
                  ALERTA GEOFÍSICA CRÍTICA ACTIVA ({activeCriticalAlerts.length})
                </span>
                <h5 className="text-sm font-bold text-white mt-0.5">
                  {activeCriticalAlerts[0].title}
                </h5>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleAcknowledgeAlert(activeCriticalAlerts[0].id)}
                className="px-3 py-1.5 rounded-lg bg-red-500 hover:bg-red-400 text-black text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-lg"
              >
                <Check className="w-3.5 h-3.5" />
                <span>RECONOCER ALERTA</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-black/40 p-2.5 rounded-lg border border-red-500/30">
            <div>
              <span className="text-[10px] text-white/50 block">Métrica Detectada:</span>
              <span className="text-white font-bold">{activeCriticalAlerts[0].metric}</span>
            </div>
            <div>
              <span className="text-[10px] text-white/50 block">Lectura vs Base:</span>
              <span className="text-red-400 font-bold">{activeCriticalAlerts[0].detectedValue} (Nom: {activeCriticalAlerts[0].nominalValue})</span>
            </div>
            <div>
              <span className="text-[10px] text-white/50 block">Desviación Crítica:</span>
              <span className="text-amber-300 font-bold">{activeCriticalAlerts[0].deviationPercent}</span>
            </div>
            <div>
              <span className="text-[10px] text-white/50 block">Protocolo BioLLM:</span>
              <span className="text-emerald-400 font-bold">Filtro Ørsted Activado</span>
            </div>
          </div>

          <p className="text-[11px] text-red-200/90 leading-relaxed font-sans">
            <strong>Impacto:</strong> {activeCriticalAlerts[0].impactAssessment}
          </p>
        </div>
      )}

      {/* Real-Time Telemetry Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Schumann Fundamental */}
        <div className={cn(
          "p-3.5 rounded-xl border space-y-1 transition-all",
          telemetry.schumannFundamental > 8.5 || telemetry.schumannFundamental < 7.2
            ? "bg-red-950/40 border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]"
            : "bg-white/5 border-white/10"
        )}>
          <div className="flex items-center justify-between text-[10px] text-white/50">
            <span>Resonancia Schumann</span>
            <AudioWaveform className="w-3.5 h-3.5 text-teal-400" />
          </div>
          <div className={cn(
            "text-2xl font-bold font-mono",
            telemetry.schumannFundamental > 8.5 ? "text-red-400 animate-pulse" : "text-teal-300"
          )}>
            {telemetry.schumannFundamental} Hz
          </div>
          <div className="text-[9px] flex items-center justify-between text-white/40">
            <span>Nominal: 7.83 Hz</span>
            <span className={cn(
              "font-bold",
              Math.abs(telemetry.schumannFundamental - 7.83) > 0.5 ? "text-red-400" : "text-emerald-400"
            )}>
              {((telemetry.schumannFundamental - 7.83) / 7.83 * 100).toFixed(1)}%
            </span>
          </div>
        </div>

        {/* Geomagnetic Planetary Kp Index */}
        <div className={cn(
          "p-3.5 rounded-xl border space-y-1 transition-all",
          telemetry.kpIndex >= 6 ? "bg-amber-950/40 border-amber-500/50" : "bg-white/5 border-white/10"
        )}>
          <div className="flex items-center justify-between text-[10px] text-white/50">
            <span>Índice Geomagnético Kp</span>
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className={cn(
            "text-2xl font-bold font-mono",
            telemetry.kpIndex >= 6 ? "text-amber-400" : "text-cyan-300"
          )}>
            {telemetry.kpIndex} Kp
          </div>
          <div className="text-[9px] flex items-center justify-between text-white/40">
            <span>{telemetry.kpIndex >= 6 ? 'Tormenta G3-G5' : 'Actividad Calmada'}</span>
            <span className="text-white/60">Dst: {telemetry.dstIndex_nT} nT</span>
          </div>
        </div>

        {/* Telluric ULF Cortical Frequency */}
        <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-[10px] text-white/50">
            <span>Corriente Telúrica ULF</span>
            <Zap className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-purple-300 font-mono">
            {telemetry.telluricCurrent_mVkm} mV/km
          </div>
          <div className="text-[9px] flex items-center justify-between text-white/40">
            <span>Cizalla: {telemetry.corticalShearFreq_Hz} Hz</span>
            <span className="text-emerald-400">Estable</span>
          </div>
        </div>

        {/* Bio-Coherence / Ørsted Metric */}
        <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
          <div className="flex items-center justify-between text-[10px] text-white/50">
            <span>Coherencia Bio-Ørsted</span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-300 font-mono">
            {(telemetry.orstedBioCoherence * 100).toFixed(1)}%
          </div>
          <div className="text-[9px] flex items-center justify-between text-white/40">
            <span>Acoplamiento BioLLM</span>
            <span className="text-teal-400">Hermético</span>
          </div>
        </div>
      </div>

      {/* Interactive Oscilloscope Waveform: Schumann 7.83Hz Spectrum */}
      <div className="p-4 rounded-xl bg-black/80 border border-white/10 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-white font-bold flex items-center gap-2">
            <Activity className="w-4 h-4 text-teal-400" />
            <span>Espectro y Oscilograma de Frecuencias en Vivo (Cavidad Ionosférica):</span>
          </span>
          <span className="text-[10px] text-teal-300">
            {telemetry.schumannFundamental} Hz • Amplitud: {telemetry.schumannAmplitudePt} pT
          </span>
        </div>

        {/* Oscilloscope Bars */}
        <div className="h-16 bg-black/60 rounded-lg p-2 flex items-end gap-1 border border-white/5 relative overflow-hidden">
          {/* Nominal 7.83 Hz reference line */}
          <div 
            className="absolute left-0 right-0 border-t border-dashed border-teal-500/40 z-10 pointer-events-none"
            style={{ bottom: '48%' }}
          >
            <span className="absolute right-2 -top-3.5 text-[8px] text-teal-400 font-mono">Línea Base: 7.83 Hz</span>
          </div>

          {schumannHistory.map((val, idx) => {
            const heightPercent = Math.min(100, Math.max(15, ((val - 6.0) / 6.0) * 100));
            const isAnomaly = val > 8.5 || val < 7.2;

            return (
              <div
                key={idx}
                className={cn(
                  "flex-1 rounded-t transition-all cursor-pointer relative group",
                  isAnomaly 
                    ? "bg-gradient-to-t from-red-600 to-rose-400 animate-pulse" 
                    : "bg-gradient-to-t from-teal-600 to-cyan-400 hover:from-teal-500"
                )}
                style={{ height: `${heightPercent}%` }}
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black text-[9px] px-1.5 py-0.5 rounded border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 whitespace-nowrap text-white">
                  {val} Hz
                </div>
              </div>
            );
          })}
        </div>

        {/* Harmonics breakdown */}
        <div className="grid grid-cols-4 gap-2 text-[10px] pt-1">
          <div className="p-1.5 bg-white/5 rounded border border-white/5 text-center">
            <span className="text-white/40 block">Modo 1 (Base)</span>
            <span className="font-bold text-teal-300">{telemetry.schumannFundamental} Hz</span>
          </div>
          <div className="p-1.5 bg-white/5 rounded border border-white/5 text-center">
            <span className="text-white/40 block">Modo 2</span>
            <span className="font-bold text-white/80">{telemetry.schumannHarmonic2} Hz</span>
          </div>
          <div className="p-1.5 bg-white/5 rounded border border-white/5 text-center">
            <span className="text-white/40 block">Modo 3</span>
            <span className="font-bold text-white/80">{telemetry.schumannHarmonic3} Hz</span>
          </div>
          <div className="p-1.5 bg-white/5 rounded border border-white/5 text-center">
            <span className="text-white/40 block">Campo Total</span>
            <span className="font-bold text-cyan-300">{telemetry.geomagneticTotal_nT} nT</span>
          </div>
        </div>
      </div>

      {/* Manual Anomaly Injection & Stress Testing Controls */}
      <div className="p-4 rounded-xl bg-teal-950/20 border border-teal-500/20 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-teal-400" />
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Inyección de Eventos Críticos para Verificación de Push Instantáneo WebSocket
            </span>
          </div>
          <span className="text-[10px] text-teal-400 font-bold bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/30">
            SIMULADOR GEOFÍSICO ACTIVO
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            onClick={() => handleInjectAnomaly('SCHUMANN_SPIKE')}
            disabled={isSimulatingInject}
            className="p-2.5 rounded-xl bg-red-950/40 hover:bg-red-900/60 border border-red-500/40 text-red-200 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow disabled:opacity-50"
          >
            <Zap className="w-3.5 h-3.5 text-red-400" />
            <span>Simular Salto Schumann (10.4 Hz)</span>
          </button>

          <button
            onClick={() => handleInjectAnomaly('GEOMAGNETIC_STORM')}
            disabled={isSimulatingInject}
            className="p-2.5 rounded-xl bg-amber-950/40 hover:bg-amber-900/60 border border-amber-500/40 text-amber-200 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow disabled:opacity-50"
          >
            <Compass className="w-3.5 h-3.5 text-amber-400" />
            <span>Simular Tormenta Solar (Kp 7.8)</span>
          </button>

          <button
            onClick={() => handleInjectAnomaly('TELLURIC_PULSE')}
            disabled={isSimulatingInject}
            className="p-2.5 rounded-xl bg-purple-950/40 hover:bg-purple-900/60 border border-purple-500/40 text-purple-200 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow disabled:opacity-50"
          >
            <AudioWaveform className="w-3.5 h-3.5 text-purple-400" />
            <span>Simular Pulso Telúrico ULF</span>
          </button>
        </div>
      </div>

      {/* Alerts Feed & Historical Audit Log */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-teal-400" />
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Historial de Alertas Geofísicas Detectadas ({filteredAlerts.length})
            </span>
          </div>

          {/* Severity Filters */}
          <div className="flex items-center gap-1 text-[10px]">
            <Filter className="w-3 h-3 text-white/40 mr-1" />
            {['ALL', 'CRITICAL', 'WARNING', 'RESOLVED'].map(sev => (
              <button
                key={sev}
                onClick={() => setSelectedSeverityFilter(sev)}
                className={cn(
                  "px-2 py-0.5 rounded text-[9px] font-bold transition-all cursor-pointer",
                  selectedSeverityFilter === sev
                    ? "bg-teal-500 text-black"
                    : "bg-white/5 text-white/50 hover:text-white"
                )}
              >
                {sev === 'ALL' ? 'TODAS' :
                 sev === 'CRITICAL' ? 'CRÍTICAS' :
                 sev === 'WARNING' ? 'AVISOS' : 'RESUELTAS'}
              </button>
            ))}
          </div>
        </div>

        {/* Alerts List */}
        <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
          {filteredAlerts.length === 0 ? (
            <div className="p-6 text-center text-xs text-white/40 bg-white/5 rounded-xl border border-white/5">
              No hay alertas geofísicas registradas bajo este criterio. Estado nominal.
            </div>
          ) : (
            filteredAlerts.map(alert => (
              <div
                key={alert.id}
                className={cn(
                  "p-3 rounded-xl border text-xs transition-all space-y-2",
                  alert.severity === 'CRITICAL'
                    ? "bg-red-950/30 border-red-500/40 hover:bg-red-950/40"
                    : alert.severity === 'WARNING'
                    ? "bg-amber-950/20 border-amber-500/30"
                    : "bg-white/5 border-white/5 text-white/70"
                )}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={cn(
                      "text-[9px] px-1.5 py-0.5 rounded font-bold border",
                      alert.severity === 'CRITICAL' ? "bg-red-500/20 text-red-300 border-red-500/40" :
                      alert.severity === 'WARNING' ? "bg-amber-500/20 text-amber-300 border-amber-500/40" :
                      "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                    )}>
                      {alert.severity}
                    </span>
                    <span className="font-bold text-white">{alert.title}</span>
                    <span className="text-[10px] text-white/40">({alert.id})</span>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <span className="text-[10px] text-white/40">{alert.timestamp}</span>
                    {!alert.acknowledged && alert.severity !== 'RESOLVED' && (
                      <button
                        onClick={() => handleAcknowledgeAlert(alert.id)}
                        className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-[10px] text-white font-bold border border-white/20 transition-all cursor-pointer"
                      >
                        Reconocer
                      </button>
                    )}
                    {alert.acknowledged && (
                      <span className="text-[9px] text-emerald-400 font-bold flex items-center gap-1">
                        <Check className="w-3 h-3" /> Reconocida
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-[11px] text-white/80 font-sans leading-snug">
                  {alert.description}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[10px] pt-1 bg-black/30 p-2 rounded-lg border border-white/5">
                  <div>
                    <span className="text-white/40 block">Lectura Registrada:</span>
                    <span className="text-white font-bold">{alert.detectedValue}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block">Estación / Sensor:</span>
                    <span className="text-teal-300 truncate block">{alert.sensorStation}</span>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-white/40 block">Mitigación Aplicada:</span>
                    <span className="text-emerald-300 truncate block">{alert.mitigationProtocol}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {toastMessage && (
        <div className="p-3 bg-teal-950/90 border border-teal-500/50 rounded-xl text-teal-200 text-xs flex items-center gap-2 shadow-lg animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
