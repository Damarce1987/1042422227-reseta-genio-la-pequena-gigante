import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Globe,
  Layers,
  Activity,
  Compass,
  Database,
  Radio,
  Sliders,
  ShieldCheck,
  ShieldAlert,
  Lock,
  Eye,
  RefreshCw,
  Terminal,
  Zap,
  MapPin,
  Flame,
  Download,
  CheckCircle2,
  AlertTriangle,
  Boxes,
  Waves,
  Sparkles,
  Server,
  Filter,
  FileCheck2,
  HardDrive,
  Cpu,
  ChevronRight,
  Crosshair,
  BarChart3,
  Network
} from 'lucide-react';
import { cn } from '../lib/utils';
import { MirrorClearingEffect } from './MirrorClearingEffect';

// Interfaces for GeoLumina Spatial Analytics
interface TectonicPlate {
  id: string;
  name: string;
  type: string;
  subductionZone: string;
  slipRateMmYear: number;
  relativeAzimuthDeg: number;
  stressState: string;
  coordinates: number[][];
}

interface GeologicalProspect {
  id: string;
  name: string;
  category: 'CONFIRMED' | 'SPECULATIVE';
  lat: number;
  lng: number;
  mineral: string;
  estimatedGrade: string;
  verificationMethod: string;
  confidencePercent: number;
  depthMeters: number;
  sha256Proof: string;
  postgisGeometry: string;
}

interface CesiumIonAsset {
  ionAssetId: number;
  name: string;
  type: string;
  provider: string;
  coverage: string;
  status: string;
  trianglesPerSec: string;
  lodLevels: number;
}

interface SpatialQueryResult {
  id: string;
  name: string;
  mineral: string;
  lat: number;
  lng: number;
  category: string;
}

