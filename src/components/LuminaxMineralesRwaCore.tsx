import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Gem,
  FileCheck2,
  ShieldCheck,
  Scale,
  Database,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Search,
  Download,
  Plus
} from 'lucide-react';
import { cn } from '../lib/utils';
import { safeJson } from './reynax/types';
import type {
  MineralesRwaDashboardState,
  RwaGovernanceProposal
} from '../server/mineralesRwaCore';

type MineralesTabId =
  | 'VALUATION_ORACLE'
  | 'QP_CP_VALIDATOR'
  | 'RWA_GOVERNANCE'
  | 'LEGAL_ANM_PORTAL'
  | 'EVENT_SOURCING_ROADMAP';

const ROADMAP_STEPS = [
  {
    id: 1,
    title: 'Ejecutar inventario técnico y cierre de QA/QC para alcanzar el 100% NI 43-101',
    detail: 'Consolidación de barrenos, control CRM/duplicados/blancos y firma del motor QP/CP.'
  },
  {
    id: 2,
    title: 'Implementar oráculo de precios y tasa FX con firma digital de auditoría',
    detail: 'Ingesta LBMA / LME / TRM USD-COP con sello HMAC-SHA256 verificable por lote.'
  },
  {
    id: 3,
    title: 'Despliegue del módulo de gobernanza para la gestión del activo RWA',
    detail: 'Quórum multipartito para custodia, asignación de reservas y liquidación de regalías.'
  },
  {
    id: 4,
    title: 'Auditoría legal y validación de cumplimiento minero ANM-COL-45812-T',
    detail: 'Verificación documental del título minero ANM, PMA ambiental y trazabilidad SHA-256.'
  },
  {
    id: 5,
    title: 'Formalización de la estructura societaria y tributaria dentro del ecosistema digital',
    detail: 'Estatutos SPV/SAS, registro RUT DIAN y cálculo transparente de regalías mineras.'
  }
];

function formatUsd(val: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(val);
}

function formatCop(val: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(val);
}

