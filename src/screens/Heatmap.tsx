import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useLang } from '@/src/context/LanguageContext';
import { SCREENER_STOCKS } from '@/src/data/mockData';

type HeatView = 'sector' | 'top50';

function getColor(change: number) {
  if (change >= 3)  return 'bg-[#0b5e28]';
  if (change >= 1)  return 'bg-[#117b37]';
  if (change >= 0)  return 'bg-[#1a4a2a]';
  if (change > -1)  return 'bg-[#272a31]';
  if (change > -3)  return 'bg-[#8b1a1a]';
  return 'bg-[#611010]';
}

export default function Heatmap() {
  const navigate = useNavigate();
  const { lang, t } = useLang();
  const [view, setView] = React.useState<HeatView>('sector');

  // Group by sector for sector view
  const sectors = React.useMemo(() => {
    const map: Record<string, typeof SCREENER_STOCKS> = {};
    SCREENER_STOCKS.forEach(s => {
      if (!map[s.sector]) map[s.sector] = [];
      map[s.sector].push(s);
    });
    return Object.entries(map).sort((a, b) => b[1].length - a[1].length);
  }, []);

  const top50 = React.useMemo(() =>
    [...SCREENER_STOCKS].sort((a, b) => parseFloat(b.vol) - parseFloat(a.vol)).slice(0, 20),
  []);

  const displayList = view === 'top50' ? top50 : SCREENER_STOCKS;

  return (
    <div className="space-y-6 animate-in zoom-in-95 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex p-1 border rounded-xl overflow-hidden" style={{ backgroundColor: 'var(--surface-dim)', borderColor: 'var(--hairline)' }}>
          {(['sector', 'top50'] as HeatView[]).map(v => (
            <button key={v} onClick={() => setView(v)}
              className="px-8 py-2 text-sm font-bold rounded-lg transition-all"
              style={view === v ? { backgroundColor: 'var(--surface-container-highest)', borderColor: 'var(--hairline)' } : { opacity: 0.4 }}
            >
              {v === 'sector' ? t('heatmap', 'sector') : t('heatmap', 'top50')}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 px-4 py-2 rounded-xl border" style={{ backgroundColor: 'var(--surface-dim)', borderColor: 'var(--hairline)' }}>
          <span className="text-[10px] font-bold" style={{ color: 'var(--text-muted)' }}>-3%</span>
          <div className="flex gap-1 h-4">
            {['bg-[#611010]','bg-[#8b1a1a]','bg-[#272a31]','bg-[#117b37]','bg-[#0b5e28]'].map(c => (
              <div key={c} className={cn('w-8 h-full rounded-sm', c)} />
            ))}
          </div>
          <span className="text-[10px] font-bold" style={{ color: 'var(--text-muted)' }}>+3%</span>
        </div>
      </div>

      {view === 'sector' ? (
        <div className="space-y-4">
          {sectors.map(([sector, stocks]) => {
            const avgChange = stocks.reduce((s, x) => s + parseFloat(x.change), 0) / stocks.length;
            return (
              <div key={sector} className="border rounded-xl overflow-hidden" style={{ borderColor: 'var(--hairline)' }}>
                <div className="px-4 py-2 flex justify-between items-center" style={{ backgroundColor: 'var(--card-bg-alt)' }}>
                  <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{sector}</span>
                  <span className={cn('text-[11px] font-bold', avgChange >= 0 ? 'text-[#aac7ff]' : 'text-[#ffb4ab]')}>
                    {avgChange >= 0 ? '+' : ''}{avgChange.toFixed(2)}%
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 p-2" style={{ backgroundColor: 'var(--surface-dim)' }}>
                  {stocks.map(s => (
                    <motion.div
                      key={s.symbol} whileHover={{ scale: 0.96 }}
                      onClick={() => navigate(`/app/stock/${s.symbol}`)}
                      className={cn('rounded-md p-3 flex flex-col justify-between cursor-pointer border border-white/5 min-w-[80px] flex-1', getColor(parseFloat(s.change)))}
                      style={{ minHeight: 72 }}
                    >
                      <span className="font-mono text-sm font-bold text-white">{s.symbol}</span>
                      <span className="font-mono text-xs self-end text-white/90">{s.change}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="border rounded-2xl overflow-hidden p-2" style={{ backgroundColor: 'var(--surface-dim)', borderColor: 'var(--hairline)' }}>
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-1">
            {displayList.map(s => (
              <motion.div
                key={s.symbol} whileHover={{ scale: 0.96 }}
                onClick={() => navigate(`/app/stock/${s.symbol}`)}
                className={cn('rounded-md p-3 flex flex-col justify-between cursor-pointer border border-white/5 aspect-square', getColor(parseFloat(s.change)))}
              >
                <span className="font-mono text-xs font-bold text-white">{s.symbol}</span>
                <span className="font-mono text-[10px] self-end text-white/90">{s.change}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
