
import React from 'react';
// Fix: Casting motion to any to resolve environmental property existence issues
import { motion as m } from 'framer-motion';
const motion = m as any;
import { Database, Brain, BarChart, Target, Zap, ShieldCheck, Layers, ArrowRight } from 'lucide-react';

const stages = [
  { 
    id: 1, 
    label: 'Raw Data Ingestion',
    title: 'Navigating the Chaos', 
    desc: 'We start by connecting to your fragmented data ecosystems. Whether it is unstructured logs, legacy spreadsheets, or high-frequency streams, our engine absorbs the complexity and prepares it for neural mapping.', 
    icon: Database,
    color: 'text-blue-400',
    img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop',
    tag: 'CHAOS'
  },
  { 
    id: 2, 
    label: 'AI Transformation Pipeline',
    title: 'Neural Alchemy', 
    desc: 'Raw inputs are fed through our transformation layer. Here, AI-driven normalization handles missing values, detects anomalies, and identifies latent correlations that traditional statistical methods miss.', 
    icon: Brain,
    color: 'text-indigo-400',
    img: 'https://images.unsplash.com/photo-1620712943543-bcc4628c71d5?q=80&w=2000&auto=format&fit=crop',
    tag: 'PROCESSING'
  },
  { 
    id: 3, 
    label: 'Structured Analytics',
    title: 'Synthesizing Clarity', 
    desc: 'Complexity is distilled into high-fidelity visual structures. Our mapping engine selects the most effective chart types to represent your data distribution, creating a cinematic dashboard that speaks to your goals.', 
    icon: BarChart,
    color: 'text-cyan-400',
    img: 'https://images.unsplash.com/photo-1551288049-bb1c003f27ae?q=80&w=2000&auto=format&fit=crop',
    tag: 'STRUCTURE'
  },
  { 
    id: 4, 
    label: 'Executive Decision Readiness',
    title: 'Strategic Precision', 
    desc: 'The final output is a narrated, actionable story. Minimalist KPIs and high-contrast narratives provide the C-Suite with the confidence to make data-backed decisions in real-time.', 
    icon: ShieldCheck,
    color: 'text-emerald-400',
    img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2000&auto=format&fit=crop',
    tag: 'DECISION'
  }
];

const ProcessPipeline: React.FC = () => {
  return (
    <section id="pipeline" className="py-40 bg-slate-950 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-600/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-600/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mb-8"
          >
             <Zap className="w-3 h-3 text-cyan-500" /> Automated Pipeline
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-7xl font-display font-bold text-white mb-6 tracking-tight"
          >
            How We <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-500">Transform Data</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto font-medium leading-relaxed"
          >
            A precision-engineered workflow from ingestion to executive clarity.
          </motion.p>
        </div>

        <div className="space-y-48">
          {stages.map((stage, index) => (
            <motion.div 
              key={stage.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 lg:gap-24 items-center`}
            >
              {/* Content Side */}
              <div className="flex-1 space-y-8">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center ${stage.color} shadow-2xl shadow-black/50 group`}>
                    <stage.icon className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <span className="text-slate-600 font-black uppercase tracking-[0.2em] text-[10px] block">Stage 0{stage.id}</span>
                    <span className={`text-sm font-bold uppercase tracking-widest ${stage.color}`}>{stage.label}</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight">
                    {stage.title}
                  </h3>
                  <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-medium">
                    {stage.desc}
                  </p>
                </div>

                <div className="pt-4">
                  <div className="flex items-center gap-3 text-slate-500 font-bold text-xs uppercase tracking-widest group cursor-default">
                    <span className="w-8 h-px bg-slate-800 group-hover:w-12 group-hover:bg-cyan-500 transition-all" />
                    Neural Sync Active
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>

              {/* Image Side */}
              <div className="flex-1 w-full">
                <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-[0_0_80px_rgba(0,0,0,0.5)] group">
                  {/* Subtle Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/40 via-transparent to-transparent z-10" />
                  <div className="absolute inset-0 bg-slate-950/10 group-hover:bg-transparent transition-colors duration-700 z-10" />
                  
                  {/* The Image */}
                  <img 
                    loading="lazy"
                    src={stage.img} 
                    className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105" 
                    alt={stage.title} 
                  />
                  
                  {/* Glassmorphism Badge */}
                  <div className="absolute top-6 right-6 z-20 px-4 py-2 bg-slate-900/40 backdrop-blur-md border border-white/10 rounded-full flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">{stage.tag}</span>
                  </div>

                  {/* Corner Accent */}
                  <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Decorative Element */}
        <div className="mt-40 text-center">
          <div className="w-px h-24 bg-gradient-to-b from-slate-800 to-transparent mx-auto" />
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-12 text-slate-500 font-mono text-xs uppercase tracking-[0.5em]"
          >
            End of Lineage Cycle
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default ProcessPipeline;
