import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { useStore } from './store/useStore';
import { lightTheme, darkTheme } from './theme/themeConfig';
import { Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import SearchAnalyticsPage from './pages/SearchAnalyticsPage';
import ChatAnalyticsPage from './pages/ChatAnalyticsPage';
import ContentManagementPage from './pages/ContentManagementPage';
import UserInsightsPage from './pages/UserInsightsPage';
import SettingsPage from './pages/SettingsPage';
function App() {
  const darkMode = useStore((state) => state.darkMode);

  return (
    <ConfigProvider theme={darkMode ? darkTheme : lightTheme}>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Navigate to="/search-analytics" replace />} />
            <Route path="/search-analytics" element={<SearchAnalyticsPage />} />
            <Route path="/chat-analytics" element={<ChatAnalyticsPage />} />
            <Route path="/content" element={<ContentManagementPage />} />
            <Route path="/users" element={<UserInsightsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;
