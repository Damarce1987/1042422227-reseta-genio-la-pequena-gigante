import React, { useState, useEffect, useCallback } from 'react';
import {
  ShieldAlert,
  Search,
  RefreshCw,
  ExternalLink,
  CheckSquare,
  Square,
  Server,
  Layers,
  Database,
  Lock,
  Cpu,
  AlertTriangle,
  FileText,
  FlaskConical,
  Terminal,
  Flame,
  EyeOff,
  KeyRound
} from 'lucide-react';
import { cn } from '../lib/utils';
import { CryptoEd25519AndUblLab } from './CryptoEd25519AndUblLab';

// =========================================================================
// TYPES
// =========================================================================

interface SolanaClusterLive {
  rpcEndpoint: string;
  healthy: boolean;
  solanaCoreVersion: string | null;
  epoch: number | null;
  absoluteSlot: number | null;
  blockHeight: number | null;
  transactionCount: number | null;
  liveTps: number | null;
  latencyMs: number;
  checkedAt: string;
  error: string | null;
}

interface SolanaInspectResult {
  queryType: 'ACCOUNT_ADDRESS' | 'TRANSACTION_SIGNATURE';
  target: string;
  explorerUrl: string;
  foundOnChain: boolean;
  slot: number | null;
  latencyMs: number;
  checkedAt: string;
  lamports?: number | null;
  solBalance?: number | null;
  executable?: boolean | null;
  ownerProgram?: string | null;
  dataSpaceBytes?: number | null;
  confirmationStatus?: string | null;
  err?: unknown;
}

interface SimNode {
  id: string;
  name: string;
  region: string;
  visibilityState: 'NULL_VOID' | 'EPHEMERAL_MANIFEST' | 'VANISHED';
  ttlSeconds: number;
  shardsCount: number;
}

interface ReviewFinding {
  id: string;
  title: string;
  status: 'NO_VERIFICADO' | 'DISEÑO_INCOMPLETO' | 'SIMULADO_EN_UI';
  repoEvidence: string;
  technicalGap: string;
  requiredAction: string;
}

const REVIEW_FINDINGS: ReviewFinding[] = [
  {
    id: 'ARCH-01',
    title: 'Programa sobre Solana vs. Cadena propia',
    status: 'NO_VERIFICADO',
    repoEvidence: '0 archivos *.rs, Anchor.toml, Cargo.toml ni código de validadores o consenso en este repositorio.',
    technicalGap: 'Llamar "cadena nativa" a un protocolo sobre Solana induce a confusión. La descripción no distingue si opera como programa Anchor/BPF o como fork independiente.',
    requiredAction: 'Confirmar modelo arquitectónico y aportar Program ID en Mainnet/Devnet (o repositorio de validadores si es cadena propia).'
  },
  {
    id: 'PRIV-02',
    title: 'Privacidad vs. metadatos públicos de red',
    status: 'DISEÑO_INCOMPLETO',
    repoEvidence: 'Solo existe consulta JSON-RPC pública a api.mainnet-beta.solana.com desde server.ts.',
    technicalGap: 'Una prueba ZK no oculta direcciones remitente/destinatario, marcas de tiempo, tamaños de carga, tarifas ni patrones de consulta RPC.',
    requiredAction: 'Definir modelo de amenaza explícito de metadatos on-chain, capa de transporte/RPC y qué información permanece observable.'
  },
  {
    id: 'PERS-03',
    title: '"Cero persistencia" vs. ledger inmutable',
    status: 'DISEÑO_INCOMPLETO',
    repoEvidence: 'No existe motor de almacenamiento cifrado off-chain ni política de borrado criptográfico para LuminaOfSol.',
    technicalGap: 'Un ledger replicado inmutable contradice la afirmación literal de "cero persistencia" si no se separa estado público, ciphertext y claves.',
    requiredAction: 'Publicar matriz de persistencia separando hashes/compromisos on-chain, ciphertext off-chain, claves efímeras y retención de logs.'
  },
  {
    id: 'SHRD-04',
    title: 'Ephemeral Data Shards',
    status: 'SIMULADO_EN_UI',
    repoEvidence: 'Solo existían objetos en useState de React con un setInterval que restaba TTL visualmente.',
    technicalGap: 'Tratado como nombre de diseño sin especificación de ubicación, distribución, control de acceso, TTL real, revocación, respaldos ni purga en logs.',
    requiredAction: 'Redactar especificación técnica formal de fragmentación, custodia, revocación y límites de memoria antes de implementar.'
  },
  {
    id: 'HS-05',
    title: 'Stealth-Mirror Handshake',
    status: 'SIMULADO_EN_UI',
    repoEvidence: 'La función previa ejecutaba setTimeout(700ms) + Math.random() para generar cadenas con formato 0x...; no existe Kyber-1024 ni ChaCha20.',
    technicalGap: 'No debe emplearse criptografía propietaria ni etiquetas poscuánticas no implementadas.',
    requiredAction: 'Sustituir por protocolo estándar documentado: Ed25519 (autenticación) + X25519 (KE) + HKDF + AEAD (AES-256-GCM o ChaCha20-Poly1305) con nonces, anti-replay, rotación y revocación.'
  },
  {
    id: 'ZK-06',
    title: 'Clústeres ZK y cliente Rust/WASM',
    status: 'NO_VERIFICADO',
    repoEvidence: '0 archivos *.circom, *.zkey o vkey*.json. Sí existe un módulo WebAssembly 1.0 real (wasmPayloadSanitizer.ts), pero únicamente sanea bytes/payloads XSS.',
    technicalGap: 'Faltan sistema de pruebas, circuitos, supuestos de confianza, versión de VK y límites de recursos. El cliente WASM nunca es raíz de confianza.',
    requiredAction: 'Mover toda validación crítica al servidor o al verificador on-chain y versionar circuitos, trusted setup (si aplica) y verification key.'
  }
];

