/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider, useLang } from './context/LanguageContext';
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

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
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



