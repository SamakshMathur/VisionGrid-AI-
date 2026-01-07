import React from 'react';
// Fix: Casting motion to any to resolve property 'initial', 'whileInView', etc. errors
import { motion as m } from 'framer-motion';
const motion = m as any;
import { FileSpreadsheet, Sparkles, X, Check, Timer, BrainCircuit } from 'lucide-react';

const OldVsNewSection: React.FC = () => {
  return (
    <section className="py-32 px-6 relative overflow-hidden bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Evolution of Intelligence</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">Don't let legacy tools slow down your modern ambition.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-20 items-stretch">
          {/* Old Way */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group relative p-10 rounded-3xl bg-slate-900 border border-slate-800 transition-all duration-500 hover:border-red-900/30"
          >
            <div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/5 transition-colors duration-500 rounded-3xl" />
            
            <div className="flex items-center gap-5 mb-8">
              <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center group-hover:scale-95 transition-transform">
                <FileSpreadsheet className="text-slate-500 w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-300">The Old Way</h3>
                <p className="text-sm text-slate-500">Manual & Static</p>
              </div>
            </div>
            
            <div className="space-y-6">
              {[
                { text: 'Manual data cleaning & formatting', sub: 'Hours wasted' },
                { text: 'Static rows and columns', sub: 'Hard to read' },
                { text: 'Zero predictive capability', sub: 'Reactive only' },
                { text: 'Requires data science team', sub: 'High cost' }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 opacity-60 group-hover:opacity-100 transition-opacity">
                  <div className="mt-1 min-w-[20px] h-5 rounded-full border border-red-900/50 flex items-center justify-center text-red-500">
                    <X className="w-3 h-3" />
                  </div>
                  <div>
                    <p className="text-slate-300 font-medium">{item.text}</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wide mt-0.5">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* InsightX Way */}
          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="relative p-10 rounded-3xl bg-slate-900 border border-cyan-500/30 shadow-2xl shadow-cyan-900/20 group overflow-hidden"
          >
             {/* Animated Gradient Border Effect */}
             <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/5 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
             <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/20 blur-[60px] rounded-full group-hover:bg-cyan-400/30 transition-colors" />

            <div className="relative z-10">
                <div className="flex items-center gap-5 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:scale-105 transition-transform duration-300">
                    <Sparkles className="text-white w-8 h-8" />
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-white">The VisionGrid Way</h3>
                    <p className="text-sm text-cyan-400 font-medium">Automated & Intelligent</p>
                </div>
                </div>
                
                <div className="space-y-6">
                {[
                    { text: 'Instant Ingestion & Structure', sub: '0s wait time', icon: Timer },
                    { text: 'Dynamic Visualization Engine', sub: 'Auto-generated charts', icon: BrainCircuit },
                    { text: 'AI-Driven Narratives', sub: 'Audio reports', icon: Sparkles },
                    { text: 'Proactive Anomaly Detection', sub: 'Stay ahead', icon: Check }
                ].map((item, i) => (
                    <motion.div 
                        key={i} 
                        initial={{ x: 20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + (i * 0.1) }}
                        className="flex items-start gap-4"
                    >
                    <div className="mt-1 min-w-[20px] h-5 rounded-full bg-cyan-500 flex items-center justify-center text-white shadow-lg shadow-cyan-500/40">
                        <Check className="w-3 h-3" />
                    </div>
                    <div>
                        <p className="text-white font-semibold">{item.text}</p>
                        <p className="text-xs text-cyan-200/70 uppercase tracking-wide mt-0.5">{item.sub}</p>
                    </div>
                    </motion.div>
                ))}
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default OldVsNewSection;