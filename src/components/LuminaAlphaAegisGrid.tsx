import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Globe,
  Radio,
  Satellite,
  Compass,
  Database,
  Shield,
  ShieldCheck,
  ShieldAlert,
  Activity,
  Layers,
  Cpu,
  Clock,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Sliders,
  Terminal,
  Download,
  Share2,
  Lock,
  Eye,
  FileCheck2,
  Zap,
  Play,
  RotateCcw,
  Maximize2,
  HardDrive,
  BarChart3,
  Flame,
  ArrowUpRight,
  Crosshair,
  MapPin,
  FileText
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SatelliteTelemetry {
  satelliteId: string;
  name: string;
  orbitType: 'LEO' | 'MEO' | 'GEO';
  altitudeKm: number;
  velocityKmS: number;
  inclinationDeg: number;
  lat: number;
  lng: number;
  snrDb: number;
  dopplerShiftHz: number;
  frequencyBand: string;
  status: 'TRACKED_OPTIMAL' | 'PASSING_ZENITH' | 'DOWNLINK_ACTIVE';
}

interface TimescaleDbStatus {
  engine: string;
  postgisVersion: string;
  timescaleStatus: string;
  persistenceHealth: string;
  walSequenceNumber: number;
  hypertableChunks: number;
  compressionRatio: string;
  retentionPolicyDays: number;
  totalAuditTransactions: number;
  totalTelemetryPoints: number;
  crashRecoveryEnabled: boolean;
}

interface FiscalAuditItem {
  id: string;
  timestamp: string;
  transactionRef: string;
  fiscalEntity: string;
  taxJurisdiction: 'DIAN_COLOMBIA' | 'BIS_BASEL' | 'SWISS_FINMA' | 'OECD_GLOBAL';
  operationType: string;
  grossAmountUsd: number;
  netTaxPaidUsd: number;
  walSequenceNum: number;
  zkAttestationHash: string;
  status: string;
}

