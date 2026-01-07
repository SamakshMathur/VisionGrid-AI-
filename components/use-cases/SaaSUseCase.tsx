
import React, { useRef, useState, useEffect } from 'react';
import { motion as m } from 'framer-motion';
const motion = m as any;
import { 
  Globe, Users, TrendingUp, Layers, RefreshCw, Zap, ArrowRight, CheckCircle2,
  MousePointer2, ShieldCheck, Activity, Brain, Server, 
  Terminal, Database, HardDrive, Layout, Code, Briefcase, Mic, LayoutGrid
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Bar, Line } from 'recharts';

export default function SaaSUseCase({ onStart }: { onStart: () => void }) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const [isMeasured, setIsMeasured] = useState(false);

  useEffect(() => {
    if (!chartContainerRef.current) return;
    const obs = new ResizeObserver(e => {
       if (e[0].contentRect.width > 0) setIsMeasured(true);
    });
    obs.observe(chartContainerRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="bg-[#030712] text-white selection:bg-indigo-500/30">
      {/* 1. CINEMATIC HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-slate-950 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=80" 
            className="w-full h-full object-cover opacity-10 grayscale"
            alt="SaaS Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-transparent to-[#030712]" />
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 80, repeat: Infinity, ease: "linear" }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1400px] h-[1400px] border border-indigo-500/5 rounded-full pointer-events-none" />
        </div>

        {/* Brand Header */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 flex items-center gap-3 opacity-60">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-lg flex items-center justify-center shadow-lg">
                <LayoutGrid className="text-white w-4 h-4" />
            </div>
            <span className="text-lg font-display font-bold tracking-tighter text-white">
                VisionGrid <span className="text-indigo-400">AI</span>
            </span>
        </div>
        
        <div className="relative z-10 text-center max-w-6xl">
           <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <div className="mb-10 w-20 h-20 bg-indigo-500/10 border border-indigo-500/30 rounded-3xl flex items-center justify-center text-indigo-400 mx-auto shadow-[0_0_50px_rgba(99,102,241,0.15)]">
                <Layers className="w-10 h-10" />
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-[10px] font-black uppercase tracking-[0.3em] mb-10">
                <RefreshCw className="w-4 h-4" /> Expansion Intelligence Protocol
              </div>
              <h1 className="text-6xl md:text-[9rem] font-display font-bold mb-8 leading-[0.8] tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-indigo-600">
                SaaS <br/> <span className="italic font-light">Orchestrated.</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
                Automate your growth loops. Detect churn signals before they result in cancellation and pinpoint LTV expansion opportunities in your usage logs.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <button onClick={onStart} className="bg-indigo-600 hover:bg-indigo-500 px-12 py-5 rounded-[2rem] font-black uppercase tracking-widest text-sm transition-all shadow-xl shadow-indigo-900/40 flex items-center gap-2 hover:scale-105 active:scale-95">
                   Build Growth Forecast <Zap className="w-5 h-5" />
                </button>
              </div>
           </motion.div>
        </div>
      </section>
    </div>
  );
}
