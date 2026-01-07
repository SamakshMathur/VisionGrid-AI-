import React, { useState } from 'react';
// Fix: Casting motion to any to resolve property existence errors on motion components (initial, animate, exit, etc.).
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { ArrowLeft, CheckCircle, ChevronRight, Play, FileText, HelpCircle, Trophy, BookOpen } from 'lucide-react';
import { Course, Lesson } from '../../types';

interface LessonViewProps {
  course: Course;
  onNavigateBack: () => void;
}

const LessonView: React.FC<LessonViewProps> = ({ course, onNavigateBack }) => {
  const [activeLessonId, setActiveLessonId] = useState(course.lessons[0]?.id || '');
  const [quizOpen, setQuizOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'video' | 'transcript'>('video');
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());

  const activeLesson = course.lessons.find(l => l.id === activeLessonId);
  const progressPercent = Math.round((completedLessons.size / course.lessonsCount) * 100);

  const toggleLessonComplete = (id: string) => {
    setCompletedLessons(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  if (!activeLesson) return <div className="pt-32 text-center text-white">Lesson not found.</div>;

  return (
    <div className="pt-20 min-h-screen bg-[#0b1120] text-white md:pt-20">
      {/* Header / Nav */}
      <div className="bg-slate-900 border-b border-slate-800 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
           <button onClick={onNavigateBack} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-bold">
              <ArrowLeft className="w-4 h-4" /> Back to Courses
           </button>
           <div className="flex items-center gap-6">
              <div className="hidden md:flex flex-col items-end">
                 <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Course Progress: {progressPercent}%</div>
                 <div className="w-48 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPercent}%` }}
                      className="h-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]" 
                    />
                 </div>
              </div>
              {progressPercent === 100 && (
                 <motion.button 
                   initial={{ scale: 0.9, opacity: 0 }}
                   animate={{ scale: 1, opacity: 1 }}
                   className="bg-emerald-500 text-slate-950 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest flex items-center gap-2"
                 >
                    <Trophy className="w-4 h-4" /> Claim Certificate
                 </motion.button>
              )}
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-[1fr_350px] gap-12">
        {/* Main Player Area */}
        <div className="space-y-8">
           <div className="aspect-video bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 relative group">
              <iframe 
                src={activeLesson.videoUrl} 
                className="w-full h-full" 
                allowFullScreen
                title={activeLesson.title}
              />
           </div>

           <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h1 className="text-3xl font-display font-bold text-white mb-2">{activeLesson.title}</h1>
                <p className="text-slate-500 text-sm">Course: {course.title}</p>
              </div>
              <div className="flex gap-2">
                 <button 
                   onClick={() => setActiveTab('video')}
                   className={`p-3 rounded-xl border transition-all ${activeTab === 'video' ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400' : 'bg-slate-900 border-slate-800 text-slate-400'}`}
                 >
                    <Play className="w-5 h-5" />
                 </button>
                 <button 
                   onClick={() => setActiveTab('transcript')}
                   className={`p-3 rounded-xl border transition-all ${activeTab === 'transcript' ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400' : 'bg-slate-900 border-slate-800 text-slate-400'}`}
                 >
                    <FileText className="w-5 h-5" />
                 </button>
                 {activeLesson.quiz && (
                   <button 
                    onClick={() => setQuizOpen(true)}
                    className="p-3 bg-indigo-500/10 border border-indigo-500/50 text-indigo-400 rounded-xl hover:bg-indigo-500 hover:text-white transition-all"
                   >
                      <HelpCircle className="w-5 h-5" />
                   </button>
                 )}
              </div>
           </div>

           <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8">
              {activeTab === 'video' ? (
                 <div className="prose prose-invert prose-cyan max-w-none">
                    <h3>Lesson Description</h3>
                    <p>In this module, we dive deep into the specific techniques required to master {activeLesson.title}. We'll cover practical examples, common pitfalls, and advanced patterns used by the world's leading data teams.</p>
                 </div>
              ) : (
                 <div className="text-slate-400 italic leading-relaxed font-mono text-sm">
                    {activeLesson.transcript}
                 </div>
              )}
           </div>
        </div>

        {/* Sidebar Navigation */}
        <aside className="space-y-6">
           <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
              <div className="p-6 border-b border-slate-800 bg-slate-950 flex items-center gap-3">
                 <BookOpen className="w-5 h-5 text-cyan-400" />
                 <h3 className="font-bold text-white">Course Syllabus</h3>
              </div>
              <div className="p-2 space-y-1">
                 {course.lessons.map((lesson, i) => (
                    <button 
                      key={lesson.id}
                      onClick={() => setActiveLessonId(lesson.id)}
                      className={`w-full text-left p-4 rounded-2xl transition-all flex items-center justify-between group ${
                        activeLessonId === lesson.id 
                          ? 'bg-cyan-500/10 border border-cyan-500/30' 
                          : 'hover:bg-slate-800/50'
                      }`}
                    >
                       <div className="flex items-center gap-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                            completedLessons.has(lesson.id)
                              ? 'bg-emerald-500 text-slate-950'
                              : activeLessonId === lesson.id
                                ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.4)]'
                                : 'bg-slate-800 text-slate-500'
                          }`}>
                             {completedLessons.has(lesson.id) ? <CheckCircle className="w-4 h-4" /> : i + 1}
                          </div>
                          <div>
                             <div className={`text-sm font-bold truncate max-w-[180px] ${activeLessonId === lesson.id ? 'text-white' : 'text-slate-400'}`}>
                                {lesson.title}
                             </div>
                             <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{lesson.duration}</div>
                          </div>
                       </div>
                       <ChevronRight className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${activeLessonId === lesson.id ? 'opacity-100 text-cyan-500' : 'text-slate-600'}`} />
                    </button>
                 ))}
              </div>
              <div className="p-6 border-t border-slate-800 bg-slate-950/50">
                 <button 
                   onClick={() => toggleLessonComplete(activeLessonId)}
                   className={`w-full py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                     completedLessons.has(activeLessonId)
                       ? 'bg-slate-800 text-slate-400 border border-slate-700'
                       : 'bg-cyan-500 text-slate-950 shadow-xl shadow-cyan-500/20'
                   }`}
                 >
                    {completedLessons.has(activeLessonId) ? (
                      <>Completed <CheckCircle className="w-4 h-4" /></>
                    ) : 'Mark as Complete'}
                 </button>
              </div>
           </div>

           <div className="bg-gradient-to-tr from-indigo-600 to-purple-700 rounded-3xl p-6 text-white shadow-xl">
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2"><HelpCircle className="w-5 h-5" /> Need Help?</h4>
              <p className="text-sm text-indigo-100/80 mb-6 leading-relaxed">Join the VisionGrid Slack community to discuss this course with other students and experts.</p>
              <button className="w-full py-3 bg-white text-indigo-700 font-bold rounded-xl text-sm hover:bg-indigo-50 transition-colors">Join Community</button>
           </div>
        </aside>
      </div>

      {/* Quiz Modal */}
      <AnimatePresence>
        {quizOpen && activeLesson.quiz && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <motion.div 
               initial={{ scale: 0.9, y: 20 }}
               animate={{ scale: 1, y: 0 }}
               className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
               <div className="p-10">
                  <div className="flex items-center justify-between mb-8">
                     <h2 className="text-3xl font-display font-bold">Lesson Quiz</h2>
                     <button onClick={() => setQuizOpen(false)} className="text-slate-500 hover:text-white transition-colors uppercase text-[10px] font-bold tracking-widest">Close</button>
                  </div>
                  
                  <div className="space-y-8">
                     {activeLesson.quiz.map((q, i) => (
                        <div key={i} className="space-y-6">
                           <h4 className="text-xl font-bold text-slate-200">{q.question}</h4>
                           <div className="grid gap-3">
                              {q.options.map((opt, optIdx) => (
                                 <button 
                                   key={optIdx}
                                   className="w-full text-left p-6 bg-slate-800 border border-slate-700 rounded-2xl hover:border-cyan-500 transition-all font-medium text-slate-300 hover:text-white"
                                 >
                                    {opt}
                                 </button>
                              ))}
                           </div>
                        </div>
                     ))}
                  </div>

                  <div className="mt-12 flex justify-end">
                     <button 
                       onClick={() => { setQuizOpen(false); toggleLessonComplete(activeLessonId); }}
                       className="px-8 py-4 bg-cyan-500 text-slate-950 font-bold rounded-xl hover:bg-cyan-400 transition-colors"
                     >
                        Submit Quiz
                     </button>
                  </div>
               </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LessonView;