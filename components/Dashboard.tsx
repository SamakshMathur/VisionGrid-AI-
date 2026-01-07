
import React, { useEffect, useState, useCallback, useMemo, useRef, memo } from 'react';
import { Dataset, ChartDefinition, AIInsight, EDAProfile, CopilotAction, AnalysisMode, Industry, TransformationStep, DataRow, WorkflowTask, ExportFormat, BudgetConfig, CopilotActionType } from '../types';
import { generateSmartChartConfigs, exportToCSV, exportToJSON, exportToExcel } from '../utils/dataUtils';
import { generateInsights, generateExecutiveReport, generateAnalysisReport } from '../services/geminiService';
import { useSecurity } from '../contexts/SecurityContext';
import { useVoice } from '../hooks/useVoice';
import { useTranslation } from '../contexts/LanguageContext';
import ChartWidget from './ChartWidget';
import EDAPanel from './EDAPanel';
import PredictiveLab from './PredictiveLab';
import ManualIDE from './ManualIDE';
import ChatBot from './ChatBot';
import CinematicLoader, { DashboardSkeleton } from './Loader';
import VersionTimeline from './VersionTimeline';
import AuditTrail from './AuditTrail';
import WorkflowPlanner from './WorkflowPlanner';
import BudgetTracker from './BudgetTracker';
import RevenueLeakScanner from './RevenueLeakScanner';
import CommandPalette from './CommandPalette';
import UpgradeModal from './UpgradeModal';
import { ColumnProfiler } from './ColumnProfiler';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { 
  LayoutDashboard, LineChart, Table, Download, 
  Brain, FileText, Zap, Sparkles, AlertCircle, 
  ShieldCheck, Lock, Eye, Volume2, Square, RefreshCw,
  History, Shield, Database, ArrowRight, Copy, Check,
  Terminal, Trash2, Clock, Split, ChevronRight, ArrowUpRight, ArrowDownRight,
  Target, Info, Plus, Minus, Activity, Filter, Layers, Search as SearchIcon,
  HardDrive, Activity as ActivityIcon, Key, GitMerge, FileSpreadsheet, FileJson, FileCode, ChevronDown, Clock3,
  ArrowUp, ArrowDown, Wallet, X, Search, Droplets, Command, TrendingUp
} from 'lucide-react';

/**
 * HIGHLIGHT COMPONENT: Visually enhances search UX by marking matching tokens.
 */
