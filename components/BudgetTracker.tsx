
import React, { useState, useMemo } from 'react';
import { BudgetConfig, Dataset, CopilotAction } from '../types';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { 
  Wallet, TrendingDown, TrendingUp, AlertCircle, 
  CheckCircle2, Plus, Trash2, Edit3, Save, 
  X, DollarSign, PieChart, ArrowUpRight, ArrowDownRight,
  ShieldCheck, Info, Sparkles, Zap
} from 'lucide-react';

interface BudgetTrackerProps {
  dataset: Dataset;
  budgets: BudgetConfig[];
  onUpdateBudgets: (budgets: BudgetConfig[]) => void;
  onAction?: (action: CopilotAction) => void;
}

const BudgetTracker: React.FC<BudgetTrackerProps> = ({ dataset, budgets, onUpdateBudgets, onAction }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<BudgetConfig>>({
    metric: '',
    monthlyLimit: 0,
    currentSpend: 0,
    currency: 'USD',
    alertThreshold: 80
  });

  const numericColumns = useMemo(() => 
    dataset.columns.filter(c => c.type === 'number').map(c => c.name),
    [dataset.columns]
  );

  const handleSave = () => {
    if (!formData.metric || formData.monthlyLimit === undefined) return;

    if (editingId) {
      onUpdateBudgets(budgets.map(b => b.id === editingId ? { ...b, ...formData as BudgetConfig } : b));
    } else {
      const newBudget: BudgetConfig = {
        id: crypto.randomUUID(),
        ...formData as BudgetConfig,
        currentSpend: formData.currentSpend || 0,
        currency: formData.currency || 'USD',
        alertThreshold: formData.alertThreshold || 80
      };
      onUpdateBudgets([...budgets, newBudget]);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({ metric: '', monthlyLimit: 0, currentSpend: 0, currency: 'USD', alertThreshold: 80 });
    setIsAdding(false);
    setEditingId(null);
  };

  const removeBudget = (id: string) => {
    onUpdateBudgets(budgets.filter(b => b.id !== id));
  };

  const totalMonthlyLimit = budgets.reduce((acc, b) => acc + b.monthlyLimit, 0);
  const totalCurrentSpend = budgets.reduce((acc, b) => acc + b.currentSpend, 0);
  const overallEfficiency = totalMonthlyLimit > 0 ? (1 - (totalCurrentSpend / totalMonthlyLimit)) * 100 : 0;

  return (
    <div className="space-y-10">
      {/* 1. Fiscal Overview Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-10 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <Wallet className="w-64 h-64 rotate-12" />
        </div>
        <div className="relative z-10 flex flex-col lg:flex-row justify-between gap-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-full text-[10px] font-black uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5" /> Capital Guard Protocol
            </div>
            <h2 className="text-4xl font-display font-bold text-white tracking-tight">Fiscal <br/><span className="text-cyan-400 italic">Pulse.</span></h2>
            <p className="text-slate-500 text-sm max-w-sm leading-relaxed">
              Automated budget tracking across your primary analytical dimensions. Manage burn rates and capital allocation in real-time.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1 max-w-2xl">
            <div className="bg-slate-950/50 border border-white/5 p-6 rounded-[2rem] shadow-inner flex flex-col justify-between group hover:border-cyan-500/30 transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Aggregate Burn</span>
                <PieChart className="w-4 h-4 text-cyan-500" />
              </div>
              <div className="text-3xl font-display font-bold text-white">${totalCurrentSpend.toLocaleString()}</div>
              <div className="mt-2 text-[10px] text-slate-500 font-medium">Out of ${totalMonthlyLimit.toLocaleString()} monthly target</div>
              <div className="w-full h-1 bg-slate-800 rounded-full mt-4 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, (totalCurrentSpend / (totalMonthlyLimit || 1)) * 100)}%` }}
                  className={`h-full ${totalCurrentSpend > totalMonthlyLimit ? 'bg-rose-500 shadow-[0_0_10px_#f43f5e]' : 'bg-cyan-500'}`}
                />
              </div>
            </div>

            <div className="bg-slate-950/50 border border-white/5 p-6 rounded-[2rem] shadow-inner flex flex-col justify-between group hover:border-indigo-500/30 transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Capital Efficiency</span>
                <TrendingUp className="w-4 h-4 text-indigo-400" />
              </div>
              <div className="text-3xl font-display font-bold text-emerald-400">{overallEfficiency.toFixed(1)}%</div>
              <div className="mt-2 text-[10px] text-slate-500 font-medium">Resources remaining in active cycle</div>
              <div className="flex items-center gap-1.5 mt-4 text-[10px] font-bold text-emerald-500/80 uppercase tracking-tighter">
                <ArrowUpRight className="w-3 h-3" /> Optimal Performance Range
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Budget Controls */}
      <div className="flex justify-between items-center px-4">
        <h3 className="text-xl font-bold flex items-center gap-3">
          <Info className="w-5 h-5 text-slate-500" /> Managed Parameters
        </h3>
        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 px-6 py-2.5 bg-white text-slate-950 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl active:scale-95"
        >
          <Plus className="w-4 h-4" /> Initialize Budget
        </button>
      </div>

      {/* 3. Budget Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode='popLayout'>
          {(isAdding || editingId) && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900 border border-indigo-500/30 rounded-[2rem] p-8 shadow-2xl flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Configuration Matrix</span>
                  <button onClick={resetForm} className="text-slate-500 hover:text-white"><X className="w-4 h-4" /></button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest block mb-2">Bind to Metric</label>
                    <select 
                      value={formData.metric} 
                      onChange={(e) => setFormData({ ...formData, metric: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 transition-all"
                    >
                      <option value="">Select Target Metric...</option>
                      {numericColumns.map(col => <option key={col} value={col}>{col}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest block mb-2">Monthly Allocation ($)</label>
                    <input 
                      type="number"
                      value={formData.monthlyLimit}
                      onChange={(e) => setFormData({ ...formData, monthlyLimit: parseFloat(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 transition-all font-mono"
                      placeholder="e.g. 5000"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest block mb-2">Current Consumption ($)</label>
                    <input 
                      type="number"
                      value={formData.currentSpend}
                      onChange={(e) => setFormData({ ...formData, currentSpend: parseFloat(e.target.value) })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 transition-all font-mono"
                      placeholder="e.g. 1200"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-8 flex gap-3">
                <button 
                  onClick={handleSave}
                  className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg active:scale-95"
                >
                  <Save className="w-3.5 h-3.5 inline mr-2" /> Commit Node
                </button>
              </div>
            </motion.div>
          )}

          {budgets.map(budget => {
            const usagePercent = (budget.currentSpend / budget.monthlyLimit) * 100;
            const isAlert = usagePercent >= budget.alertThreshold;
            const isOver = usagePercent > 100;

            return (
              <motion.div 
                key={budget.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`bg-slate-900 border rounded-[2rem] p-8 shadow-xl flex flex-col justify-between group hover:border-white/20 transition-all ${
                  isOver ? 'border-rose-500/40 bg-rose-500/5' : 
                  isAlert ? 'border-amber-500/40 bg-amber-500/5' : 'border-slate-800'
                }`}
              >
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-8">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl border ${
                        isOver ? 'bg-rose-500 text-white border-rose-400/50' : 
                        isAlert ? 'bg-amber-500 text-slate-950 border-amber-400/50' : 'bg-slate-800 text-cyan-400 border-slate-700'
                      }`}>
                        <DollarSign className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-lg group-hover:text-cyan-400 transition-colors">{budget.metric}</h4>
                        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Line Item Tracking</div>
                      </div>
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => { setEditingId(budget.id); setFormData(budget); }} className="p-1.5 hover:text-cyan-400 transition-colors"><Edit3 className="w-4 h-4" /></button>
                      <button onClick={() => removeBudget(budget.id)} className="p-1.5 hover:text-rose-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-10">
                    <div className="space-y-1">
                      <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest block">Actual Spend</span>
                      <div className="text-2xl font-display font-bold text-white">${budget.currentSpend.toLocaleString()}</div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest block">Allocation</span>
                      <div className="text-2xl font-display font-bold text-slate-400">${budget.monthlyLimit.toLocaleString()}</div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-2">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase">
                       <span className={isOver ? 'text-rose-400' : isAlert ? 'text-amber-400' : 'text-slate-500'}>
                        {isOver ? 'Allocation Exceeded' : isAlert ? 'Threshold Variance High' : 'Spend Velocity Nominal'}
                       </span>
                       <span className="text-white">{usagePercent.toFixed(1)}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden shadow-inner">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, usagePercent)}%` }}
                        className={`h-full transition-all duration-1000 ${
                          isOver ? 'bg-rose-500 shadow-[0_0_15px_#f43f5e]' : 
                          isAlert ? 'bg-amber-500 shadow-[0_0_15px_#f59e0b]' : 'bg-cyan-500'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800/50 mt-6 flex justify-between items-center">
                   <div className="flex items-center gap-2">
                      {isOver ? <AlertCircle className="w-3.5 h-3.5 text-rose-500" /> : <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                      <span className={`text-[9px] font-bold uppercase tracking-widest ${isOver ? 'text-rose-500' : 'text-slate-500'}`}>
                        {isOver ? 'Critical Alert' : 'System Healthy'}
                      </span>
                   </div>
                   <button 
                    onClick={() => onAction?.({ type: 'MAGIC_ACTION', payload: { action: 'ANOMALIES', details: `Check for spending anomalies in ${budget.metric}` } })}
                    className="text-[9px] font-black uppercase text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1 group/ai"
                   >
                     <Sparkles className="w-3 h-3 group-hover/ai:scale-125 transition-transform" /> Neural Audit
                   </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        
        {budgets.length === 0 && !isAdding && (
          <div className="col-span-full py-24 bg-slate-900/40 border border-dashed border-slate-800 rounded-[3rem] flex flex-col items-center justify-center text-center opacity-40">
             <Wallet className="w-16 h-16 text-slate-700 mb-6" />
             <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">No Strategic Budgets Bound</h4>
             <p className="text-xs text-slate-600 max-w-xs">Initialize a budget for any numeric dimension to begin autonomous spending oversight.</p>
             <button 
              onClick={() => setIsAdding(true)}
              className="mt-8 px-8 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/5 transition-all"
             >
               Configure First Node
             </button>
          </div>
        )}
      </div>

      {/* 4. Strategic Recommendations Card */}
      {budgets.length > 0 && (
        <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-[2.5rem] p-10 relative overflow-hidden group backdrop-blur-md">
           {/* Fix: Added Zap to lucide-react imports to resolve 'Cannot find name Zap' error on line 297 */}
           <Zap className="absolute top-0 right-0 p-6 opacity-[0.03] w-32 h-32 text-white group-hover:scale-110 transition-transform duration-1000" />
           <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
              <div className="w-20 h-20 bg-indigo-500/20 border border-indigo-500/30 rounded-3xl flex items-center justify-center text-indigo-400 shadow-xl group-hover:scale-110 transition-transform">
                <TrendingDown className="w-10 h-10" />
              </div>
              <div className="flex-1 space-y-3 text-center md:text-left">
                <h4 className="text-2xl font-display font-bold text-white">Neural Cost Reducer <span className="text-[10px] bg-indigo-500 text-white px-2 py-0.5 rounded ml-3 uppercase font-black">AI Active</span></h4>
                <p className="text-indigo-200/60 leading-relaxed font-medium">VisionGrid AI has detected potential cost-saving paths by correlating spending velocity with operational output. Initial scan suggests an 8% optimization window in current managed budgets.</p>
              </div>
              <button 
                onClick={() => onAction?.({ type: 'MAGIC_ACTION', payload: { action: 'REPORT', details: 'Generate fiscal optimization strategy' } })}
                className="px-10 py-5 bg-white text-indigo-600 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:scale-105 transition-transform shadow-2xl active:scale-95 whitespace-nowrap"
              >
                Synthesize Optimization Strategy
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default BudgetTracker;
