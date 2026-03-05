// ============================================================
// SystemHealth - System Service Health Monitor
// ============================================================

import { Card, Row, Col, Progress, Typography, Space, Tag } from 'antd';
import {
  Search,
  MessageSquare,
  Database,
  Shield,
  HardDrive,
  Brain,
  Layers,
  Bell,
  Activity,
} from 'lucide-react';
import type { SystemHealth as SystemHealthType } from '../../types';
import { systemHealthData } from '../../data/mockData';

const { Text } = Typography;

// ---- Icon map for services ----
const serviceIconMap: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  Search,
  MessageSquare,
  Database,
  Shield,
  HardDrive,
  Brain,
  Layers,
  Bell,
};

// ---- Status configuration ----
const statusConfig: Record<string, { color: string; label: string; bgColor: string }> = {
  healthy: { color: '#52c41a', label: 'Healthy', bgColor: 'rgba(82, 196, 26, 0.08)' },
  warning: { color: '#faad14', label: 'Degraded', bgColor: 'rgba(250, 173, 20, 0.08)' },
  critical: { color: '#ff4d4f', label: 'Down', bgColor: 'rgba(255, 77, 79, 0.08)' },
};

// ---- Relative time ----
function getRelativeTime(isoDate: string): string {
  const now = new Date();
  const date = new Date(isoDate);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins} min ago`;
  const diffHours = Math.floor(diffMins / 60);
  return `${diffHours}h ago`;
}

// ---- Overall system status ----
function computeOverallStatus(services: SystemHealthType[]): {
  label: string;
  color: string;
  percentage: number;
} {
  const total = services.length;
  const healthyCount = services.filter((s) => s.status === 'healthy').length;
  const criticalCount = services.filter((s) => s.status === 'critical').length;

  if (criticalCount > 0) {
    return { label: 'Partial Outage', color: '#ff4d4f', percentage: (healthyCount / total) * 100 };
  }
  if (healthyCount < total) {
    return { label: 'Degraded Performance', color: '#faad14', percentage: (healthyCount / total) * 100 };
  }
  return { label: 'All Systems Operational', color: '#52c41a', percentage: 100 };
}

// ---- Single Service Card ----
function ServiceCard({ service }: { service: SystemHealthType }) {
  const config = statusConfig[service.status];
  const IconComponent = serviceIconMap[service.icon] ?? Activity;

  return (
    <div
      style={{
        border: '1px solid #f0f0f0',
        borderRadius: 8,
        padding: '14px 16px',
        background: config.bgColor,
        transition: 'all 0.2s',
        height: '100%',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <Space size={8}>
          <IconComponent size={16} color={config.color} />
          <Text strong style={{ fontSize: 13 }}>
            {service.service}
          </Text>
        </Space>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: config.color,
              display: 'inline-block',
              boxShadow: service.status === 'healthy' ? `0 0 0 3px ${config.color}33` : undefined,
              animation: service.status === 'healthy' ? 'pulse 2s infinite' : undefined,
            }}
          />
          <Text style={{ fontSize: 12, color: config.color, fontWeight: 500 }}>
            {config.label}
          </Text>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#999', marginBottom: 4 }}>
        <span>Uptime</span>
        <span style={{ fontWeight: 600, color: service.uptime >= 99.5 ? '#52c41a' : service.uptime >= 98 ? '#faad14' : '#ff4d4f' }}>
          {service.uptime}%
        </span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#999', marginBottom: 4 }}>
        <span>Response</span>
        <span style={{ fontWeight: 600, color: service.responseTime < 200 ? '#52c41a' : service.responseTime < 500 ? '#faad14' : '#ff4d4f' }}>
          {service.responseTime}ms
        </span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#999' }}>
        <span>Checked</span>
        <span>{getRelativeTime(service.lastCheck)}</span>
      </div>
    </div>
  );
}

// ---- Pulse animation style ----
const pulseKeyframes = `
@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(82, 196, 26, 0.4); }
  70% { box-shadow: 0 0 0 6px rgba(82, 196, 26, 0); }
  100% { box-shadow: 0 0 0 0 rgba(82, 196, 26, 0); }
}
`;

// ---- Component ----
export default function SystemHealthWidget() {
  const overall = computeOverallStatus(systemHealthData);

  return (
    <Card
      title={
        <Space>
          <Activity size={16} />
          <span>System Health</span>
        </Space>
      }
      styles={{ body: { padding: '16px' } }}
    >
      {/* Inject keyframes */}
      <style>{pulseKeyframes}</style>

      {/* Overall status bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 16px',
          background: `${overall.color}0a`,
          border: `1px solid ${overall.color}33`,
          borderRadius: 8,
          marginBottom: 16,
        }}
      >
        <Space>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: overall.color,
              display: 'inline-block',
            }}
          />
          <Text strong style={{ color: overall.color }}>
            {overall.label}
          </Text>
        </Space>
        <Space>
          <Tag color={overall.percentage === 100 ? 'success' : overall.percentage >= 80 ? 'warning' : 'error'}>
            {systemHealthData.filter((s) => s.status === 'healthy').length}/{systemHealthData.length} services healthy
          </Tag>
          <Progress
            type="circle"
            percent={Math.round(overall.percentage)}
            size={36}
            strokeColor={overall.color}
            format={(p) => <span style={{ fontSize: 10 }}>{p}%</span>}
          />
        </Space>
      </div>

      {/* Service cards grid */}
      <Row gutter={[12, 12]}>
        {systemHealthData.map((service) => (
          <Col key={service.service} xs={24} sm={12} md={12} lg={12} xl={6}>
            <ServiceCard service={service} />
          </Col>
        ))}
      </Row>
    </Card>
  );
}
