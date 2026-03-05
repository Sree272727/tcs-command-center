// ============================================================
// SearchTrendsChart - Search Volume & User Trends
// ============================================================

import { useState, useMemo } from 'react';
import { Card, Space, Button } from 'antd';
import {
  ComposedChart,
  Area,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { TooltipProps } from 'recharts';
import type { SearchTrend } from '../../types';
import { searchTrends } from '../../data/mockData';

// ---- Date range presets ----
type DateRange = '7d' | '30d' | '90d';

const rangeLabels: Record<DateRange, string> = {
  '7d': '7 Days',
  '30d': '30 Days',
  '90d': '90 Days',
};

// ---- Custom Tooltip ----
function CustomTooltip({ active, payload, label }: TooltipProps<number, string>) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #f0f0f0',
        borderRadius: 8,
        padding: '12px 16px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
      }}
    >
      <div style={{ fontWeight: 600, marginBottom: 8, color: '#333' }}>{label}</div>
      {payload.map((entry) => (
        <div
          key={entry.dataKey}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 4,
            fontSize: 13,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: entry.color,
              display: 'inline-block',
            }}
          />
          <span style={{ color: '#666', minWidth: 110 }}>
            {entry.dataKey === 'searches'
              ? 'Total Searches'
              : entry.dataKey === 'uniqueUsers'
                ? 'Unique Users'
                : 'Zero Results'}
            :
          </span>
          <span style={{ fontWeight: 600, color: '#333' }}>
            {(entry.value as number).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

// ---- Format date for X axis ----
function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// ---- Component ----
export default function SearchTrendsChart() {
  const [range, setRange] = useState<DateRange>('30d');

  const filteredData: SearchTrend[] = useMemo(() => {
    const days = range === '7d' ? 7 : range === '30d' ? 30 : 90;
    return searchTrends.slice(-days);
  }, [range]);

  return (
    <Card
      title="Search Trends"
      extra={
        <Space>
          {(Object.keys(rangeLabels) as DateRange[]).map((key) => (
            <Button
              key={key}
              type={range === key ? 'primary' : 'default'}
              size="small"
              onClick={() => setRange(key)}
              style={
                range === key
                  ? undefined
                  : { borderColor: '#d9d9d9' }
              }
            >
              {rangeLabels[key]}
            </Button>
          ))}
        </Space>
      }
      styles={{ body: { padding: '12px 16px 16px' } }}
    >
      <ResponsiveContainer width="100%" height={360}>
        <ComposedChart data={filteredData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="searchAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1890ff" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#1890ff" stopOpacity={0.02} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />

          <XAxis
            dataKey="date"
            tickFormatter={formatDate}
            tick={{ fontSize: 12, fill: '#999' }}
            axisLine={{ stroke: '#f0f0f0' }}
            tickLine={false}
            interval={range === '7d' ? 0 : range === '30d' ? 4 : 13}
          />

          <YAxis
            tick={{ fontSize: 12, fill: '#999' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => (v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(v))}
          />

          <Tooltip content={<CustomTooltip />} />

          <Legend
            verticalAlign="bottom"
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ paddingTop: 16, fontSize: 13 }}
            formatter={(value: string) =>
              value === 'searches'
                ? 'Total Searches'
                : value === 'uniqueUsers'
                  ? 'Unique Users'
                  : 'Zero Results'
            }
          />

          <Area
            type="monotone"
            dataKey="searches"
            stroke="#1890ff"
            strokeWidth={2}
            fill="url(#searchAreaGrad)"
            dot={false}
            activeDot={{ r: 5, strokeWidth: 2, fill: '#fff' }}
            name="searches"
          />

          <Line
            type="monotone"
            dataKey="uniqueUsers"
            stroke="#52c41a"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 5, strokeWidth: 2, fill: '#fff' }}
            name="uniqueUsers"
          />

          <Bar
            dataKey="zeroResults"
            fill="#ff4d4f"
            opacity={0.35}
            radius={[2, 2, 0, 0]}
            name="zeroResults"
            barSize={range === '90d' ? 4 : range === '30d' ? 8 : 16}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </Card>
  );
}
