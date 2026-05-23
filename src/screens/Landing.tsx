import * as React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Zap, BarChart2, Filter, Bell } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useLang } from '@/src/context/LanguageContext';

export default function Landing() {
  const navigate = useNavigate();
  const { lang, setLang, t } = useLang();

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}>
      {/* Navbar */}
      <nav
        className="fixed top-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-4 backdrop-blur-md border-b"
        style={{ backgroundColor: 'var(--header-bg)', borderColor: 'var(--hairline)' }}
      >
        <div className="flex items-center gap-2">
          <BarChart2 className="w-8 h-8 text-[#388bfd]" />
          <span className="text-2xl font-bold tracking-tight">VNStock Pro</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Language switcher */}
          <div
            className="flex items-center rounded-xl border overflow-hidden text-xs font-bold"
            style={{ borderColor: 'var(--hairline)', backgroundColor: 'var(--toggle-track)' }}
          >
            <button
              onClick={() => setLang('vi')}
              className="px-3 py-1.5 transition-all"
              style={{ backgroundColor: lang === 'vi' ? 'var(--nav-active-fg)' : 'transparent', color: lang === 'vi' ? 'var(--bg)' : 'var(--fg)', opacity: lang === 'vi' ? 1 : 0.45 }}
            >VI</button>
            <button
              onClick={() => setLang('en')}
              className="px-3 py-1.5 transition-all"
              style={{ backgroundColor: lang === 'en' ? 'var(--nav-active-fg)' : 'transparent', color: lang === 'en' ? 'var(--bg)' : 'var(--fg)', opacity: lang === 'en' ? 1 : 0.45 }}
            >EN</button>
          </div>

          <button
            onClick={() => navigate('/login')}
            className="bg-[#388bfd] text-white px-6 py-2 rounded-xl font-bold text-sm hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-[#388bfd]/20"
          >
            {t('landing', 'getStarted')}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative pt-36 pb-24 px-6 md:px-12 text-center max-w-5xl mx-auto space-y-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <span className="px-4 py-1.5 rounded-full bg-[#388bfd]/10 text-[#388bfd] text-xs font-bold uppercase tracking-widest border border-[#388bfd]/20">
            {t('landing', 'badge')}
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1]">
            {t('landing', 'heroLine1')} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#388bfd] to-[#d5bbff]">
              {t('landing', 'heroLine2')}
            </span>
          </h1>
          <p className="text-xl max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            {t('landing', 'heroSub')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => navigate('/login')}
            className="w-full sm:w-auto bg-[#388bfd] text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 text-lg hover:brightness-110 active:scale-[0.98] transition-all shadow-2xl shadow-[#388bfd]/30"
          >
            {t('landing', 'ctaPrimary')}
            <ArrowRight size={20} />
          </button>
          <button
            onClick={() => navigate('/login')}
            className="w-full sm:w-auto border px-10 py-5 rounded-2xl font-bold text-lg transition-all hover:opacity-80"
            style={{ borderColor: 'var(--hairline)' }}
          >
            {t('landing', 'ctaSecondary')}
          </button>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 text-left">
          <FeatureCard icon={<Zap className="text-[#388bfd]" />} title={t('landing', 'feat1Title')} desc={t('landing', 'feat1Desc')} />
          <FeatureCard icon={<Filter className="text-[#d5bbff]" />} title={t('landing', 'feat2Title')} desc={t('landing', 'feat2Desc')} />
          <FeatureCard icon={<Bell className="text-[#ffb784]" />} title={t('landing', 'feat3Title')} desc={t('landing', 'feat3Desc')} />
        </div>
      </main>

      {/* Pricing Section */}
      <section className="border-t py-24 px-6 md:px-12" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--hairline)' }}>
        <div className="max-w-5xl mx-auto space-y-12">
          <h2 className="text-4xl font-bold text-center tracking-tight">{t('landing', 'pricingTitle')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <PricingCard
              name="Free"
              price="0đ"
              perMonth={t('landing', 'perMonth')}
              features={[t('landing', 'freeFeat1'), t('landing', 'freeFeat2'), t('landing', 'freeFeat3')]}
              ctaLabel={t('landing', 'startFree')}
              onCtaClick={() => navigate('/login')}
            />
            <PricingCard
              name="Pro"
              price="299k"
              perMonth={t('landing', 'perMonth')}
              popular
              mostPopularLabel={t('landing', 'mostPopular')}
              features={[t('landing', 'proFeat1'), t('landing', 'proFeat2'), t('landing', 'proFeat3'), t('landing', 'proFeat4')]}
              ctaLabel={t('landing', 'upgradePro')}
              onCtaClick={() => navigate('/login')}
            />
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 md:px-12 border-t text-center text-sm font-medium" style={{ borderColor: 'var(--hairline)', color: 'var(--text-muted)' }}>
        {t('landing', 'footer')}
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="hairline-border p-8 rounded-3xl space-y-4 transition-colors" style={{ backgroundColor: 'var(--card-bg)' }}>
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: 'var(--surface-dim)' }}>
        {icon}
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="leading-relaxed" style={{ color: 'var(--text-muted)' }}>{desc}</p>
    </div>
  );
}

function PricingCard({ name, price, perMonth, popular, mostPopularLabel, features, ctaLabel, onCtaClick }: {
  name: string; price: string; perMonth: string; popular?: boolean;
  mostPopularLabel?: string; features: string[]; ctaLabel: string; onCtaClick?: () => void;
}) {
  return (
    <div className={cn(
      'relative p-8 rounded-3xl space-y-8 flex flex-col',
      popular ? 'bg-[#388bfd] text-white shadow-2xl shadow-[#388bfd]/20' : 'hairline-border'
    )} style={!popular ? { backgroundColor: 'var(--card-bg-alt)' } : {}}>
      {popular && (
        <div className="absolute top-4 right-4 bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
          {mostPopularLabel}
        </div>
      )}
      <div className="space-y-2">
        <h3 className="text-xl font-bold uppercase tracking-wider">{name}</h3>
        <div className="text-4xl font-bold">{price}<span className="text-sm opacity-60 font-medium ml-1">{perMonth}</span></div>
      </div>
      <ul className="space-y-4 flex-1">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-3 text-sm font-medium">
            <CheckCircle2 size={16} className={popular ? 'text-white' : 'text-[#388bfd]'} />
            {f}
          </li>
        ))}
      </ul>
      <button
        onClick={onCtaClick}
        className={cn(
          'w-full py-4 rounded-2xl font-bold text-sm transition-all active:scale-[0.98] cursor-pointer',
          popular ? 'bg-white text-[#388bfd] hover:brightness-110' : 'hover:opacity-80'
        )} style={!popular ? { backgroundColor: 'var(--surface-dim)' } : {}}>
        {ctaLabel}
      </button>
    </div>
  );
}
