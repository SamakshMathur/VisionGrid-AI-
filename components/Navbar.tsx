
import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutGrid, Menu, X, ChevronDown, 
  ArrowRight, Globe, Zap, BarChart2, Handshake, Languages, Sparkles,
  User, LogOut, Settings, Award, Clock, Github, Users, Microscope,
  Compass, Briefcase, FileText, Code, ShieldAlert, CreditCard, ShoppingBag, Layers, Activity, Factory, Target, ShieldCheck, Database
} from 'lucide-react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { useTranslation } from '../contexts/LanguageContext';
import { useSecurity } from '../contexts/SecurityContext';
import { Language } from '../types';
import UpgradeModal from './UpgradeModal';
import { WorkspaceSwitcher } from './WorkspaceSwitcher';
import AdminPanel from './Admin/AdminPanel';
import UsageStatsModal from './UsageStatsModal';

const NavLink = ({ href, onClick, children }: { href: string; onClick: () => void; children?: React.ReactNode }) => (
   <a 
     href={href} 
     onClick={(e) => { e.preventDefault(); onClick(); }}
     className="px-3 py-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all relative group whitespace-nowrap"
   >
      {children}
      <span className="absolute bottom-1 left-3 right-3 h-[2px] bg-cyan-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
   </a>
);

