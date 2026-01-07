
import React, { useRef, useState, useEffect } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { Upload, ArrowRight, ShieldCheck, Zap, Layers, Sparkles, Lock, Github } from 'lucide-react';
import { parseCSV } from '../utils/dataUtils';
import { Dataset, AppMode } from '../types';
import CinematicLoader from './Loader';
import { useTranslation } from '../contexts/LanguageContext';
import { useSecurity } from '../contexts/SecurityContext';
import UpgradeModal from './UpgradeModal';

interface HeroProps {
  onDataLoaded: (data: Dataset) => void;
  mode?: AppMode;
  onEnterWorkspace?: () => void;
}

const words = ["made yours", "for you", "transformed", "narrated", "simplified", "supercharged"];

const Hero: React.FC<HeroProps> = ({ onDataLoaded, mode = 'WEBSITE', onEnterWorkspace }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const { t, isRTL } = useTranslation();
  const { login, user, socialAuth, logAudit, checkPermission, trackUsage, triggerNudge } = useSecurity();

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const processFile = (file: File) => {
    if (!user) {
       login('demo@visiongrid.ai', 'password123'); // Auto-login for seamless demo
    }

    // FRIENDLY LIMIT LOGIC: Instead of blocking, allow ingestion but nudge to Pro
    if (user && user.plan === 'FREE' && user.usage.datasetsUploaded >= 1) {
       triggerNudge('DATASET_LIMIT');
    }

    setIsProcessing(true);
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      try {
        setTimeout(() => {
          const dataset = parseCSV(text, file.name, user?.id || 'usr_8829');
          logAudit('DATA', 'DATA_UPLOAD', `File ${file.name} uploaded and encrypted.`);
          trackUsage('datasetsUploaded');
          onDataLoaded(dataset);
          setIsProcessing(false);
        }, 1200);
      } catch (error) {
        setIsProcessing(false);
        alert("Failed to parse CSV securely.");
      }
    };
    reader.readAsText(file);
  };

  const handleSocialJoin = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await socialAuth('github');
  };

  const handleClick = () => {
    if (mode === 'WEBSITE') {
      onEnterWorkspace?.();
    } else {
      fileInputRef.current?.click();
    }
  };

  return (
    <>
      {isProcessing && <CinematicLoader />}
      {/* Fix: Changed setUpgradeModal to setUpgradeModalOpen and corrected the parameter to boolean */}
      <UpgradeModal isOpen={upgradeModalOpen} onClose={() => setUpgradeModalOpen(false)} reason="Free accounts are limited to 1 active dataset ingestion. Upgrade to Professional for unlimited scale." />
      
      <section className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#030712] ${mode === 'PRODUCT' ? 'py-20 min-h-[80vh]' : 'min-h-screen pt-20'}`}>
        {/* Cinematic Mesh Gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full animate-blob" />
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full animate-blob" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.08)_0%,transparent_70%)]" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 text-center max-w-5xl px-6 flex flex-col items-center"
        >
          {mode === 'WEBSITE' && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/5 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-10 backdrop-blur-md"
            >
               <ShieldCheck className="w-4 h-4" /> Military-Grade Encryption Active
            </motion.div>
          )}

          <h1 className={`${mode === 'PRODUCT' ? 'text-4xl md:text-6xl' : 'text-5xl md:text-[7.5rem]'} font-display font-bold text-white mb-8 leading-[0.95] tracking-tight`}>
            {t('hero.data')} 
            <span className="inline-flex items-center justify-center relative align-middle ml-4">
              <span className="text-slate-800 font-light text-4xl md:text-8xl -translate-y-1">{isRTL ? ']' : '['}</span>
              <span className="relative w-[11ch] md:w-[13ch] h-[1.1em] inline-flex items-center justify-center mx-2">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={wordIndex}
                    initial={{ y: 20, opacity: 0, filter: 'blur(10px)' }}
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: -20, opacity: 0, filter: 'blur(10px)' }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 flex items-center justify-center bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500"
                  >
                    {words[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="text-slate-800 font-light text-4xl md:text-8xl -translate-y-1">{isRTL ? '[' : ']'}</span>
            </span>
          </h1>

          {mode === 'WEBSITE' && (
            <p className="text-lg md:text-2xl text-slate-400 mb-16 max-w-3xl mx-auto leading-relaxed font-medium">
              {t('hero.sub')}
            </p>
          )}

          <motion.div 
            animate={{ 
              scale: isDragging ? 1.02 : isHovering ? 1.01 : 1,
              y: isHovering ? -4 : 0
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className={`relative group border rounded-[2.5rem] transition-colors duration-500 cursor-pointer w-full max-w-xl
              ${mode === 'PRODUCT' ? 'p-16' : 'p-12'}
              ${isDragging 
                ? 'border-cyan-500 bg-cyan-500/10 shadow-[0_0_60px_rgba(6,182,212,0.2)] ring-2 ring-cyan-500/20' 
                : isHovering 
                  ? 'border-slate-600 bg-slate-900/40 shadow-2xl' 
                  : 'border-slate-800 bg-slate-900/20 shadow-xl'
              }
            `}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            onDragOver={(e) => { e.preventDefault(); if(mode === 'PRODUCT') setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => { e.preventDefault(); setIsDragging(false); if(mode === 'PRODUCT') processFile(e.dataTransfer.files[0]); }}
            onClick={handleClick}
          >
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            {/* Marching ants border effect during drag */}
            {isDragging && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 border-2 border-dashed border-cyan-400/50 rounded-[2.5rem] pointer-events-none"
                style={{ strokeDasharray: '8 4' }}
              />
            )}

            <input type="file" ref={fileInputRef} className="hidden" accept=".csv" onChange={(e) => processFile(e.target.files![0])} />
            
            <div className="flex flex-col items-center gap-6 relative z-10">
              <motion.div 
                animate={{ 
                  y: isDragging ? [0, -10, 0] : 0,
                  scale: isDragging ? 1.1 : 1 
                }}
                transition={{ repeat: isDragging ? Infinity : 0, duration: 1 }}
                className={`w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-500 ${isDragging ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-500 group-hover:bg-cyan-500/10 group-hover:text-cyan-400 group-hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]'}`}
              >
                {mode === 'WEBSITE' ? <Layers className="w-10 h-10" /> : <Upload className="w-10 h-10" />}
              </motion.div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">
                  {mode === 'WEBSITE' ? 'Enter VisionGrid Workspace' : isDragging ? 'Release to Initialize Sync' : t('hero.upload')}
                </h3>
                <p className="text-sm text-slate-500 font-medium">
                  {mode === 'WEBSITE' ? 'Synchronize with the neural data core' : isDragging ? 'Atomic ingestion sequence ready' : t('hero.drag')}
                </p>
              </div>
              
              {mode === 'WEBSITE' && (
                <div className="flex flex-col items-center gap-4 w-full">
                  <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-[0.2em] group-hover:translate-x-1 transition-transform">
                    Launch Interface <ArrowRight className="w-4 h-4" />
                  </div>
                  
                  <div className="w-full flex items-center gap-4 py-4">
                    <div className="h-px bg-slate-800 flex-1"></div>
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">or</span>
                    <div className="h-px bg-slate-800 flex-1"></div>
                  </div>

                  <button 
                    onClick={handleSocialJoin}
                    className="flex items-center justify-center gap-3 px-8 py-4 bg-slate-950 border border-slate-800 rounded-2xl text-xs font-bold text-white hover:bg-slate-800 transition-all shadow-xl w-full max-w-[280px] group/gh"
                  >
                    <Github className="w-5 h-5 group-hover/gh:text-cyan-400 transition-colors" />
                    Continue with GitHub
                  </button>
                </div>
              )}
            </div>
            
            <div className="mt-10 pt-8 border-t border-slate-800/50 flex items-center justify-center gap-8 opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 relative z-10">
               <div className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                 <span className="text-[10px] font-mono font-bold tracking-widest uppercase">AES-256</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                 <span className="text-[10px] font-mono font-bold tracking-widest uppercase">TLS 1.3</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                 <span className="text-[10px] font-mono font-bold tracking-widest uppercase">SOC2 Type II</span>
               </div>
            </div>
          </motion.div>
          
          {mode === 'WEBSITE' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-16 flex items-center gap-4 text-slate-500 text-xs font-bold uppercase tracking-widest"
            >
              <span className="w-8 h-px bg-slate-800" />
              Trusted by 500+ global data teams
              <span className="w-8 h-px bg-slate-800" />
            </motion.div>
          )}
        </motion.div>
      </section>
    </>
  );
};

export default Hero;