import React from 'react';
// Fix: Casting motion to any to resolve property existence errors on motion components (initial, animate, exit, etc.).
import { motion as m } from 'framer-motion';
const motion = m as any;
import { Download, ArrowLeft, TrendingUp, TrendingDown, Minus, ArrowRight, Shield, Zap, Target, FileText } from 'lucide-react';
import { BenchmarkReport } from '../../data/benchmarkData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface BenchmarkReportProps {
  report: BenchmarkReport;
  onNavigateBack: () => void;
  onAnalyzeWithVisionGrid: () => void;
}

const BenchmarkReportView: React.FC<BenchmarkReportProps> = ({ report, onNavigateBack, onAnalyzeWithVisionGrid }) => {
  return (
    <div className="bg-[#0b1120] min-h-screen text-white pb-32 pt-20 md:pt-24">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={report.heroImage} className="w-full h-full object-cover opacity-40 grayscale" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b1120]/60 via-[#0b1120] to-[#0b1120]" />
        </div>
        
        <div className="relative z-10 text-center max-w-5xl px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
             <button 
                onClick={onNavigateBack}
                className="inline-flex items-center gap-2 text-cyan-400 font-bold text-sm mb-12 hover:-translate-x-2 transition-transform"
             >
                <ArrowLeft className="w-4 h-4" /> All Benchmarks
             </button>
             <div className="inline-block px-4 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                {report.sector} Industry Report
             </div>
             <h1 className="text-5xl md:text-8xl font-display font-bold mb-8 leading-[0.9] tracking-tighter">
               {(report.title || '').split(' ').map((word, i) => (
                 <span key={i} className={i > 1 ? "text-cyan-400" : ""}>{word} </span>
               ))}
             </h1>
             <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
               {report.description}
             </p>
             <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="bg-white text-slate-950 px-8 py-4 rounded-xl font-bold flex items-center gap-3 hover:bg-cyan-50 transition-colors shadow-2xl shadow-cyan-500/20">
                   <Download className="w-5 h-5" /> Download Full PDF
                </button>
                <button 
                  onClick={onAnalyzeWithVisionGrid}
                  className="bg-slate-900 border border-slate-700 px-8 py-4 rounded-xl font-bold flex items-center gap-3 hover:bg-slate-800 transition-colors"
                >
                   Benchmark Your Data <ArrowRight className="w-5 h-5" />
                </button>
             </div>
          </motion.div>
        </div>
      </section>

      {/* KPI Section */}
      <section className="max-w-7xl mx-auto px-6 -mt-20 relative z-20">
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {report.kpis.map((kpi, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + (i * 0.1) }}
                className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 p-8 rounded-[2rem] shadow-2xl hover:border-cyan-500/30 transition-colors group"
              >
                 <div className="flex justify-between items-start mb-4">
                    <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">{kpi.label}</span>
                    <div className={`p-1.5 rounded-lg ${kpi.trend === 'up' ? 'bg-emerald-500/10 text-emerald-400' : kpi.trend === 'down' ? 'bg-rose-500/10 text-rose-400' : 'bg-slate-500/10 text-slate-400'}`}>
                       {kpi.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : kpi.trend === 'down' ? <TrendingDown className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                    </div>
                 </div>
                 <div className="text-4xl font-display font-bold text-white group-hover:scale-105 transition-transform origin-left">{kpi.value}</div>
                 <div className={`text-xs font-bold mt-2 ${kpi.trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>{kpi.change} vs Prev Period</div>
              </motion.div>
            ))}
         </div>
      </section>

      {/* Visualization Section */}
      <section className="max-w-7xl mx-auto px-6 mt-32">
         <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
               <div>
                  <h2 className="text-4xl font-display font-bold mb-6">Market Trends & <br/><span className="text-cyan-400">Competitive Velocity.</span></h2>
                  <p className="text-slate-400 text-lg leading-relaxed">
                     VisionGrid's multi-source analysis engine identifies the delta between median industry performance and top-quartile outliers.
                  </p>
               </div>
               
               <div className="space-y-8">
                  {report.insights.map((insight, i) => (
                    <div key={i} className="flex gap-6 items-start">
                       <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center text-cyan-400 shrink-0">
                          {i === 0 ? <Zap className="w-5 h-5" /> : i === 1 ? <Shield className="w-5 h-5" /> : <Target className="w-5 h-5" />}
                       </div>
                       <div>
                          <h4 className="text-xl font-bold mb-2">Key Insight {i + 1}</h4>
                          <p className="text-slate-500 leading-relaxed">{insight}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl min-h-[400px]">
               <div className="flex justify-between items-center mb-10">
                  <div>
                    <h3 className="text-white font-bold">Growth Distribution</h3>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mt-1">Industry vs. Top Quartile</p>
                  </div>
                  <div className="flex gap-4">
                     <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                        <div className="w-3 h-3 bg-slate-700 rounded-full" /> Industry Avg
                     </div>
                     <div className="flex items-center gap-2 text-[10px] font-bold text-cyan-400">
                        <div className="w-3 h-3 bg-cyan-500 rounded-full" /> Top Performers
                     </div>
                  </div>
               </div>
               
               <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={report.chartData}>
                      <defs>
                        <linearGradient id="colorTop" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.3} />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px' }}
                        itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                      />
                      <Area type="monotone" dataKey="topQuartile" stroke="#06b6d4" fillOpacity={1} fill="url(#colorTop)" strokeWidth={3} />
                      <Area type="monotone" dataKey="industry" stroke="#334155" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
                    </AreaChart>
                  </ResponsiveContainer>
               </div>
            </div>
         </div>
      </section>

      {/* Call to Action Section */}
      <section className="max-w-7xl mx-auto px-6 mt-40">
         <div className="bg-gradient-to-tr from-cyan-600 to-indigo-700 rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden group shadow-2xl shadow-indigo-900/30">
            <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-700"><Zap className="w-64 h-64" /></div>
            <div className="relative z-10 max-w-3xl mx-auto">
               <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Measure your <br/> performance instantly.</h2>
               <p className="text-xl text-cyan-50/80 mb-12">
                  Upload your own dataset and let VisionGrid AI compare your metrics against the industry benchmarks in this report.
               </p>
               <button 
                onClick={onAnalyzeWithVisionGrid}
                className="bg-white text-indigo-700 px-12 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform flex items-center gap-3 mx-auto shadow-xl"
               >
                 Launch Comparison Engine <ArrowRight />
               </button>
            </div>
         </div>
      </section>

      {/* Footer Info */}
      <section className="max-w-4xl mx-auto text-center mt-32 px-6">
         <div className="flex justify-center gap-8 items-center opacity-40 grayscale mb-12">
            <div className="flex items-center gap-2 font-bold"><Shield className="w-5 h-5" /> Verified Data</div>
            <div className="flex items-center gap-2 font-bold"><Zap className="w-5 h-5" /> AI Audited</div>
            <div className="flex items-center gap-2 font-bold"><FileText className="w-5 h-5" /> v2.4.0 Final</div>
         </div>
         <p className="text-slate-600 text-xs leading-relaxed">
            Methodology: Data sourced from over 1,200 organizations across global markets. Reports are generated using VisionGrid's Neural Core and verified by our Lead Data Scientist team. &copy; 2024 VisionGrid AI.
         </p>
      </section>
    </div>
  );
};

export default BenchmarkReportView;