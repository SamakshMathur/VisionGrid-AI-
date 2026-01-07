
import React, { useEffect } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { X, Play, Info, ShieldCheck, Zap, BarChart2, MessageSquare, Volume2 } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const demoSections = [
    { title: "Ingestion", time: "0:12", icon: Zap, desc: "Atomic data buffering" },
    { title: "Neural Sync", time: "1:05", icon: ShieldCheck, desc: "Schema identification" },
    { title: "Visualization", time: "2:15", icon: BarChart2, desc: "Cinematic dashboards" },
    { title: "Narratives", time: "3:40", icon: Volume2, desc: "AI spoken intelligence" },
    { title: "Copilot", time: "4:55", icon: MessageSquare, desc: "Conversational action" }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[250] flex items-center justify-center bg-[#030712]/95 backdrop-blur-2xl p-4 md:p-8"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-7xl aspect-video bg-slate-900 rounded-[3rem] border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col md:flex-row"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-50 p-3 bg-slate-800/80 hover:bg-rose-500 text-white rounded-full transition-all hover:scale-110 active:scale-95 group"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Main Video Area */}
            <div className="flex-1 bg-black relative group">
              {/* This is a placeholder for the actual demo video */}
              <div className="absolute inset-0 flex items-center justify-center">
                 <iframe 
                    width="100%" 
                    height="100%" 
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=0&controls=0&rel=0&modestbranding=1" 
                    title="VisionGrid AI Product Demo" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    allowFullScreen
                    className="opacity-80 grayscale group-hover:grayscale-0 transition-all duration-1000"
                 ></iframe>
                 <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
                 
                 {/* Visual Overlay Scanning Effect */}
                 <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500/20 blur-sm animate-[scan_4s_linear_infinite]"></div>
              </div>
              
              <div className="absolute bottom-10 left-10 z-20 hidden md:block">
                 <div className="flex items-center gap-3 px-4 py-2 bg-slate-900/80 backdrop-blur-md rounded-xl border border-white/10">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Neural Core Streaming</span>
                 </div>
              </div>
            </div>

            {/* Sidebar Chapter Navigation */}
            <div className="w-full md:w-[320px] bg-slate-900/50 border-l border-white/5 p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-display font-bold text-white mb-2">Guided Demo</h3>
                <p className="text-xs text-slate-500 font-medium leading-relaxed mb-10">Experience the full pipeline from raw noise to strategic narratives.</p>
                
                <div className="space-y-4">
                  {demoSections.map((section, idx) => (
                    <button 
                      key={idx}
                      className="w-full flex items-center justify-between p-4 rounded-2xl bg-slate-800/30 border border-white/5 hover:border-cyan-500/30 hover:bg-slate-800/50 transition-all group text-left"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2.5 rounded-lg bg-slate-900 text-slate-500 group-hover:text-cyan-400 transition-colors">
                          <section.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-300 group-hover:text-white transition-colors">{section.title}</div>
                          <div className="text-[9px] text-slate-600 font-medium">{section.desc}</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-slate-700 group-hover:text-cyan-600 transition-colors">{section.time}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-white/5">
                <button className="w-full py-4 bg-cyan-500 text-slate-950 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-white transition-all shadow-[0_0_30px_rgba(6,182,212,0.3)]">
                  Launch Interface Now
                </button>
              </div>
            </div>
          </motion.div>
          <style>{`
            @keyframes scan {
              0% { top: 0% }
              100% { top: 100% }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DemoModal;
