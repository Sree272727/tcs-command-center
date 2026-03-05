import { Card, Row, Col, Typography, Tag, Table, Progress } from 'antd';
import {
  Building2,
  HeartPulse,
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Trophy,
  Users,
  Zap,
  GraduationCap,
  Target,
  ShieldAlert,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import type { ColumnsType } from 'antd/es/table';

const { Text } = Typography;

// ─── HEALTH SPECTRUM DATA ────────────────────────────────────
const allOrgs = [
  { name: 'ABC Health Systems', score: 95, users: 145, aiQueries: 4280, features: 7, tier: 'Subscriber – Full' },
  { name: 'Trinity Healthcare', score: 92, users: 112, aiQueries: 3890, features: 7, tier: 'Subscriber – Full' },
  { name: 'Golden Oaks Care', score: 88, users: 98, aiQueries: 3240, features: 6, tier: 'Subscriber – Frontline' },
  { name: 'Sunrise Senior Living', score: 86, users: 86, aiQueries: 2980, features: 6, tier: 'Subscriber – Frontline' },
  { name: 'Pacific Care Group', score: 84, users: 78, aiQueries: 2650, features: 5, tier: 'Subscriber – Basic + T&T' },
  { name: 'Harmony Health', score: 82, users: 70, aiQueries: 2340, features: 5, tier: 'Subscriber – Basic + P&P' },
  { name: 'Midwest Assisted', score: 76, users: 45, aiQueries: 1560, features: 4, tier: 'Subscriber – Basic' },
  { name: 'Lakeside Care', score: 74, users: 42, aiQueries: 1380, features: 3, tier: 'Subscriber – Café + P&P' },
  { name: 'Valley Health Partners', score: 72, users: 38, aiQueries: 1200, features: 3, tier: 'Subscriber – Café + T&T' },
  { name: 'Crestview Living', score: 70, users: 35, aiQueries: 1050, features: 3, tier: 'Subscriber – Basic + P&P' },
  { name: 'Heritage Health', score: 65, users: 33, aiQueries: 920, features: 3, tier: 'Subscriber – Basic' },
  { name: 'Summit Care', score: 58, users: 30, aiQueries: 680, features: 2, tier: 'Subscriber – Café + T&T' },
  { name: 'Riverside Senior', score: 55, users: 28, aiQueries: 540, features: 2, tier: 'Subscriber – Basic' },
  { name: 'Prairie Health', score: 42, users: 18, aiQueries: 280, features: 1, tier: 'Subscriber – Café + P&P' },
  { name: 'Oakwood Living', score: 45, users: 15, aiQueries: 220, features: 1, tier: 'Subscriber – Basic' },
  { name: 'Maple Grove Care', score: 38, users: 12, aiQueries: 160, features: 1, tier: 'Subscriber – Café + T&T' },
  { name: 'Cedar Falls Health', score: 48, users: 10, aiQueries: 120, features: 1, tier: 'Subscriber – Basic' },
  { name: 'Blue Ridge Care', score: 28, users: 8, aiQueries: 40, features: 1, tier: 'Subscriber – Basic' },
  { name: 'Pinecrest Health', score: 22, users: 5, aiQueries: 12, features: 0, tier: 'Subscriber – Café + P&P' },
  { name: 'Mountain View LLC', score: 18, users: 3, aiQueries: 5, features: 0, tier: 'Subscriber – Basic' },
];

const champions = allOrgs.slice(0, 5);
const watchList = [...allOrgs].sort((a, b) => a.score - b.score).slice(0, 5).reverse();

// ─── DONUT CHART DATA ───────────────────────────────────────
const featureAdoptionData = [
  { name: '7/7 Features', value: 2, color: '#10B981' },
  { name: '5–6 Features', value: 4, color: '#3B82F6' },
  { name: '3–4 Features', value: 5, color: '#8B5CF6' },
  { name: '1–2 Features', value: 6, color: '#F59E0B' },
  { name: '0 Features', value: 3, color: '#EF4444' },
];

const riskDistributionData = [
  { name: 'Healthy', value: 10, color: '#10B981' },
  { name: 'Moderate', value: 4, color: '#3B82F6' },
  { name: 'At Risk', value: 3, color: '#F59E0B' },
  { name: 'Critical', value: 3, color: '#EF4444' },
];

// ─── TOP SUBSCRIBER DATA ────────────────────────────────────
interface TopOrgRow {
  key: string;
  rank: number;
  name: string;
  industry: string;
  healthScore: number;
  activeUsers: number;
  aiQueries: number;
  queryTrend: number;
  featuresUsed: number;
  totalFeatures: number;
  sessions: number;
  tier: string;
  sparkline: number[];
}

const topOrgData: TopOrgRow[] = [
  { key: '1', rank: 1, name: 'ABC Health Systems', industry: 'Healthcare', healthScore: 95, activeUsers: 145, aiQueries: 4280, queryTrend: 12, featuresUsed: 7, totalFeatures: 7, sessions: 3420, tier: 'Subscriber – Full', sparkline: [60, 68, 74, 80, 88, 95] },
  { key: '2', rank: 2, name: 'Trinity Healthcare', industry: 'Healthcare', healthScore: 92, activeUsers: 112, aiQueries: 3890, queryTrend: 8, featuresUsed: 7, totalFeatures: 7, sessions: 2980, tier: 'Subscriber – Full', sparkline: [58, 65, 72, 78, 85, 92] },
  { key: '3', rank: 3, name: 'Golden Oaks Care', industry: 'Senior Living', healthScore: 88, activeUsers: 98, aiQueries: 3240, queryTrend: 15, featuresUsed: 6, totalFeatures: 7, sessions: 2650, tier: 'Subscriber – Frontline', sparkline: [52, 60, 68, 75, 82, 88] },
  { key: '4', rank: 4, name: 'Sunrise Senior Living', industry: 'Senior Living', healthScore: 86, activeUsers: 86, aiQueries: 2980, queryTrend: 5, featuresUsed: 6, totalFeatures: 7, sessions: 2340, tier: 'Subscriber – Frontline', sparkline: [70, 74, 78, 80, 83, 86] },
  { key: '5', rank: 5, name: 'Pacific Care Group', industry: 'Healthcare', healthScore: 84, activeUsers: 78, aiQueries: 2650, queryTrend: 18, featuresUsed: 5, totalFeatures: 7, sessions: 2100, tier: 'Subscriber – Basic + T&T', sparkline: [48, 56, 64, 72, 78, 84] },
  { key: '6', rank: 6, name: 'Harmony Health', industry: 'Healthcare', healthScore: 82, activeUsers: 70, aiQueries: 2340, queryTrend: 3, featuresUsed: 5, totalFeatures: 7, sessions: 1890, tier: 'Subscriber – Basic + P&P', sparkline: [68, 72, 75, 78, 80, 82] },
  { key: '7', rank: 7, name: 'Midwest Assisted', industry: 'Assisted Living', healthScore: 76, activeUsers: 45, aiQueries: 1560, queryTrend: -2, featuresUsed: 4, totalFeatures: 7, sessions: 1240, tier: 'Subscriber – Basic', sparkline: [80, 78, 77, 76, 76, 76] },
  { key: '8', rank: 8, name: 'Lakeside Care', industry: 'Senior Living', healthScore: 74, activeUsers: 42, aiQueries: 1380, queryTrend: 7, featuresUsed: 3, totalFeatures: 7, sessions: 1100, tier: 'Subscriber – Café + P&P', sparkline: [60, 64, 66, 69, 72, 74] },
  { key: '9', rank: 9, name: 'Valley Health Partners', industry: 'Healthcare', healthScore: 72, activeUsers: 38, aiQueries: 1200, queryTrend: 4, featuresUsed: 3, totalFeatures: 7, sessions: 980, tier: 'Subscriber – Café + T&T', sparkline: [58, 62, 65, 68, 70, 72] },
  { key: '10', rank: 10, name: 'Crestview Living', industry: 'Senior Living', healthScore: 70, activeUsers: 35, aiQueries: 1050, queryTrend: -5, featuresUsed: 3, totalFeatures: 7, sessions: 870, tier: 'Subscriber – Basic + P&P', sparkline: [78, 76, 74, 73, 71, 70] },
];

// ─── AT-RISK DATA ───────────────────────────────────────────
interface AtRiskRow {
  key: string;
  name: string;
  healthScore: number;
  lastActiveDays: number;
  featuresUsed: number;
  totalFeatures: number;
  riskLevel: 'Critical' | 'High' | 'Medium';
  action: string;
  sparkline: number[];
}

const atRiskData: AtRiskRow[] = [
  { key: '1', name: 'Blue Ridge Care', healthScore: 28, lastActiveDays: 45, featuresUsed: 1, totalFeatures: 7, riskLevel: 'Critical', action: 'Immediate outreach \u2014 no login 45 days', sparkline: [65, 52, 40, 32, 28, 28] },
  { key: '2', name: 'Pinecrest Health', healthScore: 22, lastActiveDays: 38, featuresUsed: 0, totalFeatures: 7, riskLevel: 'Critical', action: 'Emergency call \u2014 subscription renewal in 2 weeks', sparkline: [58, 45, 35, 28, 24, 22] },
  { key: '3', name: 'Mountain View LLC', healthScore: 18, lastActiveDays: 52, featuresUsed: 0, totalFeatures: 7, riskLevel: 'Critical', action: 'Account review \u2014 likely to churn', sparkline: [55, 42, 30, 22, 18, 18] },
  { key: '4', name: 'Prairie Health', healthScore: 42, lastActiveDays: 18, featuresUsed: 1, totalFeatures: 7, riskLevel: 'High', action: 'Schedule training session \u2014 only using Document Library', sparkline: [60, 55, 50, 48, 44, 42] },
  { key: '5', name: 'Oakwood Living', healthScore: 45, lastActiveDays: 15, featuresUsed: 1, totalFeatures: 7, riskLevel: 'High', action: 'Feature demo \u2014 introduce AI Search', sparkline: [62, 58, 54, 50, 48, 45] },
  { key: '6', name: 'Cedar Falls Health', healthScore: 48, lastActiveDays: 12, featuresUsed: 1, totalFeatures: 7, riskLevel: 'Medium', action: 'Send usage tips \u2014 underutilizing platform', sparkline: [58, 55, 52, 50, 49, 48] },
];

// ─── ENGAGEMENT TREND DATA ──────────────────────────────────
const engagementTrendData = [
  { month: 'Oct', powerUsers: 28, regular: 35, light: 22, atRisk: 15 },
  { month: 'Nov', powerUsers: 30, regular: 34, light: 21, atRisk: 15 },
  { month: 'Dec', powerUsers: 32, regular: 33, light: 20, atRisk: 15 },
  { month: 'Jan', powerUsers: 34, regular: 33, light: 19, atRisk: 14 },
  { month: 'Feb', powerUsers: 36, regular: 32, light: 19, atRisk: 13 },
  { month: 'Mar', powerUsers: 38, regular: 32, light: 18, atRisk: 12 },
];

// ─── KPI CARDS DATA ─────────────────────────────────────────
const kpiCards = [
  {
    title: 'Total Organizations',
    value: 284,
    change: '+12 new this quarter',
    icon: Building2,
    color: '#3B82F6',
    changePositive: true,
  },
  {
    title: 'Avg Health Score',
    value: '78',
    suffix: '/100',
    change: '+3.2 pts vs last month',
    icon: HeartPulse,
    color: '#10B981',
    changePositive: true,
  },
  {
    title: 'At-Risk Accounts',
    value: 12,
    change: '-2 vs last month',
    icon: AlertTriangle,
    color: '#EF4444',
    changePositive: true,
  },
  {
    title: 'Upsell-Ready',
    value: 24,
    change: '+6 identified this month',
    icon: TrendingUp,
    color: '#8B5CF6',
    changePositive: true,
  },
];

// ─── SPARKLINE COMPONENT ────────────────────────────────────
function MiniSparkline({ data, color, width = 80, height = 24 }: { data: number[]; color: string; width?: number; height?: number }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data
    .map((v, i) => {
      const px = (i / (data.length - 1)) * width;
      const py = height - ((v - min) / range) * (height - 4) - 2;
      return `${px},${py}`;
    })
    .join(' ');

  return (
    <svg width={width} height={height} style={{ display: 'block' }}>
      <polyline points={points} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── DONUT CENTER LABEL ─────────────────────────────────────
function DonutCenterLabel({ viewBox, label, value }: { viewBox?: any; label: string; value: string }) {
  const { cx, cy } = viewBox || {};
  return (
    <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central">
      <tspan x={cx} dy="-8" fontSize={22} fontWeight={700} fill="#1F2937">{value}</tspan>
      <tspan x={cx} dy="22" fontSize={11} fill="#9CA3AF">{label}</tspan>
    </text>
  );
}

// ─── MAIN PAGE COMPONENT ────────────────────────────────────
export default function UserInsightsPage() {

  // ─── TOP SUBSCRIBER COLUMNS ────────────────────────────────
  const topOrgColumns: ColumnsType<TopOrgRow> = [
    {
      title: '#',
      dataIndex: 'rank',
      key: 'rank',
      width: 50,
      render: (val: number) => <Text strong style={{ fontSize: 14, color: '#999' }}>{val}</Text>,
    },
    {
      title: 'Organization',
      key: 'org',
      width: '18%',
      render: (_: unknown, record: TopOrgRow) => (
        <div>
          <Text strong style={{ fontSize: 13 }}>{record.name}</Text>
          <br />
          <Tag style={{ fontSize: 11, marginTop: 2 }}>{record.industry}</Tag>
        </div>
      ),
    },
    {
      title: 'Active Users',
      dataIndex: 'activeUsers',
      key: 'activeUsers',
      width: 100,
      sorter: (a: TopOrgRow, b: TopOrgRow) => a.activeUsers - b.activeUsers,
      render: (val: number) => <Text strong>{val.toLocaleString()}</Text>,
    },
    {
      title: 'AI Queries/mo',
      key: 'aiQueries',
      width: 140,
      sorter: (a: TopOrgRow, b: TopOrgRow) => a.aiQueries - b.aiQueries,
      render: (_: unknown, record: TopOrgRow) => {
        const isUp = record.queryTrend > 0;
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Text strong>{record.aiQueries.toLocaleString()}</Text>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 12, fontWeight: 600, color: isUp ? '#10B981' : '#EF4444' }}>
              {isUp ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
              {Math.abs(record.queryTrend)}%
            </span>
          </div>
        );
      },
    },
    {
      title: 'Features Used',
      key: 'features',
      width: 120,
      render: (_: unknown, record: TopOrgRow) => (
        <div>
          <Text style={{ fontSize: 12 }}>{record.featuresUsed}/{record.totalFeatures}</Text>
          <Progress
            percent={Math.round((record.featuresUsed / record.totalFeatures) * 100)}
            size="small"
            strokeColor={record.featuresUsed >= 5 ? '#10B981' : record.featuresUsed >= 3 ? '#3B82F6' : '#F59E0B'}
            showInfo={false}
            style={{ marginTop: 2 }}
          />
        </div>
      ),
    },
    {
      title: 'Sessions/mo',
      dataIndex: 'sessions',
      key: 'sessions',
      width: 100,
      sorter: (a: TopOrgRow, b: TopOrgRow) => a.sessions - b.sessions,
      render: (val: number) => <Text>{val.toLocaleString()}</Text>,
    },
    {
      title: 'Tier',
      dataIndex: 'tier',
      key: 'tier',
      width: 180,
      render: (val: string) => {
        const colorMap: Record<string, string> = {
          'Subscriber – Full': 'purple',
          'Subscriber – Frontline': 'blue',
          'Subscriber – Basic': 'cyan',
          'Subscriber – Basic + T&T': 'geekblue',
          'Subscriber – Basic + P&P': 'green',
          'Subscriber – Café + P&P': 'orange',
          'Subscriber – Café + T&T': 'gold',
        };
        return <Tag color={colorMap[val] || 'default'} style={{ fontSize: 11 }}>{val}</Tag>;
      },
    },
    {
      title: 'Trend',
      key: 'trend',
      width: 100,
      render: (_: unknown, record: TopOrgRow) => {
        const last = record.sparkline[record.sparkline.length - 1];
        const first = record.sparkline[0];
        const color = last >= first ? '#10B981' : '#EF4444';
        return <MiniSparkline data={record.sparkline} color={color} />;
      },
    },
  ];

  // ─── AT-RISK COLUMNS ──────────────────────────────────────
  const atRiskColumns: ColumnsType<AtRiskRow> = [
    {
      title: 'Organization',
      dataIndex: 'name',
      key: 'name',
      render: (val: string) => <Text strong style={{ fontSize: 13 }}>{val}</Text>,
    },
    {
      title: 'Last Active',
      dataIndex: 'lastActiveDays',
      key: 'lastActive',
      sorter: (a: AtRiskRow, b: AtRiskRow) => a.lastActiveDays - b.lastActiveDays,
      render: (val: number) => {
        const color = val > 30 ? '#EF4444' : val >= 15 ? '#F97316' : '#F59E0B';
        return (
          <Tag
            style={{
              border: 'none',
              background: val > 30 ? 'rgba(239,68,68,0.08)' : val >= 15 ? 'rgba(249,115,22,0.08)' : 'rgba(245,158,11,0.08)',
              color,
              fontWeight: 600,
              fontSize: 12,
            }}
          >
            {val} days ago
          </Tag>
        );
      },
    },
    {
      title: 'Usage Trend',
      key: 'usageTrend',
      render: (_: unknown, record: AtRiskRow) => <MiniSparkline data={record.sparkline} color="#EF4444" />,
    },
    {
      title: 'Features Used',
      key: 'features',
      render: (_: unknown, record: AtRiskRow) => (
        <div>
          <Text style={{ fontSize: 12 }}>{record.featuresUsed}/{record.totalFeatures}</Text>
          <Progress
            percent={Math.round((record.featuresUsed / record.totalFeatures) * 100)}
            size="small"
            strokeColor="#EF4444"
            showInfo={false}
            style={{ marginTop: 2 }}
          />
        </div>
      ),
    },
    {
      title: 'Risk Level',
      dataIndex: 'riskLevel',
      key: 'riskLevel',
      render: (val: string) => {
        const colorMap: Record<string, string> = { Critical: 'red', High: 'orange', Medium: 'gold' };
        return <Tag color={colorMap[val] || 'default'} style={{ fontWeight: 600 }}>{val}</Tag>;
      },
    },
    {
      title: 'Recommended Action',
      dataIndex: 'action',
      key: 'action',
      render: (val: string) => <Text style={{ fontSize: 12.5 }}>{val}</Text>,
    },
  ];

  // ─── CHART TOOLTIP STYLE ──────────────────────────────────
  const chartTooltipStyle = {
    background: '#fff',
    border: '1px solid #f0f0f0',
    borderRadius: 8,
    padding: '12px 16px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  };

  return (
    <div style={{ padding: '0 2px' }}>
      {/* ─── SECTION 1: KPI CARDS ─────────────────────── */}
      <Row gutter={[16, 16]}>
        {kpiCards.map((card) => {
          const IconComp = card.icon;
          return (
            <Col xs={24} sm={12} lg={6} key={card.title}>
              <Card
                variant="borderless"
                style={{ height: '100%' }}
                styles={{
                  body: {
                    padding: '20px 20px 16px 24px',
                    position: 'relative',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                  },
                }}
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
                    }}
                  >
                    <IconComp size={18} color={card.color} />
                  </div>
                  <Text type="secondary" style={{ fontSize: 12.5 }}>{card.title}</Text>
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, whiteSpace: 'nowrap' }}>
                  <Text style={{ fontSize: 26, fontWeight: 700, lineHeight: 1 }}>
                    {typeof card.value === 'number' ? card.value.toLocaleString() : card.value}
                  </Text>
                  {card.suffix && (
                    <Text type="secondary" style={{ fontSize: 16, fontWeight: 500 }}>{card.suffix}</Text>
                  )}
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    marginTop: 8,
                    padding: '2px 8px',
                    borderRadius: 12,
                    background: card.changePositive ? 'rgba(16, 185, 129, 0.08)' : 'rgba(239, 68, 68, 0.08)',
                    color: card.changePositive ? '#10B981' : '#EF4444',
                    fontSize: 12,
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {card.changePositive ? <TrendingUp size={13} /> : <AlertTriangle size={13} />}
                  {card.change}
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>

      <div style={{ height: 20 }} />

      {/* ─── SECTION 2: HEALTH SPECTRUM BAR ──────────── */}
      <Card
        variant="borderless"
        title={
          <div>
            <Text strong style={{ fontSize: 15 }}>Organisation Engagement Spectrum</Text>
            <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 2 }}>
              All {allOrgs.length} organizations mapped by engagement health &mdash; spot champions and at-risk accounts instantly
            </Text>
          </div>
        }
        styles={{ body: { padding: '16px 24px 20px' } }}
      >
        {/* Spectrum Bar */}
        <div style={{ position: 'relative', marginBottom: 12 }}>
          {/* Gradient bar */}
          <div
            style={{
              height: 48,
              borderRadius: 12,
              background: 'linear-gradient(90deg, #EF4444 0%, #F59E0B 30%, #3B82F6 60%, #10B981 100%)',
              position: 'relative',
              overflow: 'visible',
            }}
          >
            {/* Organization dots */}
            {allOrgs.map((org) => {
              const left = `${org.score}%`;
              return (
                <div
                  key={org.name}
                  className="spectrum-dot"
                  style={{
                    position: 'absolute',
                    left,
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.25)',
                    border: '2px solid rgba(255,255,255,0.85)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    fontSize: 9,
                    fontWeight: 700,
                    color: '#fff',
                    zIndex: 2,
                    backdropFilter: 'blur(4px)',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = 'translate(-50%, -50%) scale(1.3)';
                    (e.currentTarget as HTMLDivElement).style.boxShadow = '0 2px 12px rgba(0,0,0,0.3)';
                    (e.currentTarget as HTMLDivElement).style.zIndex = '10';
                    const tip = e.currentTarget.querySelector('.spectrum-tip') as HTMLDivElement;
                    if (tip) tip.style.opacity = '1';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = 'translate(-50%, -50%) scale(1)';
                    (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                    (e.currentTarget as HTMLDivElement).style.zIndex = '2';
                    const tip = e.currentTarget.querySelector('.spectrum-tip') as HTMLDivElement;
                    if (tip) tip.style.opacity = '0';
                  }}
                >
                  {org.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                  {/* Instant custom tooltip */}
                  <div
                    className="spectrum-tip"
                    style={{
                      position: 'absolute',
                      bottom: '110%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      background: '#1F2937',
                      color: '#fff',
                      padding: '8px 12px',
                      borderRadius: 8,
                      fontSize: 11,
                      whiteSpace: 'nowrap',
                      pointerEvents: 'none',
                      opacity: 0,
                      transition: 'opacity 0.1s',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                      zIndex: 20,
                      lineHeight: 1.5,
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 2 }}>{org.name}</div>
                    <div>Health: {org.score} | Users: {org.users} | AI Queries: {org.aiQueries.toLocaleString()}</div>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Scale labels */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, padding: '0 4px' }}>
            <Text style={{ fontSize: 10, color: '#EF4444', fontWeight: 600 }}>Critical (0)</Text>
            <Text style={{ fontSize: 10, color: '#F59E0B', fontWeight: 600 }}>At Risk (30)</Text>
            <Text style={{ fontSize: 10, color: '#3B82F6', fontWeight: 600 }}>Moderate (60)</Text>
            <Text style={{ fontSize: 10, color: '#10B981', fontWeight: 600 }}>Healthy (100)</Text>
          </div>
        </div>

        {/* Champions & Watch List */}
        <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
          {/* Champions */}
          <Col xs={24} lg={12}>
            <div
              style={{
                padding: '16px 18px',
                borderRadius: 12,
                background: 'linear-gradient(135deg, rgba(16,185,129,0.06), rgba(16,185,129,0.02))',
                border: '1px solid rgba(16,185,129,0.2)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: '#10B98118', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Trophy size={15} color="#10B981" />
                </div>
                <Text strong style={{ fontSize: 14, color: '#10B981' }}>Champions &mdash; Top 5</Text>
                <Tag color="green" style={{ marginLeft: 'auto', fontSize: 11 }}>Highest Activity</Tag>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {champions.map((org, i) => (
                  <div key={org.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 8, background: '#fff' }}>
                    <Text style={{ fontSize: 13, fontWeight: 700, color: '#10B981', minWidth: 18 }}>{i + 1}</Text>
                    <div style={{ flex: 1 }}>
                      <Text strong style={{ fontSize: 12.5 }}>{org.name}</Text>
                      <div style={{ display: 'flex', gap: 12, marginTop: 2 }}>
                        <Text type="secondary" style={{ fontSize: 11 }}>{org.users} users</Text>
                        <Text type="secondary" style={{ fontSize: 11 }}>{org.aiQueries.toLocaleString()} AI queries</Text>
                        <Text type="secondary" style={{ fontSize: 11 }}>{org.features}/7 features</Text>
                      </div>
                    </div>
                    <Tag color={org.features === 7 ? 'purple' : 'green'} style={{ fontSize: 10, margin: 0 }}>
                      {org.features === 7 ? 'Case Study' : 'Upsell Ready'}
                    </Tag>
                  </div>
                ))}
              </div>
            </div>
          </Col>

          {/* Watch List */}
          <Col xs={24} lg={12}>
            <div
              style={{
                padding: '16px 18px',
                borderRadius: 12,
                background: 'linear-gradient(135deg, rgba(239,68,68,0.06), rgba(239,68,68,0.02))',
                border: '1px solid rgba(239,68,68,0.2)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: '#EF444418', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ShieldAlert size={15} color="#EF4444" />
                </div>
                <Text strong style={{ fontSize: 14, color: '#EF4444' }}>Watch List &mdash; Bottom 5</Text>
                <Tag color="red" style={{ marginLeft: 'auto', fontSize: 11 }}>Needs Attention</Tag>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {watchList.map((org) => {
                  const risk = org.score < 30 ? 'Churn Risk' : org.score < 50 ? 'Training Gap' : 'Low Engagement';
                  const riskColor = org.score < 30 ? 'red' : org.score < 50 ? 'orange' : 'gold';
                  return (
                    <div key={org.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 8, background: '#fff' }}>
                      <div style={{ width: 28, height: 28, borderRadius: '50%', background: org.score < 30 ? '#FEE2E2' : '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Text style={{ fontSize: 11, fontWeight: 700, color: org.score < 30 ? '#EF4444' : '#F59E0B' }}>{org.score}</Text>
                      </div>
                      <div style={{ flex: 1 }}>
                        <Text strong style={{ fontSize: 12.5 }}>{org.name}</Text>
                        <div style={{ display: 'flex', gap: 12, marginTop: 2 }}>
                          <Text type="secondary" style={{ fontSize: 11 }}>{org.users} users</Text>
                          <Text type="secondary" style={{ fontSize: 11 }}>{org.features}/7 features</Text>
                        </div>
                      </div>
                      <Tag color={riskColor} style={{ fontSize: 10, margin: 0 }}>{risk}</Tag>
                    </div>
                  );
                })}
              </div>
            </div>
          </Col>
        </Row>
      </Card>

      <div style={{ height: 20 }} />

      {/* ─── SECTION 2B: DUAL DONUT + INSIGHTS ─────── */}
      <Row gutter={[16, 16]}>
        {/* Feature Adoption Donut */}
        <Col xs={24} lg={8}>
          <Card
            variant="borderless"
            title={<Text strong style={{ fontSize: 14 }}>Feature Adoption Distribution</Text>}
            styles={{ body: { padding: '8px 16px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'center' } }}
            style={{ height: '100%' }}
          >
            <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={featureAdoptionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {featureAdoptionData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value: number, name: string) => [`${value} orgs`, name]} />
                </PieChart>
              </ResponsiveContainer>
              {/* Absolute center label */}
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', pointerEvents: 'none' }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: '#1F2937', lineHeight: 1 }}>20</div>
                <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>Total Orgs</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 4 }}>
              {featureAdoptionData.map((d) => (
                <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: d.color }} />
                  <Text style={{ fontSize: 11.5, color: '#555' }}>{d.name} ({d.value})</Text>
                </div>
              ))}
            </div>
          </Card>
        </Col>

        {/* Risk Distribution Donut */}
        <Col xs={24} lg={8}>
          <Card
            variant="borderless"
            title={<Text strong style={{ fontSize: 14 }}>Risk Distribution</Text>}
            styles={{ body: { padding: '8px 16px 12px', display: 'flex', flexDirection: 'column', justifyContent: 'center' } }}
            style={{ height: '100%' }}
          >
            <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={riskDistributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {riskDistributionData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value: number, name: string) => [`${value} orgs`, name]} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', pointerEvents: 'none' }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: '#1F2937', lineHeight: 1 }}>6</div>
                <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>At Risk</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 4 }}>
              {riskDistributionData.map((d) => (
                <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: d.color }} />
                  <Text style={{ fontSize: 11.5, color: '#555' }}>{d.name} ({d.value})</Text>
                </div>
              ))}
            </div>
          </Card>
        </Col>

        {/* Actionable Insights */}
        <Col xs={24} lg={8}>
          <Card
            variant="borderless"
            title={<Text strong style={{ fontSize: 14 }}>Actionable Insights</Text>}
            styles={{ body: { padding: '12px 16px 16px' } }}
            style={{ height: '100%' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { icon: Target, color: '#8B5CF6', label: 'Upsell Opportunities', value: '24', desc: 'Orgs using <5 features with high engagement scores' },
                { icon: ShieldAlert, color: '#EF4444', label: 'Churn Risk', value: '6', desc: '3 critical, 3 at-risk — $128K ARR at stake' },
                { icon: GraduationCap, color: '#F59E0B', label: 'Training Gaps', value: '9', desc: 'Orgs using 1–2 features — need onboarding support' },
                { icon: Zap, color: '#10B981', label: 'Power User Growth', value: '+14%', desc: 'Champion accounts grew 14% this quarter' },
                { icon: Users, color: '#3B82F6', label: 'Platform Reliance', value: '6', desc: 'Top 6 orgs drive 68% of all AI queries' },
              ].map((insight) => {
                const IconComp = insight.icon;
                return (
                  <div
                    key={insight.label}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 10,
                      background: '#fafafa',
                      borderLeft: `3px solid ${insight.color}`,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <IconComp size={14} color={insight.color} />
                      <Text strong style={{ fontSize: 12, flex: 1 }}>{insight.label}</Text>
                      <Text style={{ fontSize: 16, fontWeight: 700, color: insight.color }}>{insight.value}</Text>
                    </div>
                    <Text type="secondary" style={{ fontSize: 11, display: 'block', marginTop: 2, marginLeft: 22 }}>{insight.desc}</Text>
                  </div>
                );
              })}
            </div>
          </Card>
        </Col>
      </Row>

      <div style={{ height: 20 }} />

      {/* ─── SECTION 3: TOP SUBSCRIBER TABLE ─────────── */}
      <Card
        variant="borderless"
        title={
          <div>
            <Text strong style={{ fontSize: 15 }}>Top Subscriber Organizations</Text>
            <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 2 }}>
              Highest engagement accounts &mdash; advocates, case study candidates, and upsell targets
            </Text>
          </div>
        }
        styles={{ body: { padding: '4px 0 0' } }}
      >
        <Table<TopOrgRow>
          columns={topOrgColumns}
          dataSource={topOrgData}
          pagination={false}
          size="middle"
          style={{ fontSize: 13 }}
        />
      </Card>

      <div style={{ height: 20 }} />

      {/* ─── SECTION 4: AT-RISK TABLE ────────────────── */}
      <Card
        variant="borderless"
        title={
          <div>
            <Text strong style={{ fontSize: 15 }}>At-Risk &amp; Low Engagement Organizations</Text>
            <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 2 }}>
              Paying customers with declining usage &mdash; churn risk, proactive outreach needed
            </Text>
          </div>
        }
        styles={{ body: { padding: '4px 0 0' } }}
      >
        <Table<AtRiskRow>
          columns={atRiskColumns}
          dataSource={atRiskData}
          pagination={false}
          size="middle"
          style={{ fontSize: 13 }}
        />
      </Card>

      <div style={{ height: 20 }} />

      {/* ─── SECTION 5: CUSTOMER ENGAGEMENT TREND ────── */}
      <Card
        variant="borderless"
        title={
          <div>
            <Text strong style={{ fontSize: 15 }}>Customer Engagement Trend</Text>
            <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 2 }}>
              How customer segments have shifted over 6 months
            </Text>
          </div>
        }
        styles={{ body: { padding: '12px 16px 16px' } }}
      >
        <ResponsiveContainer width="100%" height={360}>
          <LineChart data={engagementTrendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#999' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#999' }} axisLine={false} tickLine={false} unit="%" />
            <RechartsTooltip
              contentStyle={chartTooltipStyle}
              formatter={(value: number, name: string) => {
                const labelMap: Record<string, string> = {
                  powerUsers: 'Power Users',
                  regular: 'Regular',
                  light: 'Light',
                  atRisk: 'At Risk',
                };
                return [`${value}%`, labelMap[name] || name];
              }}
            />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ paddingTop: 16, fontSize: 13 }}
              formatter={(value: string) => {
                const labelMap: Record<string, string> = {
                  powerUsers: 'Power Users',
                  regular: 'Regular',
                  light: 'Light',
                  atRisk: 'At Risk',
                };
                return labelMap[value] || value;
              }}
            />
            <Line type="monotone" dataKey="powerUsers" stroke="#10B981" strokeWidth={2} dot={{ r: 4, fill: '#10B981' }} />
            <Line type="monotone" dataKey="regular" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4, fill: '#3B82F6' }} />
            <Line type="monotone" dataKey="light" stroke="#F59E0B" strokeWidth={2} dot={{ r: 4, fill: '#F59E0B' }} />
            <Line type="monotone" dataKey="atRisk" stroke="#EF4444" strokeWidth={2} dot={{ r: 4, fill: '#EF4444' }} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div style={{ height: 24 }} />
    </div>
  );
}
