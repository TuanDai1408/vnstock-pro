// ─── Central mock data store ──────────────────────────────────────────────────
import type { StockInfo, NewsItem } from '../types';

// ── Index data ────────────────────────────────────────────────────────────────
export const INDICES = [
  { name: 'VN-Index', value: '1,250.45', change: '+12.30', percent: '+0.99%', isUp: true },
  { name: 'HNX-Index', value: '239.11',  change: '-1.05',  percent: '-0.44%', isUp: false },
  { name: 'UPCOM',     value: '90.88',   change: '+0.15',  percent: '+0.17%', isUp: true },
];

// ── Stock master list ─────────────────────────────────────────────────────────
export const STOCKS: Record<string, StockInfo & {
  exchange: string; industry: string; about_vi: string; about_en: string;
  pe: number; marketCap: string; open: number; high: number; low: number;
  orderBook: { price: string; vol: string; depth: string; isAsk: boolean }[];
  candles: { isUp: boolean; height: string; offset: string }[];
  signal: string; volatility: string; sentiment: string; sentimentPct: number;
}> = {
  FPT: {
    symbol: 'FPT', name: 'FPT Corp', price: 128500, change: 2500, changePercent: 1.98,
    volume: '5.2M', sector: 'Technology', exchange: 'HOSE', industry: 'IT Services',
    pe: 21.5, marketCap: '162.5T', open: 126500, high: 129200, low: 125800,
    about_vi: 'Công ty Cổ phần FPT là tập đoàn công nghệ hàng đầu Việt Nam, hoạt động trong 3 lĩnh vực cốt lõi: Công nghệ, Viễn thông và Giáo dục. Với mạng lưới hiện diện tại 30 quốc gia trên toàn cầu.',
    about_en: "FPT Corporation is Vietnam's leading technology conglomerate, operating in 3 core areas: Technology, Telecommunications and Education. With a presence in 30 countries worldwide.",
    signal: 'Strong Buy', volatility: 'Low (1.2%)', sentiment: 'Bullish', sentimentPct: 75,
    orderBook: [
      { price: '128,700', vol: '15,400', depth: '40%', isAsk: true },
      { price: '128,600', vol: '8,200',  depth: '25%', isAsk: true },
      { price: '128,550', vol: '3,100',  depth: '10%', isAsk: true },
      { price: '128,450', vol: '4,200',  depth: '15%', isAsk: false },
      { price: '128,400', vol: '24,500', depth: '65%', isAsk: false },
      { price: '128,300', vol: '12,100', depth: '35%', isAsk: false },
    ],
    candles: [
      { isUp: false, height: '40%', offset: '10%' }, { isUp: true,  height: '60%', offset: '20%' },
      { isUp: false, height: '30%', offset: '15%' }, { isUp: true,  height: '50%', offset: '25%' },
      { isUp: true,  height: '80%', offset: '10%' }, { isUp: false, height: '70%', offset: '30%' },
      { isUp: true,  height: '90%', offset: '5%'  },
    ],
  },
  VNM: {
    symbol: 'VNM', name: 'Vinamilk', price: 68400, change: 1200, changePercent: 1.78,
    volume: '3.4M', sector: 'Consumer', exchange: 'HOSE', industry: 'Food & Beverage',
    pe: 18.2, marketCap: '144.8T', open: 67500, high: 69100, low: 67200,
    about_vi: 'Công ty Cổ phần Sữa Việt Nam (Vinamilk) là doanh nghiệp sản xuất và kinh doanh sữa lớn nhất Việt Nam, chiếm hơn 55% thị phần sữa nước trong nước.',
    about_en: 'Vietnam Dairy Products Joint Stock Company (Vinamilk) is the largest dairy producer in Vietnam, holding over 55% of the domestic liquid milk market share.',
    signal: 'Buy', volatility: 'Medium (2.1%)', sentiment: 'Bullish', sentimentPct: 65,
    orderBook: [
      { price: '68,600', vol: '12,000', depth: '35%', isAsk: true },
      { price: '68,500', vol: '6,800',  depth: '20%', isAsk: true },
      { price: '68,450', vol: '2,500',  depth: '8%',  isAsk: true },
      { price: '68,350', vol: '5,100',  depth: '18%', isAsk: false },
      { price: '68,300', vol: '18,200', depth: '55%', isAsk: false },
      { price: '68,200', vol: '9,400',  depth: '28%', isAsk: false },
    ],
    candles: [
      { isUp: true,  height: '55%', offset: '12%' }, { isUp: true,  height: '70%', offset: '18%' },
      { isUp: false, height: '45%', offset: '20%' }, { isUp: true,  height: '65%', offset: '15%' },
      { isUp: true,  height: '75%', offset: '8%'  }, { isUp: true,  height: '85%', offset: '22%' },
      { isUp: false, height: '60%', offset: '10%' },
    ],
  },
  VCB: {
    symbol: 'VCB', name: 'Vietcombank', price: 89000, change: 1000, changePercent: 1.14,
    volume: '1.2M', sector: 'Financials', exchange: 'HOSE', industry: 'Banking',
    pe: 14.8, marketCap: '318.5T', open: 88200, high: 89500, low: 87900,
    about_vi: 'Ngân hàng TMCP Ngoại thương Việt Nam (Vietcombank) là một trong những ngân hàng thương mại lớn nhất Việt Nam, với mạng lưới hơn 500 chi nhánh và phòng giao dịch trên toàn quốc.',
    about_en: 'Joint Stock Commercial Bank for Foreign Trade of Vietnam (Vietcombank) is one of the largest commercial banks in Vietnam, with a network of over 500 branches nationwide.',
    signal: 'Hold', volatility: 'Low (0.9%)', sentiment: 'Neutral', sentimentPct: 50,
    orderBook: [
      { price: '89,200', vol: '8,500',  depth: '28%', isAsk: true },
      { price: '89,100', vol: '4,200',  depth: '14%', isAsk: true },
      { price: '89,050', vol: '1,800',  depth: '6%',  isAsk: true },
      { price: '88,950', vol: '3,600',  depth: '12%', isAsk: false },
      { price: '88,900', vol: '15,400', depth: '50%', isAsk: false },
      { price: '88,800', vol: '7,200',  depth: '24%', isAsk: false },
    ],
    candles: [
      { isUp: true,  height: '50%', offset: '8%'  }, { isUp: false, height: '40%', offset: '15%' },
      { isUp: true,  height: '60%', offset: '12%' }, { isUp: true,  height: '55%', offset: '20%' },
      { isUp: false, height: '45%', offset: '18%' }, { isUp: true,  height: '65%', offset: '10%' },
      { isUp: true,  height: '70%', offset: '14%' },
    ],
  },
  HPG: {
    symbol: 'HPG', name: 'Hoa Phat Group', price: 28100, change: -200, changePercent: -0.71,
    volume: '8.6M', sector: 'Materials', exchange: 'HOSE', industry: 'Steel',
    pe: 9.4, marketCap: '163.2T', open: 28400, high: 28600, low: 27900,
    about_vi: 'Tập đoàn Hòa Phát là tập đoàn sản xuất thép lớn nhất Việt Nam và nằm trong top 50 doanh nghiệp thép lớn nhất thế giới, với công suất sản xuất thép thô đạt 8,5 triệu tấn/năm.',
    about_en: 'Hoa Phat Group is the largest steel producer in Vietnam and ranks among the top 50 largest steel companies in the world, with crude steel production capacity of 8.5 million tons per year.',
    signal: 'Buy', volatility: 'High (3.2%)', sentiment: 'Bullish', sentimentPct: 68,
    orderBook: [
      { price: '28,300', vol: '22,000', depth: '55%', isAsk: true },
      { price: '28,200', vol: '11,500', depth: '30%', isAsk: true },
      { price: '28,150', vol: '5,200',  depth: '13%', isAsk: true },
      { price: '28,050', vol: '8,800',  depth: '22%', isAsk: false },
      { price: '28,000', vol: '35,600', depth: '88%', isAsk: false },
      { price: '27,900', vol: '14,200', depth: '36%', isAsk: false },
    ],
    candles: [
      { isUp: false, height: '65%', offset: '15%' }, { isUp: true,  height: '80%', offset: '25%' },
      { isUp: false, height: '50%', offset: '20%' }, { isUp: false, height: '45%', offset: '12%' },
      { isUp: true,  height: '70%', offset: '18%' }, { isUp: false, height: '55%', offset: '22%' },
      { isUp: true,  height: '60%', offset: '8%'  },
    ],
  },
  MWG: {
    symbol: 'MWG', name: 'The Gioi Di Dong', price: 48200, change: 700, changePercent: 1.47,
    volume: '4.1M', sector: 'Consumer', exchange: 'HOSE', industry: 'Retail',
    pe: 22.1, marketCap: '68.4T', open: 47600, high: 48500, low: 47400,
    about_vi: 'Công ty Cổ phần Đầu tư Thế Giới Di Động là nhà bán lẻ điện thoại di động và điện máy lớn nhất Việt Nam, vận hành chuỗi cửa hàng Thế Giới Di Động và Điện Máy Xanh.',
    about_en: 'Mobile World Investment Corporation is the largest mobile phone and electronics retailer in Vietnam, operating the Mobile World and Dien May Xanh store chains.',
    signal: 'Buy', volatility: 'Medium (1.8%)', sentiment: 'Bullish', sentimentPct: 70,
    orderBook: [
      { price: '48,400', vol: '9,200',  depth: '30%', isAsk: true },
      { price: '48,300', vol: '5,100',  depth: '17%', isAsk: true },
      { price: '48,250', vol: '2,400',  depth: '8%',  isAsk: true },
      { price: '48,150', vol: '4,800',  depth: '16%', isAsk: false },
      { price: '48,100', vol: '19,600', depth: '65%', isAsk: false },
      { price: '48,000', vol: '8,900',  depth: '30%', isAsk: false },
    ],
    candles: [
      { isUp: true,  height: '60%', offset: '14%' }, { isUp: true,  height: '75%', offset: '20%' },
      { isUp: false, height: '50%', offset: '16%' }, { isUp: true,  height: '70%', offset: '22%' },
      { isUp: true,  height: '85%', offset: '10%' }, { isUp: false, height: '65%', offset: '18%' },
      { isUp: true,  height: '80%', offset: '12%' },
    ],
  },
};

