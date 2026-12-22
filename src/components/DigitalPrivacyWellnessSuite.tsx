import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, Lock, KeyRound, Smartphone, Heart, Coffee, 
  Copy, Check, ExternalLink, HelpCircle, PhoneCall, 
  AlertCircle, Sparkles, CheckCircle2, Clock, 
  FileText, Download, UserCheck, RefreshCw, Send,
  Moon, Sun, Wind, Eye, ShieldAlert, ArrowRight
} from 'lucide-react';

interface SocialPlatformGuide {
  id: string;
  platform: string;
  logoColor: string;
  category: string;
  directUrl: string;
  steps: { title: string; detail: string }[];
  keySettings: string[];
}

const SOCIAL_GUIDES: SocialPlatformGuide[] = [
  {
    id: 'google',
    platform: 'Cuenta de Google & YouTube',
    logoColor: 'from-blue-600 to-emerald-600',
    category: 'Cuentas Principales',
    directUrl: 'https://myaccount.google.com/data-and-privacy',
    keySettings: ['Eliminación automática de actividad cada 3 meses', 'Desactivar Historial de ubicaciones', 'Pausar personalización de anuncios'],
    steps: [
      { title: '1. Verificación de Privacidad', detail: 'Entra en myaccount.google.com y haz clic en "Verificación de Privacidad". Google te guiará paso a paso.' },
      { title: '2. Controles de Actividad', detail: 'Desactiva "Actividad web y de aplicaciones" o programa el borrado automático cada 3 meses.' },
      { title: '3. Ubicación y Dispositivos', detail: 'Revisa qué teléfonos, navegadores y computadoras tienen acceso activo a tu cuenta y desconecta los no reconocidos.' }
    ]
  },
  {
    id: 'meta',
    platform: 'Meta (Instagram y Facebook)',
    logoColor: 'from-blue-500 to-purple-600',
    category: 'Redes Sociales',
    directUrl: 'https://accountscenter.instagram.com',
    keySettings: ['Cuenta privada activada', 'Desactivar actividad fuera de Meta', 'Limitar quién puede etiquetarte'],
    steps: [
      { title: '1. Centro de Cuentas Meta', detail: 'Ve a Configuración > Centro de Cuentas > Información personal y revisa tu visibilidad pública.' },
      { title: '2. Privacidad de la Cuenta', detail: 'Configura tu cuenta como "Privada" para que solo las personas que apruebes puedan ver tus publicaciones e historias.' },
      { title: '3. Permisos de Aplicaciones', detail: 'Elimina aplicaciones y sitios web antiguos que tengan permisos vinculados a tu perfil.' }
    ]
  },
  {
    id: 'x_twitter',
    platform: 'X (antes Twitter)',
    logoColor: 'from-zinc-700 to-zinc-900',
    category: 'Microblogging',
    directUrl: 'https://twitter.com/settings/privacy_and_safety',
    keySettings: ['Proteger tus posts (candado)', 'Desactivar geolocalización en tweets', 'Filtrar mensajes directos no solicitados'],
    steps: [
      { title: '1. Audiencia y Etiquetas', detail: 'Activa "Proteger tus publicaciones" para que solo tus seguidores confirmados lean tu contenido.' },
      { title: '2. Mensajes Directos', detail: 'Desmarca la opción "Permitir solicitudes de mensajes de todos" para evitar spam y acoso.' },
      { title: '3. Datos Compartidos y Anuncios', detail: 'Desactiva compartir datos con socios comerciales y personalización basada en identidad.' }
    ]
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    logoColor: 'from-pink-500 to-cyan-500',
    category: 'Contenido y Video',
    directUrl: 'https://www.tiktok.com/setting',
    keySettings: ['Cuenta privada', 'Desactivar sugerir tu cuenta a otros', 'Dúos y descargas bloqueados'],
    steps: [
      { title: '1. Visibilidad de Perfil', detail: 'En Ajustes y Privacidad > Privacidad, activa "Cuenta privada".' },
      { title: '2. Sugerencias y Contactos', detail: 'Desactiva "Sugerir tu cuenta a otras personas" y no sincronices tu lista de contactos ni amigos de Facebook.' },
      { title: '3. Comentarios y Mensajes', detail: 'Establece quién puede enviarte mensajes directos solo en "Amigos mutuos" o "Nadie".' }
    ]
  },
  {
    id: 'whatsapp',
    platform: 'WhatsApp',
    logoColor: 'from-emerald-500 to-teal-700',
    category: 'Mensajería Privada',
    directUrl: 'https://web.whatsapp.com',
    keySettings: ['Verificación en dos pasos con PIN', 'Hora de últ. vez solo a mis contactos', 'Copia de seguridad cifrada de extremo a extremo'],
    steps: [
      { title: '1. PIN de 2 Factores', detail: 'En Ajustes > Cuenta > Verificación en dos pasos, define un PIN de 6 dígitos que nadie más conozca.' },
      { title: '2. Visibilidad y Estado', detail: 'Configura Última vez, Foto de perfil e Info para que solo la vean "Mis contactos".' },
      { title: '3. Copias Cifradas', detail: 'Activa el cifrado de extremo a extremo para las copias en Google Drive o iCloud.' }
    ]
  }
];

