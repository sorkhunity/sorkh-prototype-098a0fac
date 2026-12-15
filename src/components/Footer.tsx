import React from 'react';
import { Building2, Phone, ShieldCheck, ArrowUpRight, Award, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#2B3A42] text-white border-t border-[#E06D2D]/20 pt-16 pb-12" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E06D2D] flex items-center justify-center text-white font-bold shadow-lg">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="text-xl font-black">تیمچه آهن</span>
            </div>
            <p className="text-sm text-[#F4F5F6]/80 leading-relaxed">
              بازار مجازی B2B آهن‌آلات و استعلام لحظه‌ای نرخ حجره‌های سنتی بازار شادآباد و آهن‌مکانی تهران با بالاترین سرعت و شفافیت.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#E06D2D] bg-[#1f2a30] py-2 px-3 rounded-xl border border-white/5 w-fit font-medium">
              <ShieldCheck className="w-4 h-4" /> ضمانت اصالت بار و نرخ رسمی
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-4 border-r-2 border-[#E06D2D] pr-3">دسترسی سریع</h3>
            <ul className="space-y-2.5 text-sm text-[#F4F5F6]/80">
              <li><a href="#market" className="hover:text-[#E06D2D] transition-colors flex items-center gap-1.5"><ArrowUpRight className="w-3.5 h-3.5 text-[#E06D2D]" /> نقشه راهروها و حجره‌ها</a></li>
              <li><a href="#catalog" className="hover:text-[#E06D2D] transition-colors flex items-center gap-1.5"><ArrowUpRight className="w-3.5 h-3.5 text-[#E06D2D]" /> بورس میلگرد و ورق</a></li>
              <li><a href="#pricing" className="hover:text-[#E06D2D] transition-colors flex items-center gap-1.5"><ArrowUpRight className="w-3.5 h-3.5 text-[#E06D2D]" /> پلن‌های اشتراک حجره‌داران</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-4 border-r-2 border-[#E06D2D] pr-3">دسته‌بندی‌های اصلی</h3>
            <ul className="space-y-2.5 text-sm text-[#F4F5F6]/80">
              <li><span className="hover:text-[#E06D2D] transition-colors cursor-pointer">میلگرد آجدار A2 و A3 ذوب‌آهن</span></li>
              <li><span className="hover:text-[#E06D2D] transition-colors cursor-pointer">ورق سیاه، روغنی و گالوانیزه</span></li>
              <li><span className="hover:text-[#E06D2D] transition-colors cursor-pointer">لوله مانیسمان و پروفیل قوطی</span></li>
              <li><span className="hover:text-[#E06D2D] transition-colors cursor-pointer">نبشی، ناودانی و تیرآهن هاش</span></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white mb-4 border-r-2 border-[#E06D2D] pr-3">دفتر مرکزی و پشتیبانی</h3>
            <ul className="space-y-3 text-sm text-[#F4F5F6]/80">
              <li className="flex items-start gap-2">
                <span className="text-[#E06D2D] font-bold">آدرس:</span>
                <span>تهران، بزرگراه آزادگان، بازار آهن شادآباد، بلوار شهدای اصناف، تیمچه مرکزی</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#E06D2D] font-bold">تلفن تماس:</span>
                <span dir="ltr">۰۲۱-۵۵۵۱۱۲۳۴</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#E06D2D] font-bold">ساعات کاری:</span>
                <span>شنبه تا چهارشنبه ۸ الی ۱۸</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F4F5F6]/60">
          <p>© ۱۴۰۴ تیمچه آهن. تمامی حقوق برای پلتفرم B2B آهن‌آلات محفوظ است.</p>
          <p className="mt-3 sm:mt-0 flex items-center gap-1">
            طراحی شده با استانداردهای بازار آهن ایران <Heart className="w-3.5 h-3.5 text-[#E06D2D] fill-current" />
          </p>
        </div>
      </div>
    </footer>
  );
}
