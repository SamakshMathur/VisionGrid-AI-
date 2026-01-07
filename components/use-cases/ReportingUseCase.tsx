import React from 'react';
import { motion as m } from 'framer-motion';
const motion = m as any;
import { 
  FileText, Send, Share2, Layers, Zap, ArrowRight, CheckCircle2,
  Database, HardDrive, Layout, Code, Briefcase, Mic, Search,
  ShieldCheck, Globe, Landmark, Target, Activity, FileCheck
} from 'lucide-react';

export default function ReportingUseCase({ onStart }: { onStart: () => void }) {
   return (
      <div className="bg-[#f3f4f6] text-slate-900 selection:bg-blue-100">
      {/* 1. CINEMATIC HERO */}
      <section className="relative h-screen flex flex-col items-center justify-center bg-white border-b border-slate-200 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <div className="absolute top-0 left-1/4 w-px h-full bg-slate-300" />
           <div className="absolute top-0 left-2/4 w-px h-full bg-slate-300" />
           <div className="absolute top-0 left-3/4 w-px h-full bg-slate-300" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-6xl">
           <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-[0.3em] mb-10">
                <FileCheck className="w-4 h-4" /> Board-Ready Reporting Core
              </div>
              <h1 className="text-7xl md:text-[9rem] font-display font-black mb-8 leading-[0.85] tracking-tighter text-slate-900">
                Reports <br/> <span className="text-blue-600 italic font-light">at Rest.</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
                Automate your entire reporting pipeline. From data ingestion to board-ready PDFs and narrated summaries, in seconds.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button onClick={onStart} className="bg-blue-600 text-white px-14 py-6 rounded-[2.5rem] font-black uppercase tracking-widest text-lg hover:bg-blue-700 transition-all flex items-center gap-4 mx-auto shadow-[0_0_50px_rgba(37,99,235,0.2)] hover:scale-105 active:scale-95">
                   Automate My Output <Send />
                </button>
              </div>
           </motion.div>
        </div>
      </section>

      {/* 2. AUTOMATION STATS */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
           {[
             { label: 'Time Recaptured', val: '40h/mo', icon: Zap },
             { label: 'Report Latency', val: '2.4s', icon: Activity },
             { label: 'Manual Error Rate', val: '0.0%', icon: ShieldCheck },
             { label: 'Stakeholder NPS', val: '94.2', icon: Target }
           ].map((s, i) => (
             <div key={i} className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-blue-600 mb-2">
                  <s.icon className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{s.label}</span>
                </div>
                <div className="text-4xl font-display font-bold text-slate-900 tracking-tight">{s.val}</div>
             </div>
           ))}
        </div>
      </section>

      {/* 3. THE PROBLEM: THE MONDAY MORNING SPRINT */}
      <section className="py-40 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
         <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight text-slate-900">Stop the <br/><span className="text-blue-600">Manual Grind.</span></h2>
            <p className="text-xl text-slate-500 leading-relaxed mb-10 font-medium">
              Data teams spend 80% of their month preparing for the 20% of time spent in the boardroom. VisionGrid AI implementation automates the "plumbing" of data science—cleaning, formatting, and visualizing—so you can focus on the narrative.
            </p>
            <div className="space-y-6">
               {[
                 { t: "The Formatting Trap", d: "Analysts spend hours in Excel just matching colors and scaling axes." },
                 { t: "Stale Insights", d: "By the time a report is finished, the data is already 48 hours old." }
               ].map((item, i) => (
                 <div key={i} className="flex gap-4">
                    <div className="mt-1 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">!</div>
                    <div>
                      <h4 className="font-bold text-slate-900 uppercase text-xs tracking-widest mb-1">{item.t}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.d}</p>
                    </div>
                 </div>
               ))}
            </div>
         </motion.div>
         <div className="relative">
            <div className="absolute -inset-10 bg-blue-500/5 blur-[120px] rounded-full" />
            <div className="relative bg-white border border-slate-200 rounded-[3rem] p-12 shadow-2xl overflow-hidden group">
               <div className="flex justify-between items-center pb-6 border-b border-slate-100 mb-10">
                  <h4 className="font-bold uppercase tracking-widest text-[10px] text-slate-400">Live Synthesis Pipe</h4>
                  <span className="px-2 py-0.5 rounded bg-emerald-500 text-white text-[10px] font-bold">NODE_SYNCED</span>
               </div>
               <div className="space-y-6">
                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 shadow-sm"><FileText /></div>
                     <div>
                        <div className="text-sm font-bold">Monthly_Board_Brief.pdf</div>
                        <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Version 2.4 Final</div>
                     </div>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                     <motion.div animate={{ width: ['0%', '100%'] }} transition={{ duration: 3, repeat: Infinity }} className="h-full bg-blue-500" />
                  </div>
               </div>
               <p className="mt-10 text-[11px] text-slate-400 italic leading-relaxed">"Report compilation successful. AI narrative for APAC revenue spike added to page 4. Distribution ready."</p>
            </div>
         </div>
      </section>

         {/* 4. FEATURE: NARRATED SUMMARIES */}
         <section className="py-40 bg-slate-900 text-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
               {/* Add your content here for the two columns */}
            </div>
         </section>
      </div>
   );
}