const PERSISTENCE_MATRIX = [
  {
    layer: 'Estado público on-chain (Solana)',
    currentState: 'No desplegado',
    persistence: 'Permanente / replicado',
    note: 'Solo debería almacenar compromisos, hashes o estados verificables; nunca datos personales ni secretos en texto plano.'
  },
  {
    layer: 'Metadatos de red y RPC',
    currentState: 'Activos en llamadas JSON-RPC',
    persistence: 'Depende del proveedor RPC',
    note: 'IP, frecuencia de consulta, slot consultado y firmas visibles incluso si el contenido está cifrado.'
  },
  {
    layer: 'Ciphertext off-chain ("shards")',
    currentState: 'No implementado',
    persistence: 'Configurable por TTL',
    note: 'Requiere definir almacenamiento físico, replicación, backups y eliminación verificable.'
  },
  {
    layer: 'Claves de cifrado y sesión',
    currentState: 'No implementado para LuminaOfSol',
    persistence: 'Efímeras / HSM o enclave',
    note: 'Sin rotación, revocación y gestión de claves definida, el "borrado criptográfico" no es auditable.'
  },
  {
    layer: 'Logs de servidor y cliente',
    currentState: 'Sanitización Wasm activa en /api',
    persistence: 'Temporal / plataforma',
    note: 'Los encabezados y errores HTTP deben excluirse de payloads sensibles para evitar fugas secundarias.'
  },
  {
    layer: 'Firestore (otros módulos del workspace)',
    currentState: 'Operativo (ABAC)',
    persistence: 'Persistente en Cloud Firestore',
    note: 'Usado en módulos de gobernanza y auditoría estratégica, no por el prototipo LuminaOfSol.'
  }
];

