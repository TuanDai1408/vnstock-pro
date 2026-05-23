/**
 * Stock API Service - Lấy dữ liệu thực từ VNDirect dchart API (miễn phí, không cần key)
 *
 * API Base: https://dchart-api.vndirect.com.vn/dchart/history
 * Proxy qua Vite: /api/vndirect/dchart/history
 *
 * Tối ưu hiệu suất:
 *   - In-memory cache với TTL (5 phút cho snapshot, 1 phút cho intraday)
 *   - Concurrency limiter (max 10 requests đồng thời)
 *   - Deduplication: cùng 1 symbol đang fetch sẽ không gọi lại
 *   - Batch parallel thay vì sequential
 */

import type { StockInfo } from '../types';
import type { Candle, TradingDay, ScreenerStock } from '../data/mockData';

// ─── Config ───────────────────────────────────────────────────────────────────
const BASE_URL = '/api/vndirect/dchart/history';
const SEARCH_URL = '/api/vndirect/dchart/search';
const MAX_CONCURRENCY = 10;       // Số request đồng thời tối đa
const CACHE_TTL_MS = 5 * 60_000; // Cache 5 phút cho giá
const CACHE_TTL_CANDLE = 60_000; // Cache 1 phút cho candle

// ─── Concurrency Limiter ──────────────────────────────────────────────────────
class ConcurrencyPool {
  private running = 0;
  private queue: (() => void)[] = [];

  constructor(private limit: number) {}

  async run<T>(fn: () => Promise<T>): Promise<T> {
    if (this.running >= this.limit) {
      await new Promise<void>(resolve => this.queue.push(resolve));
    }
    this.running++;
    try {
      return await fn();
    } finally {
      this.running--;
      const next = this.queue.shift();
      if (next) next();
    }
  }
}

const pool = new ConcurrencyPool(MAX_CONCURRENCY);

// ─── In-Memory Cache ──────────────────────────────────────────────────────────
interface CacheEntry<T> {
  data: T;
  ts: number;
}

const ohlcvCache = new Map<string, CacheEntry<RawOHLCV>>();
const snapshotCache = new Map<string, CacheEntry<StockInfo>>();

// Deduplication: tránh gọi cùng 1 URL nhiều lần đồng thời
const inflightRequests = new Map<string, Promise<any>>();

function getCached<T>(cache: Map<string, CacheEntry<T>>, key: string, ttl: number): T | null {
  const entry = cache.get(key);
  if (entry && Date.now() - entry.ts < ttl) return entry.data;
  return null;
}

function setCache<T>(cache: Map<string, CacheEntry<T>>, key: string, data: T) {
  cache.set(key, { data, ts: Date.now() });
}

// ─── Fetch all symbols from API ───────────────────────────────────────────────
export interface SymbolInfo {
  symbol: string;
  name: string;
  exchange: string;
  type: string;
}

let _cachedSymbols: SymbolInfo[] | null = null;

// Preload từ file JSON tĩnh (instant, không cần network)
async function preloadSymbolsFromJSON(): Promise<SymbolInfo[]> {
  try {
    const mod = await import('../data/allSymbols.json');
    const data = mod.default || mod;
    if (data.stocks && Array.isArray(data.stocks)) {
      return data.stocks.map((s: any) => ({
        symbol: s.symbol,
        name: s.name || '',
        exchange: s.exchange || '',
        type: s.type || 'CỔ PHIẾU',
      }));
    }
  } catch { /* ignore */ }
  return [];
}

export async function fetchAllSymbols(): Promise<SymbolInfo[]> {
  if (_cachedSymbols) return _cachedSymbols;

  // Bước 1: Load ngay từ file JSON (instant)
  const preloaded = await preloadSymbolsFromJSON();
  if (preloaded.length > 0) {
    _cachedSymbols = preloaded;
    // Bước 2: Refresh từ API ở background (không block)
    refreshSymbolsFromAPI();
    return _cachedSymbols;
  }

  // Fallback: nếu không có file JSON, fetch từ API
  await refreshSymbolsFromAPI();
  return _cachedSymbols ?? [];
}

