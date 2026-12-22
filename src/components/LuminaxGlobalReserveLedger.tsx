import React, { useState } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  Database, 
  RefreshCw, 
  Activity, 
  Lock, 
  Wallet, 
  FileCheck2, 
  CheckCircle2, 
  Layers, 
  Globe, 
  Cpu, 
  Coins, 
  TrendingUp, 
  Sparkles, 
  Scale,
  Fingerprint,
  ArrowUpRight,
  Zap,
  Server
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxGlobalReserveLedger = () => {
  const [zkpCircomActive, setZkpCircomActive] = useState(true);
  const [activeLedgerModule, setActiveLedgerModule] = useState<'WALLET_SYNC' | 'SMART_AUDIT' | 'KYC_AML_DASHBOARD' | 'IMMUTABLE_HASHING' | 'HIGH_FREQ_EVENT_MESH'>('WALLET_SYNC');
  const [complianceStatus, setComplianceStatus] = useState<'KYC_PASSED' | 'AML_VERIFIED' | 'ZKP_CIRCOM_PROOF'>('KYC_PASSED');

  const [ledgerTelemetry, setLedgerTelemetry] = useState({
    walletSyncLatency: '0.08 ms (CockroachDB Distributed SQL)',
    smartContractAudit: 'Contratos Inteligentes: 100% Inmutables',
    kycAmlCompliance: 'KYC/AML Automático (Circom ZKP Proof OK)',
    immutablePaymentHashes: 'SHA-256 Hashing Enlazado en Event Mesh',
    globalAcceleratorNodes: 'AWS Global Accelerator + Go gRPC Activos'
  });

  const handleSimulateReconciliation = () => {
    setLedgerTelemetry({
      walletSyncLatency: `${(0.05 + Math.random() * 0.05).toFixed(3)} ms (Global Sync)`,
      smartContractAudit: `Audit Block #${Math.floor(880000 + Math.random() * 99999)} Verified`,
      kycAmlCompliance: 'Compliance Verificado en Tiempo Real',
      immutablePaymentHashes: `Hash: 0x${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}...`,
      globalAcceleratorNodes: 'Nodos AWS Global Accelerator en Sincronía Perfecta'
    });
    setComplianceStatus('ZKP_CIRCOM_PROOF');
  };

  return (
    <div className="p-6 rounded-3xl border border-amber-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-yellow-600 flex items-center justify-center shadow-lg shrink-0">
            <Building2 className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Luminax Global Reserve Ledger (LGRL)
            </h3>
            <p className="text-xs text-amber-400 font-mono">ORQUESTRACIÓN DESCENTRALIZADA DE ACTIVOS FINANCIEROS CON TRANSPARENCIA TOTAL Y SOBERANÍA DIGITAL</p>
          </div>
        </div>

        <button
          onClick={() => setZkpCircomActive(!zkpCircomActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            zkpCircomActive
              ? "bg-amber-500/20 border-amber-500/50 text-amber-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Lock className="w-3.5 h-3.5" />
          {zkpCircomActive ? "ZKP CIRCOM: ACTIVO" : "ZKP CIRCOM: INACTIVO"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend Borde', value: 'Next.js 14 + Framer' },
          { icon: Cpu, label: 'Backend Go', value: 'Go gRPC Hexagonal' },
          { icon: Database, label: 'Global SQL DB', value: 'CockroachDB Distributed' },
          { icon: Fingerprint, label: 'Auth ZKP', value: 'Circom ZKP + JWT' },
          { icon: Server, label: 'Despliegue AWS', value: 'K8s + Global Accelerator' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-amber-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Interactive Control Panel */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Coins className="w-4 h-4 text-amber-400" />
            Sincronización de Billeteras, Reconciliación & Evidencia Inmutable
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['WALLET_SYNC', 'SMART_AUDIT', 'KYC_AML_DASHBOARD', 'IMMUTABLE_HASHING', 'HIGH_FREQ_EVENT_MESH'] as const).map(mod => (
              <button
                key={mod}
                onClick={() => setActiveLedgerModule(mod)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  activeLedgerModule === mod ? "bg-amber-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mod === 'WALLET_SYNC' ? 'Sync Billeteras' : mod === 'SMART_AUDIT' ? 'Auditoría Smart' : mod === 'KYC_AML_DASHBOARD' ? 'KYC/AML' : mod === 'IMMUTABLE_HASHING' ? 'Hashing Pagos' : 'Event Mesh'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-amber-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-amber-300 font-bold uppercase">Módulo Seleccionado: {activeLedgerModule}</span>
            <span className="text-[10px] text-amber-400 font-mono">Estatus Cumplimiento: {complianceStatus}</span>
          </div>
          <div className="text-amber-100/90 leading-relaxed">
            {activeLedgerModule === 'WALLET_SYNC' && "Sincronización en tiempo real de billeteras digitales globales respaldada por nodos distribuidos de CockroachDB y Go gRPC de baja latencia."}
            {activeLedgerModule === 'SMART_AUDIT' && "Auditoría automatizada mediante contratos inteligentes enlazados a prueba de manipulación sin almacenamiento persistente de estados privados."}
            {activeLedgerModule === 'KYC_AML_DASHBOARD' && "Dashboard de cumplimiento normativo (KYC/AML) automatizado con pruebas de conocimiento cero (Circom ZKP) para protección estricta de identidad."}
            {activeLedgerModule === 'IMMUTABLE_HASHING' && "Sistema de evidencia de pagos basado en hashing inmutable SHA-256 para justificaciones contables instantáneas ante proveedores."}
            {activeLedgerModule === 'HIGH_FREQ_EVENT_MESH' && "Motor de eventos de alta frecuencia para grandes volúmenes de transacciones con consistencia eventual garantizada mediante Event Mesh."}
          </div>
        </div>

        {/* Compliance Status Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-white/5">
          <div className="flex items-center gap-2 text-xs font-mono text-white/70">
            <Scale className="w-4 h-4 text-amber-400" />
            <span>Verificación Normativa Financiera:</span>
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
            {(['KYC_PASSED', 'AML_VERIFIED', 'ZKP_CIRCOM_PROOF'] as const).map(st => (
              <button
                key={st}
                onClick={() => setComplianceStatus(st)}
                className={cn(
                  "px-2 py-0.5 text-[10px] font-mono rounded transition-all",
                  complianceStatus === st ? "bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40" : "text-white/50 hover:text-white"
                )}
              >
                {st === 'KYC_PASSED' ? 'KYC Aprobado' : st === 'AML_VERIFIED' ? 'AML Verificado' : 'Prueba ZKP Circom'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-400" />
            Telemetría de Reconciliación y Reserva Global
          </span>
          <button
            onClick={handleSimulateReconciliation}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-amber-500/40 bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            RECONCILIAR REGISTRO FINANCIERO
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Latencia Sync</div>
            <div className="text-xs font-bold text-amber-300 truncate">{ledgerTelemetry.walletSyncLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Contratos Smart</div>
            <div className="text-xs font-bold text-amber-300 truncate">{ledgerTelemetry.smartContractAudit}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">KYC/AML Compliance</div>
            <div className="text-xs font-bold text-amber-300 truncate">{ledgerTelemetry.kycAmlCompliance}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Evidencia Hashing</div>
            <div className="text-xs font-bold text-amber-300 truncate">{ledgerTelemetry.immutablePaymentHashes}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Global Accelerator</div>
            <div className="text-xs font-bold text-amber-300 truncate">{ledgerTelemetry.globalAcceleratorNodes}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-amber-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          Roadmap - Luminax Global Reserve Ledger
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70 font-mono">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 1: Integración Billeteras</span>
            Cifrado asimétrico para integración de billeteras digitales.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 2: Reconciliación</span>
            Motor de reconciliación financiera para evidencias de pago.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 3: Event Mesh</span>
            Bus de eventos para la hoja de ruta y manifiestos operativos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 4: Reportabilidad</span>
            Módulo auditable para justificaciones ante proveedores.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-amber-400 font-bold block mb-1">Paso 5: Soberanía</span>
            Panel de control de soberanía de datos para el usuario final.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-amber-500/10 flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong>Consistent & Ethical Event Mesh:</strong> Microservicios basados en eventos con un Event Mesh distribuido que garantiza la consistencia eventual y la privacidad ética mediante el patrón de 'Mirroring' de datos sin persistir el estado del usuario.
        </div>
      </div>
    </div>
  );
};
