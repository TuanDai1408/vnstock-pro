/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Layout from './components/Layout';
import Landing from './screens/Landing';
import MarketOverview from './screens/MarketOverview';
import Portfolio from './screens/Portfolio';
import Heatmap from './screens/Heatmap';
import StockDetail from './screens/StockDetail';
import Screener from './screens/Screener';
import Settings from './screens/Settings';
import News from './screens/News';
import Watchlist from './screens/Watchlist';
import AuthLogin from './screens/AuthLogin';
import AuthRegister from './screens/AuthRegister';

function LoginPage() {
  const navigate = useNavigate();
  return (
    <AuthLogin
      onLoginSuccess={() => navigate('/app/market')}
      onNavigateToRegister={() => navigate('/register')}
    />
  );
}

function RegisterPage() {
  const navigate = useNavigate();
  return (
    <AuthRegister
      onRegisterSuccess={() => navigate('/app/market')}
      onNavigateToLogin={() => navigate('/login')}
    />
  );
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/app" element={<Layout />}>
          <Route index element={<Navigate to="/app/market" replace />} />
          <Route path="market"    element={<MarketOverview />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="heatmap"   element={<Heatmap />} />
          <Route path="screener"  element={<Screener />} />
          <Route path="stock/:symbol" element={<StockDetail />} />
          <Route path="news"      element={<News />} />
          <Route path="settings"  element={<Settings />} />
          <Route path="watchlist" element={<Watchlist />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppRoutes />
      </LanguageProvider>
    </ThemeProvider>
  );
}
