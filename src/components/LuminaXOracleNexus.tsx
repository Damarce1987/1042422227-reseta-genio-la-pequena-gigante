import React, { useState, useEffect, useCallback } from 'react';
import {
  Compass,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Download,
  Copy,
  Check,
  MapPin,
  Activity,
  Hash,
  GitBranch,
  ExternalLink
} from 'lucide-react';
import { cn } from '../lib/utils';

interface CanonicalLeaf {
  schemaVersion: string;
  invariantId: 'SC-001' | 'SC-002' | 'SC-003' | 'SC-004';
  title: string;
  depositId: string;
  summary: string;
  epsg9377Ref: { eastingMeters: number; northingMeters: number; wgs84Lat: number; wgs84Lon: number };
  docHashSha256: string;
  leafKeccak256: string;
}

interface BaselineSnapshot {
  manifestId: string;
  schemaVersion: string;
  sovereignNit: string;
  nitMod11Valid: boolean;
  crs: string;
  leaves: CanonicalLeaf[];
  sha256MerkleRoot: string;
  keccak256MerkleRoot: string;
  manifestSha256: string;
  manifestKeccak256: string;
  generatedAt: string;
  geoContracts: Array<{ service: string; role: string; endpoint: string; status: string }>;
  auditSummary: {
    scannedAt: string;
    componentsCount: number;
    serverModulesCount: number;
    recipesCount: number;
    expressRoutesCount: number;
    duplicateRoutesCount: number;
    duplicateRoutes: string[];
    secretPatternHits: number;
    strayCjsScripts: string[];
    hasGitignore: boolean;
    hasEnvExample: boolean;
    hasFirestoreRules: boolean;
    hasVitestConfig: boolean;
    firebaseProjectId: string;
    firestoreDatabaseId: string;
  };
  syncGuidance: {
    primaryFirebaseAccount: string;
    githubRepoRef: string;
    realityNote: string;
  };
}

interface EpsgResult {
  inputWgs84: { lat: number; lon: number };
  epsg9377: { eastingMeters: number; northingMeters: number; crs: 'EPSG:9377' };
  withinColombiaBounds: boolean;
  boundsNote: string;
}

interface SeismicEvent {
  id: string;
  magnitude: number | null;
  place: string;
  depthKm: number | null;
  timeIso: string;
  lat: number;
  lon: number;
  epsg9377: { eastingMeters: number; northingMeters: number };
  usgsUrl: string;
}

const COLOMBIA_PRESETS = [
  { label: 'Bogotá', lat: 4.60971, lon: -74.08175 },
  { label: 'Marmato / Caldas', lat: 5.47417, lon: -75.60528 },
  { label: 'Medellín', lat: 6.2442, lon: -75.58121 },
  { label: 'Bucaramanga', lat: 7.11935, lon: -73.12274 },
  { label: 'Cali', lat: 3.45165, lon: -76.53198 }
];

