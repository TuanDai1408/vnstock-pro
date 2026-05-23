import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Briefcase, Zap, ArrowUpRight, Plus } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useLang } from '@/src/context/LanguageContext';
import { PERF_CHART } from '@/src/data/mockData';
import { fetchMultipleStocks } from '@/src/lib/stockApi';
import type { StockInfo } from '@/src/types';
import LoadingSpinner from '@/src/components/LoadingSpinner';

// Danh mục mẫu (user-specific, giữ cố định avgCost/qty)
const PORTFOLIO_CONFIG = [
  { symbol: 'VIC', qty: 5000, avgCost: 42100 },
  { symbol: 'HPG', qty: 12000, avgCost: 26500 },
  { symbol: 'VCB', qty: 2000, avgCost: 90500 },
  { symbol: 'FPT', qty: 1000, avgCost: 115000 },
  { symbol: 'VNM', qty: 3000, avgCost: 72000 },
  { symbol: 'MWG', qty: 2500, avgCost: 44000 },
];

type Period = '1W' | '1M' | '3M' | 'YTD';

interface Holding {
  symbol: string;
  name: string;
  price: number;
  change: number;
  qty: number;
  avgCost: number;
  isUp: boolean;
}

export default function Portfolio() {
  const navigate = useNavigate();
  const { t } = useLang();
  const [period, setPeriod] = React.useState<Period>('1M');
  const [showAll, setShowAll] = React.useState(false);
  const [holdings, setHoldings] = React.useState<Holding[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const symbols = PORTFOLIO_CONFIG.map(p => p.symbol);
    fetchMultipleStocks(symbols).then(stocks => {
      const result: Holding[] = PORTFOLIO_CONFIG.map(cfg => {
        const s = stocks.find(x => x.symbol === cfg.symbol);
        return {
          symbol: cfg.symbol,
          name: s?.name ?? cfg.symbol,
          price: s?.price ?? 0,
          change: s?.changePercent ?? 0,
          qty: cfg.qty,
          avgCost: cfg.avgCost,
          isUp: (s?.changePercent ?? 0) >= 0,
        };
      });
      setHoldings(result);
      setLoading(false);
    });
  }, []);

  const chart = PERF_CHART[period];
  const displayHoldings = showAll ? holdings : holdings.slice(0, 3);

  const totalEquity = holdings.reduce((sum, h) => sum + h.price * h.qty, 0);
  const totalPL = holdings.reduce((sum, h) => sum + (h.price - h.avgCost) * h.qty, 0);
  const plPct = totalEquity > 0 ? ((totalPL / (totalEquity - totalPL)) * 100).toFixed(2) : '0';

  if (loading) {
    return <LoadingSpinner text="Đang tải danh mục..." />;
  }

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      {/* Header Card */}
      <section className="hairline-border rounded-2xl p-8 relative overflow-hidden" style={{ backgroundColor: 'var(--card-bg-alt)' }}>
        <div className="absolute top-0 right-0 p-4 opacity-5"><Briefcase className="w-32 h-32" /></div>
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{t('portfolio', 'totalEquity')}</span>
            <div className="text-4xl md:text-5xl font-bold flex items-baseline gap-2">
              <span className="text-2xl font-medium" style={{ color: 'var(--text-muted)' }}>₫</span>
              {totalEquity.toLocaleString('vi-VN')}
            </div>
          </div>
          <div className="space-y-2 text-right">
            <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{t('portfolio', 'dailyPL')}</span>
            <div className={cn('flex items-center gap-2 px-3 py-1.5 rounded-lg border font-mono font-bold', totalPL >= 0 ? 'bg-bullish/15 text-bullish border-bullish/20' : 'bg-bearish/15 text-bearish border-bearish/20')}>
              <ArrowUpRight className="w-4 h-4" />
              {totalPL >= 0 ? '+' : ''}{totalPL.toLocaleString('vi-VN')} ({plPct}%)
            </div>
          </div>
        </div>
      </section>

      {/* Holdings */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-xl font-bold tracking-tight">{t('portfolio', 'holdings')}</h2>
          <div className="flex items-center gap-3">
            <button onClick={() => setShowAll(v => !v)} className="text-sm font-medium hover:underline" style={{ color: 'var(--nav-active-fg)' }}>
              {showAll ? '← ' + t('portfolio', 'holdings') : t('portfolio', 'viewAll')}
            </button>
            <button className="flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg" style={{ backgroundColor: 'var(--nav-active-bg)', color: 'var(--nav-active-fg)' }}>
              <Plus className="w-3 h-3" /> {t('portfolio', 'addStock') || 'Thêm'}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayHoldings.map(h => (
            <HoldingCard key={h.symbol} holding={h} onClick={() => navigate(`/app/stock/${h.symbol}`)} />
          ))}
        </div>
      </section>

      {/* Performance History */}
      <section className="hairline-border rounded-xl p-6" style={{ backgroundColor: 'var(--card-bg)' }}>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <h2 className="text-lg font-semibold">{t('portfolio', 'perfHistory')}</h2>
          <div className="flex p-1 rounded-lg border h-10" style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--hairline)' }}>
            {(['1W', '1M', '3M', 'YTD'] as Period[]).map(p => (
              <button
                key={p} onClick={() => setPeriod(p)}
                className={cn('px-4 text-xs font-bold rounded-md transition-all', p === period ? 'shadow-sm' : 'opacity-40 hover:opacity-80')}
                style={p === period ? { backgroundColor: 'var(--card-bg-alt)' } : {}}
              >{p}</button>
            ))}
          </div>
        </div>
        <div className="h-64 relative w-full pt-4">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="line-grad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#388bfd" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#388bfd" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0, 25, 50, 75, 100].map(y => (
              <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="rgba(128,128,128,0.1)" strokeWidth="0.5" strokeDasharray="2,2" />
            ))}
            <path d={chart.area} fill="url(#line-grad)" />
            <motion.path
              key={period}
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              d={chart.path} fill="none" stroke="#388bfd" strokeWidth="2" vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="absolute top-0 left-0 h-full flex flex-col justify-between text-[10px] font-mono pb-8" style={{ color: 'var(--text-muted)' }}>
            {chart.yLabels.map(l => <span key={l}>{l}</span>)}
          </div>
          <div className="absolute bottom-0 left-0 w-full flex justify-between text-[10px] font-mono px-2" style={{ color: 'var(--text-muted)' }}>
            {chart.xLabels.map(l => <span key={l}>{l}</span>)}
          </div>
        </div>
      </section>
    </div>
  );
}

