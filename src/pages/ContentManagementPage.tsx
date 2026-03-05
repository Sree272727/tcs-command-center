import { useState } from 'react';
import { Row, Col, Card, Segmented, Typography, Tag, Table } from 'antd';
import {
  Layers,
  Star,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Flame,
  Rocket,
  Lightbulb,
  Target,
  Zap,
} from 'lucide-react';
import {
  ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line, Legend, Cell,
} from 'recharts';
import type { ColumnsType } from 'antd/es/table';

const { Text, Title } = Typography;

/* ── colour tokens ── */
const colors = {
  primary: '#3B82F6',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  purple: '#8B5CF6',
  pink: '#EC4899',
  cyan: '#06B6D4',
  orange: '#F97316',
};

/* ── shared chart tooltip style ── */
const tooltipStyle = {
  background: '#fff',
  border: '1px solid #f0f0f0',
  borderRadius: 8,
  padding: '12px 16px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
};

const axisProps = { tick: { fontSize: 11, fill: '#999' }, axisLine: false, tickLine: false } as const;

/* ─────────────────────────  MOCK DATA  ───────────────────────── */

// Feature ranking bars — 6 features
const featureRankingData = [
  { name: 'AI Search', pct: 36, color: colors.primary },
  { name: 'Plan of Correction', pct: 24, color: colors.success },
  { name: 'AI Chat', pct: 18, color: colors.purple },
  { name: 'Survey Risk Analysis', pct: 10, color: colors.orange },
  { name: 'Document Downloads', pct: 7, color: colors.warning },
  { name: 'Web Crawler', pct: 5, color: colors.cyan },
];

// Adoption by subscriber type — 6 features × 7 subscriber tiers
const adoptionData = [
  { feature: 'AI Search', Full: 92, Frontline: 78, Basic: 45, 'Basic+T&T': 52, 'Basic+P&P': 48, 'Café+P&P': 35, 'Café+T&T': 32 },
  { feature: 'Plan of Correction', Full: 88, Frontline: 72, Basic: 38, 'Basic+T&T': 44, 'Basic+P&P': 40, 'Café+P&P': 28, 'Café+T&T': 25 },
  { feature: 'AI Chat', Full: 75, Frontline: 55, Basic: 22, 'Basic+T&T': 30, 'Basic+P&P': 26, 'Café+P&P': 18, 'Café+T&T': 15 },
  { feature: 'Document Library', Full: 65, Frontline: 48, Basic: 35, 'Basic+T&T': 38, 'Basic+P&P': 36, 'Café+P&P': 30, 'Café+T&T': 28 },
  { feature: 'Survey Risk', Full: 58, Frontline: 32, Basic: 12, 'Basic+T&T': 18, 'Basic+P&P': 15, 'Café+P&P': 8, 'Café+T&T': 6 },
  { feature: 'Web Crawler', Full: 42, Frontline: 28, Basic: 10, 'Basic+T&T': 14, 'Basic+P&P': 12, 'Café+P&P': 6, 'Café+T&T': 5 },
];

// Monthly trend data — 6 features
const monthlyTrendData = [
  { period: 'Oct 25', aiSearch: 5200, poc: 6400, aiChat: 3200, surveyRisk: 800, docDownloads: 4800, webCrawler: 400 },
  { period: 'Nov 25', aiSearch: 6800, poc: 6800, aiChat: 3900, surveyRisk: 1400, docDownloads: 4500, webCrawler: 680 },
  { period: 'Dec 25', aiSearch: 8200, poc: 7200, aiChat: 4600, surveyRisk: 2200, docDownloads: 4200, webCrawler: 950 },
  { period: 'Jan 26', aiSearch: 9800, poc: 7600, aiChat: 5300, surveyRisk: 3100, docDownloads: 3800, webCrawler: 1300 },
  { period: 'Feb 26', aiSearch: 11200, poc: 8000, aiChat: 6100, surveyRisk: 4000, docDownloads: 3500, webCrawler: 1750 },
  { period: 'Mar 26', aiSearch: 12450, poc: 8320, aiChat: 6780, surveyRisk: 4890, docDownloads: 3210, webCrawler: 2150 },
];

