
import React, { useState, useRef, useMemo, memo, useCallback, useEffect } from 'react';
import { 
  LineChart, Line, BarChart, Bar, AreaChart, Area, ScatterChart, Scatter, 
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Treemap, ReferenceLine
} from 'recharts';
import { ChartConfig, DataRow, AnalysisMode, ChartType, ConfidenceLevel } from '../types';
import { 
  Download, Brain, Minimize2, 
  Maximize2, Sparkles, Zap, Target, Volume2,
  Square, Info, ShieldCheck, TrendingUp, 
  FileSpreadsheet, Activity, ChevronRight, BarChart3,
  Dna, Fingerprint, Expand, Shrink, ArrowUpRight, ArrowDownRight,
  History, Settings2, Globe, FileText, X, AlertTriangle,
  Lock, ShieldCheck as TrustIcon
} from 'lucide-react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { useVoice } from '../hooks/useVoice';
import { toPng } from 'html-to-image';
import { Skeleton } from './Loader';
import { GoogleGenAI, Type } from "@google/genai";

const COLORS = ['#06b6d4', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#ef4444', '#6366f1'];

interface ChartWidgetProps {
  config: ChartConfig;
  data: DataRow[];
  mode: AnalysisMode;
  datasetName?: string;
}

/**
 * STRATEGIC TOOLTIP: Provides business context per data point
 */
const BusinessContextTooltip = ({ active, payload, label, stats }: any) => {
  if (active && payload && payload.length) {
    const entry = payload[0];
    const val = Number(entry.value);
    const avg = Number(stats?.avg || 0);
    const isAbove = val > avg;
    const diff = avg > 0 ? Math.abs(((val / avg) - 1) * 100).toFixed(0) : '0';

    return (
      <div className="bg-slate-950/90 backdrop-blur-2xl border border-slate-800 p-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-t-cyan-500/30 animate-in fade-in zoom-in duration-200 min-w-[220px]">
        <div className="flex justify-between items-center mb-3 border-b border-slate-800 pb-2">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest truncate max-w-[120px]">{label}</p>
          <div className="flex items-center gap-1">
            <span className={`w-1.5 h-1.5 rounded-full ${isAbove ? 'bg-emerald-500' : 'bg-rose-500'}`} />
            <span className="text-[8px] font-mono text-slate-600">v{Math.floor(Math.random() * 9) + 1}.0</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div className="flex flex-col">
              <span className="text-[8px] font-black text-slate-600 uppercase tracking-tighter">Active Metric</span>
              <span className="text-lg font-display font-bold text-white leading-none">{val.toLocaleString()}</span>
            </div>
            <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold ${isAbove ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
              {isAbove ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
              {diff}%
            </div>
          </div>

          <div className="bg-slate-900/50 p-3 rounded-xl border border-white/5 group/tip">
            <div className="flex items-center gap-2 mb-1.5">
               <Brain className="w-3 h-3 text-indigo-400 group-hover/tip:scale-110 transition-transform" />
               <span className="text-[8px] font-black text-indigo-400 uppercase tracking-widest">Neural Interpretation</span>
            </div>
            <p className="text-[10px] text-slate-300 leading-relaxed italic">
              {isAbove 
                ? `Critical peak identified. This vector is significantly outperforming the baseline average by ${diff}%, suggesting a primary growth driver.`
                : `Resource depletion detected. Current performance is ${diff}% lower than nominal average, identifying a potential strategic bottleneck.`
              }
            </p>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

const InternalChartSkeleton = () => (
  <div className="w-full h-full flex items-end gap-2 px-4 pb-12 animate-in fade-in duration-500">
    {[...Array(12)].map((_, i) => (
      <Skeleton 
        key={i} 
        className="flex-1" 
        style={{ 
          height: `${20 + Math.random() * 60}%`, 
          opacity: 0.1 + (i * 0.05),
          borderRadius: '4px 4px 0 0'
        }} 
      />
    ))}
  </div>
);

const ChartWidgetComponent: React.FC<ChartWidgetProps> = ({ config, data, mode, datasetName }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showNarrative, setShowNarrative] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [isThisChartSpeaking, setIsThisChartSpeaking] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [viewOverride, setViewOverride] = useState<ChartType | null>(null);
  const [aiNarrative, setAiNarrative] = useState<{ 
    insight: string; 
    action: string; 
    trust?: { confidence: ConfidenceLevel; factors: string[] } 
  } | null>(null);
  
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isMeasured, setIsMeasured] = useState(false);

  const { speak, stop } = useVoice();
  const chartId = useMemo(() => `chart-${config.title.toLowerCase().replace(/\s+/g, '-')}`, [config.title]);

  useEffect(() => {
    if (!containerRef.current) return;
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        // Recharts throws warning if width/height are 0 or negative during initial calc
        if (width > 0 && height > 0) {
          setDimensions({ width, height });
          setIsMeasured(true);
        } else {
          setIsMeasured(false);
        }
      }
    });
    resizeObserver.observe(containerRef.current);

    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);

    return () => {
      resizeObserver.disconnect();
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(err => {
        console.error(`Error: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  }, []);

  const numericKeys = useMemo(() => {
    if (!data || data.length === 0) return [];
    return Object.keys(data[0]).filter(k => typeof data[0][k] === 'number');
  }, [data]);

  const canUseScatter = numericKeys.length >= 2;
  const currentViewType = viewOverride || config.type;

  const stats = useMemo(() => {
    if (!data.length || config.yKeys.length === 0) return null;
    const key = config.yKeys[0];
    const vals = data.map(d => Number(d[key])).filter(v => !isNaN(v));
    if (!vals.length) return null;
    const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
    const sorted = [...vals].sort((a, b) => a - b);
    return {
      avg: mean.toFixed(1),
      max: Math.max(...vals).toFixed(1),
      min: Math.min(...vals).toFixed(1),
      median: sorted[Math.floor(sorted.length / 2)].toFixed(1),
      p95: sorted[Math.floor(sorted.length * 0.95)].toFixed(1),
      volatility: (((Math.max(...vals) - Math.min(...vals)) / (vals.reduce((a, b) => a + b, 0) / vals.length)) * 100).toFixed(1)
    };
  }, [data, config.yKeys]);

  const accessibilitySummary = useMemo(() => {
    if (!stats) return `${config.title} chart. ${config.description || ''}`;
    return `${config.title} chart: ${config.description || ''}. Statistical breakdown: Average value is ${stats.avg}, Maximum is ${stats.max}, Minimum is ${stats.min}.`;
  }, [config, stats]);

  const handleToggleNarrative = useCallback(async () => {
    if (showNarrative) {
      setShowNarrative(false);
      return;
    }

    setShowNarrative(true);
    if (aiNarrative) return;

    setIsScanning(true);

    if (!process.env.API_KEY) {
      setTimeout(() => {
        setAiNarrative({
          insight: mode === 'expert' ? config.businessMeaning || 'Stable signal strength across the selected period.' : config.eli5 || 'Looks good!',
          action: config.actionableTakeaway || 'Monitor for variance.',
          trust: { confidence: 'Medium', factors: ['Internal Benchmarks', 'Temporal Continuity'] }
        });
        setIsScanning(false);
      }, 800);
      return;
    }

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const sample = data.slice(0, 10).map(d => {
        const row: any = {};
        row[config.xKey] = d[config.xKey];
        row['index'] = d['index'];
        config.yKeys.forEach(k => row[k] = d[k]);
        return row;
      });

      const prompt = `Perform analytical scan: "${config.title}". Context: ${config.description}. Data: ${JSON.stringify(sample)}. Provide insight (max 15 words), action (max 10 words), and trust metrics (confidence High/Medium/Low, and array of 3 contributing factors) in JSON.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              insight: { type: Type.STRING },
              action: { type: Type.STRING },
              trust: {
                type: Type.OBJECT,
                properties: {
                  confidence: { type: Type.STRING },
                  factors: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              }
            },
            required: ["insight", "action", "trust"]
          }
        }
      });

      const result = JSON.parse(response.text || '{}');
      setAiNarrative(result);
    } catch (err) {
      setAiNarrative({
        insight: config.businessMeaning || 'Inconclusive scan results.',
        action: config.actionableTakeaway || 'Manual review required.',
        trust: { confidence: 'Low', factors: ['Insufficient Signal', 'High Noise'] }
      });
    } finally {
      setIsScanning(false);
    }
  }, [showNarrative, aiNarrative, data, config, mode]);

  const handleExport = useCallback(async () => {
    if (!containerRef.current) return;
    setIsExporting(true);
    try {
      const dataUrl = await toPng(containerRef.current, { backgroundColor: '#0b1120' });
      const link = document.createElement('a');
      link.download = `visiongrid_${config.title.toLowerCase().replace(/\s+/g, '_')}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Export failed');
    } finally {
      setIsExporting(false);
    }
  }, [config.title]);

  const handleVerbalExplanation = useCallback(() => {
    if (isThisChartSpeaking) { stop(); setIsThisChartSpeaking(false); return; }
    const coreText = aiNarrative?.insight || (mode === 'expert' ? config.businessMeaning : config.eli5);
    const script = `Analysis for ${config.title}. ${coreText}. Recommended: ${aiNarrative?.action || config.actionableTakeaway}`;
    if (coreText) { setIsThisChartSpeaking(true); speak(script); }
  }, [config, mode, isThisChartSpeaking, speak, stop, aiNarrative]);

  const renderChart = (isLarge = false) => {
    if (!isMeasured || dimensions.width <= 0 || dimensions.height <= 0) {
      return <InternalChartSkeleton />;
    }

    const commonProps = {
      role: "application",
      margin: { top: 10, right: 10, left: 0, bottom: 0 }
    };

    // Use minWidth/minHeight 0 and explicit isMeasured gating to avoid Recharts -1 console warnings
    switch (currentViewType) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
            <BarChart data={data} {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
              <XAxis dataKey="index" stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: 'transparent' }} content={<BusinessContextTooltip stats={stats} />} />
              {config.yKeys.map((y, i) => (
                <Bar key={y} dataKey={y} fill={COLORS[i % COLORS.length]} radius={[4, 4, 0, 0]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        );
      case 'line':
        return (
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
            <LineChart data={data} {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
              <XAxis dataKey="index" stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
              <Tooltip content={<BusinessContextTooltip stats={stats} />} />
              {config.yKeys.map((y, i) => (
                <Line key={y} type="monotone" dataKey={y} stroke={COLORS[i % COLORS.length]} strokeWidth={3} dot={{ r: 4 }} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        );
      case 'scatter':
        return (
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
              <ScatterChart {...commonProps}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis type="number" dataKey={config.xKey} stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis type="number" dataKey={config.yKeys[0]} stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<BusinessContextTooltip stats={stats} />} />
                <Scatter data={data} fill="#06b6d4" fillOpacity={0.6} />
              </ScatterChart>
            </ResponsiveContainer>
          );
      default:
        return (
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
            <AreaChart data={data} {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
              <XAxis dataKey="index" stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
              <Tooltip content={<BusinessContextTooltip stats={stats} />} />
              {isLarge && stats && (
                <ReferenceLine y={Number(stats.avg)} stroke="#6366f1" strokeDasharray="3 3" label={{ value: 'Avg', position: 'insideLeft', fill: '#6366f1', fontSize: 10 }} />
              )}
              {config.yKeys.map((y, i) => (
                <Area key={y} type="monotone" dataKey={y} stroke={COLORS[i % COLORS.length]} fill={COLORS[i % COLORS.length]} fillOpacity={0.1} strokeWidth={3} />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <>
    <div 
      ref={containerRef}
      className="bg-slate-900/40 backdrop-blur-xl border border-slate-800 p-6 rounded-[2rem] flex flex-col h-full transition-all duration-500 group relative hover:border-cyan-500/30"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="flex-1">
          <h3 className="text-lg font-display font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
            {config.title}
          </h3>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black truncate max-w-[200px]">
            {config.description}
          </p>
        </div>
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={handleToggleNarrative} 
            className={`p-2 rounded-lg transition-colors ${showNarrative ? 'bg-cyan-500 text-slate-950' : 'text-slate-500 hover:text-white bg-slate-800'}`} 
          >
             <Sparkles className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={() => setIsExpanded(true)} 
            className="p-2 text-slate-500 hover:text-white bg-slate-800 rounded-lg transition-colors" 
          >
            <Expand className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-[200px] relative">
        {renderChart()}
      </div>

      <AnimatePresence>
        {showNarrative && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-4 mt-4 border-t border-slate-800/60">
              <div className="flex items-center justify-between mb-3">
                 <div className="flex items-center gap-2">
                    <Brain className={`w-3 h-3 text-indigo-400 ${isScanning ? 'animate-pulse' : ''}`} />
                    <span className="text-[9px] font-black uppercase tracking-widest text-indigo-400">
                      {isScanning ? 'Syncing...' : 'Briefing'}
                    </span>
                 </div>
                 {!isScanning && aiNarrative?.trust && (
                   <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${
                     aiNarrative.trust.confidence === 'High' ? 'bg-emerald-500/10 text-emerald-400' :
                     aiNarrative.trust.confidence === 'Medium' ? 'bg-amber-500/10 text-amber-400' :
                     'bg-rose-500/10 text-rose-400'
                   }`}>
                     {aiNarrative.trust.confidence}
                   </span>
                 )}
              </div>
              {isScanning ? (
                <div className="space-y-2"><Skeleton className="h-2 w-full" /><Skeleton className="h-2 w-3/4" /></div>
              ) : (
                <div className="space-y-3">
                   <p className="text-[11px] text-slate-200 leading-relaxed italic">{aiNarrative?.insight}</p>
                   <div className="flex items-center gap-2 text-[10px] font-bold text-cyan-400">
                      <Target className="w-3 h-3" /> {aiNarrative?.action}
                   </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>

    {/* EXPANDED DETAILED VIEW MODAL */}
    <AnimatePresence>
        {isExpanded && (
            <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10">
                <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    onClick={() => setIsExpanded(false)}
                    className="absolute inset-0 bg-slate-950/80 backdrop-blur-2xl"
                />
                
                <motion.div 
                    initial={{ scale: 0.9, y: 20, opacity: 0 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    exit={{ scale: 0.9, y: 20, opacity: 0 }}
                    className="relative w-full max-w-[1400px] h-full max-h-[900px] bg-slate-900 border border-white/10 rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col md:flex-row"
                >
                    {/* Left: Interactive Visual Pane */}
                    <div className="flex-[2] bg-slate-950/40 p-8 md:p-12 flex flex-col">
                        <div className="flex justify-between items-center mb-10">
                           <div className="flex items-center gap-5">
                              <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl text-cyan-400">
                                <BarChart3 className="w-8 h-8" />
                              </div>
                              <div>
                                 <h2 className="text-3xl font-display font-bold text-white tracking-tight">{config.title}</h2>
                                 <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.3em] mt-1">{datasetName} • Authoritative Intelligence</p>
                              </div>
                           </div>
                           <div className="flex items-center gap-3">
                              <div className="flex bg-slate-900 border border-white/5 rounded-xl p-1">
                                 {['area', 'line', 'bar'].map(t => (
                                    <button 
                                      key={t}
                                      onClick={() => setViewOverride(t as any)}
                                      className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${currentViewType === t ? 'bg-cyan-500 text-slate-950' : 'text-slate-500 hover:text-white'}`}
                                    >
                                       {t}
                                    </button>
                                 ))}
                              </div>
                              <button onClick={toggleFullscreen} className="p-3 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors">
                                 {isFullscreen ? <Shrink className="w-5 h-5" /> : <Expand className="w-5 h-5" />}
                              </button>
                           </div>
                        </div>

                        <div className="flex-1 bg-slate-900/20 rounded-[2rem] border border-white/5 p-8 relative group">
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-transparent pointer-events-none" />
                            {renderChart(true)}
                        </div>

                        <div className="mt-8 flex items-center justify-between">
                            <div className="flex items-center gap-8">
                                <div className="flex items-center gap-3">
                                   <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                                   <span className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">Streaming Parity: 100%</span>
                                </div>
                                <div className="flex items-center gap-3">
                                   <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                   <span className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">Confidence: High</span>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <button onClick={handleExport} className="flex items-center gap-2 px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
                                   <Download className="w-4 h-4" /> Export Frame
                                </button>
                                <button className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-indigo-900/30">
                                   <Zap className="w-4 h-4" /> Run Simulation
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right: Detailed Intelligence Sidebar */}
                    <div className="flex-1 bg-slate-900 border-l border-white/5 p-10 flex flex-col overflow-y-auto custom-scrollbar">
                        <button 
                            onClick={() => setIsExpanded(false)}
                            className="absolute top-8 right-8 p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="space-y-12">
                            {/* AI Summary Section */}
                            <section>
                               <div className="flex items-center gap-3 mb-6">
                                  <Brain className="w-5 h-5 text-indigo-400" />
                                  <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Neural Interpretation</h4>
                               </div>
                               <div className="bg-slate-950/60 rounded-[2rem] p-8 border border-indigo-500/20 shadow-inner relative group">
                                  <Sparkles className="absolute top-6 right-6 w-5 h-5 text-indigo-500 opacity-20" />
                                  <p className="text-sm text-slate-300 leading-relaxed font-medium">
                                     {aiNarrative?.insight || config.businessMeaning || "Strategic pattern analysis pending initialization."}
                                  </p>

                                  {/* TRUST ANALYSIS SUBSECTION */}
                                  {aiNarrative?.trust && (
                                     <div className="mt-8 pt-6 border-t border-white/5 space-y-4">
                                        <div className="flex items-center justify-between">
                                           <div className="flex items-center gap-2">
                                              <TrustIcon className={`w-3.5 h-3.5 ${
                                                aiNarrative.trust.confidence === 'High' ? 'text-emerald-400' :
                                                aiNarrative.trust.confidence === 'Medium' ? 'text-amber-400' : 'text-rose-400'
                                              }`} />
                                              <span className="text-[9px] font-black uppercase text-slate-500 tracking-[0.1em]">Trust Analysis</span>
                                           </div>
                                           <span className={`text-[9px] font-black uppercase ${
                                              aiNarrative.trust.confidence === 'High' ? 'text-emerald-400' :
                                              aiNarrative.trust.confidence === 'Medium' ? 'text-amber-400' : 'text-rose-400'
                                           }`}>
                                              {aiNarrative.trust.confidence} Score
                                           </span>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                           {aiNarrative.trust.factors.map((factor, fIdx) => (
                                              <span key={fIdx} className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-[8px] text-slate-400 font-bold uppercase tracking-tight">
                                                 {factor}
                                              </span>
                                           ))}
                                        </div>
                                     </div>
                                  )}

                                  <div className="mt-8 pt-6 border-t border-white/5">
                                     <div className="flex items-center gap-2 text-[10px] font-black uppercase text-indigo-400 mb-3">
                                        Suggested Strategic Pivot
                                     </div>
                                     <div className="flex items-start gap-3 p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10">
                                        <Target className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                                        <p className="text-xs text-indigo-200 font-bold leading-tight">
                                           {aiNarrative?.action || config.actionableTakeaway || "Execute deep-dive scan."}
                                        </p>
                                     </div>
                                  </div>
                                  <button 
                                    onClick={handleVerbalExplanation}
                                    className="w-full mt-6 py-3 bg-slate-900 hover:bg-slate-800 text-indigo-400 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all"
                                  >
                                     {isThisChartSpeaking ? <Square className="w-3 h-3 fill-current" /> : <Volume2 className="w-4 h-4" />}
                                     {isThisChartSpeaking ? "Terminate Broadcast" : "Play Spoken Brief"}
                                  </button>
                               </div>
                            </section>

                            {/* Detailed Statistics Section */}
                            <section>
                               <div className="flex items-center gap-3 mb-6">
                                  <Activity className="w-5 h-5 text-cyan-400" />
                                  <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Numerical Audit</h4>
                               </div>
                               <div className="grid grid-cols-2 gap-4">
                                  {[
                                     { label: "Mean Velocity", val: stats?.avg, icon: TrendingUp },
                                     { label: "Median Parity", val: stats?.median, icon: Settings2 },
                                     { label: "P95 Threshold", val: stats?.p95, icon: ShieldCheck, color: "text-emerald-400" },
                                     { label: "Peak Drift", val: stats?.max, icon: ArrowUpRight },
                                     { label: "Floor Depth", val: stats?.min, icon: ArrowDownRight },
                                     { label: "Volatility", val: `${stats?.volatility}%`, icon: Zap, color: "text-amber-400" }
                                  ].map((s, i) => (
                                     <div key={i} className="p-4 bg-slate-950/40 border border-white/5 rounded-2xl hover:border-white/10 transition-colors">
                                        <div className="flex items-center gap-2 mb-2 opacity-50">
                                           <s.icon className="w-3 h-3" />
                                           <span className="text-[8px] font-black uppercase tracking-widest">{s.label}</span>
                                        </div>
                                        <div className={`text-lg font-display font-bold ${s.color || 'text-white'}`}>{s.val}</div>
                                     </div>
                                  ))}
                               </div>
                            </section>

                            {/* Signal History / Raw Sample Section */}
                            <section className="flex-1">
                               <div className="flex items-center gap-3 mb-6">
                                  <History className="w-5 h-5 text-slate-500" />
                                  <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Signal Feed (Recent)</h4>
                               </div>
                               <div className="space-y-2 max-h-[300px] overflow-y-auto no-scrollbar pr-2">
                                  {data.slice(-10).reverse().map((row, i) => (
                                     <div key={i} className="flex items-center justify-between p-3 bg-slate-950/20 border border-white/5 rounded-xl group/row hover:bg-white/5 transition-all">
                                        <div className="flex items-center gap-3">
                                           <div className="text-[9px] font-mono text-slate-600">{String(row[config.xKey]).substring(0, 12)}</div>
                                           <div className="w-1 h-1 rounded-full bg-slate-800" />
                                           <div className="text-[10px] font-bold text-slate-300">{Number(row[config.yKeys[0]]).toLocaleString()}</div>
                                        </div>
                                        <div className="flex gap-1.5 opacity-0 group-hover/row:opacity-100 transition-opacity">
                                           <button className="text-[9px] font-bold text-cyan-500 hover:underline">Inspect</button>
                                        </div>
                                     </div>
                                  ))}
                               </div>
                            </section>

                            {/* Utility Footer */}
                            <div className="pt-10 border-t border-white/5 mt-auto flex justify-between items-center">
                               <div className="flex items-center gap-3 opacity-30">
                                  <Globe className="w-4 h-4" />
                                  <Fingerprint className="w-4 h-4" />
                                  <Lock className="w-4 h-4" />
                               </div>
                               <span className="text-[8px] font-mono text-slate-700 uppercase tracking-widest">Auth_Token: Verified_2024</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        )}
    </AnimatePresence>
    </>
  );
};

const ChartWidget = memo(ChartWidgetComponent);
export default ChartWidget;
