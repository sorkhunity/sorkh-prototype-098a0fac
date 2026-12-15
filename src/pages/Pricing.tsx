import React, { useState } from 'react';
import { Tag, Shield, Zap, Sparkles, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { PlanRequest } from '../lib/types';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { SectionHeader } from '../components/ui/SectionHeader';

interface PricingProps {
  user: any;
  purchases: PlanRequest[];
  onPurchase: (planId: string, planName: string, amount: number) => Promise<void>;
  onOpenAuth: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ user, purchases = [], onPurchase, onOpenAuth }) => {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const plans = [
    {
      id: 'starter',
      name: 'ط طرح استاندارد کارگاهی',
      price: 1850000,
      period: 'ماهانه',
      desc: 'مناسب کارگاه‌های کوچک و تأمین‌کنندگان مستقل فولاد',
      features: [
        'ثبت تا ۵۰ قلم کالا در بازارگاه',
        'دریافت استعلام قیمت آنلاین',
        'دسترسی به فهرست کارگاه‌های همکار',
        'پشتیبانی ایمیلی'
      ]
    },
    {
      id: 'professional',
      name: 'پلن حرفه‌ای آهن‌بازار',
      price: 4900000,
      period: 'ماهانه',
      popular: true,
      desc: 'ویژه انبارداران بزرگ، بنکداران و تولیدکنندگان فعال',
      features: [
        'ثبت نامحدود کالا و به‌روزرسانی لحظه‌ای',
        'نمایش ویژه در نتایج جستجوی بازارگاه',
        'گزارش‌های پیشرفته نوسانات قیمت میلگرد و ورق',
        'مدیریت سفارشات پیشرفته و ثبت فاکتور',
        'پشتیبانی تلفنی اختصاصی'
      ]
    },
    {
      id: 'enterprise',
      name: 'اشتراک سازمانی ویژه',
      price: 12500000,
      period: 'سالانه',
      desc: 'راهکار جامع برای مجتمع‌های فولادی و هلدینگ‌های صنعتی',
      features: [
        'تمام امکانات پلن حرفه‌ای',
        'API اختصاصی اتصال به انبارداری',
        'مدیر حساب اختصاصی ۲۴/۷',
        'تحلیل هوشمند بازار با هوش مصنوعی',
        'امکان درج بنر معرفی کارگاه'
      ]
    }
  ];

  const handleBuy = async (planId: string, planName: string, amount: number) => {
    if (!user) {
      onOpenAuth?.();
      return;
    }
    try {
      setLoadingPlan(planId);
      setError(null);
      await onPurchase?.(planId, planName, amount);
      setSuccessMsg(`درخواست خرید ${planName} با موفقیت ثبت شد و در انتظار تأیید مدیریت است.`);
      setTimeout(() => setSuccessMsg(null), 5000);
    } catch (err: any) {
      setError(err?.message || 'خطا در ثبت درخواست خرید اشتراک.');
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="space-y-12 animate-fadeIn py-6">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="bg-[#E06D2D]/20 text-[#E06D2D] text-xs font-bold px-3 py-1 rounded-full inline-block">
          تعرفه‌ها و اشتراک‌ها
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white">
          بهترین پلن را برای کسب‌وکار فولادی خود انتخاب کنید
        </h2>
        <p className="text-white/70 text-sm md:text-base">
          با ارتقای حساب کاربری خود به امکانات پیشرفته بازارگاه، استعلام قیمت سریع‌تر و فروش بیشتری دست یابید.
        </p>
      </div>

      {error && (
        <div className="max-w-xl mx-auto p-4 rounded-xl bg-red-500/20 border border-red-500/30 text-red-200 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {successMsg && (
        <div className="max-w-xl mx-auto p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-200 text-sm flex items-center gap-3 animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
        {plans.map((plan) => {
          const isCurrent = user?.plan?.id === plan.id;
          const isPending = user?.plan?.status === 'pending' && user?.plan?.id === plan.id;

          return (
            <Card 
              key={plan.id}
              className={`relative bg-[#2B3A42] border ${plan.popular ? 'border-[#E06D2D] shadow-2xl shadow-[#E06D2D]/10 scale-105 md:-translate-y-2' : 'border-white/10'} p-8 flex flex-col justify-between transition-all rounded-2xl`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 right-1/2 translate-x-1/2 bg-[#E06D2D] text-white text-xs font-bold px-4 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  پیشنهاد ویژه بازار
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-xs text-white/70 min-h-[36px]">{plan.desc}</p>
                </div>

                <div className="flex items-baseline gap-1 py-4 border-y border-white/10">
                  <span className="text-3xl md:text-4xl font-extrabold text-white font-mono">
                    {(plan.price ?? 0).toLocaleString('fa-IR')}
                  </span>
                  <span className="text-xs text-white/60">تومان / {plan.period}</span>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-white/80">
                      <CheckCircle2 className="w-4 h-4 text-[#E06D2D] flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 mt-8 border-t border-white/10">
                {isCurrent && user?.plan?.status === 'approved' ? (
                  <div className="w-full py-3 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-semibold text-center rounded-xl text-sm flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    پلن فعال شما
                  </div>
                ) : isPending ? (
                  <div className="w-full py-3 bg-amber-500/20 border border-amber-500/30 text-amber-300 font-semibold text-center rounded-xl text-sm flex items-center justify-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    در انتظار تأیید مدیریت
                  </div>
                ) : (
                  <Button
                    variant={plan.popular ? 'primary' : 'outline'}
                    fullWidth
                    onClick={() => handleBuy(plan.id, plan.name, plan.price)}
                    disabled={loadingPlan === plan.id}
                    className={plan.popular ? 'bg-[#E06D2D] hover:bg-[#c95e22] text-white py-3' : 'border-white/20 text-white hover:bg-white/10 py-3'}
                  >
                    {loadingPlan === plan.id ? (
                      <span className="flex items-center gap-2">
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        در حال ثبت درخواست...
                      </span>
                    ) : user ? (
                      'خرید و ثبت سفارش پلن'
                    ) : (
                      'ورود برای خرید اشتراک'
                    )}
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {purchases.length > 0 && user && (
        <div className="max-w-4xl mx-auto bg-[#2B3A42]/80 border border-white/10 rounded-2xl p-6 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Tag className="w-5 h-5 text-[#E06D2D]" />
            تاریخچه درخواست‌های خرید اشتراک شما
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm">
              <thead>
                <tr className="border-b border-white/10 text-white/60">
                  <th className="pb-3 font-semibold">نام پلن</th>
                  <th className="pb-3 font-semibold">مبلغ (تومان)</th>
                  <th className="pb-3 font-semibold">وضعیت</th>
                  <th className="pb-3 font-semibold">تاریخ ثبت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/90">
                {purchases.map(p => (
                  <tr key={p.id}>
                    <td className="py-3 font-medium">{p.plan_name}</td>
                    <td className="py-3 font-mono">{(p.amount ?? 0).toLocaleString('fa-IR')}</td>
                    <td className="py-3">
                      {p.status === 'approved' ? (
                        <span className="inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full text-xs font-semibold">
                          تأییدشده
                        </span>
                      ) : p.status === 'rejected' ? (
                        <span className="inline-flex items-center gap-1 bg-red-500/20 text-red-300 px-2.5 py-1 rounded-full text-xs font-semibold">
                          رد شده {p.note ? `(${p.note})` : ''}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-full text-xs font-semibold">
                          در انتظار بررسی
                        </span>
                      )}
                    </td>
                    <td className="py-3 text-white/60 text-xs font-mono">
                      {p.created_at ? new Date(p.created_at).toLocaleDateString('fa-IR') : 'اخیر'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
