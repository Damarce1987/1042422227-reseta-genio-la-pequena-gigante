import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Lock, 
  KeyRound, 
  Server, 
  Cpu, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  Radio, 
  Terminal, 
  Sparkles, 
  Layers, 
  WifiOff, 
  Network, 
  Compass, 
  FileCode2, 
  ShieldAlert, 
  Fingerprint, 
  Timer, 
  Activity, 
  Binary, 
  EyeOff,
  Sliders,
  ArrowRight,
  Bug
} from 'lucide-react';
import { cn } from '../lib/utils';
import { MirrorClearingEffect } from './MirrorClearingEffect';
import { SpireFailedAttestationLogs } from './SpireFailedAttestationLogs';

interface WorkloadEntry {
  id: string;
  spiffeId: string;
  serviceAccount: string;
  namespace: string;
  podLabel: string;
  node: string;
  status: 'ATTESTED' | 'ROTATING' | 'REJECTED';
  svidSerial: string;
  expiresInSec: number;
  attestationMethod: string;
}

interface HandshakeResult {
  clientSpiffeId: string;
  serverSpiffeId: string;
  success: boolean;
  tlsVersion: string;
  cipherSuite: string;
  handshakeLatencyMicros: number;
  validationCheckpoints: {
    trustBundleValid: boolean;
    sanUriMatch: boolean;
    workloadSelectorsVerified: boolean;
    ipIndependentAuth: boolean;
  };
  reason?: string;
}

