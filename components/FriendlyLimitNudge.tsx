
import React from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { Sparkles, Zap, X, ArrowRight, ShieldCheck, TrendingUp } from 'lucide-react';
import { useSecurity } from '../contexts/SecurityContext';

const NUDGE_CONTENT = {
  AI_LIMIT: {
    title: "Intelligence Limit Reached (Free Bonus Applied!)",
    desc: "You've used your daily AI insights, but we've granted you a bonus action. Pro users get unlimited depth and 4x faster neural processing.",
    cta: "Unlock Unlimited Depth",
    icon: Sparkles,
    color: "from-cyan-500 to-blue-600"
  },
  DATASET_LIMIT: {
    title: "Scaling your workspace?",
    desc: "You've hit the 1-dataset limit for Starter. Upgrade to Professional to manage unlimited datasets and enable cross-source correlation.",
    cta: "Expand Workspace",
    icon: Zap,
    color: "from-indigo-500 to-purple-600"
  },
  FEATURE_PREVIEW: {
    title: "Strategic Feature Preview",
    desc: "Predictive modeling is a Pro feature. We've enabled a one-time preview for you. Upgrading unlocks full multi-variable simulations.",
    cta: "Unlock Lab Access",
    icon: TrendingUp,
    color: "from-emerald-500 to-teal-600"
  },
  NONE: null
};

const FriendlyLimitNudge: React.FC = () => {
  const { activeNudge, clearNudge, user } = useSecurity();
  const content = activeNudge !== 'NONE' ? NUDGE_CONTENT[activeNudge] : null;

  if (!content) return null;

  const Icon = content.icon;

  return (
    <AnimatePresence>
      {activeNudge !== 'NONE' && (
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[400] w-[calc(100%-3rem)] max-w-3xl"
        >
          <div className="bg-slate-900 border border-white/10 rounded-[2rem] shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col md:flex-row items-center p-2 backdrop-blur-2xl">
            <div className={`p-6 rounded-[1.5rem] bg-gradient-to-br ${content.color} flex items-center justify-center shrink-0 w-full md:w-auto`}>
               <Icon className="w-8 h-8 text-white animate-pulse" />
            </div>
            
            <div className="flex-1 px-6 py-4 md:py-2 text-center md:text-left">
               <h4 className="text-sm font-display font-bold text-white mb-1">{content.title}</h4>
               <p className="text-xs text-slate-400 font-medium leading-relaxed">{content.desc}</p>
            </div>

            <div className="flex items-center gap-3 p-4 shrink-0 w-full md:w-auto">
               <button 
                  className="flex-1 md:flex-none px-6 py-3 bg-white text-slate-950 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl whitespace-nowrap"
                  onClick={() => { /* Open upgrade modal usually */ clearNudge(); }}
               >
                  {content.cta}
               </button>
               <button 
                  onClick={clearNudge}
                  className="p-3 bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-all"
               >
                  <X className="w-4 h-4" />
               </button>
            </div>
          </div>
          
          <div className="mt-4 flex justify-center gap-6 opacity-40 grayscale pointer-events-none">
             <div className="flex items-center gap-2 text-[8px] font-bold text-slate-500 uppercase tracking-widest"><ShieldCheck className="w-3 h-3" /> Secure Transaction</div>
             <div className="flex items-center gap-2 text-[8px] font-bold text-slate-500 uppercase tracking-widest"><TrendingUp className="w-3 h-3" /> 40h/mo Saved on Pro</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FriendlyLimitNudge;