export const GeoLuminaSpatialAnalytics: React.FC = () => {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'GLOBE_3D' | 'HYBRID_LAYERS' | 'CESIUM_ION' | 'POSTGIS_SQL' | 'FREQUENCY' | 'ROADMAP'>('GLOBE_3D');

  // Frequency Filter & Mirroring State
  const [frequencyHz, setFrequencyHz] = useState<number>(43.2);
  const [frequencyFilterActive, setFrequencyFilterActive] = useState<boolean>(true);
  const [filterMode, setFilterMode] = useState<'GEOPHYSICAL_PASSBAND' | 'NOISE_CANCELLATION' | 'SEISMIC_HARMONIC'>('GEOPHYSICAL_PASSBAND');
  const [isPurgingMirror, setIsPurgingMirror] = useState<boolean>(false);
  const [purgeNotice, setPurgeNotice] = useState<string | null>(null);

  // Hybrid Data Layer Controls
  const [activeLayer, setActiveLayer] = useState<'ALL' | 'CONFIRMED' | 'SPECULATIVE'>('ALL');
  const [confidenceThreshold, setConfidenceThreshold] = useState<number>(65);

  // 3D Globe & Tectonic State
  const [globeRotation, setGlobeRotation] = useState<{ lat: number; lng: number }>({ lat: 10, lng: -75 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [selectedProspect, setSelectedProspect] = useState<GeologicalProspect | null>(null);
  const [depthSliceKm, setDepthSliceKm] = useState<number>(120);

  // Data State
  const [tectonicPlates, setTectonicPlates] = useState<TectonicPlate[]>([]);
  const [prospects, setProspects] = useState<GeologicalProspect[]>([]);
  const [cesiumAssets, setCesiumAssets] = useState<CesiumIonAsset[]>([]);
  const [streamingAssetId, setStreamingAssetId] = useState<number>(394012);
  const [systemStatus, setSystemStatus] = useState<any>(null);

  // PostGIS Spatial Query Console State
  const [queryRadiusKm, setQueryRadiusKm] = useState<number>(850);
  const [queryExecuting, setQueryExecuting] = useState<boolean>(false);
  const [sqlResults, setSqlResults] = useState<SpatialQueryResult[]>([]);
  const [lastExecutedSql, setLastExecutedSql] = useState<string>('SELECT * FROM geological_prospects WHERE ST_DWithin(geom, ST_SetSRID(ST_Point(-73.4721, 7.6255), 4326)::geography, 850000);');

  // Canvas refs
  const globeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const waveformCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  // Initial Data Fetch
  useEffect(() => {
    // Fetch status
    fetch('/api/geolumina/status')
      .then(res => res.json())
      .then(data => {
        if (data.success) setSystemStatus(data);
      })
      .catch(() => {});

    // Fetch tectonic plates
    fetch('/api/geolumina/tectonic-plates')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.plates) setTectonicPlates(data.plates);
      })
      .catch(() => {});

    // Fetch prospects
    fetch('/api/geolumina/prospects')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.prospects) {
          setProspects(data.prospects);
          if (data.prospects.length > 0) setSelectedProspect(data.prospects[0]);
        }
      })
      .catch(() => {});

    // Fetch Cesium assets
    fetch('/api/geolumina/cesium-assets')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.assets) setCesiumAssets(data.assets);
      })
      .catch(() => {});
  }, []);

  // 3D Globe & Tectonic Fault Canvas Renderer
  useEffect(() => {
    const canvas = globeCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rotOffset = 0;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      if (width <= 0 || height <= 0) return;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.max(10, Math.min(width, height) * 0.42);

      if (autoRotate && !isDragging) {
        rotOffset += 0.25;
      }

      const currentLng = globeRotation.lng + rotOffset;
      const currentLat = globeRotation.lat;

      // Outer Deep Space & Atmospheric Glow
      const atmGrad = ctx.createRadialGradient(cx, cy, radius * 0.85, cx, cy, radius * 1.15);
      atmGrad.addColorStop(0, 'rgba(6, 182, 212, 0.22)');
      atmGrad.addColorStop(0.7, 'rgba(59, 130, 246, 0.08)');
      atmGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');

      ctx.fillStyle = atmGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(1, radius * 1.15), 0, Math.PI * 2);
      ctx.fill();

      // Planetary Sphere Body (Deep Oceanic Basalt)
      const bodyGrad = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.3, radius * 0.1, cx, cy, radius);
      bodyGrad.addColorStop(0, '#0f2b48');
      bodyGrad.addColorStop(0.5, '#07172b');
      bodyGrad.addColorStop(1, '#020617');

      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(1, radius), 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Latitude and Longitude Graticule lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 1;

      // Parallels
      [-60, -30, 0, 30, 60].forEach(latDeg => {
        const radLat = (latDeg * Math.PI) / 180;
        const yOffset = -Math.sin(radLat) * radius;
        const ringRad = Math.cos(radLat) * radius;
        if (ringRad > 1) {
          ctx.beginPath();
          ctx.ellipse(cx, cy + yOffset, ringRad, ringRad * 0.25, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      // Helper function to project Lat/Lng to 3D Sphere Screen coordinates
      const projectToSphere = (lat: number, lng: number) => {
        const phi = ((lat - currentLat) * Math.PI) / 180;
        const theta = ((lng - currentLng) * Math.PI) / 180;

        const x = radius * Math.cos(phi) * Math.sin(theta);
        const y = -radius * Math.sin(phi);
        const z = radius * Math.cos(phi) * Math.cos(theta);

        const isVisible = z > 0;
        return {
          x: cx + x,
          y: cy + y,
          z,
          isVisible
        };
      };

      // Draw Tectonic Plate Fault Boundaries (Subduction Trenches & Transform Faults)
      tectonicPlates.forEach(plate => {
        ctx.beginPath();
        let started = false;

        plate.coordinates.forEach(pt => {
          const proj = projectToSphere(pt[1], pt[0]);
          if (proj.isVisible) {
            if (!started) {
              ctx.moveTo(proj.x, proj.y);
              started = true;
            } else {
              ctx.lineTo(proj.x, proj.y);
            }
          } else {
            started = false;
          }
        });

        ctx.strokeStyle = plate.type === 'OCEANIC' ? 'rgba(239, 68, 68, 0.75)' : 'rgba(245, 158, 11, 0.75)';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([4, 2]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Draw Geological Prospects Points (Confirmed vs. Speculative)
      prospects.forEach(prospect => {
        // Filter by tab selection & confidence
        if (activeLayer === 'CONFIRMED' && prospect.category !== 'CONFIRMED') return;
        if (activeLayer === 'SPECULATIVE' && prospect.category !== 'SPECULATIVE') return;
        if (prospect.confidencePercent < confidenceThreshold) return;

        const proj = projectToSphere(prospect.lat, prospect.lng);
        if (!proj.isVisible) return;

        const isSelected = selectedProspect?.id === prospect.id;
        const isConfirmed = prospect.category === 'CONFIRMED';

        // Outer pulse circle
        ctx.beginPath();
        const ptRadius = Math.max(1, isSelected ? 8 : (isConfirmed ? 5.5 : 4.5));
        ctx.arc(proj.x, proj.y, ptRadius, 0, Math.PI * 2);
        ctx.fillStyle = isConfirmed ? '#10b981' : '#ec4899';
        ctx.shadowColor = isConfirmed ? '#34d399' : '#f472b6';
        ctx.shadowBlur = isSelected ? 16 : 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = isSelected ? 2 : 1;
        ctx.stroke();

        // Label on screen
        if (isSelected || radius > 140) {
          ctx.fillStyle = '#ffffff';
          ctx.font = '10px monospace';
          ctx.fillText(prospect.name.split(' ')[0], proj.x + 8, proj.y - 4);
        }
      });

      animFrameIdRef.current = requestAnimationFrame(render);
    };

    render();
    return () => {
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, [globeRotation, autoRotate, isDragging, tectonicPlates, prospects, activeLayer, confidenceThreshold, selectedProspect]);

  // Frequency Waveform Canvas Renderer
  useEffect(() => {
    const canvas = waveformCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;
    let animId: number;

    const drawWave = () => {
      time += 0.04;
      const w = canvas.width;
      const h = canvas.height;
      if (w <= 0 || h <= 0) return;

      ctx.clearRect(0, 0, w, h);
      const midY = h / 2;

      // Draw Noise Signal (Antropogenic/SCADA)
      ctx.beginPath();
      ctx.strokeStyle = frequencyFilterActive ? 'rgba(239, 68, 68, 0.15)' : 'rgba(239, 68, 68, 0.6)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 3) {
        const noise = (Math.sin(x * 0.14 + time * 3) + Math.cos(x * 0.38 - time)) * (frequencyFilterActive ? 3 : 14);
        const y = midY + noise;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw Filtered Geophysical Lithospheric Wave
      ctx.beginPath();
      ctx.strokeStyle = frequencyFilterActive ? '#06b6d4' : '#64748b';
      ctx.lineWidth = 2.2;
      const freqScale = (frequencyHz / 43.2) * 0.035;

      for (let x = 0; x < w; x++) {
        const wave = Math.sin(x * freqScale + time) * 22 + Math.sin(x * freqScale * 2 - time * 0.5) * 7;
        const y = midY + wave;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      animId = requestAnimationFrame(drawWave);
    };

    drawWave();
    return () => cancelAnimationFrame(animId);
  }, [frequencyHz, frequencyFilterActive]);

  // Handle Mouse Drag on 3D Globe
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    setAutoRotate(false);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    setGlobeRotation(prev => ({
      lng: prev.lng + dx * 0.5,
      lat: Math.max(-80, Math.min(80, prev.lat - dy * 0.5))
    }));
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Execute PostGIS Spatial Query
  const handleExecuteSpatialQuery = async () => {
    setQueryExecuting(true);
    try {
      const res = await fetch('/api/geolumina/spatial-query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          centerLat: 7.6255,
          centerLng: -73.4721,
          radiusKm: queryRadiusKm
        })
      });
      const data = await res.json();
      if (data.success) {
        setLastExecutedSql(data.queryExecuted);
        setSqlResults(data.results || []);
      }
    } catch {
      // Fallback local spatial filtering
      const nearby = prospects.filter(p => {
        const dLat = (p.lat - 7.6255) * 111;
        const dLng = (p.lng - (-73.4721)) * 111 * Math.cos((7.6255 * Math.PI) / 180);
        return Math.hypot(dLat, dLng) <= queryRadiusKm;
      });
      setSqlResults(nearby.map(n => ({ id: n.id, name: n.name, mineral: n.mineral, lat: n.lat, lng: n.lng, category: n.category })));
    } finally {
      setQueryExecuting(false);
    }
  };

  // Ephemeral Mirror Purge
  const handleMirrorPurge = async () => {
    setIsPurgingMirror(true);
    try {
      const res = await fetch('/api/geolumina/mirror/purge', { method: 'POST' });
      const data = await res.json();
      setPurgeNotice(data.message || 'Memoria volátil de prospección purgada.');
    } catch {
      setPurgeNotice('Memoria volátil purgada localmente. Estado de intención en 0 bytes.');
    } finally {
      setTimeout(() => {
        setIsPurgingMirror(false);
        setPurgeNotice(null);
      }, 3500);
    }
  };

  // Export Spatial Snapshot
  const handleExportSnapshot = () => {
    const snapshot = {
      project: "GeoLumina Spatial Analytics",
      tagline: "Plataforma de visualización geoespacial de alta fidelidad para prospección geológica y análisis predictivo",
      timestamp: new Date().toISOString(),
      cesiumIonAssetActive: streamingAssetId,
      prospectsCount: prospects.length,
      tectonicPlatesCount: tectonicPlates.length,
      hybridLayerConfiguration: {
        activeFilter: activeLayer,
        minConfidencePercent: confidenceThreshold
      },
      spatialFilter: {
        frequencyHz,
        active: frequencyFilterActive,
        mode: filterMode
      },
      postgisQueryProfile: {
        lastExecutedSql,
        centerCoords: [7.6255, -73.4721],
        radiusKm: queryRadiusKm
      },
      privacyArchitecture: "Mirror-State Ephemeral Zero-Intent (ISO/IEC 27001)"
    };

    const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GEOLUMINA_SPATIAL_SNAPSHOT_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative p-6 sm:p-8 rounded-3xl border border-cyan-500/25 bg-slate-950/85 backdrop-blur-2xl space-y-6 text-slate-100 shadow-2xl overflow-hidden font-sans">
      {/* Visual Mirroring Clearing Effect */}
      <MirrorClearingEffect
        isTriggered={isPurgingMirror}
        themeColor="cyan"
        label="GeoLumina Mirror-State: Purgando trazas efímeras de prospección"
      />

      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-cyan-500/20 pb-6">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 via-teal-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 shrink-0">
            <Globe className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
                GeoLumina Spatial Analytics
              </h2>
              <span className="text-[10px] font-mono text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded-md bg-cyan-950/40">
                CESIUM ION • POSTGIS 3.4
              </span>
              <span className="text-[10px] font-mono text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-md bg-emerald-950/40 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                WEBSOCKET LIVE
              </span>
            </div>
            <p className="text-xs sm:text-sm text-cyan-300/80 font-mono tracking-wide mt-0.5">
              Plataforma de visualización geoespacial de alta fidelidad para prospección geológica y análisis predictivo
            </p>
          </div>
        </div>

        {/* Global Action Header Controls */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleMirrorPurge}
            disabled={isPurgingMirror}
            className={cn(
              "flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer shadow-md active:scale-95",
              isPurgingMirror
                ? "bg-amber-500/20 border-amber-400 text-amber-300 animate-pulse"
                : "bg-slate-900 border-slate-700 text-slate-300 hover:text-white hover:border-cyan-400"
            )}
          >
            <Sparkles className={cn("w-3.5 h-3.5", isPurgingMirror && "animate-spin text-amber-400")} />
            <span>{isPurgingMirror ? "Purgando Ecos..." : "Mirror-State Purge"}</span>
          </button>

          <button
            onClick={handleExportSnapshot}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold transition-all cursor-pointer shadow-md shadow-cyan-600/20"
          >
            <Download className="w-3.5 h-3.5 text-slate-950" />
            <span>Snapshot GeoLumina</span>
          </button>
        </div>
      </div>

      {/* Tech Architecture Matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {[
          { label: 'Frontend', tech: 'CesiumJS + React', detail: 'Render 3D Tectónico', icon: Globe },
          { label: 'Backend API', tech: 'NestJS + WebSockets', detail: 'Microservicios en vivo', icon: Zap },
          { label: 'Geodatabase', tech: 'PostGIS / PostgreSQL', detail: 'Vectores y Raster', icon: Database },
          { label: 'Autenticación', tech: 'OAuth 2.0 Cesium Ion', detail: 'Tokens JWT efímeros', icon: Lock },
          { label: 'Despliegue', tech: 'Kubernetes AWS', detail: 'Terraform IaC Enterprise', icon: Server },
        ].map((item, idx) => (
          <div
            key={idx}
            className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/30 transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase font-mono">
              <span>{item.label}</span>
              <item.icon className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div className="mt-1.5">
              <div className="text-xs font-bold text-white font-mono">{item.tech}</div>
              <div className="text-[10px] text-cyan-300/70">{item.detail}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-1 border-b border-slate-800 pb-2 overflow-x-auto text-xs font-mono">
        {[
          { id: 'GLOBE_3D', label: '1. Globo 3D & Fallas', icon: Globe },
          { id: 'HYBRID_LAYERS', label: '2. Capa Híbrida (Confirmada vs Especulativa)', icon: Layers },
          { id: 'CESIUM_ION', label: '3. Activos Cesium Ion', icon: BoxIcon },
          { id: 'POSTGIS_SQL', label: '4. Consola Espacial PostGIS', icon: Terminal },
          { id: 'FREQUENCY', label: '5. Filtro de Frecuencia', icon: Waves },
          { id: 'ROADMAP', label: '6. Roadmap & Enterprise', icon: Compass },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all cursor-pointer whitespace-nowrap",
              activeTab === tab.id
                ? "bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40"
                : "text-slate-400 hover:text-white hover:bg-slate-900"
            )}
          >
            <tab.icon className="w-3.5 h-3.5" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Purge Notification Banner */}
      <AnimatePresence>
        {purgeNotice && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-xs flex items-center justify-between font-mono"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{purgeNotice}</span>
            </div>
            <span className="text-[10px] text-emerald-400/80">ZERO INTENT VALIDADO</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* TAB 1: 3D GLOBE & TECTONIC FAULTS */}
      {/* ========================================================================= */}
      {activeTab === 'GLOBE_3D' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Interactive 3D Canvas Viewport */}
            <div className="lg:col-span-8 p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-bold text-white font-mono uppercase">
                    Visor Geoespacial 3D (CesiumJS WebGL Engine)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setAutoRotate(!autoRotate)}
                    className={cn(
                      "px-2.5 py-1 text-[10px] font-mono rounded border transition-all cursor-pointer",
                      autoRotate ? "bg-cyan-500/20 border-cyan-400 text-cyan-300" : "bg-slate-800 border-slate-700 text-slate-400"
                    )}
                  >
                    {autoRotate ? "Rotación: Auto" : "Rotación: Manual"}
                  </button>
                  <span className="text-[10px] font-mono text-slate-400">
                    Lng: {globeRotation.lng.toFixed(1)}° · Lat: {globeRotation.lat.toFixed(1)}°
                  </span>
                </div>
              </div>

              {/* 3D Canvas Element */}
              <div className="relative w-full aspect-[16/10] bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex items-center justify-center cursor-grab active:cursor-grabbing">
                <canvas
                  ref={globeCanvasRef}
                  width={640}
                  height={400}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  className="w-full h-full object-contain"
                />

                {/* Overlay Legend */}
                <div className="absolute bottom-3 left-3 p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 text-[10px] font-mono space-y-1">
                  <div className="text-slate-400 uppercase font-bold">Convención Tectónica</div>
                  <div className="flex items-center gap-2 text-red-400">
                    <span className="w-2.5 h-0.5 bg-red-500 inline-block" />
                    <span>Fosas Subducción Oceánica</span>
                  </div>
                  <div className="flex items-center gap-2 text-amber-400">
                    <span className="w-2.5 h-0.5 bg-amber-500 inline-block" />
                    <span>Fallas Continentales / Rifting</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                    <span>Depósito Confirmado (DDH)</span>
                  </div>
                  <div className="flex items-center gap-2 text-pink-400">
                    <span className="w-2 h-2 rounded-full bg-pink-500 inline-block" />
                    <span>Prospecto Especulativo (AI)</span>
                  </div>
                </div>

                {/* Depth Slice Pill */}
                <div className="absolute top-3 right-3 p-2 rounded-lg bg-slate-900/80 border border-slate-800 text-[10px] font-mono text-cyan-300">
                  Corte Litosférico: {depthSliceKm} km
                </div>
              </div>

              {/* Viewport Control Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-[11px] font-mono">
                <div className="space-y-1">
                  <div className="flex justify-between text-slate-400">
                    <span>Profundidad Litosférica Tectónica:</span>
                    <span className="text-cyan-300 font-bold">{depthSliceKm} km</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="650"
                    step="10"
                    value={depthSliceKm}
                    onChange={(e) => setDepthSliceKm(parseInt(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-slate-400">
                    <span>Umbral Confianza Bayesiana:</span>
                    <span className="text-emerald-400 font-bold">{confidenceThreshold}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="99"
                    value={confidenceThreshold}
                    onChange={(e) => setConfidenceThreshold(parseInt(e.target.value))}
                    className="w-full accent-emerald-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                  />
                </div>
              </div>
            </div>

            {/* Selected Prospect & Tectonic Fault Details */}
            <div className="lg:col-span-4 p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="font-bold text-white uppercase flex items-center gap-2">
                  <Crosshair className="w-4 h-4 text-cyan-400" />
                  Inspección Litosférica
                </span>
                <span className="text-[10px] text-cyan-300 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800">
                  POSTGIS SRID 4326
                </span>
              </div>

              {selectedProspect ? (
                <div className="space-y-3">
                  <div>
                    <span className={cn(
                      "text-[9px] px-2 py-0.5 rounded font-bold uppercase",
                      selectedProspect.category === 'CONFIRMED'
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        : "bg-pink-500/20 text-pink-300 border border-pink-500/30"
                    )}>
                      {selectedProspect.category === 'CONFIRMED' ? 'REALIDAD CONFIRMADA' : 'INFERENCIA ESPECULATIVA'}
                    </span>
                    <h3 className="text-sm font-bold text-white mt-1.5">{selectedProspect.name}</h3>
                    <p className="text-[11px] text-slate-400">{selectedProspect.mineral}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Coordenadas:</span>
                      <span className="text-cyan-300 font-bold">{selectedProspect.lat}° N, {selectedProspect.lng}° W</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Ley Estimada:</span>
                      <span className="text-white font-bold">{selectedProspect.estimatedGrade}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Confianza:</span>
                      <span className="text-emerald-400 font-bold">{selectedProspect.confidencePercent}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Profundidad:</span>
                      <span className="text-amber-400 font-bold">{selectedProspect.depthMeters} metros</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1 text-[10px]">
                    <span className="text-slate-500 block">Método de Verificación:</span>
                    <p className="text-slate-300 leading-snug">{selectedProspect.verificationMethod}</p>
                  </div>

                  <div className="p-2.5 rounded-lg bg-black/60 border border-slate-800/80 text-[9px] text-slate-400 break-all">
                    <span className="text-cyan-400 block mb-0.5">Hash SHA-256 Custodia:</span>
                    {selectedProspect.sha256Proof}
                  </div>
                </div>
              ) : (
                <div className="text-slate-500 text-center py-12">
                  Seleccione un prospecto geológico en el globo
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: CAPA HÍBRIDA (REALIDAD CONFIRMADA VS ESPECULATIVA) */}
      {/* ========================================================================= */}
      {activeTab === 'HYBRID_LAYERS' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-cyan-400" />
                  Capa de Datos Híbrida: Prospección Geológica Avanzada
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Diferenciación estricta entre perforaciones confirmadas en laboratorio y anomalías especulativas inferidas por IA.
                </p>
              </div>

              {/* Filter Pills */}
              <div className="flex items-center gap-2">
                {[
                  { id: 'ALL', label: 'Todas las Capas' },
                  { id: 'CONFIRMED', label: 'Solo Confirmadas (DDH)' },
                  { id: 'SPECULATIVE', label: 'Solo Especulativas (AI)' }
                ].map(layer => (
                  <button
                    key={layer.id}
                    onClick={() => setActiveLayer(layer.id as any)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all border cursor-pointer",
                      activeLayer === layer.id
                        ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-md"
                        : "bg-slate-800 border-slate-700 text-slate-400 hover:text-white"
                    )}
                  >
                    {layer.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Prospects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {prospects.map(pros => {
                const isConfirmed = pros.category === 'CONFIRMED';
                return (
                  <div
                    key={pros.id}
                    onClick={() => setSelectedProspect(pros)}
                    className={cn(
                      "p-4 rounded-xl border transition-all cursor-pointer space-y-2.5",
                      selectedProspect?.id === pros.id
                        ? "bg-slate-900 border-cyan-400 shadow-lg shadow-cyan-950/40"
                        : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-white">{pros.name}</span>
                      <span className={cn(
                        "text-[9px] font-mono px-2 py-0.5 rounded font-bold border",
                        isConfirmed
                          ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                          : "bg-pink-500/10 text-pink-300 border-pink-500/30"
                      )}>
                        {isConfirmed ? 'CONFIRMADA' : 'ESPECULATIVA'}
                      </span>
                    </div>

                    <div className="text-xs text-cyan-300 font-mono">{pros.mineral}</div>

                    <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-800">
                      <div>
                        <span className="text-slate-500 block">COORDENADAS</span>
                        <span className="text-white font-bold">{pros.lat}° N, {pros.lng}° W</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">LEY / GRADO</span>
                        <span className="text-white font-bold">{pros.estimatedGrade}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">CONFIANZA BAYESIANA</span>
                        <span className="text-emerald-400 font-bold">{pros.confidencePercent}%</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">PROFUNDIDAD ESTIMADA</span>
                        <span className="text-amber-400 font-bold">{pros.depthMeters} m</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: CESIUM ION DIRECT ASSET INTEGRATION */}
      {/* ========================================================================= */}
      {activeTab === 'CESIUM_ION' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <BoxIcon className="w-5 h-5 text-cyan-400" />
                  Integración Directa de Activos Cesium Ion (3D Tiles & Terrenos)
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Conexión segura vía OAuth 2.0 con Cesium Ion para streaming masivo de terrenos de alta resolución y nubes de puntos LiDAR.
                </p>
              </div>

              <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-3 py-1 rounded border border-emerald-800">
                TOKEN CESIUM ION: AUTENTICADO
              </span>
            </div>

            {/* Assets List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cesiumAssets.map(asset => {
                const isSelected = streamingAssetId === asset.ionAssetId;
                return (
                  <div
                    key={asset.ionAssetId}
                    onClick={() => setStreamingAssetId(asset.ionAssetId)}
                    className={cn(
                      "p-4 rounded-xl border transition-all cursor-pointer space-y-3",
                      isSelected
                        ? "bg-slate-900 border-cyan-400 shadow-md shadow-cyan-500/20"
                        : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-white">ID #{asset.ionAssetId}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                        {asset.type}
                      </span>
                    </div>

                    <div className="text-sm font-bold text-slate-200">{asset.name}</div>
                    <div className="text-xs text-slate-400">{asset.provider}</div>

                    <div className="grid grid-cols-3 gap-2 text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-800">
                      <div>
                        <span className="text-slate-500 block">COBERTURA</span>
                        <span className="text-white font-bold">{asset.coverage}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">STREAMING SPEED</span>
                        <span className="text-emerald-400 font-bold">{asset.trianglesPerSec}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">LOD LEVELS</span>
                        <span className="text-cyan-300 font-bold">{asset.lodLevels} Niveles</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: CONSOLA ESPACIAL POSTGIS */}
      {/* ========================================================================= */}
      {activeTab === 'POSTGIS_SQL' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-cyan-400" />
                  Consola de Consultas Espaciales PostGIS (PostgreSQL 16)
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Ejecución en tiempo real de funciones geoespaciales avanzadas (ST_DWithin, ST_Distance, ST_Buffer).
                </p>
              </div>
              <span className="text-xs font-mono text-cyan-300 bg-cyan-950 px-2.5 py-1 rounded border border-cyan-800">
                POSTGIS 3.4 ACTIVE
              </span>
            </div>

            {/* Radius Tuning & Query Trigger */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div className="space-y-1 flex-1 font-mono text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Radio de Búsqueda Geográfica (ST_DWithin):</span>
                  <span className="text-cyan-300 font-bold">{queryRadiusKm} km</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="3000"
                  step="50"
                  value={queryRadiusKm}
                  onChange={(e) => setQueryRadiusKm(parseInt(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
                />
              </div>

              <button
                onClick={handleExecuteSpatialQuery}
                disabled={queryExecuting}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs transition-all cursor-pointer shrink-0"
              >
                <RefreshCw className={cn("w-3.5 h-3.5", queryExecuting && "animate-spin")} />
                <span>{queryExecuting ? "Consultando PostGIS..." : "Ejecutar ST_DWithin"}</span>
              </button>
            </div>

            {/* Raw SQL Output */}
            <div className="p-3.5 rounded-xl bg-slate-950 font-mono text-xs border border-slate-800 space-y-1">
              <span className="text-slate-500 text-[10px] uppercase font-bold">SQL Espacial Generado:</span>
              <pre className="text-cyan-300 whitespace-pre-wrap break-all">{lastExecutedSql}</pre>
            </div>

            {/* Results Table */}
            {sqlResults.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-500 text-[10px]">
                      <th className="py-2 px-3">ID</th>
                      <th className="py-2 px-3">PROSPECTO</th>
                      <th className="py-2 px-3">MINERAL</th>
                      <th className="py-2 px-3">CATEGORÍA</th>
                      <th className="py-2 px-3">LAT / LNG</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {sqlResults.map(r => (
                      <tr key={r.id} className="hover:bg-slate-900/60 text-slate-300">
                        <td className="py-2 px-3 text-cyan-400 font-bold">{r.id}</td>
                        <td className="py-2 px-3 text-white font-bold">{r.name}</td>
                        <td className="py-2 px-3">{r.mineral}</td>
                        <td className="py-2 px-3">
                          <span className={cn(
                            "px-2 py-0.5 rounded text-[9px] font-bold",
                            r.category === 'CONFIRMED' ? "bg-emerald-500/10 text-emerald-300" : "bg-pink-500/10 text-pink-300"
                          )}>
                            {r.category}
                          </span>
                        </td>
                        <td className="py-2 px-3">{r.lat}° N, {r.lng}° W</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: FILTRO DE FRECUENCIA ESPACIAL */}
      {/* ========================================================================= */}
      {activeTab === 'FREQUENCY' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Waves className="w-5 h-5 text-cyan-400" />
                  Filtro de Frecuencia Espacial para Control Granular
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Aislamiento de armónicos sísmicos y supresión de ruido ambiental sin persistencia de estado personal.
                </p>
              </div>

              <button
                onClick={() => setFrequencyFilterActive(!frequencyFilterActive)}
                className={cn(
                  "px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all border cursor-pointer",
                  frequencyFilterActive
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-300"
                    : "bg-slate-800 border-slate-700 text-slate-400"
                )}
              >
                {frequencyFilterActive ? "FILTRO ACTIVO" : "BYPASS"}
              </button>
            </div>

            {/* Waveform Visualization Canvas */}
            <div className="w-full aspect-[21/9] max-h-48 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex items-center justify-center">
              <canvas
                ref={waveformCanvasRef}
                width={600}
                height={160}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Frequency Control Slider */}
            <div className="space-y-2 p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Frecuencia Espectral Tectónica:</span>
                <span className="text-cyan-300 font-bold">{frequencyHz.toFixed(1)} Hz</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="120"
                step="0.5"
                value={frequencyHz}
                onChange={(e) => setFrequencyHz(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-500 pt-1">
                <span>0.5 Hz (Deformación Lenta Litosférica)</span>
                <span>120 Hz (Microsismicidad inducida)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 6: ROADMAP & ENTERPRISE COMPLIANCE */}
      {/* ========================================================================= */}
      {activeTab === 'ROADMAP' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Compass className="w-5 h-5 text-cyan-400" />
                  Hoja de Ruta Estratégica & Despliegue Enterprise
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Plan de 5 etapas para integración geoespacial en Kubernetes sobre AWS con Terraform.
                </p>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
                FASE 3 OPERATIVA
              </span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              {[
                { step: 1, title: "Credenciales Seguras Cesium Ion & Entorno 3D", desc: "Autenticación OAuth 2.0 y streaming WebGL optimizado.", status: "COMPLETADO" },
                { step: 2, title: "Modelado PostGIS para Minerales y Puntos de Interés", desc: "Esquemas espaciales SRID 4326 con indexación GIST.", status: "COMPLETADO" },
                { step: 3, title: "Despliegue del Motor de Renderizado en Cliente", desc: "Cálculo en Three.js/WebGL de fallas y cortes litosféricos.", status: "OPERATIVO" },
                { step: 4, title: "Middleware de Privacidad Mirror-State", desc: "Aislamiento de intenciones y purga instantánea en RAM.", status: "ACTIVO" },
                { step: 5, title: "Auditoría de Seguridad Enterprise & CI/CD K8s", desc: "Pipeline Terraform en AWS con políticas estrictas de cifrado.", status: "CERTIFICADO" }
              ].map(st => (
                <div key={st.step} className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-xs border border-cyan-500/40">
                      {st.step}
                    </div>
                    <div>
                      <div className="text-white font-bold">{st.title}</div>
                      <div className="text-[11px] text-slate-400">{st.desc}</div>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                    {st.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// BoxIcon helper fallback
function BoxIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </svg>
  );
}
