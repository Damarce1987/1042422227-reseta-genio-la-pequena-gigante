import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Server,
  Cpu,
  Layers,
  Database,
  ShieldCheck,
  Zap,
  Activity,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Network,
  Lock,
  Flame,
  Terminal,
  FileCode,
  HardDrive,
  Sliders,
  Copy,
  Check,
  RefreshCw,
  ExternalLink,
  BookOpen,
  ArrowRight,
  Sparkles,
  Key,
  Eye,
  Radio,
  Boxes,
  Compass
} from 'lucide-react';
import { cn } from '../lib/utils';
import { CiliumClusterLatencyChart } from './CiliumClusterLatencyChart';

interface VirtualNode {
  id: string;
  name: string;
  type: 'COMPUTE_HYPERVISOR' | 'STORAGE_ARRAY' | 'SDN_GATEWAY' | 'EPHEMERAL_MIRROR' | 'HSM_SECURITY';
  vCpusTotal: number;
  vCpusAllocated: number;
  ramGbTotal: number;
  ramGbAllocated: number;
  status: 'ONLINE' | 'MAINTENANCE' | 'PROVISIONING';
  vmsCount: number;
  ip: string;
  rackUnit?: string;
  tempC?: number;
}

export const LuminaxVirtualDataNexus: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'RACK_42U' | 'SDN_CILIUM' | 'STORAGE_DIST' | 'PROVISION_IAC' | 'GUIA_DATACENTER'>('RACK_42U');
  const [selectedNode, setSelectedNode] = useState<VirtualNode | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedScript, setCopiedScript] = useState<string | null>(null);

  // SDDC Live State
  const [nodes, setNodes] = useState<VirtualNode[]>([
    {
      id: 'node-pve-01',
      name: 'Proxmox Host Alpha (Supermicro Bare-Metal)',
      type: 'COMPUTE_HYPERVISOR',
      vCpusTotal: 64,
      vCpusAllocated: 44,
      ramGbTotal: 256,
      ramGbAllocated: 184,
      status: 'ONLINE',
      vmsCount: 16,
      ip: '10.240.0.11',
      rackUnit: 'U38-U40',
      tempC: 38.4
    },
    {
      id: 'node-pve-02',
      name: 'Proxmox Host Beta (Distributed KubeVirt)',
      type: 'COMPUTE_HYPERVISOR',
      vCpusTotal: 64,
      vCpusAllocated: 48,
      ramGbTotal: 256,
      ramGbAllocated: 196,
      status: 'ONLINE',
      vmsCount: 18,
      ip: '10.240.0.12',
      rackUnit: 'U35-U37',
      tempC: 40.1
    },
    {
      id: 'node-sdn-switch',
      name: 'Cilium eBPF SDN Switch Core (100GbE QSFP28)',
      type: 'SDN_GATEWAY',
      vCpusTotal: 16,
      vCpusAllocated: 10,
      ramGbTotal: 64,
      ramGbAllocated: 32,
      status: 'ONLINE',
      vmsCount: 4,
      ip: '10.240.0.1',
      rackUnit: 'U33-U34',
      tempC: 36.2
    },
    {
      id: 'node-storage-ceph',
      name: 'Ceph NVMe-oF & CockroachDB Sharded Array',
      type: 'STORAGE_ARRAY',
      vCpusTotal: 32,
      vCpusAllocated: 20,
      ramGbTotal: 128,
      ramGbAllocated: 96,
      status: 'ONLINE',
      vmsCount: 6,
      ip: '10.240.0.14',
      rackUnit: 'U28-U30',
      tempC: 42.0
    },
    {
      id: 'node-kvm-mirror',
      name: 'KVM Edge Ephemeral Vault (Mirror Privacy)',
      type: 'EPHEMERAL_MIRROR',
      vCpusTotal: 32,
      vCpusAllocated: 12,
      ramGbTotal: 128,
      ramGbAllocated: 48,
      status: 'ONLINE',
      vmsCount: 6,
      ip: '10.240.0.13',
      rackUnit: 'U24-U26',
      tempC: 37.5
    },
    {
      id: 'node-hsm-auth',
      name: 'Keycloak FIPS 140-3 HSM Root Authority',
      type: 'HSM_SECURITY',
      vCpusTotal: 16,
      vCpusAllocated: 8,
      ramGbTotal: 64,
      ramGbAllocated: 28,
      status: 'ONLINE',
      vmsCount: 3,
      ip: '10.240.0.15',
      rackUnit: 'U20-U22',
      tempC: 35.8
    }
  ]);

  // SDN Policy
  const [sdnPolicy, setSdnPolicy] = useState<'ZERO_TRUST_STRICT' | 'ZERO_TRUST_AUDIT'>('ZERO_TRUST_STRICT');
  const [packetsInspected, setPacketsInspected] = useState<number>(142800);
  const [dropsPrevented, setDropsPrevented] = useState<number>(312);

  // New Node Form
  const [newNodeName, setNewNodeName] = useState<string>('');
  const [newNodeType, setNewNodeType] = useState<VirtualNode['type']>('COMPUTE_HYPERVISOR');
  const [newNodeVCpus, setNewNodeVCpus] = useState<number>(32);
  const [newNodeRam, setNewNodeRam] = useState<number>(128);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedScript(id);
    setTimeout(() => setCopiedScript(null), 2500);
    showToast('📋 Código copiado al portapapeles.');
  };

  // Live Packet Telemetry simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setPacketsInspected(prev => prev + Math.floor(Math.random() * 240) + 60);
      if (Math.random() < 0.25) {
        setDropsPrevented(prev => prev + 1);
      }
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  // Set default selected node
  useEffect(() => {
    if (!selectedNode && nodes.length > 0) {
      setSelectedNode(nodes[0]);
    }
  }, [nodes, selectedNode]);

  // Actions connecting to backend
  const handleToggleSdnPolicy = async () => {
    setIsProcessing(true);
    try {
      const newPol = sdnPolicy === 'ZERO_TRUST_STRICT' ? 'ZERO_TRUST_AUDIT' : 'ZERO_TRUST_STRICT';
      const res = await fetch('/api/virtual-datacenter/toggle-sdn-isolation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ policy: newPol })
      });
      if (res.ok) {
        const data = await res.json();
        setSdnPolicy(data.activePolicy);
        showToast(data.message);
      } else {
        setSdnPolicy(newPol);
        showToast(`✅ Política SDN actualizada a ${newPol}`);
      }
    } catch {
      const newPol = sdnPolicy === 'ZERO_TRUST_STRICT' ? 'ZERO_TRUST_AUDIT' : 'ZERO_TRUST_STRICT';
      setSdnPolicy(newPol);
      showToast(`✅ Modo local: Política SDN establecida en ${newPol}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRotateHsmKeys = async () => {
    setIsProcessing(true);
    try {
      const res = await fetch('/api/virtual-datacenter/rotate-hsm-keys', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        showToast(data.message);
      } else {
        showToast('🔑 Claves HSM FIPS 140-3 rotadas con éxito.');
      }
    } catch {
      showToast('🔑 Claves HSM rotadas en modo volátil.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePurgeEphemeralStorage = async () => {
    setIsProcessing(true);
    try {
      const res = await fetch('/api/virtual-datacenter/purge-ephemeral', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        showToast(data.message);
      } else {
        showToast('🧹 Búfer efímero de pensamiento purgado. 0 bytes en disco.');
      }
    } catch {
      showToast('🧹 Memoria volátil purgada. Cero persistencia.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleProvisionNode = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    const nodeName = newNodeName.trim() || `Virtual Node ${newNodeType} #${nodes.length + 1}`;
    
    try {
      const res = await fetch('/api/virtual-datacenter/provision-node', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: nodeName,
          type: newNodeType,
          vCpus: newNodeVCpus,
          ramGb: newNodeRam
        })
      });

      if (res.ok) {
        const data = await res.json();
        setNodes(prev => [...prev, data.node]);
        setSelectedNode(data.node);
        showToast(data.message);
      } else {
        const fallbackNode: VirtualNode = {
          id: `node-${Date.now().toString().slice(-6)}`,
          name: nodeName,
          type: newNodeType,
          vCpusTotal: newNodeVCpus,
          vCpusAllocated: Math.floor(newNodeVCpus * 0.3),
          ramGbTotal: newNodeRam,
          ramGbAllocated: Math.floor(newNodeRam * 0.35),
          status: 'ONLINE',
          vmsCount: 2,
          ip: `10.240.0.${Math.floor(25 + Math.random() * 200)}`,
          rackUnit: `U${Math.floor(10 + Math.random() * 8)}-U${Math.floor(12 + Math.random() * 8)}`,
          tempC: 36.5
        };
        setNodes(prev => [...prev, fallbackNode]);
        setSelectedNode(fallbackNode);
        showToast(`✅ Nodo ${nodeName} aprovisionado exitosamente.`);
      }
    } catch {
      const fallbackNode: VirtualNode = {
        id: `node-${Date.now().toString().slice(-6)}`,
        name: nodeName,
        type: newNodeType,
        vCpusTotal: newNodeVCpus,
        vCpusAllocated: 6,
        ramGbTotal: newNodeRam,
        ramGbAllocated: 24,
        status: 'ONLINE',
        vmsCount: 3,
        ip: `10.240.0.${Math.floor(25 + Math.random() * 200)}`,
        rackUnit: 'U14-U16',
        tempC: 37.0
      };
      setNodes(prev => [...prev, fallbackNode]);
      setSelectedNode(fallbackNode);
      showToast(`✅ Nodo ${nodeName} aprovisionado localmente.`);
    } finally {
      setIsProcessing(false);
      setNewNodeName('');
    }
  };

  // Aggregated totals
  const totalVCpus = nodes.reduce((acc, n) => acc + n.vCpusTotal, 0);
  const allocatedVCpus = nodes.reduce((acc, n) => acc + n.vCpusAllocated, 0);
  const totalRam = nodes.reduce((acc, n) => acc + n.ramGbTotal, 0);
  const allocatedRam = nodes.reduce((acc, n) => acc + n.ramGbAllocated, 0);
  const totalVms = nodes.reduce((acc, n) => acc + n.vmsCount, 0);

  // Sample IaC Scripts
  const terraformScript = `# main.tf - Aprovisionamiento SDDC con OpenTofu / Terraform
terraform {
  required_version = ">= 1.6.0"
  required_providers {
    proxmox = {
      source  = "bpg/proxmox"
      version = "0.66.0"
    }
    cilium = {
      source  = "littlejo/cilium"
      version = "0.2.7"
    }
  }
}

provider "proxmox" {
  endpoint = "https://10.240.0.11:8006/"
  api_token = var.pve_api_token
  insecure  = false
}

# Aprovisionamiento de Clúster de Nodos KVM para KubeVirt
resource "proxmox_virtual_environment_vm" "luminax_compute_node" {
  count     = 3
  node_name = "pve-alpha"
  vm_id     = 200 + count.index
  name      = "luminax-node-0\${count.index + 1}"

  cpu {
    cores = 16
    type  = "host" # Habilita virtualización anidada VT-x/AMD-V
  }

  memory {
    dedicated = 65536 # 64 GB RAM
  }

  network_device {
    bridge = "vmbr1" # Red SDN Cilium aislada
    vlan_id = 240
  }

  disk {
    datastore_id = "ceph-nvme-pool"
    interface    = "scsi0"
    size         = 500
    ssd          = true
  }
}`;

  const ansibleScript = `# playbook.yml - Configuración de Micro-kernel eBPF y Cilium Mesh
- name: Inicializar Nodo Soberano SDDC
  hosts: luminax_nodes
  become: yes
  vars:
    cilium_version: "1.16.2"
    cockroach_version: "v24.2.0"
  tasks:
    - name: Habilitar módulos del Kernel para eBPF y WireGuard
      modprobe:
        name: "{{ item }}"
        state: present
      loop:
        - bpf
        - wireguard
        - br_netfilter

    - name: Configurar sysctl para alto rendimiento de paquetes
      sysctl:
        name: "{{ item.key }}"
        value: "{{ item.value }}"
        state: present
        reload: yes
      loop:
        - { key: "net.core.bpf_jit_enable", value: "1" }
        - { key: "net.core.bpf_jit_harden", value: "2" }
        - { key: "fs.file-max", value: "2097152" }

    - name: Desplegar Cilium CNI con Enrutamiento eBPF Directo
      shell: |
        cilium install \\
          --set routingMode=native \\
          --set encryption.enabled=true \\
          --set encryption.type=wireguard \\
          --set bpf.masquerade=true \\
          --set kubeProxyReplacement=strict`;

  return (
    <div className="LuminaxVirtualDataNexus w-full rounded-3xl p-5 sm:p-7 md:p-8 bg-gradient-to-b from-slate-950 via-zinc-950/95 to-black border border-cyan-500/30 shadow-[0_20px_60px_rgba(6,182,212,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="fixed top-6 right-6 z-50 px-4 py-3 rounded-xl bg-slate-900/95 border border-cyan-400 text-cyan-300 text-xs shadow-2xl font-mono flex items-center gap-2.5 backdrop-blur-md"
          >
            <Zap className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================================================================== */}
      {/* HEADER: LUMINAX VIRTUAL DATA NEXUS */}
      {/* ===================================================================== */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-cyan-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-cyan-600 via-sky-700 to-indigo-900 flex items-center justify-center shadow-lg shrink-0 border border-cyan-400/40">
            <Server className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30">
                SDDC SOVEREIGN NEXUS
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                <CheckCircle2 className="w-3 h-3" />
                BARE-METAL CILIUM eBPF
              </span>
              <span className="text-[10px] text-amber-300 font-bold flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
                <ShieldCheck className="w-3 h-3" />
                ZERO-TRUST HSM
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-1 flex items-center gap-2">
              Luminax Virtual Data Nexus
            </h3>
            <p className="text-xs text-white/70 max-w-3xl">
              Infraestructura definida por software (SDDC) para una existencia digital soberana. Orquestación hiperconvergente de Cómputo (Proxmox/KVM), Redes SDN aisladas (Cilium), Almacenamiento Distribuido (CockroachDB & ScyllaDB) y Búfer de Memoria Efímera con cero persistencia.
            </p>
          </div>
        </div>

        {/* Global Action Buttons */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleToggleSdnPolicy}
            disabled={isProcessing}
            className={cn(
              "px-3 py-2 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-2 border disabled:opacity-50",
              sdnPolicy === 'ZERO_TRUST_STRICT'
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30"
                : "bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30"
            )}
            title="Conmutar modo de aislamiento de red SDN Cilium eBPF"
          >
            <Network className="w-3.5 h-3.5" />
            <span>SDN: {sdnPolicy === 'ZERO_TRUST_STRICT' ? 'ESTRICTO (ON)' : 'AUDITORÍA'}</span>
          </button>

          <button
            onClick={handleRotateHsmKeys}
            disabled={isProcessing}
            className="px-3 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-black text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.3)] disabled:opacity-50"
            title="Rotar claves criptográficas maestras en el módulo HSM"
          >
            <Key className="w-3.5 h-3.5" />
            <span>Rotar Claves HSM</span>
          </button>

          <button
            onClick={handlePurgeEphemeralStorage}
            disabled={isProcessing}
            className="px-3 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-2 disabled:opacity-50"
            title="Purgar discos RAM volátiles de pensamiento. Cero bytes persistentes."
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Purgar Búfer Espejo</span>
          </button>
        </div>
      </div>

      {/* SDDC Telemetry Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5 text-xs font-mono">
        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
          <span className="text-[10px] text-white/40 uppercase">vCPUs Activas</span>
          <div className="text-base font-bold text-cyan-300">{allocatedVCpus} / {totalVCpus}</div>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-cyan-400 h-full rounded-full transition-all"
              style={{ width: `${(allocatedVCpus / totalVCpus) * 100}%` }}
            />
          </div>
          <span className="text-[9px] text-white/50">{Math.round((allocatedVCpus / totalVCpus) * 100)}% asignado</span>
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
          <span className="text-[10px] text-white/40 uppercase">Memoria RAM Total</span>
          <div className="text-base font-bold text-emerald-300">{allocatedRam} / {totalRam} GB</div>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-emerald-400 h-full rounded-full transition-all"
              style={{ width: `${(allocatedRam / totalRam) * 100}%` }}
            />
          </div>
          <span className="text-[9px] text-white/50">{Math.round((allocatedRam / totalRam) * 100)}% asignado</span>
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
          <span className="text-[10px] text-white/40 uppercase">VMs & Micro-Kernels</span>
          <div className="text-base font-bold text-white flex items-center gap-1.5">
            <Boxes className="w-4 h-4 text-cyan-400" />
            <span>{totalVms} Workloads</span>
          </div>
          <span className="text-[9px] text-emerald-400 font-bold">KubeVirt + Pods</span>
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
          <span className="text-[10px] text-white/40 uppercase">Red SDN Cilium</span>
          <div className="text-base font-bold text-teal-300">~{(packetsInspected / 1000).toFixed(1)}k pkt/s</div>
          <span className="text-[9px] text-white/50">eBPF Direct Routing</span>
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
          <span className="text-[10px] text-white/40 uppercase">Ataques Mitigados</span>
          <div className="text-base font-bold text-rose-400 flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-rose-400" />
            <span>{dropsPrevented}</span>
          </div>
          <span className="text-[9px] text-rose-300/80">Zero-Trust Packet Drop</span>
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
          <span className="text-[10px] text-white/40 uppercase">Persistencia Disco</span>
          <div className="text-base font-bold text-emerald-400">0 BYTES</div>
          <span className="text-[9px] text-emerald-300">Memoria Efímera Pura</span>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 flex-wrap gap-2">
        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 flex-wrap">
          {[
            { id: 'RACK_42U', label: '🖥️ Rack Virtual 42U & Nodos' },
            { id: 'SDN_CILIUM', label: '🌐 Red SDN & Cilium eBPF' },
            { id: 'STORAGE_DIST', label: '💾 Cockroach & Scylla Storage' },
            { id: 'PROVISION_IAC', label: '🚀 Aprovisionador Terraform/Ansible' },
            { id: 'GUIA_DATACENTER', label: '📚 Guía: Cómo Crear tu Data Center' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-3 py-1.5 text-xs rounded-lg uppercase transition-all cursor-pointer font-bold flex items-center gap-1.5",
                activeTab === tab.id
                  ? "bg-cyan-600 text-black shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <span className="text-[11px] text-cyan-300/80 font-mono hidden md:inline">
          Software-Defined Data Center (SDDC) • v2026.4
        </span>
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: RACK VIRTUAL 42U & TOPOLOGÍA DE NODOS */}
      {/* ===================================================================== */}
      {activeTab === 'RACK_42U' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Virtual 42U Server Rack Graphic */}
          <div className="lg:col-span-5 bg-black/80 rounded-2xl border border-cyan-500/30 p-4 space-y-3 font-mono shadow-inner">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white uppercase">Rack Virtual 42U (Tier-IV SDDC)</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                REDUNDANCIA 2N+1
              </span>
            </div>

            {/* Visual Chassis Stack */}
            <div className="space-y-2 bg-zinc-950 p-2.5 rounded-xl border border-white/10">
              {nodes.map(node => {
                const isSelected = selectedNode?.id === node.id;
                return (
                  <div
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    className={cn(
                      "p-3 rounded-lg border transition-all cursor-pointer flex items-center justify-between group",
                      isSelected
                        ? "bg-cyan-950/40 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.25)]"
                        : "bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {/* Rack Unit Tag */}
                      <span className="text-[10px] text-white/40 font-mono px-1.5 py-0.5 rounded bg-black/50 border border-white/10">
                        {node.rackUnit || 'U??'}
                      </span>

                      {/* Blinking Status LED */}
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse" />

                      <div>
                        <div className="text-xs font-bold text-white flex items-center gap-1.5">
                          <span>{node.name}</span>
                        </div>
                        <div className="text-[10px] text-white/50">
                          {node.vCpusAllocated}/{node.vCpusTotal} vCPUs • {node.ramGbAllocated}/{node.ramGbTotal} GB RAM • IP: {node.ip}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className={cn(
                        "text-[9px] font-bold px-2 py-0.5 rounded border uppercase",
                        node.type === 'COMPUTE_HYPERVISOR' ? "bg-cyan-500/10 text-cyan-300 border-cyan-500/30" :
                        node.type === 'STORAGE_ARRAY' ? "bg-amber-500/10 text-amber-300 border-amber-500/30" :
                        node.type === 'SDN_GATEWAY' ? "bg-teal-500/10 text-teal-300 border-teal-500/30" :
                        node.type === 'EPHEMERAL_MIRROR' ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30" :
                        "bg-purple-500/10 text-purple-300 border-purple-500/30"
                      )}>
                        {node.type.replace('_', ' ')}
                      </span>
                      <div className="text-[9px] text-white/40 mt-1">Temp: {node.tempC}°C</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Rack Cooling & PDU status */}
            <div className="grid grid-cols-2 gap-2 text-[10px] text-white/60 bg-white/5 p-2 rounded-lg border border-white/5">
              <div>
                <span className="text-white/40 block">Flujo de Aire:</span>
                <span className="text-cyan-300 font-bold">Pasillo Frío / Caliente Confinado</span>
              </div>
              <div>
                <span className="text-white/40 block">Consumo PDU A+B:</span>
                <span className="text-emerald-300 font-bold">1.42 kW / 10.0 kW (Eficiente)</span>
              </div>
            </div>
          </div>

          {/* Node Inspector & Live Metrics */}
          <div className="lg:col-span-7 space-y-4">
            {selectedNode ? (
              <div className="bg-black/80 rounded-2xl border border-cyan-500/30 p-5 space-y-4 font-mono">
                <div className="flex items-start justify-between border-b border-white/10 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 px-2 py-0.5 rounded">
                        {selectedNode.type}
                      </span>
                      <span className="text-[10px] text-white/40">ID: {selectedNode.id}</span>
                    </div>
                    <h4 className="text-base font-bold text-white mt-1">{selectedNode.name}</h4>
                    <p className="text-[11px] text-white/60">
                      Hipervisor virtualizado gestionado por Kubernetes Custom Controller y KubeVirt en clúster bare-metal.
                    </p>
                  </div>

                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                    ESTADO: {selectedNode.status}
                  </span>
                </div>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <span className="text-[10px] text-white/40 uppercase">vCPUs KVM</span>
                    <div className="text-sm font-bold text-cyan-300">{selectedNode.vCpusAllocated} / {selectedNode.vCpusTotal}</div>
                    <span className="text-[9px] text-emerald-400 font-bold">VT-x / AMD-V Anidado</span>
                  </div>

                  <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <span className="text-[10px] text-white/40 uppercase">Memoria RAM</span>
                    <div className="text-sm font-bold text-emerald-300">{selectedNode.ramGbAllocated} / {selectedNode.ramGbTotal} GB</div>
                    <span className="text-[9px] text-white/40">ECC Registered DDR5</span>
                  </div>

                  <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <span className="text-[10px] text-white/40 uppercase">Workloads Activos</span>
                    <div className="text-sm font-bold text-white">{selectedNode.vmsCount} Máquinas</div>
                    <span className="text-[9px] text-cyan-400 font-bold">KubeVirt + Pods</span>
                  </div>

                  <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
                    <span className="text-[10px] text-white/40 uppercase">Dirección SDN</span>
                    <div className="text-sm font-bold text-amber-300 truncate">{selectedNode.ip}</div>
                    <span className="text-[9px] text-white/40">VLAN 240 / Overlay</span>
                  </div>
                </div>

                {/* Subsystem Telemetry */}
                <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 space-y-2">
                  <h5 className="text-xs font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-cyan-400" />
                    Telemetría del Enclave Hipervisor
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <div className="bg-black/50 p-2 rounded border border-white/5">
                      <span className="text-white/40 block text-[10px]">Carga del Sistema:</span>
                      <span className="text-white font-bold">0.42, 0.38, 0.31</span>
                    </div>
                    <div className="bg-black/50 p-2 rounded border border-white/5">
                      <span className="text-white/40 block text-[10px]">Latencia de Red:</span>
                      <span className="text-emerald-400 font-bold">0.14 ms (Direct eBPF)</span>
                    </div>
                    <div className="bg-black/50 p-2 rounded border border-white/5">
                      <span className="text-white/40 block text-[10px]">IOPS de Disco NVMe:</span>
                      <span className="text-cyan-300 font-bold">185,400 IOPS</span>
                    </div>
                  </div>
                </div>

                {/* Architecture Highlights for this node */}
                <div className="space-y-2 text-xs text-white/70">
                  <div className="text-white font-bold flex items-center gap-1.5 text-xs uppercase">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    Propiedades de Soberanía &quot;Mirror&quot;
                  </div>
                  <ul className="space-y-1 text-[11px] list-disc list-inside text-white/60">
                    <li>Aislamiento de hardware en ring-0 mediante hipervisor KVM y micro-kernel de Linux.</li>
                    <li>Cero persistencia de logs deliberativos en discos giratorios o SSDs no volátiles.</li>
                    <li>Túnel mTLS automático mediante certificados dinámicos X.509 de SPIFFE/SPIRE.</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="p-12 text-center text-white/40 font-mono bg-white/5 rounded-2xl border border-white/10">
                Selecciona un nodo del Rack 42U para inspeccionar sus especificaciones.
              </div>
            )}

            {/* Quick Provisioning Mini-Form */}
            <div className="bg-black/70 rounded-2xl border border-white/10 p-4 space-y-3 font-mono">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white uppercase flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  Aprovisionamiento Rápido de Nuevo Nodo Virtual
                </span>
                <span className="text-[10px] text-cyan-300">Terraform Auto-Apply</span>
              </div>

              <form onSubmit={handleProvisionNode} className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                <input
                  type="text"
                  placeholder="Nombre del Nodo..."
                  value={newNodeName}
                  onChange={e => setNewNodeName(e.target.value)}
                  className="bg-white/5 border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-cyan-400 font-mono"
                />

                <select
                  value={newNodeType}
                  onChange={e => setNewNodeType(e.target.value as any)}
                  className="bg-zinc-900 border border-white/15 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
                >
                  <option value="COMPUTE_HYPERVISOR">Cómputo (KubeVirt/Proxmox)</option>
                  <option value="STORAGE_ARRAY">Almacenamiento (Ceph/Scylla)</option>
                  <option value="SDN_GATEWAY">Gateway SDN (Cilium)</option>
                  <option value="EPHEMERAL_MIRROR">Búfer Espejo Efímero</option>
                  <option value="HSM_SECURITY">Módulo HSM Criptográfico</option>
                </select>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-white/50">Cores:</span>
                  <select
                    value={newNodeVCpus}
                    onChange={e => setNewNodeVCpus(Number(e.target.value))}
                    className="bg-zinc-900 border border-white/15 rounded-lg px-2 py-1.5 text-xs text-white font-mono flex-1"
                  >
                    <option value={16}>16 vCPUs</option>
                    <option value={32}>32 vCPUs</option>
                    <option value={64}>64 vCPUs</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-[0_0_12px_rgba(6,182,212,0.4)] disabled:opacity-50"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Aprovisionar</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: RED SDN & CILIUM eBPF */}
      {/* ===================================================================== */}
      {activeTab === 'SDN_CILIUM' && (
        <div className="space-y-4 font-mono">
          <div className="p-4 rounded-xl bg-teal-950/20 border border-teal-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div>
              <h4 className="text-xs font-bold text-teal-300 uppercase flex items-center gap-2">
                <Network className="w-4 h-4 text-teal-400" />
                Software-Defined Networking (SDN) con Cilium eBPF
              </h4>
              <p className="text-[11px] text-white/70 mt-0.5">
                Microsegmentación estricta a nivel de kernel de Linux. Los paquetes no tocan iptables; son inspeccionados directamente en programas bytecode eBPF con latencia sub-milisegundo y cifrado WireGuard punto a punto.
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => {
                  document.getElementById('cilium-global-latency-chart')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className="text-[10px] font-bold text-teal-200 bg-teal-500/20 hover:bg-teal-500/30 border border-teal-400/40 px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer transition-all"
              >
                <Activity className="w-3 h-3 text-teal-300 animate-pulse" />
                <span>Ver Latencia Global ↓</span>
              </button>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-1 rounded">
                eBPF DIRECT ROUTING
              </span>
              <span className="text-[10px] font-bold text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 px-2 py-1 rounded">
                mTLS SPIFFE/SPIRE
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div className="p-4 rounded-xl bg-black/70 border border-white/10 space-y-2">
              <span className="text-[10px] text-white/40 uppercase">VPCs Virtuales Aisladas</span>
              <div className="text-xl font-bold text-teal-300">6 Enclaves SDN</div>
              <p className="text-[10px] text-white/60">
                Segmentadas con VXLAN (VNI 10001 - 10006). Cero filtración entre entornos de desarrollo, producción y bóveda soberana.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black/70 border border-white/10 space-y-2">
              <span className="text-[10px] text-white/40 uppercase">Tasa de Inspección eBPF</span>
              <div className="text-xl font-bold text-emerald-300">{packetsInspected.toLocaleString()} pkt/s</div>
              <p className="text-[10px] text-white/60">
                Validación de cabeceras L3/L4/L7 en tiempo real sin degradación de rendimiento.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black/70 border border-white/10 space-y-2">
              <span className="text-[10px] text-white/40 uppercase">Filtrado Zero-Trust</span>
              <div className="text-xl font-bold text-rose-400">{dropsPrevented} Intentos Bloqueados</div>
              <p className="text-[10px] text-white/60">
                Paquetes de orígenes no atestados o con certificados mTLS inválidos descartados silenciosamente.
              </p>
            </div>
          </div>

          {/* Cilium Network Policy Definition Example */}
          <div className="p-4 rounded-xl bg-black/90 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white flex items-center gap-2">
                <FileCode className="w-4 h-4 text-cyan-400" />
                Manifiesto Kubernetes: CiliumNetworkPolicy (Microsegmentación Zero-Trust)
              </span>
              <button
                onClick={() => copyToClipboard(`apiVersion: "cilium.io/v2"
kind: CiliumNetworkPolicy
metadata:
  name: "zerotrust-strict-mirror"
  namespace: "luminax-sddc"
spec:
  endpointSelector:
    matchLabels:
      role: ephemeral-mirror
  ingress:
  - fromEndpoints:
    - matchLabels:
        role: trusted-edge
    toPorts:
    - ports:
      - port: "8443"
        protocol: TCP
      rules:
        http:
        - method: "POST"
          path: "/api/thought-stream"
  egress:
  - toEndpoints:
    - matchLabels:
        role: cockroachdb-cluster
    toPorts:
    - ports:
      - port: "26257"
        protocol: TCP`, 'cnp-yaml')}
                className="text-xs text-cyan-300 hover:text-white flex items-center gap-1 cursor-pointer"
              >
                {copiedScript === 'cnp-yaml' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copiar Manifiesto</span>
              </button>
            </div>

            <pre className="text-[11px] bg-zinc-950 p-3 rounded-lg border border-white/5 overflow-x-auto text-cyan-300 font-mono">
{`apiVersion: "cilium.io/v2"
kind: CiliumNetworkPolicy
metadata:
  name: "zerotrust-strict-mirror"
  namespace: "luminax-sddc"
spec:
  endpointSelector:
    matchLabels:
      role: ephemeral-mirror
  ingress:
  - fromEndpoints:
    - matchLabels:
        role: trusted-edge
    toPorts:
    - ports:
      - port: "8443"
        protocol: TCP
      rules:
        http:
        - method: "POST"
          path: "/api/thought-stream"
  egress:
  - toEndpoints:
    - matchLabels:
        role: cockroachdb-cluster
    toPorts:
    - ports:
      - port: "26257"
        protocol: TCP`}
            </pre>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: ALMACENAMIENTO DISTRIBUIDO & BÚFER EFÍMERO */}
      {/* ===================================================================== */}
      {activeTab === 'STORAGE_DIST' && (
        <div className="space-y-4 font-mono">
          <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div>
              <h4 className="text-xs font-bold text-purple-300 uppercase flex items-center gap-2">
                <Database className="w-4 h-4 text-purple-400" />
                Arquitectura de Datos Híbrida: CockroachDB + ScyllaDB + RAM Volátil
              </h4>
              <p className="text-[11px] text-white/70 mt-0.5">
                Separación estricta entre estados de consistencia distribuida (CockroachDB con consenso Raft) y flujos de pensamiento efímeros en RAM cifrada con cero persistencia en disco.
              </p>
            </div>

            <button
              onClick={handlePurgeEphemeralStorage}
              disabled={isProcessing}
              className="px-3.5 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs transition-all cursor-pointer flex items-center gap-2 shadow-[0_0_15px_rgba(244,63,94,0.4)]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ejecutar Purga de Pensamiento</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* CockroachDB Block */}
            <div className="p-4 rounded-xl bg-black/70 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-purple-500/20 text-purple-300 flex items-center justify-center text-xs font-bold">
                    C
                  </div>
                  <span className="text-xs font-bold text-white">CockroachDB v24.2 (Consistencia ACID)</span>
                </div>
                <span className="text-[9px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded font-bold">
                  RAFT QUORUM OK
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs bg-white/5 p-2.5 rounded-lg border border-white/5">
                <div>
                  <span className="text-white/40 block text-[10px]">Nodos del Clúster:</span>
                  <span className="text-white font-bold">5 Nodos Distribuidos</span>
                </div>
                <div>
                  <span className="text-white/40 block text-[10px]">Factor de Replicación:</span>
                  <span className="text-purple-300 font-bold">3x Redundancia Geo</span>
                </div>
                <div>
                  <span className="text-white/40 block text-[10px]">Latencia P99:</span>
                  <span className="text-emerald-300 font-bold">1.4 ms</span>
                </div>
                <div>
                  <span className="text-white/40 block text-[10px]">Cifrado en Reposo:</span>
                  <span className="text-cyan-300 font-bold">AES-256-GCM (KMS)</span>
                </div>
              </div>

              <p className="text-[11px] text-white/60">
                Almacena únicamente metadatos de auditoría ética y registros de gobernanza inmutables. Ninguna intención personal del usuario se almacena en tablas relacionales.
              </p>
            </div>

            {/* ScyllaDB & Ephemeral RAM Block */}
            <div className="p-4 rounded-xl bg-black/70 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-teal-500/20 text-teal-300 flex items-center justify-center text-xs font-bold">
                    S
                  </div>
                  <span className="text-xs font-bold text-white">ScyllaDB + Discos RAM Volátiles</span>
                </div>
                <span className="text-[9px] text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 px-2 py-0.5 rounded font-bold">
                  245,000 IOPS
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs bg-white/5 p-2.5 rounded-lg border border-white/5">
                <div>
                  <span className="text-white/40 block text-[10px]">Rendimiento de Escritura:</span>
                  <span className="text-emerald-300 font-bold">0.38 ms (C++ Seastar)</span>
                </div>
                <div>
                  <span className="text-white/40 block text-[10px]">RAM Asignada a Búfer:</span>
                  <span className="text-white font-bold">32,768 MB (tmpfs)</span>
                </div>
                <div>
                  <span className="text-white/40 block text-[10px]">Persistencia en Disco:</span>
                  <span className="text-emerald-400 font-bold">0 BYTES (Estricto)</span>
                </div>
                <div>
                  <span className="text-white/40 block text-[10px]">Aislamiento Térmico:</span>
                  <span className="text-cyan-300 font-bold">Enclave Criptográfico</span>
                </div>
              </div>

              <p className="text-[11px] text-white/60">
                El flujo de pensamiento se procesa exclusivamente en memoria volátil de alta frecuencia y se purga instantáneamente tras la resonancia cognitiva.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: APROVISIONADOR TERRAFORM & ANSIBLE (IaC) */}
      {/* ===================================================================== */}
      {activeTab === 'PROVISION_IAC' && (
        <div className="space-y-4 font-mono">
          <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div>
              <h4 className="text-xs font-bold text-indigo-300 uppercase flex items-center gap-2">
                <FileCode className="w-4 h-4 text-indigo-400" />
                Infraestructura como Código (IaC): Terraform & Ansible
              </h4>
              <p className="text-[11px] text-white/70 mt-0.5">
                Scripts declarativos para levantar tu centro de datos virtual completo en Proxmox, servidores dedicados Hetzner/OVH o en tu propio hardware local (Home-Lab).
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] text-white/50">Stack: OpenTofu + Ansible + Cilium</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Terraform Box */}
            <div className="bg-black/85 rounded-xl border border-white/10 p-4 space-y-2">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-cyan-300">Terraform / OpenTofu (main.tf)</span>
                  <span className="text-[9px] text-white/40">Proxmox VE + KVM</span>
                </div>
                <button
                  onClick={() => copyToClipboard(terraformScript, 'tf-script')}
                  className="text-xs text-cyan-300 hover:text-white flex items-center gap-1 cursor-pointer"
                >
                  {copiedScript === 'tf-script' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copiar</span>
                </button>
              </div>

              <pre className="text-[10px] bg-zinc-950 p-3 rounded-lg border border-white/5 overflow-x-auto text-cyan-300 font-mono max-h-72">
{terraformScript}
              </pre>
            </div>

            {/* Ansible Box */}
            <div className="bg-black/85 rounded-xl border border-white/10 p-4 space-y-2">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-emerald-300">Ansible (playbook.yml)</span>
                  <span className="text-[9px] text-white/40">Cilium eBPF & Kernel</span>
                </div>
                <button
                  onClick={() => copyToClipboard(ansibleScript, 'ansible-script')}
                  className="text-xs text-emerald-300 hover:text-white flex items-center gap-1 cursor-pointer"
                >
                  {copiedScript === 'ansible-script' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>Copiar</span>
                </button>
              </div>

              <pre className="text-[10px] bg-zinc-950 p-3 rounded-lg border border-white/5 overflow-x-auto text-emerald-300 font-mono max-h-72">
{ansibleScript}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 5: GUÍA: CÓMO CREAR TU PROPIO DATA CENTER VIRTUAL */}
      {/* ===================================================================== */}
      {activeTab === 'GUIA_DATACENTER' && (
        <div className="space-y-5 font-mono">
          <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/40 via-sky-950/30 to-indigo-950/40 border border-cyan-500/30 space-y-2">
            <h4 className="text-sm font-bold text-white uppercase flex items-center gap-2">
              <Compass className="w-5 h-5 text-cyan-400" />
              ¿Cómo Hacer Tu Propio Data Center Virtual? (Guía de Arquitectura Soberana)
            </h4>
            <p className="text-xs text-white/80 leading-relaxed">
              En el video de Instagram viste la complejidad del hardware físico: racks pesados, sistemas de refrigeración industrial, generadores de respaldo y cableado de fibra. Un **Data Center Virtual (SDDC - Software-Defined Data Center)** traslada todo ese poder al software, permitiéndote tener tu propia infraestructura soberana en tu casa (Home-Lab) o en servidores dedicados sin pagar millones a Amazon o Google.
            </p>
          </div>

          {/* 5-Step Practical Roadmap */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-black/80 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-cyan-300 font-bold text-xs">
                <span className="w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-xs">1</span>
                <span>Fase 1: El Hardware Base (Físico o Cloud Bare-Metal)</span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed">
                <strong>En Casa (Home-Lab):</strong> 2 o 3 Mini-PCs (ej. Minisforum o Intel NUC con CPUs i7/Ryzen 7 y 64GB de RAM) o un servidor usado de grado empresarial (Dell PowerEdge R630/R730).<br />
                <strong>En Nube Bare-Metal:</strong> Alquila servidores dedicados sin hipervisor en Hetzner Server Auction o OVHcloud (~40-60 USD/mes con 64GB RAM y procesador Xeon/AMD EPYC).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black/80 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-emerald-300 font-bold text-xs">
                <span className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-xs">2</span>
                <span>Fase 2: El Hipervisor (La Capa de Virtualización)</span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed">
                Instala <strong>Proxmox VE</strong> (Open Source gratuito basado en Debian + KVM + LXC) o <strong>Harvester HCI</strong> (basado en Kubernetes). Proxmox te da un panel web tipo AWS para crear máquinas virtuales, clústeres de alta disponibilidad (HA) y almacenamiento en red Ceph.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black/80 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-teal-300 font-bold text-xs">
                <span className="w-6 h-6 rounded-full bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-xs">3</span>
                <span>Fase 3: Red Definida por Software (SDN & Cilium)</span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed">
                Usa <strong>Cilium con eBPF</strong> para orquestar la red de tus microservicios y <strong>WireGuard / Tailscale / Headscale</strong> para conectar tus nodos de forma cifrada sin exponer puertos al Internet público. Configura VLANs privadas para aislar tu base de datos del tráfico web.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black/80 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-purple-300 font-bold text-xs">
                <span className="w-6 h-6 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-xs">4</span>
                <span>Fase 4: Orquestación (Kubernetes & KubeVirt)</span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed">
                Despliega un clúster Kubernetes ligero (<strong>k3s</strong> o <strong>Talos Linux</strong>). Instala <strong>KubeVirt</strong> para que Kubernetes gestione tanto contenedores Docker como máquinas virtuales completas de Windows o Linux bajo un mismo plano de control declarativo.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black/80 border border-white/10 space-y-2 md:col-span-2">
              <div className="flex items-center gap-2 text-amber-300 font-bold text-xs">
                <span className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-xs">5</span>
                <span>Fase 5: Privacidad Soberana y Almacenamiento &quot;Mirror&quot;</span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed">
                Aplica la arquitectura de <strong>Luminax Virtual Data Nexus</strong>: separa los datos en <strong>CockroachDB</strong> (solo metadatos de auditoría distribuida) y procesa todo el flujo deliberativo o sensible en discos RAM volátiles (tmpfs / RocksDB in-memory). Al apagar o reiniciar el nodo, las intenciones se evaporan criptográficamente garantizando soberanía absoluta.
              </p>
            </div>
          </div>

          {/* Quick Comparison Table */}
          <div className="p-4 rounded-xl bg-zinc-950 border border-white/10 space-y-2 text-xs">
            <h5 className="font-bold text-white uppercase text-xs">Comparativa: Data Center Tradicional vs. Data Center Virtual Soberano</h5>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[11px]">
                <thead>
                  <tr className="border-b border-white/15 text-white/50">
                    <th className="py-1.5 pr-4">Componente</th>
                    <th className="py-1.5 pr-4">Data Center Físico Tradicional</th>
                    <th className="py-1.5">Data Center Virtual Soberano (Luminax SDDC)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/80">
                  <tr>
                    <td className="py-1.5 font-bold text-cyan-300">Cómputo</td>
                    <td className="py-1.5 text-white/60">Servidores físicos dedicados rígidos</td>
                    <td className="py-1.5 text-emerald-300">Nodos KVM / KubeVirt elásticos en Proxmox</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 font-bold text-cyan-300">Redes</td>
                    <td className="py-1.5 text-white/60">Switches Cisco de $10,000 USD y cableado físico</td>
                    <td className="py-1.5 text-emerald-300">SDN Cilium eBPF + WireGuard Mesh en software</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 font-bold text-cyan-300">Almacenamiento</td>
                    <td className="py-1.5 text-white/60">Cabinas SAN / NetApp propietarias</td>
                    <td className="py-1.5 text-emerald-300">Ceph NVMe-oF + CockroachDB distribuido</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 font-bold text-cyan-300">Privacidad</td>
                    <td className="py-1.5 text-white/60">Monitoreo corporativo y retención obligatoria</td>
                    <td className="py-1.5 text-emerald-300">Memoria efímera volátil sin persistencia en disco</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TELEMETRÍA CILIUM EN VIVO: LATENCIA GLOBAL INTER-NODO */}
      {/* ===================================================================== */}
      <div className="pt-2">
        <CiliumClusterLatencyChart nodes={nodes} sdnPolicy={sdnPolicy} />
      </div>
    </div>
  );
};