function HoldingCard({ holding, onClick }: { holding: Holding; onClick: () => void }) {
  const { t } = useLang();
  const pl = (holding.price - holding.avgCost) * holding.qty;
  const plStr = (pl >= 0 ? '+' : '') + pl.toLocaleString('vi-VN');
  const signal = holding.change > 1.5 ? 'Breakout' : holding.change > 0 ? 'Support Reached' : 'Resistance Alert';
  return (
    <motion.div
      whileHover={{ y: -4 }} onClick={onClick}
      className="hairline-border rounded-xl p-5 space-y-4 hover:shadow-2xl hover:shadow-black/20 transition-all cursor-pointer"
      style={{ backgroundColor: 'var(--card-bg)' }}
    >
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <div className="text-xl font-bold">{holding.symbol}</div>
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{holding.name}</div>
        </div>
        <div className="text-right">
          <div className="font-mono font-bold text-lg">{holding.price.toLocaleString('vi-VN')}</div>
          <div className={cn('text-xs font-bold', holding.change >= 0 ? 'text-bullish' : 'text-bearish')}>
            {holding.change >= 0 ? '+' : ''}{holding.change.toFixed(2)}%
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 pt-4 border-t" style={{ borderColor: 'var(--hairline)' }}>
        <Metric label={t('portfolio', 'qty')}     value={holding.qty.toLocaleString()} />
        <Metric label={t('portfolio', 'avgCost')} value={holding.avgCost.toLocaleString('vi-VN')} align="center" />
        <Metric label={t('portfolio', 'pl')}      value={plStr} align="right" highlight={pl >= 0 ? 'bull' : 'bear'} />
      </div>
      <div className="flex gap-2">
        <div className="flex items-center gap-1.5 bg-[#d5bbff]/10 text-[#d5bbff] px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border border-[#d5bbff]/10">
          <Zap className="w-3 h-3 fill-current" />{signal}
        </div>
      </div>
    </motion.div>
  );
}

function Metric({ label, value, align = 'left', highlight }: any) {
  return (
    <div className={cn('flex flex-col gap-1', align === 'center' ? 'items-center' : align === 'right' ? 'items-end' : 'items-start')}>
      <span className="text-[10px] font-bold uppercase" style={{ color: 'var(--text-muted)' }}>{label}</span>
      <span className={cn('text-xs font-mono font-bold', highlight === 'bull' ? 'text-bullish' : highlight === 'bear' ? 'text-bearish' : '')}>{value}</span>
    </div>
  );
}
