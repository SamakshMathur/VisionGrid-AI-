
import React, { useState, useRef, useEffect } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { ChevronDown, Plus, Users, User, Check, Shield, ShieldCheck, Briefcase, ArrowRight } from 'lucide-react';
import { useSecurity } from '../contexts/SecurityContext';
import CreateWorkspaceModal from './CreateWorkspaceModal';

export const WorkspaceSwitcher: React.FC = () => {
  const { workspaces, activeWorkspace, switchWorkspace, createWorkspace } = useSecurity();
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleOpenModal = () => {
    setIsModalOpen(true);
    setIsOpen(false);
  };

  if (!activeWorkspace) return null;

  return (
    <>
      <div className="relative shrink-0" ref={dropdownRef}>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-3 px-3 py-2 bg-[#050914] border rounded-xl transition-all duration-300 shadow-lg group max-w-[140px] md:max-w-[200px] ${
            isOpen ? 'border-cyan-500/50 ring-2 ring-cyan-500/10' : 'border-white/5 hover:border-white/20 hover:bg-slate-900'
          }`}
        >
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
            activeWorkspace.type === 'personal' 
              ? 'bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950' 
              : 'bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white'
          }`}>
            {activeWorkspace.type === 'personal' ? <User className="w-3.5 h-3.5" /> : <Users className="w-3.5 h-3.5" />}
          </div>
          <div className="flex flex-col items-start text-left overflow-hidden">
            <span className="text-[7px] font-black uppercase text-slate-500 tracking-[0.2em] leading-none mb-1">Context</span>
            <span className="text-[10px] font-bold text-white leading-none truncate w-full group-hover:text-cyan-50 transition-colors">
              {activeWorkspace.name}
            </span>
          </div>
          <ChevronDown className={`w-3.5 h-3.5 text-slate-600 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-cyan-500' : 'group-hover:text-slate-400'}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="absolute top-full left-0 mt-3 w-80 bg-[#030712]/95 border border-white/10 rounded-[1.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.8)] z-[150] overflow-hidden backdrop-blur-2xl"
            >
              <div className="p-5 border-b border-white/5 bg-slate-950/40">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.3em]">Authority Contexts</span>
              </div>

              <div className="max-h-72 overflow-y-auto custom-scrollbar p-2 space-y-1">
                {workspaces.map((ws) => (
                  <button
                    key={ws.id}
                    onClick={() => { switchWorkspace(ws.id); setIsOpen(false); }}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all group relative overflow-hidden ${
                      activeWorkspace.id === ws.id 
                        ? 'bg-cyan-500/10 border border-cyan-500/20' 
                        : 'hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    {activeWorkspace.id === ws.id && (
                      <motion.div layoutId="active-ws-glint" className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent animate-pulse" />
                    )}
                    
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-lg transition-all duration-300 ${
                      activeWorkspace.id === ws.id 
                        ? 'bg-cyan-500 text-slate-950' 
                        : 'bg-slate-800 text-slate-500 group-hover:bg-slate-700 group-hover:text-slate-300'
                    }`}>
                      {ws.type === 'personal' ? <User className="w-4 h-4" /> : <Users className="w-4 h-4" />}
                    </div>
                    
                    <div className="flex-1 text-left overflow-hidden relative z-10">
                      <div className={`text-sm font-bold truncate ${activeWorkspace.id === ws.id ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>
                        {ws.name}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-[8px] uppercase font-black tracking-widest px-1.5 py-0.5 rounded ${
                          ws.role === 'owner' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-slate-800 text-slate-500'
                        }`}>
                          {ws.role}
                        </span>
                        <div className="w-1 h-1 rounded-full bg-slate-800" />
                        <span className="text-[8px] uppercase font-bold text-slate-600 tracking-tighter italic">{ws.type}</span>
                      </div>
                    </div>
                    
                    {activeWorkspace.id === ws.id && (
                      <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 text-cyan-400" />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="p-3 border-t border-white/5 bg-slate-950/40">
                <button 
                  onClick={handleOpenModal}
                  className="w-full flex items-center gap-4 p-4 rounded-xl text-slate-500 hover:text-cyan-400 hover:bg-cyan-500/5 transition-all group border border-dashed border-white/5 hover:border-cyan-500/30"
                >
                  <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:bg-cyan-50 group-hover:text-slate-950 transition-all duration-500 shadow-inner">
                    <Plus className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col items-start">
                     <span className="text-[10px] font-black uppercase tracking-widest leading-none mb-1">New Sync</span>
                     <span className="text-[9px] font-medium opacity-60">Initialize team node</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <CreateWorkspaceModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
