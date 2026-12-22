import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  DollarSign,
  Heart,
  PauseCircle,
  PlayCircle,
  Plus,
  RefreshCw,
  Share2,
  Trash2,
  UserCheck,
  AlertCircle,
  FileText,
  ArrowRight,
  TrendingUp,
  Sparkles,
  BookOpen,
  Coffee,
  Check,
  Download,
  ShieldAlert,
  Target
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { EdutinModulo2SmartSuite } from './EdutinModulo2SmartSuite';

interface DeliverableItem {
  id: string;
  name: string;
  completed: boolean;
}

interface AcademicMilestone {
  id: string;
  title: string;
  category: 'TESIS' | 'PRACTICAS' | 'ADMINISTRATIVO' | 'DEFENSA';
  targetDate: string;
  status: 'PENDIENTE' | 'EN_PROGRESO' | 'EN_REVISION' | 'COMPLETADO';
  progressPercent: number;
  advisorNotes: string;
  deliverables: DeliverableItem[];
}

interface DailyTask {
  id: string;
  title: string;
  priorityCategory: 'HOY_INMEDIATO' | 'ESTA_SEMANA' | 'PROXIMO' | 'PAUSADO_CONSCIENTE';
  urgency: 'ALTA' | 'MEDIA' | 'BAJA';
  estimatedMinutes: number;
  completed: boolean;
  completedAt?: string;
  pauseReason?: string;
  createdAt: string;
}

interface BudgetItem {
  id: string;
  date: string;
  description: string;
  category: 'ALIMENTACION' | 'TRANSPORTE' | 'SERVICIOS_HOGAR' | 'ACADEMICO_TITULACION' | 'SALUD_BIENESTAR' | 'INGRESO';
  type: 'GASTO' | 'INGRESO';
  amount: number;
  notes?: string;
}

interface DailyReflection {
  id: string;
  date: string;
  energyCalmLevel: number;
  moodLabel: string;
  singleMainPriority: string;
  whatIDecideToLetGo: string;
  supportPersonValidated: string;
  gratitudeNote: string;
}

interface StudentProfile {
  name: string;
  program: string;
  targetGraduation: string;
  advisorName: string;
  advisorEmail: string;
  currentSemester: string;
  overallProgress: number;
}

