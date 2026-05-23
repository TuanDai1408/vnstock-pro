import * as React from 'react';
import { useState } from 'react';

interface AuthLoginProps {
  onLoginSuccess: (email: string, name: string) => void;
  onNavigateToRegister: () => void;
}

export default function AuthLogin({ onLoginSuccess, onNavigateToRegister }: AuthLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [focusedEmail, setFocusedEmail] = useState(false);
  const [focusedPassword, setFocusedPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Vui lòng điền đầy đủ các thông tin đăng nhập.');
      return;
    }
    if (password.length < 6) {
      setError('Mật khẩu giả định phải chứa tối thiểu 6 ký tự.');
      return;
    }
    const namePart = email.split('@')[0];
    const capitalizedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
    onLoginSuccess(email, capitalizedName || 'Nhà đầu tư Pro');
  };

  return (
    <div className="bg-[#10131a] text-[#e0e2ec] font-sans min-h-screen flex items-center justify-center p-4">
      <main className="w-full max-w-[400px] flex flex-col gap-6 animate-in fade-in duration-500 py-10">
        {/* Header */}
        <header className="flex flex-col items-center gap-4 text-center">
          <div className="font-mono text-lg font-bold tracking-tighter text-[#aac7ff]">VNSTOCK PRO</div>
          <div className="flex flex-col gap-1">
            <h1 className="text-xl sm:text-2xl font-bold text-[#e0e2ec]">Đăng nhập</h1>
            <p className="text-sm text-[#c1c6d6]">
              Chưa có tài khoản?{' '}
              <button
                onClick={onNavigateToRegister}
                className="text-[#aac7ff] hover:text-[#d7e3ff] transition-colors bg-transparent border-none p-0 cursor-pointer font-semibold underline"
              >
                Đăng ký ngay
              </button>
            </p>
          </div>
        </header>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {error && (
            <div className="bg-[#93000a]/30 border border-[#93000a] text-[#ffdad6] p-3 rounded text-xs leading-relaxed">
              {error}
            </div>
          )}

          {/* Email */}
          <div
            className={`relative w-full h-12 bg-[#10131a] border rounded transition-all flex items-center px-4 ${
              focusedEmail || email ? 'border-[#aac7ff] shadow-sm shadow-[#aac7ff]/20' : 'border-white/10'
            }`}
          >
            <input
              type="email"
              id="login-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocusedEmail(true)}
              onBlur={() => setFocusedEmail(false)}
              className="w-full bg-transparent border-none p-0 focus:ring-0 text-sm font-mono text-[#e0e2ec] pt-2 outline-none"
              placeholder=""
              required
            />
            <label
              htmlFor="login-email"
              className={`absolute left-4 pointer-events-none transition-all duration-300 origin-left ease-out ${
                focusedEmail || email
                  ? '-translate-y-2.5 scale-75 text-[#aac7ff]'
                  : 'top-1/2 -translate-y-1/2 text-sm text-[#8b919f]'
              }`}
            >
              Email của bạn
            </label>
          </div>

          {/* Password */}
          <div
            className={`relative w-full h-12 bg-[#10131a] border rounded transition-all flex items-center pl-4 pr-2 ${
              focusedPassword || password ? 'border-[#aac7ff] shadow-sm shadow-[#aac7ff]/20' : 'border-white/10'
            }`}
          >
            <input
              type={showPassword ? 'text' : 'password'}
              id="login-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocusedPassword(true)}
              onBlur={() => setFocusedPassword(false)}
              className="w-full bg-transparent border-none p-0 focus:ring-0 text-sm font-mono text-[#e0e2ec] pt-2 tracking-widest outline-none"
              placeholder=""
              required
            />
            <label
              htmlFor="login-password"
              className={`absolute left-4 pointer-events-none transition-all duration-300 origin-left ease-out ${
                focusedPassword || password
                  ? '-translate-y-2.5 scale-75 text-[#aac7ff]'
                  : 'top-1/2 -translate-y-1/2 text-sm text-[#8b919f]'
              }`}
            >
              Mật khẩu
            </label>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
              className="p-2 text-[#8b919f] hover:text-[#e0e2ec] transition-colors focus:outline-none flex-shrink-0"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {showPassword ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                )}
              </svg>
            </button>
          </div>

          {/* Options Row */}
          <div className="flex items-center justify-between mt-1 mb-1 text-xs">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded bg-[#10131a] border-white/10 text-[#aac7ff] focus:ring-[#aac7ff] cursor-pointer"
              />
              <span className="text-[#8b919f] group-hover:text-[#e0e2ec] transition-colors">Ghi nhớ đăng nhập</span>
            </label>
            <button
              type="button"
              className="text-[#aac7ff] hover:text-[#d7e3ff] transition-colors bg-transparent border-none p-0 cursor-pointer font-medium"
              onClick={() => setError('Tính năng khôi phục mật khẩu sẽ được gửi đến email đăng ký hệ thống.')}
            >
              Quên mật khẩu?
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full h-12 bg-[#aac7ff] text-[#002f65] font-semibold rounded flex items-center justify-center hover:bg-[#d7e3ff] active:scale-[0.98] transition-all cursor-pointer text-sm shadow-lg shadow-[#aac7ff]/10"
          >
            Đăng nhập
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 opacity-50">
          <div className="h-px flex-1 bg-[#414753]"></div>
          <span className="text-[10px] text-[#c1c6d6] px-2 uppercase tracking-widest font-mono">hoặc</span>
          <div className="h-px flex-1 bg-[#414753]"></div>
        </div>

        {/* Social Logins */}
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => onLoginSuccess('google.user@gmail.com', 'Google User')}
            className="w-full h-12 bg-transparent border border-white/10 text-[#e0e2ec] text-xs font-semibold rounded flex items-center justify-center gap-2.5 hover:bg-[#1c2027] transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Tiếp tục với Google
          </button>
          <button
            type="button"
            onClick={() => onLoginSuccess('facebook.user@gmail.com', 'Facebook User')}
            className="w-full h-12 bg-transparent border border-white/10 text-[#e0e2ec] text-xs font-semibold rounded flex items-center justify-center gap-2.5 hover:bg-[#1c2027] transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            Tiếp tục với Facebook
          </button>
        </div>
      </main>
    </div>
  );
}
