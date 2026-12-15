import React from 'react';
import { MapPin, Star, ShieldCheck, Phone, User, Wrench, RefreshCw, AlertCircle } from 'lucide-react';
import { Workshop } from '../lib/types';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { SectionHeader } from '../components/ui/SectionHeader';

interface WorkshopsProps {
  workshops: Workshop[];
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
  onSelectWorkshop: (workshop: Workshop) => void;
}

export const Workshops: React.FC<WorkshopsProps> = ({ workshops = [], loading, error, onRefresh, onSelectWorkshop }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <SectionHeader 
          title="کارگاه‌ها و تولیدکنندگان همکار"
          subtitle="معرفی کارگاه‌های تخصصی برش، فرمینگ و تولید مقاطع فولادی در شهرک صنعتی"
        />
        <Button variant="ghost" size="sm" onClick={onRefresh} title="بارگذاری مجدد" className="text-white/70 hover:text-white hover:bg-white/10 p-2 self-start md:self-auto">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </Button>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-500/20 border border-red-500/30 text-red-200 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading && workshops.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(n => (
            <Card key={n} className="p-6 bg-[#2B3A42]/60 border-white/10 animate-pulse space-y-4">
              <div className="h-48 bg-white/10 rounded-xl"></div>
              <div className="h-6 bg-white/10 rounded w-2/3"></div>
              <div className="h-4 bg-white/10 rounded w-full"></div>
            </Card>
          ))}
        </div>
      ) : workshops.length === 0 ? (
        <Card className="p-12 text-center bg-[#2B3A42]/60 border-white/10 space-y-4">
          <div className="w-16 h-16 bg-[#E06D2D]/20 rounded-full flex items-center justify-center mx-auto text-[#E06D2D]">
            <Wrench className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white">کارگاهی یافت نشد</h3>
          <p className="text-sm text-white/70 max-w-md mx-auto">
            در حال حاضر اطلاعات کارگاه‌ها بارگذاری نشده است.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workshops.map(ws => (
            <Card key={ws.id} className="bg-[#2B3A42] border-white/10 hover:border-white/20 transition-all overflow-hidden flex flex-col group shadow-xl">
              <div className="relative h-48 overflow-hidden bg-black/40">
                <img 
                  src={ws.image} 
                  alt={ws.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B3A42] via-transparent to-transparent"></div>
                {ws.verified && (
                  <div className="absolute top-3 right-3 bg-emerald-500 text-white px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-md">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    تأییدشده
                  </div>
                )}
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-xs text-white font-semibold flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  {ws.rating}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white">{ws.name}</h3>
                    <span className="text-xs text-[#E06D2D] font-medium bg-[#E06D2D]/10 px-2.5 py-1 rounded-lg">
                      {ws.alley}
                    </span>
                  </div>
                  <p className="text-xs text-white/70 line-clamp-2">تخصص: {ws.specialty}</p>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between text-xs text-white/70">
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-white/50" />
                      مسئول: {ws.owner_name}
                    </span>
                    <span className="flex items-center gap-1.5 font-mono">
                      <Phone className="w-3.5 h-3.5 text-white/50" />
                      {ws.phone}
                    </span>
                  </div>

                  <Button 
                    variant="primary" 
                    fullWidth 
                    onClick={() => onSelectWorkshop?.(ws)}
                    className="bg-[#E06D2D] hover:bg-[#c95e22] text-white text-sm"
                  >
                    مشاهده محصولات کارگاه
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