// ── Screener full stock list ──────────────────────────────────────────────────
export interface ScreenerStock {
  symbol: string; name: string; exchange: string; sector: string;
  price: string; change: string; vol: string; score: number;
  isUp: boolean; pe: number; roa: number; roe: number; dividendYield: number;
  rsi: number; macd: 'bullish' | 'bearish' | 'neutral';
}

export const SCREENER_STOCKS: ScreenerStock[] = [
  { symbol: 'FPT',  name: 'FPT Corp',          exchange: 'HOSE', sector: 'Technology', price: '128,500', change: '+1.98%', vol: '5.2M',  score: 94, isUp: true,  pe: 21.5, roa: 18.2, roe: 24.1, dividendYield: 1.8, rsi: 62, macd: 'bullish' },
  { symbol: 'DGC',  name: 'Duc Giang Chemicals',exchange: 'HOSE', sector: 'Materials',  price: '115,200', change: '+2.45%', vol: '2.1M',  score: 88, isUp: true,  pe: 12.3, roa: 22.4, roe: 28.6, dividendYield: 2.1, rsi: 58, macd: 'bullish' },
  { symbol: 'MWG',  name: 'The Gioi Di Dong',   exchange: 'HOSE', sector: 'Consumer',   price: '48,200',  change: '+1.47%', vol: '4.1M',  score: 81, isUp: true,  pe: 22.1, roa: 14.8, roe: 19.2, dividendYield: 0.0, rsi: 55, macd: 'bullish' },
  { symbol: 'VNM',  name: 'Vinamilk',           exchange: 'HOSE', sector: 'Consumer',   price: '68,400',  change: '+1.78%', vol: '3.4M',  score: 85, isUp: true,  pe: 18.2, roa: 16.5, roe: 21.3, dividendYield: 4.2, rsi: 60, macd: 'bullish' },
  { symbol: 'GMD',  name: 'Gemadept',           exchange: 'HOSE', sector: 'Logistics',  price: '72,500',  change: '-0.80%', vol: '1.8M',  score: 79, isUp: false, pe: 15.6, roa: 11.2, roe: 14.8, dividendYield: 3.1, rsi: 44, macd: 'neutral' },
  { symbol: 'TCH',  name: 'Hoang Huy',          exchange: 'HOSE', sector: 'Real Estate',price: '18,400',  change: '-1.20%', vol: '12.4M', score: 72, isUp: false, pe: 8.4,  roa: 9.6,  roe: 12.1, dividendYield: 0.0, rsi: 38, macd: 'bearish' },
  { symbol: 'VCB',  name: 'Vietcombank',        exchange: 'HOSE', sector: 'Financials', price: '89,000',  change: '+1.14%', vol: '1.2M',  score: 82, isUp: true,  pe: 14.8, roa: 1.8,  roe: 18.4, dividendYield: 1.5, rsi: 52, macd: 'neutral' },
  { symbol: 'HPG',  name: 'Hoa Phat Group',     exchange: 'HOSE', sector: 'Materials',  price: '28,100',  change: '-0.71%', vol: '8.6M',  score: 76, isUp: false, pe: 9.4,  roa: 8.2,  roe: 11.6, dividendYield: 0.0, rsi: 46, macd: 'neutral' },
  { symbol: 'ACB',  name: 'Asia Commercial Bank',exchange: 'HOSE',sector: 'Financials', price: '24,800',  change: '+0.81%', vol: '6.8M',  score: 80, isUp: true,  pe: 8.2,  roa: 2.1,  roe: 22.8, dividendYield: 2.0, rsi: 57, macd: 'bullish' },
  { symbol: 'VIC',  name: 'Vingroup',           exchange: 'HOSE', sector: 'Real Estate',price: '43,500',  change: '+2.00%', vol: '5.0M',  score: 68, isUp: true,  pe: 35.2, roa: 2.4,  roe: 5.8,  dividendYield: 0.0, rsi: 63, macd: 'bullish' },
  { symbol: 'MSN',  name: 'Masan Group',        exchange: 'HOSE', sector: 'Consumer',   price: '62,100',  change: '-1.90%', vol: '2.2M',  score: 71, isUp: false, pe: 28.4, roa: 4.2,  roe: 8.6,  dividendYield: 0.0, rsi: 41, macd: 'bearish' },
  { symbol: 'TCB',  name: 'Techcombank',        exchange: 'HOSE', sector: 'Financials', price: '22,400',  change: '+0.45%', vol: '9.1M',  score: 78, isUp: true,  pe: 7.8,  roa: 2.8,  roe: 24.2, dividendYield: 0.0, rsi: 53, macd: 'neutral' },
  { symbol: 'VHM',  name: 'Vinhomes',           exchange: 'HOSE', sector: 'Real Estate',price: '38,200',  change: '-4.10%', vol: '7.4M',  score: 62, isUp: false, pe: 12.1, roa: 6.8,  roe: 14.2, dividendYield: 0.0, rsi: 32, macd: 'bearish' },
  { symbol: 'BID',  name: 'BIDV',               exchange: 'HOSE', sector: 'Financials', price: '48,600',  change: '+1.80%', vol: '3.2M',  score: 77, isUp: true,  pe: 13.2, roa: 0.9,  roe: 16.8, dividendYield: 1.2, rsi: 56, macd: 'bullish' },
  { symbol: 'NVL',  name: 'Novaland',           exchange: 'HOSE', sector: 'Real Estate',price: '12,800',  change: '+2.20%', vol: '15.6M', score: 55, isUp: true,  pe: 0.0,  roa: -2.1, roe: -4.8, dividendYield: 0.0, rsi: 48, macd: 'neutral' },
  { symbol: 'VPB',  name: 'VPBank',             exchange: 'HOSE', sector: 'Financials', price: '18,600',  change: '-3.20%', vol: '11.2M', score: 65, isUp: false, pe: 9.6,  roa: 1.6,  roe: 14.4, dividendYield: 0.0, rsi: 35, macd: 'bearish' },
  { symbol: 'MBB',  name: 'MB Bank',            exchange: 'HOSE', sector: 'Financials', price: '21,500',  change: '-1.50%', vol: '8.8M',  score: 74, isUp: false, pe: 7.2,  roa: 2.4,  roe: 20.6, dividendYield: 0.0, rsi: 42, macd: 'bearish' },
  { symbol: 'PNJ',  name: 'Phu Nhuan Jewelry',  exchange: 'HOSE', sector: 'Consumer',   price: '88,500',  change: '+1.15%', vol: '0.9M',  score: 83, isUp: true,  pe: 16.8, roa: 15.2, roe: 22.4, dividendYield: 2.8, rsi: 59, macd: 'bullish' },
  { symbol: 'REE',  name: 'Refrigeration Elec', exchange: 'HOSE', sector: 'Utilities',  price: '62,800',  change: '+0.64%', vol: '1.1M',  score: 80, isUp: true,  pe: 11.4, roa: 12.8, roe: 16.2, dividendYield: 3.5, rsi: 54, macd: 'neutral' },
  { symbol: 'GAS',  name: 'PetroVietnam Gas',   exchange: 'HOSE', sector: 'Energy',     price: '82,400',  change: '+0.49%', vol: '0.8M',  score: 78, isUp: true,  pe: 16.2, roa: 14.6, roe: 18.8, dividendYield: 5.2, rsi: 51, macd: 'neutral' },
];