export function PlanificadorMetasAcademicas() {
  const [activeTab, setActiveTab] = useState<'MODULO_2_SMART' | 'REQUISITOS' | 'PRIORIDADES' | 'PRESUPUESTO' | 'REFLEXION' | 'ROADMAP'>('MODULO_2_SMART');
  const [loading, setLoading] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  // Core Data States
  const [profile, setProfile] = useState<StudentProfile>({
    name: 'Jhoana Cabana',
    program: 'Gestión de Proyectos',
    targetGraduation: 'Diciembre 2026',
    advisorName: 'Prof. Dr. Ricardo Mendoza',
    advisorEmail: 'rmendoza@universidad.edu.co',
    currentSemester: 'Semestre Final (Titulación)',
    overallProgress: 76
  });

  const [milestones, setMilestones] = useState<AcademicMilestone[]>([]);
  const [tasks, setTasks] = useState<DailyTask[]>([]);
  const [budget, setBudget] = useState<BudgetItem[]>([]);
  const [reflections, setReflections] = useState<DailyReflection[]>([]);

  // Task creation form
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<'HOY_INMEDIATO' | 'ESTA_SEMANA' | 'PROXIMO'>('HOY_INMEDIATO');
  const [newTaskUrgency, setNewTaskUrgency] = useState<'ALTA' | 'MEDIA' | 'BAJA'>('MEDIA');
  const [newTaskMinutes, setNewTaskMinutes] = useState(30);

  // Budget creation form
  const [newBudgetDesc, setNewBudgetDesc] = useState('');
  const [newBudgetAmount, setNewBudgetAmount] = useState('');
  const [newBudgetType, setNewBudgetType] = useState<'GASTO' | 'INGRESO'>('GASTO');
  const [newBudgetCategory, setNewBudgetCategory] = useState<BudgetItem['category']>('ALIMENTACION');

  // Reflection form
  const [calmLevel, setCalmLevel] = useState(4);
  const [reflectionPriority, setReflectionPriority] = useState('');
  const [reflectionLetGo, setReflectionLetGo] = useState('');
  const [reflectionSupport, setReflectionSupport] = useState('');
  const [reflectionGratitude, setReflectionGratitude] = useState('');

  // Pomodoro focus timer
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Days left calculation
  const targetDate = new Date('2026-12-15T00:00:00');
  const today = new Date();
  const diffTime = targetDate.getTime() - today.getTime();
  const daysUntilGraduation = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
  const weeksUntilGraduation = Math.ceil(daysUntilGraduation / 7);

  // Fetch initial data
  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/academic-planner/data');
      if (res.ok) {
        const json = await res.json();
        if (json.data) {
          setProfile(json.data.studentProfile);
          setMilestones(json.data.milestones || []);
          setTasks(json.data.tasks || []);
          setBudget(json.data.budget || []);
          setReflections(json.data.reflections || []);
        }
      }
    } catch (err) {
      console.warn('Usando estado local por fallo de conexión al backend:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Timer countdown effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setTimerRunning(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerRunning, timerSeconds]);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Toggle deliverable item
  const handleToggleDeliverable = async (milestoneId: string, delId: string) => {
    // Optimistic update
    setMilestones(prev =>
      prev.map(m => {
        if (m.id !== milestoneId) return m;
        const updatedDels = m.deliverables.map(d =>
          d.id === delId ? { ...d, completed: !d.completed } : d
        );
        const compCount = updatedDels.filter(d => d.completed).length;
        const percent = Math.round((compCount / updatedDels.length) * 100);
        return {
          ...m,
          deliverables: updatedDels,
          progressPercent: percent,
          status: percent === 100 ? 'COMPLETADO' : percent > 0 ? 'EN_PROGRESO' : 'PENDIENTE'
        };
      })
    );

    try {
      const res = await fetch(`/api/academic-planner/milestones/${milestoneId}/deliverable/${delId}`, {
        method: 'PATCH'
      });
      if (res.ok) {
        const json = await res.json();
        if (json.overallProgress) {
          setProfile(p => ({ ...p, overallProgress: json.overallProgress }));
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Toggle daily task
  const handleToggleTask = async (taskId: string) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === taskId ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : undefined } : t
      )
    );

    try {
      await fetch(`/api/academic-planner/tasks/${taskId}/toggle`, { method: 'PATCH' });
    } catch (e) {
      console.error(e);
    }
  };

  // Move task or complex project to conscious pause
  const handlePauseTask = async (taskId: string) => {
    const reason = 'Pausado conscientemente: Evitar sobrecarga y agotamiento para concentrarse en la titulación en diciembre.';
    setTasks(prev =>
      prev.map(t =>
        t.id === taskId ? { ...t, priorityCategory: 'PAUSADO_CONSCIENTE', pauseReason: reason } : t
      )
    );

    try {
      await fetch(`/api/academic-planner/tasks/${taskId}/pause`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason })
      });
      showTemporarySync('Elemento trasladado a Pausa Consciente con éxito.');
    } catch (e) {
      console.error(e);
    }
  };

  // Add new task
  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const taskPayload = {
      title: newTaskTitle.trim(),
      priorityCategory: newTaskCategory,
      urgency: newTaskUrgency,
      estimatedMinutes: newTaskMinutes
    };

    try {
      const res = await fetch('/api/academic-planner/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskPayload)
      });
      if (res.ok) {
        const json = await res.json();
        setTasks(prev => [json.task, ...prev]);
        setNewTaskTitle('');
        showTemporarySync('Tarea realista añadida al planificador.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Delete task
  const handleDeleteTask = async (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    try {
      await fetch(`/api/academic-planner/tasks/${id}`, { method: 'DELETE' });
    } catch (e) {
      console.error(e);
    }
  };

  // Add budget entry
  const handleAddBudget = async (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(newBudgetAmount);
    if (!newBudgetDesc.trim() || isNaN(amountNum) || amountNum <= 0) return;

    try {
      const res = await fetch('/api/academic-planner/budget', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description: newBudgetDesc,
          amount: amountNum,
          type: newBudgetType,
          category: newBudgetCategory
        })
      });
      if (res.ok) {
        const json = await res.json();
        setBudget(prev => [json.entry, ...prev]);
        setNewBudgetDesc('');
        setNewBudgetAmount('');
        showTemporarySync('Registro financiero añadido.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Delete budget entry
  const handleDeleteBudget = async (id: string) => {
    setBudget(prev => prev.filter(b => b.id !== id));
    try {
      await fetch(`/api/academic-planner/budget/${id}`, { method: 'DELETE' });
    } catch (e) {
      console.error(e);
    }
  };

  // Add daily reflection
  const handleAddReflection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflectionPriority.trim()) return;

    const moodMap: Record<number, string> = {
      1: 'Sobrecargado / Necesito pausa',
      2: 'Cansado pero avanzando',
      3: 'Estable y tranquilo',
      4: 'Enfocado y con buen ritmo',
      5: 'Plena calma y motivación'
    };

    try {
      const res = await fetch('/api/academic-planner/reflections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          energyCalmLevel: calmLevel,
          moodLabel: moodMap[calmLevel] || 'En calma',
          singleMainPriority: reflectionPriority,
          whatIDecideToLetGo: reflectionLetGo,
          supportPersonValidated: reflectionSupport,
          gratitudeNote: reflectionGratitude
        })
      });
      if (res.ok) {
        const json = await res.json();
        setReflections(prev => [json.reflection, ...prev]);
        setReflectionPriority('');
        setReflectionLetGo('');
        setReflectionSupport('');
        setReflectionGratitude('');
        showTemporarySync('Reflexión diaria guardada. Has priorizado tu bienestar.');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const showTemporarySync = (msg: string) => {
    setSyncMessage(msg);
    setTimeout(() => setSyncMessage(null), 3500);
  };

  // Financial calculations
  const totalIncome = budget
    .filter(b => b.type === 'INGRESO')
    .reduce((sum, b) => sum + b.amount, 0);

  const totalExpense = budget
    .filter(b => b.type === 'GASTO')
    .reduce((sum, b) => sum + b.amount, 0);

  const netBalance = totalIncome - totalExpense;
  const daysInMonthRemaining = 30 - today.getDate();
  const dailySuggestedAllowance = daysInMonthRemaining > 0 ? Math.max(0, Math.round(netBalance / daysInMonthRemaining)) : 0;

  // Conscious pause tasks count
  const pausedTasksCount = tasks.filter(t => t.priorityCategory === 'PAUSADO_CONSCIENTE').length;

  // Generate PDF report for advisor and family
  const handleGeneratePdfReport = () => {
    try {
      const doc = new jsPDF({
        unit: 'pt',
        format: 'letter'
      });

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(18);
      doc.text('Planificador de Metas y Gestión Académica', 40, 50);

      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      doc.text(`Estudiante: ${profile.name} · Programa: ${profile.program}`, 40, 72);
      doc.text(`Horizonte de Titulación: ${profile.targetGraduation} · Fecha del Reporte: ${new Date().toLocaleDateString('es-CO')}`, 40, 88);
      doc.text(`Avance General Verificado: ${profile.overallProgress}%`, 40, 104);

      doc.setDrawColor(200, 200, 200);
      doc.line(40, 115, 570, 115);

      // Section 1: Academic Milestones
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text('1. Requisitos Académicos para Titulación', 40, 138);

      let yPos = 160;
      milestones.forEach((m, idx) => {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.text(`${idx + 1}. ${m.title} [${m.status} - ${m.progressPercent}%]`, 40, yPos);
        yPos += 16;

        doc.setFont('helvetica', 'italic');
        doc.setFontSize(9);
        doc.text(`Fecha estimada: ${m.targetDate} · Asesor: ${m.advisorNotes || 'Sin observaciones pendientes'}`, 55, yPos);
        yPos += 14;

        m.deliverables.forEach(d => {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9);
          const checkIcon = d.completed ? '[X]' : '[ ]';
          doc.text(`  ${checkIcon} ${d.name}`, 65, yPos);
          yPos += 12;
        });
        yPos += 6;
      });

      // Section 2: Grounding and Focus
      if (yPos > 650) {
        doc.addPage();
        yPos = 50;
      }

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text('2. Prioridades Realistas y Reducción de Sobrecarga', 40, yPos);
      yPos += 22;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.text(`• Tareas activas inmediatas: ${tasks.filter(t => !t.completed && t.priorityCategory !== 'PAUSADO_CONSCIENTE').length}`, 50, yPos);
      yPos += 16;
      doc.text(`• Proyectos no esenciales pausados conscientemente: ${pausedTasksCount} (Protección contra agotamiento)`, 50, yPos);
      yPos += 16;
      doc.text(`• Tutor responsable: ${profile.advisorName} (${profile.advisorEmail})`, 50, yPos);
      yPos += 24;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text('3. Compromiso y Balance Personal', 40, yPos);
      yPos += 20;

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(10);
      doc.text('"El objetivo de este plan es mantener el enfoque en metas viables del mundo real,', 50, yPos);
      yPos += 15;
      doc.text('asegurando la titulación profesional en diciembre y preservando el equilibrio personal."', 50, yPos);

      doc.save(`Avance_Academico_${profile.name.replace(/\s+/g, '_')}_Diciembre2026.pdf`);
      showTemporarySync('Reporte PDF generado para compartir con asesores o familia.');
    } catch (err) {
      console.error('Error generando PDF:', err);
    }
  };

  return (
    <div className="w-full bg-slate-900 border border-slate-700/80 rounded-2xl shadow-xl overflow-hidden text-slate-100 font-sans">
      {/* Top Banner / Academic Orientation Header */}
      <div className="px-6 py-6 bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950/70 border-b border-slate-700/80">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
              <GraduationCap className="w-4 h-4 text-emerald-400" />
              <span>Proyecto Titulación Diciembre 2026 · {profile.program}</span>
              <span className="text-slate-500">·</span>
              <span className="text-slate-400 lowercase">{profile.name}</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Planificador de Metas y Gestión Académica
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Herramienta estructurada para organizar prioridades diarias, metas de estudio y balance personal. Diseñada para despejar sobrecargas cognitivas y concentrarse en metas reales y verificables.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-slate-800/90 border border-slate-700 rounded-xl px-3.5 py-2">
              <div className="text-[11px] text-slate-400 uppercase font-medium">Meta Diciembre</div>
              <div className="text-base font-bold text-amber-300 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>{weeksUntilGraduation} semanas</span>
                <span className="text-xs font-normal text-slate-400">({daysUntilGraduation} días)</span>
              </div>
            </div>

            <div className="bg-slate-800/90 border border-slate-700 rounded-xl px-3.5 py-2">
              <div className="text-[11px] text-slate-400 uppercase font-medium">Avance Académico</div>
              <div className="text-base font-bold text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{profile.overallProgress}%</span>
              </div>
            </div>

            <div className="bg-slate-800/90 border border-slate-700 rounded-xl px-3.5 py-2">
              <div className="text-[11px] text-slate-400 uppercase font-medium">Pausa Consciente</div>
              <div className="text-base font-bold text-indigo-300 flex items-center gap-1.5" title="Proyectos complejos no verificados pausados conscientemente para evitar agotamiento">
                <PauseCircle className="w-4 h-4 text-indigo-400" />
                <span>{pausedTasksCount} en pausa</span>
              </div>
            </div>

            <button
              onClick={handleGeneratePdfReport}
              className="flex items-center gap-2 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl shadow transition-colors cursor-pointer"
              title="Descargar informe oficial para presentar a directores de tesis o familiares"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Reporte para Tutor</span>
            </button>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="mt-5 pt-4 border-t border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
            <span>Progreso Integral hacia la Graduación (PMBOK / Requisitos de Grado)</span>
            <span className="font-semibold text-emerald-400">{profile.overallProgress}% Completado</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-emerald-500 to-teal-400 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${profile.overallProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Sync / Reassurance Banner */}
      {syncMessage && (
        <div className="px-6 py-2 bg-emerald-950/80 border-b border-emerald-800/60 text-xs text-emerald-200 flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{syncMessage}</span>
          </div>
          <span className="text-[11px] text-emerald-400/80">Guardado en base de datos local</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="px-6 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-1.5 p-1 bg-slate-800/90 rounded-xl border border-slate-700/80">
          <button
            onClick={() => setActiveTab('MODULO_2_SMART')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              activeTab === 'MODULO_2_SMART' ? 'bg-emerald-600 text-white shadow-sm font-bold' : 'text-emerald-400 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>Edutin Módulo 2 (SMART)</span>
          </button>

          <button
            onClick={() => setActiveTab('REQUISITOS')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'REQUISITOS' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>1. Requisitos Académicos</span>
          </button>

          <button
            onClick={() => setActiveTab('PRIORIDADES')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'PRIORIDADES' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>2. Prioridades & Pausa</span>
          </button>

          <button
            onClick={() => setActiveTab('PRESUPUESTO')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'PRESUPUESTO' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <DollarSign className="w-3.5 h-3.5" />
            <span>3. Presupuesto Diario</span>
          </button>

          <button
            onClick={() => setActiveTab('REFLEXION')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'REFLEXION' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>4. Espacio de Reflexión</span>
          </button>

          <button
            onClick={() => setActiveTab('ROADMAP')}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              activeTab === 'ROADMAP' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>Hoja de Ruta Real</span>
          </button>
        </div>

        {/* Focus Timer / Pomodoro Widget */}
        <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-1 rounded-xl border border-slate-700 text-xs">
          <Coffee className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-slate-400">Pausa / Enfoque:</span>
          <span className="font-mono font-bold text-white">{formatTimer(timerSeconds)}</span>
          <button
            onClick={() => setTimerRunning(!timerRunning)}
            className="text-indigo-400 hover:text-indigo-300 cursor-pointer transition-colors p-1"
            title={timerRunning ? 'Pausar temporizador' : 'Iniciar sesión de 25 min de enfoque'}
          >
            {timerRunning ? <PauseCircle className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
          </button>
          <button
            onClick={() => {
              setTimerRunning(false);
              setTimerSeconds(25 * 60);
            }}
            className="text-slate-500 hover:text-slate-300 text-[10px] cursor-pointer"
            title="Reiniciar a 25 minutos"
          >
            Reiniciar
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="p-6">
        {/* =========================================================================
            TAB: EDUTIN MÓDULO 2 OBJETIVOS SMART (FLUJO DE IA Y GESTIÓN REAL)
        ========================================================================= */}
        {activeTab === 'MODULO_2_SMART' && (
          <div className="space-y-6">
            <EdutinModulo2SmartSuite />
          </div>
        )}

        {/* =========================================================================
            TAB 1: REQUISITOS ACADÉMICOS PARA LA TITULACIÓN EN DICIEMBRE
        ========================================================================= */}
        {activeTab === 'REQUISITOS' && (
          <div className="space-y-6">
            <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/80 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  Entregables Delimitados para Titulación en Gestión de Proyectos
                </h2>
                <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                  Lista oficial y estructurada de requisitos indispensables para obtener el grado en diciembre. Cada entregable incluye tareas verificables y observaciones del director académico.
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-xs text-slate-400">Director de Tesis:</span>
                <div className="text-xs font-semibold text-indigo-300">{profile.advisorName}</div>
                <div className="text-[10px] text-slate-400">{profile.advisorEmail}</div>
              </div>
            </div>

            {/* Milestones List */}
            <div className="grid grid-cols-1 gap-4">
              {milestones.map(m => {
                const isCompleted = m.status === 'COMPLETADO';
                const isReview = m.status === 'EN_REVISION';
                return (
                  <div
                    key={m.id}
                    className={`p-5 rounded-2xl border transition-all ${
                      isCompleted
                        ? 'bg-emerald-950/20 border-emerald-500/40'
                        : isReview
                        ? 'bg-indigo-950/20 border-indigo-500/40'
                        : 'bg-slate-800/80 border-slate-700'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                              isCompleted
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : isReview
                                ? 'bg-indigo-500/20 text-indigo-300'
                                : 'bg-slate-700 text-slate-300'
                            }`}
                          >
                            {m.status.replace('_', ' ')}
                          </span>
                          <span className="text-xs text-slate-400">Entrega: {m.targetDate}</span>
                          <span className="text-slate-600">·</span>
                          <span className="text-xs text-slate-400 font-mono">{m.category}</span>
                        </div>
                        <h3 className="text-base font-bold text-white mt-1">{m.title}</h3>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <span className="text-xs font-semibold text-emerald-400">{m.progressPercent}%</span>
                          <div className="w-24 bg-slate-700 rounded-full h-1.5 mt-1 overflow-hidden">
                            <div
                              className="bg-emerald-500 h-1.5 rounded-full"
                              style={{ width: `${m.progressPercent}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Advisor Feedback Note */}
                    {m.advisorNotes && (
                      <div className="mb-3.5 p-3 rounded-xl bg-slate-900/80 border border-slate-700 text-xs text-slate-300 flex items-start gap-2">
                        <UserCheck className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-indigo-300">Comentario del Asesor: </span>
                          <span className="text-slate-300">{m.advisorNotes}</span>
                        </div>
                      </div>
                    )}

                    {/* Deliverable Checkpoints */}
                    <div className="space-y-2 pt-2 border-t border-slate-700/60">
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Pasos Concretos de Cumplimiento:
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {m.deliverables.map(d => (
                          <button
                            key={d.id}
                            onClick={() => handleToggleDeliverable(m.id, d.id)}
                            className={`flex items-center gap-2.5 p-2 rounded-xl border text-left text-xs transition-colors cursor-pointer ${
                              d.completed
                                ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
                                : 'bg-slate-900/60 border-slate-700/80 text-slate-300 hover:bg-slate-700/50'
                            }`}
                          >
                            {d.completed ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                            )}
                            <span className={d.completed ? 'line-through text-slate-400' : 'text-slate-200'}>
                              {d.name}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 2: PANEL DE PRIORIZACIÓN REALISTA & PAUSA CONSCIENTE
        ========================================================================= */}
        {activeTab === 'PRIORIDADES' && (
          <div className="space-y-6">
            <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-400" />
                  Matriz de Priorización Realista
                </h2>
                <p className="text-xs text-slate-300 mt-0.5">
                  Separa las acciones esenciales inmediatas de las tareas a largo plazo. Pon en pausa consciente cualquier proyecto complejo no esencial para evitar la sobrecarga mental.
                </p>
              </div>

              {/* Form to add quick grounded task */}
              <form onSubmit={handleAddTask} className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  placeholder="Añadir tarea concreta (ej: Redactar 2 páginas)..."
                  value={newTaskTitle}
                  onChange={e => setNewTaskTitle(e.target.value)}
                  className="px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 w-64"
                />
                <select
                  value={newTaskCategory}
                  onChange={e => setNewTaskCategory(e.target.value as any)}
                  className="px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none"
                >
                  <option value="HOY_INMEDIATO">Hoy (Prioridad 1)</option>
                  <option value="ESTA_SEMANA">Esta Semana</option>
                  <option value="PROXIMO">Próximas Semanas</option>
                </select>
                <select
                  value={newTaskUrgency}
                  onChange={e => setNewTaskUrgency(e.target.value as any)}
                  className="px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none"
                >
                  <option value="ALTA">Alta</option>
                  <option value="MEDIA">Media</option>
                  <option value="BAJA">Baja</option>
                </select>
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Añadir</span>
                </button>
              </form>
            </div>

            {/* Three Columns Matrix */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Column 1: Today / Immediate Action (Max 2-4 tasks to protect focus) */}
              <div className="bg-slate-800/80 rounded-2xl border border-slate-700 p-4 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-700">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                      1. Hoy: Acción Inmediata
                    </h3>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">
                    {tasks.filter(t => t.priorityCategory === 'HOY_INMEDIATO' && !t.completed).length} pendientes
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-snug">
                  Enfócate en solo 1 o 2 pasos concretos por día. No te exijas más de lo físicamente sostenible.
                </p>

                <div className="space-y-2 mt-2">
                  {tasks
                    .filter(t => t.priorityCategory === 'HOY_INMEDIATO')
                    .map(t => (
                      <div
                        key={t.id}
                        className={`p-3 rounded-xl border text-xs transition-all ${
                          t.completed
                            ? 'bg-slate-900/50 border-slate-800 text-slate-500'
                            : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            onClick={() => handleToggleTask(t.id)}
                            className="flex items-start gap-2 text-left cursor-pointer flex-1"
                          >
                            {t.completed ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                            )}
                            <span className={t.completed ? 'line-through text-slate-500' : 'text-slate-100 font-medium'}>
                              {t.title}
                            </span>
                          </button>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => handlePauseTask(t.id)}
                              className="text-slate-500 hover:text-amber-400 p-1 cursor-pointer transition-colors"
                              title="Pausar conscientemente para no sobrecargarse"
                            >
                              <PauseCircle className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteTask(t.id)}
                              className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer transition-colors"
                              title="Eliminar tarea"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-800 text-[10px] text-slate-400">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {t.estimatedMinutes} min
                          </span>
                          <span>·</span>
                          <span
                            className={
                              t.urgency === 'ALTA'
                                ? 'text-amber-400 font-semibold'
                                : 'text-slate-400'
                            }
                          >
                            Prioridad {t.urgency}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Column 2: This Week / Near Term */}
              <div className="bg-slate-800/80 rounded-2xl border border-slate-700 p-4 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-700">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                      2. Esta Semana / Próximas Metas
                    </h3>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">
                    {tasks.filter(t => (t.priorityCategory === 'ESTA_SEMANA' || t.priorityCategory === 'PROXIMO') && !t.completed).length} pendientes
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-snug">
                  Actividades programadas con calma para los siguientes días sin precipitación.
                </p>

                <div className="space-y-2 mt-2">
                  {tasks
                    .filter(t => t.priorityCategory === 'ESTA_SEMANA' || t.priorityCategory === 'PROXIMO')
                    .map(t => (
                      <div
                        key={t.id}
                        className={`p-3 rounded-xl border text-xs transition-all ${
                          t.completed
                            ? 'bg-slate-900/50 border-slate-800 text-slate-500'
                            : 'bg-slate-900 border-slate-700 text-slate-200'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            onClick={() => handleToggleTask(t.id)}
                            className="flex items-start gap-2 text-left cursor-pointer flex-1"
                          >
                            {t.completed ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                            )}
                            <span className={t.completed ? 'line-through text-slate-500' : 'text-slate-200'}>
                              {t.title}
                            </span>
                          </button>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => handlePauseTask(t.id)}
                              className="text-slate-500 hover:text-amber-400 p-1 cursor-pointer"
                              title="Pausar conscientemente"
                            >
                              <PauseCircle className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteTask(t.id)}
                              className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-800 text-[10px] text-slate-400">
                          <span>{t.estimatedMinutes} min aprox</span>
                          <span>·</span>
                          <span>{t.priorityCategory === 'ESTA_SEMANA' ? 'Semanal' : 'Próximo'}</span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Column 3: PAUSA CONSCIENTE (Roadmap step 3: Pausar proyectos complejos no verificados) */}
              <div className="bg-indigo-950/20 rounded-2xl border border-indigo-500/30 p-4 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-indigo-500/30">
                  <div className="flex items-center gap-2">
                    <PauseCircle className="w-4 h-4 text-amber-400" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                      3. Pausa Consciente & Cuidado Mental
                    </h3>
                  </div>
                  <span className="text-xs text-amber-400 font-mono font-bold">
                    {pausedTasksCount} pausados
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200/90 leading-relaxed">
                  <strong>Objetivo de Salud Mental:</strong> Los proyectos complejos, especulativos o no verificados han sido pausados voluntariamente para liberar espacio mental, evitar el agotamiento y asegurar la titulación profesional en diciembre.
                </div>

                <div className="space-y-2 mt-2">
                  {tasks
                    .filter(t => t.priorityCategory === 'PAUSADO_CONSCIENTE')
                    .map(t => (
                      <div
                        key={t.id}
                        className="p-3 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs space-y-1.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-medium text-slate-300 leading-snug">{t.title}</span>
                          <button
                            onClick={() => handleDeleteTask(t.id)}
                            className="text-slate-500 hover:text-rose-400 p-0.5 cursor-pointer"
                            title="Eliminar registro"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                        {t.pauseReason && (
                          <p className="text-[10px] text-slate-400 italic bg-slate-800/60 p-2 rounded border border-slate-700">
                            {t.pauseReason}
                          </p>
                        )}
                        <div className="text-[9px] text-emerald-400 flex items-center gap-1">
                          <Check className="w-2.5 h-2.5" />
                          <span>Pausado conscientemente · Cero carga mental</span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 3: MÓDULO DE PRESUPUESTO PERSONAL BÁSICO
        ========================================================================= */}
        {activeTab === 'PRESUPUESTO' && (
          <div className="space-y-6">
            <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/80">
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                Presupuesto Personal Cotidiano y Orden Financiero
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                Mantén tus finanzas claras, transparentes y bajo control sin estrés. Asegura la cobertura de tus gastos fijos cotidianos y aparta los recursos necesarios para los trámites finales de titulación.
              </p>
            </div>

            {/* Financial Overview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700">
                <div className="text-xs text-slate-400 font-medium">Ingresos Totales (Mes)</div>
                <div className="text-xl font-bold text-emerald-400 mt-1 font-mono">
                  ${totalIncome.toLocaleString('es-CO')}
                </div>
                <div className="text-[10px] text-slate-400 mt-1">Salarios, prácticas y apoyos</div>
              </div>

              <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700">
                <div className="text-xs text-slate-400 font-medium">Gastos Registrados</div>
                <div className="text-xl font-bold text-rose-300 mt-1 font-mono">
                  ${totalExpense.toLocaleString('es-CO')}
                </div>
                <div className="text-[10px] text-slate-400 mt-1">Fijos, alimentación y titulación</div>
              </div>

              <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700">
                <div className="text-xs text-slate-400 font-medium">Saldo Neto Disponible</div>
                <div className={`text-xl font-bold mt-1 font-mono ${netBalance >= 0 ? 'text-cyan-300' : 'text-amber-400'}`}>
                  ${netBalance.toLocaleString('es-CO')}
                </div>
                <div className="text-[10px] text-slate-400 mt-1">Margen de tranquilidad</div>
              </div>

              <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700">
                <div className="text-xs text-slate-400 font-medium">Gasto Diario Sugerido</div>
                <div className="text-xl font-bold text-amber-300 mt-1 font-mono">
                  ${dailySuggestedAllowance.toLocaleString('es-CO')} / día
                </div>
                <div className="text-[10px] text-slate-400 mt-1">Para alimentos y transporte</div>
              </div>
            </div>

            {/* Form to log transaction */}
            <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                Registrar Movimiento Financiero
              </h3>
              <form onSubmit={handleAddBudget} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <input
                  type="text"
                  placeholder="Descripción (ej: Almuerzo, Metro)..."
                  value={newBudgetDesc}
                  onChange={e => setNewBudgetDesc(e.target.value)}
                  className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <input
                  type="number"
                  placeholder="Monto ($ COP)..."
                  value={newBudgetAmount}
                  onChange={e => setNewBudgetAmount(e.target.value)}
                  className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <select
                  value={newBudgetType}
                  onChange={e => setNewBudgetType(e.target.value as any)}
                  className="px-2.5 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none"
                >
                  <option value="GASTO">Gasto (Egreso)</option>
                  <option value="INGRESO">Ingreso</option>
                </select>
                <select
                  value={newBudgetCategory}
                  onChange={e => setNewBudgetCategory(e.target.value as any)}
                  className="px-2.5 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none"
                >
                  <option value="ALIMENTACION">Alimentación</option>
                  <option value="TRANSPORTE">Transporte</option>
                  <option value="SERVICIOS_HOGAR">Servicios / Hogar</option>
                  <option value="ACADEMICO_TITULACION">Académico / Titulación</option>
                  <option value="SALUD_BIENESTAR">Salud / Bienestar</option>
                  <option value="INGRESO">Ingreso Laboral</option>
                </select>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Registrar</span>
                </button>
              </form>
            </div>

            {/* Transactions Ledger */}
            <div className="bg-slate-800/80 rounded-2xl border border-slate-700 overflow-hidden">
              <div className="px-5 py-3 border-b border-slate-700 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Libro de Movimientos Recientes
                </span>
                <span className="text-xs text-slate-400 font-mono">{budget.length} registros</span>
              </div>
              <div className="divide-y divide-slate-700/60">
                {budget.map(item => (
                  <div key={item.id} className="px-5 py-3 flex items-center justify-between gap-3 text-xs">
                    <div>
                      <div className="font-medium text-slate-200">{item.description}</div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                        <span>{item.date}</span>
                        <span>·</span>
                        <span className="uppercase text-[10px] text-indigo-300 font-mono">
                          {item.category.replace('_', ' ')}
                        </span>
                        {item.notes && (
                          <>
                            <span>·</span>
                            <span className="text-slate-400 italic">{item.notes}</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span
                        className={`font-mono font-bold text-sm ${
                          item.type === 'INGRESO' ? 'text-emerald-400' : 'text-slate-200'
                        }`}
                      >
                        {item.type === 'INGRESO' ? '+' : '-'}${item.amount.toLocaleString('es-CO')}
                      </span>
                      <button
                        onClick={() => handleDeleteBudget(item.id)}
                        className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer transition-colors"
                        title="Eliminar movimiento"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 4: ESPACIO DE REFLEXIÓN PARA PAUSAR SOBRECARGAS Y RED DE APOYO
        ========================================================================= */}
        {activeTab === 'REFLEXION' && (
          <div className="space-y-6">
            <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/80">
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-400" />
                Espacio de Reflexión & Cuidado Personal
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                Un momento diario para pausar el ruido, respirar hondo, identificar qué sobrecargas soltar hoy y confirmar tu red de apoyo humana real.
              </p>
            </div>

            {/* Daily Reflection Form */}
            <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Check-in Diario de Claridad y Bienestar
              </h3>

              <form onSubmit={handleAddReflection} className="space-y-4">
                {/* Mood & Calm Selector */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    ¿Cómo me siento en este momento? (Nivel de calma y energía)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {[
                      { level: 1, label: '1. Sobrecargado', desc: 'Necesito pausa' },
                      { level: 2, label: '2. Cansado', desc: 'Paso a paso' },
                      { level: 3, label: '3. Estable', desc: 'En equilibrio' },
                      { level: 4, label: '4. Enfocado', desc: 'Buen ritmo' },
                      { level: 5, label: '5. Plena Calma', desc: 'Gran claridad' }
                    ].map(item => (
                      <button
                        type="button"
                        key={item.level}
                        onClick={() => setCalmLevel(item.level)}
                        className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                          calmLevel === item.level
                            ? 'bg-indigo-600 border-indigo-400 text-white shadow-sm'
                            : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <div className="font-semibold text-xs">{item.label}</div>
                        <div className="text-[10px] text-slate-300/80">{item.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Question 1: Single Priority */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    1. ¿Cuál es la única cosa concreta que realmente importa completar hoy?
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Enviar la revisión de la matriz de riesgos al profesor asesor..."
                    value={reflectionPriority}
                    onChange={e => setReflectionPriority(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    required
                  />
                </div>

                {/* Question 2: What to let go */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    2. ¿Qué pensamiento complejo, distracción o sobrecarga decido soltar hoy?
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Decido soltar la ansiedad por proyectos hipercomplejos; me concentro en terminar mi grado..."
                    value={reflectionLetGo}
                    onChange={e => setReflectionLetGo(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Question 3: Support Person */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    3. ¿Con quién puedo hablar hoy para validar mis metas de forma realista?
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Con el Prof. Ricardo Mendoza en su hora de asesoría, o con mi familia durante la cena..."
                    value={reflectionSupport}
                    onChange={e => setReflectionSupport(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Question 4: Gratitude */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    4. Una cosa simple por la que doy gracias hoy:
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Por mi salud, por el café de la mañana y por estar a semanas de graduarme..."
                    value={reflectionGratitude}
                    onChange={e => setReflectionGratitude(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 cursor-pointer shadow transition-colors"
                >
                  <Heart className="w-4 h-4 text-rose-300" />
                  <span>Guardar Reflexión Diaria</span>
                </button>
              </form>
            </div>

            {/* Support Network Contacts Card */}
            <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-emerald-400" />
                Red de Apoyo Validada (Personas Reales de Confianza)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-slate-900 rounded-xl border border-slate-700/80">
                  <div className="font-bold text-white">{profile.advisorName}</div>
                  <div className="text-[11px] text-slate-400">Director de Tesis / Tutor Principal</div>
                  <div className="text-[11px] text-indigo-400 mt-1">{profile.advisorEmail}</div>
                  <div className="text-[10px] text-emerald-400 mt-1">Horario de Asesoría: Jueves 3:00 PM</div>
                </div>

                <div className="p-3 bg-slate-900 rounded-xl border border-slate-700/80">
                  <div className="font-bold text-white">Familia / Red de Apoyo Cercana</div>
                  <div className="text-[11px] text-slate-400">Soporte emocional y acompañamiento</div>
                  <div className="text-[10px] text-slate-300 mt-1 italic">
                    "Recuerda que tu familia te apoya pase lo que pase; graduarte es un hito de todos."
                  </div>
                </div>

                <div className="p-3 bg-slate-900 rounded-xl border border-slate-700/80">
                  <div className="font-bold text-white">Coordinación de Gestión de Proyectos</div>
                  <div className="text-[11px] text-slate-400">Secretaría y Trámites de Grado</div>
                  <div className="text-[11px] text-indigo-400 mt-1">grados.posgrado@universidad.edu.co</div>
                  <div className="text-[10px] text-amber-400 mt-1">Radicación de papeles: hasta Noviembre 28</div>
                </div>
              </div>
            </div>

            {/* Reflection Journal History */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Historial de Reflexiones Guardadas
              </h3>
              <div className="space-y-3">
                {reflections.map(ref => (
                  <div key={ref.id} className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 text-xs space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-700 pb-2">
                      <span className="font-mono text-slate-300">{ref.date}</span>
                      <span className="text-emerald-400 font-semibold">{ref.moodLabel}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-300">Prioridad elegida: </span>
                      <span className="text-white">{ref.singleMainPriority}</span>
                    </div>
                    {ref.whatIDecideToLetGo && (
                      <div>
                        <span className="font-semibold text-amber-300">Sobrecarga soltada: </span>
                        <span className="text-slate-300">{ref.whatIDecideToLetGo}</span>
                      </div>
                    )}
                    {ref.supportPersonValidated && (
                      <div>
                        <span className="font-semibold text-indigo-300">Validado con: </span>
                        <span className="text-slate-300">{ref.supportPersonValidated}</span>
                      </div>
                    )}
                    {ref.gratitudeNote && (
                      <div className="text-emerald-300/90 italic pt-1 border-t border-slate-700/60">
                        " {ref.gratitudeNote} "
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 5: HOJA DE RUTA REAL HACIA DICIEMBRE (Roadmap del prompt)
        ========================================================================= */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-6">
            <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/80">
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-emerald-400" />
                Hoja de Ruta Real y Verificable (Hacia Diciembre 2026)
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                Los 4 pasos estructurados del proyecto, diseñados para sustituir la complejidad innecesaria por logros tangibles y verificables en el entorno real y académico.
              </p>
            </div>

            <div className="space-y-4">
              {/* Step 1 */}
              <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-300 flex items-center justify-center font-bold text-sm shrink-0">
                  1
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">
                      Lista Delimitada de Entregables Académicos para Titulación en Diciembre
                    </h3>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded">
                      EN EJECUCIÓN (85%)
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Estructuración de la Tesis en Gestión de Proyectos, Prácticas Profesionales reglamentarias, Suficiencia de Idioma y Paz y Salvo.
                  </p>
                  <div className="text-[11px] text-slate-400 pt-1">
                    Acción en marcha: Verificado con el Prof. Dr. Ricardo Mendoza para cierre del marco metodológico en octubre.
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-400 text-indigo-300 flex items-center justify-center font-bold text-sm shrink-0">
                  2
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">
                      Registro Simple de Gastos e Ingresos Cotidianos para Orden Financiero
                    </h3>
                    <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-bold px-2 py-0.5 rounded">
                      ACTIVO
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Seguimiento básico de ingresos por prácticas, gastos esenciales de vivienda/alimentación y fondo exclusivo para aranceles de titulación.
                  </p>
                  <div className="text-[11px] text-slate-400 pt-1">
                    Acción en marcha: Presupuesto diario asignado y fondo de grado cubierto al 100%.
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="p-5 rounded-2xl bg-slate-800/80 border border-amber-500/40 flex items-start gap-4 bg-amber-950/10">
                <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-400 text-amber-300 flex items-center justify-center font-bold text-sm shrink-0">
                  3
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">
                      Pausar Inversión de Tiempo en Proyectos Complejos No Verificados
                    </h3>
                    <span className="text-[10px] bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded">
                      CUMPLIDO / PROTECCIÓN ACTIVA
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Detener la dispersión cognitiva y la sobrecarga provocada por arquitecturas hipercomplejas no académicas para evitar el agotamiento físico y emocional.
                  </p>
                  <div className="text-[11px] text-emerald-400 font-semibold pt-1">
                    Acción en marcha: Proyectos abstractos archivados con éxito en la columna de Pausa Consciente.
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-300 flex items-center justify-center font-bold text-sm shrink-0">
                  4
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">
                      Compartir Avances con Profesores, Familiares o Redes de Apoyo
                    </h3>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded">
                      VERIFICABLE EN CADA REUNIÓN
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Validar metas viables paso a paso con los seres queridos y mentores académicos mediante el reporte descargable en PDF.
                  </p>
                  <div className="pt-2">
                    <button
                      onClick={handleGeneratePdfReport}
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 cursor-pointer shadow transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Descargar Reporte para Tutor y Familia</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
