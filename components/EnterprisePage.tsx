
import React, { useState } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { 
  ShieldCheck, Lock, Globe, Users, Zap, Briefcase, 
  ArrowRight, CheckCircle2, Server, Eye, FileBadge,
  MessageSquare, Send, Quote, LayoutGrid
} from 'lucide-react';

const EnterprisePage: React.FC<{ onNavigateHome: () => void }> = ({ onNavigateHome }) => {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => setFormStatus('success'), 1500);
  };

  return (
    <div className="bg-[#0b1120] text-white pt-24 md:pt-32">
      {/* Cinematic Hero */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80" 
            className="w-full h-full object-cover opacity-20 grayscale"
            alt="Enterprise Building"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b1120] via-transparent to-[#0b1120]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.1)_0%,transparent_70%)]" />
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

        <div className="relative z-10 text-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="mb-10 w-24 h-24 bg-cyan-500/10 border border-cyan-500/30 rounded-[2.5rem] flex items-center justify-center text-cyan-400 mx-auto shadow-[0_0_50px_rgba(6,182,212,0.2)]">
              <ShieldCheck className="w-12 h-12" />
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-10">
              <Briefcase className="w-4 h-4" /> Enterprise Grade Intelligence
            </div>
            <h1 className="text-6xl md:text-9xl font-display font-bold mb-8 leading-[0.8] tracking-tighter">
              Data Governance <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">At Scale.</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-medium">
              Deploy VisionGrid AI across your global organization with enterprise-level security, role-based access control, and dedicated private instances.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="#quote" className="bg-white text-slate-950 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-cyan-50 transition-all shadow-2xl shadow-cyan-500/20">
                Request Custom Quote
              </a>
              <button onClick={onNavigateHome} className="bg-slate-900 border border-slate-700 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center gap-2">
                Watch Platform Demo <Zap className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default EnterprisePage;