// ── Portfolio holdings ────────────────────────────────────────────────────────
export const PORTFOLIO_HOLDINGS = [
  { symbol: 'VIC', name: 'Vingroup JSC',   price: 43500, change: 2.0,  qty: 5000,  avgCost: 42100, isUp: true,  signal: 'Resistance Alert' },
  { symbol: 'HPG', name: 'Hoa Phat Group', price: 28100, change: -0.7, qty: 12000, avgCost: 26500, isUp: false, signal: 'Support Reached' },
  { symbol: 'VCB', name: 'Vietcombank',    price: 89000, change: 1.4,  qty: 2000,  avgCost: 90500, isUp: true,  signal: 'Volume Spike' },
  { symbol: 'FPT', name: 'FPT Corp',       price: 128500,change: 1.98, qty: 1000,  avgCost: 115000,isUp: true,  signal: 'Breakout' },
  { symbol: 'VNM', name: 'Vinamilk',       price: 68400, change: 1.78, qty: 3000,  avgCost: 72000, isUp: true,  signal: 'Oversold Bounce' },
  { symbol: 'MWG', name: 'The Gioi Di Dong',price:48200, change: 1.47, qty: 2500,  avgCost: 44000, isUp: true,  signal: 'Golden Cross' },
];

// ── Performance chart data per period ─────────────────────────────────────────
export const PERF_CHART: Record<string, { path: string; area: string; xLabels: string[]; yLabels: string[] }> = {
  '1W': {
    path: 'M0,60 T20,55 T40,50 T60,45 T80,40 T100,30',
    area: 'M0,60 T20,55 T40,50 T60,45 T80,40 T100,30 L100,100 L0,100 Z',
    xLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    yLabels: ['1.28B', '1.25B', '1.22B', '1.20B'],
  },
  '1M': {
    path: 'M0,80 Q10,70 20,75 T40,60 T60,40 T80,30 T100,10',
    area: 'M0,80 Q10,70 20,75 T40,60 T60,40 T80,30 T100,10 L100,100 L0,100 Z',
    xLabels: ['Oct 1', 'Oct 8', 'Oct 15', 'Oct 22'],
    yLabels: ['1.3B', '1.2B', '1.1B', '1.0B'],
  },
  '3M': {
    path: 'M0,90 T25,75 T50,55 T75,35 T100,15',
    area: 'M0,90 T25,75 T50,55 T75,35 T100,15 L100,100 L0,100 Z',
    xLabels: ['Aug', 'Sep', 'Oct', 'Nov'],
    yLabels: ['1.4B', '1.2B', '1.0B', '0.9B'],
  },
  'YTD': {
    path: 'M0,95 T15,85 T30,70 T50,60 T70,40 T85,25 T100,10',
    area: 'M0,95 T15,85 T30,70 T50,60 T70,40 T85,25 T100,10 L100,100 L0,100 Z',
    xLabels: ['Jan', 'Apr', 'Jul', 'Oct'],
    yLabels: ['1.5B', '1.2B', '0.9B', '0.7B'],
  },
};

