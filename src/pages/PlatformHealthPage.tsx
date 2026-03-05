import { useState } from 'react';
import { Card, Row, Col, Typography, Tag, Segmented, Table, Tooltip, Progress } from 'antd';
import {
  Building2,
  Users,
  Zap,
  Layers,
  TrendingUp,
  TrendingDown,
  Minus,
  ArrowUpRight,
  ArrowDownRight,
  Flame,
  Star,
  AlertTriangle,
  Rocket,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
} from 'recharts';
import type { ColumnsType } from 'antd/es/table';

const { Text, Title } = Typography;

// ─── MOCK DATA ───────────────────────────────────────────────

// KPI data
const kpiCards = [
  {
    title: 'Active Organizations',
    value: 284,
    change: 12.3,
    changeLabel: 'vs last month',
    icon: Building2,
    color: '#3B82F6',
    sparkline: [210, 225, 238, 241, 255, 260, 268, 274, 278, 280, 282, 284],
  },
  {
    title: 'Active Users',
    value: 3847,
    change: 8.7,
    changeLabel: 'vs last month',
    icon: Users,
    color: '#10B981',
    sparkline: [3100, 3200, 3350, 3400, 3500, 3580, 3620, 3700, 3750, 3800, 3830, 3847],
  },
  {
    title: 'Platform Stickiness',
    value: 68,
    suffix: '%',
    sublabel: 'DAU / MAU',
    change: 4.2,
    changeLabel: 'vs last month',
    icon: Zap,
    color: '#8B5CF6',
    sparkline: [55, 57, 58, 60, 61, 63, 64, 65, 66, 67, 67, 68],
  },
  {
    title: 'Avg. Features Per Org',
    value: 4.2,
    sublabel: 'out of 7 available',
    change: 0.6,
    changeLabel: 'vs last month',
    icon: Layers,
    color: '#F59E0B',
    sparkline: [2.8, 3.0, 3.1, 3.3, 3.4, 3.5, 3.6, 3.8, 3.9, 4.0, 4.1, 4.2],
  },
];

// Usage trends data — daily, weekly, monthly
const generateDailyData = () => {
  const data = [];
  const base = new Date(2026, 1, 1);
  for (let i = 0; i < 30; i++) {
    const date = new Date(base);
    date.setDate(date.getDate() + i);
    const dayOfWeek = date.getDay();
    const weekendDip = dayOfWeek === 0 || dayOfWeek === 6 ? 0.4 : 1;
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      sessions: Math.round((1200 + i * 25 + Math.random() * 200) * weekendDip),
      activeUsers: Math.round((680 + i * 12 + Math.random() * 80) * weekendDip),
      newUsers: Math.round((25 + Math.random() * 20) * weekendDip),
    });
  }
  return data;
};

const generateWeeklyData = () => {
  const data = [];
  const weeks = ['W1 Jan', 'W2 Jan', 'W3 Jan', 'W4 Jan', 'W1 Feb', 'W2 Feb', 'W3 Feb', 'W4 Feb', 'W1 Mar', 'W2 Mar', 'W3 Mar', 'W4 Mar'];
  const baseSessions = 7500;
  const baseUsers = 4200;
  weeks.forEach((week, i) => {
    data.push({
      date: week,
      sessions: Math.round(baseSessions + i * 380 + Math.random() * 500),
      activeUsers: Math.round(baseUsers + i * 180 + Math.random() * 200),
      newUsers: Math.round(140 + i * 12 + Math.random() * 40),
    });
  });
  return data;
};

const generateMonthlyData = () => {
  const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
  return months.map((month, i) => ({
    date: month,
    sessions: Math.round(22000 + i * 2800 + Math.random() * 1500),
    activeUsers: Math.round(12000 + i * 1100 + Math.random() * 800),
    newUsers: Math.round(450 + i * 55 + Math.random() * 120),
  }));
};

const usageTrends = {
  daily: generateDailyData(),
  weekly: generateWeeklyData(),
  monthly: generateMonthlyData(),
};

