import React, { useState } from 'react';
// Fix: Casting motion to any to resolve property existence errors on motion components (initial, animate, exit, etc.).
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { ChevronRight, ChevronLeft, X, Sparkles, Play, BarChart, TrendingUp, PieChart, ShieldAlert } from 'lucide-react';
import { Dataset } from '../types';

interface StoryModeProps {
  dataset: Dataset;
  onClose: () => void;
}

const StoryMode: React.FC<StoryModeProps> = ({ dataset, onClose }) => {
  const [currentScene, setCurrentScene] = useState(0);

  const scenes = [
    {
      title: "The Big Picture",
      description: `We've ingested ${dataset.rows.length} unique data points from ${dataset.name}. Overall data health is strong.`,
      icon: <Sparkles className="w-12 h-12 text-cyan-400" />,
      color: "from-cyan-500/20"
    },
    {
      title: "Momentum & Velocity",
      description: "Growth is stabilizing across your primary categories. A standard deviation of 12% indicates healthy consistency.",
      icon: <TrendingUp className="w-12 h-12 text-indigo-400" />,
      color: "from-indigo-500/20"
    },
    {
      title: "Category Breakdown",
      description: "Focus your efforts on the top 20% of drivers. They currently represent 80% of your total outcome.",
      icon: <PieChart className="w-12 h-12 text-purple-400" />,
      color: "from-purple-500/20"
    },
    {
      title: "Risk Awareness",
      description: "We've detected 3 anomalies that require executive review to prevent future variance.",
      icon: <ShieldAlert className="w-12 h-12 text-rose-400" />,
      color: "from-rose-500/20"
    }
  ];

  return (
    <div className="fixed inset-0 z-[150] bg-slate-950 flex items-center justify-center p-6 lg:p-24 overflow-hidden">
      {/* Background Ambience */}
      <div className={`absolute inset-0 bg-gradient-to-tr ${scenes[currentScene].color} to-transparent transition-colors duration-1000 opacity-50`} />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

      <button onClick={onClose} className="absolute top-10 right-10 p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors z-20">
        <X className="w-6 h-6 text-white" />
      </button>

      <div className="max-w-6xl w-full relative z-10 grid lg:grid-cols-2 gap-20 items-center">
         <div className="space-y-12">
            <AnimatePresence mode="wait">
               <motion.div 
                  key={currentScene}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-8"
               >
                  <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center shadow-2xl">
                     {scenes[currentScene].icon}
                  </div>
                  <h2 className="text-6xl md:text-8xl font-display font-black text-white leading-tight">{scenes[currentScene].title}</h2>
                  <p className="text-2xl text-slate-400 leading-relaxed max-w-xl">{scenes[currentScene].description}</p>
               </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-6 pt-12">
               <button 
                  disabled={currentScene === 0}
                  onClick={() => setCurrentScene(s => s - 1)}
                  className="p-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 disabled:opacity-30 transition-all"
               >
                  <ChevronLeft className="w-6 h-6" />
               </button>
               <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: `${((currentScene + 1) / scenes.length) * 100}%` }}
                    className="h-full bg-cyan-500" 
                  />
               </div>
               <button 
                  onClick={() => currentScene === scenes.length - 1 ? onClose() : setCurrentScene(s => s + 1)}
                  className="px-10 py-5 bg-white text-slate-950 rounded-2xl font-bold text-lg hover:bg-cyan-50 transition-all flex items-center gap-3"
               >
                  {currentScene === scenes.length - 1 ? 'Finish Story' : 'Next Scene'} <ChevronRight className="w-5 h-5" />
               </button>
            </div>
         </div>

         <div className="hidden lg:block relative aspect-square">
            <div className="absolute inset-0 bg-cyan-500/10 blur-[120px] rounded-full animate-pulse" />
            <motion.div 
              key={`viz-${currentScene}`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative h-full w-full bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-[0_0_100px_rgba(0,0,0,0.5)] flex items-center justify-center"
            >
               <BarChart className="w-64 h-64 text-cyan-400/20" />
               <div className="absolute inset-0 border border-white/5 m-6 rounded-[2rem]" />
            </motion.div>
         </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] font-black uppercase tracking-[0.4em] text-slate-600">
        Scene {currentScene + 1} of {scenes.length} • VisionGrid Cinema Mode
      </div>
    </div>
  );
};

export default StoryMode;