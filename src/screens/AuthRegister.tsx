import * as React from 'react';
import { useState, useEffect } from 'react';

interface AuthRegisterProps {
  onRegisterSuccess: (email: string, name: string) => void;
  onNavigateToLogin: () => void;
}

type Step = 1 | 2 | 3;

export default function AuthRegister({ onRegisterSuccess, onNavigateToLogin }: AuthRegisterProps) {
  const [step, setStep] = useState<Step>(1);
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [error, setError] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [countdown, setCountdown] = useState(59);
  const [generatedOtp, setGeneratedOtp] = useState('1985');
  const [otpMessage, setOtpMessage] = useState<string | null>(null);

  useEffect(() => {
    if (step === 2) {
      setOtpMessage(`VNStock Pro: Mã OTP xác thực của bạn là ${generatedOtp}. Hết hạn sau 5 phút.`);
      const interval = setInterval(() => {
        setCountdown((c) => (c > 0 ? c - 1 : 0));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [step, generatedOtp]);

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullname || !email || !password || !confirmPassword) {
      setError('Vui lòng điền đầy đủ tất cả thông tin đăng ký.');
      return;
    }
    if (password.length < 8) {
      setError('Mật khẩu của bạn phải có độ dài tối thiểu 8 ký tự.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Xác nhận mật khẩu không trùng khớp với mật khẩu đã nhập.');
      return;
    }
    if (!acceptTerms) {
      setError('Bạn phải đồng ý với Điều khoản và Chính sách bảo mật VNStock Pro.');
      return;
    }
    setStep(2);
  };

  const handleOtpChange = (value: string, idx: number) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[idx] = value.substring(value.length - 1);
    setOtp(newOtp);
    if (value && idx < 3) {
      const nextInput = document.getElementById(`otp-${idx + 1}`);
      nextInput?.focus();
    }
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    const enteredCode = otp.join('');
    if (enteredCode.length < 4) {
      setError('Vui lòng điền đủ 4 con số OTP xác thực.');
      return;
    }
    if (enteredCode !== generatedOtp) {
      setError(`Mã xác thực OTP không chính xác. Thử lại mã: ${generatedOtp}`);
      return;
    }
    setError('');
    setStep(3);
  };

  const resendOtp = () => {
    setCountdown(59);
    const newCode = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(newCode);
    setOtpMessage(`VNStock Pro: Mã OTP mới của bạn là ${newCode}. Hết hạn sau 5 phút.`);
    setOtp(['', '', '', '']);
    document.getElementById('otp-0')?.focus();
  };

  const handleCompleteRegistration = () => {
    onRegisterSuccess(email, fullname || 'Nhà đầu tư Thông thái');
  };

  const getPasswordStrength = () => {
    if (!password) return { label: 'Yếu', color: 'bg-white/10', count: 1 };
    if (password.length < 8) return { label: 'Yếu', color: 'bg-[#f44336]', count: 1 };
    const hasNumbers = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    if (hasNumbers && hasSpecial) return { label: 'Mạnh', color: 'bg-[#4caf50]', count: 4 };
    return { label: 'Trung bình', color: 'bg-[#df7407]', count: 2 };
  };

  const strength = getPasswordStrength();

  // Step indicator component
  const StepIndicator = () => (
    <div className="flex items-center justify-between relative w-full mb-2">
      <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 -z-10 -translate-y-1/2"></div>
      {[
        { num: 1, label: 'Thông tin' },
        { num: 2, label: 'Xác minh Email' },
        { num: 3, label: 'Hoàn tất' },
      ].map(({ num, label }) => (
        <div key={num} className={`flex flex-col items-center gap-1 bg-[#10131a] px-1.5 ${step >= num ? 'opacity-100' : 'opacity-45'}`}>
          <div className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs z-10 font-bold ${
            step >= num ? 'bg-[#418fff] text-white' : 'bg-[#32353c] border border-white/10 text-[#8b919f]'
          }`}>{num}</div>
          <span className={`text-[9px] uppercase tracking-wider font-semibold ${step === num ? 'text-[#418fff]' : 'text-[#8b919f]'}`}>{label}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-[#10131a] text-[#e0e2ec] font-sans min-h-screen flex flex-col items-stretch">
      {/* Header */}
      <header className="w-full flex items-center px-4 h-16 shrink-0 border-b border-white/5">
        <button
          onClick={step === 2 ? () => setStep(1) : onNavigateToLogin}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#1c2027] transition-colors text-[#c1c6d6] cursor-pointer bg-transparent border-none"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <span className="ml-1 text-xs font-semibold text-[#8b919f] uppercase tracking-wider font-mono">QUAY LẠI</span>
      </header>

      <main className="flex-1 px-4 py-6 flex flex-col max-w-md mx-auto w-full gap-6">
        <StepIndicator />

        {/* Step 1: Info */}
        {step === 1 && (
          <div className="flex flex-col gap-5 animate-in fade-in duration-300">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#e0e2ec] mb-1">Tạo tài khoản</h1>
              <p className="text-xs sm:text-sm text-[#8b919f]">Tham gia VNStock Pro để truy cập dữ liệu chuyên sâu.</p>
            </div>
            <form onSubmit={handleStep1Submit} className="flex flex-col gap-4">
              {error && (
                <div className="bg-[#93000a]/30 border border-[#93000a] text-[#ffdad6] p-3 rounded text-xs">{error}</div>
              )}
              {/* Fullname */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-[#8b919f] uppercase tracking-wider">Họ tên</label>
                <div className="bg-[#10131a] border border-white/10 rounded focus-within:border-[#418fff] transition-all flex items-center px-4 h-11">
                  <input type="text" value={fullname} onChange={(e) => setFullname(e.target.value)}
                    placeholder="Nhập họ và tên" className="bg-transparent border-none p-0 text-xs w-full focus:ring-0 text-[#e0e2ec] placeholder-[#8b919f]/50 outline-none" required />
                </div>
              </div>
              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-[#8b919f] uppercase tracking-wider">Email</label>
                <div className="bg-[#10131a] border border-white/10 rounded focus-within:border-[#418fff] transition-all flex items-center px-4 h-11 font-mono">
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com" className="bg-transparent border-none p-0 text-xs w-full focus:ring-0 text-[#e0e2ec] placeholder-[#8b919f]/50 outline-none" required />
                </div>
              </div>
              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-[#8b919f] uppercase tracking-wider">Mật khẩu</label>
                <div className="bg-[#10131a] border border-white/10 rounded focus-within:border-[#418fff] transition-all flex items-center px-4 h-11 font-mono">
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                    placeholder="Tối thiểu 8 ký tự" className="bg-transparent border-none p-0 text-xs w-full focus:ring-0 text-[#e0e2ec] placeholder-[#8b919f]/50 tracking-widest outline-none" required />
                </div>
                {password && (
                  <div className="flex flex-col gap-1 mt-1">
                    <div className="flex gap-1 w-full">
                      {[1, 2, 3, 4].map((box) => (
                        <div key={box} className={`h-1 flex-1 rounded-full transition-all ${box <= strength.count ? strength.color : 'bg-[#32353c]'}`} />
                      ))}
                    </div>
                    <span className="text-[9px] text-[#ffb4ab] text-right font-semibold">Độ mạnh: {strength.label}</span>
                  </div>
                )}
              </div>
              {/* Confirm Password */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold text-[#8b919f] uppercase tracking-wider">Xác nhận mật khẩu</label>
                <div className="bg-[#10131a] border border-white/10 rounded focus-within:border-[#418fff] transition-all flex items-center px-4 h-11 font-mono">
                  <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Nhập lại mật khẩu" className="bg-transparent border-none p-0 text-xs w-full focus:ring-0 text-[#e0e2ec] placeholder-[#8b919f]/50 tracking-widest outline-none" required />
                </div>
              </div>
              {/* Terms */}
              <div className="flex items-start gap-3 mt-1.5">
                <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="w-4 h-4 mt-0.5 bg-transparent border-white/10 rounded text-[#418fff] focus:ring-[#418fff] cursor-pointer" />
                <label className="text-[12px] leading-tight text-[#c1c6d6] cursor-pointer">
                  Tôi đồng ý với <span className="text-[#aac7ff]">Điều khoản sử dụng</span> và <span className="text-[#aac7ff]">Chính sách bảo mật</span> của VNStock Pro.
                </label>
              </div>
              <button type="submit" className="w-full h-11 bg-[#418fff] text-white font-semibold rounded flex items-center justify-center hover:brightness-110 active:scale-[0.98] transition-all text-sm mt-3 shadow-lg shadow-[#418fff]/10 cursor-pointer">
                Tiếp theo
              </button>
            </form>
            <div className="text-center mt-4 text-xs">
              <span className="text-[#8b919f]">Đã có tài khoản?</span>
              <button onClick={onNavigateToLogin} className="text-[#418fff] font-semibold hover:underline bg-transparent border-none p-0 cursor-pointer ml-1.5">Đăng nhập</button>
            </div>
          </div>
        )}

        {/* Step 2: OTP */}
        {step === 2 && (
          <div className="flex flex-col gap-5 animate-in fade-in duration-300">
            {otpMessage && (
              <div className="bg-[#1c2027] border border-[#ffb784]/20 p-3 rounded-lg flex items-start gap-2 text-xs text-[#ffb784] shadow-md">
                <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                <div>
                  <span className="font-bold">Mã xác thực gửi tới: </span><span>{email}</span>
                  <div className="mt-1 font-mono bg-[#10131a] p-1.5 rounded text-white text-[11px]">{otpMessage}</div>
                </div>
              </div>
            )}
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#e0e2ec] mb-1">Xác minh hòm thư</h1>
              <p className="text-xs sm:text-sm text-[#8b919f]">Chúng tôi vừa gửi mã xác minh 4 số đến {email}.</p>
            </div>
            <form onSubmit={handleStep2Submit} className="flex flex-col gap-6 mt-2">
              {error && (
                <div className="bg-[#93000a]/35 border border-[#93000a] text-[#ffdad6] p-3 rounded text-xs">{error}</div>
              )}
              <div className="flex justify-center gap-4">
                {otp.map((val, idx) => (
                  <input key={idx} type="text" id={`otp-${idx}`} value={val}
                    onChange={(e) => handleOtpChange(e.target.value, idx)}
                    className="w-12 h-14 bg-[#10131a] border border-white/15 focus:border-[#418fff] focus:ring-1 focus:ring-[#418fff] rounded-lg text-center text-xl font-bold text-[#e0e2ec] font-mono transition-all outline-none"
                    maxLength={1} required />
                ))}
              </div>
              <div className="text-center text-xs text-[#8b919f]">
                {countdown > 0 ? (
                  <span>Gửi lại mã sau <strong className="text-[#aac7ff] font-mono">{countdown}</strong> giây</span>
                ) : (
                  <button type="button" onClick={resendOtp} className="text-[#418fff] hover:underline cursor-pointer bg-transparent border-none p-0">Gửi lại mã OTP</button>
                )}
              </div>
              <button type="submit" className="w-full h-11 bg-[#418fff] text-white font-semibold rounded flex items-center justify-center hover:brightness-110 active:scale-[0.98] transition-all text-sm shadow-lg shadow-[#418fff]/10 cursor-pointer">
                Xác minh thông tin
              </button>
            </form>
          </div>
        )}

        {/* Step 3: Complete */}
        {step === 3 && (
          <div className="flex flex-col items-center justify-center py-8 text-center gap-6 animate-in fade-in duration-300">
            <div className="w-16 h-16 bg-[#4caf50]/10 border border-[#4caf50]/20 rounded-full flex items-center justify-center text-[#4caf50] shadow-lg shadow-[#4caf50]/5">
              <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl font-bold text-[#e0e2ec]">Tạo thành công!</h1>
              <p className="text-sm text-[#8b919f] leading-relaxed px-4">
                Chào mừng <strong className="text-[#e0e2ec] font-semibold">{fullname}</strong> đã gia nhập VNStock Pro!
              </p>
            </div>
            <div className="bg-[#1c2027] border border-white/10 rounded-xl p-4 w-full flex flex-col gap-3 shadow-md border-t-2 border-t-[#4caf50]">
              <span className="text-[10px] text-[#ffb784] uppercase tracking-widest font-bold font-mono">QUÀ TẶNG THÀNH VIÊN MỚI</span>
              <div className="font-mono text-xl font-bold text-white">+100,000,000 <span className="text-xs text-[#808694]">VND</span></div>
              <p className="text-[11px] text-[#8b919f] leading-tight">Tài khoản đầu tư ảo đã được cộng 100 triệu VND thực hành giao dịch miễn phí.</p>
            </div>
            <button onClick={handleCompleteRegistration}
              className="w-full h-12 bg-[#418fff] text-white font-bold rounded flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all text-sm mt-3 shadow-lg shadow-[#418fff]/15 cursor-pointer">
              VÀO HỆ THỐNG WATCHLIST →
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