const INITIAL_CHECKLIST = [
  {
    id: 'chk-1',
    label: 'Definición explícita: ¿programa sobre Solana o cadena propia con validadores propios?',
    detail: 'Determina el perímetro completo de auditoría y los supuestos de consenso.'
  },
  {
    id: 'chk-2',
    label: 'Dirección del programa (Program ID) o transacción de inicialización y slot en Solana',
    detail: 'Permite verificar estado ejecutable, owner y código desplegado mediante RPC.'
  },
  {
    id: 'chk-3',
    label: 'Repositorio con código fuente (*.rs, Cargo.toml, Anchor.toml) y hash de build reproducible',
    detail: 'Sin artefactos fuente no existe auditoría de contratos posible.'
  },
  {
    id: 'chk-4',
    label: 'Estado de autoridad de actualización (upgrade authority) y controles de gobernanza',
    detail: 'Verifica si el programa es inmutable o actualizable por clave única / multisig.'
  },
  {
    id: 'chk-5',
    label: 'Esquemas de cuentas/PDAs, validaciones de firmante y límites contra estados obsoletos',
    detail: 'Cubre vectores de replay, sustitución de cuentas y desincronización de estado.'
  },
  {
    id: 'chk-6',
    label: 'Especificación de circuitos ZK, sistema de pruebas, supuestos de confianza y VK versionada',
    detail: 'Necesario antes de validar cualquier afirmación de privacidad o verificación off-chain.'
  },
  {
    id: 'chk-7',
    label: 'Flujo completo de claves estándar (Ed25519 / X25519 / HKDF / AEAD) y política de rotación',
    detail: 'Reemplaza "Stealth-Mirror" por primitivas revisadas por pares.'
  },
  {
    id: 'chk-8',
    label: 'Política de logs, backups, retención de metadatos RPC y pruebas de borrado criptográfico',
    detail: 'Reemplaza afirmaciones genéricas de "cero persistencia" por garantías comprobables.'
  }
];

