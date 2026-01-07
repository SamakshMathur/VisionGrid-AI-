
import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { Dataset, ChatMessage, CopilotAction, EDAProfile, MagicAction, AnalysisMode, TransformationStep, AIReasoning, CopilotPersonality } from '../types';
import { processCopilotMessage } from '../services/geminiService';
import { useSecurity } from '../contexts/SecurityContext';
import { useTranslation } from '../contexts/LanguageContext';
import UpgradeModal from './UpgradeModal';
import { 
  MessageSquare, X, Send, Bot, User, Sparkles, Loader2, 
  Zap, AlertCircle, Target, FileText, CheckCircle, Download, 
  Table as TableIcon, Volume2, ShieldCheck, Briefcase, 
  ChevronDown, Coffee, Microscope, Shield, Fingerprint,
  FileSpreadsheet, AlertTriangle, Maximize2, Minimize2, 
  Layout, Monitor, History, Database, RefreshCw, Search,
  ArrowUpDown, Filter, ChevronUp, ChevronDown as ChevronDownIcon,
  Check, Activity, Layers, ArrowRight, Mic, MicOff, VolumeX, Square,
  Play, FlaskConical, Info, ShieldAlert, CheckCircle2, Trash2,
  Volume1, BrainCircuit, Heart, Zap as Fast, Palette,
  ChevronRight, Brain, Loader, Lightbulb, TrendingUp, Lock
} from 'lucide-react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { useVoice } from '../hooks/useVoice';

interface ChatBotProps {
  dataset: Dataset;
  isSandbox?: boolean;
  eda?: EDAProfile;
  onAction?: (action: CopilotAction) => void;
  onAuditModeToggle?: (enabled: boolean) => void;
  transformationLog?: TransformationStep[];
}

type ChatViewMode = 'compact' | 'wide' | 'fullscreen';

