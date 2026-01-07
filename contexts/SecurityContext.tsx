
import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { UserProfile, AuditEntry, SecurityConfig, UserRole, PlanType, UsageStats, NudgeType, Workspace, WorkspaceMember, AdminConfig, FeatureFlags } from '../types';

interface SecurityContextType {
  user: UserProfile | null;
  config: SecurityConfig;
  auditLogs: AuditEntry[];
  isLoading: boolean;
  activeNudge: NudgeType;
  workspaces: Workspace[];
  activeWorkspace: Workspace | null;
  adminConfig: AdminConfig;
  login: (email: string, pass: string, role?: UserRole) => Promise<boolean>;
  signup: (name: string, email: string, pass: string) => Promise<boolean>;
  socialAuth: (provider: 'google' | 'github') => Promise<boolean>;
  logout: () => void;
  logAudit: (module: AuditEntry['module'], action: string, details: string, severity?: AuditEntry['severity']) => void;
  checkPermission: (action: string) => boolean;
  trackUsage: (metric: keyof UsageStats) => void;
  upgradePlan: (plan: PlanType) => void;
  triggerNudge: (type: NudgeType) => void;
  clearNudge: () => void;
  switchWorkspace: (workspaceId: string) => void;
  createWorkspace: (name: string) => Workspace;
  inviteMember: (email: string, role: UserRole) => void;
  updateAdminFeature: (flag: keyof FeatureFlags, value: boolean) => void;
  setSystemStatus: (status: AdminConfig['systemStatus']) => void;
}

const DEFAULT_CONFIG: SecurityConfig = {
  encryptionEnabled: true,
  mfaActive: true,
  dataRetentionDays: 30,
  aiOptOut: false,
};

const DEFAULT_USAGE: UsageStats = {
  datasetsUploaded: 0,
  aiActionsCount: 0,
  reportsGenerated: 0,
  lastResetDate: new Date().toISOString(),
  bonusActionsUsed: 0,
};

const DEFAULT_ADMIN: AdminConfig = {
  featureFlags: {
    predictiveLab: true,
    dataStudio: true,
    voiceSynthesis: true,
    revenueLeaks: true,
    betaRoadmap: false,
    emergencyKillSwitch: false,
  },
  systemStatus: 'healthy',
  stats: {
    latency: [42, 45, 38, 52, 41, 44, 39],
    throughput: [12.1, 12.4, 11.8, 12.6, 12.3, 12.2, 12.4],
    errorRate: 0.02,
    activeSessions: 842,
  }
};

const LanguageContext = createContext<any>(undefined); // Placeholder for missing context if needed, though usually not here

const SecurityContext = createContext<SecurityContextType | undefined>(undefined);

