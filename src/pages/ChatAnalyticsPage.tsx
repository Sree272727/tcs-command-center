import { useState } from 'react';
import { Card, Row, Col, Segmented, Typography, Table, Tag } from 'antd';
import {
  MessageSquare,
  CheckCircle2,
  Star,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Lightbulb,
  Zap,
  Target,
  Clock,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const { Title, Text } = Typography;

// ─── Colors ──────────────────────────────────────────────────────────────────
const COLORS = {
  primary: '#3B82F6',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  purple: '#8B5CF6',
  pink: '#EC4899',
  cyan: '#06B6D4',
  orange: '#F97316',
};

const CHART_TOOLTIP_STYLE: React.CSSProperties = {
  background: '#fff',
  border: '1px solid #f0f0f0',
  borderRadius: 8,
  padding: '12px 16px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
};

// ─── Sparkline Component ─────────────────────────────────────────────────────
function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 80;
  const h = 28;
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`)
    .join(' ');
  return (
    <svg width={w} height={h} style={{ display: 'block' }}>
      <defs>
        <linearGradient id={`cs-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0.02} />
        </linearGradient>
      </defs>
      <polygon
        points={`0,${h} ${pts} ${w},${h}`}
        fill={`url(#cs-${color.replace('#', '')})`}
      />
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── KPI Data ────────────────────────────────────────────────────────────────
const kpis = [
  {
    title: 'Total Conversations',
    value: '6,780',
    change: '+28%',
    changeLabel: 'vs last month',
    positive: true,
    color: COLORS.primary,
    icon: MessageSquare,
    sparkData: [2800, 3200, 3600, 3900, 4300, 4700, 5100, 5500, 5900, 6200, 6500, 6780],
  },
  {
    title: 'Chat Success Rate',
    value: '89.2%',
    change: '+3.4%',
    changeLabel: 'vs last month',
    positive: true,
    color: COLORS.success,
    icon: CheckCircle2,
    sparkData: [78, 80, 81, 83, 84, 85, 86, 87, 87.5, 88, 88.8, 89.2],
  },
  {
    title: 'Avg Response Quality',
    value: '4.6/5.0',
    change: '+0.3',
    changeLabel: 'vs last month',
    positive: true,
    color: COLORS.purple,
    icon: Star,
    sparkData: [4.0, 4.1, 4.1, 4.2, 4.3, 4.3, 4.4, 4.4, 4.5, 4.5, 4.5, 4.6],
  },
  {
    title: 'Repeat Question Rate',
    value: '8.3%',
    change: '-2.1%',
    changeLabel: 'vs last month',
    positive: true,
    color: COLORS.warning,
    icon: RefreshCw,
    sparkData: [14, 13.2, 12.5, 11.8, 11, 10.5, 10, 9.8, 9.5, 9.2, 8.7, 8.3],
  },
];

// ─── Customer Usage Trends Data ─────────────────────────────────────────────
const monthlyUsageData = [
  { period: 'Apr 25', chats: 2800, growth: 0 },
  { period: 'May 25', chats: 3200, growth: 14.3 },
  { period: 'Jun 25', chats: 3600, growth: 12.5 },
  { period: 'Jul 25', chats: 3900, growth: 8.3 },
  { period: 'Aug 25', chats: 4300, growth: 10.3 },
  { period: 'Sep 25', chats: 4700, growth: 9.3 },
  { period: 'Oct 25', chats: 5100, growth: 8.5 },
  { period: 'Nov 25', chats: 5500, growth: 7.8 },
  { period: 'Dec 25', chats: 5900, growth: 7.3 },
  { period: 'Jan 26', chats: 6200, growth: 5.1 },
  { period: 'Feb 26', chats: 6500, growth: 4.8 },
  { period: 'Mar 26', chats: 6780, growth: 4.3 },
];

