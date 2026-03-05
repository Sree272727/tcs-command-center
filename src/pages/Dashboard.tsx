import { useState, useEffect } from 'react';
import { Card, Row, Col, Tag, Typography, Button } from 'antd';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from 'recharts';
import {
  Building2,
  Users,
  HeartPulse,
  Layers,
  TrendingUp,
  AlertTriangle,
  MapPin,
  Lightbulb,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  AlertCircle,
  Info,
} from 'lucide-react';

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

const CHART_TOOLTIP_STYLE = {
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
  const width = 80;
  const height = 28;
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
        <linearGradient
          id={`spark-${color.replace('#', '')}`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor={color} stopOpacity={0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0.02} />
        </linearGradient>
      </defs>
      <polygon
        points={areaPoints}
        fill={`url(#spark-${color.replace('#', '')})`}
      />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── Mock Data ───────────────────────────────────────────────────────────────

const kpiCards = [
  {
    title: 'Active Organizations',
    value: '284',
    change: 12.3,
    changeLabel: 'vs last month',
    color: COLORS.primary,
    icon: Building2,
    sparkData: [180, 200, 195, 220, 240, 252, 260, 268, 275, 284],
  },
  {
    title: 'Active Users',
    value: '3,847',
    change: 8.7,
    changeLabel: 'vs last month',
    color: COLORS.success,
    icon: Users,
    sparkData: [2800, 3000, 3100, 3200, 3350, 3500, 3600, 3700, 3780, 3847],
  },
  {
    title: 'Avg Customer Health Score',
    value: '78/100',
    change: 3.2,
    changeLabel: 'pts vs last month',
    color: COLORS.purple,
    icon: HeartPulse,
    sparkData: [65, 68, 70, 71, 72, 73, 74, 75, 76, 78],
  },
  {
    title: 'Feature Adoption Rate',
    value: '72%',
    change: 5.1,
    changeLabel: 'vs last month',
    color: COLORS.warning,
    icon: Layers,
    sparkData: [50, 52, 55, 58, 60, 62, 65, 67, 70, 72],
  },
];

const aiInsights = [
  {
    category: 'Search Intelligence',
    text: 'Survey readiness queries increased 38% this month, particularly around infection control and medication errors.',
    icon: TrendingUp,
    color: COLORS.primary,
    time: '2 hours ago',
  },
  {
    category: 'Customer Alert',
    text: "3 Enterprise customers haven't logged in for 15+ days \u2014 potential churn risk requiring immediate outreach.",
    icon: AlertTriangle,
    color: COLORS.danger,
    time: 'Today',
  },
  {
    category: 'Regional Pattern',
    text: 'Organizations in the Midwest region are generating 2.5x more Plan of Correction drafts than average.',
    icon: MapPin,
    color: COLORS.purple,
    time: '5 hours ago',
  },
  {
    category: 'Feature Insight',
    text: 'AI Chat adoption jumped 28% after the latest compliance update release. Consider promoting this feature.',
    icon: Lightbulb,
    color: COLORS.warning,
    time: 'Today',
  },
];

const healthData = [
  { name: 'Power Users', value: 38, count: 108, color: COLORS.success },
  { name: 'Regular', value: 32, count: 91, color: COLORS.primary },
  { name: 'Light', value: 18, count: 51, color: COLORS.warning },
  { name: 'At Risk', value: 12, count: 34, color: COLORS.danger },
];

const featureData = [
  { name: 'AI Search', value: 42, color: COLORS.primary },
  { name: 'Plan of Correction', value: 28, color: COLORS.success },
  { name: 'Document Library', value: 18, color: COLORS.warning },
  { name: 'AI Chat', value: 12, color: COLORS.purple },
];

const trendingTopics = [
  {
    rank: 1,
    topic: 'Infection Control (F-Tag 880)',
    queries: 2840,
    change: 38,
    sparkData: [1200, 1400, 1600, 1900, 2100, 2300, 2500, 2700, 2840],
  },
  {
    rank: 2,
    topic: 'Medication Management',
    queries: 2120,
    change: 22,
    sparkData: [1200, 1300, 1400, 1500, 1600, 1750, 1900, 2000, 2120],
  },
  {
    rank: 3,
    topic: 'Resident Rights & Dignity',
    queries: 1890,
    change: 15,
    sparkData: [1200, 1300, 1350, 1400, 1500, 1600, 1700, 1800, 1890],
  },
  {
    rank: 4,
    topic: 'Emergency Preparedness',
    queries: 1650,
    change: 45,
    sparkData: [600, 700, 850, 950, 1100, 1250, 1400, 1550, 1650],
  },
  {
    rank: 5,
    topic: 'Staff Training Requirements',
    queries: 1420,
    change: -8,
    sparkData: [1600, 1580, 1550, 1540, 1520, 1500, 1480, 1450, 1420],
  },
  {
    rank: 6,
    topic: 'Abuse Prevention',
    queries: 1280,
    change: 12,
    sparkData: [900, 950, 1000, 1050, 1100, 1150, 1200, 1250, 1280],
  },
  {
    rank: 7,
    topic: 'Quality Assessment & Assurance',
    queries: 1150,
    change: 5,
    sparkData: [1050, 1060, 1070, 1080, 1090, 1100, 1120, 1140, 1150],
  },
  {
    rank: 8,
    topic: 'Dietary Services',
    queries: 980,
    change: 18,
    sparkData: [600, 650, 700, 750, 800, 850, 900, 950, 980],
  },
];

const actionItems = [
  {
    severity: 'Critical' as const,
    color: COLORS.danger,
    icon: AlertCircle,
    text: '3 Enterprise customers inactive 15+ days \u2014 Risk of churn',
    action: 'View Customers',
  },
  {
    severity: 'Warning' as const,
    color: COLORS.orange,
    icon: AlertTriangle,
    text: 'Document Downloads declining 18% MoM \u2014 Investigate cause',
    action: 'View Feature',
  },
  {
    severity: 'Warning' as const,
    color: COLORS.orange,
    icon: AlertTriangle,
    text: '5 zero-result search queries trending \u2014 Content gaps detected',
    action: 'View Gaps',
  },
  {
    severity: 'Info' as const,
    color: COLORS.primary,
    icon: Info,
    text: 'Survey Risk Analysis adoption up 62% \u2014 Consider for upsell',
    action: 'View Details',
  },
];

// ─── Custom Pie Label (center text) ──────────────────────────────────────────
function PieCenterLabel({
  viewBox,
  value,
}: {
  viewBox?: { cx: number; cy: number };
  value: string;
}) {
  if (!viewBox) return null;
  const { cx, cy } = viewBox;
  return (
    <g>
      <text
        x={cx}
        y={cy - 6}
        textAnchor="middle"
        dominantBaseline="central"
        style={{ fontSize: 28, fontWeight: 700, fill: '#1a1a2e' }}
      >
        {value}
      </text>
      <text
        x={cx}
        y={cy + 18}
        textAnchor="middle"
        dominantBaseline="central"
        style={{ fontSize: 12, fill: '#999' }}
      >
        Total Orgs
      </text>
    </g>
  );
}

// ─── Dashboard Component ─────────────────────────────────────────────────────
export default function Dashboard() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const severityTagColor = (severity: 'Critical' | 'Warning' | 'Info') => {
    switch (severity) {
      case 'Critical':
        return 'error';
      case 'Warning':
        return 'warning';
      case 'Info':
        return 'processing';
    }
  };

  return (
    <div
      style={{
        opacity: mounted ? 1 : 0,
        transition: 'opacity 0.3s ease-in',
      }}
    >
      {/* ── Section 1: KPI Strip ───────────────────────────────────────── */}
      <Row gutter={[16, 16]}>
        {kpiCards.map((kpi) => {
          const IconComp = kpi.icon;
          const isPositive = kpi.change >= 0;
          return (
            <Col xs={24} sm={12} lg={6} key={kpi.title}>
              <Card
                variant="borderless"
                style={{ height: '100%', overflow: 'hidden' }}
                styles={{
                  body: {
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    borderLeft: `4px solid ${kpi.color}`,
                    borderRadius: 8,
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
                    <IconComp size={18} color={kpi.color} />
                  </div>
                  <Text type="secondary" style={{ fontSize: 12.5, fontWeight: 500 }}>
                    {kpi.title}
                  </Text>
                </div>
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 700,
                    color: '#1a1a2e',
                    lineHeight: 1.2,
                    marginBottom: 6,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {kpi.value}
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, flexWrap: 'nowrap' }}>
                  {isPositive ? (
                    <ArrowUpRight size={14} color={COLORS.success} />
                  ) : (
                    <ArrowDownRight size={14} color={COLORS.danger} />
                  )}
                  <Text
                    style={{
                      fontSize: 12,
                      color: isPositive ? COLORS.success : COLORS.danger,
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {isPositive ? '+' : ''}{kpi.change}%
                  </Text>
                  <Text type="secondary" style={{ fontSize: 11, marginLeft: 2, whiteSpace: 'nowrap' }}>
                    {kpi.changeLabel}
                  </Text>
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>

      <div style={{ height: 20 }} />

      {/* ── Section 2: AI Insights Ticker ──────────────────────────────── */}
      <Card
        variant="borderless"
        styles={{ body: { padding: '20px 24px' } }}
      >
        <div style={{ marginBottom: 16 }}>
          <Title level={5} style={{ margin: 0 }}>
            AI Insights
          </Title>
          <Text type="secondary" style={{ fontSize: 13 }}>
            System-generated intelligence from your platform data
          </Text>
        </div>
        <Row gutter={[16, 16]}>
          {aiInsights.map((insight, idx) => {
            const IconComp = insight.icon;
            return (
              <Col xs={24} sm={12} lg={6} key={idx}>
                <div
                  style={{
                    borderLeft: `4px solid ${insight.color}`,
                    background: '#fafafa',
                    borderRadius: 8,
                    padding: '16px 16px 14px 16px',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div style={{ marginBottom: 10 }}>
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 6,
                        background: `${insight.color}14`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 8,
                      }}
                    >
                      <IconComp size={16} color={insight.color} />
                    </div>
                    <Tag
                      color={insight.color}
                      style={{
                        fontSize: 11,
                        borderRadius: 4,
                        border: 'none',
                        fontWeight: 500,
                      }}
                    >
                      {insight.category}
                    </Tag>
                  </div>
                  <Text
                    strong
                    style={{
                      fontSize: 13,
                      lineHeight: 1.5,
                      flex: 1,
                      display: 'block',
                      marginBottom: 10,
                    }}
                  >
                    {insight.text}
                  </Text>
                  <Text
                    type="secondary"
                    style={{ fontSize: 11 }}
                  >
                    {insight.time}
                  </Text>
                </div>
              </Col>
            );
          })}
        </Row>
      </Card>

      <div style={{ height: 20 }} />

      {/* ── Section 3: Health Snapshot + Top Features ───────────────────── */}
      <Row gutter={[16, 16]}>
        {/* Customer Health Snapshot */}
        <Col xs={24} lg={14}>
          <Card
            variant="borderless"
            styles={{ body: { padding: '20px 24px' } }}
          >
            <Title level={5} style={{ margin: 0, marginBottom: 20 }}>
              Customer Health Snapshot
            </Title>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
              <div style={{ width: 220, height: 220, flexShrink: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={healthData}
                      cx="50%"
                      cy="50%"
                      innerRadius="55%"
                      outerRadius="75%"
                      dataKey="value"
                      startAngle={90}
                      endAngle={-270}
                      strokeWidth={0}
                    >
                      {healthData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                      <LabelList
                        content={
                          <PieCenterLabel value="284" />
                        }
                        position="center"
                      />
                    </Pie>
                    <Tooltip
                      contentStyle={CHART_TOOLTIP_STYLE}
                      formatter={(value: number, name: string) => [
                        `${value}%`,
                        name,
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{ flex: 1, minWidth: 200 }}>
                {healthData.map((item) => (
                  <div
                    key={item.name}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 0',
                      borderBottom: '1px solid #f5f5f5',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <div
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: '50%',
                          background: item.color,
                        }}
                      />
                      <Text style={{ fontSize: 13, fontWeight: 500 }}>
                        {item.name}
                      </Text>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <Text strong style={{ fontSize: 14 }}>
                        {item.value}%
                      </Text>
                      <Text
                        type="secondary"
                        style={{ fontSize: 12, minWidth: 60 }}
                      >
                        {item.count} orgs
                      </Text>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </Col>

        {/* Top Features at a Glance */}
        <Col xs={24} lg={10}>
          <Card
            variant="borderless"
            styles={{ body: { padding: '20px 24px' } }}
          >
            <Title level={5} style={{ margin: 0, marginBottom: 20 }}>
              Top Features at a Glance
            </Title>
            <div style={{ width: '100%', height: 220 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={featureData}
                  layout="vertical"
                  margin={{ top: 0, right: 40, bottom: 0, left: 10 }}
                  barSize={24}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#f0f0f0"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    tick={{ fontSize: 11, fill: '#999' }}
                    axisLine={false}
                    tickLine={false}
                    domain={[0, 50]}
                    tickFormatter={(v: number) => `${v}%`}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    tick={{ fontSize: 12, fill: '#555' }}
                    axisLine={false}
                    tickLine={false}
                    width={120}
                  />
                  <Tooltip
                    contentStyle={CHART_TOOLTIP_STYLE}
                    formatter={(value: number) => [`${value}%`, 'Usage']}
                    cursor={{ fill: 'rgba(0,0,0,0.03)' }}
                  />
                  <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                    {featureData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                    <LabelList
                      dataKey="value"
                      position="right"
                      formatter={(v: number) => `${v}%`}
                      style={{ fontSize: 12, fontWeight: 600, fill: '#555' }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
      </Row>

      <div style={{ height: 20 }} />

      {/* ── Section 4: Trending Topics + Action Items ───────────────────── */}
      <Row gutter={[16, 16]}>
        {/* Trending Compliance Topics */}
        <Col xs={24} lg={14}>
          <Card
            variant="borderless"
            styles={{ body: { padding: '20px 24px' } }}
          >
            <Title level={5} style={{ margin: 0, marginBottom: 16 }}>
              Trending Compliance Topics
            </Title>
            <div>
              {/* Header row */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '32px 1fr 100px 80px 90px',
                  gap: 8,
                  padding: '8px 0',
                  borderBottom: '2px solid #f0f0f0',
                  alignItems: 'center',
                }}
              >
                <Text
                  type="secondary"
                  style={{ fontSize: 11, fontWeight: 600 }}
                >
                  #
                </Text>
                <Text
                  type="secondary"
                  style={{ fontSize: 11, fontWeight: 600 }}
                >
                  TOPIC
                </Text>
                <Text
                  type="secondary"
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    textAlign: 'right',
                  }}
                >
                  QUERIES
                </Text>
                <Text
                  type="secondary"
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    textAlign: 'right',
                  }}
                >
                  WoW
                </Text>
                <Text
                  type="secondary"
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    textAlign: 'right',
                  }}
                >
                  TREND
                </Text>
              </div>

              {trendingTopics.map((topic) => {
                const isPositive = topic.change >= 0;
                const trendColor = isPositive ? COLORS.success : COLORS.danger;
                return (
                  <div
                    key={topic.rank}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '32px 1fr 100px 80px 90px',
                      gap: 8,
                      padding: '10px 0',
                      borderBottom: '1px solid #f5f5f5',
                      alignItems: 'center',
                    }}
                  >
                    <Text
                      strong
                      style={{ fontSize: 13, color: '#bbb' }}
                    >
                      {topic.rank}
                    </Text>
                    <Text
                      style={{ fontSize: 13, fontWeight: 500 }}
                    >
                      {topic.topic}
                    </Text>
                    <Text
                      style={{
                        fontSize: 13,
                        textAlign: 'right',
                        fontWeight: 600,
                      }}
                    >
                      {topic.queries.toLocaleString()}
                    </Text>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        gap: 2,
                      }}
                    >
                      {isPositive ? (
                        <ArrowUpRight size={13} color={trendColor} />
                      ) : (
                        <ArrowDownRight size={13} color={trendColor} />
                      )}
                      <Text
                        style={{
                          fontSize: 12,
                          fontWeight: 600,
                          color: trendColor,
                        }}
                      >
                        {isPositive ? '+' : ''}
                        {topic.change}%
                      </Text>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'flex-end',
                      }}
                    >
                      <Sparkline
                        data={topic.sparkData}
                        color={trendColor}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </Col>

        {/* Action Items */}
        <Col xs={24} lg={10}>
          <Card
            variant="borderless"
            styles={{ body: { padding: '20px 24px' } }}
          >
            <Title level={5} style={{ margin: 0, marginBottom: 16 }}>
              Action Items
            </Title>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {actionItems.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <div
                    key={idx}
                    style={{
                      borderLeft: `4px solid ${item.color}`,
                      background: '#fafafa',
                      borderRadius: 8,
                      padding: '14px 16px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 6,
                        background: `${item.color}14`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: 1,
                      }}
                    >
                      <IconComp size={14} color={item.color} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ marginBottom: 6 }}>
                        <Tag
                          color={severityTagColor(item.severity)}
                          style={{
                            fontSize: 11,
                            borderRadius: 4,
                            fontWeight: 600,
                          }}
                        >
                          {item.severity.toUpperCase()}
                        </Tag>
                      </div>
                      <Text style={{ fontSize: 13, display: 'block', marginBottom: 8 }}>
                        {item.text}
                      </Text>
                      <Button
                        type="link"
                        size="small"
                        style={{
                          padding: 0,
                          fontSize: 12,
                          fontWeight: 600,
                          color: item.color,
                          height: 'auto',
                        }}
                      >
                        {item.action}
                        <ChevronRight size={12} style={{ marginLeft: 2 }} />
                      </Button>
                    </div>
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