// ── Heatmap data ──────────────────────────────────────────────────────────────
export const HEATMAP_SECTORS = [
  {
    name: 'FINANCIALS', nameVi: 'TÀI CHÍNH', change: '+1.2%', isUp: true, colSpan: 6,
    cells: [
      { symbol: 'VCB', change: '+3.4%', color: 'bg-[#0b5e28]', flex: '55%' },
      { symbol: 'BID', change: '+1.8%', color: 'bg-[#117b37]', flex: '55%' },
      { symbol: 'VPB', change: '-3.2%', color: 'bg-[#611010]', height: '40%' },
      { symbol: 'TCB', change: '+0.1%', color: 'bg-[#272a31]', height: '30%' },
      { symbol: 'MBB', change: '-1.5%', color: 'bg-[#8b1a1a]', height: 'flex' },
    ],
  },
  {
    name: 'REAL ESTATE', nameVi: 'BẤT ĐỘNG SẢN', change: '-2.4%', isUp: false, colSpan: 4,
    cells: [
      { symbol: 'VHM', change: '-4.1%', color: 'bg-[#611010]' },
      { symbol: 'VIC', change: '-2.8%', color: 'bg-[#8b1a1a]' },
      { symbol: 'NVL', change: '+2.2%', color: 'bg-[#117b37]' },
    ],
  },
  {
    name: 'MATERIALS', nameVi: 'VẬT LIỆU', change: '+2.5%', isUp: true, colSpan: 2,
    cells: [{ symbol: 'HPG', change: '+2.5%', color: 'bg-[#117b37]' }],
  },
  {
    name: 'CONSUMER', nameVi: 'TIÊU DÙNG', change: '-0.8%', isUp: false, colSpan: 2,
    cells: [
      { symbol: 'VNM', change: '-0.2%', color: 'bg-[#272a31]' },
      { symbol: 'MSN', change: '-1.9%', color: 'bg-[#8b1a1a]' },
    ],
  },
];