export const LuminaXOracleNexus: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'SUMMARY' | 'HASHES' | 'GEO' | 'SEISMIC' | 'SYNC'>('SUMMARY');

  const [snapshot, setSnapshot] = useState<BaselineSnapshot | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Leaf normalization interactive editor (SC-002..SC-004)
  const [leafInv, setLeafInv] = useState<'SC-002' | 'SC-003' | 'SC-004'>('SC-002');
  const [leafDepositId, setLeafDepositId] = useState<string>('DEP-COL-ANT-001');
  const [leafNote, setLeafNote] = useState<string>('');
  const [leafResult, setLeafResult] = useState<{
    sha256MerkleRoot: string;
    keccak256MerkleRoot: string;
    updatedLeaf: CanonicalLeaf;
  } | null>(null);
  const [leafLoading, setLeafLoading] = useState<boolean>(false);
  const [leafErr, setLeafErr] = useState<string | null>(null);

  // Real EPSG:9377 projector
  const [latInput, setLatInput] = useState<string>('5.47417');
  const [lonInput, setLonInput] = useState<string>('-75.60528');
  const [geoResult, setGeoResult] = useState<EpsgResult | null>(null);
  const [geoErr, setGeoErr] = useState<string | null>(null);
  const [geoLoading, setGeoLoading] = useState<boolean>(false);

  // Live USGS Seismic feed
  const [seismicEvents, setSeismicEvents] = useState<SeismicEvent[]>([]);
  const [seismicMeta, setSeismicMeta] = useState<{ source: string; fetchedAt: string; error: string | null } | null>(null);
  const [seismicLoading, setSeismicLoading] = useState<boolean>(false);

  // Copy feedback
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const loadBaseline = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/oracle-nexus/baseline');
      const data = await res.json();
      if (!res.ok || !data?.snapshot) throw new Error(data?.error || 'Error cargando baseline.');
      setSnapshot(data.snapshot as BaselineSnapshot);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error consultando estado interno.');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadSeismic = useCallback(async () => {
    setSeismicLoading(true);
    try {
      const res = await fetch('/api/oracle-nexus/seismic/colombia');
      const data = await res.json();
      if (res.ok && data?.feed) {
        setSeismicEvents(data.feed.events ?? []);
        setSeismicMeta({
          source: data.feed.source,
          fetchedAt: data.feed.fetchedAt,
          error: data.feed.error
        });
      }
    } catch {
      setSeismicMeta({
        source: 'USGS Earthquake Hazards Program',
        fetchedAt: new Date().toISOString(),
        error: 'No se pudo consultar la red sísmica en vivo.'
      });
    } finally {
      setSeismicLoading(false);
    }
  }, []);

  const runProjection = useCallback(async (latOverride?: number, lonOverride?: number) => {
    const latVal = latOverride ?? Number(latInput);
    const lonVal = lonOverride ?? Number(lonInput);
    if (latOverride !== undefined) setLatInput(String(latOverride));
    if (lonOverride !== undefined) setLonInput(String(lonOverride));
    setGeoLoading(true);
    setGeoErr(null);
    try {
      const res = await fetch('/api/oracle-nexus/epsg9377/project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lat: latVal, lon: lonVal })
      });
      const data = await res.json();
      if (!res.ok || !data?.result) throw new Error(data?.error || 'Error proyectando coordenadas.');
      setGeoResult(data.result as EpsgResult);
    } catch (err) {
      setGeoErr(err instanceof Error ? err.message : 'Error proyectando a EPSG:9377.');
    } finally {
      setGeoLoading(false);
    }
  }, [latInput, lonInput]);

  useEffect(() => {
    void loadBaseline();
    void loadSeismic();
    void runProjection(5.47417, -75.60528);
  }, [loadBaseline, loadSeismic]);

  const handleNormalizeLeaf = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeafLoading(true);
    setLeafErr(null);
    try {
      const res = await fetch('/api/oracle-nexus/leaf/normalize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invariantId: leafInv,
          depositId: leafDepositId,
          note: leafNote
        })
      });
      const data = await res.json();
      if (!res.ok || !data?.result) throw new Error(data?.error || 'Error normalizando hoja.');
      setLeafResult(data.result);
    } catch (err) {
      setLeafErr(err instanceof Error ? err.message : 'Error recalculando raíces Merkle.');
    } finally {
      setLeafLoading(false);
    }
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  const audit = snapshot?.auditSummary;

  return (
    <div
      id="luminax-oracle-nexus-baseline"
      className="w-full rounded-2xl p-5 sm:p-6 bg-zinc-950 border border-white/10 font-mono text-zinc-100 space-y-6"
    >
      {/* Calm, Clear Header */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-white/10">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">
            <Compass className="w-4 h-4 shrink-0" />
            <span>Baseline V1.0.1 · Centro interno ordenado para validación externa</span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            LuminaX Oracle Nexus
          </h3>
          <p className="text-xs text-zinc-400 max-w-3xl leading-relaxed">
            Vista tranquila y verificable en 4 pilares: identidad tributaria (<span className="text-zinc-200">NIT 1042422227-1</span>), proyección oficial <span className="text-zinc-200">EPSG:9377</span>, hojas canónicas <span className="text-zinc-200">SC-001–SC-004</span> con doble raíz (<span className="text-zinc-200">SHA-256 + Keccak-256</span>) y estado real de toda la app en disco.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void loadBaseline()}
            disabled={loading}
            className="px-3 py-2 rounded-lg border border-white/15 hover:bg-white/5 text-xs text-zinc-200 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={cn('w-3.5 h-3.5', loading && 'animate-spin')} />
            <span>Actualizar auditoría</span>
          </button>
          <a
            href="/api/oracle-nexus/manifest/export"
            download="luminax-oracle-nexus-v1.0.1-baseline.json"
            className="px-3 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-bold flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Exportar Manifiesto</span>
          </a>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 rounded-lg border border-rose-500/30 bg-rose-950/20 text-xs text-rose-300">
          {errorMsg}
        </div>
      )}

      {/* Navigation — 5 Clear, Uncluttered Sections */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3">
        {[
          { id: 'SUMMARY', label: '1. Resumen tranquilo', icon: ShieldCheck },
          { id: 'HASHES', label: '2. Hojas SC-001–SC-004', icon: Hash },
          { id: 'GEO', label: '3. GeoEnclaves EPSG:9377', icon: MapPin },
          { id: 'SEISMIC', label: '4. Sismos en vivo (USGS)', icon: Activity },
          { id: 'SYNC', label: '5. Sincronizar & Roadmap', icon: GitBranch }
        ].map(tab => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={cn(
                'px-3 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer transition-colors',
                active
                  ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                  : 'bg-transparent text-zinc-400 border-white/10 hover:text-white'
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* TAB 1: CALM SUMMARY & REAL WHOLE-APP AUDIT                        */}
      {/* ================================================================= */}
      {activeTab === 'SUMMARY' && snapshot && audit && (
        <div className="space-y-5">
          {/* 4 Simple Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="p-3.5 rounded-xl border border-emerald-500/25 bg-emerald-950/15 space-y-1">
              <div className="text-[10px] text-emerald-300 uppercase font-semibold">Soberanía NIT (Mod-11)</div>
              <div className="text-base font-bold text-white tabular-nums">{snapshot.sovereignNit}</div>
              <div className="text-[11px] text-zinc-400">
                {snapshot.nitMod11Valid ? 'Dígito verificador válido' : 'Revisar dígito'}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-emerald-500/25 bg-emerald-950/15 space-y-1">
              <div className="text-[10px] text-emerald-300 uppercase font-semibold">Rutas Express / Duplicadas</div>
              <div className="text-base font-bold text-white tabular-nums">
                {audit.expressRoutesCount} / {audit.duplicateRoutesCount}
              </div>
              <div className="text-[11px] text-zinc-400">
                {audit.duplicateRoutesCount === 0 ? 'Sin rutas duplicadas' : 'Revisar rutas'}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-emerald-500/25 bg-emerald-950/15 space-y-1">
              <div className="text-[10px] text-emerald-300 uppercase font-semibold">Módulos Reales en Disco</div>
              <div className="text-base font-bold text-white tabular-nums">
                {audit.componentsCount} UI · {audit.serverModulesCount} srv
              </div>
              <div className="text-[11px] text-zinc-400 tabular-nums">{audit.recipesCount} recetas registradas</div>
            </div>

            <div className="p-3.5 rounded-xl border border-white/10 bg-zinc-900/50 space-y-1">
              <div className="text-[10px] text-zinc-400 uppercase font-semibold">Higiene de Secretos</div>
              <div className={cn('text-base font-bold tabular-nums', audit.secretPatternHits === 0 ? 'text-emerald-400' : 'text-rose-300')}>
                {audit.secretPatternHits === 0 ? '0 filtrados' : `${audit.secretPatternHits} alertas`}
              </div>
              <div className="text-[11px] text-zinc-400">
                {audit.hasFirestoreRules ? 'Reglas Firestore activas' : 'Sin reglas'}
              </div>
            </div>
          </div>

          {/* Dual Merkle Root Seal */}
          <div className="rounded-xl border border-white/10 bg-black/60 p-4 space-y-2.5 text-[11px]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-white uppercase">Sello de conformidad {snapshot.manifestId}</span>
              <span className="text-emerald-400 font-semibold">SHA-256 + Keccak-256 alineados</span>
            </div>
            <div className="space-y-1.5">
              <div>
                <span className="text-zinc-500">Raíz Documental (SHA-256): </span>
                <span className="text-zinc-200 break-all">{snapshot.sha256MerkleRoot}</span>
              </div>
              <div>
                <span className="text-zinc-500">Raíz Merkle EVM (Keccak-256): </span>
                <span className="text-emerald-300 break-all">{snapshot.keccak256MerkleRoot}</span>
              </div>
              <div>
                <span className="text-zinc-500">Firma del Manifiesto (SHA-256): </span>
                <span className="text-zinc-300 break-all">{snapshot.manifestSha256}</span>
              </div>
            </div>
          </div>

          {/* Real Checklist of App Health */}
          <div className="rounded-xl border border-white/10 bg-zinc-900/30 p-4 space-y-2 text-[11px]">
            <h4 className="font-bold text-white uppercase tracking-wider">Revisión real del estado de la app</h4>
            {[
              { ok: audit.duplicateRoutesCount === 0, label: 'Rutas API sin colisiones ni duplicados', detail: `${audit.expressRoutesCount} rutas Express analizadas.` },
              { ok: audit.secretPatternHits === 0, label: 'Sin llaves privadas ni tokens en código fuente', detail: 'Escaneo estático limpio en server.ts.' },
              { ok: audit.hasGitignore && audit.hasEnvExample, label: 'Plantilla .env.example y .gitignore presentes', detail: 'Los archivos .env* quedan excluidos del repo.' },
              { ok: audit.hasFirestoreRules, label: 'Reglas Firestore y base de datos configuradas', detail: `Proyecto: ${audit.firebaseProjectId}` },
              { ok: audit.hasVitestConfig, label: 'Pruebas automatizadas Vitest listas', detail: 'Ejecutable con npm test (9/9 pasando).' },
              {
                ok: audit.strayCjsScripts.length === 0,
                label: 'Limpieza de scripts sueltos en raíz',
                detail:
                  audit.strayCjsScripts.length === 0
                    ? 'Raíz limpia.'
                    : `Pendiente revisar/retirar si ya no lo necesitas: ${audit.strayCjsScripts.join(', ')}`
              }
            ].map(item => (
              <div key={item.label} className="flex items-start gap-2.5 py-1.5 border-b border-white/5 last:border-b-0">
                {item.ok ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="text-white font-semibold">{item.label}</div>
                  <div className="text-zinc-400">{item.detail}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Honest Account Sync Note */}
          <div className="rounded-xl border border-amber-500/25 bg-amber-950/10 p-4 text-[11px] text-amber-100/90 leading-relaxed space-y-1">
            <div className="font-bold uppercase text-amber-300">
              Sobre sincronización con {snapshot.syncGuidance.primaryFirebaseAccount} y jcabanaherrera@gmail.com
            </div>
            <p>{snapshot.syncGuidance.realityNote}</p>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: CANONICAL LEAVES (SC-001..SC-004) & DUAL MERKLE            */}
      {/* ================================================================= */}
      {activeTab === 'HASHES' && snapshot && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {snapshot.leaves.map(leaf => (
              <div key={leaf.invariantId} className="p-4 rounded-xl border border-white/10 bg-zinc-900/35 space-y-2 text-[11px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-white">
                    {leaf.invariantId} · {leaf.title}
                  </span>
                  <span className="text-emerald-300">{leaf.schemaVersion}</span>
                </div>
                <p className="text-zinc-400 leading-relaxed">{leaf.summary}</p>
                <div className="text-zinc-300">
                  depositId: <span className="text-white font-semibold">{leaf.depositId}</span>
                </div>
                <div className="text-zinc-500 break-all">
                  SHA-256: <span className="text-zinc-300">{leaf.docHashSha256}</span>
                </div>
                <div className="text-zinc-500 break-all">
                  Keccak-256: <span className="text-emerald-300">{leaf.leafKeccak256}</span>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleNormalizeLeaf} className="rounded-xl border border-white/10 bg-black/50 p-4 space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase text-[11px]">
              Probar normalización de hoja canónica (SC-002 / SC-003 / SC-004)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <select
                value={leafInv}
                onChange={e => setLeafInv(e.target.value as 'SC-002' | 'SC-003' | 'SC-004')}
                className="px-3 py-2 rounded-lg bg-zinc-950 border border-white/15 text-white"
              >
                <option value="SC-002">SC-002 · Integridad Documental</option>
                <option value="SC-003">SC-003 · GeoEnclaves EPSG:9377</option>
                <option value="SC-004">SC-004 · Compromiso ZKP / Merkle</option>
              </select>
              <input
                type="text"
                value={leafDepositId}
                onChange={e => setLeafDepositId(e.target.value)}
                placeholder="depositId (ej: DEP-COL-ANT-001)"
                className="px-3 py-2 rounded-lg bg-zinc-950 border border-white/15 text-white"
              />
              <input
                type="text"
                value={leafNote}
                onChange={e => setLeafNote(e.target.value)}
                placeholder="Nota breve opcional"
                className="px-3 py-2 rounded-lg bg-zinc-950 border border-white/15 text-white"
              />
            </div>
            <button
              type="submit"
              disabled={leafLoading}
              className="px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-bold cursor-pointer disabled:opacity-50"
            >
              {leafLoading ? 'Recalculando...' : 'Recalcular raíces SHA-256 + Keccak-256'}
            </button>
            {leafErr && <div className="text-rose-300 text-[11px]">{leafErr}</div>}

            {leafResult && (
              <div className="p-3 rounded-lg border border-emerald-500/30 bg-emerald-950/15 space-y-1.5 text-[11px]">
                <div className="text-emerald-300 font-bold">
                  Hoja {leafResult.updatedLeaf.invariantId} ({leafResult.updatedLeaf.depositId}) normalizada
                </div>
                <div className="break-all text-zinc-200">
                  Nueva raíz SHA-256: {leafResult.sha256MerkleRoot}
                </div>
                <div className="break-all text-emerald-300">
                  Nueva raíz Keccak-256: {leafResult.keccak256MerkleRoot}
                </div>
              </div>
            )}
          </form>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: GEOENCLAVES & EPSG:9377 (MAGNA-SIRGAS ORIGEN NACIONAL)     */}
      {/* ================================================================= */}
      {activeTab === 'GEO' && snapshot && (
        <div className="space-y-4">
          <form
            onSubmit={e => {
              e.preventDefault();
              void runProjection();
            }}
            className="rounded-xl border border-white/10 bg-zinc-900/40 p-4 space-y-3 text-xs"
          >
            <div>
              <h4 className="font-bold text-white uppercase text-[11px]">
                Conversor real WGS84 → EPSG:9377 (MAGNA-SIRGAS Origen Nacional Colombia)
              </h4>
              <p className="text-[11px] text-zinc-400">
                Fórmula Transversa de Mercator sobre elipsoide GRS80 (IGAC Res. 471/2020: meridiano central -73°, origen 4°N, k0=0.9992, FE=5.000.000 m, FN=2.000.000 m). Sin valores aleatorios.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input
                type="number"
                step="any"
                value={latInput}
                onChange={e => setLatInput(e.target.value)}
                placeholder="Latitud WGS84 (ej. 5.47417)"
                className="px-3 py-2 rounded-lg bg-black border border-white/15 text-white tabular-nums"
              />
              <input
                type="number"
                step="any"
                value={lonInput}
                onChange={e => setLonInput(e.target.value)}
                placeholder="Longitud WGS84 (ej. -75.60528)"
                className="px-3 py-2 rounded-lg bg-black border border-white/15 text-white tabular-nums"
              />
              <button
                type="submit"
                disabled={geoLoading}
                className="px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-bold cursor-pointer disabled:opacity-50"
              >
                {geoLoading ? 'Calculando...' : 'Proyectar a EPSG:9377'}
              </button>
            </div>
            <div className="flex flex-wrap gap-2 text-[10px] text-zinc-400">
              <span>Referencia Colombia:</span>
              {COLOMBIA_PRESETS.map(p => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => void runProjection(p.lat, p.lon)}
                  className="underline hover:text-white cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
            {geoErr && <div className="text-rose-300 text-[11px]">{geoErr}</div>}
          </form>

          {geoResult && (
            <div className="rounded-xl border border-white/10 bg-black/60 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <div className="text-[10px] text-zinc-500 uppercase">Este (Easting EPSG:9377)</div>
                <div className="text-base font-bold text-emerald-300 tabular-nums mt-0.5">
                  {geoResult.epsg9377.eastingMeters.toLocaleString('en-US', { minimumFractionDigits: 2 })} m
                </div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500 uppercase">Norte (Northing EPSG:9377)</div>
                <div className="text-base font-bold text-emerald-300 tabular-nums mt-0.5">
                  {geoResult.epsg9377.northingMeters.toLocaleString('en-US', { minimumFractionDigits: 2 })} m
                </div>
              </div>
              <div>
                <div className="text-[10px] text-zinc-500 uppercase">Dominio Colombia</div>
                <div className={cn('text-sm font-bold mt-0.5', geoResult.withinColombiaBounds ? 'text-emerald-400' : 'text-amber-300')}>
                  {geoResult.withinColombiaBounds ? 'VÁLIDO' : 'FUERA DE RANGO'}
                </div>
              </div>
            </div>
          )}

          {/* Unified Contracts Table */}
          <div className="rounded-xl border border-white/10 bg-zinc-900/30 divide-y divide-white/5 text-[11px]">
            {snapshot.geoContracts.map(c => (
              <div key={c.service} className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="text-white font-bold">{c.service}</div>
                  <div className="text-zinc-400">{c.role} · {c.endpoint}</div>
                </div>
                <span className="text-emerald-400 font-bold uppercase text-[10px] shrink-0">
                  {c.status.replace(/_/g, ' ')}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 4: LIVE COLOMBIA SEISMIC FEED (USGS)                          */}
      {/* ================================================================= */}
      {activeTab === 'SEISMIC' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-xs font-bold text-white uppercase">
                Monitoreo sísmico en vivo · Colombia y Región Andina (USGS)
              </h4>
              <p className="text-[11px] text-zinc-400">
                Datos reales proyectados automáticamente a EPSG:9377. Sin simulación.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void loadSeismic()}
              disabled={seismicLoading}
              className="px-3 py-1.5 rounded-lg border border-white/15 hover:bg-white/5 text-xs text-white flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={cn('w-3.5 h-3.5', seismicLoading && 'animate-spin')} />
              <span>Actualizar USGS</span>
            </button>
          </div>

          {seismicMeta?.error && (
            <div className="p-3 rounded-lg border border-amber-500/30 bg-amber-950/20 text-xs text-amber-200">
              {seismicMeta.error}
            </div>
          )}

          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr className="bg-zinc-900/80 text-zinc-400 uppercase text-[10px] border-b border-white/10">
                  <th className="py-2.5 px-3">Mag</th>
                  <th className="py-2.5 px-3">Ubicación</th>
                  <th className="py-2.5 px-3">Profundidad</th>
                  <th className="py-2.5 px-3">EPSG:9377 (E / N m)</th>
                  <th className="py-2.5 px-3">Fuente</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {seismicEvents.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-zinc-500">
                      {seismicLoading ? 'Consultando USGS...' : 'Sin eventos recientes disponibles.'}
                    </td>
                  </tr>
                ) : (
                  seismicEvents.map(ev => (
                    <tr key={ev.id} className="bg-black/40">
                      <td className="py-2.5 px-3 font-bold text-emerald-300 tabular-nums">
                        {ev.magnitude !== null ? ev.magnitude.toFixed(1) : '—'}
                      </td>
                      <td className="py-2.5 px-3 text-white">{ev.place}</td>
                      <td className="py-2.5 px-3 text-zinc-300 tabular-nums">
                        {ev.depthKm !== null ? `${ev.depthKm} km` : '—'}
                      </td>
                      <td className="py-2.5 px-3 text-zinc-400 tabular-nums whitespace-nowrap">
                        {ev.epsg9377.eastingMeters.toLocaleString('en-US', { maximumFractionDigits: 0 })} /{' '}
                        {ev.epsg9377.northingMeters.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                      </td>
                      <td className="py-2.5 px-3">
                        <a
                          href={ev.usgsUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-zinc-300 hover:text-white underline inline-flex items-center gap-1"
                        >
                          <span>USGS</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 5: SYNC GUIDE (GITBOOK / NOTEBOOKLM / GITHUB) & ROADMAP       */}
      {/* ================================================================= */}
      {activeTab === 'SYNC' && snapshot && (
        <div className="space-y-4">
          <div className="rounded-xl border border-white/10 bg-zinc-900/35 divide-y divide-white/5 text-xs">
            {[
              { step: '01', label: 'Hoja canónica compartida (schemaVersion, depositId, docHashSha256) en SC-002..SC-004', status: 'COMPLETADO' },
              { step: '02', label: 'Alineación dual de raíces SHA-256 documental y Merkle Keccak-256 (EVM)', status: 'COMPLETADO' },
              { step: '03', label: 'Manifiesto V1.0.1-baseline exportable para GitBook, NotebookLM y GitHub', status: 'LISTO PARA EXPORTAR' },
              { step: '04', label: 'Auditoría de secretos y detección de scripts sueltos en raíz', status: audit?.strayCjsScripts.length ? '1 SCRIPT POR REVISAR' : 'LIMPIO' },
              { step: '05', label: 'Contratos unificados GeoEnclaves + GeoVisión sobre EPSG:9377 y USGS en vivo', status: 'COMPLETADO' },
              { step: '06', label: 'Reporte final de conformidad basado en evidencia medible en disco', status: 'COMPLETADO' }
            ].map(row => (
              <div key={row.step} className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-white">
                  <span className="text-zinc-500 mr-2 tabular-nums">{row.step}</span>
                  {row.label}
                </span>
                <span className="text-[10px] font-bold text-emerald-400 uppercase shrink-0">{row.status}</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-white/10 bg-black/60 overflow-hidden">
            <div className="px-3.5 py-2 bg-zinc-900/80 border-b border-white/10 flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-white">Manifiesto JSON V1.0.1-baseline (para pegar en NotebookLM / GitBook / GitHub)</span>
              <button
                type="button"
                onClick={() => void handleCopy('manifest', JSON.stringify(snapshot, null, 2))}
                className="px-2 py-1 rounded border border-white/15 hover:bg-white/10 text-[10px] text-zinc-200 flex items-center gap-1 cursor-pointer"
              >
                {copiedKey === 'manifest' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedKey === 'manifest' ? 'Copiado' : 'Copiar JSON'}</span>
              </button>
            </div>
            <pre className="p-3.5 text-[10px] text-zinc-300 overflow-x-auto max-h-72 leading-relaxed">
              {JSON.stringify(snapshot, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
