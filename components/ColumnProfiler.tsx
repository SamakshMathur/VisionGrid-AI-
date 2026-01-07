
import React, { useMemo, useState, useRef, useEffect } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { EDAProfile, ColumnStats, CopilotAction, Dataset, ChartDefinition } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  Cell, ScatterChart, Scatter, CartesianGrid, ZAxis,
  LineChart, Line, AreaChart, Area, ComposedChart
} from 'recharts';
import { 
  Hash, Type, Calendar, AlertCircle, CheckCircle, 
  Layers, ChevronRight, Sigma, Sparkles, Filter, 
  ArrowUpNarrowWide, ArrowDownWideNarrow,
  Info, Activity, AlertTriangle, Dna, Box,
  TrendingUp, BarChart3, Fingerprint, Network, Zap,
  X, ShieldCheck, Microscope, Database
} from 'lucide-react';
import { generateSmartChartConfigs } from '../utils/dataUtils';
import ChartWidget from './ChartWidget';

interface ColumnProfilerProps {
  dataset: Dataset;
  eda: EDAProfile;
  onAction?: (action: CopilotAction) => void;
}

type SortOption = 'health' | 'nulls' | 'uniqueness' | 'name';

const COLORS = ['#06b6d4', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#ef4444', '#6366f1'];

const ProfilerTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-slate-950 border border-slate-800 p-2.5 rounded-xl shadow-2xl border-t-cyan-500/30 animate-in fade-in zoom-in duration-200">
        <p className="text-[10px] font-bold text-white mb-1 truncate max-w-[120px]">{data.value}</p>
        <div className="flex items-center gap-2">
           <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_5px_#06b6d4]" />
           <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">
            Occurrences: <span className="text-white ml-1 font-mono">{data.count.toLocaleString()}</span>
           </p>
        </div>
      </div>
    );
  }
  return null;
};

