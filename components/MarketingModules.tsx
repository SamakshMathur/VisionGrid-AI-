
import React, { useState } from 'react';
// Fix: Casting motion to any to bypass property existence errors in current environment
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { 
  TrendingUp, Users, Zap, Shield, Globe, 
  ShoppingBag, Briefcase, Mic, Sparkles,
  ArrowRight, Check, ChevronDown, Lock, CreditCard, LifeBuoy,
  Stethoscope, Factory, BarChart2
} from 'lucide-react';
import PlanComparisonTable from './PlanComparisonTable';

export const TrustedBySection = () => {
    const brands = ["ACME Corp", "Global Bank", "HealthPlus", "TechFlow", "DataSystems", "LogiStream", "MarketWise", "InnovateX"];
    return (
        <section className="py-12 md:py-20 bg-slate-950 border-b border-slate-900">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <p className="text-[10px] md:text-sm font-mono text-slate-500 mb-8 uppercase tracking-widest">Trusted by teams at</p>
                <div className="flex flex-wrap justify-center gap-x-8 md:gap-x-12 gap-y-6 opacity-50 grayscale">
                    {brands.map((brand, i) => (
                        <div key={i} className="text-base md:text-xl font-bold font-display text-slate-300 flex items-center gap-2">
                             <div className="w-4 h-4 md:w-6 md:h-6 bg-slate-700 rounded-sm md:rounded-md" /> {brand}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

interface UseCasesSectionProps {
  onSelectUseCase: (id: string) => void;
}

export const UseCasesSection: React.FC<UseCasesSectionProps> = ({ onSelectUseCase }) => {
  const industries = [
    { id: 'fintech', title: "Fintech", desc: "Fraud detection & risk modeling.", icon: CreditCard },
    { id: 'retail', title: "Retail", desc: "Inventory & supply chain flow.", icon: ShoppingBag },
    { id: 'saas', title: "SaaS Metrics", desc: "Churn & growth analytics.", icon: Globe },
    { id: 'healthcare', title: "Healthcare", desc: "Patient outcomes & diagnostics.", icon: Stethoscope },
    { id: 'manufacturing', title: "Manufacturing", desc: "Predictive maintenance & yield.", icon: Factory },
    { id: 'analysts', title: "Data Analysts", desc: "Deep analytical control.", icon: Zap },
    { id: 'product-managers', title: "Product Managers", desc: "User journey insights.", icon: Users },
    { id: 'executives', title: "Executives", desc: "Strategy level KPIs.", icon: Briefcase },
  ];

  return (
    <section className="py-20 md:py-32 bg-[#0f172a] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Built for Every Industry</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg">Adapts to your schema, providing deep vertical-specific intelligence.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {industries.map((item, idx) => (
            <motion.div 
                key={idx} 
                whileHover={{ y: -5 }}
                onClick={() => onSelectUseCase(item.id)}
                className="bg-slate-900/50 p-6 md:p-8 rounded-2xl border border-slate-800 hover:border-cyan-500/30 hover:bg-slate-800 transition-all group cursor-pointer"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-4 md:mb-6 group-hover:bg-cyan-500/20">
                <item.icon className="text-slate-400 group-hover:text-cyan-400 w-5 h-5 md:w-6 md:h-6" />
              </div>
              <h3 className="text-base md:text-lg font-bold text-white mb-2 md:mb-3">{item.title}</h3>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const PoweredByAISection = () => {
    return (
        <section className="py-20 md:py-32 bg-slate-950 relative overflow-hidden">
             <div className="max-w-7xl mx-auto px-6 relative z-10">
                 <div className="text-center mb-16 md:mb-20">
                     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold mb-4">
                         <Sparkles className="w-4 h-4" /> Powered by Gemini
                     </div>
                     <h2 className="text-3xl md:text-5xl font-display font-bold text-white">Next-Gen Intelligence</h2>
                 </div>

                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                     <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 md:p-12 relative overflow-hidden group flex flex-col">
                         <div className="relative z-10">
                             <h3 className="text-xl md:text-2xl font-bold text-white mb-4">AI Data Narrator</h3>
                             <p className="text-sm md:text-base text-slate-400 mb-8 leading-relaxed max-w-sm">Don't just look at charts. Listen to them. Narrates complex datasets instantly.</p>
                             <div className="h-12 md:h-16 flex items-center gap-1">
                                 {[...Array(15)].map((_, i) => (
                                     <motion.div key={i} animate={{ height: [10, 30, 10] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.05 }} className="w-1 md:w-1.5 bg-indigo-500 rounded-full" />
                                 ))}
                             </div>
                         </div>
                     </div>

                     <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-8 md:p-12 relative overflow-hidden group flex flex-col">
                         <div className="relative z-10">
                             <h3 className="text-xl md:text-2xl font-bold text-white mb-4">Pattern Recognition</h3>
                             <p className="text-sm md:text-base text-slate-400 mb-8 leading-relaxed max-w-sm">Automatically detects outliers, trends, and correlations human eyes miss.</p>
                             <div className="flex gap-3">
                                 <div className="bg-slate-800 p-3 rounded-xl border border-slate-700 flex-1"><div className="text-[10px] text-slate-500">Anomaly</div><div className="text-xs md:text-sm font-bold text-red-400">+245%</div></div>
                                 <div className="bg-slate-800 p-3 rounded-xl border border-slate-700 flex-1"><div className="text-[10px] text-slate-500">Growth</div><div className="text-xs md:text-sm font-bold text-green-400">↑ 12%</div></div>
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
        </section>
    );
}

export const PricingSection = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const tiers = [
    { name: 'Starter', price: 0, description: 'For individuals exploring intelligence.', features: ['1 CSV Upload/day', 'Auto Schema Detection', 'Basic Visualization', 'Community Support'], cta: 'Get Started Free', type: 'secondary' },
    { name: 'Professional', price: billingCycle === 'annual' ? 24 : 29, description: 'Advanced features for analysts.', features: ['Unlimited Uploads', 'AI Data Narratives', 'Predictive Lab', 'High-res Exports', 'Priority Support'], cta: 'Start Free Trial', highlighted: true, type: 'primary' },
    { name: 'Enterprise', price: 'Custom', description: 'Power suite for large teams.', features: ['SSO & Team Mgmt', 'Custom API Access', 'White-label Reports', 'Dedicated Analyst', 'Audit Logs'], cta: 'Contact Sales', type: 'outline' }
  ];

  return (
    <section id="pricing" className="py-20 md:py-32 bg-[#0f172a] relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <motion.div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold uppercase mb-4">Pricing</motion.div>
          <h2 className="text-3xl md:text-6xl font-display font-bold text-white mb-6">Intelligence, <span className="text-cyan-400">Simplified.</span></h2>
          
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-xs md:text-sm font-bold ${billingCycle === 'monthly' ? 'text-white' : 'text-slate-500'}`}>Monthly</span>
            <button onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')} className="w-12 h-6 md:w-14 md:h-7 bg-slate-800 rounded-full relative p-1 transition-colors hover:bg-slate-700">
              <motion.div animate={{ x: billingCycle === 'annual' ? (window.innerWidth < 768 ? 24 : 28) : 0 }} className="w-4 h-4 md:w-5 md:h-5 bg-cyan-500 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
            </button>
            <span className={`text-xs md:text-sm font-bold ${billingCycle === 'annual' ? 'text-white' : 'text-slate-500'}`}>Annual <span className="text-cyan-500 ml-1">-20%</span></span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {tiers.map((tier, i) => (
            <div key={i} className={`flex flex-col p-8 md:p-10 rounded-3xl border transition-all ${tier.highlighted ? 'bg-slate-900 border-cyan-500/50 shadow-[0_0_40px_rgba(6,182,212,0.15)] scale-100 md:scale-105 z-10' : 'bg-slate-900/40 border-slate-800'}`}>
              <div className="mb-6"><h3 className="text-lg md:text-xl font-bold text-white mb-2">{tier.name}</h3><p className="text-slate-500 text-xs md:text-sm">{tier.description}</p></div>
              <div className="mb-8 flex items-baseline gap-1"><span className="text-4xl md:text-5xl font-display font-bold text-white">{typeof tier.price === 'number' ? `$${tier.price}` : tier.price}</span>{typeof tier.price === 'number' && <span className="text-slate-500 font-medium">/mo</span>}</div>
              <div className="space-y-4 mb-10 flex-1">{tier.features.map((f, idx) => (<div key={idx} className="flex gap-3 items-center"><Check className="w-4 h-4 text-cyan-400" /><span className="text-slate-400 text-xs md:text-sm">{f}</span></div>))}</div>
              
              <button className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] transition-all active:scale-95 hover:scale-[1.02]
                ${tier.type === 'primary' 
                  ? 'bg-white text-slate-950 shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(6,182,212,0.4)]' 
                  : tier.type === 'outline'
                    ? 'bg-transparent border border-slate-700 text-white hover:border-indigo-500 hover:bg-indigo-500/10'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Detailed Comparison Table */}
        <div className="mt-20">
          <PlanComparisonTable />
        </div>
      </div>
    </section>
  );
};