async function refreshSymbolsFromAPI() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split('');
  const map = new Map<string, SymbolInfo>();

  const batchSize = 9; // 9 requests song song mỗi batch
  for (let i = 0; i < chars.length; i += batchSize) {
    const batch = chars.slice(i, i + batchSize);
    const promises = batch.map(async (c) => {
      try {
        const res = await fetch(`${SEARCH_URL}?query=${c}&limit=500`);
        if (!res.ok) return [];
        const data = await res.json();
        return Array.isArray(data) ? data : (data.value || []);
      } catch { return []; }
    });
    const results = await Promise.all(promises);
    for (const items of results) {
      for (const item of items) {
        if (item.symbol && !map.has(item.symbol)) {
          map.set(item.symbol, {
            symbol: item.symbol,
            name: item.description || item.full_name || '',
            exchange: item.exchange || '',
            type: item.type || '',
          });
        }
      }
    }
  }

  if (map.size > 0) {
    _cachedSymbols = [...map.values()].sort((a, b) => a.symbol.localeCompare(b.symbol));
  }
}

// Danh sách mã cổ phiếu chính (fallback nếu API chưa load xong)
export const STOCK_SYMBOLS = [
  'FPT', 'VNM', 'VCB', 'HPG', 'MWG', 'DGC', 'ACB', 'VIC', 'MSN', 'TCB',
  'VHM', 'BID', 'NVL', 'VPB', 'MBB', 'PNJ', 'REE', 'GAS', 'GMD', 'TCH',
];

// Mapping tên đầy đủ
const STOCK_NAMES: Record<string, { name: string; sector: string; exchange: string; industry: string }> = {
  FPT: { name: 'FPT Corp', sector: 'Technology', exchange: 'HOSE', industry: 'IT Services' },
  VNM: { name: 'Vinamilk', sector: 'Consumer', exchange: 'HOSE', industry: 'Food & Beverage' },
  VCB: { name: 'Vietcombank', sector: 'Financials', exchange: 'HOSE', industry: 'Banking' },
  HPG: { name: 'Hoa Phat Group', sector: 'Materials', exchange: 'HOSE', industry: 'Steel' },
  MWG: { name: 'The Gioi Di Dong', sector: 'Consumer', exchange: 'HOSE', industry: 'Retail' },
  DGC: { name: 'Duc Giang Chemicals', sector: 'Materials', exchange: 'HOSE', industry: 'Chemicals' },
  ACB: { name: 'Asia Commercial Bank', sector: 'Financials', exchange: 'HOSE', industry: 'Banking' },
  VIC: { name: 'Vingroup', sector: 'Real Estate', exchange: 'HOSE', industry: 'Conglomerate' },
  MSN: { name: 'Masan Group', sector: 'Consumer', exchange: 'HOSE', industry: 'Consumer Goods' },
  TCB: { name: 'Techcombank', sector: 'Financials', exchange: 'HOSE', industry: 'Banking' },
  VHM: { name: 'Vinhomes', sector: 'Real Estate', exchange: 'HOSE', industry: 'Real Estate' },
  BID: { name: 'BIDV', sector: 'Financials', exchange: 'HOSE', industry: 'Banking' },
  NVL: { name: 'Novaland', sector: 'Real Estate', exchange: 'HOSE', industry: 'Real Estate' },
  VPB: { name: 'VPBank', sector: 'Financials', exchange: 'HOSE', industry: 'Banking' },
  MBB: { name: 'MB Bank', sector: 'Financials', exchange: 'HOSE', industry: 'Banking' },
  PNJ: { name: 'Phu Nhuan Jewelry', sector: 'Consumer', exchange: 'HOSE', industry: 'Jewelry' },
  REE: { name: 'Refrigeration Elec', sector: 'Utilities', exchange: 'HOSE', industry: 'Utilities' },
  GAS: { name: 'PetroVietnam Gas', sector: 'Energy', exchange: 'HOSE', industry: 'Oil & Gas' },
  GMD: { name: 'Gemadept', sector: 'Logistics', exchange: 'HOSE', industry: 'Logistics' },
  TCH: { name: 'Hoang Huy', sector: 'Real Estate', exchange: 'HOSE', industry: 'Real Estate' },
};

