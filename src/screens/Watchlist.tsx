import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Plus, Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useLang } from '@/src/context/LanguageContext';
import { fetchMultipleStocks, fetchSymbolSearch, type SymbolInfo } from '@/src/lib/stockApi';
import type { StockInfo } from '@/src/types';
import LoadingSpinner from '@/src/components/LoadingSpinner';

export default function Watchlist() {
  const navigate = useNavigate();
  const { lang } = useLang();
  const [watchlist, setWatchlist] = React.useState<string[]>(['FPT', 'VNM', 'VCB']);
  const [showAdd, setShowAdd] = React.useState(false);
  const [searchAdd, setSearchAdd] = React.useState('');
  const [realStocks, setRealStocks] = React.useState<StockInfo[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [suggestions, setSuggestions] = React.useState<SymbolInfo[]>([]);

  React.useEffect(() => {
    setLoading(true);
    fetchMultipleStocks(watchlist).then(data => {
      setRealStocks(data);
      setLoading(false);
    });
  }, [watchlist]);

  // Search suggestions from API
  React.useEffect(() => {
    if (!showAdd) return;
    const timer = setTimeout(() => {
      fetchSymbolSearch(searchAdd || 'A').then(results => {
        setSuggestions(results.filter(s => !watchlist.includes(s.symbol)).slice(0, 6));
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [searchAdd, showAdd, watchlist]);

  const remove = (sym: string) => setWatchlist(prev => prev.filter(s => s !== sym));
  const add = (sym: string) => { if (!watchlist.includes(sym)) setWatchlist(prev => [...prev, sym]); setShowAdd(false); setSearchAdd(''); };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">{lang === 'vi' ? 'Danh mục theo dõi' : 'Watchlist'}</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
            {watchlist.length}/5 {lang === 'vi' ? 'mã (gói Free)' : 'stocks (Free plan)'}
          </p>
        </div>
        <button
          onClick={() => setShowAdd(v => !v)}
          disabled={watchlist.length >= 5}
          className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all disabled:opacity-40"
          style={{ backgroundColor: 'var(--nav-active-fg)', color: 'var(--bg)' }}
        >
          <Plus className="w-4 h-4" />
          {lang === 'vi' ? 'Thêm mã' : 'Add Stock'}
        </button>
      </div>

      {/* Add stock panel */}
      {showAdd && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="hairline-border rounded-xl p-4 space-y-3" style={{ backgroundColor: 'var(--card-bg)' }}>
          <input
            autoFocus type="text" value={searchAdd} onChange={e => setSearchAdd(e.target.value)}
            placeholder={lang === 'vi' ? 'Tìm mã cổ phiếu...' : 'Search stock symbol...'}
            className="w-full border rounded-lg px-4 py-2 text-sm outline-none"
            style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--fg)' }}
          />
          <div className="space-y-1">
            {suggestions.map(s => (
              <button key={s.symbol} onClick={() => add(s.symbol)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:opacity-80 transition-opacity text-left"
                style={{ backgroundColor: 'var(--surface-dim)' }}
              >
                <div>
                  <span className="font-bold text-sm" style={{ color: 'var(--nav-active-fg)' }}>{s.symbol}</span>
                  <span className="text-xs ml-2" style={{ color: 'var(--text-muted)' }}>{s.name}</span>
                </div>
                <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{s.exchange}</span>
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {watchlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4">
          <Star className="w-16 h-16 opacity-10" />
          <p className="text-lg font-medium" style={{ color: 'var(--text-muted)' }}>
            {lang === 'vi' ? 'Danh sách trống. Thêm cổ phiếu để theo dõi.' : 'Empty. Add stocks to track them.'}
          </p>
        </div>
      ) : loading ? (
        <LoadingSpinner text={lang === 'vi' ? 'Đang tải dữ liệu giá...' : 'Loading price data...'} />
      ) : (
        <div className="hairline-border rounded-xl overflow-hidden" style={{ backgroundColor: 'var(--card-bg)' }}>
          {watchlist.map((sym, i) => {
            const s = realStocks.find(x => x.symbol === sym);
            if (!s) return null;
            const isUp = s.changePercent >= 0;
            const price = s.price;
            const change = s.changePercent;
            return (
              <motion.div
                key={sym} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between p-4 border-b last:border-b-0 hover:opacity-80 transition-opacity"
                style={{ borderColor: 'var(--hairline)' }}
              >
                <div className="flex items-center gap-4 cursor-pointer flex-1" onClick={() => navigate(`/app/stock/${sym}`)}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs" style={{ backgroundColor: 'var(--nav-active-bg)', color: 'var(--nav-active-fg)' }}>
                    {sym.slice(0, 2)}
                  </div>
                  <div>
                    <div className="font-bold">{sym}</div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{(s as any).name}</div>
                  </div>
                </div>
                <div className="text-right mr-6">
                  <div className="font-mono font-bold">{typeof price === 'number' ? price.toLocaleString('vi-VN') : price}</div>
                  <div className={cn('text-xs font-bold flex items-center justify-end gap-1', isUp ? 'text-bullish' : 'text-bearish')}>
                    {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {isUp ? '+' : ''}{typeof change === 'number' ? change.toFixed(2) : change}%
                  </div>
                </div>
                <button onClick={() => remove(sym)} className="p-2 rounded-lg hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>
                  <Trash2 className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
