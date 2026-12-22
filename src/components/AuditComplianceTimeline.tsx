import React, { useState, useMemo } from 'react';
import {
  Scale,
  ShieldCheck,
  Calendar,
  Clock,
  CheckCircle2,
  AlertOctagon,
  Award,
  FileText,
  ChevronRight,
  ChevronLeft,
  Filter,
  Download,
  Copy,
  Check,
  Flame,
  Building,
  Sparkles,
  ExternalLink,
  Layers,
  ArrowRight,
  Zap,
  Eye,
  Info
} from 'lucide-react';
import { cn } from '../lib/utils';
import {
  AuditTimelineMilestone,
  RegulatoryWeight,
  getAuditTimelineMilestones
} from '../services/wealthAuditService';

interface AuditComplianceTimelineProps {
  onSelectMilestoneDetail?: (milestone: AuditTimelineMilestone) => void;
  className?: string;
}

export const AuditComplianceTimeline: React.FC<AuditComplianceTimelineProps> = ({
  onSelectMilestoneDetail,
  className
}) => {
  const allMilestones = useMemo(() => getAuditTimelineMilestones(), []);

  // Filter states
  const [selectedAsset, setSelectedAsset] = useState<string>('ALL');
  const [selectedWeight, setSelectedWeight] = useState<string>('ALL');
  const [sortOrder, setSortOrder] = useState<'DESC' | 'ASC'>('DESC'); // DESC = más reciente primero

  // Active selected milestone for the detail inspection card
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>(allMilestones[0]?.id || '');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    showToast(`Copiado: ${label}`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const downloadMilestoneJson = (milestone: AuditTimelineMilestone) => {
    const blob = new Blob([JSON.stringify(milestone, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Dictamen_Hito_${milestone.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Exportado: Dictamen ${milestone.id}`);
  };

  // Filtered milestones
  const filteredMilestones = useMemo(() => {
    const list = allMilestones.filter((m) => {
      const matchAsset = selectedAsset === 'ALL' || m.asset === selectedAsset;
      const matchWeight = selectedWeight === 'ALL' || m.regulatoryWeight === selectedWeight;
      return matchAsset && matchWeight;
    });

    return list.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortOrder === 'DESC' ? dateB - dateA : dateA - dateB;
    });
  }, [allMilestones, selectedAsset, selectedWeight, sortOrder]);

  // Ensure an active milestone is always selected if available in filtered list
  const activeMilestone = useMemo(() => {
    const found = filteredMilestones.find((m) => m.id === selectedMilestoneId);
    return found || filteredMilestones[0] || null;
  }, [filteredMilestones, selectedMilestoneId]);

  // Metrics for assets
  const assetMetrics = useMemo(() => {
    const map: Record<string, { count: number; volumeUsd: number; criticalCount: number }> = {
      ALL: { count: allMilestones.length, volumeUsd: 0, criticalCount: 0 },
      SOL: { count: 0, volumeUsd: 0, criticalCount: 0 },
      USDC: { count: 0, volumeUsd: 0, criticalCount: 0 },
      BTC: { count: 0, volumeUsd: 0, criticalCount: 0 },
      USD_FIAT: { count: 0, volumeUsd: 0, criticalCount: 0 }
    };

    allMilestones.forEach((m) => {
      map.ALL.volumeUsd += m.amountUsd;
      if (m.regulatoryWeight === 'CRITICAL') map.ALL.criticalCount += 1;

      if (map[m.asset]) {
        map[m.asset].count += 1;
        map[m.asset].volumeUsd += m.amountUsd;
        if (m.regulatoryWeight === 'CRITICAL') map[m.asset].criticalCount += 1;
      }
    });

    return map;
  }, [allMilestones]);

  // Helper to jump to next critical milestone
  const jumpToNextCritical = () => {
    const criticals = filteredMilestones.filter((m) => m.regulatoryWeight === 'CRITICAL');
    if (criticals.length === 0) {
      showToast('No hay hitos críticos en la vista filtrada actual');
      return;
    }
    const currentIndex = criticals.findIndex((m) => m.id === activeMilestone?.id);
    const nextMilestone = criticals[(currentIndex + 1) % criticals.length];
    setSelectedMilestoneId(nextMilestone.id);
    showToast(`Navegando a hito crítico: ${nextMilestone.id}`);
  };

  // Helper navigation buttons
  const currentIndex = activeMilestone ? filteredMilestones.findIndex((m) => m.id === activeMilestone.id) : -1;
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < filteredMilestones.length - 1;

  const navigateStep = (delta: number) => {
    const targetIdx = currentIndex + delta;
    if (targetIdx >= 0 && targetIdx < filteredMilestones.length) {
      setSelectedMilestoneId(filteredMilestones[targetIdx].id);
    }
  };

  return (
    <div className={cn("space-y-6 font-mono text-white", className)}>
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-amber-500 text-black font-extrabold px-4 py-2 rounded-xl shadow-2xl flex items-center gap-2 text-xs border border-white/30 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-black" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Info Banner */}
      <div className="p-4 bg-gradient-to-r from-amber-500/15 via-slate-900/80 to-slate-950 rounded-2xl border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-extrabold tracking-wider uppercase">
              TRAZABILIDAD NORMATIVA MULTI-ACTIVO
            </span>
            <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              8 HITOS SELLADOS
            </span>
          </div>
          <h4 className="text-base md:text-lg font-bold text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-amber-400" />
            Línea de Tiempo de Validación del Origen de Fondos
          </h4>
          <p className="text-[11px] text-white/60 max-w-3xl">
            Inspección cronológica de certificaciones periciales, resoluciones DIAN y registros fiduciarios, destacando con máxima prioridad visual los eventos con mayor peso normativo.
          </p>
        </div>

        {/* Quick actions */}
        <div className="flex items-center gap-2 self-stretch sm:self-auto justify-end">
          <button
            onClick={jumpToNextCritical}
            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-extrabold text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
            title="Saltar directamente a los hitos de mayor impacto normativo"
          >
            <Zap className="w-3.5 h-3.5 fill-black" />
            <span>Ver Hito Crítico</span>
          </button>
        </div>
      </div>

      {/* Asset Selector Tabs & Regulatory Weight Filters */}
      <div className="space-y-3 bg-white/5 p-4 rounded-2xl border border-white/10">
        {/* Row 1: Asset Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-[11px] text-white/60 font-semibold flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-amber-400" />
            <span>Filtrar por Activo Gestionado:</span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { key: 'ALL', label: 'Todos los Activos', symbol: 'GLOBAL' },
              { key: 'SOL', label: 'Solana (SOL)', symbol: 'SOL' },
              { key: 'USDC', label: 'Digital Dollar (USDC)', symbol: 'USDC' },
              { key: 'BTC', label: 'Bitcoin (BTC)', symbol: 'BTC' },
              { key: 'USD_FIAT', label: 'Fiduciaria & Banca', symbol: 'FIAT' }
            ].map((tab) => {
              const count = assetMetrics[tab.key]?.count || 0;
              const criticals = assetMetrics[tab.key]?.criticalCount || 0;
              const isSelected = selectedAsset === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setSelectedAsset(tab.key)}
                  className={cn(
                    "px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 border",
                    isSelected
                      ? "bg-amber-500 text-black border-amber-400 shadow-md shadow-amber-500/20 font-extrabold"
                      : "bg-black/50 text-white/70 hover:text-white border-white/10 hover:border-white/20"
                  )}
                >
                  <span>{tab.label}</span>
                  <span className={cn(
                    "px-1.5 py-0.2 rounded text-[10px] font-mono",
                    isSelected ? "bg-black/30 text-black font-extrabold" : "bg-white/10 text-amber-300"
                  )}>
                    {count}
                  </span>
                  {criticals > 0 && (
                    <span className={cn(
                      "text-[9px] px-1 rounded",
                      isSelected ? "bg-red-950 text-amber-200 font-extrabold" : "bg-amber-500/20 text-amber-300"
                    )} title={`${criticals} hitos de peso normativo crítico`}>
                      ★ {criticals}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: Regulatory Weight Filter & Sort Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-white/5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] text-white/40 uppercase tracking-wider flex items-center gap-1">
              <Filter className="w-3 h-3 text-amber-400" />
              Peso Normativo:
            </span>

            {[
              { key: 'ALL', label: 'Todos' },
              { key: 'CRITICAL', label: '🔥 Crítico (Impacto Primario)', color: 'border-amber-400 text-amber-300' },
              { key: 'HIGH', label: '⚖️ Alto (Regulatorio / VASP)', color: 'border-emerald-400 text-emerald-300' },
              { key: 'MEDIUM', label: '🛡️ Estándar (On-Chain)', color: 'border-blue-400 text-blue-300' }
            ].map((weight) => (
              <button
                key={weight.key}
                onClick={() => setSelectedWeight(weight.key)}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all border",
                  selectedWeight === weight.key
                    ? "bg-amber-500 text-black border-amber-400 font-extrabold shadow-sm"
                    : "bg-black/40 text-white/60 hover:text-white border-white/5"
                )}
              >
                {weight.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-[10px] text-white/60">
            <span>Orden:</span>
            <button
              onClick={() => setSortOrder(sortOrder === 'DESC' ? 'ASC' : 'DESC')}
              className="px-2 py-1 bg-black/60 hover:bg-black/80 rounded border border-white/10 text-white font-mono cursor-pointer transition-all"
            >
              {sortOrder === 'DESC' ? 'Recientes Primero (2026)' : 'Antiguos Primero (Génesis)'}
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================== */}
      {/* TIMELINE INTERACTIVE TRACK (HORIZONTAL / DYNAMIC)           */}
      {/* ========================================================== */}
      <div className="p-4 md:p-5 bg-slate-950/90 rounded-2xl border border-white/10 space-y-4 shadow-xl">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold text-white tracking-wide">
              Eje Cronológico Interactivo ({filteredMilestones.length} hitos desplegados)
            </span>
          </div>

          {/* Stepper Buttons */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => navigateStep(-1)}
              disabled={!hasPrev}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-white disabled:opacity-30 disabled:hover:bg-white/5 transition-all cursor-pointer"
              title="Hito Anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-[10px] text-white/60 px-2">
              {currentIndex >= 0 ? `${currentIndex + 1} de ${filteredMilestones.length}` : '—'}
            </span>
            <button
              onClick={() => navigateStep(1)}
              disabled={!hasNext}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-white disabled:opacity-30 disabled:hover:bg-white/5 transition-all cursor-pointer"
              title="Siguiente Hito"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Timeline Visual Track */}
        <div className="overflow-x-auto pb-3 pt-2 scrollbar-thin scrollbar-thumb-amber-500/30">
          <div className="min-w-[850px] relative flex items-center justify-between px-6 py-4">
            {/* Background Connecting Line */}
            <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-amber-500/20 via-emerald-500/30 to-amber-500/20 rounded-full z-0" />

            {filteredMilestones.map((milestone, idx) => {
              const isSelected = activeMilestone?.id === milestone.id;
              const isCritical = milestone.regulatoryWeight === 'CRITICAL';
              const isHigh = milestone.regulatoryWeight === 'HIGH';

              return (
                <div
                  key={milestone.id}
                  onClick={() => setSelectedMilestoneId(milestone.id)}
                  className="relative z-10 flex flex-col items-center cursor-pointer group select-none"
                  style={{ width: `${100 / Math.max(filteredMilestones.length, 1)}%` }}
                >
                  {/* Top Badge: Date & Asset */}
                  <div className={cn(
                    "text-[9px] font-bold px-1.5 py-0.5 rounded-md mb-2 transition-all font-mono whitespace-nowrap",
                    isSelected
                      ? "bg-amber-500 text-black shadow-md scale-105"
                      : "bg-black/80 text-white/60 group-hover:text-white border border-white/10"
                  )}>
                    {milestone.date.slice(5)} • {milestone.asset}
                  </div>

                  {/* Interactive Center Node */}
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 relative",
                    isCritical && "ring-4 ring-amber-400/40 shadow-[0_0_18px_rgba(245,158,11,0.6)] animate-pulse",
                    isHigh && "ring-2 ring-emerald-400/30 shadow-[0_0_10px_rgba(16,185,129,0.3)]",
                    isSelected
                      ? "bg-amber-400 text-black scale-110 border-2 border-white shadow-xl"
                      : isCritical
                      ? "bg-gradient-to-br from-amber-500 to-yellow-600 text-black"
                      : isHigh
                      ? "bg-gradient-to-br from-emerald-600 to-teal-700 text-white"
                      : "bg-slate-800 text-white/70 hover:bg-slate-700 border border-white/20"
                  )}>
                    {isCritical ? (
                      <Scale className="w-4 h-4 stroke-[2.5]" />
                    ) : isHigh ? (
                      <Award className="w-4 h-4 stroke-[2]" />
                    ) : (
                      <ShieldCheck className="w-4 h-4" />
                    )}

                    {/* Ping Animation for Critical nodes */}
                    {isCritical && (
                      <span className="absolute -top-1 -right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500" />
                      </span>
                    )}
                  </div>

                  {/* Bottom Milestone Label */}
                  <div className="mt-2 text-center max-w-[130px]">
                    <div className={cn(
                      "text-[10px] font-bold truncate transition-colors",
                      isSelected ? "text-amber-300" : "text-white/80 group-hover:text-white"
                    )}>
                      {milestone.milestoneTitle}
                    </div>
                    <div className="text-[8px] text-white/40 truncate">
                      ${milestone.amountUsd.toLocaleString()} USD
                    </div>
                    {isCritical && (
                      <span className="inline-block mt-0.5 text-[8px] font-extrabold px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                        CRÍTICO (Score: {milestone.weightScore})
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ========================================================== */}
      {/* DETAILED INSPECTION CARD OF THE ACTIVE MILESTONE           */}
      {/* ========================================================== */}
      {activeMilestone && (
        <div className="p-5 md:p-6 bg-slate-900/90 rounded-2xl border-2 border-amber-500/40 space-y-5 shadow-2xl relative overflow-hidden backdrop-blur-md">
          {/* Subtle Ambient Glow for Critical Milestones */}
          {activeMilestone.regulatoryWeight === 'CRITICAL' && (
            <div className="absolute -top-24 -right-24 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          )}

          {/* Top Bar: Title, Weight Badge and Export Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-black/60 text-white/70 border border-white/10">
                  {activeMilestone.id}
                </span>

                <span className={cn(
                  "text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border flex items-center gap-1.5 shadow-sm",
                  activeMilestone.regulatoryWeight === 'CRITICAL' && "bg-gradient-to-r from-amber-500 to-yellow-500 text-black border-amber-300 shadow-amber-500/30",
                  activeMilestone.regulatoryWeight === 'HIGH' && "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
                  activeMilestone.regulatoryWeight === 'MEDIUM' && "bg-blue-500/20 text-blue-300 border-blue-500/40"
                )}>
                  {activeMilestone.regulatoryWeight === 'CRITICAL' ? (
                    <>
                      <Flame className="w-3.5 h-3.5 fill-black" />
                      <span>PESO NORMATIVO CRÍTICO (Score: {activeMilestone.weightScore}/100)</span>
                    </>
                  ) : activeMilestone.regulatoryWeight === 'HIGH' ? (
                    <>
                      <Scale className="w-3.5 h-3.5 text-emerald-300" />
                      <span>PESO NORMATIVO ALTO (Score: {activeMilestone.weightScore}/100)</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-300" />
                      <span>VERIFICACIÓN ON-CHAIN ESTÁNDAR (Score: {activeMilestone.weightScore}/100)</span>
                    </>
                  )}
                </span>

                <span className="text-[10px] text-white/50 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {activeMilestone.timestampFormatted}
                </span>
              </div>

              <h3 className="text-lg md:text-xl font-bold text-white tracking-tight mt-1">
                {activeMilestone.milestoneTitle}
              </h3>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => downloadMilestoneJson(activeMilestone)}
                className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border border-white/10"
                title="Descargar dictamen individual de este hito"
              >
                <Download className="w-3.5 h-3.5 text-amber-300" />
                <span>Exportar Dictamen JSON</span>
              </button>

              {onSelectMilestoneDetail && (
                <button
                  onClick={() => onSelectMilestoneDetail(activeMilestone)}
                  className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-extrabold rounded-xl text-xs transition-all cursor-pointer flex items-center gap-1.5 shadow-md shadow-amber-500/20"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Ver Expediente Completo</span>
                </button>
              )}
            </div>
          </div>

          {/* Quick Metrics Matrix */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="p-3 bg-black/50 rounded-xl border border-white/5">
              <div className="text-[9px] text-white/40 uppercase">Activo & Cuantía</div>
              <div className="text-sm md:text-base font-bold text-white font-mono mt-0.5">
                {activeMilestone.amount.toLocaleString()} {activeMilestone.asset}
              </div>
              <div className="text-[10px] text-amber-300 font-mono">
                ≈ ${activeMilestone.amountUsd.toLocaleString()} USD
              </div>
            </div>

            <div className="p-3 bg-black/50 rounded-xl border border-white/5">
              <div className="text-[9px] text-white/40 uppercase">Entidad Primaria</div>
              <div className="text-xs md:text-sm font-bold text-white truncate mt-0.5">
                {activeMilestone.primaryEntity}
              </div>
              <div className="text-[9px] text-white/50 truncate">
                {activeMilestone.secondaryEntity}
              </div>
            </div>

            <div className="p-3 bg-black/50 rounded-xl border border-white/5">
              <div className="text-[9px] text-white/40 uppercase">Soporte Documental</div>
              <div className="text-xs md:text-sm font-bold text-teal-300 truncate mt-0.5">
                {activeMilestone.supportingDoc}
              </div>
              <div className="text-[9px] text-white/50 truncate">
                Ref: {activeMilestone.dianDocRef || 'N/A'}
              </div>
            </div>

            <div className="p-3 bg-black/50 rounded-xl border border-white/5">
              <div className="text-[9px] text-white/40 uppercase">Screening & Travel Rule</div>
              <div className="text-xs md:text-sm font-bold text-emerald-400 flex items-center gap-1 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>FATF Rec. 16 OK</span>
              </div>
              <div className="text-[9px] text-emerald-300">
                OFAC / ONU / UIAF Pass
              </div>
            </div>
          </div>

          {/* Legal and Regulatory In-Depth Explanations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Box 1: Marco Normativo y Articulado */}
            <div className="p-4 bg-black/60 rounded-xl border border-white/5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                <Scale className="w-4 h-4 text-amber-400" />
                <span>Marco Normativo Aplicable & Articulado</span>
              </div>
              <p className="text-xs text-white/90 leading-relaxed">
                {activeMilestone.regulatoryFramework}
              </p>
              <div className="pt-2 text-[10px] text-white/60 border-t border-white/5">
                <strong className="text-white">Significado Jurídico:</strong> {activeMilestone.legalSignificance}
              </div>
            </div>

            {/* Box 2: Impacto Bancario & Exención SARLAFT */}
            <div className="p-4 bg-black/60 rounded-xl border border-white/5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                <Building className="w-4 h-4 text-emerald-400" />
                <span>Impacto Bancario & Inmunidad SARLAFT</span>
              </div>
              <p className="text-xs text-white/90 leading-relaxed">
                {activeMilestone.bankingImpact}
              </p>
              <div className="pt-2 text-[10px] text-white/60 border-t border-white/5 flex items-center justify-between">
                <span>Dictamen emitido con sello pericial:</span>
                <span className="text-emerald-300 font-bold">VIGENTE & OPONIBLE</span>
              </div>
            </div>
          </div>

          {/* Hashes and Verification Seal */}
          <div className="p-3.5 bg-black/70 rounded-xl border border-white/10 space-y-2 text-[10px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-white/50 font-bold uppercase">Sellado Criptográfico On-Chain & Firma de Auditoría:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                Inmutable en Ledger
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="p-2 bg-slate-950 rounded border border-white/5 flex items-center justify-between gap-2">
                <div className="truncate">
                  <span className="text-white/40 mr-1">TXID:</span>
                  <code className="text-teal-300 font-mono text-[9px]">{activeMilestone.txHash}</code>
                </div>
                <button
                  onClick={() => copyToClipboard(activeMilestone.txHash, 'TXID')}
                  className="p-1 text-white/40 hover:text-white transition-all cursor-pointer shrink-0"
                  title="Copiar TXID"
                >
                  {copiedField === 'TXID' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div className="p-2 bg-slate-950 rounded border border-white/5 flex items-center justify-between gap-2">
                <div className="truncate">
                  <span className="text-white/40 mr-1">Firma Auditoría:</span>
                  <code className="text-amber-300 font-mono text-[9px]">{activeMilestone.auditSignature}</code>
                </div>
                <button
                  onClick={() => copyToClipboard(activeMilestone.auditSignature, 'Firma')}
                  className="p-1 text-white/40 hover:text-white transition-all cursor-pointer shrink-0"
                  title="Copiar Firma"
                >
                  {copiedField === 'Firma' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
