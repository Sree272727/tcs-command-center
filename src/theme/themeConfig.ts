import type { ThemeConfig } from 'antd';

const baseTokens = {
  borderRadius: 8,
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
};

export const lightTheme: ThemeConfig = {
  token: {
    ...baseTokens,
    colorPrimary: '#3B82F6',
    colorSuccess: '#10B981',
    colorWarning: '#F59E0B',
    colorError: '#EF4444',
    colorInfo: '#3B82F6',
    colorBgContainer: '#FFFFFF',
    colorBgLayout: '#F0F2F5',
    colorText: '#1F2937',
    colorTextSecondary: '#6B7280',
    colorBorder: '#E5E7EB',
    colorBorderSecondary: '#F3F4F6',
  },
  components: {
    Layout: {
      headerBg: '#FFFFFF',
      bodyBg: '#F0F2F5',
      siderBg: '#1B2A4A',
    },
    Menu: {
      darkItemBg: '#1B2A4A',
      darkItemColor: '#94A3B8',
      darkItemHoverColor: '#FFFFFF',
      darkItemSelectedBg: 'rgba(59, 130, 246, 0.15)',
      darkItemSelectedColor: '#3B82F6',
    },
    Card: {
      headerBg: 'transparent',
      paddingLG: 20,
    },
    Button: {
      borderRadius: 6,
    },
    Input: {
      borderRadius: 6,
    },
    Statistic: {
      titleFontSize: 13,
    },
  },
};

export const darkTheme: ThemeConfig = {
  token: {
    ...baseTokens,
    colorPrimary: '#60A5FA',
    colorSuccess: '#34D399',
    colorWarning: '#FBBF24',
    colorError: '#F87171',
    colorInfo: '#60A5FA',
    colorBgContainer: '#1F2937',
    colorBgLayout: '#111827',
    colorText: '#F9FAFB',
    colorTextSecondary: '#9CA3AF',
    colorBorder: '#374151',
    colorBorderSecondary: '#1F2937',
  },
  components: {
    Layout: {
      headerBg: '#1F2937',
      bodyBg: '#111827',
      siderBg: '#0F172A',
    },
    Menu: {
      darkItemBg: '#0F172A',
      darkItemColor: '#94A3B8',
      darkItemHoverColor: '#FFFFFF',
      darkItemSelectedBg: 'rgba(96, 165, 250, 0.15)',
      darkItemSelectedColor: '#60A5FA',
    },
    Card: {
      headerBg: 'transparent',
      colorBgContainer: '#1F2937',
      paddingLG: 20,
    },
    Button: {
      borderRadius: 6,
    },
    Input: {
      borderRadius: 6,
      colorBgContainer: '#374151',
    },
  },
};

export const COLORS = {
  navy: '#1B2A4A',
  primary: '#3B82F6',
  success: '#10B981',
  danger: '#EF4444',
  warning: '#F59E0B',
  info: '#6366F1',
  purple: '#8B5CF6',
  pink: '#EC4899',
  cyan: '#06B6D4',
  orange: '#F97316',
  chartColors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4', '#F97316', '#6366F1', '#14B8A6'],
};
