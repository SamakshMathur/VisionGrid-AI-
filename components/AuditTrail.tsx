
import React from 'react';
import { AuditEntry } from '../types';
import { Shield, Clock, User, Database, Layout, AlertTriangle, ChevronRight } from 'lucide-react';
// Fix: Casting motion to any to resolve property existence errors (initial, animate) on motion components.
import { motion as m } from 'framer-motion';
const motion = m as any;

interface AuditTrailProps {
  logs: AuditEntry[];
  onClose: () => void;
}

const AuditTrail: React.FC<AuditTrailProps> = ({ logs, onClose }) => {
  const getIcon = (module: string) => {
    switch (module) {
      case 'DATA': return <Database className="w-4 h-4" />;
      case 'CHAT': return <Layout className="w-4 h-4" />;
      case 'SECURITY': return <Shield className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[500px] z-[160] bg-slate-950 border-l border-slate-800 shadow-[0_0_100px_rgba(0,0,0,0.8)] flex flex-col">
       <div className="p-8 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
          <div>
            <div className="flex items-center gap-3 text-cyan-400 mb-1">
               <Shield className="w-5 h-5" />
               <h2 className="text-xl font-display font-bold">Enterprise Audit Trail</h2>
            </div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">SOC2 Compliance Log • Real-time Monitoring</p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-500 hover:text-white transition-colors">
            <ChevronRight className="w-6 h-6" />
          </button>
       </div>

       <div className="flex-1 overflow-y-auto p-8 space-y-4 custom-scrollbar">
          {logs.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-600">
               <Shield className="w-12 h-12 mb-4 opacity-10" />
               <p className="text-sm font-bold uppercase tracking-widest">System Signal Nominal</p>
            </div>
          ) : (
            logs.map((log, i) => (
               <motion.div 
                 key={log.id} 
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ delay: i * 0.05 }}
                 className={`p-5 rounded-2xl border ${log.severity === 'critical' ? 'bg-rose-500/10 border-rose-500/30' : 'bg-slate-900 border-slate-800'}`}
               >
                  <div className="flex items-center justify-between mb-3">
                     <div className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-500 tracking-widest">
                        {getIcon(log.module)} {log.module}
                     </div>
                     <span className="text-[10px] font-mono text-slate-600">{log.timestamp.toLocaleTimeString()}</span>
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">{log.action.replace(/_/g, ' ')}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">{log.details}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-800/50">
                     <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[8px] font-bold">{log.userId[0]}</div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase">{log.userId}</span>
                     </div>
                     {log.version && (
                        <div className="px-2 py-0.5 bg-slate-800 rounded text-[9px] font-mono text-cyan-400">v{log.version}</div>
                     )}
                  </div>
               </motion.div>
            ))
          )}
       </div>

       <div className="p-8 border-t border-slate-800 bg-slate-900/30 flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
             <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Monitoring</span>
          </div>
          <button className="text-xs font-bold text-cyan-400 hover:underline">Export CSV Log</button>
       </div>
    </div>
  );
};

export default AuditTrail;
