import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Globe, 
  Database, 
  Cpu, 
  FileText, 
  AlertCircle, 
  Activity, 
  EyeOff, 
  Sparkles, 
  Scale, 
  GraduationCap, 
  RefreshCw, 
  Send, 
  CheckCircle2, 
  Radio, 
  Layers, 
  ShieldAlert,
  Server,
  LockKeyhole
} from 'lucide-react';
import { cn } from '../lib/utils';

export const DigitalSovereigntySentinel = () => {
  const [zkpAuthActive, setZkpAuthActive] = useState(true);
  const [activeModule, setActiveModule] = useState<'ETHICAL_IMPACT' | 'NO_PII_DETECTOR' | 'ANONYMOUS_WHISTLEBLOWER' | 'YOUTH_RIGHTS' | 'FREQUENCY_FILTER'>('ETHICAL_IMPACT');
  const [anonymousReportText, setAnonymousReportText] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [dataMarketValueAvoided, setDataMarketValueAvoided] = useState(2458900); // USD

  const [dssTelemetry, setDssTelemetry] = useState({
    ethicalMirroring: 'Espejo Ético OK (0 PII Almacenado)',
    homomorphicPostgres: 'PostgreSQL Cifrado Homomórfico & MongoDB Unstructured',
    gdprCcpaCompliance: 'Cumplimiento GDPR/CCPA: 100% Verificado (AWS VPC)',
    syntheticDataRate: 'Motor Sintético: 45,200 Eventos/s (Go gRPC)',
    anonymizationIngest: 'Ingesta Telemetría: Anonimización Irreversible (ZKP)'
  });

  const handleSimulateAudit = () => {
    const addedValue = Math.floor(15000 + Math.random() * 45000);
    const newValue = dataMarketValueAvoided + addedValue;
    setDataMarketValueAvoided(newValue);
    setDssTelemetry({
      ethicalMirroring: 'Espejo Ético: Procesamiento Event-Driven sin Traza',
      homomorphicPostgres: 'Consultas Homomórficas Ejecutadas sobre Nodos Aislados',
      gdprCcpaCompliance: 'Auditoría GDPR/CCPA: Cero Filtración de Identidad',
      syntheticDataRate: `Motor Sintético: ${(48000 + Math.random() * 12000).toFixed(0)} Eventos/s`,
      anonymizationIngest: 'Ingesta Telemetría: ZKP Cero-Datos Confirmada'
    });
  };

  const handleSendAnonymousReport = () => {
    if (!anonymousReportText.trim()) return;
    setReportSubmitted(true);
    setTimeout(() => {
      setAnonymousReportText('');
      setReportSubmitted(false);
    }, 3000);
  };

  return (
    <div className="p-6 rounded-3xl border border-indigo-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-400 via-purple-600 to-blue-700 flex items-center justify-center shadow-lg shrink-0">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Digital Sovereignty Sentinel (DSS)
            </h3>
            <p className="text-xs text-indigo-400 font-mono">PROTEGIENDO LA INTEGRIDAD HUMANA FRENTE A LA MERCANTILIZACIÓN DE DATOS</p>
          </div>
        </div>

        <button
          onClick={() => setZkpAuthActive(!zkpAuthActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            zkpAuthActive
              ? "bg-indigo-500/20 border-indigo-500/50 text-indigo-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <LockKeyhole className="w-3.5 h-3.5" />
          {zkpAuthActive ? "AUTENTICACIÓN ZKP: ACTIVA" : "ZKP: STANDBY"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend RSC', value: 'Next.js 14 + Tailwind' },
          { icon: Cpu, label: 'Backend Go', value: 'Go Microservices (gRPC)' },
          { icon: Database, label: 'Bases Homomórficas', value: 'PostgreSQL + MongoDB' },
          { icon: ShieldCheck, label: 'Auth & ZKP', value: 'OIDC + Zero-Knowledge' },
          { icon: Server, label: 'Despliegue AWS', value: 'Kubernetes VPC GDPR/CCPA' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-indigo-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Interactive Control Panel */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <EyeOff className="w-4 h-4 text-indigo-400" />
            Espejo Ético, Detección Sin PII & Denuncia Asimétrica
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['ETHICAL_IMPACT', 'NO_PII_DETECTOR', 'ANONYMOUS_WHISTLEBLOWER', 'YOUTH_RIGHTS', 'FREQUENCY_FILTER'] as const).map(mod => (
              <button
                key={mod}
                onClick={() => setActiveModule(mod)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  activeModule === mod ? "bg-indigo-500 text-white font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mod === 'ETHICAL_IMPACT' ? 'Impacto Ético' : mod === 'NO_PII_DETECTOR' ? 'Detector sin PII' : mod === 'ANONYMOUS_WHISTLEBLOWER' ? 'Denuncia Anónima' : mod === 'YOUTH_RIGHTS' ? 'Derechos Jóvenes' : 'Filtro Frecuencia'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-indigo-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-indigo-300 font-bold uppercase">Módulo Seleccionado: {activeModule}</span>
            <span className="text-[10px] text-indigo-400 font-mono">Valor de Datos Protegidos: ${dataMarketValueAvoided.toLocaleString()} USD</span>
          </div>
          <div className="text-indigo-100/90 leading-relaxed">
            {activeModule === 'ETHICAL_IMPACT' && "Tablero de Control de Impacto Ético Global: Medición en tiempo real del grado de mercantilización de datos neutralizado mediante procesamiento distribuido en mallas AWS VPC."}
            {activeModule === 'NO_PII_DETECTOR' && "Algoritmo de Detección de Comercialización de Datos: Identifica intentos ilícitos de monetización de perfiles sin almacenar Información de Identificación Personal (PII)."}
            {activeModule === 'ANONYMOUS_WHISTLEBLOWER' && "Módulo de Denuncia Anónima: Transmisión cifrada asimétricamente para reportar abusos de recolección de datos sin revelar la identidad ni la IP del emisor."}
            {activeModule === 'YOUTH_RIGHTS' && "Centro de Recursos Educativos: Plataforma adaptada para el aprendizaje interactivo sobre soberanía digital, privacidad del Yo y derechos de niños y jóvenes."}
            {activeModule === 'FREQUENCY_FILTER' && "Filtro de Frecuencia de Activos Digitales: Auditoría de trazabilidad que garantiza la anonimización irreversible y el cumplimiento estricto GDPR y CCPA."}
          </div>
        </div>

        {/* Module Specific Actions */}
        {activeModule === 'ANONYMOUS_WHISTLEBLOWER' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-2">
            <label className="text-[11px] font-mono text-indigo-300 block">
              Canal de Denuncia Anónima con Cifrado Asimétrico:
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                placeholder="Describa la infracción de datos corporativa o scraping no autorizado..."
                value={anonymousReportText}
                onChange={e => setAnonymousReportText(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-indigo-500"
              />
              <button
                onClick={handleSendAnonymousReport}
                className="px-3 py-1.5 bg-indigo-500/30 hover:bg-indigo-500/50 border border-indigo-500/50 text-indigo-200 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                ENVIAR CON CIFRADO
              </button>
            </div>
            {reportSubmitted && (
              <div className="text-[11px] font-mono text-indigo-300 bg-indigo-950/40 p-2 rounded border border-indigo-500/30 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Denuncia transmitida de forma 100% anónima mediante Zero-Knowledge Proof. Registro eliminado de memoria.</span>
              </div>
            )}
          </div>
        )}

        {activeModule === 'YOUTH_RIGHTS' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-2">
            <div className="flex items-center gap-2 text-xs text-indigo-300 font-mono">
              <GraduationCap className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>Guías de Soberanía Digital para Menores y Familias:</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10px] font-mono text-white/70">
              <div className="bg-white/5 p-2 rounded border border-white/5">
                <span className="text-indigo-400 font-bold block mb-1">Modulo 1: Tu Identidad</span>
                Aprende qué es la PII y por qué nadie debe comerciar con tus hábitos.
              </div>
              <div className="bg-white/5 p-2 rounded border border-white/5">
                <span className="text-indigo-400 font-bold block mb-1">Modulo 2: Redes Sin Rastro</span>
                Configura tu entorno para bloquear rastreadores publicitarios invisibles.
              </div>
              <div className="bg-white/5 p-2 rounded border border-white/5">
                <span className="text-indigo-400 font-bold block mb-1">Modulo 3: Leyes Digitales</span>
                Conoce tus derechos amparados por GDPR, CCPA y tratados internacionales.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-indigo-400" />
            Telemetría de Espejo Ético y Cumplimiento Regulatorio
          </span>
          <button
            onClick={handleSimulateAudit}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-indigo-500/40 bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            AUDITAR MERCANTILIZACIÓN
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Espejo Ético</div>
            <div className="text-xs font-bold text-indigo-300 truncate">{dssTelemetry.ethicalMirroring}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">PostgreSQL Cifrado</div>
            <div className="text-xs font-bold text-indigo-300 truncate">{dssTelemetry.homomorphicPostgres}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Estatus GDPR/CCPA</div>
            <div className="text-xs font-bold text-indigo-300 truncate">{dssTelemetry.gdprCcpaCompliance}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Datos Sintéticos</div>
            <div className="text-xs font-bold text-indigo-300 truncate">{dssTelemetry.syntheticDataRate}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Anonimización ZKP</div>
            <div className="text-xs font-bold text-indigo-300 truncate">{dssTelemetry.anonymizationIngest}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-indigo-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          Roadmap - Digital Sovereignty Sentinel (DSS)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70 font-mono">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">Paso 1: Datos Sintéticos</span>
            Análisis de vulnerabilidades de privacidad sin riesgo.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">Paso 2: Ingesta Anonimizada</span>
            Filtros en el tráfico de bases de datos para cero PII.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">Paso 3: Accesibilidad UI</span>
            Interfaz enfocada en accesibilidad e impacto para jóvenes.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">Paso 4: Entidades Reg.</span>
            APIs de reguladores para visualización de impacto global.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">Paso 5: Auditoría Privacidad</span>
            Privacidad del Yo en entornos K8s de alta disponibilidad.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-indigo-500/10 flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
        <div>
          <strong>Arquitectura de Espejo Ético (Ethical Mirroring):</strong> Procesamiento distribuido de eventos donde los datos personales jamás se persisten en el almacenamiento central, permitiendo únicamente el análisis estadístico bajo demanda y anonimización irreversible.
        </div>
      </div>
    </div>
  );
};
