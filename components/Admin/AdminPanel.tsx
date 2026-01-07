
import React, { useState } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { 
  X, ShieldAlert, Zap, Users, Activity, Lock, 
  Terminal, Server, Globe, AlertTriangle, RefreshCw,
  CheckCircle2, Info, ArrowRight, ToggleLeft, ToggleRight,
  Eye, History, Database, Cpu, TrendingUp, Plus, Edit3, Search, Filter
} from 'lucide-react';
import { useSecurity } from '../../contexts/SecurityContext';
import { FeatureFlags } from '../../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose }) => {
  const { user, adminConfig, updateAdminFeature, setSystemStatus, auditLogs } = useSecurity();
  const [activeTab, setActiveTab] = useState<'flags' | 'users' | 'system' | 'audit'>('flags');

  if (user?.role !== 'admin') return null;

  const toggleFlag = (flag: keyof FeatureFlags) => {
    updateAdminFeature(flag, !adminConfig.featureFlags[flag]);
  };

  const chartData = adminConfig.stats.latency.map((val, i) => ({
    time: `T-${6-i}h`,
    latency: val,
    throughput: adminConfig.stats.throughput[i]
  }));

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-4 md:p-12 overflow-hidden">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
          />
          
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-6xl h-full max-h-[850px] bg-slate-900 border border-amber-500/20 rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-8 border-b border-white/5 bg-slate-950/60 flex justify-between items-center shrink-0">
               <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
                    <ShieldAlert className="w-7 h-7" />
                  </div>
                  <div>
                     <h2 className="text-2xl font-display font-bold text-white flex items-center gap-3">
                       Internal Admin Mode <span className="px-2 py-0.5 rounded bg-amber-500 text-slate-950 text-[9px] font-black uppercase tracking-widest">Sovereign Access</span>
                     </h2>
                     <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1 flex items-center gap-2">
                       VisionGrid Management Protocol • Verified Ident: {user.email}
                     </p>
                  </div>
               </div>
               <div className="flex items-center gap-4">
                  <div className={`px-4 py-2 rounded-xl border flex items-center gap-2 ${adminConfig.systemStatus === 'healthy' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'}`}>
                    <div className={`w-2 h-2 rounded-full animate-pulse ${adminConfig.systemStatus === 'healthy' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                    <span className="text-[10px] font-black uppercase tracking-widest">{adminConfig.systemStatus}</span>
                  </div>
                  <button onClick={onClose} className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all text-slate-400 hover:text-white">
                    <X className="w-6 h-6" />
                  </button>
               </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
               {/* Sidebar Nav */}
               <aside className="w-64 border-r border-white/5 bg-slate-950/20 p-6 space-y-2">
                  <button 
                    onClick={() => setActiveTab('flags')}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${activeTab === 'flags' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-500 hover:bg-white/5'}`}
                  >
                    <Zap className="w-4 h-4" /> Feature Flags
                  </button>
                  <button 
                    onClick={() => setActiveTab('system')}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${activeTab === 'system' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-500 hover:bg-white/5'}`}
                  >
                    <Activity className="w-4 h-4" /> System Health
                  </button>
                  <button 
                    onClick={() => setActiveTab('users')}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${activeTab === 'users' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-500 hover:bg-white/5'}`}
                  >
                    <Users className="w-4 h-4" /> Identity Index
                  </button>
                  <button 
                    onClick={() => setActiveTab('audit')}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${activeTab === 'audit' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-500 hover:bg-white/5'}`}
                  >
                    <History className="w-4 h-4" /> Audit Stream
                  </button>

                  <div className="mt-20 pt-20 border-t border-white/5">
                    <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl">
                      <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <AlertTriangle className="w-3 h-3" /> Emergency Controls
                      </h4>
                      <button 
                        onClick={() => toggleFlag('emergencyKillSwitch')}
                        className={`w-full py-2 rounded-lg text-[9px] font-black uppercase transition-all ${adminConfig.featureFlags.emergencyKillSwitch ? 'bg-rose-500 text-white' : 'bg-slate-800 text-rose-400 border border-rose-500/20'}`}
                      >
                        Global Killswitch: {adminConfig.featureFlags.emergencyKillSwitch ? 'ACTIVE' : 'OFF'}
                      </button>
                    </div>
                  </div>
               </aside>

               {/* Main Panel Content */}
               <main className="flex-1 overflow-y-auto custom-scrollbar p-10 bg-[#050914]">
                  {activeTab === 'flags' && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div className="flex justify-between items-end mb-8">
                        <div>
                          <h3 className="text-xl font-bold text-white mb-2">Feature Orchestration</h3>
                          <p className="text-slate-500 text-xs">Instantly toggle platform modules for gradual rollout or debugging.</p>
                        </div>
                        <span className="text-[10px] font-mono text-slate-600">v2.4.0_Stable_Flags</span>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        {(Object.keys(adminConfig.featureFlags) as Array<keyof FeatureFlags>).map(flag => (
                          <div key={flag} className="p-6 bg-slate-900 border border-white/5 rounded-[2rem] flex items-center justify-between group hover:border-amber-500/30 transition-all">
                             <div className="flex items-center gap-4">
                               <div className={`p-3 rounded-xl ${adminConfig.featureFlags[flag] ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-500'}`}>
                                  {flag === 'predictiveLab' ? <TrendingUp className="w-5 h-5" /> : flag === 'dataStudio' ? <Terminal className="w-5 h-5" /> : <Zap className="w-5 h-5" />}
                               </div>
                               <div>
                                  <div className="text-sm font-bold text-white capitalize">{flag.replace(/([A-Z])/g, ' $1').trim()}</div>
                                  <div className="text-[9px] text-slate-500 uppercase font-black tracking-widest mt-1">Status: {adminConfig.featureFlags[flag] ? 'Deployed' : 'Disabled'}</div>
                               </div>
                             </div>
                             <button 
                                onClick={() => toggleFlag(flag)}
                                className={`p-1.5 transition-all rounded-full ${adminConfig.featureFlags[flag] ? 'text-emerald-500' : 'text-slate-700'}`}
                             >
                                {adminConfig.featureFlags[flag] ? <ToggleRight className="w-10 h-10" /> : <ToggleLeft className="w-10 h-10" />}
                             </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'system' && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                         {[
                           { label: 'Avg Latency', val: `${adminConfig.stats.latency[6]}ms`, icon: Activity, color: 'text-cyan-400' },
                           { label: 'Avg Throughput', val: `${adminConfig.stats.throughput[6]}M r/s`, icon: Zap, color: 'text-amber-400' },
                           { label: 'Error Rate', val: `${adminConfig.stats.errorRate}%`, icon: AlertTriangle, color: 'text-rose-400' }
                         ].map((s, i) => (
                           <div key={i} className="p-8 bg-slate-900 border border-white/5 rounded-[2rem] shadow-xl">
                              <div className="flex justify-between items-start mb-4">
                                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{s.label}</span>
                                <s.icon className={`w-4 h-4 ${s.color}`} />
                              </div>
                              <div className={`text-4xl font-display font-bold text-white`}>{s.val}</div>
                           </div>
                         ))}
                      </div>

                      <div className="bg-slate-900 border border-white/5 rounded-[2.5rem] p-10 h-[400px] relative">
                         <div className="flex justify-between items-center mb-10">
                            <h4 className="text-sm font-black uppercase text-slate-500 tracking-widest">Global Compute Load (6h Window)</h4>
                            <div className="flex gap-6">
                               <div className="flex items-center gap-2 text-[10px] text-cyan-400 font-bold"><div className="w-2 h-2 rounded-full bg-cyan-400" /> Latency</div>
                               <div className="flex items-center gap-2 text-[10px] text-amber-400 font-bold"><div className="w-2 h-2 rounded-full bg-amber-400" /> Throughput</div>
                            </div>
                         </div>
                         <div className="h-[250px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                               <LineChart data={chartData}>
                                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                                  <XAxis dataKey="time" stroke="#475569" fontSize={10} axisLine={false} tickLine={false} />
                                  <YAxis hide />
                                  <Tooltip 
                                    contentStyle={{ backgroundColor: '#020617', border: '1px solid #1e293b', borderRadius: '12px' }}
                                    itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                                  />
                                  <Line type="monotone" dataKey="latency" stroke="#22d3ee" strokeWidth={3} dot={{ r: 4 }} />
                                  <Line type="monotone" dataKey="throughput" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
                               </LineChart>
                            </ResponsiveContainer>
                         </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'users' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                       <div className="flex justify-between items-center mb-6">
                          <h3 className="text-xl font-bold">Identity Registry</h3>
                          <div className="flex gap-4">
                             <div className="px-4 py-2 bg-slate-900 border border-white/5 rounded-xl text-[10px] font-bold uppercase text-slate-500">Total: {adminConfig.stats.activeSessions} Active</div>
                             <button className="px-4 py-2 bg-white text-slate-950 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                                <Plus className="w-3 h-3" /> Provision Ident
                             </button>
                          </div>
                       </div>
                       <div className="bg-slate-900 border border-white/5 rounded-[2rem] overflow-hidden shadow-2xl">
                          <table className="w-full text-left text-xs">
                             <thead className="bg-slate-950/80 border-b border-white/10">
                                <tr>
                                   <th className="p-6 font-black uppercase tracking-widest text-slate-500">User Identity</th>
                                   <th className="p-6 font-black uppercase tracking-widest text-slate-500">Status</th>
                                   <th className="p-6 font-black uppercase tracking-widest text-slate-500">Auth Tier</th>
                                   <th className="p-6 font-black uppercase tracking-widest text-slate-500 text-right">Context Control</th>
                                </tr>
                             </thead>
                             <tbody className="divide-y divide-white/5">
                                {[
                                  { n: 'admin@visiongrid.ai', s: 'Active', t: 'Admin', r: 'Sovereign' },
                                  { n: 'm.chen@growthscale.com', s: 'Active', t: 'Pro', r: 'Analyst' },
                                  { n: 'sarah.j@fintech.io', s: 'Active', t: 'Enterprise', r: 'Owner' },
                                  { n: 'demo@visiongrid.ai', s: 'Inactive', t: 'Starter', r: 'Viewer' },
                                ].map((u, i) => (
                                  <tr key={i} className="hover:bg-white/[0.02] transition-colors group">
                                     <td className="p-6">
                                        <div className="flex items-center gap-3">
                                           <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center font-bold text-slate-500">{u.n[0].toUpperCase()}</div>
                                           <span className="font-bold text-slate-300">{u.n}</span>
                                        </div>
                                     </td>
                                     <td className="p-6">
                                        <div className="flex items-center gap-2">
                                           <div className={`w-1.5 h-1.5 rounded-full ${u.s === 'Active' ? 'bg-emerald-500' : 'bg-slate-700'}`} />
                                           <span className={u.s === 'Active' ? 'text-emerald-400 font-bold' : 'text-slate-600'}>{u.s}</span>
                                        </div>
                                     </td>
                                     <td className="p-6">
                                        <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-tighter ${u.t === 'Admin' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>{u.t}</span>
                                     </td>
                                     <td className="p-6 text-right">
                                        <button className="p-2 text-slate-500 hover:text-cyan-400 transition-colors"><Edit3 className="w-4 h-4" /></button>
                                        <button className="p-2 text-slate-500 hover:text-rose-400 transition-colors ml-2"><Lock className="w-4 h-4" /></button>
                                     </td>
                                  </tr>
                                ))}
                             </tbody>
                          </table>
                       </div>
                    </div>
                  )}

                  {activeTab === 'audit' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                       <div className="flex justify-between items-center mb-8">
                          <h3 className="text-xl font-bold">Global Audit Registry</h3>
                          <div className="flex gap-3">
                             <button className="p-2 bg-slate-900 border border-white/5 rounded-xl text-slate-500 hover:text-white transition-all"><Search className="w-4 h-4" /></button>
                             <button className="p-2 bg-slate-900 border border-white/5 rounded-xl text-slate-500 hover:text-white transition-all"><Filter className="w-4 h-4" /></button>
                          </div>
                       </div>
                       <div className="space-y-2">
                          {auditLogs.map((log, i) => (
                             <div key={i} className="flex items-center gap-6 p-4 bg-slate-900/50 border border-white/5 rounded-2xl hover:bg-slate-900 transition-all group">
                                <div className="text-[10px] font-mono text-slate-700 w-24 shrink-0">{log.timestamp.toLocaleTimeString()}</div>
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${log.module === 'ADMIN' ? 'bg-amber-500/10 text-amber-500' : 'bg-slate-800 text-slate-400'}`}>
                                   {log.module === 'ADMIN' ? <ShieldAlert className="w-4 h-4" /> : <Database className="w-4 h-4" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                   <div className="text-xs font-bold text-slate-300 truncate">{log.details}</div>
                                   <div className="text-[9px] text-slate-600 uppercase font-black tracking-widest mt-0.5">{log.action} • {log.userId}</div>
                                </div>
                                <div className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${log.severity === 'critical' ? 'bg-rose-500/20 text-rose-400' : 'bg-slate-800 text-slate-500'}`}>
                                   {log.severity}
                                </div>
                             </div>
                          ))}
                          {auditLogs.length === 0 && (
                            <div className="py-32 text-center opacity-20">
                               <Database className="w-16 h-16 mx-auto mb-6" />
                               <p className="text-sm font-black uppercase tracking-widest">No protocol activity detected.</p>
                            </div>
                          )}
                       </div>
                    </div>
                  )}
               </main>
            </div>

            {/* Footer Status Bar */}
            <div className="p-4 bg-slate-950 border-t border-white/5 flex justify-between items-center px-10 shrink-0">
               <div className="flex items-center gap-8">
                  <div className="flex items-center gap-2 text-[9px] font-mono text-slate-600 uppercase tracking-widest">
                    <Server className="w-3 h-3" /> Core: visiongrid-primary-node-01
                  </div>
                  <div className="flex items-center gap-2 text-[9px] font-mono text-slate-600 uppercase tracking-widest">
                    <Globe className="w-3 h-3" /> CDN: Global_Auth_Synced
                  </div>
                  <div className="flex items-center gap-2 text-[9px] font-mono text-slate-600 uppercase tracking-widest">
                    <Lock className="w-3 h-3" /> Hash: SHA-256_ACTIVE
                  </div>
               </div>
               <span className="text-[9px] font-mono text-amber-500/50 uppercase tracking-widest">Authoritative Admin Override Enabled</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AdminPanel;
