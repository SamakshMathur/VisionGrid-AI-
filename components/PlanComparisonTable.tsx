
import React from 'react';
import { motion as m } from 'framer-motion';
const motion = m as any;
import { Check, Minus, Info, Zap, Shield, Globe, Users } from 'lucide-react';

interface FeatureRowProps {
  label: string;
  free: string | boolean;
  pro: string | boolean;
  enterprise: string | boolean;
  info?: string;
}

const FeatureRow: React.FC<FeatureRowProps> = ({ label, free, pro, enterprise, info }) => {
  const renderCell = (val: string | boolean, highlight: boolean = false) => {
    if (typeof val === 'boolean') {
      return val ? (
        <Check className={`w-5 h-5 mx-auto ${highlight ? 'text-cyan-400' : 'text-slate-400'}`} />
      ) : (
        <Minus className="w-5 h-5 mx-auto text-slate-800" />
      );
    }
    return (
      <span className={`text-xs font-bold uppercase tracking-wider ${highlight ? 'text-white' : 'text-slate-500'}`}>
        {val}
      </span>
    );
  };

  return (
    <tr className="group border-b border-white/5 hover:bg-white/[0.02] transition-colors">
      <td className="py-5 px-6">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">{label}</span>
          {info && (
            <div className="relative group/info">
              <Info className="w-3 h-3 text-slate-600 cursor-help" />
              <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 border border-slate-700 rounded-lg text-[10px] text-slate-300 opacity-0 group-hover/info:opacity-100 transition-opacity pointer-events-none z-50 shadow-2xl">
                {info}
              </div>
            </div>
          )}
        </div>
      </td>
      <td className="py-5 px-6 text-center bg-slate-950/20">{renderCell(free)}</td>
      <td className="py-5 px-6 text-center bg-cyan-500/5">{renderCell(pro, true)}</td>
      <td className="py-5 px-6 text-center bg-slate-950/20">{renderCell(enterprise)}</td>
    </tr>
  );
};