interface DeletionTemplate {
  id: string;
  title: string;
  lawStandard: string;
  description: string;
  body: string;
}

const DELETION_TEMPLATES: DeletionTemplate[] = [
  {
    id: 'gdpr_es',
    title: 'Solicitud Formal de Supresión de Datos (RGPD - Art. 17 Derecho al Olvido)',
    lawStandard: 'Reglamento General de Protección de Datos (RGPD UE 2016/679)',
    description: 'Válido para usuarios en la Unión Europea o empresas que procesen datos de residentes europeos.',
    body: `A la atención del Delegado de Protección de Datos (DPO) / Servicio de Privacidad:

Por medio de la presente, y en ejercicio de los derechos que me confiere el Artículo 17 del Reglamento (UE) 2016/679 (RGPD), solicito formalmente la SUPRESIÓN Y BORRADO DEFINITIVO de todos mis datos de carácter personal vinculados a mi cuenta y servicios contratados.

Datos del titular solicitante:
- Nombre y Apellidos: [Tu Nombre Completo]
- Correo electrónico registrado: [tu_correo@ejemplo.com]
- Nombre de usuario / Identificador de cuenta: [Tu Usuario o ID]

Detalle de la solicitud:
1. Proceder a la baja y supresión de todos los registros, historiales de navegación, datos biométricos, direcciones IP y copias de seguridad de acuerdo a los plazos legales.
2. Cesar de inmediato cualquier cesión o tratamiento con fines de mercadotecnia, publicidad personalizada o perfilado algorítmico.
3. Remitirme confirmación fehaciente por escrito en el plazo máximo legal de un (1) mes estipulado por el RGPD indicando que la eliminación ha sido completada.

Atentamente,
[Tu Nombre Completo]
Fecha: [Fecha Actual]`
  },
  {
    id: 'ccpa_latam',
    title: 'Solicitud Estándar de Eliminación de Cuenta y Cese de Venta de Datos',
    lawStandard: 'Estándar Internacional / CCPA / Regulaciones Locales de Datos Personales',
    description: 'Plantilla universal para plataformas globales o proveedores de software y servicios en línea.',
    body: `Estimado equipo de Soporte y Privacidad:

Les escribo para solicitar el cierre formal e irrevocable de mi cuenta y la eliminación completa de toda la información personal almacenada en sus servidores.

Información de la cuenta:
- Nombre: [Tu Nombre Completo]
- Correo electrónico asociado: [tu_correo@ejemplo.com]
- Nombre de usuario: [Tu Usuario]

Solicito:
- La eliminación definitiva de mi cuenta y de toda actividad asociada a mi persona.
- La confirmación de que mis datos no serán compartidos, vendidos ni transferidos a terceros.
- Un acuse de recibo y la confirmación cuando este proceso haya concluido satisfactoriamente.

Agradezco de antemano su pronta atención a esta solicitud.

Cordialmente,
[Tu Nombre Completo]
Fecha: [Fecha Actual]`
  }
];

export const DigitalPrivacyWellnessSuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'guides' | 'templates' | 'security2fa' | 'pause' | 'support'>('guides');
  const [selectedGuide, setSelectedGuide] = useState<string>('google');
  const [copiedTemplateId, setCopiedTemplateId] = useState<string | null>(null);
  const [customName, setCustomName] = useState('');
  const [customEmail, setCustomEmail] = useState('');
  const [customUsername, setCustomUsername] = useState('');

  // Checklist of practical 2FA / Password security
  const [checklist, setChecklist] = useState<{ [key: string]: boolean }>({
    chk_pass_manager: false,
    chk_unique_pass: false,
    chk_2fa_authenticator: false,
    chk_backup_codes: false,
    chk_recovery_email: false,
  });

  // Digital Detox & Pause tool
  const [detoxTimerActive, setDetoxTimerActive] = useState<boolean>(false);
  const [detoxSecondsLeft, setDetoxSecondsLeft] = useState<number>(300); // 5 min default
  const [detoxSelectedDuration, setDetoxSelectedDuration] = useState<number>(300);
  const [breathingPhase, setBreathingPhase] = useState<'Inhala' | 'Sostén' | 'Exhala' | 'Descansa'>('Inhala');

  // Breathing cycle timer
  useEffect(() => {
    if (!detoxTimerActive) return;
    const interval = setInterval(() => {
      setDetoxSecondsLeft(prev => {
        if (prev <= 1) {
          setDetoxTimerActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [detoxTimerActive]);

  // Gentle 4-4-4-4 box breathing guide while detox timer is active
  useEffect(() => {
    if (!detoxTimerActive) return;
    const phases: ('Inhala' | 'Sostén' | 'Exhala' | 'Descansa')[] = ['Inhala', 'Sostén', 'Exhala', 'Descansa'];
    let idx = 0;
    const breathInterval = setInterval(() => {
      idx = (idx + 1) % phases.length;
      setBreathingPhase(phases[idx]);
    }, 4000);

    return () => clearInterval(breathInterval);
  }, [detoxTimerActive]);

  const handleCopyTemplate = (template: DeletionTemplate) => {
    const today = new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
    let text = template.body
      .replace(/\[Tu Nombre Completo\]/g, customName.trim() || '[Tu Nombre Completo]')
      .replace(/\[tu_correo@ejemplo\.com\]/g, customEmail.trim() || '[tu_correo@ejemplo.com]')
      .replace(/\[Tu Usuario o ID\]/g, customUsername.trim() || '[Tu Usuario o ID]')
      .replace(/\[Tu Usuario\]/g, customUsername.trim() || '[Tu Usuario]')
      .replace(/\[Fecha Actual\]/g, today);

    navigator.clipboard.writeText(text);
    setCopiedTemplateId(template.id);
    setTimeout(() => setCopiedTemplateId(null), 3000);
  };

  const toggleChecklist = (id: string) => {
    setChecklist(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(checklist).filter(Boolean).length;
  const totalCount = Object.keys(checklist).length;

  const currentGuide = SOCIAL_GUIDES.find(g => g.id === selectedGuide) || SOCIAL_GUIDES[0];

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div id="herramienta-privacidad-bienestar-root" className="w-full rounded-2xl bg-slate-900 border border-slate-700/80 p-5 md:p-8 shadow-xl text-slate-100 font-sans">
      
      {/* Header with clear, conventional, reassuring purpose */}
      <div className="pb-6 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" />
              Privacidad Convencional & Salud Digital
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs bg-slate-800 text-slate-300 border border-slate-700">
              Guías Manuales Oficiales
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs bg-cyan-950/60 text-cyan-300 border border-cyan-500/30 flex items-center gap-1">
              <Heart className="w-3 h-3 text-rose-400" />
              Bienestar & Desconexión
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Herramienta de Gestión de Privacidad Digital y Bienestar
          </h2>
          <p className="text-sm text-slate-300 mt-1 max-w-3xl leading-relaxed">
            Plataforma accesible y convencional para administrar la privacidad real de tus cuentas en redes sociales, organizar tus accesos de forma segura y encontrar espacios de descanso ante la sobrecarga cotidiana.
          </p>
        </div>

        {/* Calm Quick Status Badge */}
        <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700 shrink-0 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400">Paso a Paso Práctico</div>
            <div className="text-sm font-semibold text-white">100% Configuración Manual</div>
          </div>
        </div>
      </div>

      {/* Main Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 mt-6 border-b border-slate-800 pb-3">
        {[
          { id: 'guides', label: '1. Guía Redes Sociales', icon: Smartphone },
          { id: 'templates', label: '2. Plantillas de Borrado', icon: FileText },
          { id: 'security2fa', label: '3. Seguridad y 2FA', icon: Lock },
          { id: 'pause', label: '4. Pausa y Desconexión', icon: Coffee },
          { id: 'support', label: '5. Líneas de Apoyo y Salud', icon: PhoneCall },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs md:text-sm font-medium flex items-center gap-2 transition-all cursor-pointer ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-md font-semibold'
                  : 'bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-750'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB CONTENTS */}
      <div className="mt-6">

        {/* TAB 1: GUÍA DE CONFIGURACIÓN MANUAL EN REDES SOCIALES */}
        {activeTab === 'guides' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/80">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-emerald-400" />
                Guía Paso a Paso para Ajustar tu Privacidad en Plataformas Principales
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Todas las instrucciones se realizan directamente en los paneles oficiales de cada servicio. No necesitas instalar programas adicionales ni otorgar permisos a terceros.
              </p>
            </div>

            {/* Platform Selector Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
              {SOCIAL_GUIDES.map(guide => {
                const isSelected = selectedGuide === guide.id;
                return (
                  <button
                    key={guide.id}
                    onClick={() => setSelectedGuide(guide.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-800 border-emerald-500 shadow-md ring-1 ring-emerald-500/50'
                        : 'bg-slate-850 hover:bg-slate-800/80 border-slate-700/70 text-slate-400'
                    }`}
                  >
                    <div className="text-xs font-semibold text-white truncate">{guide.platform}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{guide.category}</div>
                  </button>
                );
              })}
            </div>

            {/* Selected Guide Details */}
            <div className="p-6 rounded-2xl bg-slate-850 border border-slate-700/90 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-750">
                <div>
                  <span className="text-xs font-medium text-emerald-400 uppercase tracking-wider">
                    Plataforma Seleccionada
                  </span>
                  <h4 className="text-xl font-bold text-white mt-0.5">{currentGuide.platform}</h4>
                </div>
                <a
                  href={currentGuide.directUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0 shadow"
                >
                  Abrir Panel Oficial de Privacidad
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Key recommended settings pills */}
              <div>
                <h5 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2.5">
                  Ajustes Esenciales Recomendados:
                </h5>
                <div className="flex flex-wrap gap-2">
                  {currentGuide.keySettings.map((setting, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-200 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      {setting}
                    </span>
                  ))}
                </div>
              </div>

              {/* Step-by-step instructions */}
              <div className="space-y-3 pt-2">
                <h5 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Pasos a Seguir en Tu Aplicación o Navegador:
                </h5>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {currentGuide.steps.map((step, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 space-y-2">
                      <div className="text-sm font-bold text-white">{step.title}</div>
                      <p className="text-xs text-slate-300 leading-relaxed">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PLANTILLAS FORMALES DE BORRADO DE DATOS */}
        {activeTab === 'templates' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/80">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-400" />
                Plantillas Formales para Solicitar el Borrado de Datos
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Puedes personalizar estas cartas modelo y enviarlas por correo electrónico al Delegado de Protección de Datos o soporte de cualquier empresa de servicios digitales.
              </p>
            </div>

            {/* Quick Personalization Inputs */}
            <div className="p-4 rounded-xl bg-slate-850 border border-slate-700 space-y-3">
              <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Completa tus datos para autocompletar las plantillas (opcional):
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Tu Nombre Completo</label>
                  <input
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder="Ej. Carlos Mendoza"
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Tu Correo Electrónico Registrado</label>
                  <input
                    type="email"
                    value={customEmail}
                    onChange={(e) => setCustomEmail(e.target.value)}
                    placeholder="carlos@correo.com"
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Nombre de Usuario o ID de Cuenta</label>
                  <input
                    type="text"
                    value={customUsername}
                    onChange={(e) => setCustomUsername(e.target.value)}
                    placeholder="@carlos_m"
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>

            {/* Templates Cards */}
            <div className="space-y-4">
              {DELETION_TEMPLATES.map(tmpl => {
                const isCopied = copiedTemplateId === tmpl.id;
                return (
                  <div key={tmpl.id} className="p-5 rounded-xl bg-slate-850 border border-slate-700 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-white">{tmpl.title}</h4>
                        <div className="text-xs text-emerald-400 mt-0.5">{tmpl.lawStandard}</div>
                      </div>
                      <button
                        onClick={() => handleCopyTemplate(tmpl)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                          isCopied
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-750 hover:bg-slate-700 text-slate-200 border border-slate-600'
                        }`}
                      >
                        {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        {isCopied ? '¡Copiado al Portapapeles!' : 'Copiar Plantilla'}
                      </button>
                    </div>

                    <p className="text-xs text-slate-300">{tmpl.description}</p>

                    <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 whitespace-pre-wrap max-h-60 overflow-y-auto leading-relaxed">
                      {tmpl.body
                        .replace(/\[Tu Nombre Completo\]/g, customName.trim() || '[Tu Nombre Completo]')
                        .replace(/\[tu_correo@ejemplo\.com\]/g, customEmail.trim() || '[tu_correo@ejemplo.com]')
                        .replace(/\[Tu Usuario o ID\]/g, customUsername.trim() || '[Tu Usuario o ID]')
                        .replace(/\[Tu Usuario\]/g, customUsername.trim() || '[Tu Usuario]')
                        .replace(/\[Fecha Actual\]/g, new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' }))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: REGISTRO Y VERIFICACIÓN ESTÁNDAR DE CREDENCIALES & 2FA */}
        {activeTab === 'security2fa' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/80">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-emerald-400" />
                Seguridad de Cuentas: Doble Factor (2FA) y Contraseñas Fuertes
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Lista de verificación práctica para asegurar que nadie pueda entrar en tus cuentas sin tu consentimiento, utilizando métodos convencionales y probados.
              </p>
            </div>

            {/* Progress Bar */}
            <div className="p-4 rounded-xl bg-slate-850 border border-slate-700 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white">Tu Nivel de Protección de Cuentas:</span>
                <span className="font-mono text-emerald-400 font-bold">{completedCount} de {totalCount} medidas activadas ({Math.round((completedCount / totalCount) * 100)}%)</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <div 
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${(completedCount / totalCount) * 100}%` }}
                />
              </div>
            </div>

            {/* Interactive Checklist */}
            <div className="space-y-3">
              {[
                { id: 'chk_pass_manager', title: '1. Usar un Gestor de Contraseñas Confiable', desc: 'Herramientas seguras y gratuitas como Bitwarden, 1Password o el propio llavero de tu sistema operativo evitan tener que memorizar o reutilizar contraseñas.' },
                { id: 'chk_unique_pass', title: '2. Contraseñas Únicas por Cada Servicio', desc: 'Nunca utilices la misma contraseña para tu correo electrónico principal y tus redes sociales. Si una se filtra, tus demás cuentas permanecerán a salvo.' },
                { id: 'chk_2fa_authenticator', title: '3. Activar Autenticación en Dos Pasos (2FA con App)', desc: 'Prefiere aplicaciones como Google Authenticator, Microsoft Authenticator o Aegis en lugar de códigos SMS, que son más vulnerables a duplicados de SIM.' },
                { id: 'chk_backup_codes', title: '4. Guardar los Códigos de Recuperación en un Lugar Seguro', desc: 'Al activar 2FA, cada plataforma te entrega entre 8 y 10 códigos de respaldo numéricos. Anótalos en una libreta física o en un archivo seguro.' },
                { id: 'chk_recovery_email', title: '5. Mantener Actualizado tu Correo y Teléfono de Respaldo', desc: 'Verifica periódicamente que puedas acceder al correo secundario utilizado para restablecer contraseñas.' },
              ].map(item => {
                const isChecked = !!checklist[item.id];
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleChecklist(item.id)}
                    className={`p-4 rounded-xl border flex items-start gap-3 transition-all cursor-pointer ${
                      isChecked
                        ? 'bg-slate-800/90 border-emerald-500/80 shadow-sm'
                        : 'bg-slate-850 hover:bg-slate-800/60 border-slate-700/70'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => {}} // Handled by container
                      className="mt-1 w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                    />
                    <div className="flex-1">
                      <div className={`text-sm font-bold ${isChecked ? 'text-emerald-300 line-through opacity-80' : 'text-white'}`}>
                        {item.title}
                      </div>
                      <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: HERRAMIENTAS DE PAUSA Y DESCONEXIÓN TECNOLÓGICA */}
        {activeTab === 'pause' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/80">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Coffee className="w-5 h-5 text-emerald-400" />
                Espacio de Pausa y Desconexión Digital
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                La sobrecarga de notificaciones, mensajes y pantallas genera fatiga mental real. Tómate unos minutos para alejar la mirada del monitor y respirar con calma.
              </p>
            </div>

            {/* Interactive Pause Timer Card */}
            <div className="p-6 md:p-8 rounded-2xl bg-slate-850 border border-slate-700 text-center space-y-5">
              <div className="max-w-md mx-auto space-y-2">
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  Temporizador de Descanso
                </span>
                <h4 className="text-2xl font-bold text-white">Pausa Consciente</h4>
                <p className="text-xs text-slate-300">
                  Aparta el teléfono, relaja los hombros y respira profundamente siguiendo el ritmo marcado abajo.
                </p>
              </div>

              {/* Big Timer Display */}
              <div className="relative inline-flex items-center justify-center">
                <div className={`w-44 h-44 rounded-full border-4 flex flex-col items-center justify-center transition-all duration-700 ${
                  detoxTimerActive 
                    ? 'border-emerald-400 bg-emerald-950/30 shadow-[0_0_25px_rgba(16,185,129,0.25)]' 
                    : 'border-slate-700 bg-slate-900'
                }`}>
                  <span className="text-4xl font-extrabold font-mono text-white tracking-wider">
                    {formatTime(detoxSecondsLeft)}
                  </span>
                  {detoxTimerActive && (
                    <motion.div 
                      key={breathingPhase}
                      initial={{ opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs font-semibold text-emerald-300 mt-2 uppercase tracking-wide"
                    >
                      {breathingPhase}
                    </motion.div>
                  )}
                  {!detoxTimerActive && (
                    <span className="text-[11px] text-slate-400 mt-1">Listo para iniciar</span>
                  )}
                </div>
              </div>

              {/* Time Selection & Controls */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                {[
                  { label: '3 Minutos', secs: 180 },
                  { label: '5 Minutos', secs: 300 },
                  { label: '10 Minutos', secs: 600 },
                ].map(opt => (
                  <button
                    key={opt.secs}
                    disabled={detoxTimerActive}
                    onClick={() => {
                      setDetoxSelectedDuration(opt.secs);
                      setDetoxSecondsLeft(opt.secs);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      detoxSelectedDuration === opt.secs && !detoxTimerActive
                        ? 'bg-emerald-600 text-white shadow'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-750 disabled:opacity-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-center gap-3">
                {!detoxTimerActive ? (
                  <button
                    onClick={() => setDetoxTimerActive(true)}
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Wind className="w-4 h-4" />
                    Iniciar Pausa Guiada
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setDetoxTimerActive(false);
                      setDetoxSecondsLeft(detoxSelectedDuration);
                    }}
                    className="px-6 py-2.5 rounded-xl bg-slate-750 hover:bg-slate-700 text-slate-200 text-sm font-semibold border border-slate-600 transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Coffee className="w-4 h-4" />
                    Detener Pausa
                  </button>
                )}
              </div>

              {/* Gentle Practical Tips */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-6 text-left border-t border-slate-750">
                <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/80">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5 mb-1">
                    <Eye className="w-3.5 h-3.5 text-cyan-400" />
                    Regla del 20-20-20
                  </div>
                  <p className="text-xs text-slate-300">
                    Cada 20 minutos de pantalla, mira un punto a 20 pies (6 metros) de distancia durante 20 segundos para descansar la vista.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/80">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5 mb-1">
                    <Moon className="w-3.5 h-3.5 text-indigo-400" />
                    Horas Sin Pantalla
                  </div>
                  <p className="text-xs text-slate-300">
                    Evita revisar redes sociales en los primeros 30 minutos al despertar y en la hora previa a acostarte.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/80">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5 mb-1">
                    <Wind className="w-3.5 h-3.5 text-emerald-400" />
                    Paseo o Estiramiento
                  </div>
                  <p className="text-xs text-slate-300">
                    Levántate de la silla, bebe un vaso de agua fresca y estira suavemente cuello, muñecas y espalda.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: LÍNEAS DE ASISTENCIA Y APOYO PROFESIONAL */}
        {activeTab === 'support' && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/80">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <PhoneCall className="w-5 h-5 text-rose-400" />
                Líneas de Asistencia Gratuita y Apoyo Profesional
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Si experimentas agotamiento extremo, angustia constante, estrés o sobrecarga, recuerda que no estás solo/a. Hay profesionales capacitados listos para escucharte de forma gratuita y confidencial.
              </p>
            </div>

            {/* Crisis / Support Contacts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-5 rounded-xl bg-slate-850 border border-slate-700 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white">Colombia - Líneas de Apoyo Psicológico</h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                    Gratuito y 24/7
                  </span>
                </div>
                <div className="space-y-2 text-xs text-slate-300">
                  <div className="p-2.5 rounded-lg bg-slate-800 flex items-center justify-between">
                    <span>Línea Nacional de Emergencias:</span>
                    <strong className="font-mono text-white text-sm">123</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-800 flex items-center justify-between">
                    <span>Línea 106 (Apoyo Psicológico Bogotá/Nacional):</span>
                    <strong className="font-mono text-emerald-400 text-sm">106</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-800 flex items-center justify-between">
                    <span>Línea Púrpura (Mujeres / Acompañamiento):</span>
                    <strong className="font-mono text-purple-300 text-sm">01 8000 112 137</strong>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-slate-850 border border-slate-700 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white">España - Teléfonos de Asistencia</h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                    Gratuito y 24/7
                  </span>
                </div>
                <div className="space-y-2 text-xs text-slate-300">
                  <div className="p-2.5 rounded-lg bg-slate-800 flex items-center justify-between">
                    <span>Línea de Atención a la Conducta Suicida:</span>
                    <strong className="font-mono text-white text-sm">024</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-800 flex items-center justify-between">
                    <span>Teléfono de la Esperanza:</span>
                    <strong className="font-mono text-emerald-400 text-sm">717 003 717</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-800 flex items-center justify-between">
                    <span>Cruz Roja Te Escucha:</span>
                    <strong className="font-mono text-rose-300 text-sm">900 107 917</strong>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-slate-850 border border-slate-700 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white">México - Salud Mental y Apoyo</h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                    Gratuito y 24/7
                  </span>
                </div>
                <div className="space-y-2 text-xs text-slate-300">
                  <div className="p-2.5 rounded-lg bg-slate-800 flex items-center justify-between">
                    <span>Línea de la Vida (CONASAMA):</span>
                    <strong className="font-mono text-white text-sm">800 911 2000</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-800 flex items-center justify-between">
                    <span>Atención Psicológica a Distancia UNAM:</span>
                    <strong className="font-mono text-emerald-400 text-sm">55 5025 0855</strong>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-slate-850 border border-slate-700 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white">Estados Unidos e Internacional</h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                    En Español
                  </span>
                </div>
                <div className="space-y-2 text-xs text-slate-300">
                  <div className="p-2.5 rounded-lg bg-slate-800 flex items-center justify-between">
                    <span>Suicide & Crisis Lifeline (EE.UU.):</span>
                    <strong className="font-mono text-white text-sm">988 (Opción 2)</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-800 flex items-center justify-between">
                    <span>Crisis Text Line:</span>
                    <strong className="font-mono text-emerald-400 text-sm">Envía AYUDA al 741741</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-800 flex items-center justify-between">
                    <span>Befrienders Worldwide:</span>
                    <span className="font-mono text-xs text-cyan-300">befrienders.org</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Practical Medical Advice Note */}
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex items-start gap-3">
              <Heart className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-xs text-emerald-200/90 leading-relaxed">
                <strong>Consejo de bienestar:</strong> Hablar con un médico de cabecera, un psicólogo colegiado o un familiar de confianza sobre lo que sientes es un paso natural y muy valioso. Cuidar de tu mente y tu descanso físico es tan importante como proteger tus contraseñas digitales.
              </div>
            </div>
          </div>
        )}

      </div>

      {/* ROADMAP CONVENCIONAL DE 5 HITOS */}
      <div className="mt-8 pt-6 border-t border-slate-800">
        <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          Plan de Acción Recomendado (Roadmap de 5 Pasos)
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {[
            { step: '1', title: 'Pausar y Descansar', desc: 'Alejar los dispositivos temporalmente para priorizar la recuperación física y mental.' },
            { step: '2', title: 'Renovar Contraseñas', desc: 'Actualizar claves de forma ordenada usando un gestor de contraseñas seguro.' },
            { step: '3', title: 'Activar 2FA', desc: 'Asegurar el acceso en dos pasos en cuentas personales y familiares.' },
            { step: '4', title: 'Solicitar Borrado', desc: 'Gestionar la eliminación de historiales a través de los paneles oficiales.' },
            { step: '5', title: 'Buscar Acompañamiento', desc: 'Conversar con seres queridos o un profesional de la salud frente al estrés.' },
          ].map(h => (
            <div key={h.step} className="p-3.5 rounded-xl bg-slate-850 border border-slate-700/80 space-y-1.5">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold flex items-center justify-center">
                {h.step}
              </div>
              <div className="text-xs font-bold text-white">{h.title}</div>
              <p className="text-[11px] text-slate-300 leading-snug">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
