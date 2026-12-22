import React, { useState, useEffect, useRef, useMemo } from 'react';
import * as d3 from 'd3';
import {
  Activity,
  Play,
  Pause,
  RotateCcw,
  AlertTriangle,
  ShieldCheck,
  Sliders,
  Eye,
  EyeOff,
  Globe,
  Crosshair,
  CheckCircle2
} from 'lucide-react';
import { cn } from '../lib/utils';

export interface ClusterNodeRef {
  id: string;
  name: string;
  type: 'COMPUTE_HYPERVISOR' | 'STORAGE_ARRAY' | 'SDN_GATEWAY' | 'EPHEMERAL_MIRROR' | 'HSM_SECURITY';
  ip: string;
}

interface CiliumSnapshot {
  timestamp: Date;
  globalAvgMs: number;
  nodeLatencies: Record<string, number>; // nodeId -> rttMs
  nodeJitter: Record<string, number>; // nodeId -> jitterMs
  hasSpike: boolean;
}

interface CiliumClusterLatencyChartProps {
  nodes: ClusterNodeRef[];
  sdnPolicy: 'ZERO_TRUST_STRICT' | 'ZERO_TRUST_AUDIT';
  className?: string;
}

type SeverityLevel = 'LOW' | 'MEDIUM' | 'HIGH';

const NODE_COLORS = [
  '#06b6d4', // cyan-500
  '#10b981', // emerald-500
  '#f59e0b', // amber-500
  '#a855f7', // purple-500
  '#ec4899', // pink-500
  '#38bdf8', // sky-400
  '#14b8a6', // teal-500
  '#fb7185'  // rose-400
];

function getBaseLatencyForNode(node: ClusterNodeRef, index: number, isStrict: boolean): number {
  const policyOverhead = isStrict ? 0.04 : 0.01;
  const typeBase =
    node.type === 'SDN_GATEWAY' ? 0.09 :
    node.type === 'COMPUTE_HYPERVISOR' ? 0.14 + (index % 3) * 0.03 :
    node.type === 'EPHEMERAL_MIRROR' ? 0.17 :
    node.type === 'STORAGE_ARRAY' ? 0.23 :
    0.26;
  return typeBase + policyOverhead;
}

function getShortNodeName(name: string): string {
  const clean = name.split('(')[0].trim();
  return clean.length > 22 ? clean.slice(0, 20) + '…' : clean;
}

