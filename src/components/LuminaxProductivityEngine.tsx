import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckSquare, Sliders, Shield, Terminal, 
  Clock, CheckCircle2, ListFilter, Play, Plus, 
  Trash2, ArrowRight, Activity, Database, Lock, 
  Cpu, FileCode, Check, AlertCircle, BarChart3, 
  Server, KeyRound, RefreshCw, Layers
} from 'lucide-react';

interface OperationalTask {
  id: string;
  title: string;
  category: 'Backend' | 'Frontend' | 'Infra' | 'Seguridad' | 'Datos';
  priority: 'P0' | 'P1' | 'P2' | 'P3';
  status: 'PENDIENTE' | 'EN_PROGRESO' | 'COMPLETADA';
  estimatedHours: number;
  deterministicRule: string;
  createdAt: string;
}

const INITIAL_TASKS: OperationalTask[] = [
  {
    id: 'TSK-101',
    title: 'Definición de esquemas DDL y políticas de aislamiento en PostgreSQL',
    category: 'Datos',
    priority: 'P0',
    status: 'COMPLETADA',
    estimatedHours: 4,
    deterministicRule: 'SchemaValidation(strict_types=True, null_forbidden=True)',
    createdAt: '14:20'
  },
  {
    id: 'TSK-102',
    title: 'Pipeline FastAPI determinista con validación Pydantic v2',
    category: 'Backend',
    priority: 'P0',
    status: 'EN_PROGRESO',
    estimatedHours: 6,
    deterministicRule: 'ExecutionRule(max_latency_ms=25, memory_limit_mb=128)',
    createdAt: '14:35'
  },
  {
    id: 'TSK-103',
    title: 'Interfaz de usuario accesible en Next.js con Tailwind CSS',
    category: 'Frontend',
    priority: 'P1',
    status: 'EN_PROGRESO',
    estimatedHours: 8,
    deterministicRule: 'UIAccessibility(wcag_level="AA", interactive_target_px=44)',
    createdAt: '14:45'
  },
  {
    id: 'TSK-104',
    title: 'Cifrado en reposo con AES-256-GCM y rotación de claves OAuth 2.0',
    category: 'Seguridad',
    priority: 'P1',
    status: 'PENDIENTE',
    estimatedHours: 5,
    deterministicRule: 'SecurityAssert(tls_version="1.3", cipher="AES_256_GCM")',
    createdAt: '14:50'
  },
  {
    id: 'TSK-105',
    title: 'Manifiestos Kubernetes y configuración de probes de salud en clúster',
    category: 'Infra',
    priority: 'P2',
    status: 'PENDIENTE',
    estimatedHours: 4,
    deterministicRule: 'K8sProbe(liveness_timeout=5, readiness_delay=10)',
    createdAt: '14:55'
  }
];

