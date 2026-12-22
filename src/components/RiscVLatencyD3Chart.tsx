import React, { useState, useEffect, useRef, useMemo } from 'react';
import * as d3 from 'd3';
import {
  Activity,
  AlertTriangle,
  Zap,
  Play,
  Pause,
  RotateCcw,
  Sliders,
  CheckCircle2,
  TrendingUp,
  Cpu,
  Layers,
  Sparkles,
  Waves,
  Eye,
  Filter,
  BarChart3
} from 'lucide-react';
import { cn } from '../lib/utils';

export interface BusLatencyPoint {
  id: string;
  timestamp: Date;
  latencyMicros: number; // raw latency microseconds
  smoothedLatencyMicros?: number; // moving average smoothed value
  deltaNoise?: number; // difference |raw - smoothed|
  isSpike: boolean;
  hartId: number; // 0..3
  channel: 'ZERO-COPY-DMA' | 'REINAX-TOKIO' | 'KEYSTONE-TEE' | 'ROCKSDB-SLAB';
  throughputOps: number;
  annotation?: string;
}

interface RiscVLatencyD3ChartProps {
  initialThresholdMicros?: number;
  initialSmaWindow?: number;
  defaultEnableSMA?: boolean;
  className?: string;
}

/**
 * Calculates a symmetric Moving Average (Media Móvil) over the telemetry latency series
 * to attenuate high-frequency noise and visual jitter on telemetry spikes.
 */
export function applyMovingAverage(points: BusLatencyPoint[], windowSize: number): BusLatencyPoint[] {
  if (points.length === 0) return [];
  const safeWindow = Math.max(1, windowSize);
  const half = Math.floor(safeWindow / 2);

  return points.map((p, idx) => {
    const start = Math.max(0, idx - half);
    const end = Math.min(points.length - 1, idx + half);
    let sum = 0;
    let count = 0;
    for (let j = start; j <= end; j++) {
      sum += points[j].latencyMicros;
      count++;
    }
    const smoothed = Number((sum / count).toFixed(3));
    const deltaNoise = Number(Math.abs(p.latencyMicros - smoothed).toFixed(3));

    return {
      ...p,
      smoothedLatencyMicros: smoothed,
      deltaNoise
    };
  });
}