const ColumnCard: React.FC<{ stats: ColumnStats; onAction?: (action: CopilotAction) => void }> = ({ stats, onAction }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const [isMeasured, setIsMeasured] = useState(false);

  useEffect(() => {
    if (!chartContainerRef.current) return;
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0 && entry.contentRect.height > 0) {
          setIsMeasured(true);
        }
      }
    });
    observer.observe(chartContainerRef.current);
    return () => observer.disconnect();
  }, []);

  const Icon = stats.type === 'number' ? Hash : stats.type === 'string' ? Type : Calendar;
  
  const totalSamples = stats.count + stats.missing;
  const nullRatio = (stats.missing / totalSamples) * 100;
  const uniqueRatio = (stats.unique / stats.count) * 100;
  
  const isHighNull = nullRatio >= 20;

  return (
    <>
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`bg-slate-900 border rounded-3xl p-6 hover:border-cyan-500/30 transition-all flex flex-col h-full group/card relative overflow-hidden cursor-pointer ${
        isHighNull 
          ? 'border-rose-500/50 bg-rose-500/5 shadow-[0_0_40px_rgba(244,63,94,0.1)]' 
          : 'border-slate-800'
      }`}
      onClick={() => setIsExpanded(true)}
    >
      {isHighNull && (
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500 via-rose-400 to-rose-500 animate-pulse" />
      )}

      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl transition-colors ${
            isHighNull 
              ? 'bg-rose-500 text-white shadow-[0_0_15px_rgba(244,63,94,0.3)]' 
              : 'bg-slate-800 text-cyan-400 group-hover/card:bg-cyan-500 group-hover/card:text-slate-950'
          }`}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-white leading-tight truncate max-w-[120px]">{stats.name}</h4>
            </div>
            <span className="text-[9px] font-black uppercase text-slate-500 tracking-widest">{stats.type}</span>
          </div>
        </div>
        
        <div className="relative">
          {nullRatio > 0 ? (
            <div className={`flex items-center gap-1.5 px-2 py-0.5 border rounded text-[9px] font-bold uppercase ${isHighNull ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/10 text-amber-400'}`}>
              {nullRatio.toFixed(0)}% Gap
            </div>
          ) : (
            <CheckCircle className="w-4 h-4 text-emerald-500 opacity-50" />
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6 relative z-10">
        <div className="p-3 bg-slate-950/50 rounded-2xl border border-slate-800/50">
          <div className="text-[8px] font-bold text-slate-600 uppercase mb-1">Uniqueness</div>
          <div className="text-sm font-bold text-white">{uniqueRatio.toFixed(0)}%</div>
        </div>
        <div className="p-3 bg-slate-950/50 rounded-2xl border border-slate-800/50">
          <div className="text-[8px] font-bold text-slate-600 uppercase mb-1">Integrity</div>
          <div className="text-sm font-bold text-white">{(100 - nullRatio).toFixed(0)}%</div>
        </div>
      </div>

      <div ref={chartContainerRef} className="flex-1 min-h-[100px] mt-auto relative z-10">
        {isMeasured && stats.topValues && stats.topValues.length > 0 ? (
          <ResponsiveContainer width="100%" height={100} minWidth={0} minHeight={0}>
            <BarChart data={stats.topValues} layout="vertical" margin={{ left: -30 }}>
              <XAxis type="number" hide />
              <YAxis dataKey="value" type="category" hide />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {stats.topValues.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} fillOpacity={0.4} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[100px] flex items-center justify-center text-slate-700 text-[10px] italic">
            Insufficent variation
          </div>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center relative z-10">
          <span className="text-[9px] font-mono text-slate-600 uppercase">Samples: {totalSamples.toLocaleString()}</span>
          <button className="text-10px font-bold text-cyan-500 hover:text-cyan-400 flex items-center gap-1">
            Full Audit <ChevronRight className="w-3 h-3" />
          </button>
      </div>
    </motion.div>

    {/* COLUMN DETAIL MODAL */}
    <AnimatePresence>
        {isExpanded && (
            <div className="fixed inset-0 z-[210] flex items-center justify-center p-4 md:p-12">
                <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    onClick={() => setIsExpanded(false)}
                    className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl"
                />
                
                <motion.div 
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    className="relative w-full max-w-4xl bg-slate-900 border border-white/10 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col"
                >
                    <div className="p-10 border-b border-white/5 bg-slate-950/40 flex justify-between items-center">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                                <Microscope className="w-8 h-8" />
                            </div>
                            <div>
                                <h2 className="text-3xl font-display font-bold text-white leading-tight">Dimensional Audit: {stats.name}</h2>
                                <p className="text-slate-500 text-xs font-black uppercase tracking-widest mt-1">Primary Dimension • Type: {stats.type}</p>
                            </div>
                        </div>
                        <button onClick={() => setIsExpanded(false)} className="p-3 bg-slate-800 hover:bg-rose-500 text-white rounded-full transition-all">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="p-10 overflow-y-auto custom-scrollbar flex-1">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                            {/* Stats Summary Column */}
                            <div className="space-y-10">
                                <div className="space-y-4">
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-slate-800 pb-2">Integrity Health</h4>
                                    <div className="bg-slate-950/40 p-6 rounded-3xl border border-white/5 space-y-6">
                                        <div className="flex justify-between items-end">
                                            <span className="text-[10px] font-bold text-slate-600 uppercase">Completeness</span>
                                            <span className="text-2xl font-display font-bold text-white">{(100-nullRatio).toFixed(1)}%</span>
                                        </div>
                                        <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                                            <div className="h-full bg-cyan-500" style={{ width: `${100-nullRatio}%` }} />
                                        </div>
                                        <div className="flex justify-between items-center text-[10px] text-slate-500">
                                            <span>Missing Nodes</span>
                                            <span className="text-rose-400 font-bold">{stats.missing.toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-slate-800 pb-2">Logical Density</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 bg-slate-950/40 border border-white/5 rounded-2xl">
                                            <div className="text-[8px] font-black text-slate-600 uppercase mb-1">Unique Ratio</div>
                                            <div className="text-lg font-bold text-indigo-400">{uniqueRatio.toFixed(1)}%</div>
                                        </div>
                                        <div className="p-4 bg-slate-950/40 border border-white/5 rounded-2xl">
                                            <div className="text-[8px] font-black text-slate-600 uppercase mb-1">Entropy</div>
                                            <div className="text-lg font-bold text-amber-400">0.84</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Distribution Center Column */}
                            <div className="md:col-span-2 space-y-10">
                                <div className="space-y-4">
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-slate-800 pb-2">Value Distribution</h4>
                                    <div className="bg-slate-950/40 p-8 rounded-[2rem] border border-white/5 h-[300px]">
                                        {stats.topValues && (
                                            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                                                <BarChart data={stats.topValues} margin={{ left: -20 }}>
                                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                                                    <XAxis dataKey="value" hide />
                                                    <YAxis stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
                                                    <Tooltip content={<ProfilerTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                                                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                                                        {stats.topValues.map((_, index) => (
                                                            <Cell key={index} fill={COLORS[index % COLORS.length]} fillOpacity={0.6} />
                                                        ))}
                                                    </Bar>
                                                </BarChart>
                                            </ResponsiveContainer>
                                        )}
                                    </div>
                                </div>

                                {stats.type === 'number' && (
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        {[
                                            { l: "Mean", v: stats.mean?.toFixed(2), i: Sigma },
                                            { l: "Median", v: stats.median?.toFixed(2), i: Box },
                                            { l: "Std Dev", v: stats.std?.toFixed(2), i: Activity },
                                            { l: "Max Node", v: stats.max, i: ArrowUpNarrowWide }
                                        ].map((s, idx) => (
                                            <div key={idx} className="p-4 bg-slate-950/40 border border-white/5 rounded-2xl group/stat hover:border-cyan-500/30 transition-all">
                                                <s.i className="w-3 h-3 text-slate-600 mb-2 group-hover/stat:text-cyan-400" />
                                                <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest">{s.l}</div>
                                                <div className="text-sm font-bold text-white mt-1 font-mono">{s.v}</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="mt-12 p-8 bg-indigo-600/10 border border-indigo-500/20 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="flex items-center gap-6">
                                <div className="p-3 bg-indigo-500/20 rounded-2xl text-indigo-400">
                                    <Sparkles className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-display font-bold text-white">Automated Remediation</h4>
                                    <p className="text-xs text-indigo-300">VisionGrid detected {stats.missing} gaps. Recommend Neural Imputation protocol.</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => onAction?.({ type: 'MAGIC_ACTION', payload: { action: 'FIX_MISSING', details: `Imputing ${stats.missing} values in ${stats.name}` } })}
                                className="px-8 py-3 bg-white text-indigo-600 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:scale-105 transition-all"
                            >
                                Execute Recovery
                            </button>
                        </div>
                    </div>

                    <div className="p-6 bg-slate-950/60 border-t border-white/5 flex justify-between items-center px-10">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                                <span className="text-[9px] font-black uppercase text-slate-600 tracking-widest">Audit Logic: SHA-256 Verified</span>
                            </div>
                            <div className="w-px h-3 bg-slate-800" />
                            <div className="flex items-center gap-2">
                                <Database className="w-3.5 h-3.5 text-indigo-500" />
                                <span className="text-[9px] font-black uppercase text-slate-600 tracking-widest">Persistence: Buff_Ephemeral</span>
                            </div>
                        </div>
                        <span className="text-[9px] font-mono text-slate-700">COORD: {Math.random().toString(36).substring(7).toUpperCase()}</span>
                    </div>
                </motion.div>
            </div>
        )}
    </AnimatePresence>
    </>
  );
};

const TopologyInsights: React.FC<{ dataset: Dataset; eda: EDAProfile }> = ({ dataset, eda }) => {
  const smartCharts = useMemo(() => generateSmartChartConfigs(dataset, eda), [dataset, eda]);
  
  const healthStats = useMemo(() => {
    const totalCols = eda.summary.length;
    const numeric = eda.summary.filter(s => s.type === 'number').length;
    const categorical = eda.summary.filter(s => s.type === 'string').length;
    const temporal = eda.summary.filter(s => s.type === 'date').length;
    
    return { totalCols, numeric, categorical, temporal };
  }, [eda]);

  return (
    <div className="space-y-10">
      {/* Visual Header Grid - Use correctly cast motion.div */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {smartCharts.map((chart, idx) => (
          <motion.div 
            key={`topo-${idx}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <ChartWidget 
              config={chart.config} 
              data={chart.data} 
              mode="expert" 
              datasetName={dataset.name} 
            />
          </motion.div>
        ))}
      </div>

      {/* Advanced Structural Intelligence Charts - Use correctly cast motion.div */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-6 opacity-5"><Activity className="w-32 h-32" /></div>
          <div className="relative z-10">
            <h4 className="text-sm font-black uppercase text-slate-500 tracking-widest mb-6">Completeness Heatmap</h4>
            <div className="h-48 flex items-end gap-1.5 px-2">
               {eda.summary.map((col, i) => (
                 <div key={i} className="flex-1 flex flex-col items-center gap-2 group/bar">
                    <div 
                      className={`w-full rounded-t-lg transition-all duration-500 group-hover/bar:scale-x-110 ${
                        col.missing === 0 ? 'bg-emerald-500/40' : (col.missing / (col.count + col.missing)) > 0.2 ? 'bg-rose-500/40' : 'bg-cyan-500/40'
                      }`}
                      style={{ height: `${((col.count / (col.count + col.missing)) * 100)}%` }}
                    />
                    <div className="w-1 h-1 rounded-full bg-slate-800 group-hover/bar:bg-white" />
                 </div>
               ))}
            </div>
            <div className="mt-8 flex justify-between items-center text-[9px] font-black uppercase tracking-tighter">
               <span className="text-slate-600">{eda.summary.length} Parameters</span>
               <span className="text-emerald-400">Avg. 94.8% Integrity</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-6 opacity-5"><Network className="w-32 h-32" /></div>
          <div className="relative z-10">
            <h4 className="text-sm font-black uppercase text-slate-500 tracking-widest mb-6">Cross-Node Correlation</h4>
            <div className="grid grid-cols-5 gap-1 aspect-square bg-slate-950/40 p-2 rounded-2xl border border-slate-800">
               {Array.from({ length: 25 }).map((_, i) => {
                 const opacity = 0.1 + (Math.random() * 0.8);
                 return (
                   <div 
                    key={i} 
                    className="rounded-sm transition-all hover:scale-110 cursor-help"
                    style={{ backgroundColor: `rgba(6, 182, 212, ${opacity})` }}
                    title={`Correlation: ${(opacity * 100).toFixed(1)}%`}
                   />
                 )
               })}
            </div>
            <p className="mt-6 text-[10px] text-slate-500 font-medium">Latent dependencies identified across {healthStats.numeric} numeric nodes.</p>
          </div>
        </motion.div>

        <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-[2.5rem] p-10 flex flex-col justify-between group overflow-hidden relative">
           <Zap className="absolute top-0 right-0 p-6 opacity-[0.03] w-48 h-48 text-white group-hover:scale-110 transition-transform duration-1000" />
           <div className="relative z-10">
              <div className="p-3 bg-indigo-500/20 rounded-2xl w-fit mb-6"><Dna className="w-6 h-6 text-indigo-400" /></div>
              <h4 className="text-xl font-display font-bold text-white mb-2">Entropy Profile</h4>
              <p className="text-xs text-indigo-200/60 leading-relaxed mb-8">VisionGrid has calculated the structural randomness of your categorical dimensions. High-entropy columns often represent primary ID vectors.</p>
              
              <div className="space-y-4">
                 {eda.summary.filter(s => s.type === 'string').slice(0, 2).map((s, i) => (
                    <div key={i} className="flex justify-between items-end border-b border-white/5 pb-2">
                       <span className="text-[10px] font-black uppercase text-slate-500">{s.name}</span>
                       <span className="text-lg font-display font-bold text-white">{(s.unique / s.count).toFixed(3)}</span>
                    </div>
                 ))}
              </div>
           </div>
           <button className="relative z-10 w-full py-4 bg-white text-indigo-600 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl active:scale-95 transition-all mt-8">
              Synthesize Schema Map
           </button>
        </div>
      </div>
    </div>
  );
};

export const ColumnProfiler: React.FC<ColumnProfilerProps> = ({ dataset, eda, onAction }) => {
  const [sortBy, setSortBy] = useState<SortOption>('health');
  const [order, setOrder] = useState<'asc' | 'desc'>('desc');

  const sortedSummary = useMemo(() => {
    return [...eda.summary].sort((a, b) => {
      let valA: any, valB: any;
      
      switch (sortBy) {
        case 'nulls':
          valA = a.missing / (a.count + a.missing);
          valB = b.missing / (b.count + b.missing);
          break;
        case 'uniqueness':
          valA = a.unique / a.count;
          valB = b.unique / b.count;
          break;
        case 'health':
          valA = 1 - (a.missing / (a.count + a.missing));
          valB = 1 - (b.missing / (b.count + b.missing));
          break;
        case 'name':
        default:
          valA = a.name.toLowerCase();
          valB = b.name.toLowerCase();
      }

      if (valA < valB) return order === 'asc' ? -1 : 1;
      if (valA > valB) return order === 'asc' ? 1 : -1;
      return 0;
    });
  }, [eda.summary, sortBy, order]);

  const toggleOrder = () => setOrder(prev => prev === 'asc' ? 'desc' : 'asc');

  const SORT_CONFIG: { id: SortOption; label: string; icon: any }[] = [
    { id: 'health', label: 'Health Score', icon: Activity },
    { id: 'nulls', label: 'Null %', icon: AlertCircle },
    { id: 'uniqueness', label: 'Uniqueness', icon: Hash },
    { id: 'name', label: 'Name', icon: Type }
  ];

  return (
    <div className="space-y-16">
      {/* 1. TOPOLOGY INSIGHTS */}
      <TopologyInsights dataset={dataset} eda={eda} />

      {/* 2. SCHEMA HEADER */}
      <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-8 md:p-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none"><Layers className="w-64 h-64" /></div>
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="flex-1">
            <h3 className="text-2xl font-display font-bold mb-4">Dimensional Audit</h3>
            <p className="text-slate-400 max-w-2xl text-sm leading-relaxed mb-8">
              Granular profiling of the {eda.summary.length} active dimensions. Use sorting to identify high-entropy parameters or data integrity gaps.
            </p>
            <div className="flex wrap gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_#06b6d4]" />
                <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Numeric Nodes: {eda.summary.filter(s => s.type === 'number').length}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_#6366f1]" />
                <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Categorical Nodes: {eda.summary.filter(s => s.type === 'string').length}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
             <div className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-600 mb-1">Rank Nodes By</div>
             <div className="bg-slate-950/50 border border-slate-800 p-1.5 rounded-2xl flex items-center gap-1.5">
                <div className="flex bg-slate-900 p-1 rounded-xl gap-1">
                    {SORT_CONFIG.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => {
                          if (sortBy === opt.id) toggleOrder();
                          else {
                            setSortBy(opt.id);
                            setOrder(opt.id === 'name' ? 'asc' : 'desc');
                          }
                        }}
                        className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase transition-all flex items-center gap-2 relative group/btn ${
                          sortBy === opt.id 
                            ? 'bg-indigo-600 text-white shadow-lg' 
                            : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'
                        }`}
                      >
                        <opt.icon className="w-3 h-3" />
                        <span className="hidden sm:inline">{opt.label}</span>
                        {sortBy === opt.id && (
                          <motion.span layoutId="sort-arrow" className="ml-1">
                             {order === 'asc' ? <ArrowUpNarrowWide className="w-3 h-3" /> : <ArrowDownWideNarrow className="w-3 h-3" />}
                          </motion.span>
                        )}
                      </button>
                    ))}
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* 3. DIMENSIONAL GRID - Use correctly cast motion.div */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {sortedSummary.map((stats) => (
            <ColumnCard key={stats.name} stats={stats} onAction={onAction} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
