import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Globe,
  Activity,
  Waves,
  Wind,
  Sliders,
  ShieldCheck,
  RefreshCw,
  Download,
  AlertTriangle,
  CheckCircle2,
  Compass,
  Radio
} from 'lucide-react';
import { cn } from '../lib/utils';
import { safeJson } from './reynax/types';
import type {
  GaiaOraculoState,
  PlanetaryDomain,
  PlanetaryHeatmapCell
} from '../server/gaiaOraculoEngine';

type GaiaTabId = 'HEATMAP_ORACULO' | 'SYSTEMIC_DOMAINS' | 'FREQUENCY_ALERTS' | 'ZKP_ROADMAP';

const GAIA_ROADMAP = [
  {
    id: 1,
    title: 'Ingesta de datos brutos de sensores geológicos y climáticos en bus distribuido',
    detail: 'Normalización continua de flujos satelitales InSAR, altimetría oceánica y sondeos atmosféricos.'
  },
  {
    id: 2,
    title: 'Normalización de variables en motor sistémico bajo la visión Lumina',
    detail: 'Estandarización de tensiones tectónicas, anomalías térmicas y gradientes barométricos en PostGIS.'
  },
  {
    id: 3,
    title: 'Modelos no supervisados para detectar correlaciones en la dinámica planetaria',
    detail: 'Agrupamiento por densidad energética y distancia Z-score entre dominios acoplados.'
  },
  {
    id: 4,
    title: 'Visualización interactiva de salud planetaria sin dejar rastro',
    detail: 'Núcleo de Espejo Etéreo con 0 bytes de identidad persistida en disco o base de datos.'
  },
  {
    id: 5,
    title: 'Entrega de alertas predictivas personalizadas mediante Filtro de Frecuencia',
    detail: 'Sintonización en memoria de banda Hz, dominios activos y umbral de riesgo.'
  }
];

function domainLabel(domain: PlanetaryDomain): string {
  if (domain === 'TECTONIC') return 'Tectónico';
  if (domain === 'OCEANIC') return 'Oceánico';
  return 'Atmosférico';
}

function heatCellClasses(riskPct: number): string {
  if (riskPct >= 78) return 'bg-rose-950/60 border-rose-700/80 text-rose-100';
  if (riskPct >= 62) return 'bg-amber-950/55 border-amber-700/75 text-amber-100';
  if (riskPct >= 45) return 'bg-cyan-950/50 border-cyan-800/70 text-cyan-100';
  return 'bg-emerald-950/45 border-emerald-800/70 text-emerald-100';
}

