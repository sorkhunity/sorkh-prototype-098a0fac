import React, { useState } from 'react';
import { Search, Filter, ShoppingBag, Plus, RefreshCw, AlertCircle, ArrowUpDown, ChevronDown, Check, Building, Layers } from 'lucide-react';
import { SteelProduct, Workshop, CATEGORY_LABELS, PRODUCT_STATUS_LABELS } from '../lib/types';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { SectionHeader } from '../components/ui/SectionHeader';

interface MarketplaceProps {
  products: SteelProduct[];
  workshops: Workshop[];
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
  onQuickOrder: (product: SteelProduct) => void;
  onOpenNewProductModal?: () => void;
  userRole?: string;
}

export const Marketplace: React.FC<MarketplaceProps> = ({ products = [], workshops = [], loading, error, onRefresh, onQuickOrder, onOpenNewProductModal, userRole }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedWorkshop, setSelectedWorkshop] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'price_asc' | 'price_desc' | 'newest'>('newest');

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.grade.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.workshop_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesWork = selectedWorkshop === 'all' || p.workshop_id === selectedWorkshop;
    return matchesSearch && matchesCat && matchesWork;
  }).sort((a, b) => {
    if (sortBy === 'price_asc') return a.price_per_kg - b.price_per_kg;
    if (sortBy === 'price_desc') return b.price_per_kg - a.price_per_kg;
    return 0;
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden bg-[#2B3A42] border border-white/10 p-6 md:p-10 shadow-xl">
        <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: `url('/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg')` }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#2B3A42] via-[#2B3A42]/90 to-transparent"></div>
        
        <div className="relative z-10 max-w-2xl space-y-4">
          <Badge variant="secondary" className="px-3 py-1 text-xs font-medium">بازار آنلاین آهن‌آلات و پروفیل</Badge>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            بورس مستقیم مقاطع فولادی از کارگاه‌های تولیدی شادآباد
          </h1>
          <p className="text-white/80 text-sm md:text-base leading-relaxed">
            استعلام لحظه‌ای قیمت میلگرد، ورق، لوله و نبشی با ضمانت کیفیت، امکان خرید عمده و خرده، و ارتباط بی‌واسطه با تولیدکنندگان مجرب.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button variant="primary" onClick={() => {
              const el = document.getElementById('product-grid');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}>
              مشاهده محصولات و قیمت‌ها
            </Button>
            {userRole === 'owner' && onOpenNewProductModal && (
              <Button variant="outline" onClick={onOpenNewProductModal} className="border-white/20 text-white hover:bg-white/10">
                <Plus className="w-4 h-4 ms-2" />
                افزودن محصول جدید
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <Card className="p-4 md:p-6 bg-[#2B3A42]/90 border-white/10 backdrop-blur-md">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          {/* Search */}
          <div className="relative md:col-span-1">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
            <input
              type="text"
              placeholder="جستجوی نام، گرید یا کارگاه..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#1e282d] border border-white/15 rounded-xl ps-10 pe-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#E06D2D]"
            />
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="دسته‌بندی محصولات"
              className="w-full bg-[#1e282d] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E06D2D]"
            >
              <option value="all">همه دسته‌بندی‌ها</option>
              {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>

          {/* Workshop Filter */}
          <div>
            <select
              value={selectedWorkshop}
              onChange={(e) => setSelectedWorkshop(e.target.value)}
              aria-label="کارگاه تولیدی"
              className="w-full bg-[#1e282d] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E06D2D]"
            >
              <option value="all">همه کارگاه‌ها ({workshops.length})</option>
              {workshops.map(w => (
                <option key={w.id} value={w.id}>{w.name} ({w.alley})</option>
              ))}
            </select>
          </div>

          {/* Sort & Refresh */}
          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              aria-label="مرتب‌سازی"
              className="flex-1 bg-[#1e282d] border border-white/15 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#E06D2D]"
            >
              <option value="newest">جدیدترین</option>
              <option value="price_asc">ارزان‌ترین قیمت</option>
              <option value="price_desc">گران‌ترین قیمت</option>
            </select>
            <Button variant="ghost" size="sm" onClick={onRefresh} title="بارگذاری مجدد" className="text-white/70 hover:text-white hover:bg-white/10 p-2.5">
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>
      </Card>

      {/* Main Content / Product Grid */}
      <div id="product-grid" className="space-y-6">
        <SectionHeader 
          title="لیست محصولات و مقاطع فولادی"
          subtitle={`نمایش ${filteredProducts.length} محصول از کارگاه‌های معتبر بازار آهن شادآباد`}
        />

        {error && (
          <div className="p-4 rounded-xl bg-red-500/20 border border-red-500/30 text-red-200 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {loading && products.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(n => (
              <Card key={n} className="p-6 bg-[#2B3A42]/60 border-white/10 animate-pulse space-y-4">
                <div className="h-6 bg-white/10 rounded w-3/4"></div>
                <div className="h-4 bg-white/10 rounded w-1/2"></div>
                <div className="h-10 bg-white/10 rounded w-full"></div>
              </Card>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <Card className="p-12 text-center bg-[#2B3A42]/60 border-white/10 space-y-4">
            <div className="w-16 h-16 bg-[#E06D2D]/20 rounded-full flex items-center justify-center mx-auto text-[#E06D2D]">
              <Layers className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-white">محصولی با این مشخصات یافت نشد</h3>
            <p className="text-sm text-white/70 max-w-md mx-auto">
              لطفاً فیلترهای جستجو یا دسته‌بندی را تغییر دهید یا برای استعلام سفارشی با کارشناسان کارگاه تماس بگیرید.
            </p>
            <Button variant="outline" onClick={() => { setSearchTerm(''); setSelectedCategory('all'); setSelectedWorkshop('all'); }}>
              پاک کردن فیلترها
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => {
              const ws = workshops.find(w => w.id === product.workshop_id);
              return (
                <Card key={product.id} className="p-5 bg-[#2B3A42] border-white/10 hover:border-[#E06D2D]/50 transition-all flex flex-col justify-between group shadow-lg">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs text-[#E06D2D] font-medium px-2.5 py-1 rounded-full bg-[#E06D2D]/15 inline-block mb-2">
                          {CATEGORY_LABELS[product.category] || product.category}
                        </span>
                        <h3 className="text-lg font-bold text-white group-hover:text-[#E06D2D] transition-colors">
                          {product.name}
                        </h3>
                      </div>
                      <Badge 
                        variant={product.status === 'in_stock' ? 'success' : product.status === 'inquiry' ? 'warning' : 'default'}
                        className="text-xs"
                      >
                        {PRODUCT_STATUS_LABELS[product.status] || product.status}
                      </Badge>
                    </div>

                    <div className="space-y-2 text-sm text-white/80 pt-2 border-t border-white/10">
                      <div className="flex justify-between">
                        <span className="text-white/60">گرید / استاندارد:</span>
                        <span className="font-semibold text-white">{product.grade}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">کارگاه سازنده:</span>
                        <span className="font-semibold text-white flex items-center gap-1">
                          <Building className="w-3.5 h-3.5 text-[#E06D2D]" />
                          {product.workshop_name} {ws ? `(${ws.alley})` : ''}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 mt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-white/60 block">قیمت هر {product.unit}</span>
                      <span className="text-lg font-extrabold text-white">
                        {(product.price_per_kg ?? 0).toLocaleString('fa-IR')} <span className="text-xs font-normal text-white/70">تومان</span>
                      </span>
                    </div>
                    <Button 
                      variant="primary" 
                      size="sm"
                      onClick={() => onQuickOrder?.(product)}
                      disabled={product.status === 'capacity_full'}
                    >
                      <ShoppingBag className="w-4 h-4 ms-1.5" />
                      ثبت سفارش
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
