import * as React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Star, Share2, TrendingUp, TrendingDown, Activity, Zap } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useLang } from '@/src/context/LanguageContext';
import { type Candle as CandleData } from '@/src/data/mockData';
import { fetchStockDetail, fetchCandleData as fetchCandlesAPI, type StockDetailInfo } from '@/src/lib/stockApi';
import LoadingSpinner from '@/src/components/LoadingSpinner';

type Period = '1H' | '1D' | '1W' | '1M' | '1Y';

// Map từ period UI → key trong CANDLE_DATA
const PERIOD_MAP: Record<Period, string> = {
  '1H': '1T',   // dùng 1T (1 tháng) làm intraday mock
  '1D': '1T',
  '1W': '3T',
  '1M': '6T',
  '1Y': '1N',
};

// ─── SVG Candlestick chart (tái sử dụng từ MarketOverview) ───────────────────
function CandleChart({ candles }: { candles: CandleData[] }) {
  const W = 560; const H = 260;
  const pad = { t: 12, b: 32, l: 8, r: 52 };
  const cw = W - pad.l - pad.r;
  const ch = H - pad.t - pad.b;
  const prices = candles.flatMap(c => [c.h, c.l]);
  const minP = Math.min(...prices) * 0.998;
  const maxP = Math.max(...prices) * 1.002;
  const range = maxP - minP || 1;
  const barW = Math.max(3, (cw / candles.length) * 0.55);
  const gap = cw / candles.length;
  const py = (p: number) => pad.t + ((maxP - p) / range) * ch;
  const px = (i: number) => pad.l + i * gap + gap / 2;
  const maxV = Math.max(...candles.map(c => c.v));
  const volH = 44;
  const volY = H - pad.b - volH;
  const yTicks = 5;
  const xStep = Math.ceil(candles.length / 5);

  return (
    <svg viewBox={`0 0 ${W} ${H + volH + 8}`} className="w-full h-full" preserveAspectRatio="none">
      {/* Grid lines */}
      {Array.from({ length: yTicks }).map((_, i) => {
        const y = pad.t + (i / (yTicks - 1)) * ch;
        const val = maxP - (i / (yTicks - 1)) * range;
        return (
          <g key={i}>
            <line x1={pad.l} x2={W - pad.r} y1={y} y2={y} stroke="currentColor" strokeOpacity={0.07} strokeWidth={0.5} />
            <text x={W - pad.r + 4} y={y + 3.5} fontSize={8} fill="currentColor" fillOpacity={0.45} dominantBaseline="middle">
              {val.toFixed(1)}
            </text>
          </g>
        );
      })}
      {/* Candles */}
      {candles.map((c, i) => {
        const isUp = c.c >= c.o;
        const color = isUp ? '#3fb950' : '#f85149';
        const bodyTop = py(Math.max(c.o, c.c));
        const bodyBot = py(Math.min(c.o, c.c));
        const bodyH = Math.max(1.5, bodyBot - bodyTop);
        return (
          <g key={i}>
            <line x1={px(i)} x2={px(i)} y1={py(c.h)} y2={py(c.l)} stroke={color} strokeWidth={1} />
            <rect x={px(i) - barW / 2} y={bodyTop} width={barW} height={bodyH} fill={color} rx={1} />
          </g>
        );
      })}
      {/* Volume bars */}
      {candles.map((c, i) => {
        const isUp = c.c >= c.o;
        const bh = Math.max(1, (c.v / maxV) * volH);
        return (
          <rect key={i} x={px(i) - barW / 2} y={volY + volH - bh} width={barW} height={bh}
            fill={isUp ? '#3fb950' : '#f85149'} fillOpacity={0.45} rx={0.5} />
        );
      })}
      {/* X-axis labels */}
      {candles.filter((_, i) => i % xStep === 0).map((c) => {
        const i = candles.indexOf(c);
        return (
          <text key={i} x={px(i)} y={H - pad.b + 12} fontSize={8} fill="currentColor"
            fillOpacity={0.4} textAnchor="middle">{c.t}</text>
        );
      })}
      {/* Vol label */}
      <text x={pad.l} y={volY - 2} fontSize={7} fill="currentColor" fillOpacity={0.3}>Vol</text>
    </svg>
  );
}

