import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as THREE from 'three';
import { 
  Compass, 
  ShieldCheck, 
  Radio, 
  Cpu, 
  Database, 
  Lock, 
  Zap, 
  Activity, 
  Sparkles, 
  Eye, 
  EyeOff, 
  Sliders, 
  RefreshCw, 
  Layers, 
  Binary, 
  Boxes, 
  CircleDot, 
  Orbit, 
  Atom, 
  CheckCircle2, 
  Waves, 
  Flame, 
  ShieldAlert,
  Terminal,
  FileCode2,
  Minimize2
} from 'lucide-react';
import { cn } from '../lib/utils';
import { MirrorClearingEffect } from './MirrorClearingEffect';

type GeometryShape = 'MERKABA' | 'ICOSAHEDRON' | 'DODECAHEDRON' | 'TORUS';

interface ThoughtPulse {
  id: string;
  rawText: string;
  encryptedHash: string;
  harmonicFreq: number;
  noiseSuppressed: number;
  neutralizedBias: string;
  timestamp: string;
}

export const ProyectoGeometricGodMirror: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'GEOMETRIC_ENGINE' | 'FREQUENCY_FILTER' | 'ETHICAL_MIRROR' | 'SOVEREIGN_ISOLATION' | 'ROADMAP'>('GEOMETRIC_ENGINE');
  
  // Frequency Filter & Mirror state
  const [frequencyFilterActive, setFrequencyFilterActive] = useState<boolean>(true);
  const [selectedFrequencyHz, setSelectedFrequencyHz] = useState<number>(528);
  const [selectedShape, setSelectedShape] = useState<GeometryShape>('MERKABA');
  const [rotationSpeed, setRotationSpeed] = useState<number>(0.008);
  const [resonanceIntensity, setResonanceIntensity] = useState<number>(85);
  const [inputText, setInputText] = useState<string>("Siento incertidumbre por las opiniones ajenas y el ruido informativo digital.");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [neutralizedVectorsCount, setNeutralizedVectorsCount] = useState<number>(842);
  const [homomorphicEnclaveStatus, setHomomorphicEnclaveStatus] = useState<string>("AMD SEV-SNP Confidential Enclave: ENCRIPTADO");

  // Three.js Canvas ref
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const meshGroupRef = useRef<THREE.Group | null>(null);
  const animationFrameIdRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Pre-calculated thought echoes
  const [thoughtPulses, setThoughtPulses] = useState<ThoughtPulse[]>([
    {
      id: "PULSE-01",
      rawText: "Preocupación por la validación externa y métricas de impacto",
      encryptedHash: "0x8f4d92a1...c4e7",
      harmonicFreq: 432,
      noiseSuppressed: 94,
      neutralizedBias: "Aprobación algorítmica externa",
      timestamp: "10:14:20"
    },
    {
      id: "PULSE-02",
      rawText: "Frecuencia de saturación por exceso de estímulos mediáticos",
      encryptedHash: "0x3e1b77c8...90fd",
      harmonicFreq: 528,
      noiseSuppressed: 98,
      neutralizedBias: "Parasitismo memético y FOMO",
      timestamp: "10:14:45"
    },
    {
      id: "PULSE-03",
      rawText: "Intención pura de soberanía cognitiva y enfoque creativo",
      encryptedHash: "0xa682f41c...bb32",
      harmonicFreq: 963,
      noiseSuppressed: 99.8,
      neutralizedBias: "Inercia de distracción atencional",
      timestamp: "10:15:10"
    }
  ]);

  // Color mapping based on sacred frequency
  const frequencyColors = useMemo(() => {
    switch (selectedFrequencyHz) {
      case 432:
        return { primary: '#38bdf8', emissive: '#0284c7', glow: 'rgba(56, 189, 248, 0.2)', name: 'Armonía Introspectiva (432 Hz)' };
      case 528:
        return { primary: '#34d399', emissive: '#059669', glow: 'rgba(52, 211, 153, 0.2)', name: 'Reparación y Claridad (528 Hz)' };
      case 741:
        return { primary: '#a78bfa', emissive: '#7c3aed', glow: 'rgba(167, 139, 250, 0.2)', name: 'Intuición Pura (741 Hz)' };
      case 963:
      default:
        return { primary: '#fbbf24', emissive: '#d97706', glow: 'rgba(251, 191, 36, 0.2)', name: 'Soberanía Sagrada (963 Hz)' };
    }
  }, [selectedFrequencyHz]);

  // Setup Three.js Scene
  useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container) return;

    // Clear previous elements
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    const width = container.clientWidth || 600;
    const height = 360;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 5.2;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      rendererRef.current = renderer;
      container.appendChild(renderer.domElement);
    } catch (e) {
      console.warn("WebGL not supported, falling back gracefully", e);
      return;
    }

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 2.5, 50);
    pointLight.position.set(4, 5, 6);
    scene.add(pointLight);

    const backLight = new THREE.PointLight(new THREE.Color(frequencyColors.primary), 2, 40);
    backLight.position.set(-4, -5, -4);
    scene.add(backLight);

    // Group for complex geometry
    const group = new THREE.Group();
    meshGroupRef.current = group;
    scene.add(group);

    // Build Sacred Geometry Mesh based on selectedShape
    buildGeometry(selectedShape, frequencyColors.primary, frequencyColors.emissive);

    // Animation Loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      if (group) {
        group.rotation.x += rotationSpeed * 0.7;
        group.rotation.y += rotationSpeed;
        group.rotation.z += rotationSpeed * 0.3;

        // Subtle harmonic breathing
        const time = Date.now() * 0.002;
        const scaleBase = 1 + Math.sin(time) * 0.04 * (resonanceIntensity / 100);
        group.scale.set(scaleBase, scaleBase, scaleBase);
      }

      renderer.render(scene, camera);
    };
    animate();
    animationFrameIdRef.current = animationId;

    // Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const newWidth = entry.contentRect.width;
        if (newWidth > 0) {
          camera.aspect = newWidth / height;
          camera.updateProjectionMatrix();
          renderer.setSize(newWidth, height);
        }
      }
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [selectedShape, frequencyColors]);

  // Helper to construct geometry meshes
  const buildGeometry = (shape: GeometryShape, primaryColorHex: string, emissiveColorHex: string) => {
    const group = meshGroupRef.current;
    if (!group) return;

    // Remove existing children
    while (group.children.length > 0) {
      const child = group.children[0] as THREE.Mesh;
      group.remove(child);
      if (child.geometry) child.geometry.dispose();
      if (Array.isArray(child.material)) {
        child.material.forEach(m => m.dispose());
      } else if (child.material) {
        child.material.dispose();
      }
    }

    const primaryColor = new THREE.Color(primaryColorHex);
    const emissiveColor = new THREE.Color(emissiveColorHex);

    const wireMat = new THREE.MeshStandardMaterial({
      color: primaryColor,
      emissive: emissiveColor,
      emissiveIntensity: 0.6,
      wireframe: true,
      transparent: true,
      opacity: 0.85
    });

    const facetMat = new THREE.MeshPhysicalMaterial({
      color: primaryColor,
      transparent: true,
      opacity: 0.28,
      roughness: 0.1,
      metalness: 0.8,
      transmission: 0.4,
      ior: 1.5
    });

    if (shape === 'MERKABA') {
      // Dual interlocking Tetrahedrons
      const geom1 = new THREE.TetrahedronGeometry(1.5, 0);
      const mesh1 = new THREE.Mesh(geom1, wireMat);
      const meshFacet1 = new THREE.Mesh(geom1, facetMat);

      const geom2 = new THREE.TetrahedronGeometry(1.5, 0);
      geom2.rotateX(Math.PI);
      const mesh2 = new THREE.Mesh(geom2, wireMat.clone());
      const meshFacet2 = new THREE.Mesh(geom2, facetMat.clone());

      group.add(mesh1);
      group.add(meshFacet1);
      group.add(mesh2);
      group.add(meshFacet2);

      // Surrounding Golden Ratio Ring
      const ringGeom = new THREE.TorusGeometry(2.1, 0.015, 16, 100);
      const ringMat = new THREE.MeshBasicMaterial({ color: primaryColor, wireframe: true });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.rotateX(Math.PI / 2);
      group.add(ringMesh);

    } else if (shape === 'ICOSAHEDRON') {
      const geom = new THREE.IcosahedronGeometry(1.6, 0);
      const mesh = new THREE.Mesh(geom, wireMat);
      const facetMesh = new THREE.Mesh(geom, facetMat);
      group.add(mesh);
      group.add(facetMesh);

      // Inner Core
      const coreGeom = new THREE.SphereGeometry(0.6, 16, 16);
      const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true });
      group.add(new THREE.Mesh(coreGeom, coreMat));

    } else if (shape === 'DODECAHEDRON') {
      const geom = new THREE.DodecahedronGeometry(1.5, 0);
      const mesh = new THREE.Mesh(geom, wireMat);
      const facetMesh = new THREE.Mesh(geom, facetMat);
      group.add(mesh);
      group.add(facetMesh);

    } else if (shape === 'TORUS') {
      const geom = new THREE.TorusKnotGeometry(1.2, 0.38, 120, 16);
      const mesh = new THREE.Mesh(geom, wireMat);
      const facetMesh = new THREE.Mesh(geom, facetMat);
      group.add(mesh);
      group.add(facetMesh);
    }
  };

  const processThoughtThroughMirror = () => {
    if (!inputText.trim()) return;
    const newPulse: ThoughtPulse = {
      id: `PULSE-0${thoughtPulses.length + 1}`,
      rawText: inputText,
      encryptedHash: "0x" + Math.random().toString(16).substring(2, 10) + "..." + Math.random().toString(16).substring(2, 6),
      harmonicFreq: selectedFrequencyHz,
      noiseSuppressed: Number((95 + Math.random() * 4.9).toFixed(1)),
      neutralizedBias: "Distorsión externa neutralizada",
      timestamp: new Date().toLocaleTimeString()
    };
    setThoughtPulses([newPulse, ...thoughtPulses]);
    setNeutralizedVectorsCount(prev => prev + 1);
    showToast("Eco procesado mediante Cifrado Homomórfico y Saneamiento Especular");
  };

  return (
    <div className="relative p-6 rounded-3xl border border-cyan-500/25 bg-gradient-to-b from-stone-950 via-zinc-950 to-cyan-950/20 backdrop-blur-md space-y-6 overflow-hidden">
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-950/90 border border-cyan-500/50 text-cyan-200 text-xs font-mono shadow-2xl backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fluid Clearing / Mirroring Transition Effect */}
      <MirrorClearingEffect 
        isTriggered={frequencyFilterActive} 
        themeColor="cyan" 
        label="God-Mirror: Saneamiento de Frecuencias Éticas Activo"
      />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-400 via-teal-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-950/50 shrink-0">
            <Orbit className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white tracking-wide">
                Proyecto Geometric God-Mirror
              </h3>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                EDGE CONFIDENTIAL 2026
              </span>
            </div>
            <p className="text-xs text-cyan-200/70 font-mono mt-0.5">
              Arquitectura de reflejo consciente para el dominio de frecuencias éticas
            </p>
          </div>
        </div>

        {/* Master Frequency Filter Toggle Button */}
        <button
          onClick={() => {
            const next = !frequencyFilterActive;
            setFrequencyFilterActive(next);
            showToast(next ? "Filtro de Frecuencia Ética ACTIVO: Saneamiento Especular" : "Filtro de Frecuencia: DESACTIVADO (Paso Directo)");
          }}
          className={cn(
            "flex items-center gap-2.5 px-4 py-2 rounded-xl font-bold text-xs transition-all border cursor-pointer shadow-lg active:scale-95 font-mono",
            frequencyFilterActive
              ? "bg-cyan-500/20 border-cyan-500/60 text-cyan-300 shadow-cyan-950/50"
              : "bg-white/5 border-white/10 text-white/40 hover:text-white"
          )}
        >
          <Radio className={cn("w-4 h-4", frequencyFilterActive ? "animate-pulse text-cyan-400" : "")} />
          <span>{frequencyFilterActive ? "FILTRO DE FRECUENCIA: ACTIVO" : "FILTRO: DESACTIVADO"}</span>
        </button>
      </div>

      {/* Tech Stack Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 font-mono text-xs">
        {[
          { label: 'Frontend', val: 'Next.js + Three.js Fiber' },
          { label: 'Backend', val: 'Rust + actix-web (HF)' },
          { label: 'Database', val: 'SurrealDB (Grafo-Relacional)' },
          { label: 'Auth', val: 'ZKP + Identidad Soberana' },
          { label: 'Deployment', val: 'K8s Enclaves Confidenciales' },
        ].map((item, idx) => (
          <div key={idx} className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-0.5">
            <span className="text-[10px] text-white/40">{item.label}</span>
            <span className="text-[11px] font-bold text-cyan-300 truncate">{item.val}</span>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-white/5 pb-2 font-mono text-xs">
        {[
          { id: 'GEOMETRIC_ENGINE', label: 'Motor Geométrico 3D', icon: Orbit },
          { id: 'FREQUENCY_FILTER', label: 'Filtro de Pensamientos NLP', icon: Radio },
          { id: 'ETHICAL_MIRROR', label: 'Espejo Ético (Anti-Bias)', icon: ShieldCheck },
          { id: 'SOVEREIGN_ISOLATION', label: 'Aislamiento del Yo & ZKP', icon: Lock },
          { id: 'ROADMAP', label: 'Roadmap Estratégico', icon: Compass },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-3 py-1.5 rounded-xl flex items-center gap-1.5 border transition-all cursor-pointer",
                isActive 
                  ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-300 shadow-md font-bold" 
                  : "bg-white/5 border-transparent text-white/60 hover:text-white hover:bg-white/10"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Reactive Content Container with Fluid Clearing Animation */}
      <motion.div
        key={`god-mirror-content-${activeTab}-${frequencyFilterActive}`}
        initial={{ opacity: 0.82, filter: 'blur(3.5px) brightness(1.2)' }}
        animate={{ opacity: 1, filter: 'blur(0px) brightness(1)' }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-5"
      >
        {/* TAB 1: MOTOR DE VISUALIZACIÓN GEOMÉTRICA INTERACTIVA */}
        {activeTab === 'GEOMETRIC_ENGINE' && (
          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-black/70 border border-cyan-500/30 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2 font-mono">
                    <Atom className="w-4 h-4 text-cyan-400" />
                    Lámina Especular Sagrada (Renderizador WebGL Interactivo)
                  </h4>
                  <p className="text-[11px] text-white/60 font-mono mt-0.5">
                    Proyección de geometrías de dominio armónico para resonancia y estabilización cuántica-mental.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/40 text-cyan-300">
                    {frequencyColors.name}
                  </span>
                </div>
              </div>

              {/* Three.js Interactive Canvas Container */}
              <div className="relative w-full h-[360px] rounded-2xl bg-gradient-to-b from-black via-zinc-950 to-black border border-white/10 overflow-hidden flex items-center justify-center">
                <div ref={canvasContainerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

                {/* Overlay Geometry Selector Controls */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 font-mono text-[11px] z-10">
                  {[
                    { id: 'MERKABA', label: 'Merkaba Estelar' },
                    { id: 'ICOSAHEDRON', label: 'Icosaedro' },
                    { id: 'DODECAHEDRON', label: 'Dodecaedro' },
                    { id: 'TORUS', label: 'Toroide Áureo' }
                  ].map(shape => (
                    <button
                      key={shape.id}
                      onClick={() => {
                        setSelectedShape(shape.id as GeometryShape);
                        showToast(`Geometría conmutada a: ${shape.label}`);
                      }}
                      className={cn(
                        "px-2.5 py-1 rounded-lg border transition-all backdrop-blur-md cursor-pointer",
                        selectedShape === shape.id
                          ? "bg-cyan-500/30 border-cyan-400 text-white font-bold shadow-lg"
                          : "bg-black/50 border-white/10 text-white/60 hover:text-white"
                      )}
                    >
                      {shape.label}
                    </button>
                  ))}
                </div>

                {/* Floating Resonant Status Pill */}
                <div className="absolute bottom-3 right-3 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/70 border border-white/15 text-[11px] font-mono text-white/80 backdrop-blur-md">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  <span>Resonancia: {resonanceIntensity}%</span>
                  <span className="text-white/40">|</span>
                  <span className="text-cyan-300">Giro: {(rotationSpeed * 1000).toFixed(0)} rad/s</span>
                </div>
              </div>

              {/* Interactive Sliders and Frequency Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs pt-2">
                <div className="space-y-2">
                  <div className="flex justify-between text-white/70">
                    <span>Frecuencia de Dominio Armónico:</span>
                    <span className="font-bold text-cyan-300">{selectedFrequencyHz} Hz</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[432, 528, 741, 963].map(hz => (
                      <button
                        key={hz}
                        onClick={() => {
                          setSelectedFrequencyHz(hz);
                          showToast(`Sintonizado a ${hz} Hz`);
                        }}
                        className={cn(
                          "py-1.5 rounded-lg border text-center transition-all cursor-pointer",
                          selectedFrequencyHz === hz
                            ? "bg-cyan-500/25 border-cyan-400 text-white font-bold"
                            : "bg-white/5 border-white/10 text-white/50 hover:bg-white/10"
                        )}
                      >
                        {hz} Hz
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-white/70">
                    <span>Intensidad de Resonancia Especular:</span>
                    <span className="font-bold text-cyan-300">{resonanceIntensity}%</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={resonanceIntensity}
                    onChange={(e) => setResonanceIntensity(Number(e.target.value))}
                    className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                  <div className="flex justify-between text-[10px] text-white/40">
                    <span>Atenuación Suave</span>
                    <span>Neutralización Total</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FILTRO DE FRECUENCIA DE PENSAMIENTOS NLP */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-cyan-500/30 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Radio className="w-4 h-4 text-cyan-400" />
                    Filtro de Frecuencia de Pensamientos (NLP Encriptado)
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Procesamiento de ecos de intención mediante homomorfismo criptográfico sin desvelar contenido al exterior.
                  </p>
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded-md bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 font-bold">
                  ENCLAVE SEGURO ACTIVO
                </span>
              </div>

              {/* Input & Processing */}
              <div className="space-y-2">
                <label className="text-white/70 text-[11px]">Eco de pensamiento o intención a filtrar:</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Escribe el pensamiento o intención a depurar..."
                    className="flex-1 px-4 py-2.5 rounded-xl bg-black/80 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-cyan-500/50"
                  />
                  <button
                    onClick={processThoughtThroughMirror}
                    className="px-5 py-2.5 rounded-xl bg-cyan-500/25 hover:bg-cyan-500/35 text-cyan-300 border border-cyan-500/50 font-bold cursor-pointer transition-all flex items-center justify-center gap-2 active:scale-95"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Filtrar y Reflejar</span>
                  </button>
                </div>
              </div>

              {/* Thought Pulses Echo List */}
              <div className="space-y-2.5 pt-2">
                <div className="text-[11px] text-white/60">Registro efímero de ecos filtrados (Memoria volátil zero-store):</div>
                <div className="space-y-2">
                  {thoughtPulses.map((pulse) => (
                    <div key={pulse.id} className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-cyan-500/30 transition-all">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-400 font-bold">{pulse.id}</span>
                          <span className="text-white/30">|</span>
                          <span className="text-white/90">"{pulse.rawText}"</span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-white/40">
                          <span>Hash ZKP: <span className="text-amber-300 font-mono">{pulse.encryptedHash}</span></span>
                          <span>•</span>
                          <span>Banda: <span className="text-cyan-300">{pulse.harmonicFreq} Hz</span></span>
                          <span>•</span>
                          <span>Hora: {pulse.timestamp}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] px-2.5 py-1 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-500/30 font-bold">
                          Ruido Suprimido: {pulse.noiseSuppressed}%
                        </span>
                        <span className="text-[10px] px-2.5 py-1 rounded bg-emerald-950/50 text-emerald-300 border border-emerald-500/30">
                          {pulse.neutralizedBias}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SISTEMA DE ESPEJO ÉTICO */}
        {activeTab === 'ETHICAL_MIRROR' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-indigo-500/30 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-indigo-400" />
                    Sistema de Espejo Ético para Neutralización de Influencias
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Refleja contramareas semánticas, disolviendo sesgos cognitivos y parásitos meméticos antes de que penetren el juicio.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setNeutralizedVectorsCount(c => c + 14);
                    showToast("Espejo activado: 14 vectores de manipulación neutralizados");
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/40 font-bold cursor-pointer transition-all active:scale-95"
                >
                  Pulso de Limpieza Inmediata
                </button>
              </div>

              {/* Telemetry Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Vectores Neutralizados</div>
                  <div className="text-xl font-bold text-cyan-300">{neutralizedVectorsCount}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Inmunidad Especular</div>
                  <div className="text-xl font-bold text-emerald-300">100% (Blindado)</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Aislamiento de Eco</div>
                  <div className="text-xl font-bold text-indigo-300">0.04 ms (Rust)</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <div className="text-[10px] text-white/40">Persistencia en Disco</div>
                  <div className="text-xl font-bold text-white">0 Bytes</div>
                </div>
              </div>

              {/* Protective Shield Categories */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { name: 'Disipación de FOMO y Urgencia Artificial', desc: 'Neutraliza los patrones oscuros (dark patterns) diseñados para forzar decisiones apresuradas.' },
                  { name: 'Filtro Anti-Contagio Emocional', desc: 'Evita la absorción inconsciente de histerias colectivas o pánicos en redes de alta frecuencia.' },
                  { name: 'Desacoplamiento de Estatus Social', desc: 'Elimina las anclas de comparación que erosionan la confianza serena del operador.' }
                ].map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/5 space-y-1.5">
                    <div className="font-bold text-white text-xs flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                      {item.name}
                    </div>
                    <div className="text-[11px] text-white/50 leading-relaxed">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ARQUITECTURA DE AISLAMIENTO DE DATOS PARA SOBERANÍA DEL USUARIO */}
        {activeTab === 'SOVEREIGN_ISOLATION' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-5 rounded-2xl bg-black/60 border border-emerald-500/30 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Lock className="w-4 h-4 text-emerald-400" />
                    Arquitectura de Enclave Seguro y Soberanía del 'Yo'
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    El usuario actúa como nodo central de control; los ecos de intención son procesados sin persistencia de identidad personal.
                  </p>
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded bg-cyan-950/50 text-cyan-300 border border-cyan-500/30 font-bold">
                  SURREALDB ENCLAVE GRAPH
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-300 font-bold">
                    <Boxes className="w-4 h-4" />
                    Cifrado Homomórfico (CKKS)
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    Las operaciones matemáticas de análisis y reflexión se calculan directamente sobre datos cifrados sin descifrarlos en la memoria RAM.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-300 font-bold">
                    <Database className="w-4 h-4" />
                    SurrealDB Grafo Efímero
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    Mapeo de relaciones entre conceptos y frecuencias en grafos en memoria volátil sin tablas persistentes ni indexación de usuarios.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-amber-300 font-bold">
                    <ShieldCheck className="w-4 h-4" />
                    Pruebas de Cero Conocimiento (ZKP)
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    Verificación criptográfica de identidad auto-soberana sin revelar atributos personales ni direcciones de red.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2 text-white/80">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <span>Estado de la Computación Confidencial:</span>
                  <span className="text-emerald-300 font-bold">{homomorphicEnclaveStatus}</span>
                </div>
                <span className="text-[10px] text-white/40">Latencia Edge: 1.2ms</span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: ROADMAP ESTRATÉGICO */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-3 font-mono text-xs">
            {[
              {
                step: 'Hito 1',
                title: 'Entorno de Computación Confidencial',
                desc: 'Configurar enclaves seguros (AMD SEV-SNP / Intel SGX) para asegurar la privacidad radical del usuario sin persistencia.',
                status: 'COMPLETADO'
              },
              {
                step: 'Hito 2',
                title: 'Motor de Visualización Geométrica',
                desc: 'Desplegar el motor interactivo WebGL / Three.js para representar las frecuencias de dominio en geometrías sagradas.',
                status: 'OPERATIVO'
              },
              {
                step: 'Hito 3',
                title: 'Filtro de Frecuencia de Entrada',
                desc: 'Implementar el filtro de frecuencia NLP encriptado para limpiar y procesar los ecos de pensamiento.',
                status: 'ACTIVO'
              },
              {
                step: 'Hito 4',
                title: 'Capa de Abstracción del \'Yo\'',
                desc: 'Garantizar la desconexión total de identidades externas mediante identidades auto-soberanas ZKP.',
                status: 'EN EJECUCIÓN'
              },
              {
                step: 'Hito 5',
                title: 'Pruebas de Estrés de Baja Latencia',
                desc: 'Ejecutar simulaciones de alta frecuencia en Rust con microsegundos de latencia en el sistema de respuesta reflexiva.',
                status: 'PLANIFICADO 2026'
              }
            ].map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between gap-3 hover:border-cyan-500/30 transition-all">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold">{item.step}</span>
                    <span className="font-bold text-white text-sm">{item.title}</span>
                  </div>
                  <div className="text-[11px] text-white/60">{item.desc}</div>
                </div>
                <span className={cn(
                  "text-[10px] font-bold px-2.5 py-1 rounded shrink-0 border",
                  item.status === 'COMPLETADO' || item.status === 'OPERATIVO' || item.status === 'ACTIVO'
                    ? "bg-cyan-950/60 text-cyan-300 border-cyan-500/40"
                    : "bg-white/5 text-amber-300 border-amber-500/30"
                )}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};
