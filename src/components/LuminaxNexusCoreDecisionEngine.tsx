import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Compass,
  Sliders,
  TrendingUp,
  ShieldCheck,
  RefreshCw,
  Download,
  Search,
  AlertTriangle,
  CheckCircle2,
  Ban,
  Layers
} from 'lucide-react';
import { cn } from '../lib/utils';
import { safeJson } from './reynax/types';
import type {
  BasinId,
  IctWeights,
  FinancialParameters,
  NexusCoreEvaluationResult,
  TerritorialCellResult,
  MaskZone
} from '../server/nexusCoreDecisionEngine';

type DecisionTabId = 'RT4326_MAP' | 'ICT_EREM_LAB' | 'FINANCIAL_ORACLE' | 'VERITRUST_AUDIT';

const BASIN_OPTIONS: Array<{ id: BasinId; label: string }> = [
  { id: 'SUBANDEAN_CONVERGENCE_CORRIDOR', label: 'Corredor Subandino Central' },
  { id: 'GUYANA_SHIELD_GREENBELT', label: 'Cinturón Escudo Guayanés' },
  { id: 'PATAGONIA_CRITICAL_BASIN', label: 'Cuenca Austral Crítica' }
];

const WEIGHT_LABELS: Array<{ key: keyof IctWeights; label: string; domain: string }> = [
  { key: 'geoChem', label: 'Anomalía Geoquímica', domain: 'GeoBio-Intell' },
  { key: 'faultConv', label: 'Convergencia Estructural', domain: 'Tectonic Oracle' },
  { key: 'spectralIdx', label: 'Firma Espectral SAR', domain: 'GeoBio-Intell' },
  { key: 'hydroBalance', label: 'Balance Hidrogeológico', domain: 'GeoBio-Intell' },
  { key: 'tectonicStab', label: 'Estabilidad Tectónica', domain: 'Tectonic Oracle' },
  { key: 'infraProx', label: 'Proximidad Infraestructura', domain: 'Financial Oracle' },
  { key: 'regClarity', label: 'Claridad Regulatoria', domain: 'VeriTrust Legal' },
  { key: 'envResilience', label: 'Resiliencia Ambiental', domain: 'RT-4326 Mask' }
];

const NEXUS_ROADMAP = [
  {
    step: '01',
    title: 'Ingesta multifuente GeoBio-Intell en entorno PostGIS',
    detail: 'Normalización de capas vectoriales, geofísica y telemetría temporal bajo proyección EPSG:4326.'
  },
  {
    step: '02',
    title: 'Filtrado estricto Capa Roja RT-4326 (Exclusión legal y ambiental)',
    detail: 'Poda determinista del espacio de búsqueda para proteger zonas críticas y ahorrar costos de exploración.'
  },
  {
    step: '03',
    title: 'Cálculo del Índice de Convergencia Territorial (ICT · 8 variables)',
    detail: 'Fórmula ponderada normalizada combinando señales geoquímicas, tectónicas, espectrales e institucionales.'
  },
  {
    step: '04',
    title: 'Inferencia probabilística EREM 4D de superposición de indicadores',
    detail: 'Fusión bayesiana log-odds entre dominios independientes y proyección en horizontes t0 a +5 años.'
  },
  {
    step: '05',
    title: 'Proyección financiera VTA (SFM, IVE e IFL) vía Financial Oracle',
    detail: 'Modelado de flujo neto descontado, rentabilidad ajustada por riesgo y flexibilidad ante choques WACC.'
  },
  {
    step: '06',
    title: 'Generación de mapas priorizados y prospección de espacio negativo',
    detail: 'Ranking reproducible de celdas óptimas frente a zonas excluidas de alto riesgo.'
  },
  {
    step: '07',
    title: 'Archivo inmutable de trazabilidad en cadena SHA-256 VeriTrust',
    detail: 'Cada corrida sella sus parámetros y resultados con hash encadenado auditable.'
  }
];

function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amount);
}

function zoneText(zone: MaskZone): { short: string; label: string; cellStyle: string } {
  if (zone === 'GREEN') {
    return {
      short: 'OPT',
      label: 'Óptima',
      cellStyle: 'bg-emerald-950/50 border-emerald-700/70 hover:border-emerald-500 text-emerald-200'
    };
  }
  if (zone === 'YELLOW') {
    return {
      short: 'MIT',
      label: 'Mitigable',
      cellStyle: 'bg-amber-950/45 border-amber-700/65 hover:border-amber-500 text-amber-200'
    };
  }
  return {
    short: 'EXC',
    label: 'Excluida',
    cellStyle: 'bg-rose-950/45 border-rose-800/70 hover:border-rose-500 text-rose-300'
  };
}

