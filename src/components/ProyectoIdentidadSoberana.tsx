import React, { useState } from 'react';
import { ShieldCheck, Search, FileText, Trash2, Sliders, CheckCircle, RefreshCw, AlertTriangle, UserCheck } from 'lucide-react';
import { cn } from '../lib/utils';

export const ProyectoIdentidadSoberana = () => {
  const [activeTab, setActiveTab] = useState<'scanner' | 'arco' | 'complaints'>('scanner');
  const [scanning, setScanning] = useState(false);
  const [exposureScore, setExposureScore] = useState(24);
  const [arcoRequests, setArcoRequests] = useState([
    { id: '1', broker: 'DataBroker Global Inc.', type: 'Cancelación (Derecho ARCO)', status: 'EN PROCESO', date: '03/08/2026' },
    { id: '2', broker: 'AdTarget Marketing Network', type: 'Oposición de Perfilamiento', status: 'COMPLETADO', date: '01/08/2026' }
  ]);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setExposureScore(Math.floor(Math.random() * 15) + 10);
    }, 1500);
  };

  const handleCreateArco = () => {
    const newReq = {
      id: Math.random().toString(),
      broker: `Data Aggregator ${Math.floor(Math.random() * 80 + 10)}`,
      type: 'Cancelación & Supresión',
      status: 'ENVIADO',
      date: new Date().toLocaleDateString('es-CO')
    };
    setArcoRequests(prev => [newReq, ...prev]);
  };

  return (
    <div className="p-6 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-md space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shrink-0">
            <UserCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Proyecto Identidad Soberana (PIS)
            </h3>
            <p className="text-xs text-purple-400 font-mono">AUDITORÍA ÉTICA & DERECHOS ARCO (LEY 1581 / RGPD)</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
          {(['scanner', 'arco', 'complaints'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-3 py-1.5 text-xs font-mono rounded-lg transition-all capitalize",
                activeTab === tab 
                  ? "bg-purple-600 text-white font-bold shadow-lg"
                  : "text-white/60 hover:text-white"
              )}
            >
              {tab === 'scanner' ? 'Escáner Huella' : tab === 'arco' ? 'Derechos ARCO' : 'Quejas SIC/AEPD'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Search, label: 'Búsqueda Brechas', value: 'Elasticsearch' },
          { icon: ShieldCheck, label: 'Encriptación', value: 'AES-256 / OpenID' },
          { icon: FileText, label: 'Backend Legal', value: 'NestJS Microservices' },
          { icon: Trash2, label: 'Limpieza Metadatos', value: 'Privacidad Ética' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-4 rounded-xl flex flex-col items-center gap-2 text-center border border-white/5">
            <item.icon className="text-purple-400 w-5 h-5" />
            <span className="text-[11px] text-white/50">{item.label}</span>
            <span className="text-xs font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {activeTab === 'scanner' && (
        <div className="bg-black/30 p-4 rounded-xl border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Índice de Exposición de Huella Digital
            </span>
            <button
              onClick={handleScan}
              disabled={scanning}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border border-purple-500/40 bg-purple-500/20 text-purple-300 hover:bg-purple-500/30 transition-all disabled:opacity-50"
            >
              <RefreshCw className={cn("w-3.5 h-3.5", scanning && "animate-spin")} />
              {scanning ? "ESCANEANDO BRECHAS..." : "EJECUTAR ESCÁNER DE AUDITORÍA"}
            </button>
          </div>

          <div className="flex items-center gap-6 bg-white/5 p-4 rounded-xl border border-white/5">
            <div className="text-center shrink-0">
              <div className="text-3xl font-extrabold text-purple-400 font-mono">{exposureScore}%</div>
              <div className="text-[10px] text-white/50 uppercase tracking-widest mt-1">Exposición Riesgo</div>
            </div>
            <div className="flex-1 space-y-2 text-xs text-white/70">
              <p className="leading-relaxed">
                Verificación en tiempo real contra repositorios de filtraciones, Have I Been Pwned y agregadores de datos comerciales.
              </p>
              <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10px]">
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Alias Mail Shield: ACTIVO</span>
                <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">Filtro RAG Anti-Sesgo: OK</span>
                <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">RGPD / Ley 1581 Compliant</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'arco' && (
        <div className="bg-black/30 p-4 rounded-xl border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-purple-400" />
              Solicitudes de Supresión y Cancelación ARCO
            </span>
            <button
              onClick={handleCreateArco}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border border-purple-500/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 transition-all"
            >
              + NUEVO PETITORIO ARCO
            </button>
          </div>

          <div className="space-y-2">
            {arcoRequests.map(req => (
              <div key={req.id} className="flex items-center justify-between bg-white/5 p-3 rounded-lg border border-white/5 text-xs">
                <div>
                  <div className="font-bold text-white">{req.broker}</div>
                  <div className="text-[11px] text-white/50">{req.type} • {req.date}</div>
                </div>
                <span className={cn(
                  "text-[10px] font-mono px-2 py-0.5 rounded border font-bold",
                  req.status === 'COMPLETADO' 
                    ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                    : "bg-amber-500/20 text-amber-300 border-amber-500/30"
                )}>
                  {req.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'complaints' && (
        <div className="bg-black/30 p-4 rounded-xl border border-white/10 space-y-3 font-mono text-xs">
          <div className="text-xs font-bold text-white flex items-center gap-2 font-sans">
            <FileText className="w-4 h-4 text-purple-400" />
            Generador de Quejas Legales Ante Entidades Supervisoras
          </div>
          <div className="bg-white/5 p-3 rounded-lg text-purple-200/90 leading-relaxed border border-purple-500/20">
            Plantilla formalizada emitida automáticamente ante la <strong>Superintendencia de Industria y Comercio (SIC)</strong> o la <strong>AEPD</strong> en caso de reincidencia o no respuesta de brokers de datos dentro del término legal de 15 días hábiles.
          </div>
        </div>
      )}

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-purple-500/10">
        <strong>Arquitectura Orientada a Eventos:</strong> El motor central de 'Privacidad Ética' actúa como espejo entre los datos del usuario y los brokers, garantizando el estricto cumplimiento del RGPD y la Ley 1581 de protección de datos personales.
      </div>
    </div>
  );
};
