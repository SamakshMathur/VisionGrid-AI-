
import React, { useState } from 'react';
// Fix: Casting motion to any to resolve property existence errors on motion components (initial, animate, exit, etc.).
import { motion as m } from 'framer-motion';
const motion = m as any;
import { Search, Tag, Clock, ArrowRight, TrendingUp } from 'lucide-react';
import { BLOG_POSTS } from '../../data/blogData';
import NewsCard from '../NewsCard';

interface BlogLandingProps {
  onNavigatePost: (slug: string) => void;
}

const CATEGORIES = ['All', 'Engineering', 'Retail', 'Finance', 'Design', 'Strategy'];

const BlogLanding: React.FC<BlogLandingProps> = ({ onNavigatePost }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredPost = BLOG_POSTS.find(post => post.featured) || BLOG_POSTS[0];
  const otherPosts = BLOG_POSTS.filter(post => 
    (activeCategory === 'All' || post.category === activeCategory) &&
    (post.title.toLowerCase().includes(searchQuery.toLowerCase()) || post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="pt-24 pb-32 bg-[#0f172a] min-h-screen md:pt-32">
      {/* Hero Header */}
      <section className="px-6 py-20 text-center max-w-5xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-display font-bold text-white mb-6"
        >
          Data <span className="text-cyan-400">Narratives.</span>
        </motion.h1>
        <p className="text-xl text-slate-400 mb-12">Insights, research, and stories from the frontier of automated data intelligence.</p>
        
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
          <input 
            type="text"
            placeholder="Search articles, tags, or topics..."
            className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-4 pl-12 pr-6 text-white focus:outline-none focus:border-cyan-500/50 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </section>

      {/* Featured Post */}
      {!searchQuery && activeCategory === 'All' && (
        <section className="max-w-7xl mx-auto px-6 mb-24">
          <motion.div 
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative h-[500px] rounded-3xl overflow-hidden group cursor-pointer border border-slate-800 shadow-2xl hover:shadow-cyan-500/10"
            onClick={() => onNavigatePost(featuredPost.slug)}
          >
            <img src={featuredPost.coverImage} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60" alt={featuredPost.title} />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
            
            <div className="absolute bottom-0 left-0 p-8 md:p-16 max-w-3xl">
              <div className="flex items-center gap-4 mb-6">
                <span className="px-4 py-1.5 bg-cyan-500 text-slate-950 font-bold text-xs rounded-full uppercase tracking-widest">Featured Story</span>
                <span className="text-slate-400 text-sm font-medium flex items-center gap-2"><Clock className="w-4 h-4" /> {featuredPost.readingTime}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">{featuredPost.title}</h2>
              <p className="text-lg text-slate-300 mb-8 line-clamp-2">{featuredPost.excerpt}</p>
              <div className="flex items-center gap-4">
                <img src={featuredPost.author.avatar} className="w-10 h-10 rounded-full border border-slate-700" alt={featuredPost.author.name} />
                <div className="text-sm">
                  <div className="text-white font-bold">{featuredPost.author.name}</div>
                  <div className="text-slate-500">{featuredPost.author.role}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* Categories Bar */}
      <section className="max-w-7xl mx-auto px-6 mb-12 overflow-x-auto">
        <div className="flex items-center gap-3">
          {CATEGORIES.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                activeCategory === cat 
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20' 
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Posts Grid */}
      <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {otherPosts.map((post, i) => (
          <NewsCard 
            key={post.id} 
            post={post} 
            index={i} 
            onClick={onNavigatePost} 
          />
        ))}
      </section>
    </div>
  );
};

export default BlogLanding;