const weeklyUsageData = [
  { period: 'W1 Jan', chats: 1420, growth: 3.2 },
  { period: 'W2 Jan', chats: 1480, growth: 4.2 },
  { period: 'W3 Jan', chats: 1510, growth: 2.0 },
  { period: 'W4 Jan', chats: 1540, growth: 2.0 },
  { period: 'W1 Feb', chats: 1560, growth: 1.3 },
  { period: 'W2 Feb', chats: 1600, growth: 2.6 },
  { period: 'W3 Feb', chats: 1620, growth: 1.3 },
  { period: 'W4 Feb', chats: 1680, growth: 3.7 },
  { period: 'W1 Mar', chats: 1700, growth: 1.2 },
  { period: 'W2 Mar', chats: 1720, growth: 1.2 },
  { period: 'W3 Mar', chats: 1740, growth: 1.2 },
  { period: 'W4 Mar', chats: 1760, growth: 1.1 },
];

const dailyUsageData = (() => {
  const data: { period: string; chats: number; growth: number }[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(2026, 2, 4);
    d.setDate(d.getDate() - i);
    const dow = d.getDay();
    const isWeekend = dow === 0 || dow === 6;
    const base = isWeekend ? 145 : 235;
    const trend = (29 - i) * 1.2;
    const variation = Math.round(Math.sin((29 - i) * 0.8) * 15);
    data.push({
      period: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      chats: Math.round(base + trend + variation),
      growth: +(1.5 + Math.sin(i * 0.5) * 2 + 1).toFixed(1),
    });
  }
  return data;
})();

const usageDataMap: Record<string, typeof monthlyUsageData> = {
  Daily: dailyUsageData,
  Weekly: weeklyUsageData,
  Monthly: monthlyUsageData,
};

// ─── Top Questions Data ──────────────────────────────────────────────────────
const topQuestions = [
  { key: 1, rank: 1, question: 'What are the HIPAA breach notification requirements?', category: 'Compliance', frequency: 890, trend: '+12%', trendUp: true },
  { key: 2, rank: 2, question: 'Explain F-Tag 880 infection control standards', category: 'Regulatory', frequency: 720, trend: '+38%', trendUp: true },
  { key: 3, rank: 3, question: 'How to write a Plan of Correction for CMS?', category: 'Operational', frequency: 680, trend: '+8%', trendUp: true },
  { key: 4, rank: 4, question: 'What are resident rights under federal regulations?', category: 'Compliance', frequency: 540, trend: '+15%', trendUp: true },
  { key: 5, rank: 5, question: 'Emergency preparedness requirements for SNFs', category: 'Regulatory', frequency: 480, trend: '+45%', trendUp: true },
  { key: 6, rank: 6, question: 'SOX Section 404 internal controls overview', category: 'Compliance', frequency: 420, trend: '+5%', trendUp: true },
  { key: 7, rank: 7, question: 'Staff training documentation requirements', category: 'Training', frequency: 380, trend: '-3%', trendUp: false },
  { key: 8, rank: 8, question: 'Medication management best practices', category: 'Operational', frequency: 340, trend: '+22%', trendUp: true },
  { key: 9, rank: 9, question: 'GDPR data subject rights explained', category: 'Compliance', frequency: 310, trend: '+7%', trendUp: true },
  { key: 10, rank: 10, question: 'Abuse prevention program requirements', category: 'Regulatory', frequency: 280, trend: '+18%', trendUp: true },
];

const categoryColors: Record<string, string> = {
  Compliance: COLORS.primary,
  Regulatory: COLORS.purple,
  Operational: COLORS.success,
  Training: COLORS.warning,
};

// ─── Customer Tier Data (actual subscriber bundle types) ─────────────────────
const tierData = [
  { tier: 'Subscriber – Full', conversationsPerUser: 45 },
  { tier: 'Subscriber – Frontline', conversationsPerUser: 38 },
  { tier: 'Subscriber – Basic', conversationsPerUser: 18 },
  { tier: 'Subscriber – Basic + T&T', conversationsPerUser: 22 },
  { tier: 'Subscriber – Basic + P&P', conversationsPerUser: 20 },
  { tier: 'Subscriber – Café + P&P', conversationsPerUser: 15 },
  { tier: 'Subscriber – Café + T&T', conversationsPerUser: 14 },
];

// ─── Topic Distribution Data ─────────────────────────────────────────────────
const topicDistribution = [
  { name: 'Compliance Queries', value: 35, color: COLORS.primary },
  { name: 'Regulatory Guidance', value: 25, color: COLORS.success },
  { name: 'Operational How-To', value: 20, color: COLORS.purple },
  { name: 'Training & Education', value: 12, color: COLORS.warning },
  { name: 'General Inquiries', value: 8, color: COLORS.cyan },
];

