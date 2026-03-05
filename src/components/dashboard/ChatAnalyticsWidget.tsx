// ============================================================
// ChatAnalyticsWidget - Chat Session Analytics Summary
// ============================================================

import { Card, Row, Col, Typography, Rate, Space } from 'antd';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { TooltipProps } from 'recharts';
import {
  MessageSquare,
  Clock,
  Smile,
  Hash,
} from 'lucide-react';
import { chatAnalyticsSummary, chatTrends } from '../../data/mockData';

const { Text, Title } = Typography;

// ---- Format date ----
function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// ---- Format duration from seconds ----
function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs}s`;
}

// ---- Custom Tooltip ----
function CustomTooltip({ active, payload, label }: TooltipProps<number, string>) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #f0f0f0',
        borderRadius: 8,
        padding: '10px 14px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
      }}
    >
      <div style={{ fontWeight: 600, marginBottom: 6, color: '#333' }}>{label}</div>
      {payload.map((entry) => (
        <div
          key={entry.dataKey}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 13,
            marginBottom: 2,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: entry.color,
              display: 'inline-block',
            }}
          />
          <span style={{ color: '#666' }}>
            {entry.dataKey === 'sessions' ? 'Sessions' : 'Messages'}:
          </span>
          <span style={{ fontWeight: 600 }}>{(entry.value as number).toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

// ---- Mini Stat Card ----
interface MiniStatProps {
  icon: React.ComponentType<{ size?: number; color?: string }>;
  label: string;
  value: string | number;
  color: string;
  extra?: React.ReactNode;
}

function MiniStat({ icon: Icon, label, value, color, extra }: MiniStatProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '12px 8px',
        borderRadius: 8,
        background: `${color}08`,
        border: `1px solid ${color}1a`,
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: `${color}14`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 8,
        }}
      >
        <Icon size={16} color={color} />
      </div>
      <Text type="secondary" style={{ fontSize: 11, marginBottom: 2 }}>
        {label}
      </Text>
      <Title level={5} style={{ margin: 0, fontSize: 16, lineHeight: 1.3 }}>
        {value}
      </Title>
      {extra}
    </div>
  );
}

// ---- Component ----
export default function ChatAnalyticsWidget() {
  const summary = chatAnalyticsSummary;

  return (
    <Card
      title={
        <Space>
          <MessageSquare size={16} />
          <span>Chat Analytics</span>
        </Space>
      }
      styles={{ body: { padding: '12px 16px 16px' } }}
    >
      {/* Area Chart - Chat sessions over time */}
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={chatTrends} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="chatSessionsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#722ed1" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#722ed1" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="chatMessagesGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1890ff" stopOpacity={0.15} />
              <stop offset="100%" stopColor="#1890ff" stopOpacity={0.02} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />

          <XAxis
            dataKey="date"
            tickFormatter={formatDate}
            tick={{ fontSize: 11, fill: '#999' }}
            axisLine={{ stroke: '#f0f0f0' }}
            tickLine={false}
            interval={4}
          />

          <YAxis
            tick={{ fontSize: 11, fill: '#999' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => (v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v))}
          />

          <Tooltip content={<CustomTooltip />} />

          <Area
            type="monotone"
            dataKey="sessions"
            stroke="#722ed1"
            strokeWidth={2}
            fill="url(#chatSessionsGrad)"
            dot={false}
            activeDot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* 4 Mini Stats */}
      <Row gutter={[12, 12]} style={{ marginTop: 16 }}>
        <Col xs={12} sm={12} md={6}>
          <MiniStat
            icon={MessageSquare}
            label="Total Sessions"
            value={summary.totalSessions.toLocaleString()}
            color="#722ed1"
          />
        </Col>
        <Col xs={12} sm={12} md={6}>
          <MiniStat
            icon={Clock}
            label="Avg Duration"
            value={formatDuration(summary.avgSessionDuration)}
            color="#1890ff"
          />
        </Col>
        <Col xs={12} sm={12} md={6}>
          <MiniStat
            icon={Smile}
            label="Satisfaction"
            value={summary.satisfactionScore.toFixed(1)}
            color="#52c41a"
            extra={
              <Rate
                disabled
                allowHalf
                value={summary.satisfactionScore}
                style={{ fontSize: 12, marginTop: 4 }}
              />
            }
          />
        </Col>
        <Col xs={12} sm={12} md={6}>
          <MiniStat
            icon={Hash}
            label="Msgs / Session"
            value={summary.avgMessagesPerSession.toFixed(1)}
            color="#fa8c16"
          />
        </Col>
      </Row>
    </Card>
  );
}
