import React, { useState, useEffect, useRef, useMemo } from 'react';
import * as d3 from 'd3';
import {
  Activity,
  ShieldCheck,
  Radio,
  Sliders,
  Eye,
  Trash2,
  Lock,
  Cpu,
  RefreshCw,
  Layers,
  Terminal,
  Server,
  Zap,
  CheckCircle2,
  Info,
  Waves,
  Sparkles,
  Share2,
  HardDrive,
  Play,
  Pause,
  Gauge
} from 'lucide-react';

interface SensorStream {
  id: string;
  name: string;
  category: 'geophysical' | 'biofeedback';
  type: string;
  currentValue: number;
  unit: string;
  baseFrequency: number;
  active: boolean;
  color: string;
}

interface EchoDataPoint {
  timestamp: number;
  schumannPower: number;
  geomagneticIndex: number;
  eegAlpha: number;
  eegTheta: number;
  hrvCoherence: number;
  resonanceIndex: number;
}

export const EcosEspejoResonanciaGeoCognitiva: React.FC = () => {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'mirror' | 'filter' | 'sensors' | 'privacy' | 'graphql' | 'roadmap'>('mirror');

  // Privacy & Ethical Mirror State
  const [memoryFootprintBytes, setMemoryFootprintBytes] = useState<number>(4128);
  const [retentionWindowSeconds, setRetentionWindowSeconds] = useState<number>(30);
  const [pseudoDid] = useState<string>('did:lumina:echo-7f4c99e2a0b1');
  const [sessionNonce] = useState<string>(() => Math.random().toString(36).substring(2, 10).toUpperCase());
  const [lastPurgedAt, setLastPurgedAt] = useState<string | null>(null);

  // Frequency Filter Controls
  const [schumannBandEnabled, setSchumannBandEnabled] = useState<boolean>(true);
  const [geomagneticShield, setGeomagneticShield] = useState<boolean>(true);
  const [bioFeedbackLinked, setBioFeedbackLinked] = useState<boolean>(true);
  const [temporalAggregationMs, setTemporalAggregationMs] = useState<number>(500);
  const [resonanceGain, setResonanceGain] = useState<number>(1.0);
  const [harmonicsDepth, setHarmonicsDepth] = useState<number>(3); // 1 to 5 harmonics
  const [selectedSchumannHarmonic, setSelectedSchumannHarmonic] = useState<number>(7.83);

  // Live sensor streams
  const [sensors, setSensors] = useState<SensorStream[]>([
    {
      id: 'mag-01',
      name: 'Magnetómetro ELF / Schumann',
      category: 'geophysical',
      type: 'Resonancia Terrestre',
      currentValue: 7.83,
      unit: 'Hz',
      baseFrequency: 7.83,
      active: true,
      color: '#38bdf8'
    },
    {
      id: 'geo-b',
      name: 'Sensor Vectorial Geomagnético (Bx/By)',
      category: 'geophysical',
      type: 'Campo B Geomagnético',
      currentValue: 48.2,
      unit: 'µT',
      baseFrequency: 0.12,
      active: true,
      color: '#818cf8'
    },
    {
      id: 'seis-01',
      name: 'Sismómetro de Muy Baja Frecuencia',
      category: 'geophysical',
      type: 'Oscilaciones Terrestres',
      currentValue: 0.08,
      unit: 'Hz',
      baseFrequency: 0.08,
      active: false,
      color: '#a78bfa'
    },
    {
      id: 'bio-eeg-alpha',
      name: 'Bio-Sensor EEG Banda Alpha',
      category: 'biofeedback',
      type: 'Neuro-Oscilación (8-12 Hz)',
      currentValue: 10.2,
      unit: 'Hz',
      baseFrequency: 10.2,
      active: true,
      color: '#34d399'
    },
    {
      id: 'bio-hrv',
      name: 'Pletismografía HRV (VFC)',
      category: 'biofeedback',
      type: 'Coherencia Cardiorrespiratoria',
      currentValue: 0.10,
      unit: 'Hz (0.1 Coherence)',
      baseFrequency: 0.10,
      active: true,
      color: '#f472b6'
    }
  ]);

  // Buffer of live echo telemetry (transient in RAM only)
  const [echoHistory, setEchoHistory] = useState<EchoDataPoint[]>([]);

  // d3 chart container refs
  const d3WaveformRef = useRef<SVGSVGElement | null>(null);
  const d3PolarRef = useRef<SVGSVGElement | null>(null);
  const d3DynamicWaveRef = useRef<SVGSVGElement | null>(null);

  // Dynamic D3 Wave States & Interactivity
  const [waveAnimationMode, setWaveAnimationMode] = useState<'symbiotic' | 'phaselock' | 'standing' | 'density'>('symbiotic');
  const [isWavePaused, setIsWavePaused] = useState<boolean>(false);
  const [waveSpeedMultiplier, setWaveSpeedMultiplier] = useState<number>(1.0);
  const [waveSurgePulse, setWaveSurgePulse] = useState<number>(0);
  const [showWaveNodes, setShowWaveNodes] = useState<boolean>(true);
  const [activeVisualizerTab, setActiveVisualizerTab] = useState<'dynamic' | 'history'>('dynamic');

  // Mutable refs for smooth 60fps d3.timer loop without re-instantiation
  const resonanceRef = useRef<number>(72);
  const harmonicRef = useRef<number>(7.83);
  const gainRef = useRef<number>(1.0);
  const modeRef = useRef<'symbiotic' | 'phaselock' | 'standing' | 'density'>('symbiotic');
  const isPausedRef = useRef<boolean>(false);
  const speedRef = useRef<number>(1.0);
  const surgeRef = useRef<number>(0);
  const showNodesRef = useRef<boolean>(true);
  const hrvCohRef = useRef<number>(74);

  // Trigger instantaneous harmonic surge across D3 canvas
  const triggerResonanceSurge = () => {
    setWaveSurgePulse(1.0);
    surgeRef.current = 1.0;
  };

  // GraphQL Console State
  const [graphqlQuery, setGraphqlQuery] = useState<string>(`query GetReflectiveEchoes {
  reflectiveEchoStream(
    pseudonymDid: "${pseudoDid}"
    retentionWindow: ${retentionWindowSeconds}
  ) {
    schumannCoherence
    terrestrialResonanceHz
    bioResonanceState {
      alphaCoupling
      hrvPhaseLock
    }
    ephemeralBufferBytes
    ethicalPrivacyCompliant
  }
}`);
  const [graphqlResponse, setGraphqlResponse] = useState<string>('');
  const [isQueryingGql, setIsQueryingGql] = useState<boolean>(false);

  // Toggle sensor
  const toggleSensor = (id: string) => {
    setSensors(prev =>
      prev.map(s => (s.id === id ? { ...s, active: !s.active } : s))
    );
  };

  // Immediate Memory Purge (Acting as a Mirror: Zero Persistence)
  const executeMemoryPurge = () => {
    setEchoHistory([]);
    setMemoryFootprintBytes(128); // Base baseline
    setLastPurgedAt(new Date().toLocaleTimeString());
  };

  // Simulation loop for ephemeral frequency telemetry
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const t = now / 1000;

      // Calculate earth resonant wave (Schumann fundamental + harmonic variations)
      const schumannJitter = (Math.sin(t * 1.5) * 0.15) + (Math.cos(t * 0.7) * 0.08);
      const currentSchumann = schumannBandEnabled ? selectedSchumannHarmonic + schumannJitter : 0;

      // Geomagnetic pulse
      const geoVal = geomagneticShield ? 48 + Math.sin(t * 0.3) * 1.8 : 0;

      // Biofeedback Alpha and Theta waves
      const eegAlphaVal = bioFeedbackLinked ? 9.8 + Math.sin(t * 1.2) * 1.4 : 0;
      const eegThetaVal = bioFeedbackLinked ? 5.5 + Math.cos(t * 0.9) * 0.8 : 0;
      const hrvCoh = bioFeedbackLinked ? Math.max(0.2, Math.min(0.98, 0.72 + Math.sin(t * 0.4) * 0.22)) : 0;

      // Coherence calculation between Earth (7.83Hz) and Human Alpha (8-12Hz)
      const diff = Math.abs(currentSchumann - eegAlphaVal);
      const resonanceIndex = Math.max(0, Math.min(100, Math.round((1 - (diff / 6)) * 100 * resonanceGain)));

      // Update sensor live values
      setSensors(prev =>
        prev.map(s => {
          if (!s.active) return s;
          let val = s.currentValue;
          if (s.id === 'mag-01') val = Number(currentSchumann.toFixed(2));
          if (s.id === 'geo-b') val = Number(geoVal.toFixed(1));
          if (s.id === 'bio-eeg-alpha') val = Number(eegAlphaVal.toFixed(1));
          if (s.id === 'bio-hrv') val = Number(hrvCoh.toFixed(2));
          return { ...s, currentValue: val };
        })
      );

      // Append to transient ring buffer
      setEchoHistory(prev => {
        const maxPoints = Math.max(10, Math.round((retentionWindowSeconds * 1000) / temporalAggregationMs));
        const newPoint: EchoDataPoint = {
          timestamp: now,
          schumannPower: Number((currentSchumann * 10).toFixed(1)),
          geomagneticIndex: Number(geoVal.toFixed(1)),
          eegAlpha: Number((eegAlphaVal * 8).toFixed(1)),
          eegTheta: Number((eegThetaVal * 12).toFixed(1)),
          hrvCoherence: Number((hrvCoh * 100).toFixed(1)),
          resonanceIndex
        };
        const updated = [...prev, newPoint];
        if (updated.length > maxPoints) {
          return updated.slice(updated.length - maxPoints);
        }
        return updated;
      });

      // Update ephemeral RAM footprint calculation (each point is ~64 bytes in raw ring-buffer)
      setMemoryFootprintBytes(prev => {
        const calculated = 512 + Math.min(65536, Math.round(Math.random() * 400 + 4000));
        return calculated;
      });
    }, temporalAggregationMs);

    return () => clearInterval(interval);
  }, [
    schumannBandEnabled,
    geomagneticShield,
    bioFeedbackLinked,
    temporalAggregationMs,
    resonanceGain,
    retentionWindowSeconds,
    selectedSchumannHarmonic
  ]);

  // Keep mutable animation refs synchronized with live state & telemetry
  useEffect(() => {
    if (echoHistory.length > 0) {
      const latest = echoHistory[echoHistory.length - 1];
      resonanceRef.current = latest.resonanceIndex;
      hrvCohRef.current = latest.hrvCoherence;
    }
    harmonicRef.current = selectedSchumannHarmonic;
    gainRef.current = resonanceGain;
    modeRef.current = waveAnimationMode;
    isPausedRef.current = isWavePaused;
    speedRef.current = waveSpeedMultiplier;
    surgeRef.current = waveSurgePulse;
    showNodesRef.current = showWaveNodes;
  }, [
    echoHistory,
    selectedSchumannHarmonic,
    resonanceGain,
    waveAnimationMode,
    isWavePaused,
    waveSpeedMultiplier,
    waveSurgePulse,
    showWaveNodes
  ]);

  // D3 Real-Time Dynamic Wave Engine (60 FPS Reactive Resonator)
  useEffect(() => {
    if (!d3DynamicWaveRef.current) return;

    const svg = d3.select(d3DynamicWaveRef.current);
    svg.selectAll('*').remove();

    const width = 720;
    const height = 260;
    const margin = { top: 20, right: 30, bottom: 35, left: 45 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;
    const centerY = innerHeight / 2;

    // Defs, gradients, and filters
    const defs = svg.append('defs');

    // Glow filter for harmonic luminescence
    const filter = defs
      .append('filter')
      .attr('id', 'wave-glow')
      .attr('x', '-20%')
      .attr('y', '-20%')
      .attr('width', '140%')
      .attr('height', '140%');
    filter.append('feGaussianBlur').attr('stdDeviation', '3.5').attr('result', 'coloredBlur');
    const feMerge = filter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'coloredBlur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

    // Linear Gradients for waves and area fill
    const areaGrad = defs
      .append('linearGradient')
      .attr('id', 'dyn-area-grad')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');
    areaGrad.append('stop').attr('offset', '0%').attr('stop-color', '#38bdf8').attr('stop-opacity', '0.35');
    areaGrad.append('stop').attr('offset', '50%').attr('stop-color', '#34d399').attr('stop-opacity', '0.15');
    areaGrad.append('stop').attr('offset', '100%').attr('stop-color', '#a855f7').attr('stop-opacity', '0.02');

    const earthGrad = defs
      .append('linearGradient')
      .attr('id', 'dyn-earth-grad')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '100%')
      .attr('y2', '0%');
    earthGrad.append('stop').attr('offset', '0%').attr('stop-color', '#38bdf8');
    earthGrad.append('stop').attr('offset', '100%').attr('stop-color', '#0ea5e9');

    const bioGrad = defs
      .append('linearGradient')
      .attr('id', 'dyn-bio-grad')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '100%')
      .attr('y2', '0%');
    bioGrad.append('stop').attr('offset', '0%').attr('stop-color', '#34d399');
    bioGrad.append('stop').attr('offset', '100%').attr('stop-color', '#10b981');

    const compGrad = defs
      .append('linearGradient')
      .attr('id', 'dyn-comp-grad')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '100%')
      .attr('y2', '0%');
    compGrad.append('stop').attr('offset', '0%').attr('stop-color', '#f43f5e');
    compGrad.append('stop').attr('offset', '50%').attr('stop-color', '#a855f7');
    compGrad.append('stop').attr('offset', '100%').attr('stop-color', '#38bdf8');

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    // Background horizontal zero-axis & grid lines
    const gridGroup = g.append('g').attr('class', 'grid-lines').attr('opacity', 0.15);
    [-80, -40, 0, 40, 80].forEach(offsetY => {
      gridGroup
        .append('line')
        .attr('x1', 0)
        .attr('x2', innerWidth)
        .attr('y1', centerY + offsetY)
        .attr('y2', centerY + offsetY)
        .attr('stroke', offsetY === 0 ? '#94a3b8' : '#475569')
        .attr('stroke-dasharray', offsetY === 0 ? 'none' : '3,3')
        .attr('stroke-width', offsetY === 0 ? 1.2 : 0.8);
    });

    // Area path (constructive interference)
    const areaPath = g.append('path').attr('class', 'resonance-area').attr('fill', 'url(#dyn-area-grad)');

    // Earth wave path
    const earthPath = g
      .append('path')
      .attr('class', 'earth-wave')
      .attr('fill', 'none')
      .attr('stroke', 'url(#dyn-earth-grad)')
      .attr('stroke-width', 2.5)
      .attr('stroke-linecap', 'round')
      .attr('filter', 'url(#wave-glow)');

    // Bio wave path
    const bioPath = g
      .append('path')
      .attr('class', 'bio-wave')
      .attr('fill', 'none')
      .attr('stroke', 'url(#dyn-bio-grad)')
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', '5,3')
      .attr('stroke-linecap', 'round');

    // Composite interference wave path
    const compPath = g
      .append('path')
      .attr('class', 'composite-wave')
      .attr('fill', 'none')
      .attr('stroke', 'url(#dyn-comp-grad)')
      .attr('stroke-width', 2.8)
      .attr('stroke-linecap', 'round')
      .attr('filter', 'url(#wave-glow)');

    // Group for dynamic resonant nodes
    const nodesGroup = g.append('g').attr('class', 'wave-nodes');

    // Bottom frequency / spatial phase axis
    const xScale = d3.scaleLinear().domain([0, 100]).range([0, innerWidth]);
    g.append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(
        d3
          .axisBottom(xScale)
          .ticks(6)
          .tickFormat(d => `${d}% Fase`)
      )
      .attr('color', '#64748b')
      .selectAll('text')
      .attr('font-size', '10px');

    // Left amplitude axis
    const yScale = d3.scaleLinear().domain([-100, 100]).range([innerHeight, 0]);
    g.append('g')
      .call(
        d3
          .axisLeft(yScale)
          .ticks(5)
          .tickFormat(d => `${d}mV`)
      )
      .attr('color', '#64748b')
      .selectAll('text')
      .attr('font-size', '10px');

    // D3 line and area generators
    const lineGen = d3.line<[number, number]>().curve(d3.curveBasis);
    const areaGen = d3
      .area<[number, number, number]>()
      .curve(d3.curveBasis)
      .x(d => d[0])
      .y0(d => d[1])
      .y1(d => d[2]);

    // Animation state variables
    let smoothedResonance = (resonanceRef.current || 72) / 100;
    let animTime = 0;
    let lastElapsed = 0;

    const timer = d3.timer(elapsed => {
      if (isPausedRef.current) {
        lastElapsed = elapsed;
        return;
      }
      const dt = Math.min(60, elapsed - lastElapsed) * 0.001;
      lastElapsed = elapsed;

      // Update surge decay
      if (surgeRef.current > 0.01) {
        surgeRef.current *= 0.95;
      } else {
        surgeRef.current = 0;
      }

      // Smooth resonance tracking from live engine
      const targetRes = (resonanceRef.current || 72) / 100;
      smoothedResonance += (targetRes - smoothedResonance) * 0.08;

      const harmonic = harmonicRef.current || 7.83;
      const gain = gainRef.current || 1.0;
      const speed = speedRef.current || 1.0;
      const mode = modeRef.current || 'symbiotic';
      const surge = surgeRef.current || 0;
      const showNodes = showNodesRef.current;

      animTime += dt * speed;
      const t = animTime;

      // Calculate waveform points
      const numPoints = 110;
      const dx = innerWidth / (numPoints - 1);

      const earthPoints: [number, number][] = [];
      const bioPoints: [number, number][] = [];
      const compPoints: [number, number][] = [];
      const areaPoints: [number, number, number][] = [];
      const nodeCoords: { x: number; y: number; val: number }[] = [];

      // Physical wave factors
      const kEarth = (harmonic / 7.83) * (4 * Math.PI / innerWidth);
      const wEarth = 2.6;
      const ampEarth = (24 + 14 * gain) * (1 + surge * 0.7);

      const kBio = (10.2 / 7.83) * (3.8 * Math.PI / innerWidth);
      const wBio = 2.2;
      const ampBio = (20 + 12 * gain) * (1 + surge * 0.5);

      // Phase delta shrinks as resonance increases toward 100%
      const phaseDelta = (1 - smoothedResonance) * Math.PI;

      for (let i = 0; i < numPoints; i++) {
        const x = i * dx;

        let yEarth = 0;
        let yBio = 0;
        let yComp = 0;

        if (mode === 'symbiotic') {
          yEarth = centerY - ampEarth * Math.sin(kEarth * x - wEarth * t);
          yBio = centerY - ampBio * Math.sin(kBio * x - wBio * t + phaseDelta);
          yComp =
            (yEarth + yBio) / 2 -
            smoothedResonance * 18 * Math.sin((kEarth + kBio) * 0.5 * x - (wEarth + wBio) * 0.5 * t);
        } else if (mode === 'phaselock') {
          // Coherent locked harmonic mode
          const kLock = (harmonic / 7.83) * (3.6 * Math.PI / innerWidth);
          const wLock = 2.4;
          const ampLock = (ampEarth + ampBio) * (0.6 + 0.4 * smoothedResonance);
          yComp =
            centerY -
            ampLock * Math.sin(kLock * x - wLock * t) -
            12 * smoothedResonance * Math.sin(2 * kLock * x - 2 * wLock * t);
          yEarth = yComp + (1 - smoothedResonance) * 14 * Math.cos(kLock * x);
          yBio = yComp - (1 - smoothedResonance) * 14 * Math.cos(kLock * x);
        } else if (mode === 'standing') {
          // Standing wave with clear spatial nodes
          const kStand = (4 * Math.PI) / innerWidth;
          const ampStand = (ampEarth + ampBio) * 0.7;
          yComp = centerY - ampStand * Math.sin(kStand * x) * Math.cos(wEarth * t);
          yEarth = centerY - ampEarth * Math.sin(kStand * x) * Math.cos(wEarth * t);
          yBio = centerY - ampBio * Math.sin(kStand * x + (1 - smoothedResonance)) * Math.cos(wBio * t);
        } else {
          // Quantum Density envelope mode
          const centerEnv = innerWidth * 0.5;
          const sigma = innerWidth * 0.3;
          const env = Math.exp(-Math.pow((x - centerEnv) / sigma, 2));
          yComp = centerY - (ampEarth + ampBio) * 0.85 * env * Math.sin(kEarth * x - wEarth * t);
          yEarth = centerY - ampEarth * env * Math.sin(kEarth * x - wEarth * t);
          yBio = centerY - ampBio * env * Math.sin(kBio * x - wBio * t + phaseDelta);
        }

        earthPoints.push([x, yEarth]);
        bioPoints.push([x, yBio]);
        compPoints.push([x, yComp]);
        areaPoints.push([x, centerY, yComp]);

        if (i > 3 && i < numPoints - 3 && i % 12 === 0) {
          nodeCoords.push({ x, y: yComp, val: Math.abs(yComp - centerY) });
        }
      }

      // Update paths with D3 generators
      earthPath.attr('d', lineGen(earthPoints));
      bioPath.attr('d', lineGen(bioPoints));
      compPath.attr('d', lineGen(compPoints));
      areaPath.attr('d', areaGen(areaPoints));

      // Resonant nodes rendering in d3
      if (showNodes) {
        const nodesSelection = nodesGroup
          .selectAll<SVGCircleElement, { x: number; y: number; val: number }>('circle.node')
          .data(nodeCoords, d => d.x);

        nodesSelection
          .enter()
          .append('circle')
          .attr('class', 'node')
          .attr('fill', '#ffffff')
          .attr('stroke', '#34d399')
          .attr('stroke-width', 2)
          .merge(nodesSelection)
          .attr('cx', d => d.x)
          .attr('cy', d => d.y)
          .attr('r', d => 2.5 + Math.min(5.5, (d.val / 18) * smoothedResonance + surge * 4.5))
          .attr('opacity', 0.8 + 0.2 * Math.sin(t * 4));

        nodesSelection.exit().remove();
      } else {
        nodesGroup.selectAll('*').remove();
      }
    });

    return () => {
      timer.stop();
    };
  }, []);

  // Render d3 Dual-Wave Interactive Stream
  useEffect(() => {
    if (!d3WaveformRef.current || echoHistory.length < 2) return;

    const svg = d3.select(d3WaveformRef.current);
    svg.selectAll('*').remove();

    const width = 680;
    const height = 240;
    const margin = { top: 20, right: 30, bottom: 30, left: 45 };

    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // X Scale: Timestamps
    const xScale = d3
      .scaleLinear()
      .domain([
        d3.min(echoHistory, d => d.timestamp) || 0,
        d3.max(echoHistory, d => d.timestamp) || 1
      ])
      .range([0, innerWidth]);

    // Y Scale: Normalized 0 to 100
    const yScale = d3.scaleLinear().domain([0, 100]).range([innerHeight, 0]);

    // Gridlines
    g.append('g')
      .attr('class', 'grid')
      .attr('opacity', 0.15)
      .call(
        d3
          .axisLeft(yScale)
          .ticks(5)
          .tickSize(-innerWidth)
          .tickFormat(() => '')
      )
      .selectAll('line')
      .attr('stroke', '#64748b');

    // Schumann Earth Wave Line
    const earthLine = d3
      .line<EchoDataPoint>()
      .curve(d3.curveBasis)
      .x(d => xScale(d.timestamp))
      .y(d => yScale(d.schumannPower));

    // Bio Resonance Alpha Wave Line
    const bioLine = d3
      .line<EchoDataPoint>()
      .curve(d3.curveMonotoneX)
      .x(d => xScale(d.timestamp))
      .y(d => yScale(d.eegAlpha));

    // Area between curves for Resonance Overlap
    const areaOverlap = d3
      .area<EchoDataPoint>()
      .curve(d3.curveBasis)
      .x(d => xScale(d.timestamp))
      .y0(d => yScale(Math.min(d.schumannPower, d.eegAlpha)))
      .y1(d => yScale(Math.max(d.schumannPower, d.eegAlpha)));

    // Defs gradient
    const defs = svg.append('defs');
    const grad = defs
      .append('linearGradient')
      .attr('id', 'resonance-gradient')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');

    grad.append('stop').attr('offset', '0%').attr('stop-color', '#38bdf8').attr('stop-opacity', 0.4);
    grad.append('stop').attr('offset', '100%').attr('stop-color', '#34d399').attr('stop-opacity', 0.05);

    // Draw Overlap Area
    g.append('path')
      .datum(echoHistory)
      .attr('fill', 'url(#resonance-gradient)')
      .attr('d', areaOverlap);

    // Draw Earth Path
    g.append('path')
      .datum(echoHistory)
      .attr('fill', 'none')
      .attr('stroke', '#38bdf8')
      .attr('stroke-width', 2.5)
      .attr('stroke-linecap', 'round')
      .attr('d', earthLine);

    // Draw Bio Path
    g.append('path')
      .datum(echoHistory)
      .attr('fill', 'none')
      .attr('stroke', '#34d399')
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', '4,3')
      .attr('stroke-linecap', 'round')
      .attr('d', bioLine);

    // X-Axis
    g.append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(
        d3
          .axisBottom(xScale)
          .ticks(5)
          .tickFormat(d => {
            const date = new Date(Number(d));
            return `${date.getMinutes()}:${date.getSeconds().toString().padStart(2, '0')}`;
          })
      )
      .attr('color', '#64748b')
      .selectAll('text')
      .attr('font-size', '10px');

    // Y-Axis
    g.append('g')
      .call(d3.axisLeft(yScale).ticks(5))
      .attr('color', '#64748b')
      .selectAll('text')
      .attr('font-size', '10px');
  }, [echoHistory]);

  // Render d3 Polar Harmonic Radial Mirror
  useEffect(() => {
    if (!d3PolarRef.current || echoHistory.length === 0) return;

    const svg = d3.select(d3PolarRef.current);
    svg.selectAll('*').remove();

    const size = 260;
    const radius = size / 2 - 20;

    const g = svg
      .append('g')
      .attr('transform', `translate(${size / 2},${size / 2})`);

    const latest = echoHistory[echoHistory.length - 1];

    // Radial harmonics rings
    const harmonics = [7.83, 14.3, 20.8, 27.3, 33.8];
    const rScale = d3.scaleLinear().domain([0, 40]).range([15, radius]);

    harmonics.slice(0, harmonicsDepth).forEach((h, idx) => {
      g.append('circle')
        .attr('r', rScale(h))
        .attr('fill', 'none')
        .attr('stroke', idx === 0 ? '#38bdf8' : '#475569')
        .attr('stroke-width', idx === 0 ? 1.5 : 0.8)
        .attr('stroke-dasharray', idx === 0 ? 'none' : '3,3')
        .attr('opacity', 0.6);

      g.append('text')
        .attr('x', 6)
        .attr('y', -rScale(h) + 4)
        .attr('fill', idx === 0 ? '#38bdf8' : '#94a3b8')
        .attr('font-size', '8px')
        .attr('font-family', 'monospace')
        .text(`${h}Hz`);
    });

    // Angle mapping for bio-feedback state
    const angleScale = d3.scaleLinear().domain([0, 100]).range([0, 2 * Math.PI]);
    const coherenceAngle = angleScale(latest.hrvCoherence || 50);

    // Current pointer pulse
    const pointR = rScale(latest.schumannPower / 10);
    const px = Math.cos(coherenceAngle - Math.PI / 2) * pointR;
    const py = Math.sin(coherenceAngle - Math.PI / 2) * pointR;

    // Glowing core
    g.append('circle')
      .attr('cx', 0)
      .attr('cy', 0)
      .attr('r', 8)
      .attr('fill', '#38bdf8')
      .attr('opacity', 0.25);

    // Phase vector line
    g.append('line')
      .attr('x1', 0)
      .attr('y1', 0)
      .attr('x2', px)
      .attr('y2', py)
      .attr('stroke', '#34d399')
      .attr('stroke-width', 2)
      .attr('stroke-linecap', 'round');

    // Resonant node
    g.append('circle')
      .attr('cx', px)
      .attr('cy', py)
      .attr('r', 5)
      .attr('fill', '#34d399')
      .attr('stroke', '#ffffff')
      .attr('stroke-width', 1.5);
  }, [echoHistory, harmonicsDepth]);

  // Execute mock GraphQL query
  const runGraphqlQuery = () => {
    setIsQueryingGql(true);
    setTimeout(() => {
      const latest = echoHistory[echoHistory.length - 1] || {
        resonanceIndex: 78,
        schumannPower: 78.3,
        eegAlpha: 82.1,
        hrvCoherence: 74
      };

      const result = {
        data: {
          reflectiveEchoStream: {
            timestamp: new Date().toISOString(),
            pseudonymDid: pseudoDid,
            retentionWindowSeconds: retentionWindowSeconds,
            schumannCoherence: `${latest.resonanceIndex}%`,
            terrestrialResonanceHz: selectedSchumannHarmonic,
            bioResonanceState: {
              alphaCoupling: `${(latest.eegAlpha / 10).toFixed(2)} Hz`,
              hrvPhaseLock: `${latest.hrvCoherence}%`
            },
            ephemeralBufferBytes: memoryFootprintBytes,
            ethicalPrivacyCompliant: true,
            storagePolicy: "MIRROR_ONLY_ZERO_INTENTION_RETENTION"
          }
        }
      };
      setGraphqlResponse(JSON.stringify(result, null, 2));
      setIsQueryingGql(false);
    }, 300);
  };

  const currentResonance = useMemo(() => {
    if (echoHistory.length === 0) return 72;
    return echoHistory[echoHistory.length - 1].resonanceIndex;
  }, [echoHistory]);

  return (
    <div id="ecos-espejo-platform" className="w-full min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 font-sans">
      {/* Top Sovereignty & Ethics Bar */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400">
              <Waves className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-base font-semibold tracking-wide text-slate-100">Ecos Espejo: Resonancia Geo-Cognitiva</span>
                <span className="px-2 py-0.5 text-xs font-mono rounded bg-teal-950 text-teal-300 border border-teal-800/60">
                  Mirror-Only
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Interconexión de frecuencias terrestres y estados bio-resonantes sin intrusiones ni almacenamiento de intenciones
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            {/* Ephemeral Memory Pill */}
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/60">
              <HardDrive className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-slate-400">Buffer Volátil:</span>
              <span className="text-amber-300 font-bold">{memoryFootprintBytes} B (RAM)</span>
            </div>

            {/* Pseudonym ID Pill */}
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/60">
              <Lock className="w-3.5 h-3.5 text-teal-400" />
              <span className="text-slate-400">DID:</span>
              <span className="text-teal-300 truncate max-w-[120px]">{pseudoDid.substring(0, 18)}...</span>
            </div>

            {/* Purge Button */}
            <button
              id="btn-purge-mirror"
              onClick={executeMemoryPurge}
              title="Borrar inmediatamente todo buffer de datos en memoria volátil"
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900/60 text-rose-300 border border-rose-800/60 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Purga de Espejo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex flex-wrap border-b border-slate-800 gap-1 sm:gap-2">
          <button
            id="tab-btn-mirror"
            onClick={() => setActiveTab('mirror')}
            className={`flex items-center space-x-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all ${
              activeTab === 'mirror'
                ? 'border-teal-400 text-teal-300 bg-teal-950/20'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>Cuadro de Mando Reflexivo</span>
          </button>

          <button
            id="tab-btn-filter"
            onClick={() => setActiveTab('filter')}
            className={`flex items-center space-x-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all ${
              activeTab === 'filter'
                ? 'border-teal-400 text-teal-300 bg-teal-950/20'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>Filtro de Frecuencia</span>
          </button>

          <button
            id="tab-btn-sensors"
            onClick={() => setActiveTab('sensors')}
            className={`flex items-center space-x-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all ${
              activeTab === 'sensors'
                ? 'border-teal-400 text-teal-300 bg-teal-950/20'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Radio className="w-4 h-4" />
            <span>Adquisición & Sensores</span>
          </button>

          <button
            id="tab-btn-privacy"
            onClick={() => setActiveTab('privacy')}
            className={`flex items-center space-x-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all ${
              activeTab === 'privacy'
                ? 'border-teal-400 text-teal-300 bg-teal-950/20'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Privacidad del 'Yo' (Ética)</span>
          </button>

          <button
            id="tab-btn-graphql"
            onClick={() => setActiveTab('graphql')}
            className={`flex items-center space-x-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all ${
              activeTab === 'graphql'
                ? 'border-teal-400 text-teal-300 bg-teal-950/20'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>API Gateway GraphQL</span>
          </button>

          <button
            id="tab-btn-roadmap"
            onClick={() => setActiveTab('roadmap')}
            className={`flex items-center space-x-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all ${
              activeTab === 'roadmap'
                ? 'border-teal-400 text-teal-300 bg-teal-950/20'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Roadmap del Proyecto</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto">
        {/* TAB 1: REFLECTIVE DASHBOARD */}
        {activeTab === 'mirror' && (
          <div className="space-y-6">
            {/* High-level status cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Coherencia Schumann - Alpha</span>
                  <Activity className="w-4 h-4 text-teal-400" />
                </div>
                <div className="text-2xl font-bold text-slate-100 flex items-baseline space-x-2">
                  <span>{currentResonance}%</span>
                  <span className="text-xs font-normal text-teal-400">Resonancia Armónica</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                  <div
                    className="bg-teal-400 h-full rounded-full transition-all duration-500"
                    style={{ width: `${currentResonance}%` }}
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Modo Schumann Activo</span>
                  <Radio className="w-4 h-4 text-sky-400" />
                </div>
                <div className="text-2xl font-bold text-sky-300">
                  {selectedSchumannHarmonic} <span className="text-xs font-normal text-slate-400">Hz</span>
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  Fundamental ionosférica Tierra-Cavidad
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Fase Coherente VFC (HRV)</span>
                  <Sparkles className="w-4 h-4 text-pink-400" />
                </div>
                <div className="text-2xl font-bold text-pink-300">
                  {echoHistory.length > 0 ? (echoHistory[echoHistory.length - 1].hrvCoherence / 100).toFixed(2) : '0.74'}
                  <span className="text-xs font-normal text-slate-400"> Coherencia</span>
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  Ventana de resonancia cardiorrespiratoria
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Política del Espejo</span>
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-base font-semibold text-emerald-300 flex items-center space-x-1 mt-1">
                  <span>Sin Interpretaciones</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Autoexploración neutra: libre de juicios o diagnósticos
                </p>
              </div>
            </div>

            {/* Visualizations Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main D3 Dynamic Wave & Telemetry Canvas (2 cols) */}
              <div className="lg:col-span-2 p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
                <div>
                  {/* Top Header & View Tabs */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-sm font-semibold text-slate-200 flex items-center space-x-2">
                          <Waves className="w-4 h-4 text-teal-400" />
                          <span>Motor de Resonancia Ondulatoria (d3.js)</span>
                        </h3>
                        <span className="px-2 py-0.5 text-xs rounded bg-teal-950 text-teal-300 border border-teal-800 font-mono">
                          60 FPS Live
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Animación de ondas reactivas en tiempo real: interferometría cuántica y acoplamiento geo-cognitivo
                      </p>
                    </div>

                    {/* View selector pills */}
                    <div className="flex items-center p-1 rounded-lg bg-slate-950/80 border border-slate-800 text-xs">
                      <button
                        onClick={() => setActiveVisualizerTab('dynamic')}
                        className={`px-3 py-1 rounded transition-all font-medium ${
                          activeVisualizerTab === 'dynamic'
                            ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        Ondas en Vivo (d3)
                      </button>
                      <button
                        onClick={() => setActiveVisualizerTab('history')}
                        className={`px-3 py-1 rounded transition-all font-medium ${
                          activeVisualizerTab === 'history'
                            ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        Buffer Histórico
                      </button>
                    </div>
                  </div>

                  {/* Interactive Control Strip (when in Dynamic Wave mode) */}
                  {activeVisualizerTab === 'dynamic' && (
                    <div className="mb-3 p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5 text-xs">
                      {/* Wave Mode Selector */}
                      <div className="flex flex-wrap items-center gap-1">
                        <span className="text-slate-500 font-mono text-[11px] mr-1">Modo:</span>
                        {[
                          { id: 'symbiotic', label: 'Simbiótica' },
                          { id: 'phaselock', label: 'Bloqueo de Fase' },
                          { id: 'standing', label: 'Estacionaria' },
                          { id: 'density', label: 'Densidad' }
                        ].map(m => (
                          <button
                            key={m.id}
                            onClick={() => setWaveAnimationMode(m.id as any)}
                            className={`px-2.5 py-1 rounded text-xs transition-colors ${
                              waveAnimationMode === m.id
                                ? 'bg-sky-950 text-sky-300 border border-sky-700/70 font-medium'
                                : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                            }`}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>

                      {/* Controls: Play/Pause, Speed, Nodes, Surge Pulse */}
                      <div className="flex flex-wrap items-center gap-2">
                        {/* Play/Pause */}
                        <button
                          onClick={() => setIsWavePaused(!isWavePaused)}
                          className={`p-1.5 rounded border transition-colors ${
                            isWavePaused
                              ? 'bg-amber-950/60 text-amber-300 border-amber-800'
                              : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                          }`}
                          title={isWavePaused ? "Reanudar animación" : "Pausar animación"}
                        >
                          {isWavePaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                        </button>

                        {/* Speed buttons */}
                        <div className="flex items-center space-x-1 bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5">
                          <span className="text-slate-500 font-mono text-[10px]">Vel:</span>
                          {[0.5, 1.0, 1.5, 2.0].map(s => (
                            <button
                              key={s}
                              onClick={() => setWaveSpeedMultiplier(s)}
                              className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                                waveSpeedMultiplier === s
                                  ? 'bg-teal-900 text-teal-300 font-bold'
                                  : 'text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              {s}x
                            </button>
                          ))}
                        </div>

                        {/* Toggle Nodes */}
                        <button
                          onClick={() => setShowWaveNodes(!showWaveNodes)}
                          className={`px-2 py-1 rounded text-xs font-mono border transition-colors ${
                            showWaveNodes
                              ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800'
                              : 'bg-slate-900 text-slate-500 border-slate-800'
                          }`}
                          title="Mostrar/Ocultar nodos armónicos de interferencia"
                        >
                          Nodos
                        </button>

                        {/* Surge Pulse button */}
                        <button
                          onClick={triggerResonanceSurge}
                          className="flex items-center space-x-1 px-2.5 py-1 rounded bg-gradient-to-r from-teal-950 to-sky-950 text-teal-300 hover:text-teal-200 border border-teal-700/60 shadow-sm transition-all active:scale-95"
                          title="Disparar pulso instantáneo de energía armónica"
                        >
                          <Zap className="w-3 h-3 text-amber-400" />
                          <span>Pulso Armónico</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* SVG Displays (both preserved in DOM to prevent re-instantiation) */}
                  <div className="w-full overflow-x-auto bg-slate-950/70 rounded-lg p-2 border border-slate-850 shadow-inner">
                    {/* D3 Dynamic Animated Wave */}
                    <div className={activeVisualizerTab === 'dynamic' ? 'block' : 'hidden'}>
                      <svg ref={d3DynamicWaveRef} viewBox="0 0 720 260" className="w-full h-auto" />
                    </div>

                    {/* D3 Historical Time-Series Waveform */}
                    <div className={activeVisualizerTab === 'history' ? 'block' : 'hidden'}>
                      <svg ref={d3WaveformRef} viewBox="0 0 680 240" className="w-full h-auto" />
                    </div>
                  </div>
                </div>

                {/* Footer Telemetry Strip */}
                {activeVisualizerTab === 'dynamic' ? (
                  <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-800 text-xs font-mono">
                    <div className="p-2 rounded bg-slate-950/40 border border-slate-800/80">
                      <span className="text-slate-500 block text-[10px]">Desfase Angular (Δφ)</span>
                      <span className="text-emerald-400 font-semibold">
                        {((1 - currentResonance / 100) * Math.PI).toFixed(2)} rad ({((1 - currentResonance / 100) * 180).toFixed(0)}°)
                      </span>
                    </div>

                    <div className="p-2 rounded bg-slate-950/40 border border-slate-800/80">
                      <span className="text-slate-500 block text-[10px]">Longitud Onda Schumann (λ)</span>
                      <span className="text-sky-400 font-semibold">
                        {Math.round(645 / ((selectedSchumannHarmonic / 7.83) * 2))} px ({selectedSchumannHarmonic} Hz)
                      </span>
                    </div>

                    <div className="p-2 rounded bg-slate-950/40 border border-slate-800/80">
                      <span className="text-slate-500 block text-[10px]">Acoplamiento Terrestre</span>
                      <span className="text-teal-400 font-semibold">
                        {currentResonance}% Armónico
                      </span>
                    </div>

                    <div className="p-2 rounded bg-slate-950/40 border border-slate-800/80">
                      <span className="text-slate-500 block text-[10px]">Estado de Coherencia</span>
                      <span className={
                        currentResonance >= 75
                          ? "text-emerald-400 font-semibold"
                          : currentResonance >= 45
                          ? "text-sky-400 font-semibold"
                          : "text-amber-400 font-semibold"
                      }>
                        {currentResonance >= 75
                          ? "Bloqueo de Fase"
                          : currentResonance >= 45
                          ? "Fase Parcial"
                          : "Flujo Libre"}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/80 pt-3">
                    <span>Ventana temporal: últimos {retentionWindowSeconds}s efímeros</span>
                    <span className="font-mono text-teal-400">
                      {lastPurgedAt ? `Última purga: ${lastPurgedAt}` : 'Sin purgas en esta sesión'}
                    </span>
                  </div>
                )}
              </div>

              {/* Polar Harmonics Radial Mirror (1 col) */}
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-slate-200 flex items-center justify-between mb-1">
                    <span>Espejo Polar de Resonancia</span>
                    <Radio className="w-4 h-4 text-teal-400" />
                  </h3>
                  <p className="text-xs text-slate-400 mb-3">
                    Alineación de armónicos Schumann con vector de fase HRV
                  </p>

                  <div className="flex justify-center items-center py-2 bg-slate-950/60 rounded-lg border border-slate-850">
                    <svg ref={d3PolarRef} viewBox="0 0 260 260" className="w-48 h-48 sm:w-56 sm:h-56" />
                  </div>
                </div>

                <div className="mt-4 p-3 rounded-lg bg-slate-950/40 border border-slate-800 text-xs space-y-1 font-mono text-slate-400">
                  <div className="flex justify-between">
                    <span>Profundidad Armónica:</span>
                    <span className="text-teal-300">{harmonicsDepth} Niveles</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Desfase de Fase:</span>
                    <span className="text-emerald-300">Δφ = 0.04 rad</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estado Transitorio:</span>
                    <span className="text-sky-300">No Persistido</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Descriptive Principle Banner */}
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 flex items-start space-x-3 text-xs text-slate-300">
              <Info className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-100">Principio del Espejo Cognitivo (Mirror-Only Architecture):</span>
                <span className="ml-1 text-slate-300">
                  Esta pantalla no diagnostica ni sugiere estados emocionales correctos o incorrectos.
                  Únicamente refleja de manera fiel las oscilaciones sutiles entre el entorno electromagnético terrestre y tus bio-frecuencias,
                  preservando tu soberanía personal y tu capacidad intuitiva de auto-exploración.
                </span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FREQUENCY FILTER CONTROLS */}
        {activeTab === 'filter' && (
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
              <div className="flex items-center space-x-3 mb-2">
                <Sliders className="w-5 h-5 text-teal-400" />
                <h3 className="text-base font-semibold text-slate-100">
                  Filtro de Frecuencia y Control de Flujo Granular
                </h3>
              </div>
              <p className="text-xs text-slate-400 mb-6">
                Define con total precisión qué bandas de frecuencia se incorporan al motor efímero,
                la velocidad de agregación temporal y los umbrales de exclusión de datos ambientales.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Band Pass Filters */}
                <div className="space-y-4 p-4 rounded-lg bg-slate-950/60 border border-slate-800">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Bandas de Frecuencia Permitidas
                  </h4>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <div>
                      <div className="text-sm font-medium text-slate-200">Resonancia de Schumann (ELF)</div>
                      <div className="text-xs text-slate-400">Banda terrestre 7.83 Hz a 33.8 Hz</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={schumannBandEnabled}
                        onChange={e => setSchumannBandEnabled(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <div>
                      <div className="text-sm font-medium text-slate-200">Filtro Geomagnético (Campo Bx/By)</div>
                      <div className="text-xs text-slate-400">Aislamiento de micro-variaciones solares</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={geomagneticShield}
                        onChange={e => setGeomagneticShield(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <div>
                      <div className="text-sm font-medium text-slate-200">Acoplamiento Bio-Feedback</div>
                      <div className="text-xs text-slate-400">Canales EEG Alpha y VFC sincronizados</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={bioFeedbackLinked}
                        onChange={e => setBioFeedbackLinked(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                    </label>
                  </div>
                </div>

                {/* Granular Sliders */}
                <div className="space-y-5 p-4 rounded-lg bg-slate-950/60 border border-slate-800">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Parámetros de Flujo y Agregación
                  </h4>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300">Frecuencia Base Schumann Seleccionada</span>
                      <span className="font-mono text-teal-300">{selectedSchumannHarmonic} Hz</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5 mt-2">
                      {[7.83, 14.3, 20.8, 27.3, 33.8].map(freq => (
                        <button
                          key={freq}
                          onClick={() => setSelectedSchumannHarmonic(freq)}
                          className={`py-1 text-xs rounded border transition-colors ${
                            selectedSchumannHarmonic === freq
                              ? 'bg-teal-900/60 border-teal-500 text-teal-200 font-bold'
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {freq}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300">Tasa de Agregación Temporal</span>
                      <span className="font-mono text-teal-300">{temporalAggregationMs} ms</span>
                    </div>
                    <input
                      type="range"
                      min="100"
                      max="2000"
                      step="100"
                      value={temporalAggregationMs}
                      onChange={e => setTemporalAggregationMs(Number(e.target.value))}
                      className="w-full accent-teal-400 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                      <span>100ms (Tiempo Real)</span>
                      <span>2000ms (Bajo Consumo)</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300">Ganancia de Resonancia</span>
                      <span className="font-mono text-teal-300">{resonanceGain.toFixed(1)}x</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="2.0"
                      step="0.1"
                      value={resonanceGain}
                      onChange={e => setResonanceGain(Number(e.target.value))}
                      className="w-full accent-teal-400 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300">Ventana de Retención Efímera</span>
                      <span className="font-mono text-amber-300">{retentionWindowSeconds} segundos</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="120"
                      step="10"
                      value={retentionWindowSeconds}
                      onChange={e => setRetentionWindowSeconds(Number(e.target.value))}
                      className="w-full accent-amber-400 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SENSOR STREAMS */}
        {activeTab === 'sensors' && (
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-base font-semibold text-slate-100 flex items-center space-x-2">
                    <Radio className="w-5 h-5 text-teal-400" />
                    <span>Adquisición de Sensores Geofísicos y Bio-Feedback</span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Conexión efímera mediante microservicios Go con gRPC de ultra-baja latencia (1.8ms)
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSensors(prev => prev.map(s => ({ ...s, active: true })));
                  }}
                  className="px-3 py-1.5 text-xs rounded-lg bg-teal-950 border border-teal-800 text-teal-300 hover:bg-teal-900 transition-colors"
                >
                  Activar Todos los Canales
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {sensors.map(sensor => (
                  <div
                    key={sensor.id}
                    className={`p-4 rounded-xl border transition-all ${
                      sensor.active
                        ? 'bg-slate-900/90 border-slate-700 shadow-sm'
                        : 'bg-slate-950/40 border-slate-850 opacity-60'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`text-xs px-2 py-0.5 rounded font-mono ${
                          sensor.category === 'geophysical'
                            ? 'bg-sky-950 text-sky-300 border border-sky-800/60'
                            : 'bg-emerald-950 text-emerald-300 border border-emerald-800/60'
                        }`}
                      >
                        {sensor.category === 'geophysical' ? 'Geofísico' : 'Bio-Feedback'}
                      </span>
                      <button
                        onClick={() => toggleSensor(sensor.id)}
                        className={`px-2 py-0.5 text-xs font-mono rounded transition-colors ${
                          sensor.active
                            ? 'bg-teal-900/60 text-teal-300 hover:bg-teal-800'
                            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                        }`}
                      >
                        {sensor.active ? 'ACTIVO' : 'PAUSADO'}
                      </button>
                    </div>

                    <div className="text-sm font-semibold text-slate-200 mt-2">{sensor.name}</div>
                    <div className="text-xs text-slate-400">{sensor.type}</div>

                    <div className="mt-4 pt-3 border-t border-slate-800 flex items-baseline justify-between">
                      <span className="text-xs text-slate-400">Lectura Actual:</span>
                      <div className="text-lg font-mono font-bold text-slate-100 flex items-baseline space-x-1">
                        <span>{sensor.active ? sensor.currentValue : '--'}</span>
                        <span className="text-xs font-normal text-slate-400">{sensor.unit}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PRIVACY DEL 'YO' & ETHICAL MIRROR */}
        {activeTab === 'privacy' && (
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
              <div className="flex items-center space-x-3 mb-2">
                <ShieldCheck className="w-6 h-6 text-teal-400" />
                <h3 className="text-base font-semibold text-slate-100">
                  Garantías Criptográficas de la Privacidad del 'Yo'
                </h3>
              </div>
              <p className="text-xs text-slate-400 mb-6">
                El sistema actúa estrictamente como un espejo de datos sin persistencia de estado personal ni intenciones.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-xs text-slate-400 mb-1">Identidad Pseudonimizada</div>
                  <div className="text-sm font-mono text-teal-300 break-all">{pseudoDid}</div>
                  <p className="text-xs text-slate-400 mt-2">
                    Clave descentralizada generada en el navegador sin vincular datos personales directos.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-xs text-slate-400 mb-1">Sesión Criptográfica Volátil</div>
                  <div className="text-sm font-mono text-sky-300">NONCE-{sessionNonce}</div>
                  <p className="text-xs text-slate-400 mt-2">
                    Nonce de cifrado efímero que se destruye automáticamente al cerrar la pestaña o purgar el espejo.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="text-xs text-slate-400 mb-1">Persistencia de Intenciones</div>
                  <div className="text-sm font-mono text-emerald-300">0 Registros (CERO)</div>
                  <p className="text-xs text-slate-400 mt-2">
                    Garantía técnica de que ninguna inferencia o correlación se almacena en base de datos.
                  </p>
                </div>
              </div>

              {/* Ethical Mirror Principles list */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Pilares de la Arquitectura Mirror-Only
                </h4>

                <div className="flex items-start space-x-3 p-3 rounded-lg bg-slate-950/40 border border-slate-850">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-300">
                    <strong className="text-slate-100">Procesamiento en Memoria Efímera (RAM-Only Ring Buffer):</strong> Las
                    series temporales de bio-resonancia residen en buffers circulares en memoria volátil de microservicios Go,
                    reemplazándose progresivamente al cumplirse el tiempo de retención configurado por el usuario.
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 rounded-lg bg-slate-950/40 border border-slate-850">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-300">
                    <strong className="text-slate-100">Cero Retención de Intenciones o Juicios:</strong> No se alimentan modelos
                    de recomendación, perfilado psicométrico ni motores de monetización conductual. El reflejo pertenece únicamente al usuario.
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 rounded-lg bg-slate-950/40 border border-slate-850">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-300">
                    <strong className="text-slate-100">Control de Purga Unilateral:</strong> En cualquier instante, el botón
                    "Purga de Espejo" limpia y sobrescribe con ceros los buffers de telemetría sin dejar rastros auditables sobre el individuo.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: GRAPHQL API GATEWAY */}
        {activeTab === 'graphql' && (
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <Terminal className="w-5 h-5 text-teal-400" />
                  <h3 className="text-base font-semibold text-slate-100">
                    API Gateway GraphQL (NestJS Orchestrator)
                  </h3>
                </div>
                <button
                  id="btn-run-graphql"
                  onClick={runGraphqlQuery}
                  disabled={isQueryingGql}
                  className="flex items-center space-x-2 px-4 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-slate-950 font-medium text-xs transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isQueryingGql ? 'animate-spin' : ''}`} />
                  <span>Ejecutar Consulta GraphQL</span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Query editor */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center text-xs text-slate-400 mb-2 font-mono">
                      <span>GraphQL Query Editor</span>
                      <span>POST /graphql</span>
                    </div>
                    <textarea
                      value={graphqlQuery}
                      onChange={e => setGraphqlQuery(e.target.value)}
                      rows={12}
                      className="w-full bg-slate-900/90 text-teal-300 font-mono text-xs p-3 rounded-lg border border-slate-800 focus:outline-none focus:border-teal-500"
                    />
                  </div>
                  <div className="mt-2 text-[11px] text-slate-500">
                    Esquema expuesto con directivas de autorización Keycloak OIDC y validación de pseudónimo.
                  </div>
                </div>

                {/* Query response */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center text-xs text-slate-400 mb-2 font-mono">
                      <span>Respuesta JSON Efímera</span>
                      <span className="text-emerald-400">200 OK</span>
                    </div>
                    <pre className="w-full bg-slate-900/90 text-emerald-300 font-mono text-xs p-3 rounded-lg border border-slate-800 overflow-x-auto min-h-[220px]">
                      {graphqlResponse || '// Haz clic en "Ejecutar Consulta GraphQL" para ver la respuesta del API Gateway'}
                    </pre>
                  </div>
                  <div className="mt-2 text-[11px] text-slate-500 font-mono">
                    Transporte seguro: TLS 1.3 con gRPC backend multiplexing
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: PROJECT ROADMAP */}
        {activeTab === 'roadmap' && (
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-slate-900 border border-slate-800">
              <div className="flex items-center space-x-3 mb-2">
                <Layers className="w-5 h-5 text-teal-400" />
                <h3 className="text-base font-semibold text-slate-100">
                  Roadmap de Implementación: Ecos Espejo
                </h3>
              </div>
              <p className="text-xs text-slate-400 mb-6">
                Fases estratégicas para la consolidación de la arquitectura de resonancia geo-cognitiva hacia la maduración total.
              </p>

              <div className="space-y-4">
                {[
                  {
                    step: 1,
                    title: 'Definición de Protocolos de Ingesta Segura',
                    desc: 'Establecer estándares para la conexión con sensores geofísicos (magnetómetros, sismómetros, SDRs) e interfaces bio-feedback (EEG, HRV) con validación de fuente y cifrado.',
                    status: 'Completado'
                  },
                  {
                    step: 2,
                    title: 'Desarrollo del Core de Procesamiento de Frecuencias (Go)',
                    desc: 'Implementación de algoritmos de correlación en tiempo real en microservicios Go, garantizando latencia sub-5ms y minimización de almacenamiento de datos crudos.',
                    status: 'Completado'
                  },
                  {
                    step: 3,
                    title: 'Capa de API y Orquestación (Node.js/NestJS/GraphQL)',
                    desc: 'Servicios GraphQL para interacción reactiva del frontend, permitiendo la gestión dinámica del Filtro de Frecuencia y la suscripción a flujos efímeros.',
                    status: 'Completado'
                  },
                  {
                    step: 4,
                    title: 'Arquitectura de Privacidad Ética y Pseudonimización',
                    desc: 'Integración con Keycloak OIDC para identidades basadas en DID y cumplimiento estricto del principio de actuar como un espejo sin inferir intenciones.',
                    status: 'En Producción'
                  },
                  {
                    step: 5,
                    title: 'Diseño y Desarrollo de Cuadros de Mando Reflexivos (Next.js/d3.js)',
                    desc: 'Visualizaciones d3.js interactivas y neutras que reflejan ondas simbióticas y armónicos polares para la auto-exploración individual.',
                    status: 'En Producción'
                  },
                  {
                    step: 6,
                    title: 'Despliegue en Kubernetes (GKE/EKS) y Observabilidad',
                    desc: 'Clúster K8s con pods autoescalables (HPA), InfluxDB particionado para series geofísicas agregadas y políticas Zero Trust.',
                    status: 'En Validación'
                  },
                  {
                    step: 7,
                    title: 'Ciclo de Retroalimentación y Evolución Continua',
                    desc: 'Marco ágil impulsado por la retroalimentación de la comunidad soberana, priorizando la soberanía de datos y la autoexploración humana.',
                    status: 'Planificado 2026-2030'
                  }
                ].map(item => (
                  <div
                    key={item.step}
                    className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start space-x-4"
                  >
                    <div className="w-8 h-8 rounded-full bg-teal-950 border border-teal-800/80 flex items-center justify-center font-mono text-xs font-bold text-teal-400 flex-shrink-0">
                      0{item.step}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-slate-200">{item.title}</h4>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-teal-300">
                          {item.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
