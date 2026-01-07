
import React, { useState, useEffect, useMemo } from 'react';
import { Dataset, CopilotAction, ColumnSchema, AnalysisTemplate, ChartDefinition, DataRow } from '../types';
import { interpretIDECall } from '../services/geminiService';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { 
  Terminal, Play, Database, ShieldCheck, 
  RefreshCw, Layers, Code, ChevronRight,
  Info, AlertCircle, Cpu, Zap, Activity,
  BarChart, Eraser, LineChart, ShieldAlert,
  ArrowRight, Check, Search, Filter as FilterIcon, LayoutDashboard,
  FileText, Sparkles, Loader, Table as TableIcon, ArrowUpDown, ChevronDown,
  MoreHorizontal, Plus, ArrowUp, ArrowDown, Save, RotateCcw
} from 'lucide-react';
import ChartWidget from './ChartWidget';

interface ManualIDEProps {
  dataset: Dataset;
  onExecute: (script: string, language: string) => void;
  onAddToDashboard: (chartDef: ChartDefinition) => void;
  onGenerateReport: (rows: DataRow[], summary: string) => void;
  isProcessing?: boolean;
}

const TEMPLATE_LIBRARY: AnalysisTemplate[] = [
  {
    id: 'eda-overview',
    category: 'EDA',
    title: 'Dataset Overview',
    description: 'Statistical summary of all columns.',
    impact: 'READ_ONLY',
    snippets: {
      python: "print(data.info())\nprint(data.describe())",
      sql: "SELECT \n  COUNT(*) as total_rows,\n  COUNT(DISTINCT *) as unique_rows\nFROM active_dataset",
      js: "console.table(data.slice(0, 10));\nreturn { rowCount: data.length };"
    }
  },
  {
    id: 'clean-nulls',
    category: 'CLEANING',
    title: 'Drop Missing Values',
    description: 'Removes all rows containing null/empty cells.',
    impact: 'MUTATIVE',
    snippets: {
      python: "data = data.dropna()\nprint(f'Remaining rows: {len(data)}')",
      sql: "DELETE FROM active_dataset WHERE column_name IS NULL",
      js: "return data.filter(row => !Object.values(row).some(v => v === null));"
    }
  }
];

const LANGUAGES = [
  { id: 'python', label: 'Python (Pandas)', icon: Cpu, color: 'text-blue-400' },
  { id: 'sql', label: 'SQL (Virtual Table)', icon: Database, color: 'text-amber-400' },
  { id: 'js', label: 'JavaScript (Array)', icon: Code, color: 'text-yellow-400' }
];

