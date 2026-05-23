import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronDown, Download, Bookmark, ArrowRight, X } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useLang } from '@/src/context/LanguageContext';
import { type ScreenerStock } from '@/src/data/mockData';
import { fetchScreenerStocks, fetchAllSymbols, fetchMultipleStocks, type SymbolInfo } from '@/src/lib/stockApi';
import LoadingSpinner from '@/src/components/LoadingSpinner';

type Tab = 'all' | 'highGrowth' | 'dividends' | 'momentum';
type Exchange = 'HOSE' | 'HNX' | 'UPCOM';

export default function Screener() {
  const navigate = useNavigate();
  const { t } = useLang();
  const [tab, setTab] = React.useState<Tab>('all');
  const [exchanges, setExchanges] = React.useState<Exchange[]>(['HOSE']);
  const [search, setSearch] = React.useState('');
  const [techSignal, setTechSignal] = React.useState('all');
  const [minScore, setMinScore] = React.useState(0);
  const [SCREENER_STOCKS, setStocks] = React.useState<ScreenerStock[]>([]);
  const [allSymbols, setAllSymbols] = React.useState<SymbolInfo[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [loadingMore, setLoadingMore] = React.useState(false);
  const [loadedCount, setLoadedCount] = React.useState(0);
  const [totalCount, setTotalCount] = React.useState(0);

  // Load all symbols first, then fetch prices in batches
  React.useEffect(() => {
    fetchAllSymbols().then(symbolData => {
      // Chỉ lấy cổ phiếu (loại bỏ hợp đồng tương lai, chứng quyền...)
      const stocks = symbolData.filter(s => s.type === 'CỔ PHIẾU');
      setAllSymbols(stocks);
      setTotalCount(stocks.length);

      // Fetch giá cho batch đầu tiên (HOSE - phổ biến nhất)
      const hoseSymbols = stocks.filter(s => s.exchange === 'HOSE').map(s => s.symbol);
      const firstBatch = hoseSymbols.slice(0, 50);

      setLoadingMore(true);
      fetchScreenerStocks(firstBatch).then(data => {
        setStocks(data);
        setLoadedCount(data.length);
        setLoading(false);
        setLoadingMore(false);

        // Tiếp tục load các batch còn lại ở background
        loadRemainingBatches(hoseSymbols.slice(50), stocks);
      });
    });
  }, []);

  const loadRemainingBatches = async (remainingHose: string[], allStocks: SymbolInfo[]) => {
    const batchSize = 30;

    // Load phần còn lại của HOSE
    for (let i = 0; i < remainingHose.length; i += batchSize) {
      const batch = remainingHose.slice(i, i + batchSize);
      const data = await fetchScreenerStocks(batch);
      if (data.length > 0) {
        setStocks(prev => [...prev, ...data.filter(d => !prev.find(p => p.symbol === d.symbol))]);
        setLoadedCount(prev => prev + data.length);
      }
    }

    // Load HNX
    const hnxSymbols = allStocks.filter(s => s.exchange === 'HNX').map(s => s.symbol);
    for (let i = 0; i < hnxSymbols.length; i += batchSize) {
      const batch = hnxSymbols.slice(i, i + batchSize);
      const data = await fetchScreenerStocks(batch);
      if (data.length > 0) {
        setStocks(prev => [...prev, ...data.filter(d => !prev.find(p => p.symbol === d.symbol))]);
        setLoadedCount(prev => prev + data.length);
      }
    }

    // Load UPCOM
    const upcomSymbols = allStocks.filter(s => s.exchange === 'UPCOM').map(s => s.symbol);
    for (let i = 0; i < upcomSymbols.length; i += batchSize) {
      const batch = upcomSymbols.slice(i, i + batchSize);
      const data = await fetchScreenerStocks(batch);
      if (data.length > 0) {
        setStocks(prev => [...prev, ...data.filter(d => !prev.find(p => p.symbol === d.symbol))]);
        setLoadedCount(prev => prev + data.length);
      }
    }
  };

  // Search: nếu mã chưa có trong danh sách đã load, fetch thêm
  React.useEffect(() => {
    if (!search || search.length < 2) return;
    const matching = allSymbols.filter(s =>
      s.symbol.toLowerCase().includes(search.toLowerCase()) ||
      s.name.toLowerCase().includes(search.toLowerCase())
    ).slice(0, 20);
    const newSymbols = matching.filter(m => !SCREENER_STOCKS.find(s => s.symbol === m.symbol)).map(m => m.symbol);
    if (newSymbols.length > 0) {
      setLoadingMore(true);
      fetchScreenerStocks(newSymbols).then(data => {
        if (data.length > 0) setStocks(prev => [...prev, ...data.filter(d => !prev.find(p => p.symbol === d.symbol))]);
        setLoadingMore(false);
      });
    }
  }, [search, allSymbols]);

  const toggleExchange = (ex: Exchange) => {
    setExchanges(prev => prev.includes(ex) ? prev.filter(e => e !== ex) : [...prev, ex]);
  };

  const filtered = React.useMemo<ScreenerStock[]>(() => {
    let list = [...SCREENER_STOCKS];
    if (exchanges.length > 0) list = list.filter(s => exchanges.includes(s.exchange as Exchange));
    if (search) list = list.filter(s => s.symbol.toLowerCase().includes(search.toLowerCase()) || s.name.toLowerCase().includes(search.toLowerCase()));
    if (techSignal !== 'all') list = list.filter(s => s.macd === techSignal);
    if (tab === 'highGrowth') list = list.filter(s => s.roa > 12);
    if (tab === 'dividends')  list = list.filter(s => s.dividendYield > 0);
    if (tab === 'momentum')   list = list.filter(s => s.rsi > 50 && s.macd === 'bullish');
    if (minScore > 0) list = list.filter(s => s.score >= minScore);
    return list;
  }, [SCREENER_STOCKS, tab, exchanges, search, techSignal, minScore]);

  const tabCounts = React.useMemo(() => ({
    all: SCREENER_STOCKS.length,
    highGrowth: SCREENER_STOCKS.filter(s => s.roa > 12).length,
    dividends:  SCREENER_STOCKS.filter(s => s.dividendYield > 0).length,
    momentum:   SCREENER_STOCKS.filter(s => s.rsi > 50 && s.macd === 'bullish').length,
  }), [SCREENER_STOCKS]);

  const clearAll = () => { setExchanges(['HOSE']); setSearch(''); setTechSignal('all'); setMinScore(0); setTab('all'); };

  if (loading) {
    return <LoadingSpinner text={`Đang tải danh sách cổ phiếu...`} />;
  }

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <h1 className="text-4xl font-bold tracking-tight">{t('screener', 'title')}</h1>
        <div className="flex gap-2 px-4 py-2 rounded-xl border w-full md:w-auto" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--hairline)' }}>
          <Search className="w-5 h-5 shrink-0" style={{ color: 'var(--text-muted)' }} />
          <input
            type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder={t('screener', 'searchPlaceholder')}
            className="bg-transparent border-none focus:ring-0 text-sm font-medium w-full outline-none"
            style={{ color: 'var(--fg)' }}
          />
          {search && <button onClick={() => setSearch('')}><X className="w-4 h-4" style={{ color: 'var(--text-muted)' }} /></button>}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full lg:w-72 space-y-6 shrink-0">
          <div className="hairline-border rounded-xl p-6 space-y-6" style={{ backgroundColor: 'var(--card-bg)' }}>
            <div className="flex justify-between items-center border-b pb-4" style={{ borderColor: 'var(--hairline)' }}>
              <h3 className="font-bold text-sm">{t('screener', 'filters')}</h3>
              <button onClick={clearAll} className="text-xs font-bold uppercase tracking-widest hover:underline" style={{ color: 'var(--nav-active-fg)' }}>{t('screener', 'clearAll')}</button>
            </div>

            <FilterGroup label={t('screener', 'exchange')}>
              {(['HOSE', 'HNX', 'UPCOM'] as Exchange[]).map(ex => (
                <FilterChip key={ex} label={ex} active={exchanges.includes(ex)} onClick={() => toggleExchange(ex)} />
              ))}
            </FilterGroup>

            <FilterGroup label={t('screener', 'technical')}>
              <select
                value={techSignal} onChange={e => setTechSignal(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm outline-none"
                style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--hairline)', color: 'var(--fg)' }}
              >
                <option value="all">— {t('screener', 'technical')} —</option>
                <option value="bullish">MACD Bullish</option>
                <option value="bearish">MACD Bearish</option>
                <option value="neutral">MACD Neutral</option>
              </select>
            </FilterGroup>

            <FilterGroup label={`${t('screener', 'score')} ≥ ${minScore || '—'}`}>
              <input
                type="range" min={0} max={90} step={10} value={minScore}
                onChange={e => setMinScore(Number(e.target.value))}
                className="w-full accent-[#aac7ff]"
              />
              <div className="flex justify-between text-[10px] font-mono w-full" style={{ color: 'var(--text-muted)' }}>
                <span>0</span><span>30</span><span>60</span><span>90</span>
              </div>
            </FilterGroup>

            <button
              onClick={() => {}}
              className="w-full bg-[#aac7ff] text-[#002f65] font-bold py-3 rounded-lg hover:brightness-110 transition-all"
            >
              {t('screener', 'applyFilters')}
            </button>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1 space-y-4 overflow-hidden">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {([['all','allStocks'],['highGrowth','highGrowth'],['dividends','dividends'],['momentum','momentum']] as [Tab, string][]).map(([key, labelKey]) => (
              <TabPreset key={key} label={t('screener', labelKey)} active={tab === key} count={String(tabCounts[key])} onClick={() => setTab(key)} />
            ))}
          </div>

          <div className="flex justify-between items-center p-4 rounded-xl border" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--hairline)' }}>
            <span className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
              {t('screener', 'found')} <strong style={{ color: 'var(--fg)' }}>{filtered.length}</strong> {t('screener', 'results')}
              {loadedCount < totalCount && (
                <span className="ml-2 text-xs opacity-60">(đang tải thêm... {loadedCount}/{totalCount})</span>
              )}
            </span>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>
                <Download className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-widest hidden md:inline">{t('screener', 'export')}</span>
              </button>
              <button className="flex items-center gap-2 hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>
                <Bookmark className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-widest hidden md:inline">{t('screener', 'save')}</span>
              </button>
            </div>
          </div>

          <div className="hairline-border rounded-xl overflow-x-auto" style={{ backgroundColor: 'var(--card-bg)' }}>
            <table className="w-full text-left font-mono">
              <thead>
                <tr className="border-b text-[10px] font-bold uppercase tracking-widest" style={{ borderColor: 'var(--hairline)', color: 'var(--text-muted)' }}>
                  <th className="p-4">{t('screener', 'symbol')}</th>
                  <th className="p-4 text-right">{t('screener', 'price')}</th>
                  <th className="p-4 text-right">{t('screener', 'change1d')}</th>
                  <th className="p-4 text-right">{t('screener', 'volume')}</th>
                  <th className="p-4 text-center">{t('screener', 'score')}</th>
                  <th className="p-4"></th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y" style={{ borderColor: 'var(--hairline)' }}>
                {filtered.length === 0 ? (
                  <tr><td colSpan={6} className="p-8 text-center text-sm" style={{ color: 'var(--text-muted)' }}>Không tìm thấy kết quả phù hợp</td></tr>
                ) : filtered.map(s => (
                  <TableRow key={s.symbol} stock={s} onClick={() => navigate(`/app/stock/${s.symbol}`)} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{label}</span>
        <ChevronDown className="w-3 h-3" style={{ color: 'var(--text-muted)' }} />
      </div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function FilterChip({ label, active, onClick }: { label: string; active?: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn('px-3 py-1.5 rounded-lg text-xs font-medium border transition-all', active ? 'bg-[#aac7ff] text-[#002f65] border-transparent' : 'hover:opacity-80')}
      style={!active ? { borderColor: 'var(--hairline)', color: 'var(--text-muted)' } : {}}
    >{label}</button>
  );
}

function TabPreset({ label, active, count, onClick }: { label: string; active?: boolean; count: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn('px-6 py-2 rounded-full whitespace-nowrap text-sm font-bold flex items-center gap-2 border transition-all', active ? 'bg-[#388bfd] text-white border-transparent' : 'hover:opacity-80')}
      style={!active ? { backgroundColor: 'var(--card-bg)', borderColor: 'var(--hairline)', color: 'var(--text-muted)' } : {}}
    >
      {label}
      <span className={cn('text-[10px] px-1.5 py-0.5 rounded-full font-mono', active ? 'bg-white/20' : 'bg-white/5')}>{count}</span>
    </button>
  );
}

function TableRow({ stock, onClick }: { stock: ScreenerStock; onClick: () => void }) {
  const scoreColor = stock.score >= 85 ? 'text-bullish' : stock.score >= 70 ? '' : 'text-bearish';
  return (
    <tr className="group transition-colors cursor-pointer hover:opacity-80" onClick={onClick}>
      <td className="p-4">
        <div className="flex flex-col">
          <span className="font-bold" style={{ color: 'var(--nav-active-fg)' }}>{stock.symbol}</span>
          <span className="text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>{stock.exchange}</span>
        </div>
      </td>
      <td className="p-4 text-right font-bold">{stock.price}</td>
      <td className={cn('p-4 text-right font-bold', stock.isUp ? 'text-bullish' : 'text-bearish')}>{stock.change}</td>
      <td className="p-4 text-right" style={{ color: 'var(--text-muted)' }}>{stock.vol}</td>
      <td className="p-4 text-center">
        <div className={cn('inline-flex items-center justify-center w-8 h-8 rounded-lg border font-bold text-[10px]', scoreColor)} style={{ backgroundColor: 'var(--surface-container-highest)', borderColor: 'var(--hairline)' }}>
          {stock.score}
        </div>
      </td>
      <td className="p-4 text-right">
        <button className="p-2 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--nav-active-fg)' }}>
          <ArrowRight className="w-4 h-4" />
        </button>
      </td>
    </tr>
  );
}
