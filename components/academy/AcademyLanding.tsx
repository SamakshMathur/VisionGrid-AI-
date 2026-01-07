
import React, { useState } from 'react';
// Fix: Casting motion to any to resolve property existence errors on motion components (initial, animate, exit, etc.).
import { motion as m } from 'framer-motion';
const motion = m as any;
import { Search, GraduationCap, Clock, BarChart, ChevronRight, Play } from 'lucide-react';
import { ACADEMY_COURSES } from '../../data/academyData';

interface AcademyLandingProps {
  onSelectCourse: (slug: string) => void;
}

const CATEGORIES = ['All', 'Fundamentals', 'Data Science', 'Strategy', 'Engineering'];

const AcademyLanding: React.FC<AcademyLandingProps> = ({ onSelectCourse }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = ACADEMY_COURSES.filter(course => 
    (activeCategory === 'All' || course.category === activeCategory) &&
    (course.title.toLowerCase().includes(searchQuery.toLowerCase()) || course.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="pt-24 pb-32 bg-[#0f172a] min-h-screen md:pt-32">
      <section className="px-6 py-20 text-center max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-full text-xs font-bold uppercase tracking-widest mb-8"
        >
          <GraduationCap className="w-4 h-4" /> VisionGrid Academy
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-display font-bold text-white mb-6"
        >
          Master the <span className="text-cyan-400">Science</span> of Data.
        </motion.h1>
        <p className="text-xl text-slate-400 mb-12">Learn to build, analyze, and narrate data stories like a world-class professional.</p>
        
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
          <input 
            type="text"
            placeholder="Search courses, levels, or skills..."
            className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-4 pl-12 pr-6 text-white focus:outline-none focus:border-cyan-500/50 transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </section>

      {/* Stats Bar */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           {[
             { label: 'Active Students', val: '12.4k+' },
             { label: 'Courses', val: '24' },
             { label: 'Certifications', val: '8.2k' },
             { label: 'Avg Rating', val: '4.9/5' },
           ].map((stat, i) => (
             <div key={i} className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl text-center">
                <div className="text-2xl font-display font-bold text-white mb-1">{stat.val}</div>
                <div className="text-xs text-slate-500 uppercase font-bold tracking-widest">{stat.label}</div>
             </div>
           ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 mb-12">
        <div className="flex items-center gap-3 overflow-x-auto pb-4 custom-scrollbar-hide">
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

      <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCourses.map((course, i) => (
          <motion.div 
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ 
              scale: 1.03,
              y: -8,
              transition: { type: "spring", stiffness: 400, damping: 20 }
            }}
            transition={{ delay: i * 0.1 }}
            className="bg-slate-900/50 border border-slate-800 rounded-3xl overflow-hidden group cursor-pointer hover:border-cyan-500/30 transition-all flex flex-col relative z-0 hover:z-10 shadow-lg hover:shadow-cyan-500/10"
            onClick={() => onSelectCourse(course.slug)}
          >
            <div className="h-48 overflow-hidden relative">
              <img src={course.thumbnail} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/0 transition-colors" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-slate-950/80 backdrop-blur-md text-cyan-400 text-[10px] font-bold uppercase tracking-widest rounded-lg border border-slate-800">
                  {course.level}
                </span>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-950 shadow-2xl">
                    <Play className="w-5 h-5 fill-current" />
                 </div>
              </div>
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <div className="flex items-center gap-4 text-xs text-slate-500 mb-4 uppercase font-bold tracking-widest">
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
                <span className="flex items-center gap-1.5"><BarChart className="w-3.5 h-3.5" /> {course.lessonsCount} Lessons</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors leading-tight">{course.title}</h3>
              <p className="text-slate-400 text-sm line-clamp-2 mb-8 flex-1">{course.description}</p>
              <div className="flex items-center justify-between pt-6 border-t border-slate-800">
                <span className="text-xs text-cyan-500 font-bold uppercase tracking-widest">Start Learning</span>
                <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 transition-colors" />
              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
};

export default AcademyLanding;
