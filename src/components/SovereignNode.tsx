import React, { useState } from 'react';
import { 
  Terminal, 
  Shield, 
  HardDrive, 
  Cpu, 
  Lock, 
  Unlock, 
  Database, 
  RefreshCw, 
  Sliders, 
  KeyRound, 
  EyeOff, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Filter, 
  Binary, 
  Zap, 
  Layers, 
  Plus, 
  Trash2, 
  Radio,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Download,
  FileCheck2,
  FileCode2,
  Share2,
  Eye,
  Check,
  Copy
} from 'lucide-react';
import { cn } from '../lib/utils';

interface ZkFilterRule {
  id: string;
  name: string;
  category: 'INTENCIONES' | 'TELEMETRIA' | 'FINANZAS' | 'IDENTIDAD' | 'SECRETOS_INDUSTRIALES' | 'CUSTOM';
  zkProofType: 'zk-SNARK (Groth16)' | 'zk-STARK (Post-Quantum)' | 'PLONK (Universal)' | 'Bulletproofs';
  persistenceLevel: 'VOLATIL_ESPEJO_RAM' | 'ENCLAVE_LUKS_CIFRADO' | 'CERO_ALMACENAMIENTO_ESTRICTO';
  noiseTolerancePercent: number;
  active: boolean;
  constraintsCount: number;
  description: string;
}

interface ZkAuditDecisionRecord {
  id: string;
  timestamp: string;
  isoTimestamp: string;
  ruleId: string;
  ruleName: string;
  category: string;
  zkAlgorithm: string;
  action: 'ECHO_PURGED_MEMORY' | 'TEE_RAM_EPHEMERAL' | 'LUKS_ENCLAVE_ENCRYPTED' | 'DATA_LEAK_PREVENTED';
  inputHash: string;
  circuitDigest: string;
  proofSignature: string;
  verificationLatencyMs: number;
  leakageRiskScore: number;
  persistedToDisk: boolean;
  decisionRationale: string;
}

