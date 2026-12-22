import React, { useState } from 'react';
import { Scale, Cpu, FileCheck, Shield, Sparkles, Sliders, CheckCircle2, RefreshCw } from 'lucide-react';
import { cn } from '../lib/utils';

export const WealthOptimizer = () => {
  const [neutralityActive, setNeutralityActive] = useState(true);
  const [xaiMode, setXaiMode] = useState<'sharpe' | 'covariance' | 'hamiltonian'>('sharpe');
  const [auditLogs, setAuditLogs] = useState([
    { id: '1', time: new Date().toLocaleTimeString(), text: 'Prueba de robustez LoRA verificada contra ataques adversariales.', status: 'SEC COMPLIANT' },
    { id: '2', time: new Date().toLocaleTimeString(), text: 'Hamiltoniano cuántico traducido a coeficientes de Sharpe (XAI).', status: 'VERIFIED' }
  ]);

  const runAuditSimulation = () => {
    const newLog = {
      id: Math.random().toString(),
      time: new Date().toLocaleTimeString(),
      text: `Bloque ZKP #${Math.floor(Math.random() * 90000 + 10000)} sellado con prueba Circom. Auditoría SEC inmutable.`,
      status: 'ZKP SEALED'
    };
    setAuditLogs(prev => [newLog, ...prev.slice(0, 3)]);
  };

  return (
    <div className="p-6 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-md space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg">
            <Scale className="w-5 h-5 text-black" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Luminax Wealth Optimizer
            </h3>
            <p className="text-xs text-emerald-400 font-mono">COMPLIANCE & QUANTUM ENGINE</p>
          </div>
        </div>

        <button
          onClick={() => setNeutralityActive(!neutralityActive)}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-xs transition-all border",
            neutralityActive
              ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400"
              : "bg-white/5 border-white/10 text-white/40"
          )}
        >
          <Sliders className="w-3.5 h-3.5" />
          {neutralityActive ? "NEUTRALIDAD AUTÓNOMA: ACTIVA" : "NEUTRALIDAD AUTÓNOMA: INACTIVA"}
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Cpu, label: 'Coprocesador Cuántico', status: 'AWS Braket' },
          { icon: Shield, label: 'Privacidad ZKP', status: 'Circom / SnarkJS' },
          { icon: FileCheck, label: 'Auditoría SEC', status: 'Ledger Inmutable' },
          { icon: Sparkles, label: 'Fine-Tuning LoRA', status: 'Adversarial OK' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-4 rounded-xl flex flex-col items-center gap-2 text-center border border-white/5">
            <item.icon className="text-emerald-400 w-5 h-5" />
            <span className="text-[11px] text-white/50">{item.label}</span>
            <span className="text-xs font-bold text-white font-mono">{item.status}</span>
          </div>
        ))}
      </div>

      {/* Explicabilidad Algorítmica (XAI) Port */}
      <div className="bg-black/30 p-4 rounded-xl border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            Puerto de Explicabilidad Algorítmica (XAI)
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
            {(['sharpe', 'covariance', 'hamiltonian'] as const).map(mode => (
              <button
                key={mode}
                onClick={() => setXaiMode(mode)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all",
                  xaiMode === mode ? "bg-emerald-500 text-black font-bold" : "text-white/60 hover:text-white"
                )}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 p-3 rounded-lg font-mono text-xs text-emerald-300/90 leading-relaxed border border-emerald-500/20">
          {xaiMode === 'sharpe' && "Traducción XAI: Ratio Sharpe optimizado a 3.42 mediante reducción de varianza en Hamiltonianos diagonales."}
          {xaiMode === 'covariance' && "Traducción XAI: Matriz de Covarianza desacoplada sin correlación entre activos de alta volatilidad."}
          {xaiMode === 'hamiltonian' && "Traducción XAI: H = ∑ J_ij σ_i σ_j + ∑ h_i σ_i mapeado directamente a vectores de portafolio sin sesgo."}
        </div>
      </div>

      {/* SEC Immutable Ledger Logs */}
      <div className="bg-black/20 p-4 rounded-xl border border-white/5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-xs font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            Ledger Inmutable de Decisiones Biométricas & SEC Compliance
          </div>
          <button
            onClick={runAuditSimulation}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-all"
          >
            <RefreshCw className="w-3 h-3" />
            REGISTRAR PRUEBA ZKP
          </button>
        </div>

        <div className="space-y-2">
          {auditLogs.map(log => (
            <div key={log.id} className="flex items-center justify-between bg-white/5 p-2.5 rounded-lg border border-white/5 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-white/40 font-mono text-[10px]">[{log.time}]</span>
                <span className="text-white/80">{log.text}</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold shrink-0">
                {log.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed border border-emerald-500/10">
        <strong>Arquitectura Hexagonal:</strong> Desacoplamiento estricto del core de optimización cuántica con adaptadores de explicabilidad que traducen Hamiltonianos a métricas financieras tradicionales.
      </div>
    </div>
  );
};
