
import React from 'react';
// Fix: Casting motion to any to resolve property existence errors on motion components (initial, animate, exit, etc.).
import { motion as m } from 'framer-motion';
const motion = m as any;
import { ArrowRight, BarChart3, FileText, Globe, ShoppingBag, Zap } from 'lucide-react';
import { BENCHMARK_REPORTS } from '../../data/benchmarkData';

interface BenchmarkLandingProps {
  onSelectReport: (slug: string) => void;
}

const BenchmarkLanding: React.FC<BenchmarkLandingProps> = ({ onSelectReport }) => {
  return (
    <div className="pt-24 pb-32 bg-[#0f172a] min-h-screen md:pt-32">
      {/* Header */}
      <section className="px-6 py-20 text-center max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-full text-xs font-bold uppercase tracking-widest mb-8"
        >
          <Globe className="w-4 h-4" /> Global Intelligence
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-display font-bold text-white mb-6"
        >
          Industry <span className="text-cyan-400">Benchmarks.</span>
        </motion.h1>
        <p className="text-xl text-slate-400 mb-12">See how the world's leading companies perform and identify the gaps in your own growth trajectory.</p>
      </section>

      {/* Report Grid */}
      <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BENCHMARK_REPORTS.map((report, i) => (
          <motion.div 
            key={report.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ 
              scale: 1.03,
              y: -8,
              transition: { type: "spring", stiffness: 400, damping: 20 }
            }}
            transition={{ delay: i * 0.1 }}
            className="bg-slate-900/50 border border-slate-800 rounded-3xl overflow-hidden group cursor-pointer hover:border-cyan-500/30 transition-all flex flex-col h-[500px] relative z-0 hover:z-10 shadow-lg hover:shadow-cyan-500/10"
            onClick={() => onSelectReport(report.slug)}
          >
            <div className="h-48 overflow-hidden relative">
              <img src={report.heroImage} className="w-full h-full object-cover grayscale opacity-50 transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-80 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-6">
                <span className="px-3 py-1 bg-cyan-500 text-slate-950 text-[10px] font-bold uppercase tracking-widest rounded-lg">
                  {report.sector}
                </span>
              </div>
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <h3 className="text-2xl font-display font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors leading-tight">{report.title}</h3>
              <p className="text-slate-400 text-sm line-clamp-3 mb-8 flex-1">{report.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                 {report.kpis.slice(0, 2).map((kpi, idx) => (
                    <div key={idx} className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/50">
                       <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">{kpi.label}</div>
                       <div className="text-lg font-bold text-white">{kpi.value}</div>
                    </div>
                 ))}
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-slate-800 mt-auto">
                <span className="text-xs text-cyan-500 font-bold uppercase tracking-widest flex items-center gap-2">Read Full Report <ArrowRight className="w-3 h-3" /></span>
                <FileText className="w-5 h-5 text-slate-600 group-hover:text-cyan-400 transition-colors" />
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Featured CTA */}
      <section className="max-w-7xl mx-auto px-6 mt-32">
         <div className="bg-slate-900 border border-slate-800 rounded-[3rem] p-12 md:p-20 flex flex-col lg:flex-row items-center gap-12 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/10 blur-[100px] rounded-full" />
            <div className="lg:flex-1">
               <h2 className="text-4xl font-display font-bold text-white mb-6">Need a custom benchmark?</h2>
               <p className="text-slate-400 text-lg max-w-xl">
                  Enterprise users can request custom cohorts for niche industries, regional specificities, or high-frequency market segments.
               </p>
            </div>
            <div className="flex gap-4">
               <button className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-cyan-50 transition-colors">Contact Strategy</button>
               <button className="bg-slate-800 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-700 transition-all">Learn More</button>
            </div>
         </div>
      </section>
    </div>
  );
};

export default BenchmarkLanding;
