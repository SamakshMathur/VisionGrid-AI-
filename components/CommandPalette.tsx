
import React, { useState, useEffect, useRef } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { 
  Search, Terminal, Zap, Table, LayoutDashboard, 
  Settings, History, Shield, Database, Sparkles,
  Command, ChevronRight, ArrowRight, Eraser,
  FileText, TrendingUp, AlertTriangle, Droplets
} from 'lucide-react';
import { CopilotActionType } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onExecute: (type: CopilotActionType, payload: any) => void;
  onNavigate: (tab: string) => void;
}

const COMMANDS = [
  { id: 'clean', title: 'Clean All Nulls', type: 'CLEAN_DATA', icon: Eraser, cat: 'Automation', shortcut: 'C' },
  { id: 'leaks', title: 'Scan Revenue Leaks', type: 'MAGIC_ACTION', payload: { action: 'ANOMALIES' }, icon: Droplets, cat: 'Intelligence', shortcut: 'L' },
  { id: 'report', title: 'Draft Executive Briefing', type: 'GENERATE_REPORT', icon: FileText, cat: 'Reporting', shortcut: 'R' },
  { id: 'export', title: 'Export Verified Payload', type: 'EXPORT_FILE', payload: { format: 'CSV' }, icon: Database, cat: 'Data', shortcut: 'E' },
  { id: 'overview', title: 'Go to Strategic Hub', nav: 'overview', icon: LayoutDashboard, cat: 'Navigation', shortcut: '1' },
  { id: 'dimensions', title: 'Go to Dimensions', nav: 'profiler', icon: Zap, cat: 'Navigation', shortcut: '2' },
  { id: 'studio', title: 'Go to Automation Studio', nav: 'data', icon: Terminal, cat: 'Navigation', shortcut: '7' },
];

const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onExecute, onNavigate }) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setActiveIndex(0);
    }
  }, [isOpen]);

  const filtered = COMMANDS.filter(c => 
    c.title.toLowerCase().includes(query.toLowerCase()) || 
    c.cat.toLowerCase().includes(query.toLowerCase())
  );

  const handleAction = (cmd: typeof COMMANDS[0]) => {
    if (cmd.nav) onNavigate(cmd.nav);
    else if (cmd.type) onExecute(cmd.type as CopilotActionType, cmd.payload || {});
    onClose();
    setQuery('');
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(prev => (prev + 1) % filtered.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(prev => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[activeIndex]) handleAction(filtered[activeIndex]);
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, filtered]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[300] flex items-start justify-center pt-[15vh] px-4">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            <div className="p-6 border-b border-white/5 bg-slate-950/50 flex items-center gap-4">
              <Command className="w-6 h-6 text-cyan-400" />
              <input 
                ref={inputRef}
                type="text" 
                value={query}
                onChange={(e) => { setQuery(e.target.value); setActiveIndex(0); }}
                placeholder="Type a command or search tabs..."
                className="flex-1 bg-transparent text-xl font-display font-medium text-white outline-none placeholder-slate-600"
              />
              <div className="flex items-center gap-2 px-3 py-1 bg-slate-900 rounded-lg border border-white/5 text-[10px] font-black text-slate-500">
                ESC
              </div>
            </div>

            <div className="max-h-[400px] overflow-y-auto custom-scrollbar p-2">
              {filtered.length > 0 ? (
                <div className="space-y-1">
                  {filtered.map((cmd, idx) => (
                    <button
                      key={cmd.id}
                      onClick={() => handleAction(cmd)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${idx === activeIndex ? 'bg-cyan-500 text-slate-950 shadow-xl' : 'hover:bg-white/5 text-slate-400'}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-xl ${idx === activeIndex ? 'bg-slate-950/20' : 'bg-slate-800'}`}>
                          <cmd.icon className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <div className={`text-sm font-bold ${idx === activeIndex ? 'text-slate-950' : 'text-white'}`}>{cmd.title}</div>
                          <div className={`text-[10px] font-black uppercase tracking-widest opacity-60`}>{cmd.cat}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                         <span className={`text-[10px] font-mono font-bold opacity-40`}>⌘{cmd.shortcut}</span>
                         <ChevronRight className={`w-4 h-4 ${idx === activeIndex ? 'opacity-100' : 'opacity-0'}`} />
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="py-20 text-center opacity-40">
                  <Search className="w-12 h-12 mx-auto mb-4" />
                  <p className="text-sm font-bold uppercase tracking-widest text-slate-500">No protocol matched "{query}"</p>
                </div>
              )}
            </div>

            <div className="p-4 bg-slate-950/80 border-t border-white/5 flex justify-between items-center px-8">
               <div className="flex gap-6">
                 <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500">
                   <div className="px-1.5 py-0.5 bg-slate-800 rounded text-white border border-white/10 font-mono">↑↓</div>
                   Navigate
                 </div>
                 <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500">
                   <div className="px-1.5 py-0.5 bg-slate-800 rounded text-white border border-white/10 font-mono">↵</div>
                   Execute
                 </div>
               </div>
               <div className="text-[9px] font-black text-cyan-400/50 uppercase tracking-[0.2em]">Neural Command Pipe v2</div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
