// ============================================================
// TCS Command Center - Mock Data
// ============================================================

import type {
  KPICard,
  SearchTrend,
  SearchQuery,
  CategoryDistribution,
  ZeroResultQuery,
  SystemHealth,
  ActivityEvent,
  ChatTrend,
  ChatAnalytics,
  UserInsight,
  RecentIngestion,
  DocumentType,
} from '../types';

// ---- KPI Cards ----
export const kpiData: KPICard[] = [
  {
    title: 'Total Searches',
    value: 284592,
    change: 12.5,
    changeType: 'increase',
    icon: 'Search',
    color: '#1890ff',
    sparklineData: [18200, 19100, 17800, 20500, 22100, 21400, 23800, 25100, 24200, 26800, 27500, 28459],
    suffix: undefined,
    prefix: undefined,
  },
  {
    title: 'Active Users',
    value: 3847,
    change: 8.3,
    changeType: 'increase',
    icon: 'Users',
    color: '#52c41a',
    sparklineData: [2800, 2950, 3100, 3050, 3200, 3380, 3420, 3510, 3580, 3650, 3720, 3847],
    suffix: undefined,
    prefix: undefined,
  },
  {
    title: 'Avg Response Time',
    value: 145,
    change: -18.2,
    changeType: 'decrease',
    icon: 'Zap',
    color: '#faad14',
    sparklineData: [220, 210, 195, 188, 175, 168, 162, 158, 155, 150, 148, 145],
    suffix: 'ms',
    prefix: undefined,
  },
  {
    title: 'Search Accuracy',
    value: 94.7,
    change: 3.1,
    changeType: 'increase',
    icon: 'Target',
    color: '#722ed1',
    sparklineData: [88.2, 89.1, 89.8, 90.5, 91.2, 91.8, 92.4, 93.0, 93.5, 93.9, 94.3, 94.7],
    suffix: '%',
    prefix: undefined,
  },
  {
    title: 'Documents Indexed',
    value: 156234,
    change: 5.7,
    changeType: 'increase',
    icon: 'FileText',
    color: '#13c2c2',
    sparklineData: [130000, 134000, 137500, 140200, 143100, 145800, 148200, 150100, 152000, 153800, 155100, 156234],
    suffix: undefined,
    prefix: undefined,
  },
  {
    title: 'Chat Sessions',
    value: 12458,
    change: -2.4,
    changeType: 'decrease',
    icon: 'MessageSquare',
    color: '#eb2f96',
    sparklineData: [13200, 13050, 12900, 12800, 12700, 12650, 12600, 12580, 12540, 12500, 12480, 12458],
    suffix: undefined,
    prefix: undefined,
  },
];

// ---- Search Trends ----
const generateSearchTrends = (): SearchTrend[] => {
  const data: SearchTrend[] = [];
  const now = new Date();
  for (let i = 89; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const baseSearches = 3000 + Math.floor(Math.random() * 1500);
    const dayOfWeek = date.getDay();
    const weekendFactor = dayOfWeek === 0 || dayOfWeek === 6 ? 0.4 : 1;
    const totalSearches = Math.floor(baseSearches * weekendFactor);
    data.push({
      date: date.toISOString().split('T')[0],
      searches: totalSearches,
      uniqueUsers: Math.floor(totalSearches * (0.35 + Math.random() * 0.15)),
      zeroResults: Math.floor(totalSearches * (0.03 + Math.random() * 0.04)),
    });
  }
  return data;
};

export const searchTrends: SearchTrend[] = generateSearchTrends();