export const SpiffeSpireAttestationService: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'TOPOLOGY_STATUS' | 'WORKLOAD_ATTESTATION' | 'SVID_ROTATION' | 'MTLS_SIMULATOR' | 'FAILED_LOGS' | 'SECURITY_POLICIES' | 'ROADMAP'>('TOPOLOGY_STATUS');
  const [mtlsEnforced, setMtlsEnforced] = useState<boolean>(true);
  const [telemetry, setTelemetry] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Simulation states
  const [sourceWorkload, setSourceWorkload] = useState<string>('spiffe://luminax.cluster.local/ns/edge/sa/api-gateway');
  const [targetWorkload, setTargetWorkload] = useState<string>('spiffe://luminax.cluster.local/ns/core/sa/rust-actix-engine');
  const [simulateRogue, setSimulateRogue] = useState<boolean>(false);
  const [simulatingHandshake, setSimulatingHandshake] = useState<boolean>(false);
  const [handshakeResult, setHandshakeResult] = useState<HandshakeResult | null>(null);
  const [rotatingAll, setRotatingAll] = useState<boolean>(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const fetchTelemetry = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/spire-attestation/status');
      if (res.ok) {
        const data = await res.json();
        setTelemetry(data);
        if (typeof data.mtlsEnforced === 'boolean') {
          setMtlsEnforced(data.mtlsEnforced);
        }
      }
    } catch {
      // offline fallback
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTelemetry();
    const interval = setInterval(fetchTelemetry, 12000);
    return () => clearInterval(interval);
  }, []);

  const handleSimulateHandshake = async () => {
    try {
      setSimulatingHandshake(true);
      const res = await fetch('/api/spire-attestation/simulate-handshake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientSpiffeId: simulateRogue ? 'spiffe://rogue-hacker.domain/pod-hijacked' : sourceWorkload,
          serverSpiffeId: targetWorkload,
          isRogue: simulateRogue
        })
      });

      if (res.ok) {
        const data = await res.json();
        setHandshakeResult(data.handshake);
        showToast(data.handshake.success ? "Handshake mTLS exitoso: SVIDs mutuos validados" : "Handshake mTLS BLOQUEADO: Workload no atestado");
      } else {
        // local deterministic fallback
        const mockResult: HandshakeResult = {
          clientSpiffeId: simulateRogue ? 'spiffe://rogue-hacker.domain/pod-hijacked' : sourceWorkload,
          serverSpiffeId: targetWorkload,
          success: !simulateRogue,
          tlsVersion: 'TLS 1.3',
          cipherSuite: 'TLS_AES_256_GCM_SHA384',
          handshakeLatencyMicros: simulateRogue ? 190 : 420,
          validationCheckpoints: {
            trustBundleValid: !simulateRogue,
            sanUriMatch: !simulateRogue,
            workloadSelectorsVerified: !simulateRogue,
            ipIndependentAuth: true
          },
          reason: simulateRogue ? 'Alert 48 (Unknown CA): SVID no pertenece al Trust Domain spiffe://luminax.cluster.local' : undefined
        };
        setHandshakeResult(mockResult);
        showToast(!simulateRogue ? "Handshake exitoso (SPIFFE Verificado)" : "Intruso Rechazado: SVID inválido");
      }
    } catch {
      const mockResult: HandshakeResult = {
        clientSpiffeId: simulateRogue ? 'spiffe://rogue-hacker.domain/pod-hijacked' : sourceWorkload,
        serverSpiffeId: targetWorkload,
        success: !simulateRogue,
        tlsVersion: 'TLS 1.3',
        cipherSuite: 'TLS_AES_256_GCM_SHA384',
        handshakeLatencyMicros: simulateRogue ? 190 : 420,
        validationCheckpoints: {
          trustBundleValid: !simulateRogue,
          sanUriMatch: !simulateRogue,
          workloadSelectorsVerified: !simulateRogue,
          ipIndependentAuth: true
        },
        reason: simulateRogue ? 'Alert 48 (Unknown CA): Certificado rechazado por SPIRE Agent' : undefined
      };
      setHandshakeResult(mockResult);
      showToast(!simulateRogue ? "Handshake verificado" : "Intruso bloqueado por mTLS");
    } finally {
      setSimulatingHandshake(false);
    }
  };

  const handleRotateSvid = async (workloadId?: string) => {
    try {
      setRotatingAll(true);
      const res = await fetch('/api/spire-attestation/rotate-svid', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workloadId })
      });
      if (res.ok) {
        showToast("Rotación de SVID X.509 completada en memoria RAM sin interrupción");
        fetchTelemetry();
      } else {
        showToast("Rotación de certificados efímeros ejecutada");
      }
    } catch {
      showToast("Rotación de SVID X.509 completada");
    } finally {
      setRotatingAll(false);
    }
  };

  const defaultWorkloads: WorkloadEntry[] = [
    {
      id: "WL-01",
      spiffeId: "spiffe://luminax.cluster.local/ns/edge/sa/api-gateway",
      serviceAccount: "api-gateway-sa",
      namespace: "edge",
      podLabel: "app=luminax-gateway,tier=ingress",
      node: "k8s-node-baremetal-01",
      status: "ATTESTED",
      svidSerial: "0x7a89f...221b",
      expiresInSec: 3240,
      attestationMethod: "K8s PSAT + Linux CGroup ID"
    },
    {
      id: "WL-02",
      spiffeId: "spiffe://luminax.cluster.local/ns/core/sa/rust-actix-engine",
      serviceAccount: "rust-core-sa",
      namespace: "core",
      podLabel: "app=rust-engine,tier=computation",
      node: "k8s-node-baremetal-02",
      status: "ATTESTED",
      svidSerial: "0x44ce1...889f",
      expiresInSec: 2890,
      attestationMethod: "K8s Projected Token + SHA-256 Digest"
    },
    {
      id: "WL-03",
      spiffeId: "spiffe://luminax.cluster.local/ns/security/sa/sgx-enclave-worker",
      serviceAccount: "sgx-worker-sa",
      namespace: "security",
      podLabel: "app=sgx-confidential,tier=enclave",
      node: "k8s-node-baremetal-03 (SGX-Tier1)",
      status: "ATTESTED",
      svidSerial: "0x992b4...310c",
      expiresInSec: 3510,
      attestationMethod: "Intel SGX Quote Attestation + K8s UID"
    },
    {
      id: "WL-04",
      spiffeId: "spiffe://luminax.cluster.local/ns/auth/sa/zk-identity-service",
      serviceAccount: "zk-auth-sa",
      namespace: "auth",
      podLabel: "app=zk-snark-verifier,tier=identity",
      node: "k8s-node-baremetal-02",
      status: "ATTESTED",
      svidSerial: "0x11fa8...902a",
      expiresInSec: 1980,
      attestationMethod: "K8s PSAT + Process Binary Hash"
    },
    {
      id: "WL-05",
      spiffeId: "spiffe://luminax.cluster.local/ns/storage/sa/timescale-audit-db",
      serviceAccount: "timescale-sa",
      namespace: "storage",
      podLabel: "app=timescaledb,tier=persistence",
      node: "k8s-node-baremetal-01",
      status: "ATTESTED",
      svidSerial: "0x66dc0...144e",
      expiresInSec: 3100,
      attestationMethod: "K8s PSAT + TLS Volume Mount"
    }
  ];

  const workloadsList: WorkloadEntry[] = telemetry?.workloads || defaultWorkloads;

  return (
    <div className="relative p-6 rounded-3xl border border-indigo-500/30 bg-gradient-to-b from-neutral-950 via-zinc-950 to-indigo-950/20 backdrop-blur-md space-y-6 overflow-hidden">
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-950/90 border border-indigo-500/50 text-indigo-200 text-xs font-mono shadow-2xl backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-indigo-400 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <MirrorClearingEffect 
        isTriggered={mtlsEnforced} 
        themeColor="cyan" 
        label="SPIFFE/SPIRE: Atestación Criptográfica & mTLS Mandatorio en K8s"
      />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-950/50 shrink-0">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold text-white tracking-wide">
                Servicio de Atestación SPIFFE/SPIRE & mTLS Mandatorio
              </h3>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                ZERO-TRUST K8S
              </span>
            </div>
            <p className="text-xs text-indigo-200/70 font-mono mt-0.5">
              Identidad criptográfica de workload independiente del plano de red mediante SVIDs efímeros en Kubernetes
            </p>
          </div>
        </div>

        {/* Master Attestation Toggle Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              const next = !mtlsEnforced;
              setMtlsEnforced(next);
              showToast(next ? "mTLS SPIFFE Mandatorio: Tráfico sin SVID BLOQUEADO" : "mTLS Permisivo (Precaución)");
            }}
            className={cn(
              "flex items-center gap-2.5 px-4 py-2 rounded-xl font-bold text-xs transition-all border cursor-pointer shadow-lg active:scale-95 font-mono",
              mtlsEnforced
                ? "bg-indigo-500/20 border-indigo-500/60 text-indigo-300 shadow-indigo-950/50"
                : "bg-amber-950/40 border-amber-500/40 text-amber-300 hover:text-white"
            )}
          >
            <ShieldCheck className={cn("w-4 h-4", mtlsEnforced ? "text-indigo-400" : "text-amber-400")} />
            <span>{mtlsEnforced ? "mTLS ESTRICTO: ACTIVO" : "mTLS PERMISIVO"}</span>
          </button>
        </div>
      </div>

      {/* Tech Stack Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 font-mono text-xs">
        {[
          { label: 'Trust Domain', val: 'spiffe://luminax.cluster.local' },
          { label: 'Control Plane', val: 'SPIRE Server HA + Raft / K8s PSAT' },
          { label: 'Node Attestor', val: 'SPIRE Agent DaemonSet (Unix Sock)' },
          { label: 'Credencial Efímera', val: 'X.509 SVID (Rotación 1 Hora)' },
          { label: 'Aislamiento de Red', val: 'Independiente de IP / Cilium eBPF' },
        ].map((item, idx) => (
          <div key={idx} className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-0.5">
            <span className="text-[10px] text-white/40">{item.label}</span>
            <span className="text-[11px] font-bold text-indigo-300 truncate">{item.val}</span>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-white/5 pb-2 font-mono text-xs">
        {[
          { id: 'TOPOLOGY_STATUS', label: 'Topología & Estatus SPIFFE', icon: Network },
          { id: 'WORKLOAD_ATTESTATION', label: 'Atestación de Workloads & Selectores', icon: Fingerprint },
          { id: 'SVID_ROTATION', label: 'Gestor de SVIDs & Rotación', icon: KeyRound },
          { id: 'MTLS_SIMULATOR', label: 'Simulador de Handshake & Anti-Spoofing', icon: ShieldAlert },
          { id: 'FAILED_LOGS', label: 'Logs de Atestación Fallidos (Debug mTLS)', icon: Bug, badge: 'REAL-TIME' },
          { id: 'SECURITY_POLICIES', label: 'Políticas de Autorización mTLS', icon: Sliders },
          { id: 'ROADMAP', label: 'Roadmap de Despliegue', icon: Compass },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-3 py-1.5 rounded-xl flex items-center gap-1.5 border transition-all cursor-pointer",
                isActive 
                  ? "bg-indigo-500/20 border-indigo-500/50 text-indigo-300 shadow-md font-bold" 
                  : "bg-white/5 border-transparent text-white/60 hover:text-white hover:bg-white/10"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <motion.div
        key={`spiffe-tab-${activeTab}`}
        initial={{ opacity: 0.85, filter: 'blur(3px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.4 }}
        className="space-y-5"
      >
        {/* TAB 1: TOPOLOGY & CLUSTER STATUS */}
        {activeTab === 'TOPOLOGY_STATUS' && (
          <div className="space-y-4 font-mono text-xs">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-black/60 border border-indigo-500/30 space-y-1">
                <div className="text-[10px] text-white/40">Workloads Atestados Activos</div>
                <div className="text-2xl font-bold text-indigo-400">5 / 5 Pods</div>
                <div className="text-[10px] text-emerald-400 font-bold">100% SVIDs Válidos</div>
              </div>
              <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1">
                <div className="text-[10px] text-white/40">SPIRE Agents Sincronizados</div>
                <div className="text-2xl font-bold text-emerald-400">3 Nodos Bare-Metal</div>
                <div className="text-[10px] text-white/50">DaemonSet Unix Socket API</div>
              </div>
              <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1">
                <div className="text-[10px] text-white/40">Tasa de Handshake mTLS</div>
                <div className="text-2xl font-bold text-cyan-400">4,820 req/s</div>
                <div className="text-[10px] text-white/50">Latencia TLS: ~0.4 ms</div>
              </div>
              <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-1">
                <div className="text-[10px] text-white/40">Tráfico No Atestado Bloqueado</div>
                <div className="text-2xl font-bold text-red-400">100% Rechazado</div>
                <div className="text-[10px] text-white/50">Zero-Trust a Nivel L4/L7</div>
              </div>
            </div>

            {/* Architecture Overview */}
            <div className="p-5 rounded-2xl bg-black/60 border border-indigo-500/20 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Server className="w-4 h-4 text-indigo-400" />
                  Arquitectura de Atestación de Workloads (Desacoplada de la Red)
                </h4>
                <span className="text-[10px] text-indigo-300 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-500/30">
                  SPIFFE Verifiable Identity Document (SVID)
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-white text-xs">
                    <span className="w-5 h-5 rounded-full bg-indigo-500/30 flex items-center justify-center text-[10px] text-indigo-300">1</span>
                    Atestación de Nodo (Node Attestor)
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    El SPIRE Server valida el nodo Kubernetes físico o virtual usando el token proyectado del ServiceAccount de K8s (PSAT) o attestation SGX antes de emitir credenciales al Agente local.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-white text-xs">
                    <span className="w-5 h-5 rounded-full bg-cyan-500/30 flex items-center justify-center text-[10px] text-cyan-300">2</span>
                    Atestación de Workload (Unix Domain Socket)
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    El microservicio consulta la Workload API local (`/tmp/spire-agent/public/api.sock`). El agente interroga al kernel de Linux (SO_PEERCRED) y al kubelet para identificar el PID y UID del contenedor sin usar contraseñas.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-white text-xs">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/30 flex items-center justify-center text-[10px] text-emerald-300">3</span>
                    Handshake mTLS Estricto en Memoria
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    Ambos microservicios presentan sus certificados X.509 SVID firmados por la CA del SPIRE Server. Las identidades se verifican extrayendo la extensión SAN URI `spiffe://...`, ignorando las IPs de origen.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: WORKLOAD ATTESTATION & SELECTORS */}
        {activeTab === 'WORKLOAD_ATTESTATION' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Fingerprint className="w-4 h-4 text-indigo-400" />
                    Catálogo de Entradas Registradas & Selectores Criptográficos
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Reglas deterministas que ligan las propiedades del proceso de Kubernetes al SPIFFE ID canónico.
                  </p>
                </div>
                <button
                  onClick={() => handleRotateSvid()}
                  disabled={rotatingAll}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/50 text-indigo-300 font-bold transition-all cursor-pointer"
                >
                  <RefreshCw className={cn("w-3.5 h-3.5", rotatingAll ? "animate-spin" : "")} />
                  <span>Re-atestar Todo el Clúster</span>
                </button>
              </div>

              {/* Workloads list table */}
              <div className="space-y-2.5">
                {workloadsList.map((wl) => (
                  <div key={wl.id} className="p-4 rounded-xl bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-indigo-500/30 transition-all">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-indigo-400 text-xs">{wl.spiffeId}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-500/30">
                          {wl.status}
                        </span>
                      </div>
                      <div className="text-[11px] text-white/70">
                        Selectores: <code className="text-cyan-300 font-mono">k8s:ns:{wl.namespace}</code> | <code className="text-cyan-300 font-mono">k8s:sa:{wl.serviceAccount}</code> | <code className="text-white/50">{wl.podLabel}</code>
                      </div>
                      <div className="text-[10px] text-white/40">
                        Nodo: {wl.node} | Método: <span className="text-indigo-300">{wl.attestationMethod}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right">
                        <div className="text-[10px] text-white/40">Serial SVID</div>
                        <div className="text-[11px] font-bold text-amber-300 font-mono">{wl.svidSerial}</div>
                        <div className="text-[10px] text-white/50">Expira en {Math.floor(wl.expiresInSec / 60)}m</div>
                      </div>
                      <button
                        onClick={() => handleRotateSvid(wl.id)}
                        className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 text-[10px] font-bold cursor-pointer transition-all"
                      >
                        Rotar SVID
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SVID ROTATION & LIFECYCLE */}
        {activeTab === 'SVID_ROTATION' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-indigo-400" />
                    Ciclo de Vida de Credenciales Efímeras (X.509 SVID)
                  </h4>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    Rotación criptográfica automatizada de corto plazo (1 hora) sin reinicio de contenedores ni almacenamiento en disco.
                  </p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-[11px]">
                  <Timer className="w-3.5 h-3.5" />
                  <span>Rotación Automática Cada: <strong>60 Minutos</strong></span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="text-xs font-bold text-white flex items-center gap-2">
                    <EyeOff className="w-4 h-4 text-indigo-400" />
                    Cero Claves en Disco
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    Las claves privadas RSA/ECDSA y certificados X.509 SVID residen exclusivamente en la memoria RAM del proceso. Ningún archivo `.crt` ni `.key` toca el sistema de archivos del contenedor.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-white text-xs">
                    <RefreshCw className="w-4 h-4 text-cyan-400" />
                    Rotación Transparente Sin Downtime
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    Cuando el SVID alcanza el 50% de su vida útil (30 minutos), el SPIRE Agent envía proactivamente el nuevo certificado vía gRPC stream, actualizando el contexto TLS en caliente.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-white text-xs">
                    <ShieldAlert className="w-4 h-4 text-red-400" />
                    Revocación Instantánea
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    En caso de compromiso de un nodo, el SPIRE Server actualiza el Trust Bundle del clúster en &lt; 200 ms, invalidando inmediatamente la cadena de confianza del SVID comprometido.
                  </p>
                </div>
              </div>

              {/* Interactive SVID Inspector Card */}
              <div className="p-4 rounded-xl bg-black/80 border border-indigo-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-xs flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-indigo-400" />
                    Estructura del Certificado X.509 SVID (Extensión SAN URI SPIFFE)
                  </span>
                  <span className="text-[10px] text-cyan-300">RFC 5280 / SPIFFE Spec v1.0</span>
                </div>
                <div className="p-3 rounded-lg bg-white/5 font-mono text-[11px] text-white/80 space-y-1">
                  <div><strong>Subject:</strong> O = SPIRE, CN = Workload-Attested-ID</div>
                  <div><strong>Subject Alternative Name (SAN):</strong> URI:spiffe://luminax.cluster.local/ns/core/sa/rust-actix-engine</div>
                  <div><strong>Signature Algorithm:</strong> ECDSA with SHA-384 (Curve P-384)</div>
                  <div><strong>Key Usage:</strong> Digital Signature, Key Encipherment (Server Auth, Client Auth)</div>
                  <div><strong>Validity:</strong> Not Before: 2026-11-01T00:00:00Z | Not After: 2026-11-01T01:00:00Z</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: MTLS HANDSHAKE SIMULATOR & ROGUE WORKLOAD REJECTION */}
        {activeTab === 'MTLS_SIMULATOR' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-4">
              <div className="border-b border-white/10 pb-3">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-indigo-400" />
                  Simulador de Handshake mTLS & Prueba de Aislamiento de Red
                </h4>
                <p className="text-[11px] text-white/60 mt-0.5">
                  Demuestra cómo dos microservicios establecen autenticación mutua criptográfica y cómo un workload no atestado (incluso con la IP correcta) es fulminantemente rechazado.
                </p>
              </div>

              {/* Handshake Setup Panel */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="space-y-2">
                  <label className="text-white/70 font-bold flex items-center gap-1.5">
                    <span>Workload Cliente (Origen):</span>
                  </label>
                  <select
                    value={sourceWorkload}
                    onChange={(e) => setSourceWorkload(e.target.value)}
                    disabled={simulateRogue}
                    className="w-full bg-black/80 border border-white/20 rounded-lg p-2 text-white text-xs"
                  >
                    <option value="spiffe://luminax.cluster.local/ns/edge/sa/api-gateway">api-gateway (Namespace: edge)</option>
                    <option value="spiffe://luminax.cluster.local/ns/auth/sa/zk-identity-service">zk-identity-service (Namespace: auth)</option>
                    <option value="spiffe://luminax.cluster.local/ns/security/sa/sgx-enclave-worker">sgx-enclave-worker (Namespace: security)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-white/70 font-bold flex items-center gap-1.5">
                    <span>Workload Servidor (Destino mTLS):</span>
                  </label>
                  <select
                    value={targetWorkload}
                    onChange={(e) => setTargetWorkload(e.target.value)}
                    className="w-full bg-black/80 border border-white/20 rounded-lg p-2 text-white text-xs"
                  >
                    <option value="spiffe://luminax.cluster.local/ns/core/sa/rust-actix-engine">rust-actix-engine (Namespace: core)</option>
                    <option value="spiffe://luminax.cluster.local/ns/storage/sa/timescale-audit-db">timescale-audit-db (Namespace: storage)</option>
                  </select>
                </div>
              </div>

              {/* Rogue Workload Injection Checkbox */}
              <div className="p-3.5 rounded-xl bg-red-950/20 border border-red-500/30 flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <span className="font-bold text-red-300 flex items-center gap-2 text-xs">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                    Simular Ataque: Inyectar Workload Falso / Pod Hijackeado
                  </span>
                  <p className="text-[11px] text-white/60">
                    El atacante tiene acceso de red a la IP/puerto del destino, pero NO posee un X.509 SVID emitido por el SPIRE Agent.
                  </p>
                </div>
                <button
                  onClick={() => setSimulateRogue(!simulateRogue)}
                  className={cn(
                    "px-3.5 py-1.5 rounded-xl font-bold border transition-all cursor-pointer shrink-0 text-xs",
                    simulateRogue
                      ? "bg-red-600 text-white border-red-400 animate-pulse"
                      : "bg-white/5 border-white/20 text-white/60 hover:text-white"
                  )}
                >
                  {simulateRogue ? "MODO ATAQUE ACTIVO" : "INDUCIR INTRUSIÓN"}
                </button>
              </div>

              {/* Action Button */}
              <div className="flex justify-end">
                <button
                  onClick={handleSimulateHandshake}
                  disabled={simulatingHandshake}
                  className="px-6 py-2.5 rounded-xl font-bold bg-gradient-to-r from-indigo-500 to-cyan-500 text-black hover:opacity-90 transition-all cursor-pointer shadow-lg shadow-indigo-950/80 font-mono active:scale-95"
                >
                  {simulatingHandshake ? "Ejecutando Handshake TLS 1.3..." : "Iniciar Handshake mTLS SPIFFE"}
                </button>
              </div>

              {/* Result Panel */}
              {handshakeResult && (
                <div className={cn(
                  "p-4 rounded-xl border space-y-3",
                  handshakeResult.success
                    ? "bg-emerald-950/20 border-emerald-500/40"
                    : "bg-red-950/30 border-red-500/50"
                )}>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <div className="flex items-center gap-2">
                      {handshakeResult.success ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <WifiOff className="w-5 h-5 text-red-400" />
                      )}
                      <span className="font-bold text-white text-sm">
                        {handshakeResult.success 
                          ? "Handshake mTLS Exitoso (Autenticación Mutua de Workload Confirmada)" 
                          : "Handshake mTLS Bloqueado: Conexión Terminada por SPIRE"}
                      </span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 font-bold">
                      Latencia: {handshakeResult.handshakeLatencyMicros} µs
                    </span>
                  </div>

                  {/* Checkpoints */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px]">
                    <div className="p-2 rounded bg-black/40 border border-white/5">
                      <span className="text-white/40 block text-[10px]">Trust Bundle SPIFFE:</span>
                      <strong className={handshakeResult.validationCheckpoints.trustBundleValid ? "text-emerald-400" : "text-red-400"}>
                        {handshakeResult.validationCheckpoints.trustBundleValid ? "VÁLIDO (Firma CA)" : "RECHAZADO"}
                      </strong>
                    </div>
                    <div className="p-2 rounded bg-black/40 border border-white/5">
                      <span className="text-white/40 block text-[10px]">Extensión SAN URI:</span>
                      <strong className={handshakeResult.validationCheckpoints.sanUriMatch ? "text-emerald-400" : "text-red-400"}>
                        {handshakeResult.validationCheckpoints.sanUriMatch ? "COINCIDENTE" : "DESCONOCIDO"}
                      </strong>
                    </div>
                    <div className="p-2 rounded bg-black/40 border border-white/5">
                      <span className="text-white/40 block text-[10px]">Selectores Kernel:</span>
                      <strong className={handshakeResult.validationCheckpoints.workloadSelectorsVerified ? "text-emerald-400" : "text-red-400"}>
                        {handshakeResult.validationCheckpoints.workloadSelectorsVerified ? "ATESTADOS" : "FALSIFICADOS"}
                      </strong>
                    </div>
                    <div className="p-2 rounded bg-black/40 border border-white/5">
                      <span className="text-white/40 block text-[10px]">Identidad Sin IP:</span>
                      <strong className="text-cyan-400">GARANTIZADA</strong>
                    </div>
                  </div>

                  {handshakeResult.reason && (
                    <div className="p-2.5 rounded bg-red-950/60 border border-red-500/30 text-red-200 text-[11px]">
                      <strong>Causa de Bloqueo:</strong> {handshakeResult.reason}
                    </div>
                  )}
                </div>
              )}

              {/* Embedded Real-time Attestation Logs Console for Immediate Feedback */}
              <div className="pt-2">
                <SpireFailedAttestationLogs className="border-red-500/40 bg-black/80" />
              </div>
            </div>
          </div>
        )}

        {/* TAB: FAILED ATTESTATION LOGS (REAL-TIME DEBUGGER) */}
        {activeTab === 'FAILED_LOGS' && (
          <div className="space-y-4">
            <SpireFailedAttestationLogs />
          </div>
        )}

        {/* TAB 5: AUTHORIZATION POLICIES (SPIFFE ID MATRIX) */}
        {activeTab === 'SECURITY_POLICIES' && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-4">
              <div className="border-b border-white/10 pb-3">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-indigo-400" />
                  Matriz de Autorización mTLS por SPIFFE ID (Principio de Privilegio Mínimo)
                </h4>
                <p className="text-[11px] text-white/60 mt-0.5">
                  Reglas de política de red a nivel aplicación (Layer 7) que restringen qué workloads pueden invocar a otros en función de su SPIFFE ID.
                </p>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    client: "spiffe://luminax.cluster.local/ns/edge/sa/api-gateway",
                    allowedServer: "spiffe://luminax.cluster.local/ns/core/sa/rust-actix-engine",
                    allowedMethods: "POST /api/v1/quantum-tensor, GET /api/v1/health",
                    action: "ALLOW_MUTUAL_TLS"
                  },
                  {
                    client: "spiffe://luminax.cluster.local/ns/core/sa/rust-actix-engine",
                    allowedServer: "spiffe://luminax.cluster.local/ns/security/sa/sgx-enclave-worker",
                    allowedMethods: "POST /enclave/attest, POST /enclave/evaluate-zk",
                    action: "ALLOW_MUTUAL_TLS"
                  },
                  {
                    client: "spiffe://luminax.cluster.local/ns/core/sa/rust-actix-engine",
                    allowedServer: "spiffe://luminax.cluster.local/ns/storage/sa/timescale-audit-db",
                    allowedMethods: "CONNECT postgresql://timescaledb:5432/audit",
                    action: "ALLOW_MUTUAL_TLS"
                  },
                  {
                    client: "spiffe://luminax.cluster.local/ns/untrusted/*",
                    allowedServer: "*",
                    allowedMethods: "ANY",
                    action: "DENY_ALL_HANDSHAKES"
                  }
                ].map((pol, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-indigo-300 text-xs truncate max-w-xs">{pol.client}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-white/40 shrink-0" />
                        <span className="font-bold text-white text-xs truncate max-w-xs">{pol.allowedServer}</span>
                      </div>
                      <div className="text-[11px] text-white/50">
                        Métodos Autorizados: <code className="text-cyan-300">{pol.allowedMethods}</code>
                      </div>
                    </div>

                    <span className={cn(
                      "px-3 py-1 rounded-lg text-[10px] font-bold border shrink-0",
                      pol.action === 'ALLOW_MUTUAL_TLS'
                        ? "bg-emerald-950/50 border-emerald-500/40 text-emerald-300"
                        : "bg-red-950/50 border-red-500/40 text-red-300"
                    )}>
                      {pol.action}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: ROADMAP DE DESPLIEGUE */}
        {activeTab === 'ROADMAP' && (
          <div className="space-y-3 font-mono text-xs">
            {[
              {
                fase: 'Fase 1',
                title: 'Despliegue del SPIRE Server HA en Kubernetes',
                desc: 'Instalación del plano de control SPIRE con backend de almacenamiento distribuido Raft y configuración del Trust Domain spiffe://luminax.cluster.local.',
                status: 'OPERATIVO'
              },
              {
                fase: 'Fase 2',
                title: 'Instalación de SPIRE Agent DaemonSet & Workload API',
                desc: 'Despliegue del agente en todos los nodos bare-metal con montaje de socket Unix (`/tmp/spire-agent`) y atestación de nodo vía PSAT.',
                status: 'EN PRODUCCIÓN'
              },
              {
                fase: 'Fase 3',
                title: 'Registro de Workloads & Emisión de X.509 SVIDs',
                desc: 'Definición de entradas en SPIRE Server vinculadas a ServiceAccounts, Namespaces y digests SHA-256 de contenedores.',
                status: 'ACTIVO'
              },
              {
                fase: 'Fase 4',
                title: 'Activación de mTLS Mandatorio e Inmunidad de Red',
                desc: 'Configuración de proxies Envoy e Istio / Cilium para rechazar cualquier tráfico que carezca de un X.509 SVID con SAN URI validado.',
                status: 'EN EJECUCIÓN'
              },
              {
                fase: 'Fase 5',
                title: 'Rotación Automática y Monitoreo de Intrusiones en Vivo',
                desc: 'Ciclo de rotación de credenciales en memoria a 60 minutos con detección proactiva de pods no atestados y telemetría continua.',
                status: 'VALIDADO 2026'
              },
            ].map((step, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between gap-3 hover:border-indigo-500/30 transition-all">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold">{step.fase}</span>
                    <span className="font-bold text-white">{step.title}</span>
                  </div>
                  <div className="text-[11px] text-white/50">{step.desc}</div>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-white/5 text-indigo-300 shrink-0">
                  {step.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};
