
import React from 'react';
import { motion as m } from 'framer-motion';
const motion = m as any;
import { 
  ArrowLeft, FileText, ShieldCheck, Zap, 
  Brain, Database, Terminal, Cpu, Lock, 
  Search, CheckCircle2, ChevronRight, Globe, Code
} from 'lucide-react';

interface WhitepaperPageProps {
  onNavigateBack: () => void;
  onNavigateHome: () => void;
}

const WhitepaperPage: React.FC<WhitepaperPageProps> = ({ onNavigateBack, onNavigateHome }) => {
  return (
    <div className="bg-[#0b1120] min-h-screen text-white pt-32 pb-40">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Navigation */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center justify-between mb-16"
        >
          <button 
            onClick={onNavigateBack}
            className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-widest hover:-translate-x-1 transition-transform"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Pipeline
          </button>
          <span className="text-[10px] font-mono text-slate-500 uppercase">Document Ref: VG-WP-2024-03</span>
        </motion.div>

        {/* Hero */}
        <header className="mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-8">
            <FileText className="w-3 h-3" /> Technical Specification
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 leading-tight tracking-tighter">
            The VisionGrid <br/> <span className="text-cyan-400">Architecture.</span>
          </h1>
          <p className="text-xl text-slate-400 leading-relaxed max-w-2xl italic">
            "A comprehensive analysis of neural data ingestion, distributed schema inference, and LLM-driven strategic narrative protocols."
          </p>
        </header>

        {/* TOC / Quick Links */}
        <div className="grid md:grid-cols-3 gap-4 mb-32">
          {['Neural Protocol', 'Schema Topology', 'Strategic Core'].map((label, i) => (
            <div key={label} className="p-4 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-between group cursor-pointer hover:border-cyan-500/50 transition-all">
               <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">0{i+1}. {label}</span>
               <ChevronRight className="w-4 h-4 text-slate-700 group-hover:text-cyan-400 transition-colors" />
            </div>
          ))}
        </div>

        {/* SECTION 01: INGESTION */}
        <section className="space-y-10 mb-32">
           <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
              <Database className="w-6 h-6 text-cyan-500" />
              <h2 className="text-2xl font-bold uppercase tracking-widest">01. Neural Ingestion Protocol</h2>
           </div>
           <div className="prose prose-invert max-w-none prose-p:text-slate-400 prose-p:leading-relaxed prose-strong:text-white">
              <p>
                VisionGrid AI implements a <strong>multi-vector ingestion engine</strong> designed for high-frequency, fragmented data environments. Unlike traditional ETL pipelines, our <strong>Atomic Buffer System</strong> ensures data immutability from the moment of capture.
              </p>
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8 my-10 font-mono text-xs text-cyan-200/60 leading-loose">
                <div className="flex gap-4">
                  <span className="text-indigo-500">PROTOCOL:</span>
                  <span>AES-256-GCM_HANDSHAKE</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-indigo-500">RESIDENCY:</span>
                  <span>EPHEMERAL_BUFFER_MODE</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-indigo-500">PARITY:</span>
                  <span>HASH_VERIFIED (SHA-256)</span>
                </div>
              </div>
              <p>
                Every record is wrapped in a metadata envelope containing source lineage, temporal stamps, and a cryptographic hash. This allows for <strong>Zero-Latency Rollbacks</strong> across the version stack.
              </p>
           </div>
        </section>

        {/* SECTION 02: SCHEMA TOPOLOGY */}
        <section className="space-y-10 mb-32">
           <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
              <Brain className="w-6 h-6 text-indigo-500" />
              <h2 className="text-2xl font-bold uppercase tracking-widest">02. Distributed Schema Inference</h2>
           </div>
           <div className="prose prose-invert max-w-none prose-p:text-slate-400 prose-p:leading-relaxed">
              <p>
                Traditional data tools require manual mapping. VisionGrid utilizes <strong>Neural Fingerprinting</strong> to detect the underlying topology of a dataset. Our engine scans for:
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
                 {[
                   { t: "Temporal Density", d: "Automatic identification of seasonality and cyclical patterns." },
                   { t: "Categorical Entropy", d: "Measuring the unique values vs row count for dimension strength." },
                   { t: "Multivariate Synergy", d: "Initial correlation scan to find hidden dependencies." },
                   { t: "Anomaly Probability", d: "Z-Score analysis across numeric distributions." }
                 ].map(item => (
                   <li key={item.t} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl m-0">
                      <h4 className="text-white font-bold mb-2 m-0">{item.t}</h4>
                      <p className="text-xs text-slate-500 m-0 leading-relaxed">{item.d}</p>
                   </li>
                 ))}
              </ul>
           </div>
        </section>

        {/* SECTION 03: STRATEGIC CORE */}
        <section className="space-y-10 mb-32">
           <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
              <Cpu className="w-6 h-6 text-emerald-500" />
              <h2 className="text-2xl font-bold uppercase tracking-widest">03. The Strategic Narrative Core</h2>
           </div>
           <div className="prose prose-invert max-w-none prose-p:text-slate-400 prose-p:leading-relaxed">
              <p>
                The final stage of the VisionGrid pipeline is the conversion of statistical output into <strong>Strategic Intelligence</strong>. This is handled by our fine-tuned <strong>Gemini 3 Pro</strong> integration.
              </p>
              <p>
                Unlike generic LLMs, the Strategic Core is constrained by <strong>Mathematical Guardrails</strong>. It cannot hallucinate trends; it can only interpret verified variances detected in Stage 02.
              </p>
              <div className="bg-gradient-to-r from-indigo-900/20 to-cyan-900/20 border border-indigo-500/20 rounded-[2.5rem] p-10 flex items-center gap-10">
                 <Zap className="w-12 h-12 text-cyan-400 shrink-0 animate-pulse" />
                 <div>
                    <h4 className="text-white font-bold mb-2">Narrative Synthesis Latency</h4>
                    <p className="text-sm text-slate-400">P99 response time for full executive reports is <strong>2.4 seconds</strong> across datasets up to 10M rows.</p>
                 </div>
              </div>
           </div>
        </section>

        {/* Footer / CTA */}
        <footer className="pt-20 border-t border-slate-800 flex flex-col items-center text-center">
           <div className="flex gap-8 mb-12 opacity-30 grayscale">
              <Lock className="w-8 h-8" />
              <Globe className="w-8 h-8" />
              <ShieldCheck className="w-8 h-8" />
              <Terminal className="w-8 h-8" />
           </div>
           <h3 className="text-2xl font-bold mb-6">Built for Industrial Intelligence.</h3>
           <div className="flex gap-4">
              <button 
                onClick={onNavigateHome}
                className="bg-white text-slate-950 px-8 py-3 rounded-xl font-bold hover:bg-cyan-50 transition-all shadow-xl"
              >
                Launch Platform
              </button>
              <button className="bg-slate-900 border border-slate-800 text-slate-400 px-8 py-3 rounded-xl font-bold hover:text-white transition-all">
                Download PDF Version
              </button>
           </div>
           <p className="mt-12 text-[10px] font-mono text-slate-600 uppercase tracking-[0.4em]">VisionGrid AI &copy; 2024</p>
        </footer>

      </div>
    </div>
  );
};

export default WhitepaperPage;