const HighlightText = memo(({ text, queries }: { text: string, queries: string[] }) => {
  if (!queries || queries.length === 0) return <span>{text}</span>;
  const validQueries = queries.filter(q => q && q.trim().length > 0).map(q => q.toLowerCase());
  if (validQueries.length === 0) return <span>{text}</span>;

  const escapedQueries = validQueries.map(q => q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escapedQueries.join('|')})`, 'gi');
  const parts = text.split(regex);

  return (
    <span>
      {parts.map((part, i) => 
        regex.test(part) ? (
          <mark key={i} className="bg-cyan-400 text-slate-950 rounded-[2px] px-0.5 font-bold">{part}</mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
});

interface DataGridProps {
  dataset: Dataset;
  rows: DataRow[];
  maxHeight?: number;
  globalSearch: string;
  columnFilters: Record<string, string>;
  sortConfig: { key: string | null; dir: 'asc' | 'desc' };
  onSort: (key: string) => void;
  onFilterChange: (col: string, val: string) => void;
  onGlobalSearchChange: (val: string) => void;
  onClearFilters: () => void;
}

const VirtualizedDataGrid: React.FC<DataGridProps> = ({ 
  dataset, rows, maxHeight = 400, 
  globalSearch, columnFilters, sortConfig,
  onSort, onFilterChange, onGlobalSearchChange, onClearFilters
}) => {
  const [scrollTop, setScrollTop] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  
  const highlightQueries = useMemo(() => {
    const list = [globalSearch, ...Object.values(columnFilters)];
    return list.filter(Boolean);
  }, [globalSearch, columnFilters]);

  const rowHeight = 44; 
  const headerHeight = showFilters ? 92 : 48;
  const buffer = 10; 
  
  const totalRows = rows.length;
  const totalHeight = (totalRows * rowHeight) + headerHeight;
  
  const visibleRowsCount = Math.ceil(maxHeight / rowHeight);
  const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - buffer);
  const endIndex = Math.min(totalRows, startIndex + visibleRowsCount + (buffer * 2));
  
  const visibleRowsSubset = useMemo(() => rows.slice(startIndex, endIndex), [rows, startIndex, endIndex]);
  const offsetY = startIndex * rowHeight;

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Search and Control Bar */}
      <div className="p-6 bg-slate-950/80 border-b border-slate-800 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
          <input 
            type="text"
            placeholder="Global search across all records..."
            value={globalSearch}
            onChange={(e) => onGlobalSearchChange(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-3.5 pl-12 pr-4 text-xs text-white focus:outline-none focus:border-cyan-500/50 transition-all placeholder-slate-600 shadow-inner"
          />
          {globalSearch && (
            <button 
              onClick={() => onGlobalSearchChange('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${showFilters ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-white'}`}
          >
            <Filter className="w-3.5 h-3.5" /> {showFilters ? 'Hide Filters' : 'Column Filters'}
          </button>
          {(globalSearch || Object.keys(columnFilters).length > 0) && (
            <button 
              onClick={onClearFilters}
              className="text-[10px] font-black uppercase tracking-widest text-rose-500 hover:text-rose-400 transition-colors px-2"
            >
              Clear All
            </button>
          )}
          <div className="h-6 w-px bg-slate-800 mx-2" />
          <span className="text-[10px] font-mono text-slate-500 uppercase">
            Matches: <span className="text-white font-bold">{totalRows.toLocaleString()}</span>
          </span>
        </div>
      </div>

      <div 
        onScroll={handleScroll}
        style={{ height: maxHeight }}
        className="relative overflow-auto border-x border-b border-slate-800 rounded-b-2xl bg-[#050914] custom-scrollbar shadow-inner"
      >
        <div style={{ height: totalHeight, position: 'relative', width: '100%' }}>
          <div className="sticky top-0 z-30 w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-md flex flex-col" style={{ height: headerHeight }}>
            {/* Sort Headers */}
            <div className="flex h-12 w-full">
              {dataset.columns.map(c => (
                  <div 
                    key={c.name} 
                    onClick={() => onSort(c.name)}
                    className="flex-1 p-4 font-black text-slate-500 uppercase border-r border-slate-800/50 last:border-r-0 truncate text-[9px] tracking-wider flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors group/header"
                  >
                    <div className="flex items-center gap-2">
                       <span className={sortConfig.key === c.name || columnFilters[c.name] ? 'text-cyan-400' : ''}>{c.name}</span>
                       {columnFilters[c.name] && <div className="w-1 h-1 rounded-full bg-cyan-400 animate-pulse" />}
                    </div>
                    <div className="flex flex-col opacity-20 group-hover/header:opacity-60 transition-opacity">
                      <ArrowUp className={`w-2.5 h-2.5 -mb-0.5 ${sortConfig.key === c.name && sortConfig.dir === 'asc' ? 'text-cyan-400 opacity-100' : ''}`} />
                      <ArrowDown className={`w-2.5 h-2.5 ${sortConfig.key === c.name && sortConfig.dir === 'desc' ? 'text-cyan-400 opacity-100' : ''}`} />
                    </div>
                  </div>
              ))}
            </div>
            
            {/* Column Filter Inputs */}
            <AnimatePresence>
              {showFilters && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 44, opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="flex w-full bg-slate-950/40 border-t border-slate-800/50 overflow-hidden"
                >
                  {dataset.columns.map(c => (
                    <div key={`filter-${c.name}`} className="flex-1 p-2 border-r border-slate-800/50 last:border-r-0">
                      <input 
                        type="text"
                        placeholder={`Filter ${c.name}...`}
                        value={columnFilters[c.name] || ''}
                        onChange={(e) => onFilterChange(c.name, e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-800 rounded-lg px-3 py-1.5 text-[10px] text-cyan-100 focus:outline-none focus:border-cyan-500/40 transition-all placeholder-slate-700"
                      />
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div 
            style={{ 
              position: 'absolute', 
              top: headerHeight, 
              left: 0, 
              right: 0, 
              height: totalRows * rowHeight,
              pointerEvents: 'none' 
            }}
          >
            <div
              style={{ 
                transform: `translate3d(0, ${offsetY}px, 0)`,
                pointerEvents: 'auto'
              }}
            >
              {visibleRowsSubset.map((row, rowIdx) => (
                <div 
                  key={startIndex + rowIdx} 
                  className="flex border-b border-slate-800/30 hover:bg-cyan-500/5 transition-colors bg-transparent group/row"
                  style={{ height: rowHeight }}
                >
                  {dataset.columns.map(col => (
                    <div key={col.name} className="flex-1 p-3 text-slate-400 font-mono truncate border-r border-slate-800/10 last:border-r-0 text-[10px] flex items-center group-hover/row:text-slate-200">
                      <HighlightText text={String(row[col.name] ?? '')} queries={highlightQueries} />
                    </div>
                  ))}
                </div>
              ))}
              {totalRows === 0 && (
                <div className="flex flex-col items-center justify-center h-64 text-slate-600">
                  <SearchIcon className="w-12 h-12 mb-4 opacity-20" />
                  <p className="text-sm font-bold uppercase tracking-widest">No matching records found</p>
                  <p className="text-[10px] mt-2 font-mono uppercase tracking-widest">Protocol Search Buffer Empty</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ComparisonView: React.FC<{ 
  datasetA: Dataset; 
  datasetB: Dataset; 
  onClose: () => void;
  analysisMode: AnalysisMode;
}> = ({ datasetA, datasetB, onClose, analysisMode }) => {
  const diffs = useMemo(() => {
    const healthDelta = datasetB.metadata.dataHealthScore - datasetA.metadata.dataHealthScore;
    const rowDelta = datasetB.rows.length - datasetA.rows.length;
    
    const colsA = datasetA.columns.map(c => c.name);
    const colsB = datasetB.columns.map(c => c.name);
    
    const addedCols = colsB.filter(c => !colsA.includes(c));
    const removedCols = colsA.filter(c => !colsB.includes(c));
    
    const colDelta = colsB.length - colsA.length;
    
    return { healthDelta, rowDelta, colDelta, addedCols, removedCols };
  }, [datasetA, datasetB]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }} 
      animate={{ opacity: 1, y: 0 }} 
      exit={{ opacity: 0, y: 30 }}
      className="space-y-12"
    >
      <div className="flex justify-between items-center bg-slate-900/60 p-8 rounded-[2.5rem] border border-white/5 backdrop-blur-2xl">
        <div className="flex items-center gap-5">
           <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl text-cyan-400"><Split className="w-8 h-8" /></div>
           <div>
              <h2 className="text-2xl font-display font-bold text-white tracking-tight uppercase">Strategic Comparison Matrix</h2>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Comparing Lineage: v{datasetA.version} <ChevronRight className="inline w-3" /> v{datasetB.version}</p>
           </div>
        </div>
        <button 
          onClick={onClose}
          className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-black uppercase tracking-widest transition-all border border-white/5"
        >
          Close Matrix
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-6">
           <div className="flex items-center gap-3 px-6">
              <span className="w-2 h-2 rounded-full bg-slate-500" />
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Baseline State: v{datasetA.version} ({datasetA.label})</h3>
           </div>
           <div className="glass rounded-[2.5rem] p-4">
            <EDAPanel eda={datasetA.metadata} insights={datasetA.insights || []} mode={analysisMode} auditMode={false} />
           </div>
        </div>

        <div className="space-y-6">
           <div className="flex items-center gap-3 px-6">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_8px_#06b6d4]" />
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white">Target State: v{datasetB.version} ({datasetB.label})</h3>
           </div>
           <div className="glass rounded-[2.5rem] p-4 border-cyan-500/20">
            <EDAPanel eda={datasetB.metadata} insights={datasetB.insights || []} mode={analysisMode} auditMode={false} prevHealth={datasetA.metadata.dataHealthScore} />
           </div>
        </div>
      </div>

      <div className="bg-slate-900/40 border border-slate-800 rounded-[3.5rem] p-12 relative overflow-hidden shadow-2xl">
         <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none"><Zap className="w-80 h-80" /></div>
         <div className="relative z-10">
            <h3 className="text-3xl font-display font-bold mb-12 flex items-center gap-4">
              <Activity className="text-cyan-400 w-8 h-8" /> Value Delta Scan
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 border-b border-slate-800/50 pb-16 mb-16">
               <div className="space-y-3">
                  <div className="text-[11px] font-black uppercase text-slate-500 tracking-[0.3em]">Value Integrity Gain</div>
                  <div className={`text-5xl font-display font-bold flex items-center gap-3 ${diffs.healthDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {diffs.healthDelta > 0 ? <ArrowUpRight className="w-10 h-10" /> : diffs.healthDelta < 0 ? <ArrowDownRight className="w-10 h-10" /> : null}
                    {diffs.healthDelta >= 0 ? '+' : ''}{diffs.healthDelta}%
                  </div>
                  <p className="text-xs text-slate-400 font-medium">Data health enhancement relative to baseline.</p>
               </div>
               <div className="space-y-3">
                  <div className="text-[11px] font-black uppercase text-slate-500 tracking-[0.3em]">Record variance</div>
                  <div className={`text-5xl font-display font-bold flex items-center gap-3 ${diffs.rowDelta >= 0 ? 'text-cyan-400' : 'text-rose-400'}`}>
                    {diffs.rowDelta > 0 ? '+' : ''}{diffs.rowDelta.toLocaleString()}
                  </div>
                  <p className="text-xs text-slate-400 font-medium">Record shift after neural filtration.</p>
               </div>
               <div className="space-y-3">
                  <div className="text-[11px] font-black uppercase text-slate-500 tracking-[0.3em]">Parameter drift</div>
                  <div className={`text-5xl font-display font-bold text-white`}>
                    {diffs.colDelta > 0 ? '+' : ''}{diffs.colDelta}
                  </div>
                  <p className="text-xs text-slate-400 font-medium">New dimensions synthesized in v{datasetB.version}.</p>
               </div>
            </div>
         </div>
      </div>
    </motion.div>
  );
}

interface DashboardProps {
  dataset: Dataset;
  initialDataset: Dataset;
  datasetStack: Dataset[];
  onCopilotAction?: (action: CopilotAction) => void;
  onUpdateDataset?: (updated: Dataset) => void;
  forcedTab?: string;
  transformationLog?: TransformationStep[];
  onRollback?: (version: number) => void;
  isDataProcessing?: boolean;
}

const Dashboard: React.FC<DashboardProps> = ({ dataset, initialDataset, datasetStack = [], onCopilotAction, onUpdateDataset, forcedTab, transformationLog = [], onRollback, isDataProcessing }) => {
  const { user, logAudit, checkPermission, auditLogs, trackUsage, triggerNudge, activeWorkspace } = useSecurity();
  const { speak, stop, isNarrating } = useVoice();
  const { language, t } = useTranslation();
  
  const edaProfile = dataset.metadata;

  const [initialLoading, setInitialLoading] = useState(true);
  const [insights, setInsights] = useState<AIInsight[]>(dataset.insights || []);
  const [lastInsightUpdate, setLastInsightUpdate] = useState<Date | null>(dataset.insights ? new Date() : null);
  const [insightsLoading, setInsightsLoading] = useState(false);
  const [reportLoading, setReportLoading] = useState(false);
  const [executiveReport, setExecutiveReport] = useState<string | null>(dataset.executiveSummary || null);
  const [activeTab, setActiveTab] = useState<'overview' | 'leaks' | 'predictive' | 'data' | 'ide' | 'profiler' | 'roadmap' | 'budget'>('overview');
  const [analysisMode, setAnalysisMode] = useState<AnalysisMode>('expert');
  const [showAuditTrail, setShowAuditTrail] = useState(false);
  const [showExportDropdown, setShowExportDropdown] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [upgradeModal, setUpgradeModal] = useState<{ open: boolean; reason: string }>({ open: false, reason: '' });
  const exportDropdownRef = useRef<HTMLDivElement>(null);
  
  const [isCompareMode, setIsCompareMode] = useState(false);
  const [compareA, setCompareA] = useState<number>(datasetStack.length > 1 ? datasetStack[datasetStack.length - 2].version : 1);
  const [compareB, setCompareB] = useState<number>(dataset.version);

  /**
   * SEARCH & FILTER STATE (LIFTED FROM GRID FOR GLOBAL CONTEXT)
   */
  const [globalSearch, setGlobalSearch] = useState('');
  const [columnFilters, setColumnFilters] = useState<Record<string, string>>({});
  const [sortConfig, setSortConfig] = useState<{ key: string | null; dir: 'asc' | 'desc' }>({ key: null, dir: 'asc' });

  const datasetA = useMemo(() => datasetStack.find(d => d.version === compareA) || datasetStack[0], [datasetStack, compareA]);
  const datasetB = useMemo(() => datasetStack.find(d => d.version === compareB) || dataset, [datasetStack, compareB, dataset]);

  const prevHealth = useMemo(() => {
    if (dataset.version <= 1 || transformationLog.length === 0) return undefined;
    const lastStep = transformationLog.find(l => l.version === dataset.version);
    return lastStep ? lastStep.before.health : (transformationLog[transformationLog.length - 1]?.after.health);
  }, [dataset.version, transformationLog]);

  const initialTasksFallback = useMemo((): WorkflowTask[] => [
    { id: '1', title: 'Revenue Signal Ingestion', description: 'Raw signal capture from local buffer.', type: 'data_prep', status: 'completed', startDate: new Date().toISOString(), durationDays: 1, dependencies: [], priority: 'high' },
    { id: '2', title: 'Value Synthesis Protocol', description: 'Identifying cost-optimization paths and revenue leaks.', type: 'analysis', status: 'in_progress', startDate: new Date().toISOString(), durationDays: 2, dependencies: ['1'], priority: 'medium' },
    { id: '3', title: 'Board Briefing Generation', description: 'Generating spoken strategic narratives for executive review.', type: 'reporting', status: 'todo', startDate: new Date().toISOString(), durationDays: 1, dependencies: ['2'], priority: 'high' },
  ], []);

  const workflowTasks = useMemo(() => dataset.tasks || initialTasksFallback, [dataset.tasks, initialTasksFallback]);
  const budgets = useMemo(() => dataset.budgets || [], [dataset.budgets]);

  /**
   * PROCESSED ROWS: Central logic for searching, filtering, and sorting the authoritative buffer.
   */
  const processedRows = useMemo(() => {
    let rows = [...dataset.rows];

    // 1. Global Search
    if (globalSearch) {
      const q = globalSearch.toLowerCase();
      rows = rows.filter(row => 
        Object.values(row).some(val => String(val ?? '').toLowerCase().includes(q))
      );
    }

    // 2. Column-Specific Filters
    Object.entries(columnFilters).forEach(([col, val]) => {
      // Fix: cast val to string to resolve 'unknown' type inference issue
      const filterValue = val as string;
      if (!filterValue) return;
      const q = filterValue.toLowerCase();
      rows = rows.filter(row => {
        const cellVal = String(row[col] ?? '').toLowerCase();
        // Support simple range filtering if numeric
        if (filterValue.startsWith('>') && !isNaN(parseFloat(filterValue.slice(1)))) {
           return parseFloat(cellVal) > parseFloat(filterValue.slice(1));
        }
        if (filterValue.startsWith('<') && !isNaN(parseFloat(filterValue.slice(1)))) {
          return parseFloat(cellVal) < parseFloat(filterValue.slice(1));
        }
        return cellVal.includes(q);
      });
    });

    // 3. Sorting
    if (sortConfig.key) {
      const key = sortConfig.key;
      const colSchema = dataset.columns.find(c => c.name === key);
      const isNumeric = colSchema?.type === 'number';

      rows.sort((a, b) => {
        const valA = a[key];
        const valB = b[key];
        
        if (valA === valB) return 0;
        if (valA === null || valA === undefined) return 1;
        if (valB === null || valB === undefined) return -1;

        const comparison = isNumeric 
          ? Number(valA) - Number(valB) 
          : String(valA).localeCompare(String(valB));

        return sortConfig.dir === 'asc' ? comparison : -comparison;
      });
    }

    return rows;
  }, [dataset.rows, dataset.columns, globalSearch, columnFilters, sortConfig]);

  // GLOBAL KEYBOARD SHORTCUTS
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (forcedTab) setActiveTab(forcedTab as any);
  }, [forcedTab]);

  useEffect(() => {
    const timer = setTimeout(() => setInitialLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (exportDropdownRef.current && !exportDropdownRef.current.contains(e.target as Node)) {
        setShowExportDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const enrichIntelligence = useCallback(async (isManual = false) => {
    if (!checkPermission('ANALYZE')) {
      alert("Unauthorized: Viewer access cannot initiate strategic analysis.");
      return;
    }

    if (user?.plan === 'FREE' && user.usage.aiActionsCount >= 5) {
      triggerNudge('AI_LIMIT');
    }

    if (dataset.insights && !isManual) {
        setInsights(dataset.insights);
        setLastInsightUpdate(new Date());
        return;
    }

    setInsightsLoading(true);
    if (isManual) logAudit('DATA', 'INTEL_REGEN', `Manual strategic BRIEF regeneration triggered for v${dataset.version}.`, 'info');
    
    try {
      const aiResults = await generateInsights(dataset, user || undefined, false, language);
      if (aiResults && aiResults.length > 0) {
        setInsights(aiResults);
        setLastInsightUpdate(new Date());
        trackUsage('aiActionsCount');
        if (onUpdateDataset) {
            onUpdateDataset({ ...dataset, insights: aiResults });
        }
      }
    } catch (err) {
      console.error("Strategic Intelligence Refresh Failed.");
    } finally {
      setInsightsLoading(false);
    }
  }, [dataset, user, language, logAudit, onUpdateDataset, checkPermission, trackUsage, triggerNudge]);

  useEffect(() => {
    setInsights(dataset.insights || []);
    setExecutiveReport(dataset.executiveSummary || null);
    if (!dataset.insights) enrichIntelligence();
    else setLastInsightUpdate(new Date());
    setCompareB(dataset.version);
  }, [dataset.version, dataset.insights, dataset.executiveSummary, enrichIntelligence]);

  const handleUpdateTasks = (updated: WorkflowTask[]) => {
    if (!checkPermission('MANAGE_USERS')) return; // Simple proxy for roadmap write access
    if (onUpdateDataset) onUpdateDataset({ ...dataset, tasks: updated });
    logAudit('WORKFLOW', 'TASK_UPDATE', `Roadmap updated with ${updated.length} strategic nodes.`, 'info');
  };

  const handleUpdateBudgets = (updated: BudgetConfig[]) => {
    if (!checkPermission('ANALYZE')) return;
    if (onUpdateDataset) onUpdateDataset({ ...dataset, budgets: updated });
    logAudit('BUDGET', 'BUDGET_UPDATE', `Fiscal guard updated with ${updated.length} strategic allocations.`, 'info');
  };

  const handleAddToDashboard = (chartDef: ChartDefinition) => {
     if (!checkPermission('ANALYZE')) return;
     if (onCopilotAction) {
        onCopilotAction({ type: 'ADD_TO_DASHBOARD', payload: chartDef });
        logAudit('IDE', 'DASHBOARD_SYNC', `New custom strategic widget added.`, 'info');
     }
  };

  const handleGenerateIDEReport = async (rows: DataRow[], summary: string) => {
     if (!checkPermission('REPORT')) return;
     if (user?.plan === 'FREE' && user.usage.aiActionsCount >= 5) {
        triggerNudge('AI_LIMIT');
     }

     setReportLoading(true);
     const reportContent = await generateAnalysisReport(dataset, rows, summary);
     if (onCopilotAction) {
        onCopilotAction({ 
          type: 'ADD_REPORT', 
          payload: { id: crypto.randomUUID(), title: `Analysis Report: v${dataset.version}`, content: reportContent, timestamp: new Date(), version: dataset.version } 
        });
        setExecutiveReport(reportContent);
        trackUsage('reportsGenerated');
        if (onUpdateDataset) onUpdateDataset({ ...dataset, executiveSummary: reportContent });
     }
     setReportLoading(false);
  };

  const handleExecutiveReportRequest = async () => {
    if (!checkPermission('REPORT')) {
      alert("Unauthorized: Executive reports require analyst or admin credentials.");
      return;
    }
    
    if (user?.plan === 'FREE' && user.usage.aiActionsCount >= 5) {
      triggerNudge('AI_LIMIT');
    }

    if (reportLoading) return;
    setReportLoading(true);
    logAudit('REPORT', 'EXEC_REPORT_GEN', `Generating executive briefing for v${dataset.version}.`, 'info');
    try {
      const report = await generateExecutiveReport(dataset, edaProfile, user || undefined, language);
      setExecutiveReport(report);
      trackUsage('reportsGenerated');
      if (onUpdateDataset) onUpdateDataset({ ...dataset, executiveSummary: report });
    } catch (err) {
      console.error("Executive Report Generation Failed", err);
    } finally {
      setReportLoading(false);
    }
  };

  const handleGenericExport = useCallback((format: ExportFormat) => {
    if (!checkPermission('EXPORT')) {
       alert("Unauthorized: Data export restricted by security context.");
       return;
    }
    const exportRows = processedRows.length < dataset.rows.length ? processedRows : dataset.rows;
    const suffix = processedRows.length < dataset.rows.length ? 'filtered' : '';
    
    switch (format) {
      case 'CSV': exportToCSV(dataset, exportRows, suffix); break;
      case 'JSON': exportToJSON(dataset, exportRows, suffix); break;
      case 'XLS': exportToExcel(dataset, exportRows, suffix); break;
    }
    logAudit('DATA', 'EXPORT', `Dataset export (${format}) triggered. Records: ${exportRows.length}`, 'info');
    setShowExportDropdown(false);
  }, [dataset, processedRows, logAudit, checkPermission]);

  const charts = useMemo(() => [...(dataset.customWidgets || [])], [dataset]);

  if (initialLoading) return <DashboardSkeleton />;

  const isFreePlan = user?.plan === 'FREE' && !user.trialEndsAt;

  return (
    <div id="dashboard-view" className="min-h-screen pt-24 md:pt-36 pb-32 bg-[#030712] text-white px-6">
      
      <CommandPalette 
        isOpen={isCommandPaletteOpen} 
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigate={(tab) => setActiveTab(tab as any)}
        onExecute={(type, payload) => onCopilotAction?.({ type, payload })}
      />

      <UpgradeModal 
        isOpen={upgradeModal.open} 
        onClose={() => setUpgradeModal({ open: false, reason: '' })} 
        reason={upgradeModal.reason}
      />

      <div className="max-w-[1680px] mx-auto space-y-12">
        
        {/* Cinematic Dashboard Header */}
        <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 pb-12 border-b border-white/5 relative">
           <div className="space-y-6">
              <div className="flex items-center gap-4">
                 <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-[1.5rem] text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.15)]"><LayoutDashboard className="w-8 h-8" /></div>
                 <div>
                    <div className="flex items-center gap-4">
                       <h1 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight leading-none">{dataset.name}</h1>
                       <div className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest rounded-lg">v{dataset.version} STRATEGIC Core</div>
                    </div>
                    <div className="flex items-center gap-6 mt-3">
                      <p className="text-slate-500 font-black uppercase tracking-[0.4em] text-[9px] flex items-center gap-3">
                        Context: {activeWorkspace?.name || 'Identity'} <span className="w-1 h-1 rounded-full bg-slate-800" /> <span className="text-emerald-500 flex items-center gap-2"><ShieldCheck className="w-3.5 h-3.5" /> Pipeline Active</span>
                      </p>
                      <div className="flex items-center gap-4 px-4 py-1 bg-emerald-500/5 border border-emerald-500/20 rounded-full">
                         <div className="flex items-center gap-1.5 text-emerald-400 text-[9px] font-black uppercase tracking-widest">
                           <Clock3 className="w-3 h-3" /> 42h Saved
                         </div>
                         <div className="w-px h-3 bg-slate-800" />
                         <div className="flex items-center gap-1.5 text-cyan-400 text-[9px] font-black uppercase tracking-widest">
                           <RefreshCw className="w-3 h-3" /> 12 Tasks Automated
                         </div>
                      </div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="flex flex-wrap items-center gap-4">
              <button onClick={() => setIsCommandPaletteOpen(true)} className="flex items-center gap-3 px-6 py-3.5 bg-slate-950 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all shadow-xl hover:bg-slate-900 group">
                <Command className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" /> Command Bar <span className="opacity-40 ml-2 font-mono">⌘K</span>
              </button>
              <button onClick={() => setIsCompareMode(!isCompareMode)} className={`flex items-center gap-3 px-8 py-3.5 border rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-xl active:scale-95 ${isCompareMode ? 'bg-cyan-500 border-cyan-400 text-slate-950' : 'bg-slate-900 border-white/5 text-slate-400 hover:text-white hover:bg-slate-800'}`}>
                <Split className="w-4 h-4" /> Compare Versions
              </button>
              <button onClick={() => speak(`${dataset.name} version ${dataset.version}. Signals: ${dataset.rows.length}`)} className={`flex items-center gap-3 px-8 py-3.5 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-xl active:scale-95 ${isNarrating ? 'bg-rose-500 text-white animate-pulse' : 'bg-slate-800 border border-white/5 text-cyan-400 hover:bg-slate-700 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]'}`}>
                 {isNarrating ? <Square className="w-4 h-4 fill-current" /> : <Volume2 className="w-4 h-4" />} Audio Strategy
              </button>
              <button onClick={handleExecutiveReportRequest} disabled={reportLoading} className="flex items-center gap-3 px-8 py-3.5 bg-white text-slate-950 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-white shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(6,182,212,0.4)] transition-all hover:scale-[1.05] disabled:opacity-50 active:scale-95">
                 {reportLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />} Board Briefing
              </button>
           </div>
        </header>

        <AnimatePresence>
           {showAuditTrail && <AuditTrail logs={auditLogs} onClose={() => setShowAuditTrail(false)} />}
        </AnimatePresence>

        <AnimatePresence>
          {executiveReport && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="bg-slate-900/60 border border-indigo-500/20 rounded-[3rem] p-12 md:p-20 relative shadow-2xl overflow-hidden backdrop-blur-3xl">
               <div className="absolute top-12 right-12 flex gap-6">
                  <button onClick={() => speak(executiveReport.replace(/<[^>]*>/g, ''))} className="flex items-center gap-2 text-indigo-400 uppercase text-[10px] font-black tracking-widest hover:text-indigo-300 transition-colors"><Volume2 className="w-4 h-4" /> Listen to Brief</button>
                  <button onClick={() => setExecutiveReport(null)} className="text-slate-500 hover:text-white uppercase text-[10px] font-black tracking-widest transition-colors">Dismiss</button>
               </div>
               <div className="max-w-4xl mx-auto prose prose-invert prose-indigo">
                  <div dangerouslySetInnerHTML={{ __html: executiveReport.replace(/\n/g, '<br/>') }} />
               </div>
            </motion.div>
          )}
        </AnimatePresence>

        {isCompareMode ? (
          <div className="space-y-12">
            <div className="bg-slate-900/40 p-10 rounded-[2.5rem] border border-white/5 backdrop-blur-xl flex flex-wrap items-center gap-16">
               <div className="space-y-5">
                  <label className="text-[11px] font-black uppercase text-slate-500 tracking-[0.3em] block">Base Version</label>
                  <div className="flex gap-3">
                     {datasetStack.map(d => (
                       <button key={d.version} onClick={() => setCompareA(d.version)} className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all border ${compareA === d.version ? 'bg-indigo-600 border-indigo-400 text-white shadow-[0_0_20px_rgba(99,102,241,0.3)]' : 'bg-slate-950 border-white/5 text-slate-500 hover:border-slate-700'}`}>
                         v{d.version}
                       </button>
                     ))}
                  </div>
               </div>
               <div className="hidden md:block opacity-20"><ArrowRight className="w-8 h-8 text-white" /></div>
               <div className="space-y-5">
                  <label className="text-[11px] font-black uppercase text-slate-500 tracking-[0.3em] block">Comparison Target</label>
                  <div className="flex gap-3">
                     {datasetStack.map(d => (
                       <button key={d.version} onClick={() => setCompareB(d.version)} className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all border ${compareB === d.version ? 'bg-cyan-500 border-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.3)]' : 'bg-slate-950 border-white/5 text-slate-500 hover:border-slate-700'}`}>
                         v{d.version}
                       </button>
                     ))}
                  </div>
               </div>
            </div>
            <ComparisonView datasetA={datasetA} datasetB={datasetB} onClose={() => setIsCompareMode(false)} analysisMode={analysisMode} />
          </div>
        ) : (
          <>
            <VersionTimeline history={transformationLog} activeVersion={dataset.version} onRollback={onRollback || (() => {})} />

            <div className="flex gap-3 p-1.5 bg-slate-900/40 border border-white/5 rounded-[1.5rem] w-full md:w-fit overflow-x-auto backdrop-blur-xl">
               <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} icon={LayoutDashboard} label="Strategic Hub" />
               <TabButton active={activeTab === 'profiler'} onClick={() => setActiveTab('profiler')} icon={Target} label="Dimensions" />
               <TabButton active={activeTab === 'leaks'} onClick={() => setActiveTab('leaks')} icon={Droplets} label="Revenue Leaks" />
               <TabButton active={activeTab === 'predictive'} onClick={() => { if(isFreePlan) triggerNudge('FEATURE_PREVIEW'); setActiveTab('predictive'); }} icon={LineChart} label="Simulation Lab" />
               <TabButton active={activeTab === 'roadmap'} onClick={() => setActiveTab('roadmap')} icon={GitMerge} label="Decision Roadmap" />
               <TabButton active={activeTab === 'budget'} onClick={() => setActiveTab('budget')} icon={Wallet} label="Fiscal Guard" />
               <TabButton active={activeTab === 'ide'} onClick={() => { if(isFreePlan) triggerNudge('FEATURE_PREVIEW'); setActiveTab('ide'); }} icon={Terminal} label="Technical Lab" />
               <TabButton active={activeTab === 'data'} onClick={() => setActiveTab('data')} icon={Table} label="Automation Studio" />
            </div>

            {activeTab === 'overview' && (
               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-16">
                  <EDAPanel eda={edaProfile} insights={insights} mode={analysisMode} isLoading={insightsLoading} lastUpdated={lastInsightUpdate} onRegenerate={() => enrichIntelligence(true)} prevHealth={prevHealth} />
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                     {charts.map((chart, idx) => (
                        <div key={`${dataset.id}-v${dataset.version}-${idx}`} className={['correlation', 'treemap', 'scatter'].includes(chart.config.type) ? 'md:col-span-2' : ''}>
                           <ChartWidget config={chart.config} data={chart.data} mode={analysisMode} datasetName={dataset.name} />
                        </div>
                     ))}
                  </div>
               </motion.div>
            )}

            {activeTab === 'profiler' && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><ColumnProfiler dataset={dataset} eda={edaProfile} onAction={onCopilotAction} /></motion.div>}
            {activeTab === 'leaks' && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><RevenueLeakScanner dataset={dataset} insights={insights} onAction={onCopilotAction} onRegenerate={() => enrichIntelligence(true)} /></motion.div>}
            {activeTab === 'roadmap' && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><WorkflowPlanner tasks={workflowTasks} onUpdateTasks={handleUpdateTasks} onAction={onCopilotAction} /></motion.div>}
            {activeTab === 'budget' && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><BudgetTracker dataset={dataset} budgets={budgets} onUpdateBudgets={handleUpdateBudgets} onAction={onCopilotAction} /></motion.div>}
            {activeTab === 'ide' && (
              <div className="relative">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><ManualIDE dataset={dataset} onExecute={(s, l) => onCopilotAction?.({ type: 'IDE_EXECUTE', payload: { script: s, language: l, details: `Strategic Execution (${l})` } })} onAddToDashboard={handleAddToDashboard} onGenerateReport={handleGenerateIDEReport} isProcessing={isDataProcessing} /></motion.div>
              </div>
            )}
            {activeTab === 'predictive' && (
              <div className="relative">
                <PredictiveLab dataset={dataset} />
              </div>
            )}
            
            {activeTab === 'data' && (
               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                     <div className="lg:col-span-3 bg-slate-900/40 border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl backdrop-blur-xl">
                        <div className="p-8 border-b border-white/5 flex flex-col sm:flex-row justify-between items-center bg-slate-950/40 gap-6">
                           <div className="flex items-center gap-5">
                               <div className="p-3 bg-slate-800 rounded-xl text-slate-400"><Database className="w-5 h-5" /></div>
                               <div>
                                   <h3 className="text-xl font-display font-bold text-white uppercase tracking-tight">Active Automation Buffer</h3>
                                   <p className="text-[9px] text-slate-500 uppercase font-black tracking-[0.2em] mt-2">v{dataset.version} • AUTHORITATIVE LINEAGE</p>
                               </div>
                           </div>
                           
                           <div className="relative" ref={exportDropdownRef}>
                              <button onClick={() => setShowExportDropdown(!showExportDropdown)} className="flex items-center gap-3 px-8 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-2xl text-xs font-black uppercase tracking-widest text-white transition-all shadow-xl hover:scale-105 active:scale-95 group">
                                <Download className="w-4 h-4" /> Export Payload <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${showExportDropdown ? 'rotate-180' : ''}`} />
                              </button>

                              <AnimatePresence>
                                {showExportDropdown && (
                                  <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 5, scale: 0.95 }} className="absolute right-0 top-full mt-3 w-64 bg-slate-900 border border-slate-800 rounded-[1.5rem] shadow-2xl z-50 overflow-hidden backdrop-blur-xl">
                                    <div className="p-2 space-y-1">
                                      <button onClick={() => handleGenericExport('CSV')} className="w-full flex items-center justify-between p-4 hover:bg-indigo-500/10 rounded-xl transition-all group">
                                        <div className="flex items-center gap-3"><div className="p-2 bg-slate-800 rounded-lg group-hover:bg-indigo-500/20 group-hover:text-indigo-400 transition-colors"><FileSpreadsheet className="w-4 h-4" /></div><div className="text-left"><div className="text-xs font-bold text-white">Comma Separated</div><div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">.CSV</div></div></div>
                                      </button>
                                      <button onClick={() => handleGenericExport('XLS')} className="w-full flex items-center justify-between p-4 hover:bg-emerald-500/10 rounded-xl transition-all group">
                                        <div className="flex items-center gap-3"><div className="p-2 bg-slate-800 rounded-lg group-hover:bg-emerald-500/20 group-hover:text-emerald-400 transition-colors"><Table className="w-4 h-4" /></div><div className="text-left"><div className="text-xs font-bold text-white">Excel Workbook</div><div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">.XLS (XML)</div></div></div>
                                      </button>
                                      <button onClick={() => handleGenericExport('JSON')} className="w-full flex items-center justify-between p-4 hover:bg-amber-500/10 rounded-xl transition-all group">
                                        <div className="flex items-center gap-3"><div className="p-2 bg-slate-800 rounded-lg group-hover:bg-amber-500/20 group-hover:text-amber-400 transition-colors"><FileJson className="w-4 h-4" /></div><div className="text-left"><div className="text-xs font-bold text-white">Raw JSON Object</div><div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">.JSON</div></div></div>
                                      </button>
                                    </div>
                                    <div className="p-4 bg-slate-950/50 border-t border-slate-800/50">
                                      <p className="text-[8px] text-slate-600 font-bold uppercase tracking-widest leading-relaxed">Authoritative export of {processedRows.length < dataset.rows.length ? 'FILTERED' : 'FULL'} buffer state.</p>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                           </div>
                        </div>

                        {/* ENHANCED DATA GRID WITH LIFTED SEARCH/FILTER CAPABILITY */}
                        <VirtualizedDataGrid 
                           dataset={dataset} 
                           rows={processedRows}
                           maxHeight={650} 
                           globalSearch={globalSearch}
                           columnFilters={columnFilters}
                           sortConfig={sortConfig}
                           onSort={(key) => setSortConfig(prev => ({ key, dir: prev.key === key && prev.dir === 'asc' ? 'desc' : 'asc' }))}
                           onFilterChange={(col, val) => setColumnFilters(prev => ({ ...prev, [col]: val }))}
                           onGlobalSearchChange={(val) => setGlobalSearch(val)}
                           onClearFilters={() => { setGlobalSearch(''); setColumnFilters({}); }}
                        />

                        <div className="p-8 bg-slate-950/40 border-t border-white/5 flex justify-between items-center">
                           <div className="text-[10px] font-mono font-bold text-slate-500 uppercase flex items-center gap-3 tracking-[0.1em]">
                             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
                             Sync Status: VALIDATED
                           </div>
                           <div className="flex gap-12">
                               <div className="flex flex-col items-end">
                                   <span className="text-[9px] font-black uppercase text-slate-600 tracking-widest mb-1">Total Signals</span>
                                   <span className="text-sm font-display font-bold text-white">{dataset.rows.length.toLocaleString()}</span>
                               </div>
                               <div className="flex flex-col items-end">
                                   <span className="text-[9px] font-black uppercase text-slate-600 tracking-widest mb-1">Active Parameters</span>
                                   <span className="text-sm font-display font-bold text-white">{dataset.columns.length}</span>
                               </div>
                           </div>
                        </div>
                     </div>

                     <div className="space-y-8">
                        <div className="bg-slate-900/60 border border-white/5 rounded-[2.5rem] p-10 shadow-xl backdrop-blur-xl">
                           <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-8 flex items-center gap-3"><Info className="w-4 h-4 text-cyan-400" /> State Intelligence</h4>
                           <div className="space-y-8">
                              <div className="p-5 bg-slate-950/50 rounded-2xl border border-white/5 shadow-inner">
                                 <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-2">Filtered Selection</div>
                                 <div className="text-2xl font-display font-bold text-white">{processedRows.length.toLocaleString()}</div>
                              </div>
                              <div className="p-5 bg-slate-950/50 rounded-2xl border border-white/5 shadow-inner">
                                 <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-2">Confidence Matrix</div>
                                 <div className="text-2xl font-display font-bold text-emerald-400">{dataset.metadata.dataHealthScore}%</div>
                              </div>
                              <div className="p-5 bg-slate-950/50 rounded-2xl border border-white/5 shadow-inner">
                                 <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-2">Encryption Topology</div>
                                 <div className="text-[10px] font-mono font-black text-cyan-400 uppercase tracking-[0.2em] flex items-center gap-2"><Lock className="w-3 h-3" /> AES-256 GCM</div>
                              </div>
                           </div>
                        </div>

                        <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-[2.5rem] p-10 relative overflow-hidden group backdrop-blur-md">
                           <Zap className="absolute top-0 right-0 p-6 opacity-[0.03] w-32 h-32 text-white group-hover:scale-110 transition-transform duration-1000" />
                           <h4 className="text-sm font-display font-bold text-white mb-3">Neural Optimizer v4</h4>
                           <p className="text-xs text-indigo-200/60 leading-relaxed mb-10 font-medium">Automatic identification of revenue leaks and cost anomalies applied at commit.</p>
                           <button onClick={() => onCopilotAction?.({ type: 'CLEAN_DATA', payload: {} })} className="w-full py-4 bg-white text-indigo-600 rounded-xl font-black text-[10px] uppercase tracking-[0.3em] hover:scale-105 transition-transform shadow-2xl active:scale-95">Re-index v{dataset.version}</button>
                        </div>
                     </div>
                  </div>
               </motion.div>
            )}
          </>
        )}
      </div>
      {/* Fix: changed transformationHistory to transformationLog */}
      <ChatBot dataset={dataset} eda={edaProfile} onAction={onCopilotAction} transformationLog={transformationLog} />
    </div>
  );
};

const TabButton = ({ active, onClick, icon: Icon, label }: any) => (
   <button onClick={onClick} className={`flex items-center gap-3 px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all active:scale-95 whitespace-nowrap shadow-xl border ${active ? 'bg-slate-800 text-white border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.4)]' : 'text-slate-500 hover:text-white border-transparent hover:bg-white/5'}`}>
      <Icon className={`w-4 h-4 ${active ? 'text-cyan-400' : ''}`} /> {label}
   </button>
);

export default Dashboard;
