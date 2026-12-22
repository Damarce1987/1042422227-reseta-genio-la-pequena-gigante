import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { 
  Wifi, 
  WifiOff, 
  Activity, 
  ShieldAlert, 
  ShieldCheck, 
  Zap, 
  RefreshCw, 
  Server, 
  Globe, 
  Terminal, 
  AlertOctagon, 
  Lock, 
  RotateCcw,
  Sliders,
  Maximize2
} from 'lucide-react';

export interface QuantumVizProps {
  ukStatus?: 'ONLINE' | 'DISCONNECTED' | 'AIR_GAPPED' | 'TIMEOUT';
  sgStatus?: 'ONLINE' | 'DISCONNECTED' | 'AIR_GAPPED' | 'TIMEOUT';
  ukLatency?: number | null;
  sgLatency?: number | null;
  caLatency?: number;
  jpLatency?: number;
  isSimulating?: boolean;
  activeScenario?: string;
  onSimulateAbruptCut?: (scenario: 'DUAL' | 'UK' | 'SG') => void;
  onResetNetwork?: () => void;
  compact?: boolean;
  className?: string;
}

interface NodePoint {
  id: 'UK' | 'SG' | 'CA' | 'JP';
  name: string;
  location: string;
  flag: string;
  pos: THREE.Vector3;
  color: number;
  enclave: string;
}