export default function StockDetail() {
  const { symbol = 'FPT' } = useParams();
  const navigate = useNavigate();
  const { lang, t } = useLang();
  const [period, setPeriod] = React.useState<Period>('1D');
  const [inWatchlist, setInWatchlist] = React.useState(false);

  // Real-time data
  const [realStock, setRealStock] = React.useState<StockDetailInfo | null>(null);
  const [candles, setCandles] = React.useState<CandleData[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setLoading(true);
    fetchStockDetail(symbol).then(data => {
      setRealStock(data);
      setLoading(false);
    });
  }, [symbol]);

  React.useEffect(() => {
    const periodKey = PERIOD_MAP[period] as any;
    fetchCandlesAPI(symbol, periodKey).then(data => { setCandles(data); });
  }, [symbol, period]);

  if (loading || !realStock) {
    return <LoadingSpinner text={`Đang tải ${symbol}...`} />;
  }

  const stock = realStock;
  const isUp = stock.change >= 0;
  const priceStr = stock.price.toLocaleString('vi-VN');
  const changeStr = `${isUp ? '+' : ''}${stock.change.toLocaleString('vi-VN')} (${isUp ? '+' : ''}${stock.changePercent}%)`;

  return (
    <div className="space-y-6 md:space-y-8 animate-in slide-in-from-right-4 duration-500">
      {/* Header */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 hairline-border p-6 rounded-2xl" style={{ backgroundColor: 'var(--card-bg)' }}>
        <div className="flex flex-col gap-2">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 hover:opacity-80 transition-opacity mb-2" style={{ color: 'var(--nav-active-fg)' }}>
            <ArrowLeft className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">{t('stockDetail', 'back')}</span>
          </button>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-bold tracking-tight">{symbol}</h1>
            <div className="flex flex-col">
              <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{stock.name}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded border uppercase font-bold" style={{ backgroundColor: 'var(--surface-dim)', borderColor: 'var(--hairline)', color: 'var(--text-muted)' }}>{stock.exchange}</span>
            </div>
            <div className="flex items-center gap-2 bg-[#d5bbff]/10 text-[#d5bbff] px-3 py-1 rounded-full text-xs font-bold border border-[#d5bbff]/20">
              <Zap className="w-3 h-3 fill-current" />{stock.signal}
            </div>
          </div>
          <div className="flex items-baseline gap-4 mt-2">
            <span className={cn('text-5xl font-bold tracking-tight', isUp ? 'text-bullish' : 'text-bearish')}>{priceStr}</span>
            <div className={cn('flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono font-bold text-sm', isUp ? 'text-bullish bg-bullish/10' : 'text-bearish bg-bearish/10')}>
              {isUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              {changeStr}
            </div>
          </div>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button
            onClick={() => setInWatchlist(v => !v)}
            className={cn('flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all active:scale-95', inWatchlist ? 'bg-[#aac7ff] text-[#002f65]' : 'bg-[#388bfd] text-white shadow-lg shadow-[#388bfd]/20 hover:brightness-110')}
          >
            <Star className={cn('w-4 h-4', inWatchlist ? 'fill-current' : '')} />
            {inWatchlist ? (lang === 'vi' ? 'Đã theo dõi' : 'Watching') : t('stockDetail', 'addWatchlist')}
          </button>
          <button
            onClick={() => navigator.clipboard?.writeText(window.location.href)}
            className="p-3 rounded-xl border hover:opacity-80 transition-opacity" style={{ backgroundColor: 'var(--surface-dim)', borderColor: 'var(--hairline)', color: 'var(--text-muted)' }}
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 space-y-6 md:space-y-8">
          {/* Chart */}
          <section className="hairline-border rounded-xl overflow-hidden" style={{ backgroundColor: 'var(--card-bg)' }}>
            <div className="p-4 border-b flex justify-between items-center" style={{ borderColor: 'var(--hairline)', backgroundColor: 'var(--surface-dim)' }}>
              <div className="flex gap-1">
                {(['1H', '1D', '1W', '1M', '1Y'] as Period[]).map(p => (
                  <button key={p} onClick={() => setPeriod(p)}
                    className={cn('px-4 py-1.5 text-xs font-bold rounded-lg transition-all')}
                    style={p === period
                      ? { backgroundColor: 'var(--nav-active-fg)', color: 'var(--bg)' }
                      : { color: 'var(--text-muted)', opacity: 0.5 }}
                  >{p}</button>
                ))}
              </div>
              <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>{period} · {stock.exchange}</span>
            </div>
            {/* SVG Candlestick chart — re-renders on period change */}
            <div className="p-4" style={{ backgroundColor: 'var(--surface-dim)', color: 'var(--fg)', minHeight: 280 }}>
              {candles.length > 0
                ? <CandleChart key={`${symbol}-${period}`} candles={candles} />
                : <div className="flex items-center justify-center h-64 text-sm" style={{ color: 'var(--text-muted)' }}>Không có dữ liệu</div>
              }
            </div>
          </section>

          {/* Stats */}
          <section className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <StatCard label={t('stockDetail', 'open')}   value={stock.open.toLocaleString('vi-VN')} />
            <StatCard label={t('stockDetail', 'high')}   value={stock.high.toLocaleString('vi-VN')} isBull />
            <StatCard label={t('stockDetail', 'low')}    value={stock.low.toLocaleString('vi-VN')}  isBear />
            <StatCard label={t('stockDetail', 'volume')} value={stock.volume} />
            <StatCard label="P/E"                        value={String(stock.pe)} />
            <StatCard label={t('stockDetail', 'mktCap')} value={stock.marketCap} />
          </section>

          {/* About */}
          <section className="hairline-border rounded-xl p-6 space-y-4" style={{ backgroundColor: 'var(--card-bg)' }}>
            <h3 className="text-lg font-bold">{t('stockDetail', 'about')} {symbol}</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {lang === 'vi' ? stock.about_vi : stock.about_en}
            </p>
            <div className="pt-4 border-t grid grid-cols-2 gap-4" style={{ borderColor: 'var(--hairline)' }}>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{t('stockDetail', 'industry')}</span>
                <span className="text-sm">{stock.industry}</span>
              </div>
              <div className="flex flex-col gap-1 items-end">
                <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{t('stockDetail', 'exchange')}</span>
                <span className="text-sm uppercase">{stock.exchange}</span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <aside className="space-y-6 md:space-y-8">
          {/* Order Book */}
          <section className="hairline-border rounded-xl overflow-hidden" style={{ backgroundColor: 'var(--card-bg)' }}>
            <div className="p-4 border-b" style={{ borderColor: 'var(--hairline)', backgroundColor: 'var(--surface-dim)' }}>
              <h3 className="text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{t('stockDetail', 'orderBook')}</h3>
            </div>
            <div className="flex flex-col text-xs font-mono">
              <div className="grid grid-cols-3 p-3 border-b" style={{ borderColor: 'var(--hairline)', color: 'var(--text-muted)' }}>
                <span>{t('stockDetail', 'volBuy')}</span>
                <span className="text-center">{t('stockDetail', 'price2')}</span>
                <span className="text-right">{t('stockDetail', 'volSell')}</span>
              </div>
              <div className="flex flex-col-reverse">
                {stock.orderBook.filter(r => r.isAsk).map((r, i) => <OrderRow key={i} {...r} />)}
              </div>
              <div className={cn('p-2 py-3 text-center font-bold tracking-tight border-y', isUp ? 'bg-bullish/10 text-bullish' : 'bg-bearish/10 text-bearish')} style={{ borderColor: 'var(--hairline)' }}>
                {priceStr}
              </div>
              <div className="flex flex-col">
                {stock.orderBook.filter(r => !r.isAsk).map((r, i) => <OrderRow key={i} {...r} />)}
              </div>
            </div>
          </section>

          {/* Market Pulse */}
          <section className="bg-gradient-to-br from-[#aac7ff]/10 to-transparent border border-[#aac7ff]/20 rounded-xl p-6 relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
              <Activity className="w-32 h-32 text-[#aac7ff]" />
            </div>
            <h3 className="text-sm font-bold text-[#aac7ff] mb-4">{t('stockDetail', 'marketPulse')}</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-medium" style={{ color: 'var(--text-muted)' }}>{t('stockDetail', 'volatility')}</span>
                <span className="font-bold">{stock.volatility}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="font-medium" style={{ color: 'var(--text-muted)' }}>{t('stockDetail', 'sentiment')}</span>
                <span className={cn('font-bold', stock.sentimentPct >= 60 ? 'text-bullish' : stock.sentimentPct <= 40 ? 'text-bearish' : '')}>{stock.sentiment}</span>
              </div>
              <div className="h-1 rounded-full mt-4 overflow-hidden" style={{ backgroundColor: 'var(--surface-dim)' }}>
                <motion.div initial={{ width: 0 }} animate={{ width: `${stock.sentimentPct}%` }} className="h-full bg-[#aac7ff]" />
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

function StatCard({ label, value, isBull, isBear }: { label: string; value: string; isBull?: boolean; isBear?: boolean }) {
  return (
    <div className="hairline-border p-4 rounded-xl flex flex-col justify-between hover:opacity-80 transition-opacity" style={{ backgroundColor: 'var(--card-bg)' }}>
      <span className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>{label}</span>
      <span className={cn('text-base md:text-lg font-mono font-bold text-right', isBull ? 'text-bullish' : isBear ? 'text-bearish' : '')}>{value}</span>
    </div>
  );
}

function OrderRow({ price, vol, depth, isAsk }: { price: string; vol: string; depth: string; isAsk?: boolean }) {
  return (
    <div className="grid grid-cols-3 p-2 relative group hover:opacity-80 cursor-default transition-opacity">
      <div className={cn('absolute h-full top-0 opacity-[0.08] transition-opacity group-hover:opacity-20', isAsk ? 'right-0 bg-bearish' : 'left-0 bg-bullish')} style={{ width: depth }} />
      {!isAsk && <span style={{ color: 'var(--text-muted)' }} className="z-10">{vol}</span>}
      {isAsk  && <span className="z-10" />}
      <span className={cn('text-center font-bold z-10', isAsk ? 'text-bearish' : 'text-bullish')}>{price}</span>
      {isAsk  && <span style={{ color: 'var(--text-muted)' }} className="text-right z-10">{vol}</span>}
      {!isAsk && <span className="z-10" />}
    </div>
  );
}