const ReasoningBlock: React.FC<{ reasoning: AIReasoning }> = ({ reasoning }) => {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="mt-4 border-t border-slate-700/30 pt-3">
      <button 
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 group/reason"
      >
        <div className={`transition-transform duration-200 ${expanded ? 'rotate-90' : ''}`}>
           <ChevronRight className="w-3 h-3 text-slate-500 group-hover/reason:text-cyan-400" />
        </div>
        <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 group-hover/reason:text-cyan-400 transition-colors">
          Decision Integrity Protocol
        </span>
        {expanded && <span className="text-[7px] font-mono text-slate-700 ml-auto">TRACE_ID: {Math.random().toString(36).substring(7).toUpperCase()}</span>}
      </button>
      <AnimatePresence>
        {expanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }} 
            animate={{ height: 'auto', opacity: 1 }} 
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-3 p-4 bg-slate-950/60 rounded-xl border border-slate-800/80 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                     <Brain className="w-3 h-3 text-cyan-500" />
                     <span className="text-[8px] text-slate-400 uppercase font-black tracking-tight">Key Factors</span>
                  </div>
                  <ul className="space-y-1.5 border-l border-slate-800 pl-3">
                    {reasoning.factors.map((f, i) => <li key={i} className="text-[10px] text-slate-300 leading-tight">• {f}</li>)}
                  </ul>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                     <Zap className="w-3 h-3 text-indigo-500" />
                     <span className="text-[8px] text-slate-400 uppercase font-black tracking-tight">Signals Used</span>
                  </div>
                  <ul className="space-y-1.5 border-l border-slate-800 pl-3">
                    {reasoning.signals.map((s, i) => <li key={i} className="text-[10px] text-slate-300 leading-tight">• {s}</li>)}
                  </ul>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                     <ShieldCheck className="w-3 h-3 text-emerald-500" />
                     <span className="text-[8px] text-slate-400 uppercase font-black tracking-tight">Assumptions</span>
                  </div>
                  <ul className="space-y-1.5 border-l border-slate-800 pl-3">
                    {reasoning.assumptions?.map((a, i) => <li key={i} className="text-[10px] text-slate-400 italic leaning-tight">? {a}</li>)}
                  </ul>
                </div>
              </div>
              
              <div className="pt-3 border-t border-slate-800/50 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[8px] font-black uppercase tracking-widest">Confidence</span>
                    <div className="flex gap-0.5">
                       {[1, 2, 3].map(i => (
                          <div key={i} className={`w-1.5 h-1.5 rounded-full ${
                             reasoning.confidence === 'High' ? 'bg-emerald-500' :
                             reasoning.confidence === 'Medium' ? (i <= 2 ? 'bg-amber-500' : 'bg-slate-800') :
                             (i <= 1 ? 'bg-rose-500' : 'bg-slate-800')
                          }`} />
                       ))}
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold ${reasoning.confidence === 'High' ? 'text-emerald-400' : reasoning.confidence === 'Medium' ? 'text-amber-400' : 'text-rose-400'}`}>
                    {reasoning.confidence}
                  </span>
                </div>
                <div className="text-[8px] font-mono text-slate-600 bg-slate-900 px-2 py-0.5 rounded">
                   AES-256 SYNCED
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ChatBot: React.FC<ChatBotProps> = ({ dataset, isSandbox, eda, onAction, onAuditModeToggle, transformationLog = [] }) => {
  const { user, logAudit, checkPermission, trackUsage, triggerNudge } = useSecurity();
  const [isOpen, setIsOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ChatViewMode>('compact');
  const [isTyping, setIsTyping] = useState(false);
  const [input, setInput] = useState('');
  const [auditMode, setAuditMode] = useState(false); 
  const [autoRead, setAutoRead] = useState(false);
  const [currentlyReadingId, setCurrentlyReadingId] = useState<string | null>(null);
  const [personality, setPersonality] = useState<CopilotPersonality>('analytical');
  const [showPersonalityMenu, setShowPersonalityMenu] = useState(false);
  const [upgradeModal, setUpgradeModal] = useState<{ open: boolean; reason: string }>({ open: false, reason: '' });
  
  const { language } = useTranslation();
  const { speak, stop, isNarrating, startListening, stopListening, isListening, isNeuralLoading } = useVoice();
  const [messages, setMessages] = useState<ChatMessage[]>([
     { id: 'welcome', role: 'ai', content: `Greetings ${user?.name || 'User'}. Authority core synced. Ready to transform, analyze with templates, and export your data.`, timestamp: new Date() }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const prevVersionRef = useRef(dataset.version);

  // Upgrade: Automatic context synchronization when dataset version shifts.
  useEffect(() => {
    if (dataset.version !== prevVersionRef.current) {
      const syncMsg: ChatMessage = {
        id: `sync-${dataset.version}-${Date.now()}`,
        role: 'ai',
        content: `[SYSTEM_SYNC] Neural context established for v${dataset.version} (${dataset.label}). All subsequent analysis will leverage the specific schema and signal state of this version.`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, syncMsg]);
      prevVersionRef.current = dataset.version;
      
      // Proactive notification in audit log
      logAudit('CHAT', 'CONTEXT_SYNC', `ChatBot baseline shifted to v${dataset.version}`);
    }
  }, [dataset.version, dataset.label, logAudit]);

  const personalities: {id: CopilotPersonality, label: string, icon: any, color: string, glow: string}[] = [
    { id: 'analytical', label: 'Analytical', icon: BrainCircuit, color: 'text-cyan-400', glow: 'shadow-[0_0_15px_rgba(6,182,212,0.3)]' },
    { id: 'encouraging', label: 'Encouraging', icon: Heart, color: 'text-rose-400', glow: 'shadow-[0_0_15px_rgba(244,63,94,0.3)]' },
    { id: 'concise', label: 'Concise', icon: Fast, color: 'text-amber-400', glow: 'shadow-[0_0_15px_rgba(245,158,11,0.3)]' },
    { id: 'creative', label: 'Creative', icon: Palette, color: 'text-indigo-400', glow: 'shadow-[0_0_15px_rgba(99,102,241,0.3)]' },
  ];

  const suggestions = useMemo(() => {
    const list: { label: string; icon: any }[] = [
      { label: "Clean Data", icon: Zap },
      { label: "Find Anomalies", icon: AlertTriangle },
      { label: "Generate Executive Report", icon: FileText }
    ];

    if (dataset.metadata.dataHealthScore < 90) {
      list.unshift({ label: "Fix Missing Values", icon: ShieldAlert });
    }

    const numCols = dataset.columns.filter(c => c.type === 'number');
    const catCols = dataset.columns.filter(c => c.type === 'string');

    if (numCols.length > 0) {
      list.push({ label: `Analyze trends in ${numCols[0].name}`, icon: TrendingUp });
    }

    if (catCols.length > 0) {
      list.push({ label: `Show distribution of ${catCols[0].name}`, icon: TableIcon });
    }

    return list.slice(0, 5);
  }, [dataset]);

  useEffect(() => {
    if (!isNarrating && !isNeuralLoading) {
      setCurrentlyReadingId(null);
    }
  }, [isNarrating, isNeuralLoading]);

  useEffect(() => {
     if (scrollRef.current) scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'auto' });
  }, [messages, isOpen, isTyping]);

  const handleVoiceInput = () => {
    if (isListening) stopListening();
    else startListening((text) => setInput(text));
  };

  const handleSpeakMessage = (id: string, text: string) => {
    if (currentlyReadingId === id) {
      stop();
      setCurrentlyReadingId(null);
    } else {
      setCurrentlyReadingId(id);
      speak(text);
    }
  };

  const handleSend = async (overrideInput?: string) => {
     if (user?.plan === 'FREE' && user.usage.aiActionsCount >= 5) {
        triggerNudge('AI_LIMIT');
     }

     const prompt = overrideInput || input;
     if (!prompt.trim() || isTyping) return;
     
     const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: prompt, timestamp: new Date() };
     setMessages(prev => [...prev, userMsg]);
     if (!overrideInput) setInput('');
     
     setIsTyping(true);
     const aiMsgId = (Date.now() + 1).toString();
     
     setMessages(prev => [...prev, { id: aiMsgId, role: 'ai', content: "", timestamp: new Date() }]);

     try {
        const response = await processCopilotMessage(
          dataset, prompt, messages, 
          (chunk) => {
             setMessages(prev => prev.map(m => m.id === aiMsgId ? { ...m, content: m.content + chunk } : m));
          }, 
          eda, undefined, 'expert', auditMode, language, user || undefined, transformationLog, isSandbox, personality
        );
        
        setMessages(prev => prev.map(m => m.id === aiMsgId ? { 
            ...m, 
            content: response.content, 
            action: response.action,
            reasoning: response.reasoning
        } : m));

        trackUsage('aiActionsCount');

        if (autoRead && response.content) {
          setCurrentlyReadingId(aiMsgId);
          speak(response.content);
        }
        
        if (response.action && onAction) onAction(response.action);
     } catch (err) {
        setMessages(prev => prev.map(m => m.id === aiMsgId ? { ...m, content: "Neural architecture currently reconciling state. Technical protocols are preserved. Please refresh link." } : m));
     } finally { 
       setIsTyping(false); 
     }
  };

  const renderContent = (msg: ChatMessage) => {
    if (!msg.content && msg.id !== 'welcome') return <Loader2 className="w-4 h-4 animate-spin text-slate-500" />;
    
    const isActiveOutput = currentlyReadingId === msg.id;
    const isLoadingAudio = isActiveOutput && isNeuralLoading;
    const isPlaying = isActiveOutput && isNarrating;

    return (
      <div className="space-y-4">
        <div className="relative group/msg">
          <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">{msg.content}</p>
          {msg.role === 'ai' && msg.content && (
            <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-700/30">
              <button 
                onClick={() => handleSpeakMessage(msg.id, msg.content)}
                disabled={isLoadingAudio}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${
                  isActiveOutput 
                    ? (isLoadingAudio ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30') 
                    : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20'
                }`}
              >
                {isLoadingAudio ? (
                  <>
                    <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                    Neural Syncing
                  </>
                ) : isPlaying ? (
                  <>
                    <Square className="w-2.5 h-2.5 fill-current animate-pulse" />
                    Stop Narration
                  </>
                ) : (
                  <>
                    <Play className="w-2.5 h-2.5 fill-current" />
                    Play Output
                  </>
                )}
              </button>
              {isPlaying && (
                <div className="flex gap-0.5 items-end h-3 px-2">
                  {[...Array(3)].map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ height: [2, 10, 2] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                      className="w-0.5 bg-rose-400 rounded-full"
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
        {msg.reasoning && <ReasoningBlock reasoning={msg.reasoning} />}
        {msg.action && msg.action.type === 'EXPORT_FILE' && (
           <div className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-between">
             <div className="flex items-center gap-3">
               <FileSpreadsheet className="text-emerald-400 w-5 h-5" />
               <div className="text-[10px] font-bold text-white">Snapshot Ready</div>
             </div>
             <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-[10px] font-black uppercase">Download</button>
           </div>
        )}
      </div>
    );
  };

  const activePersonality = personalities.find(p => p.id === personality)!;

  return (
    <>
      <UpgradeModal 
        isOpen={upgradeModal.open} 
        onClose={() => setUpgradeModal({ open: false, reason: '' })} 
        reason={upgradeModal.reason}
      />

      <button onClick={() => setIsOpen(!isOpen)} className={`fixed bottom-6 right-6 z-[120] p-4 bg-indigo-600 text-white rounded-full shadow-2xl hover:scale-110 transition-all border border-white/20 ${isOpen ? '' : activePersonality.glow}`}>
         {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>

      <AnimatePresence>
         {isOpen && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} 
               className={`fixed z-[130] bg-slate-900/98 border border-slate-800 rounded-[2rem] shadow-2xl flex flex-col overflow-hidden backdrop-blur-3xl transition-all duration-300 bottom-24 right-6 w-[calc(100%-3rem)] sm:w-[500px] h-[calc(100vh-160px)] ${viewMode === 'fullscreen' ? 'inset-4 w-auto h-auto' : ''} ${activePersonality.glow}`}
            >
               {isSandbox && (
                 <div className="bg-amber-500/10 border-b border-amber-500/20 px-6 py-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <FlaskConical className="w-3 h-3 text-amber-500" />
                       <span className="text-[9px] font-black uppercase text-amber-500 tracking-widest">Sandbox Experiment Active</span>
                    </div>
                    <div className="flex gap-2">
                       <button onClick={() => onAction?.({type: 'SANDBOX_PROMOTE', payload: {}})} className="text-[8px] font-bold uppercase text-emerald-400 flex items-center gap-1 hover:underline"><CheckCircle2 className="w-2.5 h-2.5" /> Promote</button>
                       <button onClick={() => onAction?.({type: 'SANDBOX_DISCARD', payload: {}})} className="text-[8px] font-bold uppercase text-rose-400 flex items-center gap-1 hover:underline"><Trash2 className="w-2.5 h-2.5" /> Discard</button>
                    </div>
                 </div>
               )}

               <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/80">
                  <div className="flex items-center gap-3">
                     <div className={`p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 ${isNarrating ? 'shadow-[0_0_10px_rgba(99,102,241,0.5)] animate-pulse' : ''}`}>
                        <Fingerprint className={`w-5 h-5 transition-colors ${activePersonality.color}`} />
                     </div>
                     <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-white text-sm">Authoritative Partner</h3>
                          <div className="relative">
                            <button 
                              onClick={() => {
                                setShowPersonalityMenu(!showPersonalityMenu);
                              }}
                              className={`flex items-center gap-1 px-2 py-0.5 rounded border border-slate-700 bg-slate-800/50 text-[8px] font-black uppercase tracking-widest transition-all hover:bg-slate-700 ${activePersonality.color}`}
                            >
                               {<activePersonality.icon className="w-2.5 h-2.5" />}
                               {activePersonality.label}
                               <ChevronDown className="w-2.5 h-2.5 opacity-50" />
                            </button>
                            <AnimatePresence>
                              {showPersonalityMenu && (
                                <motion.div 
                                  initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}
                                  className="absolute top-full left-0 mt-2 w-32 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl z-50"
                                >
                                  {personalities.map(p => (
                                    <button 
                                      key={p.id}
                                      onClick={() => { setPersonality(p.id); setShowPersonalityMenu(false); }}
                                      className={`w-full text-left px-3 py-2 text-[8px] font-black uppercase tracking-widest flex items-center gap-2 transition-colors ${personality === p.id ? 'bg-indigo-500/20 ' + p.color : 'text-slate-500 hover:bg-slate-800 hover:text-slate-300'}`}
                                    >
                                       <p.icon className="w-2.5 h-2.5" /> {p.label}
                                    </button>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                          <button onClick={() => setAuditMode(!auditMode)} className={`text-[8px] font-bold uppercase tracking-widest flex items-center gap-1.5 transition-colors ${auditMode ? 'text-cyan-400' : 'text-slate-600 hover:text-slate-400'}`}>
                             <div className={`w-1.5 h-1.5 rounded-full ${auditMode ? 'bg-cyan-500' : 'bg-slate-800'}`} />
                             Integrity Guard: {auditMode ? 'Active' : 'Off'}
                          </button>
                          <button onClick={() => setAutoRead(!autoRead)} className={`text-[8px] font-bold uppercase tracking-widest flex items-center gap-1.5 transition-colors ${autoRead ? 'text-indigo-400' : 'text-slate-600 hover:text-slate-400'}`}>
                             <div className={`w-1.5 h-1.5 rounded-full ${autoRead ? 'bg-indigo-500' : 'bg-slate-800'}`} />
                             Auto Narrate: {autoRead ? 'On' : 'Off'}
                          </button>
                        </div>
                     </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {(isNarrating || isNeuralLoading) && (
                      <button 
                        onClick={() => { stop(); setCurrentlyReadingId(null); }}
                        className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all flex items-center gap-1"
                        title="Stop all playback"
                      >
                        <VolumeX className="w-4 h-4" />
                        <span className="text-[8px] font-black uppercase">Stop</span>
                      </button>
                    )}
                    <button onClick={() => setViewMode(viewMode === 'fullscreen' ? 'compact' : 'fullscreen')} className="p-2 text-slate-500 hover:text-white" title="Toggle Fullscreen">
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
               </div>

               <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar" ref={scrollRef}>
                  {messages.map((msg) => (
                     <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-lg ${msg.role === 'ai' ? 'bg-slate-800 border border-slate-700' : 'bg-indigo-600 text-white'}`}>
                          {msg.role === 'ai' ? <Bot className={`w-4 h-4 transition-colors ${activePersonality.color}`} /> : <User className="w-4 h-4" />}
                        </div>
                        <div className={`p-4 rounded-2xl shadow-xl max-w-[85%] ${msg.role === 'ai' ? 'bg-slate-800/95 text-slate-100 rounded-tl-none border border-slate-700/50' : 'bg-indigo-600 text-white rounded-tr-none'}`}>
                           {renderContent(msg)}
                        </div>
                     </div>
                  ))}
                  {isTyping && (
                    <div className="flex gap-3">
                       <div className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center border border-slate-700/50"><Bot className={`w-4 h-4 ${activePersonality.color}`} /></div>
                       <div className="bg-slate-800/90 p-4 rounded-2xl rounded-tl-none border border-slate-700/50 flex gap-2 items-center">
                          <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5 }} className={`text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${activePersonality.color}`}>
                            <Activity className="w-3 h-3 animate-pulse" />
                            Synchronizing Intent...
                          </motion.div>
                       </div>
                    </div>
                  )}
               </div>

               <div className="p-6 bg-slate-950/95 border-t border-slate-800/50">
                  {/* Quick Reply Suggestions */}
                  {!isTyping && (
                    <div className="flex gap-2 overflow-x-auto pb-4 custom-scrollbar-hide no-scrollbar">
                      {suggestions.map((s, i) => (
                        <button 
                          key={i}
                          onClick={() => handleSend(s.label)}
                          className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-full whitespace-nowrap text-[10px] font-bold text-slate-400 hover:text-white hover:border-cyan-500/50 transition-all group"
                        >
                          <s.icon className="w-3 h-3 text-slate-500 group-hover:text-cyan-400" />
                          {s.label}
                        </button>
                      ))}
                    </div>
                  )}
                  
                  <div className="relative group/input flex gap-3">
                     <div className="relative flex-1">
                        <textarea 
                           className="w-full bg-slate-900 border border-slate-800/80 rounded-2xl pl-6 pr-24 py-4 text-xs text-white focus:outline-none focus:border-indigo-500 transition-all placeholder-slate-600 resize-none min-h-[56px]" 
                           placeholder={isListening ? "Listening for intent..." : "Inquire with Authoritative Partner..."} 
                           value={input} onChange={(e) => setInput(e.target.value)} 
                           onKeyDown={(e) => { if(e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }} 
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                           <button 
                            onClick={handleVoiceInput} 
                            className={`p-2 rounded-xl transition-all shadow-lg ${isListening ? 'bg-rose-500 text-white animate-pulse' : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'}`}
                            title="Voice Recognition"
                           >
                            <Mic className="w-4 h-4" />
                           </button>
                           <button onClick={() => handleSend()} className="p-2.5 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-50 transition-colors active:scale-95">
                            <Send className="w-4 h-4" />
                           </button>
                        </div>
                     </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[8px] font-black uppercase tracking-widest text-slate-600">
                     <span className="flex items-center gap-2">
                        <div className={`w-1 h-1 rounded-full animate-pulse ${activePersonality.id === 'analytical' ? 'bg-cyan-500' : 'bg-indigo-500'}`} />
                        FAANG-GRADE TRANSACTION MODE
                     </span>
                     <span className="flex items-center gap-1.5"><ShieldCheck className="w-2.5 h-2.5 text-emerald-500" /> ATOMIC COMMIT SYNC</span>
                  </div>
               </div>
            </motion.div>
         )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