export function QuantumViz({
  ukStatus: propUkStatus,
  sgStatus: propSgStatus,
  ukLatency: propUkLatency,
  sgLatency: propSgLatency,
  caLatency: propCaLatency = 31.4,
  jpLatency: propJpLatency = 28.2,
  isSimulating: propIsSimulating = false,
  activeScenario: propActiveScenario,
  onSimulateAbruptCut,
  onResetNetwork,
  compact = false,
  className = ""
}: QuantumVizProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  // Internal interactive simulation state (if props not driving it)
  const [internalSimMode, setInternalSimMode] = useState<'IDLE' | 'UK_CUT' | 'SG_CUT' | 'DUAL_CUT'>('IDLE');
  const [internalUkLatency, setInternalUkLatency] = useState<number | null>(16.4);
  const [internalSgLatency, setInternalSgLatency] = useState<number | null>(22.8);
  const [internalCaLatency, setInternalCaLatency] = useState<number>(31.4);
  const [internalJpLatency, setInternalJpLatency] = useState<number>(28.2);
  const [rtoMetric, setRtoMetric] = useState<number>(28);
  const [bftQuorum, setBftQuorum] = useState<string>('4/4 Nodos Cuánticos');
  const [selectedNodeDetails, setSelectedNodeDetails] = useState<'UK' | 'SG' | 'ALL'>('ALL');
  const [pingHistoryUk, setPingHistoryUk] = useState<number[]>([16, 17, 16, 15, 16, 18, 16]);
  const [pingHistorySg, setPingHistorySg] = useState<number[]>([22, 23, 22, 24, 23, 22, 23]);

  // Determine current effective states (Props take precedence if provided)
  const effectiveUkStatus = propUkStatus ?? (
    internalSimMode === 'UK_CUT' || internalSimMode === 'DUAL_CUT' ? 'DISCONNECTED' : 'ONLINE'
  );
  const effectiveSgStatus = propSgStatus ?? (
    internalSimMode === 'SG_CUT' || internalSimMode === 'DUAL_CUT' ? 'AIR_GAPPED' : 'ONLINE'
  );

  const effectiveUkLatency = propUkLatency !== undefined ? propUkLatency : internalUkLatency;
  const effectiveSgLatency = propSgLatency !== undefined ? propSgLatency : internalSgLatency;
  const effectiveCaLatency = propCaLatency ?? internalCaLatency;
  const effectiveJpLatency = propJpLatency ?? internalJpLatency;

  const isAnyCutActive = effectiveUkStatus !== 'ONLINE' || effectiveSgStatus !== 'ONLINE';

  // Periodic subtle latency jitter when nodes are online
  useEffect(() => {
    const timer = setInterval(() => {
      if (effectiveUkStatus === 'ONLINE') {
        const nextUk = +(15.5 + Math.random() * 2.2).toFixed(1);
        setInternalUkLatency(nextUk);
        setPingHistoryUk(prev => [...prev.slice(-11), nextUk]);
      } else {
        setPingHistoryUk(prev => [...prev.slice(-11), 999]);
      }

      if (effectiveSgStatus === 'ONLINE') {
        const nextSg = +(21.8 + Math.random() * 2.8).toFixed(1);
        setInternalSgLatency(nextSg);
        setPingHistorySg(prev => [...prev.slice(-11), nextSg]);
      } else {
        setPingHistorySg(prev => [...prev.slice(-11), 999]);
      }

      setInternalCaLatency(+(30.5 + Math.random() * 1.8).toFixed(1));
      setInternalJpLatency(+(27.4 + Math.random() * 1.6).toFixed(1));
    }, 1200);

    return () => clearInterval(timer);
  }, [effectiveUkStatus, effectiveSgStatus]);

  // Simulation handlers
  const handleTriggerSim = (mode: 'DUAL' | 'UK' | 'SG') => {
    if (onSimulateAbruptCut) {
      onSimulateAbruptCut(mode);
    }
    
    if (mode === 'DUAL') {
      setInternalSimMode('DUAL_CUT');
      setInternalUkLatency(null);
      setInternalSgLatency(null);
      setBftQuorum('2/2 Nodos Sobrevivientes (Canadá YUL2 & Japón TYO3)');
      setRtoMetric(31);
    } else if (mode === 'UK') {
      setInternalSimMode('UK_CUT');
      setInternalUkLatency(null);
      setInternalSgLatency(23.4);
      setBftQuorum('3/4 Nodos (Singapur, Canadá, Japón)');
      setRtoMetric(24);
    } else if (mode === 'SG') {
      setInternalSimMode('SG_CUT');
      setInternalUkLatency(16.8);
      setInternalSgLatency(null);
      setBftQuorum('3/4 Nodos (Londres, Canadá, Japón)');
      setRtoMetric(26);
    }
  };

  const handleReset = () => {
    if (onResetNetwork) {
      onResetNetwork();
    }
    setInternalSimMode('IDLE');
    setInternalUkLatency(16.4);
    setInternalSgLatency(22.8);
    setBftQuorum('4/4 Nodos Cuánticos');
    setRtoMetric(0);
  };

  // Three.js 3D Interactive Topology
  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth || 600;
    const height = mountRef.current.clientHeight || 420;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060813, 0.08);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 1.8, 4.8);

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // 3. OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = true;
    controls.minDistance = 2.5;
    controls.maxDistance = 8.5;
    controls.autoRotate = !isAnyCutActive;
    controls.autoRotateSpeed = 0.5;

    // 4. Central Quantum Core (Rotating Dual Icosahedrons + Rings)
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Inner wireframe sphere
    const innerGeom = new THREE.IcosahedronGeometry(0.9, 2);
    const innerMat = new THREE.MeshPhongMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
      emissive: 0x4c1d95,
      emissiveIntensity: 0.4
    });
    const innerSphere = new THREE.Mesh(innerGeom, innerMat);
    coreGroup.add(innerSphere);

    // Outer lattice ring
    const ringGeom = new THREE.TorusGeometry(1.6, 0.02, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.3
    });
    const ringMesh1 = new THREE.Mesh(ringGeom, ringMat);
    ringMesh1.rotation.x = Math.PI / 3;
    coreGroup.add(ringMesh1);

    const ringMesh2 = new THREE.Mesh(ringGeom, ringMat);
    ringMesh2.rotation.y = Math.PI / 4;
    ringMesh2.rotation.z = Math.PI / 6;
    coreGroup.add(ringMesh2);

    // 5. Bare-Metal Nodes Definition
    const nodes: NodePoint[] = [
      {
        id: 'UK',
        name: 'UK LD4 (Londres)',
        location: 'Londres, Reino Unido',
        flag: '🇬🇧',
        pos: new THREE.Vector3(-1.8, 0.9, 0.6),
        color: 0x38bdf8,
        enclave: 'AMD SEV-SNP'
      },
      {
        id: 'SG',
        name: 'SG1 (Singapur)',
        location: 'Singapur',
        flag: '🇸🇬',
        pos: new THREE.Vector3(1.9, -0.6, 0.8),
        color: 0xa855f7,
        enclave: 'AWS Nitro Enclave'
      },
      {
        id: 'CA',
        name: 'YUL2 (Montreal)',
        location: 'Montreal, Canadá',
        flag: '🇨🇦',
        pos: new THREE.Vector3(-1.4, -1.2, -0.7),
        color: 0x10b981,
        enclave: 'Cilium Mesh Anchor'
      },
      {
        id: 'JP',
        name: 'TYO3 (Tokio)',
        location: 'Tokio, Japón',
        flag: '🇯🇵',
        pos: new THREE.Vector3(1.6, 1.2, -0.6),
        color: 0xec4899,
        enclave: 'BFT Quorum Anchor'
      }
    ];

    const nodeMeshes: { [key: string]: { mesh: THREE.Mesh; halo: THREE.Mesh; point: NodePoint } } = {};

    nodes.forEach(node => {
      const nodeGroup = new THREE.Group();
      nodeGroup.position.copy(node.pos);
      scene.add(nodeGroup);

      // Node core mesh
      const geom = new THREE.SphereGeometry(0.18, 24, 24);
      const mat = new THREE.MeshStandardMaterial({
        color: node.color,
        emissive: node.color,
        emissiveIntensity: 0.6,
        roughness: 0.2,
        metalness: 0.8
      });
      const mesh = new THREE.Mesh(geom, mat);
      nodeGroup.add(mesh);

      // Glowing pulse halo
      const haloGeom = new THREE.RingGeometry(0.24, 0.32, 32);
      const haloMat = new THREE.MeshBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide
      });
      const halo = new THREE.Mesh(haloGeom, haloMat);
      halo.lookAt(camera.position);
      nodeGroup.add(halo);

      nodeMeshes[node.id] = { mesh, halo, point: node };
    });

    // 6. Quantum WireGuard Link Lines (Connecting all pairs)
    const links: { source: NodePoint; target: NodePoint; line: THREE.Line; isUkOrSg: boolean }[] = [];
    const linkMaterial = new THREE.LineBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending
    });

    const brokenLinkMaterial = new THREE.LineDashedMaterial({
      color: 0xef4444,
      dashSize: 0.1,
      gapSize: 0.08,
      transparent: true,
      opacity: 0.65
    });

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const source = nodes[i];
        const target = nodes[j];
        const geom = new THREE.BufferGeometry().setFromPoints([source.pos, target.pos]);
        const isUkOrSg = source.id === 'UK' || target.id === 'UK' || source.id === 'SG' || target.id === 'SG';
        const line = new THREE.Line(geom, linkMaterial.clone());
        scene.add(line);
        links.push({ source, target, line, isUkOrSg });
      }
    }

    // 7. Photon Packets (Pulsing particles traveling along the links)
    const particleCount = 28;
    const particleGeom = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);
    const particleLinks = new Int8Array(particleCount);
    const particleProgress = new Float32Array(particleCount);

    for (let p = 0; p < particleCount; p++) {
      particleLinks[p] = p % links.length;
      particleProgress[p] = Math.random();
      particleSpeeds[p] = 0.006 + Math.random() * 0.008;
    }

    particleGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.1,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });
    const packetPoints = new THREE.Points(particleGeom, particleMat);
    scene.add(packetPoints);

    // 8. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xa855f7, 2.5);
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x06b6d4, 1.8);
    dirLight2.position.set(-5, -3, -4);
    scene.add(dirLight2);

    // 9. Resize Handling via ResizeObserver
    const handleResize = () => {
      if (!mountRef.current) return;
      const newW = mountRef.current.clientWidth;
      const newH = mountRef.current.clientHeight;
      if (newW === 0 || newH === 0) return;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(mountRef.current);

    // 10. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Rotate central core
      coreGroup.rotation.y += 0.003;
      coreGroup.rotation.x += 0.0015;

      // Update Node Visuals Based on Disconnection State
      const isUkCut = effectiveUkStatus !== 'ONLINE';
      const isSgCut = effectiveSgStatus !== 'ONLINE';

      // UK Node
      if (nodeMeshes['UK']) {
        const { mesh, halo } = nodeMeshes['UK'];
        if (isUkCut) {
          const flash = (Math.sin(elapsedTime * 12) + 1) / 2;
          (mesh.material as THREE.MeshStandardMaterial).color.setHex(flash > 0.5 ? 0xef4444 : 0x7f1d1d);
          (mesh.material as THREE.MeshStandardMaterial).emissive.setHex(0xef4444);
          halo.scale.setScalar(1 + flash * 0.4);
          (halo.material as THREE.MeshBasicMaterial).color.setHex(0xef4444);
        } else {
          (mesh.material as THREE.MeshStandardMaterial).color.setHex(0x38bdf8);
          (mesh.material as THREE.MeshStandardMaterial).emissive.setHex(0x0284c7);
          halo.scale.setScalar(1 + Math.sin(elapsedTime * 3) * 0.15);
          (halo.material as THREE.MeshBasicMaterial).color.setHex(0x38bdf8);
        }
        halo.lookAt(camera.position);
      }

      // SG Node
      if (nodeMeshes['SG']) {
        const { mesh, halo } = nodeMeshes['SG'];
        if (isSgCut) {
          const flash = (Math.sin(elapsedTime * 10) + 1) / 2;
          (mesh.material as THREE.MeshStandardMaterial).color.setHex(flash > 0.5 ? 0xf59e0b : 0x78350f);
          (mesh.material as THREE.MeshStandardMaterial).emissive.setHex(0xd97706);
          halo.scale.setScalar(1.2 + flash * 0.5);
          (halo.material as THREE.MeshBasicMaterial).color.setHex(0xf59e0b);
        } else {
          (mesh.material as THREE.MeshStandardMaterial).color.setHex(0xa855f7);
          (mesh.material as THREE.MeshStandardMaterial).emissive.setHex(0x7e22ce);
          halo.scale.setScalar(1 + Math.sin(elapsedTime * 3.2) * 0.15);
          (halo.material as THREE.MeshBasicMaterial).color.setHex(0xa855f7);
        }
        halo.lookAt(camera.position);
      }

      // Canada & Japan (Always Healthy Fallback Anchors)
      ['CA', 'JP'].forEach(id => {
        if (nodeMeshes[id]) {
          const { halo } = nodeMeshes[id];
          halo.scale.setScalar(1 + Math.sin(elapsedTime * 2.5) * 0.1);
          halo.lookAt(camera.position);
        }
      });

      // Update Links
      links.forEach(({ source, target, line }) => {
        const isSourceCut = (source.id === 'UK' && isUkCut) || (source.id === 'SG' && isSgCut);
        const isTargetCut = (target.id === 'UK' && isUkCut) || (target.id === 'SG' && isSgCut);

        if (isSourceCut || isTargetCut) {
          (line.material as THREE.LineBasicMaterial).color.setHex(0xef4444);
          (line.material as THREE.LineBasicMaterial).opacity = 0.25 + Math.sin(elapsedTime * 8) * 0.15;
        } else {
          // Re-routed through CA & JP
          if ((source.id === 'CA' && target.id === 'JP') || (source.id === 'JP' && target.id === 'CA')) {
            (line.material as THREE.LineBasicMaterial).color.setHex(isAnyCutActive ? 0x10b981 : 0x8b5cf6);
            (line.material as THREE.LineBasicMaterial).opacity = isAnyCutActive ? 0.9 : 0.45;
          } else {
            (line.material as THREE.LineBasicMaterial).color.setHex(0x8b5cf6);
            (line.material as THREE.LineBasicMaterial).opacity = 0.4;
          }
        }
      });

      // Update Photon Packets
      const positions = packetPoints.geometry.attributes.position.array as Float32Array;
      for (let p = 0; p < particleCount; p++) {
        const linkIdx = particleLinks[p];
        const link = links[linkIdx];
        
        // Skip packet animation on broken links, reroute them
        const isLinkBroken = (link.source.id === 'UK' && isUkCut) || (link.target.id === 'UK' && isUkCut) ||
                             (link.source.id === 'SG' && isSgCut) || (link.target.id === 'SG' && isSgCut);

        particleProgress[p] += particleSpeeds[p];
        if (particleProgress[p] > 1) particleProgress[p] = 0;

        let startPos = link.source.pos;
        let endPos = link.target.pos;

        // If link broken, force packet to orbit CA-JP fallback tunnel
        if (isLinkBroken) {
          startPos = nodes[2].pos; // CA
          endPos = nodes[3].pos;   // JP
        }

        const currentPos = new THREE.Vector3().lerpVectors(startPos, endPos, particleProgress[p]);
        positions[p * 3] = currentPos.x;
        positions[p * 3 + 1] = currentPos.y;
        positions[p * 3 + 2] = currentPos.z;
      }
      packetPoints.geometry.attributes.position.needsUpdate = true;

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // 11. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      controls.dispose();
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [effectiveUkStatus, effectiveSgStatus, isAnyCutActive]);

  return (
    <div 
      id="quantum-viz-dashboard" 
      ref={containerRef}
      className={`rounded-2xl border border-purple-500/30 bg-[#060813]/95 text-white overflow-hidden shadow-2xl relative ${className}`}
    >
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 px-5 border-b border-white/10 bg-white/[0.02]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center shrink-0">
            <Activity className={`w-5 h-5 ${isAnyCutActive ? 'text-red-400 animate-pulse' : 'text-purple-400'}`} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-mono text-xs sm:text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                QuantumViz • Topología Cuántica Bare-Metal
              </h3>
              <span className={`font-mono text-[9px] px-2 py-0.5 rounded-full font-bold border ${
                isAnyCutActive 
                  ? 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse' 
                  : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
              }`}>
                {isAnyCutActive ? 'DESCONEXIÓN ABRUPTA ACTIVA' : 'MALLA TOTALMENTE OPERATIVA'}
              </span>
            </div>
            <p className="text-[11px] text-white/50 font-mono">
              Monitoreo de telemetría, latencia WireGuard y resiliencia BFT en enclaves de Reino Unido y Singapur.
            </p>
          </div>
        </div>

        {/* Global Network Indicators */}
        <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
          <div className="font-mono text-[10px] px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 flex items-center gap-1.5">
            <span className="text-white/40">Quórum BFT:</span>
            <span className={`font-bold ${isAnyCutActive ? 'text-amber-400' : 'text-emerald-400'}`}>
              {isAnyCutActive ? bftQuorum : '4/4 Nodos (100% Inmune)'}
            </span>
          </div>

          <div className="font-mono text-[10px] px-2.5 py-1 rounded-lg bg-black/60 border border-white/10 flex items-center gap-1.5">
            <span className="text-white/40">RTO Failover:</span>
            <span className="text-purple-300 font-bold">
              {isAnyCutActive ? `${rtoMetric} ms` : '< 30 ms'}
            </span>
          </div>
        </div>
      </div>

      {/* 3D Visualizer Canvas & Overlays */}
      <div className="relative w-full h-[340px] sm:h-[400px] bg-gradient-to-b from-[#060813] via-[#090d1a] to-[#060813]">
        {/* Three.js Mount */}
        <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        {/* 3D Interaction Hint */}
        <div className="absolute top-3 left-4 pointer-events-none text-[10px] font-mono text-white/40 flex items-center gap-1.5 bg-black/40 backdrop-blur px-2.5 py-1 rounded-md border border-white/5">
          <Globe className="w-3.5 h-3.5 text-purple-400" />
          <span>Arrastra para rotar en 3D • Scroll para zoom</span>
        </div>

        {/* Floating Quick Action Buttons on Canvas */}
        <div className="absolute top-3 right-3 flex flex-wrap gap-1.5 z-10">
          <button
            id="btn-quick-dual-cut"
            onClick={() => handleTriggerSim('DUAL')}
            className={`font-mono text-[10px] px-2.5 py-1 rounded-lg border font-bold flex items-center gap-1 transition-all cursor-pointer shadow-lg backdrop-blur ${
              effectiveUkStatus !== 'ONLINE' && effectiveSgStatus !== 'ONLINE'
                ? 'bg-red-600 border-red-400 text-white shadow-red-500/30'
                : 'bg-red-950/70 hover:bg-red-900 border-red-600/50 text-red-200'
            }`}
            title="Simular corte simultáneo de cables y bloqueo regulatorio en UK y Singapur"
          >
            <AlertOctagon className="w-3 h-3 text-red-300" />
            <span>Simular Desconexión Dual</span>
          </button>

          <button
            id="btn-quick-uk-cut"
            onClick={() => handleTriggerSim('UK')}
            className={`font-mono text-[10px] px-2.5 py-1 rounded-lg border font-bold flex items-center gap-1 transition-all cursor-pointer shadow-lg backdrop-blur ${
              effectiveUkStatus !== 'ONLINE' && effectiveSgStatus === 'ONLINE'
                ? 'bg-amber-600 border-amber-400 text-white'
                : 'bg-black/60 hover:bg-white/10 border-white/20 text-white/80'
            }`}
            title="Simular apagón de red en enlace Equinix LD4 Londres"
          >
            <span>🇬🇧 Corte UK</span>
          </button>

          <button
            id="btn-quick-sg-cut"
            onClick={() => handleTriggerSim('SG')}
            className={`font-mono text-[10px] px-2.5 py-1 rounded-lg border font-bold flex items-center gap-1 transition-all cursor-pointer shadow-lg backdrop-blur ${
              effectiveSgStatus !== 'ONLINE' && effectiveUkStatus === 'ONLINE'
                ? 'bg-amber-600 border-amber-400 text-white'
                : 'bg-black/60 hover:bg-white/10 border-white/20 text-white/80'
            }`}
            title="Simular intervención regulatoria y aislamiento en Singapur SG1"
          >
            <span>🇸🇬 Corte SG</span>
          </button>

          {isAnyCutActive && (
            <button
              id="btn-quick-reset-network"
              onClick={handleReset}
              className="font-mono text-[10px] px-2.5 py-1 rounded-lg border border-emerald-500/50 bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 font-bold flex items-center gap-1 transition-all cursor-pointer shadow-lg backdrop-blur"
              title="Restablecer enlaces cuánticos y quórum"
            >
              <RotateCcw className="w-3 h-3 text-emerald-400" />
              <span>Restablecer</span>
            </button>
          )}
        </div>

        {/* In-Canvas Bottom Status Strip */}
        <div className="absolute bottom-3 inset-x-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 p-2.5 rounded-xl bg-black/70 backdrop-blur border border-white/10 font-mono text-xs">
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-white/40 uppercase">Ruta Activa WireGuard:</span>
            {isAnyCutActive ? (
              <span className="text-amber-300 font-bold text-[11px] flex items-center gap-1.5 animate-pulse">
                <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                CANAL DE RESGUARDO BARE-METAL: MONTREAL (YUL2) ⇄ TOKIO (TYO3)
              </span>
            ) : (
              <span className="text-emerald-400 font-bold text-[11px] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                MALLA MALLADA POST-CUÁNTICA COMPLETA (UK LD4 ⇄ SG1 ⇄ YUL2 ⇄ TYO3)
              </span>
            )}
          </div>

          <div className="flex items-center gap-4 text-[10px] text-white/60">
            <span>Pérdida de Datos: <strong className="text-emerald-400">0 BYTES</strong></span>
            <span>Latencia Failover: <strong className="text-purple-300">{isAnyCutActive ? `${rtoMetric}ms` : '18ms'}</strong></span>
          </div>
        </div>
      </div>

      {/* Latency & Connection Status Telemetry Cards: UK vs Singapore */}
      <div className="p-4 sm:p-5 border-t border-white/10 bg-[#070a14] space-y-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Server className="w-4 h-4 text-purple-400" />
            Telemetría Bare-Metal: Reino Unido y Singapur tras Desconexión
          </span>
          <span className="text-[10px] font-mono text-white/40">
            Actualización Continua • Enclaves TEE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          {/* CARD 1: REINO UNIDO (LD4 LONDRES) */}
          <div className={`p-4 rounded-xl border transition-all ${
            effectiveUkStatus !== 'ONLINE'
              ? 'bg-red-950/30 border-red-500/80 shadow-[0_0_20px_rgba(239,68,68,0.15)] ring-1 ring-red-500/40'
              : 'bg-white/[0.02] border-white/10 hover:border-white/20'
          }`}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">🇬🇧</span>
                <div>
                  <div className="font-bold text-white text-sm flex items-center gap-2">
                    <span>Londres (Equinix LD4)</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      Bare-Metal
                    </span>
                  </div>
                  <div className="text-[10px] text-white/40">AMD SEV-SNP Confidential Enclave</div>
                </div>
              </div>

              {/* Status Badge */}
              <span className={`text-[10px] px-2.5 py-1 rounded-lg font-bold border flex items-center gap-1.5 ${
                effectiveUkStatus !== 'ONLINE'
                  ? 'bg-red-500/20 text-red-300 border-red-500/50 animate-pulse'
                  : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
              }`}>
                {effectiveUkStatus !== 'ONLINE' ? (
                  <>
                    <WifiOff className="w-3 h-3 text-red-400" />
                    <span>DESCONECTADO ABRUPTAMENTE</span>
                  </>
                ) : (
                  <>
                    <Wifi className="w-3 h-3 text-emerald-400" />
                    <span>EN LÍNEA (LD4 WIREWIRE)</span>
                  </>
                )}
              </span>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-white/5">
              <div className="p-2 rounded-lg bg-black/40 border border-white/5">
                <div className="text-[9px] text-white/40 uppercase">Latencia Actual</div>
                <div className={`text-sm font-bold mt-0.5 ${
                  effectiveUkStatus !== 'ONLINE' ? 'text-red-400' : 'text-emerald-400'
                }`}>
                  {effectiveUkStatus !== 'ONLINE' ? 'TIMEOUT (∞)' : `${effectiveUkLatency} ms`}
                </div>
              </div>

              <div className="p-2 rounded-lg bg-black/40 border border-white/5">
                <div className="text-[9px] text-white/40 uppercase">Pérdida Paquetes</div>
                <div className={`text-sm font-bold mt-0.5 ${
                  effectiveUkStatus !== 'ONLINE' ? 'text-red-400' : 'text-emerald-400'
                }`}>
                  {effectiveUkStatus !== 'ONLINE' ? '100.0%' : '0.0%'}
                </div>
              </div>

              <div className="p-2 rounded-lg bg-black/40 border border-white/5">
                <div className="text-[9px] text-white/40 uppercase">Memoria Volátil</div>
                <div className={`text-sm font-bold mt-0.5 ${
                  effectiveUkStatus !== 'ONLINE' ? 'text-amber-400' : 'text-purple-300'
                }`}>
                  {effectiveUkStatus !== 'ONLINE' ? 'SHREDDED (0B)' : 'ACTIVA (AES)'}
                </div>
              </div>
            </div>

            {/* Live Ping History Bar Chart */}
            <div className="mt-3 pt-2 border-t border-white/5">
              <div className="flex items-center justify-between text-[10px] text-white/50 mb-1.5">
                <span>Historial de Ping (Últimos 12 Heartbeats):</span>
                <span className={effectiveUkStatus !== 'ONLINE' ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                  {effectiveUkStatus !== 'ONLINE' ? 'CABLE SUBMARINO ROTO' : '15-18 ms Nominal'}
                </span>
              </div>
              <div className="flex items-end gap-1 h-7 bg-black/50 p-1 rounded border border-white/5">
                {pingHistoryUk.map((ping, idx) => (
                  <div
                    key={idx}
                    className={`flex-1 rounded-t transition-all ${
                      ping >= 999 
                        ? 'bg-red-500 h-full animate-pulse' 
                        : 'bg-emerald-500/70 hover:bg-emerald-400'
                    }`}
                    style={{ height: ping >= 999 ? '100%' : `${Math.min(100, (ping / 30) * 100)}%` }}
                    title={`Ping: ${ping >= 999 ? 'TIMEOUT' : `${ping}ms`}`}
                  />
                ))}
              </div>
            </div>

            {/* Failure Mode Action Summary */}
            {effectiveUkStatus !== 'ONLINE' && (
              <div className="mt-2.5 p-2 rounded bg-red-950/40 border border-red-500/30 text-[10px] text-red-200 leading-snug">
                ⚠️ <strong>Protocolo de Emergencia Activado:</strong> Claves simétricas destruidas en RAM por interrupción de heartbeat eBPF en 9ms. Tráfico redirigido íntegramente a Montreal (YUL2) sin pérdida de transacciones.
              </div>
            )}
          </div>

          {/* CARD 2: SINGAPUR (SG1 VAULT) */}
          <div className={`p-4 rounded-xl border transition-all ${
            effectiveSgStatus !== 'ONLINE'
              ? 'bg-amber-950/30 border-amber-500/80 shadow-[0_0_20px_rgba(245,158,11,0.15)] ring-1 ring-amber-500/40'
              : 'bg-white/[0.02] border-white/10 hover:border-white/20'
          }`}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">🇸🇬</span>
                <div>
                  <div className="font-bold text-white text-sm flex items-center gap-2">
                    <span>Singapur (SG Enclave SG1)</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      Bare-Metal
                    </span>
                  </div>
                  <div className="text-[10px] text-white/40">AWS Nitro Confidential / MAS Vault</div>
                </div>
              </div>

              {/* Status Badge */}
              <span className={`text-[10px] px-2.5 py-1 rounded-lg font-bold border flex items-center gap-1.5 ${
                effectiveSgStatus !== 'ONLINE'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 animate-pulse'
                  : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
              }`}>
                {effectiveSgStatus !== 'ONLINE' ? (
                  <>
                    <Lock className="w-3 h-3 text-amber-400" />
                    <span>AIR-GAP ACTIVO (AISLADO)</span>
                  </>
                ) : (
                  <>
                    <Wifi className="w-3 h-3 text-emerald-400" />
                    <span>EN LÍNEA (SG1 VAULT)</span>
                  </>
                )}
              </span>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-white/5">
              <div className="p-2 rounded-lg bg-black/40 border border-white/5">
                <div className="text-[9px] text-white/40 uppercase">Latencia Actual</div>
                <div className={`text-sm font-bold mt-0.5 ${
                  effectiveSgStatus !== 'ONLINE' ? 'text-amber-400' : 'text-emerald-400'
                }`}>
                  {effectiveSgStatus !== 'ONLINE' ? 'AIR-GAPPED' : `${effectiveSgLatency} ms`}
                </div>
              </div>

              <div className="p-2 rounded-lg bg-black/40 border border-white/5">
                <div className="text-[9px] text-white/40 uppercase">Intrusión Estatal</div>
                <div className="text-sm font-bold mt-0.5 text-emerald-400">
                  RECHAZADA (0B)
                </div>
              </div>

              <div className="p-2 rounded-lg bg-black/40 border border-white/5">
                <div className="text-[9px] text-white/40 uppercase">Atestación TEE</div>
                <div className={`text-sm font-bold mt-0.5 ${
                  effectiveSgStatus !== 'ONLINE' ? 'text-red-400' : 'text-purple-300'
                }`}>
                  {effectiveSgStatus !== 'ONLINE' ? 'REVOCADA (ZKP)' : 'VÁLIDA (SHA256)'}
                </div>
              </div>
            </div>

            {/* Live Ping History Bar Chart */}
            <div className="mt-3 pt-2 border-t border-white/5">
              <div className="flex items-center justify-between text-[10px] text-white/50 mb-1.5">
                <span>Historial de Ping (Últimos 12 Heartbeats):</span>
                <span className={effectiveSgStatus !== 'ONLINE' ? 'text-amber-400 font-bold' : 'text-emerald-400'}>
                  {effectiveSgStatus !== 'ONLINE' ? 'AISLAMIENTO FÍSICO AIR-GAP' : '22-25 ms Nominal'}
                </span>
              </div>
              <div className="flex items-end gap-1 h-7 bg-black/50 p-1 rounded border border-white/5">
                {pingHistorySg.map((ping, idx) => (
                  <div
                    key={idx}
                    className={`flex-1 rounded-t transition-all ${
                      ping >= 999 
                        ? 'bg-amber-500 h-full animate-pulse' 
                        : 'bg-purple-500/70 hover:bg-purple-400'
                    }`}
                    style={{ height: ping >= 999 ? '100%' : `${Math.min(100, (ping / 35) * 100)}%` }}
                    title={`Ping: ${ping >= 999 ? 'AIR-GAPPED' : `${ping}ms`}`}
                  />
                ))}
              </div>
            </div>

            {/* Failure Mode Action Summary */}
            {effectiveSgStatus !== 'ONLINE' && (
              <div className="mt-2.5 p-2 rounded bg-amber-950/40 border border-amber-500/30 text-[10px] text-amber-200 leading-snug">
                🛡️ <strong>Aislamiento Forense Activo:</strong> Ante orden judicial o inspección gubernamental forzada, el enclave tritura su clave efímera en 12ms. Los registros transaccionales en tránsito quedan matemáticamente irrecuperables.
              </div>
            )}
          </div>
        </div>

        {/* Fallback Anchors Telemetry Row (Montreal & Tokyo) */}
        <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono">
          <div className="flex items-center gap-2 text-purple-300">
            <Zap className="w-4 h-4 text-purple-400 shrink-0" />
            <span>
              <strong>Nodos Soberanos de Resguardo Activos:</strong> Montreal YUL2 ({effectiveCaLatency} ms) y Tokio TYO3 ({effectiveJpLatency} ms).
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-white/40">Carga Absorbida:</span>
            <span className={`px-2 py-0.5 rounded font-bold ${isAnyCutActive ? 'bg-purple-500/30 text-purple-200' : 'bg-white/5 text-white/60'}`}>
              {isAnyCutActive ? '+84% FAILOVER ASUMIDO' : 'EQUILIBRADA (25%)'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