// ─── Raw API call ─────────────────────────────────────────────────────────────
interface RawOHLCV {
  t: number[];
  o: number[];
  h: number[];
  l: number[];
  c: number[];
  v: number[];
  s: string;
}

export async function fetchOHLCV(
  symbol: string,
  resolution: string = 'D',
  fromTs?: number,
  toTs?: number,
): Promise<RawOHLCV | null> {
  const now = Math.floor(Date.now() / 1000);
  const from = fromTs ?? now - 30 * 86400;
  const to = toTs ?? now;

  const cacheKey = `${symbol}:${resolution}:${from}:${to}`;

  // Check cache
  const cached = getCached(ohlcvCache, cacheKey, resolution === '1' ? CACHE_TTL_CANDLE : CACHE_TTL_MS);
  if (cached) return cached;

  // Deduplication: nếu đang có request giống hệt, chờ nó xong
  if (inflightRequests.has(cacheKey)) {
    return inflightRequests.get(cacheKey) as Promise<RawOHLCV | null>;
  }

  const url = `${BASE_URL}?symbol=${symbol}&resolution=${resolution}&from=${from}&to=${to}`;

  const promise = pool.run(async () => {
    try {
      const res = await fetch(url);
      if (!res.ok) return null;
      const data: RawOHLCV = await res.json();
      if (data.s !== 'ok' || !data.t || data.t.length === 0) return null;
      setCache(ohlcvCache, cacheKey, data);
      return data;
    } catch {
      return null;
    } finally {
      inflightRequests.delete(cacheKey);
    }
  });

  inflightRequests.set(cacheKey, promise);
  return promise;
}

// ─── Fetch Market Indices (VN-Index, HNX, UPCOM) ─────────────────────────────
export interface IndexData {
  name: string;
  value: string;
  change: string;
  percent: string;
  isUp: boolean;
}

export async function fetchIndices(): Promise<IndexData[]> {
  const symbols = ['VNINDEX', 'HNX', 'UPCOM'];
  const names = ['VN-Index', 'HNX-Index', 'UPCOM'];
  const from = Math.floor(Date.now() / 1000) - 5 * 86400;

  // Fetch tất cả indices song song
  const dataArr = await Promise.all(symbols.map(s => fetchOHLCV(s, 'D', from)));

  return dataArr.map((data, i) => {
    if (data && data.c.length >= 2) {
      const latest = data.c[data.c.length - 1];
      const prev = data.c[data.c.length - 2];
      const change = latest - prev;
      const percent = (change / prev) * 100;
      return {
        name: names[i],
        value: latest.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
        change: `${change >= 0 ? '+' : ''}${change.toFixed(2)}`,
        percent: `${percent >= 0 ? '+' : ''}${percent.toFixed(2)}%`,
        isUp: change >= 0,
      };
    }
    return { name: names[i], value: '---', change: '0', percent: '0%', isUp: true };
  });
}

// ─── Fetch Stock Snapshot (latest price + change) ─────────────────────────────
export async function fetchStockSnapshot(symbol: string): Promise<StockInfo | null> {
  // Check snapshot cache
  const cached = getCached(snapshotCache, symbol, CACHE_TTL_MS);
  if (cached) return cached;

  const data = await fetchOHLCV(symbol, 'D', Math.floor(Date.now() / 1000) - 5 * 86400);
  if (!data || data.c.length < 2) return null;

  const latest = data.c[data.c.length - 1];
  const prev = data.c[data.c.length - 2];
  const change = latest - prev;
  const changePercent = (change / prev) * 100;
  const volume = data.v[data.v.length - 1];
  const meta = STOCK_NAMES[symbol];

  const result: StockInfo = {
    symbol,
    name: meta?.name ?? symbol,
    price: latest * 1000,
    change: change * 1000,
    changePercent: Math.round(changePercent * 100) / 100,
    volume: formatVolume(volume),
    sector: meta?.sector,
  };

  setCache(snapshotCache, symbol, result);
  return result;
}

// ─── Fetch multiple stocks (parallel with concurrency limit) ──────────────────
export async function fetchMultipleStocks(symbols: string[]): Promise<StockInfo[]> {
  const promises = symbols.map((s) => fetchStockSnapshot(s));
  const results = await Promise.all(promises);
  return results.filter((r): r is StockInfo => r !== null);
}

