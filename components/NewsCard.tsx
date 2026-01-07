
import React from 'react';
import { motion as m } from 'framer-motion';
const motion = m as any;
import { ArrowRight, Clock } from 'lucide-react';
import { BlogPost } from '../types';

interface NewsCardProps {
  post: BlogPost;
  onClick: (slug: string) => void;
  index: number;
}

const NewsCard: React.FC<NewsCardProps> = ({ post, onClick, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        scale: 1.03,
        y: -8,
        transition: { type: "spring", stiffness: 400, damping: 20 }
      }}
      className="bg-slate-900/50 border border-slate-800 rounded-3xl overflow-hidden group cursor-pointer hover:border-cyan-500/40 transition-colors flex flex-col shadow-lg hover:shadow-cyan-500/20 h-full relative z-0 hover:z-10"
      onClick={() => onClick(post.slug)}
    >
      <div className="h-56 overflow-hidden relative">
        <img src={post.coverImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={post.title} />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-slate-950/80 backdrop-blur-md text-cyan-400 text-[10px] font-bold uppercase tracking-widest rounded-lg border border-slate-800">
            {post.category}
          </span>
        </div>
      </div>
      <div className="p-8 flex-1 flex flex-col">
        <div className="flex items-center gap-4 text-xs text-slate-500 mb-4 uppercase font-bold tracking-widest">
          <span>{post.publishedAt}</span>
          <span>•</span>
          <span>{post.readingTime}</span>
        </div>
        <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors leading-tight">{post.title}</h3>
        <p className="text-slate-400 text-sm line-clamp-3 mb-8 flex-1">{post.excerpt}</p>
        <div className="flex items-center justify-between pt-6 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <img src={post.author.avatar} className="w-8 h-8 rounded-full border border-slate-700" alt={post.author.name} />
            <span className="text-xs text-slate-300 font-bold">{post.author.name}</span>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
        </div>
      </div>
    </motion.div>
  );
};

export default NewsCard;
