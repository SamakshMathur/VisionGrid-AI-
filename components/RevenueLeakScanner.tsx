
import React, { useMemo } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { 
  ShieldAlert, TrendingDown, AlertCircle, Sparkles, 
  ChevronRight, ArrowRight, DollarSign, Activity, 
  Droplets, ShieldCheck, Zap, Info, Filter,
  ShieldCheck as TrustIcon
} from 'lucide-react';
import { AIInsight, Dataset, CopilotAction } from '../types';

interface RevenueLeakScannerProps {
  dataset: Dataset;
  insights: AIInsight[];
  onAction?: (action: CopilotAction) => void;
  onRegenerate?: () => void;
}

const RevenueLeakScanner: React.FC<RevenueLeakScannerProps> = ({ dataset, insights, onAction, onRegenerate }) => {
  const leaks = useMemo(() => insights.filter(i => i.type === 'leak'), [insights]);
  
  const totalLeakage = useMemo(() => {
    return leaks.reduce((acc, curr) => {
      const match = curr.financialImpact?.match(/[\d.]+/);
      if (match) {
        const val = parseFloat(match[0]);
        // Simple multiplier if it contains 'k' or 'm'
        const multiplier = curr.financialImpact?.toLowerCase().includes('m') ? 1000000 : 
                          curr.financialImpact?.toLowerCase().includes('k') ? 1000 : 1;
        return acc + (val * multiplier);
      }
      return acc;
    }, 0);
  }, [leaks]);

  const intensity = useMemo(() => {
    if (totalLeakage > 500000) return { label: 'CRITICAL', color: 'text-rose-500', bg: 'bg-rose-500/10' };
    if (totalLeakage > 100000) return { label: 'HIGH', color: 'text-amber-500', bg: 'bg-amber-500/10' };
    if (leaks.length > 0) return { label: 'MODERATE', color: 'text-cyan-500', bg: 'bg-cyan-500/10' };
    return { label: 'NOMINAL', color: 'text-emerald-500', bg: 'bg-emerald-500/10' };
  }, [totalLeakage, leaks]);

  return (
    <div className="space-y-10">
      {/* 1. Header Summary */}
      <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-10 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <Droplets className="w-64 h-64 rotate-12" />
        </div>
        <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-12">
          <div className="space-y-6">
            <div className={`inline-flex items-center gap-2 px-3 py-1 ${intensity.bg} border border-white/5 ${intensity.color} rounded-full text-[10px] font-black uppercase tracking-widest`}>
              <ShieldAlert className="w-3.5 h-3.5" /> Leakage Intensity: {intensity.label}
            </div>
            <h2 className="text-4xl font-display font-bold text-white tracking-tight">Revenue <br/><span className="text-rose-500 italic">Loss Surface.</span></h2>
            <p className="text-slate-500 text-sm max-w-sm leading-relaxed">
              VisionGrid AI has scanned your transaction topology for margin erosion and operational leakage. Detected vectors represent uncaptured capital.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1 max-w-2xl">
            <div className="bg-slate-950/50 border border-white/5 p-6 rounded-[2rem] shadow-inner flex flex-col justify-between group hover:border-rose-500/30 transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Est. Annualized Leak</span>
                <TrendingDown className="w-4 h-4 text-rose-500" />
              </div>
              <div className="text-3xl font-display font-bold text-white">
                ${(totalLeakage / 1000).toFixed(1)}k
              </div>
              <div className="mt-2 text-[10px] text-slate-500 font-medium">Projected burn across all nodes</div>
              <div className="flex items-center gap-1.5 mt-4 text-[10px] font-bold text-rose-500/80 uppercase tracking-tighter">
                <ShieldAlert className="w-3 h-3" /> Urgent Mitigation Required
              </div>
            </div>

            <div className="bg-slate-950/50 border border-white/5 p-6 rounded-[2rem] shadow-inner flex flex-col justify-between group hover:border-indigo-500/30 transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Recovery Potential</span>
                <Zap className="w-4 h-4 text-indigo-400" />
              </div>
              <div className="text-3xl font-display font-bold text-emerald-400">92%</div>
              <div className="mt-2 text-[10px] text-slate-500 font-medium">Recoverable via neural optimization</div>
              <div className="w-full h-1 bg-slate-800 rounded-full mt-4 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '92%' }}
                  className="h-full bg-emerald-500 shadow-[0_0_10px_#10b981]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Vector Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode='popLayout'>
          {leaks.map((leak, idx) => (
            <motion.div 
              key={idx}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-slate-900 border border-slate-800 rounded-[2rem] p-8 shadow-xl flex flex-col justify-between group hover:border-rose-500/40 transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:scale-110 transition-transform">
                <ShieldAlert className="w-24 h-24 text-rose-500" />
              </div>
              
              <div>
                <div className="flex justify-between items-start mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500">
                      <AlertCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg group-hover:text-rose-400 transition-colors">{leak.title}</h4>
                      <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Vector Detected</div>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed mb-8 line-clamp-3">
                  {leak.description}
                </p>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="space-y-1">
                    <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest block">Financial Impact</span>
                    <div className="text-xl font-display font-bold text-rose-400">{leak.financialImpact || 'TBD'}</div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest block">Neural Confidence</span>
                    <div className="text-xl font-display font-bold text-white">{leak.score}%</div>
                  </div>
                </div>

                {/* TRUST ANALYSIS SUBSECTION */}
                {leak.trust && (
                   <div className="mb-8 p-4 bg-slate-950/60 border border-slate-800 rounded-2xl space-y-3">
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-1.5">
                            <TrustIcon className={`w-3 h-3 ${leak.trust.confidence === 'High' ? 'text-emerald-400' : leak.trust.confidence === 'Medium' ? 'text-amber-400' : 'text-rose-400'}`} />
                            <span className="text-[8px] font-black uppercase text-slate-500 tracking-widest">Confidence Drivers</span>
                         </div>
                         <span className={`text-[8px] font-bold uppercase ${
                            leak.trust.confidence === 'High' ? 'text-emerald-400' :
                            leak.trust.confidence === 'Medium' ? 'text-amber-400' :
                            'text-rose-400'
                         }`}>
                            {leak.trust.confidence}
                         </span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                         {leak.trust.factors?.map((factor, fIdx) => (
                            <span key={fIdx} className="px-2 py-0.5 bg-slate-900 border border-white/5 rounded text-[7px] text-slate-500 font-black uppercase tracking-tighter">
                               {factor}
                            </span>
                         ))}
                      </div>
                   </div>
                )}
              </div>

              <div className="pt-6 border-t border-slate-800/50 mt-auto">
                <div className="text-[9px] font-black uppercase text-slate-600 tracking-widest mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-indigo-400" /> Mitigation Strategy
                </div>
                <p className="text-[10px] text-slate-300 font-medium leading-relaxed mb-6 italic">
                  "{leak.recommendedAction}"
                </p>
                <button 
                  onClick={() => onAction?.({ type: 'MAGIC_ACTION', payload: { action: 'CLEAN', details: `Execute mitigation for ${leak.title}` } })}
                  className="w-full py-3 bg-white text-slate-950 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
                >
                  Apply Fix <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {leaks.length === 0 && (
          <div className="col-span-full py-24 bg-slate-900/40 border border-dashed border-slate-800 rounded-[3rem] flex flex-col items-center justify-center text-center opacity-40">
             <ShieldCheck className="w-16 h-16 text-emerald-500 mb-6" />
             <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">No Active Leaks Detected</h4>
             <p className="text-xs text-slate-600 max-w-xs">The current data topology represents nominal signal integrity with no significant financial erosion vectors.</p>
             <button 
              onClick={onRegenerate}
              className="mt-8 px-8 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/5 transition-all"
             >
               Force Deep Scan
             </button>
          </div>
        )}
      </div>

      {/* 3. Global Action */}
      {leaks.length > 0 && (
        <div className="bg-rose-500/10 border border-rose-500/20 rounded-[2.5rem] p-10 relative overflow-hidden group backdrop-blur-md">
           <Zap className="absolute top-0 right-0 p-6 opacity-[0.03] w-32 h-32 text-white group-hover:scale-110 transition-transform duration-1000" />
           <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
              <div className="w-20 h-20 bg-rose-500/20 border border-rose-500/30 rounded-3xl flex items-center justify-center text-rose-500 shadow-xl group-hover:scale-110 transition-transform">
                <Activity className="w-10 h-10" />
              </div>
              <div className="flex-1 space-y-3 text-center md:text-left">
                <h4 className="text-2xl font-display font-bold text-white">Consolidated Mitigation Pipeline</h4>
                <p className="text-slate-400 leading-relaxed font-medium">VisionGrid AI can orchestrate a multi-node fix across all {leaks.length} detected vectors simultaneously. This will re-index your active buffer to normalize outliers and handle missing transactional metadata.</p>
              </div>
              <button 
                onClick={() => onAction?.({ type: 'MAGIC_ACTION', payload: { action: 'REPORT', details: 'Generate leakage audit report' } })}
                className="px-10 py-5 bg-rose-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-rose-500 transition-all shadow-2xl active:scale-95 whitespace-nowrap"
              >
                Synthesize Audit Report
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default RevenueLeakScanner;