// ─── Fetch Screener Data ──────────────────────────────────────────────────────
export async function fetchScreenerStocks(symbols?: string[]): Promise<ScreenerStock[]> {
  const targetSymbols = symbols ?? STOCK_SYMBOLS;
  const stocks = await fetchMultipleStocks(targetSymbols);

  // Lấy thông tin exchange từ cache symbols nếu có
  const cachedSymbols = _cachedSymbols ?? [];

  return stocks.map((s) => {
    const meta = STOCK_NAMES[s.symbol];
    const cached = cachedSymbols.find(c => c.symbol === s.symbol);
    const exchange = meta?.exchange ?? cached?.exchange ?? 'HOSE';
    const sector = meta?.sector ?? 'Unknown';

    return {
      symbol: s.symbol,
      name: meta?.name ?? cached?.name ?? s.name,
      exchange,
      sector,
      price: (s.price / 1000).toLocaleString('en-US'),
      change: `${s.changePercent >= 0 ? '+' : ''}${s.changePercent.toFixed(2)}%`,
      vol: s.volume,
      score: Math.round(50 + s.changePercent * 5 + Math.random() * 20),
      isUp: s.changePercent >= 0,
      pe: 0,
      roa: 0,
      roe: 0,
      dividendYield: 0,
      rsi: Math.round(40 + Math.random() * 30),
      macd: s.changePercent > 1 ? 'bullish' : s.changePercent < -1 ? 'bearish' : 'neutral',
    };
  });
}

// ─── Fetch all symbols for search/screener ────────────────────────────────────
export async function fetchSymbolSearch(query: string): Promise<SymbolInfo[]> {
  if (!query || query.length < 1) {
    const all = await fetchAllSymbols();
    return all.slice(0, 100);
  }
  try {
    const res = await fetch(`${SEARCH_URL}?query=${encodeURIComponent(query)}&limit=100`);
    if (!res.ok) return [];
    const data = await res.json();
    const items = Array.isArray(data) ? data : (data.value || []);
    return items.map((item: any) => ({
      symbol: item.symbol,
      name: item.description || item.full_name || '',
      exchange: item.exchange || '',
      type: item.type || '',
    }));
  } catch { return []; }
}

// ─── Fetch Candle Data for chart ──────────────────────────────────────────────
type PeriodKey = '1T' | '3T' | '6T' | '1N' | '3N';

const PERIOD_DAYS: Record<PeriodKey, number> = {
  '1T': 30,
  '3T': 90,
  '6T': 180,
  '1N': 365,
  '3N': 365 * 3,
};

export async function fetchCandleData(symbol: string, period: PeriodKey): Promise<Candle[]> {
  const days = PERIOD_DAYS[period] ?? 30;
  const now = Math.floor(Date.now() / 1000);
  const from = now - days * 86400;

  // Dùng resolution phù hợp
  let resolution = 'D';
  if (days <= 7) resolution = '60'; // 1 giờ cho 1 tuần
  else if (days > 365) resolution = 'W'; // tuần cho > 1 năm

  const data = await fetchOHLCV(symbol, resolution, from, now);
  if (!data) return [];

  return data.t.map((t, i) => ({
    o: data.o[i],
    h: data.h[i],
    l: data.l[i],
    c: data.c[i],
    v: data.v[i],
    t: formatDate(t, days),
  }));
}

// ─── Fetch Trading History ────────────────────────────────────────────────────
export async function fetchTradingHistory(symbol: string, days: number = 30): Promise<TradingDay[]> {
  const now = Math.floor(Date.now() / 1000);
  const from = now - days * 86400;
  const data = await fetchOHLCV(symbol, 'D', from, now);
  if (!data) return [];

  const result: TradingDay[] = [];
  for (let i = 0; i < data.t.length; i++) {
    const date = new Date(data.t[i] * 1000);
    const dateStr = `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}`;
    const price = data.c[i];
    const prev = i > 0 ? data.c[i - 1] : data.o[i];
    const change = price - prev;
    const changePct = (change / prev) * 100;
    const volume = data.v[i];
    const value = Math.round((volume * price) / 1e5) / 100; // tỷ VNĐ (price đã ở đơn vị nghìn)

    result.push({
      date: dateStr,
      price: Math.round(price * 10) / 10,
      change: Math.round(change * 100) / 100,
      changePct: Math.round(changePct * 100) / 100,
      volume,
      value,
    });
  }

  return result;
}