// Feature Value Map
interface FeatureRow {
  key: string;
  feature: string;
  usage: number;
  usageUnit: string;
  momChange: number;
  insight: string;
  insightType: 'fire' | 'star' | 'warning' | 'rocket' | 'trending';
  description: string;
}

const featureValueData: FeatureRow[] = [
  {
    key: '1',
    feature: 'AI Search',
    usage: 12450,
    usageUnit: 'queries',
    momChange: 45,
    insight: 'Fastest Growing',
    insightType: 'fire',
    description: 'Semantic search across compliance documents. Growth driven by new regulation updates.',
  },
  {
    key: '2',
    feature: 'Plan of Correction',
    usage: 8320,
    usageUnit: 'generations',
    momChange: 12,
    insight: 'Top Used Feature',
    insightType: 'star',
    description: 'AI-generated corrective action plans. Consistently the most-used feature across all tiers.',
  },
  {
    key: '3',
    feature: 'Compliance Chat',
    usage: 6780,
    usageUnit: 'conversations',
    momChange: 28,
    insight: 'High Engagement',
    insightType: 'trending',
    description: 'Real-time Q&A on regulatory topics. Average session duration increasing month over month.',
  },
  {
    key: '4',
    feature: 'Survey Risk Analysis',
    usage: 4890,
    usageUnit: 'analyses',
    momChange: 62,
    insight: 'Emerging Star',
    insightType: 'rocket',
    description: 'AI-powered risk scoring from survey data. Rapid adoption among Enterprise tier customers.',
  },
  {
    key: '5',
    feature: 'Document Downloads',
    usage: 3210,
    usageUnit: 'downloads',
    momChange: -18,
    insight: 'Declining',
    insightType: 'warning',
    description: 'Raw document downloads decreasing as users prefer in-app viewing and AI summaries.',
  },
  {
    key: '6',
    feature: 'Regulatory Alerts',
    usage: 2940,
    usageUnit: 'alerts sent',
    momChange: 8,
    insight: 'Steady Growth',
    insightType: 'trending',
    description: 'Proactive notifications on regulatory changes. Subscribers increasing in healthcare sector.',
  },
  {
    key: '7',
    feature: 'Audit Trail Export',
    usage: 1560,
    usageUnit: 'exports',
    momChange: -5,
    insight: 'Needs Attention',
    insightType: 'warning',
    description: 'Quarterly usage pattern — spikes during audit seasons. Consider auto-scheduling feature.',
  },
];

// ─── COMPONENTS ──────────────────────────────────────────────