// ─── Insight Cards Data ──────────────────────────────────────────────────────
const insights = [
  {
    borderColor: COLORS.success,
    icon: Zap,
    iconColor: COLORS.success,
    title: 'Adoption Surge',
    description:
      'AI Chat usage jumped 28% after the latest compliance update release. Users increasingly prefer chat over document search for quick answers.',
    time: 'Today',
  },
  {
    borderColor: COLORS.primary,
    icon: Target,
    iconColor: COLORS.primary,
    title: 'Quality Win',
    description:
      'First-contact resolution improved from 78% to 89% over 6 months. The AI knowledge base expansion in Q4 2025 was the key driver.',
    time: 'This week',
  },
  {
    borderColor: COLORS.warning,
    icon: MessageSquare,
    iconColor: COLORS.warning,
    title: 'Unanswered Query Spike',
    description:
      '142 questions went unanswered by Clara this month — 63% were related to state-specific regulations. Expanding the knowledge base for state guidelines could reduce escalations by ~20%.',
    time: 'This week',
  },
  {
    borderColor: COLORS.purple,
    icon: RefreshCw,
    iconColor: COLORS.purple,
    title: 'Repeat Query Pattern',
    description:
      '68% of repeat questions come from Subscriber – Basic users asking about Plan of Correction workflows. A targeted tutorial could reduce support load by ~15%.',
    time: '3 days ago',
  },
  {
    borderColor: COLORS.orange,
    icon: Lightbulb,
    iconColor: COLORS.orange,
    title: 'Onboarding Opportunity',
    description:
      'Basic tier customers ask 3x fewer questions per user than Full subscribers. A guided onboarding for AI Chat could drive adoption and reduce churn.',
    time: '2 days ago',
  },
  {
    borderColor: COLORS.cyan,
    icon: Star,
    iconColor: COLORS.cyan,
    title: 'Cross-Feature Discovery',
    description:
      'Users who ask Clara about Plan of Correction are 3x more likely to adopt the Survey Readiness Tracker within 2 weeks. Proactive feature suggestions in chat could accelerate adoption.',
    time: '5 days ago',
  },
];

// ─── Conversation Behavior Metrics Data ──────────────────────────────────────
const behaviorMetrics = [
  {
    label: 'Avg Conversation Length',
    value: '4.2 min',
    change: '-0.8 min',
    positive: true,
    color: COLORS.primary,
    icon: Clock,
    description: 'Users find answers faster',
  },
  {
    label: 'Avg Messages Per Chat',
    value: '6.8',
    change: '+1.2',
    positive: true,
    color: COLORS.purple,
    icon: MessageSquare,
    description: 'Deeper engagement per session',
  },
  {
    label: 'Follow-up Question Rate',
    value: '34%',
    change: '+5%',
    positive: true,
    color: COLORS.success,
    icon: RefreshCw,
    description: 'Users explore topics further',
  },
  {
    label: 'Suggested Question Click Rate',
    value: '52%',
    change: '+8%',
    positive: true,
    color: COLORS.warning,
    icon: Target,
    description: 'Suggestions are highly relevant',
  },
];

// ─── Custom Pie Label ────────────────────────────────────────────────────────
function renderPieLabel({
  cx,
  cy,
  midAngle,
  outerRadius,
  percent,
  name,
}: {
  cx: number;
  cy: number;
  midAngle: number;
  outerRadius: number;
  percent: number;
  name: string;
}) {
  const RADIAN = Math.PI / 180;
  const radius = outerRadius + 28;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text
      x={x}
      y={y}
      fill="#666"
      textAnchor={x > cx ? 'start' : 'end'}
      dominantBaseline="central"
      fontSize={11}
    >
      {name} ({(percent * 100).toFixed(0)}%)
    </text>
  );
}