// Weekly trend data (last 12 weeks)
const weeklyTrendData = [
  { period: 'W1 Jan', aiSearch: 2200, poc: 1800, aiChat: 1200, surveyRisk: 680, docDownloads: 920, webCrawler: 280 },
  { period: 'W2 Jan', aiSearch: 2350, poc: 1850, aiChat: 1260, surveyRisk: 720, docDownloads: 900, webCrawler: 300 },
  { period: 'W3 Jan', aiSearch: 2480, poc: 1880, aiChat: 1320, surveyRisk: 760, docDownloads: 880, webCrawler: 320 },
  { period: 'W4 Jan', aiSearch: 2580, poc: 1920, aiChat: 1380, surveyRisk: 800, docDownloads: 870, webCrawler: 340 },
  { period: 'W1 Feb', aiSearch: 2650, poc: 1950, aiChat: 1440, surveyRisk: 850, docDownloads: 860, webCrawler: 370 },
  { period: 'W2 Feb', aiSearch: 2720, poc: 1980, aiChat: 1500, surveyRisk: 900, docDownloads: 840, webCrawler: 400 },
  { period: 'W3 Feb', aiSearch: 2800, poc: 2010, aiChat: 1560, surveyRisk: 950, docDownloads: 820, webCrawler: 420 },
  { period: 'W4 Feb', aiSearch: 2880, poc: 2040, aiChat: 1600, surveyRisk: 980, docDownloads: 810, webCrawler: 450 },
  { period: 'W1 Mar', aiSearch: 2960, poc: 2060, aiChat: 1640, surveyRisk: 1020, docDownloads: 800, webCrawler: 480 },
  { period: 'W2 Mar', aiSearch: 3050, poc: 2080, aiChat: 1680, surveyRisk: 1060, docDownloads: 790, webCrawler: 510 },
  { period: 'W3 Mar', aiSearch: 3120, poc: 2100, aiChat: 1720, surveyRisk: 1100, docDownloads: 780, webCrawler: 540 },
  { period: 'W4 Mar', aiSearch: 3200, poc: 2120, aiChat: 1760, surveyRisk: 1140, docDownloads: 770, webCrawler: 560 },
];

// Daily trend data (last 30 days)
const dailyTrendData = (() => {
  const data: { period: string; aiSearch: number; poc: number; aiChat: number; surveyRisk: number; docDownloads: number; webCrawler: number }[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(2026, 2, 4);
    d.setDate(d.getDate() - i);
    const dow = d.getDay();
    const isWeekend = dow === 0 || dow === 6;
    const wm = isWeekend ? 0.55 : 1;
    const idx = 29 - i;
    data.push({
      period: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      aiSearch: Math.round((380 + idx * 4) * wm + Math.sin(idx * 0.6) * 20),
      poc: Math.round((260 + idx * 2) * wm + Math.sin(idx * 0.8) * 15),
      aiChat: Math.round((200 + idx * 3) * wm + Math.sin(idx * 0.5) * 12),
      surveyRisk: Math.round((130 + idx * 2) * wm + Math.sin(idx * 0.7) * 10),
      docDownloads: Math.round(Math.max(60, (110 - idx * 0.5) * wm + Math.sin(idx * 0.4) * 8)),
      webCrawler: Math.round((60 + idx * 1.5) * wm + Math.sin(idx * 0.9) * 6),
    });
  }
  return data;
})();

const featureTrendDataMap: Record<string, typeof monthlyTrendData> = {
  Daily: dailyTrendData,
  Weekly: weeklyTrendData,
  Monthly: monthlyTrendData,
};

/* ── KPI card config ── */
const kpis = [
  { title: 'Total Features Active', value: '6', sub: 'All operational', color: colors.primary, Icon: Layers },
  { title: 'Most Used Feature', value: 'Plan of Correction', sub: '8,320 uses/mo', color: colors.success, Icon: Star },
  { title: 'Fastest Growing', value: 'AI Chat', sub: '+45% MoM', color: colors.warning, Icon: TrendingUp },
  { title: 'Needs Attention', value: 'Document Downloads', sub: '-18% MoM', color: colors.danger, Icon: AlertTriangle },
];

/* ── Feature Value Map data ── */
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
    momChange: 38,
    insight: 'High Volume',
    insightType: 'trending',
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
    feature: 'AI Chat',
    usage: 6780,
    usageUnit: 'conversations',
    momChange: 45,
    insight: 'Fastest Growing',
    insightType: 'fire',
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
    description: 'AI-powered risk scoring from survey data. Rapid adoption among top-tier subscribers.',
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
    feature: 'Web Crawler',
    usage: 2150,
    usageUnit: 'crawls',
    momChange: 35,
    insight: 'Steady Growth',
    insightType: 'trending',
    description: 'Automated compliance document collection from regulatory websites. Expanding source coverage monthly.',
  },
];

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
    width: '38%',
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
    width: '22%',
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
    width: '18%',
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
    width: '22%',
  },
];

