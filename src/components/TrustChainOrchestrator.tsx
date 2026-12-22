import React from 'react';
import { ShieldCheck, Key, Network, Lock, GitBranch } from 'lucide-react';

export const TrustChainOrchestrator = () => {
  return (
    <div className="p-6 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-md space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-indigo-400" />
          Luminax Trust-Chain Orchestrator
        </h3>
        <span className="text-xs font-mono text-indigo-400 bg-indigo-400/10 px-2 py-1 rounded">SECURE</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Key, label: 'Identidad Soberana' },
          { icon: Network, label: 'Nodos Descentralizados' },
          { icon: Lock, label: 'Cifrado Homomórfico' },
          { icon: GitBranch, label: 'Auditoría inmutable' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-4 rounded-xl flex flex-col items-center gap-2 text-center">
            <item.icon className="text-indigo-400 w-6 h-6" />
            <span className="text-xs text-white/70">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="bg-white/5 p-4 rounded-xl text-xs text-white/50 leading-relaxed">
        <strong>Arquitectura:</strong> Modelo de confianza cero donde cada CA-Root actúa como nodo de validación aislado, garantizando verificación de origen sin persistir intenciones de usuario.
      </div>
    </div>
  );
};
