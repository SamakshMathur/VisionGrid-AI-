
import React, { useState } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { X, Check, Zap, Shield, Sparkles, ArrowRight, ChevronDown } from 'lucide-react';
import { PlanType } from '../types';
import { useSecurity } from '../contexts/SecurityContext';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  reason?: string;
}

const UpgradeModal: React.FC<UpgradeModalProps> = ({ isOpen, onClose, reason }) => {
  const { upgradePlan, user } = useSecurity();
  const [showFullComparison, setShowFullComparison] = useState(false);

  const handleUpgrade = (plan: PlanType) => {
    upgradePlan(plan);
    onClose();
  };

  const tiers = [
    {
      name: 'Starter',
      price: '$0',
      id: 'FREE' as PlanType,
      desc: 'Exploration tier for individuals.',
      features: ['1 Dataset Ingestion', '5 AI Actions / day', 'Standard Charts', 'Community Support'],
      cta: 'Current Plan',
      current: user?.plan === 'FREE' && !user.trialEndsAt,
      disabled: true
    },
    {
      name: 'Professional',
      price: '$24',
      id: 'PRO' as PlanType,
      desc: 'Authoritative tools for experts.',
      features: ['Unlimited Datasets', 'Full AI Insights', 'Predictive Modeling', 'High-res Exports', 'Priority Ingestion'],
      cta: 'Upgrade to Pro',
      highlight: true,
      current: user?.plan === 'PRO'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      id: 'ENTERPRISE' as PlanType,
      desc: 'Full governance for organizations.',
      features: ['VPC Deployment', 'Team Workspaces', 'SAML/SSO SSO', 'Audit Mode', 'Dedicated Analyst'],
      cta: 'Contact Sales',
      current: user?.plan === 'ENTERPRISE'
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
          />
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-5xl bg-slate-900 border border-white/10 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="p-10 border-b border-white/5 bg-slate-950/40 flex justify-between items-center shrink-0">
               <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <div>
                     <h2 className="text-3xl font-display font-bold text-white">Elevate your Intelligence.</h2>
                     <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mt-1">
                       {reason || 'Unlock the full power of the VisionGrid Neural Core.'}
                     </p>
                  </div>
               </div>
               <button onClick={onClose} className="p-3 hover:bg-slate-800 rounded-full transition-all">
                  <X className="w-6 h-6 text-slate-500" />
               </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-10">
               <div className="grid md:grid-cols-3 gap-8 mb-12">
                  {tiers.map((tier) => (
                    <div key={tier.name} className={`p-8 rounded-[2rem] border flex flex-col transition-all duration-500 ${tier.highlight ? 'bg-slate-800/50 border-cyan-500/50 shadow-2xl scale-105 z-10' : 'bg-slate-950/20 border-white/5'}`}>
                        <div className="mb-6">
                          <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
                          <div className="flex items-baseline gap-1">
                              <span className="text-4xl font-display font-bold text-white">{tier.price}</span>
                              <span className="text-slate-500 text-xs uppercase font-bold">/mo</span>
                          </div>
                        </div>
                        
                        <p className="text-slate-500 text-xs mb-8 font-medium">{tier.desc}</p>
                        
                        <div className="space-y-4 mb-10 flex-1">
                          {tier.features.map(f => (
                            <div key={f} className="flex items-start gap-3">
                                <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                                <span className="text-slate-300 text-xs font-medium leading-relaxed">{f}</span>
                            </div>
                          ))}
                        </div>

                        <button 
                          onClick={() => !tier.disabled && handleUpgrade(tier.id)}
                          disabled={tier.disabled || tier.current}
                          className={`w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
                            tier.current 
                              ? 'bg-slate-800 text-slate-500 cursor-default' 
                              : tier.highlight 
                                ? 'bg-white text-slate-950 shadow-xl hover:scale-105' 
                                : 'bg-slate-800 text-white hover:bg-slate-700'
                          }`}
                        >
                          {tier.current ? 'Active Tier' : tier.cta}
                        </button>
                    </div>
                  ))}
               </div>

               <div className="flex justify-center border-t border-white/5 pt-12">
                  <button 
                    onClick={() => setShowFullComparison(!showFullComparison)}
                    className="flex items-center gap-2 text-slate-500 hover:text-cyan-400 font-bold uppercase text-[10px] tracking-widest transition-colors"
                  >
                    View detailed feature breakdown <ChevronDown className={`w-4 h-4 transition-transform ${showFullComparison ? 'rotate-180' : ''}`} />
                  </button>
               </div>

               <AnimatePresence>
                  {showFullComparison && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-8 overflow-hidden"
                    >
                      <div className="p-8 bg-slate-950/40 rounded-3xl border border-white/5 space-y-6">
                        {[
                          { l: 'Data Ingestion', f: '1 Source', p: 'Unlimited', e: 'Enterprise Sync' },
                          { l: 'AI Insights', f: 'Basic Scan', p: 'Strategic Scans', e: 'Custom Models' },
                          { l: 'Exports', f: 'Standard CSV', p: 'High-Res PDF/XLS', e: 'Raw API Access' },
                          { l: 'Security', f: 'AES-256', p: 'RBAC Control', e: 'VPC + Audit' }
                        ].map((row, i) => (
                          <div key={i} className="grid grid-cols-4 gap-4 text-center items-center py-3 border-b border-white/5 last:border-0">
                            <div className="text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">{row.l}</div>
                            <div className="text-[11px] text-slate-500 font-medium">{row.f}</div>
                            <div className="text-[11px] text-cyan-400 font-bold">{row.p}</div>
                            <div className="text-[11px] text-slate-300 font-medium">{row.e}</div>
                          </div>
                        ))}
                        <div className="text-center pt-4">
                           <p className="text-[9px] text-slate-600 font-mono uppercase tracking-[0.2em]">Detailed spec available in Public Whitepaper</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
               </AnimatePresence>
            </div>

            <div className="p-8 bg-indigo-600/10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 shrink-0">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-500/20 rounded-xl text-indigo-400">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Authoritative Security</h4>
                    <p className="text-xs text-slate-500">Every plan includes AES-256 encryption and zero-trust protocol.</p>
                  </div>
               </div>
               <div className="flex gap-8">
                  <div className="text-center">
                    <div className="text-white font-bold">99.9%</div>
                    <div className="text-[9px] text-slate-500 uppercase font-black">Uptime SLA</div>
                  </div>
                  <div className="text-center">
                    <div className="text-white font-bold">24/7</div>
                    <div className="text-[9px] text-slate-500 uppercase font-black">Expert Support</div>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default UpgradeModal;
