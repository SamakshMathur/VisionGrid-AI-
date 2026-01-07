import React from 'react';
// Fix: Casting motion to any to resolve TS errors with property existence (initial, whileInView, etc.)
import { motion as m } from 'framer-motion';
const motion = m as any;

const CinematicVideoSection = () => {
  return (
    <motion.section 
       initial={{ opacity: 0 }}
       whileInView={{ opacity: 1 }}
       viewport={{ once: true, margin: "-10%" }}
       transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
       className="relative w-full h-[600px] md:h-[800px] bg-slate-950 overflow-hidden flex flex-col items-center justify-center py-0"
    >
       {/* High-Performance Looping Video Background */}
       <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=2000&q=80"
            className="w-full h-full object-cover opacity-40 mix-blend-screen scale-105"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-network-of-lines-and-dots-17921-large.mp4" type="video/mp4" />
          </video>
          
          {/* Cinematic Overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-slate-950/80" />
       </div>

       {/* Floating Intelligence Layer (Dashboards & Insights) */}
       <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 py-[50px] md:py-[80px]">
          <div className="flex flex-col items-center">
             
             {/* Converging Data Nodes Visual Label */}
             <motion.div 
               initial={{ scale: 0.9, opacity: 0 }}
               whileInView={{ scale: 1, opacity: 1 }}
               transition={{ delay: 0.5, duration: 0.8 }}
               className="mb-12 flex items-center gap-3 px-6 py-2.5 rounded-full bg-cyan-950/30 border border-cyan-500/20 backdrop-blur-2xl shadow-[0_0_50px_rgba(6,182,212,0.1)]"
             >
                <div className="flex gap-1.5 items-end h-3">
                   <motion.span animate={{ height: [4, 12, 4] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-1 bg-cyan-400 rounded-full" />
                   <motion.span animate={{ height: [12, 6, 12] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-1 bg-cyan-400 rounded-full" />
                   <motion.span animate={{ height: [6, 10, 6] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-1 bg-cyan-400 rounded-full" />
                </div>
                <span className="text-cyan-200 text-[10px] font-black tracking-[0.3em] uppercase">Neural Signal Convergence</span>
             </motion.div>

             {/* Insight Grid */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full max-w-6xl">
                {[
                   { label: "Market Momentum", val: "↑ 24.8%", sub: "Aggregated Signal", color: "text-emerald-400", delay: 0.2 },
                   { label: "Anomaly Coverage", val: "99.9%", sub: "Automated Scans", color: "text-cyan-400", delay: 0.4 },
                   { label: "Actionable Alpha", val: "High", sub: "Strategic Priority", color: "text-indigo-400", delay: 0.6 }
                ].map((card, i) => (
                   <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: card.delay, duration: 0.8 }}
                      className="bg-slate-900/40 backdrop-blur-xl border border-white/5 p-8 rounded-3xl hover:bg-slate-800/60 transition-all duration-500 group relative overflow-hidden"
                   >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      {/* Decorative Node */}
                      <div className="absolute -top-1 -right-1 w-12 h-12 bg-cyan-500/10 blur-xl rounded-full" />
                      
                      <div className="relative z-10">
                         <div className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">{card.label}</div>
                         <div className={`text-5xl font-display font-bold ${card.color} mb-2 tracking-tighter group-hover:scale-105 transition-transform origin-left`}>
                            {card.val}
                         </div>
                         <div className="text-sm text-slate-400 font-medium">{card.sub}</div>
                      </div>
                   </motion.div>
                ))}
             </div>

             {/* Central Message */}
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.8, duration: 1 }}
               className="mt-16 text-center"
             >
                <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
                   VisionGrid AI converges raw data points into clear, strategic narratives. 
                   <span className="text-white"> No gaps. No noise. Just intelligence.</span>
                </p>
             </motion.div>

          </div>
       </div>
    </motion.section>
  )
}
export default CinematicVideoSection;