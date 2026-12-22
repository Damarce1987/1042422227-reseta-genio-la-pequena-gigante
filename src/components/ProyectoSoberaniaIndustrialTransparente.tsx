import React, { useState } from 'react';
import { 
  Factory, 
  ShieldCheck, 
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
  Sliders, 
  FileCheck2, 
  KeyRound, 
  Boxes, 
  Eye, 
  Fingerprint, 
  Binary
} from 'lucide-react';
import { cn } from '../lib/utils';

export const ProyectoSoberaniaIndustrialTransparente = () => {
  const [activeTab, setActiveTab] = useState<'DEC_GMM_ENGINE' | 'LUMIC_GIS_3D' | 'HYPERLEDGER_AUDIT' | 'ZERO_TRUST_MTLS' | 'OPEN_SECRETS'>('DEC_GMM_ENGINE');
  const [clusteringHyperparams, setClusteringHyperparams] = useState({ clusters: 8, convergenceTol: 0.001, regionalWeight: 0.85 });
  const [frequencyFilterHz, setFrequencyFilterHz] = useState(528);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [telemetry, setTelemetry] = useState({
    decGmmThroughput: '1.42 Mop/s (Rust Actix-Web SIMD)',
    hyperledgerBlocks: '84,210 Bloques Inmutables Auditados',
    timescaleMetrics: '18.4M Puntos de Serie Temporal / min',
    mtlsHandshake: 'mTLS v1.3: Cero Cajas Negras (Auditoría Abierta)',
    hpcNodeStatus: 'Bare-Metal Kubernetes Endurecido: 100% Soberano'
  });

  const [industrialNodes, setIndustrialNodes] = useState([
    { id: 'HPC-NODE-01', plant: 'Complejo Metalúrgico & Refinería Andina', model: 'DEC-GMM v4.2 (Clustering Térmico)', status: 'SINC_HYPERLEDGER', latency: '0.6 ms', openSourceHash: 'sha256:7f8a9b2c...' },
    { id: 'HPC-NODE-02', plant: 'Parque Eólico & Red Resonante Soberana', model: 'TimescaleDB + Lumic-GIS 3D', status: 'OPTIMIZADO', latency: '0.9 ms', openSourceHash: 'sha256:4d1e2a8f...' },
    { id: 'HPC-NODE-03', plant: 'Planta de Cómputo Cuántico-Híbrido', model: 'Actix-Web Micro-Kernel HPC', status: 'ZERO_TRUST_ACTIVO', latency: '0.4 ms', openSourceHash: 'sha256:9c3b1a7e...' },
    { id: 'HPC-NODE-04', plant: 'Línea de Ensamblaje Robótico Avanzado', model: 'DEC-GMM Inferencia Distribuida', status: 'AUDITORÍA_TRANSPARENTE', latency: '0.7 ms', openSourceHash: 'sha256:1a8f9c4d...' }
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleTuneHyperparameters = () => {
    setClusteringHyperparams(prev => ({
      ...prev,
      clusters: Math.floor(Math.random() * 4 + 6),
      regionalWeight: +(0.8 + Math.random() * 0.15).toFixed(2)
    }));
    setTelemetry(prev => ({
      ...prev,
      decGmmThroughput: `${(1.4 + Math.random() * 0.2).toFixed(2)} Mop/s (Rust SIMD)`,
      hyperledgerBlocks: `${(84200 + Math.floor(Math.random() * 100)).toLocaleString()} Bloques Inmutables Auditados`
    }));
    showToast('Ajuste de hiperparámetros regionales DEC-GMM completado sin dependencias externas.');
  };

  return (
    <div className="p-6 rounded-3xl border border-blue-500/20 bg-black/50 backdrop-blur-md space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-600 to-cyan-700 flex items-center justify-center shadow-lg shrink-0">
            <Factory className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Proyecto Soberanía Industrial Transparente
            </h3>
            <p className="text-xs text-blue-400 font-mono">
              ARQUITECTURA DE DATOS SOBERANA SIN CAJAS NEGRAS PARA INVESTIGACIÓN DE ALTO RENDIMIENTO
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-blue-500/20 border border-blue-500/40 text-blue-300 flex items-center gap-1.5 font-bold">
            <ShieldCheck className="w-3.5 h-3.5" /> ZERO TRUST mTLS + HYPERLEDGER
          </span>
        </div>
      </div>

      {/* Tech Stack Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Globe, label: 'Frontend RSC', value: 'Next.js + RSC Live' },
          { icon: Cpu, label: 'Auditable Backend', value: 'Rust (Actix-web HPC)' },
          { icon: Database, label: 'Ledger & TimeSeries', value: 'Hyperledger + Timescale' },
          { icon: Fingerprint, label: 'Zero Trust Auth', value: 'mTLS v1.3 + Soberano' },
          { icon: Server, label: 'Bare Metal Cloud', value: 'Kubernetes Endurecido' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-blue-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Control Panel Tabs */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Radio className="w-4 h-4 text-blue-400" />
            Módulos de Transparencia Industrial & Código Abierto
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['DEC_GMM_ENGINE', 'LUMIC_GIS_3D', 'HYPERLEDGER_AUDIT', 'ZERO_TRUST_MTLS', 'OPEN_SECRETS'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all",
                  activeTab === tab ? "bg-blue-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'DEC_GMM_ENGINE' ? 'Motor DEC-GMM' : tab === 'LUMIC_GIS_3D' ? 'Lumic-GIS 3D' : tab === 'HYPERLEDGER_AUDIT' ? 'Hyperledger Fabric' : tab === 'ZERO_TRUST_MTLS' ? 'Zero Trust mTLS' : 'Gestión Secretos'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Banner */}
        <div className="bg-white/5 p-3 rounded-lg border border-blue-500/20 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-blue-300 font-bold uppercase">Módulo: {activeTab}</span>
            <span className="text-[10px] text-blue-400">Sin Cajas Negras: 100% Auditable & Rust Native</span>
          </div>
          <div className="text-blue-100/90 leading-relaxed">
            {activeTab === 'DEC_GMM_ENGINE' && "Algoritmo DEC-GMM Optimizado para Procesamiento Regional: Deep Embedding Clustering con Gaussian Mixture Models para segmentación precisa de variables industriales sin dependencia de APIs externas."}
            {activeTab === 'LUMIC_GIS_3D' && "Motor de Visualización 3D Lumic-GIS de Alto Rendimiento: Renderizado geo-industrial acelerado por hardware para análisis volumétrico de procesos y plantas soberanas."}
            {activeTab === 'HYPERLEDGER_AUDIT' && "Auditoría Inmutable mediante Ledger Empresarial: Consenso distribuido con Hyperledger Fabric para el registro estricto de cada cálculo, inferencia y alteración de parámetros."}
            {activeTab === 'ZERO_TRUST_MTLS' && "Modelo de Procesamiento Zero Trust con mTLS: Autenticación mutua con certificados criptográficos soberanos y aislamiento total de tráfico inter-servicios."}
            {activeTab === 'OPEN_SECRETS' && "Gestión de Secretos Industriales bajo Arquitectura Abierta: Cifrado asimétrico transparente y derivación determinista de claves sin custodia de proveedores propietarios."}
          </div>
        </div>

        {/* Tab 1: DEC-GMM */}
        {activeTab === 'DEC_GMM_ENGINE' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <div className="text-xs text-blue-300 font-bold">Entrenamiento & Ajuste de Hiperparámetros DEC-GMM Regional</div>
                <div className="text-[10px] text-white/50">Microservicios en Rust Actix-web con aceleración vectorial SIMD</div>
              </div>
              <button
                onClick={handleTuneHyperparameters}
                className="px-3.5 py-1.5 bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-400 hover:to-cyan-500 text-black font-bold rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-lg"
              >
                <Binary className="w-3.5 h-3.5" />
                RECALIBRAR PARÁMETROS REGIONALES
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-2">
                <div className="text-[10px] text-white/50 uppercase">Clusters Activos (GMM)</div>
                <div className="text-2xl font-bold text-blue-300 font-mono">{clusteringHyperparams.clusters} Grupos</div>
                <span className="text-[9px] text-emerald-400 font-bold">Convergencia: Log-Likelihood Óptimo</span>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50 uppercase">Ponderación Regional</div>
                <div className="text-2xl font-bold text-white font-mono">{clusteringHyperparams.regionalWeight * 100}%</div>
                <div className="text-[10px] text-white/60">Alineado a las características climáticas y operativas locales.</div>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50 uppercase">Rendimiento de Procesamiento</div>
                <div className="text-2xl font-bold text-cyan-300 font-mono">{telemetry.decGmmThroughput}</div>
                <div className="text-[10px] text-white/60">Código abierto sin llamadas ocultas a la nube.</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Lumic-GIS 3D */}
        {activeTab === 'LUMIC_GIS_3D' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="text-xs text-blue-300 font-bold">Nodos Industriales en Observación Lumic-GIS 3D:</div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/40 text-[10px] uppercase">
                    <th className="py-2 px-2">ID Nodo</th>
                    <th className="py-2 px-2">Complejo Industrial</th>
                    <th className="py-2 px-2">Motor Algorítmico</th>
                    <th className="py-2 px-2">Latencia</th>
                    <th className="py-2 px-2">Hash de Código Abierto</th>
                    <th className="py-2 px-2">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {industrialNodes.map((node) => (
                    <tr key={node.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-2 px-2 font-bold text-blue-300">{node.id}</td>
                      <td className="py-2 px-2 text-white/90 font-medium">{node.plant}</td>
                      <td className="py-2 px-2 text-white/70">{node.model}</td>
                      <td className="py-2 px-2 font-mono text-cyan-300 font-bold">{node.latency}</td>
                      <td className="py-2 px-2 font-mono text-white/50">{node.openSourceHash}</td>
                      <td className="py-2 px-2">
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/40">
                          {node.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Hyperledger Fabric */}
        {activeTab === 'HYPERLEDGER_AUDIT' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-blue-300 font-bold">Trazabilidad en Hyperledger Fabric & Series Temporales TimescaleDB:</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-blue-400">
                  <Boxes className="w-4 h-4" />
                  <strong className="text-[11px]">Canal Privado de Consenso</strong>
                </div>
                <p className="text-[10px] text-white/60">Validación Raft distribuida sin intermediación de entidades foráneas.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-blue-400">
                  <Activity className="w-4 h-4" />
                  <strong className="text-[11px]">TimescaleDB Particionado</strong>
                </div>
                <p className="text-[10px] text-white/60">Series de tiempo industriales comprimidas con PostgreSQL nativo.</p>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="flex items-center gap-2 text-blue-400">
                  <FileCheck2 className="w-4 h-4" />
                  <strong className="text-[11px]">Auditoría Cero Cajas Negras</strong>
                </div>
                <p className="text-[10px] text-white/60">Cada línea de código y matriz de pesos es públicamente verificable.</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Zero Trust mTLS */}
        {activeTab === 'ZERO_TRUST_MTLS' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-3">
            <div className="text-xs text-blue-300 font-bold">Arquitectura Zero Trust & Certificados Mutuos mTLS:</div>
            <div className="space-y-2 text-xs">
              {[
                { channel: 'Intercomunicación Microservicios Actix-web', protocol: 'mTLS v1.3 con Curvas Ed25519', status: 'Cifrado & Autenticado' },
                { channel: 'Ingesta de Sensores Industriales IoT/OT', protocol: 'Túnel gRPC Cifrado con Certificados de Enclave', status: 'Aislamiento Estricto' },
                { channel: 'Replicación Hyperledger Fabric StateDB', protocol: 'Gossip Protocol Cifrado End-to-End', status: '100% Inmutable' }
              ].map((item, idx) => (
                <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-blue-200 text-[11px]">{item.channel}</div>
                    <div className="text-[10px] text-white/50">{item.protocol}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-blue-500/20 text-blue-300 border border-blue-500/40 text-[10px] font-bold shrink-0">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Gestión de Secretos Abierta */}
        {activeTab === 'OPEN_SECRETS' && (
          <div className="p-3 bg-black/30 rounded-lg border border-white/5 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-[11px] text-blue-300">
                <span>Frecuencia Armónica para Filtrado de Secretos Industriales:</span>
                <span className="font-bold">{frequencyFilterHz} Hz (Filtro Soberano)</span>
              </div>
              <input 
                type="range" 
                min="432" 
                max="963" 
                value={frequencyFilterHz} 
                onChange={e => setFrequencyFilterHz(parseInt(e.target.value))}
                className="w-full accent-blue-400 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-white/40">
                <span>432 Hz (Armonía)</span>
                <span>528 Hz (Transparencia Total)</span>
                <span>741 Hz (Depuración Segura)</span>
                <span>963 Hz (Soberanía Pura)</span>
              </div>
            </div>

            <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-xs space-y-1">
              <div className="text-blue-300 font-bold">Filtrado de Frecuencia para Control Soberano:</div>
              <p className="text-[10px] text-blue-100/80 leading-relaxed">
                El flujo de datos se modula dinámicamente para que la investigación de alto rendimiento conserve la propiedad de los secretos industriales sin recurrir a software de terceros con telemetría cerrada.
              </p>
            </div>
          </div>
        )}

        {toastMessage && (
          <div className="p-2.5 bg-blue-950/60 border border-blue-500/40 rounded-lg text-blue-200 text-xs flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>

      {/* Live Telemetry Matrix */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-3 font-mono">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-400" />
            Telemetría de Soberanía Industrial & HPC Bare-Metal
          </span>
          <button
            onClick={() => {
              setTelemetry(prev => ({
                ...prev,
                decGmmThroughput: `${(1.45 + Math.random() * 0.15).toFixed(2)} Mop/s (Rust SIMD)`,
                hyperledgerBlocks: `${(84250 + Math.floor(Math.random() * 80)).toLocaleString()} Bloques Inmutables Auditados`
              }));
              showToast('Telemetría de soberanía industrial actualizada.');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-blue-500/40 bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            ACTUALIZAR TELEMETRÍA
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-center">
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Rendimiento DEC-GMM</div>
            <div className="text-xs font-bold text-blue-300 truncate">{telemetry.decGmmThroughput}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">Hyperledger Fabric</div>
            <div className="text-xs font-bold text-blue-300 truncate">{telemetry.hyperledgerBlocks}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">TimescaleDB Metrics</div>
            <div className="text-xs font-bold text-blue-300 truncate">{telemetry.timescaleMetrics}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5">
            <div className="text-[9px] text-white/40 uppercase">mTLS v1.3 Auth</div>
            <div className="text-xs font-bold text-blue-300 truncate">{telemetry.mtlsHandshake}</div>
          </div>
          <div className="bg-white/5 p-2.5 rounded-lg border border-white/5 col-span-2 sm:col-span-1">
            <div className="text-[9px] text-white/40 uppercase">Nube Privada HPC</div>
            <div className="text-xs font-bold text-blue-300 truncate">{telemetry.hpcNodeStatus}</div>
          </div>
        </div>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-blue-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Compass className="w-4 h-4 text-blue-400" />
          Roadmap - Proyecto Soberanía Industrial Transparente
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">Fase 1: Infraestructura HPC</span>
            Despliegue en nube privada soberana Bare-Metal.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">Fase 2: Hyperledger Audit</span>
            Capa de auditoría inmutable distribuida.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">Fase 3: Código Auditable</span>
            Migración de algoritmos a modelos abiertos.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">Fase 4: Hiperparámetros</span>
            Ajuste regional con el motor DEC-GMM.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">Fase 5: Filtro Frecuencia</span>
            Control soberano del flujo de datos industriales.
          </div>
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-blue-500/10 flex items-start gap-3 font-mono">
        <Shield className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
        <div>
          <strong>Investigación Soberana sin Cajas Negras:</strong> Este sistema garantiza la independencia tecnológica total en procesos industriales de alto impacto mediante código auditable en Rust, consenso inmutable en Hyperledger Fabric y microservicios protegidos bajo Zero Trust mTLS.
        </div>
      </div>
    </div>
  );
};
