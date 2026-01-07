import React from 'react';
import { LayoutGrid, Twitter, Linkedin, Youtube, Globe, ArrowRight } from 'lucide-react';

interface FooterProps {
  onNavigateUseCase?: (id: string) => void;
  onNavigateBlog?: () => void;
  onNavigateEnterprise?: () => void;
  onNavigatePartner?: () => void;
  onNavigatePipeline?: () => void;
}

const Footer = ({ onNavigateUseCase, onNavigateBlog, onNavigateEnterprise, onNavigatePartner, onNavigatePipeline }: FooterProps) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 text-white font-display font-bold text-xl mb-6">
              <div className="w-8 h-8 bg-cyan-500 rounded flex items-center justify-center">
                <LayoutGrid className="w-5 h-5 text-slate-900" />
              </div>
              VisionGrid AI
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Automating the journey from raw data to strategic narratives. Intelligence for the modern enterprise.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm mb-6 uppercase tracking-widest">Product</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#features" className="hover:text-cyan-400 transition-colors">Features</a></li>
              <li><button onClick={onNavigatePipeline} className="hover:text-cyan-400 transition-colors">Pipeline</button></li>
              <li><a href="#pricing" className="hover:text-cyan-400 transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm mb-6 uppercase tracking-widest">Solutions</h4>
            <ul className="space-y-4 text-sm">
              {/* Fix: Updated 'finance' navigation ID to 'fintech' for routing consistency. */}
              <li><button onClick={() => onNavigateUseCase?.('fintech')} className="hover:text-cyan-400 transition-colors">Finance</button></li>
              <li><button onClick={() => onNavigateUseCase?.('retail')} className="hover:text-cyan-400 transition-colors">Retail</button></li>
              <li><button onClick={() => onNavigateUseCase?.('saas')} className="hover:text-cyan-400 transition-colors">SaaS</button></li>
              <li><button onClick={onNavigateEnterprise} className="hover:text-cyan-400 transition-colors">Enterprise</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white text-sm mb-6 uppercase tracking-widest">Resources</h4>
            <ul className="space-y-4 text-sm">
              <li><button onClick={onNavigateBlog} className="hover:text-cyan-400 transition-colors">Blog</button></li>
              <li><button onClick={onNavigatePartner} className="hover:text-cyan-400 transition-colors">Partners</button></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Support</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Docs</a></li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h4 className="font-bold text-white text-sm mb-6 uppercase tracking-widest">Social</h4>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Youtube, Globe].map((Icon, i) => (
                <button key={i} className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-slate-800 hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-600 font-bold uppercase tracking-widest">
          <div className="flex gap-8">
            <span>&copy; 2024 VisionGrid AI</span>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
          <div className="flex items-center gap-2">
            System Status: <span className="text-emerald-500">Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;