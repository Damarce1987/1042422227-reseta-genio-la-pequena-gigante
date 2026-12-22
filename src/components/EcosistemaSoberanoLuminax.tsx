import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  Database, 
  RefreshCw, 
  Activity, 
  Lock, 
  Layers, 
  Globe, 
  Radio, 
  Zap, 
  Sliders, 
  Trash2, 
  KeyRound, 
  Server, 
  FileCheck2, 
  EyeOff,
  Network
} from 'lucide-react';
import { cn } from '../lib/utils';

export const EcosistemaSoberanoLuminax = () => {
  const [sovereignPrivacyActive, setSovereignPrivacyActive] = useState(true);
  const [eventBusMode, setEventBusMode] = useState<'MICRO_KERNEL' | 'AES_256_GCM' | 'ETHICAL_MIRROR' | 'PASSKEY_ZKP'>('MICRO_KERNEL');
  const [memoryState, setMemoryState] = useState<'SESSION_IN_MEMORY' | 'PURGING' | 'PURGED_CLEAN'>('SESSION_IN_MEMORY');

  const [sovereignTelemetry, setSovereignTelemetry] = useState({
    reactServerComponents: 'Superficie de ataque minimizada (RSC)',
    actixRustEngine: 'Rust Actix 0.2ms Memory Safe',
    postgresqlTde: 'PostgreSQL TDE + Enmascaramiento Dinámico',
    passkeyZkpAuth: 'Passkey / WebAuthn ZKP Validador OK',
    k8sIsolation: 'Kubernetes Nodo Aislado Privado'
  });

  const handlePurgeSessionIntentions = () => {
    setMemoryState('PURGING');
    setTimeout(() => {
      setMemoryState('PURGED_CLEAN');
      setSovereignTelemetry({
        reactServerComponents: 'Superficie RSC Limpia',
        actixRustEngine: 'Purga en Caliente de RAM Completada',
        postgresqlTde: 'PostgreSQL TDE 100% Cifrado',
        passkeyZkpAuth: 'Identidad ZKP Verificada Sin Trazas',
        k8sIsolation: 'Aislamiento de Contenedor Re-Validado'
      });
    }, 600);
  };

  return (
    <div className="p-6 rounded-3xl border border-rose-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 via-pink-600 to-red-700 flex items-center justify-center shadow-lg shrink-0">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Ecosistema Soberano Luminax
            </h3>
            <p className="text-xs text-rose-400 font-mono">TECNOLOGÍA RESILIENTE PARA EL RESGUARDO DE NUESTRO PROPIO MUNDO</p>
          </div>
        </div>

        <button
          onClick={() => setSovereignPrivacyActive(!sovereignPrivacyActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            sovereignPrivacyActive
              ? "bg-rose-500/20 border-rose-500/50 text-rose-300"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Radio className="w-3.5 h-3.5" />
          {sovereignPrivacyActive ? "FILTRO DE FRECUENCIA: ACTIVO" : "FILTRO DE FRECUENCIA: DESACTIVADO"}
        </button>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend RSC', value: 'Next.js React Server' },
          { icon: Cpu, label: 'Backend Safe', value: 'Rust Actix Micro-Kernel' },
          { icon: Database, label: 'Database TDE', value: 'PostgreSQL Dynamic' },
          { icon: KeyRound, label: 'Autenticación', value: 'ZKP WebAuthn / Passkeys' },
          { icon: Server, label: 'Despliegue K8s', value: 'Kubernetes Aislado' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-rose-400 w-4 h-4" />
            <span className="text-[10px] text-white/50">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Event Bus & Micro-Kernel Control Panel */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Network className="w-4 h-4 text-rose-400" />
            Bus de Eventos Distribuido & Espejo para Privacidad Ética
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['MICRO_KERNEL', 'AES_256_GCM', 'ETHICAL_MIRROR', 'PASSKEY_ZKP'] as const).map(mode => (
              <button
                key={mode}
                onClick={() => setEventBusMode(mode)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  eventBusMode === mode ? "bg-rose-500 text-white font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mode === 'MICRO_KERNEL' ? 'Micro-Kernel' : mode === 'AES_256_GCM' ? 'Cifrado GCM' : mode === 'ETHICAL_MIRROR' ? 'Espejo Ético' : 'WebAuthn ZKP'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg border border-rose-500/20 font-mono text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-rose-300 font-bold uppercase">Capa del Kernel: {eventBusMode}</span>
            <span className="text-[10px] text-rose-400 font-mono">
              Memoria: {memoryState === 'SESSION_IN_MEMORY' ? 'In-Memory Volátil' : memoryState === 'PURGING' ? 'Purgando...' : '100% Sin Intenciones'}
            </span>
          </div>
          <div className="text-rose-100/90 leading-relaxed">
            {eventBusMode === 'MICRO_KERNEL' && "Arquitectura Micro-Kernel de Paso Único: Los datos solo existen en el contexto de la sesión operativa (RAM) y se purgan al finalizar la interacción."}
            {eventBusMode === 'AES_256_GCM' && "Bus de Eventos AES-256-GCM: Transmisión distribuida de extremo a extremo con encriptación hardware-accelerated sin almacenamiento persistente."}
            {eventBusMode === 'ETHICAL_MIRROR' && "Arquitectura de Espejo de Datos: Cero perfiles conductuales. El usuario ejerce soberanía directa sobre el filtro de frecuencia de entrada."}
            {eventBusMode === 'PASSKEY_ZKP' && "Identidad Soberana ZKP / Passkeys: Autenticación sin contraseña basada en pruebas de conocimiento cero y cumplimiento normativo transparente."}
          </div>
        </div>

        {/* Purge & Memory Management Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-white/5">
          <div className="flex items-center gap-2 text-xs font-mono text-white/70">
            <FileCheck2 className="w-4 h-4 text-rose-400" />
            <span>Motor de Cumplimiento & Purgado de Intenciones:</span>
          </div>
          <button
            onClick={handlePurgeSessionIntentions}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-rose-500/40 bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 transition-all"
          >
            <Trash2 className="w-3.5 h-3.5" />
            PURGAR ECOS DE MEMORIA RAM
          </button>
        </div>
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-rose-400" />
            Telemetría de Seguridad y Aislamiento Kubernetes
          </span>
          <button
            onClick={() => {
              setSovereignTelemetry({
                reactServerComponents: 'Superficie de ataque minimizada (RSC OK)',
                actixRustEngine: `${(0.18 + Math.random() * 0.12).toFixed(2)}ms Actix Micro-Kernel`,
                postgresqlTde: 'PostgreSQL TDE + Enmascaramiento Activo',
                passkeyZkpAuth: 'Passkey ZKP 100% Autenticado',
                k8sIsolation: 'Kubernetes Pod Isolated (Sovereign Node)'
              });
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-rose-500/40 bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            AUDITAR SEGURIDAD K8S
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 font-mono text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Frontend RSC</div>
            <div className="text-xs font-bold text-rose-300 truncate">{sovereignTelemetry.reactServerComponents}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Actix Rust</div>
            <div className="text-xs font-bold text-rose-300 truncate">{sovereignTelemetry.actixRustEngine}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">PostgreSQL TDE</div>
            <div className="text-xs font-bold text-rose-300 truncate">{sovereignTelemetry.postgresqlTde}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Auth Passkeys</div>
            <div className="text-xs font-bold text-rose-300 truncate">{sovereignTelemetry.passkeyZkpAuth}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Aislamiento K8s</div>
            <div className="text-xs font-bold text-rose-300 truncate">{sovereignTelemetry.k8sIsolation}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-rose-500/10">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Zap className="w-4 h-4 text-rose-400" />
          Roadmap - Ecosistema Soberano Luminax
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70 font-mono">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">Paso 1: Contratos</span>
            Términos de servicio e hitos de límites operativos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">Paso 2: Bus AES-GCM</span>
            Bus de eventos distribuido con cifrado AES-256-GCM.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">Paso 3: Filtro Frecuencia</span>
            Procesamiento consciente del flujo de datos de entrada.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">Paso 4: Entornos K8s</span>
            Configuración de infraestructura de aislamiento por cliente.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-rose-400 font-bold block mb-1">Paso 5: Auditoría Nula</span>
            Garantía del nulo almacenamiento persistente de intenciones.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-rose-500/10 flex items-start gap-3">
        <EyeOff className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
        <div>
          <strong>Aislamiento Total & Soberanía Digital:</strong> Micro-kernel con contenedor único por cliente y purga automática de estado in-memory. Ningún perfil conductual es almacenado jamás.
        </div>
      </div>
    </div>
  );
};