const ManualIDE: React.FC<ManualIDEProps> = ({ dataset, onExecute, onAddToDashboard, onGenerateReport, isProcessing }) => {
  const [selectedLang, setSelectedLang] = useState(LANGUAGES[0].id);
  const [code, setCode] = useState('');
  const [consoleLogs, setConsoleLogs] = useState<{ type: 'info' | 'error' | 'success', msg: string, time: string }[]>([]);
  const [isInitializing, setIsInitializing] = useState(true);
  const [activeTab, setActiveTab] = useState<'schema' | 'templates' | 'preview'>('templates');
  const [searchQuery, setSearchQuery] = useState('');
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  
  // Preview State: Lazy load starting at 15, capped at 50
  const [previewLimit, setPreviewLimit] = useState(15);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [previewSort, setPreviewSort] = useState<{ key: string | null, dir: 'asc' | 'desc' }>({ key: null, dir: 'asc' });
  const [previewFilters, setPreviewFilters] = useState<Record<string, string>>({});
  const [showFilters, setShowFilters] = useState(false);

  // Pipeline State
  const [isInterpreting, setIsInterpreting] = useState(false);
  const [executionResult, setExecutionResult] = useState<{
    rows: DataRow[];
    summary: string;
    inferredChart: ChartDefinition;
  } | null>(null);

  const defaultSnippets: Record<string, string> = {
    python: `# The 'data' DataFrame is pre-loaded and ready.\ndata = data[data['${dataset.columns[0]?.name}'] > 0]\ndata['new_metric'] = data.mean()`,
    sql: `-- The table 'active_dataset' is pre-bound.\nSELECT * FROM active_dataset\nWHERE health_score > 90\nORDER BY timestamp DESC`,
    js: `// The 'data' object is injected automatically.\nconst result = data.filter(row => row.status === 'active');\nreturn result.map(r => ({...r, synced: true}));`
  };

  // 1. Initial Load from storage or defaults
  useEffect(() => {
    const draftKey = `vgrid_draft_${dataset.id}_${selectedLang}`;
    const savedDraft = localStorage.getItem(draftKey);
    if (savedDraft) {
      setCode(savedDraft);
      setConsoleLogs(prev => [...prev, { type: 'info', msg: `Restored draft from local storage.`, time: new Date().toLocaleTimeString() }]);
    } else {
      setCode(defaultSnippets[selectedLang]);
    }
  }, [selectedLang, dataset.id]);

  // 2. Auto-save effect
  useEffect(() => {
    if (!code) return;
    
    const handler = setTimeout(() => {
      const draftKey = `vgrid_draft_${dataset.id}_${selectedLang}`;
      localStorage.setItem(draftKey, code);
      setLastSaved(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 1000); // 1s debounce

    return () => clearTimeout(handler);
  }, [code, selectedLang, dataset.id]);

  useEffect(() => {
    const timer = setTimeout(() => setIsInitializing(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Handle lazy loading trigger for preview tab
  useEffect(() => {
    if (activeTab === 'preview') {
      setIsPreviewLoading(true);
      const timer = setTimeout(() => setIsPreviewLoading(false), 600);
      return () => clearTimeout(timer);
    }
  }, [activeTab]);

  const handleRun = async () => {
    const logTime = new Date().toLocaleTimeString();
    setConsoleLogs(prev => [...prev, { type: 'info', msg: `Initializing atomic transaction for v${dataset.version}...`, time: logTime }]);
    
    setIsInterpreting(true);
    try {
      const result = await interpretIDECall(dataset, code, selectedLang);
      setExecutionResult({
        rows: result.rows,
        summary: result.summary,
        inferredChart: { config: result.inferredChart, data: result.rows }
      });
      setConsoleLogs(prev => [...prev, { type: 'success', msg: `Sync Complete: ${result.summary}`, time: new Date().toLocaleTimeString() }]);
      
      // Auto-switch to preview to show the impact
      setActiveTab('preview');
    } catch (err) {
      setConsoleLogs(prev => [...prev, { type: 'error', msg: `Interpreter Error: Connection failed.`, time: new Date().toLocaleTimeString() }]);
    } finally {
      setIsInterpreting(false);
    }
  };

  const handleReset = () => {
    if (window.confirm("Discard draft and reset to default snippet?")) {
      const draftKey = `vgrid_draft_${dataset.id}_${selectedLang}`;
      localStorage.removeItem(draftKey);
      setCode(defaultSnippets[selectedLang]);
      setLastSaved(null);
      setConsoleLogs(prev => [...prev, { type: 'info', msg: `Draft cleared. Reset to factory boilerplate.`, time: new Date().toLocaleTimeString() }]);
    }
  };

  const loadTemplate = (template: AnalysisTemplate) => {
    const snippet = template.snippets[selectedLang] || `# No snippet for ${selectedLang}`;
    setCode(snippet);
    setConsoleLogs(prev => [...prev, {
      type: 'success',
      msg: `Template "${template.title}" loaded successfully.`,
      time: new Date().toLocaleTimeString()
    }]);
  };

  const filteredTemplates = TEMPLATE_LIBRARY.filter(t => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Advanced Sorting and Filtering for the 50-row depth Buffer Explorer
  const processedPreviewRows = useMemo(() => {
    let rows = [...dataset.rows];

    // 1. Filter
    Object.entries(previewFilters).forEach(([col, val]) => {
      // Fix: cast val to string to resolve 'unknown' type inference issue
      const filterValue = val as string;
      if (!filterValue) return;
      rows = rows.filter(row => {
        const cellValue = row[col];
        if (cellValue === null || cellValue === undefined) return false;
        
        const strVal = String(cellValue).toLowerCase();
        const filterVal = filterValue.trim().toLowerCase();

        // Support numeric operators
        if (filterVal.startsWith('>')) {
          const num = parseFloat(filterVal.substring(1));
          return !isNaN(num) && Number(cellValue) > num;
        }
        if (filterVal.startsWith('<')) {
          const num = parseFloat(filterVal.substring(1));
          return !isNaN(num) && Number(cellValue) < num;
        }
        if (filterVal.startsWith('=')) {
          const num = parseFloat(filterVal.substring(1));
          return !isNaN(num) && Number(cellValue) === num;
        }
        
        return strVal.includes(filterVal);
      });
    });

    // 2. Sort
    if (previewSort.key) {
      const colSchema = dataset.columns.find(c => c.name === previewSort.key);
      const isNumeric = colSchema?.type === 'number';

      rows.sort((a, b) => {
        let valA = a[previewSort.key!];
        let valB = b[previewSort.key!];
        
        if (valA === valB) return 0;
        if (valA === null || valA === undefined) return 1;
        if (valB === null || valB === undefined) return -1;

        let comparison = 0;
        if (isNumeric) {
          comparison = Number(valA) - Number(valB);
        } else {
          comparison = String(valA).localeCompare(String(valB));
        }

        return previewSort.dir === 'asc' ? comparison : -comparison;
      });
    }

    // Limit to first 50 as it's an ephemeral preview buffer
    return rows.slice(0, 50);
  }, [dataset.rows, dataset.columns, previewFilters, previewSort]);

  const handleHeaderClick = (key: string) => {
    setPreviewSort(prev => ({
      key,
      dir: prev.key === key && prev.dir === 'asc' ? 'desc' : 'asc'
    }));
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col h-[800px] relative">
      <div className="p-6 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
         <div className="flex items-center gap-4">
            <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
               <Terminal className="w-5 h-5" />
            </div>
            <div>
               <h3 className="text-lg font-display font-bold text-white leading-tight">Manual Data Analysis IDE</h3>
               <div className="flex items-center gap-3 mt-1">
                  <span className="text-[9px] font-black uppercase text-slate-500 tracking-widest flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-500" /> BIND_TARGET: v{dataset.version}
                  </span>
               </div>
            </div>
         </div>
         <div className="flex items-center gap-4">
            <div className="flex bg-slate-900 border border-slate-800 rounded-xl p-1">
               {LANGUAGES.map(lang => (
                  <button 
                    key={lang.id}
                    onClick={() => setSelectedLang(lang.id)}
                    className={`px-4 py-2 rounded-lg text-[10px] font-bold transition-all flex items-center gap-2 ${selectedLang === lang.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
                  >
                     <lang.icon className="w-3 h-3" /> {lang.label}
                  </button>
               ))}
            </div>
            <button 
              onClick={handleRun}
              disabled={isInterpreting || isInitializing}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all shadow-lg disabled:opacity-50"
            >
               {isInterpreting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
               Run Atomic Sync
            </button>
         </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
         <aside className="w-80 border-r border-slate-800 bg-slate-950/40 flex flex-col">
            <div className="flex border-b border-slate-800">
               <button onClick={() => setActiveTab('templates')} className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest transition-colors ${activeTab === 'templates' ? 'bg-indigo-500/10 text-indigo-400 border-b-2 border-indigo-500' : 'text-slate-500'}`}>Templates</button>
               <button onClick={() => setActiveTab('schema')} className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest transition-colors ${activeTab === 'schema' ? 'bg-indigo-500/10 text-indigo-400 border-b-2 border-indigo-500' : 'text-slate-500'}`}>Schema</button>
               <button onClick={() => setActiveTab('preview')} className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest transition-colors ${activeTab === 'preview' ? 'bg-indigo-500/10 text-indigo-400 border-b-2 border-indigo-500' : 'text-slate-500'}`}>Preview</button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
               {activeTab === 'schema' ? (
                 <div className="space-y-2">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4">Indexed Schema</h4>
                    {dataset.columns.map(col => (
                       <div key={col.name} className="p-3 bg-slate-900/50 border border-slate-800 rounded-xl flex items-center justify-between group hover:border-indigo-500/30 transition-all">
                          <span className="text-xs font-mono text-slate-300 truncate pr-2">{col.name}</span>
                          <span className="text-[8px] font-black uppercase text-slate-600 group-hover:text-indigo-400">{col.type}</span>
                       </div>
                    ))}
                 </div>
               ) : activeTab === 'preview' ? (
                 <div className="h-full flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                       <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Buffer Explorer (50 Row Cap)</h4>
                       <button 
                        onClick={() => setShowFilters(!showFilters)}
                        className={`p-1.5 rounded-lg border transition-all ${showFilters ? 'bg-cyan-500 border-cyan-400 text-slate-950' : 'bg-slate-900 border-slate-800 text-slate-400'}`}
                       >
                         <FilterIcon className="w-3 h-3" />
                       </button>
                    </div>

                    {isPreviewLoading ? (
                      <div className="flex-1 flex flex-col items-center justify-center gap-3">
                        <Loader className="w-8 h-8 text-cyan-500 animate-spin" />
                        <span className="text-[8px] font-black uppercase tracking-widest text-slate-600">Syncing Preview...</span>
                      </div>
                    ) : (
                      <>
                        <div className="flex-1 overflow-auto border border-slate-800 rounded-xl bg-slate-900/30 custom-scrollbar-mini shadow-inner group/table">
                          <table className="w-full text-[9px] text-left border-collapse min-w-[400px]">
                              <thead className="sticky top-0 bg-slate-950 z-10 shadow-sm">
                                <tr>
                                    {dataset.columns.slice(0, 4).map(c => (
                                      <th 
                                        key={c.name} 
                                        onClick={() => handleHeaderClick(c.name)}
                                        className="p-2 border-b border-slate-800 text-slate-500 uppercase font-black tracking-tighter truncate cursor-pointer hover:text-cyan-400 transition-colors select-none group/th"
                                      >
                                        <div className="flex items-center justify-between">
                                          <span className={previewSort.key === c.name ? 'text-cyan-400' : ''}>{c.name}</span>
                                          <div className="flex flex-col ml-1">
                                            <ArrowUp className={`w-2 h-2 -mb-0.5 ${previewSort.key === c.name && previewSort.dir === 'asc' ? 'text-cyan-500 opacity-100' : 'opacity-20 group-hover/th:opacity-50'}`} />
                                            <ArrowDown className={`w-2 h-2 ${previewSort.key === c.name && previewSort.dir === 'desc' ? 'text-cyan-500 opacity-100' : 'opacity-20 group-hover/th:opacity-50'}`} />
                                          </div>
                                        </div>
                                      </th>
                                    ))}
                                    <th className="p-2 border-b border-slate-800 text-slate-700 w-8">
                                      <MoreHorizontal className="w-3 h-3" />
                                    </th>
                                </tr>
                                {showFilters && (
                                  <tr className="bg-slate-900/50">
                                    {dataset.columns.slice(0, 4).map(c => (
                                      <th key={`filter-${c.name}`} className="p-1 border-b border-slate-800">
                                        <input 
                                          type="text"
                                          placeholder={c.type === 'number' ? 'e.g. >100' : 'Filter...'}
                                          className="w-full bg-slate-950 border border-slate-800 rounded px-1.5 py-0.5 text-[8px] text-cyan-100 placeholder-slate-700 focus:outline-none focus:border-cyan-500"
                                          value={previewFilters[c.name] || ''}
                                          onChange={(e) => setPreviewFilters(prev => ({...prev, [c.name]: e.target.value}))}
                                        />
                                      </th>
                                    ))}
                                    <th className="border-b border-slate-800" />
                                  </tr>
                                )}
                              </thead>
                              <tbody className="divide-y divide-slate-800/50">
                                {processedPreviewRows.slice(0, previewLimit).map((row, idx) => (
                                    <tr key={idx} className="hover:bg-cyan-500/5 transition-colors">
                                      {dataset.columns.slice(0, 4).map(col => (
                                          <td key={col.name} className="p-2 text-slate-400 font-mono truncate max-w-[80px]">{String(row[col.name] ?? '')}</td>
                                      ))}
                                      <td className="p-2 text-slate-800 text-center">•</td>
                                    </tr>
                                ))}
                                {processedPreviewRows.length === 0 && (
                                  <tr>
                                    <td colSpan={5} className="p-8 text-center text-slate-600 italic">No matches found.</td>
                                  </tr>
                                )}
                              </tbody>
                          </table>
                        </div>
                        
                        <div className="mt-4 flex flex-col gap-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[8px] font-mono text-slate-600">Showing {Math.min(previewLimit, processedPreviewRows.length)} of {processedPreviewRows.length} filtered rows</span>
                            {previewLimit < Math.min(50, processedPreviewRows.length) && (
                              <button 
                                onClick={() => setPreviewLimit(prev => Math.min(50, prev + 15))}
                                className="flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-[8px] font-black uppercase text-slate-400 hover:text-white hover:border-indigo-500 transition-all"
                              >
                                <Plus className="w-2.5 h-2.5" /> Load More
                              </button>
                            )}
                          </div>
                          <div className="p-3 bg-slate-950/50 rounded-xl border border-slate-800/50">
                            <p className="text-[8px] text-slate-600 leading-tight">
                              The explorer is locked to a 50-row depth for performance. Full dataset manipulation requires Atomic Sync execution.
                            </p>
                          </div>
                        </div>
                      </>
                    )}
                 </div>
               ) : (
                 <div className="space-y-6">
                    <div className="relative">
                       <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-500" />
                       <input 
                         type="text" placeholder="Search templates..." value={searchQuery}
                         onChange={(e) => setSearchQuery(e.target.value)}
                         className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 pl-9 pr-3 text-[10px] text-white focus:outline-none focus:border-indigo-500"
                       />
                    </div>
                    {filteredTemplates.map(t => (
                      <button key={t.id} onClick={() => loadTemplate(t)} className="w-full p-4 bg-slate-900 border border-slate-800 rounded-2xl text-left hover:border-indigo-500/30 transition-all group">
                         <div className="flex items-center gap-2 mb-1">
                            <span className="text-[8px] font-black uppercase px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400">{t.category}</span>
                            {t.impact === 'MUTATIVE' && <ShieldAlert className="w-2.5 h-2.5 text-rose-500" />}
                         </div>
                         <div className="text-[10px] font-bold text-white mb-1">{t.title}</div>
                         <div className="text-[9px] text-slate-500 leading-tight line-clamp-2">{t.description}</div>
                      </button>
                    ))}
                 </div>
               )}
            </div>
         </aside>

         <main className="flex-1 flex flex-col relative">
            <AnimatePresence>
               {isInitializing && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-20 bg-slate-900/80 backdrop-blur-sm flex flex-col items-center justify-center">
                     <Activity className="w-10 h-10 text-cyan-500 animate-pulse mb-4" />
                     <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Injecting Data Context...</p>
                  </motion.div>
               )}
            </AnimatePresence>

            <div className="flex-1 bg-[#050914] p-8 font-mono text-sm relative overflow-hidden">
               <div className="absolute top-4 right-4 z-10 flex items-center gap-4">
                  {lastSaved && (
                    <motion.div 
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-2 px-3 py-1 bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-lg"
                    >
                      <Save className="w-3 h-3 text-emerald-400" />
                      <span className="text-[9px] font-black uppercase text-slate-500 tracking-widest">Auto-saved {lastSaved}</span>
                    </motion.div>
                  )}
                  <button 
                    onClick={handleReset}
                    className="p-2 bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-lg text-slate-500 hover:text-rose-400 transition-all group"
                    title="Reset to factory boilerplate"
                  >
                    <RotateCcw className="w-4 h-4 group-hover:rotate-[-45deg] transition-transform" />
                  </button>
               </div>
               <textarea 
                  value={code} onChange={(e) => setCode(e.target.value)} spellCheck={false}
                  className="w-full h-full bg-transparent text-cyan-100 outline-none resize-none leading-6 custom-scrollbar"
               />
            </div>

            {/* PIPELINE OUTPUT DRAWER */}
            <AnimatePresence>
              {executionResult && (
                <motion.div 
                  initial={{ height: 0 }} animate={{ height: '350px' }} exit={{ height: 0 }}
                  className="border-t border-indigo-500/30 bg-slate-950/95 backdrop-blur-xl overflow-hidden flex flex-col"
                >
                  <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-indigo-500/5">
                    <div className="flex items-center gap-3">
                       <Sparkles className="w-4 h-4 text-indigo-400" />
                       <span className="text-[10px] font-black uppercase text-white tracking-widest">Analysis Pipeline Output</span>
                    </div>
                    <div className="flex gap-2">
                       <button 
                        onClick={() => onAddToDashboard(executionResult.inferredChart)}
                        className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-[9px] font-black uppercase transition-all"
                       >
                         <LayoutDashboard className="w-3 h-3" /> Add to Dashboard
                       </button>
                       <button 
                        onClick={() => onGenerateReport(executionResult.rows, executionResult.summary)}
                        className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-[9px] font-black uppercase transition-all"
                       >
                         <FileText className="w-3 h-3" /> Generate Report
                       </button>
                       <button onClick={() => setExecutionResult(null)} className="text-slate-500 hover:text-white px-2">
                          <Eraser className="w-4 h-4" />
                       </button>
                    </div>
                  </div>
                  <div className="flex-1 overflow-hidden grid grid-cols-2">
                     <div className="p-6 border-r border-slate-800 overflow-y-auto custom-scrollbar">
                        <div className="text-[9px] font-black uppercase text-slate-500 mb-4 tracking-widest">Inferred Visualization</div>
                        <div className="h-48">
                           <ChartWidget config={executionResult.inferredChart.config} data={executionResult.inferredChart.data} mode="expert" datasetName={dataset.name} />
                        </div>
                     </div>
                     <div className="p-6 overflow-y-auto custom-scrollbar">
                        <div className="text-[9px] font-black uppercase text-slate-500 mb-4 tracking-widest">Data Preview & Summary</div>
                        <p className="text-xs text-slate-300 leading-relaxed mb-6 italic">"{executionResult.summary}"</p>
                        <div className="border border-slate-800 rounded-xl overflow-hidden">
                           <table className="w-full text-[10px] text-left text-slate-400">
                              <thead className="bg-slate-900">
                                 <tr>{Object.keys(executionResult.rows[0] || {}).map(k => <th key={k} className="p-2 border-r border-slate-800 last:border-0">{k}</th>)}</tr>
                              </thead>
                              <tbody>
                                 {executionResult.rows.map((r, i) => (
                                    <tr key={i} className="border-t border-slate-800">
                                       {Object.values(r).map((v, j) => <td key={j} className="p-2 border-r border-slate-800 last:border-0">{String(v)}</td>)}
                                    </tr>
                                 ))}
                              </tbody>
                           </table>
                        </div>
                     </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="h-40 border-t border-slate-800 bg-slate-950/80 p-6 overflow-y-auto custom-scrollbar">
               <div className="flex items-center justify-between mb-4">
                  <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500">Execution Console</h4>
                  <button onClick={() => setConsoleLogs([])} className="text-[8px] font-bold text-slate-600 hover:text-white uppercase tracking-widest">Clear logs</button>
               </div>
               <div className="space-y-2">
                  {consoleLogs.map((log, i) => (
                     <div key={i} className="flex items-start gap-3 font-mono text-[10px]">
                        <span className="text-slate-700 shrink-0">[{log.time}]</span>
                        <span className={`${log.type === 'error' ? 'text-rose-400' : log.type === 'success' ? 'text-emerald-400' : 'text-slate-400'}`}>
                           {log.type === 'info' ? '➜ ' : log.type === 'success' ? '✓ ' : '✗ '} {log.msg}
                        </span>
                     </div>
                  ))}
               </div>
            </div>
         </main>
      </div>

      <div className="p-3 bg-slate-950 border-t border-slate-800 flex justify-between items-center px-8">
         <div className="flex items-center gap-6">
            <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /><span className="text-[9px] font-mono text-slate-600 uppercase">Sync Stable</span></div>
            <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-cyan-500" /><span className="text-[9px] font-mono text-slate-600 uppercase">Latency: 22ms</span></div>
         </div>
         <div className="text-[8px] font-mono text-slate-700 uppercase">AUTHORITATIVE_PIPELINE_V3.0_DASHBOARD_SYNC_READY</div>
      </div>
    </div>
  );
};

export default ManualIDE;
