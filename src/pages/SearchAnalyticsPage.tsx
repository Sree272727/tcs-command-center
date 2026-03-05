import { useState } from 'react';
import { Row, Col, Card, Table, Tag, Typography, Segmented, Space } from 'antd';
import {
  ComposedChart, Area, Line, Bar, BarChart, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell,
} from 'recharts';
import {
  Search, CheckCircle, AlertCircle, Target,
  TrendingUp, ArrowUpRight, ArrowDownRight,
  Lightbulb, Activity, FileQuestion,
} from 'lucide-react';

const { Text, Title } = Typography;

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

// ─── Chart Tooltip Style ─────────────────────────────────────────────────────
const chartTooltipStyle = {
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
        <linearGradient id={`s-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0.02} />
        </linearGradient>
      </defs>
      <polygon
        points={`0,${h} ${pts} ${w},${h}`}
        fill={`url(#s-${color.replace('#', '')})`}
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
const kpiCards = [
  {
    title: 'Total Searches',
    value: '24,680',
    change: '+32%',
    changeLabel: 'vs last month',
    positive: true,
    color: COLORS.primary,
    icon: Search,
    sparkData: [12000, 13200, 14800, 15400, 16900, 17800, 19200, 20400, 21600, 22800, 23500, 24680],
  },
  {
    title: 'Search Success Rate',
    value: '87.3%',
    change: '+2.1%',
    changeLabel: 'vs last month',
    positive: true,
    color: COLORS.success,
    icon: CheckCircle,
    sparkData: [78, 79, 80, 81, 82, 83, 84, 84, 85, 86, 86.5, 87.3],
  },
  {
    title: 'Zero-Result Queries',
    value: '342',
    change: '-15%',
    changeLabel: 'vs last month',
    positive: true,
    color: COLORS.warning,
    icon: AlertCircle,
    sparkData: [480, 465, 450, 440, 420, 410, 395, 385, 370, 360, 350, 342],
  },
  {
    title: 'Avg Relevance Score',
    value: '0.84',
    change: '+0.06',
    changeLabel: 'vs last month',
    positive: true,
    color: COLORS.purple,
    icon: Target,
    sparkData: [0.68, 0.70, 0.72, 0.74, 0.75, 0.77, 0.78, 0.79, 0.80, 0.82, 0.83, 0.84],
  },
];

// ─── Search Volume Trends Data ───────────────────────────────────────────────

// Monthly data (12 months)
const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
const monthlyTrendData = months.map((m, i) => ({
  name: m,
  searches: Math.round(12000 + (i / 11) * 12680 + Math.sin(i * 0.8) * 800),
  uniqueSearchers: Math.round(3200 + (i / 11) * 2600 + Math.sin(i * 0.6) * 300),
  zeroResults: Math.round(480 - (i / 11) * 138 + Math.sin(i * 1.2) * 30),
}));

// Weekly data (12 weeks)
const weekLabels = ['W1 Jan', 'W2 Jan', 'W3 Jan', 'W4 Jan', 'W1 Feb', 'W2 Feb', 'W3 Feb', 'W4 Feb', 'W1 Mar', 'W2 Mar', 'W3 Mar', 'W4 Mar'];
const weeklyTrendData = weekLabels.map((w, i) => ({
  name: w,
  searches: Math.round(5200 + i * 420 + Math.sin(i * 0.9) * 350),
  uniqueSearchers: Math.round(1400 + i * 120 + Math.sin(i * 0.7) * 100),
  zeroResults: Math.round(95 - i * 4 + Math.sin(i * 1.1) * 8),
}));

// Daily data (30 days)
const dailyTrendData = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(2026, 1, 3 + i); // Starting Feb 3
  const dayOfWeek = date.getDay();
  const weekendDip = dayOfWeek === 0 || dayOfWeek === 6 ? 0.45 : 1;
  return {
    name: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    searches: Math.round((750 + i * 12 + Math.sin(i * 0.5) * 80) * weekendDip),
    uniqueSearchers: Math.round((220 + i * 4 + Math.sin(i * 0.4) * 25) * weekendDip),
    zeroResults: Math.round((14 - i * 0.15 + Math.sin(i * 0.8) * 3) * weekendDip),
  };
});

const trendDataMap: Record<string, typeof monthlyTrendData> = {
  Daily: dailyTrendData,
  Weekly: weeklyTrendData,
  Monthly: monthlyTrendData,
};

// ─── Trending Compliance Topics ──────────────────────────────────────────────
const trendingTopics = [
  { rank: 1, topic: 'Infection Control (F-Tag 880)', category: 'CMS', categoryColor: COLORS.primary, volume: 2840, change: 38, sparkData: [1200, 1400, 1500, 1800, 2000, 2200, 2500, 2840] },
  { rank: 2, topic: 'Medication Management', category: 'CMS', categoryColor: COLORS.primary, volume: 2120, change: 22, sparkData: [1400, 1450, 1520, 1650, 1750, 1880, 2000, 2120] },
  { rank: 3, topic: 'Resident Rights & Dignity', category: 'F-Tag', categoryColor: COLORS.purple, volume: 1890, change: 15, sparkData: [1300, 1350, 1420, 1500, 1600, 1700, 1800, 1890] },
  { rank: 4, topic: 'Emergency Preparedness', category: 'OSHA', categoryColor: COLORS.danger, volume: 1650, change: 45, sparkData: [800, 900, 1000, 1100, 1200, 1350, 1500, 1650] },
  { rank: 5, topic: 'Staff Training Requirements', category: 'CMS', categoryColor: COLORS.primary, volume: 1420, change: -8, sparkData: [1550, 1520, 1500, 1480, 1470, 1460, 1440, 1420] },
  { rank: 6, topic: 'Abuse Prevention Protocols', category: 'F-Tag', categoryColor: COLORS.purple, volume: 1280, change: 12, sparkData: [1020, 1050, 1100, 1120, 1160, 1200, 1240, 1280] },
  { rank: 7, topic: 'Quality Assessment & Assurance', category: 'CMS', categoryColor: COLORS.primary, volume: 1150, change: 5, sparkData: [1050, 1060, 1070, 1080, 1100, 1110, 1130, 1150] },
  { rank: 8, topic: 'Dietary Services Compliance', category: 'CMS', categoryColor: COLORS.primary, volume: 980, change: 18, sparkData: [680, 720, 760, 800, 850, 900, 940, 980] },
  { rank: 9, topic: 'Infection Surveillance Reporting', category: 'CDC', categoryColor: COLORS.success, volume: 870, change: 52, sparkData: [350, 400, 480, 550, 620, 700, 790, 870] },
  { rank: 10, topic: 'Fall Prevention Programs', category: 'CMS', categoryColor: COLORS.primary, volume: 820, change: 9, sparkData: [700, 720, 730, 750, 770, 790, 810, 820] },
];

// ─── Insight Cards ───────────────────────────────────────────────────────────
const insights = [
  {
    borderColor: COLORS.primary,
    category: 'Trending Alert',
    categoryBg: '#EFF6FF',
    categoryText: COLORS.primary,
    icon: TrendingUp,
    text: 'Infection control queries spiked 38% \u2014 likely driven by new CMS guidance on F-Tag 880 effective April 2026.',
    time: '2 hours ago',
  },
  {
    borderColor: COLORS.purple,
    category: 'Pattern Detected',
    categoryBg: '#F5F3FF',
    categoryText: COLORS.purple,
    icon: Activity,
    text: 'Emergency preparedness searches peak every Monday morning, suggesting organizations prepare for weekly compliance reviews.',
    time: 'Today',
  },
  {
    borderColor: COLORS.orange,
    category: 'Content Gap',
    categoryBg: '#FFF7ED',
    categoryText: COLORS.orange,
    icon: FileQuestion,
    text: "23% of 'medication error reporting' searches return zero results. Consider adding targeted content for this high-demand topic.",
    time: 'Yesterday',
  },
];

// ─── Content Gap Data ────────────────────────────────────────────────────────
const contentGapData = [
  { key: '1', query: 'medication error reporting template', volume: 340, trend: 15, impact: 'High', action: 'Create template document' },
  { key: '2', query: 'infection control audit checklist 2026', volume: 285, trend: 42, impact: 'High', action: 'Develop updated checklist' },
  { key: '3', query: 'CMS emergency preparedness drill requirements', volume: 220, trend: 28, impact: 'High', action: 'Add regulatory guide' },
  { key: '4', query: 'abuse prevention training materials', volume: 180, trend: 12, impact: 'Medium', action: 'Upload training resources' },
  { key: '5', query: 'dietary compliance self-assessment', volume: 145, trend: 8, impact: 'Medium', action: 'Create assessment tool' },
  { key: '6', query: 'wound care documentation standards', volume: 130, trend: 22, impact: 'Medium', action: 'Add documentation guide' },
  { key: '7', query: 'QAPI meeting agenda template', volume: 95, trend: 5, impact: 'Low', action: 'Create template' },
  { key: '8', query: 'fall risk assessment scoring guide', volume: 82, trend: 18, impact: 'Low', action: 'Develop scoring guide' },
];

// ─── Regional Data ───────────────────────────────────────────────────────────
const regionData = [
  { region: 'Midwest', volume: 7840, pct: '32%', fill: COLORS.primary },
  { region: 'Southeast', volume: 5920, pct: '24%', fill: COLORS.success },
  { region: 'Northeast', volume: 4680, pct: '19%', fill: COLORS.purple },
  { region: 'West', volume: 3700, pct: '15%', fill: COLORS.warning },
  { region: 'Southwest', volume: 2540, pct: '10%', fill: COLORS.cyan },
];

// ─── Custom Chart Tooltip ────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div style={chartTooltipStyle}>
      <Text strong style={{ display: 'block', marginBottom: 8 }}>{label}</Text>
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.color }} />
          <Text style={{ fontSize: 12, color: '#666' }}>{p.name}:</Text>
          <Text strong style={{ fontSize: 12 }}>{p.value?.toLocaleString()}</Text>
        </div>
      ))}
    </div>
  );
}

function RegionTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div style={chartTooltipStyle}>
      <Text strong style={{ display: 'block', marginBottom: 4 }}>{d.region}</Text>
      <Text style={{ fontSize: 12, color: '#666' }}>Volume: </Text>
      <Text strong style={{ fontSize: 12 }}>{d.volume.toLocaleString()}</Text>
      <Text style={{ fontSize: 12, color: '#999', marginLeft: 8 }}>({d.pct})</Text>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Main Component
// ═══════════════════════════════════════════════════════════════════════════════

export default function SearchAnalyticsPage() {
  const [trendPeriod, setTrendPeriod] = useState<string>('Monthly');

  // ─── Trending Topics Table Columns ───────────────────────────────────────
  const topicColumns = [
    {
      title: '#',
      dataIndex: 'rank',
      key: 'rank',
      width: 48,
      render: (v: number) => <Text strong style={{ color: '#999', fontSize: 13 }}>{v}</Text>,
    },
    {
      title: 'Topic',
      dataIndex: 'topic',
      key: 'topic',
      render: (_: string, r: (typeof trendingTopics)[0]) => (
        <Space size={8}>
          <Text strong style={{ fontSize: 13 }}>{r.topic}</Text>
          <Tag
            style={{
              background: r.categoryColor + '14',
              color: r.categoryColor,
              border: 'none',
              fontSize: 11,
              lineHeight: '18px',
            }}
          >
            {r.category}
          </Tag>
        </Space>
      ),
    },
    {
      title: 'Volume',
      dataIndex: 'volume',
      key: 'volume',
      width: 90,
      render: (v: number) => <Text strong>{v.toLocaleString()}</Text>,
    },
    {
      title: 'WoW Change',
      dataIndex: 'change',
      key: 'change',
      width: 110,
      render: (v: number) => {
        const positive = v >= 0;
        return (
          <Space size={4} style={{ color: positive ? COLORS.success : COLORS.danger }}>
            {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            <Text strong style={{ color: positive ? COLORS.success : COLORS.danger, fontSize: 13 }}>
              {positive ? '+' : ''}{v}%
            </Text>
          </Space>
        );
      },
    },
  ];

  // ─── Content Gap Table Columns ───────────────────────────────────────────
  const gapColumns = [
    {
      title: 'Search Query',
      dataIndex: 'query',
      key: 'query',
      render: (v: string) => (
        <Text style={{ fontSize: 13, fontWeight: 500 }}>&ldquo;{v}&rdquo;</Text>
      ),
    },
    {
      title: 'Monthly Volume',
      dataIndex: 'volume',
      key: 'volume',
      width: 120,
      sorter: (a: any, b: any) => a.volume - b.volume,
      render: (v: number) => <Text strong>{v.toLocaleString()}</Text>,
    },
    {
      title: 'Trend',
      dataIndex: 'trend',
      key: 'trend',
      width: 90,
      render: (v: number) => (
        <Space size={4} style={{ color: COLORS.success }}>
          <ArrowUpRight size={14} />
          <Text style={{ color: COLORS.success, fontSize: 13 }}>+{v}%</Text>
        </Space>
      ),
    },
    {
      title: 'Impact',
      dataIndex: 'impact',
      key: 'impact',
      width: 80,
      render: (v: string) => {
        const colorMap: Record<string, string> = { High: COLORS.danger, Medium: COLORS.warning, Low: COLORS.primary };
        return (
          <Tag
            style={{
              background: (colorMap[v] || COLORS.primary) + '14',
              color: colorMap[v] || COLORS.primary,
              border: 'none',
              fontWeight: 600,
              fontSize: 11,
            }}
          >
            {v}
          </Tag>
        );
      },
    },
    {
      title: 'Suggested Action',
      dataIndex: 'action',
      key: 'action',
      render: (v: string) => <Text style={{ fontSize: 13, color: '#666' }}>{v}</Text>,
    },
  ];

  return (
    <div>
      {/* ────────── Section 1: KPI Cards ────────── */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Col xs={24} sm={12} md={6} key={kpi.title}>
              <Card
                variant="borderless"
                style={{
                  height: '100%',
                  borderLeft: `4px solid ${kpi.color}`,
                  borderRadius: 12,
                  boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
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
                      borderRadius: 10,
                      background: kpi.color + '14',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={18} color={kpi.color} />
                  </div>
                  <Text style={{ fontSize: 12.5, color: '#888' }}>{kpi.title}</Text>
                </div>
                <div style={{ whiteSpace: 'nowrap', marginBottom: 4 }}>
                  <Text strong style={{ fontSize: 26, lineHeight: 1 }}>{kpi.value}</Text>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, flexWrap: 'nowrap' }}>
                  <Text
                    style={{
                      fontSize: 12,
                      color: kpi.positive ? COLORS.success : COLORS.danger,
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {kpi.change}
                  </Text>
                  <Text style={{ fontSize: 11, color: '#bbb', whiteSpace: 'nowrap' }}>{kpi.changeLabel}</Text>
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* ────────── Section 2: Search Volume Trends ────────── */}
      <Card
        variant="borderless"
        style={{ borderRadius: 12, marginBottom: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
        styles={{ body: { padding: '24px' } }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <Title level={5} style={{ margin: 0 }}>Search Volume Trends</Title>
            <Text style={{ color: '#888', fontSize: 13 }}>
              Track search activity and discovery patterns over time
            </Text>
          </div>
          <Segmented
            options={['Daily', 'Weekly', 'Monthly']}
            value={trendPeriod}
            onChange={(v) => setTrendPeriod(v as string)}
            size="small"
          />
        </div>
        <ResponsiveContainer width="100%" height={340}>
          <ComposedChart data={trendDataMap[trendPeriod] || monthlyTrendData}>
            <defs>
              <linearGradient id="searchGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={COLORS.primary} stopOpacity={0.15} />
                <stop offset="100%" stopColor={COLORS.primary} stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11, fill: '#999' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#999' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              wrapperStyle={{ fontSize: 12, paddingTop: 12 }}
            />
            <Area
              type="monotone"
              dataKey="searches"
              name="Total Searches"
              stroke={COLORS.primary}
              strokeWidth={2}
              fill="url(#searchGrad)"
            />
            <Line
              type="monotone"
              dataKey="uniqueSearchers"
              name="Unique Searchers"
              stroke={COLORS.success}
              strokeWidth={2}
              dot={false}
            />
            <Bar
              dataKey="zeroResults"
              name="Zero-Result Queries"
              fill={COLORS.danger}
              opacity={0.4}
              barSize={18}
              radius={[3, 3, 0, 0]}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </Card>

      {/* ────────── Section 3: Trending Topics + Insights ────────── */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {/* LEFT — Trending Compliance Topics */}
        <Col xs={24} lg={14}>
          <Card
            variant="borderless"
            style={{ borderRadius: 12, height: '100%', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
            styles={{ body: { padding: '24px' } }}
          >
            <div style={{ marginBottom: 16 }}>
              <Title level={5} style={{ margin: 0 }}>Trending Compliance Topics</Title>
              <Text style={{ color: '#888', fontSize: 13 }}>
                What the industry is searching for &mdash; emerging regulatory concerns
              </Text>
            </div>
            <Table
              columns={topicColumns}
              dataSource={trendingTopics}
              rowKey="rank"
              pagination={false}
              size="small"
              style={{ fontSize: 13 }}
            />
          </Card>
        </Col>

        {/* RIGHT — Search Intelligence Insights */}
        <Col xs={24} lg={10}>
          <Card
            variant="borderless"
            style={{ borderRadius: 12, height: '100%', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
            styles={{ body: { padding: '24px' } }}
          >
            <div style={{ marginBottom: 20 }}>
              <Title level={5} style={{ margin: 0 }}>Search Intelligence Insights</Title>
              <Text style={{ color: '#888', fontSize: 13 }}>AI-powered analysis of search patterns</Text>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {insights.map((ins, idx) => {
                const InsIcon = ins.icon;
                return (
                  <div
                    key={idx}
                    style={{
                      borderLeft: `4px solid ${ins.borderColor}`,
                      borderRadius: 8,
                      padding: '16px 20px',
                      background: '#FAFAFA',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                      <Tag
                        style={{
                          background: ins.categoryBg,
                          color: ins.categoryText,
                          border: 'none',
                          fontWeight: 600,
                          fontSize: 11,
                        }}
                      >
                        <Space size={4}>
                          <InsIcon size={12} />
                          {ins.category}
                        </Space>
                      </Tag>
                    </div>
                    <Text strong style={{ fontSize: 13, display: 'block', lineHeight: 1.6 }}>
                      {ins.text}
                    </Text>
                    <Text style={{ fontSize: 11, color: '#bbb', marginTop: 8, display: 'block' }}>
                      {ins.time}
                    </Text>
                  </div>
                );
              })}
            </div>
          </Card>
        </Col>
      </Row>

      {/* ────────── Section 4: Content Gap Analysis ────────── */}
      <Card
        variant="borderless"
        style={{ borderRadius: 12, marginBottom: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
        styles={{ body: { padding: '24px' } }}
      >
        <div style={{ marginBottom: 16 }}>
          <Title level={5} style={{ margin: 0 }}>Content Gap Analysis</Title>
          <Text style={{ color: '#888', fontSize: 13 }}>
            High-demand searches with no results &mdash; opportunities to create valuable content
          </Text>
        </div>
        <Table
          columns={gapColumns}
          dataSource={contentGapData}
          rowKey="key"
          pagination={false}
          size="small"
          style={{ fontSize: 13 }}
        />
      </Card>

      {/* ────────── Section 5: Search by Region ────────── */}
      <Card
        variant="borderless"
        style={{ borderRadius: 12, marginBottom: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
        styles={{ body: { padding: '24px' } }}
      >
        <div style={{ marginBottom: 20 }}>
          <Title level={5} style={{ margin: 0 }}>Search Activity by Region</Title>
          <Text style={{ color: '#888', fontSize: 13 }}>
            Geographic distribution of search demand
          </Text>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={regionData} layout="vertical" margin={{ left: 20, right: 40, top: 5, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fontSize: 11, fill: '#999' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v: number) => v.toLocaleString()}
            />
            <YAxis
              type="category"
              dataKey="region"
              tick={{ fontSize: 12, fill: '#666', fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
              width={90}
            />
            <Tooltip content={<RegionTooltip />} />
            <Bar
              dataKey="volume"
              name="Search Volume"
              radius={[0, 6, 6, 0]}
              barSize={28}
              label={{ position: 'right', fontSize: 11, fill: '#999', formatter: (v: number) => `${v.toLocaleString()}` }}
            >
              {regionData.map((entry, index) => (
                <Cell key={index} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {/* AI Insight Box */}
        <div
          style={{
            marginTop: 20,
            padding: '14px 20px',
            background: COLORS.primary + '08',
            borderRadius: 10,
            borderLeft: `4px solid ${COLORS.primary}`,
            display: 'flex',
            alignItems: 'flex-start',
            gap: 12,
          }}
        >
          <Lightbulb size={18} color={COLORS.primary} style={{ marginTop: 2, flexShrink: 0 }} />
          <Text style={{ fontSize: 13, color: '#555', lineHeight: 1.6 }}>
            <Text strong>AI Insight:</Text> Midwest leads search volume by 33% &mdash; driven by recent
            state-level regulatory changes in Ohio and Illinois.
          </Text>
        </div>
      </Card>
    </div>
  );
}
