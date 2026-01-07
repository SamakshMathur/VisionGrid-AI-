
import React, { useState } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
const motion = m as any;
import { 
  X, Users, Plus, Mail, Shield, UserPlus, 
  Check, ArrowRight, Zap, Database, ShieldCheck
} from 'lucide-react';
import { useSecurity } from '../contexts/SecurityContext';
import { UserRole } from '../types';

interface CreateWorkspaceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface InvitedMember {
  email: string;
  role: UserRole;
}

const CreateWorkspaceModal: React.FC<CreateWorkspaceModalProps> = ({ isOpen, onClose }) => {
  const { createWorkspace, inviteMember } = useSecurity();
  const [name, setName] = useState('');
  const [invitedMembers, setInvitedMembers] = useState<InvitedMember[]>([]);
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState<UserRole>('analyst');
  const [isInitializing, setIsInitializing] = useState(false);

  const handleAddMember = () => {
    if (newEmail && !invitedMembers.find(m => m.email === newEmail)) {
      setInvitedMembers([...invitedMembers, { email: newEmail, role: newRole }]);
      setNewEmail('');
    }
  };

  const handleRemoveMember = (email: string) => {
    setInvitedMembers(invitedMembers.filter(m => m.email !== email));
  };

  const handleCreate = async () => {
    if (!name) return;
    
    setIsInitializing(true);
    // Simulate neural initialization
    await new Promise(r => setTimeout(r, 1500));
    
    const workspace = createWorkspace(name);
    
    // Invite members if any
    for (const member of invitedMembers) {
      inviteMember(member.email, member.role);
    }
    
    setIsInitializing(false);
    onClose();
    setName('');
    setInvitedMembers([]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-6">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
          />
          
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col max-h-[90vh]"
          >
            {isInitializing && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="absolute inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex flex-col items-center justify-center text-center p-10"
              >
                <Zap className="w-16 h-16 text-cyan-500 animate-pulse mb-6" />
                <h3 className="text-2xl font-display font-bold text-white uppercase tracking-tight">Initializing Authority Context</h3>
                <p className="text-slate-500 text-xs font-black uppercase tracking-[0.3em] mt-4">Synthesizing team workspace nodes...</p>
              </motion.div>
            )}

            <div className="p-10 border-b border-white/5 bg-slate-950/40 flex justify-between items-center shrink-0">
               <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
                    <Users className="w-7 h-7" />
                  </div>
                  <div>
                     <h2 className="text-2xl font-display font-bold text-white uppercase tracking-tight">Initialize Team Node</h2>
                     <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">Establish a shared authoritative context</p>
                  </div>
               </div>
               <button onClick={onClose} className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all text-slate-400 hover:text-white">
                  <X className="w-6 h-6" />
               </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-10 space-y-12">
               {/* Section: Name */}
               <section className="space-y-6">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2">
                    <Database className="w-3 h-3" /> Workspace Identity
                  </label>
                  <input 
                    autoFocus
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Strategic Analysis HQ"
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-5 text-lg font-display font-bold text-white focus:outline-none focus:border-cyan-500/50 transition-all placeholder-slate-800 shadow-inner"
                  />
               </section>

               {/* Section: Invite (Optional) */}
               <section className="space-y-6">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2">
                      <UserPlus className="w-3 h-3" /> Invite Collaborators <span className="opacity-40 italic">(Optional)</span>
                    </label>
                    {invitedMembers.length > 0 && (
                      <span className="text-[10px] font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full">{invitedMembers.length} Queued</span>
                    )}
                  </div>

                  <div className="bg-slate-950/40 border border-white/5 rounded-[2rem] p-6 space-y-6">
                    <div className="flex flex-col md:flex-row gap-3">
                      <div className="flex-1 relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                        <input 
                          value={newEmail}
                          onChange={(e) => setNewEmail(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleAddMember()}
                          placeholder="collaborator@enterprise.com"
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-xs text-white focus:outline-none focus:border-indigo-500/50 transition-all placeholder-slate-700"
                        />
                      </div>
                      <select 
                        value={newRole}
                        onChange={(e) => setNewRole(e.target.value as UserRole)}
                        className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3.5 text-[10px] font-black uppercase text-slate-400 focus:outline-none focus:border-indigo-500/50 transition-all cursor-pointer"
                      >
                        <option value="viewer">Viewer</option>
                        <option value="analyst">Analyst</option>
                        <option value="admin">Admin</option>
                      </select>
                      <button 
                        onClick={handleAddMember}
                        className="bg-slate-800 hover:bg-slate-700 text-white p-3.5 rounded-xl transition-all border border-white/5"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>

                    {invitedMembers.length > 0 && (
                      <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar-mini pr-2">
                        {invitedMembers.map((member) => (
                          <div key={member.email} className="flex items-center justify-between p-3 bg-slate-900/60 border border-white/5 rounded-xl group/member hover:bg-slate-800 transition-all">
                             <div className="flex items-center gap-3">
                               <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-bold text-xs">{member.email[0].toUpperCase()}</div>
                               <div>
                                 <div className="text-xs font-bold text-slate-300">{member.email}</div>
                                 <div className="text-[9px] font-black uppercase text-slate-500">{member.role}</div>
                               </div>
                             </div>
                             <button onClick={() => handleRemoveMember(member.email)} className="p-2 text-slate-600 hover:text-rose-500 opacity-0 group-hover/member:opacity-100 transition-all">
                               <X className="w-4 h-4" />
                             </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
               </section>
            </div>

            <div className="p-10 bg-slate-950 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 shrink-0">
               <div className="flex items-center gap-6 opacity-30 grayscale pointer-events-none hidden md:flex">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest">Team Sync Enabled</span>
                  </div>
               </div>
               
               <div className="flex gap-4 w-full sm:w-auto">
                 <button 
                   onClick={onClose}
                   className="flex-1 sm:flex-none px-10 py-4 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all"
                 >
                   Cancel
                 </button>
                 <button 
                   onClick={handleCreate}
                   disabled={!name}
                   className="flex-1 sm:flex-none px-12 py-4 bg-white text-slate-950 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:scale-105 shadow-2xl active:scale-95 disabled:opacity-30 disabled:hover:scale-100 flex items-center justify-center gap-3"
                 >
                   Establish Workspace <ArrowRight className="w-4 h-4" />
                 </button>
               </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CreateWorkspaceModal;