export const RiscVLatencyD3Chart: React.FC<RiscVLatencyD3ChartProps> = ({
  initialThresholdMicros = 1.2,
  initialSmaWindow = 5,
  defaultEnableSMA = true,
  className
}) => {
  const [spikeThreshold, setSpikeThreshold] = useState<number>(initialThresholdMicros);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [selectedChannel, setSelectedChannel] = useState<string>('ALL');
  
  // Moving Average State
  const [enableSMA, setEnableSMA] = useState<boolean>(defaultEnableSMA);
  const [smaWindow, setSmaWindow] = useState<number>(initialSmaWindow);
  const [showRawOverlay, setShowRawOverlay] = useState<boolean>(true);

  // Tooltip & Hover interaction
  const [hoveredPoint, setHoveredPoint] = useState<BusLatencyPoint | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

  // Generate initial baseline points
  const [dataPoints, setDataPoints] = useState<BusLatencyPoint[]>(() => {
    const points: BusLatencyPoint[] = [];
    const now = Date.now();
    const channels: BusLatencyPoint['channel'][] = ['ZERO-COPY-DMA', 'REINAX-TOKIO', 'KEYSTONE-TEE', 'ROCKSDB-SLAB'];

    for (let i = 40; i >= 0; i--) {
      const time = new Date(now - i * 1500);
      const isRandomSpike = i === 12 || i === 28;
      const baseLat = 0.22 + Math.random() * 0.35;
      const lat = isRandomSpike ? Number((1.4 + Math.random() * 1.8).toFixed(3)) : Number(baseLat.toFixed(3));
      const ch = channels[Math.floor(Math.random() * channels.length)];

      points.push({
        id: `PT-${time.getTime()}-${i}`,
        timestamp: time,
        latencyMicros: lat,
        isSpike: lat >= initialThresholdMicros,
        hartId: Math.floor(Math.random() * 4),
        channel: ch,
        throughputOps: Math.floor(380000 + Math.random() * 120000),
        annotation: isRandomSpike ? 'Ráfaga de contención en mempool' : undefined
      });
    }
    return points;
  });

  // Streaming real-time interval
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setDataPoints(prev => {
        const now = new Date();
        const channels: BusLatencyPoint['channel'][] = ['ZERO-COPY-DMA', 'REINAX-TOKIO', 'KEYSTONE-TEE', 'ROCKSDB-SLAB'];
        const ch = channels[Math.floor(Math.random() * channels.length)];
        
        // Occasional spike (1 in 10 chance)
        const isSpikeSample = Math.random() < 0.12;
        const lat = isSpikeSample
          ? Number((1.3 + Math.random() * 2.2).toFixed(3))
          : Number((0.2 + Math.random() * 0.45).toFixed(3));

        const newPoint: BusLatencyPoint = {
          id: `PT-${now.getTime()}`,
          timestamp: now,
          latencyMicros: lat,
          isSpike: lat >= spikeThreshold,
          hartId: Math.floor(Math.random() * 4),
          channel: ch,
          throughputOps: Math.floor(390000 + Math.random() * 140000),
          annotation: lat >= spikeThreshold ? 'Pico de concurrencia inter-hart' : undefined
        };

        const updated = [...prev.slice(1), newPoint];
        return updated;
      });
    }, 1500);

    return () => clearInterval(timer);
  }, [isPlaying, spikeThreshold]);

  // Inject intentional spike for demonstration & testing
  const handleInjectBusSpike = () => {
    const now = new Date();
    const spikeLat = Number((2.8 + Math.random() * 1.4).toFixed(3));
    const spikePoint: BusLatencyPoint = {
      id: `SPIKE-${now.getTime()}`,
      timestamp: now,
      latencyMicros: spikeLat,
      isSpike: true,
      hartId: 1, // Hart-1 Tokio runtime
      channel: 'ZERO-COPY-DMA',
      throughputOps: 560000,
      annotation: 'Inyección manual de prueba de sobrecarga'
    };

    setDataPoints(prev => [...prev.slice(1), spikePoint]);
  };

  // Clear spikes and reset baseline
  const handleClearSpikes = () => {
    setDataPoints(prev =>
      prev.map(p => ({
        ...p,
        latencyMicros: p.latencyMicros > spikeThreshold ? Number((0.25 + Math.random() * 0.3).toFixed(3)) : p.latencyMicros,
        isSpike: false,
        annotation: undefined
      }))
    );
  };

  // Filter and process with Moving Average
  const processedData = useMemo(() => {
    const base = selectedChannel === 'ALL'
      ? dataPoints
      : dataPoints.filter(d => d.channel === selectedChannel);

    return applyMovingAverage(base, smaWindow);
  }, [dataPoints, selectedChannel, smaWindow]);

  // Statistics & Noise Reduction Metrics
  const stats = useMemo(() => {
    if (processedData.length === 0) {
      return {
        avg: 0,
        p99: 0,
        max: 0,
        min: 0,
        spikeCount: 0,
        rawStdDev: 0,
        smaStdDev: 0,
        noiseReductionPct: 0
      };
    }

    const rawVals = processedData.map(d => d.latencyMicros);
    const smaVals = processedData.map(d => d.smoothedLatencyMicros ?? d.latencyMicros);

    const rawSorted = [...rawVals].sort((a, b) => a - b);
    const sum = rawVals.reduce((acc, v) => acc + v, 0);
    const avg = sum / rawVals.length;

    const p99Index = Math.min(rawSorted.length - 1, Math.floor(rawSorted.length * 0.99));
    const p99 = rawSorted[p99Index];
    const max = rawSorted[rawSorted.length - 1];
    const min = rawSorted[0];
    const spikeCount = processedData.filter(d => d.latencyMicros >= spikeThreshold).length;

    // Standard deviation calculations to quantify visual noise attenuation
    const rawMean = avg;
    const rawVariance = rawVals.reduce((acc, v) => acc + Math.pow(v - rawMean, 2), 0) / rawVals.length;
    const rawStdDev = Math.sqrt(rawVariance);

    const smaMean = smaVals.reduce((acc, v) => acc + v, 0) / smaVals.length;
    const smaVariance = smaVals.reduce((acc, v) => acc + Math.pow(v - smaMean, 2), 0) / smaVals.length;
    const smaStdDev = Math.sqrt(smaVariance);

    const noiseReductionPct = rawStdDev > 0
      ? Math.max(0, Math.min(100, Math.round(((rawStdDev - smaStdDev) / rawStdDev) * 100)))
      : 0;

    return { avg, p99, max, min, spikeCount, rawStdDev, smaStdDev, noiseReductionPct };
  }, [processedData, spikeThreshold]);

  // SVG ref and D3 rendering
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(760);

  // Resize listener
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // D3 Chart Drawing Logic
  useEffect(() => {
    if (!svgRef.current || processedData.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const height = 270;
    const margin = { top: 25, right: 35, bottom: 35, left: 55 };
    const width = Math.max(320, containerWidth);
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    // Define defs & gradients
    const defs = svg.append('defs');

    // Gradient for the area under the latency line
    const areaGradient = defs.append('linearGradient')
      .attr('id', 'riscv-latency-gradient')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');

    areaGradient.append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#06b6d4') // cyan-500
      .attr('stop-opacity', 0.45);

    areaGradient.append('stop')
      .attr('offset', '70%')
      .attr('stop-color', '#10b981') // emerald-500
      .attr('stop-opacity', 0.12);

    areaGradient.append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#000000')
      .attr('stop-opacity', 0.0);

    // Glow filter for spikes
    const filter = defs.append('filter')
      .attr('id', 'spike-glow')
      .attr('x', '-50%')
      .attr('y', '-50%')
      .attr('width', '200%')
      .attr('height', '200%');

    filter.append('feGaussianBlur')
      .attr('stdDeviation', '4')
      .attr('result', 'coloredBlur');

    const feMerge = filter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'coloredBlur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

    // Create Main Group
    const g = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // X and Y scales
    const xExtent = d3.extent(processedData, d => d.timestamp) as [Date, Date];
    const xScale = d3.scaleTime()
      .domain(xExtent)
      .range([0, innerWidth]);

    // Calculate maximum considering both raw and smoothed peaks
    const maxRaw = d3.max(processedData, d => d.latencyMicros) || 2.0;
    const maxSmoothed = d3.max(processedData, d => d.smoothedLatencyMicros ?? d.latencyMicros) || 2.0;
    const maxDataVal = Math.max(maxRaw, maxSmoothed);
    const yMax = Math.max(maxDataVal * 1.25, spikeThreshold * 1.35, 1.5);

    const yScale = d3.scaleLinear()
      .domain([0, yMax])
      .range([innerHeight, 0])
      .nice();

    // Horizontal Grid Lines
    const yTicks = yScale.ticks(5);
    g.append('g')
      .attr('class', 'grid-lines')
      .selectAll('line')
      .data(yTicks)
      .enter()
      .append('line')
      .attr('x1', 0)
      .attr('x2', innerWidth)
      .attr('y1', d => yScale(d))
      .attr('y2', d => yScale(d))
      .attr('stroke', 'rgba(255, 255, 255, 0.07)')
      .attr('stroke-dasharray', '3,3');

    // Y Axis
    const yAxis = d3.axisLeft(yScale)
      .ticks(5)
      .tickFormat(d => `${d} µs`);

    const yAxisGroup = g.append('g')
      .attr('class', 'y-axis font-mono text-[10px]')
      .call(yAxis);

    yAxisGroup.select('.domain').attr('stroke', 'rgba(255, 255, 255, 0.15)');
    yAxisGroup.selectAll('.tick line').attr('stroke', 'rgba(255, 255, 255, 0.15)');
    yAxisGroup.selectAll('.tick text').attr('fill', 'rgba(255, 255, 255, 0.5)');

    // X Axis
    const xAxis = d3.axisBottom(xScale)
      .ticks(Math.max(3, Math.floor(innerWidth / 120)))
      .tickFormat(d3.timeFormat('%H:%M:%S') as any);

    const xAxisGroup = g.append('g')
      .attr('class', 'x-axis font-mono text-[10px]')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(xAxis);

    xAxisGroup.select('.domain').attr('stroke', 'rgba(255, 255, 255, 0.15)');
    xAxisGroup.selectAll('.tick line').attr('stroke', 'rgba(255, 255, 255, 0.15)');
    xAxisGroup.selectAll('.tick text').attr('fill', 'rgba(255, 255, 255, 0.5)');

    // Primary Value Accessor: moving average smoothed or raw
    const primaryValue = (d: BusLatencyPoint) =>
      enableSMA ? (d.smoothedLatencyMicros ?? d.latencyMicros) : d.latencyMicros;

    // 1. Raw Telemetry Jitter Overlay (if SMA is enabled and overlay is requested)
    if (enableSMA && showRawOverlay) {
      const rawLineGenerator = d3.line<BusLatencyPoint>()
        .x(d => xScale(d.timestamp))
        .y(d => yScale(d.latencyMicros))
        .curve(d3.curveLinear);

      g.append('path')
        .datum(processedData)
        .attr('class', 'raw-jitter-trace')
        .attr('fill', 'none')
        .attr('stroke', '#64748b') // slate-500
        .attr('stroke-width', 1.2)
        .attr('stroke-dasharray', '2,3')
        .attr('opacity', 0.55);

      // Raw tiny dots showing true jitter points
      g.selectAll('.raw-jitter-dot')
        .data(processedData)
        .enter()
        .append('circle')
        .attr('class', 'raw-jitter-dot')
        .attr('cx', d => xScale(d.timestamp))
        .attr('cy', d => yScale(d.latencyMicros))
        .attr('r', 1.6)
        .attr('fill', '#94a3b8')
        .attr('opacity', 0.4);
    }

    // 2. Primary Area Generator (Smoothed)
    const areaGenerator = d3.area<BusLatencyPoint>()
      .x(d => xScale(d.timestamp))
      .y0(innerHeight)
      .y1(d => yScale(primaryValue(d)))
      .curve(d3.curveMonotoneX);

    g.append('path')
      .datum(processedData)
      .attr('class', 'latency-area')
      .attr('fill', 'url(#riscv-latency-gradient)')
      .attr('d', areaGenerator);

    // 3. Primary Line Generator (Smoothed Curve)
    const lineGenerator = d3.line<BusLatencyPoint>()
      .x(d => xScale(d.timestamp))
      .y(d => yScale(primaryValue(d)))
      .curve(d3.curveMonotoneX);

    g.append('path')
      .datum(processedData)
      .attr('class', 'latency-line')
      .attr('fill', 'none')
      .attr('stroke', enableSMA ? '#06b6d4' : '#38bdf8')
      .attr('stroke-width', enableSMA ? 2.6 : 2.0)
      .attr('d', lineGenerator);

    // 4. Threshold Reference Line
    const thresholdY = yScale(spikeThreshold);
    if (thresholdY >= 0 && thresholdY <= innerHeight) {
      const thresholdGroup = g.append('g').attr('class', 'threshold-group');

      thresholdGroup.append('line')
        .attr('x1', 0)
        .attr('x2', innerWidth)
        .attr('y1', thresholdY)
        .attr('y2', thresholdY)
        .attr('stroke', '#f43f5e') // rose-500
        .attr('stroke-width', 1.6)
        .attr('stroke-dasharray', '5,4');

      thresholdGroup.append('text')
        .attr('x', innerWidth - 6)
        .attr('y', thresholdY - 6)
        .attr('text-anchor', 'end')
        .attr('fill', '#fb7185') // rose-400
        .attr('font-size', '9px')
        .attr('font-weight', 'bold')
        .attr('font-family', 'monospace')
        .text(`ALERTA DE PICO (${spikeThreshold.toFixed(2)} µs)`);
    }

    // 5. Normal Points Markers (on smoothed curve)
    g.selectAll('.normal-point')
      .data(processedData.filter(d => primaryValue(d) < spikeThreshold))
      .enter()
      .append('circle')
      .attr('class', 'normal-point')
      .attr('cx', d => xScale(d.timestamp))
      .attr('cy', d => yScale(primaryValue(d)))
      .attr('r', enableSMA ? 2.8 : 2.5)
      .attr('fill', '#06b6d4')
      .attr('stroke', '#083344')
      .attr('stroke-width', 1);

    // 6. Spike Markers & Vertical Connectors to Smoothed Baseline
    const spikePoints = processedData.filter(d => d.latencyMicros >= spikeThreshold);

    if (enableSMA && spikePoints.length > 0) {
      // Connectors between raw spike and smoothed line
      g.selectAll('.spike-connector')
        .data(spikePoints)
        .enter()
        .append('line')
        .attr('class', 'spike-connector')
        .attr('x1', d => xScale(d.timestamp))
        .attr('x2', d => xScale(d.timestamp))
        .attr('y1', d => yScale(d.latencyMicros))
        .attr('y2', d => yScale(primaryValue(d)))
        .attr('stroke', '#f43f5e')
        .attr('stroke-width', 1.2)
        .attr('stroke-dasharray', '2,2')
        .attr('opacity', 0.7);
    }

    const spikeGroup = g.selectAll('.spike-point-group')
      .data(spikePoints)
      .enter()
      .append('g')
      .attr('class', 'spike-point-group');

    // Outer pulsing ring
    spikeGroup.append('circle')
      .attr('cx', d => xScale(d.timestamp))
      .attr('cy', d => yScale(d.latencyMicros))
      .attr('r', 7)
      .attr('fill', 'rgba(244, 63, 94, 0.25)')
      .attr('stroke', '#f43f5e')
      .attr('stroke-width', 1.5)
      .attr('filter', 'url(#spike-glow)');

    // Inner bright core
    spikeGroup.append('circle')
      .attr('cx', d => xScale(d.timestamp))
      .attr('cy', d => yScale(d.latencyMicros))
      .attr('r', 3.5)
      .attr('fill', '#ffffff')
      .attr('stroke', '#e11d48')
      .attr('stroke-width', 1.5);

    // Interactive Overlay for Tooltip Tracking
    const bisectDate = d3.bisector<BusLatencyPoint, Date>(d => d.timestamp).left;

    const overlay = g.append('rect')
      .attr('class', 'overlay')
      .attr('width', innerWidth)
      .attr('height', innerHeight)
      .attr('fill', 'transparent')
      .style('cursor', 'crosshair');

    overlay.on('mousemove', function (event) {
      const [mouseX, mouseY] = d3.pointer(event);
      const x0 = xScale.invert(mouseX);
      const index = bisectDate(processedData, x0, 1);
      const d0 = processedData[index - 1];
      const d1 = processedData[index];
      let selected = d0;
      if (d0 && d1) {
        selected = (x0.getTime() - d0.timestamp.getTime() > d1.timestamp.getTime() - x0.getTime()) ? d1 : d0;
      }
      if (selected) {
        setHoveredPoint(selected);
        const rect = containerRef.current?.getBoundingClientRect();
        if (rect) {
          setMousePos({
            x: mouseX + margin.left,
            y: yScale(primaryValue(selected)) + margin.top
          });
        }
      }
    });

    overlay.on('mouseleave', function () {
      setHoveredPoint(null);
      setMousePos(null);
    });

  }, [processedData, spikeThreshold, containerWidth, enableSMA, smaWindow, showRawOverlay]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "w-full rounded-2xl bg-black/75 border border-cyan-500/30 p-4 sm:p-5 font-mono space-y-4 shadow-xl backdrop-blur-xl relative overflow-hidden",
        className
      )}
    >
      {/* Background glow accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

      {/* Header bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5 relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
            <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-xs sm:text-sm font-bold text-white tracking-wider uppercase flex items-center gap-1.5">
                Monitor D3.js: Latencia del Bus RISC-V con Media Móvil
              </h4>
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                RV64GC PMP
              </span>
              {enableSMA && (
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                  <Waves className="w-2.5 h-2.5" />
                  SMA-{smaWindow} ACTIVA
                </span>
              )}
            </div>
            <p className="text-[10px] text-white/50 mt-0.5">
              Suavizado de media móvil (moving average) para mitigar el ruido visual en picos de telemetría y contención del bus.
            </p>
          </div>
        </div>

        {/* Live Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={cn(
              "px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border",
              isPlaying
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30"
                : "bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30"
            )}
            title={isPlaying ? "Pausar flujo en tiempo real" : "Reanudar flujo en tiempo real"}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'EN VIVO' : 'PAUSADO'}</span>
          </button>

          <button
            onClick={handleInjectBusSpike}
            className="px-2.5 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
            title="Inyectar pico simulado de contención en el bus de eventos"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Simular Pico</span>
          </button>

          <button
            onClick={handleClearSpikes}
            className="px-2 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 text-xs font-bold transition-all cursor-pointer"
            title="Restablecer muestras y limpiar picos"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5 text-xs font-mono relative z-10">
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
          <span className="text-[10px] text-white/40 uppercase">Latencia Media</span>
          <div className="text-sm font-bold text-cyan-300">{stats.avg.toFixed(3)} µs</div>
          <span className="text-[9px] text-emerald-400">Objetivo &lt; 0.50 µs</span>
        </div>

        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
          <span className="text-[10px] text-white/40 uppercase">Percentil 99 (P99)</span>
          <div className="text-sm font-bold text-amber-300">{stats.p99.toFixed(3)} µs</div>
          <span className="text-[9px] text-white/40">Límite SLA: 2.00 µs</span>
        </div>

        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
          <span className="text-[10px] text-white/40 uppercase">Pico Máximo</span>
          <div className={cn(
            "text-sm font-bold",
            stats.max >= spikeThreshold ? "text-rose-400" : "text-white/80"
          )}>
            {stats.max.toFixed(3)} µs
          </div>
          <span className="text-[9px] text-white/40">Mín: {stats.min.toFixed(3)} µs</span>
        </div>

        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
          <span className="text-[10px] text-white/40 uppercase">Picos Detectados</span>
          <div className={cn(
            "text-sm font-bold flex items-center gap-1",
            stats.spikeCount > 0 ? "text-rose-400" : "text-emerald-400"
          )}>
            {stats.spikeCount > 0 && <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />}
            <span>{stats.spikeCount} {stats.spikeCount === 1 ? 'pico' : 'picos'}</span>
          </div>
          <span className="text-[9px] text-white/40">Umbral: {spikeThreshold.toFixed(2)} µs</span>
        </div>

        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
          <span className="text-[10px] text-white/40 uppercase flex items-center gap-1">
            <Waves className="w-3 h-3 text-emerald-400" />
            Atenuación Ruido
          </span>
          <div className="text-sm font-bold text-emerald-300">
            {enableSMA ? `-${stats.noiseReductionPct}%` : '0% (OFF)'}
          </div>
          <span className="text-[9px] text-white/40">
            {enableSMA ? `σ: ${stats.smaStdDev.toFixed(2)} µs` : `σ raw: ${stats.rawStdDev.toFixed(2)} µs`}
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5 col-span-2 sm:col-span-1">
          <span className="text-[10px] text-white/40 uppercase">Rendimiento Bus</span>
          <div className="text-sm font-bold text-emerald-300">~460k ops/s</div>
          <span className="text-[9px] text-teal-400">Zero-Copy DMA</span>
        </div>
      </div>

      {/* Moving Average Control Bar */}
      <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs relative z-10">
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="flex items-center gap-1.5 text-cyan-300 font-bold">
            <Waves className="w-4 h-4 text-cyan-400" />
            <span>Suavizado de Media Móvil:</span>
          </div>

          <button
            onClick={() => setEnableSMA(!enableSMA)}
            className={cn(
              "px-3 py-1 rounded-lg font-bold transition-all cursor-pointer border flex items-center gap-1.5 text-[10px]",
              enableSMA
                ? "bg-cyan-500 text-black border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                : "bg-white/10 text-white/50 border-white/10 hover:text-white"
            )}
          >
            <span>{enableSMA ? 'MEDIA MÓVIL ACTIVA' : 'DESACTIVADA (SEÑAL CRUDA)'}</span>
          </button>

          {enableSMA && (
            <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/10">
              <span className="text-[9px] text-white/40 px-1 uppercase">Ventana:</span>
              {[3, 5, 7, 9].map(w => (
                <button
                  key={w}
                  onClick={() => setSmaWindow(w)}
                  className={cn(
                    "px-2 py-0.5 rounded text-[9px] font-bold transition-all cursor-pointer",
                    smaWindow === w
                      ? "bg-cyan-600 text-white shadow"
                      : "text-white/60 hover:text-white hover:bg-white/10"
                  )}
                  title={`Ventana de ${w} ciclos centrada`}
                >
                  {w} ciclos
                </button>
              ))}
            </div>
          )}

          {enableSMA && (
            <button
              onClick={() => setShowRawOverlay(!showRawOverlay)}
              className={cn(
                "px-2.5 py-1 rounded-lg text-[9px] font-bold border transition-all cursor-pointer flex items-center gap-1",
                showRawOverlay
                  ? "bg-white/10 text-cyan-300 border-cyan-500/30"
                  : "bg-black/30 text-white/40 border-white/10 hover:text-white"
              )}
              title="Mostrar u ocultar la traza cruda de jitter en segundo plano"
            >
              <Eye className="w-3 h-3" />
              <span>{showRawOverlay ? 'Traza Cruda Visible' : 'Traza Cruda Oculta'}</span>
            </button>
          )}
        </div>

        <div className="text-[10px] text-white/50 font-mono">
          Filtro SMA simétrico centrado • Kernel Reinax OS
        </div>
      </div>

      {/* Channel and threshold adjustment toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white/5 p-2.5 rounded-xl border border-white/5 text-xs relative z-10">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] text-white/50 uppercase font-bold">Canal del Bus:</span>
          {['ALL', 'ZERO-COPY-DMA', 'REINAX-TOKIO', 'KEYSTONE-TEE', 'ROCKSDB-SLAB'].map(ch => (
            <button
              key={ch}
              onClick={() => setSelectedChannel(ch)}
              className={cn(
                "px-2 py-1 rounded text-[9px] font-bold uppercase transition-all cursor-pointer",
                selectedChannel === ch
                  ? "bg-cyan-500 text-black shadow"
                  : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
              )}
            >
              {ch === 'ALL' ? 'Todos los Canales' : ch}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] text-white/50 uppercase font-bold">Umbral de Pico:</span>
          {[0.8, 1.2, 1.8, 2.5].map(th => (
            <button
              key={th}
              onClick={() => setSpikeThreshold(th)}
              className={cn(
                "px-2 py-1 rounded text-[9px] font-bold transition-all cursor-pointer border",
                spikeThreshold === th
                  ? "bg-rose-500/30 text-rose-200 border-rose-500/50"
                  : "bg-white/5 text-white/50 border-white/10 hover:text-white"
              )}
            >
              {th.toFixed(1)} µs
            </button>
          ))}
        </div>
      </div>

      {/* SVG Container */}
      <div className="w-full overflow-hidden rounded-xl bg-black/60 border border-white/10 relative p-1">
        <svg
          ref={svgRef}
          width={containerWidth}
          height={270}
          className="w-full block overflow-visible"
        />

        {/* Floating Tooltip positioned via D3 mouse calculation */}
        {hoveredPoint && mousePos && (
          <div
            style={{
              left: `${Math.min(containerWidth - 210, Math.max(10, mousePos.x - 100))}px`,
              top: `${Math.max(10, mousePos.y - 125)}px`
            }}
            className="pointer-events-none absolute z-30 p-2.5 rounded-xl bg-slate-900/95 border border-cyan-400 text-xs shadow-2xl backdrop-blur-md min-w-[190px] space-y-1 transition-all duration-75"
          >
            <div className="flex items-center justify-between text-[10px] border-b border-white/10 pb-1">
              <span className="text-white/40">{hoveredPoint.timestamp.toLocaleTimeString()}</span>
              <span className={cn(
                "font-bold px-1.5 py-0.2 rounded text-[8px]",
                hoveredPoint.latencyMicros >= spikeThreshold
                  ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                  : "bg-cyan-500/20 text-cyan-300"
              )}>
                {hoveredPoint.latencyMicros >= spikeThreshold ? 'PICO DETECTADO' : 'NORMAL'}
              </span>
            </div>

            {enableSMA ? (
              <>
                <div className="text-xs font-bold text-white flex items-center justify-between">
                  <span className="flex items-center gap-1 text-cyan-300">
                    <Waves className="w-3 h-3 text-cyan-400" />
                    SMA-{smaWindow}:
                  </span>
                  <span className="text-cyan-300 font-bold">
                    {(hoveredPoint.smoothedLatencyMicros ?? hoveredPoint.latencyMicros).toFixed(3)} µs
                  </span>
                </div>
                <div className="text-[10px] text-white/60 flex items-center justify-between">
                  <span>Latencia Cruda:</span>
                  <span className={hoveredPoint.latencyMicros >= spikeThreshold ? "text-rose-400 font-bold" : "text-white/80"}>
                    {hoveredPoint.latencyMicros.toFixed(3)} µs
                  </span>
                </div>
                {hoveredPoint.deltaNoise !== undefined && (
                  <div className="text-[9px] text-emerald-400 flex items-center justify-between pt-0.5">
                    <span>Ruido Atenuado (Δ):</span>
                    <span>{hoveredPoint.deltaNoise.toFixed(3)} µs</span>
                  </div>
                )}
              </>
            ) : (
              <div className="text-sm font-bold text-white flex items-center justify-between">
                <span>Latencia:</span>
                <span className={hoveredPoint.latencyMicros >= spikeThreshold ? "text-rose-400" : "text-cyan-300"}>
                  {hoveredPoint.latencyMicros.toFixed(3)} µs
                </span>
              </div>
            )}

            <div className="text-[10px] text-white/60 flex items-center justify-between pt-1 border-t border-white/10">
              <span>Hart CPU:</span>
              <span className="text-white font-mono">Hart {hoveredPoint.hartId}</span>
            </div>
            <div className="text-[10px] text-white/60 flex items-center justify-between">
              <span>Canal:</span>
              <span className="text-amber-300 font-mono truncate max-w-[110px]">{hoveredPoint.channel}</span>
            </div>
            {hoveredPoint.annotation && (
              <div className="text-[9px] text-rose-300 italic pt-0.5 border-t border-rose-500/20">
                {hoveredPoint.annotation}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Legend & Telemetry Insights */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[10px] text-white/50 pt-1">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
            <span>
              {enableSMA ? `Curva Suavizada (Media Móvil SMA-${smaWindow})` : 'Curva de Latencia Tokio/Zero-Copy'}
            </span>
          </div>

          {enableSMA && showRawOverlay && (
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-slate-400 border-t border-dashed" />
              <span>Traza de Jitter / Ruido Crudo</span>
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 bg-rose-500 inline-block border-t border-dashed" />
            <span>Umbral de Alerta de Pico ({spikeThreshold.toFixed(2)} µs)</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-rose-400/40" />
            <span>Punto Anómalo de Contención</span>
          </div>
        </div>

        <div className="text-white/40 font-mono">
          Ventana de Muestreo: Últimos 40 ciclos del bus • TEE PMP Isolado
        </div>
      </div>
    </div>
  );
};
