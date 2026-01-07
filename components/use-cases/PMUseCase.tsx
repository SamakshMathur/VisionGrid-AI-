import React from 'react';
import { motion as m } from 'framer-motion';
const motion = m as any;
import { 
  Users, MousePointer2, Layout, Zap, ArrowRight, UserPlus, Compass,
  Layers, Database, HardDrive, Target, Activity, Globe, ShieldCheck,
  Mic, Briefcase, FileText, CheckCircle2, ChevronRight, Settings,
  TrendingUp, PlayCircle
} from 'lucide-react';

export default function PMUseCase({ onStart }: { onStart: () => void }) {
  return (
    <div className="bg-[#f8fafc] text-slate-900 selection:bg-indigo-100">
      {/* 1. CINEMATIC HERO */}
      <section className="relative h-screen flex flex-col items-center justify-center bg-white px-6 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[40px] border-slate-200 rounded-full" />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border-[2px] border-slate-200 rounded-full" />
        </div>
        <div className="relative z-10 text-center max-w-6xl">
           <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full font-black text-[10px] uppercase tracking-widest mb-10">
              <Compass className="w-4 h-4" /> Strategic Product Navigator
           </motion.div>
           <h1 className="text-6xl md:text-[9rem] font-display font-black text-slate-900 mb-8 leading-[0.85] tracking-tighter">
              Roadmaps <br/> <span className="text-indigo-600 italic font-light">Calculated.</span>
           </h1>
           <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
              Understand user friction points, feature adoption, and growth bottlenecks instantly. Turn event logs into actionable roadmap priorities without needing a SQL degree.
           </p>
           <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button onClick={onStart} className="bg-indigo-600 text-white px-14 py-6 rounded-[2.5rem] font-black uppercase tracking-widest text-lg hover:bg-indigo-700 hover:shadow-[0_0_50px_rgba(99,102,241,0.3)] transition-all hover:scale-105 active:scale-95">
                 Optimize My Roadmap
              </button>
           </div>
        </div>
      </section>

      {/* 2. PRODUCT SUCCESS STATS */}
      <section className="py-20 border-y border-slate-100 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
           {[
             { label: 'Activation Lift', val: '+24.2%', icon: UserPlus },
             { label: 'Time to Insight', val: '2.4s', icon: Zap },
             { label: 'User Retention', val: '↑ 18%', icon: Activity },
             { label: 'Feature ROI', val: 'Tracked', icon: Target }
           ].map((s, i) => (
             <div key={i} className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-indigo-600 mb-2">
                  <s.icon className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{s.label}</span>
                </div>
                <div className="text-4xl font-display font-bold text-slate-900 tracking-tight">{s.val}</div>
             </div>
           ))}
        </div>
      </section>

      {/* 3. THE PROBLEM: SPECIFICATION GUESSWORK */}
      <section className="py-40 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
         <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">Stop Guessing <br/><span className="text-indigo-600">User Value.</span></h2>
            <p className="text-xl text-slate-500 leading-relaxed mb-10 font-medium">
              Product Managers spend weeks debating feature priorities based on intuition or anecdotal feedback. VisionGrid AI implementation parses your event data to show exactly which features correlate with long-term retention and expansion.
            </p>
            <div className="space-y-6">
               {[
                 { t: "Intuition Bias", d: "Loudest-customer syndrome often skews roadmaps toward niche needs instead of core value." },
                 { t: "Friction Blindness", d: "Slight UX delays or flow complexity are hard to spot in aggregated dashboards." }
               ].map((item, i) => (
                 <div key={i} className="flex gap-4">
                    <div className="mt-1 w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">!</div>
                    <div>
                      <h4 className="font-bold text-slate-900 uppercase text-xs tracking-widest mb-1">{item.t}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.d}</p>
                    </div>
                 </div>
               ))}
            </div>
         </motion.div>
         <div className="relative">
            <div className="absolute -inset-10 bg-indigo-500/5 blur-[120px] rounded-full" />
            <div className="relative bg-white border border-slate-200 rounded-[3rem] p-12 shadow-2xl overflow-hidden group">
               <div className="flex justify-between items-center pb-6 border-b border-slate-100 mb-10">
                  <h4 className="font-bold uppercase tracking-widest text-[10px] text-slate-400">User Flow Diagnostic</h4>
                  <span className="px-2 py-0.5 rounded bg-rose-500 text-white text-[10px] font-bold">FRICTION_DETECTED</span>
               </div>
               <div className="space-y-6">
                  <div className="flex justify-between items-center text-xs font-bold">
                     <span>Payment_Init</span>
                     <span className="text-rose-600">84% Drop-off</span>
                  </div>
                  <div className="h-8 w-full bg-indigo-600 rounded-lg" />
                  <div className="h-8 w-3/4 bg-indigo-500 rounded-lg" />
                  <div className="h-8 w-1/4 bg-rose-500 rounded-lg animate-pulse" />
               </div>
               <p className="mt-10 text-[11px] text-slate-400 italic leading-relaxed">"Detected 12% higher latency in Payment_Init for Safari users. Correlation with 84% dropout at Step 3. Recommend immediate technical audit."</p>
            </div>
         </div>
      </section>

      {/* 4. FEATURE: ACTIVATION FUNNEL MAPPING */}
      <section className="py-40 bg-slate-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1 relative h-[500px] bg-slate-800 border border-slate-700 rounded-[3rem] p-12 shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent pointer-events-none" />
            <h4 className="font-bold uppercase tracking-widest text-[10px] text-slate-500 mb-8">Cohort Activation Parity</h4>
            <div className="flex-1 flex items-center justify-center gap-3 h-48">
               {[60, 40, 90, 80, 50, 70, 95, 40, 60, 85].map((h, i) => (
                 <motion.div 
                   key={i} 
                   initial={{ height: 0 }} 
                   whileInView={{ height: `${h}%` }} 
                   transition={{ delay: i * 0.05 }}
                   className="w-4 bg-indigo-500/40 rounded-t-lg" 
                 />
               ))}
            </div>
            <div className="mt-12 p-6 bg-slate-900/60 border border-white/5 rounded-2xl flex justify-between items-center">
               <div>
                  <div className="text-[10px] font-black uppercase text-slate-500">Aha! Moment Matched</div>
                  <div className="text-3xl font-display font-bold text-white">Week 2</div>
               </div>
               <div className="px-3 py-1 bg-indigo-500/20 text-indigo-400 text-[10px] font-bold rounded">VALIDATED</div>
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shadow-xl">
               <Activity className="w-8 h-8" />
            </div>
            <h2 className="text-5xl font-display font-bold leading-tight text-white">Neural Journey <br/><span className="text-indigo-500 italic font-light">Synthesizer.</span></h2>
            <p className="text-xl text-slate-400 leading-relaxed font-medium">
              VisionGrid identifies the sequences of events that predict long-term user success. We map every path to activation, identifying the precise combination of features that turn new users into power users.
            </p>
            <div className="grid grid-cols-2 gap-4">
               <div className="p-6 bg-slate-800 border border-slate-700 rounded-2xl">
                  <Layout className="text-indigo-400 mb-4" />
                  <h4 className="font-bold">UI Sentiment</h4>
               </div>
               <div className="p-6 bg-slate-800 border border-slate-700 rounded-2xl">
                  <Users className="text-indigo-400 mb-4" />
                  <h4 className="font-bold">Segment Scan</h4>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURE: FEATURE ROI TRACKER */}
      <section className="py-40 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
           <div className="space-y-10">
              <h2 className="text-5xl font-display font-bold text-slate-900">Quantify Every <br/><span className="text-indigo-600">Release.</span></h2>
              <p className="text-xl text-slate-500 leading-relaxed font-medium">
                 Move beyond vanity metrics. VisionGrid AI tracks the down-stream impact of every new feature. We correlate the adoption of 'Feature X' with account expansion, support ticket volume, and logo churn—providing a true ROI for your engineering spend.
              </p>
              <ul className="space-y-6">
                 {[
                   { t: "Revenue Attribution", d: "Link feature adoption directly to expansion revenue and NRR lift." },
                   { t: "Engineering Efficiency", d: "Identify which features are high-maintenance vs high-value for the user." }
                 ].map((item, i) => (
                    <div key={i} className="flex gap-4 p-6 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-all">
                       <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600"><CheckCircle2 className="w-5 h-5" /></div>
                       <div>
                          <h4 className="font-bold mb-1 text-slate-900">{item.t}</h4>
                          <p className="text-slate-500 text-sm leading-relaxed">{item.d}</p>
                       </div>
                    </div>
                 ))}
              </ul>
           </div>
           <div className="relative aspect-video bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-2xl flex flex-col justify-center items-center group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent pointer-events-none" />
              <div className="space-y-4 w-full max-w-sm">
                 <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-500">
                    <span>Feature_v2 ROI</span>
                    <span className="text-indigo-400">3.2x Lift</span>
                 </div>
                 <div className="w-full h-12 bg-white/5 border border-white/10 rounded-xl flex items-center px-6 gap-4">
                    <TrendingUp className="text-emerald-500 w-5 h-5" />
                    <span className="text-white font-bold text-sm">Attributed Exp: +$24k/mo</span>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* 6. AI COPILOT: THE PRODUCT PARTNER */}
      <section className="py-40 bg-indigo-600 relative overflow-hidden text-white">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
           <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-white font-bold mb-12">
              <Mic className="w-5 h-5 animate-pulse" /> Product Partner Protocol
           </div>
           <h2 className="text-4xl md:text-7xl font-display font-bold text-white mb-8 leading-tight tracking-tighter">Your Users, <br/><span className="text-indigo-100">Narrated.</span></h2>
           <p className="text-2xl text-indigo-100 mb-16 max-w-3xl mx-auto font-medium leading-relaxed opacity-95">
             "VisionGrid, analyze the user journey for the Enterprise segment after the latest release. Identify where they are getting stuck and suggest a roadmap adjustment."
           </p>
           <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button onClick={onStart} className="px-14 py-6 bg-slate-950 text-white rounded-[2.5rem] font-black uppercase tracking-widest text-lg hover:scale-105 transition-transform shadow-2xl active:scale-95">
                Launch Product Console
              </button>
              <button className="px-14 py-6 bg-white border border-slate-200 text-slate-900 rounded-[2.5rem] font-black uppercase tracking-widest text-lg hover:bg-white transition-all shadow-xl active:scale-95">
                Watch PM Demo <PlayCircle className="w-6 h-6 ml-2" />
              </button>
           </div>
        </div>
      </section>

      {/* 7. USE CASE LIBRARY GRID */}
      <section className="py-40 max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Product Intelligence <span className="text-indigo-600">Suite.</span></h2>
          <p className="text-slate-500 font-medium">Ready-to-deploy analytical templates for the modern product team.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Activation Funnel", desc: "Automated mapping of user journeys from signup to 'Aha! Moment'.", impact: "Friction Removal" },
            { title: "Feature Adoption", desc: "Real-time tracking of release saturation across user segments.", impact: "Release ROI" },
            { title: "Churn Prediction", desc: "Identify accounts showing 'Quiet Churn' signals before renewal.", impact: "Logo Retention" },
            { title: "Sentiment Cluster", desc: "Link support ticket keywords back to specific product versions.", impact: "UX Polish" },
            { title: "Expansion Scoring", desc: "Identify which accounts are hitting usage caps and ripe for upselling.", impact: "NRR Boost" },
            { title: "A/B Signal Analysis", desc: "Statistically significant variance analysis for every product experiment.", impact: "Proven Logic" },
          ].map((uc, i) => (
            <div key={i} className="group p-10 bg-white border border-slate-200 rounded-[2.5rem] hover:border-indigo-500/30 transition-all shadow-sm hover:shadow-xl relative overflow-hidden">
              <h4 className="text-2xl font-bold mb-4 relative z-10 text-slate-900">{uc.title}</h4>
              <p className="text-slate-500 mb-8 text-sm leading-relaxed relative z-10">{uc.desc}</p>
              <div className="pt-6 border-t border-slate-100 flex justify-between items-center relative z-10">
                <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest">PM Impact</span>
                <span className="text-indigo-600 font-bold">{uc.impact}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. SECURITY: PRIVACY BY DESIGN */}
      <section className="py-40 bg-slate-900 text-white border-y border-white/5">
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-24">
            <div className="flex-1 space-y-8">
               <div className="p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-2xl w-fit text-indigo-400 shadow-xl">
                  <ShieldCheck className="w-8 h-8" />
               </div>
               <h2 className="text-5xl font-display font-bold leading-tight">Privacy <br/>Sovereignty.</h2>
               <p className="text-xl text-slate-400 leading-relaxed font-medium">
                  We process event logs under a zero-trust model. VisionGrid AI implements automatic field-masking for customer IDs, emails, and IP addresses, ensuring that your product analytics remain compliant and secure.
               </p>
               <div className="flex gap-4">
                  {['SOC2 Type II', 'GDPR', 'HIPAA'].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-lg text-[10px] font-black uppercase text-slate-500 tracking-widest">{tag}</span>
                  ))}
               </div>
            </div>
            <div className="flex-1 w-full bg-slate-800 border border-slate-700 rounded-[3rem] p-12 shadow-2xl relative overflow-hidden group">
               <div className="font-mono text-[10px] text-slate-500 space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-slate-900/60 rounded-xl border border-white/5">
                     <span className="text-emerald-500">✓</span>
                     <span>[SECURITY] PII_DETECTOR: FOUND (Identity_UUID)</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-950/60 rounded-xl border border-white/5">
                     <span className="text-emerald-500">✓</span>
                     <span>[ENCRYPT] MASKING_PROTOCOL: ACTIVE</span>
                  </div>
                  <div className="h-px bg-slate-700 w-full my-4" />
                  <p className="text-[11px] text-indigo-400 italic">"Neural buffer ready for journey mapping. No readable PII remaining in memory."</p>
               </div>
            </div>
         </div>
      </section>

      {/* 9. DEPLOYMENT ROADMAP */}
      <section className="py-40 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
           <h2 className="text-4xl md:text-6xl font-display font-bold mb-20 text-slate-900 tracking-tight">Onboarding Roadmap.</h2>
           <div className="flex flex-col md:flex-row justify-between items-start gap-12">
              {[
                { id: "01", t: "Ingest", d: "Sync Mixpanel/Segment" },
                { id: "02", t: "Mask", d: "Auto-PII Sanitization" },
                { id: "03", t: "Map", d: "Build Journey Clusters" },
                { id: "04", t: "Action", d: "Roadmap Commit" }
              ].map((step, i) => (
                <div key={i} className="flex-1 text-center group">
                   <div className="w-20 h-20 bg-slate-50 border border-slate-200 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 group-hover:border-indigo-600 group-hover:text-indigo-600 transition-all shadow-sm">
                      <span className="text-2xl font-display font-bold">{step.id}</span>
                   </div>
                   <h4 className="font-bold text-slate-900 mb-2 uppercase text-xs">{step.t}</h4>
                   <p className="text-[10px] text-slate-500 font-medium leading-relaxed">{step.d}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* 10. SOCIAL PROOF / LOGOS */}
      <section className="py-24 border-t border-slate-100 bg-white opacity-40 grayscale overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-20 items-center">
          <div className="flex items-center gap-3 font-display font-bold text-2xl"><Compass className="w-8 h-8" /> Navigator</div>
          <div className="flex items-center gap-3 font-display font-bold text-2xl"><Users className="w-8 h-8" /> Cohortify</div>
          <div className="flex items-center gap-3 font-display font-bold text-2xl"><Layers className="w-8 h-8" /> JourneyMap</div>
          <div className="flex items-center gap-3 font-display font-bold text-2xl"><Activity className="w-8 h-8" /> VitalSign</div>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="py-60 text-center px-6 relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.05)_0%,transparent_70%)] pointer-events-none" />
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="relative z-10">
          <h2 className="text-5xl md:text-[9rem] font-display font-black text-slate-900 mb-12 leading-[0.8] tracking-tighter">Roadmap with <br/> <span className="text-indigo-600 italic font-light">Certainty.</span></h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button onClick={onStart} className="px-14 py-6 bg-indigo-600 text-white rounded-[2.5rem] font-black uppercase tracking-widest text-lg hover:scale-105 transition-transform shadow-[0_0_50px_rgba(99,102,241,0.2)] active:scale-95">Start Roadmap Scan</button>
            <button className="px-14 py-6 bg-white border border-slate-200 text-slate-900 rounded-[2.5rem] font-black uppercase tracking-widest text-lg hover:bg-white transition-all shadow-xl active:scale-95">
               Request PM Demo
            </button>
          </div>
          <p className="mt-12 text-slate-400 font-bold text-xs uppercase tracking-[0.4em]">Zero credit card required • Secure instant setup</p>
        </motion.div>
      </section>
    </div>
  );
}