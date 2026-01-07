
import React, { useRef, useState, useEffect } from 'react';
import { motion as m } from 'framer-motion';
const motion = m as any;
import { 
  Stethoscope, ShieldCheck, Zap, TrendingUp, ArrowRight, CheckCircle2, 
  Heart, Activity, Microscope, LifeBuoy, FileText, Briefcase, Eye,
  Lock, Globe, Database, HardDrive, Target, Layers, Mic
} from 'lucide-react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis } from 'recharts';

const clinicalData = [
  { patient: 1, vitals: 85, outcome: 12, risk: 100 },
  { patient: 2, vitals: 45, outcome: 45, risk: 200 },
  { patient: 3, vitals: 15, outcome: 95, risk: 150 },
  { patient: 4, vitals: 85, outcome: 21, risk: 400 },
  { patient: 5, vitals: 60, outcome: 60, risk: 50 },
];

export default function HealthcareUseCase({ onStart }: { onStart: () => void }) {
  const chartRef = useRef<HTMLDivElement>(null);
  const [isMeasured, setIsMeasured] = useState(false);

  useEffect(() => {
    if (!chartRef.current) return;
    const obs = new ResizeObserver(e => {
       if (e[0].contentRect.width > 0) setIsMeasured(true);
    });
    obs.observe(chartRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="bg-[#030712] text-white selection:bg-emerald-500/30">
      {/* 1. CINEMATIC HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=2000&q=80" 
            className="w-full h-full object-cover opacity-10 grayscale"
            alt="Healthcare Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-transparent to-[#030712]" />
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-emerald-500/5 blur-[150px] rounded-full"
          />
        </div>

        <div className="relative z-10 text-center max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase tracking-[0.3em] mb-10">
              <ShieldCheck className="w-4 h-4" /> HIPAA-Grade Clinical Intelligence
            </div>
            <h1 className="text-6xl md:text-[9rem] font-display font-bold mb-8 leading-[0.85] tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-emerald-600">
              Healthcare <br/> <span className="italic font-light">Precision.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
              Consolidate clinical telemetry and EHR logs into narrated, diagnostic-ready strategy. Move from reactive care to predictive medicine.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button onClick={onStart} className="bg-white text-slate-950 px-12 py-5 rounded-[2rem] font-black uppercase tracking-widest text-sm hover:bg-emerald-50 transition-all shadow-[0_0_60px_rgba(255,255,255,0.1)] hover:scale-105 active:scale-95">
                Start Clinical Scan
              </button>
              <button className="bg-slate-900 border border-slate-700 px-12 py-5 rounded-[2rem] font-black uppercase tracking-widest text-sm hover:bg-slate-800 transition-all flex items-center gap-2 group">
                View Outcome Metrics <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CORE HEALTH METRICS */}
      <section className="py-20 border-y border-white/5 bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
           {[
             { label: 'Diagnostic Precision', val: '98.4%', icon: Microscope },
             { label: 'Outcome Stability', val: '92.1%', icon: Heart },
             { label: 'Telemetry Volume', val: '12.4M', icon: Activity },
             { label: 'Compliance Score', val: '100%', icon: ShieldCheck }
           ].map((s, i) => (
             <div key={i} className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-emerald-500 mb-2">
                  <s.icon className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{s.label}</span>
                </div>
                <div className="text-4xl font-display font-bold text-white tracking-tight">{s.val}</div>
             </div>
           ))}
        </div>
      </section>

      {/* 3. THE PROBLEM: DATA FATIGUE */}
      <section className="py-40 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
         <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight text-white">Clinicians are <br/><span className="text-emerald-500">Signal-Blind.</span></h2>
            <p className="text-xl text-slate-400 leading-relaxed mb-10 font-medium">
              A modern hospital generates billions of telemetry signals per day. Most of this data is discarded or ignored because humans cannot process high-frequency variance at that scale. VisionGrid AI implementation closes the loop between telemetry and action.
            </p>
            <div className="space-y-6">
               {[
                 { t: "Telemetry Sprawl", d: "90% of ICU vitals data is never analyzed longitudinally, missing early warning signals." },
                 { t: "EHR Sinks", d: "Patient history is trapped in unstructured legacy formats that block predictive diagnostics." }
               ].map((item, i) => (
                 <div key={i} className="flex gap-4">
                    <div className="mt-1 w-6 h-6 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-xs">!</div>
                    <div>
                      <h4 className="font-bold text-white uppercase text-xs tracking-widest mb-1">{item.t}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.d}</p>
                    </div>
                 </div>
               ))}
            </div>
         </motion.div>
         <div className="relative">
            <div className="absolute -inset-10 bg-emerald-500/5 blur-[120px] rounded-full" />
            <div className="relative bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-2xl overflow-hidden group">
               <div className="flex justify-between items-center pb-6 border-b border-white/5 mb-8">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Scan: ICU_WING_B</span>
                  <div className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">VITAL_OPTIMAL</div>
               </div>
               <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-300">Respiration Parity</span>
                    <span className="text-emerald-400 font-mono text-xs">Nominal</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                     <motion.div animate={{ width: ['20%', '80%', '60%', '95%', '100%'] }} transition={{ duration: 5, repeat: Infinity }} className="h-full bg-emerald-500" />
                  </div>
               </div>
               <p className="mt-10 text-[11px] text-slate-400 italic leading-relaxed">"Longitudinal telemetry scan complete. Patient recovery trajectory is 12% above mean. No intervention required for active cohort."</p>
            </div>
         </div>
      </section>

      {/* 4. FEATURE: OUTCOME CORRELATION CLUSTERING */}
      <section className="py-40 bg-slate-950 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1 relative h-[500px] bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/5 to-transparent pointer-events-none" />
            <h4 className="font-bold uppercase tracking-widest text-[10px] text-slate-500 mb-8">Outcome Correlation Cluster</h4>
            <div ref={chartRef} className="h-[250px] w-full">
              {isMeasured && (
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis type="number" dataKey="vitals" name="Vital Stability" stroke="#64748b" />
                    <YAxis type="number" dataKey="outcome" name="Recovery Rate" stroke="#64748b" />
                    <ZAxis type="number" dataKey="risk" range={[100, 1000]} name="Risk Profile" />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter name="Patient Profiles" data={clinicalData} fill="#10b981" fillOpacity={0.6} />
                  </ScatterChart>
                </ResponsiveContainer>
              )}
            </div>
            <div className="mt-10 flex justify-between items-end">
               <div>
                 <div className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-2">Cluster Stability</div>
                 <div className="text-3xl font-display font-bold text-white">94%</div>
               </div>
               <button className="text-emerald-400 text-sm font-bold flex items-center gap-2 hover:translate-x-1 transition-transform">Run Diagnostic Scan <ArrowRight className="w-4 h-4" /></button>
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shadow-xl">
               <Microscope className="w-8 h-8" />
            </div>
            <h2 className="text-5xl font-display font-bold leading-tight text-white">Diagnostic <br/><span className="text-emerald-500 italic font-light">Synthesizer.</span></h2>
            <p className="text-xl text-slate-400 leading-relaxed font-medium">
              VisionGrid identifies the non-obvious correlations between longitudinal vitals and long-term recovery. Our engine processes multi-jurisdictional data to find cluster anomalies in population health before they escalate.
            </p>
          </div>
        </div>
      </section>
      {/* ... rest of component ... */}
    </div>
  );
}
