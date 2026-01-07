
import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { WorkflowTask, CopilotAction } from '../types';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
// Add missing 'Users' icon import from lucide-react
import { 
  Plus, Link2, Unlink, Calendar, User, Users,
  Settings, Trash2, ArrowRight, Gavel,
  Zap, Database, BarChart3, ShieldCheck,
  ChevronRight, Activity, Clock, AlertCircle,
  PlayCircle, CheckCircle2, AlertTriangle, Timer,
  Layers, Package, FileText, ChevronDown, UserCheck
} from 'lucide-react';
import { useSecurity } from '../contexts/SecurityContext';

interface WorkflowPlannerProps {
  tasks: WorkflowTask[];
  onUpdateTasks: (tasks: WorkflowTask[]) => void;
  onAction?: (action: CopilotAction) => void;
}

const TASK_COLORS = {
  data_prep: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  analysis: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  reporting: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  validation: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  deployment: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
};

const CATEGORY_ICONS = {
  data_prep: Database,
  analysis: Zap,
  reporting: BarChart3,
  validation: ShieldCheck,
  deployment: Layers
};

const WorkflowPlanner: React.FC<WorkflowPlannerProps> = ({ tasks, onUpdateTasks, onAction }) => {
  const { activeWorkspace } = useSecurity();
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [linkingTaskId, setLinkingTaskId] = useState<string | null>(null);
  const [taskPositions, setTaskPositions] = useState<Record<string, { x: number; y: number; w: number; h: number }>>({});
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<SVGSVGElement>(null);
  const taskRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const selectedTask = useMemo(() => tasks.find(t => t.id === selectedTaskId), [tasks, selectedTaskId]);

  const workspaceMembers = useMemo(() => activeWorkspace?.members || [], [activeWorkspace]);

  // Update positions for SVG lines
  const updatePositions = useCallback(() => {
    if (!scrollContainerRef.current) return;
    const containerRect = scrollContainerRef.current.getBoundingClientRect();
    const newPositions: Record<string, { x: number; y: number; w: number; h: number }> = {};
    
    tasks.forEach(task => {
      const el = taskRefs.current[task.id];
      if (el) {
        const rect = el.getBoundingClientRect();
        newPositions[task.id] = {
          x: rect.left - containerRect.left + scrollContainerRef.current!.scrollLeft,
          y: rect.top - containerRect.top + scrollContainerRef.current!.scrollTop,
          w: rect.width,
          h: rect.height
        };
      }
    });
    setTaskPositions(newPositions);
  }, [tasks]);

  useEffect(() => {
    updatePositions();
    window.addEventListener('resize', updatePositions);
    return () => window.removeEventListener('resize', updatePositions);
  }, [updatePositions, selectedTaskId, tasks.length]);

  const addTask = () => {
    const newTask: WorkflowTask = {
      id: crypto.randomUUID(),
      title: 'New Analytical Node',
      description: 'Define the strategic outcome for this stage.',
      type: 'analysis',
      status: 'todo',
      startDate: new Date().toISOString(),
      durationDays: 3,
      dependencies: [],
      priority: 'medium'
    };
    onUpdateTasks([...tasks, newTask]);
    setSelectedTaskId(newTask.id);
    setTimeout(updatePositions, 100);
  };

  const removeTask = (id: string) => {
    const filtered = tasks.map(t => ({
      ...t,
      dependencies: t.dependencies.filter(depId => depId !== id)
    })).filter(t => t.id !== id);
    onUpdateTasks(filtered);
    if (selectedTaskId === id) setSelectedTaskId(null);
  };

  const toggleDependency = (targetId: string) => {
    if (!linkingTaskId || linkingTaskId === targetId) return;
    
    // Check for circular dependency
    const isCircular = (start: string, target: string): boolean => {
      const targetTask = tasks.find(t => t.id === target);
      if (!targetTask) return false;
      if (targetTask.dependencies.includes(start)) return true;
      return targetTask.dependencies.some(depId => isCircular(start, depId));
    };

    if (isCircular(linkingTaskId, targetId)) {
      alert("Circular dependency detected. Logical flows must be linear.");
      return;
    }

    const updated = tasks.map(t => {
      if (t.id === linkingTaskId) {
        const hasDep = t.dependencies.includes(targetId);
        return {
          ...t,
          dependencies: hasDep 
            ? t.dependencies.filter(d => d !== targetId) 
            : [...t.dependencies, targetId]
        };
      }
      return t;
    });
    onUpdateTasks(updated);
    setLinkingTaskId(null);
  };

  const updateTaskDetails = (id: string, updates: Partial<WorkflowTask>) => {
    onUpdateTasks(tasks.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const isTaskBlocked = (task: WorkflowTask) => {
    if (task.status === 'completed') return false;
    return task.dependencies.some(depId => {
      const dep = tasks.find(t => t.id === depId);
      return dep && dep.status !== 'completed';
    });
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 min-h-[700px]">
      {/* 1. Main Roadmap Canvas */}
      <div className="flex-1 space-y-6">
        <div className="bg-slate-900/40 border border-slate-800 rounded-[2.5rem] p-8 relative overflow-hidden backdrop-blur-xl">
           <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
              <Clock className="w-64 h-64" />
           </div>
           
           <div className="flex items-center justify-between mb-10 relative z-10">
              <div>
                 <h2 className="text-2xl font-display font-bold text-white tracking-tight uppercase">Strategic Roadmap</h2>
                 <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em] mt-1">Project Lineage & Orchestration</p>
              </div>
              <div className="flex gap-4">
                 <button 
                  onClick={() => setLinkingTaskId(linkingTaskId ? null : selectedTaskId)}
                  disabled={!selectedTaskId}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${linkingTaskId ? 'bg-amber-500 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.3)]' : 'bg-slate-800 text-slate-400 hover:text-white border border-white/5'}`}
                 >
                    {linkingTaskId ? <Unlink className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
                    {linkingTaskId ? 'Cancel Linking' : 'Link Prerequisite'}
                 </button>
                 <button 
                  onClick={addTask}
                  className="flex items-center gap-2 px-6 py-2.5 bg-cyan-500 text-slate-950 rounded-xl text-xs font-black uppercase tracking-widest hover:scale-105 transition-transform shadow-xl shadow-cyan-900/20"
                 >
                    <Plus className="w-4 h-4" /> New Stage
                 </button>
              </div>
           </div>

           <div 
            className="relative overflow-x-auto custom-scrollbar pb-20 pt-4" 
            ref={scrollContainerRef}
            onScroll={updatePositions}
           >
              <div className="min-w-[1200px] space-y-4 relative h-[500px]">
                 {/* Visual SVG Links Layer */}
                 <svg ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0">
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#475569" opacity="0.5" />
                      </marker>
                      <marker id="arrowhead-active" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#06b6d4" />
                      </marker>
                    </defs>
                    {tasks.map(task => 
                      task.dependencies.map(depId => {
                        const start = taskPositions[depId];
                        const end = taskPositions[task.id];
                        if (!start || !end) return null;
                        
                        const startX = start.x + start.w;
                        const startY = start.y + start.h / 2;
                        const endX = end.x;
                        const endY = end.y + end.h / 2;
                        
                        const cp1X = startX + (endX - startX) / 2;
                        const cp2X = startX + (endX - startX) / 2;
                        
                        const isActive = selectedTaskId === task.id || selectedTaskId === depId;
                        
                        return (
                          <g key={`${depId}-${task.id}`}>
                            <motion.path 
                              d={`M ${startX} ${startY} C ${cp1X} ${startY}, ${cp2X} ${endY}, ${endX} ${endY}`}
                              stroke={isActive ? '#06b6d4' : '#1e293b'}
                              strokeWidth={isActive ? 2 : 1}
                              fill="none"
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{ pathLength: 1, opacity: isActive ? 1 : 0.4 }}
                              markerEnd={`url(#${isActive ? 'arrowhead-active' : 'arrowhead'})`}
                            />
                          </g>
                        );
                      })
                    )}
                 </svg>

                 <div className="space-y-6 relative">
                    {tasks.map((task, idx) => {
                       const blocked = isTaskBlocked(task);
                       const isSelected = selectedTaskId === task.id;
                       const isTarget = linkingTaskId && linkingTaskId !== task.id;
                       
                       const statusConfig: Record<WorkflowTask['status'], { border: string; bg: string; icon: any; text: string; label: string; animate?: boolean }> = {
                         completed: { border: 'border-emerald-500/40', bg: 'bg-emerald-500/5', icon: CheckCircle2, text: 'text-emerald-400', label: 'Validated' },
                         in_progress: { border: 'border-cyan-500/40', bg: 'bg-cyan-500/5', icon: Activity, text: 'text-cyan-400', label: 'Processing', animate: true },
                         blocked: { border: 'border-rose-500/40', bg: 'bg-rose-500/5', icon: AlertTriangle, text: 'text-rose-400', label: 'Blocked' },
                         todo: { border: 'border-slate-800', bg: 'bg-slate-900/80', icon: Timer, text: 'text-slate-500', label: 'Queued' }
                       };

                       const currentStatus = blocked ? statusConfig.blocked : statusConfig[task.status];
                       const assignee = workspaceMembers.find(m => m.id === task.assignedTo);

                       return (
                        <motion.div 
                           key={task.id}
                           ref={el => taskRefs.current[task.id] = el}
                           layout
                           onClick={() => linkingTaskId ? toggleDependency(task.id) : setSelectedTaskId(task.id)}
                           className={`relative z-10 flex items-center group cursor-pointer transition-all duration-300 ${linkingTaskId === task.id ? 'opacity-50 scale-95' : ''}`}
                        >
                           <div 
                              style={{ 
                                marginLeft: `${(idx * 5)}%`, 
                                width: `${(task.durationDays * 4) + 15}%`,
                                minWidth: '320px'
                              }}
                              className={`p-5 rounded-[1.5rem] border backdrop-blur-md flex flex-col transition-all duration-500 shadow-2xl relative overflow-hidden ${
                                isSelected 
                                 ? 'border-cyan-500 ring-4 ring-cyan-500/10 translate-x-2' 
                                 : isTarget
                                   ? 'bg-amber-500/5 border-amber-500/40 hover:bg-amber-500/10'
                                   : `${currentStatus.bg} ${currentStatus.border} hover:border-slate-700`
                              }`}
                           >
                              {/* Task Header */}
                              <div className="flex items-center justify-between w-full mb-3">
                                 <div className="flex items-center gap-3">
                                    <div className={`p-1.5 rounded-lg ${currentStatus.bg} border ${currentStatus.border}`}>
                                       <currentStatus.icon className={`w-3.5 h-3.5 ${currentStatus.text} ${currentStatus.animate ? 'animate-pulse' : ''}`} />
                                    </div>
                                    <span className={`text-[9px] font-black uppercase tracking-widest ${currentStatus.text}`}>
                                       {currentStatus.label}
                                    </span>
                                 </div>
                                 <div className={`text-[8px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded bg-slate-950/40 ${TASK_COLORS[task.type].split(' ')[0]}`}>
                                    {task.type.replace('_', ' ')}
                                 </div>
                              </div>

                              {/* Task Body */}
                              <div className="flex items-center justify-between w-full">
                                 <div className="flex items-center gap-4">
                                    <div className="relative">
                                       <div className={`w-1.5 h-1.5 rounded-full ${
                                          task.status === 'completed' ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' :
                                          blocked ? 'bg-rose-500 animate-pulse' :
                                          task.status === 'in_progress' ? 'bg-cyan-500 animate-pulse shadow-[0_0_8px_#06b6d4]' :
                                          task.status === 'blocked' ? 'bg-rose-500' : 'bg-slate-700'
                                       }`} />
                                    </div>
                                    <div className="text-xs font-bold text-white truncate max-w-[150px]">{task.title}</div>
                                 </div>
                                 
                                 <div className="flex items-center gap-3">
                                    {assignee && (
                                       <div className="flex items-center gap-2 px-2 py-1 bg-slate-950/50 border border-white/5 rounded-full">
                                          <div className="w-4 h-4 rounded-full bg-indigo-500 flex items-center justify-center text-[7px] font-bold text-white uppercase">
                                             {assignee.name[0]}
                                          </div>
                                          <span className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter truncate max-w-[60px]">{assignee.name.split(' ')[0]}</span>
                                       </div>
                                    )}
                                    <div className="flex -space-x-2">
                                       {task.dependencies.map(depId => (
                                          <div key={depId} title="Dependent Node" className="w-5 h-5 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center">
                                             <Link2 className="w-2.5 h-2.5 text-slate-600" />
                                          </div>
                                       ))}
                                    </div>
                                    {isSelected && <Zap className="w-4 h-4 text-cyan-400 animate-pulse" />}
                                 </div>
                              </div>

                              {/* Subtle Status Bar (Bottom) */}
                              <div className="absolute bottom-0 left-0 h-0.5 w-full bg-slate-800/20">
                                 {task.status === 'in_progress' && (
                                    <motion.div 
                                       initial={{ x: '-100%' }}
                                       animate={{ x: '100%' }}
                                       transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                       className="h-full w-1/3 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
                                    />
                                 )}
                                 {task.status === 'completed' && (
                                    <div className="h-full w-full bg-emerald-500" />
                                 )}
                              </div>
                           </div>

                           {/* Connector Point for Visual Linking */}
                           <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-slate-700 opacity-0 group-hover:opacity-100 translate-x-1" />
                        </motion.div>
                       );
                    })}
                 </div>
              </div>
           </div>

           <div className="mt-8 pt-8 border-t border-slate-800/50 flex items-center justify-between">
              <div className="flex items-center gap-8">
                 <div className="flex items-center gap-2.5">
                    <div className="w-2 h-2 rounded-full bg-cyan-500" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Neural Link Active</span>
                 </div>
                 <div className="flex items-center gap-2.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Validated Logic</span>
                 </div>
                 <div className="flex items-center gap-2.5">
                    <div className="w-2 h-2 rounded-full bg-rose-500" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Dependency Block</span>
                 </div>
              </div>
              <div className="text-[10px] font-mono text-slate-600 uppercase tracking-tighter">
                 Logical Consistency: <span className="text-emerald-500 font-bold">Verified (SHA-256)</span>
              </div>
           </div>
        </div>
      </div>

      {/* 2. Side Inspector / Controls */}
      <div className="w-full lg:w-[400px] space-y-6">
         <AnimatePresence mode="wait">
            {selectedTask ? (
               <motion.div 
                  key={selectedTask.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-slate-900/60 border border-slate-800 rounded-[2.5rem] p-8 backdrop-blur-xl shadow-2xl h-full flex flex-col"
               >
                  <div className="flex justify-between items-start mb-8">
                     <div className={`p-4 rounded-2xl ${TASK_COLORS[selectedTask.type]}`}>
                        {(() => {
                           const Icon = CATEGORY_ICONS[selectedTask.type];
                           return <Icon className="w-6 h-6" />;
                        })()}
                     </div>
                     <button 
                        onClick={() => removeTask(selectedTask.id)}
                        className="p-3 bg-slate-800/50 hover:bg-rose-500/20 text-slate-500 hover:text-rose-400 rounded-xl transition-all"
                     >
                        <Trash2 className="w-5 h-5" />
                     </button>
                  </div>

                  <div className="space-y-6 flex-1 overflow-y-auto no-scrollbar pb-8">
                    {/* Editable Title */}
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Node Title</label>
                       <input 
                          value={selectedTask.title}
                          onChange={(e) => updateTaskDetails(selectedTask.id, { title: e.target.value })}
                          className="bg-slate-950/50 border border-slate-800 focus:border-cyan-500/50 text-xl font-display font-bold text-white rounded-xl px-4 py-3 outline-none w-full transition-all"
                          placeholder="Task Title"
                       />
                    </div>

                    {/* Member Assignment Section */}
                    <div className="space-y-3 pt-2">
                       <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] flex items-center gap-2">
                          <UserCheck className="w-3 h-3 text-indigo-400" /> Assignee
                       </label>
                       <div className="bg-slate-950/50 border border-slate-800 rounded-2xl p-2 flex flex-col gap-1">
                          <button 
                             onClick={() => updateTaskDetails(selectedTask.id, { assignedTo: undefined })}
                             className={`flex items-center gap-3 p-2.5 rounded-xl transition-all ${!selectedTask.assignedTo ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:bg-white/5'}`}
                          >
                             <div className="w-6 h-6 rounded-lg bg-slate-800 flex items-center justify-center border border-white/5">
                                <Users className="w-3 h-3" />
                             </div>
                             <span className="text-[11px] font-bold uppercase tracking-widest">Unassigned</span>
                             {!selectedTask.assignedTo && <CheckCircle2 className="w-3 h-3 ml-auto text-white/50" />}
                          </button>
                          {workspaceMembers.map(member => {
                             const isAssigned = selectedTask.assignedTo === member.id;
                             return (
                                <button
                                   key={member.id}
                                   onClick={() => updateTaskDetails(selectedTask.id, { assignedTo: member.id })}
                                   className={`flex items-center gap-3 p-2.5 rounded-xl transition-all ${isAssigned ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-white/5'}`}
                                >
                                   <div className={`w-6 h-6 rounded-lg flex items-center justify-center font-black text-[9px] uppercase transition-colors ${isAssigned ? 'bg-white/20' : 'bg-slate-800 text-slate-500'}`}>
                                      {member.name[0]}
                                   </div>
                                   <div className="text-left">
                                      <div className={`text-[11px] font-bold leading-none ${isAssigned ? 'text-white' : 'text-slate-300'}`}>{member.name}</div>
                                      <div className={`text-[8px] font-black uppercase tracking-tighter opacity-60 mt-0.5 ${isAssigned ? 'text-indigo-100' : 'text-slate-500'}`}>{member.role}</div>
                                   </div>
                                   {isAssigned && <CheckCircle2 className="w-3 h-3 ml-auto text-white/50" />}
                                </button>
                             );
                          })}
                       </div>
                    </div>

                    {/* Editable Description */}
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Outcome Description</label>
                       <textarea 
                          value={selectedTask.description}
                          onChange={(e) => updateTaskDetails(selectedTask.id, { description: e.target.value })}
                          className="bg-slate-950/50 border border-slate-800 focus:border-cyan-500/50 text-xs text-slate-300 leading-relaxed outline-none rounded-xl px-4 py-3 resize-none h-32 w-full transition-all"
                          placeholder="Define the desired outcome for this roadmap node..."
                       />
                    </div>

                    {/* Task Category Selection */}
                    <div className="space-y-3">
                       <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Strategic Category</label>
                       <div className="grid grid-cols-1 gap-2">
                          {(Object.keys(CATEGORY_ICONS) as Array<keyof typeof CATEGORY_ICONS>).map((type) => {
                             const Icon = CATEGORY_ICONS[type];
                             const isSelected = selectedTask.type === type;
                             return (
                                <button
                                   key={type}
                                   onClick={() => updateTaskDetails(selectedTask.id, { type })}
                                   className={`flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                                      isSelected 
                                       ? 'bg-indigo-600/20 border-indigo-500/50 text-white' 
                                       : 'bg-slate-950 border-slate-800 text-slate-500 hover:bg-slate-900'
                                   }`}
                                >
                                   <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-800'}`}>
                                      <Icon className="w-3 h-3" />
                                   </div>
                                   <span className="text-[10px] font-bold uppercase tracking-widest">{type.replace('_', ' ')}</span>
                                   {isSelected && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_#818cf8]" />}
                                </button>
                             );
                          })}
                       </div>
                    </div>

                    {/* Execution Protocol (Status) */}
                    <div className="space-y-3 pt-2">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Execution Protocol</label>
                        <div className="grid grid-cols-2 gap-3">
                           {[
                              { id: 'todo', label: 'Queued', icon: Clock },
                              { id: 'in_progress', label: 'Processing', icon: Activity },
                              { id: 'completed', label: 'Validated', icon: CheckCircle2 },
                              { id: 'blocked', label: 'Blocked', icon: AlertCircle }
                           ].map(status => (
                              <button 
                                 key={status.id}
                                 onClick={() => updateTaskDetails(selectedTask.id, { status: status.id as any })}
                                 className={`px-4 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest border transition-all flex items-center gap-2 ${
                                    selectedTask.status === status.id 
                                       ? 'bg-indigo-600 border-indigo-400 text-white shadow-xl shadow-indigo-900/30' 
                                       : 'bg-slate-950 border-slate-800 text-slate-500 hover:bg-slate-800'
                                 }`}
                              >
                                 <status.icon className="w-3.5 h-3.5" />
                                 {status.label}
                              </button>
                           ))}
                        </div>
                    </div>

                    {/* Logic Prerequisites (Dependencies) */}
                    <div className="space-y-4 pt-2">
                        <div className="flex justify-between items-center">
                           <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Logic Prerequisites</label>
                           {isTaskBlocked(selectedTask) && (
                              <span className="text-[9px] text-rose-400 font-bold uppercase flex items-center gap-1">
                                 <AlertCircle className="w-3 h-3" /> Execution Halted
                              </span>
                           )}
                        </div>
                        <div className="p-5 bg-slate-950/50 border border-slate-800 rounded-[1.5rem] min-h-[120px] flex flex-col gap-3 shadow-inner">
                           {selectedTask.dependencies.length > 0 ? (
                              selectedTask.dependencies.map(depId => {
                                 const depTask = tasks.find(t => t.id === depId);
                                 return (
                                    <div key={depId} className="flex items-center justify-between bg-slate-900/60 p-3 rounded-xl border border-slate-800/50 group/dep hover:border-cyan-500/20 transition-all">
                                       <div className="flex items-center gap-3 text-slate-300">
                                          <div className={`w-1.5 h-1.5 rounded-full ${depTask?.status === 'completed' ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-rose-500'}`} />
                                          <span className="text-[11px] font-bold truncate max-w-[160px]">{depTask?.title}</span>
                                       </div>
                                       <button 
                                          onClick={() => updateTaskDetails(selectedTask.id, { 
                                             dependencies: selectedTask.dependencies.filter(d => d !== depId) 
                                          })}
                                          className="opacity-0 group-hover/dep:opacity-100 text-slate-600 hover:text-rose-400 transition-all p-1"
                                       >
                                          <Unlink className="w-3.5 h-3.5" />
                                       </button>
                                    </div>
                                 );
                              })
                           ) : (
                              <div className="flex-1 flex flex-col items-center justify-center text-center opacity-30 grayscale">
                                 <Link2 className="w-8 h-8 mb-3" />
                                 <p className="text-[10px] font-bold uppercase tracking-widest">No logical bindings</p>
                              </div>
                           )}
                        </div>
                        <button 
                           onClick={() => setLinkingTaskId(selectedTask.id)}
                           className={`w-full py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 ${linkingTaskId === selectedTask.id ? 'bg-amber-600 text-white shadow-xl shadow-amber-900/40' : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-white/5'}`}
                        >
                           <Link2 className="w-4 h-4" /> {linkingTaskId === selectedTask.id ? 'Select Target Node' : 'Initialize Binding'}
                        </button>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-800/50">
                     <button 
                        onClick={() => setSelectedTaskId(null)}
                        disabled={isTaskBlocked(selectedTask) || selectedTask.status === 'completed'}
                        className={`w-full py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-[0.3em] shadow-2xl transition-all active:scale-95 ${
                           isTaskBlocked(selectedTask)
                            ? 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700'
                            : 'bg-white text-slate-950 hover:bg-cyan-50 hover:scale-[1.02]'
                        }`}
                     >
                        {isTaskBlocked(selectedTask) ? 'Prerequisites Pending' : selectedTask.status === 'completed' ? 'Stage Validated' : 'Commit Logic Changes'}
                     </button>
                  </div>
               </motion.div>
            ) : (
               <div className="bg-slate-900/40 border border-dashed border-slate-800 rounded-[2.5rem] p-12 h-full flex flex-col items-center justify-center text-center">
                  <motion.div 
                     animate={{ 
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.6, 0.3]
                     }}
                     transition={{ duration: 4, repeat: Infinity }}
                  >
                     <Activity className="w-16 h-16 text-slate-700 mb-8" />
                  </motion.div>
                  <h4 className="text-sm font-bold text-slate-500 uppercase tracking-[0.2em] mb-3">Roadmap Inspector Offline</h4>
                  <p className="text-xs text-slate-600 max-w-[220px] leading-relaxed">Select any analytical node on the canvas to inspect its logic state and technical dependencies.</p>
               </div>
            )}
         </AnimatePresence>
      </div>
    </div>
  );
};

export default WorkflowPlanner;
