import React from 'react';
import { motion as m } from 'framer-motion';
const motion = m as any;
import { 
  Shield, Zap, AlertTriangle, Eye, ArrowRight, RefreshCw,
  ShieldCheck, Activity, Globe, Landmark, Target, Layers,
  Database, HardDrive, Layout, Code, Briefcase, Mic, Search,
  AlertCircle, CheckCircle2
} from 'lucide-react';

export default function AnomalyUseCase({ onStart }: { onStart: () => void }) {
  return (
    <div className="bg-[#0b1120] text-white selection:bg-rose-500/30">
      {/* 1. CINEMATIC HERO */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-30">
          <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }} transition={{ duration: 4, repeat: Infinity }} className="w-[800px] h-[800px] border-2 border-rose-500 rounded-full" />
          <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0.2, 0.1] }} transition={{ duration: 6, repeat: Infinity }} className="w-[1000px] h-[1000px] border border-rose-500 rounded-full" />
          <div className="absolute w-px h-full bg-rose-500/20 rotate-45" />
          <div className="absolute w-px h-full bg-rose-500/20 -rotate-45" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-6xl">
          <motion.div initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }}>
             <div className="px-5 py-2 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-500 text-[10px] font-black uppercase tracking-[0.3em] mb-10 flex items-center justify-center gap-3">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" /> Alert Engine v4 Active
             </div>
             <h1 className="text-6xl md:text-[9rem] font-display font-bold mb-10 leading-[0.8] tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-100 to-rose-600">
                Spot it <br/> <span className="text-rose-500 italic font-light">before</span> it hurts.
             </h1>
             <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
                Automated outlier detection across millions of records. VisionGrid AI scans your data 24/7 for the high-frequency shifts human eyes miss.
             </p>
             <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button onClick={onStart} className="bg-rose-600 text-white px-12 py-5 rounded-[2rem] font-black uppercase tracking-widest text-sm hover:bg-rose-50 transition-all flex items-center gap-3 shadow-[0_0_50px_rgba(244,63,94,0.3)] hover:scale-105 active:scale-95">
                   Deploy Watchtower <Zap />
                </button>
             </div>
          </motion.div>
        </div>
      </section>

      {/* 2. LIVE SCAN STATS */}
      <section className="py-20 border-y border-white/5 bg-slate-900/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
           {[
             { label: 'Signals Scanned', val: '12.4B/mo', icon: Activity },
             { label: 'Detection Speed', val: '42ms', icon: Zap },
             { label: 'False Positives', val: '<0.01%', icon: ShieldCheck },
             { label: 'Risk Coverage', val: '100%', icon: Target }
           ].map((s, i) => (
             <div key={i} className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-rose-500 mb-2">
                  <s.icon className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{s.label}</span>
                </div>
                <div className="text-4xl font-display font-bold text-white tracking-tight">{s.val}</div>
             </div>
           ))}
        </div>
      </section>

      {/* 3. THE GAP: REACTIVE TRAP */}
      <section className="py-40 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
         <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">Post-Mortems are <br/><span className="text-rose-500">Too Late.</span></h2>
            <p className="text-xl text-slate-400 leading-relaxed mb-10 font-medium">
              Most monitoring tools alert you <em>after</em> a threshold is broken. By then, the damage to your revenue or infrastructure is already done. VisionGrid's <strong>Predictive Variance Engine</strong> identifies the slow drift and subtle ripples that precede a catastrophic spike.
            </p>
            <div className="space-y-6">
               {[
                 { t: "Linear Blindness", d: "Standard tools only flag big spikes. We find the non-linear clusters that indicate systemic failure." },
                 { t: "The Context Gap", d: "An anomaly without context is just noise. We cross-reference every flag with surrounding temporal signals." }
               ].map((item, i) => (
                 <div key={i} className="flex gap-4">
                    <div className="mt-1 w-6 h-6 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-500 font-bold text-xs">!</div>
                    <div>
                      <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-1">{item.t}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.d}</p>
                    </div>
                 </div>
               ))}
            </div>
         </motion.div>
         <div className="relative">
            <div className="absolute -inset-10 bg-rose-500/5 blur-[120px] rounded-full" />
            <div className="relative bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-2xl overflow-hidden group">
               <div className="flex justify-between items-center pb-6 border-b border-white/5 mb-10">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Scan: REVENUE_EMEA</span>
                  <div className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 text-[10px] font-bold">DRIFT_DETECTED</div>
               </div>
               <div className="h-48 flex items-end gap-2">
                  {[40, 42, 45, 48, 50, 52, 55, 60, 65, 85, 95, 100].map((h, i) => (
                    <div key={i} className={`flex-1 rounded-t-lg transition-all duration-1000 ${i > 8 ? 'bg-rose-500' : 'bg-slate-800'}`} style={{ height: `${h}%` }} />
                  ))}
               </div>
               <p className="mt-10 text-[11px] text-slate-400 italic leading-relaxed">"Detected 14% variance in revenue velocity across EU nodes. Correlation found with checkout latency spikes in Frankfurt. Preventative action recommended."</p>
            </div>
         </div>
      </section>

      {/* 4. FEATURE: INTELLIGENT GUARDIANSHIP */}
      <section className="py-40 bg-slate-950 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1 relative h-[500px] bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-2xl overflow-hidden group">
             <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-[2s]"><RefreshCw className="w-64 h-64 animate-spin-slow" /></div>
             <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500">
                      <AlertTriangle className="w-6 h-6" />
                   </div>
                   <h4 className="text-xl font-bold">Threat Matrix</h4>
                </div>
                <div className="space-y-4">
                   {[
                     { l: "Variance Intensity", v: "High", c: "text-rose-500" },
                     { l: "Temporal Persistence", v: "4h 22m", c: "text-white" },
                     { l: "Node Correlation", v: "3 Nodes", c: "text-white" }
                   ].map(stat => (
                      <div key={stat.l} className="flex justify-between items-center p-4 bg-slate-950/60 border border-white/5 rounded-xl">
                         <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.l}</span>
                         <span className={`text-sm font-bold ${stat.c}`}>{stat.v}</span>
                      </div>
                   ))}
                </div>
                <button className="w-full py-4 bg-rose-600 text-white rounded-xl font-bold uppercase tracking-widest text-xs">Execute Isolation Protocol</button>
             </div>
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-500 shadow-xl">
               <Eye className="w-8 h-8" />
            </div>
            <h2 className="text-5xl font-display font-bold leading-tight text-white">Predictive <br/><span className="text-rose-500 italic font-light">Guardianship.</span></h2>
            <p className="text-xl text-slate-400 leading-relaxed font-medium">
              VisionGrid implementation uses Isolation Forests to find the needle in the haystack. We filter out the noise of normal seasonality to show you only the deviations that truly matter to your bottom line.
            </p>
            <div className="grid grid-cols-2 gap-4">
               <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                  <Activity className="text-rose-500 mb-4" />
                  <h4 className="font-bold">Real-time Spikes</h4>
               </div>
               <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                  <RefreshCw className="text-rose-500 mb-4" />
                  <h4 className="font-bold">Seasonality Filter</h4>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURE: CONTEXTUAL REASONING */}
      <section className="py-40 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
           <div className="space-y-10">
              <h2 className="text-5xl font-display font-bold text-white">Understand the <br/><span className="text-rose-500">Why.</span></h2>
              <p className="text-xl text-slate-400 leading-relaxed font-medium">
                 An alert without an explanation is just more work. Our Strategic Core (Powered by Gemini) interprets every anomaly, identifying the cascaded cause across your entire data topology.
              </p>
              <ul className="space-y-6">
                 {[
                   { t: "Cascaded Correlation", d: "Find how a spike in Step A affects revenue in Step Z three days later." },
                   { t: "Spoken Summary", d: "Get a voice briefing of all active threats and suggested mitigations." }
                 ].map((item, i) => (
                    <div key={i} className="flex gap-4 p-6 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl hover:border-rose-500/30 transition-all">
                       <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500"><CheckCircle2 className="w-5 h-5" /></div>
                       <div>
                          <h4 className="font-bold mb-1 text-white">{item.t}</h4>
                          <p className="text-slate-500 text-sm leading-relaxed">{item.d}</p>
                       </div>
                    </div>
                 ))}
              </ul>
           </div>
           <div className="relative aspect-video bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-2xl flex flex-col justify-center items-center group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/10 to-transparent pointer-events-none" />
              <div className="space-y-4 w-full max-w-sm">
                 <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-500">
                    <span>Active Threat</span>
                    <span className="text-rose-500">Critical Anomaly</span>
                 </div>
                 <div className="w-full h-12 bg-white/5 border border-white/10 rounded-xl flex items-center px-6 gap-4">
                    <AlertCircle className="text-rose-500 w-5 h-5" />
                    <span className="text-white font-bold text-sm">Revenue Drop: -42% in EMEA</span>
                 </div>
                 <div className="mt-6 text-xs text-slate-500 italic">"Model identifies this as a high-probability fraudulent attack on node_04."</div>
              </div>
           </div>
        </div>
      </section>

      {/* 6. AI COPILOT: THE VIRTUAL GUARDIAN */}
      <section className="py-40 bg-rose-600 relative overflow-hidden text-white">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
           <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-white font-bold mb-12">
              <Mic className="w-5 h-5 animate-pulse" /> Virtual Guardian Protocol
           </div>
           <h2 className="text-4xl md:text-7xl font-display font-bold text-white mb-8 leading-tight tracking-tighter">Your Data, <br/><span className="text-rose-100">Shielded.</span></h2>
           <p className="text-2xl text-rose-100 mb-16 max-w-3xl mx-auto font-medium leading-relaxed opacity-95">
             "VisionGrid, analyze the vitals drift in the payment gateway logs from the last 12 hours. Identify any patterns of fraudulent behavior and alert the security team."
           </p>
           <button onClick={onStart} className="bg-slate-950 text-white px-14 py-6 rounded-[2rem] font-black uppercase tracking-widest text-lg hover:scale-105 transition-transform shadow-2xl active:scale-95">
              Launch Guardroom Node
           </button>
        </div>
      </section>

      {/* 7. USE CASE LIBRARY GRID */}
      <section className="py-40 max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white uppercase tracking-tighter">Anomaly <span className="text-rose-500">Playbooks.</span></h2>
          <p className="text-slate-400">Precision monitoring for every industry.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Fraud Spotting", desc: "Detect synthetic identities and account takeovers in transaction streams.", impact: "Loss Prevention" },
            { title: "Churn Alert", desc: "Identify 'Quiet Churn' behavioral signals before accounts cancel.", impact: "Logo Retention" },
            { title: "Network Load", desc: "Detect traffic anomalies that indicate DDoS or server failure.", impact: "Uptime Boost" },
            { title: "Logistics Drift", desc: "Identify shipping variance before delivery SLA is breached.", impact: "Customer CSAT" },
            { title: "Price Integrity", desc: "Scan for competitor price shifts or accidental discount leaks.", impact: "Margin Shield" },
            { title: "Compliance Scan", desc: "Identify unauthorized access patterns or data exfiltration attempts.", impact: "Security" },
          ].map((uc, i) => (
            <div key={i} className="group p-10 bg-slate-900 border border-slate-800 rounded-[2.5rem] hover:border-rose-500/30 transition-all shadow-xl relative overflow-hidden">
              <h4 className="text-2xl font-bold mb-4 relative z-10 text-white">{uc.title}</h4>
              <p className="text-slate-400 mb-8 text-sm leading-relaxed relative z-10">{uc.desc}</p>
              <div className="pt-6 border-t border-slate-800 flex justify-between items-center relative z-10">
                <span className="text-[10px] uppercase font-black text-slate-600 tracking-widest">Priority</span>
                <span className="text-rose-500 font-bold">{uc.impact}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. SECURITY: SOC2 & ZERO-TRUST */}
      <section className="py-40 bg-[#030712] border-y border-white/5">
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-24">
            <div className="flex-1 space-y-8">
               <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl w-fit text-rose-400 shadow-xl">
                  <ShieldCheck className="w-8 h-8" />
               </div>
               <h2 className="text-5xl font-display font-bold leading-tight text-white uppercase tracking-tighter">Guard <br/>Sovereignty.</h2>
               <p className="text-xl text-slate-400 leading-relaxed font-medium">
                  We process anomaly detection under a zero-trust model. VisionGrid AI implements full encryption and automatic PII scrubbing, providing boardroom-grade compliance for high-stakes strategic monitoring.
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
                     <span>[SECURITY] THREAT_MAP: SYNCHRONIZED</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-950/60 rounded-xl border border-white/5">
                     <span className="text-emerald-500">✓</span>
                     <span>[AUDIT] ANOMALY_LOG: SHA-256 VERIFIED</span>
                  </div>
                  <div className="h-px bg-slate-800 w-full my-4" />
                  <p className="text-[11px] text-rose-400 italic">"Watchtower buffer ready. Neural memory scrubbed following scan cycle."</p>
               </div>
            </div>
         </div>
      </section>

      {/* 9. DEPLOYMENT ROADMAP */}
      <section className="py-40 bg-slate-950">
        <div className="max-w-5xl mx-auto px-6 text-center">
           <h2 className="text-4xl md:text-6xl font-display font-bold mb-20 text-white tracking-tighter uppercase">Watchtower Roadmap.</h2>
           <div className="flex flex-col md:flex-row justify-between items-start gap-12">
              {[
                { id: "01", t: "Ingest", d: "Link Event Streams" },
                { id: "02", t: "Filter", d: "Auto-Sanitize PII" },
                { id: "03", t: "Scan", d: "Neural Drift Analysis" },
                { id: "04", t: "Alert", d: "Spoken Briefing" }
              ].map((step, i) => (
                <div key={i} className="flex-1 text-center group">
                   <div className="w-20 h-20 bg-slate-900 border border-slate-800 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 group-hover:border-rose-500 group-hover:text-rose-500 transition-all shadow-xl">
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
          <div className="flex items-center gap-3 font-display font-bold text-2xl"><Shield className="w-8 h-8" /> SecureNet</div>
          <div className="flex items-center gap-3 font-display font-bold text-2xl"><Landmark className="w-8 h-8" /> CentralGuard</div>
          <div className="flex items-center gap-3 font-display font-bold text-2xl"><Globe className="w-8 h-8" /> HorizonRisk</div>
          <div className="flex items-center gap-3 font-display font-bold text-2xl"><Zap className="w-8 h-8" /> VelocityOS</div>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="py-60 text-center px-6 relative overflow-hidden bg-[#030712]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.1)_0%,transparent_70%)] pointer-events-none" />
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="relative z-10">
          <h2 className="text-5xl md:text-[9rem] font-display font-black text-white mb-12 leading-[0.8] tracking-tighter uppercase">Shield with <br/> <span className="text-rose-500 italic font-light">Certainty.</span></h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button onClick={onStart} className="px-14 py-6 bg-white text-slate-950 rounded-[2.5rem] font-black uppercase tracking-widest text-lg hover:scale-105 transition-transform shadow-[0_0_60px_rgba(255,255,255,0.2)] active:scale-95">Start Watchtower Scan</button>
            <button className="px-14 py-6 bg-slate-900 border border-white/10 text-white rounded-[2.5rem] font-black uppercase tracking-widest text-lg hover:bg-slate-800 transition-all flex items-center gap-4 justify-center">
              Request Risk Audit <Briefcase className="w-6 h-6" />
            </button>
          </div>
          <p className="mt-12 text-slate-600 font-bold text-xs uppercase tracking-[0.4em]">Zero credit card required • Secure instant setup</p>
        </motion.div>
      </section>
    </div>
  );
}