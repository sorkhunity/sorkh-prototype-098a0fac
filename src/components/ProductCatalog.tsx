import React, { useEffect, useState } from 'react';
import { db } from '../lib/db-local';
import { SteelProduct } from '../lib/types';
import { Search, Filter, ShoppingCart, Info, CheckCircle2, AlertCircle, Phone, ArrowUpDown } from 'lucide-react';

interface ProductCatalogProps {
  selectedWorkshop?: string;
  onOpenOrder: (product: SteelProduct) => void;
}

export function ProductCatalog({ selectedWorkshop, onOpenOrder }: ProductCatalogProps) {
  const [products, setProducts] = useState<SteelProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeWorkshopFilter, setActiveWorkshopFilter] = useState<string>(selectedWorkshop || 'all');

  useEffect(() => {
    if (selectedWorkshop) {
      setActiveWorkshopFilter(selectedWorkshop);
    }
  }, [selectedWorkshop]);

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      try {
        const queryOpts: any = { limit: 50 };
        if (selectedCategory && selectedCategory !== 'all') {
          queryOpts.where = { category: selectedCategory };
        }
        if (searchQuery.trim()) {
          queryOpts.search = { q: searchQuery.trim(), fields: ['name', 'workshop_name', 'grade'] };
        }
        const res = await db.query('steel_products', queryOpts);
        let rows = res.rows || [];
        
        if (activeWorkshopFilter && activeWorkshopFilter !== 'all') {
          rows = rows.filter((p: SteelProduct) => p.workshop_name === activeWorkshopFilter);
        }
        setProducts(rows);
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, [selectedCategory, searchQuery, activeWorkshopFilter]);

  const categories = ['all', 'میلگرد', 'ورق', 'لوله', 'نبشی و ناودانی', 'آلیاژ'];

  return (
    <section id="catalog" className="space-y-6 pt-6" dir="rtl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#2B3A42] p-6 rounded-3xl border border-neutral-200 dark:border-white/10 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-[#2B3A42] dark:text-white flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-[#E06D2D]" />
            <span>فهرست اقلام و استعلام لحظه‌ای قیمت‌ها</span>
          </h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-300 mt-1">
            نرخ‌های رسمی بر حسب کیلوگرم یا شاخه در بنگاه‌های معتبر آهن‌آلات تهران.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute right-3.5 top-3.5 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            placeholder="جستجوی نام کالا، سایز، گرید..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-4 pr-10 py-2.5 bg-neutral-100 dark:bg-neutral-900 border border-neutral-300 dark:border-white/10 rounded-2xl text-sm text-[#2B3A42] dark:text-white focus:outline-none focus:border-[#E06D2D]"
          />
        </div>
      </div>

      {/* Category Pills & Active Workshop Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#E06D2D] text-white shadow-md shadow-[#E06D2D]/30'
                  : 'bg-white dark:bg-[#2B3A42] text-[#2B3A42] dark:text-neutral-200 border border-neutral-200 dark:border-white/10 hover:border-[#E06D2D]'
              }`}
            >
              {cat === 'all' ? 'همه دسته‌ها' : cat}
            </button>
          ))}
        </div>

        {activeWorkshopFilter !== 'all' && (
          <div className="flex items-center gap-2 bg-[#E06D2D]/10 text-[#E06D2D] px-3 py-1.5 rounded-xl text-xs font-bold border border-[#E06D2D]/30">
            <span>حجره انتخابی: {activeWorkshopFilter}</span>
            <button
              onClick={() => setActiveWorkshopFilter('all')}
              className="hover:underline text-xs mr-2 font-semibold"
            >
              [حذف فیلتر حجره]
            </button>
          </div>
        )}
      </div>

      {/* Products Grid / Table */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-pulse">
          {[1, 2, 3, 5, 6].map((i) => (
            <div key={i} className="h-48 bg-neutral-200 dark:bg-neutral-800 rounded-2xl" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="bg-white dark:bg-[#2B3A42] rounded-3xl p-12 text-center border border-neutral-200 dark:border-white/10 space-y-3">
          <AlertCircle className="w-12 h-12 text-[#E06D2D] mx-auto" />
          <h3 className="text-lg font-bold text-[#2B3A42] dark:text-white">کالایی با این مشخصات یافت نشد</h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-300">لطفاً عبارت دیگری جستجو کنید یا فیلتر دسته‌بندی را تغییر دهید.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setActiveWorkshopFilter('all');
            }}
            className="px-4 py-2 bg-[#E06D2D] text-white rounded-xl text-xs font-bold"
          >
            پاک کردن فیلترها
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white dark:bg-[#2B3A42] rounded-3xl p-6 border border-neutral-200 dark:border-white/10 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-[#E06D2D]/10 text-[#E06D2D] rounded-full text-[11px] font-bold">
                    {p.category} • گرید {p.grade}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 ${
                      p.status === 'موجود در انبار'
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{p.status}</span>
                  </span>
                </div>

                <h3 className="font-bold text-[#2B3A42] dark:text-white text-base leading-snug">
                  {p.name}
                </h3>

                <p className="text-xs text-neutral-500 dark:text-neutral-300 flex items-center gap-1.5">
                  <span className="font-semibold text-[#E06D2D]">حجره:</span>
                  <span>{p.workshop_name}</span>
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-100 dark:border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-neutral-400 block">قیمت واحد ({p.unit})</span>
                  <span className="text-lg font-extrabold text-[#2B3A42] dark:text-white">
                    {(p.price_per_kg ?? 0).toLocaleString('fa-IR')} <span className="text-xs font-normal text-neutral-500">تومان</span>
                  </span>
                </div>

                <button
                  onClick={() => onOpenOrder?.(p)}
                  className="bg-[#E06D2D] hover:bg-[#c95a20] text-white px-4 py-2.5 rounded-2xl text-xs font-bold shadow-md shadow-[#E06D2D]/30 transition-all flex items-center gap-1.5"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>ثبت سفارش</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
