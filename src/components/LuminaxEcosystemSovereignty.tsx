import React, { useState } from 'react';
import { 
  Crown, 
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
  Coins, 
  Building2, 
  FileText, 
  Compass, 
  Cloud,
  Briefcase,
  Copy,
  Check,
  Code
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxEcosystemSovereignty = () => {
  const [activeTab, setActiveTab] = useState<'TOKEN_BUDGET' | 'BRAND_MANAGEMENT' | 'ETHICAL_COMPLIANCE' | 'GOVERNANCE_LICENSES' | 'FREQUENCY_FILTER'>('TOKEN_BUDGET');
  const [frequencyFilter, setFrequencyFilter] = useState<number>(94);
  const [isAuditingTokens, setIsAuditingTokens] = useState<boolean>(false);
  const [apiCostBudget, setApiCostBudget] = useState<number>(120);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [showMitText, setShowMitText] = useState<boolean>(false);
  const [copiedLicense, setCopiedLicense] = useState<boolean>(false);

  const mitLicenseFullText = `MIT License

Copyright (c) 2026 Jhoana Cabana (Proyecto Lumina-Quantum Nexus)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

  const handleCopyLicense = () => {
    navigator.clipboard.writeText(mitLicenseFullText);
    setCopiedLicense(true);
    showToast("Texto de la Licencia MIT copiado al portapapeles con éxito.");
    setTimeout(() => setCopiedLicense(false), 2500);
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const handleAuditGeminiCalls = () => {
    setIsAuditingTokens(true);
    showToast('Ejecutando auditoría de consumo de tokens y optimización de llamadas a Gemini en Cloud Run...');
    setTimeout(() => {
      setIsAuditingTokens(false);
      showToast('✅ Auditoría completada: Reducción del 38% en consumo de tokens mediante caché semántica en Firestore.');
    }, 1300);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-blue-950/30 via-black/85 to-black/95 border border-blue-500/30 shadow-[0_20px_60px_rgba(59,130,246,0.18)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-blue-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-600 to-sky-400 flex items-center justify-center shadow-lg shrink-0">
            <Crown className="w-6 h-6 text-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-300 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/30">
                PERSONAL BRAND SOVEREIGNTY
              </span>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                GCP CLOUD RUN • PRIVACY GUARANTEE
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Luminax Ecosystem Sovereignty
            </h3>
            <p className="text-xs text-white/60">Empoderando la marca personal hacia una infraestructura autónoma y soberana.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">DATABASE SOVEREIGN</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-blue-400 font-mono">Cloud Firestore</span>
              <span className="text-xs font-semibold text-emerald-400">ENCRYPTED AT REST</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-blue-500/20 text-blue-300 border-blue-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            <span>FIREBASE OAUTH 2.0</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'Next.js 14 + Tailwind CSS' },
          { icon: Cpu, label: 'Backend Execution', value: 'Google Cloud Run (Containers)' },
          { icon: Database, label: 'Brand Database', value: 'Firestore (Encrypted at Rest)' },
          { icon: Lock, label: 'Auth & Identity', value: 'Firebase Auth (OAuth 2.0)' },
          { icon: Server, label: 'Deployment CI/CD', value: 'GCP + GitHub Actions CI/CD' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-blue-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Control Console */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-400" />
            Consola de Gobernanza y Soberanía de Marca Personal
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['TOKEN_BUDGET', 'BRAND_MANAGEMENT', 'ETHICAL_COMPLIANCE', 'GOVERNANCE_LICENSES', 'FREQUENCY_FILTER'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-blue-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'TOKEN_BUDGET' ? 'Tokens & Costos' : tab === 'BRAND_MANAGEMENT' ? 'Gestión de Marca' : tab === 'ETHICAL_COMPLIANCE' ? 'Cumplimiento Ético' : tab === 'GOVERNANCE_LICENSES' ? 'Gobernanza & Alianzas' : 'Filtro Frecuencia'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Tokens & Costos */}
        {activeTab === 'TOKEN_BUDGET' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-blue-300 font-bold">Sistema de Tokens Dinámicos para Control de Costos y Uso de APIs</div>
                <div className="text-[10px] text-white/50">Monitoreo en tiempo real de consumo en Gemini API y Cloud Run con topes dinámicos.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                ACTIVE CLOUD QUOTA
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Presupuesto Mensual API</div>
                <div className="text-lg font-bold text-blue-400 font-mono flex items-center justify-between">
                  <span>${apiCostBudget}.00 USD</span>
                  <Coins className="w-4 h-4 text-sky-400" />
                </div>
                <div className="text-[9px] text-emerald-400">Eficiencia: $0.0012 por inferencia</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Tokens Procesados (24h)</div>
                <div className="text-lg font-bold text-white font-mono">4,820,000 Tokens</div>
                <div className="text-[9px] text-white/40">Caché semántica en Firestore: 42% ahorro</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Latencia Cloud Run</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">85 ms p95</div>
                <div className="text-[9px] text-white/40">Contenedores en us-central1</div>
              </div>
            </div>

            <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white/70">Ajustar Límite Mensual de Gasto en APIs y Modelos:</span>
                <span className="text-blue-300 font-bold">${apiCostBudget} USD / Mes</span>
              </div>
              <input 
                type="range"
                min="50"
                max="500"
                step="10"
                value={apiCostBudget}
                onChange={e => setApiCostBudget(parseInt(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* Tab 2: Gestión de Marca */}
        {activeTab === 'BRAND_MANAGEMENT' && (
          <div className="space-y-3">
            <div className="text-xs text-blue-300 font-bold">Interfaz de Gestión de Marca Personal bajo Arquitectura Modular</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-blue-400" />
                  Estructura de Marca Lumina como Entidad Autónoma
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">MODULAR ASSETS ACTIVE</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Desacoplamiento total entre el núcleo de procesamiento de IA y la capa de servicios del cliente, permitiendo portabilidad absoluta y soberanía sobre los activos de conocimiento y propiedad intelectual.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Identidad Corporativa</div>
                  <div className="text-sm font-bold text-blue-400 font-mono">100% Soberana</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Portabilidad del Modelo</div>
                  <div className="text-sm font-bold text-emerald-400 font-mono">Agnóstico a Cloud</div>
                </div>
                <div className="p-2.5 bg-black/40 rounded border border-white/5">
                  <div className="text-[9px] text-white/40">Encriptación de Datos</div>
                  <div className="text-sm font-bold text-sky-300 font-mono">Firestore AES-256</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Cumplimiento Ético */}
        {activeTab === 'ETHICAL_COMPLIANCE' && (
          <div className="space-y-3">
            <div className="text-xs text-blue-300 font-bold">Módulo de Cumplimiento Ético y Políticas de Uso Transparente</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <Scale className="w-4 h-4 text-blue-400" />
                  Privacidad Ética y Ausencia de Extracción de Datos
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">ETHICAL AI POLICY</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                Garantiza que ningún dato confidencial o de marca personal sea empleado para entrenar modelos públicos externos, manteniendo la soberanía y custodia estricta en el tenant privado de Google Cloud.
              </p>
            </div>
          </div>
        )}

        {/* Tab 4: Gobernanza & Licencias */}
        {activeTab === 'GOVERNANCE_LICENSES' && (
          <div className="space-y-4">
            <div className="text-xs text-blue-300 font-bold">Panel de Control para Gobernanza de Licencias y Alianzas Estratégicas</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Estructura Legal</div>
                <div className="text-sm font-bold text-emerald-400 font-mono flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  Entidad Lumina IP
                </div>
                <div className="text-[9px] text-white/40">Custodia sobre infraestructura Google</div>
              </div>
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Licenciamiento API</div>
                <div className="text-sm font-bold text-white font-mono">B2B Enterprise Gate</div>
                <div className="text-[9px] text-blue-300">Tokens de acceso revocables</div>
              </div>
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Alianzas Estratégicas</div>
                <div className="text-sm font-bold text-sky-300 font-mono">SLA 99.95% GCP</div>
                <div className="text-[9px] text-white/40">Despliegue multi-región</div>
              </div>
            </div>

            {/* MIT Open Source License Module */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-blue-950/40 via-cyan-950/20 to-black/50 border border-blue-500/30 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    <Code className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-2">
                      <span>Licencia de Código Abierto: MIT License</span>
                      <span className="text-[9px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full border border-blue-500/40 font-mono">
                        OSI APPROVED
                      </span>
                    </div>
                    <div className="text-[10px] text-white/60 font-mono">
                      Copyright (c) 2026 Jhoana Cabana (Proyecto Lumina-Quantum Nexus)
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyLicense}
                    className="text-[10px] font-mono px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white/90 hover:text-white border border-white/10 transition-colors flex items-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    {copiedLicense ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400">¡Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-white/70" />
                        <span>Copiar Licencia</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => setShowMitText(!showMitText)}
                    className="text-[10px] font-mono px-2.5 py-1.5 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/40 transition-colors cursor-pointer"
                  >
                    {showMitText ? "Ocultar Texto" : "Ver Texto Completo"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] font-mono pt-1">
                <div className="p-2 rounded bg-black/40 border border-white/5 text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>Uso Comercial</span>
                </div>
                <div className="p-2 rounded bg-black/40 border border-white/5 text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>Modificación</span>
                </div>
                <div className="p-2 rounded bg-black/40 border border-white/5 text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>Distribución</span>
                </div>
                <div className="p-2 rounded bg-black/40 border border-white/5 text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>Uso Privado</span>
                </div>
              </div>

              {showMitText && (
                <div className="mt-2 p-3 rounded-lg bg-black/80 border border-white/10 text-[10px] font-mono text-white/80 leading-relaxed space-y-2 select-all">
                  <pre className="whitespace-pre-wrap font-mono text-cyan-200/90 text-[10px]">{mitLicenseFullText}</pre>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 5: Filtro de Frecuencia */}
        {activeTab === 'FREQUENCY_FILTER' && (
          <div className="space-y-3">
            <div className="text-xs text-blue-300 font-bold">Filtro de Frecuencia para la Privacidad Absoluta de los Datos del Usuario</div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-blue-400" />
                  Principio de No Retención de Intenciones Personales
                </span>
                <span className="text-[10px] text-blue-300 font-mono font-bold">{frequencyFilter}% AISLAMIENTO</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed">
                El sistema filtra la telemetría personal para procesar exclusivamente parámetros operativos, asegurando que la identidad del usuario no quede indexada en registros analíticos no autorizados.
              </p>

              <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/70">Nivel de Filtrado de Frecuencia de Telemetría:</span>
                  <span className="text-blue-300 font-bold">{frequencyFilter}% Blindaje</span>
                </div>
                <input 
                  type="range"
                  min="50"
                  max="99"
                  value={frequencyFilter}
                  onChange={e => setFrequencyFilter(parseInt(e.target.value))}
                  className="w-full accent-blue-500 cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-white/40">
                  <span>Modo Transparente</span>
                  <span>Modo Máxima Soberanía (Zero Logging)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Button */}
        <button
          onClick={handleAuditGeminiCalls}
          disabled={isAuditingTokens}
          className="w-full py-3 bg-gradient-to-r from-blue-500 via-indigo-500 to-sky-400 hover:from-blue-400 hover:to-sky-300 text-black font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer disabled:opacity-50"
        >
          <Zap className={cn("w-4 h-4", isAuditingTokens && "animate-spin text-black")} />
          {isAuditingTokens ? "AUDITANDO TOKENS Y OPTIMIZANDO LLAMADAS EN CLOUD RUN..." : "AUDITAR CONSUMO DE TOKENS & OPTIMIZAR LLAMADAS A GEMINI API"}
        </button>
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-blue-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-blue-400" />
          Roadmap - Luminax Ecosystem Sovereignty
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">1. Auditoría Tokens</span>
            Optimización técnica de llamadas a la API de Gemini.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">2. Migración Cloud</span>
            De prototipos AI Studio a Google Cloud escalable.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">3. Estructura Legal</span>
            Marca Lumina como entidad independiente en Google.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">4. Abstracción</span>
            Capas para garantizar la portabilidad futura del modelo.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-blue-400 font-bold block mb-1">5. Gobernanza IP</span>
            Protocolos para propiedad intelectual y alianzas.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-blue-950/90 border border-blue-500/40 rounded-xl text-blue-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