// ── News ──────────────────────────────────────────────────────────────────────
export const NEWS_ITEMS: NewsItem[] = [
  { id: '1', title: 'VN-Index tăng mạnh, vượt mốc 1.250 điểm trong phiên sáng', summary: 'Thị trường chứng khoán Việt Nam ghi nhận phiên tăng điểm ấn tượng với VN-Index vượt ngưỡng kháng cự 1.250 điểm, thanh khoản đạt 18.500 tỷ đồng.', category: 'Thị trường', source: 'VnExpress', time: '09:45', tags: ['VN-Index', 'Thị trường'] },
  { id: '2', title: 'FPT báo lãi quý 3 tăng 22%, vượt kế hoạch năm', summary: 'Tập đoàn FPT công bố kết quả kinh doanh quý 3/2024 với doanh thu đạt 14.200 tỷ đồng, lợi nhuận sau thuế tăng 22% so với cùng kỳ năm ngoái.', category: 'Doanh nghiệp', source: 'CafeF', time: '10:15', tags: ['FPT', 'Kết quả kinh doanh'] },
  { id: '3', title: 'Ngân hàng Nhà nước giữ nguyên lãi suất điều hành', summary: 'NHNN quyết định giữ nguyên các mức lãi suất điều hành trong bối cảnh lạm phát được kiểm soát tốt và tăng trưởng kinh tế đạt mục tiêu.', category: 'Vĩ mô', source: 'Tuổi Trẻ', time: '11:00', tags: ['Lãi suất', 'NHNN'] },
  { id: '4', title: 'Vinamilk ký hợp đồng xuất khẩu 50 triệu USD sang Trung Đông', summary: 'VNM vừa ký kết hợp đồng xuất khẩu sữa trị giá 50 triệu USD sang thị trường Trung Đông, mở ra cơ hội tăng trưởng doanh thu quốc tế.', category: 'Doanh nghiệp', source: 'Nhịp Cầu Đầu Tư', time: '13:30', tags: ['VNM', 'Xuất khẩu'] },
  { id: '5', title: 'Hòa Phát khởi công dự án thép Dung Quất 2 trị giá 85.000 tỷ', summary: 'Tập đoàn Hòa Phát chính thức khởi công giai đoạn 2 khu liên hợp sản xuất thép Dung Quất với tổng vốn đầu tư 85.000 tỷ đồng, công suất 5,6 triệu tấn/năm.', category: 'Doanh nghiệp', source: 'VietStock', time: '14:00', tags: ['HPG', 'Đầu tư'] },
  { id: '6', title: 'Khối ngoại mua ròng 1.200 tỷ đồng, tập trung vào nhóm ngân hàng', summary: 'Nhà đầu tư nước ngoài tiếp tục mua ròng trên HOSE với giá trị 1.200 tỷ đồng, trong đó VCB và BID là hai mã được mua nhiều nhất.', category: 'Thị trường', source: 'Đầu Tư Chứng Khoán', time: '15:00', tags: ['Khối ngoại', 'Ngân hàng'] },
  { id: '7', title: 'GDP quý 3 tăng 7,4%, cao nhất trong 2 năm qua', summary: 'Tổng cục Thống kê công bố GDP quý 3/2024 tăng 7,4% so với cùng kỳ, vượt kỳ vọng của các chuyên gia và là mức tăng cao nhất kể từ quý 3/2022.', category: 'Vĩ mô', source: 'VnEconomy', time: '08:00', tags: ['GDP', 'Kinh tế vĩ mô'] },
  { id: '8', title: 'Techcombank phát hành 5.000 tỷ trái phiếu kỳ hạn 5 năm', summary: 'TCB thông báo phát hành thành công 5.000 tỷ đồng trái phiếu kỳ hạn 5 năm với lãi suất 7,2%/năm, thu hút sự quan tâm lớn từ nhà đầu tư tổ chức.', category: 'Trái phiếu', source: 'CafeF', time: '16:00', tags: ['TCB', 'Trái phiếu'] },
];

