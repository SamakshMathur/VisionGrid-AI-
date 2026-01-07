import React, { useState, useMemo } from 'react';
// Fix: Casting motion to any to resolve property existence errors on motion components (initial, animate, exit, etc.).
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { Search, ChevronRight, ArrowLeft, ArrowRight, Share2, Copy, Check, MessageCircle } from 'lucide-react';
import DocsSidebar from './DocsSidebar';
import { DOCS_DATA, DocPage } from '../../data/docsData';

interface DocsLayoutProps {
  onNavigateHome: () => void;
}

const DocsLayout: React.FC<DocsLayoutProps> = ({ onNavigateHome }) => {
  const [activePageId, setActivePageId] = useState(DOCS_DATA[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const activePage = DOCS_DATA.find(p => p.id === activePageId) || DOCS_DATA[0];
  
  const currentIndex = DOCS_DATA.findIndex(p => p.id === activePageId);
  const prevPage = currentIndex > 0 ? DOCS_DATA[currentIndex - 1] : null;
  const nextPage = currentIndex < DOCS_DATA.length - 1 ? DOCS_DATA[currentIndex + 1] : null;

  const filteredResults = useMemo(() => {
    if (!searchQuery) return [];
    return DOCS_DATA.filter(p => 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="pt-20 min-h-screen bg-[#0b1120] flex md:pt-20">
      {/* Search Overlay */}
      <AnimatePresence>
        {searchQuery && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-md pt-32 px-6"
          >
            <div className="max-w-2xl mx-auto">
               <div className="relative mb-8">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
                  <input 
                    autoFocus
                    type="text"
                    className="w-full bg-slate-900 border border-slate-700 rounded-2xl py-4 pl-12 pr-12 text-white focus:outline-none focus:border-cyan-500 transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search documentation..."
                  />
                  <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white">Esc</button>
               </div>
               
               <div className="space-y-4">
                  {filteredResults.map(res => (
                    <button 
                      key={res.id}
                      onClick={() => { setActivePageId(res.id); setSearchQuery(''); }}
                      className="w-full text-left p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-cyan-500 transition-all group"
                    >
                       <div className="text-[10px] font-bold text-cyan-500 uppercase mb-1">{res.category}</div>
                       <h4 className="text-white font-bold mb-1 group-hover:text-cyan-400">{res.title}</h4>
                       <p className="text-xs text-slate-500 line-clamp-1">{res.description}</p>
                    </button>
                  ))}
                  {filteredResults.length === 0 && <p className="text-center text-slate-500 py-10">No results found for "{searchQuery}"</p>}
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <DocsSidebar pages={DOCS_DATA} activePageId={activePageId} onSelectPage={setActivePageId} />

      <main className="flex-1 overflow-y-auto h-[calc(100vh-80px)] custom-scrollbar">
        {/* Docs Header */}
        <div className="sticky top-0 z-40 bg-[#0b1120]/80 backdrop-blur-md border-b border-slate-800 px-8 py-4 flex items-center justify-between">
           <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <button onClick={onNavigateHome} className="hover:text-white transition-colors">VisionGrid AI</button>
              <ChevronRight className="w-3 h-3" />
              <span className="text-slate-300">{activePage.category}</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-cyan-400 font-bold">{activePage.title}</span>
           </div>

           <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-3.5 h-3.5" />
                 <input 
                    type="text"
                    readOnly
                    onClick={() => setSearchQuery(' ')}
                    className="bg-slate-900 border border-slate-800 rounded-lg py-1.5 pl-9 pr-4 text-xs text-slate-400 w-48 cursor-pointer hover:border-slate-700 transition-all"
                    placeholder="Search docs... (Ctrl+K)"
                 />
              </div>
              <div className="h-4 w-px bg-slate-800 hidden md:block" />
              <select className="bg-transparent text-xs font-bold text-slate-500 outline-none hover:text-white cursor-pointer">
                 <option>v2.4.0 (Latest)</option>
                 <option>v2.3.1</option>
                 <option>v1.9.0</option>
              </select>
           </div>
        </div>

        {/* Content Area */}
        <div className="max-w-4xl mx-auto px-8 py-16">
          <motion.div
            key={activePage.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
               <div>
                  <div className="inline-block px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold uppercase tracking-widest mb-4">
                    {activePage.category}
                  </div>
                  <h1 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">{activePage.title}</h1>
               </div>
               <div className="flex items-center gap-2">
                  <button 
                    onClick={handleCopyLink}
                    className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white hover:border-slate-700 transition-all"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-white text-slate-950 rounded-lg text-xs font-bold hover:bg-cyan-50 transition-colors">
                     Edit Page
                  </button>
               </div>
            </div>

            <article className="prose prose-invert prose-cyan max-w-none 
              prose-headings:font-display prose-headings:font-bold 
              prose-p:text-slate-400 prose-p:text-lg prose-p:leading-relaxed 
              prose-li:text-slate-400
              prose-pre:bg-slate-950 prose-pre:border prose-pre:border-slate-800 prose-pre:p-6
            ">
               <div dangerouslySetInnerHTML={{ __html: activePage.content }} />
            </article>

            {/* Pagination Buttons */}
            <div className="mt-20 pt-12 border-t border-slate-800 grid grid-cols-2 gap-8">
               {prevPage ? (
                 <button 
                   onClick={() => setActivePageId(prevPage.id)}
                   className="text-left group"
                 >
                    <div className="text-[10px] font-bold text-slate-500 uppercase mb-2">Previous</div>
                    <div className="flex items-center gap-3 text-white font-bold group-hover:text-cyan-400 transition-colors">
                       <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                       {prevPage.title}
                    </div>
                 </button>
               ) : <div />}

               {nextPage ? (
                 <button 
                   onClick={() => setActivePageId(nextPage.id)}
                   className="text-right group"
                 >
                    <div className="text-[10px] font-bold text-slate-500 uppercase mb-2">Next</div>
                    <div className="flex items-center justify-end gap-3 text-white font-bold group-hover:text-cyan-400 transition-colors">
                       {nextPage.title}
                       <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                 </button>
               ) : <div />}
            </div>

            {/* Feedback & Newsletter */}
            <div className="mt-32 p-10 bg-slate-900/50 border border-slate-800 rounded-3xl text-center">
               <MessageCircle className="w-10 h-10 text-cyan-500 mx-auto mb-6" />
               <h3 className="text-xl font-bold text-white mb-2">Was this page helpful?</h3>
               <div className="flex justify-center gap-3 mt-6">
                  <button className="px-6 py-2 bg-slate-800 border border-slate-700 rounded-full text-sm font-medium hover:bg-slate-700 transition-all">Yes</button>
                  <button className="px-6 py-2 bg-slate-800 border border-slate-700 rounded-full text-sm font-medium hover:bg-slate-700 transition-all">No</button>
               </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default DocsLayout;