import React, { useState, useEffect } from 'react';
// Fix: Casting motion to any to resolve property access issues with initial/animate/exit
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { Dataset } from '../types';
import { BarChart3, Target, Check } from 'lucide-react';
import Loader from './Loader';

interface OnboardingModalProps {
  dataset: Dataset;
  onComplete: () => void;
}

const OnboardingModal: React.FC<OnboardingModalProps> = ({ dataset, onComplete }) => {
  const [step, setStep] = useState(1);
  const [selectedMetric, setSelectedMetric] = useState<string>('');
  const [analyzing, setAnalyzing] = useState(false);

  const numericColumns = dataset.columns.filter(c => c.type === 'number');

  useEffect(() => {
    if (step === 3) {
      setAnalyzing(true);
      const timer = setTimeout(() => {
        onComplete();
      }, 3500); // Extended slightly to show off the animation
      return () => clearTimeout(timer);
    }
  }, [step, onComplete]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-xl bg-[#0f172a] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden min-h-[500px] flex flex-col"
      >
        <div className="p-8 flex-1 flex flex-col">
          
          <AnimatePresence mode='wait'>
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 flex flex-col"
              >
                <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center mb-6">
                  <Target className="text-cyan-400 w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Select Primary Metric</h2>
                <p className="text-slate-400 mb-6">Which data point matters most to your goals?</p>
                
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {numericColumns.slice(0, 6).map(col => (
                    <button
                      key={col.name}
                      onClick={() => setSelectedMetric(col.name)}
                      className={`p-3 rounded-lg border text-left transition-all ${
                        selectedMetric === col.name 
                          ? 'bg-cyan-500/10 border-cyan-500 text-white' 
                          : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      <div className="font-medium truncate">{col.name}</div>
                      <div className="text-xs opacity-60">Numeric Range</div>
                    </button>
                  ))}
                </div>
                
                <div className="mt-auto">
                  <button 
                    onClick={() => setStep(2)}
                    disabled={!selectedMetric}
                    className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 flex flex-col"
              >
                 <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mb-6">
                  <BarChart3 className="text-purple-400 w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Configuration Style</h2>
                <p className="text-slate-400 mb-6">How should AI structure this dashboard?</p>

                <div className="space-y-3 mb-8">
                  {['Executive Summary', 'Operational Deep Dive', 'Growth Analysis'].map((style, i) => (
                    <button key={style} onClick={() => setStep(3)} className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500 hover:bg-slate-800 flex items-center justify-between group transition-all">
                      <span className="font-medium text-slate-300 group-hover:text-white">{style}</span>
                      <Check className="w-5 h-5 opacity-0 group-hover:opacity-100 text-cyan-500 transition-opacity" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 3 && (
               <motion.div
               key="step3"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="flex flex-col items-center justify-center flex-1 h-full"
             >
               <Loader />
             </motion.div>
            )}
          </AnimatePresence>

        </div>
        
        {/* Footer Progress */}
        <div className="bg-slate-900 px-8 py-4 flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-800">
          <span>Step {step} of 3</span>
          <span>VisionGrid AI v2.0</span>
        </div>
      </motion.div>
    </div>
  );
};

export default OnboardingModal;