export const CiliumClusterLatencyChart: React.FC<CiliumClusterLatencyChartProps> = ({
  nodes,
  sdnPolicy,
  className
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [showGlobalAvg, setShowGlobalAvg] = useState<boolean>(true);
  const [showZoneBands, setShowZoneBands] = useState<boolean>(true);

  // Customizable Alert Thresholds (Bajo / Medio / Alto)
  const [lowThresholdMs, setLowThresholdMs] = useState<number>(0.25);
  const [mediumThresholdMs, setMediumThresholdMs] = useState<number>(0.45);
  const [highThresholdMs, setHighThresholdMs] = useState<number>(0.75);
  const [showThresholdControls, setShowThresholdControls] = useState<boolean>(true);

  // Interactive Legend State
  const [hiddenNodes, setHiddenNodes] = useState<Record<string, boolean>>({});
  const [hoveredLegendId, setHoveredLegendId] = useState<string | null>(null); // 'GLOBAL' or node.id
  const [soloNodeId, setSoloNodeId] = useState<string | null>(null);

  // Crosshair & Tooltip
  const [hoveredSnap, setHoveredSnap] = useState<CiliumSnapshot | null>(null);
  const [crosshairX, setCrosshairX] = useState<number | null>(null);

  // Helpers to adjust thresholds safely while preserving low < medium < high
  const updateLowThreshold = (val: number) => {
    const clamped = Math.max(0.05, Math.min(val, 1.5));
    setLowThresholdMs(Number(clamped.toFixed(2)));
    if (clamped >= mediumThresholdMs - 0.05) {
      const nextMed = Number((clamped + 0.1).toFixed(2));
      setMediumThresholdMs(nextMed);
      if (nextMed >= highThresholdMs - 0.05) {
        setHighThresholdMs(Number((nextMed + 0.15).toFixed(2)));
      }
    }
  };

  const updateMediumThreshold = (val: number) => {
    const clamped = Math.max(lowThresholdMs + 0.05, Math.min(val, 2.2));
    setMediumThresholdMs(Number(clamped.toFixed(2)));
    if (clamped >= highThresholdMs - 0.05) {
      setHighThresholdMs(Number((clamped + 0.15).toFixed(2)));
    }
  };

  const updateHighThreshold = (val: number) => {
    const clamped = Math.max(mediumThresholdMs + 0.05, Math.min(val, 3.0));
    setHighThresholdMs(Number(clamped.toFixed(2)));
  };

  const applyThresholdPreset = (preset: 'STRICT' | 'BALANCED' | 'TOLERANT') => {
    if (preset === 'STRICT') {
      setLowThresholdMs(0.18);
      setMediumThresholdMs(0.32);
      setHighThresholdMs(0.55);
    } else if (preset === 'BALANCED') {
      setLowThresholdMs(0.25);
      setMediumThresholdMs(0.45);
      setHighThresholdMs(0.75);
    } else {
      setLowThresholdMs(0.40);
      setMediumThresholdMs(0.80);
      setHighThresholdMs(1.25);
    }
  };

  const getSeverity = (rttMs: number): SeverityLevel => {
    if (rttMs >= highThresholdMs) return 'HIGH';
    if (rttMs >= mediumThresholdMs) return 'MEDIUM';
    return 'LOW';
  };

  const getSeverityColorHex = (sev: SeverityLevel): string => {
    if (sev === 'HIGH') return '#f43f5e'; // rose-500
    if (sev === 'MEDIUM') return '#f59e0b'; // amber-500
    return '#10b981'; // emerald-500
  };

  // Initialize rolling telemetry history
  const [snapshots, setSnapshots] = useState<CiliumSnapshot[]>(() => {
    const initial: CiliumSnapshot[] = [];
    const now = Date.now();
    const isStrict = sdnPolicy === 'ZERO_TRUST_STRICT';

    for (let i = 28; i >= 0; i--) {
      const ts = new Date(now - i * 1500);
      const nodeLatencies: Record<string, number> = {};
      const nodeJitter: Record<string, number> = {};
      let sum = 0;
      const spikeIndex = i === 10 || i === 21;

      nodes.forEach((node, idx) => {
        const base = getBaseLatencyForNode(node, idx, isStrict);
        const jitter = Math.random() * 0.07;
        const burst = spikeIndex && idx % 2 === 0 ? 0.35 + Math.random() * 0.3 : 0;
        const val = Number((base + jitter + burst).toFixed(3));
        nodeLatencies[node.id] = val;
        nodeJitter[node.id] = Number((jitter + (burst > 0 ? 0.12 : 0.01)).toFixed(3));
        sum += val;
      });

      const globalAvgMs = nodes.length > 0 ? Number((sum / nodes.length).toFixed(3)) : 0;
      initial.push({
        timestamp: ts,
        globalAvgMs,
        nodeLatencies,
        nodeJitter,
        hasSpike: spikeIndex
      });
    }
    return initial;
  });

  // Poll backend /api/virtual-datacenter/cilium-latency
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(async () => {
      const isStrict = sdnPolicy === 'ZERO_TRUST_STRICT';
      let backendNodeMap: Record<string, { rttMs: number; jitterMs: number }> = {};

      try {
        const res = await fetch('/api/virtual-datacenter/cilium-latency');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.nodes)) {
            data.nodes.forEach((n: any) => {
              backendNodeMap[n.nodeId] = { rttMs: n.rttMs, jitterMs: n.jitterMs };
            });
          }
        }
      } catch {
        // Fallback smoothly to local synthesis
      }

      const now = new Date();
      const nodeLatencies: Record<string, number> = {};
      const nodeJitter: Record<string, number> = {};
      let sum = 0;
      let anySpike = false;

      nodes.forEach((node, idx) => {
        const fromApi = backendNodeMap[node.id];
        if (fromApi) {
          nodeLatencies[node.id] = fromApi.rttMs;
          nodeJitter[node.id] = fromApi.jitterMs;
        } else {
          const base = getBaseLatencyForNode(node, idx, isStrict);
          const jitter = Math.random() * 0.08;
          const isBurst = Math.random() < 0.07;
          const rtt = Number((base + jitter + (isBurst ? 0.4 + Math.random() * 0.45 : 0)).toFixed(3));
          nodeLatencies[node.id] = rtt;
          nodeJitter[node.id] = Number((jitter + (isBurst ? 0.14 : 0.01)).toFixed(3));
        }

        if (nodeLatencies[node.id] >= highThresholdMs) {
          anySpike = true;
        }
        sum += nodeLatencies[node.id];
      });

      const globalAvgMs = nodes.length > 0 ? Number((sum / nodes.length).toFixed(3)) : 0;

      setSnapshots(prev => [
        ...prev.slice(-34),
        {
          timestamp: now,
          globalAvgMs,
          nodeLatencies,
          nodeJitter,
          hasSpike: anySpike
        }
      ]);
    }, 1500);

    return () => clearInterval(interval);
  }, [isPlaying, nodes, sdnPolicy, highThresholdMs]);

  const handleInjectCongestion = () => {
    const now = new Date();
    const isStrict = sdnPolicy === 'ZERO_TRUST_STRICT';
    const nodeLatencies: Record<string, number> = {};
    const nodeJitter: Record<string, number> = {};
    let sum = 0;

    nodes.forEach((node, idx) => {
      const base = getBaseLatencyForNode(node, idx, isStrict);
      const spike = idx % 2 === 0 ? highThresholdMs * 1.15 + Math.random() * 0.25 : mediumThresholdMs * 0.95;
      const val = Number((base + spike).toFixed(3));
      nodeLatencies[node.id] = val;
      nodeJitter[node.id] = Number((0.18 + Math.random() * 0.15).toFixed(3));
      sum += val;
    });

    const globalAvgMs = nodes.length > 0 ? Number((sum / nodes.length).toFixed(3)) : 0;

    setSnapshots(prev => [
      ...prev.slice(-34),
      {
        timestamp: now,
        globalAvgMs,
        nodeLatencies,
        nodeJitter,
        hasSpike: true
      }
    ]);
  };

  const handleReset = () => {
    const now = Date.now();
    const isStrict = sdnPolicy === 'ZERO_TRUST_STRICT';
    const resetSnaps: CiliumSnapshot[] = [];
    for (let i = 20; i >= 0; i--) {
      const ts = new Date(now - i * 1500);
      const nodeLatencies: Record<string, number> = {};
      const nodeJitter: Record<string, number> = {};
      let sum = 0;
      nodes.forEach((node, idx) => {
        const base = getBaseLatencyForNode(node, idx, isStrict);
        const val = Number((base + Math.random() * 0.05).toFixed(3));
        nodeLatencies[node.id] = val;
        nodeJitter[node.id] = Number((0.01 + Math.random() * 0.02).toFixed(3));
        sum += val;
      });
      resetSnaps.push({
        timestamp: ts,
        globalAvgMs: nodes.length > 0 ? Number((sum / nodes.length).toFixed(3)) : 0,
        nodeLatencies,
        nodeJitter,
        hasSpike: false
      });
    }
    setSnapshots(resetSnaps);
  };

  const toggleNodeVisibility = (nodeId: string) => {
    if (soloNodeId === nodeId) {
      setSoloNodeId(null);
      return;
    }
    setSoloNodeId(null);
    setHiddenNodes(prev => ({ ...prev, [nodeId]: !prev[nodeId] }));
  };

  const handleSoloNode = (nodeId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (soloNodeId === nodeId) {
      setSoloNodeId(null);
    } else {
      setSoloNodeId(nodeId);
    }
  };

  const showAllNodes = () => {
    setSoloNodeId(null);
    setHiddenNodes({});
  };

  const isNodeVisible = (nodeId: string) => {
    if (soloNodeId !== null) return soloNodeId === nodeId;
    return !hiddenNodes[nodeId];
  };

  // Current & Aggregated Cluster Metrics with dynamic severity counts
  const latestSnap = snapshots[snapshots.length - 1];
  const metrics = useMemo(() => {
    if (snapshots.length === 0) {
      return {
        currentGlobalMs: 0,
        p99MeshMs: 0,
        maxPeakMs: 0,
        avgJitterMs: 0,
        highAlerts: 0,
        mediumAlerts: 0,
        lowCount: 0,
        globalSeverity: 'LOW' as SeverityLevel,
        worstNodeSeverity: 'LOW' as SeverityLevel
      };
    }

    const globals = snapshots.map(s => s.globalAvgMs).sort((a, b) => a - b);
    const p99Idx = Math.min(globals.length - 1, Math.floor(globals.length * 0.99));
    let maxPeakMs = 0;
    let jitterSum = 0;
    let jitterCount = 0;
    let highAlerts = 0;
    let mediumAlerts = 0;
    let lowCount = 0;

    snapshots.forEach(s => {
      Object.values(s.nodeLatencies).forEach((v: number) => {
        if (v > maxPeakMs) maxPeakMs = v;
        if (v >= highThresholdMs) highAlerts++;
        else if (v >= mediumThresholdMs) mediumAlerts++;
        else lowCount++;
      });
      Object.values(s.nodeJitter).forEach((j: number) => {
        jitterSum += j;
        jitterCount++;
      });
    });

    const currentGlobalMs = latestSnap?.globalAvgMs ?? 0;
    let maxCurrentNodeMs = currentGlobalMs;
    if (latestSnap) {
      Object.values(latestSnap.nodeLatencies).forEach((v: number) => {
        if (v > maxCurrentNodeMs) maxCurrentNodeMs = v;
      });
    }

    const globalSeverity: SeverityLevel =
      currentGlobalMs >= highThresholdMs ? 'HIGH' :
      currentGlobalMs >= mediumThresholdMs ? 'MEDIUM' :
      'LOW';

    const worstNodeSeverity: SeverityLevel =
      maxCurrentNodeMs >= highThresholdMs ? 'HIGH' :
      maxCurrentNodeMs >= mediumThresholdMs ? 'MEDIUM' :
      'LOW';

    return {
      currentGlobalMs,
      p99MeshMs: globals[p99Idx] ?? 0,
      maxPeakMs,
      avgJitterMs: jitterCount > 0 ? jitterSum / jitterCount : 0,
      highAlerts,
      mediumAlerts,
      lowCount,
      globalSeverity,
      worstNodeSeverity
    };
  }, [snapshots, latestSnap, mediumThresholdMs, highThresholdMs]);

  // Dynamic Dashboard Theme Tokens driven by overall cluster severity
  const activeDashboardSeverity =
    metrics.globalSeverity === 'HIGH' || metrics.worstNodeSeverity === 'HIGH'
      ? 'HIGH'
      : metrics.globalSeverity === 'MEDIUM' || metrics.worstNodeSeverity === 'MEDIUM'
      ? 'MEDIUM'
      : 'LOW';

  const dashboardTheme = useMemo(() => {
    if (activeDashboardSeverity === 'HIGH') {
      return {
        border: 'border-rose-500/55 shadow-[0_12px_45px_rgba(244,63,94,0.2)]',
        iconBox: 'bg-rose-500/20 border-rose-500/50 text-rose-300',
        badge: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
        label: 'ALERTA ALTA / CONTENCIÓN'
      };
    }
    if (activeDashboardSeverity === 'MEDIUM') {
      return {
        border: 'border-amber-500/50 shadow-[0_12px_45px_rgba(245,158,11,0.16)]',
        iconBox: 'bg-amber-500/20 border-amber-500/45 text-amber-300',
        badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
        label: 'ALERTA MEDIA / PRECAUCIÓN'
      };
    }
    return {
      border: 'border-emerald-500/35 shadow-[0_12px_40px_rgba(16,185,129,0.12)]',
      iconBox: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300',
      badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      label: 'NIVEL BAJO / ÓPTIMO'
    };
  }, [activeDashboardSeverity]);

  // SVG and responsive container refs
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(780);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(Math.max(320, containerRef.current.clientWidth - 24));
      }
    };
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    if (containerRef.current) observer.observe(containerRef.current);
    window.addEventListener('resize', updateWidth);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateWidth);
    };
  }, []);

  // D3 Multi-Line Chart Rendering
  useEffect(() => {
    if (!svgRef.current || snapshots.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const height = 280;
    const margin = { top: 24, right: 32, bottom: 32, left: 56 };
    const width = Math.max(320, containerWidth);
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const defs = svg.append('defs');

    // Area gradient for Global Mesh Average
    const globalGrad = defs.append('linearGradient')
      .attr('id', 'cilium-global-area-grad')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');
    globalGrad.append('stop').attr('offset', '0%').attr('stop-color', '#14b8a6').attr('stop-opacity', 0.16);
    globalGrad.append('stop').attr('offset', '100%').attr('stop-color', '#000000').attr('stop-opacity', 0.0);

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    // Scales
    const xExtent = d3.extent(snapshots, d => d.timestamp) as [Date, Date];
    const xScale = d3.scaleTime().domain(xExtent).range([0, innerWidth]);

    let maxObserved = highThresholdMs * 1.25;
    snapshots.forEach(s => {
      nodes.forEach(node => {
        if (isNodeVisible(node.id)) {
          const val = s.nodeLatencies[node.id] ?? s.globalAvgMs;
          if (val > maxObserved) maxObserved = val;
        }
      });
    });
    const yMax = Math.max(maxObserved * 1.15, 0.85);
    const yScale = d3.scaleLinear().domain([0, yMax]).range([innerHeight, 0]).nice();

    // Dynamic Threshold-Mapped Vertical Gradient for Global Average Line
    const yDomainMax = yScale.domain()[1];
    const lowPct = Math.max(0, Math.min(100, (lowThresholdMs / yDomainMax) * 100));
    const medPct = Math.max(lowPct, Math.min(100, (mediumThresholdMs / yDomainMax) * 100));
    const highPct = Math.max(medPct, Math.min(100, (highThresholdMs / yDomainMax) * 100));

    const severityStrokeGrad = defs.append('linearGradient')
      .attr('id', 'cilium-severity-stroke-grad')
      .attr('gradientUnits', 'userSpaceOnUse')
      .attr('x1', 0)
      .attr('y1', yScale(0))
      .attr('x2', 0)
      .attr('y2', yScale(yDomainMax));

    severityStrokeGrad.append('stop').attr('offset', '0%').attr('stop-color', '#10b981');
    severityStrokeGrad.append('stop').attr('offset', `${lowPct}%`).attr('stop-color', '#10b981');
    severityStrokeGrad.append('stop').attr('offset', `${medPct}%`).attr('stop-color', '#f59e0b');
    severityStrokeGrad.append('stop').attr('offset', `${highPct}%`).attr('stop-color', '#f43f5e');
    severityStrokeGrad.append('stop').attr('offset', '100%').attr('stop-color', '#f43f5e');

    // Dynamic Zone Bands (Bajo / Medio / Alto)
    if (showZoneBands) {
      const y0 = yScale(0);
      const yLow = yScale(Math.min(lowThresholdMs, yDomainMax));
      const yMed = yScale(Math.min(mediumThresholdMs, yDomainMax));
      const yHigh = yScale(Math.min(highThresholdMs, yDomainMax));
      const yTop = yScale(yDomainMax);

      // Low Zone (Emerald)
      g.append('rect')
        .attr('x', 0)
        .attr('y', yLow)
        .attr('width', innerWidth)
        .attr('height', Math.max(0, y0 - yLow))
        .attr('fill', 'rgba(16, 185, 129, 0.06)');

      // Medium Zone (Amber)
      g.append('rect')
        .attr('x', 0)
        .attr('y', yMed)
        .attr('width', innerWidth)
        .attr('height', Math.max(0, yLow - yMed))
        .attr('fill', 'rgba(245, 158, 11, 0.065)');

      // Elevated/Pre-High Zone (Orange-Amber)
      g.append('rect')
        .attr('x', 0)
        .attr('y', yHigh)
        .attr('width', innerWidth)
        .attr('height', Math.max(0, yMed - yHigh))
        .attr('fill', 'rgba(249, 115, 22, 0.08)');

      // High Alert Zone (Rose)
      g.append('rect')
        .attr('x', 0)
        .attr('y', yTop)
        .attr('width', innerWidth)
        .attr('height', Math.max(0, yHigh - yTop))
        .attr('fill', 'rgba(244, 63, 94, 0.11)');
    }

    // Horizontal Grid Lines
    g.append('g')
      .selectAll('line')
      .data(yScale.ticks(5))
      .enter()
      .append('line')
      .attr('x1', 0)
      .attr('x2', innerWidth)
      .attr('y1', d => yScale(d))
      .attr('y2', d => yScale(d))
      .attr('stroke', 'rgba(255,255,255,0.06)')
      .attr('stroke-dasharray', '3,3');

    // Y Axis
    const yAxis = d3.axisLeft(yScale)
      .ticks(5)
      .tickFormat(d => `${Number(d).toFixed(2)} ms`);
    const yAxisG = g.append('g').attr('class', 'font-mono text-[10px]').call(yAxis);
    yAxisG.select('.domain').attr('stroke', 'rgba(255,255,255,0.15)');
    yAxisG.selectAll('.tick line').attr('stroke', 'rgba(255,255,255,0.15)');
    yAxisG.selectAll('.tick text').attr('fill', 'rgba(255,255,255,0.55)');

    // X Axis
    const xAxis = d3.axisBottom(xScale)
      .ticks(Math.max(3, Math.floor(innerWidth / 120)))
      .tickFormat(d3.timeFormat('%H:%M:%S') as any);
    const xAxisG = g.append('g')
      .attr('class', 'font-mono text-[10px]')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(xAxis);
    xAxisG.select('.domain').attr('stroke', 'rgba(255,255,255,0.15)');
    xAxisG.selectAll('.tick line').attr('stroke', 'rgba(255,255,255,0.15)');
    xAxisG.selectAll('.tick text').attr('fill', 'rgba(255,255,255,0.55)');

    // 3 Threshold Reference Lines (Bajo / Medio / Alto)
    const thresholdLines = [
      { value: lowThresholdMs, label: `BAJO (${lowThresholdMs.toFixed(2)} ms)`, color: '#10b981', dash: '2,3' },
      { value: mediumThresholdMs, label: `MEDIO (${mediumThresholdMs.toFixed(2)} ms)`, color: '#f59e0b', dash: '4,3' },
      { value: highThresholdMs, label: `ALTO (${highThresholdMs.toFixed(2)} ms)`, color: '#f43f5e', dash: '6,3' }
    ];

    thresholdLines.forEach(th => {
      const ty = yScale(th.value);
      if (ty >= 0 && ty <= innerHeight) {
        g.append('line')
          .attr('x1', 0)
          .attr('x2', innerWidth)
          .attr('y1', ty)
          .attr('y2', ty)
          .attr('stroke', th.color)
          .attr('stroke-width', 1.3)
          .attr('stroke-dasharray', th.dash)
          .attr('opacity', 0.85);

        g.append('text')
          .attr('x', innerWidth - 4)
          .attr('y', ty - 4)
          .attr('text-anchor', 'end')
          .attr('fill', th.color)
          .attr('font-size', '9px')
          .attr('font-weight', 'bold')
          .attr('font-family', 'monospace')
          .text(th.label);
      }
    });

    // Global Mesh Average Area + Severity-Gradient Line
    if (showGlobalAvg) {
      const isGlobalDimmed = hoveredLegendId !== null && hoveredLegendId !== 'GLOBAL';

      const globalArea = d3.area<CiliumSnapshot>()
        .x(d => xScale(d.timestamp))
        .y0(innerHeight)
        .y1(d => yScale(d.globalAvgMs))
        .curve(d3.curveMonotoneX);

      g.append('path')
        .datum(snapshots)
        .attr('fill', 'url(#cilium-global-area-grad)')
        .attr('opacity', isGlobalDimmed ? 0.25 : 1)
        .attr('d', globalArea);

      const globalLine = d3.line<CiliumSnapshot>()
        .x(d => xScale(d.timestamp))
        .y(d => yScale(d.globalAvgMs))
        .curve(d3.curveMonotoneX);

      g.append('path')
        .datum(snapshots)
        .attr('fill', 'none')
        .attr('stroke', 'url(#cilium-severity-stroke-grad)')
        .attr('stroke-width', hoveredLegendId === 'GLOBAL' ? 3.5 : 2.4)
        .attr('stroke-dasharray', '6,3')
        .attr('opacity', isGlobalDimmed ? 0.2 : 0.95)
        .attr('d', globalLine);
    }

    // Per-Node Real-Time Lines with interactive legend focus
    nodes.forEach((node, idx) => {
      if (!isNodeVisible(node.id)) return;
      const color = NODE_COLORS[idx % NODE_COLORS.length];
      const isFocused = hoveredLegendId === node.id;
      const isDimmed = hoveredLegendId !== null && hoveredLegendId !== node.id;

      const nodeLine = d3.line<CiliumSnapshot>()
        .x(d => xScale(d.timestamp))
        .y(d => yScale(d.nodeLatencies[node.id] ?? d.globalAvgMs))
        .curve(d3.curveMonotoneX);

      g.append('path')
        .datum(snapshots)
        .attr('fill', 'none')
        .attr('stroke', color)
        .attr('stroke-width', isFocused ? 3.4 : 1.9)
        .attr('opacity', isDimmed ? 0.16 : isFocused ? 1 : 0.88)
        .attr('d', nodeLine);

      // Latest point dynamically colored by severity threshold
      const last = snapshots[snapshots.length - 1];
      if (last && !isDimmed) {
        const yVal = last.nodeLatencies[node.id] ?? last.globalAvgMs;
        const sevColor = getSeverityColorHex(getSeverity(yVal));
        g.append('circle')
          .attr('cx', xScale(last.timestamp))
          .attr('cy', yScale(yVal))
          .attr('r', isFocused ? 5 : 3.8)
          .attr('fill', sevColor)
          .attr('stroke', color)
          .attr('stroke-width', 1.8);
      }

      // Highlight breach points (Medium & High)
      if (!isDimmed) {
        const alertSnaps = snapshots.filter(s => (s.nodeLatencies[node.id] ?? 0) >= mediumThresholdMs);
        g.selectAll(`.alert-${node.id}`)
          .data(alertSnaps)
          .enter()
          .append('circle')
          .attr('cx', d => xScale(d.timestamp))
          .attr('cy', d => yScale(d.nodeLatencies[node.id] ?? d.globalAvgMs))
          .attr('r', d => ((d.nodeLatencies[node.id] ?? 0) >= highThresholdMs ? 4.8 : 3.4))
          .attr('fill', d => ((d.nodeLatencies[node.id] ?? 0) >= highThresholdMs ? 'rgba(244,63,94,0.35)' : 'rgba(245,158,11,0.3)'))
          .attr('stroke', d => ((d.nodeLatencies[node.id] ?? 0) >= highThresholdMs ? '#f43f5e' : '#f59e0b'))
          .attr('stroke-width', 1.4);
      }
    });

    // Crosshair vertical guide when hovering
    if (hoveredSnap && crosshairX !== null) {
      const cx = xScale(hoveredSnap.timestamp);
      g.append('line')
        .attr('x1', cx)
        .attr('x2', cx)
        .attr('y1', 0)
        .attr('y2', innerHeight)
        .attr('stroke', 'rgba(6, 182, 212, 0.6)')
        .attr('stroke-width', 1.2)
        .attr('stroke-dasharray', '3,3');

      nodes.forEach((node, idx) => {
        if (!isNodeVisible(node.id)) return;
        const color = NODE_COLORS[idx % NODE_COLORS.length];
        const yVal = hoveredSnap.nodeLatencies[node.id] ?? hoveredSnap.globalAvgMs;
        g.append('circle')
          .attr('cx', cx)
          .attr('cy', yScale(yVal))
          .attr('r', 4.5)
          .attr('fill', color)
          .attr('stroke', '#ffffff')
          .attr('stroke-width', 1.5);
      });
    }

    // Hover Overlay with Bisector
    const bisectDate = d3.bisector<CiliumSnapshot, Date>(d => d.timestamp).left;

    g.append('rect')
      .attr('width', innerWidth)
      .attr('height', innerHeight)
      .attr('fill', 'transparent')
      .style('cursor', 'crosshair')
      .on('mousemove', function (event) {
        const [mouseX] = d3.pointer(event);
        const x0 = xScale.invert(mouseX);
        const idx = bisectDate(snapshots, x0, 1);
        const d0 = snapshots[idx - 1];
        const d1 = snapshots[idx];
        let chosen = d0;
        if (d0 && d1) {
          chosen = (x0.getTime() - d0.timestamp.getTime() > d1.timestamp.getTime() - x0.getTime()) ? d1 : d0;
        }
        if (chosen) {
          setHoveredSnap(chosen);
          setCrosshairX(xScale(chosen.timestamp) + margin.left);
        }
      })
      .on('mouseleave', () => {
        setHoveredSnap(null);
        setCrosshairX(null);
      });

  }, [
    snapshots,
    nodes,
    hiddenNodes,
    soloNodeId,
    hoveredLegendId,
    showGlobalAvg,
    showZoneBands,
    lowThresholdMs,
    mediumThresholdMs,
    highThresholdMs,
    containerWidth,
    hoveredSnap,
    crosshairX
  ]);

  return (
    <div
      id="cilium-global-latency-chart"
      ref={containerRef}
      className={cn(
        "w-full rounded-2xl bg-black/80 border p-4 sm:p-5 font-mono space-y-4 backdrop-blur-xl relative overflow-hidden transition-colors duration-300",
        dashboardTheme.border,
        className
      )}
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-3">
          <div className={cn("w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors", dashboardTheme.iconBox)}>
            <Activity className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                Telemetría Cilium eBPF: Latencia de Red Global Inter-Nodo
              </h4>
              <span className={cn("text-[9px] font-bold px-2 py-0.5 rounded border transition-colors", dashboardTheme.badge)}>
                {dashboardTheme.label}
              </span>
              <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-teal-500/15 text-teal-300 border border-teal-500/30">
                {sdnPolicy === 'ZERO_TRUST_STRICT' ? 'WIREGUARD mTLS + eBPF' : 'DIRECT eBPF NATIVE'}
              </span>
            </div>
            <p className="text-[10px] text-white/60 mt-0.5">
              Gráfico multi-nodo en tiempo real con leyenda interactiva y umbrales dinámicos (Bajo / Medio / Alto).
            </p>
          </div>
        </div>

        {/* Stream & Threshold Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setShowThresholdControls(!showThresholdControls)}
            className={cn(
              "px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border",
              showThresholdControls
                ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
                : "bg-white/5 text-white/60 border-white/10 hover:text-white"
            )}
            title="Configurar umbrales de alerta Bajo / Medio / Alto"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Umbrales</span>
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={cn(
              "px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border",
              isPlaying
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30"
                : "bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30"
            )}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'EN VIVO' : 'PAUSADO'}</span>
          </button>

          <button
            onClick={handleInjectCongestion}
            className="px-2.5 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
            title="Simular ráfaga de congestión cross-node en la malla Cilium"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Simular Congestión</span>
          </button>

          <button
            onClick={handleReset}
            className="px-2 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 text-xs font-bold transition-all cursor-pointer"
            title="Restablecer ventana temporal"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Dynamic KPI Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
        <div className={cn(
          "p-2.5 rounded-xl border space-y-0.5 transition-colors",
          metrics.globalSeverity === 'HIGH' ? "bg-rose-950/30 border-rose-500/40" :
          metrics.globalSeverity === 'MEDIUM' ? "bg-amber-950/30 border-amber-500/40" :
          "bg-emerald-950/20 border-emerald-500/30"
        )}>
          <span className="text-[10px] text-white/50 uppercase">Latencia Global Media</span>
          <div className={cn(
            "text-sm font-bold",
            metrics.globalSeverity === 'HIGH' ? "text-rose-300" :
            metrics.globalSeverity === 'MEDIUM' ? "text-amber-300" :
            "text-emerald-300"
          )}>
            {metrics.currentGlobalMs.toFixed(3)} ms
          </div>
          <span className="text-[9px] text-white/60">
            Estado: {metrics.globalSeverity === 'HIGH' ? 'Crítico' : metrics.globalSeverity === 'MEDIUM' ? 'Precaución' : 'Nominal'}
          </span>
        </div>

        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
          <span className="text-[10px] text-white/40 uppercase">Percentil P99 Mesh</span>
          <div className={cn(
            "text-sm font-bold",
            metrics.p99MeshMs >= highThresholdMs ? "text-rose-400" :
            metrics.p99MeshMs >= mediumThresholdMs ? "text-amber-300" :
            "text-cyan-300"
          )}>
            {metrics.p99MeshMs.toFixed(3)} ms
          </div>
          <span className="text-[9px] text-white/40">Enrutamiento eBPF L3/L4</span>
        </div>

        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
          <span className="text-[10px] text-white/40 uppercase">Pico Máximo Nodo</span>
          <div className={cn(
            "text-sm font-bold",
            metrics.maxPeakMs >= highThresholdMs ? "text-rose-400" :
            metrics.maxPeakMs >= mediumThresholdMs ? "text-amber-300" :
            "text-emerald-300"
          )}>
            {metrics.maxPeakMs.toFixed(3)} ms
          </div>
          <span className="text-[9px] text-white/40">Ventana 35 muestras</span>
        </div>

        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
          <span className="text-[10px] text-white/40 uppercase">Alertas Medias</span>
          <div className={cn("text-sm font-bold", metrics.mediumAlerts > 0 ? "text-amber-300" : "text-white/70")}>
            {metrics.mediumAlerts} muestras
          </div>
          <span className="text-[9px] text-amber-300/70">Rango {mediumThresholdMs.toFixed(2)}–{highThresholdMs.toFixed(2)} ms</span>
        </div>

        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5 col-span-2 sm:col-span-1">
          <span className="text-[10px] text-white/40 uppercase">Alertas Altas (&ge;{highThresholdMs.toFixed(2)}ms)</span>
          <div className={cn(
            "text-sm font-bold flex items-center gap-1.5",
            metrics.highAlerts > 0 ? "text-rose-400" : "text-emerald-400"
          )}>
            {metrics.highAlerts > 0 && <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />}
            <span>{metrics.highAlerts} eventos</span>
          </div>
          <span className="text-[9px] text-white/40">{nodes.length} Nodos activos</span>
        </div>
      </div>

      {/* Customizable Alert Thresholds Panel (Bajo / Medio / Alto) */}
      {showThresholdControls && (
        <div className="p-3.5 rounded-xl bg-zinc-950/90 border border-white/10 space-y-3 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-xs font-bold text-white uppercase">
                Umbrales de Alerta Personalizables (Bajo / Medio / Alto)
              </span>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] text-white/40">Perfiles:</span>
              <button
                onClick={() => applyThresholdPreset('STRICT')}
                className="px-2 py-0.5 rounded bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold cursor-pointer"
              >
                Estricto
              </button>
              <button
                onClick={() => applyThresholdPreset('BALANCED')}
                className="px-2 py-0.5 rounded bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold cursor-pointer"
              >
                Balanceado
              </button>
              <button
                onClick={() => applyThresholdPreset('TOLERANT')}
                className="px-2 py-0.5 rounded bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 text-[10px] font-bold cursor-pointer"
              >
                Tolerante WAN
              </button>
              <button
                onClick={() => setShowZoneBands(!showZoneBands)}
                className={cn(
                  "px-2 py-0.5 rounded border text-[10px] font-bold cursor-pointer ml-1",
                  showZoneBands
                    ? "bg-white/15 text-white border-white/30"
                    : "bg-black/40 text-white/40 border-white/10"
                )}
              >
                {showZoneBands ? 'Zonas Visibles' : 'Zonas Ocultas'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Low Threshold */}
            <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/30 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-emerald-300 flex items-center gap-1.5 uppercase">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Umbral Bajo (Óptimo)
                </span>
                <span className="text-xs font-bold text-emerald-300">&le; {lowThresholdMs.toFixed(2)} ms</span>
              </div>
              <input
                type="range"
                min={0.05}
                max={1.2}
                step={0.05}
                value={lowThresholdMs}
                onChange={e => updateLowThreshold(parseFloat(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer h-1.5"
              />
            </div>

            {/* Medium Threshold */}
            <div className="p-2.5 rounded-lg bg-amber-950/20 border border-amber-500/30 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-amber-300 flex items-center gap-1.5 uppercase">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  Umbral Medio (Advertencia)
                </span>
                <span className="text-xs font-bold text-amber-300">&ge; {mediumThresholdMs.toFixed(2)} ms</span>
              </div>
              <input
                type="range"
                min={0.15}
                max={2.0}
                step={0.05}
                value={mediumThresholdMs}
                onChange={e => updateMediumThreshold(parseFloat(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer h-1.5"
              />
            </div>

            {/* High Threshold */}
            <div className="p-2.5 rounded-lg bg-rose-950/20 border border-rose-500/30 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-rose-300 flex items-center gap-1.5 uppercase">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  Umbral Alto (Crítico)
                </span>
                <span className="text-xs font-bold text-rose-300">&ge; {highThresholdMs.toFixed(2)} ms</span>
              </div>
              <input
                type="range"
                min={0.3}
                max={3.0}
                step={0.05}
                value={highThresholdMs}
                onChange={e => updateHighThreshold(parseFloat(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer h-1.5"
              />
            </div>
          </div>
        </div>
      )}

      {/* D3 Multi-Line SVG Canvas */}
      <div className="w-full overflow-hidden rounded-xl bg-black/75 border border-white/10 relative p-1">
        <svg
          ref={svgRef}
          width={containerWidth}
          height={280}
          className="w-full block overflow-visible"
        />

        {/* Multi-Node Tooltip */}
        {hoveredSnap && crosshairX !== null && (
          <div
            style={{
              left: `${Math.min(Math.max(12, crosshairX + 12), Math.max(12, containerWidth - 260))}px`,
              top: '14px'
            }}
            className="pointer-events-none absolute z-30 p-3 rounded-xl bg-slate-900/95 border border-teal-400/70 text-[10px] shadow-2xl backdrop-blur-md min-w-[245px] space-y-1.5"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-1">
              <span className="text-white/50">{hoveredSnap.timestamp.toLocaleTimeString()}</span>
              <span className={cn(
                "font-bold px-1.5 py-0.5 rounded",
                getSeverity(hoveredSnap.globalAvgMs) === 'HIGH' ? "bg-rose-500/20 text-rose-300" :
                getSeverity(hoveredSnap.globalAvgMs) === 'MEDIUM' ? "bg-amber-500/20 text-amber-300" :
                "bg-emerald-500/20 text-emerald-300"
              )}>
                Global: {hoveredSnap.globalAvgMs.toFixed(3)} ms
              </span>
            </div>

            <div className="space-y-1">
              {nodes.map((node, idx) => {
                if (!isNodeVisible(node.id)) return null;
                const color = NODE_COLORS[idx % NODE_COLORS.length];
                const rtt = hoveredSnap.nodeLatencies[node.id] ?? hoveredSnap.globalAvgMs;
                const sev = getSeverity(rtt);
                return (
                  <div key={node.id} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 truncate max-w-[140px]">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: color }} />
                      <span className="text-white/85 truncate">{getShortNodeName(node.name)}</span>
                    </div>
                    <span className={cn(
                      "font-bold font-mono",
                      sev === 'HIGH' ? "text-rose-400" :
                      sev === 'MEDIUM' ? "text-amber-300" :
                      "text-emerald-300"
                    )}>
                      {rtt.toFixed(3)} ms
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Legend Panel */}
      <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-3 text-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-white uppercase tracking-wider">
              Leyenda Interactiva de Nodos &amp; Severidad
            </span>
            <span className="text-[10px] text-white/45 hidden sm:inline">
              (Pasa el cursor para destacar • Clic para ocultar/mostrar • Icono mira para aislar)
            </span>
          </div>

          <div className="flex items-center gap-2">
            {(soloNodeId !== null || Object.values(hiddenNodes).some(Boolean)) && (
              <button
                onClick={showAllNodes}
                className="px-2 py-0.5 rounded bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-[10px] font-bold cursor-pointer"
              >
                Mostrar Todos ({nodes.length})
              </button>
            )}
          </div>
        </div>

        {/* Interactive Node Cards in Legend */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {/* Global Mesh Average Interactive Item */}
          <div
            onMouseEnter={() => setHoveredLegendId('GLOBAL')}
            onMouseLeave={() => setHoveredLegendId(null)}
            onClick={() => setShowGlobalAvg(!showGlobalAvg)}
            className={cn(
              "p-2 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-2",
              showGlobalAvg
                ? hoveredLegendId === 'GLOBAL'
                  ? "bg-white/15 border-white/60 shadow"
                  : "bg-black/60 border-white/20 hover:border-white/40"
                : "bg-black/30 border-white/5 opacity-45"
            )}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-4 h-0.5 border-t-2 border-dashed border-emerald-400 shrink-0" />
              <div className="truncate">
                <div className="text-[11px] font-bold text-white truncate">Media Global Cilium</div>
                <div className="text-[9px] text-white/45">Gradiente Dinámico Bajo→Alto</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className={cn(
                "text-[10px] font-bold px-1.5 py-0.5 rounded border",
                metrics.globalSeverity === 'HIGH' ? "bg-rose-500/20 text-rose-300 border-rose-500/40" :
                metrics.globalSeverity === 'MEDIUM' ? "bg-amber-500/20 text-amber-300 border-amber-500/40" :
                "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
              )}>
                {metrics.currentGlobalMs.toFixed(2)} ms
              </span>
              {showGlobalAvg ? <Eye className="w-3.5 h-3.5 text-white/60" /> : <EyeOff className="w-3.5 h-3.5 text-white/30" />}
            </div>
          </div>

          {/* Individual Cluster Nodes */}
          {nodes.map((node, idx) => {
            const color = NODE_COLORS[idx % NODE_COLORS.length];
            const visible = isNodeVisible(node.id);
            const isHovered = hoveredLegendId === node.id;
            const isSolo = soloNodeId === node.id;
            const currentRtt = latestSnap?.nodeLatencies[node.id] ?? metrics.currentGlobalMs;
            const sev = getSeverity(currentRtt);

            return (
              <div
                key={node.id}
                onMouseEnter={() => visible && setHoveredLegendId(node.id)}
                onMouseLeave={() => setHoveredLegendId(null)}
                onClick={() => toggleNodeVisibility(node.id)}
                className={cn(
                  "p-2 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-2",
                  visible
                    ? isHovered || isSolo
                      ? "bg-white/10 border-cyan-400/70 shadow"
                      : "bg-black/60 border-white/15 hover:border-white/30"
                    : "bg-black/30 border-white/5 opacity-45"
                )}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 ring-2 ring-black"
                    style={{ backgroundColor: visible ? color : '#475569' }}
                  />
                  <div className="truncate">
                    <div className="text-[11px] font-bold text-white truncate" title={node.name}>
                      {getShortNodeName(node.name)}
                    </div>
                    <div className="text-[9px] text-white/45">{node.ip}</div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span className={cn(
                    "text-[10px] font-bold px-1.5 py-0.5 rounded border",
                    sev === 'HIGH' ? "bg-rose-500/20 text-rose-300 border-rose-500/40" :
                    sev === 'MEDIUM' ? "bg-amber-500/20 text-amber-300 border-amber-500/40" :
                    "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                  )}>
                    {currentRtt.toFixed(2)} ms
                  </span>

                  <button
                    onClick={e => handleSoloNode(node.id, e)}
                    className={cn(
                      "p-1 rounded border transition-colors cursor-pointer",
                      isSolo
                        ? "bg-cyan-500/30 border-cyan-400 text-cyan-200"
                        : "bg-white/5 border-white/10 text-white/50 hover:text-white"
                    )}
                    title={isSolo ? "Salir de aislamiento" : "Aislar este nodo"}
                  >
                    <Crosshair className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Severity Zone Legend Footer */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-2 border-t border-white/10 text-[10px]">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="flex items-center gap-1.5 text-emerald-300 font-bold">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              Bajo (&lt; {mediumThresholdMs.toFixed(2)} ms)
            </span>
            <span className="flex items-center gap-1.5 text-amber-300 font-bold">
              <AlertTriangle className="w-3 h-3 text-amber-400" />
              Medio ({mediumThresholdMs.toFixed(2)}–{highThresholdMs.toFixed(2)} ms)
            </span>
            <span className="flex items-center gap-1.5 text-rose-300 font-bold">
              <ShieldCheck className="w-3 h-3 text-rose-400" />
              Alto (&ge; {highThresholdMs.toFixed(2)} ms)
            </span>
          </div>

          <span className="flex items-center gap-1.5 text-white/45 font-mono">
            <Globe className="w-3 h-3 text-teal-400" />
            Hubble eBPF Stream • 1.5s
          </span>
        </div>
      </div>
    </div>
  );
};
