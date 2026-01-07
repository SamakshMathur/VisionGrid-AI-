
import React, { useState } from 'react';
import { useSecurity } from '../../contexts/SecurityContext';
import { Mail, Lock, ArrowRight, Loader2, Github, Chrome } from 'lucide-react';

interface LoginFormProps {
  onToggle: () => void;
  onSuccess: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onToggle, onSuccess }) => {
  const { login, socialAuth, isLoading } = useSecurity();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const success = await login(email, password);
    if (success) {
      onSuccess();
    } else {
      setError('Neural authorization failed. Verify credentials.');
    }
  };

  const handleSocialAuth = async (provider: 'google' | 'github') => {
    setError(null);
    const success = await socialAuth(provider);
    if (success) onSuccess();
  };

  return (
    <div className="space-y-8 relative z-10">
      <form onSubmit={handleSubmit} className="space-y-5">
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
              placeholder="name@enterprise.com"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center px-1">
            <label className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Password</label>
            <button type="button" className="text-[9px] font-bold text-cyan-400 hover:text-white uppercase">Forgot?</button>
          </div>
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

        {error && <p className="text-xs font-bold text-rose-500 text-center">{error}</p>}

        <button 
          type="submit" 
          disabled={isLoading}
          className="w-full bg-white text-slate-950 py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] transition-all hover:bg-cyan-50 shadow-xl active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Authorize Access <ArrowRight className="w-4 h-4" /></>}
        </button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800"></div></div>
        <div className="relative flex justify-center text-[8px] font-black uppercase tracking-[0.3em]"><span className="bg-slate-900 px-3 text-slate-600">Secure OAuth</span></div>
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
        First time? <button onClick={onToggle} className="text-cyan-400 font-bold hover:underline">Synchronize new identity</button>
      </p>
    </div>
  );
};
