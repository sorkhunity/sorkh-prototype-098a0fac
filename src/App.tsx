import React, { useState, useEffect } from 'react';
import { db, auth } from './lib/db-local';
import { SteelProduct, Workshop, OrderItem, UserProfile, PlanRequest, ContentItem } from './lib/types';
import { 
  Building2, ShoppingCart, Shield, User, LogIn, LogOut, Search, Plus, Trash2, Edit2, CheckCircle2, 
  XCircle, Clock, Sparkles, TrendingUp, AlertTriangle, ArrowRight, FileText, Upload, RefreshCw, 
  HelpCircle, ChevronDown, Check, Lock, Users, DollarSign, Layers, Wrench
} from 'lucide-react';

const WORKSHOPS_DATA: Workshop[] = [
  { id: 'w1', name: 'کارگاه فولاد پایتخت', alley: 'راهروی اول غربی', owner_name: 'حاج رضا کریمی', phone: '021-33981122', specialty: 'میلگرد آجدار A3 و A4', image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg', rating: 4.9, verified: true },
  { id: 'w2', name: 'آهن‌آلات صنعت‌گستر', alley: 'راهروی دوم شرقی', owner_name: 'مهندس علیرضا ناصری', phone: '021-33945566', specialty: 'ورق سیاه، گالوانیزه و روغنی', image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg', rating: 4.7, verified: true },
  { id: 'w3', name: 'لوله‌وبست مرکزی تهران', alley: 'بازار آهنان پلاک ۴۲', owner_name: 'محسن رحمانی', phone: '021-33998877', specialty: 'لوله مانیسمان و درزدار صنعتی', image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg', rating: 4.8, verified: true },
];

const INITIAL_PRODUCTS: Omit<SteelProduct, 'id'>[] = [
  { name: 'میلگرد ۱۲ ذوب آهن اصفهان', category: 'میلگرد', workshop_id: 'w1', workshop_name: 'کارگاه فولاد پایتخت', price_per_kg: 32500, unit: 'کیلوگرم', status: 'موجود در انبار', grade: 'A3', weight_per_unit: 1.2 },
  { name: 'میلگرد ۱۶ راد همدان', category: 'میلگرد', workshop_id: 'w1', workshop_name: 'کارگاه فولاد پایتخت', price_per_kg: 31800, unit: 'کیلوگرم', status: 'موجود در انبار', grade: 'A3', weight_per_unit: 1.58 },
  { name: 'ورق سیاه مبارکه ضخامت ۲ میلی‌متر', category: 'ورق', workshop_id: 'w2', workshop_name: 'آهن‌آلات صنعت‌گستر', price_per_kg: 39200, unit: 'کیلوگرم', status: 'موجود در انبار', grade: 'ST37', weight_per_unit: 15.6 },
  { name: 'ورق گالوانیزه کاشان عرض ۱ متر', category: 'ورق', workshop_id: 'w2', workshop_name: 'آهن‌آلات صنعت‌گستر', price_per_kg: 44500, unit: 'کیلوگرم', status: 'استعلامی', grade: 'ST52' },
  { name: 'لوله مانیسمان رده ۴۰ سایز ۲ اینچ', category: 'لوله', workshop_id: 'w3', workshop_name: 'لوله‌وبست مرکزی تهران', price_per_kg: 52000, unit: 'شاخه', status: 'موجود در انبار', grade: 'A53', weight_per_unit: 14.2 },
  { name: 'نبشی ناودانی ۵ فابریک اصفهان', category: 'نبشی و ناودانی', workshop_id: 'w1', workshop_name: 'کارگاه فولاد پایتخت', price_per_kg: 34000, unit: 'کیلوگرم', status: 'موجود در انبار', grade: 'ST37', weight_per_unit: 8.5 }
];

export default function App() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'market' | 'workshops' | 'orders' | 'ai' | 'pricing' | 'admin'>('market');
  
  // Modals & States
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [selectedProductForOrder, setSelectedProductForOrder] = useState<SteelProduct | null>(null);
  const [orderQuantity, setOrderQuantity] = useState<number>(100);
  
  // Auth Form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regCompany, setRegCompany] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Products & Orders Data from db
  const [products, setProducts] = useState<SteelProduct[]>([]);
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('همه');
  const [toastMessage, setToastMessage] = useState('');

  // AI Assistant state
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Admin Data
  const [adminUsers, setAdminUsers] = useState<UserProfile[]>([]);
  const [adminPurchases, setAdminPurchases] = useState<PlanRequest[]>([]);
  const [contentList, setContentList] = useState<ContentItem[]>([]);
  const [contentModalOpen, setContentModalOpen] = useState(false);
  const [editingContent, setEditingContent] = useState<ContentItem | null>(null);
  const [contentTitle, setContentTitle] = useState('');
  const [contentBody, setContentBody] = useState('');
  const [contentKind, setContentKind] = useState<'text' | 'image' | 'video'>('text');
  const [contentStatus, setContentStatus] = useState<'draft' | 'published'>('published');
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [contentSaving, setContentSaving] = useState(false);
  const [contentTitle, setContentTitle] = useState('');
  const [contentBody, setContentBody] = useState('');
  const [contentKind, setContentKind] = useState<'text' | 'image' | 'video'>('text');
  const [contentStatus, setContentStatus] = useState<'draft' | 'published'>('published');
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [editingContentId, setEditingContentId] = useState<string | null>(null);
  const [isSavingContent, setIsSavingContent] = useState(false);
  const [contentError, setContentError] = useState('');

  // Seed db & fetch session
  useEffect(() => {
    async function initSession() {
      try {
        const me = await auth.me();
        setCurrentUser(me.user);
      } catch (e) {
        console.error(e);
      }
    }
    initSession();

    async function loadData() {
      try {
        let prods = await db.list('steel_products', { limit: 50 });
        if (!prods || prods.length === 0) {
          for (let p of INITIAL_PRODUCTS) {
            await db.insert('steel_products', p);
          }
          prods = await db.list('steel_products', { limit: 50 });
        }
        setProducts(prods as SteelProduct[]);

        const ords = await db.list('steel_orders', { limit: 50 });
        setOrders(ords as OrderItem[]);
      } catch (err) {
        console.error(err);
      }
    }
    loadData();

    const unsubProds = db.subscribe('steel_products', async () => {
      const prods = await db.list('steel_products', { limit: 50 });
      setProducts(prods as SteelProduct[]);
    });
    const unsubOrds = db.subscribe('steel_orders', async () => {
      const ords = await db.list('steel_orders', { limit: 50 });
      setOrders(ords as OrderItem[]);
    });

    return () => {
      unsubProds();
      unsubOrds();
    };
  }, []);

  // Fetch admin data when owner
  useEffect(() => {
    if (currentUser?.role === 'owner') {
      fetchAdminData();
    }
  }, [currentUser]);

  async function fetchAdminData() {
    try {
      const users = await auth.listUsers();
      const purchases = await auth.listPurchases();
      const content = await auth.listContent();
      setAdminUsers(users);
      setAdminPurchases(purchases);
      setAdminContent(content);
    } catch (e) {
      console.error(e);
    }
  }

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await auth.login({ email: loginEmail, password: loginPassword });
      const me = await auth.me();
      setCurrentUser(me.user);
      setAuthModalOpen(false);
      showToast('با موفقیت وارد شدید.');
      if (me.user?.role === 'owner') {
        setActiveTab('admin');
      }
    } catch (err: any) {
      setAuthError(err.message || 'خطا در ورود. اطلاعات را بررسی کنید.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      await auth.register({
        name: regName,
        email: regEmail,
        password: regPassword,
        profile: {
          phone: regPhone,
          company_name: regCompany
        }
      });
      const me = await auth.me();
      setCurrentUser(me.user);
      setAuthModalOpen(false);
      showToast('حساب کاربری شما با موفقیت ایجاد شد.');
    } catch (err: any) {
      setAuthError(err.message || 'خطا در ثبت‌نام. لطفا دوباره تلاش کنید.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await auth.logout();
    setCurrentUser(null);
    setProfileModalOpen(false);
    setActiveTab('market');
    showToast('از حساب کاربری خارج شدید.');
  };

  const handleCreateProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newProd = {
      name: formData.get('name') as string,
      category: formData.get('category') as any,
      workshop_id: formData.get('workshop_id') as string,
      workshop_name: WORKSHOPS_DATA.find(w => w.id === formData.get('workshop_id'))?.name || 'کارگاه مرکزی',
      price_per_kg: Number(formData.get('price_per_kg')),
      unit: formData.get('unit') as string,
      status: formData.get('status') as any,
      grade: formData.get('grade') as string,
      weight_per_unit: Number(formData.get('weight_per_unit')) || 1
    };
    try {
      await db.insert('steel_products', newProd);
      setProductModalOpen(false);
      showToast('محصول جدید با موفقیت به انبار بازار اضافه شد.');
      const prods = await db.list('steel_products', { limit: 50 });
      setProducts(prods as SteelProduct[]);
    } catch (err) {
      showToast('خطا در ثبت محصول');
    }
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProductForOrder) return;
    if (!currentUser) {
      setCheckoutModalOpen(false);
      setAuthModalOpen(true);
      showToast('برای ثبت سفارش لطفاً ابتدا وارد حساب کاربری خود شوید.');
      return;
    }
    const totalPrice = orderQuantity * selectedProductForOrder.price_per_kg;
    const newOrder: Omit<OrderItem, 'id' | 'created_at'> = {
      product_id: selectedProductForOrder.id,
      product_name: selectedProductForOrder.name,
      workshop_name: selectedProductForOrder.workshop_name,
      quantity: orderQuantity,
      unit_price: selectedProductForOrder.price_per_kg,
      total_price: totalPrice,
      status: 'pending',
      buyer_name: currentUser.name || 'مشتری بازار',
      buyer_phone: currentUser.profile?.phone || '09120000000'
    };
    try {
      await db.insert('steel_orders', newOrder);
      setCheckoutModalOpen(false);
      setSelectedProductForOrder(null);
      showToast('سفارش شما ثبت شد و به کارگاه ارسال گردید.');
      const ords = await db.list('steel_orders', { limit: 50 });
      setOrders(ords as OrderItem[]);
    } catch (err) {
      showToast('خطا در ثبت سفارش');
    }
  };

  const handleAiAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    setAiLoading(true);
    setAiResponse('');
    try {
      const answer = await ai.generate(
        `شما مشاور هوشمند بازار آهن و فولاد شاداب (تهران) هستید. به پرسش زیر با دقت، لحن حرفه‌ای بازاری، قیمت‌های تقریبی بازار آهن تهران (تومان) و راهنمایی خرید پاسخ دهید: "${aiPrompt}"`
      );
      setAiResponse(answer);
    } catch (err) {
      setAiResponse('خطا در ارتباط با مشاور هوشمند. لطفاً دوباره تلاش کنید.');
    } finally {
      setAiLoading(false);
    }
  };

  const filteredProducts = products.filter(p => {
    const matchCat = selectedCategory === 'همه' || p.category === selectedCategory;
    const matchQuery = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                       p.workshop_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       p.grade.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div className="min-h-dvh flex flex-col font-sans text-neutral-100 bg-[#2B3A42]" dir="rtl" style={{ '--primary': '#E06D2D', '--surface': '#2B3A42', '--accent': '#F4F5F6' } as any}>
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 start-6 z-50 bg-[#E06D2D] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5" />
          <span className="font-medium text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#2B3A42]/95 backdrop-blur border-b border-[#E06D2D]/30 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => setActiveTab('market')}>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#E06D2D] to-[#E06D2D] flex items-center justify-center shadow-md">
              <Building2 className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                بازار آهن شاداب
                <span className="text-xs bg-[#E06D2D]/30 text-[#2B3A42] px-2 py-0.5 rounded-full border border-[#E06D2D]/50 font-normal">پلتفرم تخصصی فولاد</span>
              </h1>
              <p className="text-xs text-[#F4F5F6]/70">مرکز مبادلات آنلاین آهن‌آلات و پروفیل تهران</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1 bg-[#2B3A42] p-1.5 rounded-2xl border border-white/10">
            <button 
              onClick={() => setActiveTab('market')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeTab === 'market' ? 'bg-[#E06D2D] text-white shadow' : 'text-[#F4F5F6]/80 hover:text-white'}`}
            >
              نرخ‌نامه انبارها
            </button>
            <button 
              onClick={() => setActiveTab('workshops')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeTab === 'workshops' ? 'bg-[#E06D2D] text-white shadow' : 'text-[#F4F5F6]/80 hover:text-white'}`}
            >
              راهروی کارگاه‌ها
            </button>
            <button 
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeTab === 'orders' ? 'bg-[#E06D2D] text-white shadow' : 'text-[#F4F5F6]/80 hover:text-white'}`}
            >
              پیگیری سفارشات {orders.length > 0 && `(${orders.length})`}
            </button>
            <button 
              onClick={() => setActiveTab('ai')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-1.5 ${activeTab === 'ai' ? 'bg-[#E06D2D] text-white shadow' : 'text-[#F4F5F6]/80 hover:text-white'}`}
            >
              <Sparkles className="w-4 h-4 text-[#E06D2D]" />
              مشاور هوشمند
            </button>
            <button 
              onClick={() => setActiveTab('pricing')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeTab === 'pricing' ? 'bg-[#E06D2D] text-white shadow' : 'text-[#F4F5F6]/80 hover:text-white'}`}
            >
              اشتراک صنفی
            </button>
          </nav>

          <div className="flex items-center gap-3">
            {currentUser?.role === 'owner' && (
              <button
                onClick={() => setActiveTab('admin')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium border transition-all ${activeTab === 'admin' ? 'bg-[#E06D2D] text-white border-[#E06D2D]' : 'bg-white/5 text-[#E06D2D] border-[#E06D2D]/40 hover:bg-[#E06D2D]/10'}`}
              >
                <Shield className="w-4 h-4" />
                پنل مدیریت
              </button>
            )}

            {!currentUser ? (
              <button
                onClick={() => { setAuthMode('login'); setAuthModalOpen(true); }}
                className="flex items-center gap-2 bg-[#E06D2D] hover:bg-[#E06D2D] text-white px-5 py-2.5 rounded-xl font-medium text-sm shadow-lg transition-all"
              >
                <LogIn className="w-4 h-4" />
                ورود / ثبت‌نام
              </button>
            ) : (
              <button
                onClick={() => setProfileModalOpen(true)}
                className="flex items-center gap-2.5 bg-white/10 hover:bg-white/15 px-4 py-2 rounded-xl border border-white/15 transition-all text-sm font-medium text-white"
              >
                <div className="w-8 h-8 rounded-full bg-[#E06D2D] flex items-center justify-center font-bold text-white text-xs">
                  {currentUser.name?.[0] || 'ک'}
                </div>
                <div className="text-start hidden sm:block">
                  <p className="font-semibold text-xs text-white">{currentUser.name}</p>
                  <p className="text-[10px] text-[#E06D2D]">{currentUser.role === 'owner' ? 'مدیر کل بازار' : 'عضو صنف'}</p>
                </div>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* MARKET / INVENTORY TAB */}
        {activeTab === 'market' && (
          <div className="space-y-8">
            
            {/* Hero Banner with Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-gradient-to-r from-[#2B3A42] to-[#2B3A42]">
              <div className="absolute inset-0 opacity-30 mix-blend-overlay">
                <img 
                  src="/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg" 
                  alt="آهن آلات بازار شاداب" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative z-10 p-8 sm:p-12 max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 bg-[#E06D2D]/20 text-[#2B3A42] px-3 py-1 rounded-full text-xs font-semibold border border-[#E06D2D]/40">
                  <TrendingUp className="w-3.5 h-3.5" />
                  به‌روزترین نرخ‌های لحظه‌ای بازار آهن تهران
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                  مرجع مطمئن خرید و استعلام مقاطع فولادی
                </h2>
                <p className="text-neutral-200 text-sm leading-relaxed">
                  خرید مستقیم از کارگاه‌های معتبر راهروی اول و دوم شاداب بدون واسطه، با صدور فاکتور رسمی و ضمانت کیفیت وزن و استاندارد ذوب‌آهن.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <button 
                    onClick={() => {
                      if (!currentUser) { setAuthModalOpen(true); } else { setProductModalOpen(true); }
                    }}
                    className="bg-[#E06D2D] hover:bg-[#E06D2D] text-white px-6 py-3 rounded-xl font-semibold text-sm shadow-lg flex items-center gap-2 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    ثبت محصول جدید در انبار
                  </button>
                  <button 
                    onClick={() => setActiveTab('ai')}
                    className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all backdrop-blur"
                  >
                    <Sparkles className="w-4 h-4 text-[#E06D2D]" />
                    مشاوره هوشمند قیمت
                  </button>
                </div>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="bg-[#2B3A42] p-4 rounded-2xl border border-white/10 shadow-lg flex flex-col md:flex-row gap-4 items-center justify-between">
              
              {/* Category Pills */}
              <div className="flex flex-wrap gap-2 w-full md:w-auto">
                {['همه', 'میلگرد', 'ورق', 'لوله', 'نبشی و ناودانی'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${selectedCategory === cat ? 'bg-[#E06D2D] text-white shadow' : 'bg-white/5 text-[#F4F5F6]/80 hover:bg-white/10 hover:text-white'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search Box */}
              <div className="relative w-full md:w-80">
                <Search className="absolute right-3.5 top-3 w-4 h-4 text-[#F4F5F6]/50" />
                <input 
                  type="text"
                  placeholder="جستجوی نام محصول، کارگاه یا گرید..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/15 rounded-xl pr-10 pl-4 py-2.5 text-sm text-white placeholder-[#F4F5F6]/40 focus:outline-none focus:border-[#E06D2D]"
                />
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10 p-8 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto text-[#F4F5F6]/60">
                  <AlertTriangle className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-white">محصولی با این مشخصات یافت نشد</h3>
                <p className="text-sm text-[#F4F5F6]/70 max-w-md mx-auto">می‌توانید کلمه کلیدی دیگری جستجو کنید یا محصول جدیدی به انبار بازار اضافه نمایید.</p>
                <button 
                  onClick={() => { setSearchQuery(''); setSelectedCategory('همه'); }}
                  className="bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all"
                >
                  مشاهده همه محصولات
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((p) => (
                  <div key={p.id} className="bg-[#2B3A42] rounded-2xl border border-white/10 shadow-xl overflow-hidden hover:border-[#E06D2D]/60 transition-all flex flex-col justify-between group">
                    <div className="p-6 space-y-4">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E06D2D]/20 text-[#2B3A42] border border-[#E06D2D]/30">
                          {p.category}
                        </span>
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${p.status === 'موجود در انبار' ? 'bg-[#E06D2D]/20 text-[#2B3A42] border border-[#E06D2D]/30' : 'bg-[#E06D2D]/20 text-[#2B3A42] border border-[#E06D2D]/30'}`}>
                          {p.status}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-white group-hover:text-[#E06D2D] transition-colors line-clamp-1">
                        {p.name}
                      </h3>

                      <div className="space-y-2 text-xs text-[#F4F5F6]/70 pt-2 border-t border-white/10">
                        <div className="flex justify-between items-center">
                          <span>کارگاه عرضه‌کننده:</span>
                          <span className="font-semibold text-white">{p.workshop_name}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>گرید / استاندارد:</span>
                          <span className="font-semibold text-white">{p.grade}</span>
                        </div>
                        {p.weight_per_unit && (
                          <div className="flex justify-between items-center">
                            <span>وزن واحد:</span>
                            <span className="font-semibold text-white">{p.weight_per_unit} کیلوگرم</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-4 bg-[#E06D2D] border-t border-white/10 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-[#F4F5F6]/60 block">قیمت هر {p.unit}</span>
                        <span className="text-base font-extrabold text-[#E06D2D]">
                          {(p.price_per_kg ?? 0).toLocaleString()} <span className="text-xs font-normal text-white">تومان</span>
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedProductForOrder(p);
                          setOrderQuantity(p.unit === 'شاخه' ? 10 : 100);
                          setCheckoutModalOpen(true);
                        }}
                        className="bg-[#E06D2D] hover:bg-[#E06D2D] text-white px-4 py-2 rounded-xl text-xs font-semibold shadow transition-all flex items-center gap-1.5"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        ثبت سفارش
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* WORKSHOPS TAB */}
        {activeTab === 'workshops' && (
          <div className="space-y-8">
            <div className="bg-[#2B3A42] p-8 rounded-3xl border border-white/10 shadow-xl flex flex-col md:flex-row items-center gap-8">
              <div className="w-full md:w-1/2 space-y-4">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E06D2D]/20 text-[#2B3A42] border border-[#E06D2D]/40">
                  راهروی کارگاه‌های شاداب
                </span>
                <h2 className="text-3xl font-extrabold text-white">حجره‌داران و تولیدکنندگان معتبر</h2>
                <p className="text-sm text-[#F4F5F6]/80 leading-relaxed">
                  بورس آهن شاداب دارای بیش از ۵۰ حجره فعال در راهروهای غربی و شرقی است که به صورت مستقیم انواع مقاطع فولادی، میلگرد، تیرآهن و ورق صنعتی را عرضه می‌کنند.
                </p>
                <div className="flex gap-4 pt-2">
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex-1">
                    <p className="text-2xl font-black text-[#E06D2D]">۵۰+</p>
                    <p className="text-xs text-[#F4F5F6]/70 mt-1">حجره فعال در بازار</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/10 flex-1">
                    <p className="text-2xl font-black text-[#E06D2D]">۱۰۰٪</p>
                    <p className="text-xs text-[#F4F5F6]/70 mt-1">تضمین اصالت بار</p>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2 h-64 rounded-2xl overflow-hidden shadow-xl border border-white/10">
                <img 
                  src="/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg" 
                  alt="محیط کارگاه" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WORKSHOPS_DATA.map((w) => (
                <div key={w.id} className="bg-[#2B3A42] rounded-2xl overflow-hidden border border-white/10 shadow-xl flex flex-col">
                  <div className="h-48 relative">
                    <img src={w.image} alt={w.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B3A42] via-transparent to-transparent" />
                    <span className="absolute top-3 start-3 bg-[#2B3A42]/90 text-[#E06D2D] border border-white/20 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur">
                      {w.alley}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-white">{w.name}</h3>
                        <span className="text-xs bg-[#E06D2D]/20 text-[#2B3A42] px-2 py-0.5 rounded-full border border-[#E06D2D]/30">تایید شده</span>
                      </div>
                      <p className="text-xs text-[#F4F5F6]/70">مدیریت: {w.owner_name}</p>
                      <p className="text-xs text-[#E06D2D] font-medium">تخصص: {w.specialty}</p>
                    </div>
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                      <span className="text-xs text-[#F4F5F6]/80">تلفن تماس: {w.phone}</span>
                      <button 
                        onClick={() => {
                          setSelectedCategory('همه');
                          setSearchQuery(w.name);
                          setActiveTab('market');
                        }}
                        className="bg-[#E06D2D] hover:bg-[#E06D2D] text-white px-3.5 py-1.5 rounded-xl text-xs font-semibold shadow transition-all"
                      >
                        مشاهده محصولات
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-extrabold text-white">پیگیری سفارشات و پیش‌فاکتورها</h2>
                <p className="text-xs text-[#F4F5F6]/70 mt-1">لیست سفارشات ثبت شده در حجره‌های بازار آهن شاداب</p>
              </div>
              <button 
                onClick={async () => {
                  const ords = await db.list('steel_orders', { limit: 50 });
                  setOrders(ords as OrderItem[]);
                  showToast('لیست سفارشات به‌روز شد.');
                }}
                className="bg-white/10 hover:bg-white/15 text-white px-4 py-2 rounded-xl text-xs font-medium flex items-center gap-2 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                بارگذاری مجدد
              </button>
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-20 bg-[#2B3A42] rounded-3xl border border-white/10 p-8 space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto text-[#F4F5F6]/60">
                  <ShoppingCart className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-white">هنوز سفارشی ثبت نشده است</h3>
                <p className="text-sm text-[#F4F5F6]/70 max-w-md mx-auto">از بخش نرخ‌نامه انبارها می‌توانید محصول دلخواه خود را انتخاب و سفارش دهید.</p>
                <button 
                  onClick={() => setActiveTab('market')}
                  className="bg-[#E06D2D] hover:bg-[#E06D2D] text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow transition-all"
                >
                  مشاهده نرخ‌نامه انبار
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((ord) => (
                  <div key={ord.id} className="bg-[#2B3A42] p-6 rounded-2xl border border-white/10 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="text-xs bg-[#E06D2D]/20 text-[#2B3A42] px-3 py-1 rounded-full font-semibold border border-[#E06D2D]/30">
                          {ord.status}
                        </span>
                        <h3 className="text-base font-bold text-white">{ord.product_name}</h3>
                      </div>
                      <p className="text-xs text-[#F4F5F6]/70">کارگاه: {ord.workshop_name} | خریدار: {ord.buyer_name} ({ord.buyer_phone})</p>
                    </div>

                    <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end pt-4 md:pt-0 border-t md:border-t-0 border-white/10">
                      <div className="text-start">
                        <span className="text-[10px] text-[#F4F5F6]/60 block">مقدار: {(ord.quantity ?? 0).toLocaleString()}</span>
                        <span className="text-base font-extrabold text-[#E06D2D]">
                          {(ord.total_price ?? 0).toLocaleString()} <span className="text-xs font-normal text-white">تومان</span>
                        </span>
                      </div>
                      <button
                        onClick={async () => {
                          if (confirm('آیا از لغو یا حذف این سفارش اطمینان دارید؟')) {
                            await db.remove('steel_orders', ord.id);
                            const ords = await db.list('steel_orders', { limit: 50 });
                            setOrders(ords as OrderItem[]);
                            showToast('سفارش حذف شد.');
                          }
                        }}
                        className="p-2 rounded-xl bg-[#E06D2D]/20 text-[#2B3A42] hover:bg-[#E06D2D]/30 transition-all border border-[#E06D2D]/30"
                        title="حذف سفارش"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* AI ADVISOR TAB */}
        {activeTab === 'ai' && (
          <div className="max-w-3xl mx-auto space-y-8 py-4">
            <div className="bg-[#2B3A42] p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#E06D2D] to-[#E06D2D] flex items-center justify-center shadow-lg">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-extrabold text-white">مشاور هوشمند بازار آهن و فولاد</h2>
                  <p className="text-xs text-[#F4F5F6]/70 mt-1">پرسش در خصوص روند قیمت میلگرد، ورق، تحلیل بازار تهران و پیشنهاد خرید</p>
                </div>
              </div>

              <form onSubmit={handleAiAsk} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-2">سوال خود را درباره بازار فولاد بپرسید:</label>
                  <textarea 
                    rows={4}
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    placeholder="مثلا: پیش‌بینی قیمت میلگرد در هفته آینده چگونه است؟ یا برای ساخت سازه ۵ طبقه چه گریدی مناسب‌تر است؟"
                    className="w-full bg-white/5 border border-white/15 rounded-2xl p-4 text-sm text-white placeholder-[#F4F5F6]/40 focus:outline-none focus:border-[#E06D2D]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={aiLoading}
                  className="w-full bg-[#E06D2D] hover:bg-[#E06D2D] text-white py-3.5 rounded-xl font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                >
                  {aiLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      در حال پردازش تحلیل بازار...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      دریافت تحلیل هوشمند
                    </>
                  )}
                </button>
              </form>

              {aiResponse && (
                <div className="p-6 bg-white/5 rounded-2xl border border-white/15 space-y-3">
                  <h4 className="text-xs font-semibold text-[#E06D2D] flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    پاسخ مشاور هوشمند بازار آهن:
                  </h4>
                  <p className="text-sm text-neutral-200 leading-relaxed whitespace-pre-wrap">{aiResponse}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* PRICING & MEMBERSHIP PLANS TAB */}
        {activeTab === 'pricing' && (
          <div className="space-y-10 py-4">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-semibold px-3.5 py-1 rounded-full bg-[#E06D2D]/20 text-[#2B3A42] border border-[#E06D2D]/40">
                اشتراک‌های صنفی بازار شاداب
              </span>
              <h2 className="text-3xl font-extrabold text-white">پلن‌های عضویت و خدمات انبارداری ویژه</h2>
              <p className="text-sm text-[#F4F5F6]/70">برای حجره‌داران، انبارداران و خریداران عمده مقاطع فولادی با امکانات ویژه استعلام و ثبت بار.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { id: 'p1', name: 'اشتراک خریدار خرد', price: 'رایگان', period: 'دائمی', desc: 'مناسب پروژه‌های کوچک و مهندسان ناظر', features: ['دسترسی کامل به نرخ‌نامه انبارها', 'ثبت سفارش تا ۵ تن', 'پشتیبانی آنلاین بازار'] },
                { id: 'p2', name: 'اشتراک حجره‌دار فعال', price: '۲,۵۰۰,۰۰۰', period: 'ماهانه', desc: 'محبوب حجره‌داران راهروی اول و دوم', features: ['ثبت نامحدود محصولات در انبار', 'دریافت مستقیم سفارشات عمده', 'نشان انبار تایید شده', 'آمار تحلیل قیمت لحظه‌ای'] },
                { id: 'p3', name: 'عضویت ویژه انبارداران کلان', price: '۷,۹۰۰,۰۰۰', period: 'سه ماهه', desc: 'مخصوص بنگاه‌های بزرگ و کارخانجات نورد', features: ['حجره ویژه با برندینگ اختصاصی', 'ارسال پیامک انبوه قیمت به مشتریان', 'مدیر حساب اختصاصی بازار شاداب', 'گزارشات پیشرفته مالی و فروش'] }
              ].map((plan, idx) => (
                <div key={plan.id} className={`bg-[#2B3A42] rounded-3xl p-8 border ${idx === 1 ? 'border-[#E06D2D] shadow-2xl relative' : 'border-white/10 shadow-xl'} flex flex-col justify-between`}>
                  {idx === 1 && (
                    <span className="absolute -top-3.5 start-1/2 -translate-x-1/2 bg-[#E06D2D] text-white px-4 py-1 rounded-full text-xs font-bold shadow">
                      پیشنهاد ویژه حجره‌داران
                    </span>
                  )}
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                      <p className="text-xs text-[#F4F5F6]/70">{plan.desc}</p>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black text-[#E06D2D]">{plan.price}</span>
                      <span className="text-xs text-[#F4F5F6]/60">{plan.price !== 'رایگان' ? `تومان / ${plan.period}` : ''}</span>
                    </div>
                    <ul className="space-y-3 pt-4 border-t border-white/10">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-center gap-3 text-xs text-neutral-200">
                          <Check className="w-4 h-4 text-[#E06D2D] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={async () => {
                      if (!currentUser) {
                        setAuthModalOpen(true);
                        showToast('برای خرید اشتراک لطفا ابتدا وارد حساب خود شوید.');
                        return;
                      }
                      try {
                        await auth.purchasePlan({
                          planId: plan.id,
                          planName: plan.name,
                          amount: plan.price === 'رایگان' ? 0 : (idx === 1 ? 2500000 : 7900000),
                          currency: 'IRT'
                        });
                        showToast('درخواست خرید اشتراک ثبت شد. در انتظار تأیید مدیریت.');
                      } catch (e) {
                        showToast('خطا در ثبت درخواست اشتراک');
                      }
                    }}
                    className={`mt-8 w-full py-3 rounded-xl font-bold text-sm shadow transition-all ${idx === 1 ? 'bg-[#E06D2D] hover:bg-[#E06D2D] text-white' : 'bg-white/10 hover:bg-white/15 text-white'}`}
                  >
                    خرید و فعال‌سازی اشتراک
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* OWNER ADMIN PANEL TAB */}
        {activeTab === 'admin' && currentUser?.role === 'owner' && (
          <div className="space-y-8 py-4">
            <div className="bg-[#2B3A42] p-8 rounded-3xl border border-white/10 shadow-xl flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#E06D2D]/20 text-[#2B3A42] border border-[#E06D2D]/30">
                  مدیریت کل سیستم بازار شاداب
                </span>
                <h2 className="text-2xl font-extrabold text-white mt-2">پنل مدیریت صنف و کاربران</h2>
                <p className="text-xs text-[#F4F5F6]/70 mt-1">مدیریت کاربران، تایید فیش‌های اشتراک و نظارت بر انبارها</p>
              </div>
              <button 
                onClick={fetchAdminData}
                className="bg-white/10 hover:bg-white/15 text-white px-4 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2 transition-all"
              >
                <RefreshCw className="w-4 h-4" />
                بارگذاری مجدد داده‌ها
              </button>
            </div>

            {/* Users Management */}
            <div className="bg-[#2B3A42] p-6 rounded-3xl border border-white/10 shadow-xl space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-[#E06D2D]" />
                لیست کاربران و حجره‌داران صنف ({adminUsers.length})
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-start text-xs text-neutral-200">
                  <thead className="bg-white/5 text-[#F4F5F6]/70 border-b border-white/10">
                    <tr>
                      <th className="p-3 text-start">نام کاربر</th>
                      <th className="p-3 text-start">ایمیل</th>
                      <th className="p-3 text-start">شرکت / حجره</th>
                      <th className="p-3 text-start">وضعیت حساب</th>
                      <th className="p-3 text-start">وضعیت اشتراک</th>
                      <th className="p-3 text-start">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {adminUsers.map((u) => (
                      <tr key={u.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-3 font-semibold text-white">{u.name}</td>
                        <td className="p-3 text-[#F4F5F6]/70">{u.email}</td>
                        <td className="p-3">{u.company_name || 'ثبت‌نشده'}</td>
                        <td className="p-3">
                          <span className={`px-2.5 py-0.5 rounded-full font-medium ${u.status === 'active' ? 'bg-[#E06D2D]/20 text-[#2B3A42]' : 'bg-[#E06D2D]/20 text-[#2B3A42]'}`}>
                            {u.status === 'active' ? 'فعال' : 'معلق'}
                          </span>
                        </td>
                        <td className="p-3">
                          {u.plan ? (
                            <span className="text-[#E06D2D] font-medium">{u.plan.name} ({u.plan.status})</span>
                          ) : (
                            <span className="text-[#F4F5F6]/50">بدون اشتراک</span>
                          )}
                        </td>
                        <td className="p-3 flex items-center gap-2">
                          <button
                            onClick={async () => {
                              const newStatus = u.status === 'active' ? 'suspended' : 'active';
                              await auth.setUserStatus(u.id, newStatus);
                              fetchAdminData();
                              showToast('وضعیت کاربر تغییر یافت.');
                            }}
                            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${u.status === 'active' ? 'bg-[#E06D2D]/20 text-[#2B3A42] hover:bg-[#E06D2D]/30' : 'bg-[#E06D2D]/20 text-[#2B3A42] hover:bg-[#E06D2D]/30'}`}
                          >
                            {u.status === 'active' ? 'تعلیق' : 'فعال‌سازی'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Plan Requests Management */}
            <div className="bg-[#2B3A42] p-6 rounded-3xl border border-white/10 shadow-xl space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-[#E06D2D]" />
                درخواست‌های خرید اشتراک ({adminPurchases.length})
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-start text-xs text-neutral-200">
                  <thead className="bg-white/5 text-[#F4F5F6]/70 border-b border-white/10">
                    <tr>
                      <th className="p-3 text-start">متقاضی</th>
                      <th className="p-3 text-start">نام اشتراک</th>
                      <th className="p-3 text-start">مبلغ</th>
                      <th className="p-3 text-start">وضعیت</th>
                      <th className="p-3 text-start">عملیات مدیریت</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {adminPurchases.map((req) => (
                      <tr key={req.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-3 font-semibold text-white">{req.user_name}</td>
                        <td className="p-3">{req.plan_name}</td>
                        <td className="p-3 text-[#E06D2D] font-bold">{(req.amount ?? 0).toLocaleString()} تومان</td>
                        <td className="p-3">
                          <span className={`px-2.5 py-0.5 rounded-full font-medium ${req.status === 'approved' ? 'bg-[#E06D2D]/20 text-[#2B3A42]' : req.status === 'rejected' ? 'bg-[#E06D2D]/20 text-[#2B3A42]' : 'bg-[#E06D2D]/20 text-[#2B3A42]'}`}>
                            {req.status === 'approved' ? 'تاییدشده' : req.status === 'rejected' ? 'ردشده' : 'در انتظار تأیید مدیر'}
                          </span>
                        </td>
                        <td className="p-3 flex items-center gap-2">
                          {req.status === 'pending' && (
                            <>
                              <button
                                onClick={async () => {
                                  await auth.reviewPurchase(req.id, 'approved', 'تایید مدیریت صنف');
                                  fetchAdminData();
                                  showToast('اشتراک تایید و فعال شد.');
                                }}
                                className="bg-[#E06D2D]/20 text-[#2B3A42] hover:bg-[#E06D2D]/30 px-3 py-1 rounded-lg font-medium"
                              >
                                تایید
                              </button>
                              <button
                                onClick={async () => {
                                  await auth.reviewPurchase(req.id, 'rejected', 'اطلاعات پرداخت معتبر نمی‌باشد');
                                  fetchAdminData();
                                  showToast('درخواست رد شد.');
                                }}
                                className="bg-[#E06D2D]/20 text-[#2B3A42] hover:bg-[#E06D2D]/30 px-3 py-1 rounded-lg font-medium"
                              >
                                رد
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-[#2B3A42] border-t border-white/10 py-8 px-4 sm:px-6 lg:px-8 mt-12 text-center text-xs text-[#F4F5F6]/60 space-y-2">
        <p>بازار آهن و فولاد شاداب تهران — مرکز تخصصی مبادلات آهن‌آلات، میلگرد و ورق صنعتی</p>
        <p>© تمامی حقوق برای سامانه شاداب محفوظ است.</p>
      </footer>

      {/* AUTH MODAL */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#2B3A42] w-full max-w-md rounded-3xl border border-white/15 p-8 shadow-2xl relative space-y-6">
            <button 
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-6 left-6 text-[#F4F5F6]/60 hover:text-white"
            >
              <XCircle className="w-6 h-6" />
            </button>

            <div className="text-center space-y-2">
              <h3 className="text-xl font-bold text-white">
                {authMode === 'login' ? 'ورود به بازار آهن شاداب' : 'ثبت‌نام در صنف فولاد'}
              </h3>
              <p className="text-xs text-[#F4F5F6]/70">
                {authMode === 'login' ? 'اطلاعات کاربری خود را وارد کنید' : 'حساب کاربری جدید برای حجره‌داران و خریداران'}
              </p>
            </div>

            <div className="flex bg-white/5 p-1 rounded-xl">
              <button
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${authMode === 'login' ? 'bg-[#E06D2D] text-white' : 'text-[#F4F5F6]/70 hover:text-white'}`}
              >
                ورود
              </button>
              <button
                onClick={() => setAuthMode('register')}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${authMode === 'register' ? 'bg-[#E06D2D] text-white' : 'text-[#F4F5F6]/70 hover:text-white'}`}
              >
                ثبت‌نام
              </button>
            </div>

            {authError && (
              <div className="p-3 bg-[#E06D2D]/20 text-[#2B3A42] border border-[#E06D2D]/30 rounded-xl text-xs">
                {authError}
              </div>
            )}

            {authMode === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1.5">ایمیل:</label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="example@shadab-steel.ir"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#F4F5F6]/40 focus:outline-none focus:border-[#E06D2D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1.5">رمز عبور:</label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#F4F5F6]/40 focus:outline-none focus:border-[#E06D2D]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full bg-[#E06D2D] hover:bg-[#E06D2D] text-white py-3 rounded-xl font-bold text-sm shadow-lg transition-all disabled:opacity-50"
                >
                  {authLoading ? 'در حال بررسی...' : 'ورود به حساب'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">نام و نام خانوادگی:</label>
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="نام و نام خانوادگی"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#F4F5F6]/40 focus:outline-none focus:border-[#E06D2D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">ایمیل:</label>
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="example@shadab-steel.ir"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#F4F5F6]/40 focus:outline-none focus:border-[#E06D2D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">رمز عبور:</label>
                  <input
                    type="password"
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#F4F5F6]/40 focus:outline-none focus:border-[#E06D2D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">نام شرکت یا حجره:</label>
                  <input
                    type="text"
                    required
                    value={regCompany}
                    onChange={(e) => setRegCompany(e.target.value)}
                    placeholder="آهن‌آلات پایتخت"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#F4F5F6]/40 focus:outline-none focus:border-[#E06D2D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">شماره تماس همراه:</label>
                  <input
                    type="text"
                    required
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="09123456789"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#F4F5F6]/40 focus:outline-none focus:border-[#E06D2D]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full bg-[#E06D2D] hover:bg-[#E06D2D] text-white py-3 rounded-xl font-bold text-sm shadow-lg transition-all disabled:opacity-50"
                >
                  {authLoading ? 'در حال ثبت‌نام...' : 'تکمیل ثبت‌نام و عضویت'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* PROFILE MODAL */}
      {profileModalOpen && currentUser && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#2B3A42] w-full max-w-md rounded-3xl border border-white/15 p-8 shadow-2xl relative space-y-6">
            <button 
              onClick={() => setProfileModalOpen(false)}
              className="absolute top-6 left-6 text-[#F4F5F6]/60 hover:text-white"
            >
              <XCircle className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-[#E06D2D] flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                {currentUser.name?.[0] || 'ک'}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{currentUser.name}</h3>
                <p className="text-xs text-[#E06D2D]">{currentUser.role === 'owner' ? 'مدیر کل بازار آهن شاداب' : 'عضو صنف فولاد'}</p>
                <p className="text-xs text-[#F4F5F6]/60 mt-0.5">{currentUser.email}</p>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10 text-xs text-neutral-200">
              <div className="flex justify-between">
                <span className="text-[#F4F5F6]/60">نام شرکت / حجره:</span>
                <span className="font-semibold text-white">{currentUser.company_name || currentUser.profile?.company_name || 'ثبت‌نشده'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#F4F5F6]/60">شماره تماس:</span>
                <span className="font-semibold text-white">{currentUser.phone || currentUser.profile?.phone || 'ثبت‌نشده'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#F4F5F6]/60">وضعیت حساب:</span>
                <span className="text-[#E06D2D] font-semibold">فعال و تاییدشده</span>
              </div>
            </div>

            <div className="pt-4 flex gap-4">
              <button
                onClick={handleLogout}
                className="flex-1 bg-[#E06D2D]/20 hover:bg-[#E06D2D]/30 text-[#2B3A42] py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all border border-[#E06D2D]/30"
              >
                <LogOut className="w-4 h-4" />
                خروج از حساب
              </button>
              <button
                onClick={() => setProfileModalOpen(false)}
                className="flex-1 bg-white/10 hover:bg-white/15 text-white py-3 rounded-xl font-bold text-xs transition-all"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CREATE PRODUCT MODAL */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#2B3A42] w-full max-w-lg rounded-3xl border border-white/15 p-8 shadow-2xl relative space-y-6 max-h-[90dvh] overflow-y-auto">
            <button 
              onClick={() => setProductModalOpen(false)}
              className="absolute top-6 left-6 text-[#F4F5F6]/60 hover:text-white"
            >
              <XCircle className="w-6 h-6" />
            </button>

            <div>
              <h3 className="text-xl font-bold text-white">ثبت محصول جدید در انبار بازار</h3>
              <p className="text-xs text-[#F4F5F6]/70 mt-1">مشخصات مقطع فولادی و قیمت لحظه‌ای را وارد کنید</p>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">نام محصول:</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="میلگرد ۱۶ ذوب‌آهن"
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#F4F5F6]/40 focus:outline-none focus:border-[#E06D2D]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">دسته‌بندی:</label>
                  <select name="category" className="w-full bg-[#2B3A42] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E06D2D]">
                    <option value="میلگرد">میلگرد</option>
                    <option value="ورق">ورق</option>
                    <option value="لوله">لوله</option>
                    <option value="نبشی و ناودانی">نبشی و ناودانی</option>
                    <option value="آلیاژ">آلیاژ</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">کارگاه عرضه‌کننده:</label>
                  <select name="workshop_id" className="w-full bg-[#2B3A42] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E06D2D]">
                    {WORKSHOPS_DATA.map(w => (
                      <option key={w.id} value={w.id}>{w.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">قیمت (تومان):</label>
                  <input
                    type="number"
                    name="price_per_kg"
                    required
                    placeholder="32500"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#F4F5F6]/40 focus:outline-none focus:border-[#E06D2D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">واحد فروش:</label>
                  <select name="unit" className="w-full bg-[#2B3A42] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E06D2D]">
                    <option value="کیلوگرم">کیلوگرم</option>
                    <option value="شاخه">شاخه</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">گرید / استاندارد:</label>
                  <input
                    type="text"
                    name="grade"
                    required
                    placeholder="A3 یا ST37"
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-[#F4F5F6]/40 focus:outline-none focus:border-[#E06D2D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">وضعیت انبار:</label>
                  <select name="status" className="w-full bg-[#2B3A42] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E06D2D]">
                    <option value="موجود در انبار">موجود در انبار</option>
                    <option value="استعلامی">استعلامی</option>
                    <option value="تکمیل ظرفیت">تکمیل ظرفیت</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#E06D2D] hover:bg-[#E06D2D] text-white py-3 rounded-xl font-bold text-sm shadow-lg transition-all"
              >
                ثبت و انتشار در نرخ‌نامه بازار
              </button>
            </form>
          </div>
        </div>
      )}

      {/* CHECKOUT ORDER MODAL */}
      {checkoutModalOpen && selectedProductForOrder && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#2B3A42] w-full max-w-md rounded-3xl border border-white/15 p-8 shadow-2xl relative space-y-6">
            <button 
              onClick={() => setCheckoutModalOpen(false)}
              className="absolute top-6 left-6 text-[#F4F5F6]/60 hover:text-white"
            >
              <XCircle className="w-6 h-6" />
            </button>

            <div>
              <span className="text-xs bg-[#E06D2D]/20 text-[#2B3A42] px-3 py-1 rounded-full font-semibold border border-[#E06D2D]/30">
                ثبت پیش‌فاکتور سفارش
              </span>
              <h3 className="text-lg font-bold text-white mt-2">{selectedProductForOrder.name}</h3>
              <p className="text-xs text-[#F4F5F6]/70 mt-1">عرضه‌کننده: {selectedProductForOrder.workshop_name}</p>
            </div>

            <form onSubmit={handleOrderSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#F4F5F6]/80 mb-1">
                  مقدار درخواستی ({selectedProductForOrder.unit}):
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={orderQuantity}
                  onChange={(e) => setOrderQuantity(Number(e.target.value))}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E06D2D]"
                />
              </div>

              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#F4F5F6]/70">قیمت هر {selectedProductForOrder.unit}:</span>
                  <span className="font-bold text-white">{(selectedProductForOrder.price_per_kg ?? 0).toLocaleString()} تومان</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-white/10 text-sm font-extrabold">
                  <span className="text-[#E06D2D]">مبلغ کل پیش‌فاکتور:</span>
                  <span className="text-[#E06D2D]">{(orderQuantity * selectedProductForOrder.price_per_kg).toLocaleString()} تومان</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#E06D2D] hover:bg-[#E06D2D] text-white py-3 rounded-xl font-bold text-sm shadow-lg transition-all"
              >
                تایید نهایی و ارسال سفارش به کارگاه
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
