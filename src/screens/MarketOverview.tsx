import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, TrendingUp, TrendingDown, X, ChevronDown } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useLang } from '@/src/context/LanguageContext';
import { type Candle, type TradingDay } from '@/src/data/mockData';
import {
  fetchIndices, fetchScreenerStocks, fetchTradingHistory, fetchCandleData,
  fetchSymbolSearch, type IndexData,
} from '@/src/lib/stockApi';
import type { ScreenerStock } from '@/src/data/mockData';
import LoadingSpinner from '@/src/components/LoadingSpinner';

type Period = '1T' | '3T' | '6T' | '1N' | '3N' | 'Tất cả';
type RightTab = 'history' | 'orderbook' | 'foreign';
const PERIODS: Period[] = ['1T', '3T', '6T', '1N', '3N', 'Tất cả'];

// ─── Candlestick SVG chart ────────────────────────────────────────────────────
function CandleChart({ candles, width = 640, height = 260 }: { candles: Candle[]; width?: number; height?: number }) {
  const pad = { t: 12, b: 36, l: 8, r: 52 };
  const cw = width - pad.l - pad.r;
  const ch = height - pad.t - pad.b;
  const prices = candles.flatMap(c => [c.h, c.l]);
  const minP = Math.min(...prices) * 0.998;
  const maxP = Math.max(...prices) * 1.002;
  const range = maxP - minP || 1;
  const barW = Math.max(3, (cw / candles.length) * 0.6);
  const gap   = cw / candles.length;
  const py = (p: number) => pad.t + ((maxP - p) / range) * ch;
  const px = (i: number) => pad.l + i * gap + gap / 2;
  const maxV = Math.max(...candles.map(c => c.v));
  const volH = 48;
  const volY = height - pad.b - volH;
  const yTicks = 5;
  return (
    <svg viewBox={`0 0 ${width} ${height + volH + 8}`} className="w-full h-full" style={{ minHeight: 220 }}>
      {/* Grid */}
      {Array.from({ length: yTicks }).map((_, i) => {
        const y = pad.t + (i / (yTicks - 1)) * ch;
        const val = maxP - (i / (yTicks - 1)) * range;
        return (
          <g key={i}>
            <line x1={pad.l} x2={width - pad.r} y1={y} y2={y} stroke="currentColor" strokeOpacity={0.06} strokeWidth={0.5} />
            <text x={width - pad.r + 4} y={y + 4} fontSize={9} fill="currentColor" fillOpacity={0.4}>{val.toFixed(1)}</text>
          </g>
        );
      })}
      {/* Candles */}
      {candles.map((c, i) => {
        const isUp = c.c >= c.o;
        const color = isUp ? '#3fb950' : '#f85149';
        const bodyTop = py(Math.max(c.o, c.c));
        const bodyBot = py(Math.min(c.o, c.c));
        const bodyH = Math.max(1, bodyBot - bodyTop);
        return (
          <g key={i}>
            <line x1={px(i)} x2={px(i)} y1={py(c.h)} y2={py(c.l)} stroke={color} strokeWidth={1} />
            <rect x={px(i) - barW / 2} y={bodyTop} width={barW} height={bodyH} fill={color} rx={0.5} />
          </g>
        );
      })}
      {/* Volume bars */}
      {candles.map((c, i) => {
        const isUp = c.c >= c.o;
        const bh = (c.v / maxV) * volH;
        return (
          <rect key={i} x={px(i) - barW / 2} y={volY + volH - bh} width={barW} height={bh}
            fill={isUp ? '#3fb950' : '#f85149'} fillOpacity={0.5} rx={0.5} />
        );
      })}
      {/* X labels */}
      {candles.filter((_, i) => i % Math.ceil(candles.length / 6) === 0).map((c, _, arr) => {
        const i = candles.indexOf(c);
        return (
          <text key={i} x={px(i)} y={height - pad.b + 14} fontSize={9} fill="currentColor" fillOpacity={0.4} textAnchor="middle">{c.t}</text>
        );
      })}
      {/* Vol label */}
      <text x={pad.l} y={volY - 2} fontSize={8} fill="currentColor" fillOpacity={0.3}>Vol</text>
    </svg>
  );
}

