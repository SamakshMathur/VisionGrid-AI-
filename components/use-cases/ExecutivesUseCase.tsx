import React from 'react';
import { motion as m } from 'framer-motion';
const motion = m as any;
import { 
  Briefcase, TrendingUp, ShieldCheck, Zap, ArrowRight, BarChart2,
  FileText, Mic, Target, Globe, Landmark, Layout, Eye, History,
  Database, HardDrive, Layers, Activity, ChevronRight, Gavel,
  CheckCircle2
} from 'lucide-react';

export default function ExecutivesUseCase({ onStart }: { onStart: () => void }) {
  return (
    <div className="bg-[#030712] text-white selection:bg-cyan-500/30">
      {/* 1. CINEMATIC HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-[#030712] px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80" 
            className="w-full h-full object-cover opacity-10 grayscale"
            alt="Executive Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-transparent to-[#030712]" />
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,rgba(6,182,212,0.15)_0%,transparent_50%)]" />
          <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_left,rgba(99,102,241,0.1)_0%,transparent_50%)]" />
        </div>

        <div className="relative z-10 text-center max-w-6xl">
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <div className="text-cyan-400 text-[10px] font-black uppercase tracking-[0.4em] mb-10">Board-Ready Intelligence Core</div>
              <h1 className="text-6xl md:text-[9rem] font-display font-bold mb-10 leading-[0.8] tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-cyan-500">
                Vision <br/> <span className="italic font-light">Unfiltered.</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
                Clear, high-level narratives for the C-Suite. No raw spreadsheets. Just the drivers, patterns, and risks that define your EBITDA.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button onClick={onStart} className="bg-white text-slate-950 px-14 py-6 rounded-[2rem] font-black uppercase tracking-widest text-sm hover:bg-cyan-50 transition-all shadow-[0_0_50px_rgba(255,255,255,0.15)] hover:scale-105 active:scale-95">
                  Launch Command Center
                </button>
                <button className="bg-slate-900 border border-slate-700 px-14 py-6 rounded-[2rem] font-black uppercase tracking-widest text-sm hover:bg-slate-800 transition-all flex items-center gap-3 active:scale-95">
                  Request Board Brief <FileText className="w-5 h-5 text-cyan-400" />
                </button>
              </div>
           </motion.div>
        </div>
      </section>

      {/* 2. STRATEGIC BANNER */}
      <section className="py-20 border-y border-white/5 bg-slate-900/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
           {[
             { label: 'EBITDA Visibility', val: '100%', icon: ShieldCheck },
             { label: 'Decision Velocity', val: '2.4s', icon: Zap },
             { label: 'Audit Compliance', val: 'Verified', icon: Gavel },
             { label: 'Market Parity', val: '+12%', icon: TrendingUp }
           ].map((s, i) => (
             <div key={i} className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-cyan-500 mb-2">
                  <s.icon className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{s.label}</span>
                </div>
                <div className="text-4xl font-display font-bold text-white tracking-tight">{s.val}</div>
             </div>
           ))}
        </div>
      </section>

      {/* 3. THE PROBLEM: DECISION LATENCY */}
      <section className="py-40 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
         <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">Data is <br/><span className="text-cyan-400">Obfuscating Truth.</span></h2>
            <p className="text-xl text-slate-400 leading-relaxed mb-10 font-medium">
              Most executives are buried in report sprawl. They receive hundreds of charts every week, but rarely a clear answer to "What should we do next?". VisionGrid AI reverses the flow—identifying strategic actions and narrating the logic behind them automatically.
            </p>
            <div className="space-y-6">
               {[
                 { t: "Report Fatigue", d: "C-Suite leads spend 20% of their week just deciphering inconsistent data reports." },
                 { t: "Information Asymmetry", d: "Operational reality is often lost in translation between data teams and leadership." }
               ].map((item, i) => (
                 <div key={i} className="flex gap-4">
                    <div className="mt-1 w-6 h-6 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold text-xs">!</div>
                    <div>
                      <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-1">{item.t}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.d}</p>
                    </div>
                 </div>
               ))}
            </div>
         </motion.div>
         <div className="relative">
            <div className="absolute -inset-10 bg-cyan-500/5 blur-[120px] rounded-full" />
            <div className="relative bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-2xl overflow-hidden group">
               <div className="flex justify-between items-center pb-6 border-b border-white/5 mb-10">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Executive Scan</span>
                  <div className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">ALPHA_REACHED</div>
               </div>
               <div className="space-y-6">
                  <div className="flex justify-between items-center text-xs font-bold">
                     <span>Global Portfolio Health</span>
                     <span className="text-emerald-400">94.2% Stability</span>
                  </div>
                  <div className="h-16 w-full bg-slate-950 border border-white/5 rounded-2xl p-4 flex items-end gap-1">
                     {[40, 70, 90, 60, 85, 30, 95, 50, 80, 60, 85, 40].map((h, i) => (
                       <div key={i} className="flex-1 bg-cyan-500/40 rounded-t" style={{ height: `${h}%` }} />
                     ))}
                  </div>
               </div>
               <p className="mt-10 text-[11px] text-slate-400 italic leading-relaxed">"Current growth is driven by a 24% increase in Mid-Market adoption. Anomaly detected in Enterprise churn—recommend immediate capital re-allocation to retention workflows."</p>
            </div>
         </div>
      </section>

      {/* 4. FEATURE: NARRATED BOARD REPORTS */}
      <section className="py-40 bg-slate-950 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1 relative h-[500px] bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 to-transparent pointer-events-none" />
            <h4 className="font-bold uppercase tracking-widest text-[10px] text-slate-500 mb-12">Executive Board Briefing v2.4</h4>
            <div className="space-y-6">
               <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                     <Mic className="w-8 h-8 animate-pulse" />
                  </div>
                  <div>
                     <div className="text-xl font-display font-bold">Narrating Core Insights...</div>
                     <div className="text-xs text-slate-500 uppercase font-black tracking-widest">Voice: Authoritative Neutral</div>
                  </div>
               </div>
               <div className="h-px bg-slate-800 w-full" />
               <div className="space-y-4">
                  {[
                    "Financial Consolidation Complete",
                    "Regional Risk Surfaces Identified",
                    "Strategic Action Plan Synchronized"
                  ].map(line => (
                    <div key={line} className="flex gap-4 text-xs font-bold text-slate-400">
                       <CheckCircle2 className="w-4 h-4 text-emerald-500" /> {line}
                    </div>
                  ))}
               </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-xl">
               <Mic className="w-8 h-8" />
            </div>
            <h2 className="text-5xl font-display font-bold leading-tight text-white">Narrated <br/><span className="text-cyan-400 italic font-light">Strategic Briefs.</span></h2>
            <p className="text-xl text-slate-400 leading-relaxed font-medium">
              Don't just look at charts. Listen to them. VisionGrid AI implementation generates professional, spoken executive summaries of your entire quarter's performance while you commute or prep for the boardroom.
            </p>
            <div className="grid grid-cols-2 gap-4">
               <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                  <Activity className="text-cyan-400 mb-4" />
                  <h4 className="font-bold">Momentum Track</h4>
               </div>
               <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                  <Target className="text-cyan-400 mb-4" />
                  <h4 className="font-bold">Goal Parity</h4>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURE: STRATEGIC ANOMALY FILTERING */}
      <section className="py-40 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
           <div className="space-y-10">
              <h2 className="text-5xl font-display font-bold text-white">Filter the Noise. <br/><span className="text-cyan-400">Capture the Signal.</span></h2>
              <p className="text-xl text-slate-400 leading-relaxed font-medium">
                 The Strategic Core automatically discards operational noise to show leadership only the deviations that impact bottom-line EBITDA. We identify systemic risks and market opportunities before they appear in the monthly P&L.
              </p>
              <ul className="space-y-6">
                 {[
                   { t: "Systemic Risk Scan", d: "Identify non-linear risk clusters across multi-jurisdictional nodes." },
                   { t: "Alpha Opportunity", d: "AI flags under-utilized market segments with high expansion potential." }
                 ].map((item, i) => (
                    <div key={i} className="flex gap-4 p-6 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl hover:border-cyan-500/30 transition-all">
                       <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400"><ShieldCheck className="w-5 h-5" /></div>
                       <div>
                          <h4 className="font-bold mb-1 text-white">{item.t}</h4>
                          <p className="text-slate-500 text-sm leading-relaxed">{item.d}</p>
                       </div>
                    </div>
                 ))}
              </ul>
           </div>
           <div className="relative aspect-video bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-2xl flex flex-col justify-center items-center group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-transparent pointer-events-none" />
              <div className="space-y-4 w-full max-w-sm">
                 <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-500">
                    <span>Strategic Significance</span>
                    <span className="text-rose-500">Critical Anomaly</span>
                 </div>
                 <div className="w-full h-12 bg-white/5 border border-white/10 rounded-xl flex items-center px-6 gap-4">
                    <TrendingUp className="text-rose-500 w-5 h-5" />
                    <span className="text-white font-bold text-sm">Revenue Leak: -$420k / mo</span>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* 6. AI COPILOT: THE VIRTUAL STRATEGIST */}
      <section className="py-40 bg-cyan-600 relative overflow-hidden text-white">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
           <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-white font-bold mb-12">
              <Mic className="w-5 h-5 animate-pulse" /> Virtual Strategist Protocol
           </div>
           <h2 className="text-4xl md:text-7xl font-display font-bold text-white mb-8 leading-tight tracking-tighter">Your Organization, <br/><span className="text-cyan-100">Narrated.</span></h2>
           <p className="text-2xl text-cyan-100 mb-16 max-w-3xl mx-auto font-medium leading-relaxed opacity-95">
             "VisionGrid, analyze the capital allocation across all 4 regions for Q4. Identify the highest potential for EBITDA growth and suggest a strategic pivot."
           </p>
           <button onClick={onStart} className="bg-slate-950 text-white px-14 py-6 rounded-[2.5rem] font-black uppercase tracking-widest text-lg hover:scale-105 transition-transform shadow-2xl active:scale-95">
              Launch Executive Command
           </button>
        </div>
      </section>

      {/* 7. USE CASE LIBRARY GRID */}
      <section className="py-40 max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white uppercase tracking-tighter">Strategic <span className="text-cyan-400">Playbooks.</span></h2>
          <p className="text-slate-400">High-fidelity decision support for the modern C-Suite.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Capital Allocation", desc: "AI-driven modeling of investment ROI across multi-jurisdictional business units.", impact: "Optimized EBITDA" },
            { title: "M&A Intelligence", desc: "Rapidly ingest and normalize targets' data to identify hidden synergies.", impact: "Due Diligence" },
            { title: "Risk Surface Map", desc: "Global visualization of systemic threats to operational continuity.", impact: "Loss Prevention" },
            { title: "Board Storytelling", desc: "Convert technical KPIs into cinematic, strategic narratives.", impact: "Governance" },
            { title: "Revenue Leak Scan", desc: "Detect underperforming market nodes and leakage points instantly.", impact: "Capture Alpha" },
            { title: "Projection Matrix", desc: "Monte Carlo simulations of future growth based on current momentum.", impact: "Certainty" },
          ].map((uc, i) => (
            <div key={i} className="group p-10 bg-slate-900 border border-slate-800 rounded-[2.5rem] hover:border-cyan-500/30 transition-all shadow-xl relative overflow-hidden">
              <h4 className="text-2xl font-bold mb-4 relative z-10 text-white">{uc.title}</h4>
              <p className="text-slate-400 mb-8 text-sm leading-relaxed relative z-10">{uc.desc}</p>
              <div className="pt-6 border-t border-slate-800 flex justify-between items-center relative z-10">
                <span className="text-[10px] uppercase font-black text-slate-600 tracking-widest">Ex. Impact</span>
                <span className="text-cyan-400 font-bold">{uc.impact}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. SECURITY: BOARD-GRADE GOVERNANCE */}
      <section className="py-40 bg-[#030712] border-y border-white/5">
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-24">
            <div className="flex-1 space-y-8">
               <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl w-fit text-cyan-400 shadow-xl">
                  <ShieldCheck className="w-8 h-8" />
               </div>
               <h2 className="text-5xl font-display font-bold leading-tight text-white uppercase tracking-tighter">Command <br/>Security.</h2>
               <p className="text-xl text-slate-400 leading-relaxed font-medium">
                  We process executive data under a zero-trust model. VisionGrid AI implements full RBAC (Role-Based Access Control) and automatic PII scrubbing, providing boardroom-grade compliance for high-stakes strategic intelligence.
               </p>
               <div className="flex gap-4">
                  {['SOC2 Type II', 'GDPR', 'HIPAA'].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-[10px] font-black uppercase text-slate-600 tracking-widest">{tag}</span>
                  ))}
               </div>
            </div>
            <div className="flex-1 w-full bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden group">
               <div className="font-mono text-[10px] text-slate-500 space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-slate-950/60 rounded-xl border border-white/5">
                     <span className="text-emerald-500">✓</span>
                     <span>[SECURITY] EXEC_ACCESS: AUTHORIZED (usr_8829)</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-950/60 rounded-xl border border-white/5">
                     <span className="text-emerald-500">✓</span>
                     <span>[AUDIT] STRATEGIC_SYNC: SHA-256 VERIFIED</span>
                  </div>
                  <div className="h-px bg-slate-800 w-full my-4" />
                  <p className="text-[11px] text-cyan-400 italic">"Executive brief ready. Neural memory scrubbed following inference cycle."</p>
               </div>
            </div>
         </div>
      </section>

      {/* 9. THE ROAD TO BOARD-READY INSIGHTS */}
      <section className="py-40 bg-slate-950">
        <div className="max-w-5xl mx-auto px-6 text-center">
           <h2 className="text-4xl md:text-6xl font-display font-bold mb-20 text-white tracking-tighter uppercase">Board Roadmap.</h2>
           <div className="flex flex-col md:flex-row justify-between items-start gap-12">
              {[
                { id: "01", t: "Ingest", d: "Sync Portfolio Data" },
                { id: "02", t: "Sanitize", d: "Mask PII / Obfuscate" },
                { id: "03", t: "Scan", d: "Identify Risk Clusters" },
                { id: "04", t: "Brief", d: "Narrate Strategy" }
              ].map((step, i) => (
                <div key={i} className="flex-1 text-center group">
                   <div className="w-20 h-20 bg-slate-900 border border-slate-800 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 group-hover:border-cyan-500 group-hover:text-cyan-400 transition-all shadow-xl">
                      <span className="text-2xl font-display font-bold">{step.id}</span>
                   </div>
                   <h4 className="font-bold text-white mb-2 uppercase text-xs">{step.t}</h4>
                   <p className="text-[10px] text-slate-500 leading-relaxed font-medium">{step.d}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* 10. SOCIAL PROOF / LOGOS */}
      <section className="py-24 border-t border-white/5 bg-[#030712] opacity-30 grayscale overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-20 items-center">
          <div className="flex items-center gap-3 font-display font-bold text-2xl"><Landmark className="w-8 h-8" /> CentralBank</div>
          <div className="flex items-center gap-3 font-display font-bold text-2xl"><Globe className="w-8 h-8" /> HorizonCapital</div>
          <div className="flex items-center gap-3 font-display font-bold text-2xl"><Briefcase className="w-8 h-8" /> QuantEdge</div>
          <div className="flex items-center gap-3 font-display font-bold text-2xl"><Landmark className="w-8 h-8" /> NexusWealth</div>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="py-60 text-center px-6 relative overflow-hidden bg-[#030712]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.1)_0%,transparent_70%)] pointer-events-none" />
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="relative z-10">
          <h2 className="text-5xl md:text-[9rem] font-display font-black text-white mb-12 leading-[0.8] tracking-tighter uppercase">Lead with <br/> <span className="text-cyan-400 italic font-light">Certainty.</span></h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button onClick={onStart} className="px-14 py-6 bg-white text-slate-950 rounded-[2.5rem] font-black uppercase tracking-widest text-lg hover:scale-105 transition-transform shadow-[0_0_60px_rgba(255,255,255,0.2)] active:scale-95">Launch Briefing Node</button>
            <button className="px-14 py-6 bg-slate-900 border border-white/10 text-white rounded-[2.5rem] font-black uppercase tracking-widest text-lg hover:bg-slate-800 transition-all flex items-center gap-4 justify-center">
              Request Platform Demo <Mic className="w-6 h-6" />
            </button>
          </div>
          <p className="mt-12 text-slate-600 font-bold text-xs uppercase tracking-[0.4em]">Zero credit card required • Secure instant setup</p>
        </motion.div>
      </section>
    </div>
  );
}