import { Badge, Button, Dropdown, Input, Space, Switch, Tooltip, Typography, Avatar } from 'antd';
import {
  Sun,
  Moon,
  Bell,
  LogOut,
  User,
  Settings,
  Search,
} from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useStore } from '../../store/useStore';

const { Text } = Typography;

const routeTitles: Record<string, string> = {
  '/search-analytics': 'Search & Compliance Intelligence',
  '/chat-analytics': 'AI Conversation Intelligence',
  '/content': 'Feature & Content Intelligence',
  '/users': 'User Insights',
  '/settings': 'Settings',
};

export default function Header() {
  const location = useLocation();
  const {
    darkMode,
    toggleDarkMode,
    notifications,
    markNotificationRead,
  } = useStore();

  const unreadCount = notifications.filter((n) => !n.read).length;
  const pageTitle = routeTitles[location.pathname] || 'Search & Compliance Intelligence';

  const notificationItems = notifications.slice(0, 5).map((n) => ({
    key: n.id,
    label: (
      <div
        style={{ maxWidth: 300, padding: '4px 0' }}
        onClick={() => markNotificationRead(n.id)}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: n.read
                ? 'transparent'
                : n.type === 'error'
                  ? '#EF4444'
                  : n.type === 'warning'
                    ? '#F59E0B'
                    : n.type === 'success'
                      ? '#10B981'
                      : '#3B82F6',
              flexShrink: 0,
            }}
          />
          <Text strong style={{ fontSize: 13 }}>{n.title}</Text>
        </div>
        <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 2, marginLeft: 14 }}>
          {n.message}
        </Text>
      </div>
    ),
  }));

  const userMenuItems = [
    { key: 'profile', icon: <User size={14} />, label: 'Profile' },
    { key: 'settings', icon: <Settings size={14} />, label: 'Settings' },
    { type: 'divider' as const },
    { key: 'logout', icon: <LogOut size={14} />, label: 'Logout', danger: true },
  ];

  return (
    <div
      style={{
        height: 60,
        background: darkMode ? '#1F2937' : '#FFFFFF',
        borderBottom: `1px solid ${darkMode ? '#374151' : '#E5E7EB'}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}
    >
      {/* Left: Page Title */}
      <div>
        <Text style={{ fontSize: 18, fontWeight: 600 }}>{pageTitle}</Text>
        <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: -2 }}>
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </Text>
      </div>

      {/* Right: Actions */}
      <Space size={8}>
        {/* Search */}
        <Input
          prefix={<Search size={14} color="#9CA3AF" />}
          placeholder="Search..."
          size="middle"
          style={{ width: 200, borderRadius: 8 }}
          allowClear
        />

        {/* Dark mode toggle */}
        <Tooltip title={darkMode ? 'Light Mode' : 'Dark Mode'}>
          <Button
            type="text"
            icon={darkMode ? <Sun size={18} /> : <Moon size={18} />}
            onClick={toggleDarkMode}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          />
        </Tooltip>

        {/* Notifications */}
        <Dropdown
          menu={{ items: notificationItems }}
          trigger={['click']}
          placement="bottomRight"
        >
          <Badge count={unreadCount} size="small" offset={[-2, 4]}>
            <Button
              type="text"
              icon={<Bell size={18} />}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            />
          </Badge>
        </Dropdown>

        {/* User Menu */}
        <Dropdown menu={{ items: userMenuItems }} trigger={['click']} placement="bottomRight">
          <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, marginLeft: 4 }}>
            <Avatar
              size={32}
              style={{ background: 'linear-gradient(135deg, #3B82F6, #10B981)', fontSize: 13, fontWeight: 600 }}
            >
              AU
            </Avatar>
          </div>
        </Dropdown>
      </Space>
    </div>
  );
}
