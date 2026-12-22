import React, { useState, useMemo } from 'react';
import { 
  Mountain, 
  Layers, 
  Cpu, 
  Database, 
  Sliders, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Sparkles, 
  Lock, 
  EyeOff, 
  Server, 
  RefreshCw, 
  Zap, 
  Compass, 
  Globe2, 
  ShieldCheck, 
  MapPin, 
  TrendingUp, 
  BarChart3, 
  Radio, 
  FileCheck2, 
  FileSpreadsheet, 
  FileText, 
  Search, 
  Pickaxe, 
  Download, 
  Filter, 
  Printer, 
  ArrowUpRight, 
  Terminal, 
  SlidersHorizontal,
  FolderLock,
  Boxes,
  FileCode2,
  Atom
} from 'lucide-react';
import { cn } from '../lib/utils';

interface DrillHole {
  id: string;
  name: string;
  depthMeters: number;
  copperGrade: number; // %
  goldGrade: number;   // g/t
  lithology: string;
  alteration: string;
  coordinates: { x: number; y: number; elevation: number };
  status: 'Completado' | 'En Perforación' | 'Verificado Geoquímico';
}

interface TechnicalDocument {
  id: string;
  title: string;
  category: 'Informe NI 43-101' | 'Geoanálisis XRF' | 'Cartografía Regional' | 'Memorándum Sondajes';
  similarity: number;
  date: string;
  snippet: string;
  source: string;
  vectorId: string;
}

interface FieldNote {
  id: string;
  sampleId: string;
  zone: string;
  rockType: string;
  structures: string;
  xrfPreliminary: { Cu: string; Au: string; Fe: string };
  operatorTag: string;
  anonymized: boolean;
  timestamp: string;
}

