import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { User, Shield, Bell, Monitor, Globe, BadgeDollarSign, ChevronRight, Save, Camera, CheckCircle2, Key, Smartphone, Plus, Trash2 } from 'lucide-react';
import { useTheme } from '@/src/context/ThemeContext';
import { useLang } from '@/src/context/LanguageContext';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLang();
  const [activeTab, setActiveTab] = React.useState('profile');

  // For toggle switches
  const [pushNotif, setPushNotif] = React.useState(true);
  const [emailNotif, setEmailNotif] = React.useState(false);
  const [priceAlerts, setPriceAlerts] = React.useState(true);
  const [newsUpdates, setNewsUpdates] = React.useState(true);
  const [sysMsgs, setSysMsgs] = React.useState(true);
  const [twoFactor, setTwoFactor] = React.useState(false);

  return (
    <div className="space-y-8 animate-in slide-in-from-top-4 duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight">{t('settings', 'title')}</h1>
        <p style={{ color: 'var(--text-muted)' }}>{t('settings', 'subtitle')}</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Nav Pills */}
        <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-1 overflow-x-auto no-scrollbar lg:sticky lg:top-24 h-fit">
          <SettingsNavItem icon={<User size={18} />}           label={t('settings', 'personalProfile')} active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
          <SettingsNavItem icon={<Shield size={18} />}         label={t('settings', 'security')} active={activeTab === 'security'} onClick={() => setActiveTab('security')} />
          <SettingsNavItem icon={<Bell size={18} />}           label={t('settings', 'notifications')} active={activeTab === 'notifications'} onClick={() => setActiveTab('notifications')} />
          <SettingsNavItem icon={<Monitor size={18} />}        label={t('settings', 'interfaceTheme')} active={activeTab === 'interface'} onClick={() => setActiveTab('interface')} />
          <SettingsNavItem icon={<Globe size={18} />}          label={t('settings', 'apiConnections')} active={activeTab === 'api'} onClick={() => setActiveTab('api')} />
          <SettingsNavItem icon={<BadgeDollarSign size={18} />} label={t('settings', 'subscription')} active={activeTab === 'subscription'} onClick={() => setActiveTab('subscription')} />
        </aside>

        {/* Content Canvas */}
        <div className="flex-1 space-y-8 pb-12 relative min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeTab === 'profile' && (
              <motion.div key="profile" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
                <section className="hairline-border rounded-2xl p-6 md:p-8 space-y-8" style={{ backgroundColor: 'var(--card-bg)' }}>
                  <div className="flex flex-col items-center gap-4">
                    <div className="relative group cursor-pointer">
                      <img
                        alt="User avatar"
                        className="w-24 h-24 rounded-full border-4 object-cover"
                        style={{ borderColor: 'var(--hairline)' }}
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHXjT_7_mZq49zH_nF_Q5X5k7i_t4A9N2eU3_p6q3l7p4t3Vn9j4m9R7O5"
                      />
                      <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Camera className="text-white w-6 h-6" />
                      </div>
                    </div>
                    <button className="text-[10px] font-bold uppercase tracking-widest hover:underline" style={{ color: 'var(--nav-active-fg)' }}>
                      {t('settings', 'changePhoto')}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField label={t('settings', 'fullName')} value="Nguyen Van A" />
                    <InputField label={t('settings', 'username')} value="nva_invest" prefix="@" />
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest px-2 flex items-center justify-between" style={{ color: 'var(--text-muted)' }}>
                        {t('settings', 'email')}
                        <span className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded font-bold uppercase">
                          <CheckCircle2 size={10} /> {t('settings', 'verified')}
                        </span>
                      </label>
                      <input disabled className="border rounded-xl px-4 py-3 text-sm cursor-not-allowed" style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--text-muted)' }} value="nva@example.com" readOnly />
                    </div>
                    <InputField label={t('settings', 'phone')} value="0901234567" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest px-2" style={{ color: 'var(--text-muted)' }}>{t('settings', 'bio')}</label>
                    <textarea
                      rows={3}
                      className="border rounded-xl px-4 py-3 text-sm outline-none transition-all resize-none focus:ring-1 focus:ring-[#aac7ff]"
                      style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--fg)' }}
                      placeholder={t('settings', 'bioPlaceholder')}
                      defaultValue={t('settings', 'bioDefault')}
                    />
                  </div>

                  <button className="w-full bg-[#388bfd] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-[#388bfd]/20 hover:brightness-110 active:scale-[0.98] transition-all">
                    <Save size={18} />
                    {t('settings', 'saveChanges')}
                  </button>
                </section>
              </motion.div>
            )}

            {activeTab === 'security' && (
              <motion.div key="security" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
                <section className="hairline-border rounded-2xl p-6 md:p-8 space-y-6" style={{ backgroundColor: 'var(--card-bg)' }}>
                  <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{t('settings', 'changePassword')}</h3>
                  <div className="space-y-4">
                    <InputField label={t('settings', 'currentPassword')} value="" type="password" />
                    <InputField label={t('settings', 'newPassword')} value="" type="password" />
                    <InputField label={t('settings', 'confirmPassword')} value="" type="password" />
                  </div>
                  <button className="bg-[#388bfd] text-white font-bold py-3 px-6 rounded-xl text-sm hover:brightness-110 active:scale-[0.98] transition-all">
                    {t('settings', 'saveChanges')}
                  </button>
                </section>

                <section className="hairline-border rounded-2xl p-6 md:p-8 space-y-6" style={{ backgroundColor: 'var(--card-bg)' }}>
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--fg)' }}>{t('settings', 'twoFactorAuth')}</h3>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t('settings', 'twoFactorDesc')}</p>
                    </div>
                    <ToggleSwitch active={twoFactor} onClick={() => setTwoFactor(!twoFactor)} />
                  </div>
                </section>

                <section className="hairline-border rounded-2xl p-6 md:p-8 space-y-6" style={{ backgroundColor: 'var(--card-bg)' }}>
                  <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{t('settings', 'activeSessions')}</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-xl border" style={{ borderColor: 'var(--hairline)', backgroundColor: 'var(--surface-dim)' }}>
                      <div className="flex items-center gap-3">
                        <Monitor className="w-8 h-8" style={{ color: 'var(--nav-active-fg)' }} />
                        <div>
                          <p className="font-bold text-sm">Windows PC - Chrome</p>
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Hà Nội, VN • Đang hoạt động</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-xl border" style={{ borderColor: 'var(--hairline)' }}>
                      <div className="flex items-center gap-3">
                        <Smartphone className="w-8 h-8" style={{ color: 'var(--text-muted)' }} />
                        <div>
                          <p className="font-bold text-sm">iPhone 14 Pro - Safari</p>
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Hồ Chí Minh, VN • 2 ngày trước</p>
                        </div>
                      </div>
                      <button className="text-bearish text-sm hover:underline">{lang === 'vi' ? 'Đăng xuất' : 'Logout'}</button>
                    </div>
                  </div>
                  <button className="text-bearish font-bold text-sm w-full py-3 rounded-xl border border-bearish/20 hover:bg-bearish/10 transition-colors">
                    {t('settings', 'logoutAll')}
                  </button>
                </section>
              </motion.div>
            )}

            {activeTab === 'notifications' && (
              <motion.div key="notifications" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
                <section className="hairline-border rounded-2xl p-6 md:p-8 space-y-6" style={{ backgroundColor: 'var(--card-bg)' }}>
                  <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{t('settings', 'notifications')}</h3>
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{t('settings', 'pushNotif')}</span>
                      <ToggleSwitch active={pushNotif} onClick={() => setPushNotif(!pushNotif)} />
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{t('settings', 'emailNotif')}</span>
                      <ToggleSwitch active={emailNotif} onClick={() => setEmailNotif(!emailNotif)} />
                    </div>
                  </div>
                  <div className="border-t pt-6 space-y-6" style={{ borderColor: 'var(--hairline)' }}>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{t('settings', 'priceAlerts')}</span>
                      <ToggleSwitch active={priceAlerts} onClick={() => setPriceAlerts(!priceAlerts)} />
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{t('settings', 'newsUpdates')}</span>
                      <ToggleSwitch active={newsUpdates} onClick={() => setNewsUpdates(!newsUpdates)} />
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{t('settings', 'sysMsgs')}</span>
                      <ToggleSwitch active={sysMsgs} onClick={() => setSysMsgs(!sysMsgs)} />
                    </div>
                  </div>
                </section>
              </motion.div>
            )}

            {activeTab === 'interface' && (
              <motion.div key="interface" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
                {/* Language Section */}
                <section className="hairline-border rounded-2xl p-6 md:p-8 space-y-6" style={{ backgroundColor: 'var(--card-bg)' }}>
                  <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{t('settings', 'language')}</h3>
                  <div className="grid grid-cols-2 gap-4 max-w-xs">
                    <LangOption code="vi" label={t('settings', 'langVi')} flag="🇻🇳" active={lang === 'vi'} onClick={() => setLang('vi')} />
                    <LangOption code="en" label={t('settings', 'langEn')} flag="🇬🇧" active={lang === 'en'} onClick={() => setLang('en')} />
                  </div>
                </section>

                {/* Theme Section */}
                <section className="hairline-border rounded-2xl p-6 md:p-8 space-y-6" style={{ backgroundColor: 'var(--card-bg)' }}>
                  <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{t('settings', 'interfacePref')}</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <ThemeOption label={t('settings', 'themeDark')}   active={theme === 'dark'}  onClick={() => theme !== 'dark'  && toggleTheme()} />
                    <ThemeOption label={t('settings', 'themeLight')}  active={theme === 'light'} onClick={() => theme !== 'light' && toggleTheme()} />
                    <ThemeOption label={t('settings', 'themeSystem')} disabled />
                  </div>
                </section>
              </motion.div>
            )}

            {activeTab === 'api' && (
              <motion.div key="api" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
                <section className="hairline-border rounded-2xl p-6 md:p-8 space-y-6" style={{ backgroundColor: 'var(--card-bg)' }}>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--fg)' }}>{t('settings', 'apiKeys')}</h3>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t('settings', 'apiDesc')}</p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-xl border" style={{ borderColor: 'var(--hairline)' }}>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[#388bfd]/10 text-[#388bfd]">
                          <Key className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold text-sm">Trading Bot Key</p>
                          <p className="text-xs font-mono mt-1" style={{ color: 'var(--text-muted)' }}>sk_live_...9f2a</p>
                        </div>
                      </div>
                      <button className="p-2 text-bearish hover:bg-bearish/10 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <button className="text-[#388bfd] font-bold text-sm flex items-center gap-2 hover:underline">
                    <Plus className="w-4 h-4" /> {t('settings', 'generateKey')}
                  </button>
                </section>
                <section className="hairline-border rounded-2xl p-6 md:p-8 space-y-6" style={{ backgroundColor: 'var(--card-bg)' }}>
                  <InputField label={t('settings', 'webhook')} value="https://myapp.com/api/webhook" />
                  <button className="bg-[#388bfd] text-white font-bold py-3 px-6 rounded-xl text-sm hover:brightness-110 active:scale-[0.98] transition-all">
                    {t('settings', 'saveChanges')}
                  </button>
                </section>
              </motion.div>
            )}

            {activeTab === 'subscription' && (
              <motion.div key="subscription" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
                {/* Subscription */}
                <section className="rounded-2xl p-6 md:p-8 space-y-6 border" style={{ background: 'linear-gradient(135deg, var(--nav-active-bg), var(--card-bg))', borderColor: 'var(--hairline)' }}>
                  <div className="flex justify-between items-start">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>{t('settings', 'currentPlan')}</span>
                      <h3 className="text-2xl font-bold">{t('settings', 'standardFree')}</h3>
                    </div>
                    <BadgeDollarSign className="w-12 h-12" style={{ color: 'var(--text-muted)' }} />
                  </div>
                  <div className="space-y-4">
                    <ProgressBar label={t('settings', 'watchlistQuota')} current={3}  total={5}  color="bg-[#aac7ff]" />
                    <ProgressBar label={t('settings', 'historyAccess')}  current={30} total={30} color="bg-bearish" error />
                  </div>
                  <button className="w-full bg-[#df7407] text-[#301400] font-bold py-4 rounded-xl hover:brightness-110 transition-all uppercase tracking-widest flex items-center justify-center gap-2 mt-4">
                    {t('settings', 'upgradePro')}
                    <ChevronRight size={18} />
                  </button>
                </section>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function SettingsNavItem({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn('flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left')}
      style={active
        ? { backgroundColor: 'var(--nav-active-fg)', color: 'var(--bg)' }
        : { color: 'var(--text-muted)', backgroundColor: 'transparent' }
      }
    >
      {icon}
      <span>{label}</span>
      {active && <ChevronRight className="ml-auto w-4 h-4" />}
    </button>
  );
}

function InputField({ label, value, prefix, type = 'text' }: { label: string; value: string; prefix?: string; type?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[10px] font-bold uppercase tracking-widest px-2" style={{ color: 'var(--text-muted)' }}>{label}</label>
      <div className="relative group">
        {prefix && <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm" style={{ color: 'var(--text-muted)' }}>{prefix}</span>}
        <input
          type={type}
          className={cn('w-full border rounded-xl px-4 py-3 text-sm outline-none transition-all focus:ring-1 focus:ring-[#aac7ff]', prefix ? 'pl-8' : '')}
          style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--hairline)', color: 'var(--fg)' }}
          defaultValue={value}
        />
      </div>
    </div>
  );
}

function ToggleSwitch({ active, onClick }: { active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn("w-12 h-6 rounded-full transition-colors relative flex items-center px-1")}
      style={{ backgroundColor: active ? 'var(--nav-active-fg)' : 'var(--surface-dim)' }}
    >
      <motion.div
        layout
        className="w-4 h-4 rounded-full bg-white shadow-sm"
        animate={{ x: active ? 24 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </button>
  );
}

function LangOption({ code, label, flag, active, onClick }: { code: string; label: string; flag: string; active?: boolean; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="flex flex-col items-center gap-2 cursor-pointer transition-all hover:scale-[1.02]"
    >
      <div
        className="w-full aspect-video rounded-xl border-2 flex flex-col items-center justify-center gap-1"
        style={{ borderColor: active ? 'var(--nav-active-fg)' : 'var(--hairline)', backgroundColor: active ? 'var(--nav-active-bg)' : 'var(--surface-dim)' }}
      >
        <span className="text-2xl">{flag}</span>
        <span className="text-[10px] font-bold uppercase" style={{ color: active ? 'var(--nav-active-fg)' : 'var(--text-muted)' }}>{code.toUpperCase()}</span>
      </div>
      <span className="text-[10px] font-bold" style={{ color: active ? 'var(--nav-active-fg)' : 'var(--text-muted)' }}>{label}</span>
    </div>
  );
}

function ThemeOption({ label, active, disabled, onClick }: { label: string; active?: boolean; disabled?: boolean; onClick?: () => void }) {
  return (
    <div
      onClick={!disabled ? onClick : undefined}
      className={cn('flex flex-col items-center gap-2 transition-all', disabled ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer hover:scale-[1.02]')}
    >
      <div
        className="w-full aspect-video rounded-xl border-2 flex items-center justify-center"
        style={{ borderColor: active ? 'var(--nav-active-fg)' : 'var(--hairline)', backgroundColor: active ? 'var(--card-bg-alt)' : 'var(--surface-dim)' }}
      >
        <Monitor className="w-6 h-6" style={{ color: active ? 'var(--nav-active-fg)' : 'var(--text-muted)' }} />
      </div>
      <span className="text-[10px] font-bold uppercase" style={{ color: active ? 'var(--nav-active-fg)' : 'var(--text-muted)' }}>{label}</span>
    </div>
  );
}

function ProgressBar({ label, current, total, color, error }: { label: string; current: number; total: number; color: string; error?: boolean }) {
  const percent = (current / total) * 100;
  return (
    <div className="space-y-1.5 text-xs">
      <div className="flex justify-between items-center font-mono uppercase font-bold text-[10px]">
        <span style={{ color: 'var(--text-muted)' }}>{label}</span>
        <span className={error ? 'text-bearish' : ''}>{current} / {total}</span>
      </div>
      <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'var(--surface-dim)' }}>
        <motion.div initial={{ width: 0 }} animate={{ width: `${percent}%` }} className={cn('h-full', color)} />
      </div>
    </div>
  );
}

