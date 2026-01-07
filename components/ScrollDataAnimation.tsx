import React, { useRef, useMemo } from 'react';
// Fix: Casting motion to any and using any for MotionValue type to bypass environmental TS conflicts
import { motion as m, useScroll, useTransform } from 'framer-motion';
const motion = m as any;
type MotionValue<T> = any;

export default function ScrollDataAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const stageOpacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.2, 0.4, 0.5], [0, 1, 1, 0]);
  const chartOpacity = useTransform(scrollYProgress, [0.5, 0.7], [0, 1]);

  return (
    <div ref={containerRef} className="relative h-[300vh] w-full z-10 bg-slate-950">
      <motion.div 
        style={{ opacity: stageOpacity }}
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center"
      >
        <motion.div 
          style={{ opacity: textOpacity }}
          className="absolute z-30 text-center w-full px-6"
        >
          <h2 className="text-4xl md:text-7xl font-display font-bold text-white tracking-tight">
            Raw Chaos <span className="text-cyan-400">➜</span> Strategic Clarity
          </h2>
          <p className="mt-4 text-slate-500 font-mono text-sm uppercase tracking-widest">Assembling Neural Structures</p>
        </motion.div>

        <div className="relative w-full max-w-4xl aspect-video z-20">
            <ParticleField progress={scrollYProgress} />
            <motion.div 
                style={{ opacity: chartOpacity }}
                className="absolute inset-0 border-l-2 border-b-2 border-slate-800 m-8 md:m-16"
            >
                {[0.2, 0.4, 0.6, 0.8].map((pos) => (
                    <div key={pos} className="absolute w-full h-px bg-slate-800/50" style={{ bottom: `${pos * 100}%` }} />
                ))}
            </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

const ParticleField = ({ progress }: { progress: MotionValue<number> }) => {
    const count = 80;
    const particles = useMemo(() => Array.from({ length: count }), []);
    return (
        <div className="absolute inset-0 m-8 md:m-16">
            {particles.map((_, i) => (
                <DataDot key={i} index={i} total={count} progress={progress} />
            ))}
        </div>
    );
};

// Fix: Defining DataDot with React.FC to properly handle standard props like 'key' in mapped environments
const DataDot: React.FC<{ index: number, total: number, progress: MotionValue<number> }> = ({ index, total, progress }) => {
    const randomX = useMemo(() => Math.random() * 100, []);
    const randomY = useMemo(() => Math.random() * 100, []);
    
    const columns = 10;
    const dotsPerColumn = total / columns;
    const colIndex = Math.floor(index / dotsPerColumn);
    const dotInColIndex = index % dotsPerColumn;

    const targetHeight = [0.4, 0.7, 0.9, 0.6, 0.8, 0.5, 0.9, 0.4, 0.6, 0.8][colIndex];
    const targetX = (colIndex / columns) * 100 + (100 / columns / 2);
    const targetY = 100 - (dotInColIndex / dotsPerColumn * targetHeight * 100);

    const x = useTransform(progress, [0.1, 0.6, 0.9], [`${randomX}%`, `${targetX}%`, `${targetX}%`]);
    const y = useTransform(progress, [0.1, 0.6, 0.9], [`${randomY}%`, `${targetY}%`, `${targetY}%`]);
    const scale = useTransform(progress, [0.1, 0.6], [1, 1.5]);
    const opacity = useTransform(progress, [0, 0.1, 0.9], [0, 1, 0.6]);

    return (
        <motion.div
            style={{
                position: 'absolute',
                left: x,
                top: y,
                width: 6,
                height: 6,
                scale,
                opacity,
                borderRadius: '50%',
                backgroundColor: '#22d3ee',
                boxShadow: '0 0 10px rgba(6,182,212,0.5)'
            }}
        />
    );
};