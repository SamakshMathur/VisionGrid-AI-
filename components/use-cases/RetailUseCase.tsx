
import React, { useRef, useState, useEffect } from 'react';
import { motion as m } from 'framer-motion';
const motion = m as any;
import { 
  ShoppingBag, Truck, Box, Zap, ArrowRight, CheckCircle2, 
  Package, Users, TrendingUp, AlertCircle, ShoppingCart,
  Globe, BarChart, HardDrive, ShieldCheck, MapPin, 
  Layers, Database, PieChart, PlayCircle, Mic, LayoutGrid
} from 'lucide-react';
import { BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const inventoryData = [
  { item: 'Apparel', current: 120, target: 80, health: 'Overstock' },
  { item: 'Electronics', current: 15, target: 45, health: 'At Risk' },
  { item: 'Home', current: 55, target: 50, health: 'Optimal' },
  { item: 'Beauty', current: 90, target: 85, health: 'Optimal' },
];

export default function RetailUseCase({ onStart }: { onStart: () => void }) {
  const chartRef = useRef<HTMLDivElement>(null);
  const [isMeasured, setIsMeasured] = useState(false);

  useEffect(() => {
    if (!chartRef.current) return;
    const obs = new ResizeObserver(e => {
       if (e[0].contentRect.width > 0) setIsMeasured(true);
    });
    obs.observe(chartRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="bg-[#f8fafc] text-slate-900 selection:bg-orange-100">
      {/* 1. CINEMATIC HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 bg-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.08)_0%,transparent_70%)]" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay" />
        </div>

        {/* Brand Header */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 flex items-center gap-3 opacity-60">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-orange-700 rounded-lg flex items-center justify-center shadow-lg">
                <LayoutGrid className="text-white w-4 h-4" />
            </div>
            <span className="text-lg font-display font-bold tracking-tighter text-slate-900">
                VisionGrid <span className="text-orange-500">AI</span>
            </span>
        </div>

        <div className="relative z-10 text-center max-w-6xl">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
            <div className="mb-10 w-20 h-20 bg-orange-500/10 border border-orange-500/30 rounded-3xl flex items-center justify-center text-orange-600 mx-auto shadow-[0_0_50px_rgba(249,115,22,0.15)]">
              <ShoppingBag className="w-10 h-10" />
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 text-orange-600 text-[10px] font-black uppercase tracking-[0.3em] mb-10">
              <Package className="w-4 h-4" /> Predictive Commerce Core
            </div>
            <h1 className="text-6xl md:text-[9rem] font-display font-black mb-8 leading-[0.85] tracking-tighter text-slate-900">
              Retail <br/> <span className="text-orange-500 italic font-light">at Scale.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
              Eliminate stock-outs and capture abandoned revenue. Transform fragmented transaction logs into an automated supply chain strategy.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button onClick={onStart} className="bg-slate-950 text-white px-12 py-5 rounded-[2rem] font-black uppercase tracking-widest text-sm hover:bg-orange-600 transition-all shadow-2xl hover:scale-105 active:scale-95">
                Optimize Inventory Free
              </button>
              <button className="bg-white border border-slate-200 px-12 py-5 rounded-[2rem] font-black uppercase tracking-widest text-sm hover:bg-slate-50 transition-all flex items-center gap-2 group">
                Watch Demo Film <PlayCircle className="w-5 h-5 text-orange-500 group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
