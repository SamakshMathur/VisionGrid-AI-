
import React from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { 
  X, Activity, Database, Zap, FileText, 
  Sparkles, ShieldCheck, TrendingUp, BarChart4,
  Clock, AlertCircle, Award, Info
} from 'lucide-react';
import { useSecurity } from '../contexts/SecurityContext';

interface UsageStatsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const UsageStatsModal: React.FC<UsageStatsModalProps> = ({ isOpen, onClose }) => {
  const { user, config } = useSecurity();

  if (!user) return null;

  const { usage, plan } = user;
  
  // Define limits for visualization (soft limits in this demo)
  const limits = {
    FREE: { datasets: 1, aiActions: 5, reports: 2 },
    PRO: { datasets: 10, aiActions: 50, reports: 20 },
    ENTERPRISE: { datasets: 100, aiActions: 500, reports: 100 }
  }[plan];

  const statsList = [
    { 
      label: 'Ingested Signals', 
      val: usage.datasetsUploaded, 
      limit: limits.datasets,
      unit: 'Datasets', 
      icon: Database, 
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10'
    },
    { 
      label: 'Neural Inference Cycles', 
      val: usage.aiActionsCount, 
      limit: limits.aiActions,
      unit: 'AI Actions', 
      icon: Zap, 
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10'
    },
    { 
      label: 'Executive Syntheses', 
      val: usage.reportsGenerated, 
      limit: limits.reports,
      unit: 'Reports', 
      icon: FileText, 
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10'
    },
    { 
      label: 'Bonus Protocol Credits', 
      val: usage.bonusActionsUsed, 
      limit: 10, // Default bonus limit
      unit: 'Credits', 
      icon: Sparkles, 
      color: 'text-amber-400',
      bg: 'bg-amber-500/10'
    }
  ];

  const resetDate = new Date(usage.lastResetDate);
  const nextReset = new Date(resetDate);
  nextReset.setMonth(nextReset.getMonth() + 1);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
          />
          
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-8 border-b border-white/5 bg-slate-950/60 flex justify-between items-center shrink-0">
               <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                    <Activity className="w-7 h-7" />
                  </div>
                  <div>
                     <h2 className="text-2xl font-display font-bold text-white">Usage Monitoring</h2>
                     <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1 flex items-center gap-2">
                       Operational Resource consumption • {plan} Tier
                     </p>
                  </div>
               </div>
               <button onClick={onClose} className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all text-slate-400 hover:text-white">
                  <X className="w-6 h-6" />
               </button>
            </div>

            {/* Content */}
            <div className="p-10 space-y-8 overflow-y-auto custom-scrollbar flex-1">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {statsList.map((s, i) => {
                    const percent = Math.min(100, (s.val / s.limit) * 100);
                    return (
                      <div key={i} className="p-6 bg-slate-950/40 border border-white/5 rounded-3xl group hover:border-white/20 transition-all">
                         <div className="flex items-center justify-between mb-6">
                            <div className={`p-3 rounded-2xl ${s.bg} ${s.color}`}>
                               <s.icon className="w-5 h-5" />
                            </div>
                            <div className="text-right">
                               <div className="text-2xl font-display font-bold text-white">{s.val}</div>
                               <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{s.unit} Consumed</div>
                            </div>
                         </div>
                         
                         <div className="space-y-2">
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-tighter">
                               <span className="text-slate-600">{s.label}</span>
                               <span className={percent > 90 ? 'text-rose-400' : 'text-slate-400'}>{percent.toFixed(0)}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden shadow-inner">
                               <motion.div 
                                 initial={{ width: 0 }}
                                 animate={{ width: `${percent}%` }}
                                 className={`h-full ${s.color.replace('text-', 'bg-')} transition-all duration-1000 ${percent > 90 ? 'animate-pulse' : ''}`}
                               />
                            </div>
                         </div>
                         
                         <div className="mt-4 flex justify-between items-center text-[8px] font-bold text-slate-600 uppercase tracking-widest">
                            <span>Limit: {s.limit}</span>
                            <span>Remaining: {Math.max(0, s.limit - s.val)}</span>
                         </div>
                      </div>
                    );
                  })}
               </div>

               {/* Reset Schedule */}
               <div className="bg-slate-950/60 rounded-[2rem] border border-white/5 p-8 flex items-center justify-between">
                  <div className="flex items-center gap-6">
                     <div className="p-3 bg-slate-900 rounded-2xl text-slate-500 border border-white/5">
                        <Clock className="w-6 h-6" />
                     </div>
                     <div>
                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Quota Reset Protocol</div>
                        <div className="text-lg font-bold text-white">Monthly Cycle Resets</div>
                        <div className="text-xs text-slate-500 font-medium">Next synchronization on {nextReset.toLocaleDateString()}</div>
                     </div>
                  </div>
                  <div className="hidden md:flex flex-col items-end">
                     <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-2">
                       <ShieldCheck className="w-3 h-3" /> Account Active
                     </span>
                     <span className="text-[9px] font-mono text-slate-700 uppercase mt-1">ID: {user.id.toUpperCase()}</span>
                  </div>
               </div>

               {/* Pro Upsell */}
               {plan === 'FREE' && (
                 <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-[2rem] p-8 relative overflow-hidden group">
                    <Zap className="absolute top-0 right-0 p-6 opacity-[0.03] w-32 h-32 text-white group-hover:scale-110 transition-transform duration-1000" />
                    <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                       <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                         <Award className="w-8 h-8" />
                       </div>
                       <div className="flex-1 text-center md:text-left">
                          <h4 className="text-lg font-display font-bold text-white">Nearing Capacity Limits?</h4>
                          <p className="text-xs text-indigo-200/60 leading-relaxed font-medium">Starter accounts are limited to base inference depths. Professional tier offers unlimited dataset nodes and priority strategic narations.</p>
                       </div>
                       <button className="px-8 py-3 bg-white text-indigo-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-transform shadow-xl whitespace-nowrap">
                          Upgrade Tier
                       </button>
                    </div>
                 </div>
               )}
            </div>

            {/* Footer */}
            <div className="p-6 bg-slate-950 border-t border-white/5 flex justify-between items-center px-10 shrink-0">
               <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
                  <span className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">Metering Synchronized</span>
               </div>
               <div className="flex items-center gap-2 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                  <Info className="w-3 h-3" /> Technical lineage data is preserved for {config.dataRetentionDays} days
               </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default UsageStatsModal;
