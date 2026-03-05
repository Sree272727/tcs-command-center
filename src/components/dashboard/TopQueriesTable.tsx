// ============================================================
// TopQueriesTable - Top Search Queries Widget
// ============================================================

import { useState, useMemo } from 'react';
import { Card, Table, Input, Progress, Tag } from 'antd';
import type { TableColumnsType } from 'antd';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { Search } from 'lucide-react';
import type { SearchQuery } from '../../types';
import { topQueries } from '../../data/mockData';

// ---- Score color logic ----
function getScoreColor(score: number): string {
  if (score >= 0.8) return '#52c41a';
  if (score >= 0.5) return '#faad14';
  return '#ff4d4f';
}

function getScoreStatus(score: number): 'success' | 'normal' | 'exception' {
  if (score >= 0.8) return 'success';
  if (score >= 0.5) return 'normal';
  return 'exception';
}

// ---- Mini Sparkline ----
function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const chartData = data.map((value) => ({ value }));
  return (
    <div style={{ width: 72, height: 28 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
          <defs>
            <linearGradient id={`trendGrad-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={1.5}
            fill={`url(#trendGrad-${color.replace('#', '')})`}
            dot={false}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

// ---- Table Columns ----
const columns: TableColumnsType<SearchQuery> = [
  {
    title: '#',
    dataIndex: 'rank',
    key: 'rank',
    width: 50,
    align: 'center',
    render: (_: unknown, __: SearchQuery, index: number) => (
      <Tag
        color={index < 3 ? 'blue' : 'default'}
        style={{ margin: 0, minWidth: 28, textAlign: 'center' }}
      >
        {index + 1}
      </Tag>
    ),
  },
  {
    title: 'Query',
    dataIndex: 'query',
    key: 'query',
    ellipsis: true,
    sorter: (a: SearchQuery, b: SearchQuery) => a.query.localeCompare(b.query),
    render: (text: string) => (
      <span style={{ fontWeight: 500, color: 'rgba(0,0,0,0.88)' }}>{text}</span>
    ),
  },
  {
    title: 'Count',
    dataIndex: 'count',
    key: 'count',
    width: 100,
    align: 'right',
    sorter: (a: SearchQuery, b: SearchQuery) => a.count - b.count,
    defaultSortOrder: 'descend',
    render: (count: number) => (
      <span style={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
        {count.toLocaleString()}
      </span>
    ),
  },
  {
    title: 'Avg Score',
    dataIndex: 'avgScore',
    key: 'avgScore',
    width: 140,
    sorter: (a: SearchQuery, b: SearchQuery) => a.avgScore - b.avgScore,
    render: (score: number) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Progress
          percent={Math.round(score * 100)}
          size="small"
          strokeColor={getScoreColor(score)}
          status={getScoreStatus(score)}
          style={{ marginBottom: 0, flex: 1, minWidth: 60 }}
          format={() => (
            <span style={{ fontSize: 12, fontWeight: 600, color: getScoreColor(score) }}>
              {(score * 100).toFixed(0)}%
            </span>
          )}
        />
      </div>
    ),
  },
  {
    title: 'Trend',
    dataIndex: 'trend',
    key: 'trend',
    width: 100,
    align: 'center',
    render: (trend: number[], record: SearchQuery) => {
      const color = getScoreColor(record.avgScore);
      return <MiniSparkline data={trend} color={color} />;
    },
  },
];

// ---- Component ----
export default function TopQueriesTable() {
  const [searchText, setSearchText] = useState('');

  const filteredData = useMemo(() => {
    if (!searchText.trim()) return topQueries;
    const lower = searchText.toLowerCase();
    return topQueries.filter((q) => q.query.toLowerCase().includes(lower));
  }, [searchText]);

  return (
    <Card
      title="Top Search Queries"
      extra={
        <Input
          placeholder="Filter queries..."
          prefix={<Search size={14} color="#bfbfbf" />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          allowClear
          style={{ width: 200 }}
          size="small"
        />
      }
      styles={{ body: { padding: '0 0 8px' } }}
    >
      <Table<SearchQuery>
        columns={columns}
        dataSource={filteredData}
        rowKey="query"
        size="small"
        pagination={false}
        scroll={{ y: 420 }}
        style={{ fontSize: 13 }}
      />
    </Card>
  );
}
