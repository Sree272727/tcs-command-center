import { useLocation, useNavigate } from 'react-router-dom';
import { Layout, Menu, Tooltip } from 'antd';
import {
  Search,
  MessageSquare,
  FileText,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useStore } from '../../store/useStore';

const { Sider } = Layout;

const menuItems = [
  { key: '/search-analytics', icon: <Search size={18} />, label: 'Search Analytics' },
  { key: '/chat-analytics', icon: <MessageSquare size={18} />, label: 'Chat Analytics' },
  { key: '/content', icon: <FileText size={18} />, label: 'Content Management' },
  { key: '/users', icon: <Users size={18} />, label: 'User Insights' },
  { key: '/settings', icon: <Settings size={18} />, label: 'Settings' },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { sidebarCollapsed, toggleSidebar } = useStore();

  return (
    <Sider
      width={260}
      collapsedWidth={72}
      collapsed={sidebarCollapsed}
      trigger={null}
      style={{
        background: '#1B2A4A',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        borderRight: '1px solid rgba(255,255,255,0.06)',
        overflow: 'hidden',
        transition: 'all 0.2s ease',
      }}
    >
      {/* Logo Section */}
      <div
        style={{
          padding: sidebarCollapsed ? '16px 8px' : '18px 20px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          minHeight: 72,
          display: 'flex',
          alignItems: 'center',
          justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
        }}
      >
        {sidebarCollapsed ? (
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 8,
              background: 'rgba(255,255,255,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ color: '#fff', fontSize: 14, fontWeight: 700, letterSpacing: '0.05em' }}>
              TCS
            </span>
          </div>
        ) : (
          <div style={{ width: '100%' }}>
            <div
              style={{
                color: '#fff',
                fontSize: 17,
                fontWeight: 300,
                letterSpacing: '0.01em',
                lineHeight: 1.25,
                fontFamily: "'Inter', sans-serif",
              }}
            >
              The Compliance Store
            </div>
            {/* Colorful bar matching brand logo */}
            <div
              style={{
                display: 'flex',
                height: 3,
                borderRadius: 1.5,
                overflow: 'hidden',
                margin: '6px 0 5px',
              }}
            >
              <div style={{ flex: 1, background: '#5BC0DE' }} />
              <div style={{ flex: 1, background: '#3B82F6' }} />
              <div style={{ flex: 1, background: '#E8843C' }} />
              <div style={{ flex: 1, background: '#B8CE3B' }} />
              <div style={{ flex: 1, background: '#8B71B8' }} />
              <div style={{ flex: 1, background: '#6ABFCF' }} />
              <div style={{ flex: 1, background: '#BBBDBF' }} />
            </div>
            <div
              style={{
                color: '#94A3B8',
                fontSize: 10,
                fontWeight: 400,
                letterSpacing: '0.03em',
              }}
            >
              Command Center
            </div>
          </div>
        )}
      </div>

      {/* Navigation Menu */}
      <div style={{ flex: 1, overflow: 'auto', padding: '8px 0' }}>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{
            background: 'transparent',
            border: 'none',
          }}
        />
      </div>

      {/* Collapse Toggle */}
      <div
        style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          padding: '8px 12px',
        }}
      >
        <Tooltip title={sidebarCollapsed ? 'Expand' : 'Collapse'} placement="right">
          <div
            onClick={toggleSidebar}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: sidebarCollapsed ? 'center' : 'flex-end',
              padding: '8px',
              cursor: 'pointer',
              borderRadius: 6,
              color: '#64748B',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
              e.currentTarget.style.color = '#fff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#64748B';
            }}
          >
            {sidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </div>
        </Tooltip>
      </div>

    </Sider>
  );
}
