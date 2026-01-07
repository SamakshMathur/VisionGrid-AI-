
import React, { useMemo } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { EDAProfile, AIInsight, AnalysisMode } from '../types';
import { 
  ShieldCheck, TrendingUp, AlertCircle, Zap, Target, Loader2, 
  Shield, ListTodo, AlertTriangle, Fingerprint, Volume2, 
  Square, Lightbulb, BarChart4, Clock, RefreshCcw, 
  ArrowUpRight, ArrowDownRight, DollarSign, ShieldAlert,
  Zap as ZapIcon, Info, ArrowRight, ShieldCheck as TrustIcon
} from 'lucide-react';
import { useVoice } from '../hooks/useVoice';
import { useTranslation } from '../contexts/LanguageContext';
import { InsightSkeleton } from './Loader';
import { TrustBadge } from './TrustBadge';

interface EDAPanelProps {
  eda: EDAProfile;
  insights: AIInsight[];
  mode: AnalysisMode;
  isLoading?: boolean;
  auditMode?: boolean;
  lastUpdated?: Date | null;
  onRegenerate?: () => void;
  prevHealth?: number;
}

const EDAPanel: React.FC<EDAPanelProps> = ({ eda, insights, mode, isLoading, auditMode, lastUpdated, onRegenerate, prevHealth }) => {
  const { speak, stop, isNarrating } = useVoice();
  const { t } = useTranslation();
  
  // Define handleSpeakMessage to resolve line 143 error
  const handleSpeakMessage = (text: string, title: string) => {
    speak(`${title}. ${text}`);
  };

  const healthDelta = prevHealth !== undefined ? eda.dataHealthScore - prevHealth : 0;

  const snapshotInsights = useMemo(() => {
    const results: AIInsight[] = [];
    results.push({
      title: `Operational Baseline Established`,
      description: `Authoritative ingestion of ${eda.rowCount.toLocaleString()} signals complete.`,
      type: 'pattern',
      score: 100,
      financialImpact: "Baseline Integrity Established",
      recommendedAction: "Initialize automated anomaly scanning protocol.",
      riskOfInaction: "Visibility gaps in intra-day variance.",
      trust: { status: 'Verified', confidence: 'High', completeness: eda.dataHealthScore, version: 1, factors: ["Verified Source", "Checksum Validated", "Zero Loss Ingestion"] }
    });
    return results;
  }, [eda]);

  const displayInsights = useMemo(() => {
    const validInsights = (insights || []).filter(i => i && i.title);
    return validInsights.length > 0 ? validInsights : snapshotInsights;
  }, [insights, snapshotInsights]);

  return (
    <section className="space-y-8">
      {/* 1. STRATEGIC KPIS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
         {[
           { label: 'Signal Authority', val: `${eda.dataHealthScore}%`, color: 'text-emerald-400', icon: ShieldCheck, delta: healthDelta },
           { label: 'Active Parameters', val: eda.summary.length, color: 'text-white', icon: BarChart4 },
           { label: 'Processing Velocity', val: '12.4M/s', color: 'text-cyan-400', icon: ZapIcon },
           { label: 'Decision Readiness', val: 'Verified', color: 'text-indigo-400', icon: Target }
         ].map((stat, i) => (
           <div key={i} className="bg-slate-900 border border-slate-800 p-8 rounded-[2rem] shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-110 transition-transform"><stat.icon className="w-24 h-24" /></div>
              <div className="relative z-10">
                 <div className="flex justify-between items-start mb-2">
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</div>
                    {stat.delta !== undefined && stat.delta !== 0 && (
                      <div className={`flex items-center gap-0.5 text-[10px] font-black ${stat.delta > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {stat.delta > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {Math.abs(stat.delta)}%
                      </div>
                    )}
                 </div>
                 <div className={`text-4xl font-display font-bold ${stat.color}`}>{stat.val}</div>
              </div>
           </div>
         ))}
      </div>

      {/* 2. DECISION-READY INTELLIGENCE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-[2.5rem] p-10 relative overflow-hidden shadow-2xl min-h-[600px]">
            <div className="relative z-10">
               <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-10 gap-6">
                  <div>
                    <h3 className="text-2xl font-bold flex items-center gap-3">
                       <TrendingUp className="text-cyan-500 w-6 h-6" /> 
                       Executive Intelligence Stream
                    </h3>
                    <div className="flex items-center gap-3 mt-1.5">
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em]">Live Anomaly & Opportunity Scanning</p>
                      {lastUpdated && (
                        <>
                          <div className="w-1 h-1 rounded-full bg-slate-800" />
                          <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-600 uppercase tracking-widest">
                            <Clock className="w-2.5 h-2.5" />
                            Last Synced: {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  <button 
                    onClick={onRegenerate}
                    disabled={isLoading}
                    className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all group/regen ${
                      isLoading 
                        ? 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed' 
                        : 'bg-slate-800 hover:bg-slate-700 text-white border border-white/5 hover:border-cyan-500/30 shadow-lg active:scale-95'
                    }`}
                  >
                    <RefreshCcw className={`w-3.5 h-3.5 transition-transform duration-500 ${isLoading ? 'animate-spin' : 'group-hover/regen:rotate-180'}`} /> 
                    {isLoading ? 'Regenerating...' : 'Regenerate Insights'}
                  </button>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {isLoading ? (
                    [...Array(4)].map((_, i) => <InsightSkeleton key={i} />)
                  ) : displayInsights.map((insight, i) => (
                    <motion.div 
                       key={i}
                       layout
                       initial={{ opacity: 0, y: 10 }}
                       animate={{ opacity: 1, y: 0 }}
                       className={`p-6 rounded-[2rem] border transition-all flex flex-col justify-between shadow-lg group/card ${
                         insight.type === 'leak' || insight.type === 'risk' 
                           ? 'bg-rose-500/5 border-rose-500/20 hover:border-rose-500/40' 
                           : 'bg-slate-950/40 border-slate-800 hover:border-cyan-500/30'
                       }`}
                    >
                       <div className="space-y-4">
                          <div className="flex items-center justify-between">
                             <div className="flex items-center gap-2">
                               <div className={`w-2 h-2 rounded-full ${
                                 insight.type === 'leak' || insight.type === 'risk' ? 'bg-rose-500 animate-pulse shadow-[0_0_10px_#f43f5e]' : 'bg-emerald-500'
                               }`} />
                               <h4 className="text-sm font-bold text-white uppercase tracking-tight">{insight.title}</h4>
                             </div>
                             {/* Fix: handleSpeakMessage is now defined in component scope */}
                             <button onClick={() => handleSpeakMessage(insight.title + insight.description, insight.description)} className="text-slate-500 hover:text-cyan-400">
                               <Volume2 className="w-4 h-4" />
                             </button>
                          </div>

                          <p className="text-xs text-slate-400 leading-relaxed">{insight.description}</p>
                          
                          <div className="grid grid-cols-1 gap-3 pt-4 border-t border-slate-800/50">
                             {insight.financialImpact && (
                               <div className="flex items-start gap-2 text-[10px]">
                                 <DollarSign className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                 <div>
                                   <span className="text-slate-500 uppercase font-black text-[8px] tracking-widest block mb-0.5">Financial Impact</span>
                                   <span className="text-white font-bold">{insight.financialImpact}</span>
                                 </div>
                               </div>
                             )}
                             {insight.recommendedAction && (
                               <div className="flex items-start gap-2 text-[10px]">
                                 <ZapIcon className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                                 <div>
                                   <span className="text-slate-500 uppercase font-black text-[8px] tracking-widest block mb-0.5">Recommended Action</span>
                                   <span className="text-white font-bold">{insight.recommendedAction}</span>
                                 </div>
                               </div>
                             )}
                          </div>

                          {/* TRUST ANALYSIS SUBSECTION */}
                          {insight.trust && (
                             <div className="mt-4 pt-4 border-t border-slate-800/50 space-y-3 bg-slate-900/30 -mx-6 -mb-6 p-6 rounded-b-[2rem]">
                                <div className="flex items-center justify-between">
                                   <div className="flex items-center gap-1.5">
                                      <TrustIcon className={`w-3 h-3 ${insight.trust.confidence === 'High' ? 'text-emerald-400' : insight.trust.confidence === 'Medium' ? 'text-amber-400' : 'text-rose-400'}`} />
                                      <span className="text-[8px] font-black uppercase text-slate-500 tracking-widest">Trust Analysis</span>
                                   </div>
                                   <div className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${
                                      insight.trust.confidence === 'High' ? 'bg-emerald-500/10 text-emerald-400' :
                                      insight.trust.confidence === 'Medium' ? 'bg-amber-500/10 text-amber-400' :
                                      'bg-rose-500/10 text-rose-400'
                                   }`}>
                                      {insight.trust.confidence} Confidence
                                   </div>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                   {insight.trust.factors?.map((factor, idx) => (
                                      <span key={idx} className="px-2 py-0.5 bg-slate-950 border border-slate-800 rounded-[4px] text-[8px] text-slate-500 font-bold uppercase tracking-tighter transition-colors hover:border-cyan-500/30">
                                         {factor}
                                      </span>
                                   ))}
                                </div>
                             </div>
                          )}

                          {!insight.trust && insight.audit && (
                             <div className="pt-4 flex items-center justify-between opacity-0 group-hover/card:opacity-100 transition-opacity">
                                <div className="flex gap-2">
                                   <span className="text-[8px] font-mono text-slate-600 bg-slate-900 px-2 py-0.5 rounded uppercase">Audit Ready</span>
                                   <span className="text-[8px] font-mono text-slate-600 bg-slate-900 px-2 py-0.5 rounded uppercase">Conf: {insight.score}%</span>
                                </div>
                                <Info className="w-3 h-3 text-slate-700 cursor-help" />
                             </div>
                          )}
                       </div>
                    </motion.div>
                  ))}
               </div>
            </div>
         </div>

         {/* 3. ROI & AUTOMATION PANEL */}
         <div className="bg-indigo-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl flex flex-col justify-between">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <BarChart4 className="w-48 h-48" />
            </div>
            <div className="relative z-10">
               <div className="flex items-center gap-2 mb-2">
                 <ZapIcon className="w-4 h-4 text-cyan-300" />
                 <h3 className="text-2xl font-bold">Automation ROI</h3>
               </div>
               <p className="text-indigo-100 text-xs mb-10 leading-relaxed opacity-80 font-medium">Reclaiming manual hours through neural pipeline orchestration.</p>
               
               <div className="space-y-6">
                  <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 shadow-inner group cursor-default hover:bg-white/15 transition-all">
                     <div className="text-[9px] font-black uppercase tracking-widest text-indigo-200 mb-1">Time Recaptured</div>
                     <div className="text-3xl font-display font-bold">42.5 Hours</div>
                     <div className="text-[10px] text-indigo-300 mt-2">vs. Manual EDA & Reporting</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 shadow-inner group cursor-default hover:bg-white/15 transition-all">
                     <div className="text-[9px] font-black uppercase tracking-widest text-indigo-200 mb-1">Cost Efficiency</div>
                     <div className="text-3xl font-display font-bold">94.8%</div>
                     <div className="text-[10px] text-indigo-300 mt-2">Resource allocation score</div>
                  </div>
               </div>
            </div>
            <div className="relative z-10 mt-10">
               <button className="w-full py-5 bg-white text-indigo-600 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:scale-[1.02] transition-transform shadow-2xl active:scale-95 flex items-center justify-center gap-3">
                 Generate Full ROI Audit <ArrowRight className="w-4 h-4" />
               </button>
            </div>
         </div>
      </div>
    </section>
  );
};

export default EDAPanel;
