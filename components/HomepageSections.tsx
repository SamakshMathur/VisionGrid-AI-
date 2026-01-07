
import React, { useState, useRef } from 'react';
// Fix: Use any cast to motion components to bypass environmental TS property errors.
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { 
  Star, Zap, BarChart2, CheckCircle2, 
  ArrowRight, Brain, MessageSquare, 
  ShieldCheck, Globe, Server, TrendingUp, Cpu, 
  Play, BookOpen, Video, GraduationCap, FileText,
  Target, Activity, Layers, Sparkles, Lock, DollarSign,
  Clock, Target as DecisionTarget, Shield, Eye, Database,
  ArrowUpRight, ShoppingBag, Briefcase, Users, CreditCard, Stethoscope, Factory
} from 'lucide-react';

// --- SECTION 1: Logo Marquee ---
export const LogoMarquee = () => {
  const logos = [
    { name: "FinTech Global", icon: Globe },
    { name: "RetailNow", icon: ShoppingBag },
    { name: "SaaSLink", icon: Layers },
    { name: "HealthStack", icon: Activity },
    { name: "AutoCorp", icon: Factory },
    { name: "QuantEdge", icon: TrendingUp },
  ];

  return (
    <section className="py-20 bg-[#030712] border-y border-white/5 overflow-hidden">
      <div className="flex gap-20 animate-marquee whitespace-nowrap px-10">
        {[...logos, ...logos].map((l, i) => (
          <div key={i} className="flex items-center gap-3 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-default">
            <l.icon className="w-6 h-6 text-white" />
            <span className="text-xl font-display font-bold text-white tracking-tighter">{l.name}</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
};

// --- SECTION 2: Testimonials ---
export const CinematicTestimonials = () => {
  const testimonials = [
    { name: "Sarah Jenkins", role: "Strategic Lead", company: "FinTech Global", text: "VisionGrid reduced our quarter-end closing cycle by 94%. We've replaced three siloed tools with one strategic core.", metric: "400+ Manual Hours Saved" },
    { name: "Marcus Chen", role: "CFO", company: "GrowthScale", text: "The revenue leak detection alone paid for our enterprise license in the first 48 hours. It's a non-negotiable part of our stack now.", metric: "$240k Revenue Leak Fixed" },
    { name: "Elena Rodriguez", role: "Product Manager", company: "StreamLine", text: "Decision speed is our primary competitive advantage. VisionGrid narrates the truth of our data before the board meeting starts.", metric: "2x Faster Decision Velocity" }
  ];

  return (
    <section className="py-40 bg-[#030712] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight">Verified <br/><span className="text-cyan-400">Business Impact.</span></h2>
        </div>
        <div className="flex gap-8 overflow-x-auto pb-12 custom-scrollbar-hide snap-x no-scrollbar">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="min-w-[320px] md:min-w-[500px] bg-slate-900/40 border border-white/5 p-12 rounded-[2.5rem] snap-center backdrop-blur-xl relative group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5"><Layers className="w-32 h-32" /></div>
              <div className="flex gap-1 mb-8">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-cyan-400 text-cyan-400" />)}
              </div>
              <p className="text-2xl text-slate-300 mb-12 leading-relaxed font-medium">"{t.text}"</p>
              <div className="flex items-center gap-5 mb-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold text-2xl shadow-xl">{t.name[0]}</div>
                <div>
                  <div className="text-white font-bold text-lg">{t.name}</div>
                  <div className="text-slate-500 text-xs font-black uppercase tracking-[0.2em] mt-1">{t.role} @ {t.company}</div>
                </div>
              </div>
              <div className="pt-8 border-t border-white/5 flex justify-between items-center">
                 <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Verified ROI</span>
                 <span className="text-xl font-display font-bold text-cyan-400 group-hover:scale-110 transition-transform">{t.metric}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- SECTION 3: Value Matrix ---
export const AIFeaturesShowcase = () => {
  const features = [
    { title: "Capture Revenue Leaks", icon: DollarSign, desc: "Identify underperforming segments and money leakage instantly. Move from passive monitoring to active value capture." },
    { title: "Reduce Analysis Time by 90%", icon: Clock, desc: "Eliminate manual data cleaning and formatting. Let your team focus on strategy while AI handles the technical execution." },
    { title: "Replace Tool Fragmentation", icon: DecisionTarget, desc: "Consolidate your stack. One authoritative core for ingestion, cleaning, visualization, and board-ready reporting." }
  ];

  return (
    <section id="features" className="py-32 bg-[#030712]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10">
          {features.map((f, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.02 }}
              className="bg-slate-900/30 border border-white/5 p-12 rounded-[3rem] hover:border-cyan-500/30 transition-all group relative overflow-hidden backdrop-blur-sm shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="w-20 h-20 rounded-2xl bg-slate-800/50 border border-white/5 flex items-center justify-center mb-10 group-hover:bg-cyan-500/10 group-hover:border-cyan-500/20 group-hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] transition-all duration-500">
                <f.icon className="w-10 h-10 text-slate-400 group-hover:text-cyan-400 transition-colors" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-6 group-hover:text-cyan-50 transition-colors">{f.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium group-hover:text-slate-400 transition-colors">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- SECTION 4: Transformation Slider ---
export const TransformationSlider = () => {
  const [percent, setPercent] = useState(50);
  return (
    <section className="py-40 bg-[#030712] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">Raw Noise to <br/><span className="text-cyan-400">Strategic Signal.</span></h2>
          <p className="text-lg text-slate-400 leading-relaxed mb-10 font-medium">VisionGrid AI implements a non-destructive neural filter that handles the complexity of real-world datasets instantly.</p>
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-cyan-400 font-bold text-sm uppercase tracking-widest">
              <CheckCircle2 className="w-5 h-5" /> Automated Null Removal
            </div>
            <div className="flex items-center gap-4 text-cyan-400 font-bold text-sm uppercase tracking-widest">
              <CheckCircle2 className="w-5 h-5" /> Outlier Detection
            </div>
            <div className="flex items-center gap-4 text-cyan-400 font-bold text-sm uppercase tracking-widest">
              <CheckCircle2 className="w-5 h-5" /> Dimensional Normalization
            </div>
          </div>
        </div>
        <div className="relative aspect-video rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl bg-slate-950 group">
          <div className="absolute inset-0 flex items-center justify-center grayscale opacity-10">
             <Database className="w-64 h-64" />
          </div>
          <div className="absolute inset-0 z-10 flex">
             <div className="h-full bg-slate-900 border-r border-cyan-500/50 relative overflow-hidden" style={{ width: `${percent}%` }}>
                <div className="absolute top-4 left-4 px-3 py-1 bg-slate-950/80 rounded-lg border border-white/10 text-[10px] font-black uppercase text-slate-500 tracking-widest">Raw Buffer</div>
                <div className="p-10 space-y-4 opacity-30">
                  {[...Array(8)].map((_, i) => <div key={i} className="h-2 bg-slate-700 rounded-full" style={{ width: `${60 + Math.random() * 40}%` }} />)}
                </div>
             </div>
             <div className="flex-1 relative overflow-hidden bg-slate-900/40 backdrop-blur-xl">
                <div className="absolute top-4 right-4 px-3 py-1 bg-cyan-500/10 rounded-lg border border-cyan-500/30 text-[10px] font-black uppercase text-cyan-400 tracking-widest">Neural Optimized</div>
                <div className="p-10 space-y-4">
                  {[...Array(8)].map((_, i) => <div key={i} className="h-2 bg-cyan-500/30 rounded-full" style={{ width: `${40 + Math.random() * 60}%` }} />)}
                </div>
             </div>
          </div>
          <input 
            type="range" min="0" max="100" value={percent} onChange={(e) => setPercent(parseInt(e.target.value))}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 w-1/2 accent-cyan-500 h-1 bg-slate-800 rounded-full appearance-none cursor-pointer"
          />
        </div>
      </div>
    </section>
  );
};

// --- SECTION 5: Industry Carousel ---
export const IndustryCarousel = ({ onSelectUseCase }: { onSelectUseCase: (id: string) => void }) => {
  const industries = [
    { id: 'fintech', title: "Fintech", icon: CreditCard, color: "text-cyan-400" },
    { id: 'retail', title: "Retail", icon: ShoppingBag, color: "text-orange-400" },
    { id: 'saas', title: "SaaS", icon: Layers, color: "text-indigo-400" },
    { id: 'healthcare', title: "Healthcare", icon: Stethoscope, color: "text-emerald-400" },
    { id: 'manufacturing', title: "Manufacturing", icon: Factory, color: "text-amber-400" },
  ];

  return (
    <section className="py-40 bg-[#030712]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-4xl md:text-6xl font-display font-bold text-white mb-20">Adapts to your <span className="text-cyan-400">Vertical.</span></h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {industries.map((ind, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -10 }}
              onClick={() => onSelectUseCase(ind.id)}
              className="bg-slate-900/40 border border-white/5 p-8 rounded-[2.5rem] hover:border-cyan-500/30 transition-all text-center cursor-pointer group shadow-xl"
            >
              <div className={`w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto mb-6 group-hover:bg-cyan-500/10 transition-all ${ind.color}`}>
                <ind.icon className="w-7 h-7" />
              </div>
              <h4 className="font-bold text-white mb-2 tracking-tight">{ind.title}</h4>
              <button className="text-[10px] font-black uppercase text-slate-500 group-hover:text-cyan-400 transition-colors tracking-widest">View Strategy →</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- SECTION 6: Performance Metrics ---
export const PerformanceMetrics = () => {
  const metrics = [
    { label: "Processing Speed", val: "12.4M", sub: "Rows per sec" },
    { label: "Data Quality Increase", val: "94%", sub: "Avg per dataset" },
    { label: "Insights Produced", val: "8.2M", sub: "Decision points" },
    { label: "Time Recaptured", val: "40h", sub: "Per user/week" },
  ];

  return (
    <section className="py-40 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
        {metrics.map((m, i) => (
          <div key={i}>
            <div className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] mb-4">{m.label}</div>
            <div className="text-6xl font-display font-bold text-white mb-2 tracking-tighter">{m.val}</div>
            <div className="text-xs text-cyan-400 font-bold uppercase tracking-widest">{m.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

// --- SECTION 7: Interactive Chat Demo ---
export const InteractiveChatDemo = () => {
  return (
    <section className="py-40 bg-[#030712] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
        <div className="space-y-8">
           <h2 className="text-4xl md:text-6xl font-display font-bold text-white">Conversational <br/><span className="text-indigo-400">Data Science.</span></h2>
           <p className="text-xl text-slate-400 leading-relaxed font-medium">VisionGrid's AI Copilot is more than a chatbot. It's a technical partner that can perform complex transformations and generate board-ready reports in real-time.</p>
           <ul className="space-y-4">
              {["Ask about revenue leaks", "Trigger complex SQL cleaning", "Generate executive spoken summaries"].map((li, i) => (
                <li key={i} className="flex items-center gap-4 text-slate-300 font-bold text-sm">
                   <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_#6366f1]" /> {li}
                </li>
              ))}
           </ul>
        </div>
        <div className="bg-slate-900 border border-white/5 rounded-[3rem] p-10 shadow-2xl relative">
           <div className="space-y-6">
              <div className="flex gap-4">
                 <div className="w-8 h-8 rounded bg-slate-800 shrink-0" />
                 <div className="bg-slate-800 p-4 rounded-2xl rounded-tl-none text-sm text-slate-300">"Identify all revenue anomalies in the APAC region from the last 24 hours."</div>
              </div>
              <div className="flex gap-4">
                 <div className="w-8 h-8 rounded bg-indigo-600 shrink-0 flex items-center justify-center font-bold text-[10px]">AI</div>
                 <div className="bg-indigo-600/10 border border-indigo-500/20 p-6 rounded-2xl rounded-tl-none text-sm text-slate-100">
                    <p className="mb-4"><strong>Scan Complete.</strong> Detected 3 high-variance spikes in Tokyo and Seoul nodes.</p>
                    <div className="h-24 bg-slate-950/60 rounded-xl border border-white/5 p-4 flex items-end gap-1">
                       {[...Array(12)].map((_, i) => <div key={i} className="flex-1 bg-indigo-500/40 rounded-t" style={{ height: `${20 + Math.random() * 80}%` }} />)}
                    </div>
                    <button className="mt-4 text-[10px] font-black uppercase text-indigo-400 hover:text-indigo-300 transition-colors">Generate Action Plan →</button>
                 </div>
              </div>
           </div>
           <div className="mt-8 bg-slate-950 p-4 rounded-2xl border border-white/5 flex items-center justify-between">
              <span className="text-slate-600 text-xs font-medium italic">Type your request...</span>
              <Zap className="w-4 h-4 text-indigo-500" />
           </div>
        </div>
      </div>
    </section>
  );
};

// --- SECTION 8: Security Section ---
export const SecuritySection = () => {
  return (
    <section className="py-40 bg-[#030712] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <div className="text-center max-w-3xl mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full text-[10px] font-black uppercase mb-8 tracking-widest">
            <Lock className="w-3 h-3" /> Military-Grade Security
          </div>
          <h2 className="text-4xl md:text-7xl font-display font-bold text-white mb-8 tracking-tight">Your data remains <span className="text-emerald-400">your data.</span></h2>
          <p className="text-xl text-slate-400 font-medium">VisionGrid is built on a zero-trust architecture. We process intelligence without permanent residency, ensuring total compliance for sensitive industries.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 w-full">
          {[
            { icon: ShieldCheck, title: "AES-256 GCM", desc: "Data is encrypted at rest and in transit using the same protocols used by the Department of Defense." },
            { icon: Eye, title: "No PII Access", desc: "Our neural core is designed to process statistical variance without ever touching personal identifiers." },
            { icon: Globe, title: "Data Residency", desc: "Deploy private instances in any major cloud region to satisfy local sovereignty requirements." }
          ].map((s, i) => (
            <div key={i} className="p-10 rounded-[2.5rem] bg-slate-900/30 border border-white/5 hover:border-emerald-500/30 transition-all text-center">
               <s.icon className="w-10 h-10 text-emerald-400 mx-auto mb-8" />
               <h4 className="text-xl font-bold text-white mb-4">{s.title}</h4>
               <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- SECTION 9: Final CTA ---
export const FinalCTA = ({ onWatchDemo }: { onWatchDemo: () => void }) => {
  return (
    <section className="py-60 bg-[#030712] relative overflow-hidden text-center px-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.1)_0%,transparent_70%)] pointer-events-none" />
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
        <h2 className="text-5xl md:text-9xl font-display font-bold text-white mb-12 leading-[0.8] tracking-tighter">Accelerate <br/> <span className="text-cyan-400">Everything.</span></h2>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <button className="px-12 py-6 bg-white text-slate-950 rounded-[2rem] font-black text-xl hover:scale-105 transition-transform shadow-[0_0_50px_rgba(255,255,255,0.2)]">Start Ingesting Free</button>
          <button onClick={onWatchDemo} className="px-12 py-6 bg-slate-900 border border-white/10 text-white rounded-[2rem] font-black text-xl hover:bg-slate-800 transition-all flex items-center gap-4 justify-center">
            Watch Full Pipeline <Play className="w-6 h-6 fill-current" />
          </button>
        </div>
        <p className="mt-12 text-slate-600 font-bold text-xs uppercase tracking-[0.4em]">Zero credit card required • Secure instant setup</p>
      </motion.div>
    </section>
  );
};
