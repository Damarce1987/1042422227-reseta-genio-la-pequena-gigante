import React, { useState } from 'react';
import { 
  Mountain, 
  ShieldCheck, 
  MapPin, 
  Layers, 
  Cpu, 
  Database, 
  Server, 
  Lock, 
  RefreshCw, 
  CheckCircle2, 
  Compass, 
  Radio, 
  Activity, 
  Zap, 
  Globe, 
  Scale, 
  Shield, 
  BarChart3, 
  Sliders, 
  FileCheck2, 
  Pickaxe, 
  Radar,
  Fingerprint
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxGeoMiningIntelligence = () => {
  const [activeTab, setActiveTab] = useState<'GEOSPATIAL_ANALYSIS' | 'NATS_EVENT_BUS' | 'ZERO_TRUST_SECURITY' | 'DYNAMIC_FILTERING' | 'IMMUTABLE_AUDIT'>('GEOSPATIAL_ANALYSIS');
  const [spatialResolutionMeters, setSpatialResolutionMeters] = useState(15);
  const [selectedMineralFilter, setSelectedMineralFilter] = useState<'TODOS' | 'COBRE' | 'ORO' | 'LITIO' | 'TIERRAS_RARAS'>('TODOS');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [telemetry, setTelemetry] = useState({
    prospectedDeposits: '4,280 km² Mapeados con Alta Precisión',
    natsThroughput: '245,000 msg/seg (NATS JetStream gRPC)',
    postGisSpatialLatency: '1.4 ms (PostgreSQL + PostGIS TDE)',
    zeroTrustStatus: 'ABAC + Zero Trust: Enclave Seguro Activo',
    immutableLedgerStatus: 'Ledger Inmutable: 100% Trazabilidad Auditada'
  });

  const [miningDeposits, setMiningDeposits] = useState([
    { id: 'DEP-COL-01', location: 'Cordillera Central (Antioquia / Caldas)', mineral: 'Cobre & Molibdeno', reserveEst: '8.4M Toneladas', confidence: '96.8%', status: 'PROSPECCIÓN_AVANZADA', environmentalImpact: 'Bajo (Técnica Geo-Sónica)' },
    { id: 'DEP-COL-02', location: 'Macizo de Santander (Bucaramanga)', mineral: 'Tierras Raras (Neodimio/Disprosio)', reserveEst: '420,000 Toneladas', confidence: '92.4%', status: 'SONDEO_PROFUNDO', environmentalImpact: 'Controlado (Bio-Lixiviación)' },
    { id: 'DEP-COL-03', location: 'Serranía de San Lucas (Bolívar)', mineral: 'Oro Aluvial & Veta Profunda', reserveEst: '3.2M Onzas T.', confidence: '98.1%', status: 'CERTIFICADO_LEDGER', environmentalImpact: 'Cero Mercurio' },
    { id: 'DEP-COL-04', location: 'Macizo de Garzón (Huila / Caquetá)', mineral: 'Litio & Minerales Críticos', reserveEst: '1.9M Toneladas', confidence: '90.5%', status: 'ANÁLISIS_ESPECTRAL', environmentalImpact: 'Impacto Mínimo' }
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleScanDeposits = () => {
    const newDeposit = {
      id: `DEP-COL-0${miningDeposits.length + 1}`,
      location: 'Cordillera Occidental (Chocó / Nariño)',
      mineral: 'Platino & Polimetálicos Estratégicos',
      reserveEst: `${(Math.random() * 4 + 1.2).toFixed(1)}M Toneladas`,
      confidence: `${(91 + Math.random() * 7).toFixed(1)}%`,
      status: 'PROSPECCIÓN_AVANZADA',
      environmentalImpact: 'Monitoreo Hídrico Satelital'
    };

    setMiningDeposits([newDeposit, ...miningDeposits]);
    setTelemetry(prev => ({
      ...prev,
      prospectedDeposits: `${(4300 + Math.random() * 150).toFixed(0)} km² Mapeados con Alta Precisión`,
      natsThroughput: `${Math.floor(240000 + Math.random() * 15000).toLocaleString()} msg/seg (NATS JetStream)`
    }));
    showToast('Escaneo geoespacial PostGIS completado: Nuevos yacimientos estratégicos indexados.');
  };

  return (
    <div className="p-6 rounded-3xl border border-emerald-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-600 to-amber-700 flex items-center justify-center shadow-lg shrink-0">
            <Pickaxe className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Luminax GeoMining Intelligence
            </h3>
            <p className="text-xs text-emerald-400 font-mono">
              ARQUITECTURA RESILIENTE PARA LA PROSPECCIÓN ESTRATÉGICA Y SOBERANÍA DE DATOS MINERALES EN COLOMBIA
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center gap-1.5 font-bold">
            <ShieldCheck className="w-3.5 h-3.5" /> ZERO TRUST + POSTGIS TDE
          </span>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend Stack', value: 'Next.js 14 + TS' },
          { icon: Cpu, label: 'Backend Microservices', value: 'Go + gRPC Core' },
          { icon: Database, label: 'Geospatial DB', value: 'PostgreSQL + PostGIS TDE' },
          { icon: Fingerprint, label: 'Auth & Perimeter', value: 'OAuth 2.0 + Zero Trust' },
          { icon: Server, label: 'Infra & Event Mesh', value: 'AWS EKS + NATS JetStream' },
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
            Panel de Control Geo-Minero & Soberanía de Datos
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['GEOSPATIAL_ANALYSIS', 'NATS_EVENT_BUS', 'ZERO_TRUST_SECURITY', 'DYNAMIC_FILTERING', 'IMMUTABLE_AUDIT'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all",
                  activeTab === tab ? "bg-emerald-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'GEOSPATIAL_ANALYSIS' ? 'Análisis Espacial' : tab === 'NATS_EVENT_BUS' ? 'Bus NATS' : tab === 'ZERO_TRUST_SECURITY' ? 'Zero Trust ABAC' : tab === 'DYNAMIC_FILTERING' ? 'Filtro Dinámico' : 'Ledger Inmutable'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Banner */}
        <div className="bg-white/5 p-3 rounded-lg border border-emerald-500/20 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-emerald-300 font-bold uppercase">Módulo: {activeTab}</span>
            <span className="text-[10px] text-emerald-400">Micro-Kernel: Go Services + PostGIS Cluster</span>
          </div>
          <div className="text-emerald-100/90 leading-relaxed">
            {activeTab === 'GEOSPATIAL_ANALYSIS' && "Análisis Geoespacial Avanzado de Yacimientos: Procesamiento de topografía, capas geológicas, densitometría magnética y estimación volumétrica de minerales estratégicos en Colombia."}
            {activeTab === 'NATS_EVENT_BUS' && "Bus de Eventos Distribuido NATS JetStream: Ingesta asíncrona de datos de telemetría de sondeos, satélites SAR y sensores sísmicos en tiempo real con ultra baja latencia."}
            {activeTab === 'ZERO_TRUST_SECURITY' && "Seguridad de Perímetro con Zero Trust & ABAC: Control de acceso granular basado en atributos y cifrado AES-256 en reposo con Transparent Data Encryption (TDE)."}
            {activeTab === 'DYNAMIC_FILTERING' && "Panel de Control para Filtrado Dinámico de Datos: Ajuste de resolución espectral y segmentación soberana por tipo de mineral y cuenca hídrica."}
            {activeTab === 'IMMUTABLE_AUDIT' && "Auditoría Inmutable de Accesos mediante Ledger Empresarial: Registro criptográfico de cada consulta, sondeo y autorización para garantizar transparencia absoluta."}
          </div>
        </div>

        {/* Tab 1: Análisis Geoespacial */}
        {activeTab === 'GEOSPATIAL_ANALYSIS' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <div className="text-xs text-emerald-300 font-bold">Catálogo de Yacimientos Estratégicos en Colombia</div>
                <div className="text-[10px] text-white/50">Resolución de malla: {spatialResolutionMeters} metros | Motor: PostGIS Clustering</div>
              </div>
              <button
                onClick={handleScanDeposits}
                className="px-3.5 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-black font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-lg"
              >
                <Radar className="w-3.5 h-3.5" />
                EJECUTAR ESCANEO POSTGIS
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 text-[10px] uppercase">
                    <th className="py-2 px-2">ID</th>
                    <th className="py-2 px-2">Región / Cuenca</th>
                    <th className="py-2 px-2">Mineral Principal</th>
                    <th className="py-2 px-2">Reserva Estimada</th>
                    <th className="py-2 px-2">Confianza</th>
                    <th className="py-2 px-2">Impacto Ambiental</th>
                    <th className="py-2 px-2">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {miningDeposits.map((dep) => (
                    <tr key={dep.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-2 px-2 font-bold text-emerald-300">{dep.id}</td>
                      <td className="py-2 px-2 text-white/90 font-medium">{dep.location}</td>
                      <td className="py-2 px-2 text-white/70">{dep.mineral}</td>
                      <td className="py-2 px-2 font-mono text-emerald-400 font-bold">{dep.reserveEst}</td>
                      <td className="py-2 px-2 font-mono text-amber-300">{dep.confidence}</td>
                      <td className="py-2 px-2 text-white/60">{dep.environmentalImpact}</td>
                      <td className="py-2 px-2">
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                          {dep.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Bus NATS */}
        {activeTab === 'NATS_EVENT_BUS' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="text-xs text-emerald-300 font-bold">Topología del Bus de Eventos NATS JetStream:</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <span className="text-emerald-400 font-bold block text-[11px]">Stream: geomining.telemetry.v1</span>
                <p className="text-[10px] text-white/60">Flujo continuo de sensores de densidad, resistividad y geo-radar.</p>
                <div className="text-[9px] text-emerald-300 font-mono">Tasa: 110,000 evt/s • Latencia: 0.8 ms</div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <span className="text-emerald-400 font-bold block text-[11px]">Stream: spatial.clustering.postgis</span>
                <p className="text-[10px] text-white/60">Indexación espacial y polígonos de concesión minera soberana.</p>
                <div className="text-[9px] text-emerald-300 font-mono">Tasa: 55,000 evt/s • Enrutamiento: gRPC</div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <span className="text-emerald-400 font-bold block text-[11px]">Stream: security.audit.ledger</span>
                <p className="text-[10px] text-white/60">Trazabilidad inmutable de peticiones de consulta y exportación.</p>
                <div className="text-[9px] text-emerald-300 font-mono">Tasa: 80,000 evt/s • Ack: Consenso EKS</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Zero Trust ABAC */}
        {activeTab === 'ZERO_TRUST_SECURITY' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-emerald-300 font-bold">Políticas de Acceso Basadas en Atributos (ABAC) & Zero Trust:</div>
            <div className="space-y-2 text-xs">
              {[
                { policy: 'Acceso a Cartografía Espectral Crítica', rule: 'Rol: Geo-Auditor + MFA Biométrico + Red VPC Aislada', status: 'Activa (100% Cumplida)' },
                { policy: 'Encriptación en Reposo PostgreSQL TDE', rule: 'Cifrado AES-256 a nivel de bloque y llaves rotativas en AWS KMS', status: 'Cifrado Activo' },
                { policy: 'Aislamiento de Perímetro VPC Multi-AZ', rule: 'Subnets privadas sin egress público para el clúster de base de datos', status: 'Aislamiento Estricto' }
              ].map((item, idx) => (
                <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-emerald-200 text-[11px]">{item.policy}</div>
                    <div className="text-[10px] text-white/50">{item.rule}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold shrink-0">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Filtrado Dinámico */}
        {activeTab === 'DYNAMIC_FILTERING' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-[11px] text-emerald-300">
                <span>Resolución Espacial de Sondeo:</span>
                <span className="font-bold">{spatialResolutionMeters} metros (Muestreo Geo-Estadístico)</span>
              </div>
              <input 
                type="range" 
                min="5" 
                max="50" 
                value={spatialResolutionMeters} 
                onChange={e => setSpatialResolutionMeters(parseInt(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-white/40">
                <span>5m (Ultra Alta)</span>
                <span>15m (Estándar Prospección)</span>
                <span>30m (Regional)</span>
                <span>50m (Cuenca Completa)</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {(['TODOS', 'COBRE', 'ORO', 'LITIO', 'TIERRAS_RARAS'] as const).map(min => (
                <button
                  key={min}
                  onClick={() => setSelectedMineralFilter(min)}
                  className={cn(
                    "px-3 py-1 text-xs rounded-lg border transition-all font-mono",
                    selectedMineralFilter === min
                      ? "bg-emerald-500 text-black border-emerald-400 font-bold"
                      : "bg-white/5 text-white/60 border-white/10 hover:border-white/30"
                  )}
                >
                  {min.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Ledger Inmutable */}
        {activeTab === 'IMMUTABLE_AUDIT' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-emerald-300 font-bold">Registro Inmutable de Consultas & Concesiones Soberanas:</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-emerald-400">
                  <FileCheck2 className="w-4 h-4" />
                  <strong className="text-[11px]">Sellado Criptográfico</strong>
                </div>
                <p className="text-[10px] text-white/60">Cada sondeo y estimación de reserva se sella con hashes SHA-256 inmutables.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  <strong className="text-[11px]">Soberanía Nacional</strong>
                </div>
                <p className="text-[10px] text-white/60">Los datos permanecen bajo custodia digital exclusiva sin fugas hacia terceros.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-emerald-400">
                  <Scale className="w-4 h-4" />
                  <strong className="text-[11px]">Cumplimiento Minero</strong>
                </div>
                <p className="text-[10px] text-white/60">Alineación con los estándares JORC y NI 43-101 para reporte de recursos minerales.</p>
              </div>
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
            Telemetría de Prospección & NATS Stream
          </span>
          <button
            onClick={() => {
              setTelemetry(prev => ({
                ...prev,
                prospectedDeposits: `${(4320 + Math.random() * 120).toFixed(0)} km² Mapeados con Alta Precisión`,
                natsThroughput: `${Math.floor(242000 + Math.random() * 10000).toLocaleString()} msg/seg (NATS JetStream)`
              }));
              showToast('Telemetría de prospección geoespacial actualizada.');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-emerald-500/40 bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            ACTUALIZAR TELEMETRÍA
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Área Prospectada</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{telemetry.prospectedDeposits}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Throughput NATS</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{telemetry.natsThroughput}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Latencia PostGIS</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{telemetry.postGisSpatialLatency}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Zero Trust ABAC</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{telemetry.zeroTrustStatus}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Ledger Inmutable</div>
            <div className="text-xs font-bold text-emerald-300 truncate">{telemetry.immutableLedgerStatus}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-emerald-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Compass className="w-4 h-4 text-emerald-400" />
          Roadmap - Luminax GeoMining Intelligence
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 1: Red VPC</span>
            Infraestructura VPC con segmentación estricta.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 2: Bus NATS</span>
            Ingesta asíncrona de datos de prospección.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 3: PostGIS Engine</span>
            Búsqueda espacial y algoritmos de clustering.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 4: Zero Trust</span>
            Módulo de autenticación OAuth 2.0 y OIDC.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 5: Soberanía UI</span>
            Panel de control de soberanía para el usuario.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-emerald-400 font-bold block mb-1">Paso 6: Edge Nodes</span>
            Procesamiento perimetral e integridad de datos.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-emerald-500/10 flex items-start gap-3 font-mono">
        <Shield className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        <div>
          <strong>Soberanía Estratégica Mineral:</strong> Luminax GeoMining Intelligence combina el procesamiento en tiempo real con microservicios en Go, análisis espacial PostGIS con TDE y un bus NATS JetStream para garantizar la seguridad nacional y la trazabilidad inmutable de los recursos minerales en Colombia.
        </div>
      </div>
    </div>
  );
};
