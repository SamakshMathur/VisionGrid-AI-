
import React from 'react';
// Fix: Casting motion to any to resolve property access issues with initial/animate
import { motion as m } from 'framer-motion';
const motion = m as any;
import { TrendingUp, Zap, Target, ArrowRight, Sparkles, LineChart } from 'lucide-react';

export default function ForecastingUseCase({ onStart }: { onStart: () => void }) {
  return (
    <div className="bg-[#0f172a] text-white">
      {/* Hero */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 via-transparent to-transparent" />
          <svg className="absolute w-full h-full opacity-20" viewBox="0 0 1000 1000" preserveAspectRatio="none">
             <motion.path 
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 3, ease: "easeInOut" }}
                d="M 0 800 Q 250 700 500 800 T 1000 600" 
                fill="none" 
                stroke="#a855f7" 
                strokeWidth="2" 
             />
             <motion.path 
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 4, ease: "easeInOut", delay: 0.5 }}
                d="M 0 900 Q 300 850 600 900 T 1000 750" 
                fill="none" 
                stroke="#c084fc" 
                strokeWidth="1" 
                strokeDasharray="10 5"
             />
          </svg>
        </div>
        <div className="relative z-10 text-center max-w-5xl px-6">
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-bold uppercase tracking-widest mb-10">
                <Sparkles className="w-4 h-4" /> Predictive Analytics Suite
              </div>
              <h1 className="text-6xl md:text-9xl font-display font-bold mb-10 leading-[0.8] tracking-tighter">Own the <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Future state.</span></h1>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-medium">Advanced regression models and temporal neural networks that turn historical data into precise forward-looking strategies.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button onClick={onStart} className="bg-white text-slate-950 px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 transition-all shadow-2xl shadow-purple-500/20">
                  Launch Forecast
                </button>
                <button className="bg-slate-900 border border-slate-700 px-12 py-5 rounded-2xl font-bold text-xl hover:bg-slate-800 transition-all flex items-center gap-3">
                  See Methodology <LineChart className="w-5 h-5 text-purple-400" />
                </button>
              </div>
           </motion.div>
        </div>
      </section>

      {/* Pillars of Prediction */}
      <section className="py-40 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
           {[
             { title: "Temporal Stability", desc: "Our models account for seasonality, holidays, and cyclical patterns specific to your sector.", icon: TrendingUp },
             { title: "Confidence Intervals", desc: "Don't just get a number. Understand the variance and probability spectrum of every projection.", icon: Target },
             { title: "Dynamic Simulation", desc: "Adjust input parameters and see the cascaded effects across your entire model in real-time.", icon: Zap }
           ].map((item, i) => (
             <div key={i} className="p-10 bg-slate-900 border border-slate-800 rounded-[2.5rem] group hover:border-purple-500/30 transition-all">
                <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-purple-400 mb-8 group-hover:bg-purple-500 group-hover:text-white transition-all">
                   <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 text-center px-6">
         <h2 className="text-5xl font-display font-bold mb-12">Stop guessing. Start knowing.</h2>
         <button onClick={onStart} className="bg-purple-600 text-white px-12 py-5 rounded-full font-bold text-lg hover:bg-purple-500 transition-all shadow-xl shadow-purple-900/40">Secure Your Projection Seat</button>
      </section>
    </div>
  );
}