const MegaLink = ({ icon: Icon, label, onClick }: { icon?: React.ElementType, label: string, onClick: () => void }) => (
   <li className="flex items-center gap-3 text-slate-400 hover:text-cyan-400 cursor-pointer transition-all text-sm group py-1" onClick={onClick}>
      <div className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 transition-all shrink-0">
        {Icon && <Icon className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 transition-colors" />}
      </div>
      <span className="font-medium whitespace-nowrap">{label}</span>
   </li>
);

interface NavbarProps {
  onNavigateHome: () => void;
  onNavigateUseCase: (id: string) => void;
  onNavigateBlog: () => void;
  onNavigateDocs: () => void;
  onNavigateBenchmarks: () => void;
  onNavigateEnterprise: () => void;
  onNavigatePartner: () => void;
  onNavigatePipeline: () => void;
  onAuth?: (view: 'login' | 'signup') => void;
}

export default function Navbar({ 
  onNavigateHome, 
  onNavigateUseCase, 
  onNavigateBlog, 
  onNavigateBenchmarks,
  onNavigateEnterprise,
  onNavigatePartner,
  onNavigatePipeline,
  onAuth
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [adminPanelOpen, setAdminPanelOpen] = useState(false);
  const [usageModalOpen, setUsageModalOpen] = useState(false);
  
  const { language, setLanguage, t } = useTranslation();
  const { user, logout, socialAuth, activeWorkspace } = useSecurity();

  const trialDaysLeft = useMemo(() => {
    if (!user?.trialEndsAt) return null;
    const end = new Date(user.trialEndsAt);
    const now = new Date();
    const diff = end.getTime() - now.getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days > 0 ? days : null;
  }, [user]);

  const LANGUAGES: { code: Language; label: string }[] = [
    { code: 'EN', label: 'English' },
    { code: 'ES', label: 'Español' },
    { code: 'FR', label: 'Français' },
    { code: 'DE', label: 'Deutsch' },
    { code: 'HI', label: 'हिन्दी' },
    { code: 'AR', label: 'العربية' },
    { code: 'CN', label: '简体中文' }
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleGitHubClick = async () => {
    await socialAuth('github');
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 w-full ${
          isScrolled 
            ? 'bg-[#030712]/80 backdrop-blur-xl border-b border-white/5 shadow-2xl py-2' 
            : 'bg-transparent border-b border-transparent py-4'
        }`}
      >
        <div className="max-w-full mx-auto px-4 md:px-8 h-12 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-4 shrink-0 overflow-hidden">
            <div className="flex items-center gap-3 cursor-pointer group shrink-0" onClick={() => { onNavigateHome(); setMobileMenuOpen(false); }}>
              <div className="w-9 h-9 bg-gradient-to-br from-cyan-500 to-blue-700 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.3)] group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shrink-0">
                  <LayoutGrid className="text-white w-5 h-5" />
              </div>
              <div className="flex flex-col hidden sm:flex">
                <span className="text-lg font-display font-bold tracking-tighter text-white group-hover:text-cyan-50 transition-colors leading-none">
                  VisionGrid <span className="text-cyan-400">AI</span>
                </span>
                <span className="text-[7px] font-black uppercase tracking-[0.4em] text-slate-500 group-hover:text-cyan-500 transition-colors mt-1">Intelligence Core</span>
              </div>
            </div>

            {user && <div className="hidden 2xl:block h-6 w-px bg-white/10 shrink-0" />}
            {user && <div className="hidden xl:block"><WorkspaceSwitcher /></div>}
          </div>

          <nav className="hidden 2xl:flex items-center gap-0 flex-1 justify-center h-full">
            <NavLink href="#features" onClick={onNavigateHome}>{t('nav.features')}</NavLink>
            <NavLink href="/pipeline" onClick={onNavigatePipeline}>{t('nav.pipeline')}</NavLink>
            
            <div 
              className="relative h-full flex items-center group/megacontainer"
              onMouseEnter={() => setMegaMenuOpen(true)}
              onMouseLeave={() => setMegaMenuOpen(false)}
            >
              <button 
                className="px-3 py-2 text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover/megacontainer:text-white transition-all cursor-pointer flex items-center gap-1 whitespace-nowrap"
              >
                <span>{t('nav.useCases')}</span>
                <ChevronDown className={`w-3 h-3 opacity-50 group-hover/megacontainer:opacity-100 transition-transform duration-300 ${megaMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {megaMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 5, scale: 0.98 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[700px] z-[110]"
                  >
                     <div className="bg-[#030712]/95 border border-white/10 rounded-3xl p-8 shadow-[0_30px_100px_rgba(0,0,0,0.8)] grid grid-cols-3 gap-10 backdrop-blur-2xl overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none"><Sparkles className="w-48 h-48 text-cyan-400" /></div>
                        
                        <div className="space-y-6 relative z-10">
                            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Industry Verticals</h4>
                            <ul className="space-y-3">
                                <MegaLink icon={CreditCard} label="Finance & Fintech" onClick={() => { onNavigateUseCase('fintech'); setMegaMenuOpen(false); }} />
                                <MegaLink icon={ShoppingBag} label="Retail & Commerce" onClick={() => { onNavigateUseCase('retail'); setMegaMenuOpen(false); }} />
                                <MegaLink icon={Layers} label="SaaS Platforms" onClick={() => { onNavigateUseCase('saas'); setMegaMenuOpen(false); }} />
                                <MegaLink icon={Factory} label="Manufacturing" onClick={() => { onNavigateUseCase('manufacturing'); setMegaMenuOpen(false); }} />
                            </ul>
                        </div>
                        <div className="space-y-6 relative z-10">
                            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Operational Roles</h4>
                            <ul className="space-y-3">
                                <MegaLink icon={Microscope} label="Strategic Analysts" onClick={() => { onNavigateUseCase('analysts'); setMegaMenuOpen(false); }} />
                                <MegaLink icon={Compass} label="Product Managers" onClick={() => { onNavigateUseCase('product-managers'); setMegaMenuOpen(false); }} />
                                <MegaLink icon={Briefcase} label="Executive Leadership" onClick={() => { onNavigateUseCase('executives'); setMegaMenuOpen(false); }} />
                            </ul>
                        </div>
                        <div className="space-y-6 relative z-10">
                            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Strategic Partners</h4>
                            <ul className="space-y-3">
                                <MegaLink icon={Handshake} label="Agency Program" onClick={() => { onNavigatePartner(); setMegaMenuOpen(false); }} />
                                <MegaLink icon={FileText} label="Neural Reporting" onClick={() => { onNavigateUseCase('reporting'); setMegaMenuOpen(false); }} />
                                <MegaLink icon={Code} label="Simulation API" onClick={() => { onNavigateUseCase('forecasting'); setMegaMenuOpen(false); }} />
                                <MegaLink icon={ShieldAlert} label="Anomaly Guard" onClick={() => { onNavigateUseCase('anomaly'); setMegaMenuOpen(false); }} />
                            </ul>
                        </div>
                     </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button onClick={onNavigateEnterprise} className="px-3 py-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all relative group whitespace-nowrap">{t('nav.enterprise')}</button>
            <button onClick={onNavigateBenchmarks} className="px-3 py-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all relative group whitespace-nowrap">{t('nav.benchmarks')}</button>
            <button onClick={onNavigateBlog} className="px-3 py-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all relative group whitespace-nowrap">{t('nav.blog')}</button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
             {user && (
               <div className="hidden lg:flex items-center gap-2 mr-1 shrink-0">
                  {trialDaysLeft !== null && (
                    <button 
                      onClick={() => setUpgradeModalOpen(true)}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 hover:bg-amber-500/20 transition-all text-[8px] font-black uppercase tracking-widest whitespace-nowrap"
                    >
                       <Clock className="w-3 h-3" />
                       Trial: {trialDaysLeft}d
                    </button>
                  )}
                  <button 
                    onClick={() => setUpgradeModalOpen(true)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20 transition-all text-[8px] font-black uppercase tracking-widest whitespace-nowrap"
                  >
                     <Award className="w-3 h-3" />
                     {user.plan} Tier
                  </button>
               </div>
             )}

             <div className="relative hidden lg:block" onMouseEnter={() => setLangMenuOpen(true)} onMouseLeave={() => setLangMenuOpen(false)}>
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-white/5 text-slate-400 hover:text-white transition-all text-[9px] font-black uppercase tracking-widest hover:border-cyan-500/30">
                   <Languages className="w-3.5 h-3.5" />
                   {language}
                </button>
                <AnimatePresence>
                   {langMenuOpen && (
                      <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} className="absolute top-full right-0 pt-3 w-36">
                         <div className="bg-[#030712] border border-white/10 rounded-2xl py-2 shadow-2xl overflow-hidden backdrop-blur-2xl">
                            {LANGUAGES.map((lang) => (
                               <button 
                                 key={lang.code}
                                 onClick={() => { setLanguage(lang.code); setLangMenuOpen(false); }}
                                 className={`w-full text-left px-5 py-2.5 text-[9px] font-black uppercase tracking-widest transition-colors ${language === lang.code ? 'text-cyan-400 bg-cyan-500/10' : 'text-slate-500 hover:bg-white/5 hover:text-white'}`}
                               >
                                  {lang.label}
                               </button>
                            ))}
                         </div>
                      </motion.div>
                   )}
                </AnimatePresence>
             </div>

             {user ? (
               <div className="relative" onMouseEnter={() => setUserMenuOpen(true)} onMouseLeave={() => setUserMenuOpen(false)}>
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-indigo-500/30 text-white transition-all hover:bg-slate-800 shadow-lg shrink-0">
                     <div className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-[10px] font-bold uppercase shrink-0">{user.name[0]}</div>
                     <span className="text-[10px] font-black uppercase tracking-widest hidden md:inline truncate max-w-[80px]">{user.name.split(' ')[0]}</span>
                     <ChevronDown className="w-3 h-3 text-slate-500" />
                  </button>
                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} className="absolute top-full right-0 pt-3 w-52">
                         <div className="bg-[#030712] border border-white/10 rounded-2xl py-2 shadow-2xl overflow-hidden backdrop-blur-2xl">
                            <div className="px-5 py-3 border-b border-white/5 mb-2">
                               <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Workspace Role</div>
                               <div className="text-xs font-bold text-cyan-400 uppercase">{activeWorkspace?.role || user.role}</div>
                            </div>
                            
                            {user.role === 'admin' && (
                               <button 
                                 onClick={() => { setAdminPanelOpen(true); setUserMenuOpen(false); }}
                                 className="w-full text-left px-5 py-2.5 text-xs font-bold text-amber-400 hover:bg-amber-500/10 flex items-center gap-3"
                               >
                                 <ShieldAlert className="w-3.5 h-3.5" /> Admin Console
                               </button>
                            )}

                            <button onClick={() => { setUsageModalOpen(true); setUserMenuOpen(false); }} className="w-full text-left px-5 py-2.5 text-xs font-bold text-slate-300 hover:bg-white/5 flex items-center gap-3"><Activity className="w-3.5 h-3.5 text-emerald-400" /> Usage Monitor</button>
                            <button onClick={() => setUpgradeModalOpen(true)} className="w-full text-left px-5 py-2.5 text-xs font-bold text-slate-300 hover:bg-white/5 flex items-center gap-3"><Award className="w-3.5 h-3.5 text-cyan-50" /> Subscription</button>
                            {activeWorkspace?.role === 'owner' && (
                               <button className="w-full text-left px-5 py-2.5 text-xs font-bold text-slate-300 hover:bg-white/5 flex items-center gap-3"><Users className="w-3.5 h-3.5 text-indigo-400" /> Team Management</button>
                            )}
                            <button className="w-full text-left px-5 py-2.5 text-xs font-bold text-slate-300 hover:bg-white/5 flex items-center gap-3"><Settings className="w-3.5 h-3.5" /> Context Settings</button>
                            <button onClick={logout} className="w-full text-left px-5 py-2.5 text-xs font-bold text-rose-400 hover:bg-rose-500/5 flex items-center gap-3 border-t border-white/5 mt-2"><LogOut className="w-3.5 h-3.5" /> Terminate Session</button>
                         </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
               </div>
             ) : (
               <div className="hidden sm:flex items-center gap-2 md:gap-4 shrink-0">
                   <button 
                    onClick={() => onAuth?.('login')}
                    className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors"
                   >
                     Log In
                   </button>
                   <button 
                    onClick={handleGitHubClick}
                    className="p-2 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-all group shrink-0"
                    title="Sign up with GitHub"
                   >
                     <Github className="w-4 h-4 group-hover:text-cyan-400" />
                   </button>
                   <button className="bg-white text-slate-950 hover:bg-white px-4 md:px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(6,182,212,0.5)] hover:scale-[1.05] flex items-center gap-2 group active:scale-95 shrink-0" onClick={() => onAuth?.('signup')}>
                      Sign Up <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                   </button>
               </div>
             )}
             
             <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="2xl:hidden p-2 text-slate-400 hover:text-white transition-colors shrink-0">
                {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
             </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="2xl:hidden fixed inset-0 top-0 bg-[#030712] z-[99] overflow-y-auto px-6 py-24 flex flex-col"
            >
              <div className="flex flex-col gap-6">
                {user && (
                  <div className="mb-10 p-6 bg-slate-900 border border-white/5 rounded-3xl">
                     <WorkspaceSwitcher />
                  </div>
                )}
                <button onClick={() => { onNavigateHome(); setMobileMenuOpen(false); }} className="text-3xl font-display font-bold text-left border-b border-white/5 pb-6">Features</button>
                <button onClick={() => { onNavigatePipeline(); setMobileMenuOpen(false); }} className="text-3xl font-display font-bold text-left border-b border-white/5 pb-6">Pipeline</button>
                {user ? (
                   <>
                    {user.role === 'admin' && (
                      <button onClick={() => { setAdminPanelOpen(true); setMobileMenuOpen(false); }} className="text-3xl font-display font-bold text-left text-amber-500 border-b border-white/5 pb-6">Admin Console</button>
                    )}
                    <button onClick={() => { setUsageModalOpen(true); setMobileMenuOpen(false); }} className="text-3xl font-display font-bold text-left text-emerald-400 border-b border-white/5 pb-6">Usage Monitor</button>
                    <button onClick={() => { setUpgradeModalOpen(true); setMobileMenuOpen(false); }} className="text-3xl font-display font-bold text-left text-cyan-400 border-b border-white/5 pb-6">Subscription</button>
                    {/* Fix: Changed logout prop to onClick to satisfy HTML button attributes requirement */}
                    <button onClick={logout} className="text-3xl font-display font-bold text-left text-rose-500 border-b border-white/5 pb-6">Log Out</button>
                   </>
                ) : (
                  <div className="flex flex-col gap-4 mt-10">
                    <button onClick={() => { onAuth?.('signup'); setMobileMenuOpen(false); }} className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-6 rounded-[2rem] font-black text-xl text-center shadow-2xl shadow-cyan-500/20 active:scale-95">
                      Sign Up Now
                    </button>
                    <button onClick={() => { onAuth?.('login'); setMobileMenuOpen(false); }} className="text-white py-6 rounded-[2rem] font-black text-xl text-center border border-slate-800 active:scale-95">
                      Log In
                    </button>
                    <button onClick={() => { handleGitHubClick(); setMobileMenuOpen(false); }} className="flex items-center justify-center gap-3 py-6 rounded-[2rem] font-black text-xl text-center border border-slate-800 bg-slate-900 active:scale-95">
                      <Github className="w-6 h-6" /> GitHub
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <UsageStatsModal isOpen={usageModalOpen} onClose={() => setUsageModalOpen(false)} />
      <UpgradeModal isOpen={upgradeModalOpen} onClose={() => setUpgradeModalOpen(false)} />
      <AdminPanel isOpen={adminPanelOpen} onClose={() => setAdminPanelOpen(false)} />
    </>
  );
}