export const LuminaOfSolBlockchainNetwork: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'CRYPTO_LAB' | 'REVIEW' | 'PERSISTENCE' | 'CHECKLIST' | 'SIMULATION'>('CRYPTO_LAB');

  // Real Solana Mainnet-Beta read-only state
  const [clusterLive, setClusterLive] = useState<SolanaClusterLive | null>(null);
  const [clusterLoading, setClusterLoading] = useState<boolean>(false);
  const [clusterError, setClusterError] = useState<string | null>(null);

  const [inspectInput, setInspectInput] = useState<string>('');
  const [inspectLoading, setInspectLoading] = useState<boolean>(false);
  const [inspectError, setInspectError] = useState<string | null>(null);
  const [inspectResult, setInspectResult] = useState<SolanaInspectResult | null>(null);

  // Audit checklist local state
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  // Isolated UI-only concept simulation state (clearly labeled as NOT real crypto)
  const [simNodes, setSimNodes] = useState<SimNode[]>([
    { id: 'SIM-NODE-01', name: 'Nodo conceptual Alpha', region: 'Referencia local', visibilityState: 'EPHEMERAL_MANIFEST', ttlSeconds: 12, shardsCount: 64 },
    { id: 'SIM-NODE-02', name: 'Nodo conceptual Beta', region: 'Referencia local', visibilityState: 'NULL_VOID', ttlSeconds: 15, shardsCount: 48 },
    { id: 'SIM-NODE-03', name: 'Nodo conceptual Gamma', region: 'Referencia local', visibilityState: 'NULL_VOID', ttlSeconds: 8, shardsCount: 32 },
    { id: 'SIM-NODE-04', name: 'Sonda externa (demo)', region: 'No confiable', visibilityState: 'VANISHED', ttlSeconds: 0, shardsCount: 0 }
  ]);
  const [simLog, setSimLog] = useState<string[]>([
    'Modo demo local cargado en memoria de React. No ejecuta handshakes criptográficos ni tráfico de red.'
  ]);

  const fetchClusterStatus = useCallback(async () => {
    setClusterLoading(true);
    setClusterError(null);
    try {
      const res = await fetch('/api/verifiable-audit/live');
      const data = await res.json();
      if (!res.ok || !data?.snapshot?.solana) {
        throw new Error(data?.error || 'No se pudo consultar Solana Mainnet-Beta.');
      }
      setClusterLive(data.snapshot.solana as SolanaClusterLive);
    } catch (err) {
      setClusterError(err instanceof Error ? err.message : 'Error consultando telemetría Solana.');
    } finally {
      setClusterLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchClusterStatus();
  }, [fetchClusterStatus]);

  const handleInspectSolana = async (e?: React.FormEvent, overrideTarget?: string) => {
    if (e) e.preventDefault();
    const target = (overrideTarget ?? inspectInput).trim();
    if (!target) {
      setInspectError('Ingresa una dirección de cuenta, Program ID o firma de transacción Solana.');
      return;
    }
    if (overrideTarget) setInspectInput(overrideTarget);
    setInspectLoading(true);
    setInspectError(null);
    setInspectResult(null);
    try {
      const res = await fetch('/api/verifiable-audit/solana/inspect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target })
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.error || 'Error inspeccionando entidad en Solana Mainnet-Beta.');
      }
      setInspectResult(data.result as SolanaInspectResult);
    } catch (err) {
      setInspectError(err instanceof Error ? err.message : 'No fue posible consultar la red Solana.');
    } finally {
      setInspectLoading(false);
    }
  };

  const toggleCheck = (id: string) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const checkedCount = INITIAL_CHECKLIST.filter(item => checkedItems[item.id]).length;

  const handleSimPurge = () => {
    setSimNodes(prev =>
      prev.map(n => (n.id === 'SIM-NODE-04' ? { ...n, visibilityState: 'VANISHED', shardsCount: 0, ttlSeconds: 0 } : n))
    );
    setSimLog(prev => [
      `[${new Date().toLocaleTimeString()}] SIMULACIÓN UI: estado React de SIM-NODE-04 cambiado a VANISHED (0 bytes reales purgados).`,
      ...prev.slice(0, 5)
    ]);
  };

  const handleSimToggle = () => {
    setSimNodes(prev =>
      prev.map(n =>
        n.id === 'SIM-NODE-01'
          ? {
              ...n,
              visibilityState: n.visibilityState === 'EPHEMERAL_MANIFEST' ? 'NULL_VOID' : 'EPHEMERAL_MANIFEST'
            }
          : n
      )
    );
    setSimLog(prev => [
      `[${new Date().toLocaleTimeString()}] SIMULACIÓN UI: visibilidad local de SIM-NODE-01 alternada (sin prueba ZK real).`,
      ...prev.slice(0, 5)
    ]);
  };

  return (
    <div
      id="luminaofsol-blockchain-container"
      className="w-full rounded-2xl p-5 sm:p-6 bg-zinc-950 border border-white/10 font-mono space-y-6 text-zinc-100"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-white/10">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-amber-300 font-semibold">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>Prototipo de interfaz · Sin contrato Solana ni circuitos ZK desplegados</span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            LuminaOfSol — Revisión Técnica &amp; Inspector Solana
          </h3>
          <p className="text-xs text-zinc-400 max-w-3xl leading-relaxed">
            Este repositorio no contiene archivos Rust/Solana (<span className="text-zinc-200">*.rs</span>, <span className="text-zinc-200">Anchor.toml</span>, <span className="text-zinc-200">Cargo.toml</span>), circuitos ZK (<span className="text-zinc-200">*.circom</span>, <span className="text-zinc-200">*.zkey</span>, <span className="text-zinc-200">vkey</span>) ni dirección de programa desplegada. Las etiquetas previas de “Immutable Void”, “Null-State 100%” y “Kyber-1024” fueron retiradas por no corresponder a código verificable.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 shrink-0 text-right">
          <div className="px-3 py-2 border border-white/10 rounded-lg bg-zinc-900/60">
            <div className="text-[10px] text-zinc-400 uppercase">Contratos / ZK</div>
            <div className="text-sm font-bold text-amber-300 tabular-nums">0 archivos</div>
          </div>
          <div className="px-3 py-2 border border-white/10 rounded-lg bg-zinc-900/60">
            <div className="text-[10px] text-zinc-400 uppercase">Checklist auditoría</div>
            <div className="text-sm font-bold text-white tabular-nums">
              {checkedCount} / {INITIAL_CHECKLIST.length}
            </div>
          </div>
        </div>
      </div>

      {/* Capability Reality Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div className="p-3 rounded-lg border border-emerald-500/25 bg-emerald-950/15 space-y-1">
          <div className="flex items-center gap-1.5 text-emerald-300 font-semibold text-[11px] uppercase">
            <Server className="w-3.5 h-3.5" />
            <span>Implementado (Real)</span>
          </div>
          <div className="text-white font-semibold">Solana Mainnet-Beta RPC</div>
          <div className="text-[11px] text-zinc-400">Lectura de slot, época, TPS, cuenta, ejecutable y firma.</div>
        </div>

        <div className="p-3 rounded-lg border border-emerald-500/25 bg-emerald-950/15 space-y-1">
          <div className="flex items-center gap-1.5 text-emerald-300 font-semibold text-[11px] uppercase">
            <Cpu className="w-3.5 h-3.5" />
            <span>Implementado (Parcial)</span>
          </div>
          <div className="text-white font-semibold">Sanitizador WebAssembly 1.0</div>
          <div className="text-[11px] text-zinc-400">Sanea bytes/payloads en /api y UI; no es raíz de confianza.</div>
        </div>

        <div className="p-3 rounded-lg border border-amber-500/25 bg-amber-950/15 space-y-1">
          <div className="flex items-center gap-1.5 text-amber-300 font-semibold text-[11px] uppercase">
            <Lock className="w-3.5 h-3.5" />
            <span>Sin especificación</span>
          </div>
          <div className="text-white font-semibold">Stealth-Mirror &amp; Shards</div>
          <div className="text-[11px] text-zinc-400">Nombres de diseño sin protocolo estándar ni TTL real.</div>
        </div>

        <div className="p-3 rounded-lg border border-rose-500/25 bg-rose-950/15 space-y-1">
          <div className="flex items-center gap-1.5 text-rose-300 font-semibold text-[11px] uppercase">
            <Database className="w-3.5 h-3.5" />
            <span>Ausente en repo</span>
          </div>
          <div className="text-white font-semibold">Programa Rust &amp; Circuitos ZK</div>
          <div className="text-[11px] text-zinc-400">Pendiente Program ID, tx de init, .rs, .circom y VK.</div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'CRYPTO_LAB', label: 'Ed25519 · UBL · .sol · ZKP', icon: KeyRound },
            { id: 'REVIEW', label: 'Revisión Técnica & RPC', icon: FileText },
            { id: 'PERSISTENCE', label: 'Matriz de Persistencia', icon: Layers },
            { id: 'CHECKLIST', label: 'Checklist de Auditoría', icon: CheckSquare },
            { id: 'SIMULATION', label: 'Simulación UI (Demo)', icon: FlaskConical }
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer flex items-center gap-1.5',
                  active
                    ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                    : 'bg-transparent text-zinc-400 border-white/10 hover:text-white hover:border-white/25'
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
        <span className="text-[10px] text-zinc-500 uppercase">
          Solo datos verificables sin simulación en pestañas 1–4
        </span>
      </div>

      {/* ================================================================= */}
      {/* TAB 0: REAL ED25519, DIAN XML UBL 2.1, .sol/.rs & ZKP WORKBENCH   */}
      {/* ================================================================= */}
      {activeTab === 'CRYPTO_LAB' && <CryptoEd25519AndUblLab />}

      {/* ================================================================= */}
      {/* TAB 1: REVISIÓN TÉCNICA & INSPECTOR REAL SOLANA MAINNET-BETA      */}
      {/* ================================================================= */}
      {activeTab === 'REVIEW' && (
        <div className="space-y-6">
          {/* Real Solana Read-Only Inspector */}
          <div className="rounded-xl border border-white/10 bg-zinc-900/40 p-4 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Search className="w-4 h-4 text-emerald-400" />
                  <span>Inspector de solo lectura · Solana Mainnet-Beta RPC</span>
                </h4>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  Verifica en vivo cualquier dirección de programa (Program ID), cuenta o firma de transacción real. Ningún Program ID de LuminaOfSol está configurado todavía en el repositorio.
                </p>
              </div>
              <button
                onClick={fetchClusterStatus}
                disabled={clusterLoading}
                className="px-2.5 py-1.5 rounded-lg border border-white/15 text-[11px] text-zinc-200 hover:bg-white/5 flex items-center gap-1.5 cursor-pointer self-start shrink-0 disabled:opacity-50"
              >
                <RefreshCw className={cn('w-3.5 h-3.5', clusterLoading && 'animate-spin')} />
                <span>Actualizar nodo RPC</span>
              </button>
            </div>

            {/* Live cluster summary */}
            {clusterError && (
              <div className="p-2.5 rounded-lg border border-rose-500/30 bg-rose-950/20 text-[11px] text-rose-300">
                {clusterError}
              </div>
            )}

            {clusterLive && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 text-[11px]">
                <div className="p-2.5 rounded-lg bg-black/50 border border-white/5">
                  <div className="text-zinc-500 uppercase text-[10px]">Estado RPC</div>
                  <div className={cn('font-bold mt-0.5', clusterLive.healthy ? 'text-emerald-400' : 'text-rose-400')}>
                    {clusterLive.healthy ? 'CONECTADO' : 'NO DISPONIBLE'}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-black/50 border border-white/5">
                  <div className="text-zinc-500 uppercase text-[10px]">Slot actual</div>
                  <div className="font-bold text-white tabular-nums mt-0.5">
                    {clusterLive.absoluteSlot !== null ? clusterLive.absoluteSlot.toLocaleString('en-US') : '—'}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-black/50 border border-white/5">
                  <div className="text-zinc-500 uppercase text-[10px]">Época</div>
                  <div className="font-bold text-white tabular-nums mt-0.5">
                    {clusterLive.epoch !== null ? clusterLive.epoch : '—'}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-black/50 border border-white/5">
                  <div className="text-zinc-500 uppercase text-[10px]">TPS / Core</div>
                  <div className="font-bold text-white tabular-nums mt-0.5">
                    {clusterLive.liveTps !== null ? `${clusterLive.liveTps}` : '—'} · {clusterLive.solanaCoreVersion ?? '—'}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-black/50 border border-white/5">
                  <div className="text-zinc-500 uppercase text-[10px]">Latencia</div>
                  <div className="font-bold text-zinc-200 tabular-nums mt-0.5">{clusterLive.latencyMs} ms</div>
                </div>
              </div>
            )}

            {/* Inspect Form */}
            <form onSubmit={handleInspectSolana} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={inspectInput}
                onChange={e => setInspectInput(e.target.value)}
                placeholder="Pega Program ID (32–44 chars) o firma de transacción Solana (64–88 chars)..."
                className="flex-1 px-3 py-2 rounded-lg bg-black border border-white/15 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-zinc-300"
              />
              <button
                type="submit"
                disabled={inspectLoading}
                className="px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-bold cursor-pointer disabled:opacity-50 shrink-0"
              >
                {inspectLoading ? 'Consultando...' : 'Inspeccionar en Mainnet'}
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-2 text-[10px] text-zinc-500">
              <span>Referencia pública para probar RPC:</span>
              <button
                type="button"
                onClick={() => handleInspectSolana(undefined, 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA')}
                className="underline hover:text-zinc-300 cursor-pointer"
              >
                SPL Token Program
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleInspectSolana(undefined, 'BPFLoaderUpgradeab1e11111111111111111111111')}
                className="underline hover:text-zinc-300 cursor-pointer"
              >
                BPF Upgradeable Loader
              </button>
            </div>

            {inspectError && (
              <div className="p-2.5 rounded-lg border border-rose-500/30 bg-rose-950/20 text-[11px] text-rose-300">
                {inspectError}
              </div>
            )}

            {inspectResult && (
              <div className="p-3.5 rounded-lg border border-white/10 bg-black/70 space-y-2.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white uppercase">{inspectResult.queryType === 'ACCOUNT_ADDRESS' ? 'Cuenta / Programa' : 'Firma de Transacción'}</span>
                    <span className={cn('text-[11px] font-semibold', inspectResult.foundOnChain ? 'text-emerald-400' : 'text-amber-300')}>
                      {inspectResult.foundOnChain ? 'ENCONTRADO EN CADENA' : 'NO ENCONTRADO / VACÍO'}
                    </span>
                  </div>
                  <a
                    href={inspectResult.explorerUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-zinc-300 hover:text-white flex items-center gap-1 underline"
                  >
                    <span>Abrir en Solscan</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-[11px]">
                  <div>
                    <div className="text-zinc-500">Slot</div>
                    <div className="text-white font-semibold tabular-nums">
                      {inspectResult.slot !== null ? inspectResult.slot.toLocaleString('en-US') : '—'}
                    </div>
                  </div>
                  {inspectResult.queryType === 'ACCOUNT_ADDRESS' ? (
                    <>
                      <div>
                        <div className="text-zinc-500">¿Ejecutable (Programa)?</div>
                        <div className="text-white font-semibold">
                          {inspectResult.executable === null ? '—' : inspectResult.executable ? 'Sí (programa desplegado)' : 'No (wallet o cuenta de datos)'}
                        </div>
                      </div>
                      <div>
                        <div className="text-zinc-500">Balance SOL</div>
                        <div className="text-white font-semibold tabular-nums">
                          {inspectResult.solBalance !== null && inspectResult.solBalance !== undefined ? `${inspectResult.solBalance} SOL` : '—'}
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <div className="text-zinc-500">Owner Program</div>
                        <div className="text-zinc-200 break-all">{inspectResult.ownerProgram ?? '—'}</div>
                      </div>
                      <div>
                        <div className="text-zinc-500">Tamaño cuenta</div>
                        <div className="text-zinc-200 tabular-nums">
                          {inspectResult.dataSpaceBytes !== null && inspectResult.dataSpaceBytes !== undefined
                            ? `${inspectResult.dataSpaceBytes} bytes`
                            : '—'}
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <div className="text-zinc-500">Confirmación</div>
                        <div className="text-white font-semibold">{inspectResult.confirmationStatus ?? 'Sin confirmar'}</div>
                      </div>
                      <div>
                        <div className="text-zinc-500">Error de ejecución</div>
                        <div className="text-zinc-200">{inspectResult.err ? JSON.stringify(inspectResult.err) : 'Ninguno'}</div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 6 Review Findings */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-300" />
              <span>Hallazgos de la revisión técnica preliminar (contrastados con el repo)</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {REVIEW_FINDINGS.map(finding => (
                <div
                  key={finding.id}
                  className="p-4 rounded-xl border border-white/10 bg-zinc-900/35 space-y-2.5 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[10px] text-zinc-500">{finding.id}</div>
                        <div className="text-xs font-bold text-white">{finding.title}</div>
                      </div>
                      <span
                        className={cn(
                          'text-[10px] font-bold uppercase shrink-0',
                          finding.status === 'NO_VERIFICADO'
                            ? 'text-rose-300'
                            : finding.status === 'DISEÑO_INCOMPLETO'
                              ? 'text-amber-300'
                              : 'text-zinc-300'
                        )}
                      >
                        {finding.status.replace(/_/g, ' ')}
                      </span>
                    </div>

                    <div className="text-[11px] text-zinc-300 leading-relaxed">
                      <span className="text-zinc-500 font-semibold">Evidencia en repo: </span>
                      {finding.repoEvidence}
                    </div>
                    <div className="text-[11px] text-zinc-400 leading-relaxed">
                      <span className="text-zinc-500 font-semibold">Brecha: </span>
                      {finding.technicalGap}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/5 text-[11px] text-emerald-300/90 leading-relaxed">
                    <span className="text-zinc-500 font-semibold">Siguiente paso: </span>
                    {finding.requiredAction}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: MATRIZ DE PERSISTENCIA                                     */}
      {/* ================================================================= */}
      {activeTab === 'PERSISTENCE' && (
        <div className="space-y-4">
          <p className="text-xs text-zinc-400 leading-relaxed">
            Para evitar contradicciones entre “cero persistencia” y un ledger replicado inmutable, cada categoría de dato debe documentarse por separado según dónde vive realmente y si puede revocarse o eliminarse.
          </p>

          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-zinc-900/80 text-zinc-400 text-[10px] uppercase border-b border-white/10">
                  <th className="py-2.5 px-3 font-semibold">Capa de datos</th>
                  <th className="py-2.5 px-3 font-semibold">Estado actual en repo</th>
                  <th className="py-2.5 px-3 font-semibold">Persistencia</th>
                  <th className="py-2.5 px-3 font-semibold">Requisito de diseño</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {PERSISTENCE_MATRIX.map(row => (
                  <tr key={row.layer} className="bg-black/30">
                    <td className="py-3 px-3 font-semibold text-white align-top">{row.layer}</td>
                    <td className="py-3 px-3 text-amber-300 align-top">{row.currentState}</td>
                    <td className="py-3 px-3 text-zinc-300 align-top">{row.persistence}</td>
                    <td className="py-3 px-3 text-zinc-400 align-top leading-relaxed">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: CHECKLIST DE AUDITORÍA                                     */}
      {/* ================================================================= */}
      {activeTab === 'CHECKLIST' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-xs text-zinc-400">
              Evidencia mínima requerida para pasar de revisión de concepto a auditoría técnica verificable.
            </p>
            <span className="text-xs font-bold text-white tabular-nums shrink-0">
              {checkedCount} de {INITIAL_CHECKLIST.length} marcados
            </span>
          </div>

          <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-zinc-900/30">
            {INITIAL_CHECKLIST.map(item => {
              const checked = Boolean(checkedItems[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCheck(item.id)}
                  className="w-full text-left p-3.5 hover:bg-white/[0.03] transition-colors flex items-start gap-3 cursor-pointer"
                >
                  {checked ? (
                    <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-4 h-4 text-zinc-500 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-0.5">
                    <div className={cn('text-xs font-semibold', checked ? 'text-emerald-300 line-through' : 'text-white')}>
                      {item.label}
                    </div>
                    <div className="text-[11px] text-zinc-400">{item.detail}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 4: SIMULACIÓN UI (CONCEPTO AISLADO)                           */}
      {/* ================================================================= */}
      {activeTab === 'SIMULATION' && (
        <div className="space-y-4">
          <div className="p-3.5 rounded-xl border border-amber-500/30 bg-amber-950/15 text-xs text-amber-200 flex items-start gap-2.5">
            <FlaskConical className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold uppercase">Simulación visual local — sin criptografía ni red real</div>
              <p className="text-[11px] text-amber-200/80 mt-0.5">
                Estos nodos existen únicamente como objetos de React para explorar la idea de interfaz. No ejecutan pruebas ZK, ni Kyber, ni cifrado autenticado, ni autodestrucción en memoria.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleSimToggle}
              className="px-3 py-1.5 rounded-lg border border-white/15 bg-zinc-900 hover:bg-zinc-800 text-xs text-white cursor-pointer flex items-center gap-1.5"
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Alternar estado visual Nodo Alpha</span>
            </button>
            <button
              type="button"
              onClick={handleSimPurge}
              className="px-3 py-1.5 rounded-lg border border-rose-500/30 bg-rose-950/25 hover:bg-rose-950/40 text-xs text-rose-200 cursor-pointer flex items-center gap-1.5"
            >
              <Flame className="w-3.5 h-3.5" />
              <span>Simular cambio a VANISHED</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {simNodes.map(node => (
              <div key={node.id} className="p-3.5 rounded-xl border border-white/10 bg-black/50 space-y-2 text-[11px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-zinc-500 font-bold">{node.id}</span>
                  <span className="text-[10px] text-zinc-300">{node.visibilityState}</span>
                </div>
                <div className="text-xs font-bold text-white">{node.name}</div>
                <div className="text-zinc-500">{node.region}</div>
                <div className="pt-2 border-t border-white/5 space-y-1 text-zinc-400">
                  <div className="flex justify-between">
                    <span>Shards (UI):</span>
                    <span className="text-zinc-200 tabular-nums">{node.shardsCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>TTL (UI):</span>
                    <span className="text-zinc-200 tabular-nums">{node.ttlSeconds}s</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-white/10 bg-black/60 p-3 space-y-1.5 text-[11px]">
            <div className="flex items-center gap-1.5 text-zinc-400 uppercase text-[10px] font-semibold">
              <Terminal className="w-3.5 h-3.5" />
              <span>Registro local de eventos demo</span>
            </div>
            {simLog.map((line, i) => (
              <div key={i} className="text-zinc-400">
                {line}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
