
import React from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { 
  ArrowLeft, Database, Brain, Zap, ShieldCheck, 
  Terminal, Layers, Cpu, Server, Activity, 
  Target, Globe, BarChart2, ChevronRight, Lock,
  CheckCircle2, ArrowRight, Network, HardDrive, 
  Search, ShieldAlert, Fingerprint, Cloud, GitBranch,
  Timer, Gauge, ShoppingBag, LayoutGrid
} from 'lucide-react';

interface PipelinePageProps {
  onNavigateHome: () => void;
  onNavigateWhitepaper: () => void;
}

const PipelinePage: React.FC<PipelinePageProps> = ({ onNavigateHome, onNavigateWhitepaper }) => {
  return (
    <div className="bg-[#030712] min-h-screen text-white selection:bg-cyan-500/30 overflow-x-hidden">
      {/* 1. CINEMATIC HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=80" 
            className="w-full h-full object-cover opacity-10 grayscale blur-[2px]"
            alt="Data Pipeline"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-transparent to-[#030712]" />
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1], 
              opacity: [0.05, 0.15, 0.05],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-cyan-500/5 blur-[120px] rounded-full"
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

        <div className="relative z-10 text-center max-w-7xl mx-auto pt-20">
          <motion.button 
            onClick={onNavigateHome}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="group mb-12 flex items-center gap-3 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-slate-400 text-xs font-black uppercase tracking-widest hover:text-white hover:bg-white/10 transition-all mx-auto"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Return to Command Center
          </motion.button>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-10 w-24 h-24 bg-cyan-500/10 border border-cyan-500/30 rounded-[2rem] flex items-center justify-center text-cyan-400 mx-auto shadow-[0_0_50px_rgba(6,182,212,0.2)]">
              <Database className="w-12 h-12" />
            </div>
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-black uppercase tracking-[0.3em] mb-10 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
              <Zap className="w-4 h-4 animate-pulse" /> Efficiency Engine v3.0 Authoritative
            </div>
            <h1 className="text-6xl md:text-[9.5rem] font-display font-bold mb-10 leading-[0.8] tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-cyan-600">
              The Neural <br/> <span className="italic font-light">Pipeline.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-16 font-medium leading-relaxed">
              Experience the industrial-grade architecture that converges raw noise into high-fidelity executive intelligence at sub-millisecond speeds.
            </p>
            
            <div className="flex flex-wrap justify-center gap-12 border-t border-white/5 pt-16 mt-16 max-w-4xl mx-auto">
               {[
                 { label: 'Ingestion Cap', val: '12.4M', sub: 'r/s' },
                 { label: 'Neural Latency', val: '42ms', sub: 'p99' },
                 { label: 'Sync Integrity', val: '100%', sub: 'Atomic' },
                 { label: 'Data Recovery', val: 'Instant', sub: 'Rollback' }
               ].map((stat, i) => (
                 <div key={i} className="text-center group">
                    <div className="text-xs font-black text-slate-600 uppercase tracking-widest mb-2 group-hover:text-cyan-500 transition-colors">{stat.label}</div>
                    <div className="text-4xl font-display font-bold text-white group-hover:scale-110 transition-transform">{stat.val}<span className="text-xs text-slate-500 ml-1">{stat.sub}</span></div>
                 </div>
               ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PipelinePage;
