import React, { useState, useEffect, useCallback } from 'react';
import {
  Sliders,
  Shield,
  KeyRound,
  Network,
  Trash2,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Zap
} from 'lucide-react';
import { cn } from '../lib/utils';
import { safeJson } from './reynax/types';
import type {
  LuminaxMirrorDashboardState,
  MirrorReflectionOutcome
} from '../server/luminaxMirrorEngine';

type MirrorTabId = 'MIRROR_FILTER' | 'TTL_BUS' | 'INDIEAUTH_ZK' | 'SWARM_ROADMAP';

const MIRROR_ROADMAP = [
  {
    id: 1,
    title: 'Despliegue del motor de filtrado de frecuencia en la capa de ingreso',
    detail: 'Compuerta activa de pasa-banda y atenuación de ruido antes de tocar memoria de aplicación.'
  },
  {
    id: 2,
    title: 'Configuración del pipeline de procesamiento efímero en memoria',
    detail: 'Aislamiento volátil con limpieza zero-fill de buffers tras cada reflexión espejo.'
  },
  {
    id: 3,
    title: 'Implementación del protocolo de autenticación soberana mediante llaves públicas Ed25519',
    detail: 'Desafíos IndieAuth firmados sin contraseñas ni correlación de perfiles personales.'
  },
  {
    id: 4,
    title: 'Integración del bus de datos distribuido con purga automática (TTL-based)',
    detail: 'Expiración determinista en segundos de metadatos transitorios sin escritura en disco.'
  },
  {
    id: 5,
    title: 'Auditoría de nodos de red para asegurar la transparencia de la Privacidad Ética',
    detail: 'Verificación continua de cero retención de intenciones en los nodos del enjambre edge.'
  }
];

