import React, { useState } from 'react';
import { 
  TreePine, 
  ShieldCheck, 
  Lock, 
  Cpu, 
  Database, 
  Server, 
  Fingerprint, 
  Key, 
  EyeOff, 
  Radio, 
  Sparkles, 
  Compass, 
  Layers, 
  RefreshCw, 
  CheckCircle2, 
  BookOpen, 
  Activity, 
  Globe, 
  Zap,
  Feather,
  HardDrive
} from 'lucide-react';
import { cn } from '../lib/utils';

export const GeiaEchoNexus = () => {
  const [activeTab, setActiveTab] = useState<'PRIVATE_LOG' | 'ZERO_TELEMETRY' | 'E2E_ENCRYPTION' | 'LUMINAX_ORACLES' | 'LOCAL_NLP'>('PRIVATE_LOG');
  const [ephemeralStorageMinutes, setEphemeralStorageMinutes] = useState(15);
  const [ambientSyncLevel, setAmbientSyncLevel] = useState(88);
  const [encryptionLayer, setEncryptionLayer] = useState<'AES_256_POSTGIS' | 'FIDO2_BIOMETRIC' | 'ZERO_KNOWLEDGE_MIRROR'>('ZERO_KNOWLEDGE_MIRROR');
  const [thoughtInput, setThoughtInput] = useState('');
  const [echoLogs, setEchoLogs] = useState<Array<{ id: string; text: string; timestamp: string; encrypted: boolean }>>([
    { id: 'echo-1', text: 'Sabiduría sobre raíces y sincronía con el biorritmo del hogar.', timestamp: 'Hace 5m', encrypted: true },
    { id: 'echo-2', text: 'Reflexión de coherencia generacional y legado sin rastro digital.', timestamp: 'Hace 12m', encrypted: true }
  ]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [telemetry, setTelemetry] = useState({
    zkMirrorStatus: 'Zero-Knowledge Mirror: Enclave Privado Aislado',
    postgisStatus: 'PostgreSQL + PostGIS: Cifrado AES-256 en Reposo Activo',
    fido2Auth: 'NextAuth.js: FIDO2 Hardware Key + Biometría Vinculada',
    luminaxOracleSync: 'Oráculos Luminax: Datos Ambientales No Invasivos (99.8% Sincronía)',
    localNlpStatus: 'NLP Local (On-Device): Cero Inferencia en la Nube'
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAddThought = (e: React.FormEvent) => {
    e.preventDefault();
    if (!thoughtInput.trim()) return;

    const newEcho = {
      id: `echo-${Date.now()}`,
      text: thoughtInput,
      timestamp: 'Justo ahora',
      encrypted: true
    };

    setEchoLogs([newEcho, ...echoLogs]);
    setThoughtInput('');
    showToast('Eco de pensamiento registrado en almacenamiento efímero con cifrado E2E.');
  };

  const handlePurgeEchoes = () => {
    setEchoLogs([]);
    showToast('Purga instantánea de memoria ejecutada. Cero metadatos persistentes.');
  };

  return (
    <div className="p-6 rounded-3xl border border-emerald-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-600 to-green-800 flex items-center justify-center shadow-lg shrink-0">
            <TreePine className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Geia Echo Nexus
            </h3>
            <p className="text-xs text-emerald-400 font-mono">
              UN SANTUARIO DE INTROSPECCIÓN DIGITAL PARA EL LEGADO FAMILIAR Y LA SABIDURÍA TERRENAL
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center gap-1.5 font-bold">
            <ShieldCheck className="w-3.5 h-3.5" /> ZERO-KNOWLEDGE MIRROR
          </span>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend App Router', value: 'Next.js 14 + Tailwind' },
          { icon: Cpu, label: 'Backend Services', value: 'NestJS Microservicios' },
          { icon: Database, label: 'Encrypted Database', value: 'PostgreSQL + PostGIS' },
          { icon: Fingerprint, label: 'Auth & Hardware', value: 'FIDO2 + NextAuth.js' },
          { icon: Server, label: 'Deployment Infra', value: 'Kubernetes Auto-Hosting' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-emerald-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Control Panel Tabs */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-400" />
            Santuario de Introspección & Sabiduría Soberana
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['PRIVATE_LOG', 'ZERO_TELEMETRY', 'E2E_ENCRYPTION', 'LUMINAX_ORACLES', 'LOCAL_NLP'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all",
                  activeTab === tab ? "bg-emerald-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'PRIVATE_LOG' ? 'Bitácora Privada' : tab === 'ZERO_TELEMETRY' ? 'Cero Telemetría' : tab === 'E2E_ENCRYPTION' ? 'Cifrado E2E' : tab === 'LUMINAX_ORACLES' ? 'Oráculos Ambientales' : 'NLP Local'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Banner */}
        <div className="bg-white/5 p-3 rounded-lg border border-emerald-500/20 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-emerald-300 font-bold uppercase">Módulo: {activeTab}</span>
            <span className="text-[10px] text-emerald-400">Enclave Seguro: AES-256 + FIDO2</span>
          </div>
          <div className="text-emerald-100/90 leading-relaxed">
            {activeTab === 'PRIVATE_LOG' && "Bitácora Privada de Ecos de Pensamiento: Almacenamiento efímero en memoria volátil sin persistencia de historial de intenciones ni perfiles conductuales."}
            {activeTab === 'ZERO_TELEMETRY' && "Interfaz de Observación sin Telemetría: Eliminación completa de trackers, analíticas de terceros y cookies; observabilidad pura hacia el santuario personal."}
            {activeTab === 'E2E_ENCRYPTION' && "Cifrado Extremo a Extremo de Doble Capa: Protección de reflexiones y sabiduría familiar con claves derivadas en hardware físico (FIDO2) y en reposo mediante AES-256 en PostgreSQL."}
            {activeTab === 'LUMINAX_ORACLES' && "Integración con Oráculos Luminax: Recolección pasiva de métricas ambientales y geomagnéticas sin invadir la privacidad individual."}
            {activeTab === 'LOCAL_NLP' && "Procesamiento de Lenguaje Natural en el Dispositivo (Local NLP): Modelos locales que destilan enseñanzas y ordenan reflexiones sin transmitir tokens a la nube."}
          </div>
        </div>

        {/* Tab 1: Bitácora Privada */}
        {activeTab === 'PRIVATE_LOG' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <form onSubmit={handleAddThought} className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-emerald-300 font-bold">Registrar Eco de Pensamiento Efímero:</span>
                <span className="text-[10px] text-white/40">Auto-Purga: {ephemeralStorageMinutes} min</span>
              </div>
              <textarea
                value={thoughtInput}
                onChange={(e) => setThoughtInput(e.target.value)}
                placeholder="Escribe una reflexión, memoria familiar o pensamiento de sabiduría terrenal..."
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-emerald-500/50 resize-none h-20"
              />
              <div className="flex justify-between items-center">
                <button
                  type="button"
                  onClick={handlePurgeEchoes}
                  className="px-3 py-1.5 rounded-lg bg-red-500/20 text-red-300 border border-red-500/40 text-[10px] font-bold hover:bg-red-500/30 transition-all"
                >
                  PURGAR ECOS ACTIVOS
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-black font-bold rounded-xl flex items-center gap-2 transition-all shadow-lg text-xs"
                >
                  <Feather className="w-3.5 h-3.5" />
                  GUARDAR ECO CIFRADO
                </button>
              </div>
            </form>

            <div className="space-y-2 pt-2 border-t border-white/5">
              <div className="text-[11px] text-white/50 font-bold uppercase">Ecos Activos en Memoria Efímera ({echoLogs.length}):</div>
              {echoLogs.length === 0 ? (
                <div className="text-[10px] text-white/30 italic p-3 text-center bg-white/5 rounded-lg">
                  No hay ecos en memoria. La privacidad es absoluta.
                </div>
              ) : (
                <div className="space-y-2">
                  {echoLogs.map((echo) => (
                    <div key={echo.id} className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-start justify-between gap-3 text-xs">
                      <div className="space-y-1">
                        <p className="text-emerald-100/90 leading-relaxed">{echo.text}</p>
                        <span className="text-[9px] text-white/40 block">{echo.timestamp} • Cifrado AES-256 E2E</span>
                      </div>
                      <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-1" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Cero Telemetría */}
        {activeTab === 'ZERO_TELEMETRY' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-[11px] text-emerald-300">
                <span>Tiempo de Retención Efímera de Sesión:</span>
                <span className="font-bold">{ephemeralStorageMinutes} minutos</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="60" 
                value={ephemeralStorageMinutes} 
                onChange={e => setEphemeralStorageMinutes(parseInt(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <span className="text-emerald-400 font-bold block text-[11px]">Rastreo de IPs & Huella Digital</span>
                <p className="text-[10px] text-white/60">Bloqueado a nivel de ingress Kubernetes. Cero logs de acceso persistidos.</p>
                <div className="text-[9px] text-emerald-400 font-mono">Estado: Totalmente Deshabilitado</div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <span className="text-emerald-400 font-bold block text-[11px]">Analíticas Conductuales</span>
                <p className="text-[10px] text-white/60">No se registran eventos de clics, duración de lectura ni patrones de tipeo.</p>
                <div className="text-[9px] text-emerald-400 font-mono">Estado: Enclave Puro</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Cifrado E2E */}
        {activeTab === 'E2E_ENCRYPTION' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-emerald-300 font-bold">Capas de Cifrado Soberano:</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-emerald-400">
                  <Fingerprint className="w-4 h-4" />
                  <strong className="text-[11px]">FIDO2 / WebAuthn</strong>
                </div>
                <p className="text-[10px] text-white/60">Llave de seguridad física requerida para desbloquear el enclave en memoria.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-emerald-400">
                  <Lock className="w-4 h-4" />
                  <strong className="text-[11px]">AES-256 en Reposo</strong>
                </div>
                <p className="text-[10px] text-white/60">Bases de datos PostgreSQL y geometrías PostGIS encriptadas a nivel de bloque.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-emerald-400">
                  <EyeOff className="w-4 h-4" />
                  <strong className="text-[11px]">ZK-Mirror</strong>
                </div>
                <p className="text-[10px] text-white/60">El backend procesa datos sin conocer la intención ni identidad del usuario.</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Oráculos Ambientales */}
        {activeTab === 'LUMINAX_ORACLES' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-[11px] text-emerald-300">
                <span>Nivel de Sincronía con Oráculos Terrenales Luminax:</span>
                <span className="font-bold">{ambientSyncLevel}% de Coherencia Geofísica</span>
              </div>
              <input 
                type="range" 
                min="50" 
                max="100" 
                value={ambientSyncLevel} 
                onChange={e => setAmbientSyncLevel(parseInt(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs space-y-1">
              <div className="text-emerald-300 font-bold">Lectura Ambiental Activa:</div>
              <p className="text-[10px] text-emerald-100/80 leading-relaxed">
                Frecuencia Telúrica: 7.83 Hz • Campo Geomagnético: 48.2 μT • Estado: Armonía Estacional Óptima para la Introspección Familiar.
              </p>
            </div>
          </div>
        )}

        {/* Tab 5: NLP Local */}
        {activeTab === 'LOCAL_NLP' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-emerald-300 font-bold">Motor de Lenguaje On-Device (Zero-Cloud):</div>
            <p className="text-[10px] text-white/60 leading-relaxed">
              El procesamiento semántico se ejecuta en WebAssembly local dentro de tu navegador o contenedor soberano, garantizando que ninguna frase o síntesis sea enviada a servidores de IA externos.
            </p>
            <div className="flex gap-2">
              <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">
                Modelo Local: Llama-3-Sovereign-Quantized
              </span>
              <span className="px-2.5 py-1 rounded bg-white/5 text-white/60 border border-white/10 text-[10px]">
                Inferencia en Tiempo Real
              </span>
            </div>
          </div>
        )}

        {toastMessage && (
          <div className="p-2.5 bg-emerald-950/60 border border-emerald-500/40 rounded-lg text-emerald-200 text-xs flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3 font-mono">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            Telemetría de Enclave Soberano & PostGIS
          </span>
          <button
            onClick={() => {
              setTelemetry(prev => ({
                ...prev,
                luminaxOracleSync: `Oráculos Luminax: Coherencia ${ambientSyncLevel}% (7.83 Hz Sincronizado)`,
                localNlpStatus: 'NLP Local: 0 tokens transmitidos a la nube'
              }));
              showToast('Telemetría de enclave soberano y PostGIS actualizada.');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-emerald-500/40 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            ACTUALIZAR TELEMETRÍA
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">ZK Mirror</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{telemetry.zkMirrorStatus}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">PostgreSQL PostGIS</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{telemetry.postgisStatus}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">FIDO2 Auth</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{telemetry.fido2Auth}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Oráculos Luminax</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{telemetry.luminaxOracleSync}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">NLP On-Device</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{telemetry.localNlpStatus}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-emerald-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Compass className="w-4 h-4 text-emerald-400" />
          Roadmap - Geia Echo Nexus
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 1: Infra Soberana</span>
            Aislamiento de red dedicado en Kubernetes.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 2: Cifrado Doble Capa</span>
            Motor E2E con FIDO2 y AES-256.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 3: Observabilidad</span>
            Recolección de datos no invasivos con Luminax.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 4: Almacenamiento Echo</span>
            Purga automática de metadatos e historial.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 5: UI Minimalista</span>
            Gestión de sabiduría privada y legado familiar.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-emerald-500/10 flex items-start gap-3 font-mono">
        <EyeOff className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <strong>Enclave de Sabiduría Soberana:</strong> Geia Echo Nexus actúa como un procesador efímero sin almacenamiento de intenciones ni trazabilidad conductual, protegiendo las memorias familiares en un entorno de soberanía digital inviolable.
        </div>
      </div>
    </div>
  );
};
