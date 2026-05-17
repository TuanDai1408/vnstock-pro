import * as React from 'react';

export type Lang = 'vi' | 'en';

// ─── Translation dictionary ───────────────────────────────────────────────────
export const translations = {
  // ── Layout / Nav ──────────────────────────────────────────────────────────
  nav: {
    market:    { vi: 'Thị trường', en: 'Market' },
    screener:  { vi: 'Lọc cổ phiếu', en: 'Screener' },
    watchlist: { vi: 'Danh mục theo dõi', en: 'Watchlist' },
    portfolio: { vi: 'Danh mục đầu tư', en: 'Portfolio' },
    heatmap:   { vi: 'Bản đồ nhiệt', en: 'Heatmap' },
    news:      { vi: 'Tin tức', en: 'News' },
    settings:  { vi: 'Cài đặt', en: 'Settings' },
    profile:   { vi: 'Hồ sơ', en: 'Profile' },
    light:     { vi: 'Sáng', en: 'Light' },
    dark:      { vi: 'Tối', en: 'Dark' },
  },

  // ── Landing ───────────────────────────────────────────────────────────────
  landing: {
    getStarted:    { vi: 'Bắt đầu ngay', en: 'Get Started' },
    badge:         { vi: 'Phân tích cấp tổ chức', en: 'Institutional Grade Intelligence' },
    heroLine1:     { vi: 'Phân tích chứng khoán', en: 'Professional Stock' },
    heroLine2:     { vi: 'Chuyên nghiệp & Thực chiến', en: 'Analysis & Trading' },
    heroSub:       { vi: 'Dữ liệu real-time từ HNX, HOSE. Screener nâng cao. Tín hiệu kỹ thuật tự động cho giao dịch chủ động.', en: 'Real-time data from HNX, HOSE. Advanced Screener. Automated technical signals for pro-active trading.' },
    ctaPrimary:    { vi: 'Dùng miễn phí', en: 'Start for Free' },
    ctaSecondary:  { vi: 'Xem demo', en: 'View Demo' },
    feat1Title:    { vi: 'Biểu đồ chuyên sâu', en: 'Advanced Charts' },
    feat1Desc:     { vi: 'Phân tích kỹ thuật đa khung thời gian với dữ liệu real-time tick-by-tick.', en: 'Multi-timeframe technical analysis with real-time tick-by-tick data.' },
    feat2Title:    { vi: 'Screener nâng cao', en: 'Advanced Screener' },
    feat2Desc:     { vi: 'Lọc cổ phiếu theo tiêu chí FA/TA phức tạp, cập nhật kết quả tức thì.', en: 'Filter stocks by complex FA/TA criteria with instant result updates.' },
    feat3Title:    { vi: 'Tín hiệu tự động', en: 'Auto Signals' },
    feat3Desc:     { vi: 'Nhận cảnh báo mua/bán dựa trên các mẫu hình giá và chỉ báo động lượng.', en: 'Receive buy/sell alerts based on price patterns and momentum indicators.' },
    pricingTitle:  { vi: 'Bảng giá đơn giản', en: 'Simple Pricing' },
    perMonth:      { vi: '/tháng', en: '/month' },
    mostPopular:   { vi: 'Phổ biến nhất', en: 'Most Popular' },
    freeFeat1:     { vi: 'Watchlist tối đa 5 mã', en: 'Watchlist up to 5 stocks' },
    freeFeat2:     { vi: 'Dữ liệu EOD', en: 'End-of-day data' },
    freeFeat3:     { vi: 'Biểu đồ kỹ thuật cơ bản', en: 'Basic technical charts' },
    proFeat1:      { vi: 'Không giới hạn Watchlist', en: 'Unlimited Watchlist' },
    proFeat2:      { vi: 'Dữ liệu Real-time Tick-by-tick', en: 'Real-time Tick-by-tick data' },
    proFeat3:      { vi: 'Screener & Tín hiệu VIP', en: 'Screener & VIP Signals' },
    proFeat4:      { vi: 'API Access (Giới hạn)', en: 'API Access (Limited)' },
    upgradePro:    { vi: 'Nâng cấp lên Pro', en: 'Upgrade to Pro' },
    startFree:     { vi: 'Bắt đầu miễn phí', en: 'Start Tracking Now' },
    footer:        { vi: '© 2024 VNStock Pro. Xây dựng cho nhà đầu tư chuyên nghiệp.', en: '© 2024 VNStock Pro. Built for institutional intelligence.' },
  },

  // ── Market Overview ───────────────────────────────────────────────────────
  market: {
    topMovers:    { vi: 'Cổ phiếu nổi bật', en: 'Top Movers' },
    gainers:      { vi: 'Tăng mạnh', en: 'Gainers' },
    losers:       { vi: 'Giảm mạnh', en: 'Losers' },
    liquidity:    { vi: 'Thanh khoản thị trường', en: 'Market Liquidity' },
    open:         { vi: 'Mở cửa', en: 'Open' },
  },

  // ── Portfolio ─────────────────────────────────────────────────────────────
  portfolio: {
    totalEquity:  { vi: 'Tổng tài sản', en: 'Total Equity' },
    dailyPL:      { vi: 'Lãi/lỗ ngày', en: 'Daily P&L' },
    holdings:     { vi: 'Danh mục nắm giữ', en: 'Holdings' },
    viewAll:      { vi: 'Xem tất cả', en: 'View All' },
    perfHistory:  { vi: 'Lịch sử hiệu suất', en: 'Performance History' },
    qty:          { vi: 'SL', en: 'QTY' },
    avgCost:      { vi: 'Giá TB', en: 'AVG COST' },
    pl:           { vi: 'Lãi/lỗ', en: 'P&L' },
  },

  // ── Heatmap ───────────────────────────────────────────────────────────────
  heatmap: {
    sector:   { vi: 'Ngành', en: 'Sector' },
    top50:    { vi: 'Top 50', en: 'Top 50' },
  },

  // ── Screener ──────────────────────────────────────────────────────────────
  screener: {
    title:        { vi: 'Lọc cổ phiếu', en: 'Screener' },
    searchPlaceholder: { vi: 'Tìm kiếm bộ lọc...', en: 'Search filters...' },
    filters:      { vi: 'Bộ lọc', en: 'Filters' },
    clearAll:     { vi: 'Xóa tất cả', en: 'Clear All' },
    exchange:     { vi: 'Sàn giao dịch', en: 'Exchange' },
    growth:       { vi: 'Tăng trưởng', en: 'Growth' },
    technical:    { vi: 'Kỹ thuật', en: 'Technical' },
    applyFilters: { vi: 'Áp dụng bộ lọc', en: 'Apply Filters' },
    allStocks:    { vi: 'Tất cả', en: 'All Stocks' },
    highGrowth:   { vi: 'Tăng trưởng cao', en: 'High Growth' },
    dividends:    { vi: 'Cổ tức', en: 'Dividends' },
    momentum:     { vi: 'Động lượng', en: 'Momentum' },
    found:        { vi: 'Tìm thấy', en: 'Found' },
    results:      { vi: 'kết quả', en: 'results' },
    export:       { vi: 'Xuất file', en: 'Export' },
    save:         { vi: 'Lưu', en: 'Save' },
    symbol:       { vi: 'Mã CK', en: 'Symbol' },
    price:        { vi: 'Giá', en: 'Price' },
    change1d:     { vi: '% 1 ngày', en: '% 1D' },
    volume:       { vi: 'Khối lượng', en: 'Volume' },
    score:        { vi: 'Điểm', en: 'Score' },
  },

  // ── Stock Detail ──────────────────────────────────────────────────────────
  stockDetail: {
    back:         { vi: 'Quay lại', en: 'Back' },
    strongBuy:    { vi: 'Mua mạnh', en: 'Strong Buy' },
    addWatchlist: { vi: 'Thêm vào danh sách', en: 'Add Watchlist' },
    open:         { vi: 'Mở cửa', en: 'Open' },
    high:         { vi: 'Cao nhất', en: 'High' },
    low:          { vi: 'Thấp nhất', en: 'Low' },
    volume:       { vi: 'Khối lượng', en: 'Volume' },
    mktCap:       { vi: 'Vốn hóa', en: 'Mkt Cap' },
    about:        { vi: 'Về', en: 'About' },
    industry:     { vi: 'Ngành', en: 'Industry' },
    exchange:     { vi: 'Sàn', en: 'Exchange' },
    orderBook:    { vi: 'Sổ lệnh', en: 'Order Book' },
    volBuy:       { vi: 'KL Mua', en: 'Vol (Buy)' },
    volSell:      { vi: 'KL Bán', en: 'Vol (Sell)' },
    price2:       { vi: 'Giá', en: 'Price' },
    marketPulse:  { vi: 'Nhịp thị trường', en: 'Market Pulse' },
    volatility:   { vi: 'Biến động', en: 'Volatility' },
    sentiment:    { vi: 'Tâm lý', en: 'Sentiment' },
    bullish:      { vi: 'Tích cực', en: 'Bullish' },
    aboutDesc:    { vi: 'Công ty Cổ phần FPT là tập đoàn công nghệ hàng đầu Việt Nam, hoạt động trong 3 lĩnh vực cốt lõi: Công nghệ, Viễn thông và Giáo dục. Với mạng lưới hiện diện tại 30 quốc gia trên toàn cầu...', en: 'FPT Corporation is Vietnam\'s leading technology conglomerate, operating in 3 core areas: Technology, Telecommunications and Education. With a presence in 30 countries worldwide...' },
  },

  // ── Settings ──────────────────────────────────────────────────────────────
  settings: {
    title:            { vi: 'Cài đặt', en: 'Settings' },
    subtitle:         { vi: 'Quản lý hồ sơ, tùy chọn và gói đăng ký của bạn.', en: 'Manage your profile, preferences and subscription.' },
    personalProfile:  { vi: 'Hồ sơ cá nhân', en: 'Personal Profile' },
    security:         { vi: 'Bảo mật', en: 'Security' },
    notifications:    { vi: 'Thông báo', en: 'Notifications' },
    interfaceTheme:   { vi: 'Giao diện', en: 'Interface Theme' },
    apiConnections:   { vi: 'API & Kết nối', en: 'API & Connections' },
    subscription:     { vi: 'Gói đăng ký', en: 'Subscription' },
    changePhoto:      { vi: 'Đổi ảnh đại diện', en: 'Change Profile Picture' },
    fullName:         { vi: 'Họ và tên', en: 'Full Name' },
    username:         { vi: 'Tên người dùng', en: 'Username' },
    email:            { vi: 'Email', en: 'Email' },
    verified:         { vi: 'Đã xác minh', en: 'Verified' },
    phone:            { vi: 'Số điện thoại', en: 'Phone Number' },
    bio:              { vi: 'Giới thiệu', en: 'Bio' },
    bioPlaceholder:   { vi: 'Giới thiệu ngắn về bạn...', en: 'Short bio about yourself...' },
    bioDefault:       { vi: 'Nhà đầu tư tổ chức, tập trung vào ngành công nghệ & năng lượng.', en: 'Institutional investor focus on tech & energy sectors.' },
    saveChanges:      { vi: 'Lưu thay đổi', en: 'Save Changes' },
    interfacePref:    { vi: 'Tùy chọn giao diện', en: 'Interface Preference' },
    themeDark:        { vi: 'Tối', en: 'Dark' },
    themeLight:       { vi: 'Sáng', en: 'Light' },
    themeSystem:      { vi: 'Hệ thống', en: 'System' },
    currentPlan:      { vi: 'Gói hiện tại', en: 'Current Plan' },
    standardFree:     { vi: 'Tiêu chuẩn (Miễn phí)', en: 'Standard (Free)' },
    watchlistQuota:   { vi: 'Hạn mức Watchlist', en: 'Watchlist Quota' },
    historyAccess:    { vi: 'Lịch sử thị trường', en: 'Market History Access' },
    upgradePro:       { vi: 'Nâng cấp lên Pro', en: 'Upgrade to Pro Access' },
    language:         { vi: 'Ngôn ngữ', en: 'Language' },
    langVi:           { vi: 'Tiếng Việt', en: 'Vietnamese' },
    langEn:           { vi: 'Tiếng Anh', en: 'English' },

    // Security
    changePassword:   { vi: 'Đổi mật khẩu', en: 'Change Password' },
    currentPassword:  { vi: 'Mật khẩu hiện tại', en: 'Current Password' },
    newPassword:      { vi: 'Mật khẩu mới', en: 'New Password' },
    confirmPassword:  { vi: 'Xác nhận mật khẩu', en: 'Confirm Password' },
    twoFactorAuth:    { vi: 'Xác thực 2 yếu tố (2FA)', en: 'Two-Factor Authentication (2FA)' },
    twoFactorDesc:    { vi: 'Bảo vệ tài khoản bằng ứng dụng Authenticator.', en: 'Secure your account with an Authenticator app.' },
    enable2FA:        { vi: 'Bật 2FA', en: 'Enable 2FA' },
    activeSessions:   { vi: 'Phiên đăng nhập', en: 'Active Sessions' },
    logoutAll:        { vi: 'Đăng xuất tất cả thiết bị khác', en: 'Logout from all other devices' },

    // Notifications
    emailNotif:       { vi: 'Thông báo qua Email', en: 'Email Notifications' },
    pushNotif:        { vi: 'Thông báo Đẩy', en: 'Push Notifications' },
    priceAlerts:      { vi: 'Cảnh báo giá', en: 'Price Alerts' },
    newsUpdates:      { vi: 'Tin tức & Cập nhật', en: 'News & Updates' },
    sysMsgs:          { vi: 'Tin nhắn hệ thống', en: 'System Messages' },

    // API
    apiKeys:          { vi: 'Khóa API', en: 'API Keys' },
    apiDesc:          { vi: 'Quản lý khóa API cho các ứng dụng bên thứ ba.', en: 'Manage API keys for third-party applications.' },
    generateKey:      { vi: 'Tạo khóa mới', en: 'Generate New Key' },
    webhook:          { vi: 'Webhook URL', en: 'Webhook URL' },
  },

  // ── Misc ──────────────────────────────────────────────────────────────────
  misc: {
    watchlistEmpty:   { vi: 'Danh sách theo dõi trống. Hãy thêm cổ phiếu để theo dõi.', en: 'Your Watchlist is empty. Start adding stocks to track them.' },
    newsBooting:      { vi: 'Đang khởi động hệ thống tin tức...', en: 'Real-time News Engine Booting...' },
  },
} as const;

// ─── Context ──────────────────────────────────────────────────────────────────
interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (section: keyof typeof translations, key: string) => string;
}

const LangContext = React.createContext<LangContextValue>({
  lang: 'vi',
  setLang: () => {},
  t: () => '',
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<Lang>(() => {
    return (localStorage.getItem('vnstock-lang') as Lang) ?? 'vi';
  });

  const setLang = React.useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem('vnstock-lang', l);
  }, []);

  const t = React.useCallback(
    (section: keyof typeof translations, key: string): string => {
      const sec = translations[section] as Record<string, { vi: string; en: string }>;
      return sec?.[key]?.[lang] ?? key;
    },
    [lang],
  );

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return React.useContext(LangContext);
}
