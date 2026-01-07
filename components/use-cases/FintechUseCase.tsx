
import React from 'react';
import { motion as m } from 'framer-motion';
const motion = m as any;
import { 
  CreditCard, ShieldCheck, Zap, TrendingUp, ArrowRight, CheckCircle2, 
  BarChart2, Globe, Lock, DollarSign, Activity, AlertTriangle, Briefcase, 
  Mic, Search, Fingerprint, Landmark, History, Layers, LayoutGrid
} from 'lucide-react';
import { Area, AreaChart, CartesianGrid, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function FintechUseCase({ onStart }: { onStart: () => void }) {
  return (
    <div className="bg-[#030712] text-white selection:bg-cyan-500/30">
      {/* Cinematic Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1551288049-bb1c003f27ae?auto=format&fit=crop&w=2000&q=80" 
            className="w-full h-full object-cover opacity-10 grayscale"
            alt="Fintech Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-transparent to-[#030712]" />
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-cyan-500/5 blur-[150px] rounded-full"
          />
        </div>

        {/* Brand Header */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 flex items-center gap-3 opacity-60">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-700 rounded-lg flex items-center justify-center shadow-lg">
                <LayoutGrid className="text-white w-4 h-4" />
            </div>
            <span className="text-lg font-display font-bold tracking-tighter text-white">
                VisionGrid <span className="text-cyan-400">AI</span>
            </span>
        </div>

        <div className="relative z-10 text-center max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <div className="mb-10 w-20 h-20 bg-cyan-500/10 border border-cyan-500/30 rounded-3xl flex items-center justify-center text-cyan-400 mx-auto shadow-[0_0_50px_rgba(6,182,212,0.15)]">
              <CreditCard className="w-10 h-10" />
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-black uppercase tracking-[0.3em] mb-10">
              <ShieldCheck className="w-4 h-4" /> Military-Grade Financial Intelligence
            </div>
            <h1 className="text-6xl md:text-[9rem] font-display font-bold mb-8 leading-[0.85] tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-cyan-600">
              Fintech <br/> <span className="italic font-light">Calculated.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
              Consolidate high-frequency transaction logs into narrated, executive-ready strategy. Detect fraud, manage risk, and optimize capital at the speed of neural inference.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button onClick={onStart} className="bg-white text-slate-950 px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-cyan-50 transition-all shadow-[0_0_50px_rgba(255,255,255,0.2)] hover:scale-105 active:scale-95">
                Start Free Trial
              </button>
              <button className="bg-slate-900 border border-slate-700 px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-slate-800 transition-all flex items-center gap-2 group">
                View Global Benchmarks <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. INDUSTRY STATS MARQUEE */}
      <section className="py-20 border-y border-white/5 bg-slate-900/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
           {[
             { label: 'Avg. Auth Rate', val: '94.2%', icon: CheckCircle2 },
             { label: 'Fraud Loss Rate', val: '0.12%', icon: AlertTriangle },
             { label: 'Settlement Time', val: '1.4 Days', icon: Zap },
             { label: 'Compliance Score', val: '100%', icon: ShieldCheck }
           ].map((s, i) => (
             <div key={i} className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-cyan-500 mb-2">
                  <s.icon className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{s.label}</span>
                </div>
                <div className="text-4xl font-display font-bold text-white tracking-tight">{s.val}</div>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
}