export const ProyectoGaiaOraculo: React.FC = () => {
  const [activeTab, setActiveTab] = useState<GaiaTabId>('HEATMAP_ORACULO');
  const [state, setState] = useState<GaiaOraculoState | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [selectedCellId, setSelectedCellId] = useState<string>('G-17');
  const [minHz, setMinHz] = useState<number>(4);
  const [maxHz, setMaxHz] = useState<number>(45);
  const [thresholdPct, setThresholdPct] = useState<number>(62);
  const [activeDomains, setActiveDomains] = useState<PlanetaryDomain[]>([
    'TECTONIC',
    'OCEANIC',
    'ATMOSPHERIC'
  ]);
  const [hoveredSpectrumIdx, setHoveredSpectrumIdx] = useState<number | null>(null);

  const loadState = useCallback(async (syncControls = false) => {
    setErrorMsg(null);
    try {
      const res = await fetch('/api/gaia-oraculo/state');
      const data = await safeJson<{ success: boolean; state: GaiaOraculoState }>(res);
      setState(data.state);
      if (syncControls) {
        setMinHz(data.state.filter.minFrequencyHz);
        setMaxHz(data.state.filter.maxFrequencyHz);
        setThresholdPct(data.state.filter.alertThresholdPct);
        setActiveDomains(data.state.filter.activeDomains);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error cargando Proyecto Gaia Oráculo.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadState(true);
  }, [loadState]);

  const handleSatellitePulse = async () => {
    setBusyAction('PULSE');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/gaia-oraculo/pulse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const data = await safeJson<{ success: boolean; state: GaiaOraculoState }>(res);
      setState(data.state);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error ingiriendo pulso satelital.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleApplyFrequencyFilter = async () => {
    setBusyAction('FILTER');
    setErrorMsg(null);
    try {
      const boundedMax = Math.max(minHz + 1, maxHz);
      setMaxHz(boundedMax);
      const res = await fetch('/api/gaia-oraculo/filter', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          minFrequencyHz: minHz,
          maxFrequencyHz: boundedMax,
          alertThresholdPct: thresholdPct,
          activeDomains
        })
      });
      const data = await safeJson<{ success: boolean; state: GaiaOraculoState }>(res);
      setState(data.state);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error aplicando Filtro de Frecuencia.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleAttestZkp = async () => {
    setBusyAction('ZKP');
    setErrorMsg(null);
    try {
      const res = await fetch('/api/gaia-oraculo/zkp/attest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const data = await safeJson<{ success: boolean; state: GaiaOraculoState }>(res);
      setState(data.state);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error verificando prueba ZKP.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleToggleDomain = (domain: PlanetaryDomain) => {
    setActiveDomains((prev) => {
      if (prev.includes(domain)) {
        return prev.length > 1 ? prev.filter((d) => d !== domain) : prev;
      }
      return [...prev, domain];
    });
  };

  const handleExportSnapshot = () => {
    if (!state) return;
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gaia-oraculo-pulso-${state.pulseSequence}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const selectedCell: PlanetaryHeatmapCell | null = useMemo(() => {
    if (!state) return null;
    return (
      state.heatmapCells.find((c) => c.cellId === selectedCellId) ??
      state.heatmapCells[0] ??
      null
    );
  }, [state, selectedCellId]);

  const svgPoints = useMemo(() => {
    if (!state || state.spectrumSeries.length === 0) return null;
    const width = 560;
    const height = 170;
    const padX = 24;
    const padY = 18;
    const plotW = width - padX * 2;
    const plotH = height - padY * 2;
    const len = state.spectrumSeries.length;

    const mapSeries = (getter: (pt: GaiaOraculoState['spectrumSeries'][number]) => number) =>
      state.spectrumSeries
        .map((pt, idx) => {
          const x = padX + (idx / Math.max(1, len - 1)) * plotW;
          const y = padY + (1 - getter(pt)) * plotH;
          return `${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(' ');

    return {
      width,
      height,
      padX,
      padY,
      plotW,
      plotH,
      tectonicLine: mapSeries((p) => p.tectonicAmp),
      oceanicLine: mapSeries((p) => p.oceanicAmp),
      atmosphericLine: mapSeries((p) => p.atmosphericAmp)
    };
  }, [state]);

  const tabs: Array<{
    id: GaiaTabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'HEATMAP_ORACULO', label: 'Mapa Predictivo (ML)', icon: Compass },
    { id: 'SYSTEMIC_DOMAINS', label: 'Modelado Tectónico / Oceánico / Atmosférico', icon: Activity },
    { id: 'FREQUENCY_ALERTS', label: 'Filtro de Frecuencia & Alertas', icon: Sliders },
    { id: 'ZKP_ROADMAP', label: 'Espejo Etéreo (ZKP) & Ruta', icon: ShieldCheck }
  ];

  return (
    <div
      id="proyecto-gaia-oraculo"
      className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 md:p-6 text-slate-100 space-y-5"
    >
      {/* Header */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">
              Proyecto Gaia Oráculo
            </h2>
            <p className="text-xs text-slate-400">
              Telemetría satelital planetaria · Modelado tectónico, oceánico y atmosférico · Espejo Etéreo ZKP sin retención de identidad.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleSatellitePulse}
            disabled={busyAction === 'PULSE' || loading}
            className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            <RefreshCw className={cn('w-3.5 h-3.5', busyAction === 'PULSE' && 'animate-spin')} />
            <span>{busyAction === 'PULSE' ? 'Ingiriendo…' : 'Ingestar Pulso Satelital'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportSnapshot}
            disabled={!state}
            className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" />
            <span>Exportar Telemetría</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-700/70 text-rose-200 text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Primary KPI Strip */}
      {loading || !state ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 rounded-xl bg-slate-900/60 border border-slate-800 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Índice de Salud Planetaria</div>
            <div className="text-xl font-bold font-mono tabular-nums text-emerald-400">
              {state.planetaryHealthPct}%
            </div>
            <div className="text-[11px] text-slate-500 font-mono tabular-nums">
              Acoplamiento sistémico: {state.summary.crossDomainCouplingPct}% · Pulso #{state.pulseSequence}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Alertas en Banda ({state.filter.minFrequencyHz}–{state.filter.maxFrequencyHz} Hz)</div>
            <div className="text-xl font-bold font-mono tabular-nums text-amber-300">
              {state.summary.alertsMatchingFilter} activas ({state.summary.criticalAlertsCount} críticas)
            </div>
            <div className="text-[11px] text-slate-500 font-mono tabular-nums">
              Umbral filtro: {state.filter.alertThresholdPct}% · |Z| medio {state.summary.meanAnomalyZScore}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Resonancia Base Schumann</div>
            <div className="text-xl font-bold font-mono tabular-nums text-cyan-300">
              {state.schumannBaseHz} Hz
            </div>
            <div className="text-[11px] text-slate-500 font-mono">
              InSAR · Jason-CS · GOES-19
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Privacidad Espejo Etéreo (ZKP)</div>
            <div className="text-xl font-bold font-mono tabular-nums text-white">
              {state.summary.identityRetentionBytes} Bytes PII
            </div>
            <div className="text-[11px] text-slate-500 font-mono">
              Ed25519 efímero verificado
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

      {/* TAB 1: PREDICTIVE HEATMAP & CELL INSPECTOR */}
      {activeTab === 'HEATMAP_ORACULO' && state && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <div className="xl:col-span-8 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs">
              <div className="text-slate-300 font-medium">
                Mapa de Calor Predictivo (24 Celdas Planetarias · Clustering No Supervisado)
              </div>
              <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400">
                <span>&lt;45% Nominal</span>
                <span aria-hidden="true">·</span>
                <span>62–77% Elevado</span>
                <span aria-hidden="true">·</span>
                <span>≥78% Crítico</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              {state.heatmapCells.map((cell) => {
                const inBand = cell.matchesFrequencyBand;
                const isSelected = selectedCell?.cellId === cell.cellId;
                return (
                  <button
                    key={cell.cellId}
                    type="button"
                    onClick={() => setSelectedCellId(cell.cellId)}
                    className={cn(
                      'p-2.5 rounded-xl border text-left transition-colors cursor-pointer space-y-1',
                      heatCellClasses(cell.predictiveRiskPct),
                      isSelected && 'ring-2 ring-cyan-400',
                      !inBand && 'opacity-35'
                    )}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                      <span className="font-bold">{cell.cellId}</span>
                      <span>{cell.frequencyHz}Hz</span>
                    </div>
                    <div className="text-sm font-bold font-mono tabular-nums text-white">
                      {cell.predictiveRiskPct}%
                    </div>
                    <div className="text-[10px] truncate opacity-85">
                      {domainLabel(cell.dominantDomain)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="xl:col-span-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
            {selectedCell ? (
              <>
                <div className="border-b border-slate-800 pb-3 space-y-1">
                  <div className="text-xs font-mono text-slate-400">
                    {selectedCell.cellId} · {selectedCell.latDeg}°, {selectedCell.lonDeg}°
                  </div>
                  <h3 className="text-base font-bold text-white">{selectedCell.regionName}</h3>
                  <div className="text-xs font-mono text-cyan-300">
                    {selectedCell.unsupervisedCluster} · Z={selectedCell.anomalyZScore}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs font-mono tabular-nums">
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="text-slate-400 text-[11px]">Riesgo Predictivo</div>
                    <div className="text-base font-bold text-amber-300">
                      {selectedCell.predictiveRiskPct}%
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                    <div className="text-slate-400 text-[11px]">Frecuencia Dominante</div>
                    <div className="text-base font-bold text-cyan-300">
                      {selectedCell.frequencyHz} Hz
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="font-semibold text-slate-200">
                    Vectores de Acoplamiento Sistémico
                  </div>
                  {[
                    { label: 'Tensión Tectónica', val: selectedCell.tectonicStrainIdx, bar: 'bg-rose-500' },
                    { label: 'Energía Oceánica', val: selectedCell.oceanicThermalIdx, bar: 'bg-cyan-500' },
                    { label: 'Cizalladura Atmosférica', val: selectedCell.atmosphericShearIdx, bar: 'bg-amber-500' }
                  ].map((item) => (
                    <div key={item.label} className="space-y-1">
                      <div className="flex justify-between font-mono tabular-nums">
                        <span className="text-slate-300">{item.label}</span>
                        <span className="text-white">{(item.val * 100).toFixed(1)}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className={cn('h-full rounded-full', item.bar)}
                          style={{ width: `${Math.round(item.val * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}

      {/* TAB 2: SYSTEMIC DOMAINS & SPECTRAL WAVEFORM */}
      {activeTab === 'SYSTEMIC_DOMAINS' && state && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {state.systemicStreams.map((str) => {
              const Icon =
                str.domain === 'TECTONIC' ? Radio : str.domain === 'OCEANIC' ? Waves : Wind;
              return (
                <div
                  key={str.streamId}
                  className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2.5"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>{domainLabel(str.domain)}</span>
                    <Icon className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{str.nodeName}</h3>
                    <p className="text-xs font-mono text-slate-400">{str.satelliteSource}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-mono tabular-nums">
                    <span className="text-slate-400">{str.primaryMetricLabel}</span>
                    <span className="text-cyan-300 font-semibold">{str.primaryMetricValue}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                    <span className="text-slate-400">Estabilidad / Armónico</span>
                    <span className="text-emerald-400">
                      {str.stabilityPct}% · {str.resonanceHz} Hz
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {svgPoints && (
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs">
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Espectro Multi-Dominio de Oscilación Planetaria (4–44 Hz)
                  </h3>
                  <p className="text-slate-400">
                    Tectónico (rosa), Oceánico (cian) y Atmosférico (ámbar). Pasa el cursor para inspeccionar nodos.
                  </p>
                </div>
                {hoveredSpectrumIdx !== null && state.spectrumSeries[hoveredSpectrumIdx] && (
                  <div className="font-mono tabular-nums text-cyan-300">
                    {state.spectrumSeries[hoveredSpectrumIdx].hz} Hz · T{' '}
                    {state.spectrumSeries[hoveredSpectrumIdx].tectonicAmp} · O{' '}
                    {state.spectrumSeries[hoveredSpectrumIdx].oceanicAmp} · A{' '}
                    {state.spectrumSeries[hoveredSpectrumIdx].atmosphericAmp}
                  </div>
                )}
              </div>

              <svg
                viewBox={`0 0 ${svgPoints.width} ${svgPoints.height}`}
                className="w-full h-44 bg-slate-950 rounded-xl border border-slate-800 cursor-crosshair"
                onMouseLeave={() => setHoveredSpectrumIdx(null)}
              >
                {[0.25, 0.5, 0.75].map((lvl) => {
                  const y = svgPoints.padY + lvl * svgPoints.plotH;
                  return (
                    <line
                      key={lvl}
                      x1={svgPoints.padX}
                      y1={y}
                      x2={svgPoints.width - svgPoints.padX}
                      y2={y}
                      stroke="#1e293b"
                      strokeWidth="1"
                    />
                  );
                })}
                <polyline
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="2"
                  points={svgPoints.tectonicLine}
                />
                <polyline
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="2"
                  points={svgPoints.oceanicLine}
                />
                <polyline
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  points={svgPoints.atmosphericLine}
                />
                {state.spectrumSeries.map((pt, idx) => {
                  const x =
                    svgPoints.padX +
                    (idx / Math.max(1, state.spectrumSeries.length - 1)) * svgPoints.plotW;
                  return (
                    <rect
                      key={pt.hz}
                      x={x - 10}
                      y={svgPoints.padY}
                      width={20}
                      height={svgPoints.plotH}
                      fill="transparent"
                      onMouseEnter={() => setHoveredSpectrumIdx(idx)}
                    />
                  );
                })}
              </svg>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: FREQUENCY FILTER & PREDICTIVE ALERTS */}
      {activeTab === 'FREQUENCY_ALERTS' && state && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4 text-xs">
            <div className="border-b border-slate-800 pb-2">
              <h3 className="text-sm font-semibold text-white">
                Filtro de Frecuencia Personalizado (Efímero en RAM)
              </h3>
              <p className="text-slate-400">
                Personaliza alertas predictivas sin almacenar preferencias asociadas a tu identidad.
              </p>
            </div>

            <label className="block space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-300">Frecuencia Mínima</span>
                <span className="font-mono tabular-nums text-cyan-300">{minHz} Hz</span>
              </div>
              <input
                type="range"
                min={1}
                max={40}
                value={minHz}
                onChange={(e) => setMinHz(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
            </label>

            <label className="block space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-300">Frecuencia Máxima</span>
                <span className="font-mono tabular-nums text-cyan-300">{maxHz} Hz</span>
              </div>
              <input
                type="range"
                min={5}
                max={50}
                value={maxHz}
                onChange={(e) => setMaxHz(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
            </label>

            <label className="block space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-300">Umbral de Alerta Predictiva</span>
                <span className="font-mono tabular-nums text-amber-300">{thresholdPct}%</span>
              </div>
              <input
                type="range"
                min={25}
                max={90}
                value={thresholdPct}
                onChange={(e) => setThresholdPct(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </label>

            <div className="space-y-1.5">
              <div className="text-slate-300 font-medium">Dominios Sintonizados</div>
              <div className="flex flex-wrap gap-2">
                {(['TECTONIC', 'OCEANIC', 'ATMOSPHERIC'] as const).map((dom) => {
                  const active = activeDomains.includes(dom);
                  return (
                    <button
                      key={dom}
                      type="button"
                      onClick={() => handleToggleDomain(dom)}
                      className={cn(
                        'px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer',
                        active
                          ? 'bg-cyan-950/70 border-cyan-500/70 text-cyan-200'
                          : 'bg-slate-950 border-slate-800 text-slate-400'
                      )}
                    >
                      {domainLabel(dom)}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={handleApplyFrequencyFilter}
              disabled={busyAction === 'FILTER'}
              className="w-full py-2 px-4 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-semibold cursor-pointer"
            >
              {busyAction === 'FILTER' ? 'Sintonizando…' : 'Aplicar Filtro de Frecuencia'}
            </button>
          </div>

          <div className="lg:col-span-7 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <h3 className="text-sm font-semibold text-white border-b border-slate-800 pb-2">
              Alertas Predictivas Sintonizadas ({state.predictiveAlerts.length})
            </h3>
            {state.predictiveAlerts.length === 0 ? (
              <p className="text-xs text-slate-400 py-6">
                Ninguna celda supera el umbral de {state.filter.alertThresholdPct}% dentro de la banda {state.filter.minFrequencyHz}–{state.filter.maxFrequencyHz} Hz.
              </p>
            ) : (
              <div className="divide-y divide-slate-800/80 max-h-96 overflow-y-auto">
                {state.predictiveAlerts.map((alt) => (
                  <div
                    key={alt.alertId}
                    onClick={() => {
                      setSelectedCellId(alt.cellId);
                      setActiveTab('HEATMAP_ORACULO');
                    }}
                    className="py-3 space-y-1 text-xs cursor-pointer hover:bg-slate-900/70 px-1 rounded"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
                      <span className="text-white font-semibold">
                        {alt.cellId} · {alt.regionName}
                      </span>
                      <span
                        className={
                          alt.severity === 'CRITICAL' ? 'text-rose-400 font-semibold' : 'text-amber-300'
                        }
                      >
                        {alt.severity} · {alt.predictiveRiskPct}% · T-{alt.horizonHours}h
                      </span>
                    </div>
                    <div className="text-slate-300">{alt.summary}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: ETHEREAL MIRROR ZKP & ROADMAP */}
      {activeTab === 'ZKP_ROADMAP' && state && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="text-sm font-semibold text-white">
                Prueba Zero-Knowledge de Espejo Etéreo
              </h3>
              <button
                type="button"
                onClick={handleAttestZkp}
                disabled={busyAction === 'ZKP'}
                className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-semibold cursor-pointer whitespace-nowrap shrink-0"
              >
                Emitir Nueva Prueba ZKP
              </button>
            </div>

            <div className="p-3 rounded-lg bg-slate-950 border border-emerald-700/50 space-y-1.5 font-mono text-[11px]">
              <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>
                  Atestación {state.latestZkpAttestation.attestationId} ·{' '}
                  {state.latestZkpAttestation.verified ? 'VERIFICADA' : 'FALLO'}
                </span>
              </div>
              <div className="text-slate-300">
                Identidad persistida en disco/DB: {state.latestZkpAttestation.identityPersistedBytes} Bytes
              </div>
              <div className="text-slate-400 break-all">
                Sesión Efímera: {state.latestZkpAttestation.ephemeralSessionHash}
              </div>
              <div className="text-cyan-300 break-all">
                Commitment SHA-256: {state.latestZkpAttestation.commitmentHex}
              </div>
              <div className="text-amber-300 break-all">
                Firma Ed25519: {state.latestZkpAttestation.ed25519SignatureHex.slice(0, 80)}…
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <h3 className="text-sm font-semibold text-white border-b border-slate-800 pb-2">
              Hoja de Ruta Proyecto Gaia Oráculo (5 Fases)
            </h3>
            <div className="space-y-3">
              {GAIA_ROADMAP.map((item) => (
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
