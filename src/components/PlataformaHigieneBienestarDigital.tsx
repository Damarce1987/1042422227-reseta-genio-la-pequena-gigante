import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  Shield,
  ShieldCheck,
  PhoneCall,
  CheckCircle2,
  Clock,
  Coffee,
  Eye,
  Lock,
  RefreshCw,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Sparkles,
  Smile,
  ArrowRight,
  UserCheck,
  Key,
  HelpCircle,
  AlertCircle,
  Calendar,
  Droplets,
  BookOpen,
  ExternalLink,
  Check,
  Copy,
  ChevronRight,
  Sliders,
  Send,
  Plus,
  Trash2,
  MessageCircle,
  Activity,
  Layers,
  Database,
  Server,
  Compass
} from 'lucide-react';
import { cn } from '../lib/utils';

// Types
export interface ChecklistAccount {
  id: string;
  name: string;
  serviceType: 'CORREO' | 'BANCO' | 'NUBE' | 'DISPOSITIVO' | 'RED_SOCIAL';
  has2FA: boolean;
  twoFactorMethod: 'TOTP_APP' | 'WEBAUTHN_KEY' | 'SMS_CONVENCIONAL' | 'NO_CONFIGURADO';
  lastUpdated: string;
  status: 'ACTUALIZADO' | 'PENDIENTE' | 'REVISADO';
  note: string;
}

export interface ActivePauseLog {
  id: string;
  timestamp: string;
  durationMinutes: number;
  type: 'REGLA_20_20_20' | 'RESPIRACION_CALMA' | 'ESTIRAMIENTO' | 'VASO_AGUA';
  feelingAfter: string;
}

export interface TrustedContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  notes: string;
}

