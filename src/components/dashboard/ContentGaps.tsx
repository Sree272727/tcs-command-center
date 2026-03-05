// ============================================================
// ContentGaps - Zero-Result Queries Analysis
// ============================================================

import { Card, List, Tag, Button, Typography, Space, Badge } from 'antd';
import { AlertTriangle, Plus, Clock } from 'lucide-react';
import type { ZeroResultQuery } from '../../types';
import { contentGaps } from '../../data/mockData';

const { Text } = Typography;

// ---- Severity config ----
const severityConfig: Record<string, { color: string; antColor: string; label: string }> = {
  critical: { color: '#ff4d4f', antColor: 'error', label: 'Critical' },
  warning: { color: '#faad14', antColor: 'warning', label: 'Warning' },
  info: { color: '#1890ff', antColor: 'processing', label: 'Info' },
};

// ---- Relative time formatting ----
function getRelativeTime(isoDate: string): string {
  const now = new Date();
  const date = new Date(isoDate);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// ---- Sort by count descending ----
const sortedGaps = [...contentGaps].sort((a, b) => b.count - a.count);

// ---- Component ----
export default function ContentGapsWidget() {
  return (
    <Card
      title={
        <Space>
          <AlertTriangle size={16} color="#faad14" />
          <span>Content Gaps</span>
          <Badge count={contentGaps.filter((g) => g.severity === 'critical').length} style={{ backgroundColor: '#ff4d4f' }} />
        </Space>
      }
      styles={{
        body: { padding: 0 },
      }}
    >
      <List
        dataSource={sortedGaps}
        renderItem={(item: ZeroResultQuery) => {
          const config = severityConfig[item.severity];
          return (
            <List.Item
              style={{
                padding: '12px 20px',
                borderLeft: `3px solid ${config.color}`,
                marginLeft: 0,
              }}
              actions={[
                <Button
                  key="create"
                  type="link"
                  size="small"
                  icon={<Plus size={14} />}
                  style={{ fontSize: 13, padding: '0 4px' }}
                >
                  Create Content
                </Button>,
              ]}
            >
              <List.Item.Meta
                title={
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <Text
                      style={{ fontWeight: 500, fontSize: 14 }}
                      ellipsis={{ tooltip: item.query }}
                    >
                      {item.query}
                    </Text>
                    <Tag color={config.antColor} style={{ margin: 0, fontSize: 11 }}>
                      {config.label}
                    </Tag>
                  </div>
                }
                description={
                  <Space size={16} style={{ marginTop: 4 }}>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      <Tag
                        style={{
                          fontWeight: 600,
                          fontVariantNumeric: 'tabular-nums',
                          margin: 0,
                          borderRadius: 10,
                        }}
                      >
                        {item.count} searches
                      </Tag>
                    </Text>
                    <Text type="secondary" style={{ fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={12} />
                      {getRelativeTime(item.lastSearched)}
                    </Text>
                  </Space>
                }
              />
            </List.Item>
          );
        }}
      />
    </Card>
  );
}
