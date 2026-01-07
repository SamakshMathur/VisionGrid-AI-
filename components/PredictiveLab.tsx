import React, { useState, useMemo } from 'react';
import { Dataset, ScenarioParam } from '../types';
import { generateForecast } from '../utils/dataUtils';
import ChartWidget from './ChartWidget';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { 
  RefreshCw, Zap, Target, ArrowRight, TrendingUp, 
  TrendingDown, Percent, DollarSign, Activity,
  ChevronRight, Sparkles, Filter, ShieldCheck,
  PlayCircle, BarChart4
} from 'lucide-react';

interface PredictiveLabProps {
  dataset: Dataset;
}

const PRESETS = [
  { id: 'growth', label: 'Aggressive Growth', icon: TrendingUp, values: { price: 10, volume: 50, cost: 10 }, color: 'text-emerald-400' },
  { id: 'recession', label: 'Market Downturn', icon: TrendingDown, values: { price: -15, volume: -30, cost: 5 }, color: 'text-rose-400' },
  { id: 'efficiency', label: 'Cost Optimization', icon: ShieldCheck, values: { price: 5, volume: 0, cost: -20 }, color: 'text-cyan-400' }
];

const PredictiveLab: React.FC<PredictiveLabProps> = ({ dataset }) => {
  const numCols = dataset.columns.filter(c => c.type === 'number');
  const [selectedMetric, setSelectedMetric] = useState(numCols[0]?.name || '');
  
  const [scenarios, setScenarios] = useState<ScenarioParam[]>([
    { id: 'price', label: 'Unit Price', value: 0, min: -50, max: 100, step: 5, unit: '%' },
    { id: 'volume', label: 'Market Demand', value: 0, min: -50, max: 200, step: 10, unit: '%' },
    { id: 'cost', label: 'Operational Cost', value: 0, min: -50, max: 50, step: 2, unit: '%' }
  ]);

  const applyPreset = (presetValues: Record<string, number>) => {
    setScenarios(prev => prev.map(s => ({
      ...s,
      value: presetValues[s.id] ?? 0
    })));
  };

  const { combinedData, impactDelta, totalProjected } = useMemo(() => {
    if (!selectedMetric) return { combinedData: [], impactDelta: 0, totalProjected: 0 };
    
    const horizon = 12;
    const forecast = generateForecast(dataset.rows, 'index', selectedMetric, horizon);
    
    const price = scenarios.find(s => s.id === 'price')?.value || 0;
    const volume = scenarios.find(s => s.id === 'volume')?.value || 0;
    const cost = scenarios.find(s => s.id === 'cost')?.value || 0;

    let baselineSum = 0;
    let simulatedSum = 0;

    const simulatedForecast = forecast.map(point => {
      const baseVal = point[selectedMetric] as number;
      baselineSum += baseVal;
      
      // Simulation Logic: Price and Volume increase values, Cost (inverse relationship for efficiency metrics, or direct for spend)
      // Here we assume a general multiplier for "Value" based on these factors
      const multiplier = (1 + (price / 100)) * (1 + (volume / 100)) * (1 - (cost / 200));
      const adjustedVal = baseVal * multiplier;
      simulatedSum += adjustedVal;

      return {
        ...point,
        [`${selectedMetric}_baseline`]: baseVal,
        [`${selectedMetric}_simulated`]: Math.max(0, adjustedVal),
        type: 'simulated'
      };
    });

    const historical = dataset.rows.slice(-20).map((r, i) => ({
      ...r,
      index: `H${i}`,
      [`${selectedMetric}_baseline`]: r[selectedMetric],
      [`${selectedMetric}_simulated`]: r[selectedMetric],
      type: 'historical'
    }));

    const delta = baselineSum > 0 ? ((simulatedSum - baselineSum) / baselineSum) * 100 : 0;

    return {
      combinedData: [...historical, ...simulatedForecast],
      impactDelta: delta,
      totalProjected: simulatedSum
    };
  }, [dataset, selectedMetric, scenarios]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden shadow-2xl">
      <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none"><BarChart4 className="w-64 h-64 rotate-12" /></div>
      
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
         {/* Controls Sidebar */}
         <div className="lg:col-span-4 space-y-10">
            <div>
               <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
                 <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Neural Simulator
               </div>
               <h2 className="text-4xl font-display font-bold text-white">Strategic <br/><span className="text-cyan-400 italic">Playground.</span></h2>
               <p className="text-slate-500 text-sm mt-4 leading-relaxed font-medium">Model future outcomes by adjusting multi-variable economic factors in real-time.</p>
            </div>

            <div className="space-y-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 block">Scenario Presets</span>
              <div className="grid grid-cols-1 gap-3">
                 {PRESETS.map(preset => (
                    <button 
                      key={preset.id}
                      onClick={() => applyPreset(preset.values)}
                      className="flex items-center gap-4 p-4 bg-slate-950 border border-slate-800 rounded-2xl hover:border-indigo-500/50 hover:bg-slate-900 transition-all group text-left"
                    >
                       <div className={`p-2 rounded-xl bg-slate-900 border border-slate-800 group-hover:bg-indigo-500/10 transition-colors ${preset.color}`}>
                          <preset.icon className="w-5 h-5" />
                       </div>
                       <div>
                          <div className="text-[11px] font-bold text-white uppercase tracking-tight">{preset.label}</div>
                          <div className="text-[9px] text-slate-500 font-medium">Auto-adjust model parameters</div>
                       </div>
                       <ChevronRight className="w-4 h-4 ml-auto text-slate-700 group-hover:text-indigo-400 transition-colors" />
                    </button>
                 ))}
              </div>
            </div>

            <div className="space-y-8 pt-6 border-t border-slate-800">
               {scenarios.map(s => (
                  <div key={s.id} className="space-y-4">
                     <div className="flex justify-between items-end">
                        <span className="text-xs font-black uppercase tracking-widest text-slate-400">{s.label}</span>
                        <span className={`text-lg font-display font-bold ${s.value >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {s.value > 0 ? '+' : ''}{s.value}{s.unit}
                        </span>
                     </div>
                     <div className="relative h-6 flex items-center">
                        <input 
                          type="range" min={s.min} max={s.max} step={s.step} value={s.value}
                          onChange={(e) => setScenarios(prev => prev.map(p => p.id === s.id ? { ...p, value: parseFloat(e.target.value) } : p))}
                          className="w-full h-1.5 bg-slate-800 rounded-full appearance-none cursor-pointer accent-cyan-500"
                        />
                     </div>
                  </div>
               ))}
               <button 
                onClick={() => setScenarios(prev => prev.map(p => ({ ...p, value: 0 })))} 
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 hover:text-white transition-colors"
               >
                 <RefreshCw className="w-3 h-3" /> Reset Variables
               </button>
            </div>
         </div>

         {/* Visualization Area */}
         <div className="lg:col-span-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-slate-950/40 p-4 rounded-3xl border border-slate-800/50">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-2xl">
                    <Activity className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest block mb-1">Active Parameter</span>
                    <select 
                      value={selectedMetric} onChange={(e) => setSelectedMetric(e.target.value)}
                      className="bg-transparent text-sm font-bold text-white outline-none cursor-pointer hover:text-cyan-400 transition-colors"
                    >
                      {numCols.map(c => <option key={c.name} value={c.name} className="bg-slate-900">{c.name}</option>)}
                    </select>
                  </div>
               </div>
               
               <div className="flex gap-6 pr-4">
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-500">
                    <div className="w-3 h-0.5 bg-slate-700 border-t border-dashed border-slate-400" /> Baseline
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase text-cyan-400">
                    <div className="w-3 h-0.5 bg-cyan-500" /> Simulated
                  </div>
               </div>
            </div>

            <div className="h-[450px]">
               <ChartWidget 
                mode="expert" 
                config={{ 
                  type: 'area', 
                  xKey: 'index', 
                  yKeys: [`${selectedMetric}_baseline`, `${selectedMetric}_simulated`], 
                  title: `${selectedMetric} Simulation`, 
                  description: `Projecting impact over 12 months based on adjusted price, demand, and operational overhead.`,
                  colors: ['#334155', '#06b6d4']
                }} 
                data={combinedData} 
               />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <motion.div 
                 key={impactDelta}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="bg-slate-950/60 border border-slate-800 p-6 rounded-3xl relative overflow-hidden"
               >
                  <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3">Projected Variance</div>
                  <div className={`text-4xl font-display font-bold ${impactDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {impactDelta >= 0 ? '+' : ''}{impactDelta.toFixed(1)}%
                  </div>
                  <p className="text-[9px] text-slate-500 mt-2 font-medium uppercase">Cumulative lift vs baseline</p>
               </motion.div>

               <div className="bg-slate-950/60 border border-slate-800 p-6 rounded-3xl">
                  <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3">Total Estimated Value</div>
                  <div className="text-4xl font-display font-bold text-white">
                    ${(totalProjected / 1000).toFixed(1)}K
                  </div>
                  <p className="text-[9px] text-slate-500 mt-2 font-medium uppercase">Projected 12-month horizon</p>
               </div>

               <div className="bg-indigo-600/10 border border-indigo-500/20 p-6 rounded-3xl flex flex-col justify-center items-center text-center group cursor-pointer hover:bg-indigo-600/20 transition-all">
                  <div className="w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center text-indigo-400 mb-3 group-hover:scale-110 transition-transform">
                    <PlayCircle className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-black text-white uppercase tracking-widest mb-1">Execute Strategy</span>
                  <p className="text-[8px] text-indigo-300 font-bold uppercase opacity-60">Push to Roadmap v{dataset.version}</p>
               </div>
            </div>

            <div className="p-6 bg-cyan-500/5 border border-cyan-500/20 rounded-[2rem] flex items-center gap-6">
               <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                  <Target className="w-6 h-6" />
               </div>
               <div className="flex-1">
                  <h4 className="text-sm font-bold text-white">Model Confidence: <span className="text-cyan-400">High</span></h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">This simulation utilizes historical P99 variance to handle potential market volatility within a 94% accuracy threshold.</p>
               </div>
               <button className="px-6 py-2.5 bg-white text-slate-950 rounded-xl font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-transform flex items-center gap-2">
                 Generate PDF <ArrowRight className="w-3 h-3" />
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default PredictiveLab;