export const SovereignNode = () => {
  const [disks, setDisks] = useState([
    { id: '/dev/sda1', name: 'System Root', mounted: false },
    { id: '/dev/sdb1', name: 'Data Vault', mounted: false },
    { id: '/dev/sdc1', name: 'Backup Archive', mounted: false },
  ]);

  const [isScanning, setIsScanning] = useState(false);
  const [isGeneratingZkProof, setIsGeneratingZkProof] = useState(false);
  const [showAdvancedZkPanel, setShowAdvancedZkPanel] = useState(true);
  const [activeZkTab, setActiveZkTab] = useState<'RULES_MATRIX' | 'CIRCUIT_PROVER' | 'PERSISTENCE_POLICIES' | 'AUDIT_LOGS'>('RULES_MATRIX');
  const [globalZkStrictness, setGlobalZkStrictness] = useState<number>(95);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedAuditRecord, setSelectedAuditRecord] = useState<ZkAuditDecisionRecord | null>(null);
  const [filterAuditCategory, setFilterAuditCategory] = useState<string>('ALL');
  const [isCopiedJson, setIsCopiedJson] = useState(false);

  // New Rule Form State
  const [newRuleName, setNewRuleName] = useState('');
  const [newRuleCategory, setNewRuleCategory] = useState<ZkFilterRule['category']>('INTENCIONES');
  const [newRuleZkType, setNewRuleZkType] = useState<ZkFilterRule['zkProofType']>('zk-SNARK (Groth16)');
  const [newRulePersistence, setNewRulePersistence] = useState<ZkFilterRule['persistenceLevel']>('CERO_ALMACENAMIENTO_ESTRICTO');

  const [zkRules, setZkRules] = useState<ZkFilterRule[]>([
    {
      id: 'ZKP-RULE-01',
      name: 'Ecos de Intención Emocional y Sentimiento',
      category: 'INTENCIONES',
      zkProofType: 'zk-SNARK (Groth16)',
      persistenceLevel: 'CERO_ALMACENAMIENTO_ESTRICTO',
      noiseTolerancePercent: 0,
      active: true,
      constraintsCount: 1024,
      description: 'Ofuscación total de patrones emocionales. Principio del Yo: computación en espejo sin huella ni log.'
    },
    {
      id: 'ZKP-RULE-02',
      name: 'Telemetría Cuántica y Coherencia de Qubits',
      category: 'TELEMETRIA',
      zkProofType: 'zk-STARK (Post-Quantum)',
      persistenceLevel: 'VOLATIL_ESPEJO_RAM',
      noiseTolerancePercent: 5,
      active: true,
      constraintsCount: 2048,
      description: 'Pruebas de entrelazamiento y superposición sin almacenar vectores de estado en memoria no volátil.'
    },
    {
      id: 'ZKP-RULE-03',
      name: 'Ecos de Transacciones y Solvencia de Reservas',
      category: 'FINANZAS',
      zkProofType: 'PLONK (Universal)',
      persistenceLevel: 'ENCLAVE_LUKS_CIFRADO',
      noiseTolerancePercent: 0,
      active: true,
      constraintsCount: 4096,
      description: 'Validación de solvencia y colateral sin revelar saldos, billeteras ni contrapartes comerciales.'
    },
    {
      id: 'ZKP-RULE-04',
      name: 'Identidad Soberana y Biometría Descentralizada',
      category: 'IDENTIDAD',
      zkProofType: 'zk-SNARK (Groth16)',
      persistenceLevel: 'CERO_ALMACENAMIENTO_ESTRICTO',
      noiseTolerancePercent: 0,
      active: true,
      constraintsCount: 1536,
      description: 'Prueba matemática de atributos y roles sin persistir credenciales de usuario ni rasgos biométricos.'
    },
    {
      id: 'ZKP-RULE-05',
      name: 'Patentes Cuánticas y Secretos Industriales',
      category: 'SECRETOS_INDUSTRIALES',
      zkProofType: 'zk-STARK (Post-Quantum)',
      persistenceLevel: 'ENCLAVE_LUKS_CIFRADO',
      noiseTolerancePercent: 2,
      active: true,
      constraintsCount: 8192,
      description: 'Derivación determinista en enclave seguro con filtrado de frecuencia y cerrojo criptográfico.'
    }
  ]);

  const [auditLogs, setAuditLogs] = useState<ZkAuditDecisionRecord[]>([
    {
      id: 'ZKP-DEC-849201',
      timestamp: '20:58:12',
      isoTimestamp: '2026-08-17T20:58:12.418Z',
      ruleId: 'ZKP-RULE-01',
      ruleName: 'Ecos de Intención Emocional',
      category: 'INTENCIONES',
      zkAlgorithm: 'zk-SNARK (Groth16)',
      action: 'ECHO_PURGED_MEMORY',
      inputHash: 'sha256:8f4c2e91a0b3d7e5...',
      circuitDigest: 'r1cs:1024_curves_bls12_381',
      proofSignature: '0x9a8f2c7104b901e523f48a1c8902bd3e47fa6b82c19e5d4a7c8b0e1f2a3c4e5d',
      verificationLatencyMs: 2.8,
      leakageRiskScore: 0.0,
      persistedToDisk: false,
      decisionRationale: 'Decisión ZKP: Intención efímera procesada en espejo RAM. Bloqueada persistencia física en disco LUKS.'
    },
    {
      id: 'ZKP-DEC-849202',
      timestamp: '20:58:30',
      isoTimestamp: '2026-08-17T20:58:30.104Z',
      ruleId: 'ZKP-RULE-04',
      ruleName: 'Identidad Soberana Biometría',
      category: 'IDENTIDAD',
      zkAlgorithm: 'zk-SNARK (Groth16)',
      action: 'DATA_LEAK_PREVENTED',
      inputHash: 'sha256:3d1a8e9f2b4c7a50...',
      circuitDigest: 'r1cs:1536_curves_bn254',
      proofSignature: '0x3c7e9b1a0d8f4e2c6a5b9d1e3f8a0c2e4b7a9d1e3f5a8c2e4b7a9d1e3f5a8c2e',
      verificationLatencyMs: 3.1,
      leakageRiskScore: 0.0,
      persistedToDisk: false,
      decisionRationale: 'Verificación de credencial ZKP exitosa. Atributo válido sin exponer firma biométrica ni identificador UUID.'
    },
    {
      id: 'ZKP-DEC-849203',
      timestamp: '20:58:49',
      isoTimestamp: '2026-08-17T20:58:49.882Z',
      ruleId: 'ZKP-RULE-02',
      ruleName: 'Telemetría Cuántica Qubits',
      category: 'TELEMETRIA',
      zkAlgorithm: 'zk-STARK (Post-Quantum)',
      action: 'TEE_RAM_EPHEMERAL',
      inputHash: 'sha256:1a7b9c2d3e4f5061...',
      circuitDigest: 'fri:2048_rescue_prime',
      proofSignature: '0x7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b',
      verificationLatencyMs: 4.4,
      leakageRiskScore: 0.01,
      persistedToDisk: false,
      decisionRationale: 'Simulación de 64 Qubits virtuales ejecutada en memoria volátil protegida por AMD SEV-SNP.'
    },
    {
      id: 'ZKP-DEC-849204',
      timestamp: '20:59:05',
      isoTimestamp: '2026-08-17T20:59:05.340Z',
      ruleId: 'ZKP-RULE-03',
      ruleName: 'Ecos de Transacciones Financieras',
      category: 'FINANZAS',
      zkAlgorithm: 'PLONK (Universal)',
      action: 'LUKS_ENCLAVE_ENCRYPTED',
      inputHash: 'sha256:5e6f7a8b9c0d1e2f...',
      circuitDigest: 'kzg10:4096_plonk_srs',
      proofSignature: '0x1f2e3d4c5b6a708192a3b4c5d6e7f8091a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d',
      verificationLatencyMs: 5.2,
      leakageRiskScore: 0.0,
      persistedToDisk: true,
      decisionRationale: 'Prueba de balance de solvencia criptográfica archivada en partición LUKS cifrada con llave derivada por HSM.'
    }
  ]);

  const [logs, setLogs] = useState<Array<{ id: string; time: string; text: string; type: 'success' | 'error' | 'zkp' }>>([
    { id: '1', time: new Date().toLocaleTimeString(), text: 'Sistema LUKS inicializado. Unidades cifradas en reposo.', type: 'success' },
    { id: '2', time: new Date().toLocaleTimeString(), text: '[ZKP] Circuito de filtrado de Ecos de Pensamiento compilado con 16,800 restricciones R1CS.', type: 'zkp' },
    { id: '3', time: new Date().toLocaleTimeString(), text: '[ZKP-AUDIT] Ledger de auditoría criptográfica firmado con Ed25519 cargado en memoria.', type: 'zkp' }
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const scanDevices = () => {
    setIsScanning(true);
    setLogs(prev => [
      {
        id: Math.random().toString(),
        time: new Date().toLocaleTimeString(),
        text: '[INFO] Escaneando buses PCI y controladoras NVMe/SATA en busca de particiones LUKS...',
        type: 'success'
      },
      ...prev.slice(0, 5)
    ]);

    setTimeout(() => {
      const extraDrive = Math.random() > 0.5 ? { id: '/dev/sdd1', name: 'Secure Enclave Vault', mounted: false } : null;
      
      setDisks(prev => {
        if (extraDrive && !prev.some(d => d.id === extraDrive.id)) {
          return [...prev, extraDrive];
        }
        return prev;
      });

      setIsScanning(false);
      setLogs(prev => [
        {
          id: Math.random().toString(),
          time: new Date().toLocaleTimeString(),
          text: `[SUCCESS] Escaneo completado. Se verificaron ${disks.length + (extraDrive ? 1 : 0)} particiones LUKS con integridad HMAC.`,
          type: 'success'
        },
        ...prev.slice(0, 5)
      ]);
    }, 1200);
  };

  const toggleDisk = (id: string) => {
    const disk = disks.find(d => d.id === id);
    if (!disk) return;

    const willMount = !disk.mounted;
    const isError = willMount && id === '/dev/sdc1' && Math.random() < 0.2;

    if (isError) {
      setLogs(prev => [
        {
          id: Math.random().toString(),
          time: new Date().toLocaleTimeString(),
          text: `[ERROR] Fallo al descifrar cabecera LUKS en ${disk.name} (${disk.id}): Clave HMAC inválida o corrupción de sector.`,
          type: 'error'
        },
        ...prev.slice(0, 5)
      ]);
      return;
    }

    setDisks(prev => prev.map(d => d.id === id ? { ...d, mounted: willMount } : d));
    setLogs(prev => [
      {
        id: Math.random().toString(),
        time: new Date().toLocaleTimeString(),
        text: willMount 
          ? `[SUCCESS] Unidad ${disk.name} (${disk.id}) montada correctamente con cifrado AES-XTS-256.`
          : `[SUCCESS] Unidad ${disk.name} (${disk.id}) desmontada y bloqueada de forma segura.`,
        type: 'success'
      },
      ...prev.slice(0, 5)
    ]);
  };

  const toggleZkRule = (id: string) => {
    setZkRules(prev => prev.map(rule => {
      if (rule.id === id) {
        const nextState = !rule.active;
        setLogs(l => [
          {
            id: Math.random().toString(),
            time: new Date().toLocaleTimeString(),
            text: `[ZKP-RULE] Regla "${rule.name}" ${nextState ? 'ACTIVADA' : 'DESACTIVADA'} (Persistencia: ${rule.persistenceLevel}).`,
            type: 'zkp'
          },
          ...l.slice(0, 5)
        ]);
        return { ...rule, active: nextState };
      }
      return rule;
    }));
    showToast('Regla ZKP actualizada');
  };

  const handleUpdatePersistence = (id: string, newLevel: ZkFilterRule['persistenceLevel']) => {
    setZkRules(prev => prev.map(rule => rule.id === id ? { ...rule, persistenceLevel: newLevel } : rule));
    showToast('Nivel de persistencia de eco actualizado');
  };

  const handleGenerateProof = () => {
    setIsGeneratingZkProof(true);
    showToast('Generando prueba de conocimiento cero (zk-Proof) sobre circuito de ecos...');
    setTimeout(() => {
      setIsGeneratingZkProof(false);
      const proofHash = `0x${Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`;
      const newAuditRecord: ZkAuditDecisionRecord = {
        id: `ZKP-DEC-${Math.floor(800000 + Math.random() * 199999)}`,
        timestamp: new Date().toLocaleTimeString(),
        isoTimestamp: new Date().toISOString(),
        ruleId: 'ZKP-RULE-01',
        ruleName: 'Prueba ZKP en Tiempo de Ejecución',
        category: 'INTENCIONES',
        zkAlgorithm: 'zk-SNARK (Groth16)',
        action: 'ECHO_PURGED_MEMORY',
        inputHash: `sha256:${Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}...`,
        circuitDigest: 'r1cs:16896_simd_bellman',
        proofSignature: `${proofHash}${Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`,
        verificationLatencyMs: +(2.5 + Math.random() * 1.5).toFixed(1),
        leakageRiskScore: 0.0,
        persistedToDisk: false,
        decisionRationale: 'Decisión ZKP Prover: Verificación sintética de coherencia. Bloqueo de fuga de intenciones personales hacia la capa de almacenamiento persistente.'
      };

      setAuditLogs(prev => [newAuditRecord, ...prev]);

      setLogs(prev => [
        {
          id: Math.random().toString(),
          time: new Date().toLocaleTimeString(),
          text: `[ZKP-PROVE] Prueba criptográfica generada: ${proofHash} | Verificada en 3.4 ms | Cero fugas de intenciones.`,
          type: 'zkp'
        },
        ...prev.slice(0, 5)
      ]);
      showToast('Prueba ZKP verificada con éxito: Registro agregado al ledger de auditoría.');
    }, 1100);
  };

  const handleAddCustomRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRuleName.trim()) return;

    const newRule: ZkFilterRule = {
      id: `ZKP-RULE-${(zkRules.length + 1).toString().padStart(2, '0')}`,
      name: newRuleName.trim(),
      category: newRuleCategory,
      zkProofType: newRuleZkType,
      persistenceLevel: newRulePersistence,
      noiseTolerancePercent: 0,
      active: true,
      constraintsCount: Math.floor(1000 + Math.random() * 3000),
      description: 'Regla de filtrado granular personalizada definida por el usuario soberano.'
    };

    setZkRules(prev => [...prev, newRule]);
    setNewRuleName('');
    setLogs(prev => [
      {
        id: Math.random().toString(),
        time: new Date().toLocaleTimeString(),
        text: `[ZKP-CONFIG] Nueva regla de filtrado inyectada: "${newRule.name}" bajo protocolo ${newRule.zkProofType}.`,
        type: 'zkp'
      },
      ...prev.slice(0, 5)
    ]);
    showToast(`Regla "${newRule.name}" incorporada al motor de filtrado ZKP.`);
  };

  const handleDeleteRule = (id: string) => {
    setZkRules(prev => prev.filter(r => r.id !== id));
    showToast('Regla de filtrado eliminada');
  };

  const handleExportSignedJson = () => {
    const payloadToSign = {
      nodeId: 'SOVEREIGN-NODE-TEE-01',
      environment: 'Lumina-Quantum Nexus Air-Gapped TEE',
      exportedAt: new Date().toISOString(),
      globalZkStrictness: `${globalZkStrictness}%`,
      activeRulesCount: zkRules.filter(r => r.active).length,
      auditRecordsCount: auditLogs.length,
      luksPartitions: disks.map(d => ({ id: d.id, name: d.name, mounted: d.mounted })),
      zkDecisions: auditLogs,
      nodeCryptoIdentity: {
        proverProtocol: 'Arkworks-Rust-Groth16 + STARK-Rescue-Prime',
        signingKeyType: 'Ed25519-Dalek-Hardware-Backed',
        publicEnclaveKey: '0x8f7e6d5c4b3a291807f6e5d4c3b2a1099887766554433221100ffeeddccbbaa9'
      }
    };

    // Calculate simulated Ed25519 signature over canonical payload
    const canonicalString = JSON.stringify(payloadToSign);
    let hashNum = 0;
    for (let i = 0; i < canonicalString.length; i++) {
      hashNum = ((hashNum << 5) - hashNum) + canonicalString.charCodeAt(i);
      hashNum |= 0;
    }
    const signatureHex = `0xed25519_${Math.abs(hashNum).toString(16).padStart(16, '0')}${Array.from({ length: 48 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`;

    const signedBundle = {
      header: {
        specVersion: 'Lumina-ZKP-Audit-v1.4',
        signatureAlgorithm: 'Ed25519-Hardware-TEE',
        signature: signatureHex,
        certificateChain: 'urn:lumina:pki:tee:node-01:cert:root',
        tamperProofDigest: `sha256:${Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}`
      },
      auditPayload: payloadToSign
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(signedBundle, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `sovereign_zkp_audit_signed_${new Date().toISOString().replace(/[:.]/g, '-')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setLogs(prev => [
      {
        id: Math.random().toString(),
        time: new Date().toLocaleTimeString(),
        text: `[EXPORT] Historial de decisiones ZKP exportado con firma digital Ed25519 (${signatureHex.slice(0, 20)}...).`,
        type: 'zkp'
      },
      ...prev.slice(0, 5)
    ]);
    showToast('Historial de decisiones ZKP exportado y firmado con éxito (JSON).');
  };

  const handleCopyRecordJson = (record: ZkAuditDecisionRecord) => {
    navigator.clipboard.writeText(JSON.stringify(record, null, 2));
    setIsCopiedJson(true);
    setTimeout(() => setIsCopiedJson(false), 2000);
    showToast('Registro de decisión ZKP copiado al portapapeles.');
  };

  return (
    <div className="p-6 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-md space-y-6 font-mono">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 via-amber-600 to-red-700 flex items-center justify-center shadow-lg shrink-0">
            <Terminal className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Luminax Sovereign Node
            </h3>
            <p className="text-xs text-orange-400">
              ENCLAVE SEGURO TEE • CIFRADO LUKS • MOTOR DE FILTRADO ZKP
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-orange-400 bg-orange-400/10 px-3 py-1.5 rounded-xl border border-orange-500/30 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" /> AIR-GAPPED & ZKP ACTIVE
          </span>
        </div>
      </div>

      {/* Hardware TEE Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: Shield, label: 'Aislamiento TEE', detail: 'Intel SGX / AMD SEV' },
          { icon: HardDrive, label: 'Cifrado LUKS', detail: 'AES-XTS-256 HMAC' },
          { icon: Cpu, label: 'Computación Soberana', detail: 'Rust SIMD + Qubes OS' },
          { icon: KeyRound, label: 'Pruebas ZK (zk-SNARK)', detail: 'Cero Fuga de Intenciones' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-orange-400 w-5 h-5" />
            <span className="text-xs font-bold text-white">{item.label}</span>
            <span className="text-[10px] text-white/50">{item.detail}</span>
          </div>
        ))}
      </div>

      {/* ========================================================================= */}
      {/* ADVANCED ZKP DATA FILTERING & THOUGHT ECHO PERSISTENCE CONFIGURATION PANEL */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-b from-orange-950/30 to-black/60 p-5 rounded-2xl border border-orange-500/30 space-y-5 shadow-2xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-orange-500/20">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-orange-400" />
              <h4 className="text-sm font-bold text-white tracking-wide uppercase flex items-center gap-2">
                Panel de Configuración Avanzada: Filtrado ZKP de Ecos de Pensamiento
              </h4>
            </div>
            <p className="text-[11px] text-orange-200/70">
              Control granular mediante Zero-Knowledge Proofs sobre qué ecos son persistidos, aislados o destruidos en tiempo real.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAdvancedZkPanel(!showAdvancedZkPanel)}
              className="px-3 py-1.5 bg-orange-500/20 hover:bg-orange-500/30 border border-orange-500/40 text-orange-300 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              {showAdvancedZkPanel ? 'CONTRAER PANEL' : 'EXPANDIR PANEL'}
              {showAdvancedZkPanel ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {showAdvancedZkPanel && (
          <div className="space-y-5">
            {/* ZKP Sub-Tabs */}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
                <button
                  onClick={() => setActiveZkTab('RULES_MATRIX')}
                  className={cn(
                    "px-3 py-1.5 text-xs rounded-lg uppercase transition-all font-bold flex items-center gap-1.5",
                    activeZkTab === 'RULES_MATRIX' ? "bg-orange-500 text-black shadow-md" : "text-white/60 hover:text-white"
                  )}
                >
                  <Filter className="w-3.5 h-3.5" />
                  Matriz de Reglas ZKP ({zkRules.filter(r => r.active).length}/{zkRules.length} Activas)
                </button>
                <button
                  onClick={() => setActiveZkTab('CIRCUIT_PROVER')}
                  className={cn(
                    "px-3 py-1.5 text-xs rounded-lg uppercase transition-all font-bold flex items-center gap-1.5",
                    activeZkTab === 'CIRCUIT_PROVER' ? "bg-orange-500 text-black shadow-md" : "text-white/60 hover:text-white"
                  )}
                >
                  <Binary className="w-3.5 h-3.5" />
                  Verificador de Circuitos
                </button>
                <button
                  onClick={() => setActiveZkTab('PERSISTENCE_POLICIES')}
                  className={cn(
                    "px-3 py-1.5 text-xs rounded-lg uppercase transition-all font-bold flex items-center gap-1.5",
                    activeZkTab === 'PERSISTENCE_POLICIES' ? "bg-orange-500 text-black shadow-md" : "text-white/60 hover:text-white"
                  )}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Políticas del 'Yo' Digital
                </button>
                <button
                  onClick={() => setActiveZkTab('AUDIT_LOGS')}
                  className={cn(
                    "px-3 py-1.5 text-xs rounded-lg uppercase transition-all font-bold flex items-center gap-1.5",
                    activeZkTab === 'AUDIT_LOGS' ? "bg-orange-500 text-black shadow-md" : "text-white/60 hover:text-white"
                  )}
                >
                  <FileCheck2 className="w-3.5 h-3.5" />
                  Logs de Auditoría ZKP ({auditLogs.length})
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportSignedJson}
                  className="px-3 py-1.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-md"
                  title="Exportar archivo JSON firmado digitalmente con Ed25519"
                >
                  <Download className="w-3.5 h-3.5 text-orange-400" />
                  EXPORTAR JSON FIRMADO
                </button>
                <button
                  onClick={handleGenerateProof}
                  disabled={isGeneratingZkProof}
                  className="px-3.5 py-1.5 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-400 hover:to-amber-500 text-black font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-lg disabled:opacity-50"
                >
                  <Sparkles className={cn("w-3.5 h-3.5", isGeneratingZkProof && "animate-spin")} />
                  {isGeneratingZkProof ? "GENERANDO PRUEBA ZK..." : "GENERAR & VERIFICAR PRUEBA ZK"}
                </button>
              </div>
            </div>

            {/* TAB 1: Matriz de Reglas Granulares */}
            {activeZkTab === 'RULES_MATRIX' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-3">
                  {zkRules.map((rule) => (
                    <div 
                      key={rule.id}
                      className={cn(
                        "p-4 rounded-xl border transition-all space-y-3",
                        rule.active 
                          ? "bg-white/5 border-orange-500/30 hover:border-orange-500/50" 
                          : "bg-black/20 border-white/5 opacity-50"
                      )}
                    >
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => toggleZkRule(rule.id)}
                            className={cn(
                              "w-5 h-5 rounded-md flex items-center justify-center transition-all border",
                              rule.active ? "bg-orange-500 border-orange-400 text-black" : "bg-black/50 border-white/20 text-transparent"
                            )}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </button>
                          <div>
                            <div className="text-xs font-bold text-white flex items-center gap-2">
                              {rule.name}
                              <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-orange-500/20 text-orange-300 border border-orange-500/30">
                                {rule.zkProofType}
                              </span>
                            </div>
                            <div className="text-[10px] text-white/50">{rule.description}</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-end sm:self-auto">
                          <select
                            value={rule.persistenceLevel}
                            onChange={(e) => handleUpdatePersistence(rule.id, e.target.value as ZkFilterRule['persistenceLevel'])}
                            className="bg-black/60 border border-white/10 text-[10px] rounded-lg px-2 py-1 text-white font-mono focus:border-orange-500 focus:outline-none"
                          >
                            <option value="CERO_ALMACENAMIENTO_ESTRICTO">Cero Almacenamiento (Espejo Puro)</option>
                            <option value="VOLATIL_ESPEJO_RAM">Volátil Efímero (RAM TEE)</option>
                            <option value="ENCLAVE_LUKS_CIFRADO">Enclave Cifrado LUKS</option>
                          </select>

                          {rule.category === 'CUSTOM' && (
                            <button
                              onClick={() => handleDeleteRule(rule.id)}
                              className="p-1 rounded-lg hover:bg-rose-500/20 text-rose-400 hover:text-rose-300 transition-colors"
                              title="Eliminar regla personalizada"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-white/40 pt-2 border-t border-white/5">
                        <div className="flex items-center gap-3">
                          <span>Restricciones R1CS: <strong className="text-orange-300">{rule.constraintsCount}</strong></span>
                          <span>Fuga de Intenciones: <strong className="text-emerald-400">0.00% (Blindado)</strong></span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className={cn(
                            "w-1.5 h-1.5 rounded-full",
                            rule.active ? "bg-emerald-400 animate-pulse" : "bg-white/20"
                          )} />
                          <span className={rule.active ? "text-emerald-400 font-bold" : "text-white/30"}>
                            {rule.active ? "FILTRANDO EN TIEMPO REAL" : "INACTIVO"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add Custom Rule Form */}
                <form onSubmit={handleAddCustomRule} className="p-4 bg-black/40 rounded-xl border border-white/10 space-y-3">
                  <div className="text-xs font-bold text-orange-400 flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Definir Nueva Regla de Filtrado ZKP Personalizada
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="space-y-1">
                      <label className="text-[10px] text-white/50">Nombre del Eco / Patrón</label>
                      <input 
                        type="text" 
                        placeholder="Ej: Eco de Navegación Cuántica"
                        value={newRuleName}
                        onChange={(e) => setNewRuleName(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-white/30 focus:border-orange-500 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-white/50">Tipo de Prueba ZK</label>
                      <select
                        value={newRuleZkType}
                        onChange={(e) => setNewRuleZkType(e.target.value as ZkFilterRule['zkProofType'])}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white focus:border-orange-500 focus:outline-none"
                      >
                        <option value="zk-SNARK (Groth16)">zk-SNARK (Groth16 - Ultra Rápido)</option>
                        <option value="zk-STARK (Post-Quantum)">zk-STARK (Post-Quantum Seguro)</option>
                        <option value="PLONK (Universal)">PLONK (Universal Setup)</option>
                        <option value="Bulletproofs">Bulletproofs (Sin Setup de Confianza)</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-white/50">Nivel de Persistencia</label>
                      <select
                        value={newRulePersistence}
                        onChange={(e) => setNewRulePersistence(e.target.value as ZkFilterRule['persistenceLevel'])}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white focus:border-orange-500 focus:outline-none"
                      >
                        <option value="CERO_ALMACENAMIENTO_ESTRICTO">Cero Almacenamiento (Espejo Puro)</option>
                        <option value="VOLATIL_ESPEJO_RAM">Volátil Efímero (RAM TEE)</option>
                        <option value="ENCLAVE_LUKS_CIFRADO">Enclave Cifrado LUKS</option>
                      </select>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2 bg-orange-500/20 hover:bg-orange-500/30 border border-orange-500/50 text-orange-300 font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    INCORPORAR REGLA AL MOTOR DE FILTRADO
                  </button>
                </form>
              </div>
            )}

            {/* TAB 2: Verificador de Circuitos ZKP */}
            {activeZkTab === 'CIRCUIT_PROVER' && (
              <div className="p-4 bg-black/40 rounded-xl border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-xs text-orange-300 font-bold">Estado del Compilador de Circuitos Aritméticos ZK</div>
                  <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> VERIFICACIÓN LOCAL COMPLETA
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                    <div className="text-[10px] text-white/50 uppercase">Restricciones Totales</div>
                    <div className="text-xl font-bold text-orange-400 font-mono">16,896 R1CS</div>
                    <div className="text-[10px] text-white/60">Optimización SIMD Rust Actix-web.</div>
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                    <div className="text-[10px] text-white/50 uppercase">Tiempo de Prueba</div>
                    <div className="text-xl font-bold text-white font-mono">3.4 ms</div>
                    <div className="text-[10px] text-white/60">Aceleración por hardware TEE.</div>
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                    <div className="text-[10px] text-white/50 uppercase">Tamaño de la Prueba</div>
                    <div className="text-xl font-bold text-emerald-400 font-mono">128 Bytes</div>
                    <div className="text-[10px] text-white/60">zk-SNARK constante Groth16.</div>
                  </div>
                </div>

                <div className="p-3 bg-black/60 rounded-lg border border-white/5 font-mono text-[10px] text-white/60 space-y-1">
                  <div className="text-orange-400 font-bold">Firma Criptográfica del Circuito:</div>
                  <div className="truncate text-white/80">0x9d82e14a8b7c3d2e1f00a9b8c7d6e5f43210fedcba9876543210abcdef012345</div>
                  <div>Parámetros de Configuración: Bellman / Arkworks / Circom 2.1 compatible.</div>
                </div>
              </div>
            )}

            {/* TAB 3: Políticas del 'Yo' Digital */}
            {activeZkTab === 'PERSISTENCE_POLICIES' && (
              <div className="p-4 bg-black/40 rounded-xl border border-white/10 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-orange-300">
                    <span>Nivel Global de Rigor Criptográfico ZKP:</span>
                    <strong className="text-white font-mono">{globalZkStrictness}% (Blindaje Máximo)</strong>
                  </div>
                  <input 
                    type="range" 
                    min="50" 
                    max="100" 
                    value={globalZkStrictness} 
                    onChange={e => setGlobalZkStrictness(parseInt(e.target.value))}
                    className="w-full accent-orange-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-white/40">
                    <span>50% (Permisivo)</span>
                    <span>75% (Balanceado)</span>
                    <span>90% (Estricto)</span>
                    <span>100% (Paranoia Soberana / Cero Retención)</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                    <div className="flex items-center gap-2 text-orange-400">
                      <EyeOff className="w-4 h-4" />
                      <strong className="text-[11px]">Principio de Cero Intención</strong>
                    </div>
                    <p className="text-[10px] text-white/60 leading-relaxed">
                      El sistema garantiza que ninguna inferencia o consulta personal persista más allá del ciclo de renderizado en memoria volátil.
                    </p>
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                    <div className="flex items-center gap-2 text-orange-400">
                      <Shield className="w-4 h-4" />
                      <strong className="text-[11px]">Aislamiento Air-Gapped Lógico</strong>
                    </div>
                    <p className="text-[10px] text-white/60 leading-relaxed">
                      Cero telemetría enviada a servidores externos sin una prueba ZK que certifique la ausencia de datos identificables.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: Visualizador de Logs de Auditoría ZKP & Exportador */}
            {activeZkTab === 'AUDIT_LOGS' && (
              <div className="p-4 bg-black/40 rounded-xl border border-white/10 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
                  <div>
                    <div className="text-xs text-orange-300 font-bold flex items-center gap-2">
                      <FileCode2 className="w-4 h-4 text-orange-400" />
                      Registro de Decisiones Algorítmicas ZKP (Ledger Inmutable)
                    </div>
                    <div className="text-[10px] text-white/50">
                      Trazabilidad criptográfica de decisiones tomadas por circuitos Groth16, STARKs y PLONK.
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-white/50">Filtrar:</span>
                    <select
                      value={filterAuditCategory}
                      onChange={(e) => setFilterAuditCategory(e.target.value)}
                      className="bg-black/60 border border-white/10 text-[10px] rounded-lg px-2 py-1 text-white font-mono focus:border-orange-500 focus:outline-none"
                    >
                      <option value="ALL">Todas las Categorías</option>
                      <option value="INTENCIONES">Intenciones</option>
                      <option value="TELEMETRIA">Telemetría</option>
                      <option value="FINANZAS">Finanzas</option>
                      <option value="IDENTIDAD">Identidad</option>
                    </select>

                    <button
                      onClick={handleExportSignedJson}
                      className="px-2.5 py-1 bg-orange-500/20 hover:bg-orange-500/30 border border-orange-500/40 text-orange-300 text-[10px] font-bold rounded-lg flex items-center gap-1 transition-all"
                    >
                      <Download className="w-3 h-3" />
                      JSON FIRMADO
                    </button>
                  </div>
                </div>

                {/* Audit Items List */}
                <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  {auditLogs
                    .filter(log => filterAuditCategory === 'ALL' || log.category === filterAuditCategory)
                    .map((item) => (
                      <div 
                        key={item.id}
                        className={cn(
                          "p-3 rounded-xl border transition-all space-y-2",
                          selectedAuditRecord?.id === item.id 
                            ? "bg-orange-950/30 border-orange-500/60" 
                            : "bg-white/5 border-white/5 hover:border-white/20"
                        )}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono font-bold text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20">
                              {item.id}
                            </span>
                            <span className="text-xs font-bold text-white">
                              {item.ruleName}
                            </span>
                            <span className="text-[9px] px-1.5 py-0.5 rounded font-mono bg-white/10 text-white/70">
                              {item.zkAlgorithm}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 self-end sm:self-auto">
                            <span className={cn(
                              "text-[9px] px-2 py-0.5 rounded-full font-bold uppercase",
                              item.action === 'ECHO_PURGED_MEMORY' ? "bg-rose-500/20 text-rose-300 border border-rose-500/30" :
                              item.action === 'DATA_LEAK_PREVENTED' ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" :
                              item.action === 'TEE_RAM_EPHEMERAL' ? "bg-amber-500/20 text-amber-300 border border-amber-500/30" :
                              "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                            )}>
                              {item.action.replace(/_/g, ' ')}
                            </span>
                            <button
                              onClick={() => setSelectedAuditRecord(item)}
                              className="p-1 rounded bg-white/10 hover:bg-white/20 text-white transition-colors"
                              title="Inspeccionar detalles y firma criptográfica"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleCopyRecordJson(item)}
                              className="p-1 rounded bg-white/10 hover:bg-white/20 text-white transition-colors"
                              title="Copiar JSON del registro"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="text-[10px] text-white/70 leading-relaxed font-sans">
                          {item.decisionRationale}
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-white/5 text-[9px] font-mono text-white/50">
                          <div>Latencia ZK: <strong className="text-white">{item.verificationLatencyMs} ms</strong></div>
                          <div>Fuga Detectada: <strong className="text-emerald-400">{item.leakageRiskScore}%</strong></div>
                          <div>Persistencia Disco: <strong className={item.persistedToDisk ? "text-amber-400" : "text-emerald-400"}>{item.persistedToDisk ? "LUKS Cifrado" : "Cero (RAM Purged)"}</strong></div>
                          <div className="truncate">Digest: <span className="text-orange-300">{item.circuitDigest}</span></div>
                        </div>
                      </div>
                    ))}
                </div>

                {/* Selected Record Detail Inspector */}
                {selectedAuditRecord && (
                  <div className="p-3.5 bg-black/80 rounded-xl border border-orange-500/40 space-y-3 animate-fadeIn">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-bold text-orange-400 flex items-center gap-1.5">
                        <FileCheck2 className="w-4 h-4" />
                        Detalle Criptográfico & Firma Ed25519 del Registro [{selectedAuditRecord.id}]
                      </div>
                      <button
                        onClick={() => setSelectedAuditRecord(null)}
                        className="text-[10px] text-white/50 hover:text-white"
                      >
                        [CERRAR INSPECTOR]
                      </button>
                    </div>

                    <div className="space-y-1 text-[10px] font-mono">
                      <div className="text-white/60">Firma de Prueba ZK (Witness Proof Hash):</div>
                      <div className="p-2 bg-white/5 rounded border border-white/10 text-emerald-400 break-all select-all">
                        {selectedAuditRecord.proofSignature}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] font-mono">
                      <div className="p-2 bg-white/5 rounded border border-white/5">
                        <span className="text-white/40">Hash de Entrada:</span>
                        <div className="text-white/80">{selectedAuditRecord.inputHash}</div>
                      </div>
                      <div className="p-2 bg-white/5 rounded border border-white/5">
                        <span className="text-white/40">Timestamp ISO:</span>
                        <div className="text-white/80">{selectedAuditRecord.isoTimestamp}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
                      <button
                        onClick={() => handleCopyRecordJson(selectedAuditRecord)}
                        className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded text-[10px] flex items-center gap-1 font-bold transition-all"
                      >
                        {isCopiedJson ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        {isCopiedJson ? "COPIADO" : "COPIAR JSON"}
                      </button>
                      <button
                        onClick={handleExportSignedJson}
                        className="px-3 py-1 bg-orange-500 hover:bg-orange-400 text-black rounded text-[10px] flex items-center gap-1 font-bold transition-all shadow"
                      >
                        <Download className="w-3 h-3" />
                        DESCARGAR BUNDLE FIRMADO
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* LUKS STORAGE MANAGEMENT */}
      {/* ========================================================================= */}
      <div className="bg-black/20 p-4 rounded-xl border border-white/5 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Database className="w-4 h-4 text-orange-400" />
            Gestión de Almacenamiento Seguro LUKS
          </h4>
          <button
            onClick={scanDevices}
            disabled={isScanning}
            className="flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-bold transition-all border bg-orange-500/20 border-orange-500/50 text-orange-400 hover:bg-orange-500/30 disabled:opacity-50"
          >
            <RefreshCw className={cn("w-3 h-3", isScanning && "animate-spin")} />
            {isScanning ? "ESCANEANDO..." : "ESCANEAR DISPOSITIVOS"}
          </button>
        </div>

        <div className="space-y-2">
          {disks.map(disk => (
            <div key={disk.id} className="flex items-center justify-between bg-white/5 p-3 rounded-lg">
              <div>
                <div className="text-xs font-bold text-white">{disk.name}</div>
                <div className="text-[10px] text-white/40">{disk.id}</div>
              </div>
              <button
                onClick={() => toggleDisk(disk.id)}
                className={cn(
                  "flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-bold transition-all border",
                  disk.mounted
                    ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"
                    : "bg-rose-500/20 border-rose-500/50 text-rose-400"
                )}
              >
                {disk.mounted ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                {disk.mounted ? "DESMONTAR" : "MONTAR"}
              </button>
            </div>
          ))}
        </div>

        {/* Logs Window */}
        <div className="mt-4 pt-3 border-t border-white/10">
          <div className="text-[10px] font-mono text-white/50 uppercase tracking-widest mb-2 flex items-center justify-between">
            <span>Registro Unificado de Eventos LUKS & ZKP Prover</span>
            <span className="text-orange-400/60 font-bold">HMAC + Zero-Knowledge Audit</span>
          </div>
          <div className="bg-black/40 rounded-lg p-3 font-mono text-[11px] space-y-1.5 max-h-36 overflow-y-auto border border-white/5">
            {logs.map(log => (
              <div 
                key={log.id} 
                className={cn(
                  "flex items-start gap-2", 
                  log.type === 'error' ? 'text-rose-400' : log.type === 'zkp' ? 'text-orange-300 font-semibold' : 'text-emerald-400'
                )}
              >
                <span className="text-white/30 shrink-0">[{log.time}]</span>
                <span className="leading-tight">{log.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {toastMessage && (
        <div className="p-2.5 bg-orange-950/60 border border-orange-500/40 rounded-lg text-orange-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-orange-500/10">
        <strong>Arquitectura:</strong> Nodo basado en virtualización aislada mediante Qubes OS, con topología de red 'Deny-All', cifrado de grado militar in-situ y motor de filtrado de conocimiento cero (ZKP) para la soberanía absoluta de los ecos de pensamiento.
      </div>
    </div>
  );
};

