import { create } from 'zustand';
import type { AppState, Notification } from '../types';

export const useStore = create<AppState>((set) => ({
  darkMode: false,
  chatPanelOpen: false,
  sidebarCollapsed: false,
  activeWidget: null,
  notifications: [
    {
      id: '1',
      title: 'New Document Ingested',
      message: '15 new HIPAA compliance documents have been processed and indexed.',
      type: 'success',
      timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
      read: false,
    },
    {
      id: '2',
      title: 'Content Gap Alert',
      message: '"ESG reporting requirements" has been searched 87 times with no results.',
      type: 'warning',
      timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
      read: false,
    },
    {
      id: '3',
      title: 'System Alert',
      message: 'LLM Service response time increased to 3.2s (threshold: 2s).',
      type: 'error',
      timestamp: new Date(Date.now() - 60 * 60000).toISOString(),
      read: false,
    },
    {
      id: '4',
      title: 'Weekly Report Ready',
      message: 'Your weekly analytics report for Feb 24 - Mar 2 is now available.',
      type: 'info',
      timestamp: new Date(Date.now() - 120 * 60000).toISOString(),
      read: true,
    },
  ],
  filters: {
    dateRange: ['2026-02-01', '2026-03-03'],
    category: 'all',
    department: 'all',
    timePreset: '30d',
  },

  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
  toggleChatPanel: () => set((state) => ({ chatPanelOpen: !state.chatPanelOpen })),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setActiveWidget: (widget) => set({ activeWidget: widget }),
  addNotification: (notification) =>
    set((state) => ({
      notifications: [
        {
          ...notification,
          id: Date.now().toString(),
          timestamp: new Date().toISOString(),
          read: false,
        } as Notification,
        ...state.notifications,
      ],
    })),
  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),
  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),
}));
