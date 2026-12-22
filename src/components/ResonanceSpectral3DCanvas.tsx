import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Eye, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';

export interface SpectralBin3D {
  binIndex: number;
  freqKhz: number;
  magnitudePct: number;
  phaseRad: number;
  isAnomalous: boolean;
}

interface ResonanceSpectral3DCanvasProps {
  fftBins: SpectralBin3D[];
  frequencyKhz: number;
  filterEnabled: boolean;
  mirrorMode: boolean;
  streaming: boolean;
}

const _dummyPos = new THREE.Vector3();
const _dummyQuat = new THREE.Quaternion();
const _dummyScale = new THREE.Vector3();
const _dummyMat = new THREE.Matrix4();
const _dummyEuler = new THREE.Euler();
const _tmpColor = new THREE.Color();

export const ResonanceSpectral3DCanvas: React.FC<ResonanceSpectral3DCanvasProps> = ({
  fftBins,
  frequencyKhz,
  filterEnabled,
  mirrorMode,
  streaming
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [hudOpen, setHudOpen] = useState(true);
  const [cameraPreset, setCameraPreset] = useState<'ORBIT' | 'TOP' | 'PROFILE'>('ORBIT');

  // Mutable telemetry ref so React prop updates never re-create the WebGLRenderer
  const livePropsRef = useRef({
    fftBins,
    frequencyKhz,
    filterEnabled,
    mirrorMode,
    streaming,
    cameraPreset
  });
  livePropsRef.current = {
    fftBins,
    frequencyKhz,
    filterEnabled,
    mirrorMode,
    streaming,
    cameraPreset
  };

  const resetCamRef = useRef<((preset: 'ORBIT' | 'TOP' | 'PROFILE') => void) | null>(null);

  useEffect(() => {
    const mount = containerRef.current;
    if (!mount) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = Math.max(320, mount.clientWidth || 720);
    const height = Math.max(280, mount.clientHeight || 340);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07090e);
    scene.fog = new THREE.FogExp2(0x07090e, 0.048);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 4.6, 8.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    mount.appendChild(canvas);

    const onLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => {
      setContextLost(false);
    };
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);

    // Mandatory Studio Environment Reflection
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // Warm/cool studio 3-point lighting rig
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(5, 8, 6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x22d3ee, 1.5);
    rimLight.position.set(-6, 3, -5);
    scene.add(rimLight);

    // Controls
    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4.2;
    controls.maxDistance = 14;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.target.set(0, 0.7, 0);

    let activeCamTargetPos: THREE.Vector3 | null = null;
    controls.addEventListener('start', () => {
      activeCamTargetPos = null;
    });

    resetCamRef.current = (preset: 'ORBIT' | 'TOP' | 'PROFILE') => {
      if (preset === 'TOP') {
        activeCamTargetPos = new THREE.Vector3(0.01, 9.2, 1.4);
      } else if (preset === 'PROFILE') {
        activeCamTargetPos = new THREE.Vector3(7.8, 1.4, 0.2);
      } else {
        activeCamTargetPos = new THREE.Vector3(0, 4.6, 8.2);
      }
      controls.target.set(0, 0.7, 0);
    };

    // Ground plane & calibration polar grid (offset slightly to avoid z-fighting)
    const groundGeo = new THREE.CircleGeometry(10, 48);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x0b1120,
      roughness: 0.85,
      metalness: 0.2
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0;
    ground.receiveShadow = true;
    scene.add(ground);

    const polarGrid = new THREE.PolarGridHelper(5.2, 16, 6, 48, 0x1e293b, 0x0f172a);
    polarGrid.position.y = 0.02;
    scene.add(polarGrid);

    // Composite Multi-Part Electromagnetic Resonance Emitter Group (bottom-center grounded at y=0)
    const emitterGroup = new THREE.Group();
    scene.add(emitterGroup);

    const basePlinthGeo = new THREE.CylinderGeometry(1.15, 1.35, 0.26, 36);
    const basePlinthMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.65,
      metalness: 0.35
    });
    const basePlinth = new THREE.Mesh(basePlinthGeo, basePlinthMat);
    basePlinth.position.y = 0.13;
    basePlinth.castShadow = true;
    basePlinth.receiveShadow = true;
    emitterGroup.add(basePlinth);

    const collarGeo = new THREE.CylinderGeometry(0.75, 0.9, 0.18, 32);
    const collarMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.22,
      metalness: 0.88
    });
    const collar = new THREE.Mesh(collarGeo, collarMat);
    collar.position.y = 0.35;
    emitterGroup.add(collar);

    const torusCoilGeo = new THREE.TorusGeometry(0.95, 0.09, 20, 48);
    const torusCoilMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.28,
      metalness: 0.92
    });
    const torusCoil = new THREE.Mesh(torusCoilGeo, torusCoilMat);
    torusCoil.rotation.x = Math.PI / 2;
    torusCoil.position.y = 0.95;
    emitterGroup.add(torusCoil);

    const gimbalGeo = new THREE.TorusGeometry(1.38, 0.045, 14, 56);
    const gimbalMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.25,
      metalness: 0.8,
      emissive: 0x0369a1,
      emissiveIntensity: 0.45
    });
    const gimbalRing = new THREE.Mesh(gimbalGeo, gimbalMat);
    gimbalRing.position.y = 0.95;
    emitterGroup.add(gimbalRing);

    const coreSphereGeo = new THREE.IcosahedronGeometry(0.42, 2);
    const coreSphereMat = new THREE.MeshPhysicalMaterial({
      color: 0x22d3ee,
      roughness: 0.18,
      metalness: 0.15,
      emissive: 0x0891b2,
      emissiveIntensity: 0.65,
      clearcoat: 1.0
    });
    const coreSphere = new THREE.Mesh(coreSphereGeo, coreSphereMat);
    coreSphere.position.y = 0.95;
    emitterGroup.add(coreSphere);

    // Instanced 32-bin FFT Spectral Pillars orbiting in calibrated ring
    const BIN_COUNT = 32;
    const pillarGeo = new THREE.BoxGeometry(0.18, 1.0, 0.26);
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.32,
      metalness: 0.68
    });
    const fftInstanced = new THREE.InstancedMesh(pillarGeo, pillarMat, BIN_COUNT);
    fftInstanced.frustumCulled = false;
    fftInstanced.castShadow = !isSoftwareGl;
    scene.add(fftInstanced);

    const smoothedHeights = new Float32Array(BIN_COUNT);
    for (let i = 0; i < BIN_COUNT; i++) {
      smoothedHeights[i] = 0.3;
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(0.1, clock.getDelta());
      const elapsed = clock.getElapsedTime();
      const props = livePropsRef.current;

      if (activeCamTargetPos) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, activeCamTargetPos.x, 5.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, activeCamTargetPos.y, 5.5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, activeCamTargetPos.z, 5.5, delta);
        if (camera.position.distanceTo(activeCamTargetPos) < 0.05) {
          activeCamTargetPos = null;
        }
      }

      controls.update();

      const rotSpeed = props.streaming ? 0.35 + props.frequencyKhz * 0.012 : 0.05;
      gimbalRing.rotation.x = Math.sin(elapsed * 0.8) * 0.45;
      gimbalRing.rotation.y += delta * rotSpeed;
      coreSphere.rotation.y -= delta * rotSpeed * 1.3;

      // Color shift indicates Mirror bioethical reflection vs bypass cleanly
      gimbalMat.emissive.setHex(props.mirrorMode ? 0x0369a1 : 0x7c2d12);
      coreSphereMat.emissive.setHex(props.filterEnabled ? 0x0891b2 : 0xb45309);

      const radius = 3.1;
      for (let i = 0; i < BIN_COUNT; i++) {
        const bin = props.fftBins[i];
        const targetH = bin ? Math.max(0.15, (bin.magnitudePct / 100) * 2.4) : 0.25;
        smoothedHeights[i] = THREE.MathUtils.damp(smoothedHeights[i], targetH, 8.5, delta);
        const h = smoothedHeights[i];

        const angle = (i / BIN_COUNT) * Math.PI * 2 + elapsed * (props.streaming ? 0.08 : 0);
        _dummyPos.set(Math.cos(angle) * radius, h * 0.5 + 0.03, Math.sin(angle) * radius);
        _dummyEuler.set(0, -angle, 0);
        _dummyQuat.setFromEuler(_dummyEuler);
        _dummyScale.set(1, h, 1);
        _dummyMat.compose(_dummyPos, _dummyQuat, _dummyScale);
        fftInstanced.setMatrixAt(i, _dummyMat);

        if (bin?.isAnomalous) {
          _tmpColor.setHex(0xf59e0b); // Amber anomaly highlight
        } else if (props.filterEnabled) {
          _tmpColor.setHex(0x22d3ee); // Tuned cyan harmonic
        } else {
          _tmpColor.setHex(0x64748b); // Unfiltered slate
        }
        fftInstanced.setColorAt(i, _tmpColor);
      }

      fftInstanced.instanceMatrix.needsUpdate = true;
      if (fftInstanced.instanceColor) fftInstanced.instanceColor.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    const handleResize = () => {
      if (!mount || disposed) return;
      const w = Math.max(320, mount.clientWidth);
      const h = Math.max(280, mount.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      controls.dispose();
      groundGeo.dispose();
      groundMat.dispose();
      basePlinthGeo.dispose();
      basePlinthMat.dispose();
      collarGeo.dispose();
      collarMat.dispose();
      torusCoilGeo.dispose();
      torusCoilMat.dispose();
      gimbalGeo.dispose();
      gimbalMat.dispose();
      coreSphereGeo.dispose();
      coreSphereMat.dispose();
      pillarGeo.dispose();
      pillarMat.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (canvas.parentElement === mount) {
        mount.removeChild(canvas);
      }
    };
  }, []);

  const handlePreset = (preset: 'ORBIT' | 'TOP' | 'PROFILE') => {
    setCameraPreset(preset);
    resetCamRef.current?.(preset);
  };

  return (
    <div className="relative w-full h-[340px] rounded-sm overflow-hidden border border-slate-800 bg-[#07090e]">
      <div ref={containerRef} className="w-full h-full cursor-crosshair" />

      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-950 text-xs font-mono text-amber-300 p-4 text-center">
          Contexto WebGL suspendido temporalmente — reintentando renderizado espectral 3D.
        </div>
      )}

      {/* Top minimal coordinate overlay */}
      <div className="absolute top-3 left-3 z-10 pointer-events-none flex items-center gap-3 text-[11px] font-mono text-slate-300 bg-slate-950/90 border border-slate-800 px-2.5 py-1 rounded-sm">
        <span className="text-cyan-300">WebGL PBR · 32 Bins FFT</span>
        <span className="text-slate-500">·</span>
        <span className="tabular-nums">{frequencyKhz.toFixed(2)} kHz</span>
      </div>

      {/* Collapsible Bottom Control Dock (Zero Center Occlusion) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
        <button
          type="button"
          onClick={() => setHudOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-t-sm border border-b-0 border-slate-700 bg-slate-950/95 text-[11px] font-mono text-slate-300 hover:text-white whitespace-nowrap shrink-0"
        >
          <Eye className="w-3 h-3 text-cyan-400" />
          <span>{hudOpen ? 'Ocultar Cámara' : 'Controles 3D'}</span>
          {hudOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
        </button>

        {hudOpen && (
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm border border-slate-700 bg-slate-950/95">
            {(
              [
                { id: 'ORBIT', label: 'Orbital' },
                { id: 'TOP', label: 'Cenital FFT' },
                { id: 'PROFILE', label: 'Perfil EM' }
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePreset(item.id)}
                className={`px-2.5 py-1 rounded-sm text-[11px] font-mono whitespace-nowrap shrink-0 transition-colors ${
                  cameraPreset === item.id
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handlePreset('ORBIT')}
              title="Restablecer vista"
              className="p-1.5 rounded-sm bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
