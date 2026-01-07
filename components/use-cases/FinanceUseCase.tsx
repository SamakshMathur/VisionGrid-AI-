import React from 'react';
// Fix: Casting motion to any to resolve environmental property existence issues (initial, animate, exit, etc.)
import { motion as m } from 'framer-motion';
const motion = m as any;
import { TrendingUp, ShieldCheck, Zap, BarChart2, DollarSign, ArrowRight } from 'lucide-react';

export default function FinanceUseCase({ onStart }: { onStart: () => void }) {
  return (
    <div className="bg-[#0b1120] text-white">
      {/* Hero */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-[#0b1120] to-[#0b1120]" />
          <div className="grid grid-cols-12 grid-rows-12 gap-1 w-full h-full opacity-20">
            {Array.from({ length: 144 }).map((_, i) => (
              <motion.div 
                key={i} 
                animate={{ opacity: [0.1, 0.4, 0.1] }} 
                transition={{ duration: 3, delay: Math.random() * 3, repeat: Infinity }}
                className="bg-cyan-500/20 rounded-sm" 
              />
            ))}
          </div>
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
             <h1 className="text-6xl md:text-8xl font-display font-bold mb-6">Finance <span className="text-cyan-400">[ Engineered ]</span></h1>
             <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">High-fidelity data intelligence for fintech, banking, and hedge funds. Narrated insights for risk, revenue, and alpha.</p>
             <button onClick={onStart} className="bg-cyan-500 text-white px-10 py-5 rounded-full font-bold text-lg hover:shadow-cyan-500/40 hover:shadow-2xl transition-all">Accelerate Performance</button>
          </motion.div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl font-display font-bold mb-6">Legacy banking tools aren't built for speed.</h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">Financial data is stale the moment it's exported. Static spreadsheets miss intra-day anomalies and multi-variable correlations that drive market shifts.</p>
            <ul className="space-y-4">
              <li className="flex gap-3 text-slate-300"><ShieldCheck className="text-cyan-500 w-5 h-5" /> 40+ hours spent on monthly closing reports</li>
              <li className="flex gap-3 text-slate-300"><ShieldCheck className="text-cyan-500 w-5 h-5" /> Reactive response to fraud & churn</li>
              <li className="flex gap-3 text-slate-300"><ShieldCheck className="text-cyan-500 w-5 h-5" /> Siloed data preventing unified risk views</li>
            </ul>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><DollarSign className="w-64 h-64" /></div>
            <div className="space-y-6">
               <div className="h-2 w-1/2 bg-red-500/20 rounded-full" />
               <div className="h-2 w-3/4 bg-red-500/20 rounded-full" />
               <div className="h-2 w-1/4 bg-red-500/20 rounded-full" />
               <p className="text-xs text-red-400 uppercase tracking-widest font-bold">Detected: Systemic Inefficiency</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-32 bg-slate-950">
         <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-display font-bold mb-16 text-white">Real-Time Alpha Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
                  <div className="text-slate-500 text-xs mb-4 uppercase font-bold">Risk Exposure</div>
                  <div className="text-5xl font-display font-bold text-white mb-2">94.2%</div>
                  <div className="text-emerald-400 text-sm font-bold">Stable Range</div>
               </div>
               <div className="bg-slate-900 p-8 rounded-3xl border border-cyan-500/30 md:scale-110 shadow-2xl">
                  <div className="text-slate-500 text-xs mb-4 uppercase font-bold">Transaction Velocity</div>
                  <div className="text-5xl font-display font-bold text-cyan-400 mb-2">+12%</div>
                  <div className="text-slate-400 text-sm">Above 7D MA</div>
               </div>
               <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800">
                  <div className="text-slate-500 text-xs mb-4 uppercase font-bold">Liquidity Ratio</div>
                  <div className="text-5xl font-display font-bold text-white mb-2">1.8x</div>
                  <div className="text-slate-400 text-sm">Optimal Target</div>
               </div>
            </div>
         </div>
      </section>

      {/* AI Copilot Section */}
      <section className="py-40 bg-[#0f172a] relative overflow-hidden">
        <div className="absolute left-0 top-0 w-full h-full opacity-5 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-20 items-center">
           <div className="flex-1">
              <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl mb-8 w-fit text-cyan-400"><TrendingUp /></div>
              <h2 className="text-5xl font-display font-bold mb-6">AI Quant Support</h2>
              <p className="text-xl text-slate-400 leading-relaxed">Our copilot isn't just a chatbot—it's your automated quant researcher. Ask about LTV/CAC ratios, burn multiple trends, or detect transaction outliers instantly via voice.</p>
           </div>
           <div className="flex-1 w-full max-w-md space-y-4">
              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 text-slate-300 italic">"Identify correlation between volatility spikes and customer churn in the Asian market."</div>
              <div className="bg-cyan-600 p-6 rounded-2xl border border-cyan-500 text-white font-bold ml-12">"Analyzing correlations... Detected 0.84 Spearman coefficient. Spike detected in High Net Worth segment."</div>
           </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6">
         <div className="max-w-4xl mx-auto bg-gradient-to-tr from-cyan-600 to-blue-700 rounded-[3rem] p-16 text-center shadow-2xl shadow-cyan-900/30">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Modernize your <br/> Financial Stack.</h2>
            <button onClick={onStart} className="bg-white text-blue-700 px-12 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform flex items-center gap-3 mx-auto">Start Free Trial <ArrowRight /></button>
         </div>
      </section>
    </div>
  );
}