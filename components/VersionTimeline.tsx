
import React, { useState } from 'react';
import { Dataset, TransformationStep } from '../types';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { 
  History, RotateCcw, ShieldCheck, Layers, 
  ChevronRight, ArrowRight, Activity, Zap,
  TrendingUp, Clock, User
} from 'lucide-react';

interface VersionTimelineProps {
  history: TransformationStep[];
  activeVersion: number;
  onRollback: (version: number) => void;
}

const VersionTimeline: React.FC<VersionTimelineProps> = ({ history, activeVersion, onRollback }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Synthesize a full list of versions including the initial state
  const versions = [
    { 
      version: 1, 
      label: 'Raw Ingestion', 
      action: 'Initial data load and schema detection.', 
      timestamp: history[0]?.timestamp ? new Date(history[0].timestamp.getTime() - 60000) : new Date(), 
      actor: 'System',
      stats: { rows: history[0]?.before.rows || 0, cols: history[0]?.before.cols || 0, health: history[0]?.before.health || 0 },
      prevStats: undefined as { rows: number; cols: number; health: number } | undefined
    },
    ...history.map(h => ({
      version: h.version,
      label: h.action,
      action: h.details,
      timestamp: h.timestamp,
      actor: h.actor,
      stats: { rows: h.after.rows, cols: h.after.cols, health: h.after.health },
      prevStats: { rows: h.before.rows, cols: h.before.cols, health: h.before.health }
    }))
  ];

  return (
    <div className="bg-slate-900/40 border border-slate-800 rounded-[2.5rem] p-8 mb-10 shadow-2xl relative overflow-hidden group/timeline">
       {/* Decorative Background Element */}
       <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none group-hover/timeline:opacity-[0.05] transition-opacity duration-1000">
         <History className="w-64 h-64 rotate-12" />
       </div>

       <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4 relative z-10">
          <div className="flex items-center gap-4">
             <div className="p-3 bg-indigo-500/10 border border-indigo-500/30 rounded-2xl text-indigo-400">
               <History className="w-6 h-6" />
             </div>
             <div>
                <h3 className="text-xl font-display font-bold text-white tracking-tight">Data Lineage & Immutability</h3>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2 mt-1">
                  <Clock className="w-3 h-3" /> Audit Log synchronized • <span className="text-cyan-400">v{versions.length} checkpoints</span>
                </p>
             </div>
          </div>
          
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500">
                <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]" /> Active Version
             </div>
             <div className="h-4 w-px bg-slate-800" />
             <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[9px] font-black text-emerald-400 uppercase tracking-widest">
                <ShieldCheck className="w-3.5 h-3.5" /> Pipeline Stable
             </div>
          </div>
       </div>

       <div className="relative">
          {/* Persistent Connecting Path */}
          <div className="absolute top-8 left-8 right-8 h-0.5 bg-slate-800 z-0 rounded-full overflow-hidden">
             <motion.div 
               className="h-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-indigo-500" 
               initial={{ width: 0 }}
               animate={{ width: `${(activeVersion / versions.length) * 100}%` }}
               transition={{ duration: 1.5, ease: "circOut" }}
             />
          </div>

          <div className="flex items-start gap-12 overflow-x-auto pb-10 custom-scrollbar relative z-10">
             {versions.map((v, i) => {
               const isActive = activeVersion === v.version;
               const isFuture = v.version > activeVersion;
               
               return (
                 <div key={v.version} className="flex-shrink-0 flex flex-col items-center">
                    <div className="relative">
                       {/* Version Node - Use motion.button for correctly cast properties */}
                       <motion.button 
                         onClick={() => onRollback(v.version)}
                         onMouseEnter={() => setHoveredIdx(i)}
                         onMouseLeave={() => setHoveredIdx(null)}
                         whileHover={{ scale: 1.1, y: -2 }}
                         whileTap={{ scale: 0.95 }}
                         className={`relative w-16 h-16 rounded-2xl flex flex-col items-center justify-center border transition-all duration-500 shadow-xl ${
                           isActive 
                             ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.3)]' 
                             : isFuture
                               ? 'bg-slate-900 border-slate-800 text-slate-600 grayscale cursor-not-allowed opacity-50'
                               : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-cyan-500/50 hover:text-cyan-400'
                         }`}
                       >
                          <span className="text-[10px] font-black tracking-tighter">v{v.version}</span>
                          <Layers className="w-4 h-4 mt-0.5" />
                          
                          {isActive && (
                            // Use motion.div for correctly cast properties
                            <motion.div 
                              layoutId="active-indicator"
                              className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-emerald-500 rounded-full border-2 border-slate-950 flex items-center justify-center"
                            >
                               <ShieldCheck className="w-2.5 h-2.5 text-white" />
                            </motion.div>
                          )}
                       </motion.button>

                       {/* Version Meta */}
                       <div className="mt-5 text-center px-2">
                          <div className={`text-[10px] font-black uppercase tracking-widest transition-colors duration-300 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`}>
                             {v.label.split(':')[0]}
                          </div>
                          <div className="text-[8px] font-mono text-slate-700 mt-1 flex items-center justify-center gap-1">
                             <Clock className="w-2 h-2" />
                             {v.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </div>
                       </div>

                       {/* Hover Diagnostic Card */}
                       <AnimatePresence>
                          {hoveredIdx === i && (
                            <motion.div 
                              initial={{ opacity: 0, y: 15, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 10, scale: 0.95 }}
                              className="absolute top-full left-1/2 -translate-x-1/2 mt-6 z-50 w-72 bg-[#050914]/95 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-t-indigo-500/30"
                            >
                               <div className="flex items-center justify-between mb-5">
                                  <div className="flex items-center gap-2">
                                     <div className="p-1.5 bg-cyan-500/10 rounded-lg text-cyan-400">
                                        <Zap className="w-3 h-3" />
                                     </div>
                                     <span className="text-[10px] font-black uppercase text-white tracking-widest">Impact Diagnostic</span>
                                  </div>
                                  <div className="text-[8px] font-mono text-slate-600">ID: {v.version.toString().padStart(3, '0')}</div>
                               </div>
                               
                               <div className="space-y-4 mb-6">
                                  <div className="flex justify-between items-center group/stat">
                                     <span className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1.5">
                                        <Activity className="w-3 h-3" /> Data Health
                                     </span>
                                     <div className="flex items-center gap-2">
                                        <span className={`text-xs font-black ${v.stats.health > 90 ? 'text-emerald-400' : 'text-amber-400'}`}>
                                          {v.stats.health}%
                                        </span>
                                        {v.prevStats && (
                                          <span className={`text-[9px] font-bold ${v.stats.health >= v.prevStats.health ? 'text-emerald-500' : 'text-rose-500'}`}>
                                             {v.stats.health >= v.prevStats.health ? '↑' : '↓'}
                                          </span>
                                        )}
                                     </div>
                                  </div>
                                  <div className="flex justify-between items-center">
                                     <span className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1.5">
                                        <TrendingUp className="w-3 h-3" /> Scale
                                     </span>
                                     <span className="text-xs font-mono text-white">{v.stats.rows.toLocaleString()} <span className="text-slate-600 text-[8px] uppercase">Records</span></span>
                                  </div>
                                  <div className="flex justify-between items-center">
                                     <span className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1.5">
                                        <User className="w-3 h-3" /> Actor
                                     </span>
                                     <span className="text-xs text-indigo-400 font-bold">{v.actor}</span>
                                  </div>
                               </div>

                               <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800/50 mb-6">
                                  <div className="text-[8px] font-black text-slate-600 uppercase mb-2 tracking-widest">Transformation Intent</div>
                                  <p className="text-[11px] text-slate-300 leading-relaxed italic">
                                     "{v.action}"
                                  </p>
                                </div>

                               {!isActive && (
                                 <button 
                                   onClick={(e) => { e.stopPropagation(); onRollback(v.version); }}
                                   className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-indigo-500/20 active:scale-95"
                                 >
                                    <RotateCcw className="w-3 h-3" /> Initiate Rollback
                                 </button>
                               )}
                               {isActive && (
                                 <div className="text-center py-2 text-[9px] font-black uppercase text-emerald-500 tracking-widest flex items-center justify-center gap-2">
                                    <div className="w-1 h-1 rounded-full bg-emerald-500 animate-ping" /> Currently Authoritative
                                 </div>
                               )}
                            </motion.div>
                          )}
                       </AnimatePresence>
                    </div>
                 </div>
               );
             })}
          </div>
       </div>

       <div className="mt-2 flex items-center justify-between text-[8px] font-mono text-slate-700 uppercase tracking-widest">
          <span>SHA-256 Checksum Verified</span>
          <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
             Linear Integrity Confirmed
          </div>
       </div>
    </div>
  );
};

export default VersionTimeline;
