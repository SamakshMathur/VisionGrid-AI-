
import React, { useRef, useState, useEffect } from 'react';
import { motion as m } from 'framer-motion';
const motion = m as any;
import { 
  Factory, ShieldCheck, Zap, TrendingUp, ArrowRight, CheckCircle2, 
  Cpu, Settings, Activity, Gauge, Box, Briefcase, AlertTriangle,
  HardDrive, Database, Layers, Target, Globe, Mic, Wrench, Lock
} from 'lucide-react';
import { BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';

const sensorData = [
  { time: '00:00', temp: 180, vib: 10 },
  { time: '04:00', temp: 185, vib: 12 },
  { time: '08:00', temp: 210, vib: 45 },
  { time: '12:00', temp: 245, vib: 85 },
  { time: '16:00', temp: 220, vib: 30 },
  { time: '20:00', temp: 190, vib: 15 },
];

export default function ManufacturingUseCase({ onStart }: { onStart: () => void }) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const [isMeasured, setIsMeasured] = useState(false);

  useEffect(() => {
    if (!chartContainerRef.current) return;
    const obs = new ResizeObserver(e => {
       if (e[0].contentRect.width > 0) setIsMeasured(true);
    });
    obs.observe(chartContainerRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="bg-[#030712] text-white selection:bg-amber-500/30">
      {/* 1. CINEMATIC HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 bg-slate-950">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2000&q=80" 
            className="w-full h-full object-cover opacity-10 grayscale"
            alt="Manufacturing Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-transparent to-[#030712]" />
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-amber-500/5 blur-[150px] rounded-full"
          />
        </div>

        <div className="relative z-10 text-center max-w-6xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-black uppercase tracking-[0.3em] mb-10">
              <Factory className="w-4 h-4" /> Industry 4.0 Neural Core
            </div>
            <h1 className="text-6xl md:text-[9rem] font-display font-bold mb-8 leading-[0.85] tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-100 to-amber-600">
              Manufacture <br/> <span className="italic font-light">Optimized.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 font-medium leading-relaxed">
              Eliminate unplanned downtime. Convert high-frequency PLC sensor data into narrated, predictive operational strategies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. CORE OPERATIONAL STATS */}
      <section className="py-20 border-y border-white/5 bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
           {[
             { label: 'Asset Uptime', val: '99.8%', icon: ShieldCheck },
             { label: 'Throughput Yield', val: '94.2%', icon: Gauge },
             { label: 'Energy Savings', val: '15.4%', icon: Zap },
             { label: 'Defect Reduction', val: '40.1%', icon: Box }
           ].map((s, i) => (
             <div key={i} className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-amber-500 mb-2">
                  <s.icon className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{s.label}</span>
                </div>
                <div className="text-4xl font-display font-bold text-white tracking-tight">{s.val}</div>
             </div>
           ))}
        </div>
      </section>

      {/* 3. THE PROBLEM: LEGACY SILOS */}
      <section className="py-40 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
         <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight text-white">Sensor Data is <br/><span className="text-amber-500">Trapped.</span></h2>
            <p className="text-xl text-slate-400 leading-relaxed mb-10">
              Modern factories generate terabytes of SCADA and PLC logs, yet most plants only react after a failure occurs. VisionGrid AI ingests these high-frequency streams in real-time, building a "Digital Twin" profile that identifies wear-and-tear patterns weeks before a physical inspection.
            </p>
         </motion.div>
         <div className="relative">
            <div className="absolute -inset-10 bg-amber-500/5 blur-[120px] rounded-full" />
            <div className="relative bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-2xl overflow-hidden group">
               <div className="flex justify-between items-center pb-6 border-b border-white/5 mb-8">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Scan: UNIT_04_CONVEYOR</span>
                  <div className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 text-[10px] font-bold">WEAR_ANOMALY</div>
               </div>
               <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-300">Vibration Amplitude</span>
                    <span className="text-rose-400 font-mono text-xs">+42% Variance</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                     <motion.div animate={{ width: ['20%', '80%', '60%', '95%', '100%'] }} transition={{ duration: 5, repeat: Infinity }} className="h-full bg-rose-500 shadow-[0_0_10px_#f43f5e]" />
                  </div>
               </div>
               <p className="mt-10 text-[11px] text-slate-400 italic leading-relaxed">"High-frequency vibration detected in primary bearing. Correlation with thermal surge in motor housing. Failure predicted in 72 operating hours. Recommend scheduling service."</p>
            </div>
         </div>
      </section>

      {/* 4. FEATURE: PREDICTIVE TELEMETRY SCAN */}
      <section className="py-40 bg-slate-950 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1 relative h-[500px] bg-slate-900 border border-slate-800 rounded-[3rem] p-12 shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/5 to-transparent pointer-events-none" />
            <h4 className="font-bold uppercase tracking-widest text-[10px] text-slate-500 mb-8">Machine Telemetry Scan: Unit_04</h4>
            <div ref={chartContainerRef} className="h-[250px] w-full">
              {isMeasured && (
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                  <LineChart data={sensorData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                    <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                    <YAxis stroke="#64748b" fontSize={11} />
                    <Tooltip contentStyle={{backgroundColor:'#0f172a', border:'none', borderRadius:'12px'}} />
                    <Line type="monotone" dataKey="temp" stroke="#f59e0b" strokeWidth={3} dot={{r:4}} />
                    <Line type="monotone" dataKey="vib" stroke="#ef4444" strokeWidth={3} dot={{r:4}} />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
            <div className="mt-10 flex justify-between items-end">
               <div>
                 <div className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-2">Confidence Level</div>
                 <div className="text-3xl font-display font-bold text-white">92%</div>
               </div>
               <button className="text-amber-400 text-sm font-bold flex items-center gap-2 hover:translate-x-1 transition-transform">Run Digital Twin <ArrowRight className="w-4 h-4" /></button>
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shadow-xl">
               <Settings className="w-8 h-8" />
            </div>
            <h2 className="text-5xl font-display font-bold leading-tight text-white">Digital Twin <br/><span className="text-amber-500 italic font-light">Synthesizer.</span></h2>
            <p className="text-xl text-slate-400 leading-relaxed font-medium">
              VisionGrid creates a neural representation of your plant floor. By correlating vibration, heat, and electrical load, we identify the 'Goldilocks' operational state where yield is maximized and wear is minimized.
            </p>
          </div>
        </div>
      </section>
      {/* ... rest of component ... */}
    </div>
  );
}
