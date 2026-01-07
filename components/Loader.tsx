
import React, { useState, useEffect, useMemo } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;

/**
 * CORE SKELETON PRIMITIVE
 * Professional pulsing state for perceived loading speed.
 */
// Fix: added key to props definition to resolve React key assignment errors in mapped lists
export const Skeleton = ({ className, style }: { className?: string; style?: React.CSSProperties; key?: any }) => (
  <div className={`animate-pulse bg-slate-800/50 rounded-lg ${className}`} style={style} />
);

export const ChartSkeleton = () => (
  <div className="bg-slate-900/40 border border-slate-800/60 rounded-[2rem] p-6 flex flex-col h-[400px] space-y-6">
    <div className="flex justify-between items-start">
      <div className="space-y-3">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-3 w-64" />
      </div>
    </div>
    <div className="flex-1 flex items-end gap-3 pb-4 px-2">
      {[...Array(12)].map((_, i) => (
        <Skeleton key={i} className="flex-1" style={{ height: `${20 + Math.random() * 70}%`, opacity: 0.3 + (i * 0.05) }} />
      ))}
    </div>
  </div>
);

export const InsightSkeleton = () => (
  <div className="p-6 bg-slate-950/40 border border-slate-800/50 rounded-3xl flex flex-col gap-5 min-h-[180px]">
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-3">
        <Skeleton className="w-3 h-3 rounded-full" />
        <Skeleton className="h-5 w-32" />
      </div>
      <Skeleton className="h-8 w-8 rounded-lg" />
    </div>
    <div className="space-y-2">
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-4/5" />
    </div>
    <div className="mt-auto pt-4 flex justify-between items-center">
      <Skeleton className="h-4 w-20" />
      <Skeleton className="h-4 w-12" />
    </div>
  </div>
);

export const TableSkeleton = ({ rows = 5 }: { rows?: number }) => (
  <div className="bg-slate-900/40 border border-slate-800 rounded-3xl overflow-hidden">
    <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-950/60">
       <div className="flex items-center gap-4">
          <Skeleton className="w-10 h-10 rounded-lg" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-2 w-32" />
          </div>
       </div>
       <div className="flex gap-2">
         <Skeleton className="h-8 w-20 rounded-lg" />
         <Skeleton className="h-8 w-24 rounded-lg" />
       </div>
    </div>
    <div className="p-6 space-y-4">
       <div className="flex gap-4 mb-6">
          {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-4 flex-1" />)}
       </div>
       {[...Array(rows)].map((_, i) => (
         <div key={i} className="flex gap-4 py-3 border-b border-slate-800/30 last:border-0">
            {[...Array(6)].map((_, j) => <Skeleton key={j} className="h-3 flex-1 opacity-40" />)}
         </div>
       ))}
    </div>
  </div>
);

export const TimelineSkeleton = () => (
  <div className="bg-slate-900/40 border border-slate-800 rounded-[2.5rem] p-8 mb-8">
     <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
           <Skeleton className="w-10 h-10 rounded-lg" />
           <Skeleton className="h-5 w-48" />
        </div>
        <Skeleton className="h-4 w-40" />
     </div>
     <div className="flex items-center gap-12 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-8 shrink-0">
             <div className="flex flex-col items-center gap-4">
                <Skeleton className="w-16 h-16 rounded-2xl" />
                <Skeleton className="h-2 w-12" />
             </div>
             {i < 4 && <Skeleton className="w-12 h-0.5" />}
          </div>
        ))}
     </div>
  </div>
);

