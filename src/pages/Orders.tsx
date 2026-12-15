import React, { useState } from 'react';
import { ShoppingBag, Clock, CheckCircle2, XCircle, RefreshCw, AlertCircle, Phone, User, Package } from 'lucide-react';
import { OrderItem, ORDER_STATUS_LABELS } from '../lib/types';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { SectionHeader } from '../components/ui/SectionHeader';

interface OrdersProps {
  orders: OrderItem[];
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
  onUpdateStatus?: (orderId: string, status: 'completed' | 'cancelled') => void;
  userRole?: string;
}

export const Orders: React.FC<OrdersProps> = ({ orders = [], loading, error, onRefresh, onUpdateStatus, userRole }) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredOrders = orders.filter(o => {
    if (filterStatus === 'all') return true;
    return o.status === filterStatus;
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <SectionHeader 
          title="مدیریت و پیگیری سفارشات"
          subtitle="سفارشات ثبت‌شده مقاطع فولادی، وضعیت تولید و تحویل بار"
        />
        <div className="flex items-center gap-3">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            aria-label="وضعیت سفارش"
            className="bg-[#2B3A42] border border-white/15 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-[#E06D2D]"
          >
            <option value="all">همه وضعیت‌ها</option>
            <option value="pending">در حال بررسی</option>
            <option value="completed">تکمیل‌شده</option>
            <option value="cancelled">لغو شده</option>
          </select>
          <Button variant="ghost" size="sm" onClick={onRefresh} title="بارگذاری مجدد" className="text-white/70 hover:text-white hover:bg-white/10 p-2">
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-500/20 border border-red-500/30 text-red-200 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading && orders.length === 0 ? (
        <div className="space-y-4">
          {[1, 2, 3].map(n => (
            <Card key={n} className="p-6 bg-[#2B3A42]/60 border-white/10 animate-pulse space-y-3">
              <div className="h-6 bg-white/10 rounded w-1/3"></div>
              <div className="h-4 bg-white/10 rounded w-1/2"></div>
            </Card>
          ))}
        </div>
      ) : filteredOrders.length === 0 ? (
        <Card className="p-12 text-center bg-[#2B3A42]/60 border-white/10 space-y-4">
          <div className="w-16 h-16 bg-[#E06D2D]/20 rounded-full flex items-center justify-center mx-auto text-[#E06D2D]">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white">هیچ سفارشی یافت نشد</h3>
          <p className="text-sm text-white/70 max-w-md mx-auto">
            شما هنوز سفارشی در سامانه ثبت نکرده‌اید. از بخش بازار آهن می‌توانید محصول مورد نظر خود را انتخاب و سفارش دهید.
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map(order => {
            const statusVariant = order.status === 'completed' ? 'success' : order.status === 'pending' ? 'warning' : 'danger';
            return (
              <Card key={order.id} className="p-5 md:p-6 bg-[#2B3A42] border-white/10 hover:border-white/20 transition-all shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-xs text-white/50 font-mono">شناسه: {order.id.slice(0, 8)}</span>
                    <Badge variant={statusVariant} className="text-xs">
                      {ORDER_STATUS_LABELS[order.status] || order.status}
                    </Badge>
                    {order.created_at && (
                      <span className="text-xs text-white/60 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {new Date(order.created_at).toLocaleDateString('fa-IR')}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div>
                      <h4 className="text-base font-bold text-white flex items-center gap-2">
                        <Package className="w-4 h-4 text-[#E06D2D]" />
                        {order.product_name}
                      </h4>
                      <p className="text-xs text-white/70 mt-0.5">کارگاه سازنده: {order.workshop_name}</p>
                    </div>

                    <div className="hidden md:block w-px h-8 bg-white/10"></div>

                    <div className="flex items-center gap-6 text-sm">
                      <div>
                        <span className="text-xs text-white/60 block">مقدار سفارش</span>
                        <span className="font-semibold text-white">{(order.quantity ?? 0).toLocaleString('fa-IR')} کیلوگرم</span>
                      </div>
                      <div>
                        <span className="text-xs text-white/60 block">مبلغ کل</span>
                        <span className="font-bold text-[#E06D2D]">{(order.total_price ?? 0).toLocaleString('fa-IR')} تومان</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-white/70 flex items-center gap-4 pt-2 border-t border-white/10">
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-white/50" />
                      خریدار: {order.buyer_name}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-white/50" />
                      تلفن: {order.buyer_phone}
                    </span>
                  </div>
                </div>

                {userRole === 'owner' && order.status === 'pending' && onUpdateStatus && (
                  <div className="flex items-center gap-2 pt-4 md:pt-0 border-t md:border-t-0 border-white/10">
                    <Button 
                      variant="primary" 
                      size="sm"
                      onClick={() => onUpdateStatus?.(order.id, 'completed')}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white"
                    >
                      <CheckCircle2 className="w-4 h-4 ms-1" />
                      تأیید و تکمیل
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => onUpdateStatus?.(order.id, 'cancelled')}
                      className="border-red-500/50 text-red-300 hover:bg-red-500/20"
                    >
                      <XCircle className="w-4 h-4 ms-1" />
                      لغو سفارش
                    </Button>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
