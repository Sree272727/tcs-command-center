// ============================================================
// ActivityFeed - Real-time Activity Timeline
// ============================================================

import { useRef, useEffect } from 'react';
import { Card, Timeline, Typography, Avatar, Space, Button } from 'antd';
import {
  Search,
  MessageSquare,
  AlertTriangle,
  Upload,
  Settings,
  ArrowRight,
} from 'lucide-react';
import type { ActivityEvent } from '../../types';
import { activityFeed } from '../../data/mockData';

const { Text } = Typography;

// ---- Event icon & color mapping ----
const eventTypeConfig: Record<string, {
  icon: React.ComponentType<{ size?: number; color?: string }>;
  defaultColor: string;
}> = {
  search: { icon: Search, defaultColor: '#1890ff' },
  chat: { icon: MessageSquare, defaultColor: '#722ed1' },
  ingestion: { icon: Upload, defaultColor: '#13c2c2' },
  alert: { icon: AlertTriangle, defaultColor: '#faad14' },
  system: { icon: Settings, defaultColor: '#8c8c8c' },
};

const severityColors: Record<string, string> = {
  info: '#1890ff',
  warning: '#faad14',
  error: '#ff4d4f',
  success: '#52c41a',
};

// ---- Relative time ----
function getRelativeTime(isoDate: string): string {
  const now = new Date();
  const date = new Date(isoDate);
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSec / 60);
  const diffHours = Math.floor(diffMins / 60);

  if (diffSec < 60) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${Math.floor(diffHours / 24)}d ago`;
}

// ---- Get user initials ----
function getInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

// ---- Avatar color generator (deterministic by name) ----
const avatarColors = ['#1890ff', '#52c41a', '#722ed1', '#eb2f96', '#fa8c16', '#13c2c2', '#2f54eb'];

function getAvatarColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return avatarColors[Math.abs(hash) % avatarColors.length];
}

// ---- Component ----
export default function ActivityFeedWidget() {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest event (top)
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, []);

  // Limit to 10 most recent items
  const events = activityFeed.slice(0, 10);

  const timelineItems = events.map((event: ActivityEvent) => {
    const typeConfig = eventTypeConfig[event.type] ?? eventTypeConfig.system;
    const color = severityColors[event.severity] ?? '#8c8c8c';
    const IconComponent = typeConfig.icon;

    return {
      key: event.id,
      color,
      dot: (
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: '50%',
            background: `${color}14`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <IconComponent size={14} color={color} />
        </div>
      ),
      children: (
        <div style={{ paddingBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
            <Text style={{ fontSize: 13, lineHeight: 1.5, flex: 1 }}>
              {event.message}
            </Text>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
            {event.user && (
              <Space size={4}>
                <Avatar
                  size={18}
                  style={{
                    backgroundColor: getAvatarColor(event.user),
                    fontSize: 9,
                    lineHeight: '18px',
                  }}
                >
                  {getInitials(event.user)}
                </Avatar>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {event.user}
                </Text>
              </Space>
            )}
            <Text type="secondary" style={{ fontSize: 11, marginLeft: 'auto', whiteSpace: 'nowrap' }}>
              {getRelativeTime(event.timestamp)}
            </Text>
          </div>
        </div>
      ),
    };
  });

  return (
    <Card
      title={
        <Space>
          {/* Pulse dot for "live" indicator */}
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#52c41a',
              display: 'inline-block',
              animation: 'feedPulse 2s infinite',
            }}
          />
          <span>Live Activity</span>
        </Space>
      }
      extra={
        <Button type="link" size="small" style={{ fontSize: 13, padding: 0 }}>
          View All <ArrowRight size={14} style={{ marginLeft: 4 }} />
        </Button>
      }
      styles={{ body: { padding: '16px 20px 4px', maxHeight: 500, overflowY: 'auto' } }}
    >
      <style>{`
        @keyframes feedPulse {
          0% { box-shadow: 0 0 0 0 rgba(82, 196, 26, 0.5); }
          70% { box-shadow: 0 0 0 6px rgba(82, 196, 26, 0); }
          100% { box-shadow: 0 0 0 0 rgba(82, 196, 26, 0); }
        }
      `}</style>

      <div ref={scrollRef}>
        <Timeline items={timelineItems} />
      </div>
    </Card>
  );
}
