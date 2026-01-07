
import React from 'react';
import { ShieldCheck, AlertCircle, HelpCircle, Activity } from 'lucide-react';
import { TrustStatus, ConfidenceLevel } from '../types';

interface TrustBadgeProps {
  status: TrustStatus;
  confidence: ConfidenceLevel;
  completeness?: number;
  version?: number;
  minimal?: boolean;
}

export const TrustBadge: React.FC<TrustBadgeProps> = ({ status, confidence, completeness, version, minimal }) => {
  const getColors = () => {
    switch (status) {
      case 'Verified': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Caution': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      default: return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
    }
  };

  const getIcon = () => {
    switch (status) {
      case 'Verified': return <ShieldCheck className="w-3 h-3" />;
      case 'Caution': return <AlertCircle className="w-3 h-3" />;
      default: return <HelpCircle className="w-3 h-3" />;
    }
  };

  if (minimal) {
    return (
      <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-[9px] font-black uppercase tracking-tighter ${getColors()}`}>
        {getIcon()} {status}
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-2 p-3 rounded-xl border ${getColors()}`}>
       <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
            {getIcon()} {status}
          </div>
          {version && <span className="text-[8px] font-mono opacity-50">v{version}</span>}
       </div>
       <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
             <div className="text-[9px] uppercase font-bold opacity-60">Confidence:</div>
             <div className="flex gap-0.5">
                {[1, 2, 3].map(i => (
                   <div key={i} className={`w-1.5 h-1.5 rounded-full ${
                     confidence === 'High' ? 'bg-current' : 
                     confidence === 'Medium' ? (i <= 2 ? 'bg-current' : 'bg-slate-800') :
                     (i <= 1 ? 'bg-current' : 'bg-slate-800')
                   }`} />
                ))}
             </div>
          </div>
          {completeness !== undefined && (
             <div className="flex items-center gap-1.5">
                <Activity className="w-3 h-3 opacity-40" />
                <span className="text-[9px] font-bold">{completeness}% Quality</span>
             </div>
          )}
       </div>
    </div>
  );
};