// ─── Mini sparkline for right panel ──────────────────────────────────────────
function Sparkline({ history }: { history: TradingDay[] }) {
  const prices = history.map(d => d.price);
  const min = Math.min(...prices); const max = Math.max(...prices);
  const range = max - min || 1;
  const W = 200; const H = 48;
  const pts = prices.map((p, i) => `${(i / (prices.length - 1)) * W},${H - ((p - min) / range) * H}`).join(' ');
  const isUp = prices[prices.length - 1] >= prices[0];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: 48 }}>
      <polyline points={pts} fill="none" stroke={isUp ? '#3fb950' : '#f85149'} strokeWidth={1.5} />
    </svg>
  );
}

// ─── Stock search dropdown ────────────────────────────────────────────────────
function StockSearch({ value, onChange, stocks }: { value: string; onChange: (s: string) => void; stocks: ScreenerStock[] }) {
  const [query, setQuery] = React.useState('');
  const [open, setOpen] = React.useState(false);
  const [searchResults, setSearchResults] = React.useState<{ symbol: string; name: string; exchange: string }[]>([]);
  const ref = React.useRef<HTMLDivElement>(null);

  // Search via API when query changes
  React.useEffect(() => {
    if (!open) return;
    if (query.length === 0) {
      setSearchResults(stocks.map(s => ({ symbol: s.symbol, name: s.name, exchange: s.exchange })));
      return;
    }
    const timer = setTimeout(() => {
      import('@/src/lib/stockApi').then(({ fetchSymbolSearch }) => {
        fetchSymbolSearch(query).then(results => {
          setSearchResults(results.map(r => ({ symbol: r.symbol, name: r.name, exchange: r.exchange })));
        });
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [query, open, stocks]);

  React.useEffect(() => {
    const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const results = query.length > 0 ? searchResults : stocks.map(s => ({ symbol: s.symbol, name: s.name, exchange: s.exchange }));
  const selected = stocks.find(s => s.symbol === value) || (searchResults.find(s => s.symbol === value));

  return (
    <div ref={ref} className="relative">
      <div
        className="flex items-center gap-2 px-3 py-2 rounded-xl border cursor-pointer min-w-[200px]"
        style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--hairline)' }}
        onClick={() => setOpen(v => !v)}
      >
        {selected ? (
          <>
            <span className="font-bold text-sm" style={{ color: 'var(--nav-active-fg)' }}>{selected.symbol}</span>
            <span className="text-xs flex-1 truncate" style={{ color: 'var(--text-muted)' }}>{selected.name}</span>
          </>
        ) : (
          <span className="text-sm flex-1" style={{ color: 'var(--text-muted)' }}>Chọn mã cổ phiếu...</span>
        )}
        <ChevronDown className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
            className="absolute top-full mt-1 left-0 right-0 z-50 rounded-xl border shadow-2xl overflow-hidden"
            style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--hairline)', minWidth: 280 }}
          >
            <div className="p-2 border-b" style={{ borderColor: 'var(--hairline)' }}>
              <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg" style={{ backgroundColor: 'var(--surface-dim)' }}>
                <Search className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
                <input
                  autoFocus value={query} onChange={e => setQuery(e.target.value)}
                  placeholder="Tìm mã hoặc tên công ty..."
                  className="bg-transparent text-xs outline-none w-full"
                  style={{ color: 'var(--fg)' }}
                />
                {query && <button onClick={() => setQuery('')}><X className="w-3 h-3" style={{ color: 'var(--text-muted)' }} /></button>}
              </div>
            </div>
            <div className="max-h-64 overflow-y-auto">
              {results.map(s => (
                <button key={s.symbol} onClick={() => { onChange(s.symbol); setOpen(false); setQuery(''); }}
                  className="w-full flex items-center justify-between px-4 py-2.5 hover:opacity-80 transition-opacity text-left"
                  style={{ backgroundColor: s.symbol === value ? 'var(--nav-active-bg)' : 'transparent' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold shrink-0"
                      style={{ backgroundColor: 'var(--nav-active-bg)', color: 'var(--nav-active-fg)' }}>
                      {s.symbol.slice(0, 2)}
                    </div>
                    <div>
                      <div className="font-bold text-sm" style={{ color: 'var(--nav-active-fg)' }}>{s.symbol}</div>
                      <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{s.name} · {s.exchange}</div>
                    </div>
                  </div>
                </button>
              ))}
              {results.length === 0 && (
                <div className="p-4 text-center text-xs" style={{ color: 'var(--text-muted)' }}>Không tìm thấy kết quả</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function MarketOverview() {
  const { lang, t } = useLang();
  const [symbol, setSymbol] = React.useState('FPT');
  const [period, setPeriod] = React.useState<Period>('3T');
  const [rightTab, setRightTab] = React.useState<RightTab>('history');

  // Real-time data states (no mock fallback - wait for API)
  const [indices, setIndices] = React.useState<IndexData[]>([]);
  const [screenerStocks, setScreenerStocks] = React.useState<ScreenerStock[]>([]);
  const [candles, setCandles] = React.useState<Candle[]>([]);
  const [history, setHistory] = React.useState<TradingDay[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [chartLoading, setChartLoading] = React.useState(false);

  // Fetch indices + stocks on mount
  React.useEffect(() => {
    Promise.all([
      fetchIndices(),
      fetchScreenerStocks(),
    ]).then(([idxData, stockData]) => {
      setIndices(idxData);
      if (stockData.length > 0) setScreenerStocks(stockData);
      setLoading(false);
    });
  }, []);

  // Fetch candles when symbol or period changes
  React.useEffect(() => {
    setChartLoading(true);
    const periodKey = period === 'Tất cả' ? '3N' : period;
    fetchCandleData(symbol, periodKey as any).then(data => {
      setCandles(data);
      setChartLoading(false);
    });
  }, [symbol, period]);

  // Fetch history when symbol changes
  React.useEffect(() => {
    fetchTradingHistory(symbol, 30).then(data => {
      setHistory(data);
    });
  }, [symbol]);

  const SCREENER_STOCKS = screenerStocks;
  const INDICES = indices;

  // Khi chọn mã mới không có trong screenerStocks, fetch giá realtime
  const [activeStock, setActiveStock] = React.useState<ScreenerStock | null>(null);

  React.useEffect(() => {
    const found = screenerStocks.find(s => s.symbol === symbol);
    if (found) {
      setActiveStock(found);
    } else {
      // Mã mới chưa có trong danh sách → fetch giá từ API
      import('@/src/lib/stockApi').then(({ fetchScreenerStocks: fetchSS }) => {
        fetchSS([symbol]).then(data => {
          if (data.length > 0) {
            setActiveStock(data[0]);
            // Thêm vào danh sách để lần sau không cần fetch lại
            setScreenerStocks(prev => [...prev, ...data.filter(d => !prev.find(p => p.symbol === d.symbol))]);
          }
        });
      });
    }
  }, [symbol, screenerStocks]);

  const stock = activeStock;

  if (loading || !stock) {
    return <LoadingSpinner text={lang === 'vi' ? 'Đang tải dữ liệu thị trường...' : 'Loading market data...'} />;
  }

  const isUp = stock.isUp;
  const priceNum = parseFloat(stock.price.replace(/,/g, ''));

  // Derived stats
  const refPrice  = (priceNum * 0.985).toFixed(2);
  const ceilPrice = (priceNum * 1.07).toFixed(2);
  const floorPrice= (priceNum * 0.93).toFixed(2);
  const openPrice = (priceNum * 0.998).toFixed(2);
  const highPrice = (priceNum * 1.005).toFixed(2);
  const lowPrice  = (priceNum * 0.992).toFixed(2);
  const epsBasic  = (priceNum / (stock.pe || 15)).toFixed(2);
  const pb        = (stock.roe / 10).toFixed(2);
  const mktCap    = (priceNum * 1703507121 / 1e12).toFixed(2);

  return (
    <div className="space-y-4 animate-in fade-in duration-500">
      {/* Index strip */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
        {INDICES.map(idx => (
          <div key={idx.name} className="flex items-center gap-2 px-3 py-1.5 rounded-lg border shrink-0 text-xs"
            style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--hairline)' }}>
            <span className="font-bold" style={{ color: 'var(--text-muted)' }}>{idx.name}</span>
            <span className="font-mono font-bold">{idx.value}</span>
            <span className={cn('font-bold', idx.isUp ? 'text-bullish' : 'text-bearish')}>{idx.percent}</span>
          </div>
        ))}
      </div>

      {/* Main panel */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-4">
        {/* LEFT: Chart panel */}
        <div className="hairline-border rounded-xl overflow-hidden" style={{ backgroundColor: 'var(--card-bg)' }}>
          {/* Header */}
          <div className="p-4 border-b flex flex-wrap items-start gap-4" style={{ borderColor: 'var(--hairline)' }}>
            <div className="flex items-center gap-3 flex-wrap">
              <StockSearch value={symbol} onChange={setSymbol} stocks={SCREENER_STOCKS} />
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold font-mono">{stock.price}</span>
                  <div className={cn('flex items-center gap-1 text-sm font-bold', isUp ? 'text-bullish' : 'text-bearish')}>
                    {isUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    {stock.change}
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--surface-dim)', color: 'var(--text-muted)' }}>{stock.exchange}</span>
                  <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                    {lang === 'vi' ? 'Đang đóng cửa' : 'Market closed'} · {lang === 'vi' ? 'Cập nhật: 14:45' : 'Updated: 14:45'}
                  </span>
                </div>
              </div>
              <div className="ml-auto text-right">
                <div className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                  {lang === 'vi' ? 'Khối lượng' : 'Volume'}
                </div>
                <div className="font-mono font-bold text-lg">{(candles[candles.length-1]?.v ?? 0).toLocaleString()}</div>
              </div>
            </div>
          </div>

          {/* Period tabs */}
          <div className="flex items-center gap-1 px-4 pt-3 pb-1 border-b" style={{ borderColor: 'var(--hairline)' }}>
            {PERIODS.map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className={cn('px-4 py-1.5 text-xs font-bold rounded-lg transition-all', p === period ? 'text-white' : 'hover:opacity-80')}
                style={p === period ? { backgroundColor: 'var(--nav-active-fg)', color: 'var(--bg)' } : { color: 'var(--text-muted)' }}
              >{p}</button>
            ))}
          </div>

          {/* Candlestick chart */}
          <div className="p-3" style={{ color: 'var(--fg)' }}>
            <CandleChart candles={candles} />
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-0 border-t text-xs" style={{ borderColor: 'var(--hairline)' }}>
            {[
              [lang==='vi'?'Giá tham chiếu':'Ref. Price', refPrice, ''],
              [lang==='vi'?'Giá trần':'Ceiling', ceilPrice, 'text-[#d5bbff]'],
              [lang==='vi'?'Giá sàn':'Floor', floorPrice, 'text-bearish'],
              [lang==='vi'?'Giá mở cửa':'Open', openPrice, ''],
              [lang==='vi'?'Giá cao nhất':'High', highPrice, 'text-bullish'],
              [lang==='vi'?'Giá thấp nhất':'Low', lowPrice, 'text-bearish'],
            ].map(([label, val, cls]) => (
              <div key={label as string} className="flex justify-between items-center px-4 py-2.5 border-b border-r" style={{ borderColor: 'var(--hairline)' }}>
                <span style={{ color: 'var(--text-muted)' }}>{label}</span>
                <span className={cn('font-mono font-bold', cls as string)}>{val}</span>
              </div>
            ))}
            {[
              ['EPS ' + (lang==='vi'?'cơ bản':'basic') + ' (nghìn đồng)', epsBasic, ''],
              ['P/E', String(stock.pe), ''],
              [lang==='vi'?'Giá trị sổ sách/cp':'Book Value/share', (priceNum/parseFloat(pb||'1')).toFixed(2), ''],
              ['P/B', pb, ''],
              [lang==='vi'?'Vốn hóa (tỷ đồng)':'Mkt Cap (B VND)', mktCap, ''],
              [lang==='vi'?'KLGD khớp TB 10 phiên':'Avg Vol 10 sessions', '11,312,490', ''],
            ].map(([label, val, cls]) => (
              <div key={label as string} className="flex justify-between items-center px-4 py-2.5 border-b border-r" style={{ borderColor: 'var(--hairline)' }}>
                <span style={{ color: 'var(--text-muted)' }}>{label}</span>
                <span className={cn('font-mono font-bold', cls as string)}>{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: History / Order book / Foreign */}
        <div className="hairline-border rounded-xl overflow-hidden flex flex-col" style={{ backgroundColor: 'var(--card-bg)' }}>
          {/* Tabs */}
          <div className="flex border-b" style={{ borderColor: 'var(--hairline)' }}>
            {([['history', lang==='vi'?'Lịch sử GD':'Trade History'],
               ['orderbook', lang==='vi'?'TK Đặt lệnh':'Order Book'],
               ['foreign', lang==='vi'?'NĐTNN':'Foreign']] as [RightTab, string][]).map(([key, label]) => (
              <button key={key} onClick={() => setRightTab(key)}
                className={cn('flex-1 py-3 text-xs font-bold transition-all border-b-2')}
                style={{
                  borderBottomColor: rightTab === key ? 'var(--nav-active-fg)' : 'transparent',
                  color: rightTab === key ? 'var(--nav-active-fg)' : 'var(--text-muted)',
                  backgroundColor: rightTab === key ? 'var(--nav-active-bg)' : 'transparent',
                }}
              >{label}</button>
            ))}
          </div>

          {/* Sparkline mini chart */}
          <div className="px-3 pt-2 pb-1 border-b" style={{ borderColor: 'var(--hairline)', color: 'var(--fg)' }}>
            <Sparkline history={history} />
            <div className="flex justify-between text-[9px] font-mono mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {history.filter((_, i) => i % 6 === 0).map(d => <span key={d.date}>{d.date}</span>)}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto" style={{ maxHeight: 480 }}>
            {rightTab === 'history' && (
              <table className="w-full text-xs">
                <thead className="sticky top-0" style={{ backgroundColor: 'var(--card-bg)' }}>
                  <tr className="border-b" style={{ borderColor: 'var(--hairline)' }}>
                    <th className="px-3 py-2 text-left font-bold" style={{ color: 'var(--text-muted)' }}>{lang==='vi'?'Ngày':'Date'}</th>
                    <th className="px-3 py-2 text-right font-bold" style={{ color: 'var(--text-muted)' }}>{lang==='vi'?'Giá':'Price'}</th>
                    <th className="px-3 py-2 text-right font-bold" style={{ color: 'var(--text-muted)' }}>{lang==='vi'?'Thay đổi':'Change'}</th>
                    <th className="px-3 py-2 text-right font-bold" style={{ color: 'var(--text-muted)' }}>{lang==='vi'?'KL (Cp)':'Vol'}</th>
                    <th className="px-3 py-2 text-right font-bold" style={{ color: 'var(--text-muted)' }}>{lang==='vi'?'GT (tỷ)':'Val (B)'}</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((d, i) => (
                    <tr key={i} className="border-b hover:opacity-80 transition-opacity" style={{ borderColor: 'var(--hairline)' }}>
                      <td className="px-3 py-2 font-mono">{d.date}</td>
                      <td className="px-3 py-2 text-right font-mono font-bold">{d.price.toFixed(2)}</td>
                      <td className={cn('px-3 py-2 text-right font-bold', d.change >= 0 ? 'text-bullish' : 'text-bearish')}>
                        {d.change >= 0 ? '+' : ''}{d.change.toFixed(2)} ({d.changePct >= 0 ? '+' : ''}{d.changePct.toFixed(2)}%)
                      </td>
                      <td className="px-3 py-2 text-right font-mono" style={{ color: 'var(--text-muted)' }}>{d.volume.toLocaleString()}</td>
                      <td className="px-3 py-2 text-right font-mono" style={{ color: 'var(--text-muted)' }}>{d.value.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {rightTab === 'orderbook' && (
              <div className="p-3 space-y-3">
                <div className="grid grid-cols-3 text-[10px] font-bold uppercase tracking-widest pb-2 border-b" style={{ color: 'var(--text-muted)', borderColor: 'var(--hairline)' }}>
                  <span>{lang==='vi'?'KL Mua':'Buy Vol'}</span>
                  <span className="text-center">{lang==='vi'?'Giá':'Price'}</span>
                  <span className="text-right">{lang==='vi'?'KL Bán':'Sell Vol'}</span>
                </div>
                {[
                  { price: (priceNum*1.006).toFixed(1), vol: '15,400', isAsk: true, depth: '40%' },
                  { price: (priceNum*1.004).toFixed(1), vol: '8,200',  isAsk: true, depth: '25%' },
                  { price: (priceNum*1.002).toFixed(1), vol: '3,100',  isAsk: true, depth: '10%' },
                ].map((r, i) => (
                  <div key={i} className="grid grid-cols-3 py-1.5 relative">
                    <div className="absolute right-0 top-0 bottom-0 bg-bearish opacity-10 rounded" style={{ width: r.depth }} />
                    <span />
                    <span className="text-center font-bold text-bearish text-xs">{r.price}</span>
                    <span className="text-right text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{r.vol}</span>
                  </div>
                ))}
                <div className={cn('text-center font-bold py-2 rounded-lg text-sm', isUp ? 'bg-bullish/10 text-bullish' : 'bg-bearish/10 text-bearish')}>
                  {stock.price}
                </div>
                {[
                  { price: (priceNum*0.998).toFixed(1), vol: '4,200',  depth: '15%' },
                  { price: (priceNum*0.996).toFixed(1), vol: '24,500', depth: '65%' },
                  { price: (priceNum*0.994).toFixed(1), vol: '12,100', depth: '35%' },
                ].map((r, i) => (
                  <div key={i} className="grid grid-cols-3 py-1.5 relative">
                    <div className="absolute left-0 top-0 bottom-0 bg-bullish opacity-10 rounded" style={{ width: r.depth }} />
                    <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{r.vol}</span>
                    <span className="text-center font-bold text-bullish text-xs">{r.price}</span>
                    <span />
                  </div>
                ))}
              </div>
            )}

            {rightTab === 'foreign' && (
              <div className="p-4 space-y-4">
                {[
                  { label: lang==='vi'?'NN Mua - Khối lượng':'Foreign Buy Vol', value: '361,795', sub: lang==='vi'?'Giá trị':'Value', subVal: '26.37 tỷ' },
                  { label: lang==='vi'?'NN Bán - Khối lượng':'Foreign Sell Vol', value: '1,360,935', sub: lang==='vi'?'Giá trị':'Value', subVal: '99.21 tỷ' },
                ].map(item => (
                  <div key={item.label} className="p-3 rounded-xl border" style={{ borderColor: 'var(--hairline)', backgroundColor: 'var(--surface-dim)' }}>
                    <div className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>{item.label}</div>
                    <div className="font-mono font-bold text-lg">{item.value}</div>
                    <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{item.sub}: <span className="font-bold">{item.subVal}</span></div>
                  </div>
                ))}
                <div className="p-3 rounded-xl border" style={{ borderColor: 'var(--hairline)', backgroundColor: 'var(--surface-dim)' }}>
                  <div className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>
                    {lang==='vi'?'Room còn lại':'Remaining Room'}
                  </div>
                  <div className="font-mono font-bold text-lg text-[#aac7ff]">20.00%</div>
                  <div className="h-2 rounded-full mt-2 overflow-hidden" style={{ backgroundColor: 'var(--hairline)' }}>
                    <div className="h-full bg-[#aac7ff] rounded-full" style={{ width: '20%' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer note */}
          <div className="px-3 py-2 border-t text-[9px]" style={{ borderColor: 'var(--hairline)', color: 'var(--text-muted)' }}>
            {lang==='vi'
              ? 'Đơn vị: Giá (nghìn đồng) | Giá trị (tỷ đồng) | Khối lượng (cổ phiếu)'
              : 'Unit: Price (thousand VND) | Value (billion VND) | Volume (shares)'}
          </div>
        </div>
      </div>
    </div>
  );
}
