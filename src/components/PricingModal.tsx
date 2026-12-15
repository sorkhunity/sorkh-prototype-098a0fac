import React, { useState } from 'react';
import { X, Check, ShieldCheck, Sparkles, Building2, Crown, Zap } from 'lucide-react';
import { auth } from '../lib/db-local';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: any;
  onSuccess: () => void;
}

export function PricingModal({ isOpen, onClose, currentUser, onSuccess }: PricingModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<string>('plan_std');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const plans = [
    {
      id: 'plan_base',
      name: 'پلن پایه استعلامی',
      price: '۴۹۰,۰۰۰',
      rawAmount: 490000,
      currency: 'تومان / ماهانه',
      desc: 'مناسب خریداران خرد و استعلام روزانه قیمت بازار آهن',
      features: ['استعلام لحظه‌ای قیمت آهن‌آلات', 'دسترسی به شماره تماس حجره‌داران', 'گزارش نوسانات هفتگی بازار', 'پشتیبانی تلفنی در ساعات اداری']
    },
    {
      id: 'plan_std',
      name: 'پلن استاندارد حجره',
      price: '۱,۴۹۰,۰۰۰',
      rawAmount: 1490000,
      currency: 'تومان / ماهانه',
      desc: 'مناسب حجره‌داران سنتی جهت معرفی کالا و جذب مشتری جدید',
      features: ['ثبت نامحدود اقلام و موجودی انبار', 'نمایش در نقشه راهروهای تیمچه', 'دریافت مستقیم سفارشات خرید', 'نشان ویژه تایید صلاحیت حجره']
    },
    {
      id: 'plan_vip',
      name: 'پلن پروژه‌ای ویژه',
      price: '۳,۸۹۰,۰۰۰',
      rawAmount: 3890000,
      currency: 'تومان / ماهانه',
      desc: 'مخصوص شرکت‌های پیمانکاری بزرگ و سازندگان کلان',
      features: ['مدیر اختصاصی استعلام و تامین بار', 'تضمین بهترین قیمت بازار شادآباد', 'ثبت سفارش نامحدود و اولویت‌دار', 'ارسال فوری بارنامه و فاکتور رسمی']
    }
  ];

  const handlePurchase = async () => {
    if (!currentUser) {
      setError('لطفاً ابتدا وارد حساب کاربری خود شوید.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccessMsg('');

    try {
      const plan = plans.find(p => p.id === selectedPlan);
      if (!plan) return;

      await auth.purchasePlan({
        planId: plan.id,
        planName: plan.name,
        amount: plan.rawAmount,
        currency: 'IRT'
      });

      setSuccessMsg('درخواست خرید پلن با موفقیت ثبت شد و در انتظار تایید مدیریت است.');
      setTimeout(() => {
        onSuccess?.();
        onClose?.();
      }, 2000);
    } catch (err: any) {
      setError(err?.message || 'خطا در ثبت سفارش پلن');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" dir="rtl">
      <div 
        role="dialog" 
        aria-modal="true" 
        aria-label="خرید پلن‌های اشتراکی" 
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#2B3A42] p-6 text-white shadow-2xl border border-white/10"
      >
        <button 
          onClick={onClose}
          aria-label="بستن"
          className="absolute top-4 left-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#E06D2D]/20 text-[#E06D2D] mb-3">
            <Sparkles className="w-3.5 h-3.5" /> تعرفه‌های تیمچه آهن
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">انتخاب پلن تجاری مناسب کسب‌وکار شما</h2>
          <p className="text-sm text-neutral-300 mt-2 max-w-xl mx-auto">
            با ارتقای حساب کاربری خود به پلن‌های حرفه‌ای، به پایین‌ترین قیمت‌های بازار و ابزارهای پیشرفته تامین بار دسترسی پیدا کنید.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/20 border border-red-500 text-red-200 text-sm">
            {error}
          </div>
        )}

        {successMsg && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-500/20 border border-emerald-500 text-emerald-200 text-sm">
            {successMsg}
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-3 mb-8">
          {plans.map((p) => {
            const isSelected = selectedPlan === p.id;
            return (
              <div 
                key={p.id}
                onClick={() => setSelectedPlan(p.id)}
                className={`relative cursor-pointer rounded-2xl p-6 transition-all border ${
                  isSelected 
                    ? 'bg-[#1e272c] border-[#E06D2D] ring-2 ring-[#E06D2D]/50 shadow-lg scale-105' 
                    : 'bg-[#222d34] border-white/10 hover:border-white/30'
                }`}
              >
                {isSelected && (
                  <div className="absolute -top-3 right-6 bg-[#E06D2D] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    انتخاب شده
                  </div>
                )}
                <div className="flex items-center gap-2 mb-2 text-[#E06D2D]">
                  {p.id === 'plan_base' && <Zap className="w-5 h-5" />}
                  {p.id === 'plan_std' && <Building2 className="w-5 h-5" />}
                  {p.id === 'plan_vip' && <Crown className="w-5 h-5" />}
                  <h3 className="font-bold text-lg text-white">{p.name}</h3>
                </div>
                <p className="text-xs text-neutral-300 min-h-[32px] mb-4">{p.desc}</p>
                
                <div className="mb-6 pb-4 border-b border-white/10">
                  <div className="text-2xl font-black text-[#E06D2D]">{p.price}</div>
                  <div className="text-xs text-neutral-400 mt-1">{p.currency}</div>
                </div>

                <ul className="space-y-2.5 text-xs text-neutral-200 mb-6">
                  {p.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#E06D2D] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
          <div className="text-xs text-neutral-300 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#E06D2D]" />
            پس از تایید درخواست، پلن شما در پنل کاربری فعال خواهد شد.
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white/10 text-white font-medium hover:bg-white/20 transition-colors"
            >
              انصراف
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={handlePurchase}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#E06D2D] text-white font-bold hover:bg-[#c95d22] transition-colors shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? 'در حال ثبت...' : 'ثبت درخواست خرید پلن'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