// ---- Top Search Queries ----
export const topQueries: SearchQuery[] = [
  { rank: 1, query: 'SOX compliance checklist 2026', count: 4521, avgScore: 0.95, trend: [3800, 3900, 4100, 4200, 4350, 4521] },
  { rank: 2, query: 'GDPR data retention policy', count: 3892, avgScore: 0.91, trend: [3200, 3400, 3500, 3650, 3780, 3892] },
  { rank: 3, query: 'internal audit procedures', count: 3654, avgScore: 0.88, trend: [3100, 3200, 3350, 3400, 3550, 3654] },
  { rank: 4, query: 'ISO 27001 implementation guide', count: 3210, avgScore: 0.92, trend: [2800, 2900, 3000, 3050, 3150, 3210] },
  { rank: 5, query: 'anti-money laundering training', count: 2987, avgScore: 0.85, trend: [2500, 2600, 2700, 2800, 2900, 2987] },
  { rank: 6, query: 'vendor risk assessment template', count: 2764, avgScore: 0.79, trend: [2400, 2500, 2550, 2600, 2700, 2764] },
  { rank: 7, query: 'data classification framework', count: 2543, avgScore: 0.83, trend: [2100, 2200, 2300, 2350, 2450, 2543] },
  { rank: 8, query: 'incident response playbook', count: 2310, avgScore: 0.90, trend: [1900, 2000, 2100, 2150, 2250, 2310] },
  { rank: 9, query: 'PCI DSS requirements', count: 2198, avgScore: 0.87, trend: [1800, 1900, 1950, 2050, 2120, 2198] },
  { rank: 10, query: 'business continuity plan', count: 2045, avgScore: 0.76, trend: [1700, 1750, 1830, 1900, 1980, 2045] },
  { rank: 11, query: 'cybersecurity best practices', count: 1876, avgScore: 0.72, trend: [1500, 1600, 1650, 1720, 1800, 1876] },
  { rank: 12, query: 'HIPAA compliance requirements', count: 1654, avgScore: 0.89, trend: [1300, 1400, 1450, 1520, 1590, 1654] },
  { rank: 13, query: 'risk management framework', count: 1523, avgScore: 0.81, trend: [1200, 1280, 1350, 1400, 1470, 1523] },
  { rank: 14, query: 'whistleblower policy', count: 1398, avgScore: 0.45, trend: [1100, 1180, 1230, 1290, 1350, 1398] },
  { rank: 15, query: 'third party due diligence', count: 1245, avgScore: 0.68, trend: [980, 1020, 1080, 1150, 1200, 1245] },
].map((q, i) => ({ ...q, rank: i + 1 }));

// ---- Category Distribution ----
export const categoryDistribution: CategoryDistribution[] = [
  { category: 'Regulatory Compliance', count: 8450, percentage: 29.7, color: '#1890ff' },
  { category: 'Data Privacy', count: 5230, percentage: 18.4, color: '#52c41a' },
  { category: 'Risk Management', count: 4120, percentage: 14.5, color: '#722ed1' },
  { category: 'Audit & Assurance', count: 3560, percentage: 12.5, color: '#faad14' },
  { category: 'Information Security', count: 3210, percentage: 11.3, color: '#13c2c2' },
  { category: 'Financial Controls', count: 2180, percentage: 7.7, color: '#eb2f96' },
  { category: 'Ethics & Conduct', count: 1680, percentage: 5.9, color: '#f5222d' },
];

// ---- Content Gaps (Zero Result Queries) ----
export const contentGaps: ZeroResultQuery[] = [
  { query: 'ESG reporting standards 2026', count: 87, lastSearched: '2026-03-03T10:30:00Z', severity: 'critical' },
  { query: 'AI governance framework', count: 73, lastSearched: '2026-03-03T09:15:00Z', severity: 'critical' },
  { query: 'DORA compliance requirements', count: 65, lastSearched: '2026-03-02T16:45:00Z', severity: 'critical' },
  { query: 'quantum computing security threats', count: 42, lastSearched: '2026-03-02T14:20:00Z', severity: 'warning' },
  { query: 'supply chain risk assessment template', count: 38, lastSearched: '2026-03-02T11:30:00Z', severity: 'warning' },
  { query: 'carbon credit trading regulations', count: 31, lastSearched: '2026-03-01T15:10:00Z', severity: 'warning' },
  { query: 'biodiversity impact assessment', count: 24, lastSearched: '2026-03-01T09:45:00Z', severity: 'warning' },
  { query: 'cross-border data flow regulations', count: 19, lastSearched: '2026-02-28T17:20:00Z', severity: 'info' },
  { query: 'automated compliance monitoring tools', count: 15, lastSearched: '2026-02-28T13:55:00Z', severity: 'info' },
  { query: 'green bond certification process', count: 11, lastSearched: '2026-02-27T10:30:00Z', severity: 'info' },
];

