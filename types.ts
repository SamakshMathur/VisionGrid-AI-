
export type Language = 'EN' | 'ES' | 'FR' | 'DE' | 'HI' | 'AR' | 'CN';
export type AnalysisMode = 'layman' | 'expert' | 'executive';
export type Industry = 'Finance' | 'Retail' | 'SaaS' | 'Healthcare' | 'Manufacturing' | 'General';
export type DashboardViewMode = 'overview' | 'deep-dive' | 'governance';
export type CopilotPersonality = 'analytical' | 'encouraging' | 'concise' | 'creative';
export type AppMode = 'WEBSITE' | 'PRODUCT';
export type ExportFormat = 'CSV' | 'JSON' | 'XLS';

export type UserRole = 'viewer' | 'analyst' | 'admin' | 'owner';
export type PlanType = 'FREE' | 'PRO' | 'ENTERPRISE';

export type NudgeType = 'AI_LIMIT' | 'DATASET_LIMIT' | 'FEATURE_PREVIEW' | 'NONE';

export interface WorkspaceMember {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  joinedAt: string;
}

export interface Workspace {
  id: string;
  name: string;
  type: 'personal' | 'team';
  role: UserRole; // Current user's role in this workspace
  members: WorkspaceMember[];
}

export interface UsageStats {
  datasetsUploaded: number;
  aiActionsCount: number;
  reportsGenerated: number;
  lastResetDate: string;
  bonusActionsUsed: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  token: string;
  plan: PlanType;
  trialEndsAt?: string;
  usage: UsageStats;
}

export interface FeatureFlags {
  predictiveLab: boolean;
  dataStudio: boolean;
  voiceSynthesis: boolean;
  revenueLeaks: boolean;
  betaRoadmap: boolean;
  emergencyKillSwitch: boolean;
}

export interface SystemStats {
  latency: number[];
  throughput: number[];
  errorRate: number;
  activeSessions: number;
}

export interface AdminConfig {
  featureFlags: FeatureFlags;
  systemStatus: 'healthy' | 'degraded' | 'emergency';
  stats: SystemStats;
}

export interface AuditEntry {
  id: string;
  timestamp: Date;
  userId: string;
  action: string;
  module: 'DATA' | 'CHAT' | 'REPORT' | 'SECURITY' | 'IDE' | 'WORKFLOW' | 'BUDGET' | 'ADMIN';
  details: string;
  severity: 'info' | 'warning' | 'critical';
  version?: number;
}

export interface SecurityConfig {
  encryptionEnabled: boolean;
  mfaActive: boolean;
  dataRetentionDays: number;
  aiOptOut: boolean;
}

export interface DataRow {
  [key: string]: string | number | null;
}

export interface ColumnSchema {
  name: string;
  type: 'string' | 'number' | 'date';
  min?: number;
  max?: number;
  uniqueValues?: number;
}

export interface TransformationStep {
  id: string;
  action: string;
  timestamp: Date;
  details: string;
  actor: string;
  before: { rows: number; cols: number; health: number };
  after: { rows: number; cols: number; health: number };
  version: number;
}

export interface WorkflowTask {
  id: string;
  title: string;
  description: string;
  type: 'data_prep' | 'analysis' | 'reporting' | 'validation' | 'deployment';
  status: 'todo' | 'in_progress' | 'completed' | 'blocked';
  startDate: string;
  durationDays: number;
  dependencies: string[]; 
  assignedTo?: string;
  priority: 'low' | 'medium' | 'high';
}

export interface BudgetConfig {
  id: string;
  metric: string;
  monthlyLimit: number;
  currentSpend: number;
  currency: string;
  alertThreshold: number; 
}

export interface CorrelationMatrix {
  columns: string[];
  values: number[][];
}

export interface ColumnStats {
  name: string;
  type: 'number' | 'string' | 'date';
  count: number;
  missing: number;
  unique: number;
  mean?: number;
  median?: number;
  std?: number;
  min?: number;
  max?: number;
  topValues?: { value: string | number; count: number }[];
}

export interface EDAProfile {
  summary: ColumnStats[];
  correlations: CorrelationMatrix;
  rowCount: number;
  dataHealthScore: number;
  industry: Industry;
}

export type TrustStatus = 'Verified' | 'Caution' | 'Exploratory';
export type ConfidenceLevel = 'High' | 'Medium' | 'Low';

export interface AIReasoning {
  factors: string[];
  signals: string[];
  assumptions: string[];
  confidence: ConfidenceLevel;
}

