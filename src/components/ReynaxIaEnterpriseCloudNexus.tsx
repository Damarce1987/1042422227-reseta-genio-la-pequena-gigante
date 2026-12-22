import React, { useState } from 'react';
import { 
  Cloud, 
  Layers, 
  Cpu, 
  Database, 
  Lock, 
  Zap, 
  Activity, 
  Radio, 
  Sliders, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  RefreshCw, 
  EyeOff, 
  BarChart3, 
  Share2, 
  Globe, 
  Scale, 
  ArrowRightLeft, 
  ShieldCheck, 
  Server, 
  KeyRound, 
  Sparkles, 
  Network, 
  Boxes, 
  Terminal, 
  Key, 
  FileCode2, 
  Fingerprint, 
  ShieldAlert, 
  MonitorCheck,
  GitBranch,
  GitCommit,
  GitPullRequest,
  Check,
  AlertTriangle,
  Play,
  Copy,
  FolderTree,
  FileText,
  Workflow
} from 'lucide-react';
import { cn } from '../lib/utils';

type SubTab = 'PIPELINE_RUNNER' | 'WIF_CONFIG' | 'TERRAFORM_VET' | 'CODE_SPECS' | 'TEST_SUITE';

export const ReynaxIaEnterpriseCloudNexus = () => {
  const [activeTab, setActiveTab] = useState<'CICD_SECURITY' | 'IAM_MANAGEMENT' | 'FREQUENCY_FILTER' | 'PUBSUB_EDA' | 'CLOUD_OPS_MONITOR' | 'EPHEMERAL_PRIVACY'>('CICD_SECURITY');
  const [cicdSubTab, setCicdSubTab] = useState<SubTab>('PIPELINE_RUNNER');
  
  const [frequencyIsolation, setFrequencyIsolation] = useState<number>(93);
  const [isProvisioning, setIsProvisioning] = useState<boolean>(false);
  const [cmekStatus, setCmekStatus] = useState<'ACTIVE' | 'ROTATING'>('ACTIVE');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // CI/CD Simulator States
  const [selectedScenario, setSelectedScenario] = useState<'SUCCESS_US_CENTRAL1' | 'VIOLATION_EUROPE_WEST3' | 'EMERGENCY_BYPASS'>('SUCCESS_US_CENTRAL1');
  const [pipelineRunning, setPipelineRunning] = useState<boolean>(false);
  const [pipelineStep, setPipelineStep] = useState<number>(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [violationsOutput, setViolationsOutput] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    showToast(`Copiado al portapapeles: ${key}`);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleApplyTerraform = () => {
    setIsProvisioning(true);
    showToast('Ejecutando Terraform Plan & Apply en Google Cloud Build con Workload Identity...');
    setTimeout(() => {
      setIsProvisioning(false);
      showToast('✅ Infraestructura provisionada: Cloud Spanner (Multi-Region), VPC Peering & Cloud Run Go instances en servicio.');
    }, 1300);
  };

  const handleRotateCmek = () => {
    setCmekStatus('ROTATING');
    showToast('Iniciando rotación de claves CMEK en Google Cloud KMS...');
    setTimeout(() => {
      setCmekStatus('ACTIVE');
      showToast('🛡️ Clave CMEK rotada exitosamente. Todos los shards de Cloud Spanner re-encriptados.');
    }, 1500);
  };

  // Run CI/CD Pipeline Simulation
  const runPipelineSimulation = () => {
    setPipelineRunning(true);
    setPipelineStep(1);
    setViolationsOutput(null);
    setLogs([
      `[${new Date().toLocaleTimeString()}] INICIANDO PIPELINE: Reynax-IA Secure CI/CD (Trigger: reynax-terraform-pipeline)`,
      `[${new Date().toLocaleTimeString()}] REPOSITORIO: Reynax-IA/infrastructure-live (Branch: main)`,
      `[${new Date().toLocaleTimeString()}] AUTENTICACIÓN: Intercambio OIDC con WIF (Pool: reynax-cicd-pool)...`
    ]);

    setTimeout(() => {
      setPipelineStep(2);
      setLogs(prev => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] ✅ WIF TOKEN OIDC EMITIDO: STS Keyless Authentication exitosa para SA reynax-tf-deployer (TTL 3600s)`,
        `[${new Date().toLocaleTimeString()}] STEP 1: terraform init (Google Provider v4.80.0)`,
        `[${new Date().toLocaleTimeString()}] STEP 2: terraform plan -out=tfplan.binary`
      ]);
    }, 900);

    setTimeout(() => {
      setPipelineStep(3);
      setLogs(prev => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] STEP 3: terraform show -json tfplan.binary > tfplan.json (JSON normalizado)`,
        `[${new Date().toLocaleTimeString()}] STEP 4: Cargando Policy Library local (./policy-library/policies/constraints/restrict_locations.yaml)...`,
        `[${new Date().toLocaleTimeString()}] STEP 5: Ejecutando 'gcloud beta terraform vet tfplan.json --policy-library=./policy-library' (Shift-Left Governance)...`
      ]);

      if (selectedScenario === 'VIOLATION_EUROPE_WEST3') {
        const errorJson = JSON.stringify([
          {
            constraint: "GCPResourceLocationsConstraintV1.restrict_reynax_locations",
            severity: "high",
            message: "Resource //compute.googleapis.com/projects/reynax-ia/regions/europe-west3/addresses/disallowed-test-ip is located in europe-west3, which is not in the list of allowed locations: [us-central1, us-central1-a, global]"
          }
        ], null, 2);
        
        setViolationsOutput(errorJson);
        setLogs(prev => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] ❌ ERROR: Violación de política detectada por 'terraform vet'!`,
          `[${new Date().toLocaleTimeString()}] 🛑 PIPELINE TERMINADO CON CÓDIGO DE SALIDA 1. Terraform Apply BLOQUEADO.`
        ]);
        setPipelineRunning(false);
      } else {
        setViolationsOutput("[] (0 violaciones encontradas)");
        setTimeout(() => {
          setPipelineStep(4);
          setLogs(prev => [
            ...prev,
            `[${new Date().toLocaleTimeString()}] ✅ VET PASSED: El plan cumple con las restricciones regionales (us-central1, us-central1-a, global).`,
            `[${new Date().toLocaleTimeString()}] STEP 6: terraform apply -auto-approve tfplan.binary`,
            `[${new Date().toLocaleTimeString()}] 🚀 DESPLIEGUE EXITOSO: Infraestructura aprovisionada conforme a las directivas de seguridad.`
          ]);
          setPipelineRunning(false);
        }, 1100);
      }
    }, 2000);
  };

  const codeSnippets = {
    providerTf: `terraform {
  required_version = ">= 1.3.0"
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 4.80.0"
    }
  }
}

provider "google" {
  project = "reynax-ia"
  region  = "us-central1"
  zone    = "us-central1-a"
}`,
    wifTf: `# 1. Crear el Pool de Workload Identity
resource "google_iam_workload_identity_pool" "cicd_pool" {
  workload_identity_pool_id = "reynax-cicd-pool"
  display_name              = "Reynax CI/CD Pool"
  description               = "Pool de identidad para la autenticación sin llaves del pipeline de CI/CD"
  disabled                  = false
}

# 2. Configurar el Proveedor OIDC para GitHub
resource "google_iam_workload_identity_pool_provider" "github_provider" {
  workload_identity_pool_id          = google_iam_workload_identity_pool.cicd_pool.workload_identity_pool_id
  workload_identity_pool_provider_id = "reynax-github-provider"
  display_name                       = "Reynax GitHub Provider"
  description                        = "Proveedor OIDC para flujos de trabajo de GitHub Actions"

  attribute_mapping = {
    "google.subject"             = "assertion.sub"
    "attribute.repository"       = "assertion.repository"
    "attribute.repository_owner" = "assertion.repository_owner"
    "attribute.actor"            = "assertion.actor"
  }

  # Condición CEL de seguridad para restringir el acceso únicamente a nuestra organización y repositorio
  attribute_condition = "assertion.repository_owner == 'Reynax-IA'"

  oidc {
    issuer_uri = "https://token.actions.githubusercontent.com"
  }
}

# 3. Cuenta de Servicio de Google Cloud para el Despliegue de Terraform
resource "google_service_account" "tf_deploy_sa" {
  account_id   = "reynax-tf-deployer"
  display_name = "Reynax Terraform Deployer"
  description  = "Cuenta de servicio utilizada por el pipeline de CI/CD para planificar y aplicar Terraform"
}

# 4. Vincular el rol de Workload Identity User al repositorio específico de GitHub
resource "google_service_account_iam_binding" "wif_user_binding" {
  service_account_id = google_service_account.tf_deploy_sa.name
  role               = "roles/iam.workloadIdentityUser"

  members = [
    "principalSet://iam.googleapis.com/\${google_iam_workload_identity_pool.cicd_pool.name}/attribute.repository/Reynax-IA/infrastructure-live"
  ]
}

# 5. Roles mínimos necesarios para desplegar infraestructura en Reynax-IA
resource "google_project_iam_member" "deploy_sa_editor" {
  project = "reynax-ia"
  role    = "roles/editor"
  member  = "serviceAccount:\${google_service_account.tf_deploy_sa.email}"
}

# Permiso adicional necesario para que terraform vet pueda consultar las políticas de la organización y ancestros
resource "google_project_iam_member" "deploy_sa_reviewer" {
  project = "reynax-ia"
  role    = "roles/viewer"
  member  = "serviceAccount:\${google_service_account.tf_deploy_sa.email}"
}`,
    cloudbuildYaml: `steps:
  # Paso 1: Inicializar el directorio de trabajo de Terraform
  - name: 'hashicorp/terraform:1.5.7'
    id: 'Terraform Init'
    entrypoint: 'sh'
    args:
      - '-c'
      - |
        terraform init

  # Paso 2: Generar el archivo de planificación binaria
  - name: 'hashicorp/terraform:1.5.7'
    id: 'Terraform Plan'
    entrypoint: 'sh'
    args:
      - '-c'
      - |
        terraform plan -out=tfplan.binary

  # Paso 3: Convertir el plan binario a formato JSON compatible con OPA/vet
  - name: 'hashicorp/terraform:1.5.7'
    id: 'Convertir Plan a JSON'
    entrypoint: 'sh'
    args:
      - '-c'
      - |
        terraform show -json tfplan.binary > tfplan.json

  # Paso 4: Descargar o verificar la Policy Library local
  - name: 'gcr.io/google.com/cloudsdktool/cloud-sdk:latest'
    id: 'Instalar Herramientas de Validación'
    entrypoint: 'sh'
    args:
      - '-c'
      - |
        gcloud components install terraform-tools --quiet

  # Paso 5: Ejecutar la Validación de Políticas (gcloud beta terraform vet)
  # Si hay violaciones con severidad "high", el pipeline terminará con error > 0, deteniendo el deploy.
  - name: 'gcr.io/google.com/cloudsdktool/cloud-sdk:latest'
    id: 'Ejecutar Terraform Vet'
    entrypoint: 'sh'
    args:
      - '-c'
      - |
        echo "Iniciando validación de políticas geográficas e infraestructurales..."
        gcloud beta terraform vet tfplan.json --policy-library=./policy-library --format=json > violations.json
        
        cat violations.json
        
        if [ "$(cat violations.json)" != "[]" ]; then
          echo "ERROR: Se han detectado violaciones a las políticas de gobernanza de Reynax-IA."
          exit 1
        else
          echo "ÉXITO: El plan de Terraform cumple con todas las políticas de gobernanza."
        fi

  # Paso 6: Aplicar Cambios (Solo en main tras aprobación de políticas)
  - name: 'hashicorp/terraform:1.5.7'
    id: 'Terraform Apply'
    entrypoint: 'sh'
    args:
      - '-c'
      - |
        terraform apply -auto-approve tfplan.binary

logsBucket: 'gs://reynax-cloudbuild-logs-us-central1'
options:
  logging: GCS_ONLY
  requestedVerifyOption: 'VERIFIED'`,
    restrictLocationsYaml: `apiVersion: constraints.gatekeeper.sh/v1alpha1
kind: GCPResourceLocationsConstraintV1
metadata:
  name: restrict_reynax_locations
  annotations:
    description: "Garantiza que todos los recursos de Reynax-IA se desplieguen exclusivamente en us-central1 y us-central1-a."
spec:
  severity: high
  match:
    ancestries:
      - "organizations/**"
    addresses:
      - "**"
  parameters:
    allowed_locations:
      - "us-central1"
      - "us-central1-a"
      - "global" # Permitido para recursos globales obligatorios (WIF, IAM)`
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-sky-950/40 via-black/85 to-black/95 border border-sky-500/30 shadow-[0_20px_60px_rgba(14,165,233,0.18)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-sky-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shrink-0">
            <Cloud className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-sky-300 px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/30">
                GCP ENTERPRISE CLOUD NEXUS
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                KEYLESS WIF • TERRAFORM VET (SHIFT-LEFT)
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Reynax-IA Enterprise Cloud Nexus
            </h3>
            <p className="text-xs text-white/60">Arquitectura resiliente para la gestión inteligente de recursos en Google Cloud Platform con CI/CD Seguro.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">DATA STORE ACID</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-sky-400 font-mono">Cloud Spanner</span>
              <span className="text-xs font-semibold text-emerald-400">99.999% SLA</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-sky-500/20 text-sky-300 border-sky-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(14,165,233,0.2)]">
            <ShieldCheck className="w-4 h-4 text-sky-400" />
            <span>WIF KEYLESS AUTH</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Next.js + Tailwind CSS' },
          { icon: Cpu, label: 'Backend Execution', value: 'Cloud Run (Go Microservices)' },
          { icon: Database, label: 'Distributed Database', value: 'Cloud Spanner (Multi-Region)' },
          { icon: Key, label: 'Auth & Privileges', value: 'Workload Identity Federation' },
          { icon: Server, label: 'IaC & Governance', value: 'Cloud Build & Terraform Vet' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-sky-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Navigation Tabs */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-sky-400" />
            Consola de Gobernanza y Orquestación Cloud Enterprise
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['CICD_SECURITY', 'IAM_MANAGEMENT', 'FREQUENCY_FILTER', 'PUBSUB_EDA', 'CLOUD_OPS_MONITOR', 'EPHEMERAL_PRIVACY'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-sky-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'CICD_SECURITY' ? '🛡️ CI/CD Seguro (WIF & Vet)' : 
                 tab === 'IAM_MANAGEMENT' ? 'Gestión IAM' : 
                 tab === 'FREQUENCY_FILTER' ? 'Filtro Frecuencia' : 
                 tab === 'PUBSUB_EDA' ? 'Pub/Sub EDA' : 
                 tab === 'CLOUD_OPS_MONITOR' ? 'Cloud Operations' : 'Privacidad Efímera'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab: CI/CD Seguro: Workload Identity Federation & Terraform Vet */}
        {activeTab === 'CICD_SECURITY' && (
          <div className="space-y-5">
            {/* Sub-nav for CI/CD Module */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 flex-wrap gap-2">
              <div className="flex items-center gap-1.5 bg-black/60 p-1 rounded-lg border border-white/10">
                {[
                  { id: 'PIPELINE_RUNNER', label: 'Simulador Pipeline', icon: Play },
                  { id: 'WIF_CONFIG', label: 'WIF & Keyless Hub', icon: KeyRound },
                  { id: 'TERRAFORM_VET', label: 'Gobernanza Shift-Left', icon: ShieldCheck },
                  { id: 'CODE_SPECS', label: 'Especificaciones HCL/YAML', icon: FileCode2 },
                  { id: 'TEST_SUITE', label: 'Casos de Prueba & Rollback', icon: Terminal }
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => setCicdSubTab(item.id as SubTab)}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded text-[11px] font-bold transition-all cursor-pointer",
                      cicdSubTab === item.id 
                        ? "bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow" 
                        : "text-white/60 hover:text-white"
                    )}
                  >
                    <item.icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="text-[10px] text-sky-400 font-bold flex items-center gap-1 bg-sky-500/10 px-2.5 py-1 rounded border border-sky-500/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                REGION ENFORCED: us-central1 & us-central1-a
              </div>
            </div>

            {/* SubTab 1: Pipeline Runner Simulator */}
            {cicdSubTab === 'PIPELINE_RUNNER' && (
              <div className="space-y-4">
                {/* Visual Architecture Diagram */}
                <div className="p-4 bg-black/60 rounded-xl border border-sky-500/20 space-y-3">
                  <div className="text-xs font-bold text-sky-300 uppercase flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Workflow className="w-4 h-4 text-sky-400" />
                      Flujo de CI/CD Seguro: Autenticación Keyless y Validación Estática
                    </span>
                    <span className="text-[9px] text-white/50">SHIFT-LEFT GOVERNANCE FLOW</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center text-[10px]">
                    <div className={cn(
                      "p-2.5 rounded-lg border transition-all flex flex-col items-center justify-center gap-1",
                      pipelineStep >= 1 ? "bg-sky-500/20 border-sky-500 text-sky-200" : "bg-white/5 border-white/10 text-white/50"
                    )}>
                      <GitCommit className="w-4 h-4 text-sky-400" />
                      <span className="font-bold">1. Git Push</span>
                      <span className="text-[8px] text-white/40">Repo / Branch</span>
                    </div>

                    <div className={cn(
                      "p-2.5 rounded-lg border transition-all flex flex-col items-center justify-center gap-1",
                      pipelineStep >= 2 ? "bg-emerald-500/20 border-emerald-500 text-emerald-200" : "bg-white/5 border-white/10 text-white/50"
                    )}>
                      <Key className="w-4 h-4 text-emerald-400" />
                      <span className="font-bold">2. WIF Keyless</span>
                      <span className="text-[8px] text-white/40">OIDC Token (1h)</span>
                    </div>

                    <div className={cn(
                      "p-2.5 rounded-lg border transition-all flex flex-col items-center justify-center gap-1",
                      pipelineStep >= 2 ? "bg-sky-500/20 border-sky-500 text-sky-200" : "bg-white/5 border-white/10 text-white/50"
                    )}>
                      <Layers className="w-4 h-4 text-sky-400" />
                      <span className="font-bold">3. TF Plan</span>
                      <span className="text-[8px] text-white/40">tfplan.binary</span>
                    </div>

                    <div className={cn(
                      "p-2.5 rounded-lg border transition-all flex flex-col items-center justify-center gap-1",
                      pipelineStep >= 3 ? "bg-sky-500/20 border-sky-500 text-sky-200" : "bg-white/5 border-white/10 text-white/50"
                    )}>
                      <FileCode2 className="w-4 h-4 text-sky-400" />
                      <span className="font-bold">4. JSON Export</span>
                      <span className="text-[8px] text-white/40">tfplan.json</span>
                    </div>

                    <div className={cn(
                      "p-2.5 rounded-lg border transition-all flex flex-col items-center justify-center gap-1",
                      violationsOutput && selectedScenario === 'VIOLATION_EUROPE_WEST3' 
                        ? "bg-rose-500/30 border-rose-500 text-rose-200 animate-pulse" 
                        : pipelineStep >= 3 
                        ? "bg-indigo-500/20 border-indigo-500 text-indigo-200" 
                        : "bg-white/5 border-white/10 text-white/50"
                    )}>
                      <ShieldAlert className="w-4 h-4 text-amber-400" />
                      <span className="font-bold">5. terraform vet</span>
                      <span className="text-[8px] text-white/40">OPA Policy Gate</span>
                    </div>

                    <div className={cn(
                      "p-2.5 rounded-lg border transition-all flex flex-col items-center justify-center gap-1",
                      pipelineStep >= 4 ? "bg-emerald-500/20 border-emerald-500 text-emerald-200" : "bg-white/5 border-white/10 text-white/50"
                    )}>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span className="font-bold">6. TF Apply</span>
                      <span className="text-[8px] text-white/40">Cloud Deploy</span>
                    </div>
                  </div>
                </div>

                {/* Scenario Selector & Action Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    {
                      id: 'SUCCESS_US_CENTRAL1',
                      title: 'Caso A: Despliegue Conforme',
                      desc: 'Recursos ubicados en us-central1 y us-central1-a (Aprobado).',
                      status: 'PASS'
                    },
                    {
                      id: 'VIOLATION_EUROPE_WEST3',
                      title: 'Caso B: Violación Regional',
                      desc: 'Intento de desplegar en europe-west3 (Bloqueado por vet).',
                      status: 'BLOCK'
                    },
                    {
                      id: 'EMERGENCY_BYPASS',
                      title: 'Caso C: Bypass de Emergencia',
                      desc: 'Actualización gobernada de policy-library con auditoría.',
                      status: 'AUDIT'
                    }
                  ].map(scenario => (
                    <button
                      key={scenario.id}
                      onClick={() => setSelectedScenario(scenario.id as any)}
                      className={cn(
                        "p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between",
                        selectedScenario === scenario.id 
                          ? "bg-sky-950/60 border-sky-400 text-white shadow-[0_0_15px_rgba(14,165,233,0.2)]" 
                          : "bg-white/5 border-white/10 text-white/70 hover:border-white/20"
                      )}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-white">{scenario.title}</span>
                          <span className={cn(
                            "text-[9px] px-1.5 py-0.5 rounded font-bold",
                            scenario.status === 'PASS' ? "bg-emerald-500/20 text-emerald-400" :
                            scenario.status === 'BLOCK' ? "bg-rose-500/20 text-rose-400" : "bg-amber-500/20 text-amber-400"
                          )}>
                            {scenario.status}
                          </span>
                        </div>
                        <p className="text-[10px] text-white/50">{scenario.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={runPipelineSimulation}
                    disabled={pipelineRunning}
                    className="flex-1 py-3 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 shadow-lg shadow-sky-500/20"
                  >
                    <Play className={cn("w-4 h-4 text-black", pipelineRunning && "animate-spin")} />
                    {pipelineRunning ? "EJECUTANDO VALIDACIÓN Y DESPLIEGUE EN CLOUD BUILD..." : "DISPARAR PIPELINE DE CI/CD CON TERRAFORM VET"}
                  </button>
                </div>

                {/* Console Logs Terminal */}
                <div className="p-4 bg-black/90 rounded-xl border border-white/10 font-mono space-y-2">
                  <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs">
                    <span className="text-white/60 flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5 text-sky-400" />
                      Cloud Build Execution Logs (gs://reynax-cloudbuild-logs-us-central1)
                    </span>
                    <span className="text-[9px] text-emerald-400">LOGGING: GCS_ONLY • VERIFIED</span>
                  </div>

                  <div className="text-[11px] text-white/80 space-y-1 max-h-48 overflow-y-auto pr-2">
                    {logs.length === 0 ? (
                      <span className="text-white/40 italic">Haz clic en 'DISPARAR PIPELINE' para iniciar la simulación de validación de políticas...</span>
                    ) : (
                      logs.map((log, i) => (
                        <div key={i} className={cn(
                          log.includes('ERROR') || log.includes('❌') ? "text-rose-400 font-bold" :
                          log.includes('EXITOSO') || log.includes('✅') ? "text-emerald-400 font-bold" :
                          log.includes('STEP') ? "text-sky-300 font-semibold" : "text-white/70"
                        )}>
                          {log}
                        </div>
                      ))
                    )}
                  </div>

                  {violationsOutput && (
                    <div className="mt-3 p-3 bg-black/80 rounded-lg border border-rose-500/40 text-xs">
                      <div className="text-[10px] text-rose-400 font-bold uppercase mb-1 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Salida de 'gcloud beta terraform vet' (violations.json):
                      </div>
                      <pre className="text-[10px] text-rose-300 font-mono overflow-x-auto whitespace-pre-wrap">{violationsOutput}</pre>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SubTab 2: Workload Identity Federation Hub */}
            {cicdSubTab === 'WIF_CONFIG' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                    <div className="text-xs text-sky-300 font-bold flex items-center gap-2">
                      <KeyRound className="w-4 h-4 text-sky-400" />
                      Workload Identity Pool & Provider
                    </div>
                    <div className="text-[11px] text-white/70 space-y-1.5 font-mono">
                      <div><strong className="text-white">Pool ID:</strong> reynax-cicd-pool</div>
                      <div><strong className="text-white">Provider ID:</strong> reynax-github-provider</div>
                      <div><strong className="text-white">Issuer:</strong> https://token.actions.githubusercontent.com</div>
                      <div><strong className="text-white">CEL Condition:</strong> <span className="text-emerald-400">assertion.repository_owner == 'Reynax-IA'</span></div>
                    </div>
                  </div>

                  <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                    <div className="text-xs text-sky-300 font-bold flex items-center gap-2">
                      <Fingerprint className="w-4 h-4 text-emerald-400" />
                      Service Account & Least Privilege
                    </div>
                    <div className="text-[11px] text-white/70 space-y-1.5 font-mono">
                      <div><strong className="text-white">SA Name:</strong> reynax-tf-deployer@reynax-ia.iam.gserviceaccount.com</div>
                      <div><strong className="text-white">Binding Role:</strong> roles/iam.workloadIdentityUser</div>
                      <div><strong className="text-white">Auditor Role:</strong> roles/viewer (para lectura de org policies)</div>
                      <div><strong className="text-white">Credenciales:</strong> 0 archivos JSON estáticos (100% Keyless)</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-sky-950/40 rounded-xl border border-sky-500/30 text-xs space-y-2">
                  <div className="font-bold text-sky-200 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-sky-400" />
                    Mapeo de Atributos OIDC en Workload Identity Federation
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed">
                    Se mapean <code className="text-sky-300">assertion.sub</code>, <code className="text-sky-300">assertion.repository</code> y <code className="text-sky-300">assertion.actor</code> para garantizar que únicamente las ejecuciones procedentes de repositorios autorizados dentro de la organización Reynax-IA puedan asumir el rol de despliegue mediante tokens temporales federados.
                  </p>
                </div>
              </div>
            )}

            {/* SubTab 3: Gobernanza Shift-Left con Terraform Vet */}
            {cicdSubTab === 'TERRAFORM_VET' && (
              <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3">
                  <div className="text-xs text-sky-300 font-bold flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-sky-400" />
                    Filosofía Shift-Left: Prevenir antes de Aprovisar
                  </div>
                  <p className="text-[11px] text-white/70 leading-relaxed">
                    <code className="text-sky-300">gcloud beta terraform vet</code> intercepta el plan de Terraform en formato JSON (<code className="text-sky-300">tfplan.json</code>) y lo evalúa contra las políticas empaquetadas en OPA/Rego antes de invocar <code className="text-sky-300">terraform apply</code>. Si se detecta un recurso fuera de la región autorizada, el pipeline falla de inmediato impidiendo cualquier cambio en la infraestructura real.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
                    <div className="p-3 bg-black/40 rounded-lg border border-white/5">
                      <div className="text-[9px] text-white/40">Ubicaciones Permitidas</div>
                      <div className="text-xs font-bold text-emerald-400">us-central1, us-central1-a, global</div>
                    </div>
                    <div className="p-3 bg-black/40 rounded-lg border border-white/5">
                      <div className="text-[9px] text-white/40">Nivel de Severidad</div>
                      <div className="text-xs font-bold text-rose-400">HIGH (Interrupción inmediata)</div>
                    </div>
                    <div className="p-3 bg-black/40 rounded-lg border border-white/5">
                      <div className="text-[9px] text-white/40">Motor de Evaluación</div>
                      <div className="text-xs font-bold text-indigo-300">OPA Constraint Framework</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                  <div className="text-xs text-white font-bold flex items-center gap-2">
                    <FolderTree className="w-4 h-4 text-sky-400" />
                    Estructura del Directorio de Políticas (policy-library)
                  </div>
                  <pre className="p-3 bg-black/60 rounded border border-white/10 text-[10px] text-sky-300 font-mono">
{`policy-library/
├── policies/
│   ├── constraints/
│   │   └── restrict_locations.yaml       <-- Restricción geográfica estricta
│   └── templates/
│       └── gcp_resource_location_v1.yaml <-- Plantilla Rego para evaluar ubicaciones`}
                  </pre>
                </div>
              </div>
            )}

            {/* SubTab 4: Code Specs Viewer */}
            {cicdSubTab === 'CODE_SPECS' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-bold text-white">
                  <span>Archivos de Configuración de Infraestructura & Pipelines</span>
                  <span className="text-[10px] text-sky-400 font-normal">HCL & YAML Specifications</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* wif.tf */}
                  <div className="p-3 bg-black/60 rounded-xl border border-white/10 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-sky-300 flex items-center gap-1.5">
                        <FileCode2 className="w-3.5 h-3.5" />
                        wif.tf (Workload Identity Federation)
                      </span>
                      <button 
                        onClick={() => copyToClipboard(codeSnippets.wifTf, 'wif.tf')}
                        className="text-[10px] text-white/60 hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        {copiedKey === 'wif.tf' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        {copiedKey === 'wif.tf' ? 'Copiado' : 'Copiar'}
                      </button>
                    </div>
                    <pre className="p-2.5 bg-black/80 rounded text-[9px] text-white/80 font-mono overflow-x-auto max-h-64 whitespace-pre-wrap">
                      {codeSnippets.wifTf}
                    </pre>
                  </div>

                  {/* cloudbuild.yaml */}
                  <div className="p-3 bg-black/60 rounded-xl border border-white/10 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-emerald-300 flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5" />
                        cloudbuild.yaml (Pipeline con terraform vet)
                      </span>
                      <button 
                        onClick={() => copyToClipboard(codeSnippets.cloudbuildYaml, 'cloudbuild.yaml')}
                        className="text-[10px] text-white/60 hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        {copiedKey === 'cloudbuild.yaml' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        {copiedKey === 'cloudbuild.yaml' ? 'Copiado' : 'Copiar'}
                      </button>
                    </div>
                    <pre className="p-2.5 bg-black/80 rounded text-[9px] text-white/80 font-mono overflow-x-auto max-h-64 whitespace-pre-wrap">
                      {codeSnippets.cloudbuildYaml}
                    </pre>
                  </div>

                  {/* restrict_locations.yaml */}
                  <div className="p-3 bg-black/60 rounded-xl border border-white/10 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
                        <ShieldAlert className="w-3.5 h-3.5" />
                        restrict_locations.yaml (Constraint)
                      </span>
                      <button 
                        onClick={() => copyToClipboard(codeSnippets.restrictLocationsYaml, 'restrict_locations.yaml')}
                        className="text-[10px] text-white/60 hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        {copiedKey === 'restrict_locations.yaml' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        {copiedKey === 'restrict_locations.yaml' ? 'Copiado' : 'Copiar'}
                      </button>
                    </div>
                    <pre className="p-2.5 bg-black/80 rounded text-[9px] text-white/80 font-mono overflow-x-auto max-h-64 whitespace-pre-wrap">
                      {codeSnippets.restrictLocationsYaml}
                    </pre>
                  </div>

                  {/* provider.tf */}
                  <div className="p-3 bg-black/60 rounded-xl border border-white/10 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-indigo-300 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" />
                        provider.tf (Default Region Configuration)
                      </span>
                      <button 
                        onClick={() => copyToClipboard(codeSnippets.providerTf, 'provider.tf')}
                        className="text-[10px] text-white/60 hover:text-white flex items-center gap-1 cursor-pointer"
                      >
                        {copiedKey === 'provider.tf' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        {copiedKey === 'provider.tf' ? 'Copiado' : 'Copiar'}
                      </button>
                    </div>
                    <pre className="p-2.5 bg-black/80 rounded text-[9px] text-white/80 font-mono overflow-x-auto max-h-64 whitespace-pre-wrap">
                      {codeSnippets.providerTf}
                    </pre>
                  </div>
                </div>
              </div>
            )}

            {/* SubTab 5: Test Suite & Rollback Protocol */}
            {cicdSubTab === 'TEST_SUITE' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1.5 text-xs">
                    <div className="text-sky-300 font-bold">Caso 1: Autenticación WIF Exitosa</div>
                    <p className="text-[10px] text-white/60">
                      GitHub Action invoca <code className="text-sky-300">google-github-actions/auth@v1</code> intercambiando JWT OIDC por credenciales federadas de 1 hora.
                    </p>
                    <div className="text-[9px] text-emerald-400 font-bold">✅ Audit Logs: Intercambio STS sin JSON keys</div>
                  </div>

                  <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1.5 text-xs">
                    <div className="text-rose-300 font-bold">Caso 2: Violación Regional (europe-west3)</div>
                    <p className="text-[10px] text-white/60">
                      Recurso intentando desplegar fuera de us-central1 es interceptado en el Paso 5 con mensaje de error JSON explícito.
                    </p>
                    <div className="text-[9px] text-rose-400 font-bold">🛑 Pipeline detenido: 0 cambios aplicados</div>
                  </div>

                  <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1.5 text-xs">
                    <div className="text-emerald-300 font-bold">Caso 3: Despliegue Conforme</div>
                    <p className="text-[10px] text-white/60">
                      Recursos en <code className="text-sky-300">us-central1</code> y <code className="text-sky-300">us-central1-a</code> completan la validación con array <code className="text-emerald-400">[]</code> y aplican exitosamente.
                    </p>
                    <div className="text-[9px] text-emerald-400 font-bold">🚀 Estado deseado consolidado</div>
                  </div>
                </div>

                <div className="p-4 bg-white/5 rounded-xl border border-sky-500/20 space-y-2 text-xs">
                  <div className="font-bold text-white flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 text-sky-400" />
                    Procedimiento de Reversión (Rollback) & By-Pass de Emergencia
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-[11px] text-white/70">
                    <div className="p-2.5 bg-black/40 rounded border border-white/5">
                      <strong className="text-sky-300 block mb-1">Reversión Rápida (Git Revert):</strong>
                      Ejecución automática de <code className="text-white">git revert</code> sobre el commit no deseado. El pipeline ejecuta de nuevo <code className="text-white">terraform vet</code> y restaura la infraestructura de forma keyless.
                    </div>
                    <div className="p-2.5 bg-black/40 rounded border border-white/5">
                      <strong className="text-amber-300 block mb-1">By-Pass de Emergencia Controlado:</strong>
                      En caso de incidente mayor en <code className="text-white">us-central1</code>, un Security Admin actualiza <code className="text-white">restrict_locations.yaml</code> añadiendo la región de contingencia (ej. <code className="text-white">us-east1</code>) vía PR auditado.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 1: Gestión Granular de IAM */}
        {activeTab === 'IAM_MANAGEMENT' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-sky-300 font-bold">Gestión Granular de Identidades IAM & Workload Identity</div>
                <div className="text-[10px] text-white/50">Modelo de mínimos privilegios (Least Privilege) con Service Accounts efímeras sin llaves exportables.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                LEAST PRIVILEGE ACTIVE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Workload Identity Federation</div>
                <div className="text-lg font-bold text-sky-400 font-mono flex items-center justify-between">
                  <span>K8s / Cloud Run</span>
                  <Key className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-[9px] text-white/40">Tokens OIDC de corta duración (1h)</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">CMEK Encryption Status</div>
                <div className="text-lg font-bold text-emerald-400 font-mono flex items-center justify-between">
                  <span>{cmekStatus}</span>
                  <ShieldCheck className="w-4 h-4 text-sky-400" />
                </div>
                <div className="text-[9px] text-white/40">HSM FIPS 140-2 Level 3</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Topología de Red</div>
                <div className="text-lg font-bold text-white font-mono">Private VPC Peering</div>
                <div className="text-[9px] text-sky-300">Sin IPs públicas en microservicios</div>
              </div>
            </div>

            <div className="p-4 bg-black/60 rounded-xl border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Auditoría de Rol Organization Policy Admin (Carpeta Contenedora)
                  </span>
                </div>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  REQUERIDO PARA GOBERNANZA
                </span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                Para que la Service Account <code className="text-sky-300 font-mono text-[10px]">terraform-deployer@reynax-ia.iam.gserviceaccount.com</code> pueda aplicar políticas de gobernanza a nivel de carpeta contenedora (<code className="text-white font-mono text-[10px]">folders/74920482910</code>), se debe otorgar explícitamente el rol <code className="text-amber-300 font-mono text-[10px]">roles/orgpolicy.policyAdmin</code>.
              </p>
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 font-mono text-[10px] text-cyan-300 flex items-center justify-between overflow-x-auto">
                <code>gcloud resource-manager folders add-iam-policy-binding 74920482910 --member="serviceAccount:terraform-deployer@reynax-ia.iam.gserviceaccount.com" --role="roles/orgpolicy.policyAdmin"</code>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={handleRotateCmek}
                className="flex-1 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <KeyRound className="w-4 h-4 text-sky-400" />
                ROTAR CLAVES CMEK (GOOGLE CLOUD KMS)
              </button>
              <button
                onClick={handleApplyTerraform}
                disabled={isProvisioning}
                className="flex-1 py-2.5 bg-sky-500 hover:bg-sky-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                <FileCode2 className={cn("w-4 h-4 text-black", isProvisioning && "animate-spin")} />
                {isProvisioning ? "APLICANDO TERRAFORM EN CLOUD BUILD..." : "EJECUTAR TERRAFORM PLAN & APPLY (IAC)"}
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Filtro de Frecuencia */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-3">
            <div className="text-xs text-sky-300 font-bold">Filtro de Frecuencia para Flujo de Datos Soberano</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-sky-400" />
                  Segregación de Telemetría Externa & Control de Ingesta
                </span>
                <span className="text-[10px] text-sky-300 font-mono font-bold">{frequencyIsolation}% FILTRADO ACTIVO</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                El gateway de ingesta en Go procesa el flujo de paquetes segregando el ruido operativo y bloqueando cualquier intento de extracción de metadatos no autorizados antes de persistir en Cloud Spanner.
              </p>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Ajuste de Aislamiento de Frecuencia de Datos:</span>
                  <span className="text-sky-300 font-bold">{frequencyIsolation}% Blindaje Soberano</span>
                </div>
                <input 
                  type="range"
                  min="50"
                  max="99"
                  value={frequencyIsolation}
                  onChange={e => setFrequencyIsolation(parseInt(e.target.value))}
                  className="w-full accent-sky-400 cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-white/40">
                  <span>Modo Abierto Multi-Tenant</span>
                  <span>Modo Aislamiento Estricto Soberano (Zero Noise)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Pub/Sub EDA */}
        {activeTab === 'PUBSUB_EDA' && (
          <div className="space-y-3">
            <div className="text-xs text-sky-300 font-bold">Arquitectura Orientada a Eventos con Cloud Pub/Sub</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Radio className="w-4 h-4 text-sky-400" />
                  Bus de Eventos Global Asíncrono de Ultra-Baja Latencia
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">TOPICS ONLINE</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Orquestación desacoplada de microservicios en Go mediante tópicos particionados y subscripciones Push/Pull con garantías de entrega At-Least-Once y Dead-Letter Queues para resiliencia total.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Throughput de Eventos</div>
                  <div className="text-sm font-bold text-sky-400 font-mono">120,000 msg/s</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Latencia de Publicación</div>
                  <div className="text-sm font-bold text-emerald-400 font-mono">3.2 ms</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Retención de Mensajes</div>
                  <div className="text-sm font-bold text-indigo-300 font-mono">Efímera (Configurable)</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Cloud Operations Monitor */}
        {activeTab === 'CLOUD_OPS_MONITOR' && (
          <div className="space-y-3">
            <div className="text-xs text-sky-300 font-bold">Monitorización en Tiempo Real mediante Cloud Operations Suite (Stackdriver)</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Disponibilidad de Servicio</div>
                <div className="text-base font-bold text-emerald-400 font-mono flex items-center gap-1">
                  <MonitorCheck className="w-4 h-4" />
                  99.999% SLA
                </div>
                <div className="text-[9px] text-white/40">Cloud Spanner + Cloud Run Go</div>
              </div>
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Métricas de Latencia p99</div>
                <div className="text-base font-bold text-white font-mono">14.8 ms</div>
                <div className="text-[9px] text-sky-300">Global Cloud Load Balancing</div>
              </div>
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Alertas Automáticas</div>
                <div className="text-base font-bold text-white font-mono">Zero Anomalies</div>
                <div className="text-[9px] text-emerald-400">Canales Slack/Email integrados</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Privacidad Ética */}
        {activeTab === 'EPHEMERAL_PRIVACY' && (
          <div className="space-y-3">
            <div className="text-xs text-sky-300 font-bold">Privacidad Ética mediante Procesamiento Efímero</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-sky-400" />
                  Ciclo de Vida de Datos Efímeros (Zero Retención de Intenciones)
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">EPHEMERAL RUNTIME</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Los microservicios en Go ejecutan la computación en memoria volátil de contenedores aislados. Al finalizar la transacción, los rastros de estado e intenciones son purgados automáticamente, evitando la persistencia no consentida de datos personales.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-sky-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-sky-400" />
          Roadmap - Reynax-IA Enterprise Cloud Nexus
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">1. Jerarquía GCP</span>
            Configuración de organización y proyectos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">2. Modelo IAM & WIF</span>
            Mínimos privilegios y Workload Identity Federation.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">3. IaC & Terraform Vet</span>
            Despliegue automatizado con Cloud Build y OPA.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">4. Filtro de Frecuencia</span>
            Gobernanza y aislamiento del flujo de datos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-sky-400 font-bold block mb-1">5. Privacidad Efímera</span>
            Ciclo de vida con purga automática de datos.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-sky-950/90 border border-sky-500/40 rounded-xl text-sky-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