// ---- System Health ----
export const systemHealthData: SystemHealth[] = [
  { service: 'Search API', status: 'healthy', uptime: 99.98, responseTime: 45, lastCheck: '2026-03-03T11:58:00Z', icon: 'Search' },
  { service: 'Chat Service', status: 'healthy', uptime: 99.95, responseTime: 120, lastCheck: '2026-03-03T11:58:00Z', icon: 'MessageSquare' },
  { service: 'Document Indexer', status: 'healthy', uptime: 99.92, responseTime: 230, lastCheck: '2026-03-03T11:57:00Z', icon: 'Database' },
  { service: 'Auth Service', status: 'healthy', uptime: 99.99, responseTime: 35, lastCheck: '2026-03-03T11:58:00Z', icon: 'Shield' },
  { service: 'Vector DB', status: 'warning', uptime: 98.5, responseTime: 380, lastCheck: '2026-03-03T11:56:00Z', icon: 'HardDrive' },
  { service: 'ML Pipeline', status: 'healthy', uptime: 99.87, responseTime: 520, lastCheck: '2026-03-03T11:55:00Z', icon: 'Brain' },
  { service: 'Cache Layer', status: 'healthy', uptime: 99.97, responseTime: 8, lastCheck: '2026-03-03T11:58:00Z', icon: 'Layers' },
  { service: 'Notification Service', status: 'critical', uptime: 94.2, responseTime: 1250, lastCheck: '2026-03-03T11:54:00Z', icon: 'Bell' },
];

// ---- Activity Feed ----
export const activityFeed: ActivityEvent[] = [
  {
    id: 'evt-001',
    type: 'search',
    message: 'New compliance query: "SOX audit checklist 2026"',
    timestamp: '2026-03-03T11:58:30Z',
    user: 'Priya Sharma',
    severity: 'info',
  },
  {
    id: 'evt-002',
    type: 'alert',
    message: 'Notification Service response time exceeded 1000ms threshold',
    timestamp: '2026-03-03T11:57:15Z',
    user: 'System',
    severity: 'error',
  },
  {
    id: 'evt-003',
    type: 'ingestion',
    message: 'Document batch "Q1-2026 Regulatory Updates" indexed successfully (48 documents)',
    timestamp: '2026-03-03T11:55:00Z',
    user: 'Auto Indexer',
    severity: 'success',
  },
  {
    id: 'evt-004',
    type: 'chat',
    message: 'Chat session started: GDPR data subject access request procedures',
    timestamp: '2026-03-03T11:52:30Z',
    user: 'Rajesh Kumar',
    severity: 'info',
  },
  {
    id: 'evt-005',
    type: 'alert',
    message: 'Vector DB latency spike detected - 380ms avg (threshold: 200ms)',
    timestamp: '2026-03-03T11:50:00Z',
    user: 'System',
    severity: 'warning',
  },
  {
    id: 'evt-006',
    type: 'system',
    message: 'ML model retrained with latest compliance corpus (accuracy: 96.2%)',
    timestamp: '2026-03-03T11:45:00Z',
    user: 'ML Pipeline',
    severity: 'success',
  },
  {
    id: 'evt-007',
    type: 'search',
    message: 'Zero-result query detected: "ESG reporting standards 2026"',
    timestamp: '2026-03-03T11:42:00Z',
    user: 'Anita Desai',
    severity: 'warning',
  },
  {
    id: 'evt-008',
    type: 'ingestion',
    message: 'Failed to index document: "AML_Policy_Draft_v3.pdf" - format error',
    timestamp: '2026-03-03T11:38:00Z',
    user: 'Auto Indexer',
    severity: 'error',
  },
  {
    id: 'evt-009',
    type: 'chat',
    message: 'Compliance assistant resolved 15 queries with 4.8/5 satisfaction',
    timestamp: '2026-03-03T11:35:00Z',
    user: 'System',
    severity: 'success',
  },
  {
    id: 'evt-010',
    type: 'system',
    message: 'Scheduled backup completed - 2.4TB data archived',
    timestamp: '2026-03-03T11:30:00Z',
    user: 'System',
    severity: 'info',
  },
];

