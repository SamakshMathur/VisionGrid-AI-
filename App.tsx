
import React, { useState, useCallback, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CinematicVideoSection from './components/CinematicVideoSection';
import OldVsNewSection from './components/OldVsNewSection';
import ProcessPipeline from './components/ProcessPipeline';
import { PricingSection, PoweredByAISection } from './components/MarketingModules';
import { 
  CinematicTestimonials, 
  AIFeaturesShowcase, 
  TransformationSlider, 
  IndustryCarousel, 
  SecuritySection, 
  PerformanceMetrics, 
  InteractiveChatDemo, 
  LogoMarquee, 
  FinalCTA
} from './components/HomepageSections';
import Dashboard from './components/Dashboard';
import OnboardingModal from './components/OnboardingModal';
import DemoModal from './components/DemoModal';
import Footer from './components/Footer';
import { AuthLayout } from './components/Auth/AuthLayout';
import { LoginForm } from './components/Auth/LoginForm';
import { SignUpForm } from './components/Auth/SignUpForm';
import { Dataset, CopilotAction, TransformationStep, AppMode, ExportFormat, ChartDefinition, AnalysisReport } from './types';
import { applyDataTransformation, exportToCSV, exportToJSON, exportToExcel } from './utils/dataUtils';
import UseCaseView from './components/UseCaseView';
import BlogLanding from './components/blog/BlogLanding';
import BlogPost from './components/blog/BlogPost';
import DocsLayout from './components/docs/DocsLayout';
import BenchmarkLanding from './components/benchmarks/BenchmarkLanding';
import BenchmarkReportView from './components/benchmarks/BenchmarkReport';
import EnterprisePage from './components/EnterprisePage';
import PartnerPage from './components/PartnerPage';
import PipelinePage from './components/PipelinePage';
import WhitepaperPage from './components/WhitepaperPage';
import { BENCHMARK_REPORTS } from './data/benchmarkData';
import { LanguageProvider, useTranslation } from './contexts/LanguageContext';
import { SecurityProvider, useSecurity } from './contexts/SecurityContext';
import { RefreshCw, ShieldAlert, ArrowLeft, LayoutGrid, Zap, Loader2 } from 'lucide-react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import FriendlyLimitNudge from './components/FriendlyLimitNudge';

type AppView = 'home' | 'dashboard' | 'use-case' | 'blog' | 'blog-post' | 'docs' | 'benchmarks' | 'benchmark-report' | 'enterprise' | 'partner' | 'pipeline' | 'whitepaper';

function AppContent() {
  const [appMode, setAppMode] = useState<AppMode>('WEBSITE');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [datasetStack, setDatasetStack] = useState<Dataset[]>([]);
  const [activeDataset, setActiveDataset] = useState<Dataset | null>(null);
  const [isDataProcessing, setIsDataProcessing] = useState(false);
  const [integrityError, setIntegrityError] = useState<string | null>(null);
  const [transformationHistory, setTransformationHistory] = useState<TransformationStep[]>([]);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [navTarget, setNavTarget] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [activeUseCaseId, setActiveUseCaseId] = useState<string | null>(null);
  const [activePostSlug, setActivePostSlug] = useState<string | null>(null);
  const [activeBenchmarkSlug, setActiveBenchmarkSlug] = useState<string | null>(null);
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');

  const { isRTL } = useTranslation();
  const { user, isLoading: isAuthLoading, logout, logAudit, activeWorkspace } = useSecurity();

  // Reset workspace state when activeWorkspace changes
  useEffect(() => {
    if (activeWorkspace) {
      // In a real app, we'd fetch datasets for this specific workspace
      // For this demo, we clear to force ingestion or simulate isolation
      setActiveDataset(null);
      setDatasetStack([]);
      setTransformationHistory([]);
      setIsOnboarded(false);
    }
  }, [activeWorkspace?.id]);

  const handleEnterWorkspace = (view: 'login' | 'signup' = 'login') => {
    setAuthView(view);
    if (!user) {
      setAppMode('PRODUCT'); 
      return;
    }
    setIsTransitioning(true);
    setTimeout(() => {
      setAppMode('PRODUCT');
      setIsTransitioning(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 1200);
  };

  const handleBackToWebsite = () => {
    setAppMode('WEBSITE');
    setCurrentView('home');
    setActiveDataset(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleRollback = useCallback((version: number) => {
    const target = datasetStack.find(d => d.version === version);
    if (target) {
      setIsDataProcessing(true);
      setActiveDataset(target);
      logAudit('DATA', 'ROLLBACK', `System rolled back to version v${version}.`, 'warning');
      setTimeout(() => setIsDataProcessing(false), 500);
    }
  }, [datasetStack, logAudit]);

  const handleUpdateDataset = useCallback((updated: Dataset) => {
    setDatasetStack(prev => prev.map(d => d.version === updated.version ? updated : d));
    setActiveDataset(updated);
  }, []);

  const handleCopilotAction = useCallback((action: CopilotAction) => {
     if (isDataProcessing) return;

     if (action.type === 'NAVIGATE') {
        const target = action.payload.target;
        if (target && ['pricing', 'features', 'pipeline', 'blog', 'docs', 'benchmarks', 'enterprise', 'partner', 'data', 'whitepaper'].includes(target)) {
           if (target === 'blog') setCurrentView('blog');
           else if (target === 'docs') setCurrentView('docs');
           else if (target === 'benchmarks') setCurrentView('benchmarks');
           else if (target === 'enterprise') setCurrentView('enterprise');
           else if (target === 'partner') setCurrentView('partner');
           else if (target === 'pipeline') setCurrentView('pipeline');
           else if (target === 'whitepaper') setCurrentView('whitepaper');
           else if (target === 'data' && activeDataset) { setCurrentView('dashboard'); setNavTarget('data'); }
           else {
             const el = document.getElementById(target);
             if (el) el.scrollIntoView({ behavior: 'smooth' });
             setNavTarget(null);
             setCurrentView('home');
           }
        } else if (target) setNavTarget(target);
     } else if (action.type === 'EXPORT_FILE') {
        if (activeDataset) {
          const format: ExportFormat = action.payload.format || 'CSV';
          if (format === 'JSON') exportToJSON(activeDataset);
          else if (format === 'XLS') exportToExcel(activeDataset);
          else exportToCSV(activeDataset);
          logAudit('DATA', 'EXPORT', `File export (${format}) triggered via Copilot protocol.`, 'info');
        }
     } else if (action.type === 'ADD_TO_DASHBOARD') {
        if (activeDataset) {
          const updated = { ...activeDataset, customWidgets: [action.payload as ChartDefinition, ...(activeDataset.customWidgets || [])] };
          handleUpdateDataset(updated);
        }
     } else if (action.type === 'ADD_REPORT') {
        if (activeDataset) {
          const updated = { ...activeDataset, customReports: [action.payload as AnalysisReport, ...(activeDataset.customReports || [])] };
          handleUpdateDataset(updated);
        }
     } else if (action.type === 'ROLLBACK' || action.type === 'UNDO') {
        if (datasetStack.length > 1) {
          const targetVersion = action.type === 'UNDO' ? activeDataset!.version - 1 : (action.payload.targetVersion || activeDataset!.version - 1);
          handleRollback(targetVersion);
        }
     } else if (
        ['CLEAN_DATA', 'TRANSFORM_DATA', 'DROP_COLUMN', 'RENAME_COLUMN', 'AGGREGATE_DATA', 'NORMALIZE_DATA', 'MAGIC_ACTION', 'IDE_EXECUTE'].includes(action.type)
     ) {
        if (activeDataset) {
           setIsDataProcessing(true);
           
           try {
             const rowsBefore = activeDataset.rows.length;
             const colsBefore = activeDataset.columns.length;
             const healthBefore = activeDataset.metadata.dataHealthScore;
             
             const transformAction = action.type === 'IDE_EXECUTE' ? 'REMOVE_NULLS' : (action.payload.action || action.type);
             const updated = applyDataTransformation(activeDataset, transformAction, action.payload);
             
             if (updated.rows.length === 0 && rowsBefore > 0) throw new Error("Mutation resulted in total row loss. Transaction Aborted.");

             const step: TransformationStep = {
               id: crypto.randomUUID(),
               action: action.type === 'IDE_EXECUTE' ? `IDE Sync` : updated.label,
               timestamp: new Date(),
               details: action.payload.details || `Executed ${action.type}`,
               actor: user?.name || 'AI Assistant',
               before: { rows: rowsBefore, cols: colsBefore, health: healthBefore },
               after: { rows: updated.rows.length, cols: updated.columns.length, health: updated.metadata.dataHealthScore },
               version: updated.version
             };
             
             setTransformationHistory(prev => [...prev, step]);
             setDatasetStack(prev => [...prev, updated]);
             setActiveDataset(updated);
             
             logAudit('DATA', 'TRANSFORM', `Atomic commit v${updated.version} successful.`, 'info');
           } catch (err: any) {
             setIntegrityError(err.message);
             logAudit('SECURITY', 'INTEGRITY_ALERT', err.message, 'critical');
             setTimeout(() => setIntegrityError(null), 3000);
           } finally {
             setTimeout(() => setIsDataProcessing(false), 300);
           }
        }
     }
  }, [activeDataset, datasetStack, logAudit, user, handleRollback, isDataProcessing, handleUpdateDataset]);

  const handleDataLoad = (dataset: Dataset) => {
    const workspaceId = activeWorkspace?.id || 'ws_default';
    const workspaceDataset = { ...dataset, workspaceId };
    setActiveDataset(workspaceDataset);
    setDatasetStack([workspaceDataset]);
    setTransformationHistory([]); 
    logAudit('DATA', 'INGEST', `Initial dataset ingested (v1) into ${activeWorkspace?.name || 'Workspace'}.`, 'info');
  };

  const navigateToUseCase = (id: string) => { setActiveUseCaseId(id); setCurrentView('use-case'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const navigateToBlog = () => { setCurrentView('blog'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const navigateToDocs = () => { setCurrentView('docs'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const navigateToBenchmarks = () => { setCurrentView('benchmarks'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const navigateToEnterprise = () => { setCurrentView('enterprise'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const navigateToPartner = () => { setCurrentView('partner'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const navigateToPipeline = () => { setCurrentView('pipeline'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const navigateToWhitepaper = () => { setCurrentView('whitepaper'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const navigateToPost = (slug: string) => { setActivePostSlug(slug); setCurrentView('blog-post'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const navigateToBenchmarkReport = (slug: string) => { setActiveBenchmarkSlug(slug); setCurrentView('benchmark-report'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const navigateHome = () => { setCurrentView('home'); setActiveUseCaseId(null); setActivePostSlug(null); setActiveBenchmarkSlug(null); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  useEffect(() => {
    if (activeDataset && !['use-case', 'blog', 'blog-post', 'docs', 'benchmarks', 'benchmark-report', 'enterprise', 'partner', 'pipeline', 'whitepaper'].includes(currentView)) {
      setCurrentView('dashboard');
    }
  }, [activeDataset, currentView]);

  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 text-cyan-500 animate-spin mb-4" />
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Syncing Identity...</span>
      </div>
    );
  }

  const activeBenchmark = BENCHMARK_REPORTS.find(r => r.slug === activeBenchmarkSlug);

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className="bg-slate-950 min-h-screen text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      
      <FriendlyLimitNudge />

      {/* Auth Gating for Product Mode */}
      {appMode === 'PRODUCT' && !user && (
        <AuthLayout 
          title={authView === 'login' ? 'Authoritative Access' : 'Initialize Identity'} 
          subtitle={authView === 'login' ? 'Enter credentials to synchronize your workspace' : 'Begin your journey with the neural data core'}
        >
          {authView === 'login' ? (
            <LoginForm 
              onToggle={() => setAuthView('signup')} 
              onSuccess={() => {}} // User state update will trigger re-render
            />
          ) : (
            <SignUpForm 
              onToggle={() => setAuthView('login')} 
              onSuccess={() => {}} 
            />
          )}
          <button 
            onClick={handleBackToWebsite}
            className="absolute -top-12 left-0 text-slate-500 hover:text-white flex items-center gap-2 text-[10px] font-bold uppercase transition-all"
          >
            <ArrowLeft className="w-3 h-3" /> Back to Intelligence Feed
          </button>
        </AuthLayout>
      )}

      {/* Actual Product Mode (Authorized) */}
      {appMode === 'PRODUCT' && user && (
        <div className="min-h-screen bg-slate-950">
          <Navbar 
            onNavigateHome={navigateHome} 
            onNavigateUseCase={navigateToUseCase} 
            onNavigateBlog={navigateToBlog}
            onNavigateDocs={navigateToDocs}
            onNavigateBenchmarks={navigateToBenchmarks}
            onNavigateEnterprise={navigateToEnterprise}
            onNavigatePartner={navigateToPartner}
            onNavigatePipeline={navigateToWhitepaper}
            onAuth={handleEnterWorkspace}
          />

          {!activeDataset ? (
            <div className="pt-40">
               <Hero onDataLoaded={handleDataLoad} mode="PRODUCT" />
               <div className="max-w-4xl mx-auto px-6 pb-20 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { label: "Connect DB", icon: Zap, desc: "Connect your cloud database" },
                    { label: "Live API", icon: LayoutGrid, desc: "Stream live data points" },
                    { label: "Sync Folder", icon: ShieldAlert, desc: "Watch local directory" }
                  ].map((item, i) => (
                    <div key={i} className="bg-slate-900 border border-slate-800 p-8 rounded-3xl opacity-40 grayscale flex flex-col gap-4">
                       <item.icon className="w-8 h-8 text-cyan-50" />
                       <h4 className="font-bold">{item.label}</h4>
                       <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                  ))}
               </div>
            </div>
          ) : (
            <>
              {!isOnboarded ? (
                <OnboardingModal dataset={activeDataset} onComplete={() => setIsOnboarded(true)} />
              ) : (
                <main>
                    <Dashboard 
                      dataset={activeDataset} 
                      initialDataset={datasetStack[0]}
                      datasetStack={datasetStack}
                      onCopilotAction={handleCopilotAction} 
                      onUpdateDataset={handleUpdateDataset}
                      forcedTab={navTarget as any}
                      transformationLog={transformationHistory}
                      onRollback={handleRollback}
                      isDataProcessing={isDataProcessing}
                    />
                </main>
              )}
            </>
          )}
        </div>
      )}
      
      {/* Website Mode */}
      {appMode === 'WEBSITE' && (
        <>
          <Navbar 
            onNavigateHome={navigateHome} 
            onNavigateUseCase={navigateToUseCase} 
            onNavigateBlog={navigateToBlog}
            onNavigateDocs={navigateToDocs}
            onNavigateBenchmarks={navigateToBenchmarks}
            onNavigateEnterprise={navigateToEnterprise}
            onNavigatePartner={navigateToPartner}
            onNavigatePipeline={navigateToWhitepaper}
            onAuth={handleEnterWorkspace}
          />

          <AnimatePresence mode="wait">
            {currentView === 'home' && (
              <m.main key="home" className="flex flex-col w-full">
                <Hero onDataLoaded={handleDataLoad} onEnterWorkspace={handleEnterWorkspace} />
                <CinematicVideoSection />
                <LogoMarquee />
                <AIFeaturesShowcase />
                <TransformationSlider />
                <OldVsNewSection />
                <IndustryCarousel onSelectUseCase={navigateToUseCase} />
                <PoweredByAISection />
                <PerformanceMetrics />
                <InteractiveChatDemo />
                <ProcessPipeline />
                <SecuritySection />
                <CinematicTestimonials />
                <div id="pricing"><PricingSection /></div>
                <FinalCTA onWatchDemo={() => setIsDemoOpen(true)} />
                <Footer onNavigateUseCase={navigateToUseCase} onNavigateBlog={navigateToBlog} onNavigateEnterprise={navigateToEnterprise} onNavigatePartner={navigateToPartner} onNavigatePipeline={navigateToWhitepaper} />
              </m.main>
            )}

            {currentView === 'pipeline' && <PipelinePage key="pipeline" onNavigateHome={navigateHome} onNavigateWhitepaper={navigateToWhitepaper} />}
            {currentView === 'whitepaper' && <WhitepaperPage key="whitepaper" onNavigateBack={navigateToPipeline} onNavigateHome={navigateHome} />}
            {currentView === 'use-case' && activeUseCaseId && <UseCaseView key="usecase" id={activeUseCaseId} onStartTrial={handleEnterWorkspace} />}
            {currentView === 'blog' && <BlogLanding key="blog" onNavigatePost={navigateToPost} />}
            {currentView === 'blog-post' && activePostSlug && <BlogPost key="blogpost" slug={activePostSlug} onNavigateBack={navigateToBlog} onNavigatePost={navigateToPost} />}
            {currentView === 'docs' && <DocsLayout key="docs" onNavigateHome={navigateHome} />}
            {currentView === 'benchmarks' && <BenchmarkLanding key="benchmarks" onSelectReport={navigateToBenchmarkReport} />}
            {currentView === 'benchmark-report' && activeBenchmark && <BenchmarkReportView key="benchmark-report" report={activeBenchmark} onNavigateBack={navigateToBenchmarks} onAnalyzeWithVisionGrid={handleEnterWorkspace} />}
            {currentView === 'enterprise' && <EnterprisePage key="enterprise" onNavigateHome={navigateHome} />}
            {currentView === 'partner' && <PartnerPage key="partner" onNavigateHome={navigateHome} />}
          </AnimatePresence>
        </>
      )}

      {/* Global Overlays */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-slate-950 flex flex-col items-center justify-center">
            <RefreshCw className="w-12 h-12 text-cyan-500 animate-spin mb-6" />
            <div className="text-xl font-display font-bold text-white uppercase tracking-widest">Launching Workspace...</div>
            <p className="text-slate-500 mt-2 text-sm font-mono">Synchronizing state with neural core</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isDataProcessing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-slate-950/80 backdrop-blur-md flex flex-col items-center justify-center">
            <RefreshCw className="w-12 h-12 text-cyan-500 animate-spin mb-6" />
            <div className="text-xl font-display font-bold text-white uppercase tracking-widest">Authoritative Sync...</div>
          </motion.div>
        )}
      </AnimatePresence>

      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />

      <AnimatePresence>
        {integrityError && (
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] bg-rose-500 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-rose-400">
            <ShieldAlert className="w-6 h-6" />
            <div><div className="font-bold">Security Alert</div><div className="text-xs opacity-90">{integrityError}</div></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <SecurityProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </SecurityProvider>
  );
}
