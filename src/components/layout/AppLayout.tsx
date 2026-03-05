import { Outlet } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import Sidebar from './Sidebar';
import Header from './Header';
import ChatFloatingWidget from '../chat/ChatPanel';

export default function AppLayout() {
  const { sidebarCollapsed } = useStore();
  const sidebarWidth = sidebarCollapsed ? 72 : 260;

  return (
    <div style={{ minHeight: '100vh', background: '#F0F2F5' }}>
      <Sidebar />

      <div
        style={{
          marginLeft: sidebarWidth,
          transition: 'all 0.2s ease',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Header />
        <div
          style={{
            flex: 1,
            padding: '20px 24px',
            overflow: 'auto',
          }}
        >
          <Outlet />
        </div>
      </div>

      <ChatFloatingWidget />
    </div>
  );
}