export const DashboardSkeleton = () => (
  <div className="pt-24 px-6 md:px-10 max-w-[1600px] mx-auto space-y-10 animate-in fade-in duration-700">
    {/* Header Skeleton */}
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 pb-10 border-b border-slate-800/40">
      <div className="flex items-center gap-4">
        <Skeleton className="w-14 h-14 rounded-2xl" />
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-80" />
            <Skeleton className="h-5 w-32" />
          </div>
          <Skeleton className="h-3 w-64" />
        </div>
      </div>
      <div className="flex gap-3">
        <Skeleton className="h-12 w-48 rounded-xl" />
        <Skeleton className="h-12 w-40 rounded-xl" />
        <Skeleton className="h-12 w-32 rounded-xl" />
      </div>
    </div>

    {/* Timeline Skeleton */}
    <TimelineSkeleton />
    
    {/* KPI Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="bg-slate-900/50 border border-slate-800/60 p-8 rounded-[2rem] space-y-6">
          <div className="flex justify-between items-center"><Skeleton className="h-3 w-24" /><Skeleton className="h-4 w-4 rounded" /></div>
          <Skeleton className="h-10 w-32" />
        </div>
      ))}
    </div>

    {/* Intelligence & Data Panel Skeleton */}
    <div className="grid grid-cols-12 gap-8">
      <div className="col-span-12 lg:col-span-8 bg-slate-900/40 border border-slate-800/60 rounded-[2.5rem] p-10 space-y-10">
        <div className="flex justify-between pb-6 border-b border-slate-800/40">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-8 w-24 rounded-full" />
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => <InsightSkeleton key={i} />)}
        </div>
      </div>
      <div className="col-span-12 lg:col-span-4 h-full">
        <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-[2.5rem] p-10 h-full flex flex-col space-y-8">
          <Skeleton className="h-8 w-40 opacity-40" />
          <Skeleton className="h-4 w-32 opacity-20" />
          <div className="space-y-6">
            <Skeleton className="h-24 w-full rounded-2xl opacity-20" />
            <Skeleton className="h-24 w-full rounded-2xl opacity-20" />
          </div>
          <Skeleton className="h-14 w-full rounded-2xl mt-auto opacity-40" />
        </div>
      </div>
    </div>

    {/* Chart Grid Skeleton */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-10">
       {[...Array(4)].map((_, i) => <ChartSkeleton key={i} />)}
    </div>
  </div>
);

const messages = [
  "Initializing Neural Core...",
  "Parsing Schema Topology...",
  "Scanning for Anomalies...",
  "Mapping Correlation Matrix...",
  "Generating Data Narratives...",
  "Structuring Intelligence..."
];

const CinematicLoader: React.FC = () => {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % messages.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const particles = useMemo(() => Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    size: Math.random() * 2 + 1,
    radius: 40 + Math.random() * 60,
    speed: 5 + Math.random() * 15,
    delay: Math.random() * 5,
    initialAngle: Math.random() * 360,
    opacity: 0.2 + Math.random() * 0.5,
    color: i % 3 === 0 ? '#22d3ee' : i % 3 === 1 ? '#818cf8' : '#ffffff'
  })), []);

  return (
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#050914] backdrop-blur-xl">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[150px]" 
        />
      </div>

      <div className="relative w-64 h-64 flex items-center justify-center mb-16">
        <motion.div 
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-24 h-24 bg-cyan-500 rounded-full blur-[40px] mix-blend-screen"
        />
        
        <motion.div 
          animate={{ scale: [0.9, 1, 0.9] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 w-4 h-4 bg-white rounded-full shadow-[0_0_25px_#fff,0_0_50px_#06b6d4]"
        />

        <div className="absolute inset-0 flex items-center justify-center">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full"
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                boxShadow: `0 0 8px ${p.color}`,
                opacity: p.opacity
              }}
              animate={{
                rotate: [p.initialAngle, p.initialAngle + 360],
                x: [
                  Math.cos(p.initialAngle) * p.radius,
                  Math.cos(p.initialAngle + 360) * p.radius
                ],
                y: [
                  Math.sin(p.initialAngle) * p.radius,
                  Math.sin(p.initialAngle + 360) * p.radius
                ],
                scale: [1, 1.5, 1]
              }}
              transition={{
                rotate: { duration: p.speed, repeat: Infinity, ease: "linear" },
                x: { duration: p.speed, repeat: Infinity, ease: "linear" },
                y: { duration: p.speed, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: p.delay }
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative h-12 flex items-center justify-center">
        <AnimatePresence mode='wait'>
          <motion.div
            key={msgIndex}
            initial={{ opacity: 0, y: 10, filter: 'blur(5px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(5px)' }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center"
          >
            <p className="text-sm font-mono text-cyan-400 font-bold uppercase tracking-[0.4em] mb-2">
              Syncing State...
            </p>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest opacity-60">
              {messages[msgIndex]}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-12 w-64 h-1 bg-slate-900 border border-slate-800 rounded-full overflow-hidden relative">
        <motion.div 
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
        />
      </div>
    </div>
  );
};

export default CinematicLoader;