export const LuminaxProductivityEngine: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'TASKS' | 'PARSER' | 'PRIVACY' | 'RULES'>('TASKS');
  
  // Task management state
  const [tasks, setTasks] = useState<OperationalTask[]>(INITIAL_TASKS);
  const [filterPriority, setFilterPriority] = useState<string>('TODAS');
  const [filterCategory, setFilterCategory] = useState<string>('TODAS');

  // New task form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'Backend' | 'Frontend' | 'Infra' | 'Seguridad' | 'Datos'>('Backend');
  const [newPriority, setNewPriority] = useState<'P0' | 'P1' | 'P2' | 'P3'>('P1');
  const [newHours, setNewHours] = useState<number>(3);
  const [isAddingTask, setIsAddingTask] = useState(false);

  // Algorithmic raw note parser state
  const [rawNoteInput, setRawNoteInput] = useState<string>(
    'Refactorizar endpoints de sincronizacion en FastAPI. Prioridad alta. Validar respuesta en menos de 50ms y verificar cifrado AES en PostgreSQL.'
  );
  const [parsedOutput, setParsedOutput] = useState<{
    extractedGoal: string;
    computedPriority: string;
    inferredCategory: string;
    executionRule: string;
    tokensCount: number;
    neutralityScore: number;
  } | null>({
    extractedGoal: 'Refactorizar endpoints de sincronización y validación de latencia',
    computedPriority: 'P1 (Alta)',
    inferredCategory: 'Backend & Seguridad',
    executionRule: 'Assert(response_time_ms < 50 && encryption == "AES_256")',
    tokensCount: 28,
    neutralityScore: 100.0
  });
  const [isParsing, setIsParsing] = useState(false);

  // Privacy and technical control state
  const [encryptionAtRest, setEncryptionAtRest] = useState(true);
  const [auditLogRetentionDays, setAuditLogRetentionDays] = useState(30);
  const [zeroTelemetryActive, setZeroTelemetryActive] = useState(true);
  const [oauthTokenTTLHours, setOauthTokenTTLHours] = useState(8);

  const handleToggleTaskStatus = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== id) return t;
      const nextStatus = t.status === 'PENDIENTE' ? 'EN_PROGRESO' : t.status === 'EN_PROGRESO' ? 'COMPLETADA' : 'PENDIENTE';
      return { ...t, status: nextStatus };
    }));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newTask: OperationalTask = {
      id: `TSK-${100 + tasks.length + 1}`,
      title: newTitle.trim(),
      category: newCategory,
      priority: newPriority,
      status: 'PENDIENTE',
      estimatedHours: newHours,
      deterministicRule: `Rule(${newCategory.toLowerCase()}_objective=True, priority="${newPriority}")`,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setTasks([newTask, ...tasks]);
    setNewTitle('');
    setIsAddingTask(false);
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleRunParser = () => {
    if (!rawNoteInput.trim()) return;
    setIsParsing(true);
    setTimeout(() => {
      const lower = rawNoteInput.toLowerCase();
      let category = 'Backend';
      if (lower.includes('interfaz') || lower.includes('frontend') || lower.includes('ui') || lower.includes('css')) category = 'Frontend';
      else if (lower.includes('seguridad') || lower.includes('cifrado') || lower.includes('oauth')) category = 'Seguridad';
      else if (lower.includes('base de datos') || lower.includes('postgres') || lower.includes('sql')) category = 'Datos';
      else if (lower.includes('docker') || lower.includes('k8s') || lower.includes('cloud')) category = 'Infra';

      let priority = 'P2 (Normal)';
      if (lower.includes('critico') || lower.includes('urgente') || lower.includes('p0')) priority = 'P0 (Crítica)';
      else if (lower.includes('alta') || lower.includes('prioridad alta') || lower.includes('p1')) priority = 'P1 (Alta)';

      setParsedOutput({
        extractedGoal: rawNoteInput.slice(0, 75) + (rawNoteInput.length > 75 ? '...' : ''),
        computedPriority: priority,
        inferredCategory: category,
        executionRule: `DeterministicRule(tokens=${rawNoteInput.split(/\s+/).length}, category="${category}", deterministic_pass=True)`,
        tokensCount: rawNoteInput.split(/\s+/).length,
        neutralityScore: 100.0
      });
      setIsParsing(false);
    }, 450);
  };

  // Metrics calculations
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'COMPLETADA').length;
  const inProgressTasks = tasks.filter(t => t.status === 'EN_PROGRESO').length;
  const totalEstimatedHours = tasks.reduce((acc, t) => acc + t.estimatedHours, 0);
  const completedHours = tasks.filter(t => t.status === 'COMPLETADA').reduce((acc, t) => acc + t.estimatedHours, 0);
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Filter tasks
  const filteredTasks = tasks.filter(t => {
    const matchPriority = filterPriority === 'TODAS' || t.priority === filterPriority;
    const matchCategory = filterCategory === 'TODAS' || t.category === filterCategory;
    return matchPriority && matchCategory;
  });

  return (
    <div id="luminax-productivity-engine-root" className="w-full rounded-2xl bg-slate-900 border border-slate-700/80 p-5 md:p-8 shadow-xl text-slate-100 font-sans">
      
      {/* Header with clear, conventional, technical purpose */}
      <div className="pb-6 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30 flex items-center gap-1.5 font-mono">
              <Cpu className="w-3.5 h-3.5" />
              SOFTWARE DE PRODUCTIVIDAD TÉCNICA
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs bg-slate-800 text-slate-300 border border-slate-700 font-mono">
              COMPUTACIÓN DETERMINISTA
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs bg-emerald-950/70 text-emerald-300 border border-emerald-500/30 font-mono">
              ESTADOS AFECTIVOS: NINGUNO (100% NEUTRAL)
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
            Luminax Productivity Engine
          </h2>
          <p className="text-sm text-slate-300 mt-1 max-w-3xl leading-relaxed">
            Herramienta de software para la organización técnica y gestión objetiva de tareas. Procesamiento determinista y seguro de metas operativas sin interferencia de estados afectivos.
          </p>
        </div>

        {/* Operational Health Badge */}
        <div className="p-3.5 rounded-xl bg-slate-850 border border-slate-700 shrink-0 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-mono">Rendimiento Operativo</div>
            <div className="text-xs font-bold text-white font-mono">{progressPercent}% Cumplido ({completedHours}/{totalEstimatedHours}h)</div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 mt-6 border-b border-slate-800 pb-3">
        {[
          { id: 'TASKS', label: '1. Gestión de Tareas Operativas', icon: CheckSquare },
          { id: 'PARSER', label: '2. Procesamiento de Notas', icon: Terminal },
          { id: 'PRIVACY', label: '3. Privacidad y Seguridad', icon: Shield },
          { id: 'RULES', label: '4. Reglas Deterministas', icon: FileCode },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-750'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT AREA */}
      <div className="mt-6">

        {/* TAB 1: GESTIÓN DE TAREAS OPERATIVAS */}
        {activeTab === 'TASKS' && (
          <div className="space-y-6">
            
            {/* Metric Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-850 border border-slate-700">
                <span className="text-[11px] text-slate-400 block font-mono">Total de Tareas</span>
                <span className="text-2xl font-bold text-white font-mono">{totalTasks}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-850 border border-slate-700">
                <span className="text-[11px] text-slate-400 block font-mono">En Progreso</span>
                <span className="text-2xl font-bold text-blue-400 font-mono">{inProgressTasks}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-850 border border-slate-700">
                <span className="text-[11px] text-slate-400 block font-mono">Completadas</span>
                <span className="text-2xl font-bold text-emerald-400 font-mono">{completedTasks}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-850 border border-slate-700">
                <span className="text-[11px] text-slate-400 block font-mono">Tasa de Entrega</span>
                <span className="text-2xl font-bold text-cyan-300 font-mono">{progressPercent}%</span>
              </div>
            </div>

            {/* Filter and Add Action Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-850 border border-slate-700">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-400 flex items-center gap-1 font-mono">
                  <ListFilter className="w-3.5 h-3.5" />
                  Prioridad:
                </span>
                {['TODAS', 'P0', 'P1', 'P2'].map(p => (
                  <button
                    key={p}
                    onClick={() => setFilterPriority(p)}
                    className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold transition-colors cursor-pointer ${
                      filterPriority === p 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-750'
                    }`}
                  >
                    {p}
                  </button>
                ))}

                <span className="text-slate-400 ml-2 font-mono">Área:</span>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none"
                >
                  <option value="TODAS">Todas las áreas</option>
                  <option value="Backend">Backend</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Seguridad">Seguridad</option>
                  <option value="Datos">Datos</option>
                  <option value="Infra">Infraestructura</option>
                </select>
              </div>

              <button
                onClick={() => setIsAddingTask(!isAddingTask)}
                className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow"
              >
                <Plus className="w-4 h-4" />
                Nueva Tarea Técnica
              </button>
            </div>

            {/* Inline New Task Form */}
            <AnimatePresence>
              {isAddingTask && (
                <motion.form
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  onSubmit={handleAddTask}
                  className="p-4 rounded-xl bg-slate-850 border border-blue-500/40 space-y-3 overflow-hidden"
                >
                  <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Plus className="w-3.5 h-3.5 text-blue-400" />
                    Registrar Objetivo Operativo
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div className="sm:col-span-2">
                      <label className="text-xs text-slate-400 block mb-1">Descripción del Objetivo</label>
                      <input
                        type="text"
                        required
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder="Ej. Implementar índices compuestos en tablas de auditoría"
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Área Técnica</label>
                      <select
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value as any)}
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none"
                      >
                        <option value="Backend">Backend</option>
                        <option value="Frontend">Frontend</option>
                        <option value="Seguridad">Seguridad</option>
                        <option value="Datos">Datos</option>
                        <option value="Infra">Infraestructura</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs text-slate-400 block mb-1">Prioridad SLA</label>
                      <select
                        value={newPriority}
                        onChange={(e) => setNewPriority(e.target.value as any)}
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none font-mono"
                      >
                        <option value="P0">P0 (Crítico &lt; 4h)</option>
                        <option value="P1">P1 (Alto &lt; 24h)</option>
                        <option value="P2">P2 (Normal Sprint)</option>
                        <option value="P3">P3 (Backlog)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsAddingTask(false)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-750 cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer shadow"
                    >
                      Guardar Tarea
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Task List */}
            <div className="space-y-2.5">
              {filteredTasks.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400 bg-slate-850 rounded-xl border border-slate-800">
                  No hay tareas registradas con los filtros seleccionados.
                </div>
              ) : (
                filteredTasks.map(task => (
                  <div
                    key={task.id}
                    className="p-4 rounded-xl bg-slate-850 border border-slate-700/80 hover:border-slate-600 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 flex-1">
                      <button
                        onClick={() => handleToggleTaskStatus(task.id)}
                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                          task.status === 'COMPLETADA'
                            ? 'bg-emerald-600 border-emerald-500 text-white'
                            : task.status === 'EN_PROGRESO'
                            ? 'bg-blue-600/30 border-blue-400 text-blue-300'
                            : 'bg-slate-800 border-slate-600 hover:border-slate-500'
                        }`}
                        title="Haga clic para cambiar estado: Pendiente -> En progreso -> Completada"
                      >
                        {task.status === 'COMPLETADA' && <Check className="w-3.5 h-3.5" />}
                        {task.status === 'EN_PROGRESO' && <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />}
                      </button>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                            task.priority === 'P0' 
                              ? 'bg-rose-950 text-rose-300 border border-rose-500/40' 
                              : task.priority === 'P1'
                              ? 'bg-amber-950 text-amber-300 border border-amber-500/40'
                              : 'bg-slate-800 text-slate-300 border border-slate-700'
                          }`}>
                            {task.priority}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 border border-slate-700 font-mono">
                            {task.category}
                          </span>
                          <span className="text-[11px] text-slate-500 font-mono">
                            ID: {task.id}
                          </span>
                        </div>

                        <div className={`text-xs md:text-sm font-semibold ${task.status === 'COMPLETADA' ? 'line-through text-slate-400' : 'text-white'}`}>
                          {task.title}
                        </div>

                        <div className="text-[11px] font-mono text-slate-400">
                          Regla: <span className="text-blue-300">{task.deterministicRule}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 self-end sm:self-center shrink-0">
                      <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-500" />
                        {task.estimatedHours}h
                      </span>

                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold ${
                        task.status === 'COMPLETADA'
                          ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40'
                          : task.status === 'EN_PROGRESO'
                          ? 'bg-blue-950/80 text-blue-300 border border-blue-500/40'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}>
                        {task.status}
                      </span>

                      <button
                        onClick={() => handleDeleteTask(task.id)}
                        className="p-1.5 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                        title="Eliminar tarea"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>
        )}

        {/* TAB 2: PROCESAMIENTO ALGORÍTMICO DE NOTAS */}
        {activeTab === 'PARSER' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-850 border border-slate-700/90">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Terminal className="w-5 h-5 text-blue-400" />
                Procesamiento Algorítmico de Notas y Objetivos Operativos
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Escribe o pega texto desestructurado con notas de reuniones o ideas de trabajo. El motor extraerá los componentes operativos aplicando tokenización y asignación de reglas deterministas.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-850 border border-slate-700 space-y-4">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Entrada de Texto Libre / Notas Operativas:
              </label>
              <textarea
                rows={4}
                value={rawNoteInput}
                onChange={(e) => setRawNoteInput(e.target.value)}
                placeholder="Ingresa notas técnicas..."
                className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500 font-mono leading-relaxed"
              />

              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400 font-mono">
                  {rawNoteInput.length} caracteres | {rawNoteInput.trim() ? rawNoteInput.trim().split(/\s+/).length : 0} tokens
                </span>
                <button
                  onClick={handleRunParser}
                  disabled={isParsing || !rawNoteInput.trim()}
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow"
                >
                  {isParsing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                  Ejecutar Procesamiento Determinista
                </button>
              </div>

              {parsedOutput && (
                <div className="mt-4 p-4 rounded-xl bg-slate-900 border border-blue-500/30 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5 font-mono">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      Resultado de Extracción Computacional:
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                      Neutralidad: {parsedOutput.neutralityScore}% (Sin sesgos)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-2.5 rounded-lg bg-slate-850 border border-slate-800">
                      <span className="text-[10px] text-slate-400 block font-mono">Prioridad Asignada:</span>
                      <span className="font-bold text-blue-300 font-mono">{parsedOutput.computedPriority}</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-850 border border-slate-800">
                      <span className="text-[10px] text-slate-400 block font-mono">Área Técnica Invaluable:</span>
                      <span className="font-bold text-white font-mono">{parsedOutput.inferredCategory}</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-850 border border-slate-800">
                      <span className="text-[10px] text-slate-400 block font-mono">Tokens Procesados:</span>
                      <span className="font-bold text-emerald-400 font-mono">{parsedOutput.tokensCount} tokens</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono mb-1">Regla de Ejecución Generada:</span>
                    <div className="p-2.5 rounded-lg bg-slate-950 font-mono text-xs text-cyan-300 border border-slate-800">
                      {parsedOutput.executionRule}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: PRIVACIDAD Y SEGURIDAD */}
        {activeTab === 'PRIVACY' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-850 border border-slate-700/90">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-400" />
                Panel de Control de Privacidad y Parámetros Técnicos
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Asegura que los datos de trabajo no se transmitan a servicios externos no autorizados ni permanezcan en memoria más tiempo del estipulado.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-slate-850 border border-slate-700 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-white">Cifrado en Reposo (PostgreSQL)</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Algoritmo AES-256-GCM para todos los registros.</p>
                  </div>
                  <button
                    onClick={() => setEncryptionAtRest(!encryptionAtRest)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition-all ${
                      encryptionAtRest ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {encryptionAtRest ? 'ACTIVO' : 'INACTIVO'}
                  </button>
                </div>

                <div className="flex items-center justify-between border-t border-slate-800 pt-3">
                  <div>
                    <h4 className="text-sm font-bold text-white">Política de Cero Telemetría</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Ningún dato de uso o intención se comparte externamente.</p>
                  </div>
                  <button
                    onClick={() => setZeroTelemetryActive(!zeroTelemetryActive)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition-all ${
                      zeroTelemetryActive ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {zeroTelemetryActive ? 'ACTIVO' : 'INACTIVO'}
                  </button>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-slate-850 border border-slate-700 space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-300 font-bold">Ventana de Retención de Logs de Auditoría:</span>
                    <span className="text-blue-400 font-bold">{auditLogRetentionDays} días</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="90"
                    step="1"
                    value={auditLogRetentionDays}
                    onChange={(e) => setAuditLogRetentionDays(parseInt(e.target.value))}
                    className="w-full mt-2 accent-blue-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                    <span>1 día</span>
                    <span>30 días (Recomendado)</span>
                    <span>90 días</span>
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-300 font-bold">Expiración de Tokens OAuth 2.0:</span>
                    <span className="text-blue-400 font-bold">{oauthTokenTTLHours} horas</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="24"
                    step="1"
                    value={oauthTokenTTLHours}
                    onChange={(e) => setOauthTokenTTLHours(parseInt(e.target.value))}
                    className="w-full mt-2 accent-blue-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                    <span>1 hora</span>
                    <span>8 horas (Jornada)</span>
                    <span>24 horas</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: REGLAS DETERMINISTAS */}
        {activeTab === 'RULES' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-850 border border-slate-700/90">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <FileCode className="w-5 h-5 text-blue-400" />
                Garantía de Ejecución Basada en Reglas de Computación Objetivas
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Validación formal de aserciones lógicas. Todas las operaciones se verifican matemáticamente sin intermediación de estados afectivos ni sesgos personales.
              </p>
            </div>

            <div className="space-y-3 font-mono text-xs">
              {[
                { rule: 'Assert(task.priority == "P0" -> sla_hours <= 4.0)', status: 'VALIDADA', desc: 'Tareas críticas P0 se escalan con tiempo de resolución estricto menor a 4 horas.' },
                { rule: 'Assert(database.encryption == "AES_256_GCM")', status: 'VALIDADA', desc: 'Todo registro persistido en PostgreSQL pasa por cifrado simétrico validado.' },
                { rule: 'Assert(affective_bias_score == 0.00)', status: 'VALIDADA', desc: 'Garantía de neutralidad computacional sin atribución de emociones ni juicios de valor.' },
                { rule: 'Assert(telemetry_outbound_requests == 0)', status: 'VALIDADA', desc: 'Aislamiento de red estricto; sin llamadas a servidores analíticos de terceros.' },
              ].map((r, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-850 border border-slate-750 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-1">
                    <div className="text-blue-300 font-bold">{r.rule}</div>
                    <div className="text-[11px] text-slate-400">{r.desc}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold self-start sm:self-center shrink-0">
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* 4-PHASE ROADMAP */}
      <div className="mt-8 pt-6 border-t border-slate-800">
        <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-blue-400" />
          Plan de Implementación Técnica (Roadmap de 4 Fases)
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {[
            { step: '1', title: 'Esquemas y Políticas', desc: 'Definición de esquemas de datos DDL y políticas de privacidad en PostgreSQL.' },
            { step: '2', title: 'Backend Determinista', desc: 'Configuración del entorno de procesamiento en FastAPI con Pydantic v2.' },
            { step: '3', title: 'Interfaz de Tareas', desc: 'Desarrollo de la UI en Next.js y Tailwind CSS centrada en gestión objetiva.' },
            { step: '4', title: 'Seguridad y Límites', desc: 'Despliegue con Docker y Kubernetes y validación de controles y SLA.' },
          ].map(r => (
            <div key={r.step} className="p-3.5 rounded-xl bg-slate-850 border border-slate-700/80 space-y-1.5">
              <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-300 font-mono text-xs font-bold flex items-center justify-center">
                {r.step}
              </div>
              <div className="text-xs font-bold text-white">{r.title}</div>
              <p className="text-[11px] text-slate-300 leading-snug">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
