import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Tag, ExternalLink, ArrowLeft, Share2, Bookmark } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useLang } from '@/src/context/LanguageContext';
import { fetchNews } from '@/src/lib/newsApi';
import type { NewsItem } from '@/src/types';
import LoadingSpinner from '@/src/components/LoadingSpinner';

const CATEGORIES = ['Tất cả', 'Thị trường', 'Doanh nghiệp', 'Vĩ mô', 'Trái phiếu'];

export default function News() {
  const { lang } = useLang();
  const [activeCategory, setActiveCategory] = React.useState('Tất cả');
  const [selectedNewsId, setSelectedNewsId] = React.useState<string | null>(null);
  const [NEWS_ITEMS, setNewsItems] = React.useState<NewsItem[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetchNews().then(data => {
      setNewsItems(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return <LoadingSpinner text={lang === 'vi' ? 'Đang tải tin tức thị trường...' : 'Loading market news...'} />;
  }

  const filtered = activeCategory === 'Tất cả'
    ? NEWS_ITEMS
    : NEWS_ITEMS.filter(n => n.category === activeCategory);

  const selectedNews = NEWS_ITEMS.find(n => n.id === selectedNewsId);
  const relatedNews = NEWS_ITEMS.filter(n => n.id !== selectedNewsId && (n.category === selectedNews?.category || selectedNews?.tags?.some(tag => n.tags?.includes(tag)))).slice(0, 3);

  if (selectedNews) {
    return (
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6 pb-12"
      >
        <button 
          onClick={() => setSelectedNewsId(null)}
          className="flex items-center gap-2 text-sm font-medium hover:opacity-80 transition-opacity"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === 'vi' ? 'Quay lại' : 'Back'}
        </button>

        <article className="space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: 'var(--text-muted)' }}>
              <span className="font-bold px-2 py-1 rounded-md" style={{ backgroundColor: 'var(--nav-active-bg)', color: 'var(--nav-active-fg)' }}>
                {selectedNews.category}
              </span>
              <div className="flex items-center gap-1 font-mono">
                <Clock className="w-3 h-3" />
                {selectedNews.date || 'Hôm nay'} • {selectedNews.time}
              </div>
              <span>•</span>
              <span>{selectedNews.source}</span>
              {selectedNews.readTime && (
                <>
                  <span>•</span>
                  <span>{selectedNews.readTime}</span>
                </>
              )}
            </div>

            <h1 className="text-2xl md:text-3xl font-bold leading-tight">
              {selectedNews.title}
            </h1>

            {selectedNews.author && (
              <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                {lang === 'vi' ? 'Tác giả:' : 'By:'} {selectedNews.author}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 py-4 border-y" style={{ borderColor: 'var(--hairline)' }}>
            <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors hover:bg-black/5 dark:hover:bg-white/5 text-sm font-medium">
              <Share2 className="w-4 h-4" />
              {lang === 'vi' ? 'Chia sẻ' : 'Share'}
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors hover:bg-black/5 dark:hover:bg-white/5 text-sm font-medium">
              <Bookmark className="w-4 h-4" />
              {lang === 'vi' ? 'Lưu bài' : 'Save'}
            </button>
          </div>

          <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none space-y-4 leading-relaxed" style={{ color: 'var(--text-color)' }}>
            {(selectedNews.content ? selectedNews.content.split('\n\n') : [selectedNews.summary]).map((p, i) => (
              <p key={i} className="text-[15px] md:text-base leading-relaxed opacity-90">{p}</p>
            ))}
            {!selectedNews.content && (
              <>
                <p className="text-[15px] md:text-base leading-relaxed opacity-90">
                  Thị trường chứng khoán tiếp tục ghi nhận những diễn biến phức tạp trong phiên giao dịch. Mặc dù áp lực bán xuất hiện ở một số nhóm ngành, lực cầu bắt đáy tại các vùng hỗ trợ quan trọng đã giúp chỉ số chung giữ vững được nhịp độ.
                </p>
                <p className="text-[15px] md:text-base leading-relaxed opacity-90">
                  Theo nhận định của các chuyên gia, dòng tiền đang có sự phân hóa mạnh mẽ. Nhà đầu tư nên duy trì tỷ trọng cổ phiếu ở mức an toàn, tránh mua đuổi trong các nhịp tăng hưng phấn và tập trung vào các doanh nghiệp có nền tảng cơ bản tốt, dự kiến báo cáo kết quả kinh doanh quý tới khả quan.
                </p>
              </>
            )}
          </div>

          <div className="pt-6">
            <h4 className="text-sm font-bold mb-3 uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              {lang === 'vi' ? 'Thẻ' : 'Tags'}
            </h4>
            <div className="flex gap-2 flex-wrap">
              {selectedNews.tags?.map(tag => (
                <span key={tag} className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium" style={{ backgroundColor: 'var(--surface-dim)', color: 'var(--text-muted)' }}>
                  <Tag className="w-3 h-3" />{tag}
                </span>
              ))}
            </div>
          </div>
        </article>

        {relatedNews.length > 0 && (
          <div className="pt-8 mt-8 border-t" style={{ borderColor: 'var(--hairline)' }}>
            <h3 className="text-lg font-bold mb-4">
              {lang === 'vi' ? 'Tin tức liên quan' : 'Related News'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedNews.map((item, i) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => {
                    setSelectedNewsId(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hairline-border rounded-xl p-4 space-y-2 cursor-pointer hover:opacity-80 transition-all flex flex-col"
                  style={{ backgroundColor: 'var(--card-bg)' }}
                >
                  <div className="flex items-center gap-1 text-[10px] font-mono mb-1" style={{ color: 'var(--text-muted)' }}>
                    <Clock className="w-3 h-3" />{item.time}
                  </div>
                  <h4 className="font-bold text-sm leading-snug line-clamp-2 flex-1">{item.title}</h4>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight">{lang === 'vi' ? 'Tin tức' : 'News'}</h1>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          {lang === 'vi' ? 'Cập nhật tin tức thị trường chứng khoán Việt Nam' : 'Latest Vietnam stock market news'}
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn('px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap border transition-all', activeCategory === cat ? 'bg-[#388bfd] text-white border-transparent' : 'hover:opacity-80')}
            style={activeCategory !== cat ? { backgroundColor: 'var(--card-bg)', borderColor: 'var(--hairline)', color: 'var(--text-muted)' } : {}}
          >{cat}</button>
        ))}
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item, i) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => {
              setSelectedNewsId(item.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hairline-border rounded-xl p-5 space-y-3 cursor-pointer hover:opacity-80 transition-all"
            style={{ backgroundColor: 'var(--card-bg)' }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md" style={{ backgroundColor: 'var(--nav-active-bg)', color: 'var(--nav-active-fg)' }}>
                {item.category}
              </span>
              <div className="flex items-center gap-1 text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
                <Clock className="w-3 h-3" />{item.time}
              </div>
            </div>
            <h3 className="font-bold text-sm leading-snug line-clamp-2">{item.title}</h3>
            <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--text-muted)' }}>{item.summary}</p>
            <div className="flex items-center justify-between pt-1">
              <div className="flex gap-1 flex-wrap">
                {item.tags?.map(tag => (
                  <span key={tag} className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--surface-dim)', color: 'var(--text-muted)' }}>
                    <Tag className="w-2.5 h-2.5" />{tag}
                  </span>
                ))}
              </div>
              <span className="text-[10px] font-bold flex items-center gap-1" style={{ color: 'var(--nav-active-fg)' }}>
                {item.source} <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

