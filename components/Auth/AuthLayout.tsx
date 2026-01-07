
import React from 'react';
import { motion as m } from 'framer-motion';
const motion = m as any;
import { ShieldCheck, LayoutGrid, Zap } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full animate-blob" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-indigo-600/10 blur-[150px] rounded-full animate-blob" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="flex flex-col items-center text-center mb-10">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-indigo-700 rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(6,182,212,0.3)] mb-8 group"
          >
             <LayoutGrid className="text-white w-8 h-8 group-hover:rotate-12 transition-transform" />
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl font-display font-bold text-white mb-3"
          >
            {title}
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 font-medium"
          >
            {subtitle}
          </motion.p>
        </div>

        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-900 border border-white/5 rounded-[2.5rem] p-10 shadow-2xl shadow-black relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
          {children}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex flex-col items-center gap-6"
        >
          <div className="flex items-center gap-6 opacity-30 grayscale">
             <div className="flex items-center gap-2">
               <ShieldCheck className="w-4 h-4" />
               <span className="text-[10px] font-mono font-bold uppercase tracking-widest">AES-256</span>
             </div>
             <div className="flex items-center gap-2">
               <Zap className="w-4 h-4" />
               <span className="text-[10px] font-mono font-bold uppercase tracking-widest">TLS 1.3</span>
             </div>
          </div>
          <p className="text-[10px] text-slate-700 font-black uppercase tracking-[0.4em]">VisionGrid Authorization Node 2.4</p>
        </motion.div>
      </div>
    </div>
  );
};