// ─── Table Columns (Resolution column removed) ──────────────────────────────
const questionColumns = [
  {
    title: '#',
    dataIndex: 'rank',
    key: 'rank',
    width: 50,
    render: (v: number) => (
      <Text strong style={{ color: '#999' }}>
        {v}
      </Text>
    ),
  },
  {
    title: 'Question / Topic',
    dataIndex: 'question',
    key: 'question',
    render: (v: string) => <Text strong>{v}</Text>,
  },
  {
    title: 'Category',
    dataIndex: 'category',
    key: 'category',
    width: 120,
    render: (v: string) => (
      <Tag color={categoryColors[v]} style={{ borderRadius: 4 }}>
        {v}
      </Tag>
    ),
  },
  {
    title: 'Frequency',
    dataIndex: 'frequency',
    key: 'frequency',
    width: 100,
    sorter: (a: (typeof topQuestions)[0], b: (typeof topQuestions)[0]) => a.frequency - b.frequency,
    render: (v: number) => <Text strong>{v.toLocaleString()}</Text>,
  },
  {
    title: 'Trend',
    dataIndex: 'trend',
    key: 'trend',
    width: 100,
    render: (v: string, record: (typeof topQuestions)[0]) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {record.trendUp ? (
          <TrendingUp size={14} color={COLORS.success} />
        ) : (
          <TrendingDown size={14} color={COLORS.danger} />
        )}
        <Text style={{ color: record.trendUp ? COLORS.success : COLORS.danger, fontWeight: 500 }}>
          {v}
        </Text>
      </div>
    ),
  },
];