/* ─────────────────  Custom bar label (percentage)  ───────────── */

const BarLabel = (props: any) => {
  const { x, y, width, height, value } = props;
  return (
    <text
      x={x + width + 6}
      y={y + height / 2}
      dominantBaseline="central"
      fontSize={12}
      fontWeight={600}
      fill="#333"
    >
      {value}%
    </text>
  );
};

/* ── Feature Intelligence Insights ── */
const featureInsights = [
  {
    borderColor: colors.orange,
    icon: Zap,
    iconColor: colors.orange,
    title: 'Web Crawler ROI Signal',
    description:
      'Web Crawler auto-indexed 2,150 regulatory documents this month — replacing ~40 hours of manual content curation. At current growth (+35% MoM), it could fully automate document intake by Q3 2026.',
    time: 'Today',
  },
  {
    borderColor: colors.success,
    icon: Target,
    iconColor: colors.success,
    title: 'Plan of Correction Stickiness',
    description:
      'Organizations that generate 3+ Plans of Correction in their first month have a 92% retention rate at 12 months vs 64% for those who don\'t. PoC is the strongest predictor of long-term subscriber retention.',
    time: 'This week',
  },
  {
    borderColor: colors.primary,
    icon: Lightbulb,
    iconColor: colors.primary,
    title: 'AI Search as Gateway Feature',
    description:
      '73% of new users start with AI Search before discovering other features. Users who search 5+ times in week one are 4x more likely to activate Plan of Correction and AI Chat within 30 days.',
    time: '3 days ago',
  },
];

/* ══════════════════════════════════════════════════════════════ */
/*                         COMPONENT                            */
/* ══════════════════════════════════════════════════════════════ */

