import React, { useEffect, useState } from 'react';
import { db } from '../lib/db-local';
import { SteelProduct, Workshop } from '../lib/types';
import { Search, Filter, ShieldCheck, MapPin, Phone, ArrowUpRight, ShoppingCart, Info, Star } from 'lucide-react';

interface WorkshopMapProps {
  onSelectWorkshop?: (workshopName: string) => void;
}

export function WorkshopMap({ onSelectWorkshop }: WorkshopMapProps) {
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await db.query('workshops', { limit: 10 });
        setWorkshops(res.rows || []);
      } catch (err) {
        console.error('Error loading workshops:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <section className="space-y-6" dir="rtl">
      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-[#2B3A42] border border-[#E06D2D]/30 p-8 md:p-12 shadow-xl">
        <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-cover bg-center" style={{ backgroundImage: `url('/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg')` }} />
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E06D2D]/20 text-[#E06D2D] border border-[#E06D2D]/40 text-xs font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>بورس رسمی آهن‌آلات و پروفیل شادآباد و آهن‌مکانی</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            تیمچه آهن؛ بازار آنلاین حجره‌های سنتی فولاد
          </h1>
          <p className="text-[#F4F5F6]/80 text-sm md:text-base leading-relaxed">
            استعلام لحظه‌ای قیمت میلگرد، ورق، لوله و نبشی مستقیماً از حجره‌داران معتبر بازار بدون واسطه. مقایسه موجودی انبار و ثبت سفارش پروژه‌ای با بالاترین سرعت.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#catalog"
              className="bg-[#E06D2D] hover:bg-[#c95a20] text-white font-bold px-6 py-3 rounded-2xl shadow-lg shadow-[#E06D2D]/30 transition-all flex items-center gap-2 text-sm"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>مشاهده کاتالوگ و قیمت‌های امروز</span>
            </a>
            <a
              href="#workshops"
              className="bg-white/10 hover:bg-white/20 text-[#F4F5F6] font-semibold px-6 py-3 rounded-2xl backdrop-blur-md transition-all border border-white/10 text-sm"
            >
              <span>نقشه راهروها و حجره‌ها</span>
            </a>
          </div>
        </div>
      </div>

      {/* Alley & Workshops Grid */}
      <div id="workshops" className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#2B3A42] dark:text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#E06D2D]" />
              <span>راهروهای اصلی و حجره‌های همکار</span>
            </h2>
            <p className="text-xs text-neutral-500 mt-0.5">روی هر حجره کلیک کنید تا موجودی انبار آن فیلتر شود.</p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-64 bg-neutral-200 dark:bg-neutral-800 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {workshops.map((w) => (
              <div
                key={w.id}
                onClick={() => onSelectWorkshop && onSelectWorkshop?.(w.name)}
                className="group bg-[#2B3A42] hover:bg-[#253239] rounded-2xl overflow-hidden border border-[#E06D2D]/20 hover:border-[#E06D2D] transition-all cursor-pointer shadow-md flex flex-col justify-between"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={w.image || '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg'}
                    alt={w.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B3A42] via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 bg-[#E06D2D] text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" />
                    <span>{w.rating}</span>
                  </div>
                  {w.verified && (
                    <div className="absolute top-3 left-3 bg-emerald-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      <span>تأییدشده</span>
                    </div>
                  )}
                </div>

                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <span className="text-[11px] text-[#E06D2D] font-semibold block">{w.alley}</span>
                    <h3 className="font-bold text-white text-base group-hover:text-[#E06D2D] transition-colors">
                      {w.name}
                    </h3>
                    <p className="text-xs text-[#F4F5F6]/70 line-clamp-2">{w.specialty}</p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#F4F5F6]/80">
                    <div className="flex items-center gap-1.5" dir="ltr">
                      <Phone className="w-3.5 h-3.5 text-[#E06D2D]" />
                      <span>{w.phone}</span>
                    </div>
                    <span className="text-[#E06D2D] font-bold flex items-center gap-1">
                      <span>استعلام موجودی</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