export const LuminaxNexusCoreDecisionEngine: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DecisionTabId>('RT4326_MAP');
  const [basinId, setBasinId] = useState<BasinId>('SUBANDEAN_CONVERGENCE_CORRIDOR');
  const [weights, setWeights] = useState<IctWeights>({
    geoChem: 0.18,
    faultConv: 0.14,
    spectralIdx: 0.15,
    hydroBalance: 0.12,
    tectonicStab: 0.13,
    infraProx: 0.1,
    regClarity: 0.09,
    envResilience: 0.09
  });
  const [financial, setFinancial] = useState<FinancialParameters>({
    baseCapexUsd: 1_850_000,
    unitSurveyCostUsd: 245_000,
    discountRatePct: 9.5,
    horizonYears: 8,
    grossReservePotentialUsd: 9_400_000
  });
  const [eremThreshold, setEremThreshold] = useState<number>(0.68);
  const [operatorNote, setOperatorNote] = useState<string>(
    'Evaluación convergente RT-4326 · EREM 4D · SFM/IVE/IFL'
  );

  const [evaluation, setEvaluation] = useState<NexusCoreEvaluationResult | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [recomputing, setRecomputing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [selectedCellId, setSelectedCellId] = useState<string | null>(null);
  const [zoneFilter, setZoneFilter] = useState<'ALL' | MaskZone>('ALL');
  const [tableSearch, setTableSearch] = useState<string>('');

  const runEvaluation = useCallback(
    async (
      targetBasin: BasinId,
      targetWeights: IctWeights,
      targetFinancial: FinancialParameters,
      targetThreshold: number,
      note: string,
      isInitial = false
    ) => {
      if (isInitial) setLoading(true);
      else setRecomputing(true);
      setErrorMsg(null);

      try {
        const res = await fetch('/api/nexus-core/evaluate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            basinId: targetBasin,
            weights: targetWeights,
            financial: targetFinancial,
            eremConfidenceThreshold: targetThreshold,
            operatorNote: note
          })
        });
        const data = await safeJson<{ success: boolean; evaluation: NexusCoreEvaluationResult }>(res);
        setEvaluation(data.evaluation);
        setSelectedCellId((prev) => {
          if (prev && data.evaluation.cells.some((c) => c.cellId === prev)) return prev;
          return data.evaluation.summary.topCandidateCellId;
        });
      } catch (err) {
        setErrorMsg(
          err instanceof Error ? err.message : 'No se pudo ejecutar el motor Nexus-Core.'
        );
      } finally {
        setLoading(false);
        setRecomputing(false);
      }
    },
    []
  );

  useEffect(() => {
    void runEvaluation(basinId, weights, financial, eremThreshold, operatorNote, true);
    // Initial evaluation on mount only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleBasinSwitch = (nextBasin: BasinId) => {
    setBasinId(nextBasin);
    void runEvaluation(nextBasin, weights, financial, eremThreshold, operatorNote);
  };

  const handleResetDefaults = () => {
    const defaultWeights: IctWeights = {
      geoChem: 0.18,
      faultConv: 0.14,
      spectralIdx: 0.15,
      hydroBalance: 0.12,
      tectonicStab: 0.13,
      infraProx: 0.1,
      regClarity: 0.09,
      envResilience: 0.09
    };
    const defaultFin: FinancialParameters = {
      baseCapexUsd: 1_850_000,
      unitSurveyCostUsd: 245_000,
      discountRatePct: 9.5,
      horizonYears: 8,
      grossReservePotentialUsd: 9_400_000
    };
    setWeights(defaultWeights);
    setFinancial(defaultFin);
    setEremThreshold(0.68);
    void runEvaluation(basinId, defaultWeights, defaultFin, 0.68, operatorNote);
  };

  const handleExportReport = () => {
    if (!evaluation) return;
    const blob = new Blob([JSON.stringify(evaluation, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `luminax-nexus-core-${evaluation.basin.id.toLowerCase()}-${evaluation.latestAudit.seq}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const rawWeightSum = useMemo(
    () => Object.values(weights).reduce((acc, v) => acc + v, 0),
    [weights]
  );

  const selectedCell: TerritorialCellResult | null = useMemo(() => {
    if (!evaluation) return null;
    return (
      evaluation.cells.find((c) => c.cellId === selectedCellId) ??
      evaluation.cells.find((c) => c.cellId === evaluation.summary.topCandidateCellId) ??
      evaluation.cells[0] ??
      null
    );
  }, [evaluation, selectedCellId]);

  const filteredLedgerCells = useMemo(() => {
    if (!evaluation) return [];
    const q = tableSearch.trim().toLowerCase();
    return [...evaluation.cells]
      .filter((c) => (zoneFilter === 'ALL' ? true : c.maskZone === zoneFilter))
      .filter((c) => {
        if (!q) return true;
        return (
          c.cellId.toLowerCase().includes(q) ||
          (c.exclusionReason ?? '').toLowerCase().includes(q) ||
          zoneText(c.maskZone).label.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (a.priorityRank !== null && b.priorityRank !== null) return a.priorityRank - b.priorityRank;
        if (a.priorityRank !== null) return -1;
        if (b.priorityRank !== null) return 1;
        return a.cellId.localeCompare(b.cellId);
      });
  }, [evaluation, zoneFilter, tableSearch]);

  const tabs: Array<{
    id: DecisionTabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'RT4326_MAP', label: 'Grilla RT-4326 & Máscara', icon: Compass },
    { id: 'ICT_EREM_LAB', label: 'Motor ICT & EREM 4D', icon: Sliders },
    { id: 'FINANCIAL_ORACLE', label: 'Oráculo VTA (SFM / IVE / IFL)', icon: TrendingUp },
    { id: 'VERITRUST_AUDIT', label: 'Auditoría VeriTrust & Ruta', icon: ShieldCheck }
  ];

  return (
    <div
      id="luminax-nexus-core-decision-engine"
      className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 md:p-6 text-slate-100 space-y-5"
    >
      {/* Top Workspace Header */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">
                LuminaX Nexus-Core Decision Engine
              </h2>
              <p className="text-xs text-slate-400">
                Convergencia territorial ICT (8 variables), exclusión espacial RT-4326, inferencia bayesiana EREM 4D y valoración VTA (SFM · IVE · IFL).
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Seleccionar cuenca territorial"
            value={basinId}
            onChange={(e) => handleBasinSwitch(e.target.value as BasinId)}
            className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 cursor-pointer"
          >
            {BASIN_OPTIONS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => runEvaluation(basinId, weights, financial, eremThreshold, operatorNote)}
            disabled={recomputing || loading}
            className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            <RefreshCw className={cn('w-3.5 h-3.5', (recomputing || loading) && 'animate-spin')} />
            <span>{recomputing ? 'Calculando…' : 'Recalcular Modelo'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportReport}
            disabled={!evaluation}
            className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" />
            <span>Exportar JSON</span>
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
      {loading || !evaluation ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-20 rounded-xl bg-slate-900/60 border border-slate-800 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">ICT Medio (Zonas Viables)</div>
            <div className="text-xl font-bold font-mono tabular-nums text-cyan-300">
              {(evaluation.summary.meanIctOptimal * 100).toFixed(1)}%
            </div>
            <div className="text-[11px] text-slate-500 font-mono tabular-nums">
              {evaluation.summary.greenCount} óptimas · {evaluation.summary.yellowCount} mitigables
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">EREM 4D Convergencia</div>
            <div className="text-xl font-bold font-mono tabular-nums text-emerald-400">
              {(evaluation.summary.meanEremProbability * 100).toFixed(1)}%
            </div>
            <div className="text-[11px] text-slate-500 font-mono tabular-nums">
              Umbral {(evaluation.eremConfidenceThreshold * 100).toFixed(0)}% · Top {evaluation.summary.topCandidateCellId}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">VTA Total Portafolio</div>
            <div className="text-xl font-bold font-mono tabular-nums text-white">
              {formatUsd(evaluation.summary.totalVtaUsd)}
            </div>
            <div className="text-[11px] text-slate-500 font-mono tabular-nums">
              Mejor celda: {formatUsd(evaluation.summary.topCandidateVtaUsd)}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Ratios IVE / IFL</div>
            <div className="text-xl font-bold font-mono tabular-nums text-amber-300">
              {evaluation.summary.avgIveOptimal.toFixed(2)}x <span className="text-slate-600">/</span>{' '}
              {(evaluation.summary.avgIflOptimal * 100).toFixed(0)}%
            </div>
            <div className="text-[11px] text-slate-500 font-mono tabular-nums">
              SFM agregado: {formatUsd(evaluation.summary.totalSfmUsd)}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Ahorro Espacio Negativo</div>
            <div className="text-xl font-bold font-mono tabular-nums text-emerald-300">
              {formatUsd(evaluation.summary.negativeSpaceSavingsUsd)}
            </div>
            <div className="text-[11px] text-slate-500 font-mono tabular-nums">
              {evaluation.summary.redExcludedCount} celdas podadas (-{evaluation.summary.searchSpaceReductionPct}%)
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

      {/* TAB 1: RT-4326 SPATIAL GRID & MASK */}
      {activeTab === 'RT4326_MAP' && evaluation && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <div className="xl:col-span-7 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="text-xs text-slate-400">
                <span className="font-semibold text-white">{evaluation.basin.name}</span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span className="font-mono">{evaluation.basin.postgisLayer}</span>
              </div>

              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-900 border border-slate-800">
                {(
                  [
                    { id: 'ALL', label: 'Todas' },
                    { id: 'GREEN', label: 'Óptimas' },
                    { id: 'YELLOW', label: 'Mitigables' },
                    { id: 'RED', label: 'Excluidas' }
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setZoneFilter(item.id)}
                    className={cn(
                      'px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer whitespace-nowrap shrink-0',
                      zoneFilter === item.id
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 6x4 Geospatial Lattice */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              {evaluation.cells.map((cell) => {
                const style = zoneText(cell.maskZone);
                const dimmed = zoneFilter !== 'ALL' && cell.maskZone !== zoneFilter;
                const isSelected = selectedCell?.cellId === cell.cellId;
                return (
                  <button
                    key={cell.cellId}
                    type="button"
                    onClick={() => setSelectedCellId(cell.cellId)}
                    className={cn(
                      'p-2.5 rounded-xl border text-left transition-colors cursor-pointer space-y-1',
                      style.cellStyle,
                      isSelected && 'ring-2 ring-cyan-400',
                      dimmed && 'opacity-30'
                    )}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
                      <span className="font-bold">{cell.cellId.replace('RT4326-', '')}</span>
                      <span>{style.short}</span>
                    </div>
                    <div className="text-sm font-bold font-mono tabular-nums text-white">
                      {cell.maskZone === 'RED'
                        ? 'PODADA'
                        : `${(cell.ictAdjusted * 100).toFixed(1)}%`}
                    </div>
                    <div className="text-[10px] font-mono tabular-nums text-slate-300/80 truncate">
                      {cell.maskZone === 'RED'
                        ? `Ahorro ${formatUsd(cell.prunedSavingsUsd)}`
                        : `VTA ${formatUsd(cell.vtaUsd)}`}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 pt-1">
              <span>OPT = Capa Verde (Convergencia Óptima)</span>
              <span aria-hidden="true">·</span>
              <span>MIT = Capa Amarilla (Mitigación 0.88x)</span>
              <span aria-hidden="true">·</span>
              <span>EXC = Capa Roja (Exclusión Espacio Negativo)</span>
            </div>
          </div>

          {/* Selected Cell Inspector */}
          <div className="xl:col-span-5 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
            {selectedCell ? (
              <>
                <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <div className="text-xs font-mono text-slate-400">
                      {selectedCell.cellId} · {selectedCell.latDeg}°, {selectedCell.lonDeg}° ({selectedCell.epsgCode})
                    </div>
                    <h3 className="text-base font-bold text-white mt-0.5">
                      {zoneText(selectedCell.maskZone).label}
                      {selectedCell.priorityRank !== null && ` · Prioridad #${selectedCell.priorityRank}`}
                    </h3>
                  </div>
                  {selectedCell.maskZone === 'RED' ? (
                    <Ban className="w-5 h-5 text-rose-400 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  )}
                </div>

                {selectedCell.exclusionReason ? (
                  <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-800/60 text-xs text-rose-200 space-y-1">
                    <div className="font-semibold">Exclusión Espacio Negativo Activa</div>
                    <p>{selectedCell.exclusionReason}</p>
                    <p className="font-mono tabular-nums text-emerald-300 pt-1">
                      Ahorro de prospección verificado: {formatUsd(selectedCell.prunedSavingsUsd)}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5 text-xs font-mono tabular-nums">
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <div className="text-slate-400 text-[11px]">Valor Territorial (VTA)</div>
                      <div className="text-sm font-bold text-cyan-300">{formatUsd(selectedCell.vtaUsd)}</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <div className="text-slate-400 text-[11px]">SFM Descontado</div>
                      <div className="text-sm font-bold text-emerald-300">{formatUsd(selectedCell.sfmUsd)}</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <div className="text-slate-400 text-[11px]">IVE / IFL</div>
                      <div className="text-sm font-bold text-amber-300">
                        {selectedCell.ive.toFixed(2)}x · {(selectedCell.ifl * 100).toFixed(0)}%
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                      <div className="text-slate-400 text-[11px]">EREM 4D Overlap</div>
                      <div className="text-sm font-bold text-white">
                        {(selectedCell.eremProbability * 100).toFixed(1)}% (±{(selectedCell.eremUncertainty * 100).toFixed(1)}%)
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-2 pt-1">
                  <div className="text-xs font-semibold text-slate-300">
                    Desglose de las 8 Variables ICT
                  </div>
                  {WEIGHT_LABELS.map((item) => {
                    const val = selectedCell.variables[item.key];
                    return (
                      <div key={item.key} className="space-y-1">
                        <div className="flex justify-between text-[11px] font-mono tabular-nums">
                          <span className="text-slate-300">{item.label}</span>
                          <span className="text-cyan-300">{(val * 100).toFixed(1)}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className="h-full bg-cyan-500 rounded-full"
                            style={{ width: `${Math.round(val * 100)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <p className="text-xs text-slate-400">Selecciona una celda de la grilla para auditarla.</p>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: MOTOR ICT WEIGHTS & EREM 4D BAYESIAN CURVE */}
      {activeTab === 'ICT_EREM_LAB' && evaluation && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Ponderación Dinámica del Motor ICT (8 Variables)
                </h3>
                <p className="text-xs text-slate-400">
                  Suma cruda {rawWeightSum.toFixed(2)} · Normalizada automáticamente a 1.0000 en el servidor.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetDefaults}
                className="px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-xs text-slate-300 border border-slate-700 cursor-pointer whitespace-nowrap shrink-0"
              >
                Restablecer Pesos
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WEIGHT_LABELS.map((item) => {
                const rawVal = weights[item.key];
                const normVal = evaluation.normalizedWeights[item.key];
                return (
                  <label key={item.key} className="block space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-200 font-medium">{item.label}</span>
                      <span className="font-mono tabular-nums text-cyan-300">
                        {(normVal * 100).toFixed(1)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.02}
                      max={0.45}
                      step={0.01}
                      value={rawVal}
                      onChange={(e) =>
                        setWeights((prev) => ({
                          ...prev,
                          [item.key]: parseFloat(e.target.value)
                        }))
                      }
                      className="w-full accent-cyan-500 cursor-pointer"
                    />
                    <div className="text-[11px] text-slate-500 font-mono">{item.domain}</div>
                  </label>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <label className="flex-1 space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-200 font-medium">Umbral de Confianza EREM 4D</span>
                  <span className="font-mono tabular-nums text-emerald-400">
                    {(eremThreshold * 100).toFixed(0)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0.45}
                  max={0.9}
                  step={0.01}
                  value={eremThreshold}
                  onChange={(e) => setEremThreshold(parseFloat(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </label>

              <button
                type="button"
                onClick={() => runEvaluation(basinId, weights, financial, eremThreshold, operatorNote)}
                disabled={recomputing}
                className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
              >
                {recomputing ? 'Recalculando…' : 'Aplicar y Recalcular'}
              </button>
            </div>
          </div>

          {/* EREM 4D Horizon Trajectory */}
          <div className="lg:col-span-5 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-sm font-semibold text-white">
                Síntesis Probabilística EREM 4D (Espacio-Tiempo)
              </h3>
              <p className="text-xs text-slate-400">
                Evolución de convergencia bayesiana log-odds en horizontes temporales t0 a +5 años.
              </p>
            </div>

            <div className="space-y-3">
              {evaluation.eremHorizonCurve.map((pt) => {
                const probPct = Math.round(pt.convergenceProbability * 1000) / 10;
                const uncPct = Math.round(pt.epistemicUncertainty * 1000) / 10;
                return (
                  <div key={pt.horizonLabel} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                      <span className="text-slate-200">{pt.horizonLabel}</span>
                      <span className="text-emerald-400 font-semibold">
                        {probPct.toFixed(1)}% <span className="text-slate-500 font-normal">(±{uncPct.toFixed(1)}%)</span>
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: `${Math.min(100, probPct)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
              <div className="font-semibold text-white">Fórmula de Fusión Multi-Oráculo</div>
              <p className="font-mono text-[11px] text-cyan-300 break-words">
                Odds(Conv | E1,E2,E3) = Odds(Prior_RT4326) × (LR_GeoBio · LR_Tectonic · LR_Spectral)^0.72
              </p>
              <p className="text-[11px] text-slate-400">
                Garantiza que la coincidencia simultánea entre GeoBio-Intell, Tectonic Oracle y firma espectral eleve la confianza posterior sin sobreajustar señales aisladas.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: FINANCIAL ORACLE VTA / SFM / IVE / IFL */}
      {activeTab === 'FINANCIAL_ORACLE' && evaluation && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Parámetros del Oráculo Financiero (VTA · SFM · IVE · IFL)
                </h3>
                <p className="text-xs text-slate-400">
                  Ajusta el escenario de inversión y recalcula el Valor Territorial Ajustado neto.
                </p>
              </div>
              <button
                type="button"
                onClick={() => runEvaluation(basinId, weights, financial, eremThreshold, operatorNote)}
                disabled={recomputing}
                className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
              >
                {recomputing ? 'Proyectando…' : 'Proyectar VTA'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
              <label className="space-y-1">
                <span className="text-slate-400">CAPEX Base (USD)</span>
                <input
                  type="number"
                  min={250000}
                  max={50000000}
                  step={50000}
                  value={financial.baseCapexUsd}
                  onChange={(e) =>
                    setFinancial((p) => ({ ...p, baseCapexUsd: Number(e.target.value) || 250000 }))
                  }
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-mono tabular-nums text-white"
                />
              </label>
              <label className="space-y-1">
                <span className="text-slate-400">Reserva Bruta (USD)</span>
                <input
                  type="number"
                  min={1000000}
                  max={150000000}
                  step={250000}
                  value={financial.grossReservePotentialUsd}
                  onChange={(e) =>
                    setFinancial((p) => ({
                      ...p,
                      grossReservePotentialUsd: Number(e.target.value) || 1000000
                    }))
                  }
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-mono tabular-nums text-white"
                />
              </label>
              <label className="space-y-1">
                <span className="text-slate-400">Costo Sondeo Celda (USD)</span>
                <input
                  type="number"
                  min={25000}
                  max={5000000}
                  step={10000}
                  value={financial.unitSurveyCostUsd}
                  onChange={(e) =>
                    setFinancial((p) => ({
                      ...p,
                      unitSurveyCostUsd: Number(e.target.value) || 25000
                    }))
                  }
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-mono tabular-nums text-white"
                />
              </label>
              <label className="space-y-1">
                <span className="text-slate-400">Tasa WACC (%)</span>
                <input
                  type="number"
                  min={3}
                  max={24}
                  step={0.5}
                  value={financial.discountRatePct}
                  onChange={(e) =>
                    setFinancial((p) => ({ ...p, discountRatePct: Number(e.target.value) || 9.5 }))
                  }
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-mono tabular-nums text-white"
                />
              </label>
              <label className="space-y-1">
                <span className="text-slate-400">Horizonte (Años)</span>
                <input
                  type="number"
                  min={3}
                  max={20}
                  step={1}
                  value={financial.horizonYears}
                  onChange={(e) =>
                    setFinancial((p) => ({ ...p, horizonYears: Number(e.target.value) || 8 }))
                  }
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-mono tabular-nums text-white"
                />
              </label>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <h3 className="text-sm font-semibold text-white">
                Matriz Priorizada de Valoración Territorial ({filteredLedgerCells.length} celdas)
              </h3>
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  placeholder="Filtrar celda o exclusión…"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 pr-3">Rank</th>
                    <th className="py-2 px-3">Celda RT-4326</th>
                    <th className="py-2 px-3">Capa</th>
                    <th className="py-2 px-3 text-right">ICT</th>
                    <th className="py-2 px-3 text-right">EREM</th>
                    <th className="py-2 px-3 text-right">SFM (USD)</th>
                    <th className="py-2 px-3 text-right">IVE</th>
                    <th className="py-2 px-3 text-right">IFL</th>
                    <th className="py-2 px-3 text-right">VTA (USD)</th>
                    <th className="py-2 pl-3 text-right">Ahorro Poda</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {filteredLedgerCells.map((cell) => {
                    const zone = zoneText(cell.maskZone);
                    return (
                      <tr
                        key={cell.cellId}
                        onClick={() => {
                          setSelectedCellId(cell.cellId);
                          setActiveTab('RT4326_MAP');
                        }}
                        className="hover:bg-slate-900/80 cursor-pointer"
                      >
                        <td className="py-2 pr-3 text-slate-300">
                          {cell.priorityRank !== null ? `#${cell.priorityRank}` : '—'}
                        </td>
                        <td className="py-2 px-3 text-white font-semibold">{cell.cellId}</td>
                        <td className="py-2 px-3 text-slate-300">{zone.label}</td>
                        <td className="py-2 px-3 text-right text-cyan-300">
                          {(cell.ictAdjusted * 100).toFixed(1)}%
                        </td>
                        <td className="py-2 px-3 text-right text-emerald-400">
                          {(cell.eremProbability * 100).toFixed(1)}%
                        </td>
                        <td className="py-2 px-3 text-right text-slate-200">
                          {formatUsd(cell.sfmUsd)}
                        </td>
                        <td className="py-2 px-3 text-right text-amber-300">
                          {cell.ive.toFixed(2)}x
                        </td>
                        <td className="py-2 px-3 text-right text-slate-300">
                          {(cell.ifl * 100).toFixed(0)}%
                        </td>
                        <td className="py-2 px-3 text-right text-white font-semibold">
                          {formatUsd(cell.vtaUsd)}
                        </td>
                        <td className="py-2 pl-3 text-right text-emerald-300">
                          {cell.prunedSavingsUsd > 0 ? formatUsd(cell.prunedSavingsUsd) : '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: VERITRUST AUDIT & ROADMAP */}
      {activeTab === 'VERITRUST_AUDIT' && evaluation && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Registro Inmutable VeriTrust (Cadena SHA-256)
                </h3>
                <p className="text-xs text-slate-400">
                  Cada evaluación sella sus entradas normalizadas y métricas de salida mediante hash encadenado.
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-400">
                Secuencia #{evaluation.latestAudit.seq}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={operatorNote}
                onChange={(e) => setOperatorNote(e.target.value)}
                maxLength={180}
                placeholder="Nota de auditoría regulatoria para sellar nueva corrida…"
                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200"
              />
              <button
                type="button"
                onClick={() => runEvaluation(basinId, weights, financial, eremThreshold, operatorNote)}
                disabled={recomputing}
                className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
              >
                Sellar Corrida VeriTrust
              </button>
            </div>

            <div className="divide-y divide-slate-800/80 max-h-96 overflow-y-auto">
              {evaluation.auditTrail.map((entry) => (
                <div key={entry.auditId} className="py-3 space-y-1 text-xs font-mono">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-white font-semibold">
                      {entry.auditId} · {entry.topCellId}
                    </span>
                    <span className="text-slate-400 tabular-nums">
                      {new Date(entry.timestamp).toLocaleString('es-ES', { hour12: false })}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    VTA {formatUsd(entry.totalVtaUsd)} · ICT {(entry.meanIctOptimal * 100).toFixed(1)}% · IVE {entry.avgIveOptimal.toFixed(2)}x · Ahorro {formatUsd(entry.negativeSpaceSavingsUsd)}
                  </div>
                  <div className="text-[11px] text-slate-300 font-sans">{entry.operatorNote}</div>
                  <div className="text-[10px] text-cyan-300 break-all">
                    SHA-256: {entry.auditHash}
                  </div>
                  <div className="text-[10px] text-slate-500 break-all">
                    Prev: {entry.prevHash}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <h3 className="text-sm font-semibold text-white border-b border-slate-800 pb-3">
              Hoja de Ruta Arquitectónica Nexus-Core (7 Fases)
            </h3>
            <div className="space-y-3">
              {NEXUS_ROADMAP.map((item) => (
                <div key={item.step} className="flex items-start gap-3 text-xs">
                  <span className="font-mono tabular-nums font-bold text-cyan-400 pt-0.5">
                    {item.step}.
                  </span>
                  <div className="space-y-0.5">
                    <div className="font-semibold text-slate-100">{item.title}</div>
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