// ── Watchlist ─────────────────────────────────────────────────────────────────
export const WATCHLIST_STOCKS = ['FPT', 'VNM', 'VCB'];

// ── Liquidity chart data ──────────────────────────────────────────────────────
export const LIQUIDITY_DATA = [42, 58, 35, 72, 68, 88, 95, 82, 64, 78];

// ── Trading history per stock ─────────────────────────────────────────────────
export interface TradingDay {
  date: string; price: number; change: number; changePct: number;
  volume: number; value: number; // value in tỷ VNĐ
}

function genHistory(basePrice: number, days: number, seed: number): TradingDay[] {
  const dates: TradingDay[] = [];
  let price = basePrice;
  const months = ['01','02','03','04','05'];
  let d = 8, m = 0;
  for (let i = 0; i < days; i++) {
    const rng = Math.sin(seed * (i + 1) * 9301 + 49297) * 0.5 + 0.5;
    const delta = (rng - 0.48) * basePrice * 0.025;
    const prev = price;
    price = Math.max(basePrice * 0.7, Math.min(basePrice * 1.3, price + delta));
    const change = price - prev;
    const vol = Math.round(3000000 + rng * 12000000);
    dates.unshift({
      date: `${String(d).padStart(2,'0')}/${months[m]}`,
      price: Math.round(price * 10) / 10,
      change: Math.round(change * 100) / 100,
      changePct: Math.round((change / prev) * 10000) / 100,
      volume: vol,
      value: Math.round(vol * price / 1e11 * 100) / 100,
    });
    d--;
    if (d < 1) { d = 28; m = Math.min(m + 1, 4); }
  }
  return dates;
}