export const LuminaxMineralesRwaCore: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MineralesTabId>('VALUATION_ORACLE');
  const [state, setState] = useState<MineralesRwaDashboardState | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  // Oracle FX input
  const [customUsdCop, setCustomUsdCop] = useState<string>('');

  // QP/CP Batch Form
  const [batchCode, setBatchCode] = useState<string>('QAQC-45812-2026-B15');
  const [qpName, setQpName] = useState<string>('Ing. Geólogo Senior · P.Geo #QP-4418');
  const [qpLicense, setQpLicense] = useState<string>('AUSIMM-QP-4418-COL');
  const [crmDrift, setCrmDrift] = useState<number>(2.15);
  const [dupRpd, setDupRpd] = useState<number>(7.4);
  const [blankPpm, setBlankPpm] = useState<number>(0.012);
  const [cocSealed, setCocSealed] = useState<boolean>(true);
  const [crsValid, setCrsValid] = useState<boolean>(true);

  // Legal Doc Filter
  const [docSearch, setDocSearch] = useState<string>('');

  // Governance Proposal Form
  const [newPropTitle, setNewPropTitle] = useState<string>('');
  const [newPropScope, setNewPropScope] = useState<RwaGovernanceProposal['scope']>('CORPORATE_SPV');
  const [newPropImpact, setNewPropImpact] = useState<number>(1500000);

  const loadState = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/minerales-rwa/state');
      const data = await safeJson<{ success: boolean; state: MineralesRwaDashboardState }>(res);
      setState(data.state);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error cargando estado Minerales RWA.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadState();
  }, [loadState]);

  const handleRefreshOracle = async () => {
    setBusyAction('ORACLE');
    setErrorMsg(null);
    setStatusNote(null);
    try {
      const parsedRate = customUsdCop.trim() ? Number(customUsdCop) : undefined;
      const res = await fetch('/api/minerales-rwa/oracle/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          parsedRate && Number.isFinite(parsedRate) ? { usdCopRate: parsedRate } : {}
        )
      });
      const data = await safeJson<{ success: boolean; state: MineralesRwaDashboardState }>(res);
      setState(data.state);
      setStatusNote(
        `Oráculo ${data.state.oracle.oracleId} firmado (TRM ${data.state.oracle.usdCopRate} COP/USD).`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'No se pudo firmar el oráculo.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleRunQpCp = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyAction('QP_CP');
    setErrorMsg(null);
    setStatusNote(null);
    try {
      const res = await fetch('/api/minerales-rwa/qp-cp/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          batchCode,
          qualifiedPersonName: qpName,
          licenseId: qpLicense,
          crmDriftPct: crmDrift,
          duplicateRpdPct: dupRpd,
          blankContaminationPpm: blankPpm,
          chainOfCustodySealed: cocSealed,
          crsValidated: crsValid
        })
      });
      const data = await safeJson<{ success: boolean; state: MineralesRwaDashboardState }>(res);
      setState(data.state);
      setStatusNote(
        `Validación ${data.state.latestQpCp.validationId}: ${data.state.latestQpCp.overallStatus} (${data.state.latestQpCp.ni43101CompliancePct}%).`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error ejecutando validación QP/CP.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleVerifyDoc = async (docId: string) => {
    setBusyAction(`DOC_${docId}`);
    setErrorMsg(null);
    setStatusNote(null);
    try {
      const res = await fetch(`/api/minerales-rwa/documents/${encodeURIComponent(docId)}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const data = await safeJson<{ success: boolean; state: MineralesRwaDashboardState }>(res);
      setState(data.state);
      setStatusNote(`Documento ${docId} verificado y sellado en la bitácora Event Sourcing.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error verificando documento.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleVoteProposal = async (proposalId: string, decision: 'APPROVE' | 'REJECT') => {
    setBusyAction(`VOTE_${proposalId}`);
    setErrorMsg(null);
    setStatusNote(null);
    try {
      const res = await fetch(
        `/api/minerales-rwa/governance/${encodeURIComponent(proposalId)}/vote`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ decision })
        }
      );
      const data = await safeJson<{ success: boolean; state: MineralesRwaDashboardState }>(res);
      setState(data.state);
      setStatusNote(`Voto registrado en propuesta ${proposalId}.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error registrando voto.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleCreateProposal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPropTitle.trim()) return;
    setBusyAction('CREATE_PROP');
    setErrorMsg(null);
    setStatusNote(null);
    try {
      const res = await fetch('/api/minerales-rwa/governance/proposals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newPropTitle,
          scope: newPropScope,
          collateralImpactUsd: newPropImpact
        })
      });
      const data = await safeJson<{ success: boolean; state: MineralesRwaDashboardState }>(res);
      setState(data.state);
      setNewPropTitle('');
      setStatusNote('Propuesta de gobernanza RWA emitida en el ledger Event Sourcing.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error creando propuesta RWA.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleExportLedger = () => {
    if (!state) return;
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `luminax-minerales-rwa-${state.concessionTitle.toLowerCase()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const filteredDocs = useMemo(() => {
    if (!state) return [];
    const q = docSearch.trim().toLowerCase();
    if (!q) return state.documents;
    return state.documents.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.referenceCode.toLowerCase().includes(q) ||
        d.authority.toLowerCase().includes(q)
    );
  }, [state, docSearch]);

  const tabs: Array<{
    id: MineralesTabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'VALUATION_ORACLE', label: 'Valoración & Oráculo FX', icon: Gem },
    { id: 'QP_CP_VALIDATOR', label: 'Motor QP/CP (NI 43-101)', icon: FileCheck2 },
    { id: 'RWA_GOVERNANCE', label: 'Gobernanza RWA', icon: Scale },
    { id: 'LEGAL_ANM_PORTAL', label: 'Cumplimiento ANM-45812-T', icon: ShieldCheck },
    { id: 'EVENT_SOURCING_ROADMAP', label: 'Event Sourcing & Ruta', icon: Database }
  ];

  return (
    <div
      id="luminax-minerales-rwa-core"
      className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 md:p-6 text-slate-100 space-y-5"
    >
      {/* Header */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-amber-400">
            <Gem className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">
              LuminaX Minerales RWA Core
            </h2>
            <p className="text-xs text-slate-400">
              Trazabilidad mineral NI 43-101 · Título ANM-COL-45812-T · Oráculo Precio/FX firmado · Event Sourcing inmutable.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleRefreshOracle}
            disabled={busyAction === 'ORACLE' || loading}
            className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            <RefreshCw className={cn('w-3.5 h-3.5', busyAction === 'ORACLE' && 'animate-spin')} />
            <span>Firmar Oráculo Precio/FX</span>
          </button>

          <button
            type="button"
            onClick={handleExportLedger}
            disabled={!state}
            className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" />
            <span>Exportar Ledger</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-700/70 text-rose-200 text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {statusNote && (
        <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-700/60 text-emerald-200 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{statusNote}</span>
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
            <div className="text-xs text-slate-400">Valor Neto Colateral RWA (USD)</div>
            <div className="text-xl font-bold font-mono tabular-nums text-amber-300">
              {formatUsd(state.totals.totalNetRwaUsd)}
            </div>
            <div className="text-[11px] text-slate-500 font-mono tabular-nums">
              Bruto: {formatUsd(state.totals.totalGrossUsd)}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Valoración Equivalente COP</div>
            <div className="text-xl font-bold font-mono tabular-nums text-white truncate">
              {formatCop(state.totals.totalNetRwaCop)}
            </div>
            <div className="text-[11px] text-slate-500 font-mono tabular-nums">
              TRM Firmada: {state.oracle.usdCopRate} COP/USD
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Cumplimiento QA/QC · QP/CP</div>
            <div className="text-xl font-bold font-mono tabular-nums text-emerald-400">
              {state.latestQpCp.ni43101CompliancePct}% ({state.totals.avgQaQcPct}% Prom.)
            </div>
            <div className="text-[11px] text-slate-500 font-mono">
              {state.latestQpCp.overallStatus === 'CERTIFIED_NI_43_101'
                ? 'Certificado NI 43-101'
                : 'Requiere Remediación QA'}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
            <div className="text-xs text-slate-400">Expediente Legal y Eventos</div>
            <div className="text-xl font-bold font-mono tabular-nums text-cyan-300">
              {state.totals.verifiedDocsCount}/{state.totals.totalDocsCount} Docs · #{state.events[0]?.seq ?? 1}
            </div>
            <div className="text-[11px] text-slate-500 font-mono">
              Título {state.concessionTitle}
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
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
                  ? 'bg-amber-950/50 border-amber-500/70 text-amber-200 font-semibold'
                  : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
              )}
            >
              <Icon className={cn('w-3.5 h-3.5', isActive ? 'text-amber-400' : 'text-slate-500')} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: VALUATION & SIGNED FX ORACLE */}
      {activeTab === 'VALUATION_ORACLE' && state && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Oráculo de Precios Spot & Tasa FX con Firma Digital de Auditoría
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  {state.oracle.oracleId} · {state.oracle.signerKeyId} ·{' '}
                  {new Date(state.oracle.timestamp).toLocaleString('es-ES', { hour12: false })}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="1"
                  min={3200}
                  max={5600}
                  value={customUsdCop}
                  onChange={(e) => setCustomUsdCop(e.target.value)}
                  placeholder={`TRM (${state.oracle.usdCopRate})`}
                  className="w-36 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono tabular-nums text-white"
                />
                <button
                  type="button"
                  onClick={handleRefreshOracle}
                  disabled={busyAction === 'ORACLE'}
                  className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                >
                  Actualizar & Firmar
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 text-xs font-mono tabular-nums">
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-slate-400 text-[11px]">TRM USD / COP</div>
                <div className="text-base font-bold text-white">{state.oracle.usdCopRate}</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-slate-400 text-[11px]">Oro Spot (Au / oz)</div>
                <div className="text-base font-bold text-amber-300">${state.oracle.pricesUsd.AU_OZ}</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-slate-400 text-[11px]">Cobre LME (Cu / t)</div>
                <div className="text-base font-bold text-cyan-300">${state.oracle.pricesUsd.CU_TON}</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-slate-400 text-[11px]">Litio Li2CO3 (/ t)</div>
                <div className="text-base font-bold text-emerald-300">${state.oracle.pricesUsd.LI2CO3_TON}</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-slate-400 text-[11px]">NdPr (/ kg)</div>
                <div className="text-base font-bold text-slate-200">${state.oracle.pricesUsd.NDPR_KG}</div>
              </div>
            </div>

            <div className="text-[11px] font-mono text-slate-400 break-all pt-1">
              Firma Digital Auditoría (HMAC-SHA256): <span className="text-emerald-400">{state.oracle.auditSignature}</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <h3 className="text-sm font-semibold text-white">
              Valoración de Recursos Mineros en Tiempo Real ({state.concessionTitle})
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono tabular-nums">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 pr-3">Lote</th>
                    <th className="py-2 px-3">Recurso Mineral</th>
                    <th className="py-2 px-3">Categoría NI 43-101</th>
                    <th className="py-2 px-3 text-right">Ley</th>
                    <th className="py-2 px-3 text-right">Recuperable</th>
                    <th className="py-2 px-3 text-right">QA/QC</th>
                    <th className="py-2 px-3 text-right">Valor Neto RWA (USD)</th>
                    <th className="py-2 pl-3 text-right">Valor Neto (COP)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {state.assets.map((lot) => (
                    <tr key={lot.assetId}>
                      <td className="py-2.5 pr-3 text-slate-300">{lot.assetId}</td>
                      <td className="py-2.5 px-3 text-white font-sans font-medium">{lot.mineralName}</td>
                      <td className="py-2.5 px-3 text-slate-300">{lot.classification}</td>
                      <td className="py-2.5 px-3 text-right text-cyan-300">{lot.gradeLabel}</td>
                      <td className="py-2.5 px-3 text-right text-slate-200">
                        {lot.recoverableUnits.toLocaleString()} {lot.unitLabel}
                      </td>
                      <td className="py-2.5 px-3 text-right text-emerald-400">
                        {lot.qaQcCompletionPct}%
                      </td>
                      <td className="py-2.5 px-3 text-right text-amber-300 font-semibold">
                        {formatUsd(lot.netRwaValueUsd)}
                      </td>
                      <td className="py-2.5 pl-3 text-right text-slate-300">
                        {formatCop(lot.netRwaValueCop)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: QP/CP AUTOMATED VALIDATOR */}
      {activeTab === 'QP_CP_VALIDATOR' && state && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <form
            onSubmit={handleRunQpCp}
            className="lg:col-span-5 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3 text-xs"
          >
            <h3 className="text-sm font-semibold text-white border-b border-slate-800 pb-2">
              Motor de Validación QP/CP Automatizado (NI 43-101)
            </h3>

            <label className="block space-y-1">
              <span className="text-slate-400">Lote de Ensayos QA/QC</span>
              <input
                type="text"
                value={batchCode}
                onChange={(e) => setBatchCode(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 font-mono text-white"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-slate-400">Qualified Person (QP/CP)</span>
                <input
                  type="text"
                  value={qpName}
                  onChange={(e) => setQpName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-slate-400">Licencia Profesional</span>
                <input
                  type="text"
                  value={qpLicense}
                  onChange={(e) => setQpLicense(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-mono text-white"
                />
              </label>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <label className="block space-y-1">
                <span className="text-slate-400">Deriva CRM (%)</span>
                <input
                  type="number"
                  step="0.1"
                  value={crmDrift}
                  onChange={(e) => setCrmDrift(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 font-mono tabular-nums text-white"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-slate-400">Duplicados RPD (%)</span>
                <input
                  type="number"
                  step="0.1"
                  value={dupRpd}
                  onChange={(e) => setDupRpd(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 font-mono tabular-nums text-white"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-slate-400">Blancos (ppm)</span>
                <input
                  type="number"
                  step="0.005"
                  value={blankPpm}
                  onChange={(e) => setBlankPpm(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 font-mono tabular-nums text-white"
                />
              </label>
            </div>

            <div className="space-y-2 pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={cocSealed}
                  onChange={(e) => setCocSealed(e.target.checked)}
                  className="accent-emerald-500"
                />
                <span className="text-slate-300">Cadena de custodia sellada (ISO 17025)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={crsValid}
                  onChange={(e) => setCrsValid(e.target.checked)}
                  className="accent-emerald-500"
                />
                <span className="text-slate-300">Coordenadas PostGIS y título ANM-COL-45812-T validados</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={busyAction === 'QP_CP'}
              className="w-full py-2 px-4 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold cursor-pointer"
            >
              {busyAction === 'QP_CP' ? 'Validando…' : 'Ejecutar Validación QP/CP'}
            </button>
          </form>

          <div className="lg:col-span-7 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Dictamen Técnico {state.latestQpCp.validationId} ({state.latestQpCp.batchCode})
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  {state.latestQpCp.qualifiedPersonName} · {state.latestQpCp.licenseId}
                </p>
              </div>
              <span
                className={cn(
                  'text-xs font-mono font-semibold',
                  state.latestQpCp.overallStatus === 'CERTIFIED_NI_43_101'
                    ? 'text-emerald-400'
                    : 'text-rose-400'
                )}
              >
                {state.latestQpCp.overallStatus} ({state.latestQpCp.ni43101CompliancePct}%)
              </span>
            </div>

            <div className="divide-y divide-slate-800/80">
              {state.latestQpCp.checks.map((chk) => (
                <div
                  key={chk.code}
                  className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-100">{chk.label}</div>
                    <div className="text-[11px] font-mono text-slate-400">
                      {chk.code} · Umbral requerido: {chk.threshold}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 font-mono tabular-nums">
                    <span className="text-slate-200">{chk.observed}</span>
                    <span className={chk.passed ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'}>
                      {chk.passed ? 'APROBADO' : 'FUERA DE RANGO'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-[11px] font-mono text-cyan-300 break-all pt-1">
              Atestación SHA-256: {state.latestQpCp.attestationSha256}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: RWA GOVERNANCE */}
      {activeTab === 'RWA_GOVERNANCE' && state && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <h3 className="text-sm font-semibold text-white border-b border-slate-800 pb-2">
              Gobernanza del Activo RWA y Formalización Societaria SPV
            </h3>
            <div className="divide-y divide-slate-800/80">
              {state.proposals.map((prop) => (
                <div
                  key={prop.proposalId}
                  className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="font-semibold text-white">{prop.title}</div>
                    <div className="text-[11px] font-mono tabular-nums text-slate-400">
                      {prop.proposalId} · {prop.scope} · Impacto {formatUsd(prop.collateralImpactUsd)} · Votos{' '}
                      {prop.approvals}/{prop.requiredApprovals} ·{' '}
                      <span
                        className={
                          prop.status === 'APPROVED'
                            ? 'text-emerald-400'
                            : prop.status === 'REJECTED'
                              ? 'text-rose-400'
                              : 'text-amber-300'
                        }
                      >
                        {prop.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={prop.status !== 'VOTING' || busyAction === `VOTE_${prop.proposalId}`}
                      onClick={() => handleVoteProposal(prop.proposalId, 'APPROVE')}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-semibold cursor-pointer whitespace-nowrap disabled:opacity-40"
                    >
                      Aprobar
                    </button>
                    <button
                      type="button"
                      disabled={prop.status !== 'VOTING' || busyAction === `VOTE_${prop.proposalId}`}
                      onClick={() => handleVoteProposal(prop.proposalId, 'REJECT')}
                      className="px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-700 cursor-pointer whitespace-nowrap disabled:opacity-40"
                    >
                      Rechazar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleCreateProposal}
            className="lg:col-span-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3 text-xs"
          >
            <h3 className="text-sm font-semibold text-white border-b border-slate-800 pb-2">
              Nueva Resolución Societaria / RWA
            </h3>
            <label className="block space-y-1">
              <span className="text-slate-400">Título de la Resolución</span>
              <input
                type="text"
                value={newPropTitle}
                onChange={(e) => setNewPropTitle(e.target.value)}
                placeholder="Ej. Emisión tramo Litio SPV Q1…"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-white"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-slate-400">Ámbito</span>
              <select
                value={newPropScope}
                onChange={(e) => setNewPropScope(e.target.value as RwaGovernanceProposal['scope'])}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
              >
                <option value="CORPORATE_SPV">Estructura Societaria SPV / Tributaria</option>
                <option value="ORACLE_CUSTODY">Custodia y Oráculo</option>
                <option value="RESERVE_ALLOCATION">Asignación de Reservas</option>
                <option value="ROYALTY_SETTLEMENT">Regalías ANM</option>
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-slate-400">Colateral Asociado (USD)</span>
              <input
                type="number"
                min={50000}
                step={50000}
                value={newPropImpact}
                onChange={(e) => setNewPropImpact(Number(e.target.value) || 50000)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 font-mono tabular-nums text-white"
              />
            </label>
            <button
              type="submit"
              disabled={busyAction === 'CREATE_PROP' || newPropTitle.trim().length < 6}
              className="w-full py-2 px-4 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Emitir Propuesta</span>
            </button>
          </form>
        </div>
      )}

      {/* TAB 4: LEGAL ANM-COL-45812-T PORTAL */}
      {activeTab === 'LEGAL_ANM_PORTAL' && state && (
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-white">
                Repositorio Legal Minero y Tributario ({state.concessionTitle})
              </h3>
              <p className="text-xs text-slate-400">
                Verificación criptográfica de títulos ANM, licencias ambientales, informes NI 43-101 y estatutos SPV.
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={docSearch}
                onChange={(e) => setDocSearch(e.target.value)}
                placeholder="Buscar documento o código…"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200"
              />
            </div>
          </div>

          <div className="divide-y divide-slate-800/80">
            {filteredDocs.map((doc) => (
              <div
                key={doc.docId}
                className="py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="font-semibold text-white">{doc.title}</div>
                  <div className="text-[11px] font-mono text-slate-400">
                    {doc.referenceCode} · {doc.authority} ·{' '}
                    <span className={doc.status === 'VERIFIED' ? 'text-emerald-400' : 'text-amber-300'}>
                      {doc.status === 'VERIFIED' ? 'VERIFICADO' : 'EN REVISIÓN'}
                    </span>
                  </div>
                  <div className="text-[10px] font-mono text-cyan-300 break-all">
                    SHA-256: {doc.documentSha256}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={busyAction === `DOC_${doc.docId}`}
                  onClick={() => handleVerifyDoc(doc.docId)}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-700 font-medium cursor-pointer whitespace-nowrap shrink-0"
                >
                  {doc.status === 'VERIFIED' ? 'Re-verificar Hash' : 'Certificar Documento'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: EVENT SOURCING & ROADMAP */}
      {activeTab === 'EVENT_SOURCING_ROADMAP' && state && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <h3 className="text-sm font-semibold text-white border-b border-slate-800 pb-2">
              Bitácora de Auditoría Encadenada (Event Sourcing)
            </h3>
            <div className="divide-y divide-slate-800/80 max-h-96 overflow-y-auto">
              {state.events.map((ev) => (
                <div key={ev.eventId} className="py-2.5 space-y-1 text-xs font-mono">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-amber-300 font-semibold">
                      #{ev.seq} · {ev.eventType}
                    </span>
                    <span className="text-slate-400 tabular-nums">
                      {new Date(ev.timestamp).toLocaleString('es-ES', { hour12: false })}
                    </span>
                  </div>
                  <div className="text-slate-200 font-sans">{ev.summary}</div>
                  <div className="text-[10px] text-cyan-300 break-all">EventHash: {ev.eventHash}</div>
                  <div className="text-[10px] text-slate-500 break-all">PrevHash: {ev.prevHash}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <h3 className="text-sm font-semibold text-white border-b border-slate-800 pb-2">
              Hoja de Ruta Minerales RWA Core (5 Fases)
            </h3>
            <div className="space-y-3">
              {ROADMAP_STEPS.map((item) => (
                <div key={item.id} className="flex items-start gap-3 text-xs">
                  <span className="font-mono tabular-nums font-bold text-amber-400 pt-0.5">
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