export const SecurityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [activeWorkspace, setActiveWorkspace] = useState<Workspace | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditEntry[]>([]);
  const [config] = useState<SecurityConfig>(DEFAULT_CONFIG);
  const [isLoading, setIsLoading] = useState(true);
  const [activeNudge, setActiveNudge] = useState<NudgeType>('NONE');
  const [adminConfig, setAdminConfig] = useState<AdminConfig>(DEFAULT_ADMIN);

  // Initialize session from persistence
  useEffect(() => {
    const savedUser = localStorage.getItem('vgrid_session');
    const savedWorkspaces = localStorage.getItem('vgrid_workspaces');
    const savedActiveWs = localStorage.getItem('vgrid_active_ws');
    const savedAdmin = localStorage.getItem('vgrid_admin_config');

    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        
        if (savedWorkspaces) {
          const parsedWs = JSON.parse(savedWorkspaces);
          setWorkspaces(parsedWs);
          
          if (savedActiveWs) {
            const active = parsedWs.find((w: Workspace) => w.id === savedActiveWs);
            setActiveWorkspace(active || parsedWs[0]);
          } else {
            setActiveWorkspace(parsedWs[0]);
          }
        }
      } catch (e) {
        localStorage.removeItem('vgrid_session');
      }
    }
    
    if (savedAdmin) {
      try {
        setAdminConfig(JSON.parse(savedAdmin));
      } catch (e) {}
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (user?.role === 'admin') {
      localStorage.setItem('vgrid_admin_config', JSON.stringify(adminConfig));
    }
  }, [adminConfig, user]);

  /**
   * FIX: Moved logAudit definition up to ensure it is declared before usage in admin functions.
   */
  const logAudit = useCallback((module: AuditEntry['module'], action: string, details: string, severity: AuditEntry['severity'] = 'info') => {
    const entry: AuditEntry = {
      id: crypto.randomUUID(),
      timestamp: new Date(),
      userId: user?.id || 'guest',
      module,
      action,
      details,
      severity,
    };
    setAuditLogs(prev => [entry, ...prev].slice(0, 1000));
  }, [user]);

  const updateAdminFeature = useCallback((flag: keyof FeatureFlags, value: boolean) => {
    if (user?.role !== 'admin') return;
    setAdminConfig(prev => ({
      ...prev,
      featureFlags: { ...prev.featureFlags, [flag]: value }
    }));
    logAudit('ADMIN', 'FEATURE_TOGGLE', `${flag} set to ${value}`, 'warning');
  }, [user, logAudit]);

  const setSystemStatus = useCallback((status: AdminConfig['systemStatus']) => {
    if (user?.role !== 'admin') return;
    setAdminConfig(prev => ({ ...prev, systemStatus: status }));
    logAudit('ADMIN', 'SYSTEM_STATUS_CHANGE', `System status updated to ${status}`, status === 'emergency' ? 'critical' : 'warning');
  }, [user, logAudit]);

  const triggerNudge = useCallback((type: NudgeType) => {
    setActiveNudge(type);
  }, []);

  const clearNudge = useCallback(() => {
    setActiveNudge('NONE');
  }, []);

  const initWorkspaces = (userId: string, userName: string, userEmail: string) => {
    const personal: Workspace = {
      id: `ws_personal_${userId}`,
      name: `${userName}'s Workspace`,
      type: 'personal',
      role: 'owner',
      members: [{ id: userId, name: userName, email: userEmail, role: 'owner', joinedAt: new Date().toISOString() }]
    };
    const initialWorkspaces = [personal];
    setWorkspaces(initialWorkspaces);
    setActiveWorkspace(personal);
    localStorage.setItem('vgrid_workspaces', JSON.stringify(initialWorkspaces));
    localStorage.setItem('vgrid_active_ws', personal.id);
  };

  const login = useCallback(async (email: string, pass: string, role: UserRole = 'admin'): Promise<boolean> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1200));

    if (email && pass.length >= 6) {
      // Internal Admin Check (Example logic: admin@visiongrid.ai gets admin role)
      const assignedRole = email === 'admin@visiongrid.ai' ? 'admin' : role;
      
      const mockUser: UserProfile = {
        id: `usr_${Math.random().toString(36).substr(2, 9)}`,
        name: email.split('@')[0],
        email: email,
        role: assignedRole,
        token: `vgrid_jwt_${Math.random().toString(36).substr(2, 20)}`,
        plan: assignedRole === 'admin' ? 'ENTERPRISE' : 'PRO', 
        trialEndsAt: assignedRole === 'admin' ? undefined : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        usage: { ...DEFAULT_USAGE }
      };
      setUser(mockUser);
      initWorkspaces(mockUser.id, mockUser.name, mockUser.email);
      localStorage.setItem('vgrid_session', JSON.stringify(mockUser));
      logAudit('SECURITY', 'USER_LOGIN', `Authorized access established for ${email}`);
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  }, [logAudit]);

  const signup = useCallback(async (name: string, email: string, pass: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1500));

    if (name && email && pass.length >= 6) {
      const mockUser: UserProfile = {
        id: `usr_${Math.random().toString(36).substr(2, 9)}`,
        name: name,
        email: email,
        role: 'admin',
        token: `vgrid_jwt_${Math.random().toString(36).substr(2, 20)}`,
        plan: 'FREE',
        trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        usage: { ...DEFAULT_USAGE }
      };
      setUser(mockUser);
      initWorkspaces(mockUser.id, mockUser.name, mockUser.email);
      localStorage.setItem('vgrid_session', JSON.stringify(mockUser));
      logAudit('SECURITY', 'USER_SIGNUP', `New user identity synchronized: ${email}. Trial initialized.`);
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  }, [logAudit]);

  const socialAuth = useCallback(async (provider: 'google' | 'github'): Promise<boolean> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 2000));

    const mockName = provider === 'google' ? 'Google User' : 'GitHub Contributor';
    const mockEmail = `${provider}_user@oauth.visiongrid.ai`;

    const mockUser: UserProfile = {
      id: `usr_${provider}_${Math.random().toString(36).substr(2, 9)}`,
      name: mockName,
      email: mockEmail,
      role: 'admin',
      token: `vgrid_oauth_${Math.random().toString(36).substr(2, 20)}`,
      plan: 'FREE',
      trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      usage: { ...DEFAULT_USAGE }
    };

    setUser(mockUser);
    initWorkspaces(mockUser.id, mockUser.name, mockUser.email);
    localStorage.setItem('vgrid_session', JSON.stringify(mockUser));
    logAudit('SECURITY', 'OAUTH_SYNC', `Identity synchronized via ${provider.toUpperCase()}: ${mockEmail}`);
    setIsLoading(false);
    return true;
  }, [logAudit]);

  const logout = useCallback(() => {
    logAudit('SECURITY', 'USER_LOGOUT', 'Identity session terminated');
    setUser(null);
    setWorkspaces([]);
    setActiveWorkspace(null);
    localStorage.removeItem('vgrid_session');
    localStorage.removeItem('vgrid_workspaces');
    localStorage.removeItem('vgrid_active_ws');
  }, [logAudit]);

  const switchWorkspace = useCallback((workspaceId: string) => {
    const target = workspaces.find(w => w.id === workspaceId);
    if (target) {
      setActiveWorkspace(target);
      localStorage.setItem('vgrid_active_ws', workspaceId);
      logAudit('SECURITY', 'WORKSPACE_SWITCH', `Context shifted to ${target.name}`);
    }
  }, [workspaces, logAudit]);

  const createWorkspace = useCallback((name: string): Workspace => {
    if (!user) throw new Error('Auth required');
    const newWs: Workspace = {
      id: `ws_team_${Math.random().toString(36).substr(2, 9)}`,
      name,
      type: 'team',
      role: 'owner',
      members: [{ id: user.id, name: user.name, email: user.email, role: 'owner', joinedAt: new Date().toISOString() }]
    };
    const updated = [...workspaces, newWs];
    setWorkspaces(updated);
    setActiveWorkspace(newWs);
    localStorage.setItem('vgrid_workspaces', JSON.stringify(updated));
    localStorage.setItem('vgrid_active_ws', newWs.id);
    logAudit('SECURITY', 'WORKSPACE_CREATE', `Team workspace established: ${name}`);
    return newWs;
  }, [user, workspaces, logAudit]);

  const inviteMember = useCallback((email: string, role: UserRole) => {
    if (!activeWorkspace || activeWorkspace.role !== 'owner') return;
    const newMember: WorkspaceMember = {
      id: `usr_invited_${Math.random().toString(36).substr(2, 5)}`,
      name: email.split('@')[0],
      email,
      role,
      joinedAt: new Date().toISOString()
    };
    const updatedWs = { ...activeWorkspace, members: [...activeWorkspace.members, newMember] };
    const updatedAll = workspaces.map(w => w.id === activeWorkspace.id ? updatedWs : w);
    setWorkspaces(updatedAll);
    setActiveWorkspace(updatedWs);
    localStorage.setItem('vgrid_workspaces', JSON.stringify(updatedAll));
    logAudit('SECURITY', 'MEMBER_INVITE', `Collaborator invited to ${activeWorkspace.name}: ${email} (${role})`);
  }, [activeWorkspace, workspaces, logAudit]);

  const trackUsage = useCallback((metric: keyof UsageStats) => {
    if (!user) return;
    const updatedUser = {
      ...user,
      usage: {
        ...user.usage,
        [metric]: (user.usage[metric] as number) + 1
      }
    };
    setUser(updatedUser);
    localStorage.setItem('vgrid_session', JSON.stringify(updatedUser));
  }, [user]);

  const upgradePlan = useCallback((plan: PlanType) => {
    if (!user) return;
    const updatedUser: UserProfile = { ...user, plan, trialEndsAt: undefined };
    setUser(updatedUser);
    localStorage.setItem('vgrid_session', JSON.stringify(updatedUser));
    logAudit('SECURITY', 'PLAN_UPGRADE', `Account upgraded to ${plan} tier.`);
  }, [user, logAudit]);

  const checkPermission = useCallback((action: string) => {
    if (!user || !activeWorkspace) return false;
    
    // Emergency kill switch protocol
    if (adminConfig.featureFlags.emergencyKillSwitch && user.role !== 'admin') {
      return false;
    }

    const isTrialActive = user.trialEndsAt ? new Date(user.trialEndsAt) > new Date() : false;
    const effectivePlan = isTrialActive ? 'PRO' : user.plan;

    const planPermissions: Record<PlanType, string[]> = {
      FREE: ['VIEW', 'CLEAN'],
      PRO: ['VIEW', 'ANALYZE', 'CLEAN', 'EXPORT', 'REPORT'],
      ENTERPRISE: ['ALL'],
    };

    const rolePermissions: Record<UserRole, string[]> = {
      owner: ['ALL'],
      admin: ['ALL'], // Internal Admin role gets full access
      viewer: ['VIEW'],
      analyst: ['VIEW', 'ANALYZE', 'CLEAN', 'EXPORT', 'REPORT'],
    };

    const userPerms = rolePermissions[activeWorkspace.role];
    const planPerms = planPermissions[effectivePlan as PlanType];

    if (userPerms.includes('ALL') && planPerms.includes('ALL')) return true;
    
    return userPerms.includes(action) && (planPerms.includes(action) || planPerms.includes('ALL'));
  }, [user, activeWorkspace, adminConfig]);

  return (
    <SecurityContext.Provider value={{ 
      user, config, auditLogs, isLoading, activeNudge, workspaces, activeWorkspace, adminConfig,
      login, signup, socialAuth, logout, logAudit, checkPermission, trackUsage, upgradePlan, triggerNudge, clearNudge,
      switchWorkspace, createWorkspace, inviteMember, updateAdminFeature, setSystemStatus
    }}>
      {children}
    </SecurityContext.Provider>
  );
};

export const useSecurity = () => {
  const context = useContext(SecurityContext);
  if (!context) throw new Error('useSecurity must be used within SecurityProvider');
  return context;
};
