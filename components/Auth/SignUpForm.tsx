
import React, { useState } from 'react';
import { useSecurity } from '../../contexts/SecurityContext';
import { Mail, Lock, User, ArrowRight, Loader2, Github, Chrome } from 'lucide-react';

interface SignUpFormProps {
  onToggle: () => void;
  onSuccess: () => void;
}

export const SignUpForm: React.FC<SignUpFormProps> = ({ onToggle, onSuccess }) => {
  const { signup, socialAuth, isLoading } = useSecurity();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await signup(name, email, password);
    if (success) onSuccess();
  };

  const handleSocialAuth = async (provider: 'google' | 'github') => {
    const success = await socialAuth(provider);
    if (success) onSuccess();
  };

  return (
    <div className="space-y-8 relative z-10">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] ml-1">Full Name</label>
          <div className="relative group">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
            <input 
              required
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-all placeholder-slate-700"
              placeholder="Alex Strategist"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] ml-1">Email Identity</label>
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
            <input 
              required
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-all placeholder-slate-700"
              placeholder="alex@company.com"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] ml-1">Secret Key (Password)</label>
          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
            <input 
              required
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-cyan-500/50 transition-all placeholder-slate-700"
              placeholder="••••••••"
            />
          </div>
        </div>

        <button 
          type="submit" 
          disabled={isLoading}
          className="w-full bg-indigo-600 text-white py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] transition-all hover:bg-indigo-500 shadow-xl shadow-indigo-900/40 active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Create Account <ArrowRight className="w-4 h-4" /></>}
        </button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800"></div></div>
        <div className="relative flex justify-center text-[8px] font-black uppercase tracking-[0.3em]"><span className="bg-slate-900 px-3 text-slate-600">Quick Join</span></div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => handleSocialAuth('google')}
          disabled={isLoading}
          className="flex items-center justify-center gap-2 p-3.5 bg-slate-950 border border-slate-800 rounded-xl hover:bg-slate-800 transition-all group disabled:opacity-50"
        >
          <Chrome className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
          <span className="text-[10px] font-bold text-slate-300">Google</span>
        </button>
        <button 
          onClick={() => handleSocialAuth('github')}
          disabled={isLoading}
          className="flex items-center justify-center gap-2 p-3.5 bg-slate-950 border border-slate-800 rounded-xl hover:bg-slate-800 transition-all group disabled:opacity-50"
        >
          <Github className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
          <span className="text-[10px] font-bold text-slate-300">GitHub</span>
        </button>
      </div>

      <p className="text-center text-[10px] text-slate-500 font-medium">
        Already registered? <button onClick={onToggle} className="text-cyan-400 font-bold hover:underline">Return to login</button>
      </p>
    </div>
  );
};