export default function ContentManagementPage() {
  const [trendPeriod, setTrendPeriod] = useState<string>('Monthly');

  return (
    <div>
      {/* ─── Section 1 : KPI Cards ─── */}
      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        {kpis.map((k) => {
          const { Icon } = k;
          return (
            <Col xs={24} sm={12} md={6} key={k.title}>
              <Card
                variant="borderless"
                style={{ height: '100%' }}
                styles={{
                  body: {
                    padding: '20px 20px 20px 24px',
                    borderLeft: `4px solid ${k.color}`,
                    background: `linear-gradient(135deg, ${k.color}08, transparent)`,
                  },
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 10,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: `${k.color}14`,
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} color={k.color} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <Text type="secondary" style={{ fontSize: 12 }}>{k.title}</Text>
                    <Title level={4} style={{ margin: '2px 0 0', color: k.color, whiteSpace: 'nowrap' }}>
                      {k.value}
                    </Title>
                    <Text
                      style={{
                        fontSize: 12,
                        color: k.color,
                        fontWeight: 500,
                      }}
                    >
                      {k.sub}
                    </Text>
                  </div>
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* ─── Section 2 : Feature Value Map Table ─── */}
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
        style={{ marginBottom: 20 }}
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

      {/* ─── Section 3 : Feature Rankings + Feature Intelligence Insights ─── */}
      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        {/* LEFT: Feature Rankings — horizontal bar chart */}
        <Col xs={24} lg={14}>
          <Card
            variant="borderless"
            style={{ height: '100%' }}
            styles={{ body: { padding: '20px 24px' } }}
          >
            <Title level={5} style={{ margin: 0 }}>Feature Rankings</Title>
            <Text type="secondary" style={{ fontSize: 12 }}>
              Usage share across all features
            </Text>
            <ResponsiveContainer width="100%" height={380}>
              <BarChart
                data={featureRankingData}
                layout="vertical"
                margin={{ top: 20, right: 50, left: 10, bottom: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis type="number" domain={[0, 45]} {...axisProps} />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={140}
                  tick={{ fontSize: 12, fill: '#333', fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`${v}%`, 'Usage Share']} />
                <Bar dataKey="pct" radius={[0, 6, 6, 0]} barSize={24} label={<BarLabel />}>
                  {featureRankingData.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        {/* RIGHT: Feature Intelligence Insights */}
        <Col xs={24} lg={10}>
          <Card
            variant="borderless"
            style={{ height: '100%' }}
            styles={{ body: { padding: '20px 24px' } }}
          >
            <Title level={5} style={{ margin: 0 }}>Feature Intelligence</Title>
            <Text type="secondary" style={{ fontSize: 12 }}>
              Key signals to guide product investment decisions
            </Text>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 20 }}>
              {featureInsights.map((insight) => {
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

      {/* ─── Section 4 : Feature Adoption by Subscriber Type ─── */}
      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        <Col xs={24}>
          <Card
            variant="borderless"
            styles={{ body: { padding: '20px 24px' } }}
          >
            <Title level={5} style={{ margin: 0 }}>Feature Adoption by Subscriber Type</Title>
            <Text type="secondary" style={{ fontSize: 12 }}>
              Are premium subscribers getting premium value?
            </Text>
            <ResponsiveContainer width="100%" height={420}>
              <BarChart data={adoptionData} margin={{ top: 20, right: 20, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="feature" {...axisProps} tick={{ fontSize: 10, fill: '#555' }} interval={0} />
                <YAxis {...axisProps} tickFormatter={(v: number) => `${v}%`} domain={[0, 100]} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`${v}%`, undefined]} />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                <Bar dataKey="Full" fill={colors.primary} radius={[3, 3, 0, 0]} barSize={10} />
                <Bar dataKey="Frontline" fill={colors.success} radius={[3, 3, 0, 0]} barSize={10} />
                <Bar dataKey="Basic" fill={colors.warning} radius={[3, 3, 0, 0]} barSize={10} />
                <Bar dataKey="Basic+T&T" fill={colors.purple} radius={[3, 3, 0, 0]} barSize={10} />
                <Bar dataKey="Basic+P&P" fill={colors.cyan} radius={[3, 3, 0, 0]} barSize={10} />
                <Bar dataKey="Café+P&P" fill={colors.orange} radius={[3, 3, 0, 0]} barSize={10} />
                <Bar dataKey="Café+T&T" fill={colors.pink} radius={[3, 3, 0, 0]} barSize={10} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      {/* ─── Section 5 : Feature Usage Trend (Daily / Weekly / Monthly) ─── */}
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <Card
            variant="borderless"
            styles={{ body: { padding: '20px 24px' } }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div>
                <Title level={5} style={{ margin: 0 }}>Feature Usage Trend</Title>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {trendPeriod === 'Monthly'
                    ? '6-month trend'
                    : trendPeriod === 'Weekly'
                      ? '12-week trend'
                      : '30-day trend'}{' '}
                  — which features are gaining or losing traction
                </Text>
              </div>
              <Segmented
                options={['Daily', 'Weekly', 'Monthly']}
                value={trendPeriod}
                onChange={(val) => setTrendPeriod(val as string)}
                style={{ fontWeight: 500 }}
              />
            </div>
            <ResponsiveContainer width="100%" height={380}>
              <LineChart
                data={featureTrendDataMap[trendPeriod] || monthlyTrendData}
                margin={{ top: 20, right: 30, left: 0, bottom: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="period"
                  {...axisProps}
                  interval={trendPeriod === 'Daily' ? 4 : 0}
                />
                <YAxis {...axisProps} tickFormatter={(v: number) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)} />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(v: number) => [v.toLocaleString(), undefined]}
                />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
                <Line
                  type="monotone"
                  dataKey="aiSearch"
                  name="AI Search"
                  stroke={colors.primary}
                  strokeWidth={2}
                  dot={trendPeriod !== 'Daily' ? { r: 3, fill: colors.primary } : false}
                />
                <Line
                  type="monotone"
                  dataKey="poc"
                  name="Plan of Correction"
                  stroke={colors.success}
                  strokeWidth={2}
                  dot={trendPeriod !== 'Daily' ? { r: 3, fill: colors.success } : false}
                />
                <Line
                  type="monotone"
                  dataKey="aiChat"
                  name="AI Chat"
                  stroke={colors.purple}
                  strokeWidth={2}
                  dot={trendPeriod !== 'Daily' ? { r: 3, fill: colors.purple } : false}
                />
                <Line
                  type="monotone"
                  dataKey="surveyRisk"
                  name="Survey Risk Analysis"
                  stroke={colors.orange}
                  strokeWidth={2}
                  dot={trendPeriod !== 'Daily' ? { r: 3, fill: colors.orange } : false}
                />
                <Line
                  type="monotone"
                  dataKey="docDownloads"
                  name="Document Downloads"
                  stroke={colors.danger}
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={trendPeriod !== 'Daily' ? { r: 3, fill: colors.danger } : false}
                />
                <Line
                  type="monotone"
                  dataKey="webCrawler"
                  name="Web Crawler"
                  stroke={colors.cyan}
                  strokeWidth={2}
                  dot={trendPeriod !== 'Daily' ? { r: 3, fill: colors.cyan } : false}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
