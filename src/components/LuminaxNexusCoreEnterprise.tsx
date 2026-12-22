import React, { useState } from 'react';
import { 
  Building2, 
  Cpu, 
  Database, 
  Sliders, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Sparkles, 
  Layers, 
  Lock, 
  Key, 
  EyeOff, 
  Server, 
  Boxes, 
  RefreshCw, 
  Zap, 
  Scale, 
  Terminal, 
  UserCheck, 
  Fingerprint, 
  Network, 
  FileCode, 
  FileText, 
  SlidersHorizontal,
  Bot,
  User,
  GitBranch,
  Search,
  Code2,
  Bug,
  Shield,
  Radio,
  Eye,
  KeyRound,
  FileCheck2,
  HardDrive,
  Compass,
  Globe2,
  FileSpreadsheet,
  Receipt,
  FileCheck,
  Snowflake,
  ClipboardList,
  ShieldCheck,
  SendHorizontal
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxNexusCoreEnterprise = () => {
  const [activeTab, setActiveTab] = useState<'INVENTORY_ASSETS' | 'DIAN_COMPLIANCE' | 'ANTARCTICA_GEO_ORACLE' | 'SAPIENS_CORE' | 'EVENT_BUS_TRACE' | 'DYNAMIC_RESEARCH_FORMS'>('INVENTORY_ASSETS');

  // 1. Sistema modular de gestión de inventarios y activos
  const [inventories, setInventories] = useState([
    { id: 'INV-ANT-901', name: 'Módulos Criogénicos de Perforación Polar', category: 'Activo Estratégico', stock: 14, valuation: '$4.2M USD', location: 'Base Esperanza / Sector 4', status: 'En Servicio' },
    { id: 'INV-GEO-902', name: 'Espectrómetros Láser SAR Terrestres', category: 'Instrumental Geofísico', stock: 28, valuation: '$1.8M USD', location: 'Hub Minero Central', status: 'En Servicio' },
    { id: 'INV-TDE-903', name: 'Nodos de Computación Hardened Edge', category: 'Infraestructura IT', stock: 52, valuation: '$3.1M USD', location: 'Búnker de Cómputo Multi-Región', status: 'Verificado' }
  ]);
  const [isAuditingInventory, setIsAuditingInventory] = useState<boolean>(false);

  // 2. Módulo de cumplimiento normativo DIAN automatizado
  const [dianInvoices, setDianInvoices] = useState([
    { cufe: 'CUFE-9812-FE-2026-001', provider: 'Consorcio Exploración Geotérmica SAS', amount: '$185,400,000 COP', iva: '$35,226,000 COP', xmlStatus: 'Validado DIAN UBL 2.1', timestamp: '2026-09-01 18:20:11' },
    { cufe: 'CUFE-9813-FE-2026-002', provider: 'Luminax Logística Polar & Carga', amount: '$420,000,000 COP', iva: '$79,800,000 COP', xmlStatus: 'Validado DIAN UBL 2.1', timestamp: '2026-09-01 19:45:32' },
    { cufe: 'CUFE-9814-DS-2026-003', provider: 'Suministros Tecnológicos Andinos', amount: '$94,250,000 COP', iva: '$17,907,500 COP', xmlStatus: 'Validado DIAN UBL 2.1', timestamp: '2026-09-01 21:10:04' }
  ]);
  const [isSyncingDian, setIsSyncingDian] = useState<boolean>(false);

  // 3. Oráculo de datos geo-espaciales para minería en Antártida
  const [antarcticaSites, setAntarcticaSites] = useState([
    { id: 'POLAR-SECTOR-A7', coordinates: '75°12\'S, 123°20\'E (Domo C)', mineralTarget: 'Litio Salino Sub-Glaciar', thickness: '3,200m Hielo', oracleConfidence: '99.4%', status: 'Sondeo SAR Aprobado' },
    { id: 'POLAR-SECTOR-C3', coordinates: '82°04\'S, 104°30\'W (Tierra de Marie Byrd)', mineralTarget: 'Níquel & Cobalto Profundo', thickness: '2,850m Hielo', oracleConfidence: '98.8%', status: 'Geofísica PostGIS Activa' },
    { id: 'POLAR-SECTOR-E9', coordinates: '70°45\'S, 11°50\'E (Cordillera Reina Maud)', mineralTarget: 'Tierras Raras & Titanio', thickness: '1,420m Hielo', oracleConfidence: '99.1%', status: 'Mapeo Multiespectral' }
  ]);
  const [isQueryingGeoOracle, setIsQueryingGeoOracle] = useState<boolean>(false);

  // 4. Motor de reglas Luminax Sapiens Core
  const [sapiensRules, setSapiensRules] = useState([
    { ruleId: 'RULE-SAP-01', name: 'Aislamiento de Telemetría Bajo Demanda (Edge Privacy)', trigger: 'Transmisión a Nodos Externos', action: 'Aplicar Filtro de Frecuencia a 88Hz', status: 'Activa' },
    { ruleId: 'RULE-SAP-02', name: 'Validación Automática de Retenciones DIAN 2026', trigger: 'Emisión de Factura Electrónica', action: 'Verificación de Firma XAdES-BES & CUFE', status: 'Activa' },
    { ruleId: 'RULE-SAP-03', name: 'Verificación de Tratado Antártico y Protocolo Madrid', trigger: 'Sondeo Geoespacial Polar', action: 'Restricción a Fines Científicos Exclusivos', status: 'En Guardia' }
  ]);

  // 5. Bus de eventos distribuido para trazabilidad en tiempo real (Apache Kafka)
  const [eventLogs, setEventLogs] = useState([
    { topic: 'nexus.inventory.asset_updated', partition: 3, offset: 48921, latency: '0.6ms', status: 'CONSUMED' },
    { topic: 'nexus.compliance.dian.xml_validated', partition: 1, offset: 12044, latency: '1.1ms', status: 'ACKNOWLEDGED' },
    { topic: 'nexus.geo.antarctica.spectral_stream', partition: 6, offset: 88310, latency: '0.4ms', status: 'STREAMING' }
  ]);

  // 6. Formularios dinámicos para investigación formal
  const [formData, setFormData] = useState({
    researcherDid: 'did:keycloak:corp-researcher-0912',
    expeditionId: 'EXP-POLAR-2026-NEXUS',
    sampleType: 'Núcleo de Hielo & Sedimento Profundo',
    environmentalImpactScore: '0.01% (Mínimo / No Invasivo)',
    notes: 'Muestra analizada con espectrómetro de masa portátil in-situ bajo norma ISO 14001.'
  });
  const [isSubmittingForm, setIsSubmittingForm] = useState<boolean>(false);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const handleAuditInventory = () => {
    setIsAuditingInventory(true);
    showToast('📦 Nexus Core: Auditando inventarios y conciliando valoración en PostgreSQL PostGIS...');
    setTimeout(() => {
      setIsAuditingInventory(false);
      showToast('✅ 100% de activos estratégicos verificados y sincronizados en la malla de microservicios.');
    }, 1200);
  };

  const handleSyncDianCompliance = () => {
    setIsSyncingDian(true);
    showToast('📄 DIAN Compliance: Transmitiendo documentos XML UBL 2.1 con firma digital XAdES...');
    setTimeout(() => {
      setIsSyncingDian(false);
      showToast('🏛️ Documentos fiscales validados satisfactoriamente ante la DIAN con acuse de recibo CUFE.');
    }, 1200);
  };

  const handleQueryGeoOracle = () => {
    setIsQueryingGeoOracle(true);
    showToast('❄️ Oráculo Antártida: Consultando capas PostGIS y modelos de sonar de radar sub-glaciar...');
    setTimeout(() => {
      setIsQueryingGeoOracle(false);
      showToast('✨ Datos geo-espaciales de Domo C actualizados con 99.4% de certeza geoquímica.');
    }, 1200);
  };

  const handleSubmitResearchForm = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingForm(true);
    showToast('📝 Procesando formulario dinámico de investigación y anclando en bus Kafka...');
    setTimeout(() => {
      setIsSubmittingForm(false);
      showToast('🚀 Expedición formal registrada y trazada bajo estándares Keycloak OIDC y PostGIS.');
    }, 1100);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-indigo-950/45 via-slate-950/85 to-black/95 border border-indigo-500/30 shadow-[0_20px_60px_rgba(99,102,241,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-indigo-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 via-blue-600 to-sky-800 flex items-center justify-center shadow-lg shrink-0 border border-white/20">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/30">
                LUMINAX NEXUS CORE ENTERPRISE
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                DIAN COMPLIANCE & ANTARCTICA GEO-ORACLE
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Luminax Nexus Core Enterprise
            </h3>
            <p className="text-xs text-white/60">Arquitectura inteligente para la gestión de recursos, cumplimiento normativo DIAN y exploración geo-estratégica.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">VALORACIÓN DE ACTIVOS</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-indigo-400 font-mono">$9.1M USD</span>
              <span className="text-xs font-semibold text-emerald-400">Auditado PostGIS</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-indigo-500/20 text-indigo-300 border-indigo-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
            <span>KEYCLOAK OIDC READY</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Modularity', value: 'Next.js 14 + Tailwind + Shadcn' },
          { icon: Cpu, label: 'Backend Microservices', value: 'Node.js + NestJS Architecture' },
          { icon: Database, label: 'Spatial Database', value: 'PostgreSQL + PostGIS Spatials' },
          { icon: KeyRound, label: 'Corporate IAM', value: 'Keycloak OIDC Integration' },
          { icon: Server, label: 'Hybrid Cloud', value: 'Kubernetes Multi-Cloud CI/CD' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-indigo-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-indigo-400" />
            Consola de Operaciones y Cumplimiento Normativo Nexus Core
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['INVENTORY_ASSETS', 'DIAN_COMPLIANCE', 'ANTARCTICA_GEO_ORACLE', 'SAPIENS_CORE', 'EVENT_BUS_TRACE', 'DYNAMIC_RESEARCH_FORMS'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-indigo-500 text-white shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'INVENTORY_ASSETS' ? '📦 Inventarios & Activos' : 
                 tab === 'DIAN_COMPLIANCE' ? '📄 Cumplimiento DIAN' : 
                 tab === 'ANTARCTICA_GEO_ORACLE' ? '❄️ Oráculo Antártida' : 
                 tab === 'SAPIENS_CORE' ? '🧠 Sapiens Core' : 
                 tab === 'EVENT_BUS_TRACE' ? '📡 Bus Kafka' : '📝 Formularios Investigación'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Sistema modular de gestión de inventarios y activos */}
        {activeTab === 'INVENTORY_ASSETS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Sistema Modular de Gestión de Inventarios y Activos Estratégicos</div>
                <div className="text-[10px] text-white/50">Monitoreo de activos de campo, instrumental criogénico y geolocalización PostGIS.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                POSTGIS GEOLOCATED
              </span>
            </div>

            <div className="space-y-2">
              {inventories.map((item) => (
                <div key={item.id} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <Boxes className="w-4 h-4 text-indigo-400" />
                      <span>{item.name}</span>
                      <span className="text-[10px] text-indigo-300 font-mono">({item.id})</span>
                    </div>
                    <div className="text-[10px] text-white/60 mt-0.5">Categoría: <span className="text-indigo-200 font-bold">{item.category}</span> • Ubicación: <span className="text-teal-300">{item.location}</span></div>
                    <div className="text-[9px] text-white/40 mt-1">Unidades: <strong className="text-white">{item.stock}</strong> • Valoración: <strong className="text-emerald-400">{item.valuation}</strong></div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start sm:self-auto">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={handleAuditInventory}
              disabled={isAuditingInventory}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <RefreshCw className={cn("w-4 h-4 text-white", isAuditingInventory && "animate-spin")} />
              {isAuditingInventory ? "CONCILIANDO ACTIVOS EN POSTGIS..." : "AUDITAR Y REVALORIZAR ACTIVOS ESTRATÉGICOS"}
            </button>
          </div>
        )}

        {/* Tab 2: Módulo de cumplimiento normativo DIAN automatizado */}
        {activeTab === 'DIAN_COMPLIANCE' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Módulo de Cumplimiento Normativo DIAN Automatizado</div>
                <div className="text-[10px] text-white/50">Emisión de Facturación Electrónica UBL 2.1, documentos soporte y validación previa de CUFE.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                DIAN UBL 2.1 COMPLIANT
              </span>
            </div>

            <div className="space-y-2">
              {dianInvoices.map((inv) => (
                <div key={inv.cufe} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <Receipt className="w-4 h-4 text-indigo-400" />
                      <span>{inv.provider}</span>
                    </div>
                    <div className="text-[10px] text-indigo-300 font-mono mt-0.5">{inv.cufe}</div>
                    <div className="text-[9px] text-white/50 mt-1">Monto: <strong className="text-emerald-400 font-mono">{inv.amount}</strong> • IVA: <span className="text-teal-300">{inv.iva}</span></div>
                  </div>
                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {inv.xmlStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleSyncDianCompliance}
              disabled={isSyncingDian}
              className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <FileCheck className={cn("w-4 h-4 text-white", isSyncingDian && "animate-spin")} />
              {isSyncingDian ? "TRANSMITIENDO A SERVIDORES DIAN..." : "VALIDAR FACTURACIÓN Y TRANSMITIR A LA DIAN"}
            </button>
          </div>
        )}

        {/* Tab 3: Oráculo de datos geo-espaciales para minería en Antártida */}
        {activeTab === 'ANTARCTICA_GEO_ORACLE' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Oráculo de Datos Geo-Espaciales para Minería & Geología en Antártida</div>
                <div className="text-[10px] text-white/50">Modelos de radar de penetración de hielo (GPR) y análisis geoquímico sub-glaciar en PostGIS.</div>
              </div>
              <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                ANTARCTIC SPATIAL ORACLE
              </span>
            </div>

            <div className="space-y-2">
              {antarcticaSites.map((site) => (
                <div key={site.id} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <Snowflake className="w-4 h-4 text-cyan-400" />
                      <span>{site.mineralTarget}</span>
                      <span className="text-[10px] text-indigo-300 font-mono">({site.id})</span>
                    </div>
                    <div className="text-[10px] text-white/60 mt-0.5">Coordenadas: <span className="text-teal-300 font-mono font-bold">{site.coordinates}</span></div>
                    <div className="text-[9px] text-white/40 mt-1">Capa de Hielo: <strong className="text-cyan-200">{site.thickness}</strong> • Confianza Oráculo: <strong className="text-emerald-400">{site.oracleConfidence}</strong></div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 self-start sm:self-auto">
                    {site.status}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={handleQueryGeoOracle}
              disabled={isQueryingGeoOracle}
              className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Compass className={cn("w-4 h-4 text-white", isQueryingGeoOracle && "animate-spin")} />
              {isQueryingGeoOracle ? "SONDENDO RADAR SUB-GLACIAR..." : "ACTUALIZAR DATOS GEOESPACIALES POLARES (POSTGIS)"}
            </button>
          </div>
        )}

        {/* Tab 4: Motor de reglas Luminax Sapiens Core */}
        {activeTab === 'SAPIENS_CORE' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Motor de Reglas Luminax Sapiens Core</div>
                <div className="text-[10px] text-white/50">Orquestación inteligente de políticas de negocio, privacidad en el borde y cumplimiento legal.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                CORE RULES ACTIVE
              </span>
            </div>

            <div className="space-y-2">
              {sapiensRules.map((rule) => (
                <div key={rule.ruleId} className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white flex items-center gap-2">
                      <Scale className="w-4 h-4 text-indigo-400" />
                      {rule.name}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                      {rule.status}
                    </span>
                  </div>
                  <div className="text-[10px] text-white/60">Disparador: <code className="text-teal-300">{rule.trigger}</code></div>
                  <div className="text-[10px] text-indigo-200">Acción de Gobierno: {rule.action}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Bus de eventos distribuido para trazabilidad en tiempo real */}
        {activeTab === 'EVENT_BUS_TRACE' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Bus de Eventos Distribuido (Apache Kafka Cluster)</div>
                <div className="text-[10px] text-white/50">Malla de microservicios NestJS comunicándose de forma asíncrona a ultra-baja latencia.</div>
              </div>
              <span className="text-[10px] text-teal-400 font-bold bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                SERVICE MESH KAFKA
              </span>
            </div>

            <div className="space-y-2">
              {eventLogs.map((ev, idx) => (
                <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-white font-mono flex items-center gap-2">
                      <Radio className="w-4 h-4 text-indigo-400" />
                      <span>{ev.topic}</span>
                    </div>
                    <div className="text-[10px] text-white/40 mt-0.5">Partición: {ev.partition} • Offset: {ev.offset}</div>
                  </div>
                  <div className="flex items-center gap-3 self-start sm:self-auto">
                    <span className="text-[10px] text-white/50 font-mono">Latencia: <strong className="text-teal-300">{ev.latency}</strong></span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {ev.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 6: Formularios dinámicos para investigación formal */}
        {activeTab === 'DYNAMIC_RESEARCH_FORMS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-bold">Formularios Dinámicos para Investigación Formal & Trabajo de Campo</div>
                <div className="text-[10px] text-white/50">Registro estandarizado de expediciones, muestras y métricas científicas.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                RESEARCH COMPLIANT
              </span>
            </div>

            <form onSubmit={handleSubmitResearchForm} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-white/60 font-bold">Identificador de Investigador (Keycloak DID)</label>
                  <input
                    type="text"
                    value={formData.researcherDid}
                    onChange={(e) => setFormData({...formData, researcherDid: e.target.value})}
                    className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-white font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-white/60 font-bold">Código de Expedición</label>
                  <input
                    type="text"
                    value={formData.expeditionId}
                    onChange={(e) => setFormData({...formData, expeditionId: e.target.value})}
                    className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-white/60 font-bold">Tipo de Muestra Geológica</label>
                  <input
                    type="text"
                    value={formData.sampleType}
                    onChange={(e) => setFormData({...formData, sampleType: e.target.value})}
                    className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-white font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-white/60 font-bold">Índice de Impacto Ambiental</label>
                  <input
                    type="text"
                    value={formData.environmentalImpactScore}
                    onChange={(e) => setFormData({...formData, environmentalImpactScore: e.target.value})}
                    className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-emerald-300 font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-white/60 font-bold">Notas de Observación In-Situ</label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-white font-mono"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmittingForm}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
              >
                <SendHorizontal className={cn("w-4 h-4 text-white", isSubmittingForm && "animate-spin")} />
                {isSubmittingForm ? "REGISTRANDO Y EMITIENDO EN KAFKA..." : "REGISTRAR EXPEDICIÓN FORMAL EN POSTGIS"}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-indigo-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-indigo-400" />
          Roadmap Estratégico - Luminax Nexus Core Enterprise
        </div>
        <div className="grid grid-cols-1 md:grid-cols-6 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">1. Hexagonal Core</span>
            Estructura de paquetes y normalización.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">2. Bus Kafka</span>
            Comunicación asíncrona de eventos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">3. Motor Nexus</span>
            Interconexión con sistemas externos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">4. Agentes & Oráculos</span>
            Validación DIAN y geología polar.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">5. Formularios Campo</span>
            Captura dinámica de datos científicos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-indigo-400 font-bold block mb-1">6. Auditoría Legal</span>
            Despliegue K8s en alta disponibilidad.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-indigo-950/90 border border-indigo-500/40 rounded-xl text-indigo-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