// ---- Chat Analytics ----
const generateChatTrends = (): ChatTrend[] => {
  const data: ChatTrend[] = [];
  const now = new Date();
  for (let i = 29; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dayOfWeek = date.getDay();
    const weekendFactor = dayOfWeek === 0 || dayOfWeek === 6 ? 0.3 : 1;
    const baseSessions = 350 + Math.floor(Math.random() * 150);
    const sessions = Math.floor(baseSessions * weekendFactor);
    data.push({
      date: date.toISOString().split('T')[0],
      sessions,
      messages: sessions * (3 + Math.floor(Math.random() * 4)),
      satisfaction: +(3.8 + Math.random() * 1.2).toFixed(1),
    });
  }
  return data;
};

export const chatTrends: ChatTrend[] = generateChatTrends();

// ---- Helper for relative timestamps ----
const minutesAgo = (n: number) => new Date(Date.now() - n * 60000).toISOString();

// ---- User Insights ----
export const userInsights: UserInsight[] = [
  { userId: 'U001', name: 'Sarah Chen', role: 'Compliance Officer', department: 'Legal & Compliance', searchCount: 342, chatCount: 89, lastActive: minutesAgo(2), topCategories: ['HIPAA', 'GDPR', 'SOX'] },
  { userId: 'U002', name: 'Michael Park', role: 'Risk Analyst', department: 'Risk Management', searchCount: 287, chatCount: 156, lastActive: minutesAgo(12), topCategories: ['SOX', 'Basel III', 'AML'] },
  { userId: 'U003', name: 'Emily Rodriguez', role: 'Privacy Counsel', department: 'Legal & Compliance', searchCount: 256, chatCount: 67, lastActive: minutesAgo(25), topCategories: ['GDPR', 'CCPA', 'HIPAA'] },
  { userId: 'U004', name: 'James Wilson', role: 'IT Security Manager', department: 'Information Security', searchCount: 234, chatCount: 198, lastActive: minutesAgo(28), topCategories: ['NIST', 'ISO 27001', 'CMMC'] },
  { userId: 'U005', name: 'David Kim', role: 'Internal Auditor', department: 'Internal Audit', searchCount: 198, chatCount: 45, lastActive: minutesAgo(50), topCategories: ['SOX', 'PCI DSS', 'HIPAA'] },
  { userId: 'U006', name: 'Lisa Thompson', role: 'Regulatory Affairs', department: 'Legal & Compliance', searchCount: 176, chatCount: 132, lastActive: minutesAgo(120), topCategories: ['FDA', 'OSHA', 'FERPA'] },
  { userId: 'U007', name: 'Robert Martinez', role: 'CISO', department: 'Information Security', searchCount: 165, chatCount: 87, lastActive: minutesAgo(180), topCategories: ['NIST', 'FISMA', 'CMMC'] },
  { userId: 'U008', name: 'Jennifer Lee', role: 'Data Protection Officer', department: 'Data Privacy', searchCount: 154, chatCount: 210, lastActive: minutesAgo(60), topCategories: ['GDPR', 'CCPA', 'HIPAA'] },
  { userId: 'U009', name: 'Andrew Taylor', role: 'Financial Controller', department: 'Finance', searchCount: 143, chatCount: 34, lastActive: minutesAgo(240), topCategories: ['SOX', 'Basel III', 'AML'] },
  { userId: 'U010', name: 'Maria Garcia', role: 'HR Compliance', department: 'Human Resources', searchCount: 132, chatCount: 56, lastActive: minutesAgo(300), topCategories: ['OSHA', 'EEOC', 'ADA'] },
];