// ─── Fetch Intraday Data ──────────────────────────────────────────────────────
export async function fetchIntraday(symbol: string): Promise<Candle[]> {
  const now = Math.floor(Date.now() / 1000);
  const from = now - 86400; // 1 ngày gần nhất
  const data = await fetchOHLCV(symbol, '1', from, now);
  if (!data) return [];

  return data.t.map((t, i) => {
    const d = new Date(t * 1000);
    return {
      o: data.o[i],
      h: data.h[i],
      l: data.l[i],
      c: data.c[i],
      v: data.v[i],
      t: `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`,
    };
  });
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatVolume(vol: number): string {
  if (vol >= 1e6) return `${(vol / 1e6).toFixed(1)}M`;
  if (vol >= 1e3) return `${(vol / 1e3).toFixed(0)}K`;
  return String(vol);
}

function formatDate(timestamp: number, rangeDays: number): string {
  const d = new Date(timestamp * 1000);
  if (rangeDays <= 30) {
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
  }
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[d.getMonth()];
}

// ─── Stock Detail Info (combines snapshot + extra data) ───────────────────────
export interface StockDetailInfo extends StockInfo {
  exchange: string;
  industry: string;
  about_vi: string;
  about_en: string;
  pe: number;
  marketCap: string;
  open: number;
  high: number;
  low: number;
  orderBook: { price: string; vol: string; depth: string; isAsk: boolean }[];
  signal: string;
  volatility: string;
  sentiment: string;
  sentimentPct: number;
}

export async function fetchStockDetail(symbol: string): Promise<StockDetailInfo | null> {
  const now = Math.floor(Date.now() / 1000);
  const data = await fetchOHLCV(symbol, 'D', now - 5 * 86400, now);
  if (!data || data.c.length < 1) return null;

  const idx = data.c.length - 1;
  const latest = data.c[idx];
  const prev = idx > 0 ? data.c[idx - 1] : data.o[idx];
  const change = latest - prev;
  const changePercent = (change / prev) * 100;
  const meta = STOCK_NAMES[symbol];

  // Tính volatility từ dữ liệu gần đây
  const returns = [];
  for (let i = 1; i < data.c.length; i++) {
    returns.push(Math.abs((data.c[i] - data.c[i - 1]) / data.c[i - 1]) * 100);
  }
  const avgVol = returns.length > 0 ? returns.reduce((a, b) => a + b, 0) / returns.length : 0;

  return {
    symbol,
    name: meta?.name ?? symbol,
    price: latest * 1000,
    change: change * 1000,
    changePercent: Math.round(changePercent * 100) / 100,
    volume: formatVolume(data.v[idx]),
    sector: meta?.sector,
    exchange: meta?.exchange ?? 'HOSE',
    industry: meta?.industry ?? '',
    about_vi: `${meta?.name ?? symbol} là một trong những công ty hàng đầu Việt Nam trong lĩnh vực ${meta?.industry ?? 'N/A'}.`,
    about_en: `${meta?.name ?? symbol} is one of Vietnam's leading companies in the ${meta?.industry ?? 'N/A'} sector.`,
    pe: 0, // Không có từ API price
    marketCap: 'N/A',
    open: data.o[idx] * 1000,
    high: data.h[idx] * 1000,
    low: data.l[idx] * 1000,
    orderBook: [], // Không có từ API này
    signal: changePercent > 1.5 ? 'Strong Buy' : changePercent > 0 ? 'Buy' : changePercent > -1.5 ? 'Hold' : 'Sell',
    volatility: `${avgVol < 1.5 ? 'Low' : avgVol < 3 ? 'Medium' : 'High'} (${avgVol.toFixed(1)}%)`,
    sentiment: changePercent > 0.5 ? 'Bullish' : changePercent < -0.5 ? 'Bearish' : 'Neutral',
    sentimentPct: Math.min(100, Math.max(0, 50 + changePercent * 10)),
  };
}