export const PlataformaHigieneBienestarDigital: React.FC = () => {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<
    'DASHBOARD' | 'PAUSA_ACTIVA' | 'CONTRASENAS' | 'DIRECTORIO_APOYO' | 'ARQUITECTURA' | 'ROADMAP'
  >('DASHBOARD');

  // Visual Theme (Calm mode / Warm Sepia / Soft Dark)
  const [themeMode, setThemeMode] = useState<'SOFT_DARK' | 'WARM_SEPIA' | 'CALM_LIGHT'>('SOFT_DARK');

  // Audio tone generator for calm breathing
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const playSoftTone = (freq = 432, duration = 0.6) => {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = audioCtxRef.current || new AudioContextClass();
      audioCtxRef.current = ctx;
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration + 0.05);
    } catch {
      // Audio fallback
    }
  };

  // --- 1. PAUSA ACTIVA STATE ---
  const [pauseDuration, setPauseDuration] = useState<number>(300); // 5 min default
  const [pauseSecondsLeft, setPauseSecondsLeft] = useState<number>(300);
  const [isPauseRunning, setIsPauseRunning] = useState<boolean>(false);
  const [breathingPhase, setBreathingPhase] = useState<'INHALA' | 'SOSTEN' | 'EXHALA' | 'DESCANSA'>('INHALA');
  const [breathingCount, setBreathingCount] = useState<number>(4);
  const [pausesTakenToday, setPausesTakenToday] = useState<number>(3);
  const [selectedExercise, setSelectedExercise] = useState<'20_20_20' | 'RESPIRACION' | 'ESTIRAMIENTOS'>('RESPIRACION');

  // Timer for Pause
  useEffect(() => {
    let timer: any = null;
    if (isPauseRunning && pauseSecondsLeft > 0) {
      timer = setInterval(() => {
        setPauseSecondsLeft(prev => {
          if (prev <= 1) {
            setIsPauseRunning(false);
            setPausesTakenToday(c => c + 1);
            playSoftTone(528, 1.2);
            logPauseToBackend(Math.round(pauseDuration / 60), 'RESPIRACION_CALMA', 'Renovado y en calma');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPauseRunning, pauseSecondsLeft, pauseDuration]);

  // Breathing Cycle (4-4-4-4 Box Breathing)
  useEffect(() => {
    let breathTimer: any = null;
    if (isPauseRunning && selectedExercise === 'RESPIRACION') {
      breathTimer = setInterval(() => {
        setBreathingCount(prev => {
          if (prev <= 1) {
            setBreathingPhase(current => {
              if (current === 'INHALA') {
                playSoftTone(432, 0.4);
                return 'SOSTEN';
              }
              if (current === 'SOSTEN') return 'EXHALA';
              if (current === 'EXHALA') {
                playSoftTone(396, 0.4);
                return 'DESCANSA';
              }
              return 'INHALA';
            });
            return 4;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(breathTimer);
  }, [isPauseRunning, selectedExercise]);

  const startPause = (seconds: number) => {
    setPauseDuration(seconds);
    setPauseSecondsLeft(seconds);
    setIsPauseRunning(true);
    setBreathingPhase('INHALA');
    setBreathingCount(4);
    playSoftTone(432, 0.5);
  };

  const stopPause = () => {
    setIsPauseRunning(false);
    playSoftTone(360, 0.3);
  };

  const logPauseToBackend = (minutes: number, type: ActivePauseLog['type'], feeling: string) => {
    fetch('/api/higiene/pauses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ durationMinutes: minutes, type, feelingAfter: feeling })
    }).catch(() => {});
  };

  // --- 2. LISTA DE VERIFICACIÓN DE CONTRASEÑAS CONVENCIONALES ---
  const [accounts, setAccounts] = useState<ChecklistAccount[]>([
    {
      id: 'acc-1',
      name: 'Correo Principal (Gmail / Outlook)',
      serviceType: 'CORREO',
      has2FA: true,
      twoFactorMethod: 'TOTP_APP',
      lastUpdated: 'Hace 2 semanas',
      status: 'ACTUALIZADO',
      note: 'Cuenta principal de recuperación. 2FA activo con Google Authenticator.'
    },
    {
      id: 'acc-2',
      name: 'Banca en Línea y Servicios Financieros',
      serviceType: 'BANCO',
      has2FA: true,
      twoFactorMethod: 'TOTP_APP',
      lastUpdated: 'Ayer',
      status: 'ACTUALIZADO',
      note: 'Contraseña única generada, verificación de dos factores con app bancaria.'
    },
    {
      id: 'acc-3',
      name: 'Almacenamiento en Nube (Drive / iCloud)',
      serviceType: 'NUBE',
      has2FA: true,
      twoFactorMethod: 'WEBAUTHN_KEY',
      lastUpdated: 'Hace 1 mes',
      status: 'REVISADO',
      note: 'Copias de seguridad familiares organizadas sin sobrecarga de archivos duplicados.'
    },
    {
      id: 'acc-4',
      name: 'Bloqueo de Teléfono y Dispositivos Personales',
      serviceType: 'DISPOSITIVO',
      has2FA: true,
      twoFactorMethod: 'TOTP_APP',
      lastUpdated: 'Esta semana',
      status: 'ACTUALIZADO',
      note: 'PIN de 6 dígitos + biometría local en el dispositivo. Sin copias inseguras.'
    },
    {
      id: 'acc-5',
      name: 'Redes Sociales y Mensajería',
      serviceType: 'RED_SOCIAL',
      has2FA: false,
      twoFactorMethod: 'NO_CONFIGURADO',
      lastUpdated: 'Pendiente de revisión',
      status: 'PENDIENTE',
      note: 'Planificado activar verificación en 2 pasos de forma serena y sin prisas.'
    }
  ]);

  // Passphrase generator (NIST SP 800-63B standard)
  const [generatedPassphrase, setGeneratedPassphrase] = useState<string>('');
  const [copiedPassphrase, setCopiedPassphrase] = useState<boolean>(false);

  const generatePassphrase = () => {
    const palabras = [
      'montana', 'rio', 'bosque', 'serena', 'brisa', 'cafe', 'camino', 'estrella',
      'sol', 'luna', 'valle', 'arbol', 'cielo', 'mar', 'tranquilidad', 'tiempo',
      'hoja', 'sendero', 'roca', 'faro', 'isla', 'puente', 'musgo', 'primavera'
    ];
    const elegidas: string[] = [];
    for (let i = 0; i < 4; i++) {
      const idx = Math.floor(Math.random() * palabras.length);
      elegidas.push(palabras[idx]);
    }
    const numero = Math.floor(Math.random() * 90 + 10);
    const frase = elegidas.join('-') + '-' + numero;
    setGeneratedPassphrase(frase);
    setCopiedPassphrase(false);
    playSoftTone(528, 0.4);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPassphrase(true);
    playSoftTone(639, 0.3);
    setTimeout(() => setCopiedPassphrase(false), 2500);
  };

  const toggleAccountStatus = (id: string) => {
    setAccounts(prev =>
      prev.map(acc => {
        if (acc.id === id) {
          const nextStatus = acc.status === 'ACTUALIZADO' ? 'PENDIENTE' : 'ACTUALIZADO';
          playSoftTone(nextStatus === 'ACTUALIZADO' ? 528 : 396, 0.3);
          return {
            ...acc,
            status: nextStatus,
            lastUpdated: nextStatus === 'ACTUALIZADO' ? 'Hoy' : acc.lastUpdated
          };
        }
        return acc;
      })
    );
  };

  // --- 3. DIRECTORIO DE APOYO & RED DE CONFIANZA ---
  const [trustedContacts, setTrustedContacts] = useState<TrustedContact[]>([
    {
      id: 'c-1',
      name: 'Familiar de Confianza / Apoyo',
      relationship: 'Mamá / Papá / Hermano(a)',
      phone: '+57 300 000 0000',
      notes: 'Llamar cuando necesite una charla cercana y tranquila fuera de pantallas.'
    },
    {
      id: 'c-2',
      name: 'Amigo(a) Cercano(a)',
      relationship: 'Amistad de largo tiempo',
      phone: '+57 310 000 0000',
      notes: 'Para compartir un café, dar un paseo o conversar de temas sencillos.'
    },
    {
      id: 'c-3',
      name: 'Médico de Familia o Terapeuta',
      relationship: 'Profesional de la Salud',
      phone: '+57 320 000 0000',
      notes: 'Consulta médica convencional ante cansancio persistente o malestar.'
    }
  ]);

  const [newContactName, setNewContactName] = useState('');
  const [newContactRelation, setNewContactRelation] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');
  const [showAddContact, setShowAddContact] = useState(false);

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContactName.trim() || !newContactPhone.trim()) return;
    const newEntry: TrustedContact = {
      id: `c-${Date.now()}`,
      name: newContactName.trim(),
      relationship: newContactRelation.trim() || 'Contacto de Apoyo',
      phone: newContactPhone.trim(),
      notes: 'Agregado a mi red serena de confianza.'
    };
    setTrustedContacts(prev => [...prev, newEntry]);
    setNewContactName('');
    setNewContactRelation('');
    setNewContactPhone('');
    setShowAddContact(false);
    playSoftTone(528, 0.4);
  };

  const removeContact = (id: string) => {
    setTrustedContacts(prev => prev.filter(c => c.id !== id));
    playSoftTone(360, 0.3);
  };

  // Official Mental Health Lines
  const OFFICIAL_HELPLINES = [
    {
      country: 'Colombia',
      badge: 'CO',
      color: 'border-amber-500/30 bg-amber-500/10 text-amber-200',
      lines: [
        { name: 'Línea 106 - "El poder de ser escuchado"', phone: '106', desc: 'Atención psicológica gratuita, confidencial y 24/7 de la Secretaría de Salud.' },
        { name: 'Línea 192 - MinSalud Colombia', phone: '192', desc: 'Orientación en salud mental y apoyo psicosocial a nivel nacional.' },
        { name: 'Línea Calma (Alcaldía Mayor)', phone: '01 8000 423 614', desc: 'Espacio de escucha y acompañamiento emocional para el manejo del estrés.' }
      ]
    },
    {
      country: 'México',
      badge: 'MX',
      color: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200',
      lines: [
        { name: 'Línea de la Vida (Conadic)', phone: '800 911 2000', desc: 'Atención profesional 24 horas para momentos de angustia, ansiedad o depresión.' },
        { name: 'Locatel CDMX', phone: '*0311', desc: 'Acompañamiento psicológico y canalización a centros de salud comunitarios.' }
      ]
    },
    {
      country: 'España',
      badge: 'ES',
      color: 'border-red-500/30 bg-red-500/10 text-red-200',
      lines: [
        { name: 'Línea 024 - Ayuda y Prevención', phone: '024', desc: 'Servicio público, gratuito y confidencial de atención a la salud mental del Ministerio de Sanidad.' },
        { name: 'Teléfono de la Esperanza', phone: '717 003 717', desc: 'Apoyo y escucha activa para personas en situación de crisis emocional.' }
      ]
    },
    {
      country: 'Estados Unidos & Internacional',
      badge: 'INT',
      color: 'border-blue-500/30 bg-blue-500/10 text-blue-200',
      lines: [
        { name: '988 Suicide & Crisis Lifeline (Español disponible)', phone: '988', desc: 'Llamada o mensaje de texto gratuito y confidencial 24/7.' },
        { name: 'Crisis Text Line (En español)', phone: 'Envía HOLA al 741741', desc: 'Apoyo emocional inmediato por mensaje de texto con un consejero capacitado.' }
      ]
    }
  ];

  // Grounding 5-4-3-2-1 Guide
  const [groundingStep, setGroundingStep] = useState<number>(0);
  const GROUNDING_STEPS = [
    { num: 5, label: 'Cosas que puedes VER', desc: 'Observa 5 objetos a tu alrededor: una ventana, una planta, una taza, tus manos, la luz del día.' },
    { num: 4, label: 'Cosas que puedes TOCAR', desc: 'Siente 4 texturas: la tela de tu ropa, la superficie fresca de la mesa, el suelo bajo tus pies, tu propia respiración.' },
    { num: 3, label: 'Cosas que puedes OÍR', desc: 'Escucha 3 sonidos reales: el viento afuera, el rumor lejano de la ciudad, el latido sereno de tu pecho.' },
    { num: 2, label: 'Cosas que puedes OLER', desc: 'Identifica 2 aromas: el aroma de un café, el aire fresco, o simplemente respira profundamente.' },
    { num: 1, label: 'Cosa que puedes AGRADECER', desc: 'Nombra 1 motivo sencillo para agradecer: estar vivo aquí y ahora, tu resiliencia, o una persona querida.' }
  ];

  // Fetch initial status from backend on mount
  useEffect(() => {
    fetch('/api/higiene/status')
      .then(res => res.json())
      .then(data => {
        if (data.pausesToday) setPausesTakenToday(data.pausesToday);
      })
      .catch(() => {});
  }, []);

  return (
    <div
      className={cn(
        "min-h-screen w-full transition-colors duration-500 p-4 sm:p-6 lg:p-8 font-sans",
        themeMode === 'SOFT_DARK' && "bg-slate-950 text-slate-100",
        themeMode === 'WARM_SEPIA' && "bg-[#1c1917] text-[#f5f5f4]",
        themeMode === 'CALM_LIGHT' && "bg-[#f8fafc] text-slate-800"
      )}
    >
      <div className="max-w-6xl mx-auto space-y-6">
        {/* HEADER: Clean, soothing, non-invasive */}
        <header className="rounded-3xl p-6 sm:p-8 bg-slate-900/60 border border-slate-800/80 backdrop-blur-md shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                    Plataforma de Higiene y Bienestar Digital
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-400">
                    Arquitectura estandarizada para el control ordenado de cuentas y la reducción del estrés tecnológico.
                  </p>
                </div>
              </div>
            </div>

            {/* Controls: Audio toggle & Theme Mode */}
            <div className="flex items-center gap-2 self-start md:self-center">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                title={soundEnabled ? "Desactivar sonidos suaves" : "Activar tonos suaves"}
                className={cn(
                  "px-3 py-2 rounded-xl text-xs font-medium border flex items-center gap-1.5 transition-all cursor-pointer",
                  soundEnabled
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                    : "bg-slate-800/60 border-slate-700 text-slate-400"
                )}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                <span className="hidden sm:inline">{soundEnabled ? "Tonos 432Hz" : "Silencio"}</span>
              </button>

              <div className="flex items-center bg-slate-800/80 border border-slate-700 rounded-xl p-1 text-xs">
                <button
                  onClick={() => setThemeMode('SOFT_DARK')}
                  className={cn(
                    "px-2.5 py-1.5 rounded-lg transition-all cursor-pointer",
                    themeMode === 'SOFT_DARK' ? "bg-slate-700 text-white font-semibold" : "text-slate-400 hover:text-white"
                  )}
                >
                  <Moon className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setThemeMode('WARM_SEPIA')}
                  className={cn(
                    "px-2.5 py-1.5 rounded-lg transition-all cursor-pointer",
                    themeMode === 'WARM_SEPIA' ? "bg-amber-900/60 text-amber-200 font-semibold" : "text-slate-400 hover:text-white"
                  )}
                >
                  <Sun className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Calming Status Banner */}
          <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-emerald-300">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                <strong>Entorno Seguro y Predecible:</strong> Estructura convencional de tres capas sin complejidades innecesarias ni alertas intrusivas.
              </span>
            </div>
            <div className="flex items-center gap-4 text-slate-400 text-[11px] shrink-0">
              <span className="flex items-center gap-1">
                <Coffee className="w-3.5 h-3.5 text-amber-400" />
                {pausesTakenToday} pausas tomadas hoy
              </span>
              <span className="flex items-center gap-1 text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Cuentas en orden
              </span>
            </div>
          </div>

          {/* Navigation Bar */}
          <nav className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/60">
            {[
              { id: 'DASHBOARD', label: 'Panel Simplificado', icon: Activity },
              { id: 'PAUSA_ACTIVA', label: 'Pausa Activa & Respiración', icon: Coffee },
              { id: 'CONTRASENAS', label: 'Checklist de Contraseñas', icon: Lock },
              { id: 'DIRECTORIO_APOYO', label: 'Directorio de Apoyo & Red', icon: PhoneCall },
              { id: 'ARQUITECTURA', label: 'Arquitectura Convencional', icon: Layers },
              { id: 'ROADMAP', label: 'Roadmap de Bienestar', icon: Compass }
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    playSoftTone(480, 0.2);
                  }}
                  className={cn(
                    "px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer",
                    isActive
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm"
                      : "bg-slate-800/40 hover:bg-slate-800/70 text-slate-400 hover:text-slate-200 border border-transparent"
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </header>

        {/* CONTENT TABS */}
        <AnimatePresence mode="wait">
          <motion.main
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {/* TAB 1: DASHBOARD SIMPLIFICADO */}
            {activeTab === 'DASHBOARD' && (
              <div className="space-y-6">
                {/* 3 Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-400">Estado General</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold">
                        Sereno & Protegido
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-white">Todo Bajo Control</div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Sin notificaciones abrumadoras ni advertencias críticas. La tecnología se mantiene como una herramienta al servicio de tu paz mental.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-400">Pausas Activas</span>
                      <span className="text-emerald-400 text-xs font-bold">{pausesTakenToday} / 5 recomendadas</span>
                    </div>
                    <div className="text-2xl font-bold text-white">Descanso Visual</div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      El descanso regular de la vista reduce la tensión muscular y la sobrecarga cognitiva. Dedica unos minutos a mirar a la distancia.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-400">Seguridad Convencional</span>
                      <span className="text-emerald-400 text-xs font-bold">4 de 5 cuentas revisadas</span>
                    </div>
                    <div className="text-2xl font-bold text-white">Autenticación 2FA</div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Uso de estándares probados como TOTP y contraseñas legibles para evitar contratiempos sin complicar innecesariamente el día a día.
                    </p>
                  </div>
                </div>

                {/* Quick Action Hub */}
                <div className="p-6 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-4">
                  <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    Acciones Recomendadas para el Momento Presente
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <button
                      onClick={() => {
                        setActiveTab('PAUSA_ACTIVA');
                        startPause(300);
                      }}
                      className="p-4 rounded-2xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 text-left space-y-2 transition-all cursor-pointer group"
                    >
                      <Coffee className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
                      <div className="font-semibold text-white text-xs">Tomar Pausa de 5 Minutos</div>
                      <div className="text-[11px] text-slate-400">Respirar con calma y relajar hombros.</div>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab('PAUSA_ACTIVA');
                        setSelectedExercise('20_20_20');
                      }}
                      className="p-4 rounded-2xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 text-left space-y-2 transition-all cursor-pointer group"
                    >
                      <Eye className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
                      <div className="font-semibold text-white text-xs">Regla Visual 20-20-20</div>
                      <div className="text-[11px] text-slate-400">20 segundos mirando a 6 metros.</div>
                    </button>

                    <button
                      onClick={() => setActiveTab('CONTRASENAS')}
                      className="p-4 rounded-2xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 text-left space-y-2 transition-all cursor-pointer group"
                    >
                      <Key className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                      <div className="font-semibold text-white text-xs">Revisión Serena de Claves</div>
                      <div className="text-[11px] text-slate-400">Actualizar cuentas sin estrés.</div>
                    </button>

                    <button
                      onClick={() => setActiveTab('DIRECTORIO_APOYO')}
                      className="p-4 rounded-2xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 text-left space-y-2 transition-all cursor-pointer group"
                    >
                      <PhoneCall className="w-5 h-5 text-rose-400 group-hover:scale-110 transition-transform" />
                      <div className="font-semibold text-white text-xs">Hablar con un Contacto</div>
                      <div className="text-[11px] text-slate-400">Líneas de apoyo y personas queridas.</div>
                    </button>
                  </div>
                </div>

                {/* Grounding Exercise Mini Banner */}
                <div className="p-6 rounded-3xl bg-slate-900/50 border border-slate-800 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                        <Smile className="w-4 h-4 text-emerald-400" />
                        Técnica de Aterrizaje Sensorial (5-4-3-2-1)
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Una herramienta psicológica comprobada para reducir la angustia y reconectar con el momento presente.
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {GROUNDING_STEPS.map((step, idx) => (
                        <button
                          key={step.num}
                          onClick={() => setGroundingStep(idx)}
                          className={cn(
                            "w-8 h-8 rounded-xl text-xs font-bold flex items-center justify-center transition-all cursor-pointer",
                            groundingStep === idx
                              ? "bg-emerald-500 text-slate-950 shadow-md scale-105"
                              : "bg-slate-800 text-slate-400 hover:text-white"
                          )}
                        >
                          {step.num}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold text-lg flex items-center justify-center shrink-0">
                      {GROUNDING_STEPS[groundingStep].num}
                    </div>
                    <div className="space-y-1">
                      <div className="font-semibold text-white text-xs sm:text-sm">
                        {GROUNDING_STEPS[groundingStep].label}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {GROUNDING_STEPS[groundingStep].desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: PAUSA ACTIVA & RESPIRACIÓN */}
            {activeTab === 'PAUSA_ACTIVA' && (
              <div className="space-y-6">
                <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6">
                  {/* Mode switcher */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                    <div>
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <Coffee className="w-5 h-5 text-emerald-400" />
                        Módulo de Pausa Activa y Cuidado Visual
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Desconecta la mente de estímulos digitales para recuperar tu claridad natural y energía física.
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {[
                        { id: 'RESPIRACION', label: 'Respiración Calma (4-4-4-4)' },
                        { id: '20_20_20', label: 'Regla Visual 20-20-20' },
                        { id: 'ESTIRAMIENTOS', label: 'Estiramientos' }
                      ].map(mode => (
                        <button
                          key={mode.id}
                          onClick={() => setSelectedExercise(mode.id as any)}
                          className={cn(
                            "px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer",
                            selectedExercise === mode.id
                              ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                              : "bg-slate-800/40 border-slate-700/60 text-slate-400 hover:text-white"
                          )}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* RESPIRACIÓN GUIADA */}
                  {selectedExercise === 'RESPIRACION' && (
                    <div className="flex flex-col items-center justify-center py-6 space-y-6">
                      {/* Animated Breathing Circle */}
                      <div className="relative flex items-center justify-center w-64 h-64">
                        {/* Outer pulsing ring */}
                        <motion.div
                          animate={{
                            scale: breathingPhase === 'INHALA' ? [1, 1.25] : breathingPhase === 'SOSTEN' ? 1.25 : breathingPhase === 'EXHALA' ? [1.25, 1] : 1,
                            opacity: [0.3, 0.6, 0.3]
                          }}
                          transition={{
                            duration: 4,
                            ease: 'easeInOut',
                            repeat: isPauseRunning ? Infinity : 0
                          }}
                          className="absolute inset-0 rounded-full bg-emerald-500/10 border border-emerald-500/30"
                        />

                        {/* Middle circle */}
                        <motion.div
                          animate={{
                            scale: breathingPhase === 'INHALA' ? 1.15 : breathingPhase === 'SOSTEN' ? 1.15 : breathingPhase === 'EXHALA' ? 0.95 : 1
                          }}
                          transition={{ duration: 4, ease: 'easeInOut' }}
                          className="w-48 h-48 rounded-full bg-slate-900 border border-emerald-500/40 flex flex-col items-center justify-center text-center p-4 shadow-xl shadow-emerald-950/40"
                        >
                          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">
                            {isPauseRunning ? breathingPhase : 'LISTO'}
                          </span>
                          <span className="text-3xl font-bold text-white mt-1">
                            {isPauseRunning ? breathingCount : '4s'}
                          </span>
                          <span className="text-[11px] text-slate-400 mt-1">
                            {isPauseRunning
                              ? breathingPhase === 'INHALA'
                                ? 'Inhala suavemente'
                                : breathingPhase === 'SOSTEN'
                                ? 'Mantén la calma'
                                : breathingPhase === 'EXHALA'
                                ? 'Suelta el aire despacio'
                                : 'Descansa y relaja'
                              : 'Presiona Iniciar'}
                          </span>
                        </motion.div>
                      </div>

                      {/* Timer & Controls */}
                      <div className="flex flex-col items-center space-y-3">
                        <div className="text-xs text-slate-400">
                          Tiempo de pausa restante:{' '}
                          <span className="font-mono text-emerald-400 font-bold">
                            {Math.floor(pauseSecondsLeft / 60)}:
                            {(pauseSecondsLeft % 60).toString().padStart(2, '0')}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          {!isPauseRunning ? (
                            <>
                              <button
                                onClick={() => startPause(180)}
                                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 cursor-pointer"
                              >
                                3 Minutos
                              </button>
                              <button
                                onClick={() => startPause(300)}
                                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5"
                              >
                                <Coffee className="w-4 h-4" />
                                Iniciar Pausa (5 Min)
                              </button>
                              <button
                                onClick={() => startPause(600)}
                                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 cursor-pointer"
                              >
                                10 Minutos
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={stopPause}
                              className="px-6 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-xs font-bold border border-rose-500/40 cursor-pointer flex items-center gap-2"
                            >
                              Finalizar Pausa
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* REGLA 20-20-20 */}
                  {selectedExercise === '20_20_20' && (
                    <div className="space-y-4 py-4">
                      <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-3">
                        <div className="flex items-center gap-3">
                          <Eye className="w-6 h-6 text-emerald-400" />
                          <div>
                            <div className="font-bold text-white text-sm">¿Cómo funciona la regla 20-20-20?</div>
                            <div className="text-xs text-slate-400">
                              Recomendada por optometristas para evitar fatiga ocular provocada por el brillo de pantallas.
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                            <span className="text-emerald-400 font-bold text-xs">Paso 1: Cada 20 Minutos</span>
                            <p className="text-xs text-slate-300">Haz una breve interrupción de lo que estás leyendo en pantalla.</p>
                          </div>
                          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                            <span className="text-emerald-400 font-bold text-xs">Paso 2: Mira a 20 Pies (6 metros)</span>
                            <p className="text-xs text-slate-300">Fija la mirada en un punto lejano: un árbol, una pared o el horizonte.</p>
                          </div>
                          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                            <span className="text-emerald-400 font-bold text-xs">Paso 3: Durante 20 Segundos</span>
                            <p className="text-xs text-slate-300">Permite que tus pupilas se relajen y parpadea con suavidad.</p>
                          </div>
                        </div>

                        <div className="flex justify-center pt-3">
                          <button
                            onClick={() => startPause(20)}
                            className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer flex items-center gap-2"
                          >
                            <Eye className="w-4 h-4" />
                            Iniciar Ejercicio de 20 Segundos
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ESTIRAMIENTOS GUIADOS */}
                  {selectedExercise === 'ESTIRAMIENTOS' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-2">
                      {[
                        { title: 'Cuello & Trapecio', desc: 'Inclina la cabeza lentamente hacia la derecha durante 10 segundos, luego hacia la izquierda sin forzar.' },
                        { title: 'Hombros & Pecho', desc: 'Realiza giros suaves con los hombros hacia atrás 5 veces, abriendo el pecho para liberar tensión.' },
                        { title: 'Muñecas & Dedos', desc: 'Extiende los brazos al frente y flexiona las muñecas con suavidad, liberando la carga del teclado.' }
                      ].map((item, idx) => (
                        <div key={idx} className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-2">
                          <div className="font-bold text-white text-xs flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            {item.title}
                          </div>
                          <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: CHECKLIST DE CONTRASEÑAS CONVENCIONALES */}
            {activeTab === 'CONTRASENAS' && (
              <div className="space-y-6">
                <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                    <div>
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <Lock className="w-5 h-5 text-emerald-400" />
                        Lista de Verificación Serena de Cuentas y Contraseñas
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Mantén tus cuentas organizadas mediante buenas prácticas estándar, sin paranoia ni metodologías abrumadoras.
                      </p>
                    </div>

                    <button
                      onClick={generatePassphrase}
                      className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all"
                    >
                      <Sparkles className="w-4 h-4" />
                      Generar Frase Segura y Memorable
                    </button>
                  </div>

                  {/* Passphrase Generator Box */}
                  {generatedPassphrase && (
                    <div className="p-4 rounded-2xl bg-slate-800/80 border border-emerald-500/30 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-emerald-300 flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4" /> Frase de Contraseña Generada (Estándar NIST):
                        </span>
                        <span className="text-[11px] text-slate-400">Fácil de recordar para humanos, difícil para máquinas</span>
                      </div>
                      <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800">
                        <span className="font-mono text-sm text-emerald-300 font-semibold select-all">
                          {generatedPassphrase}
                        </span>
                        <button
                          onClick={() => copyToClipboard(generatedPassphrase)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer hover:bg-emerald-400"
                        >
                          {copiedPassphrase ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedPassphrase ? "Copiada" : "Copiar"}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Accounts Checklist */}
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      Cuentas Críticas para Revisión Periódica:
                    </span>

                    <div className="space-y-2.5">
                      {accounts.map(acc => (
                        <div
                          key={acc.id}
                          className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/60 hover:border-slate-600 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-white text-xs sm:text-sm">{acc.name}</span>
                              <span
                                className={cn(
                                  "px-2 py-0.5 rounded text-[10px] font-bold border",
                                  acc.status === 'ACTUALIZADO'
                                    ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                                    : "bg-amber-500/15 border-amber-500/30 text-amber-300"
                                )}
                              >
                                {acc.status}
                              </span>
                              {acc.has2FA && (
                                <span className="px-2 py-0.5 rounded bg-blue-500/15 border border-blue-500/30 text-blue-300 text-[10px] font-semibold">
                                  2FA ({acc.twoFactorMethod === 'TOTP_APP' ? 'App Authenticator' : 'Llave WebAuthn'})
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-400">{acc.note}</p>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-[11px] text-slate-400">Actualizado: {acc.lastUpdated}</span>
                            <button
                              onClick={() => toggleAccountStatus(acc.id)}
                              className={cn(
                                "px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all cursor-pointer",
                                acc.status === 'ACTUALIZADO'
                                  ? "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
                                  : "bg-emerald-500 text-slate-950 font-bold border-transparent hover:bg-emerald-400"
                              )}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>{acc.status === 'ACTUALIZADO' ? "Marcar Pendiente" : "Marcar Revisado"}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Peaceful Recommendations */}
                  <div className="p-4 rounded-2xl bg-slate-800/30 border border-slate-700/50 space-y-2 text-xs text-slate-300">
                    <div className="font-bold text-white flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-emerald-400" />
                      Consejos para la tranquilidad digital:
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-slate-400 text-[11px]">
                      <li>Utiliza un gestor de contraseñas convencional (como Bitwarden o el llavero de tu sistema) para no tener que memorizar decenas de claves.</li>
                      <li>No es necesario cambiar contraseñas todos los días; basta con revisarlas periódicamente o si recibes un aviso verificado de tu proveedor.</li>
                      <li>Desconfía de mensajes urgentes o alarmistas que te exijan ingresar claves de inmediato. Tómate siempre un respiro antes de actuar.</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: DIRECTORIO DE APOYO & RED DE CONFIANZA */}
            {activeTab === 'DIRECTORIO_APOYO' && (
              <div className="space-y-6">
                {/* Personal Network of Trust */}
                <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                    <div>
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <UserCheck className="w-5 h-5 text-emerald-400" />
                        Mi Red de Confianza Cercana
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Personas de tu entorno a quienes puedes recurrir para conversar, despejarte o pedir acompañamiento.
                      </p>
                    </div>

                    <button
                      onClick={() => setShowAddContact(!showAddContact)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{showAddContact ? "Cancelar" : "Agregar Contacto"}</span>
                    </button>
                  </div>

                  {/* Add Contact Form */}
                  {showAddContact && (
                    <form onSubmit={handleAddContact} className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          placeholder="Nombre (ej. Hermana, Amigo)"
                          value={newContactName}
                          onChange={e => setNewContactName(e.target.value)}
                          className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-400"
                        />
                        <input
                          type="text"
                          placeholder="Relación (ej. Familia, Terapeuta)"
                          value={newContactRelation}
                          onChange={e => setNewContactRelation(e.target.value)}
                          className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-400"
                        />
                        <input
                          type="text"
                          placeholder="Teléfono / WhatsApp"
                          value={newContactPhone}
                          onChange={e => setNewContactPhone(e.target.value)}
                          className="p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-400"
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setShowAddContact(false)}
                          className="px-3 py-1.5 rounded-xl bg-slate-700 text-xs text-slate-300 cursor-pointer"
                        >
                          Cancelar
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer"
                        >
                          Guardar en mi Red
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Contacts Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {trustedContacts.map(contact => (
                      <div
                        key={contact.id}
                        className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/60 flex flex-col justify-between space-y-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-white text-xs">{contact.name}</span>
                            <button
                              onClick={() => removeContact(contact.id)}
                              className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer"
                              title="Eliminar contacto"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="text-[11px] text-emerald-400">{contact.relationship}</div>
                          <div className="text-xs text-slate-300 font-mono">{contact.phone}</div>
                          <p className="text-[11px] text-slate-400 pt-1">{contact.notes}</p>
                        </div>

                        <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                          <a
                            href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                            className="flex-1 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-center text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                            <span>Llamar</span>
                          </a>
                          <a
                            href={`https://wa.me/${contact.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent("Hola, me gustaría conversar un momento contigo cuando tengas un espacio.")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-slate-700 cursor-pointer"
                            title="Escribir por WhatsApp"
                          >
                            <MessageCircle className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Official Mental Health Hotlines */}
                <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-5">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <PhoneCall className="w-5 h-5 text-rose-400" />
                      Líneas Oficiales de Apoyo y Salud Mental 24/7 (Gratuitas)
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Si experimentas angustia, cansancio extremo o confusión, hablar con un profesional capacitado brinda alivio y perspectiva inmediata.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {OFFICIAL_HELPLINES.map((group, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/60 space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-700/60 pb-2">
                          <span className="font-bold text-white text-xs">{group.country}</span>
                          <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold border", group.color)}>
                            {group.badge}
                          </span>
                        </div>

                        <div className="space-y-2">
                          {group.lines.map((line, lidx) => (
                            <div
                              key={lidx}
                              className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:border-slate-700 transition-all"
                            >
                              <div className="space-y-0.5">
                                <div className="font-semibold text-white text-xs">{line.name}</div>
                                <div className="text-[11px] text-slate-400">{line.desc}</div>
                              </div>
                              <a
                                href={`tel:${line.phone.replace(/[^0-9]/g, '')}`}
                                className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold text-xs border border-emerald-500/40 shrink-0 text-center flex items-center justify-center gap-1.5 cursor-pointer"
                              >
                                <PhoneCall className="w-3.5 h-3.5" />
                                <span>{line.phone}</span>
                              </a>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: ARQUITECTURA CONVENCIONAL DE TRES CAPAS */}
            {activeTab === 'ARQUITECTURA' && (
              <div className="space-y-6">
                <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6">
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Layers className="w-5 h-5 text-emerald-400" />
                      Estructura Convencional de Tres Capas
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Diseñada para evitar complejidades innecesarias y brindar certidumbre operativa bajo estándares abiertos y verificables.
                    </p>
                  </div>

                  {/* 3 Tier Diagram */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Capa 1: Presentación */}
                    <div className="p-5 rounded-2xl bg-slate-800/40 border border-slate-700 space-y-3">
                      <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-bold text-sm">
                        1
                      </div>
                      <div className="font-bold text-white text-sm">Capa de Presentación</div>
                      <div className="text-[11px] text-emerald-400 font-mono">Next.js + Tailwind CSS</div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Proporciona un entorno visual neutro, relajante y sin sobreestimulación. Diseñado para usarse con mínima fatiga visual y tipografía de alto contraste.
                      </p>
                    </div>

                    {/* Capa 2: Lógica */}
                    <div className="p-5 rounded-2xl bg-slate-800/40 border border-slate-700 space-y-3">
                      <div className="w-10 h-10 rounded-2xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center font-bold text-sm">
                        2
                      </div>
                      <div className="font-bold text-white text-sm">Capa Lógica de Negocio</div>
                      <div className="text-[11px] text-blue-400 font-mono">Node.js + Fastify / Express</div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Procesa únicamente peticiones autenticadas de manera transparente, auditable y predecible. Libre de intermediarios opacos o telemetría invasiva.
                      </p>
                    </div>

                    {/* Capa 3: Persistencia */}
                    <div className="p-5 rounded-2xl bg-slate-800/40 border border-slate-700 space-y-3">
                      <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center font-bold text-sm">
                        3
                      </div>
                      <div className="font-bold text-white text-sm">Capa de Persistencia</div>
                      <div className="text-[11px] text-amber-400 font-mono">PostgreSQL Estructurada</div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Mantiene la información estrictamente necesaria bajo esquemas relacionales claros y verificables. Cero retención innecesaria ni huellas residuales.
                      </p>
                    </div>
                  </div>

                  {/* Deployment & Auth details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                      <div className="text-xs font-semibold text-slate-400 flex items-center gap-2">
                        <Server className="w-4 h-4 text-emerald-400" />
                        Despliegue y Contenedores
                      </div>
                      <div className="text-xs text-slate-200 font-medium">Contenedores Docker en Servicios Gestionados Comunes</div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Imágenes estándar reproducibles, sin configuraciones exóticas, fáciles de inspeccionar y mantener a largo plazo.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                      <div className="text-xs font-semibold text-slate-400 flex items-center gap-2">
                        <Shield className="w-4 h-4 text-emerald-400" />
                        Autenticación Estándar
                      </div>
                      <div className="text-xs text-slate-200 font-medium">Dos Factores (TOTP / WebAuthn FIDO2)</div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Mecanismos estándar abiertos reconocidos por la IETF y el consorcio W3C para una protección robusta y comprensible.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 6: ROADMAP DE BIENESTAR (5 PASOS) */}
            {activeTab === 'ROADMAP' && (
              <div className="space-y-6">
                <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-5">
                  <div className="border-b border-slate-800 pb-3">
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <Compass className="w-5 h-5 text-emerald-400" />
                      Roadmap para el Restablecimiento del Bienestar (5 Pasos Guiados)
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Una guía serena y práctica para priorizar tu salud mental y física por encima de la tecnología.
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    {[
                      {
                        num: 1,
                        title: 'Hacer una pausa consciente para atender el cansancio y la preocupación emocional',
                        tag: 'Paso 1 · Autocuidado',
                        desc: 'Reconoce si tu cuerpo o mente se sienten fatigados. Cierra las pestañas innecesarias, respira con calma y permite que tu sistema nervioso se regule sin juzgarte.'
                      },
                      {
                        num: 2,
                        title: 'Hablar con un profesional de la salud o un familiar cercano para recibir acompañamiento ante el malestar',
                        tag: 'Paso 2 · Red de Apoyo',
                        desc: 'No cargues las preocupaciones en soledad. Contactar a un ser querido o a las líneas de ayuda médica oficiales ofrece alivio inmediato y claridad.'
                      },
                      {
                        num: 3,
                        title: 'Revisar con calma las cuentas habituales utilizando métodos estándar como el cambio periódico de claves',
                        tag: 'Paso 3 · Orden Digital',
                        desc: 'Aborda tus cuentas críticas con tranquilidad paso a paso. Emplea un gestor de contraseñas convencional y la autenticación de dos factores sin complicar el proceso.'
                      },
                      {
                        num: 4,
                        title: 'Desplegar el entorno local de forma guiada priorizando la simplicidad y el orden',
                        tag: 'Paso 4 · Simplicidad',
                        desc: 'Prefiere arquitecturas predecibles de tres capas (Next.js + Fastify + PostgreSQL en Docker) que no generen incertidumbre ni dependencias confusas.'
                      },
                      {
                        num: 5,
                        title: 'Retomar actividades cotidianas seguras fuera del ámbito digital para restablecer el bienestar',
                        tag: 'Paso 5 · Vida Presente',
                        desc: 'Sal a caminar a la luz natural, toma un vaso de agua fresca, comparte una comida con personas queridas o descansa profundamente. La vida real siempre es el refugio principal.'
                      }
                    ].map(step => (
                      <div
                        key={step.num}
                        className="p-4 sm:p-5 rounded-2xl bg-slate-800/40 border border-slate-700/60 space-y-2 hover:border-emerald-500/40 transition-all"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <span className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-300 font-bold text-xs flex items-center justify-center border border-emerald-500/30">
                              {step.num}
                            </span>
                            <span className="font-bold text-white text-xs sm:text-sm">{step.title}</span>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-emerald-400 text-[10px] font-semibold border border-slate-700 self-start sm:self-auto">
                            {step.tag}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed pl-10">{step.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  );
};
