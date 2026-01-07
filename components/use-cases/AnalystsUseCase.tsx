import React from 'react';
import { motion as m } from 'framer-motion';
const motion = m as any;
import { 
  Database, Terminal, Code, Cpu, Zap, ArrowRight, Grid,
  HardDrive, Layers, Activity, Search, ShieldCheck, 
  Settings, Box, FileText, Code2, Layout, Briefcase, Mic,
  Coffee, Globe, FlaskConical, Lock
} from 'lucide-react';

export default function AnalystsUseCase({ onStart }: { onStart: () => void }) {
  return (
    <div className="bg-[#030712] text-white font-mono selection:bg-cyan-500/30">
      {/* 1. CINEMATIC HERO */}
      <section className="relative h-screen flex flex-col items-center justify-center bg-slate-950 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(90deg,rgba(6,182,212,0.1)_1px,transparent_1px),linear-gradient(rgba(6,182,212,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
        <div className="relative z-10 text-center max-w-6xl">
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center mb-10">
              <div className="flex gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-500" />
                 <div className="w-3 h-3 rounded-full bg-yellow-500" />
                 <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
           </motion.div>
           <motion.h1 initial={{ y: 20 }} animate={{ y: 0 }} className="text-6xl md:text-[9rem] font-bold mb-8 leading-[0.8] tracking-tighter uppercase text-white">
              Power Tools <br/> <span className="text-cyan-400">for Power Users.</span>
           </motion.h1>
           <p className="text-xl md:text-2xl text-slate-400 font-sans max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
             Visual EDA, custom schema overrides, and raw buffer explorers. Replace fragmented script environments with one authoritative lab.
           </p>
           <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button onClick={onStart} className="bg-cyan-500 text-slate-950 px-12 py-5 rounded-lg font-black uppercase tracking-widest text-sm hover:bg-cyan-400 transition-all flex items-center gap-3 mx-auto shadow-[0_0_50px_rgba(6,182,212,0.3)]">
                 system_init --analytics
              </button>
           </div>
        </div>
      </section>

      {/* 2. SYSTEM CORE STATS */}
      <section className="py-20 border-y border-white/5 bg-slate-900/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
           {[
             { label: 'Throughput', val: '12.4M r/s', icon: Zap },
             { label: 'Latency (p99)', val: '42ms', icon: Activity },
             { label: 'Schema Detect', val: '24+ Ind', icon: Search },
             { label: 'Audit Parity', val: 'Verified', icon: ShieldCheck }
           ].map((s, i) => (
             <div key={i} className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-cyan-500 mb-2">
                  <s.icon className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{s.label}</span>
                </div>
                <div className="text-3xl font-bold text-white tracking-tight">{s.val}</div>
             </div>
           ))}
        </div>
      </section>

      {/* 3. THE PROBLEM: FRAGMENTED TOOLSETS */}
      <section className="py-40 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
         <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="font-sans">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">Stop Context <br/><span className="text-cyan-400">Switching.</span></h2>
            <p className="text-xl text-slate-400 leading-relaxed mb-10 font-medium">
              Analysts waste 80% of their day switching between Python notebooks, SQL editors, and BI dashboards. VisionGrid AI implementation converges these environments into one <strong>Atomic Sync Pipeline</strong>.
            </p>
            <div className="space-y-6">
               {[
                 { t: "The Notebook Trap", d: "Siloed Python scripts are hard to share and even harder to productionize." },
                 { t: "Validation Lag", d: "Manually checking data integrity across 10M+ rows is prone to human error." }
               ].map((item, i) => (
                 <div key={i} className="flex gap-4">
                    <div className="mt-1 w-6 h-6 rounded-lg border border-cyan-500/50 flex items-center justify-center text-cyan-400 font-bold text-xs font-mono">!</div>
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
            <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-10 shadow-2xl overflow-hidden group">
               <div className="flex justify-between items-center pb-6 border-b border-white/5 mb-8">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Buffer_Explorer v3.0</span>
                  <div className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 text-[10px] font-bold">NODE_SYNCED</div>
               </div>
               <div className="font-mono text-[10px] text-slate-400 space-y-2">
                  <div className="text-slate-600">// initializing data context...</div>
                  <div className="text-cyan-500">DF = load_buffer('sales_q4')</div>
                  <div className="text-cyan-500">DF.clean(nulls=True).normalize()</div>
                  <div className="h-4" />
                  <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                     <motion.div animate={{ width: ['20%', '80%', '40%', '95%', '100%'] }} transition={{ duration: 4, repeat: Infinity }} className="h-full bg-cyan-500" />
                  </div>
                  <div className="text-emerald-500 mt-4">✓ 2.4M rows processed in 42ms.</div>
               </div>
            </div>
         </div>
      </section>

      {/* 4. FEATURE: GRANULAR SCHEMA CONTROL */}
      <section className="py-40 bg-slate-950 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1 relative h-[500px] bg-slate-900 border border-slate-800 rounded-2xl p-12 shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 to-transparent pointer-events-none" />
            <h4 className="font-bold uppercase tracking-widest text-[10px] text-slate-500 mb-8">Active Schema Topology</h4>
            <div className="space-y-3">
               {['revenue', 'timestamp', 'region', 'sku_id', 'sentiment', 'lat_long'].map((col, i) => (
                  <div key={col} className="p-4 bg-slate-950/60 border border-white/5 rounded-xl flex justify-between items-center">
                     <span className="text-xs font-mono text-cyan-400">{col}</span>
                     <span className="text-[10px] text-slate-600 uppercase font-black">{i % 2 === 0 ? 'Float64' : 'String'}</span>
                  </div>
               ))}
            </div>
            <div className="mt-10 p-5 bg-cyan-500/5 border border-cyan-500/20 rounded-xl flex justify-between items-center">
               <span className="text-[10px] font-black uppercase text-cyan-500">Entropy Score</span>
               <span className="text-xl font-bold">0.84</span>
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-8 font-sans">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-xl">
               <Grid className="w-8 h-8" />
            </div>
            <h2 className="text-5xl font-display font-bold leading-tight">Granular <br/><span className="text-cyan-400 italic font-light">Schema Overrides.</span></h2>
            <p className="text-xl text-slate-400 leading-relaxed font-medium">
              Don't be constrained by auto-detection. Override data types, define custom temporal windows, and set specific normalization guardrails for every column in your lab.
            </p>
            <div className="grid grid-cols-2 gap-4 font-mono">
               <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                  <Code2 className="text-cyan-500 mb-4" />
                  <h4 className="font-bold text-xs">Type_Cast()</h4>
               </div>
               <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                  <Database className="text-cyan-500 mb-4" />
                  <h4 className="font-bold text-xs">SQL_Bind()</h4>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURE: SANDBOX MODE / EXPERIMENTATION */}
      <section className="py-40 max-w-7xl mx-auto px-6 font-sans">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
           <div className="space-y-10">
              <h2 className="text-5xl font-display font-bold text-white">Non-Destructive <br/><span className="text-cyan-400">Sandbox.</span></h2>
              <p className="text-xl text-slate-400 leading-relaxed font-medium">
                 Test complex transformations in an ephemeral branch. VisionGrid AI lets you fork your dataset, apply experimental logic, and preview the results before committing them to the primary authoritative version.
              </p>
              <ul className="space-y-6">
                 {[
                   { t: "Branch Experimentation", d: "Forge new dimensions without altering your raw buffer." },
                   { t: "Atomic Commits", d: "Roll back to any previous checkpoint in the version timeline instantly." }
                 ].map((item, i) => (
                    <div key={i} className="flex gap-4 p-6 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl hover:border-cyan-500/30 transition-all font-sans">
                       <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400"><FlaskConical className="w-5 h-5" /></div>
                       <div>
                          <h4 className="font-bold mb-1 text-white">{item.t}</h4>
                          <p className="text-slate-500 text-sm leading-relaxed">{item.d}</p>
                       </div>
                    </div>
                 ))}
              </ul>
           </div>
           <div className="relative aspect-video bg-[#050914] border border-slate-800 rounded-2xl p-12 shadow-2xl flex flex-col justify-center items-center group">
              <div className="absolute inset-0 flex items-center justify-center opacity-5">
                 <FlaskConical className="w-64 h-64" />
              </div>
              <div className="space-y-4 w-full font-mono">
                 <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-600">
                    <span>Active Sandbox</span>
                    <span className="text-amber-500">Not Committed</span>
                 </div>
                 <div className="w-full h-8 bg-amber-500/10 border border-amber-500/30 rounded-lg" />
                 <div className="w-3/4 h-8 bg-amber-500/20 border border-amber-500/30 rounded-lg" />
                 <div className="flex gap-4 mt-10">
                    <button className="flex-1 py-3 bg-emerald-600 text-white rounded font-bold text-[10px] uppercase">Commit to v2</button>
                    <button className="flex-1 py-3 bg-rose-600/10 text-rose-500 border border-rose-500/30 rounded font-bold text-[10px] uppercase">Discard</button>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* 6. AI COPILOT: THE TECHNICAL PARTNER */}
      <section className="py-40 bg-cyan-600 relative overflow-hidden font-sans">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
           <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-white font-bold mb-12">
              <Mic className="w-5 h-5 animate-pulse" /> Technical Partner Protocol
           </div>
           <h2 className="text-4xl md:text-7xl font-display font-bold text-white mb-8 leading-tight tracking-tighter">Your Code, <br/><span className="text-cyan-100">Supercharged.</span></h2>
           <p className="text-2xl text-cyan-100 mb-16 max-w-3xl mx-auto font-medium leading-relaxed opacity-95">
             "VisionGrid, apply a Z-score normalization to the revenue column, filter out the top 1% of outliers, and update the primary dashboard view."
           </p>
           <button onClick={onStart} className="bg-slate-950 text-white px-14 py-6 rounded-lg font-black uppercase tracking-widest text-sm hover:scale-105 transition-transform shadow-2xl active:scale-95">
              Launch Analyst Console
           </button>
        </div>
      </section>

      {/* 7. USE CASE LIBRARY GRID */}
      <section className="py-40 max-w-7xl mx-auto px-6 font-sans">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white uppercase tracking-tighter">Analytical <span className="text-cyan-400">Templates.</span></h2>
          <p className="text-slate-500 font-mono">Boilerplate for rapid technical discovery.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Outlier Filtration", desc: "Standardized logic for identifying statistical anomalies across multivariate streams.", impact: "Noise Removal" },
            { title: "Temporal Shifting", desc: "Re-index time-series data across 40+ timezones automatically.", impact: "Global Parity" },
            { title: "JSON Flattening", desc: "Convert deep-nested objects into a flat analytical buffer in milliseconds.", impact: "Rapid Ingest" },
            { title: "Correlation Matrix", desc: "Generate a full heatmap of dependencies between every numeric column.", impact: "Insight Discovery" },
            { title: "Feature Engineering", desc: "AI-suggested calculated columns based on industry specific benchmarks.", impact: "Alpha Gain" },
            { title: "Export Pipeline", desc: "Sync transformed datasets to S3, BigQuery, or Snowflake via authenticated webhook.", impact: "Data Sync" },
          ].map((uc, i) => (
            <div key={i} className="group p-10 bg-slate-900 border border-slate-800 rounded-2xl hover:border-cyan-500/30 transition-all shadow-xl relative overflow-hidden">
              <h4 className="text-xl font-bold mb-4 relative z-10 text-white font-mono">{uc.title}</h4>
              <p className="text-slate-400 mb-8 text-sm leading-relaxed relative z-10">{uc.desc}</p>
              <div className="pt-6 border-t border-slate-800 flex justify-between items-center relative z-10 font-mono">
                <span className="text-[10px] uppercase font-black text-slate-600 tracking-widest">Protocol</span>
                <span className="text-cyan-400 font-bold text-xs">{uc.impact}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. SECURITY: ENCRYPTION & AUDIT */}
      <section className="py-40 bg-[#030712] border-y border-white/5 font-sans">
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-24">
            <div className="flex-1 space-y-8">
               <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl w-fit text-cyan-400 shadow-xl">
                  <Lock className="w-8 h-8" />
               </div>
               <h2 className="text-5xl font-display font-bold leading-tight text-white uppercase tracking-tighter">Security <br/>Sovereignty.</h2>
               <p className="text-xl text-slate-400 leading-relaxed font-medium">
                  VisionGrid is built for the professional who manages sensitive assets. We implement full <strong>Atomic Transaction Logs</strong>, so every line of code executed in the lab is audited and linked to an identity.
               </p>
               <div className="flex gap-4">
                  {['AES-256', 'TLS 1.3', 'SOC2'].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-[10px] font-black uppercase text-slate-600 tracking-widest font-mono">{tag}</span>
                  ))}
               </div>
            </div>
            <div className="flex-1 w-full bg-slate-900 border border-slate-800 rounded-2xl p-12 shadow-2xl relative overflow-hidden group">
               <div className="font-mono text-[10px] text-slate-500 space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-slate-950/60 rounded-xl border border-white/5">
                     <span className="text-emerald-500">✓</span>
                     <span>[AUDIT] CODE_BLOCK executed by usr_8829</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-slate-950/60 rounded-xl border border-white/5">
                     <span className="text-emerald-500">✓</span>
                     <span>[SYNC] Atomic commit successful (SHA-256)</span>
                  </div>
                  <div className="h-px bg-slate-800 w-full my-4" />
                  <p className="text-[11px] text-cyan-400 italic">"Full technical lineage preserved for compliance review."</p>
               </div>
            </div>
         </div>
      </section>

      {/* 9. DEPLOYMENT ROADMAP */}
      <section className="py-40 bg-slate-950 font-sans">
        <div className="max-w-5xl mx-auto px-6 text-center">
           <h2 className="text-4xl md:text-6xl font-display font-bold mb-20 text-white tracking-tighter uppercase">Lab Roadmap.</h2>
           <div className="flex flex-col md:flex-row justify-between items-start gap-12">
              {[
                { id: "01", t: "Bind", d: "Link Data Source" },
                { id: "02", t: "Branch", d: "Open Sandbox" },
                { id: "03", t: "Code", d: "Execute Logic" },
                { id: "04", t: "Sync", d: "Commit to Prod" }
              ].map((step, i) => (
                <div key={i} className="flex-1 text-center group">
                   <div className="w-20 h-20 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:border-cyan-500 group-hover:text-cyan-400 transition-all shadow-xl">
                      <span className="text-2xl font-mono font-bold">{step.id}</span>
                   </div>
                   <h4 className="font-bold text-white mb-2 font-mono uppercase text-xs">{step.t}</h4>
                   <p className="text-[10px] text-slate-500 font-mono leading-relaxed">{step.d}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* 10. SOCIAL PROOF / LOGOS */}
      <section className="py-24 border-t border-white/5 bg-[#030712] opacity-30 grayscale overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-20 items-center">
          <div className="flex items-center gap-3 font-display font-bold text-2xl"><Terminal className="w-8 h-8" /> CodeFlow</div>
          <div className="flex items-center gap-3 font-display font-bold text-2xl"><Cpu className="w-8 h-8" /> NeuralLab</div>
          <div className="flex items-center gap-3 font-display font-bold text-2xl"><Database className="w-8 h-8" /> DataCore</div>
          <div className="flex items-center gap-3 font-display font-bold text-2xl"><Globe className="w-8 h-8" /> GlobalSync</div>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="py-60 text-center px-6 relative overflow-hidden bg-[#030712]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.1)_0%,transparent_70%)] pointer-events-none" />
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="relative z-10">
          <h2 className="text-5xl md:text-[9rem] font-display font-black text-white mb-12 leading-[0.8] tracking-tighter uppercase">Code with <br/> <span className="text-cyan-400 italic font-light">Authority.</span></h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button onClick={onStart} className="px-14 py-6 bg-white text-slate-950 rounded font-black uppercase tracking-widest text-lg hover:scale-105 transition-transform shadow-[0_0_60px_rgba(255,255,255,0.2)] active:scale-95">system_start --lab</button>
            <button className="px-14 py-6 bg-slate-900 border border-white/10 text-white rounded font-black uppercase tracking-widest text-lg hover:bg-slate-800 transition-all flex items-center gap-4 justify-center">
              API Docs <Code className="w-6 h-6" />
            </button>
          </div>
          <p className="mt-12 text-slate-600 font-bold text-xs uppercase tracking-[0.4em]">Developer Sandbox Ready • Full API access</p>
        </motion.div>
      </section>
    </div>
  );
}