// =============================================================================
// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────
// =============================================================================
export default function ChatAnalyticsPage() {
  const [usagePeriod, setUsagePeriod] = useState<string>('Monthly');

  return (
    <div>
      {/* ── Section 1: KPI Cards ──────────────────────────────────────────────── */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Col xs={24} sm={12} lg={6} key={kpi.title}>
              <Card
                variant="borderless"
                style={{
                  height: '100%',
                  borderLeft: `3px solid ${kpi.color}`,
                  background: `linear-gradient(135deg, ${kpi.color}06 0%, #fff 100%)`,
                  overflow: 'hidden',
                }}
                styles={{
                  body: {
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    padding: '20px 24px',
                    height: '100%',
                    position: 'relative',
                  },
                }}
              >
                {/* Sparkline as background decoration */}
                <div style={{ position: 'absolute', right: 12, top: 12, opacity: 0.7 }}>
                  <Sparkline data={kpi.sparkData} color={kpi.color} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 8,
                      background: `${kpi.color}14`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={18} color={kpi.color} />
                  </div>
                  <Text type="secondary" style={{ fontSize: 12.5 }}>
                    {kpi.title}
                  </Text>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, whiteSpace: 'nowrap' }}>
                  <span style={{ fontSize: 26, fontWeight: 700, color: '#1a1a2e' }}>
                    {kpi.value}
                  </span>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      color: kpi.positive ? COLORS.success : COLORS.danger,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 2,
                    }}
                  >
                    {kpi.positive ? (
                      <TrendingUp size={13} />
                    ) : (
                      <TrendingDown size={13} />
                    )}
                    {kpi.change}
                  </span>
                </div>
                <Text type="secondary" style={{ fontSize: 11, whiteSpace: 'nowrap' }}>
                  {kpi.changeLabel}
                </Text>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* ── Section 2: Customer Usage Trends ──────────────────────────────────── */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col span={24}>
          <Card
            variant="borderless"
            styles={{ body: { padding: '24px' } }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <div>
                <Title level={5} style={{ marginBottom: 4 }}>
                  Customer Usage Trends
                </Title>
                <Text type="secondary" style={{ fontSize: 13 }}>
                  Chat usage patterns, peak times & growth trends
                </Text>
              </div>
              <Segmented
                options={['Daily', 'Weekly', 'Monthly']}
                value={usagePeriod}
                onChange={(val) => setUsagePeriod(val as string)}
                style={{ fontWeight: 500 }}
              />
            </div>

            {/* Summary Stats Row */}
            <Row gutter={16} style={{ marginBottom: 20 }}>
              <Col span={8}>
                <div style={{ background: '#f0f7ff', borderRadius: 10, padding: '14px 18px', textAlign: 'center' }}>
                  <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>Peak Usage Time</Text>
                  <span style={{ fontSize: 18, fontWeight: 700, color: COLORS.primary }}>10 AM – 2 PM</span>
                </div>
              </Col>
              <Col span={8}>
                <div style={{ background: '#f0fdf4', borderRadius: 10, padding: '14px 18px', textAlign: 'center' }}>
                  <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>Usage Growth</Text>
                  <span style={{ fontSize: 18, fontWeight: 700, color: COLORS.success }}>+28% MoM</span>
                </div>
              </Col>
              <Col span={8}>
                <div style={{ background: '#faf5ff', borderRadius: 10, padding: '14px 18px', textAlign: 'center' }}>
                  <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>Busiest Day</Text>
                  <span style={{ fontSize: 18, fontWeight: 700, color: COLORS.purple }}>Tuesdays</span>
                </div>
              </Col>
            </Row>

            <ResponsiveContainer width="100%" height={340}>
              <AreaChart
                data={usageDataMap[usagePeriod] || monthlyUsageData}
                margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="usageGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={COLORS.primary} stopOpacity={0.25} />
                    <stop offset="100%" stopColor={COLORS.primary} stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="period"
                  tick={{ fontSize: 11, fill: '#999' }}
                  axisLine={false}
                  tickLine={false}
                  interval={usagePeriod === 'Daily' ? 4 : 0}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#999' }}
                  axisLine={false}
                  tickLine={false}
                  label={{
                    value: 'Chat Sessions',
                    angle: -90,
                    position: 'insideLeft',
                    style: { fontSize: 11, fill: '#999' },
                  }}
                />
                <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  iconType="circle"
                  wrapperStyle={{ fontSize: 12 }}
                />
                <Area
                  type="monotone"
                  dataKey="chats"
                  stroke={COLORS.primary}
                  strokeWidth={2.5}
                  fill="url(#usageGrad)"
                  name="Chat Sessions"
                  dot={usagePeriod !== 'Daily'}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      {/* ── Section 3: Top Questions + Conversation Behavior Metrics ──────────── */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {/* LEFT: Top Questions Table */}
        <Col xs={24} lg={14}>
          <Card
            variant="borderless"
            style={{ height: '100%' }}
            styles={{ body: { padding: '24px' } }}
          >
            <div style={{ marginBottom: 16 }}>
              <Title level={5} style={{ marginBottom: 4 }}>
                Most Asked Questions
              </Title>
              <Text type="secondary" style={{ fontSize: 13 }}>
                What customers need help with — ranked by frequency
              </Text>
            </div>
            <Table
              columns={questionColumns}
              dataSource={topQuestions}
              pagination={false}
              size="small"
              scroll={{ x: 700 }}
              style={{ fontSize: 13 }}
            />
          </Card>
        </Col>

        {/* RIGHT: Conversation Behavior Metrics */}
        <Col xs={24} lg={10}>
          <Card
            variant="borderless"
            style={{ height: '100%' }}
            styles={{ body: { padding: '24px' } }}
          >
            <div style={{ marginBottom: 20 }}>
              <Title level={5} style={{ marginBottom: 4 }}>
                Conversation Behavior Metrics
              </Title>
              <Text type="secondary" style={{ fontSize: 13 }}>
                How users engage with Clara AI
              </Text>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {behaviorMetrics.map((metric) => {
                const MIcon = metric.icon;
                return (
                  <div
                    key={metric.label}
                    style={{
                      background: '#fafbfc',
                      borderRadius: 12,
                      padding: '20px 24px',
                      borderLeft: `3px solid ${metric.color}`,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: 10,
                            background: `${metric.color}14`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <MIcon size={20} color={metric.color} />
                        </div>
                        <div>
                          <Text type="secondary" style={{ fontSize: 12, display: 'block' }}>
                            {metric.label}
                          </Text>
                          <span style={{ fontSize: 24, fontWeight: 700, color: '#1a1a2e', lineHeight: 1.2 }}>
                            {metric.value}
                          </span>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 4,
                            color: metric.positive ? COLORS.success : COLORS.danger,
                            justifyContent: 'flex-end',
                          }}
                        >
                          <TrendingUp size={14} />
                          <span style={{ fontSize: 13, fontWeight: 600 }}>{metric.change}</span>
                        </div>
                        <Text type="secondary" style={{ fontSize: 11 }}>
                          {metric.description}
                        </Text>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </Col>
      </Row>

      {/* ── Section 4+5: Subscriber Chart + Topic Dist (left) | Insights (right) ── */}
      <Row gutter={[16, 16]}>
        {/* LEFT: Stacked — Subscriber Chart on top, Topic Distribution below */}
        <Col xs={24} lg={14}>
          {/* AI Chat Adoption by Subscriber Type */}
          <Card
            variant="borderless"
            style={{ marginBottom: 16 }}
            styles={{ body: { padding: '24px' } }}
          >
            <div style={{ marginBottom: 20 }}>
              <Title level={5} style={{ marginBottom: 4 }}>
                AI Chat Adoption by Subscriber Type
              </Title>
              <Text type="secondary" style={{ fontSize: 13 }}>
                Conversations per user across subscriber bundles
              </Text>
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={tierData} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="tier"
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  height={48}
                  tick={(props: { x: number; y: number; payload: { value: string } }) => {
                    const { x, y, payload } = props;
                    const parts = payload.value.split(' – ');
                    return (
                      <g transform={`translate(${x},${y})`}>
                        <text x={0} y={0} dy={14} textAnchor="middle" fill="#666" fontSize={10}>
                          {parts[0]} –
                        </text>
                        <text x={0} y={0} dy={28} textAnchor="middle" fill="#666" fontSize={10} fontWeight={500}>
                          {parts[1] || ''}
                        </text>
                      </g>
                    );
                  }}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#999' }}
                  axisLine={false}
                  tickLine={false}
                  label={{
                    value: 'Conversations / User',
                    angle: -90,
                    position: 'insideLeft',
                    style: { fontSize: 11, fill: '#999' },
                  }}
                />
                <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                <Bar
                  dataKey="conversationsPerUser"
                  fill={COLORS.purple}
                  radius={[6, 6, 0, 0]}
                  name="Conversations / User"
                  barSize={36}
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Conversation Topic Distribution */}
          <Card
            variant="borderless"
            styles={{ body: { padding: '24px' } }}
          >
            <div style={{ marginBottom: 20 }}>
              <Title level={5} style={{ marginBottom: 4 }}>
                Conversation Topic Distribution
              </Title>
            </div>
            <ResponsiveContainer width="100%" height={340}>
              <PieChart>
                <Pie
                  data={topicDistribution}
                  cx="50%"
                  cy="45%"
                  innerRadius="45%"
                  outerRadius="70%"
                  paddingAngle={3}
                  dataKey="value"
                  label={renderPieLabel}
                  labelLine={{ stroke: '#d0d0d0', strokeWidth: 1 }}
                >
                  {topicDistribution.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={CHART_TOOLTIP_STYLE} formatter={(value: number) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '12px 24px',
                marginTop: 8,
              }}
            >
              {topicDistribution.map((item) => (
                <div
                  key={item.name}
                  style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}
                >
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: item.color,
                    }}
                  />
                  <Text type="secondary">{item.name}</Text>
                  <Text strong>{item.value}%</Text>
                </div>
              ))}
            </div>
          </Card>
        </Col>

        {/* RIGHT: Chat Intelligence Insights — spans full height */}
        <Col xs={24} lg={10}>
          <Card
            variant="borderless"
            style={{ height: '100%' }}
            styles={{ body: { padding: '24px' } }}
          >
            <div style={{ marginBottom: 20 }}>
              <Title level={5} style={{ marginBottom: 4 }}>
                Chat Intelligence Insights
              </Title>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {insights.map((insight) => {
                const Icon = insight.icon;
                return (
                  <div
                    key={insight.title}
                    style={{
                      borderLeft: `3px solid ${insight.borderColor}`,
                      borderRadius: 10,
                      padding: '16px 20px',
                      background: `linear-gradient(135deg, ${insight.borderColor}08 0%, #fafbfc 100%)`,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 8,
                      }}
                    >
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 6,
                          background: `${insight.iconColor}14`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Icon size={15} color={insight.iconColor} />
                      </div>
                      <Text strong style={{ fontSize: 14 }}>
                        {insight.title}
                      </Text>
                      <Text
                        type="secondary"
                        style={{ fontSize: 11, marginLeft: 'auto' }}
                      >
                        {insight.time}
                      </Text>
                    </div>
                    <Text style={{ fontSize: 13, color: '#555', lineHeight: 1.6 }}>
                      {insight.description}
                    </Text>
                  </div>
                );
              })}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
