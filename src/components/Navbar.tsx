import React, { useState, useEffect } from 'react';
import { Building2, ShoppingBag, Crown, User, LogIn, Search, Menu, X, Shield, Phone, Sparkles } from 'lucide-react';
import { auth } from './lib/db-local';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  onOpenAuth: () => void;
  onOpenPricing: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export function Navbar({ currentView, setCurrentView, onOpenAuth, onOpenPricing, searchQuery, setSearchQuery }: NavbarProps) {
  const [user, setUser] = useState<any>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await auth.me();
        setUser(res.user);
      } catch (e) {
        console.error(e);
      }
    }
    checkAuth();
    // Poll auth
    const interval = setInterval(checkAuth, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = async () => {
    try {
      await auth.logout();
      setUser(null);
      setProfileOpen(false);
      setCurrentView?.('market');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <header className="sticky top-0 z-45 bg-[#2B3A42] text-white shadow-md border-b border-[#E06D2D]/20" dir="rtl">
      {/* Top bar for contact & announcements */}
      <div className="bg-[#1f2a30] text-xs py-1.5 px-4 flex justify-between items-center text-[#F4F5F6]/85 border-b border-white/5">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 font-medium text-[#E06D2D]">
            <Sparkles className="w-3.5 h-3.5" /> بورس آنلاین آهن‌آلات و استعلام لحظه‌ای حجره‌ها
          </span>
          <span className="hidden sm:inline text-white/70">| بنگاه شادآباد و آهن‌مکانی تهران</span>
        </div>
        <div className="flex items-center gap-3">
          <a href="tel:02155511234" className="flex items-center gap-1 hover:text-[#E06D2D] transition-colors">
            <Phone className="w-3.5 h-3.5 text-[#E06D2D]" />
            <span dir="ltr">۰۲۱-۵۵۵۱۱۲۳۴</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentView?.('market')}>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#E06D2D] to-[#b3521e] flex items-center justify-center shadow-lg shadow-[#E06D2D]/30 border border-white/10">
              <Building2 className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">تیمچه آهن</h1>
                <span className="text-[10px] bg-[#E06D2D] text-white px-2 py-0.5 rounded-full font-semibold">بازار B2B</span>
              </div>
              <p className="text-xs text-[#F4F5F6]/70 hidden sm:block">استعلام قیمت و موجودی حجره‌های سنتی بازار آهن</p>
            </div>
          </div>

          {/* Search Box in Navbar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="جستجوی میلگرد ذوب‌آهن، ورق مبارکه، لوله مانیسمان..."
                value={searchQuery}
                onChange={(e) => setSearchQuery?.(e.target.value)}
                className="w-full bg-[#1f2a30] text-white placeholder-white/40 text-sm rounded-xl py-2.5 pr-10 pl-4 border border-white/10 focus:outline-none focus:border-[#E06D2D] focus:ring-1 focus:ring-[#E06D2D] transition-all"
              />
              <Search className="absolute right-3 top-3 w-4 h-4 text-white/40" />
            </div>
          </div>

          {/* Navigation Links & Auth */}
          <div className="hidden lg:flex items-center gap-5">
            <button
              onClick={() => setCurrentView?.('market')}
              className={`text-sm font-medium transition-colors py-2 px-3 rounded-lg ${currentView === 'market' ? 'bg-[#E06D2D] text-white' : 'text-[#F4F5F6] hover:bg-white/5'}`}
            >
              نقشه تیمچه و حجره‌ها
            </button>
            <button
              onClick={() => setCurrentView?.('catalog')}
              className={`text-sm font-medium transition-colors py-2 px-3 rounded-lg ${currentView === 'catalog' ? 'bg-[#E06D2D] text-white' : 'text-[#F4F5F6] hover:bg-white/5'}`}
            >
              فهرست و قیمت اقلام
            </button>
            <button
              onClick={onOpenPricing}
              className={`text-sm font-medium transition-colors py-2 px-3 rounded-lg flex items-center gap-1.5 ${currentView === 'pricing' ? 'bg-[#E06D2D] text-white' : 'text-[#F4F5F6] hover:bg-white/5'}`}
            >
              <Crown className="w-4 h-4 text-[#E06D2D]" />
              پلن‌های تجاری
            </button>

            {/* Owner Admin link if owner */}
            {user && user.role === 'owner' && (
              <button
                onClick={() => setCurrentView?.('admin')}
                className="text-xs bg-amber-600/90 hover:bg-amber-600 text-white font-bold py-2 px-3 rounded-lg shadow-sm border border-amber-500/30 flex items-center gap-1.5 transition-all animate-pulse"
              >
                <Shield className="w-4 h-4" />
                پنل مدیریت (Sorkh)
              </button>
            )}
          </div>

          {/* User Auth Action (Login / Profile) */}
          <div className="flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2.5 bg-[#1f2a30] hover:bg-white/10 text-white px-3.5 py-2 rounded-xl border border-white/10 transition-all"
                >
                  <div className="w-8 h-8 rounded-full bg-[#E06D2D]/20 border border-[#E06D2D] flex items-center justify-center text-[#E06D2D] font-bold text-sm">
                    {user.name ? user.name[0] : 'ک'}
                  </div>
                  <div className="text-start hidden sm:block">
                    <div className="text-xs font-bold text-white">{user.name}</div>
                    <div className="text-[10px] text-white/60">{user.role === 'owner' ? 'مدیر ارشد تیمچه' : 'خریدار پروژه‌ای'}</div>
                  </div>
                </button>

                {/* Profile Dropdown */}
                {profileOpen && (
                  <div className="absolute left-0 mt-2 w-72 bg-[#2B3A42] border border-white/15 rounded-2xl shadow-2xl py-3 px-4 z-50 text-white">
                    <div className="border-b border-white/10 pb-3 mb-3">
                      <div className="font-bold text-sm">{user.name}</div>
                      <div className="text-xs text-white/60">{user.email}</div>
                      <div className="mt-2 text-xs bg-white/5 p-2 rounded-lg flex justify-between items-center">
                        <span className="text-white/70">وضعیت حساب:</span>
                        <span className="text-[#E06D2D] font-bold">{user.status === 'active' ? 'تایید شده' : 'معلق'}</span>
                      </div>
                      {user.plan && (
                        <div className="mt-1.5 text-xs bg-[#E06D2D]/10 text-[#E06D2D] p-2 rounded-lg flex justify-between items-center font-medium">
                          <span>پلن اشتراک:</span>
                          <span>{user.plan.name} ({user.plan.status === 'approved' ? 'فعال' : 'در انتظار'})</span>
                        </div>
                      )}
                    </div>
                    {user.role === 'owner' && (
                      <button
                        onClick={() => { setCurrentView?.('admin'); setProfileOpen(false); }}
                        className="w-full text-right text-xs bg-[#E06D2D] hover:bg-[#b3521e] text-white font-bold py-2 px-3 rounded-xl mb-2 flex items-center gap-2 transition-colors"
                      >
                        <Shield className="w-4 h-4" /> ورود به پنل مدیریت کل
                      </button>
                    )}
                    <button
                      onClick={handleLogout}
                      className="w-full text-right text-xs bg-red-500/20 hover:bg-red-500/30 text-red-300 font-medium py-2 px-3 rounded-xl transition-colors"
                    >
                      خروج از حساب کاربری
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="bg-[#E06D2D] hover:bg-[#b3521e] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-[#E06D2D]/30 transition-all flex items-center gap-2 border border-white/10"
              >
                <LogIn className="w-4 h-4" />
                ورود / ثبت‌نام خریداران
              </button>
            )}

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-[#1f2a30] text-white hover:bg-white/10"
              aria-label="منو"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-white/10 space-y-2">
            <div className="px-3 pb-2">
              <input
                type="text"
                placeholder="جستجوی اقلام آهن‌آلات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery?.(e.target.value)}
                className="w-full bg-[#1f2a30] text-white placeholder-white/40 text-sm rounded-xl py-2 px-3 border border-white/10"
              />
            </div>
            <button
              onClick={() => { setCurrentView?.('market'); setMobileMenuOpen(false); }}
              className={`w-full text-right py-2.5 px-3 rounded-xl font-medium text-sm ${currentView === 'market' ? 'bg-[#E06D2D] text-white' : 'text-white/80 hover:bg-white/5'}`}
            >
              نقشه تیمچه و حجره‌ها
            </button>
            <button
              onClick={() => { setCurrentView?.('catalog'); setMobileMenuOpen(false); }}
              className={`w-full text-right py-2.5 px-3 rounded-xl font-medium text-sm ${currentView === 'catalog' ? 'bg-[#E06D2D] text-white' : 'text-white/80 hover:bg-white/5'}`}
            >
              فهرست و قیمت اقلام
            </button>
            <button
              onClick={() => { onOpenPricing?.(); setMobileMenuOpen(false); }}
              className={`w-full text-right py-2.5 px-3 rounded-xl font-medium text-sm flex items-center gap-2 ${currentView === 'pricing' ? 'bg-[#E06D2D] text-white' : 'text-white/80 hover:bg-white/5'}`}
            >
              <Crown className="w-4 h-4 text-[#E06D2D]" /> پلن‌های تجاری
            </button>
            {user && user.role === 'owner' && (
              <button
                onClick={() => { setCurrentView?.('admin'); setMobileMenuOpen(false); }}
                className="w-full text-right py-2.5 px-3 rounded-xl font-bold text-sm bg-amber-600 text-white flex items-center gap-2"
              >
                <Shield className="w-4 h-4" /> پنل مدیریت (Sorkh)
              </button>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