// ---- Document Types ----
export const documentTypes: DocumentType[] = [
  { type: 'PDF', count: 6234, color: '#EF4444' },
  { type: 'HTML', count: 4567, color: '#3B82F6' },
  { type: 'DOCX', count: 2345, color: '#10B981' },
  { type: 'XLSX', count: 1234, color: '#F59E0B' },
  { type: 'PPTX', count: 678, color: '#8B5CF6' },
  { type: 'TXT', count: 456, color: '#06B6D4' },
  { type: 'CSV', count: 164, color: '#EC4899' },
];

// ---- Recent Ingestions ----
export const recentIngestions: RecentIngestion[] = [
  { id: 'ING001', title: 'HIPAA Privacy Rule Updates 2026', type: 'PDF', status: 'completed', timestamp: minutesAgo(5), chunks: 145 },
  { id: 'ING002', title: 'SOX Internal Control Framework v3', type: 'PDF', status: 'completed', timestamp: minutesAgo(20), chunks: 234 },
  { id: 'ING003', title: 'GDPR Implementation Guide EU', type: 'HTML', status: 'processing', timestamp: minutesAgo(10), chunks: 0 },
  { id: 'ING004', title: 'PCI DSS v4.0.1 Summary', type: 'DOCX', status: 'completed', timestamp: minutesAgo(35), chunks: 89 },
  { id: 'ING005', title: 'NIST SP 800-53 Rev 6', type: 'PDF', status: 'completed', timestamp: minutesAgo(40), chunks: 312 },
  { id: 'ING006', title: 'ISO 27001:2022 Checklist', type: 'XLSX', status: 'completed', timestamp: minutesAgo(60), chunks: 56 },
  { id: 'ING007', title: 'AML Transaction Monitoring Guide', type: 'PDF', status: 'failed', timestamp: minutesAgo(55), chunks: 0 },
  { id: 'ING008', title: 'OSHA Workplace Safety Manual', type: 'PDF', status: 'queued', timestamp: minutesAgo(3), chunks: 0 },
  { id: 'ING009', title: 'FDA 21 CFR Part 11 FAQ', type: 'HTML', status: 'completed', timestamp: minutesAgo(90), chunks: 67 },
  { id: 'ING010', title: 'CCPA Compliance Toolkit', type: 'DOCX', status: 'completed', timestamp: minutesAgo(120), chunks: 98 },
];

// ---- Chat Analytics Summary ----
export const chatAnalyticsSummary: ChatAnalytics = {
  totalSessions: 12458,
  avgSessionDuration: 272,
  avgMessagesPerSession: 5.3,
  satisfactionScore: 4.2,
  chatTrends,
  topTopics: [
    { topic: 'GDPR Compliance', count: 2340, percentage: 18.8 },
    { topic: 'SOX Requirements', count: 1890, percentage: 15.2 },
    { topic: 'Risk Assessment', count: 1560, percentage: 12.5 },
    { topic: 'Audit Procedures', count: 1240, percentage: 10.0 },
    { topic: 'Data Privacy', count: 980, percentage: 7.9 },
  ],
  responseTimeDistribution: [
    { range: '< 1s', count: 4520 },
    { range: '1-3s', count: 5230 },
    { range: '3-5s', count: 1890 },
    { range: '5-10s', count: 650 },
    { range: '> 10s', count: 168 },
  ],
};
