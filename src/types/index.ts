// TCS Command Center - Type Definitions

export interface SearchQuery {
  rank: number;
  query: string;
  count: number;
  avgScore: number;
  trend: number[];
}

export interface SearchTrend {
  date: string;
  searches: number;
  uniqueUsers: number;
  zeroResults: number;
}

export interface CategoryDistribution {
  category: string;
  count: number;
  percentage: number;
  color: string;
}

export interface ZeroResultQuery {
  query: string;
  count: number;
  lastSearched: string;
  severity: 'critical' | 'warning' | 'info';
}

export interface SearchAnalytics {
  totalSearches: number;
  uniqueUsers: number;
  avgResponseTime: number;
  topQueries: SearchQuery[];
  searchTrends: SearchTrend[];
  searchByCategory: CategoryDistribution[];
  zeroResultQueries: ZeroResultQuery[];
}

export interface ChatTrend {
  date: string;
  sessions: number;
  messages: number;
  satisfaction: number;
}

export interface TopTopic {
  topic: string;
  count: number;
  percentage: number;
}

export interface ResponseTimeDistribution {
  range: string;
  count: number;
}

export interface ChatAnalytics {
  totalSessions: number;
  avgSessionDuration: number;
  avgMessagesPerSession: number;
  satisfactionScore: number;
  chatTrends: ChatTrend[];
  topTopics: TopTopic[];
  responseTimeDistribution: ResponseTimeDistribution[];
}

export interface DocumentType {
  type: string;
  count: number;
  color: string;
}

export interface RecentIngestion {
  id: string;
  title: string;
  type: string;
  status: 'completed' | 'processing' | 'failed' | 'queued';
  timestamp: string;
  chunks: number;
}

export interface ContentGap {
  query: string;
  searchCount: number;
  hasContent: boolean;
  lastSearched: string;
}

export interface ContentMetrics {
  totalDocuments: number;
  totalChunks: number;
  avgChunkSize: number;
  documentsByType: DocumentType[];
  recentIngestions: RecentIngestion[];
  contentGaps: ContentGap[];
}

export interface UserInsight {
  userId: string;
  name: string;
  role: string;
  department: string;
  searchCount: number;
  chatCount: number;
  lastActive: string;
  topCategories: string[];
  avatar?: string;
}

export interface KPICard {
  title: string;
  value: number | string;
  change: number;
  changeType: 'increase' | 'decrease' | 'neutral';
  icon: string;
  color: string;
  sparklineData: number[];
  prefix?: string;
  suffix?: string;
}

export interface SystemHealth {
  service: string;
  status: 'healthy' | 'warning' | 'critical';
  uptime: number;
  responseTime: number;
  lastCheck: string;
  icon: string;
}

export interface ActivityEvent {
  id: string;
  type: 'search' | 'chat' | 'ingestion' | 'alert' | 'system';
  message: string;
  timestamp: string;
  user: string;
  severity: 'info' | 'warning' | 'error' | 'success';
}

export interface ChatSource {
  title: string;
  relevance: number;
  section?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  sources?: ChatSource[];
  chartData?: any;
  isTyping?: boolean;
}

export interface DashboardFilters {
  dateRange: [string, string];
  category: string;
  department: string;
  timePreset: '7d' | '30d' | '90d' | 'custom';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: string;
  read: boolean;
}

export interface AppState {
  darkMode: boolean;
  chatPanelOpen: boolean;
  sidebarCollapsed: boolean;
  activeWidget: string | null;
  notifications: Notification[];
  filters: DashboardFilters;
  toggleDarkMode: () => void;
  toggleChatPanel: () => void;
  toggleSidebar: () => void;
  setActiveWidget: (widget: string | null) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  setFilters: (filters: Partial<DashboardFilters>) => void;
}
