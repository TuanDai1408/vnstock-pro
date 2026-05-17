import * as React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Search, User, BarChart2, Star, Briefcase, Grid, Newspaper, Settings, Zap, Sun, Moon } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useTheme } from '@/src/context/ThemeContext';
import { useLang } from '@/src/context/LanguageContext';

export default function Layout() {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLang();

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)' }}>
      {/* Top App Bar */}
      <header
        className="fixed top-0 left-0 w-full z-50 h-14 border-b flex items-center justify-between px-4 md:px-8"
        style={{ backgroundColor: 'var(--header-bg)', borderColor: 'var(--hairline)' }}
      >
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors" style={{ color: 'var(--nav-active-fg)' }}>
            <Search className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold tracking-tight" style={{ color: 'var(--nav-active-fg)' }}>VNStock Pro</h1>
        </div>

        <div className="flex items-center gap-2">
          {/* Language Toggle */}
          <div
            className="flex items-center rounded-xl border overflow-hidden text-xs font-bold"
            style={{ borderColor: 'var(--hairline)', backgroundColor: 'var(--toggle-track)' }}
          >
            <button
              onClick={() => setLang('vi')}
              className={cn('px-3 py-1.5 transition-all', lang === 'vi' ? 'text-white' : 'opacity-40 hover:opacity-70')}
              style={{ backgroundColor: lang === 'vi' ? 'var(--nav-active-fg)' : 'transparent', color: lang === 'vi' ? 'var(--bg)' : 'var(--fg)' }}
              aria-label="Tiếng Việt"
            >
              VI
            </button>
            <button
              onClick={() => setLang('en')}
              className={cn('px-3 py-1.5 transition-all', lang === 'en' ? 'text-white' : 'opacity-40 hover:opacity-70')}
              style={{ backgroundColor: lang === 'en' ? 'var(--nav-active-fg)' : 'transparent', color: lang === 'en' ? 'var(--bg)' : 'var(--fg)' }}
              aria-label="English"
            >
              EN
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all hover:opacity-80"
            style={{ backgroundColor: 'var(--toggle-track)', borderColor: 'var(--hairline)', color: 'var(--nav-active-fg)' }}
          >
            {theme === 'dark' ? (
              <><Sun className="w-3.5 h-3.5" /><span className="hidden sm:inline">{t('nav', 'light')}</span></>
            ) : (
              <><Moon className="w-3.5 h-3.5" /><span className="hidden sm:inline">{t('nav', 'dark')}</span></>
            )}
            <div className="theme-toggle" />
          </button>

          <button className="p-2 hover:bg-white/5 rounded-full transition-colors" style={{ color: 'var(--nav-active-fg)' }}>
            <User className="w-6 h-6" />
          </button>
        </div>
      </header>

      <div className="flex flex-1 pt-14">
        {/* Sidebar (Desktop) */}
        <aside
          className="hidden md:flex flex-col fixed left-0 top-14 bottom-0 w-64 border-r py-6"
          style={{ backgroundColor: 'var(--sidebar-bg)', borderColor: 'var(--hairline)' }}
        >
          <nav className="flex flex-col gap-1 px-4 text-sm font-medium">
            <SidebarLink to="/app/market"    icon={<BarChart2 className="w-5 h-5" />} label={t('nav', 'market')} />
            <SidebarLink to="/app/screener"  icon={<Zap className="w-5 h-5" />}      label={t('nav', 'screener')} />
            <SidebarLink to="/app/watchlist" icon={<Star className="w-5 h-5" />}     label={t('nav', 'watchlist')} />
            <SidebarLink to="/app/portfolio" icon={<Briefcase className="w-5 h-5" />} label={t('nav', 'portfolio')} />
            <SidebarLink to="/app/heatmap"   icon={<Grid className="w-5 h-5" />}     label={t('nav', 'heatmap')} />
            <SidebarLink to="/app/news"      icon={<Newspaper className="w-5 h-5" />} label={t('nav', 'news')} />
            <SidebarLink to="/app/settings"  icon={<Settings className="w-5 h-5" />} label={t('nav', 'settings')} />
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 md:ml-64 p-4 md:p-8 pb-24 md:pb-8 max-w-7xl mx-auto w-full">
          <Outlet />
        </main>
      </div>

      {/* Bottom Nav (Mobile) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 w-full z-50 h-16 border-t flex justify-around items-center px-2"
        style={{ backgroundColor: 'var(--bottom-nav-bg)', borderColor: 'var(--hairline)' }}
      >
        <BottomNavLink to="/app/market"    icon={<BarChart2 className="w-6 h-6" />} label={t('nav', 'market')} />
        <BottomNavLink to="/app/screener"  icon={<Zap className="w-6 h-6" />}      label={t('nav', 'screener')} />
        <BottomNavLink to="/app/portfolio" icon={<Briefcase className="w-6 h-6" />} label={t('nav', 'portfolio')} />
        <BottomNavLink to="/app/heatmap"   icon={<Grid className="w-6 h-6" />}     label={t('nav', 'heatmap')} />
        <BottomNavLink to="/app/settings"  icon={<Settings className="w-6 h-6" />} label={t('nav', 'profile')} />
      </nav>
    </div>
  );
}

function SidebarLink({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => cn('flex items-center gap-3 px-4 py-3 rounded-lg transition-all', isActive ? 'font-semibold' : 'hover:opacity-80')}
      style={({ isActive }) => ({
        backgroundColor: isActive ? 'var(--nav-active-bg)' : 'transparent',
        color: isActive ? 'var(--nav-active-fg)' : 'var(--nav-idle-fg)',
      })}
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  );
}

function BottomNavLink({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => cn('flex flex-col items-center justify-center gap-1 transition-all', isActive ? 'scale-110' : 'opacity-60')}
      style={({ isActive }) => ({ color: isActive ? 'var(--nav-active-fg)' : 'var(--nav-idle-fg)' })}
    >
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    </NavLink>
  );
}