export interface Dataset {
  id: string;
  name: string;
  rows: DataRow[];
  columns: ColumnSchema[];
  industry?: Industry;
  ownerId: string;
  workspaceId: string;
  isEncrypted: boolean;
  version: number;
  label: string;
  metadata: EDAProfile;
  customWidgets?: ChartDefinition[];
  customReports?: AnalysisReport[];
  insights?: AIInsight[];
  executiveSummary?: string;
  tasks?: WorkflowTask[];
  budgets?: BudgetConfig[];
  roiMetrics?: {
    hoursSaved: number;
    tasksAutomated: number;
    costEfficiencyScore: number;
  };
}

export interface AnalysisReport {
  id: string;
  title: string;
  content: string;
  timestamp: Date;
  version: number;
}

export interface AnalysisTemplate {
  id: string;
  category: 'EDA' | 'CLEANING' | 'STATS' | 'VALIDATION';
  title: string;
  description: string;
  snippets: Record<string, string>;
  impact: 'READ_ONLY' | 'MUTATIVE';
}

export interface AIInsight {
  title: string;
  description: string;
  type: 'pattern' | 'anomaly' | 'trend' | 'action' | 'opportunity' | 'risk' | 'leak';
  score: number; 
  financialImpact?: string; 
  recommendedAction?: string; 
  riskOfInaction?: string; 
  eli5?: string;
  industryContext?: string;
  statisticalEvidence?: string;
  actionableAdvice?: string;
  trust?: {
    status: TrustStatus;
    confidence: ConfidenceLevel;
    completeness: number;
    version: number;
    factors?: string[]; 
  };
  audit?: {
    sources: string[];
    assumptions: string[];
    limitations: string[];
    confidence: string;
  };
}

export type ChartType = 
  | 'line' | 'bar' | 'horizontal-bar' | 'area' | 'scatter' 
  | 'pie' | 'donut' | 'histogram' | 'heatmap' | 'kpi' 
  | 'correlation' | 'bubble' | 'violin' | 'radar' | 'composed'
  | 'treemap' | 'boxplot' | 'elasticity' | 'drivers' | 'anomaly';

export interface ChartConfig {
  type: ChartType;
  xKey: string;
  yKeys: string[];
  title: string;
  description?: string;
  colors?: string[];
  meta?: any; 
  explanation?: string;
  eli5?: string;
  businessMeaning?: string;
  actionableTakeaway?: string;
  trust?: {
    status: TrustStatus;
    confidence: ConfidenceLevel;
  };
}

export interface ChartDefinition {
  config: ChartConfig;
  data: DataRow[];
}

export type CopilotActionType = 
  | 'NAVIGATE' 
  | 'CLEAN_DATA' 
  | 'TRANSFORM_DATA' 
  | 'GENERATE_CHART' 
  | 'EXPORT_PDF' 
  | 'MAGIC_ACTION' 
  | 'GENERATE_REPORT' 
  | 'NONE'
  | 'RENAME_COLUMN'
  | 'DROP_COLUMN'
  | 'AGGREGATE_DATA'
  | 'NORMALIZE_DATA'
  | 'EXPORT_FILE'
  | 'ROLLBACK'
  | 'UNDO'
  | 'SANDBOX_PROMOTE'
  | 'SANDBOX_DISCARD'
  | 'IDE_EXECUTE'
  | 'ADD_TO_DASHBOARD'
  | 'ADD_REPORT'
  | 'UPDATE_TASKS'
  | 'UPDATE_BUDGETS';

export interface CopilotAction {
  type: CopilotActionType;
  payload: {
    format?: ExportFormat;
    target?: string;
    targetVersion?: number;
    details?: string;
    [key: string]: any;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
  action?: CopilotAction;
  suggestions?: string[];
  reasoning?: AIReasoning;
  auditData?: {
    sources: string[];
    assumptions: string[];
    limitations: string[];
    confidence: string;
  };
}

export interface ScenarioParam {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  transcript: string;
  quiz?: {
    question: string;
    options: string[];
    correctAnswer: number;
  }[];
}

export interface Course { id: string; slug: string; title: string; description: string; level: 'Beginner' | 'Intermediate' | 'Advanced'; duration: string; lessonsCount: number; thumbnail: string; category: string; lessons: Lesson[]; }
export interface BlogPost { id: string; slug: string; title: string; excerpt: string; content: string; author: any; category: string; tags: string[]; publishedAt: string; readingTime: string; coverImage: string; featured?: boolean; }

export enum MagicAction {
  CLEAN = 'CLEAN',
  ANOMALIES = 'ANOMALIES',
  SEGMENT = 'SEGMENT',
  CORRELATE = 'CORRELATE',
  FORECAST = 'FORECAST',
  ELI5 = 'ELI5',
  OUTLIERS = 'OUTLIERS',
  FIX_MISSING = 'FIX_MISSING',
  AUTO_DASHBOARD = 'AUTO_DASHBOARD',
  REPORT = 'REPORT'
}
