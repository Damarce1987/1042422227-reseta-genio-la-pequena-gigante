import React, { useState, useEffect, useMemo } from 'react';
import { 
  Eye, 
  Search, 
  Wind, 
  Layers, 
  Zap, 
  ShieldCheck, 
  Fingerprint, 
  Activity, 
  Network, 
  Brain, 
  FileCheck, 
  Compass, 
  Filter, 
  Sparkles,
  RefreshCw,
  Lock,
  Boxes,
  Waves,
  ScanSearch,
  MessageSquareText,
  AlertCircle,
  Database
} from 'lucide-react';
import { motion, AnimatePresence } from "motion/react";

// --- Types ---
interface EventLog {
  id: string;
  type: 'SEMANTIC' | 'FILTER' | 'HERMENEUTIC' | 'VALIDATION' | 'SANDBOX';
  timestamp: Date;
  content: string;
  severity: 'low' | 'medium' | 'high';
}

interface SymbolMapping {
  id: string;
  name: string;
  archetype: string;
  resonance: number;
  description: string;
}

// --- Main Component ---
export const ProyectoEspejoCognitivo = () => {
  const [activeTab, setActiveTab] = useState<'ANALYSIS' | 'FILTER' | 'HERMENEUTICS' | 'VALIDATION' | 'SANDBOX'>('ANALYSIS');
  const [noiseLevel, setNoiseLevel] = useState<number>(45);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [events, setEvents] = useState<EventLog[]>([]);
  const [frequencyIsolation, setFrequencyIsolation] = useState<number>(85);
  const [inputContext, setInputContext] = useState<string>('');

  // Simulation of Event-Sourcing (Events are ephemeral logs)
  const addEvent = (type: EventLog['type'], content: string, severity: EventLog['severity'] = 'low') => {
    const newEvent: EventLog = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      timestamp: new Date(),
      content,
      severity
    };
    setEvents(prev => [newEvent, ...prev].slice(0, 50));
  };

  const handleSemanticAnalysis = () => {
    if (!inputContext.trim()) return;
    setIsProcessing(true);
    addEvent('SEMANTIC', `Iniciando decodificación semántica del entorno: "${inputContext.substring(0, 30)}..."`, 'medium');
    
    setTimeout(() => {
      setIsProcessing(false);
      addEvent('SEMANTIC', 'Patrones detectados: Desplazamiento semántico en indicadores socio-ambientales (Varianza 12.4%)', 'high');
      setInputContext('');
    }, 2000);
  };

  const symbols: SymbolMapping[] = [
    { id: '1', name: 'Espejo', archetype: 'Identidad', resonance: 92, description: 'Reflejo de la percepción subjetiva frente a la realidad objetiva.' },
    { id: '2', name: 'Laberinto', archetype: 'Búsqueda', resonance: 78, description: 'Procesos cognitivos de resolución de problemas complejos.' },
    { id: '3', name: 'Puente', archetype: 'Transición', resonance: 85, description: 'Conexión entre estados de conciencia y entornos sociales.' }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto p-4 md:p-8 space-y-8 font-sans bg-[#faf9f6] text-[#1a1a1a] rounded-3xl shadow-sm border border-[#e5e7eb]">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-[#ececeb]">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#1a1a1a] rounded-xl">
              <Eye className="w-6 h-6 text-[#faf9f6]" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#1a1a1a]">
              Proyecto Espejo Cognitivo <span className="text-[#6b7280] font-light">(PEC)</span>
            </h1>
          </div>
          <div className="flex items-center gap-2 mt-1 px-3 py-1 bg-slate-100 rounded-lg border border-slate-200 w-fit">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ID Vinculada:</span>
            <span className="text-[10px] font-mono font-bold text-indigo-600">jcabanaherrera@gmail.com.1042422227.repositorio</span>
          </div>
          <p className="text-[#6b7280] font-medium max-w-md">
            Arquitectura de introspección para la decodificación de entornos y patrones perceptuales.
          </p>
        </div>
        
        <div className="flex items-center gap-4 p-3 bg-white rounded-2xl border border-[#ececeb] shadow-sm">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-[#9ca3af] font-bold">Privacy Layer</span>
            <span className="text-xs font-bold text-[#10b981] flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> ZK-Proof Active
            </span>
          </div>
          <div className="w-px h-8 bg-[#ececeb]" />
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-[#9ca3af] font-bold">Isolation</span>
            <span className="text-xs font-bold text-[#3b82f6]">Node Segmented</span>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="flex flex-wrap gap-2 p-1.5 bg-[#f3f4f6] rounded-2xl w-fit">
        {[
          { id: 'ANALYSIS', label: 'Análisis Semántico', icon: Search },
          { id: 'FILTER', label: 'Filtro de Frecuencia', icon: Filter },
          { id: 'HERMENEUTICS', label: 'Triple M Mapping', icon: Compass },
          { id: 'VALIDATION', label: 'Validación Docs', icon: FileCheck },
          { id: 'SANDBOX', label: 'Sandbox Perceptual', icon: Boxes }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              activeTab === tab.id 
                ? 'bg-white text-[#1a1a1a] shadow-sm' 
                : 'text-[#6b7280] hover:text-[#1a1a1a] hover:bg-white/50'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Main Content Area */}
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Control & Interactive Panel */}
        <section className="lg:col-span-2 space-y-6">
          <AnimatePresence mode="wait">
            {activeTab === 'ANALYSIS' && (
              <motion.div
                key="analysis"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white p-6 rounded-3xl border border-[#ececeb] shadow-sm space-y-6"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-[#1a1a1a] uppercase tracking-wider">
                  <ScanSearch className="w-5 h-5 text-[#3b82f6]" />
                  Ingesta socio-ambiental
                </div>
                <div className="space-y-4">
                  <textarea
                    value={inputContext}
                    onChange={(e) => setInputContext(e.target.value)}
                    placeholder="Ingrese descripción del entorno o contexto social para decodificación..."
                    className="w-full h-40 p-4 bg-[#f9fafb] border border-[#ececeb] rounded-2xl focus:ring-2 focus:ring-[#3b82f6] focus:outline-none text-sm transition-all resize-none"
                  />
                  <button
                    onClick={handleSemanticAnalysis}
                    disabled={isProcessing || !inputContext}
                    className="w-full py-4 bg-[#1a1a1a] text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[#333] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? (
                      <RefreshCw className="w-5 h-5 animate-spin" />
                    ) : (
                      <Sparkles className="w-5 h-5 text-[#fbbf24]" />
                    )}
                    {isProcessing ? 'Procesando Eventos...' : 'Ejecutar Decodificación Perceptual'}
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'FILTER' && (
              <motion.div
                key="filter"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white p-6 rounded-3xl border border-[#ececeb] shadow-sm space-y-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#1a1a1a] uppercase tracking-wider">
                    <Filter className="w-5 h-5 text-[#ef4444]" />
                    Segregación de Ruido Cognitivo
                  </div>
                  <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${
                    frequencyIsolation > 80 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {frequencyIsolation > 80 ? 'Aislamiento Óptimo' : 'Interferencia Detectada'}
                  </div>
                </div>

                <div className="space-y-12 py-8">
                  <div className="space-y-4">
                    <div className="flex justify-between text-xs font-bold text-[#6b7280]">
                      <span>Filtro de Interferencia Social</span>
                      <span>{frequencyIsolation}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={frequencyIsolation}
                      onChange={(e) => setFrequencyIsolation(Number(e.target.value))}
                      className="w-full h-2 bg-[#f3f4f6] rounded-lg appearance-none cursor-pointer accent-[#1a1a1a]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-[#f9fafb] rounded-2xl border border-[#ececeb]">
                      <div className="text-[10px] uppercase font-bold text-[#9ca3af] mb-1">Ruido Ambiental</div>
                      <div className="text-xl font-bold text-[#1a1a1a]">14.2 dB <span className="text-xs font-medium text-[#10b981]">(-22%)</span></div>
                    </div>
                    <div className="p-4 bg-[#f9fafb] rounded-2xl border border-[#ececeb]">
                      <div className="text-[10px] uppercase font-bold text-[#9ca3af] mb-1">Carga Cognitiva</div>
                      <div className="text-xl font-bold text-[#1a1a1a]">0.44 <span className="text-xs font-medium text-[#3b82f6]">(Stable)</span></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'HERMENEUTICS' && (
              <motion.div
                key="hermeneutics"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white p-6 rounded-3xl border border-[#ececeb] shadow-sm space-y-6"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-[#1a1a1a] uppercase tracking-wider">
                  <Compass className="w-5 h-5 text-[#8b5cf6]" />
                  Triple M Mapping (Símbolos & Arquetipos)
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {symbols.map(symbol => (
                    <div key={symbol.id} className="p-4 bg-[#f9fafb] rounded-2xl border border-[#ececeb] hover:border-[#8b5cf6] transition-all group">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold text-[#8b5cf6]">{symbol.archetype}</span>
                        <div className="flex items-center gap-1 text-[10px] font-bold text-[#10b981]">
                          <Zap className="w-3 h-3 fill-current" /> {symbol.resonance}% Resonance
                        </div>
                      </div>
                      <h4 className="text-lg font-bold text-[#1a1a1a] mb-1">{symbol.name}</h4>
                      <p className="text-xs text-[#6b7280] leading-relaxed">{symbol.description}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'VALIDATION' && (
              <motion.div
                key="validation"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white p-6 rounded-3xl border border-[#ececeb] shadow-sm space-y-6"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-[#1a1a1a] uppercase tracking-wider">
                  <FileCheck className="w-5 h-5 text-[#10b981]" />
                  Validación de Autenticidad Documental
                </div>
                <div className="border-2 border-dashed border-[#ececeb] rounded-3xl p-12 text-center space-y-4 hover:border-[#10b981] transition-all cursor-pointer">
                  <div className="w-12 h-12 bg-[#ecfdf5] rounded-full flex items-center justify-center mx-auto">
                    <FileCheck className="w-6 h-6 text-[#10b981]" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-[#1a1a1a]">Arrastre documentos para auditoría</p>
                    <p className="text-xs text-[#6b7280]">Normalización bajo protocolos de trazabilidad temporal</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'SANDBOX' && (
              <motion.div
                key="sandbox"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white p-6 rounded-3xl border border-[#ececeb] shadow-sm space-y-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#1a1a1a] uppercase tracking-wider">
                    <Boxes className="w-5 h-5 text-[#f59e0b]" />
                    Sandbox de Percepción Subjetiva
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#f59e0b] bg-amber-50 px-2 py-1 rounded-full">
                    <Lock className="w-3 h-3" /> Isolated Session
                  </div>
                </div>
                <div className="relative h-64 bg-[#1a1a1a] rounded-2xl overflow-hidden flex items-center justify-center border border-[#ececeb]">
                  <Waves className="absolute w-full h-full text-white/5 animate-pulse" />
                  <div className="relative z-10 text-center space-y-4 px-8">
                    <p className="text-sm font-medium text-white/80">
                      Visualización de grafos de sentimiento y segmentación de percepciones subjetivas en tiempo real.
                    </p>
                    <div className="flex justify-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#f59e0b] animate-bounce" />
                      <div className="w-2 h-2 rounded-full bg-[#f59e0b] animate-bounce [animation-delay:0.2s]" />
                      <div className="w-2 h-2 rounded-full bg-[#f59e0b] animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Event Logs & Feedback */}
        <aside className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-[#ececeb] shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#1a1a1a] uppercase tracking-wider flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#3b82f6]" />
                Event-Sourcing Log
              </h3>
              <button 
                onClick={() => setEvents([])}
                className="text-[10px] font-bold text-[#9ca3af] hover:text-[#1a1a1a] transition-all"
              >
                CLEAR
              </button>
            </div>
            
            <div className="space-y-3 h-[400px] overflow-y-auto pr-2 scrollbar-hide">
              {events.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-2 opacity-30 grayscale">
                  <Database className="w-8 h-8" />
                  <p className="text-[10px] font-medium">Awaiting ephemeral events...</p>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {events.map(event => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-3 bg-[#f9fafb] rounded-xl border-l-4 border-[#ececeb] space-y-1"
                      style={{ borderLeftColor: event.severity === 'high' ? '#ef4444' : event.severity === 'medium' ? '#3b82f6' : '#ececeb' }}
                    >
                      <div className="flex justify-between items-center text-[9px] font-bold">
                        <span className="text-[#1a1a1a]">{event.type}</span>
                        <span className="text-[#9ca3af]">{event.timestamp.toLocaleTimeString()}</span>
                      </div>
                      <p className="text-[11px] text-[#4b5563] leading-snug">{event.content}</p>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </div>

          {/* Roadmap Snapshot */}
          <div className="bg-[#1a1a1a] p-6 rounded-3xl text-white space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">Roadmap Phase 1</h3>
            <ul className="space-y-4">
              {[
                { step: 1, label: 'Ingesta socio-ambiental', status: 'done' },
                { step: 2, label: 'Trazabilidad temporal', status: 'current' },
                { step: 3, label: 'Detección de patrones', status: 'pending' },
                { step: 4, label: 'Realidad comparativa', status: 'pending' }
              ].map(item => (
                <li key={item.step} className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    item.status === 'done' ? 'bg-[#10b981] text-white' : 
                    item.status === 'current' ? 'border border-white/30 text-white animate-pulse' : 
                    'bg-white/10 text-white/30'
                  }`}>
                    {item.step}
                  </div>
                  <span className={`text-[11px] font-medium ${item.status === 'pending' ? 'text-white/30' : 'text-white'}`}>
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </main>

      {/* Footer Info */}
      <footer className="pt-8 border-t border-[#ececeb] flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-6 text-[10px] font-bold text-[#9ca3af] uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
            Vector Engine Active
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
            Hermenutic Node Segmented
          </div>
        </div>
        <div className="text-[10px] font-medium text-[#9ca3af]">
          &copy; 2030 PEC - Ethical Privacy Architecture
        </div>
      </footer>
    </div>
  );
};