export const LuminaxMirrorEngine: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MirrorTabId>('MIRROR_FILTER');
  const [state, setState] = useState<LuminaxMirrorDashboardState | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Filter tuning local controls
  const [frequencyHz, setFrequencyHz] = useState<number>(432);
  const [bandpassWidthHz, setBandpassWidthHz] = useState<number>(36);
  const [noiseFloorDb, setNoiseFloorDb] = useState<number>(-48);
  const [ttlSeconds, setTtlSeconds] = useState<number>(30);
  const [antiNoiseShield, setAntiNoiseShield] = useState<boolean>(true);

  // Ephemeral input signal (never saved to disk/DB; cleared right after reflection)
  const [signalInput, setSignalInput] = useState<string>('');
  const [lastOutcome, setLastOutcome] = useState<MirrorReflectionOutcome | null>(null);

  // IndieAuth Ed25519 verification result
  const [challengeInput, setChallengeInput] = useState<string>('');
  const [authVerifyResult, setAuthVerifyResult] = useState<{
    challenge: string;
    signatureHex: string;
    verified: boolean;
  } | null>(null);

  const loadState = useCallback(async (syncInputs = false) => {
    try {
      const res = await fetch('/api/mirror-engine/state');
      const data = await safeJson<{ success: boolean; state: LuminaxMirrorDashboardState }>(res);
      setState(data.state);
      if (syncInputs) {
        setFrequencyHz(data.state.config.frequencyHz);
        setBandpassWidthHz(data.state.config.bandpassWidthHz);
        setNoiseFloorDb(data.state.config.noiseFloorDb);
        setTtlSeconds(data.state.config.ttlSeconds);
        setAntiNoiseShield(data.state.config.antiNoiseShieldEnabled);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error cargando Luminax Mirror Engine.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadState(true);
  }, [loadState]);

  // Refresh active TTL slot counters only when viewing TTL_BUS and slots exist
  useEffect(() => {
    if (activeTab !== 'TTL_BUS' || !state || state.activeSlots.length === 0) return;
    const timer = setInterval(() => {
      void loadState(false);
    }, 2000);
    return () => clearInterval(timer);
  }, [activeTab, state?.activeSlots.length, loadState]);

  const handleSaveConfig = async () => {
    setBusyAction('CONFIG');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/mirror-engine/config', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          frequencyHz,
          bandpassWidthHz,
          noiseFloorDb,
          ttlSeconds,
          antiNoiseShieldEnabled: antiNoiseShield
        })
      });
      const data = await safeJson<{ success: boolean; state: LuminaxMirrorDashboardState }>(res);
      setState(data.state);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error actualizando filtro de frecuencia.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleReflectSignal = async (simulateNoiseAttack = false) => {
    setBusyAction(simulateNoiseAttack ? 'NOISE_ATTACK' : 'REFLECT');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/mirror-engine/reflect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          signal: simulateNoiseAttack ? '' : signalInput,
          simulateNoiseAttack
        })
      });
      const data = await safeJson<{
        success: boolean;
        outcome: MirrorReflectionOutcome;
        state: LuminaxMirrorDashboardState;
      }>(res);
      setLastOutcome(data.outcome);
      setState(data.state);
      if (!simulateNoiseAttack) {
        // Mirror Principle: clear plaintext input in client immediately after reflection
        setSignalInput('');
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error procesando señal efímera.');
    } finally {
      setBusyAction(null);
    }
  };

  const handlePurgeRam = async () => {
    setBusyAction('PURGE');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/mirror-engine/purge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const data = await safeJson<{ success: boolean; state: LuminaxMirrorDashboardState }>(res);
      setState(data.state);
      setLastOutcome(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error purgando memoria.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleVerifyIndieAuth = async () => {
    setBusyAction('INDIEAUTH');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/mirror-engine/indieauth/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(challengeInput.trim() ? { challenge: challengeInput } : {})
      });
      const data = await safeJson<{
        success: boolean;
        challenge: string;
        signatureHex: string;
        verified: boolean;
        state: LuminaxMirrorDashboardState;
      }>(res);
      setAuthVerifyResult({
        challenge: data.challenge,
        signatureHex: data.signatureHex,
        verified: data.verified
      });
      setState(data.state);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error verificando firma Ed25519.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleAuditNodes = async () => {
    setBusyAction('AUDIT_NODES');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/mirror-engine/nodes/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const data = await safeJson<{ success: boolean; state: LuminaxMirrorDashboardState }>(res);
      setState(data.state);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error auditando nodos edge.');
    } finally {
      setBusyAction(null);
    }
  };

  const tabs: Array<{
    id: MirrorTabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'MIRROR_FILTER', label: 'Filtro Activo & Espejo E2EE', icon: Sliders },
    { id: 'TTL_BUS', label: 'Bus Efímero TTL', icon: Zap },
    { id: 'INDIEAUTH_ZK', label: 'IndieAuth Ed25519 & Métricas ZK', icon: KeyRound },
    { id: 'SWARM_ROADMAP', label: 'Enjambre Edge & Ruta', icon: Network }
  ];

  return (
    <div
      id="luminax-mirror-engine"
      className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 md:p-6 text-slate-100 space-y-5"
    >
      {/* Header */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">
              Luminax Mirror Engine
            </h2>
            <p className="text-xs text-slate-400">
              Procesamiento in-memory sin retención de intenciones · Cifrado espejo AES-256-GCM · IndieAuth Ed25519 · Purga TTL.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleReflectSignal(true)}
            disabled={busyAction === 'NOISE_ATTACK' || loading}
            className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            Simular Ataque de Ruido
          </button>

          <button
            type="button"
            onClick={handlePurgeRam}
            disabled={busyAction === 'PURGE' || loading}
            className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Purgar RAM Ahora</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-700/70 text-rose-200 text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* KPI Strip */}
      {loading || !state ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 rounded-xl bg-slate-900/60 border border-slate-800 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Retención de Intenciones en Disco</div>
            <div className="text-xl font-bold font-mono tabular-nums text-emerald-400">
              {state.zkCounters.diskWritesIntentBytes} Bytes
            </div>
            <div className="text-[11px] text-slate-500 font-mono">
              Principio del Espejo Activo
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Slots Volátiles / Purgados TTL</div>
            <div className="text-xl font-bold font-mono tabular-nums text-cyan-300">
              {state.zkCounters.activeRamSlots} en RAM · {state.zkCounters.purgedExpiredCount} purgados
            </div>
            <div className="text-[11px] text-slate-500 font-mono tabular-nums">
              TTL base: {state.config.ttlSeconds}s · {state.zkCounters.totalProcessedPulses} pulsos
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Filtro de Frecuencia</div>
            <div className="text-xl font-bold font-mono tabular-nums text-white">
              {state.config.frequencyHz} Hz (±{state.config.bandpassWidthHz} Hz)
            </div>
            <div className="text-[11px] text-slate-500 font-mono tabular-nums">
              Piso de ruido: {state.config.noiseFloorDb} dB
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Ataques de Ruido Neutralizados</div>
            <div className="text-xl font-bold font-mono tabular-nums text-amber-300">
              {state.zkCounters.noiseAttacksNeutralized}
            </div>
            <div className="text-[11px] text-slate-500 font-mono">
              Escudo anti-inyección: {state.config.antiNoiseShieldEnabled ? 'Activo' : 'Desactivado'}
            </div>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800/80 pb-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'px-3.5 py-2 rounded-lg text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer border whitespace-nowrap shrink-0',
                isActive
                  ? 'bg-cyan-950/70 border-cyan-500/70 text-cyan-200 font-semibold'
                  : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              )}
            >
              <Icon className={cn('w-3.5 h-3.5', isActive ? 'text-cyan-400' : 'text-slate-500')} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: ACTIVE FREQUENCY FILTER & EPHEMERAL MIRROR REFLECTION */}
      {activeTab === 'MIRROR_FILTER' && state && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4 text-xs">
            <div className="border-b border-slate-800 pb-2">
              <h3 className="text-sm font-semibold text-white">
                Calibración del Filtro de Frecuencia Activo
              </h3>
              <p className="text-slate-400">
                Regula el ancho de banda, umbral de ruido y expiración TTL en RAM.
              </p>
            </div>

            <label className="block space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-300">Frecuencia Portadora</span>
                <span className="font-mono tabular-nums text-cyan-300">{frequencyHz} Hz</span>
              </div>
              <input
                type="range"
                min={40}
                max={1200}
                step={4}
                value={frequencyHz}
                onChange={(e) => setFrequencyHz(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
            </label>

            <label className="block space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-300">Ancho de Pasa-Banda</span>
                <span className="font-mono tabular-nums text-slate-200">±{bandpassWidthHz} Hz</span>
              </div>
              <input
                type="range"
                min={8}
                max={180}
                step={2}
                value={bandpassWidthHz}
                onChange={(e) => setBandpassWidthHz(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
            </label>

            <label className="block space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-300">Piso de Atenuación de Ruido</span>
                <span className="font-mono tabular-nums text-amber-300">{noiseFloorDb} dB</span>
              </div>
              <input
                type="range"
                min={-80}
                max={-15}
                step={1}
                value={noiseFloorDb}
                onChange={(e) => setNoiseFloorDb(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </label>

            <label className="block space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-300">Expiración Automática en RAM (TTL)</span>
                <span className="font-mono tabular-nums text-emerald-400">{ttlSeconds} s</span>
              </div>
              <input
                type="range"
                min={5}
                max={120}
                step={5}
                value={ttlSeconds}
                onChange={(e) => setTtlSeconds(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </label>

            <label className="flex items-center gap-2 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={antiNoiseShield}
                onChange={(e) => setAntiNoiseShield(e.target.checked)}
                className="accent-cyan-500"
              />
              <span className="text-slate-300">
                Escudo resiliente ante inyección de ruido sintético
              </span>
            </label>

            <button
              type="button"
              onClick={handleSaveConfig}
              disabled={busyAction === 'CONFIG'}
              className="w-full py-2 px-4 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium cursor-pointer"
            >
              {busyAction === 'CONFIG' ? 'Aplicando…' : 'Aplicar Parámetros del Filtro'}
            </button>
          </div>

          <div className="lg:col-span-7 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4 text-xs">
            <div className="border-b border-slate-800 pb-2">
              <h3 className="text-sm font-semibold text-white">
                Cámara de Reflexión Efímera (Cifrado Espejo E2EE)
              </h3>
              <p className="text-slate-400">
                Tu entrada se cifra con clave AES-256-GCM de un solo uso, se limpia con zero-fill en RAM y jamás se almacena.
              </p>
            </div>

            <textarea
              rows={3}
              value={signalInput}
              onChange={(e) => setSignalInput(e.target.value)}
              placeholder="Escribe una señal o eco temporal para procesar en memoria sin persistencia…"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 placeholder:text-slate-500"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono text-slate-500">
                Al reflejar, el texto plano local se limpia automáticamente.
              </span>
              <button
                type="button"
                disabled={busyAction === 'REFLECT' || !signalInput.trim()}
                onClick={() => handleReflectSignal(false)}
                className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-semibold cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-40"
              >
                {busyAction === 'REFLECT' ? 'Procesando…' : 'Reflejar en Espejo E2EE'}
              </button>
            </div>

            {lastOutcome && (
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2 font-mono">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-white font-semibold">
                    {lastOutcome.slot.slotId} · {lastOutcome.noiseAssessment}
                  </span>
                  <span className="text-emerald-400">
                    TTL {lastOutcome.slot.ttlRemainingSeconds}s · {lastOutcome.slot.cipherBytes} B
                  </span>
                </div>
                <div className="text-[11px] text-slate-300 font-sans">{lastOutcome.mirrorGuarantee}</div>
                <div className="text-[10px] text-cyan-300 break-all">
                  Digest SHA-256: {lastOutcome.mirroredDigestSha256}
                </div>
                <div className="text-[10px] text-slate-400 break-all">
                  Ciphertext Preview: {lastOutcome.ciphertextPreviewHex}… · AuthTag: {lastOutcome.slot.authTagHex}
                </div>
                <div className="text-[10px] text-amber-300 break-all">
                  Firma Ed25519: {lastOutcome.slot.ed25519SignatureHex.slice(0, 64)}…
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: TTL EPHEMERAL BUS */}
      {activeTab === 'TTL_BUS' && state && (
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-white">
                Bus Volátil con Purga Automática Basada en TTL ({state.activeSlots.length} activos)
              </h3>
              <p className="text-xs text-slate-400">
                Solo existen metadatos criptográficos transitorios mientras dura el TTL; ningún texto ni intención se retiene.
              </p>
            </div>
            <button
              type="button"
              onClick={() => loadState(false)}
              className="px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-xs text-slate-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refrescar Bus</span>
            </button>
          </div>

          {state.activeSlots.length === 0 ? (
            <div className="py-8 text-center space-y-2 text-xs text-slate-400">
              <p>La memoria volátil del bus está completamente vacía (0 slots activos).</p>
              <button
                type="button"
                onClick={() => setActiveTab('MIRROR_FILTER')}
                className="px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-semibold cursor-pointer"
              >
                Procesar Señal Efímera
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 pr-3">Slot RAM</th>
                    <th className="py-2 px-3 text-right">Frecuencia</th>
                    <th className="py-2 px-3 text-right">Cifrado</th>
                    <th className="py-2 px-3 text-right">Ruido</th>
                    <th className="py-2 px-3 text-right">Atenuación</th>
                    <th className="py-2 px-3 text-right">TTL Restante</th>
                    <th className="py-2 pl-3 text-right">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {state.activeSlots.map((slot) => (
                    <tr key={slot.slotId}>
                      <td className="py-2 pr-3 text-white font-semibold">{slot.slotId}</td>
                      <td className="py-2 px-3 text-right text-cyan-300">{slot.frequencyHz} Hz</td>
                      <td className="py-2 px-3 text-right text-slate-200">{slot.cipherBytes} B</td>
                      <td className="py-2 px-3 text-right text-slate-300">{slot.noiseScore}</td>
                      <td className="py-2 px-3 text-right text-amber-300">-{slot.attenuationDb} dB</td>
                      <td className="py-2 px-3 text-right text-emerald-400">
                        {slot.ttlRemainingSeconds} s
                      </td>
                      <td className="py-2 pl-3 text-right">
                        <span
                          className={
                            slot.attackNeutralized ? 'text-amber-300 font-semibold' : 'text-emerald-400'
                          }
                        >
                          {slot.attackNeutralized ? 'AISLADO' : 'EFÍMERO OK'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: INDIEAUTH ED25519 & ZERO-KNOWLEDGE METRICS */}
      {activeTab === 'INDIEAUTH_ZK' && state && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3 text-xs">
            <h3 className="text-sm font-semibold text-white border-b border-slate-800 pb-2">
              Identidad Soberana IndieAuth (Ed25519)
            </h3>
            <div className="space-y-1 font-mono">
              <div className="text-slate-400">URI Soberana:</div>
              <div className="text-cyan-300">{state.indieAuth.meUri}</div>
            </div>
            <div className="space-y-1 font-mono">
              <div className="text-slate-400">Llave Pública Ed25519 (SPKI Base64Url):</div>
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-200 break-all">
                {state.indieAuth.publicKeyBase64Url}
              </div>
            </div>
            <div className="space-y-1 font-mono">
              <div className="text-slate-400">Huella SHA-256:</div>
              <div className="text-[11px] text-emerald-400 break-all">
                {state.indieAuth.keyFingerprintSha256}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <input
                type="text"
                value={challengeInput}
                onChange={(e) => setChallengeInput(e.target.value)}
                placeholder="Desafío IndieAuth opcional…"
                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white"
              />
              <button
                type="button"
                onClick={handleVerifyIndieAuth}
                disabled={busyAction === 'INDIEAUTH'}
                className="px-4 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-semibold cursor-pointer whitespace-nowrap shrink-0"
              >
                Firmar y Verificar Ed25519
              </button>
            </div>

            {authVerifyResult && (
              <div className="p-3 rounded-lg bg-slate-950 border border-emerald-700/50 space-y-1 font-mono text-[11px]">
                <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Firma Ed25519 Verificada: {authVerifyResult.verified ? 'VÁLIDA' : 'INVÁLIDA'}</span>
                </div>
                <div className="text-slate-400 break-all">Challenge: {authVerifyResult.challenge}</div>
                <div className="text-cyan-300 break-all">Sig: {authVerifyResult.signatureHex}</div>
              </div>
            )}
          </div>

          <div className="lg:col-span-6 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <h3 className="text-sm font-semibold text-white border-b border-slate-800 pb-2">
              Zero-Knowledge Logging (Métricas del Sistema · 0 Bytes PII)
            </h3>
            <div className="divide-y divide-slate-800/80 max-h-80 overflow-y-auto">
              {state.zkLogs.map((log) => (
                <div key={log.id} className="py-2 text-xs space-y-0.5">
                  <div className="flex items-center justify-between font-mono">
                    <span className="text-cyan-300 font-semibold">{log.metricEvent}</span>
                    <span className="text-slate-500 tabular-nums">
                      {new Date(log.timestamp).toLocaleTimeString('es-ES', { hour12: false })}
                    </span>
                  </div>
                  <div className="text-slate-300">{log.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SWARM EDGE AUDIT & ROADMAP */}
      {activeTab === 'SWARM_ROADMAP' && state && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="text-sm font-semibold text-white">
                Auditoría de Nodos de Enjambre Edge (Privacidad Ética)
              </h3>
              <button
                type="button"
                onClick={handleAuditNodes}
                disabled={busyAction === 'AUDIT_NODES'}
                className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
              >
                {busyAction === 'AUDIT_NODES' ? 'Auditando…' : 'Auditar Nodos Edge'}
              </button>
            </div>

            <div className="divide-y divide-slate-800/80">
              {state.swarmNodes.map((node) => (
                <div
                  key={node.nodeId}
                  className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-semibold text-white">{node.nodeId}</div>
                    <div className="text-[11px] font-mono text-slate-400">
                      {node.region} · {node.runtime}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 font-mono tabular-nums text-[11px]">
                    <span className="text-cyan-300">{node.latencyMs} ms</span>
                    <span className="text-emerald-400">Disco: {node.diskRetentionBytes} B</span>
                    <span className="text-slate-300">
                      {node.ed25519Verified ? 'Ed25519 OK' : 'Pendiente'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <h3 className="text-sm font-semibold text-white border-b border-slate-800 pb-2">
              Hoja de Ruta Luminax Mirror Engine (5 Fases)
            </h3>
            <div className="space-y-3">
              {MIRROR_ROADMAP.map((item) => (
                <div key={item.id} className="flex items-start gap-3 text-xs">
                  <span className="font-mono tabular-nums font-bold text-cyan-400 pt-0.5">
                    0{item.id}.
                  </span>
                  <div className="space-y-0.5">
                    <div className="font-semibold text-white">{item.title}</div>
                    <p className="text-slate-400 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