const PlanComparisonTable: React.FC = () => {
  const categories = [
    {
      name: 'Intelligence & Core AI',
      features: [
        { label: 'Neural Ingestion Engine', free: true, pro: true, enterprise: true, info: 'Automated schema detection and sanitization.' },
        { label: 'AI Data Narratives', free: 'Basic Only', pro: 'Full Spoken', enterprise: 'Custom Personas', info: 'Audio synthesis of data trends.' },
        { label: 'Predictive Lab', free: false, pro: true, enterprise: true, info: 'Future growth simulations and forecasting.' },
        { label: 'Revenue Leak Scanner', free: false, pro: true, enterprise: true, info: 'Proactive identification of margin loss.' },
        { label: 'Daily AI Action Limit', free: '5 Actions', pro: 'Unlimited', enterprise: 'Unlimited' },
      ]
    },
    {
      name: 'Data Capabilities',
      features: [
        { label: 'Active Datasets', free: '1 Ingestion', pro: 'Unlimited', enterprise: 'Multi-Cloud Sync' },
        { label: 'Max File Size', free: '50MB', pro: '500MB', enterprise: '5GB+' },
        { label: 'Export Formats', free: 'CSV', pro: 'CSV, JSON, XLS', enterprise: 'Custom API + S3' },
        { label: 'Technical Lab (IDE)', free: 'Read Only', pro: 'Full Access', enterprise: 'Cluster Control' },
        { label: 'Atomic Rollbacks', free: false, pro: true, enterprise: true, info: 'Revert to any point in the version timeline.' },
      ]
    },
    {
      name: 'Security & Governance',
      features: [
        { label: 'AES-256 Encryption', free: true, pro: true, enterprise: true },
        { label: 'Zero-Trust Protocol', free: true, pro: true, enterprise: true },
        { label: 'Role-Based Access (RBAC)', free: false, pro: true, enterprise: true },
        { label: 'Audit Logging', free: false, pro: 'Standard', enterprise: 'Advanced SOC2' },
        { label: 'VPC Deployment', free: false, pro: false, enterprise: true },
        { label: 'SSO / SAML', free: false, pro: false, enterprise: true },
      ]
    }
  ];

  return (
    <div className="w-full mt-24">
      <div className="text-center mb-16">
        <h3 className="text-3xl font-display font-bold text-white mb-4 tracking-tight">Technical Specification Comparison</h3>
        <p className="text-slate-500 text-sm font-medium uppercase tracking-[0.2em]">The fine detail of authority</p>
      </div>

      <div className="overflow-x-auto rounded-[2.5rem] border border-white/10 bg-slate-900/40 backdrop-blur-xl shadow-2xl">
        <table className="w-full border-collapse text-left min-w-[800px]">
          <thead>
            <tr className="border-b border-white/10">
              <th className="py-8 px-8 w-1/3">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Feature Set</span>
              </th>
              <th className="py-8 px-6 text-center bg-slate-950/40">
                <div className="flex flex-col items-center gap-2">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Starter</span>
                  <span className="text-xl font-display font-bold text-white">$0</span>
                </div>
              </th>
              <th className="py-8 px-6 text-center bg-cyan-500/10 border-x border-cyan-500/20">
                <div className="flex flex-col items-center gap-2 relative">
                  <div className="absolute -top-12 px-3 py-1 bg-cyan-500 text-slate-950 text-[9px] font-black uppercase rounded-full shadow-[0_0_20px_rgba(6,182,212,0.4)] animate-pulse">Most Strategic</div>
                  <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">Professional</span>
                  <span className="text-xl font-display font-bold text-white">$24</span>
                </div>
              </th>
              <th className="py-8 px-6 text-center bg-slate-950/40">
                <div className="flex flex-col items-center gap-2">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Enterprise</span>
                  <span className="text-xl font-display font-bold text-white">Custom</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <React.Fragment key={cat.name}>
                <tr className="bg-slate-950/40">
                  <td colSpan={4} className="py-4 px-8 border-b border-white/5">
                    <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em]">{cat.name}</span>
                  </td>
                </tr>
                {cat.features.map((feat) => (
                  <FeatureRow key={feat.label} {...feat} />
                ))}
              </React.Fragment>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-slate-950/60">
              <td className="py-10 px-8"></td>
              <td className="py-10 px-6 text-center">
                <button className="text-[10px] font-black uppercase text-slate-500 hover:text-white transition-colors">Start Free</button>
              </td>
              <td className="py-10 px-6 text-center bg-cyan-500/5 border-x border-cyan-500/20">
                <button className="px-6 py-2.5 bg-white text-slate-950 rounded-xl text-[10px] font-black uppercase transition-all hover:scale-105 hover:shadow-2xl">Upgrade to Pro</button>
              </td>
              <td className="py-10 px-6 text-center">
                <button className="text-[10px] font-black uppercase text-slate-300 hover:text-cyan-400 transition-colors">Contact Sales</button>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      
      <div className="mt-12 flex flex-wrap justify-center gap-12 opacity-40 grayscale pointer-events-none">
        <div className="flex items-center gap-2"><Zap className="w-4 h-4" /> <span className="text-[10px] font-bold uppercase tracking-widest">High Performance</span></div>
        <div className="flex items-center gap-2"><Shield className="w-4 h-4" /> <span className="text-[10px] font-bold uppercase tracking-widest">Zero Trust</span></div>
        <div className="flex items-center gap-2"><Globe className="w-4 h-4" /> <span className="text-[10px] font-bold uppercase tracking-widest">Multi-Region</span></div>
        <div className="flex items-center gap-2"><Users className="w-4 h-4" /> <span className="text-[10px] font-bold uppercase tracking-widest">Scalable Identity</span></div>
      </div>
    </div>
  );
};

export default PlanComparisonTable;
