import React, { useState } from 'react';
import { Building2, User, LogOut, ShieldAlert, X, Lock, Mail, Phone, Building, CheckCircle } from 'lucide-react';
import { auth } from '../lib/db-local';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (tab === 'login') {
        const res = await auth.login({ email, password });
        if (!res || !res.user) {
          throw new Error('ایمیل یا رمز عبور اشتباه است یا حساب معتبر نیست.');
        }
      } else {
        if (!name || !email || !password || !phone) {
          throw new Error('لطفاً تمامی فیلدهای ستاره‌دار را تکمیل کنید.');
        }
        await auth.register({
          name,
          email,
          password,
          phone,
          company_name: company || 'پروژه شخصی',
          profile: { phone, company }
        });
      }
      onSuccess?.();
      onClose?.();
    } catch (err: any) {
      setError(err.message || 'خطا در عملیات ورود/ثبت‌نام');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" dir="rtl">
      <div className="bg-[#2B3A42] text-white w-full max-w-md rounded-2xl shadow-2xl border border-[#E06D2D]/30 overflow-hidden relative">
        
        {/* Top Header */}
        <div className="bg-[#1f2a30] px-6 py-4 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#E06D2D] flex items-center justify-center text-white font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base">ورود به تیمچه آهن</h2>
              <p className="text-xs text-[#F4F5F6]/70">استعلام لحظه‌ای قیمت و ثبت سفارش</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-white"
            aria-label="بستن"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/10 bg-[#253239]">
          <button
            type="button"
            onClick={() => { setTab('login'); setError(''); }}
            className={`flex-1 py-3 text-sm font-bold transition-colors ${
              tab === 'login' 
                ? 'bg-[#2B3A42] text-[#E06D2D] border-b-2 border-[#E06D2D]' 
                : 'text-[#F4F5F6]/70 hover:text-white'
            }`}
          >
            ورود اعضا / ادمین
          </button>
          <button
            type="button"
            onClick={() => { setTab('register'); setError(''); }}
            className={`flex-1 py-3 text-sm font-bold transition-colors ${
              tab === 'register' 
                ? 'bg-[#2B3A42] text-[#E06D2D] border-b-2 border-[#E06D2D]' 
                : 'text-[#F4F5F6]/70 hover:text-white'
            }`}
          >
            عضویت خریدار جدید
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0 text-red-400" />
              <span>{error}</span>
            </div>
          )}

          {tab === 'register' && (
            <>
              <div>
                <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">نام و نام خانوادگی *</label>
                <div className="relative">
                  <User className="absolute right-3 top-3 w-4 h-4 text-[#F4F5F6]/40" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثال: مهندس رامین خسروی"
                    className="w-full bg-[#1f2a30] border border-white/10 rounded-xl pr-10 pl-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E06D2D]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">شماره تماس همراه *</label>
                <div className="relative">
                  <Phone className="absolute right-3 top-3 w-4 h-4 text-[#F4F5F6]/40" />
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09123456789"
                    className="w-full bg-[#1f2a30] border border-white/10 rounded-xl pr-10 pl-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E06D2D] text-right"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">نام شرکت یا پروژه ساختمانی</label>
                <div className="relative">
                  <Building className="absolute right-3 top-3 w-4 h-4 text-[#F4F5F6]/40" />
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="مثال: پروژه برج‌های آریان"
                    className="w-full bg-[#1f2a30] border border-white/10 rounded-xl pr-10 pl-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E06D2D]"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">ایمیل یا نام کاربری *</label>
            <div className="relative">
              <Mail className="absolute right-3 top-3 w-4 h-4 text-[#F4F5F6]/40" />
              <input
                type="email"
                required
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-[#1f2a30] border border-white/10 rounded-xl pr-10 pl-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E06D2D] text-right"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">رمز عبور *</label>
            <div className="relative">
              <Lock className="absolute right-3 top-3 w-4 h-4 text-[#F4F5F6]/40" />
              <input
                type="password"
                required
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#1f2a30] border border-white/10 rounded-xl pr-10 pl-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E06D2D] text-right"
              />
            </div>
            {tab === 'login' && (
              <p className="text-[11px] text-[#F4F5F6]/60 mt-1.5">
                💡 نکته مدیر: برای ورود به پنل مدیریت سارخ، ایمیل و رمز حساب Sorkh خود را وارد کنید.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-[#E06D2D] hover:bg-[#c95a20] active:scale-[0.99] transition-all text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-[#E06D2D]/30 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <CheckCircle className="w-5 h-5" />
                <span>{tab === 'login' ? 'ورود به حساب کاربری' : 'تکمیل ثبت‌نام و ورود'}</span>
              </>
            )}
          </button>
        </form>

        {/* Footer info */}
        <div className="bg-[#1f2a30] px-6 py-3 border-t border-white/10 text-center text-xs text-[#F4F5F6]/60">
          با ورود به تیمچه آهن، قوانین استعلام قیمت و محرمانگی بازار را می‌پذیرید.
        </div>
      </div>
    </div>
  );
}
