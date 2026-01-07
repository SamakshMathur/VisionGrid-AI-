
import React from 'react';
import { DocPage } from '../../data/docsData';
import { LayoutGrid, ChevronRight, Book, Code, Shield, Activity, Terminal } from 'lucide-react';

interface DocsSidebarProps {
  pages: DocPage[];
  activePageId: string;
  onSelectPage: (id: string) => void;
}

const DocsSidebar: React.FC<DocsSidebarProps> = ({ pages, activePageId, onSelectPage }) => {
  // Fix: Explicitly casting the result of Array.from to string[] to ensure 'cat' is correctly typed in the map function
  const categories = Array.from(new Set(pages.map(p => p.category))) as string[];

  const getIcon = (category: string) => {
    switch (category) {
      case 'Introduction': return <Book className="w-4 h-4" />;
      case 'Core Features': return <LayoutGrid className="w-4 h-4" />;
      case 'Technical': return <Code className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  return (
    <aside className="w-64 border-r border-slate-800 h-full overflow-y-auto custom-scrollbar bg-slate-900/30 backdrop-blur-sm hidden lg:block">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-10 opacity-60">
           <Terminal className="w-4 h-4 text-cyan-400" />
           <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Documentation</span>
        </div>

        <nav className="space-y-8">
          {categories.map(cat => (
            <div key={cat} className="space-y-3">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                {getIcon(cat)} {cat}
              </h4>
              <ul className="space-y-1 ml-1 border-l border-slate-800">
                {pages.filter(p => p.category === cat).map(page => (
                  <li key={page.id}>
                    <button
                      onClick={() => onSelectPage(page.id)}
                      className={`w-full text-left px-4 py-2 text-sm transition-all flex items-center justify-between group ${
                        activePageId === page.id 
                          ? 'text-cyan-400 font-bold border-l-2 border-cyan-500 -ml-[1px] bg-cyan-500/5' 
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border-l border-transparent'
                      }`}
                    >
                      {page.title}
                      <ChevronRight className={`w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity ${activePageId === page.id ? 'opacity-100' : ''}`} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="mt-20 p-6 border-t border-slate-800/50">
        <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/50">
           <p className="text-[10px] text-slate-500 font-bold uppercase mb-2">Need Support?</p>
           <button className="text-xs text-white font-bold hover:text-cyan-400 transition-colors">Contact Engineer →</button>
        </div>
      </div>
    </aside>
  );
};

export default DocsSidebar;