export const TRADING_HISTORY: Record<string, TradingDay[]> = {
  FPT:  genHistory(72.9,  30, 1),
  VNM:  genHistory(68.4,  30, 2),
  VCB:  genHistory(89.0,  30, 3),
  HPG:  genHistory(28.1,  30, 4),
  MWG:  genHistory(48.2,  30, 5),
  DGC:  genHistory(115.2, 30, 6),
  ACB:  genHistory(24.8,  30, 7),
  VIC:  genHistory(43.5,  30, 8),
  MSN:  genHistory(62.1,  30, 9),
  TCB:  genHistory(22.4,  30, 10),
  VHM:  genHistory(38.2,  30, 11),
  BID:  genHistory(48.6,  30, 12),
  NVL:  genHistory(12.8,  30, 13),
  VPB:  genHistory(18.6,  30, 14),
  MBB:  genHistory(21.5,  30, 15),
  PNJ:  genHistory(88.5,  30, 16),
  REE:  genHistory(62.8,  30, 17),
  GAS:  genHistory(82.4,  30, 18),
  GMD:  genHistory(72.5,  30, 19),
  TCH:  genHistory(18.4,  30, 20),
};

// ── Candlestick OHLCV per stock per period ────────────────────────────────────
export interface Candle { o: number; h: number; l: number; c: number; v: number; t: string; }