// Mini sparkline for KPI cards
function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const width = 90;
  const height = 32;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((v - min) / range) * height;
      return `${x},${y}`;
    })
    .join(' ');

  const areaPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <svg width={width} height={height} style={{ display: 'block' }}>
      <defs>
        <linearGradient id={`spark-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0.02} />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill={`url(#spark-${color.replace('#', '')})`} />
      <polyline points={points} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── MAIN PAGE COMPONENT ────────────────────────────────────

export default function PlatformHealthPage() {
  const [usagePeriod, setUsagePeriod] = useState<'daily' | 'weekly' | 'monthly'>('monthly');

  const insightIcons: Record<string, React.ReactNode> = {
    fire: <Flame size={13} />,
    star: <Star size={13} />,
    warning: <AlertTriangle size={13} />,
    rocket: <Rocket size={13} />,
    trending: <TrendingUp size={13} />,
  };

  const insightColors: Record<string, string> = {
    fire: '#EF4444',
    star: '#F59E0B',
    warning: '#F97316',
    rocket: '#8B5CF6',
    trending: '#10B981',
  };

  const insightBgs: Record<string, string> = {
    fire: 'rgba(239,68,68,0.08)',
    star: 'rgba(245,158,11,0.08)',
    warning: 'rgba(249,115,22,0.08)',
    rocket: 'rgba(139,92,246,0.08)',
    trending: 'rgba(16,185,129,0.08)',
  };

  // Feature Value Map columns
  const featureColumns: ColumnsType<FeatureRow> = [
    {
      title: 'Feature',
      dataIndex: 'feature',
      key: 'feature',
      render: (text: string, record: FeatureRow) => (
        <div>
          <Text strong style={{ fontSize: 14 }}>{text}</Text>
          <br />
          <Text type="secondary" style={{ fontSize: 11.5 }}>{record.description}</Text>
        </div>
      ),
      width: '35%',
    },
    {
      title: 'Usage This Month',
      dataIndex: 'usage',
      key: 'usage',
      sorter: (a: FeatureRow, b: FeatureRow) => a.usage - b.usage,
      render: (val: number, record: FeatureRow) => (
        <div>
          <Text strong style={{ fontSize: 16 }}>{val.toLocaleString()}</Text>
          <Text type="secondary" style={{ fontSize: 12, marginLeft: 4 }}>{record.usageUnit}</Text>
        </div>
      ),
      width: '20%',
    },
    {
      title: 'MoM Change',
      dataIndex: 'momChange',
      key: 'momChange',
      sorter: (a: FeatureRow, b: FeatureRow) => a.momChange - b.momChange,
      render: (val: number) => {
        const isPositive = val > 0;
        const isNegative = val < 0;
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {isPositive ? (
              <ArrowUpRight size={16} color="#10B981" />
            ) : isNegative ? (
              <ArrowDownRight size={16} color="#EF4444" />
            ) : (
              <Minus size={16} color="#9CA3AF" />
            )}
            <Text
              style={{
                fontSize: 15,
                fontWeight: 600,
                color: isPositive ? '#10B981' : isNegative ? '#EF4444' : '#9CA3AF',
              }}
            >
              {isPositive ? '+' : ''}
              {val}%
            </Text>
          </div>
        );
      },
      width: '15%',
    },
    {
      title: 'Insight',
      dataIndex: 'insight',
      key: 'insight',
      render: (text: string, record: FeatureRow) => (
        <Tag
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            padding: '4px 12px',
            borderRadius: 20,
            border: 'none',
            background: insightBgs[record.insightType],
            color: insightColors[record.insightType],
            fontWeight: 600,
            fontSize: 12.5,
          }}
        >
          {insightIcons[record.insightType]} {text}
        </Tag>
      ),
      width: '18%',
    },
    {
      title: 'Adoption',
      key: 'adoption',
      render: (_: any, record: FeatureRow) => {
        const maxUsage = Math.max(...featureValueData.map((f) => f.usage));
        const pct = Math.round((record.usage / maxUsage) * 100);
        return (
          <Progress
            percent={pct}
            size="small"
            strokeColor={record.momChange >= 0 ? '#10B981' : '#F59E0B'}
            showInfo={false}
            style={{ width: 80 }}
          />
        );
      },
      width: '12%',
    },
  ];

  const currentTrendData = usageTrends[usagePeriod];

  return (
    <div style={{ padding: '0 2px' }}>
      {/* ─── SECTION 1: KPI CARDS ─────────────────────── */}
      <Row gutter={[16, 16]}>
        {kpiCards.map((card) => {
          const IconComp = card.icon;
          const isPositive = card.change > 0;
          return (
            <Col xs={24} sm={12} lg={6} key={card.title}>
              <Card
                variant="borderless"
                style={{ height: '100%', overflow: 'hidden' }}
                styles={{ body: { padding: '20px 20px 16px 24px', position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' } }}
              >
                {/* Gradient left border */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 12,
                    bottom: 12,
                    width: 3,
                    borderRadius: 2,
                    background: `linear-gradient(180deg, ${card.color}, ${card.color}88)`,
                  }}
                />
                {/* Sparkline as background decoration */}
                <div style={{ position: 'absolute', right: 12, top: 12, opacity: 0.7 }}>
                  <Sparkline data={card.sparkline} color={card.color} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 8,
                      background: `${card.color}14`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <IconComp size={18} color={card.color} />
                  </div>
                  <Text type="secondary" style={{ fontSize: 12.5 }}>{card.title}</Text>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, whiteSpace: 'nowrap' }}>
                  <Text style={{ fontSize: 26, fontWeight: 700, lineHeight: 1 }}>
                    {typeof card.value === 'number' && card.value >= 1000
                      ? card.value.toLocaleString()
                      : card.value}
                  </Text>
                  {card.suffix && (
                    <Text type="secondary" style={{ fontSize: 16, fontWeight: 500 }}>{card.suffix}</Text>
                  )}
                </div>
                {card.sublabel && (
                  <Text type="secondary" style={{ fontSize: 11, display: 'block', marginTop: 2 }}>
                    {card.sublabel}
                  </Text>
                )}
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    marginTop: 8,
                    padding: '2px 8px',
                    borderRadius: 12,
                    background: isPositive ? 'rgba(16, 185, 129, 0.08)' : 'rgba(239, 68, 68, 0.08)',
                    color: isPositive ? '#10B981' : '#EF4444',
                    fontSize: 12,
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {isPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                  {isPositive ? '+' : ''}
                  {card.change}% {card.changeLabel}
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>

      <div style={{ height: 20 }} />

      {/* ─── SECTION 2: USAGE TRENDS ──────────────────── */}
      <Card
        title={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <Text strong style={{ fontSize: 15 }}>Platform Usage Trends</Text>
              <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 2 }}>
                Track sessions, active users, and new user acquisition over time
              </Text>
            </div>
            <Segmented
              options={[
                { label: 'Daily', value: 'daily' },
                { label: 'Weekly', value: 'weekly' },
                { label: 'Monthly', value: 'monthly' },
              ]}
              value={usagePeriod}
              onChange={(val) => setUsagePeriod(val as 'daily' | 'weekly' | 'monthly')}
              size="small"
            />
          </div>
        }
        variant="borderless"
        styles={{ body: { padding: '12px 16px 16px' } }}
      >
        <ResponsiveContainer width="100%" height={340}>
          <AreaChart data={currentTrendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="sessionsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="activeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#10B981" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="newUsersGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#999' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#999' }} axisLine={false} tickLine={false} />
            <RechartsTooltip
              contentStyle={{
                background: '#fff',
                border: '1px solid #f0f0f0',
                borderRadius: 8,
                padding: '12px 16px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              }}
              formatter={(value: number, name: string) => [value.toLocaleString(), name === 'sessions' ? 'Sessions' : name === 'activeUsers' ? 'Active Users' : 'New Users']}
            />
            <Legend verticalAlign="bottom" iconType="circle" iconSize={8} wrapperStyle={{ paddingTop: 16, fontSize: 13 }} formatter={(value: string) => (value === 'sessions' ? 'Sessions' : value === 'activeUsers' ? 'Active Users' : 'New Users')} />
            <Area type="monotone" dataKey="sessions" stroke="#3B82F6" fill="url(#sessionsGrad)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="activeUsers" stroke="#10B981" fill="url(#activeGrad)" strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="newUsers" stroke="#8B5CF6" fill="url(#newUsersGrad)" strokeWidth={2} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <div style={{ height: 20 }} />

      {/* ─── SECTION 3: FEATURE VALUE MAP ─────────────── */}
      <Card
        title={
          <div>
            <Text strong style={{ fontSize: 15 }}>Feature Value Map</Text>
            <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 2 }}>
              Where the value actually lies — feature usage, momentum, and business insights
            </Text>
          </div>
        }
        variant="borderless"
        styles={{ body: { padding: '4px 0 0' } }}
      >
        <Table<FeatureRow>
          columns={featureColumns}
          dataSource={featureValueData}
          pagination={false}
          size="middle"
          rowClassName={(_, index) => (index % 2 === 0 ? '' : 'ant-table-row-alt')}
          style={{ fontSize: 13 }}
        />
      </Card>

      <div style={{ height: 24 }} />
    </div>
  );
}