export const LuminaOFSOLMineralInsightsEngine: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'INFERENCE' | 'FIELD_NOTES' | 'ORE_DASHBOARD' | 'SEMANTIC_SEARCH' | 'AGENT_WORKFLOW' | 'REPORTS' | 'ROADMAP'
  >('ORE_DASHBOARD');

  // 1. Estados de Inferencia Gemini & Geología
  const [selectedModel, setSelectedModel] = useState<'gemini-1.5-pro-geostratum' | 'gemini-geospectral-flash' | 'gemini-mineralis-orchestrator'>('gemini-1.5-pro-geostratum');
  const [targetMineral, setTargetMineral] = useState<'Pórfido Cuprífero' | 'Skarn Aurífero' | 'Salmuera de Litio' | 'Polimetálico Ag-Pb-Zn'>('Pórfido Cuprífero');
  const [customPrompt, setCustomPrompt] = useState('Analizar correlación entre alteración potásica periférica (biotita secundaria) y tenores de calcopirita en sondajes profundos (>450m).');
  const [isInferring, setIsInferring] = useState(false);
  const [inferenceResult, setInferenceResult] = useState<string | null>(
    `[ORQUESTADOR GEMINI-GEOSTRATUM v2.8]
> Diagnóstico Litológico: Brecha hidrotermal con cemento de sulfuros masivos.
> Minerales Guía Identificados: Calcopirita (4.2% vol), Bornita traza, Molibdenita en venillas tipo B.
> Vector Geométrico: Buzamiento preferente 68° NW, coincidente con falla maestra sintectónica.
> Recomendación Exploratoria: Proyectar sondaje gemelo inclinado a -70° con azimut 245° para interceptar clavo mineralizado de alta ley.`
  );

  // 2. Filtro de Frecuencia y Privacidad Ética (Mirror Privacy)
  const [frequencyHz, setFrequencyHz] = useState<number>(78);
  const [samplingResolution, setSamplingResolution] = useState<'Alta (10cm)' | 'Compuesta (1.0m)' | 'Económica (2.5m)'>('Compuesta (1.0m)');
  const [mirrorPurgeTimer, setMirrorPurgeTimer] = useState<number>(180); // segundos
  const [ephemeralMemoryBytes, setEphemeralMemoryBytes] = useState<number>(0);
  const [anonymizeCoordinates, setAnonymizeCoordinates] = useState<boolean>(true);

  // 3. Sondajes y Yacimientos (Dashboard)
  const [cutOffCopper, setCutOffCopper] = useState<number>(0.45);
  const [selectedHole, setSelectedHole] = useState<DrillHole | null>(null);

  const drillHoles: DrillHole[] = useMemo(() => [
    {
      id: 'DDH-2026-01',
      name: 'Pozo Centinela Alfa',
      depthMeters: 620,
      copperGrade: 1.14,
      goldGrade: 0.38,
      lithology: 'Pórfido Dacítico',
      alteration: 'Potásica intensa (Feldespato K + Biotita)',
      coordinates: { x: 342150, y: 7421800, elevation: 3420 },
      status: 'Verificado Geoquímico'
    },
    {
      id: 'DDH-2026-02',
      name: 'Pozo Falla Norte',
      depthMeters: 480,
      copperGrade: 0.62,
      goldGrade: 0.19,
      lithology: 'Brecha Turmalina',
      alteration: 'Fílica moderada (Sericita-Cuarzo-Pirita)',
      coordinates: { x: 342420, y: 7422050, elevation: 3480 },
      status: 'Completado'
    },
    {
      id: 'DDH-2026-03',
      name: 'Pozo Quebrada Sur',
      depthMeters: 810,
      copperGrade: 1.89,
      goldGrade: 0.72,
      lithology: 'Skarn Granate-Piroxeno',
      alteration: 'Progradación Cálcica + Retrógrada',
      coordinates: { x: 341900, y: 7421500, elevation: 3390 },
      status: 'Verificado Geoquímico'
    },
    {
      id: 'DDH-2026-04',
      name: 'Pozo Cúpula Este',
      depthMeters: 350,
      copperGrade: 0.28,
      goldGrade: 0.08,
      lithology: 'Andesita de Caja',
      alteration: 'Propilítica (Clorita-Epidota-Calcita)',
      coordinates: { x: 342800, y: 7422300, elevation: 3550 },
      status: 'Completado'
    },
    {
      id: 'DDH-2026-05',
      name: 'Pozo Blind Spot Beta',
      depthMeters: 540,
      copperGrade: 0.95,
      goldGrade: 0.44,
      lithology: 'Diorita Milonítica',
      alteration: 'Argílica intermedia',
      coordinates: { x: 342300, y: 7421680, elevation: 3410 },
      status: 'En Perforación'
    }
  ], []);

  // 4. Libretas de Campo (Local Processing)
  const [fieldNotes, setFieldNotes] = useState<FieldNote[]>([
    {
      id: 'NOTE-101',
      sampleId: 'GEO-LUM-941',
      zone: 'Sector Mantos Superiores',
      rockType: 'Toba Soldada Cristalográfica',
      structures: 'Cizallamiento dextral con relleno de cuarzo sacaroide',
      xrfPreliminary: { Cu: '1.42%', Au: '0.51 g/t', Fe: '14.8%' },
      operatorTag: 'Geol. Principal [Hash: #0x8F21]',
      anonymized: true,
      timestamp: '2026-09-02 16:45 UTC'
    },
    {
      id: 'NOTE-102',
      sampleId: 'GEO-LUM-942',
      zone: 'Cresta de Oxidados',
      rockType: 'Gossan Limonítico',
      structures: 'Stockwork denso de crisocola y malaquita en fracturas',
      xrfPreliminary: { Cu: '2.85%', Au: '0.12 g/t', Fe: '32.1%' },
      operatorTag: 'Geol. Junior [Hash: #0x4E9A]',
      anonymized: true,
      timestamp: '2026-09-03 08:30 UTC'
    }
  ]);
  const [newNoteZone, setNewNoteZone] = useState('');
  const [newNoteRock, setNewNoteRock] = useState('');
  const [newNoteStructures, setNewNoteStructures] = useState('');

  // 5. Búsqueda Semántica Vectorial (Pinecone + pgvector)
  const [searchQuery, setSearchQuery] = useState('halo de alteración sericítica y zonación de bornita en pórfidos');
  const [searchThreshold, setSearchThreshold] = useState<number>(0.82);
  const [documents] = useState<TechnicalDocument[]>([
    {
      id: 'DOC-NI-43-101-2026',
      title: 'Technical Report NI 43-101: Recursos Minerales del Pórfido Central',
      category: 'Informe NI 43-101',
      similarity: 0.948,
      date: 'Enero 2026',
      snippet: 'La alteración hidrotermal exhibe un núcleo potásico bien definido dominado por feldespato potásico y biotita secundaria, transicionando hacia halos fílicos con cuarzo-sericita-pirita...',
      source: 'Consorcio Auditor Geológico Independiente',
      vectorId: 'vec_7f83a9d1'
    },
    {
      id: 'DOC-XRF-SPECTRUM',
      title: 'Espectrometría Portátil XRF y Geoquímica de Barrenos de Detalle',
      category: 'Geoanálisis XRF',
      similarity: 0.912,
      date: 'Agosto 2026',
      snippet: 'Análisis multi-elemental en 320 metros de testigos confirma alta correlación entre Mo (>180 ppm) y leyes cupríferas superiores al 0.8% CuEq.',
      source: 'Laboratorio de Geo-Automatización Lumina',
      vectorId: 'vec_3b118a99'
    },
    {
      id: 'DOC-REGIONAL-STRAT',
      title: 'Cartografía Metalogenética y Correlación Tectónica de Falla Maestra',
      category: 'Cartografía Regional',
      similarity: 0.865,
      date: 'Mayo 2026',
      snippet: 'El régimen transpresivo eoceno-oligoceno actuó como trampa estructural canalizando fluidos magmáticos enriquecidos en volátiles y metales de base.',
      source: 'Servicio Geológico y Minero Andino',
      vectorId: 'vec_1c44bb02'
    }
  ]);

  // Manejador de Inferencia
  const handleRunInference = () => {
    setIsInferring(true);
    setEphemeralMemoryBytes(4128);
    setTimeout(() => {
      setIsInferring(false);
      setInferenceResult(
        `[INFERENCIA COMPLETADA CON MOTOR ${selectedModel.toUpperCase()}]
> Objetivo: ${targetMineral}
> Modelo Geológico de Bloques: 38 celdas computadas en memoria volátil de Cloud Run.
> Índice de Probabilidad Económica: 89.4% (Confianza Bayesian: 0.92)
> Intersección Óptima Detectada: Entre niveles 3,150 m y 2,920 m s.n.m.
> Vector Mineralizante: Ley proyectada de Cu equivalente: 1.45% CuEq (Au 0.42 g/t + Mo 220 ppm).
> Estado de Privacidad: 0 Bytes retenidos en almacenamiento persistente. Datos purgados del contenedor.`
      );
    }, 1400);
  };

  // Manejador de Adición de Libreta de Campo
  const handleAddFieldNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteZone || !newNoteRock) return;

    const newEntry: FieldNote = {
      id: `NOTE-${Date.now().toString().slice(-3)}`,
      sampleId: `GEO-LUM-${Math.floor(100 + Math.random() * 900)}`,
      zone: newNoteZone,
      rockType: newNoteRock,
      structures: newNoteStructures || 'Fracturamiento homogéneo con óxidos superficiales',
      xrfPreliminary: { Cu: '0.88%', Au: '0.24 g/t', Fe: '8.4%' },
      operatorTag: 'Operador Local [ZKP Validated]',
      anonymized: anonymizeCoordinates,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC'
    };

    setFieldNotes([newEntry, ...fieldNotes]);
    setNewNoteZone('');
    setNewNoteRock('');
    setNewNoteStructures('');
    setEphemeralMemoryBytes(prev => prev + 1024);
  };

  // Exportar a CSV
  const handleExportCSV = () => {
    const headers = ['ID_Pozo', 'Nombre', 'Profundidad_m', 'Ley_Cobre_Pct', 'Ley_Oro_gt', 'Litologia', 'Alteracion', 'UTM_X', 'UTM_Y', 'Cota_m', 'Estado'];
    const rows = drillHoles.map(dh => [
      dh.id,
      dh.name,
      dh.depthMeters,
      dh.copperGrade,
      dh.goldGrade,
      `"${dh.lithology}"`,
      `"${dh.alteration}"`,
      anonymizeCoordinates ? 'MASKED_GEO' : dh.coordinates.x,
      anonymizeCoordinates ? 'MASKED_GEO' : dh.coordinates.y,
      dh.coordinates.elevation,
      dh.status
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `LuminaOFSOL_Mineral_Prospect_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Exportar Reporte Técnico
  const handleExportReport = () => {
    const reportWindow = window.open('', '_blank');
    if (reportWindow) {
      reportWindow.document.write(`
        <html>
          <head>
            <title>Informe Geológico LuminaOFSOL - Certificación NI 43-101</title>
            <style>
              body { font-family: 'Segoe UI', system-ui, sans-serif; padding: 40px; color: #1e293b; line-height: 1.6; }
              h1 { color: #0f172a; border-bottom: 2px solid #059669; padding-bottom: 8px; }
              .badge { background: #ecfdf5; color: #047857; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600; }
              table { width: 100%; border-collapse: collapse; margin-top: 20px; }
              th, td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; font-size: 13px; }
              th { background: #f8fafc; font-weight: 600; }
              .footer { margin-top: 40px; font-size: 11px; color: #64748b; border-top: 1px dashed #cbd5e1; padding-top: 12px; }
            </style>
          </head>
          <body>
            <h1>LuminaOFSOL Mineral Insights Engine</h1>
            <p><strong>Certificación Técnica de Yacimiento & Auditoría de Soberanía de Datos</strong></p>
            <p><span class="badge">ESTÁNDAR PRIVACIDAD ÉTICA: ZERO RETENTION</span> &nbsp; Fecha: ${new Date().toLocaleDateString()}</p>
            <h3>1. Resumen de Perforación y Leyes de Yacimiento</h3>
            <table>
              <thead>
                <tr>
                  <th>Sondaje</th>
                  <th>Litología Principal</th>
                  <th>Profundidad</th>
                  <th>Ley Cu (%)</th>
                  <th>Ley Au (g/t)</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                ${drillHoles.map(d => `
                  <tr>
                    <td><strong>${d.id}</strong> - ${d.name}</td>
                    <td>${d.lithology}</td>
                    <td>${d.depthMeters} m</td>
                    <td><strong>${d.copperGrade}%</strong></td>
                    <td>${d.goldGrade} g/t</td>
                    <td>${d.status}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
            <h3>2. Dictamen del Motor de Inferencia Gemini Geológico</h3>
            <pre style="background: #f1f5f9; padding: 15px; border-radius: 6px; font-size: 12px; white-space: pre-wrap;">${inferenceResult}</pre>
            <div class="footer">
              Generado automáticamente mediante orquestación LangChain en Google Cloud Run Serverless. Cifrado E2EE con Clerk Auth y anonimización de geocercas activada.
            </div>
          </body>
        </html>
      `);
      reportWindow.document.close();
      reportWindow.focus();
    }
  };

  // Filtrado de pozos por ley de corte
  const filteredHoles = drillHoles.filter(dh => dh.copperGrade >= cutOffCopper);
  const avgFilteredGrade = filteredHoles.length > 0 
    ? (filteredHoles.reduce((acc, h) => acc + h.copperGrade, 0) / filteredHoles.length).toFixed(2) 
    : '0.00';

  return (
    <div id="lumina-mineral-insights-engine" className="w-full bg-slate-950 text-slate-100 rounded-2xl border border-emerald-500/20 shadow-2xl overflow-hidden font-sans">
      {/* Cabecera Principal */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border-b border-emerald-500/20 p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400">
                <Pickaxe className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                    LuminaOFSOL Mineral Insights Engine
                  </h1>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300">
                    v2026.9 GeoAI
                  </span>
                </div>
                <p className="text-sm text-slate-400 mt-1 max-w-2xl">
                  Arquitectura de IA personalizada para la prospección geológica y análisis de yacimientos con soberanía de datos, orquestación de agentes en Cloud Run y privacidad ética de espejo.
                </p>
              </div>
            </div>
          </div>

          {/* Indicadores en Vivo */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Privacidad Espejo</span>
              </div>
              <div className="text-sm font-semibold text-emerald-400 font-mono flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                0 Bytes Persistidos
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                <span>Backend Serverless</span>
              </div>
              <div className="text-sm font-semibold text-slate-200 font-mono">
                FastAPI + Cloud Run
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 col-span-2 sm:col-span-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                <Database className="w-3.5 h-3.5 text-amber-400" />
                <span>Vectores Geológicos</span>
              </div>
              <div className="text-sm font-semibold text-amber-300 font-mono">
                Pinecone & pgvector
              </div>
            </div>
          </div>
        </div>

        {/* Barra de Navegación por Pestañas */}
        <div className="flex flex-wrap gap-2 mt-6 pt-4 border-t border-slate-800/80">
          <button
            id="tab-ore-dashboard"
            onClick={() => setActiveTab('ORE_DASHBOARD')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'ORE_DASHBOARD'
                ? "bg-emerald-500 text-slate-950 font-semibold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <BarChart3 className="w-4 h-4" />
            Yacimientos & Sondajes
          </button>

          <button
            id="tab-inference"
            onClick={() => setActiveTab('INFERENCE')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'INFERENCE'
                ? "bg-emerald-500 text-slate-950 font-semibold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Sparkles className="w-4 h-4" />
            Inferencia Gemini Geo
          </button>

          <button
            id="tab-field-notes"
            onClick={() => setActiveTab('FIELD_NOTES')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'FIELD_NOTES'
                ? "bg-emerald-500 text-slate-950 font-semibold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <FileText className="w-4 h-4" />
            Libretas de Campo Éticas
          </button>

          <button
            id="tab-semantic-search"
            onClick={() => setActiveTab('SEMANTIC_SEARCH')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'SEMANTIC_SEARCH'
                ? "bg-emerald-500 text-slate-950 font-semibold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Search className="w-4 h-4" />
            Búsqueda Semántica Vectorial
          </button>

          <button
            id="tab-agent-workflow"
            onClick={() => setActiveTab('AGENT_WORKFLOW')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'AGENT_WORKFLOW'
                ? "bg-emerald-500 text-slate-950 font-semibold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Boxes className="w-4 h-4" />
            Flujo de Agentes & Espejo
          </button>

          <button
            id="tab-reports"
            onClick={() => setActiveTab('REPORTS')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'REPORTS'
                ? "bg-emerald-500 text-slate-950 font-semibold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <Download className="w-4 h-4" />
            Reportes CSV / PDF
          </button>

          <button
            id="tab-roadmap"
            onClick={() => setActiveTab('ROADMAP')}
            className={cn(
              "px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-all flex items-center gap-2",
              activeTab === 'ROADMAP'
                ? "bg-emerald-500 text-slate-950 font-semibold shadow-lg shadow-emerald-500/20"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800"
            )}
          >
            <TrendingUp className="w-4 h-4" />
            Hitos Roadmap 2030
          </button>
        </div>
      </div>

      {/* Contenido Dinámico de las Pestañas */}
      <div className="p-6 md:p-8 space-y-6">

        {/* PESTAÑA 1: DASHBOARD INTERACTIVO DE YACIMIENTOS & SONDAJES */}
        {activeTab === 'ORE_DASHBOARD' && (
          <div className="space-y-6">
            {/* Control Superior de Corte y Filtros */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Compass className="w-5 h-5 text-emerald-400" />
                    Modelo de Bloques & Perfil Estratigráfico de Sondajes
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Visualización en tiempo real de leyes minerales (Cu % / Au g/t), alteración hidrotermal y coordenadas anonimizadas.
                  </p>
                </div>

                <div className="flex items-center gap-4 bg-slate-950 px-4 py-2.5 rounded-lg border border-slate-800">
                  <div className="text-xs">
                    <span className="text-slate-400">Ley de Corte (Cut-Off):</span>{' '}
                    <span className="font-mono font-bold text-emerald-400">{cutOffCopper.toFixed(2)}% Cu</span>
                  </div>
                  <input
                    id="cutoff-range"
                    type="range"
                    min="0.20"
                    max="1.50"
                    step="0.05"
                    value={cutOffCopper}
                    onChange={(e) => setCutOffCopper(parseFloat(e.target.value))}
                    className="w-32 accent-emerald-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Métricas Resumen */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 pt-4 border-t border-slate-800 text-xs">
                <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/60">
                  <span className="text-slate-400">Pozos Activos:</span>
                  <p className="text-lg font-bold text-white font-mono mt-0.5">{filteredHoles.length} / {drillHoles.length}</p>
                </div>
                <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/60">
                  <span className="text-slate-400">Ley Media Filtrada:</span>
                  <p className="text-lg font-bold text-emerald-400 font-mono mt-0.5">{avgFilteredGrade}% Cu</p>
                </div>
                <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/60">
                  <span className="text-slate-400">Metraje Perforado Total:</span>
                  <p className="text-lg font-bold text-cyan-400 font-mono mt-0.5">2,800 m</p>
                </div>
                <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/60">
                  <span className="text-slate-400">Interpolación:</span>
                  <p className="text-sm font-semibold text-amber-400 font-mono mt-1">Kriging Ordinario 3D</p>
                </div>
              </div>
            </div>

            {/* Grilla de Pozos e Interactividad */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Lista de Sondajes */}
              <div className="lg:col-span-2 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                  <span>Sondajes que superan la ley de corte ({cutOffCopper.toFixed(2)}% Cu)</span>
                  <button 
                    onClick={handleExportCSV}
                    className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    Descargar CSV
                  </button>
                </div>

                <div className="space-y-2.5">
                  {filteredHoles.map((hole) => {
                    const isSelected = selectedHole?.id === hole.id;
                    return (
                      <div
                        key={hole.id}
                        onClick={() => setSelectedHole(hole)}
                        className={cn(
                          "p-4 rounded-xl border transition-all cursor-pointer",
                          isSelected
                            ? "bg-emerald-950/30 border-emerald-500 shadow-md shadow-emerald-500/10"
                            : "bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900"
                        )}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-800 rounded-lg text-emerald-400 font-mono text-xs font-bold">
                              {hole.id}
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-white">{hole.name}</h4>
                              <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                                <span>{hole.lithology}</span>
                                <span>•</span>
                                <span>{hole.depthMeters} m prof.</span>
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 text-xs font-mono">
                            <div className="text-right">
                              <span className="text-slate-400 text-[10px]">LEY COBRE</span>
                              <p className="text-emerald-400 font-bold text-sm">{hole.copperGrade}% Cu</p>
                            </div>
                            <div className="text-right">
                              <span className="text-slate-400 text-[10px]">LEY ORO</span>
                              <p className="text-amber-300 font-bold text-sm">{hole.goldGrade} g/t</p>
                            </div>
                            <span className={cn(
                              "px-2 py-0.5 rounded text-[10px] font-sans font-medium",
                              hole.status === 'Verificado Geoquímico'
                                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                                : hole.status === 'En Perforación'
                                ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                                : "bg-slate-800 text-slate-300"
                            )}>
                              {hole.status}
                            </span>
                          </div>
                        </div>

                        {/* Barra de Proporción Mineral */}
                        <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center gap-3 text-[11px] text-slate-400">
                          <span className="font-mono text-[10px] text-slate-500">Alteración:</span>
                          <span className="truncate">{hole.alteration}</span>
                        </div>
                      </div>
                    );
                  })}

                  {filteredHoles.length === 0 && (
                    <div className="p-8 text-center text-slate-500 bg-slate-900/40 rounded-xl border border-dashed border-slate-800">
                      <AlertTriangle className="w-8 h-8 text-amber-400/50 mx-auto mb-2" />
                      <p className="text-sm">Ningún sondaje supera la ley de corte actual ({cutOffCopper}% Cu).</p>
                      <p className="text-xs text-slate-600 mt-1">Disminuye el control deslizante para visualizar más muestras.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Panel de Detalle del Sondaje Seleccionado */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Atom className="w-4 h-4 text-emerald-400" />
                      Análisis Estratigráfico
                    </h4>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {selectedHole ? selectedHole.id : 'Selecciona un pozo'}
                    </span>
                  </div>

                  {selectedHole ? (
                    <div className="mt-4 space-y-4 text-xs">
                      <div>
                        <span className="text-slate-400 block text-[11px]">Identificación Geológica</span>
                        <p className="text-sm font-bold text-white mt-0.5">{selectedHole.name}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 bg-slate-950 p-3 rounded-lg border border-slate-800">
                        <div>
                          <span className="text-slate-500 text-[10px]">Cobre Ley (Cu)</span>
                          <p className="text-emerald-400 font-mono font-bold text-base">{selectedHole.copperGrade}%</p>
                        </div>
                        <div>
                          <span className="text-slate-500 text-[10px]">Oro Ley (Au)</span>
                          <p className="text-amber-400 font-mono font-bold text-base">{selectedHole.goldGrade} g/t</p>
                        </div>
                        <div className="col-span-2 pt-2 border-t border-slate-800/80">
                          <span className="text-slate-500 text-[10px]">Profundidad Interceptada</span>
                          <p className="text-slate-200 font-mono font-medium">{selectedHole.depthMeters} metros verticales</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div>
                          <span className="text-slate-400 block text-[11px]">Unidad Litológica:</span>
                          <p className="text-slate-200 font-medium">{selectedHole.lithology}</p>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[11px]">Asociación de Alteración:</span>
                          <p className="text-emerald-300/90 text-[11px] leading-relaxed">{selectedHole.alteration}</p>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[11px]">Coordenadas UTM (WGS84):</span>
                          <p className="font-mono text-slate-400 text-[11px]">
                            {anonymizeCoordinates 
                              ? 'E: [PROTEGIDO_ZKP] • N: [PROTEGIDO_ZKP] • Cota: 3,420m' 
                              : `E: ${selectedHole.coordinates.x} • N: ${selectedHole.coordinates.y} • Z: ${selectedHole.coordinates.elevation}m`}
                          </p>
                        </div>
                      </div>

                      {/* Simulación Gráfica de Testigo de Sondaje */}
                      <div className="pt-2">
                        <span className="text-slate-400 text-[10px] block mb-1">Columna Litológica Estratificada:</span>
                        <div className="w-full h-8 rounded-md overflow-hidden flex border border-slate-800">
                          <div className="bg-amber-700/60 h-full flex-1 flex items-center justify-center text-[9px] font-mono text-amber-200" title="Oxidados 0-120m">
                            Ox (120m)
                          </div>
                          <div className="bg-emerald-700/80 h-full flex-[2] flex items-center justify-center text-[9px] font-mono text-emerald-100 font-bold" title="Zona Sulfuros Alta Ley">
                            Cu-Py ({selectedHole.depthMeters - 220}m)
                          </div>
                          <div className="bg-slate-700 h-full flex-1 flex items-center justify-center text-[9px] font-mono text-slate-300" title="Basamento">
                            Basamento
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-8 text-center text-slate-500 py-12">
                      <Compass className="w-8 h-8 mx-auto mb-2 text-slate-600" />
                      <p className="text-xs">Haz clic sobre cualquier sondaje de la lista para inspeccionar sus características petrográficas.</p>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Mirror Privacy Activo
                  </span>
                  <span className="text-slate-500">FastAPI Agentic</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PESTAÑA 2: INFERENCIA GEMINI PERSONALIZADA PARA GEOLOGÍA */}
        {activeTab === 'INFERENCE' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-emerald-400" />
                    Motor de Inferencia Geológica Especializado Gemini
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Modelos multimodales ajustados con taxonomía petrográfica, termodinámica de fluidos hidrotermales y cálculos de ley de corte.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <select
                    id="select-gemini-model"
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value as any)}
                    className="bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded-lg px-3 py-2 focus:ring-1 focus:ring-emerald-500 outline-none font-mono"
                  >
                    <option value="gemini-1.5-pro-geostratum">Gemini 1.5 Pro GeoStratum (Razonamiento Complejo)</option>
                    <option value="gemini-geospectral-flash">Gemini GeoSpectral Flash (Baja Latencia 120ms)</option>
                    <option value="gemini-mineralis-orchestrator">Gemini Mineralis Orchestrator (Multi-Agente)</option>
                  </select>

                  <select
                    id="select-target-mineral"
                    value={targetMineral}
                    onChange={(e) => setTargetMineral(e.target.value as any)}
                    className="bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded-lg px-3 py-2 focus:ring-1 focus:ring-emerald-500 outline-none"
                  >
                    <option value="Pórfido Cuprífero">Pórfido Cuprífero (Cu-Mo-Au)</option>
                    <option value="Skarn Aurífero">Skarn Aurífero (Au-Fe-Cu)</option>
                    <option value="Salmuera de Litio">Salmuera de Litio (Li-K-B)</option>
                    <option value="Polimetálico Ag-Pb-Zn">Vetas Epitermales (Ag-Pb-Zn)</option>
                  </select>
                </div>
              </div>

              {/* Formulario de Consulta del Geólogo */}
              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="geology-prompt" className="text-xs font-semibold text-slate-300 block mb-1.5">
                    Instrucción de Prospección o Consulta Petrográfica:
                  </label>
                  <textarea
                    id="geology-prompt"
                    rows={3}
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none font-mono leading-relaxed"
                    placeholder="Ej. Evaluar potencial de enriquecimiento supergénico secundario a partir de la presencia de calcosina y covelina..."
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Server className="w-4 h-4 text-cyan-400" />
                    <span>Ejecución en Contenedor Efímero Google Cloud Run (Python 3.12 + LangChain)</span>
                  </div>

                  <button
                    id="btn-run-inference"
                    onClick={handleRunInference}
                    disabled={isInferring}
                    className={cn(
                      "px-5 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all",
                      isInferring
                        ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                        : "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20"
                    )}
                  >
                    {isInferring ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Orquestando Agentes Geo...
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4" />
                        Ejecutar Inferencia Gemini
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Salida de la Inferencia */}
              {inferenceResult && (
                <div className="mt-6 pt-5 border-t border-slate-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <Terminal className="w-4 h-4 text-emerald-400" />
                      Resultado Sintetizado de Inferencia & Dictamen Técnico
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
                      Inferencia Segura • No-Trace Persistence
                    </span>
                  </div>

                  <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 text-xs font-mono text-emerald-300/90 whitespace-pre-wrap leading-relaxed">
                    {inferenceResult}
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}

        {/* PESTAÑA 3: LIBRETAS DE CAMPO ÉTICAS & PROCESAMIENTO LOCAL */}
        {activeTab === 'FIELD_NOTES' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Formulario de Registro de Libreta */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2 pb-3 border-b border-slate-800">
                  <FileCode2 className="w-4 h-4 text-emerald-400" />
                  Ingesta de Libreta de Campo
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Las notas geológicas se anonimizan en el cliente antes de procesarse en memoria volátil de Cloud Run, garantizando la privacidad ética del operador.
                </p>

                <form onSubmit={handleAddFieldNote} className="mt-4 space-y-3">
                  <div>
                    <label className="text-[11px] font-medium text-slate-300 block mb-1">Sector o Afloramiento:</label>
                    <input
                      type="text"
                      value={newNoteZone}
                      onChange={(e) => setNewNoteZone(e.target.value)}
                      placeholder="Ej. Quebrada Colorada - Trinchera T-04"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-medium text-slate-300 block mb-1">Litología & Tipo de Roca:</label>
                    <input
                      type="text"
                      value={newNoteRock}
                      onChange={(e) => setNewNoteRock(e.target.value)}
                      placeholder="Ej. Tonalita porfídica con diques de aplita"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-medium text-slate-300 block mb-1">Estructuras y Alteración Observada:</label>
                    <textarea
                      rows={2}
                      value={newNoteStructures}
                      onChange={(e) => setNewNoteStructures(e.target.value)}
                      placeholder="Ej. Relleno de hematita especular, cizallamiento con buzamiento 55° SE..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="anon-check"
                      checked={anonymizeCoordinates}
                      onChange={(e) => setAnonymizeCoordinates(e.target.checked)}
                      className="accent-emerald-500 rounded cursor-pointer"
                    />
                    <label htmlFor="anon-check" className="text-xs text-slate-300 cursor-pointer select-none">
                      Anonimizar geocercas propietarias (ZKP)
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs rounded-lg transition-all shadow-md shadow-emerald-500/10 flex items-center justify-center gap-2"
                  >
                    <FileCheck2 className="w-4 h-4" />
                    Registrar Muestra en Espejo Volátil
                  </button>
                </form>
              </div>

              {/* Registro de Muestras en Memoria */}
              <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-xl p-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-emerald-400" />
                    <h3 className="text-sm font-semibold text-white">Muestras de Campo Activas en Memoria</h3>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded border border-cyan-800/60">
                    Memoria Transitoria: {ephemeralMemoryBytes} Bytes
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {fieldNotes.map((note) => (
                    <div key={note.id} className="p-4 bg-slate-950 rounded-xl border border-slate-800/80 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800/60">
                            {note.sampleId}
                          </span>
                          <span className="text-sm font-semibold text-white">{note.zone}</span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-500">{note.timestamp}</span>
                      </div>

                      <div className="text-xs text-slate-300">
                        <span className="text-slate-500">Litología:</span> {note.rockType}
                      </div>
                      <div className="text-xs text-slate-400">
                        <span className="text-slate-500">Estructuras:</span> {note.structures}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-900 text-[11px]">
                        <div className="flex items-center gap-3 font-mono">
                          <span className="text-emerald-400">Cu: {note.xrfPreliminary.Cu}</span>
                          <span className="text-amber-300">Au: {note.xrfPreliminary.Au}</span>
                          <span className="text-slate-400">Fe: {note.xrfPreliminary.Fe}</span>
                        </div>
                        <span className="text-slate-500 text-[10px] flex items-center gap-1">
                          <EyeOff className="w-3 h-3 text-slate-500" />
                          {note.operatorTag}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PESTAÑA 4: BÚSQUEDA SEMÁNTICA VECTORIAL (PINECONE & PGVECTOR) */}
        {activeTab === 'SEMANTIC_SEARCH' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Search className="w-5 h-5 text-emerald-400" />
                    Búsqueda Semántica Vectorial en Informes Geológicos
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Embeddings geocientíficos indexados en Pinecone y PostgreSQL con extensión pgvector para consultas por similitud de coseno.
                  </p>
                </div>

                <div className="flex items-center gap-3 bg-slate-950 px-3.5 py-1.5 rounded-lg border border-slate-800 text-xs">
                  <span className="text-slate-400">Umbral Similitud:</span>
                  <span className="font-mono text-emerald-400 font-bold">{searchThreshold.toFixed(2)}</span>
                  <input
                    type="range"
                    min="0.70"
                    max="0.98"
                    step="0.02"
                    value={searchThreshold}
                    onChange={(e) => setSearchThreshold(parseFloat(e.target.value))}
                    className="w-24 accent-emerald-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Barra de Búsqueda */}
              <div className="mt-5">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                  <input
                    id="input-semantic-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar conceptos geológicos, alteración hidrotermal, firmas geoquímicas..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-200 outline-none focus:border-emerald-500 font-mono"
                  />
                </div>
              </div>

              {/* Documentos Encontrados */}
              <div className="mt-6 space-y-3">
                <span className="text-xs font-semibold text-slate-400 block px-1">
                  Resultados Vectoriales Recuperados por LangChain Retriever:
                </span>

                {documents
                  .filter(doc => doc.similarity >= searchThreshold)
                  .map((doc) => (
                    <div key={doc.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 hover:border-slate-700 transition-all space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-800/50">
                            {doc.category}
                          </span>
                          <h4 className="text-sm font-semibold text-white">{doc.title}</h4>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-mono">
                          <span className="text-slate-400 text-[11px]">Similitud Coseno:</span>
                          <span className="text-emerald-400 font-bold">{(doc.similarity * 100).toFixed(1)}%</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-lg border border-slate-800/50">
                        "{doc.snippet}"
                      </p>

                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                        <span>Fuente: {doc.source} ({doc.date})</span>
                        <span className="font-mono text-[10px]">Vector ID: {doc.vectorId}</span>
                      </div>
                    </div>
                  ))}

                {documents.filter(doc => doc.similarity >= searchThreshold).length === 0 && (
                  <div className="p-8 text-center text-slate-500 bg-slate-950/40 rounded-xl border border-dashed border-slate-800">
                    <p className="text-xs">No hay fragmentos documentales con similitud superior al {(searchThreshold * 100).toFixed(0)}%.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* PESTAÑA 5: FLUJO DE AGENTES (AGENTIC WORKFLOW) & MIRROR PRIVACY */}
        {activeTab === 'AGENT_WORKFLOW' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <h3 className="text-base font-semibold text-white flex items-center gap-2 pb-3 border-b border-slate-800">
                <Boxes className="w-5 h-5 text-emerald-400" />
                Arquitectura de Agentes LangChain & Espejo Privado (Mirror Privacy)
              </h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Los datos del usuario residen exclusivamente en contenedores aislados de Google Cloud Run sin almacenamiento persistente de intenciones, garantizando que el sistema procese ecos temporales de pensamiento sin traza permanente.
              </p>

              {/* Diagrama Conceptual de Flujo de Agentes */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center font-mono text-[11px]">1</span>
                    Orquestador Gemini
                  </div>
                  <p className="text-xs text-slate-300">
                    Recibe la consulta del geólogo y descompone el plan en subtareas para agentes especializados.
                  </p>
                  <div className="pt-2 text-[10px] font-mono text-slate-500 border-t border-slate-900">
                    LangChain AgentExecutor
                  </div>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400">
                    <span className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center font-mono text-[11px]">2</span>
                    Agente Litológico & XRF
                  </div>
                  <p className="text-xs text-slate-300">
                    Normaliza registros de sondajes, ensayos de fluorescencia de rayos X y cálculos de tenores.
                  </p>
                  <div className="pt-2 text-[10px] font-mono text-slate-500 border-t border-slate-900">
                    Python 3.12 / NumPy
                  </div>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                    <span className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center font-mono text-[11px]">3</span>
                    Recuperador Vectorial
                  </div>
                  <p className="text-xs text-slate-300">
                    Busca análogos geológicos en bases vectoriales sin exponer nombres ni coordenadas confidenciales.
                  </p>
                  <div className="pt-2 text-[10px] font-mono text-slate-500 border-t border-slate-900">
                    Pinecone / pgvector
                  </div>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/40 bg-emerald-950/20 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/30 flex items-center justify-center font-mono text-[11px]">4</span>
                    Purga Espejo (Zero Trace)
                  </div>
                  <p className="text-xs text-emerald-200/90">
                    Al culminar la inferencia, la memoria RAM del contenedor se libera y no se almacena ningún log de intención.
                  </p>
                  <div className="pt-2 text-[10px] font-mono text-emerald-400 border-t border-emerald-900/40">
                    Destrucción Inmediata (TTL: 0s)
                  </div>
                </div>
              </div>

              {/* Control del Filtro de Frecuencia */}
              <div className="mt-6 p-5 bg-slate-950 rounded-xl border border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                      <Radio className="w-4 h-4 text-emerald-400" />
                      Filtro de Frecuencia de Datos (Control Granular del Usuario)
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Regula la tasa de muestreo y ancho de banda espectral de los datos que salen del dispositivo local.
                    </p>
                  </div>
                  <span className="font-mono text-emerald-400 text-sm font-bold bg-slate-900 px-3 py-1 rounded-lg border border-slate-800">
                    {frequencyHz} Hz
                  </span>
                </div>

                <input
                  type="range"
                  min="20"
                  max="200"
                  value={frequencyHz}
                  onChange={(e) => setFrequencyHz(parseInt(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />

                <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>20 Hz (Modo Soberanía Máxima / Baja Exposición)</span>
                  <span>100 Hz (Óptimo Exploración)</span>
                  <span>200 Hz (Streaming Completo en Tiempo Real)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PESTAÑA 6: REPORTES TÉCNICOS CSV / PDF */}
        {activeTab === 'REPORTS' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <Download className="w-5 h-5 text-emerald-400" />
                    Generación Dinámica de Reportes Técnicos
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Exportación auditada conforme a estándares de la industria (NI 43-101 y JORC Code) con firma criptográfica de no-persistencia.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    id="btn-export-csv"
                    onClick={handleExportCSV}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg flex items-center gap-2 transition-all border border-slate-700"
                  >
                    <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                    Exportar CSV
                  </button>

                  <button
                    id="btn-export-pdf"
                    onClick={handleExportReport}
                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold rounded-lg flex items-center gap-2 transition-all shadow-md shadow-emerald-500/20"
                  >
                    <Printer className="w-4 h-4" />
                    Generar Reporte Técnico
                  </button>
                </div>
              </div>

              {/* Vista Previa del Reporte */}
              <div className="mt-6 bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-4 font-mono text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-slate-900">
                  <div className="text-slate-400">
                    <span>DOCUMENTO: </span>
                    <span className="text-white font-bold">LUMINA-MINERALS-PROSPECT-REPORT-2026.PDF</span>
                  </div>
                  <span className="text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800/60 text-[10px]">
                    LISTO PARA DESCARGA
                  </span>
                </div>

                <div className="space-y-2 text-slate-300">
                  <p className="text-slate-400">/// ENCABEZADO DE SEGURIDAD ///</p>
                  <p>• Protocolo: LuminaOFSOL Mineral Insights Engine</p>
                  <p>• Despliegue: Google Cloud Run (Arquitectura Serverless)</p>
                  <p>• Autenticación: Clerk Auth E2EE</p>
                  <p>• Sondajes Evaluados: {drillHoles.length} perforaciones diamantinas (DDH)</p>
                  <p>• Tenor Promedio Cobre: {avgFilteredGrade}% Cu (Ley de corte &ge; {cutOffCopper.toFixed(2)}%)</p>
                  <p>• Anonimización Geográfica: {anonymizeCoordinates ? 'ACTIVADA (Máscara ZKP)' : 'COORDENADAS REALES'}</p>
                </div>

                <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 text-[11px] text-slate-400">
                  El reporte incluye perfiles estratigráficos 2D/3D, cálculo de volumen de roca mineralizada, diagnóstico petrográfico de alteraciones hidrotermales y correlación con modelos geocientíficos regionales.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PESTAÑA 7: ROADMAP INTERACTIVO 2030 */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-6">
              <h3 className="text-base font-semibold text-white flex items-center gap-2 pb-3 border-b border-slate-800">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                Hoja de Ruta de Desarrollo e Hitos Críticos
              </h3>
              <p className="text-xs text-slate-400 mt-2">
                Fases de implementación del motor LuminaOFSOL Mineral Insights Engine bajo el estándar de soberanía tecnológica.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  {
                    step: '1',
                    title: 'Despliegue del entorno de orquestación de agentes con Gemini API',
                    desc: 'Configuración de modelos Gemini-1.5-Pro y Flash sobre arquitectura LangChain en Google Cloud Run con contenedores efímeros.',
                    status: 'Completado',
                    statusColor: 'text-emerald-400 bg-emerald-950 border-emerald-800'
                  },
                  {
                    step: '2',
                    title: 'Implementación del pipeline de ingesta para libretas de campo y minería de datos',
                    desc: 'Normalización de datos de sondajes, mediciones de XRF portátil y litologías con procesamiento estrictamente local en el cliente.',
                    status: 'Completado',
                    statusColor: 'text-emerald-400 bg-emerald-950 border-emerald-800'
                  },
                  {
                    step: '3',
                    title: 'Configuración de motores de transformación para exportación de datos a formatos CSV/PDF',
                    desc: 'Generación dinámica de informes técnicos auditables conforme a las normas internacionales NI 43-101 y JORC Code.',
                    status: 'Operativo en Producción',
                    statusColor: 'text-cyan-400 bg-cyan-950 border-cyan-800'
                  },
                  {
                    step: '4',
                    title: 'Integración del filtro de frecuencia para permitir que el usuario mantenga el control granular del flujo de información',
                    desc: 'Controlador espectral interactivo (20Hz - 200Hz) para modular la densidad de telemetría y proteger activos de información.',
                    status: 'Verificado',
                    statusColor: 'text-emerald-400 bg-emerald-950 border-emerald-800'
                  },
                  {
                    step: '5',
                    title: 'Validación de la capa de privacidad ética y cifrado en tránsito para asegurar la soberanía de los datos del cliente',
                    desc: 'Aislamiento de intenciones (Mirror Privacy) que garantiza almacenamiento persistente nulo (0 Bytes) y cifrado de extremo a extremo.',
                    status: 'Auditado Éticamente',
                    statusColor: 'text-amber-400 bg-amber-950 border-amber-800'
                  }
                ].map((item) => (
                  <div key={item.step} className="p-4 bg-slate-950 rounded-xl border border-slate-800 flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-bold text-sm shrink-0">
                      {item.step}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                        <span className={cn("text-[10px] font-mono px-2.5 py-0.5 rounded border self-start sm:self-auto", item.statusColor)}>
                          {item.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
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