function genCandles(base: number, count: number, seed: number, labels: string[]): Candle[] {
  const out: Candle[] = [];
  let price = base;
  for (let i = 0; i < count; i++) {
    const r1 = Math.abs(Math.sin(seed * (i * 7 + 1) * 9301)) * 0.03;
    const r2 = Math.abs(Math.sin(seed * (i * 3 + 2) * 4931)) * 0.015;
    const dir = Math.sin(seed * i * 1234) > 0 ? 1 : -1;
    const o = price;
    const c = price * (1 + dir * r1);
    const h = Math.max(o, c) * (1 + r2);
    const l = Math.min(o, c) * (1 - r2);
    const v = Math.round(2e6 + Math.abs(Math.sin(seed * i)) * 1.5e7);
    out.push({ o: Math.round(o*10)/10, h: Math.round(h*10)/10, l: Math.round(l*10)/10, c: Math.round(c*10)/10, v, t: labels[i] ?? String(i) });
    price = c;
  }
  return out;
}

const MONTH_LABELS_3M = ['02/03','09/03','16/03','23/03','30/03','06/04','13/04','20/04','27/04','04/05','11/05'];
const MONTH_LABELS_1M = ['01/04','05/04','10/04','15/04','20/04','25/04','30/04','05/05','10/05','15/05'];
const MONTH_LABELS_6M = ['Nov','Dec','Jan','Feb','Mar','Apr','May'];
const MONTH_LABELS_1Y = ['Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May'];

export const CANDLE_DATA: Record<string, Record<string, Candle[]>> = Object.fromEntries(
  Object.entries({
    FPT:72.9, VNM:68.4, VCB:89.0, HPG:28.1, MWG:48.2,
    DGC:115.2, ACB:24.8, VIC:43.5, MSN:62.1, TCB:22.4,
    VHM:38.2, BID:48.6, NVL:12.8, VPB:18.6, MBB:21.5,
    PNJ:88.5, REE:62.8, GAS:82.4, GMD:72.5, TCH:18.4,
  }).map(([sym, base]) => [sym, {
    '1T':  genCandles(base, 22, base, MONTH_LABELS_1M),
    '3T':  genCandles(base * 1.15, 11, base * 2, MONTH_LABELS_3M),
    '6T':  genCandles(base * 1.25, 7,  base * 3, MONTH_LABELS_6M),
    '1N':  genCandles(base * 1.4,  12, base * 4, MONTH_LABELS_1Y),
    '3N':  genCandles(base * 1.8,  12, base * 5, MONTH_LABELS_1Y),
    'Tất cả': genCandles(base * 2.2, 12, base * 6, MONTH_LABELS_1Y),
  }])
);
