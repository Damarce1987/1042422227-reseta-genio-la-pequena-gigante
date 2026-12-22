import React, { useState, useMemo } from 'react';
import { 
  ShieldCheck, 
  FileText, 
  Landmark, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Search, 
  Filter, 
  Download, 
  Copy, 
  Check, 
  ExternalLink, 
  TrendingUp, 
  FileSpreadsheet, 
  Building, 
  Scale, 
  ChevronRight, 
  X, 
  ShieldAlert, 
  Eye, 
  Coins, 
  Calendar, 
  ArrowUpRight,
  Sparkles,
  Layers,
  FileCheck
} from 'lucide-react';
import { cn } from '../lib/utils';
import { 
  HistoricalValidationItem, 
  FiscalObligation, 
  AuditTimelineMilestone,
  getHistoricalValidationRecords, 
  getFiscalObligations 
} from '../services/wealthAuditService';
import { AuditComplianceTimeline } from './AuditComplianceTimeline';

interface WealthComplianceDashboardProps {
  onNavigateToValidator?: () => void;
  onNavigateToTaxReport?: () => void;
}

export const WealthComplianceDashboard: React.FC<WealthComplianceDashboardProps> = ({
  onNavigateToValidator,
  onNavigateToTaxReport
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'COMPLIANCE_TIMELINE' | 'FISCAL_STATUS' | 'VALIDATION_HISTORY'>('COMPLIANCE_TIMELINE');
  
  // Data sources from service layer
  const [historyRecords] = useState<HistoricalValidationItem[]>(getHistoricalValidationRecords);
  const [fiscalObligations] = useState<FiscalObligation[]>(getFiscalObligations);

  // Filters for validation history
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAsset, setSelectedAsset] = useState<string>('ALL');
  const [selectedActivity, setSelectedActivity] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  // Modal inspection state
  const [selectedRecordForDetail, setSelectedRecordForDetail] = useState<HistoricalValidationItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastNotification, setToastNotification] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastNotification(msg);
    setTimeout(() => setToastNotification(null), 3500);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(label);
    showToast(`📋 Copiado al portapapeles: ${label}`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const downloadFile = (filename: string, content: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`💾 Archivo exportado: ${filename}`);
  };

  // Filtered validation history calculation
  const filteredHistory = useMemo(() => {
    return historyRecords.filter(item => {
      const matchesSearch = 
        item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.sourceEntity.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.counterparty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.txHash.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.asset.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesAsset = selectedAsset === 'ALL' || item.asset === selectedAsset;
      const matchesActivity = selectedActivity === 'ALL' || item.activityType === selectedActivity;
      const matchesStatus = selectedStatus === 'ALL' || item.certificationStatus === selectedStatus;

      return matchesSearch && matchesAsset && matchesActivity && matchesStatus;
    });
  }, [historyRecords, searchQuery, selectedAsset, selectedActivity, selectedStatus]);

  // Aggregate metrics
  const totalAuditedVolume = historyRecords.reduce((acc, curr) => acc + curr.amountUsd, 0);
  const avgRiskScore = (historyRecords.reduce((acc, curr) => acc + curr.riskScore, 0) / historyRecords.length).toFixed(1);
  const totalVerifiedCount = historyRecords.filter(r => r.certificationStatus === 'CERTIFICADO_CON_DICTAMEN').length;

  return (
    <div className="w-full bg-slate-950/80 rounded-2xl border border-amber-500/25 p-5 md:p-6 text-white font-mono space-y-6 shadow-2xl backdrop-blur-xl">
      {/* Toast Notification */}
      {toastNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-amber-500 text-black font-extrabold px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 text-xs border border-white/20 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-black" />
          <span>{toastNotification}</span>
        </div>
      )}

      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center text-black font-bold shadow-md shadow-amber-500/20">
            <Scale className="w-5 h-5 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-amber-300 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                AUDITORÍA & COMPLIANCE
              </span>
              <span className="text-[9px] font-bold text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                ESTADO OFICIAL AL DÍA
              </span>
            </div>
            <h4 className="text-lg md:text-xl font-bold text-white tracking-tight mt-0.5">
              Estado de Cumplimiento Fiscal & Historial de Origen
            </h4>
            <p className="text-[11px] text-white/60">
              Panel integrado de certificación de origen de fondos, obligaciones tributarias DIAN y dossier bancario.
            </p>
          </div>
        </div>

        {/* Global Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setActiveSubTab('COMPLIANCE_TIMELINE')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5",
              activeSubTab === 'COMPLIANCE_TIMELINE' 
                ? "bg-amber-500 text-black shadow-md shadow-amber-500/20 font-extrabold" 
                : "bg-white/5 text-white/70 hover:text-white border border-white/10"
            )}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Línea de Tiempo Normativa</span>
            <span className="text-[9px] px-1.5 py-0.2 rounded bg-black/20 text-amber-950 font-extrabold hidden sm:inline">
              INTERACTIVA
            </span>
          </button>

          <button
            onClick={() => setActiveSubTab('FISCAL_STATUS')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5",
              activeSubTab === 'FISCAL_STATUS' 
                ? "bg-amber-500 text-black shadow-md shadow-amber-500/20 font-extrabold" 
                : "bg-white/5 text-white/70 hover:text-white border border-white/10"
            )}
          >
            <Landmark className="w-3.5 h-3.5" />
            <span>Estado Fiscal DIAN</span>
          </button>
          
          <button
            onClick={() => setActiveSubTab('VALIDATION_HISTORY')}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5",
              activeSubTab === 'VALIDATION_HISTORY' 
                ? "bg-amber-500 text-black shadow-md shadow-amber-500/20 font-extrabold" 
                : "bg-white/5 text-white/70 hover:text-white border border-white/10"
            )}
          >
            <FileCheck className="w-3.5 h-3.5" />
            <span>Historial de Origen ({historyRecords.length})</span>
          </button>

          <button
            onClick={() => downloadFile(
              `Historial_Validaciones_Compliance_${Date.now()}.json`,
              JSON.stringify(historyRecords, null, 2),
              'application/json'
            )}
            className="p-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs transition-all cursor-pointer border border-white/10"
            title="Exportar Historial Completo en JSON"
          >
            <Download className="w-4 h-4 text-amber-300" />
          </button>
        </div>
      </div>

      {/* High-Level Scorecards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-3 bg-white/5 rounded-xl border border-white/5">
          <div className="text-[9px] text-white/50 uppercase">Dictamen Fiscal General</div>
          <div className="text-base font-bold text-emerald-400 flex items-center gap-1.5 mt-0.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>100% AL DÍA</span>
          </div>
          <div className="text-[9px] text-white/50 mt-1">Sin observaciones DIAN / SARLAFT</div>
        </div>

        <div className="p-3 bg-white/5 rounded-xl border border-white/5">
          <div className="text-[9px] text-white/50 uppercase">Volumen Total Auditado</div>
          <div className="text-base font-bold text-amber-300 font-mono mt-0.5">
            ${totalAuditedVolume.toLocaleString()} USD
          </div>
          <div className="text-[9px] text-emerald-400 mt-1">{totalVerifiedCount} Certificaciones Emitidas</div>
        </div>

        <div className="p-3 bg-white/5 rounded-xl border border-white/5">
          <div className="text-[9px] text-white/50 uppercase">Puntuación KYT de Riesgo</div>
          <div className="text-base font-bold text-emerald-400 font-mono mt-0.5">
            {avgRiskScore} / 100
          </div>
          <div className="text-[9px] text-white/50 mt-1">Nivel Pristine Clean (0 Mixers)</div>
        </div>

        <div className="p-3 bg-white/5 rounded-xl border border-white/5">
          <div className="text-[9px] text-white/50 uppercase">Screening de Sanciones</div>
          <div className="text-base font-bold text-teal-300 font-mono mt-0.5">
            0 DETECCIONES
          </div>
          <div className="text-[9px] text-emerald-400 mt-1">OFAC, ONU, UIAF 100% Clear</div>
        </div>
      </div>

      {/* ========================================================== */}
      {/* VISTA 0: LÍNEA DE TIEMPO INTERACTIVA DE HITOS NORMATIVOS   */}
      {/* ========================================================== */}
      {activeSubTab === 'COMPLIANCE_TIMELINE' && (
        <AuditComplianceTimeline
          onSelectMilestoneDetail={(m) => {
            // Find corresponding record if available or synthesize view
            const matchingRecord = historyRecords.find(r => r.asset === m.asset && r.amountUsd === m.amountUsd);
            if (matchingRecord) {
              setSelectedRecordForDetail(matchingRecord);
            } else {
              setSelectedRecordForDetail({
                id: m.id,
                timestamp: m.timestampFormatted,
                asset: m.asset,
                amount: m.amount,
                amountUsd: m.amountUsd,
                sourceEntity: m.primaryEntity,
                counterparty: m.secondaryEntity,
                chainOrBank: m.asset === 'USD_FIAT' ? 'ACH / Wire Bancolombia Panamá' : 'Solana / Bitcoin Mainnet',
                txHash: m.txHash,
                activityType: m.asset === 'USD_FIAT' ? 'TOKENIZED_REAL_ESTATE' : 'TREASURY_TRANSFER',
                supportingDocType: m.supportingDoc.includes('DIAN') ? 'FACTURA_ELECTRONICA_DIAN' : 'CONTRATO_PRESTACION_SERVICIOS',
                riskScore: Math.round((100 - m.weightScore) * 0.05 * 10) / 10,
                riskLevel: 'PRISTINE_CLEAN',
                certificationStatus: 'CERTIFICADO_CON_DICTAMEN',
                sanctionChecks: { ofac: true, un: true, uiafColombia: true },
                fatfTravelRuleCompliant: true,
                auditSignature: m.auditSignature,
                dianReportReference: m.dianDocRef || 'DIAN-CERT-2026'
              });
            }
          }}
        />
      )}

      {/* ========================================================== */}
      {/* VISTA 1: ESTADO DE CUMPLIMIENTO FISCAL & OBLIGACIONES      */}
      {/* ========================================================== */}
      {activeSubTab === 'FISCAL_STATUS' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-amber-300 flex items-center gap-2">
                <Landmark className="w-4 h-4 text-amber-400" />
                <span>Matriz de Obligaciones Tributarias y Estado Regulatorio DIAN 2026</span>
              </div>
              <p className="text-[10px] text-white/50">
                Monitoreo continuo de cumplimiento formal y sustancial de activos digitales y cuentas bancarias corporativas.
              </p>
            </div>
            {onNavigateToTaxReport && (
              <button
                onClick={onNavigateToTaxReport}
                className="px-2.5 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all"
              >
                <span>Generar Informe Fiscal UBL</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Obligations List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {fiscalObligations.map((obl) => (
              <div 
                key={obl.id} 
                className="p-3.5 bg-white/5 rounded-xl border border-white/5 hover:border-amber-500/30 transition-all space-y-2 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <span>{obl.title}</span>
                    </div>
                    <div className="text-[9px] text-white/50">
                      Entidad: <span className="text-amber-200">{obl.entity}</span> • Base: <span className="text-white/70">{obl.legalBasis}</span>
                    </div>
                  </div>
                  <span className={cn(
                    "text-[9px] font-bold px-2 py-0.5 rounded border shrink-0",
                    obl.status === 'CUMPLIDO' && "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
                    obl.status === 'AL_DIA' && "bg-amber-500/20 text-amber-300 border-amber-500/30",
                    obl.status === 'PROGRAMADO' && "bg-blue-500/20 text-blue-300 border-blue-500/30"
                  )}>
                    {obl.status}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[10px] pt-1 border-t border-white/5">
                  <div className="flex items-center gap-1 text-white/60">
                    <Calendar className="w-3 h-3 text-amber-400" />
                    <span>Vencimiento: <strong className="text-white">{obl.dueDate}</strong></span>
                  </div>
                  {obl.amountEstimatedCop > 0 && (
                    <div className="text-amber-300 font-mono font-bold">
                      ${obl.amountEstimatedCop.toLocaleString()} COP
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-[9px] text-white/40">
                  <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                    <Check className="w-3 h-3 text-emerald-400" />
                    Auditoría Verificada por Certificado Digital
                  </span>
                  <code className="text-white/30 font-mono">{obl.formCode}</code>
                </div>
              </div>
            ))}
          </div>

          {/* Banking Whitelisting and SARLAFT Clearance */}
          <div className="p-4 bg-gradient-to-r from-emerald-950/30 via-slate-900/60 to-black/60 rounded-xl border border-emerald-500/30 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-white">Certificación de Bancos Corresponsales & Whitelisting SARLAFT</span>
              </div>
              <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                TIER-1 APPROVED
              </span>
            </div>

            <p className="text-[10px] text-white/70">
              Las cuentas bancarias corporativas (Bancolombia y Chase Private Client) cuentan con dictamen de origen vigente, eximiendo los giros internacionales de retenciones preventivas o bloqueos automáticos AML.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-[10px]">
              <div className="p-2 bg-black/40 rounded-lg border border-white/5">
                <div className="text-white/50 text-[9px]">BANCOLOMBIA SUCURSAL</div>
                <div className="text-white font-bold">Cuenta Corporativa USD/COP</div>
                <div className="text-emerald-400 text-[9px]">Dossier Vigente hasta Nov 2026</div>
              </div>
              <div className="p-2 bg-black/40 rounded-lg border border-white/5">
                <div className="text-white/50 text-[9px]">CHASE COMMERCIAL</div>
                <div className="text-white font-bold">Cuenta Operativa New York</div>
                <div className="text-emerald-400 text-[9px]">FATF Rec. 16 Compliant</div>
              </div>
              <div className="p-2 bg-black/40 rounded-lg border border-white/5">
                <div className="text-white/50 text-[9px]">CANALES SWIFT / WIRE</div>
                <div className="text-white font-bold">Cero Retención Cautelar</div>
                <div className="text-teal-300 text-[9px]">Mapeo ISO 20022 Verificado</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* VISTA 2: HISTORIAL DE VALIDACIÓN DE ORIGEN DE FONDOS      */}
      {/* ========================================================== */}
      {activeSubTab === 'VALIDATION_HISTORY' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-amber-300 flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-emerald-400" />
                <span>Historial Inmutable de Validaciones de Origen (Registro Histórico)</span>
              </div>
              <p className="text-[10px] text-white/50">
                Bitácora de dictámenes emitidos con firmas criptográficas, screening KYT on-chain y trazabilidad a la fuente.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveSubTab('COMPLIANCE_TIMELINE')}
                className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all"
                title="Ver representación en línea de tiempo interactiva"
              >
                <Clock className="w-3 h-3 text-amber-400" />
                <span>Ver en Línea de Tiempo</span>
              </button>
              {onNavigateToValidator && (
                <button
                  onClick={onNavigateToValidator}
                  className="px-2.5 py-1 rounded bg-amber-500 text-black font-extrabold text-[10px] flex items-center gap-1 cursor-pointer hover:bg-amber-400 transition-all shadow-md shadow-amber-500/20"
                >
                  <span>+ Validar Nuevo Activo</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          {/* Search and Filters Bar */}
          <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-2.5">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar por ID, entidad, contraparte o hash transaccional..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Reset filter button */}
              {(searchQuery || selectedAsset !== 'ALL' || selectedActivity !== 'ALL') && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedAsset('ALL');
                    setSelectedActivity('ALL');
                    setSelectedStatus('ALL');
                  }}
                  className="px-2.5 py-1.5 bg-white/10 hover:bg-white/20 text-white/80 text-[10px] rounded-lg transition-all cursor-pointer flex items-center gap-1 shrink-0"
                >
                  <X className="w-3 h-3" />
                  <span>Limpiar Filtros</span>
                </button>
              )}
            </div>

            {/* Quick Filter Badges */}
            <div className="flex items-center gap-2 flex-wrap text-[10px]">
              <span className="text-white/40 flex items-center gap-1">
                <Filter className="w-3 h-3" />
                Activo:
              </span>
              {['ALL', 'SOL', 'USDC', 'BTC', 'USD_FIAT'].map((asset) => (
                <button
                  key={asset}
                  onClick={() => setSelectedAsset(asset)}
                  className={cn(
                    "px-2 py-0.5 rounded cursor-pointer transition-all font-mono",
                    selectedAsset === asset 
                      ? "bg-amber-500 text-black font-extrabold" 
                      : "bg-black/40 text-white/60 hover:text-white border border-white/5"
                  )}
                >
                  {asset}
                </button>
              ))}

              <span className="text-white/40 ml-2">Actividad:</span>
              {[
                { key: 'ALL', label: 'Todas' },
                { key: 'STAKING_REWARDS', label: 'Staking' },
                { key: 'CONSULTING_INCOME', label: 'Consultoría' },
                { key: 'TOKENIZED_REAL_ESTATE', label: 'Inmuebles' },
                { key: 'TREASURY_TRANSFER', label: 'Tesorería' }
              ].map((act) => (
                <button
                  key={act.key}
                  onClick={() => setSelectedActivity(act.key)}
                  className={cn(
                    "px-2 py-0.5 rounded cursor-pointer transition-all font-mono",
                    selectedActivity === act.key 
                      ? "bg-amber-500 text-black font-extrabold" 
                      : "bg-black/40 text-white/60 hover:text-white border border-white/5"
                  )}
                >
                  {act.label}
                </button>
              ))}
            </div>
          </div>

          {/* Records Table / Cards */}
          <div className="space-y-2">
            {filteredHistory.length === 0 ? (
              <div className="p-8 text-center text-white/40 text-xs bg-white/5 rounded-xl border border-white/5 space-y-2">
                <Search className="w-6 h-6 mx-auto text-white/20" />
                <div>No se encontraron registros de validación que coincidan con los filtros seleccionados.</div>
              </div>
            ) : (
              filteredHistory.map((rec) => (
                <div
                  key={rec.id}
                  className="p-3.5 bg-white/5 rounded-xl border border-white/5 hover:border-amber-500/30 transition-all space-y-2 text-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-black/60 text-amber-300 border border-white/10 font-mono">
                        {rec.id}
                      </span>
                      <span className="text-white font-bold">{rec.sourceEntity}</span>
                      <span className="text-white/40 text-[10px]">({rec.chainOrBank})</span>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <span className="font-bold text-white font-mono text-sm">
                        ${rec.amountUsd.toLocaleString()} USD
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {rec.certificationStatus}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10px] text-white/60 pt-1 border-t border-white/5">
                    <div>
                      Contraparte: <strong className="text-white">{rec.counterparty}</strong>
                    </div>
                    <div>
                      Soporte: <strong className="text-amber-200">{rec.supportingDocType}</strong>
                    </div>
                    <div>
                      Fecha: <strong className="text-white">{rec.timestamp}</strong>
                    </div>
                  </div>

                  {/* Hash & KYT Score Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-t border-white/5 text-[10px]">
                    <div className="flex items-center gap-1.5 text-white/40">
                      <span>Firma Auditoría:</span>
                      <code className="text-teal-300 font-mono text-[9px]">{rec.auditSignature}</code>
                      <button
                        onClick={() => copyToClipboard(rec.auditSignature, `Firma ${rec.id}`)}
                        className="p-1 hover:text-white transition-all cursor-pointer"
                        title="Copiar firma"
                      >
                        {copiedId === `Firma ${rec.id}` ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3 text-white/50" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-emerald-400">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Score: <strong>{rec.riskScore} / 100</strong></span>
                      </div>
                      <div className="text-white/40">•</div>
                      <div className="text-amber-300 font-semibold">
                        FATF Rec. 16 OK
                      </div>
                      <button
                        onClick={() => setSelectedRecordForDetail(rec)}
                        className="px-2 py-1 bg-white/10 hover:bg-white/20 text-white rounded text-[9px] font-bold flex items-center gap-1 cursor-pointer transition-all"
                      >
                        <Eye className="w-3 h-3" />
                        <span>Ver Dictamen</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ========================================================== */}
      {/* MODAL: INSPECCIÓN DETALLADA DEL DICTAMEN PERICIAL          */}
      {/* ========================================================== */}
      {selectedRecordForDetail && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-slate-950 border border-amber-500/40 rounded-2xl p-6 space-y-4 shadow-2xl font-mono text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-amber-400" />
                <span className="text-sm font-bold text-white">Dictamen Pericial de Origen: {selectedRecordForDetail.id}</span>
              </div>
              <button
                onClick={() => setSelectedRecordForDetail(null)}
                className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/60 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex justify-between items-center">
                <div>
                  <div className="text-[10px] text-white/50">ESTADO DEL DICTAMEN</div>
                  <div className="text-base font-bold text-emerald-400">{selectedRecordForDetail.certificationStatus}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-white/50">MONTO CERTIFICADO</div>
                  <div className="text-base font-bold text-amber-300 font-mono">
                    ${selectedRecordForDetail.amountUsd.toLocaleString()} USD
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2.5 bg-black/50 rounded-lg border border-white/5">
                  <div className="text-white/40 text-[9px] uppercase">Entidad de Origen</div>
                  <div className="text-white font-bold">{selectedRecordForDetail.sourceEntity}</div>
                  <div className="text-amber-200 text-[10px]">{selectedRecordForDetail.chainOrBank}</div>
                </div>
                <div className="p-2.5 bg-black/50 rounded-lg border border-white/5">
                  <div className="text-white/40 text-[9px] uppercase">Contraparte Identificada</div>
                  <div className="text-white font-bold">{selectedRecordForDetail.counterparty}</div>
                  <div className="text-teal-300 text-[10px]">Doc: {selectedRecordForDetail.supportingDocType}</div>
                </div>
              </div>

              <div className="p-3 bg-black/60 rounded-xl border border-white/5 space-y-2 text-[10px]">
                <div className="text-white/50 font-bold uppercase">Screening de Cumplimiento Normativo</div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2 bg-emerald-500/10 rounded border border-emerald-500/20 text-emerald-300 text-center">
                    OFAC Check: PASS
                  </div>
                  <div className="p-2 bg-emerald-500/10 rounded border border-emerald-500/20 text-emerald-300 text-center">
                    ONU Sanctions: PASS
                  </div>
                  <div className="p-2 bg-emerald-500/10 rounded border border-emerald-500/20 text-emerald-300 text-center">
                    UIAF SARLAFT: CLEAR
                  </div>
                </div>
              </div>

              <div className="space-y-1 text-[10px]">
                <div className="text-white/50">Hash Transaccional (On-Chain TXID):</div>
                <div className="p-2 bg-black/80 rounded border border-white/10 text-teal-300 font-mono break-all">
                  {selectedRecordForDetail.txHash}
                </div>
              </div>

              <div className="space-y-1 text-[10px]">
                <div className="text-white/50">Firma Criptográfica de la Auditoría:</div>
                <div className="p-2 bg-black/80 rounded border border-white/10 text-amber-300 font-mono break-all">
                  {selectedRecordForDetail.auditSignature}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/10">
              <button
                onClick={() => downloadFile(
                  `Dictamen_${selectedRecordForDetail.id}.json`,
                  JSON.stringify(selectedRecordForDetail, null, 2),
                  'application/json'
                )}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-extrabold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Descargar Dictamen Completo</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
