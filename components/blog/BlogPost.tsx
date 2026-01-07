import React, { useEffect, useState } from 'react';
// Fix: Casting motion to any to resolve property existence errors on motion components (initial, animate, exit, etc.).
import { motion as m, useScroll, useSpring } from 'framer-motion';
const motion = m as any;
import { ArrowLeft, Clock, Share2, Twitter, Linkedin, Copy, Check, ChevronRight } from 'lucide-react';
import { BLOG_POSTS } from '../../data/blogData';

interface BlogPostProps {
  slug: string;
  onNavigateBack: () => void;
  onNavigatePost: (slug: string) => void;
}

const BlogPost: React.FC<BlogPostProps> = ({ slug, onNavigateBack, onNavigatePost }) => {
  const post = BLOG_POSTS.find(p => p.slug === slug);
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  if (!post) return <div className="pt-32 text-center text-white">Post not found.</div>;

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const relatedPosts = BLOG_POSTS.filter(p => p.slug !== slug).slice(0, 2);

  // Extract headings for TOC (mock for demo, would normally parse content)
  const toc = [
    { id: 'intro', label: 'Introduction' },
    { id: 'core', label: 'Core Methodology' },
    { id: 'impact', label: 'Impact Analysis' },
    { id: 'conclusion', label: 'Conclusion' }
  ];

  return (
    <div className="bg-[#0f172a] min-h-screen text-white pb-32">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-cyan-500 z-[70] origin-left" 
        style={{ scaleX: scaleX as any }}
      />

      {/* Hero Header */}
      <section className="relative h-[60vh] overflow-hidden">
        <img src={post.coverImage} className="absolute inset-0 w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/20 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
             <button 
                onClick={onNavigateBack}
                className="flex items-center gap-2 text-cyan-400 font-bold text-sm mb-8 hover:translate-x-[-5px] transition-transform"
             >
                <ArrowLeft className="w-4 h-4" /> Back to Narratives
             </button>
             <div className="flex items-center gap-4 mb-6">
                <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-[10px] font-bold uppercase tracking-widest rounded-lg border border-cyan-500/30">
                  {post.category}
                </span>
                <span className="text-slate-400 text-sm flex items-center gap-2 font-medium"><Clock className="w-4 h-4" /> {post.readingTime}</span>
             </div>
             <h1 className="text-4xl md:text-7xl font-display font-bold text-white mb-8 leading-tight tracking-tight max-w-5xl">
               {post.title}
             </h1>
             <div className="flex items-center gap-4">
                <img src={post.author.avatar} className="w-14 h-14 rounded-full border-2 border-slate-800" />
                <div>
                   <div className="text-white font-bold text-lg">{post.author.name}</div>
                   <div className="text-slate-500 text-sm">{post.author.role} • {post.publishedAt}</div>
                </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-6 mt-20 grid lg:grid-cols-[1fr_280px] gap-20">
        
        {/* Article Body */}
        <article className="prose prose-invert prose-cyan max-w-none prose-headings:font-display prose-headings:font-bold prose-p:text-slate-300 prose-p:text-lg prose-p:leading-relaxed prose-blockquote:border-cyan-500 prose-blockquote:bg-slate-900/50 prose-blockquote:p-8 prose-blockquote:rounded-2xl">
           <div dangerouslySetInnerHTML={{ __html: post.content }} />
           
           {/* Sharing Footer */}
           <div className="mt-20 pt-12 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex flex-wrap gap-2">
                 {post.tags.map(tag => (
                   <span key={tag} className="px-3 py-1 bg-slate-800 text-slate-400 text-xs font-bold rounded-lg border border-slate-700">#{tag}</span>
                 ))}
              </div>
              <div className="flex items-center gap-4">
                 <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Share Story</span>
                 <div className="flex gap-2">
                    <button className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl hover:text-cyan-400 transition-all"><Twitter className="w-5 h-5" /></button>
                    <button className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl hover:text-cyan-400 transition-all"><Linkedin className="w-5 h-5" /></button>
                    <button 
                      onClick={handleCopy}
                      className={`p-2.5 bg-slate-900 border border-slate-800 rounded-xl hover:text-cyan-400 transition-all ${copied ? 'text-emerald-400' : ''}`}
                    >
                      {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                    </button>
                 </div>
              </div>
           </div>
        </article>

        {/* Sidebar / TOC */}
        <aside className="hidden lg:block">
           <div className="sticky top-32 space-y-12">
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                 <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Table of Contents</h4>
                 <ul className="space-y-4">
                    {toc.map(item => (
                       <li key={item.id}>
                          <a href={`#${item.id}`} className="text-sm text-slate-400 hover:text-cyan-400 transition-all flex items-center gap-2 group">
                             <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" /> {item.label}
                          </a>
                       </li>
                    ))}
                 </ul>
              </div>

              <div className="bg-gradient-to-tr from-cyan-600 to-blue-700 rounded-2xl p-6 text-white shadow-xl">
                 <h4 className="font-bold text-lg mb-4">Start your own analysis</h4>
                 <p className="text-sm text-cyan-50/80 mb-6">Turn your data into narratives in minutes with VisionGrid AI.</p>
                 <button className="w-full py-3 bg-white text-blue-700 font-bold rounded-xl text-sm hover:bg-cyan-50 transition-colors">Launch App</button>
              </div>
           </div>
        </aside>
      </section>

      {/* Related Posts */}
      <section className="max-w-7xl mx-auto px-6 mt-32 border-t border-slate-800 pt-20">
         <h2 className="text-3xl font-display font-bold mb-12">Continue reading...</h2>
         <div className="grid md:grid-cols-2 gap-8">
            {relatedPosts.map(p => (
              <div 
                key={p.id}
                onClick={() => onNavigatePost(p.slug)}
                className="group cursor-pointer bg-slate-900/30 border border-slate-800 p-8 rounded-3xl hover:border-cyan-500/30 transition-all flex items-center gap-8"
              >
                 <img src={p.coverImage} className="w-32 h-32 object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-500" />
                 <div>
                    <span className="text-[10px] font-bold text-cyan-500 uppercase tracking-widest mb-2 block">{p.category}</span>
                    <h4 className="text-xl font-bold group-hover:text-cyan-400 transition-colors">{p.title}</h4>
                 </div>
              </div>
            ))}
         </div>
      </section>
    </div>
  );
};

export default BlogPost;