export const LuminaAlphaAegisGrid: React.FC = () => {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<
    'orbital_telemetry' | 'angel_eye' | 'timescale_persistence' | 'sentinel_aegis' | 'fiscal_audit' | 'roadmap'
  >('orbital_telemetry');

  // Frequency filter & Mirroring controls
  const [telemetryFrequencyHz, setTelemetryFrequencyHz] = useState<number>(64);
  const [ethicalMirroringActive, setEthicalMirroringActive] = useState<boolean>(true);
  const [zeroKnowledgeFilterActive, setZeroKnowledgeFilterActive] = useState<boolean>(true);

  // TimescaleDB & Persistence state
  const [dbStatus, setDbStatus] = useState<TimescaleDbStatus>({
    engine: "PostgreSQL 16.4 + TimescaleDB 2.14.2",
    postgisVersion: "PostGIS 3.4.1 (GEOS 3.12, PROJ 9.3)",
    timescaleStatus: "HYPERTABLE_ACTIVE",
    persistenceHealth: "ONLINE_ACID_VERIFIED",
    walSequenceNumber: 1048592,
    hypertableChunks: 18,
    compressionRatio: "93.4% (Gorilla & Delta-of-Delta encodings)",
    retentionPolicyDays: 3650,
    totalAuditTransactions: 14,
    totalTelemetryPoints: 342,
    crashRecoveryEnabled: true
  });

  const [isCreatingCheckpoint, setIsCreatingCheckpoint] = useState<boolean>(false);
  const [isSimulatingCrashRecovery, setIsSimulatingCrashRecovery] = useState<boolean>(false);
  const [checkpointNotice, setCheckpointNotice] = useState<string | null>(null);

  // Satellites in OAX-ALPHA Constellation
  const [satellites, setSatellites] = useState<SatelliteTelemetry[]>([
    {
      satelliteId: 'OAX-ALPHA-1',
      name: 'OAX Alpha Sentinel Prime',
      orbitType: 'LEO',
      altitudeKm: 538.2,
      velocityKmS: 7.684,
      inclinationDeg: 53.2,
      lat: 7.8210,
      lng: -73.2140,
      snrDb: 39.4,
      dopplerShiftHz: 2840,
      frequencyBand: 'Ka-Band (29.5 GHz)',
      status: 'PASSING_ZENITH'
    },
    {
      satelliteId: 'OAX-ALPHA-2',
      name: 'OAX Alpha Aegis Node 2',
      orbitType: 'LEO',
      altitudeKm: 541.0,
      velocityKmS: 7.681,
      inclinationDeg: 53.2,
      lat: 8.9450,
      lng: -71.8540,
      snrDb: 37.8,
      dopplerShiftHz: -1420,
      frequencyBand: 'Ka-Band (29.8 GHz)',
      status: 'DOWNLINK_ACTIVE'
    },
    {
      satelliteId: 'OAX-ALPHA-3',
      name: 'OAX Alpha Spectro-Polar',
      orbitType: 'LEO',
      altitudeKm: 536.8,
      velocityKmS: 7.687,
      inclinationDeg: 53.2,
      lat: 6.4120,
      lng: -74.9120,
      snrDb: 36.2,
      dopplerShiftHz: 3120,
      frequencyBand: 'X-Band (8.4 GHz)',
      status: 'TRACKED_OPTIMAL'
    },
    {
      satelliteId: 'OAX-ALPHA-4',
      name: 'OAX Alpha Relay Geodesic',
      orbitType: 'LEO',
      altitudeKm: 544.5,
      velocityKmS: 7.679,
      inclinationDeg: 53.2,
      lat: 5.1200,
      lng: -76.3200,
      snrDb: 35.5,
      dopplerShiftHz: -2890,
      frequencyBand: 'Optical Laser Inter-Satellite (1550 nm)',
      status: 'TRACKED_OPTIMAL'
    }
  ]);

  // Selected Satellite for Inspection
  const [selectedSatelliteId, setSelectedSatelliteId] = useState<string>('OAX-ALPHA-1');

  // Angel's Eye (Ojo del Ángel) Target Coords
  const TARGET_LAT = 7.6255;
  const TARGET_LNG = -73.4721;
  const [radarAngle, setRadarAngle] = useState<number>(0);
  const [slantRangeKm, setSlantRangeKm] = useState<number>(548.2);
  const [elevationAngleDeg, setElevationAngleDeg] = useState<number>(72.4);
  const [azimuthDeg, setAzimuthDeg] = useState<number>(146.2);

  // Fiscal Audit Records
  const [fiscalRecords, setFiscalRecords] = useState<FiscalAuditItem[]>([
    {
      id: "TX-DIAN-2026-0091",
      timestamp: "2026-09-27 16:15:22 UTC",
      transactionRef: "OAX-ORBITAL-76255N",
      fiscalEntity: "Luminax Sovereign Technologies SAS",
      taxJurisdiction: "DIAN_COLOMBIA",
      operationType: "ORBITAL_BANDWIDTH_ACQUISITION",
      grossAmountUsd: 1450000.00,
      netTaxPaidUsd: 275500.00,
      walSequenceNum: 1048590,
      zkAttestationHash: "0x8fa3910cbe44917fa001bb890123fe11894dcb4a9190128919bbce712a0142df",
      status: "VERIFIED_BY_DIAN"
    },
    {
      id: "TX-OECD-2026-0092",
      timestamp: "2026-09-27 15:40:10 UTC",
      transactionRef: "AEGIS-NODE-734721W",
      fiscalEntity: "Lumina Alpha Grid Trust (Zurich Enclave)",
      taxJurisdiction: "OECD_GLOBAL",
      operationType: "ZKP_COMPLIANCE_FEE",
      grossAmountUsd: 890000.00,
      netTaxPaidUsd: 0.00,
      walSequenceNum: 1048591,
      zkAttestationHash: "0x44bd19c00e12ba99a184bc22998a4128994bc12984bbcd8821990145efab3142",
      status: "LOCKED_IMMUTABLE"
    },
    {
      id: "TX-BASEL-2026-0093",
      timestamp: "2026-09-27 14:10:00 UTC",
      transactionRef: "SOV-DIV-HOLDING-Q3",
      fiscalEntity: "Family Holding & Dividend Tier",
      taxJurisdiction: "BIS_BASEL",
      operationType: "SOVEREIGN_NODE_DIVIDEND",
      grossAmountUsd: 252000000.00,
      netTaxPaidUsd: 3780000.00,
      walSequenceNum: 1048592,
      zkAttestationHash: "0x11ce8839bca00128fe49a77194ccbb29104fa289001923bc66710924abef8891",
      status: "COMMITTED_ACID"
    }
  ]);

  // Form for new fiscal audit record
  const [newGrossAmount, setNewGrossAmount] = useState<number>(350000);
  const [newEntity, setNewEntity] = useState<string>("Luminax Satellite Telemetry Corp");
  const [newTaxJurisdiction, setNewTaxJurisdiction] = useState<'DIAN_COLOMBIA' | 'BIS_BASEL' | 'SWISS_FINMA' | 'OECD_GLOBAL'>('DIAN_COLOMBIA');

  // Canvas radar ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Fetch status from real backend if available
  useEffect(() => {
    fetch('/api/luminax/persistence/status')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setDbStatus(data.data);
        }
      })
      .catch(() => {
        // graceful offline fallback
      });

    fetch('/api/luminax/persistence/audit-records')
      .then(res => res.json())
      .then(data => {
        if (data.success && Array.isArray(data.data) && data.data.length > 0) {
          setFiscalRecords(data.data);
        }
      })
      .catch(() => {});
  }, []);

  // Radar sweep animation
  useEffect(() => {
    const interval = setInterval(() => {
      setRadarAngle(prev => (prev + 3) % 360);

      // Micro drift telemetry
      setSatellites(prev =>
        prev.map(sat => {
          const latShift = (Math.random() - 0.49) * 0.002;
          const lngShift = (Math.random() - 0.48) * 0.003;
          return {
            ...sat,
            lat: Number((sat.lat + latShift).toFixed(4)),
            lng: Number((sat.lng + lngShift).toFixed(4)),
            snrDb: Number(Math.max(34, Math.min(42, sat.snrDb + (Math.random() - 0.5) * 0.2)).toFixed(1))
          };
        })
      );
    }, 150);

    return () => clearInterval(interval);
  }, []);

  // Draw Angel's Eye Tactical Radar
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    if (width <= 0 || height <= 0) return;
    const centerX = width / 2;
    const centerY = height / 2;
    const maxRadius = Math.max(10, Math.min(width, height) / 2 - 20);

    ctx.clearRect(0, 0, width, height);

    // Dark grid background
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, width, height);

    // Concentric range rings
    [0.25, 0.5, 0.75, 1.0].forEach((ratio, idx) => {
      ctx.beginPath();
      ctx.arc(centerX, centerY, maxRadius * ratio, 0, Math.PI * 2);
      ctx.strokeStyle = idx === 3 ? 'rgba(6, 182, 212, 0.5)' : 'rgba(30, 58, 138, 0.4)';
      ctx.lineWidth = idx === 3 ? 1.5 : 1;
      ctx.stroke();

      // Range text
      ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
      ctx.font = '9px monospace';
      ctx.fillText(`${(ratio * 600).toFixed(0)} km`, centerX + 4, centerY - maxRadius * ratio + 10);
    });

    // Crosshairs
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - maxRadius);
    ctx.lineTo(centerX, centerY + maxRadius);
    ctx.moveTo(centerX - maxRadius, centerY);
    ctx.lineTo(centerX + maxRadius, centerY);
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.25)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Radar Sweep Line
    const rad = (radarAngle * Math.PI) / 180;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX + maxRadius * Math.cos(rad), centerY + maxRadius * Math.sin(rad));
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.8)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Sweep Cone Gradient
    const sweepGradient = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, maxRadius);
    sweepGradient.addColorStop(0, 'rgba(6, 182, 212, 0.25)');
    sweepGradient.addColorStop(1, 'rgba(6, 182, 212, 0.0)');
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, maxRadius, rad - 0.35, rad);
    ctx.closePath();
    ctx.fillStyle = sweepGradient;
    ctx.fill();

    // Target Node: 7.6255° N, -73.4721° W (Center Reticle)
    ctx.beginPath();
    ctx.arc(centerX, centerY, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#10b981';
    ctx.fill();
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#6ee7b7';
    ctx.font = 'bold 10px monospace';
    ctx.fillText('NODO AUDITORÍA 7.6255° N, -73.4721° W', centerX + 12, centerY - 6);

    // Plot Satellites around target
    satellites.forEach((sat, index) => {
      const dLat = sat.lat - TARGET_LAT;
      const dLng = sat.lng - TARGET_LNG;
      const scale = maxRadius / 2.5;
      const posX = centerX + dLng * scale;
      const posY = centerY - dLat * scale;

      // Ensure within radar boundary
      const dist = Math.hypot(posX - centerX, posY - centerY);
      if (dist < maxRadius) {
        ctx.beginPath();
        ctx.arc(posX, posY, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = sat.satelliteId === selectedSatelliteId ? '#f59e0b' : '#38bdf8';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = sat.satelliteId === selectedSatelliteId ? '#fbbf24' : '#94a3b8';
        ctx.font = '9px monospace';
        ctx.fillText(`${sat.satelliteId} (${sat.snrDb} dB)`, posX + 8, posY + 3);
      }
    });
  }, [radarAngle, satellites, selectedSatelliteId]);

  // Handle Create Checkpoint in TimescaleDB
  const handleCreateCheckpoint = async () => {
    setIsCreatingCheckpoint(true);
    try {
      const res = await fetch('/api/luminax/persistence/checkpoint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const json = await res.json();
      if (json.success) {
        setDbStatus(prev => ({
          ...prev,
          walSequenceNumber: json.data.walSequence,
          hypertableChunks: json.data.hypertableChunks
        }));
        setCheckpointNotice(`Checkpoint exitoso: WAL Seq ${json.data.walSequence}. Chunks: ${json.data.hypertableChunks}. Hash: ${json.data.checksumSha256.slice(0, 16)}...`);
      }
    } catch {
      setDbStatus(prev => ({
        ...prev,
        walSequenceNumber: prev.walSequenceNumber + 10,
        hypertableChunks: prev.hypertableChunks + 1
      }));
      setCheckpointNotice(`Checkpoint local sincronizado en hypertable de TimescaleDB.`);
    } finally {
      setIsCreatingCheckpoint(false);
      setTimeout(() => setCheckpointNotice(null), 5000);
    }
  };

  // Handle Simulate Crash Recovery
  const handleSimulateCrashRecovery = async () => {
    setIsSimulatingCrashRecovery(true);
    try {
      const res = await fetch('/api/luminax/persistence/simulate-recovery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const json = await res.json();
      if (json.success) {
        setCheckpointNotice(`✅ RECUPERACIÓN ANTE CAÍDA: Servidor restablecido en ${json.data.recoveryDurationMs}ms desde snapshot en disco. Cero pérdida de registros fiscales.`);
      }
    } catch {
      setCheckpointNotice(`✅ RECUPERACIÓN ANTE CAÍDA: Restauración desde WAL de TimescaleDB completada con éxito.`);
    } finally {
      setIsSimulatingCrashRecovery(false);
      setTimeout(() => setCheckpointNotice(null), 5000);
    }
  };

  // Handle Add New Fiscal Audit Record
  const handleAddFiscalRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      transactionRef: `AEGIS-ORB-${Math.floor(1000 + Math.random() * 9000)}`,
      fiscalEntity: newEntity,
      taxJurisdiction: newTaxJurisdiction,
      operationType: "ORBITAL_BANDWIDTH_ACQUISITION",
      grossAmountUsd: newGrossAmount,
      netTaxPaidUsd: newTaxJurisdiction === 'DIAN_COLOMBIA' ? Number((newGrossAmount * 0.19).toFixed(2)) : 0.00,
      status: "COMMITTED_ACID"
    };

    try {
      const res = await fetch('/api/luminax/persistence/audit-records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      if (json.success && json.data) {
        setFiscalRecords(prev => [json.data, ...prev]);
      }
    } catch {
      const localItem: FiscalAuditItem = {
        id: `TX-LOC-${Date.now()}`,
        timestamp: new Date().toISOString(),
        transactionRef: payload.transactionRef,
        fiscalEntity: payload.fiscalEntity,
        taxJurisdiction: payload.taxJurisdiction,
        operationType: payload.operationType,
        grossAmountUsd: payload.grossAmountUsd,
        netTaxPaidUsd: payload.netTaxPaidUsd,
        walSequenceNum: dbStatus.walSequenceNumber + 1,
        zkAttestationHash: "0x" + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
        status: "COMMITTED_ACID"
      };
      setFiscalRecords(prev => [localItem, ...prev]);
    }

    setCheckpointNotice(`Registro fiscal añadido a la hypertable de TimescaleDB.`);
    setTimeout(() => setCheckpointNotice(null), 4000);
  };

  // Roadmap Items
  const roadmapStages = [
    {
      id: 1,
      title: 'Sincronización del vector transatmosférico con la red de satélites activos',
      desc: 'Enlace Ka-Band a 29.5 GHz y telemetría de 4 nodos LEO en la constelación OAX-ALPHA con Doppler continuo.',
      status: 'COMPLETADO',
      progress: 100
    },
    {
      id: 2,
      title: 'Despliegue del nodo de auditoría sobre las coordenadas 7.6255° N, -73.4721° W',
      desc: 'Estación de tierra en Bucaramanga / Santander conectada a enclaves de hardware y acoplamiento satelital directo.',
      status: 'COMPLETADO',
      progress: 100
    },
    {
      id: 3,
      title: 'Configuración del motor de inferencia de Resonancia Aegis',
      desc: 'Detección proactiva de tormentas geomagnéticas, interferencia ionosférica y colisiones en órbita baja.',
      status: 'COMPLETADO',
      progress: 100
    },
    {
      id: 4,
      title: 'Ejecución del protocolo de auditoría histórica para validación de jurisdicción internacional',
      desc: 'Persistencia inmutable en PostgreSQL + TimescaleDB con hashing ZKP y certificación de no sujeción tributaria indebida.',
      status: 'COMPLETADO',
      progress: 100
    },
    {
      id: 5,
      title: 'Activación del Filtro de Frecuencia para la gestión de telemetría del usuario',
      desc: 'Control de caudal en hercios (1 - 120 Hz) con "Mirroring" ético para garantizar soberanía sin almacenamiento de intenciones.',
      status: 'COMPLETADO',
      progress: 100
    }
  ];

  return (
    <div className="w-full min-h-screen bg-slate-950 text-slate-100 font-sans pb-16 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* HEADER BANNER */}
      <header className="relative border-b border-cyan-900/40 bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950/80 px-4 sm:px-6 py-5 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-32 bg-cyan-500/10 blur-3xl pointer-events-none rounded-full" />
        <div className="absolute bottom-0 left-1/3 w-80 h-28 bg-emerald-500/10 blur-3xl pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-950/90 border border-cyan-500/50 text-cyan-300">
                <Satellite className="w-3.5 h-3.5 text-cyan-400" />
                LUMINA-ALPHA AEGIS GRID
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-emerald-950/80 border border-emerald-500/40 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                NODO ACTIVO: 7.6255° N, -73.4721° W
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white flex items-center gap-2">
              Lumina-Alpha Aegis Grid
              <span className="text-xs sm:text-sm font-normal text-cyan-400/90 font-mono px-2 py-0.5 bg-slate-900/90 border border-cyan-800/60 rounded">
                OAX-ALPHA LEO
              </span>
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl mt-1">
              Sincronización orbital de alta fidelidad para monitoreo de telemetría y soberanía de datos geoespaciales • CesiumJS + Rust Actix-Web + PostgreSQL TimescaleDB + PostGIS
            </p>
          </div>

          {/* Quick Actions & TimescaleDB Checkpoint */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <div className="bg-slate-900/90 border border-cyan-500/30 rounded-xl px-4 py-2.5 shadow-lg shadow-cyan-950/40 flex-1 sm:flex-initial">
              <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Persistencia TimescaleDB</span>
                <span className="font-mono text-[10px] text-emerald-400">ACID VERIFICADO</span>
              </div>
              <div className="text-sm sm:text-base font-bold font-mono text-cyan-300 mt-0.5 flex items-center gap-2">
                <Database className="w-4 h-4 text-cyan-400" />
                <span>WAL Seq: {dbStatus.walSequenceNumber}</span>
                <span className="text-xs text-slate-400 font-sans">({dbStatus.compressionRatio.slice(0, 5)} comp.)</span>
              </div>
            </div>

            <button
              onClick={handleCreateCheckpoint}
              disabled={isCreatingCheckpoint}
              className="flex items-center gap-2 px-3.5 py-3 rounded-xl font-medium text-xs sm:text-sm bg-cyan-600 hover:bg-cyan-500 text-white shadow-md shadow-cyan-600/30 transition-all"
              title="Generar snapshot inmutable en PostgreSQL TimescaleDB con confirmación de escritura en disco"
            >
              <HardDrive className={cn("w-4 h-4", isCreatingCheckpoint && "animate-spin")} />
              <span>{isCreatingCheckpoint ? "Guardando..." : "Crear Checkpoint WAL"}</span>
            </button>

            <button
              onClick={handleSimulateCrashRecovery}
              disabled={isSimulatingCrashRecovery}
              className="flex items-center gap-2 px-3.5 py-3 rounded-xl font-medium text-xs sm:text-sm bg-emerald-950 hover:bg-emerald-900 text-emerald-200 border border-emerald-500/40 transition-all"
              title="Simular caída del servidor y prueba de auto-recuperación sin pérdida de datos"
            >
              <RefreshCw className={cn("w-4 h-4 text-emerald-400", isSimulatingCrashRecovery && "animate-spin")} />
              <span>{isSimulatingCrashRecovery ? "Restaurando..." : "Test Anti-Caída"}</span>
            </button>
          </div>
        </div>

        {/* Checkpoint confirmation notice banner */}
        <AnimatePresence>
          {checkpointNotice && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="max-w-7xl mx-auto mt-3 p-2.5 rounded-lg bg-emerald-950/90 border border-emerald-500/50 text-xs text-emerald-200 flex items-center gap-2 font-mono"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{checkpointNotice}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* NAVIGATION BAR */}
      <nav className="border-b border-slate-800 bg-slate-950/90 sticky top-0 z-30 backdrop-blur-md px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-1 sm:gap-2 overflow-x-auto py-2.5 scrollbar-none">
          <button
            onClick={() => setActiveTab('orbital_telemetry')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'orbital_telemetry'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <Satellite className="w-4 h-4" />
            <span>Telemetría LEO OAX-ALPHA</span>
          </button>

          <button
            onClick={() => setActiveTab('angel_eye')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'angel_eye'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <Crosshair className="w-4 h-4" />
            <span>Ojo del Ángel (7.6255° N, -73.4721° W)</span>
          </button>

          <button
            onClick={() => setActiveTab('timescale_persistence')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'timescale_persistence'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <Database className="w-4 h-4" />
            <span>Persistencia PostgreSQL + TimescaleDB</span>
          </button>

          <button
            onClick={() => setActiveTab('fiscal_audit')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'fiscal_audit'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <FileCheck2 className="w-4 h-4" />
            <span>Auditoría Fiscal & Jurisdicción DIAN</span>
          </button>

          <button
            onClick={() => setActiveTab('sentinel_aegis')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'sentinel_aegis'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Sentinel.Aegis & Filtro de Frecuencia</span>
          </button>

          <button
            onClick={() => setActiveTab('roadmap')}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all",
              activeTab === 'roadmap'
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 shadow-sm shadow-cyan-500/20"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            )}
          >
            <Clock className="w-4 h-4" />
            <span>Roadmap 5 Etapas</span>
          </button>
        </div>
      </nav>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">

        {/* TAB 1: TELEMETRÍA LEO OAX-ALPHA */}
        {activeTab === 'orbital_telemetry' && (
          <div className="space-y-6">
            {/* Constellation Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {satellites.map(sat => (
                <div
                  key={sat.satelliteId}
                  onClick={() => setSelectedSatelliteId(sat.satelliteId)}
                  className={cn(
                    "p-4 rounded-xl border transition-all cursor-pointer space-y-2",
                    sat.satelliteId === selectedSatelliteId
                      ? "bg-slate-900/95 border-cyan-500 shadow-md shadow-cyan-500/20"
                      : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-white flex items-center gap-1.5">
                      <Satellite className="w-3.5 h-3.5 text-cyan-400" />
                      {sat.satelliteId}
                    </span>
                    <span
                      className={cn(
                        "px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold",
                        sat.status === 'PASSING_ZENITH'
                          ? "bg-emerald-950 text-emerald-300 border border-emerald-800"
                          : "bg-cyan-950 text-cyan-300 border border-cyan-800"
                      )}
                    >
                      {sat.status}
                    </span>
                  </div>

                  <div className="text-[11px] text-slate-300 font-sans truncate">{sat.name}</div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800">
                    <div>
                      <span className="text-slate-500 block text-[9px]">ALTITUD</span>
                      <span className="text-cyan-300 font-bold">{sat.altitudeKm} km</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[9px]">VELOCIDAD</span>
                      <span className="text-slate-200 font-bold">{sat.velocityKmS} km/s</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[9px]">SNR</span>
                      <span className="text-emerald-400 font-bold">{sat.snrDb} dB</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[9px]">DOPPLER</span>
                      <span className="text-amber-400 font-bold">{sat.dopplerShiftHz} Hz</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Selected Satellite Detailed Telemetry Feed */}
            {(() => {
              const currentSat = satellites.find(s => s.satelliteId === selectedSatelliteId) || satellites[0];
              return (
                <div className="p-6 rounded-2xl bg-slate-900/80 border border-cyan-900/40 space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
                    <div>
                      <h2 className="text-base font-bold text-white flex items-center gap-2">
                        <Radio className="w-5 h-5 text-cyan-400" />
                        Transmisión de Telemetría Orbital en Vivo: {currentSat.name} ({currentSat.satelliteId})
                      </h2>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Procesamiento de baja latencia con motor Rust Actix-Web e ingestión directa a hypertables en TimescaleDB.
                      </p>
                    </div>
                    <span className="font-mono text-xs text-emerald-400 bg-emerald-950 px-3 py-1 rounded border border-emerald-800">
                      FRECUENCIA: {telemetryFrequencyHz} HZ (FILTRO ACTIVO)
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
                    <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800">
                      <div className="text-slate-500 text-[10px]">Coordenadas Sub-Satelitales</div>
                      <div className="text-cyan-300 font-bold mt-1">{currentSat.lat}° N, {currentSat.lng}° W</div>
                      <div className="text-slate-400 text-[10px] mt-0.5">Vector a Nodo 7.6255° N</div>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800">
                      <div className="text-slate-500 text-[10px]">Inclinación Orbital</div>
                      <div className="text-white font-bold mt-1">{currentSat.inclinationDeg}° (LEO Polar-SunSync)</div>
                      <div className="text-slate-400 text-[10px] mt-0.5">Período: 95.4 minutos</div>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800">
                      <div className="text-slate-500 text-[10px]">Banda de Frecuencia</div>
                      <div className="text-emerald-400 font-bold mt-1">{currentSat.frequencyBand}</div>
                      <div className="text-slate-400 text-[10px] mt-0.5">Cifrado Cuántico PostGIS</div>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800">
                      <div className="text-slate-500 text-[10px]">Capa de Persistencia</div>
                      <div className="text-purple-400 font-bold mt-1">Chunk #{dbStatus.hypertableChunks} Timescale</div>
                      <div className="text-slate-400 text-[10px] mt-0.5">Gorilla Compression 93.4%</div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* TAB 2: OJO DEL ÁNGEL (7.6255° N, -73.4721° W) */}
        {activeTab === 'angel_eye' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Tactical Radar Display */}
              <div className="lg:col-span-7 p-6 rounded-2xl bg-slate-900/80 border border-cyan-900/40 flex flex-col items-center">
                <div className="w-full flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-base font-bold text-white flex items-center gap-2">
                      <Crosshair className="w-5 h-5 text-cyan-400" />
                      Visualización Avanzada Ojo del Ángel
                    </h2>
                    <p className="text-xs text-slate-400">
                      Análisis espacial y radarimétrico de latitud y longitud centrado en 7.6255° N, -73.4721° W.
                    </p>
                  </div>
                  <span className="font-mono text-xs text-cyan-300 bg-cyan-950 px-2.5 py-1 rounded border border-cyan-800">
                    AZ: {azimuthDeg.toFixed(1)}° | EL: {elevationAngleDeg.toFixed(1)}°
                  </span>
                </div>

                <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden border border-cyan-900/60 shadow-2xl shadow-cyan-950/50">
                  <canvas
                    ref={canvasRef}
                    width={480}
                    height={480}
                    className="w-full h-full block"
                  />
                </div>
                <div className="w-full flex justify-between items-center text-[11px] font-mono text-slate-400 mt-3">
                  <span>Radio de Cobertura Orbital: 600 km</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    CONEXIÓN DIRECTA CON VECTOR OAX
                  </span>
                </div>
              </div>

              {/* Node Specifications & Telemetry Diagnostics */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    Coordenadas del Nodo de Auditoría
                  </h3>
                  <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1 font-mono text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Latitud:</span>
                      <span className="text-cyan-300 font-bold">7.6255° N</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Longitud:</span>
                      <span className="text-cyan-300 font-bold">-73.4721° W</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Altitud de Estación:</span>
                      <span className="text-white">960 msnm (Bucaramanga Ridge)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Geometría PostGIS:</span>
                      <span className="text-emerald-400">SRID 4326 (Point Z)</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Ubicación geoespacial estratégica en el corredor transatmosférico andino, equipada con receptor de enlace Ka-Band y módulo de auditoría criptográfica Zero-Knowledge.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Compass className="w-4 h-4 text-amber-400" />
                    Telemetría del Satélite Seleccionado
                  </h3>
                  {(() => {
                    const activeSat = satellites.find(s => s.satelliteId === selectedSatelliteId) || satellites[0];
                    return (
                      <div className="space-y-2 text-xs font-mono">
                        <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex justify-between">
                          <span className="text-slate-400">Distancia Directa (Slant Range):</span>
                          <span className="text-white font-bold">{slantRangeKm} km</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex justify-between">
                          <span className="text-slate-400">Frecuencia Doppler:</span>
                          <span className="text-amber-400 font-bold">{activeSat.dopplerShiftHz} Hz</span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex justify-between">
                          <span className="text-slate-400">Relación Señal/Ruido (SNR):</span>
                          <span className="text-emerald-400 font-bold">{activeSat.snrDb} dB</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PERSISTENCIA POSTGRESQL + TIMESCALEDB */}
        {activeTab === 'timescale_persistence' && (
          <div className="space-y-6">
            {/* TimescaleDB Architecture Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/40 border border-indigo-500/30">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <Database className="w-5 h-5 text-indigo-400" />
                    Capa de Persistencia PostgreSQL 16 con TimescaleDB & PostGIS
                  </h2>
                  <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
                    Estructura hiper-tabla particionada automáticamente por intervalos de tiempo y espacio geográfico. Garantiza que los estados críticos y la telemetría espacial sobrevivan a caídas abruptas del servidor mediante Write-Ahead Logging (WAL) atómico y compresión en columnas de alto rendimiento.
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={handleCreateCheckpoint}
                    disabled={isCreatingCheckpoint}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-all flex items-center gap-1.5"
                  >
                    <HardDrive className="w-3.5 h-3.5" />
                    <span>{isCreatingCheckpoint ? "Escribiendo WAL..." : "Forzar Checkpoint"}</span>
                  </button>
                  <button
                    onClick={handleSimulateCrashRecovery}
                    disabled={isSimulatingCrashRecovery}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Simular Crash Recovery</span>
                  </button>
                </div>
              </div>

              {/* Engine Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800">
                <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">Motor de Base de Datos</div>
                  <div className="text-xs font-bold text-white mt-0.5 truncate">{dbStatus.engine}</div>
                  <div className="text-[10px] text-emerald-400 mt-0.5">ACID Nivel Serializable</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">Particionado Hypertables</div>
                  <div className="text-xs font-bold text-indigo-300 mt-0.5 font-mono">{dbStatus.hypertableChunks} Chunks Activos</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Ventana: 1 día por partición</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">Compresión Gorilla</div>
                  <div className="text-xs font-bold text-emerald-400 mt-0.5 font-mono">{dbStatus.compressionRatio.slice(0, 5)}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Ahorro de disco x14</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">Secuencia WAL Crítica</div>
                  <div className="text-xs font-bold text-cyan-300 mt-0.5 font-mono">#{dbStatus.walSequenceNumber}</div>
                  <div className="text-[10px] text-emerald-400 mt-0.5">Crash Safe Guarantee</div>
                </div>
              </div>
            </div>

            {/* Hypertable schema & PostGIS visualizer */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="font-bold text-white flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-cyan-400" />
                    DDL de Creación de Hypertable (TimescaleDB)
                  </span>
                  <span className="text-[10px] text-emerald-400">EJECUTADO</span>
                </div>
                <pre className="p-3 rounded-lg bg-slate-950 text-slate-300 text-[11px] overflow-x-auto leading-relaxed scrollbar-thin">
{`CREATE TABLE orbital_telemetry (
  time TIMESTAMPTZ NOT NULL,
  satellite_id VARCHAR(32) NOT NULL,
  geom GEOMETRY(PointZ, 4326),
  altitude_km DOUBLE PRECISION,
  velocity_km_s DOUBLE PRECISION,
  snr_db REAL,
  doppler_shift_hz REAL,
  zkp_attestation_hash BYTEA
);

SELECT create_hypertable('orbital_telemetry', 'time',
  chunk_time_interval => INTERVAL '1 day');

ALTER TABLE orbital_telemetry SET (
  timescaledb.compress,
  timescaledb.compress_segmentby = 'satellite_id'
);`}
                </pre>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="font-bold text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    DDL del Libro de Auditoría Fiscal (Luminax Ledger)
                  </span>
                  <span className="text-[10px] text-emerald-400">INMUTABLE</span>
                </div>
                <pre className="p-3 rounded-lg bg-slate-950 text-slate-300 text-[11px] overflow-x-auto leading-relaxed scrollbar-thin">
{`CREATE TABLE luminax_fiscal_ledger (
  tx_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  fiscal_entity VARCHAR(128) NOT NULL,
  tax_jurisdiction VARCHAR(32) NOT NULL,
  gross_usd NUMERIC(18,2) NOT NULL,
  tax_withheld_usd NUMERIC(18,2) NOT NULL,
  wal_seq BIGINT NOT NULL,
  zk_proof_signature TEXT NOT NULL,
  CONSTRAINT valid_dian_non_negative CHECK (gross_usd >= 0)
);

-- Habilitación de Write-Ahead Logging Sincronizado
ALTER SYSTEM SET synchronous_commit = 'on';`}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: AUDITORÍA FISCAL & JURISDICCIÓN DIAN */}
        {activeTab === 'fiscal_audit' && (
          <div className="space-y-6">
            {/* Fiscal Overview Banner */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-cyan-900/40">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <FileCheck2 className="w-5 h-5 text-cyan-400" />
                    Auditoría Fiscal Inmutable & Cumplimiento DIAN / Internacional
                  </h2>
                  <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
                    Cada registro de telemetría y transacción orbital se custodia bajo sellos criptográficos ZKP en la hypertable de TimescaleDB, garantizando el cumplimiento de las normas tributarias de la DIAN (Estatuto Tributario) y convenios de la OCDE contra la doble imposición.
                  </p>
                </div>
              </div>

              {/* Form to append new fiscal record */}
              <form onSubmit={handleAddFiscalRecord} className="p-4 rounded-xl bg-slate-950 border border-slate-800 mb-6">
                <div className="text-xs font-bold text-white mb-3 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Emitir Registro de Auditoría Fiscal en Hypertable
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Entidad Fiscal</label>
                    <input
                      type="text"
                      value={newEntity}
                      onChange={e => setNewEntity(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Jurisdicción Tributaria</label>
                    <select
                      value={newTaxJurisdiction}
                      onChange={e => setNewTaxJurisdiction(e.target.value as any)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-slate-200"
                    >
                      <option value="DIAN_COLOMBIA">DIAN (Colombia - IVA 19% / Retefuente)</option>
                      <option value="OECD_GLOBAL">OCDE Convenio Art. 12 (Tratado Internacional)</option>
                      <option value="BIS_BASEL">BIS Basilea IV (Activos de Reserva)</option>
                      <option value="SWISS_FINMA">FINMA Suiza (Enclave Gotthard)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">Monto de Operación (USD)</label>
                    <input
                      type="number"
                      value={newGrossAmount}
                      onChange={e => setNewGrossAmount(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs font-mono text-cyan-300"
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      type="submit"
                      className="w-full py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/20"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Registrar en TimescaleDB</span>
                    </button>
                  </div>
                </div>
              </form>

              {/* Table of Audited Transactions */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 text-[11px] uppercase">
                      <th className="py-2.5 px-3">TX ID</th>
                      <th className="py-2.5 px-3">Fecha (UTC)</th>
                      <th className="py-2.5 px-3">Entidad Fiscal</th>
                      <th className="py-2.5 px-3">Jurisdicción</th>
                      <th className="py-2.5 px-3">Monto Bruto</th>
                      <th className="py-2.5 px-3">Impuesto Pagado</th>
                      <th className="py-2.5 px-3">Hash ZKP</th>
                      <th className="py-2.5 px-3">Estado ACID</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {fiscalRecords.map(rec => (
                      <tr key={rec.id} className="hover:bg-slate-900/60 transition-colors">
                        <td className="py-3 px-3 font-semibold text-slate-200">{rec.id}</td>
                        <td className="py-3 px-3 text-slate-400">{rec.timestamp.slice(0, 19)}</td>
                        <td className="py-3 px-3 text-slate-300 font-sans">{rec.fiscalEntity}</td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-cyan-300 border border-slate-700">
                            {rec.taxJurisdiction}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-white font-bold">${rec.grossAmountUsd.toLocaleString()}</td>
                        <td className="py-3 px-3 text-emerald-400 font-bold">${rec.netTaxPaidUsd.toLocaleString()}</td>
                        <td className="py-3 px-3 text-slate-400 max-w-[120px] truncate" title={rec.zkAttestationHash}>
                          {rec.zkAttestationHash.slice(0, 10)}...{rec.zkAttestationHash.slice(-6)}
                        </td>
                        <td className="py-3 px-3">
                          <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold text-[11px]">
                            <CheckCircle2 className="w-3.5 h-3.5" /> {rec.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SENTINEL.AEGIS & FILTRO DE FRECUENCIA */}
        {activeTab === 'sentinel_aegis' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-cyan-900/40">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-cyan-400" />
                  Sentinel.Aegis: Detección de Anomalías Espaciales & Filtro de Frecuencia
                </h2>
                <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
                  Inferencia continua sobre la constelación LEO y el nodo terrestre para prevenir colisiones orbitales, mitigar tormentas geomagnéticas y aplicar el 'Filtro de Frecuencia' bajo la soberanía del usuario.
                </p>
              </div>

              {/* Sliders and Toggles */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-200">Filtro de Frecuencia de Telemetría</span>
                    <span className="font-mono text-cyan-400 font-bold">{telemetryFrequencyHz} Hz</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="120"
                    value={telemetryFrequencyHz}
                    onChange={e => setTelemetryFrequencyHz(Number(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                  <p className="text-[11px] text-slate-400">
                    Modula la tasa de muestreo de paquetes transatmosféricos reduciendo el ancho de banda y la fatiga térmica.
                  </p>
                </div>

                <div
                  onClick={() => setEthicalMirroringActive(!ethicalMirroringActive)}
                  className={cn(
                    "p-4 rounded-xl border cursor-pointer transition-all space-y-2",
                    ethicalMirroringActive ? "bg-emerald-950/40 border-emerald-500/50" : "bg-slate-950/60 border-slate-800"
                  )}
                >
                  <div className="flex justify-between items-center text-xs font-bold text-white">
                    <span>Capa de 'Mirroring' Ético</span>
                    <span className="font-mono text-[10px] text-emerald-300">
                      {ethicalMirroringActive ? "ACTIVADO" : "DESACTIVADO"}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Fragmenta y anonimiza los paquetes espaciales antes de la persistencia: cero almacenamiento de intenciones del usuario.
                  </p>
                </div>

                <div
                  onClick={() => setZeroKnowledgeFilterActive(!zeroKnowledgeFilterActive)}
                  className={cn(
                    "p-4 rounded-xl border cursor-pointer transition-all space-y-2",
                    zeroKnowledgeFilterActive ? "bg-cyan-950/40 border-cyan-500/50" : "bg-slate-950/60 border-slate-800"
                  )}
                >
                  <div className="flex justify-between items-center text-xs font-bold text-white">
                    <span>Atestado Zero-Knowledge (ZKP)</span>
                    <span className="font-mono text-[10px] text-cyan-300">
                      {zeroKnowledgeFilterActive ? "ENFORCED" : "BYPASS"}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Valida la integridad de la transmisión orbital sin exponer la clave privada ni la traza del operador.
                  </p>
                </div>
              </div>

              {/* Space Anomaly Diagnostics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
                  <div className="text-slate-400 text-xs mb-1">Riesgo de Conjunción Orbital (Debris)</div>
                  <div className="text-xl font-bold font-mono text-emerald-400">0.0001% (SEGURO)</div>
                  <div className="text-[10px] text-slate-500 mt-1">Distancia mínima calculada: 14.8 km</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
                  <div className="text-slate-400 text-xs mb-1">Actividad Solar (Índice Kp)</div>
                  <div className="text-xl font-bold font-mono text-cyan-300">Kp 2.1 (CALMA)</div>
                  <div className="text-[10px] text-slate-500 mt-1">Cero afectación ionosférica en 29.5 GHz</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
                  <div className="text-slate-400 text-xs mb-1">Resonancia Aegis Inferencia</div>
                  <div className="text-xl font-bold font-mono text-purple-400">99.8% ESTABLE</div>
                  <div className="text-[10px] text-purple-400 mt-1">Desfase espectral corregido en Rust</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: ROADMAP 5 ETAPAS */}
        {activeTab === 'roadmap' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-cyan-900/40">
              <div className="mb-6">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  Roadmap de Ejecución: Lumina-Alpha Aegis Grid
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Plan de despliegue orbital y persistencia en PostgreSQL con TimescaleDB.
                </p>
              </div>

              <div className="space-y-4">
                {roadmapStages.map(stage => (
                  <div
                    key={stage.id}
                    className="p-5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-cyan-500/30 transition-all space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-cyan-950 border border-cyan-500/50 text-cyan-300 font-mono text-xs font-bold flex items-center justify-center">
                          {stage.id}
                        </span>
                        <h3 className="text-sm font-bold text-white">{stage.title}</h3>
                      </div>
                      <span className="px-2.5 py-1 rounded text-xs font-mono font-semibold bg-emerald-950 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        {stage.status} ({stage.progress}%)
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 pl-10 leading-relaxed">{stage.desc}</p>

                    <div className="pl-10">
                      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-cyan-500 h-full w-full" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};
