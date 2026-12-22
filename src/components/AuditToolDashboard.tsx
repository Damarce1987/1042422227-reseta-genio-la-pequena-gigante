import React, { useState } from 'react';
import { ShieldAlert, Github, Radio, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { cn } from '../lib/utils';

export const AuditToolDashboard = () => {
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResults, setAuditResults] = useState<any>(null);

  const runAudit = async () => {
    setIsAuditing(true);
    // Placeholder logic for audit
    await new Promise(resolve => setTimeout(resolve, 2000));
    setAuditResults({
      githubCommits: [
        { id: '1', author: 'jhoanacabana16@gmail.com', date: '2026-07-12', message: 'Update security protocols' },
        { id: '2', author: 'unknown@hacker.net', date: '2026-07-11', message: 'Modify config' }
      ],
      workspaceActivity: [
        { id: 'A', user: 'jhoanacabana16@gmail.com', action: 'Drive access', date: '2026-07-12' },
        { id: 'B', user: 'jhoanacabana16@gmail.com', action: 'Email sent', date: '2026-07-11' }
      ],
      discrepancies: [
        { id: '2', issue: 'Commit from unrecognized email found in GitHub' }
      ]
    });
    setIsAuditing(false);
  };

  return (
    <div className="p-6 rounded-3xl glass-card border border-white/10 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <ShieldAlert className="w-6 h-6 text-rose-500" />
          Auditoría de Identidad Digital
        </h3>
        <button
          onClick={runAudit}
          disabled={isAuditing}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 font-bold text-sm transition-all border border-rose-500/30"
        >
          {isAuditing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Radio className="w-4 h-4" />}
          {isAuditing ? 'Auditando...' : 'Iniciar Auditoría'}
        </button>
      </div>

      {auditResults && (
        <div className="space-y-4">
          {auditResults.discrepancies.length > 0 ? (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-200">
              <h4 className="font-bold flex items-center gap-2"><AlertCircle className="w-4 h-4" /> Discrepancias Detectadas</h4>
              {auditResults.discrepancies.map((d: any) => <p key={d.id} className="text-xs mt-1">{d.issue}</p>)}
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-200">
              <h4 className="font-bold flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Sin discrepancias</h4>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
