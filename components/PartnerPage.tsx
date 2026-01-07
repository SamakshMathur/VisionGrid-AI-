
import React, { useState } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { 
  Handshake, Globe, TrendingUp, Zap, ShieldCheck, 
  Award, BarChart3, Users, MessageSquare, ArrowRight,
  CheckCircle2, FileText, Briefcase, Sparkles, LayoutGrid
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const revenueData = [
  { month: 'Month 1', silver: 1000, gold: 1500, platinum: 2000 },
  { month: 'Month 3', silver: 3500, gold: 5000, platinum: 7000 },
  { month: 'Month 6', silver: 8000, gold: 12000, platinum: 18000 },
  { month: 'Month 9', silver: 15000, gold: 24000, platinum: 35000 },
  { month: 'Month 12', silver: 25000, gold: 42000, platinum: 65000 },
];

const PartnerPage: React.FC<{ onNavigateHome: () => void }> = ({ onNavigateHome }) => {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => setFormStatus('success'), 1500);
  };

  return (
    <div className="bg-[#0b1120] text-white pt-24 md:pt-32">
      {/* Cinematic Hero */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.05)_0%,transparent_70%)]" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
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

        <div className="relative z-10 text-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-10 w-24 h-24 bg-indigo-500/10 border border-indigo-500/30 rounded-[2.5rem] flex items-center justify-center text-indigo-400 mx-auto shadow-[0_0_50px_rgba(99,102,241,0.2)]">
              <Handshake className="w-12 h-12" />
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-10">
              <Sparkles className="w-4 h-4" /> Global Ecosystem
            </div>
            <h1 className="text-6xl md:text-9xl font-display font-bold mb-8 leading-[0.8] tracking-tighter">
              Empower Intelligence. <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-500">Partner with VisionGrid.</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-medium">
              Join an elite network of agencies, tech providers, and consultants driving the data-first revolution with VisionGrid AI.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="#apply" className="bg-white text-slate-950 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-indigo-50 transition-all shadow-2xl shadow-indigo-500/20">
                Join the Program
              </a>
              <button onClick={onNavigateHome} className="bg-slate-900 border border-slate-700 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center gap-2">
                Program Details <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PartnerPage;
