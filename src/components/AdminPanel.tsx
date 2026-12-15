import React, { useState, useEffect } from 'react';
import { auth, db } from '../lib/db-local';
import { 
  Users, ShoppingBag, FileText, CheckCircle2, Clock, XCircle, 
  RotateCcw, ShieldCheck, Search, Plus, Trash2, Edit, Check 
} from 'lucide-react';

interface AdminPanelProps {
  onClose: () => void;
}

export function AdminPanel({ onClose }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'orders' | 'users' | 'content' | 'purchases'>('orders');
  const [orders, setOrders] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [purchases, setPurchases] = useState<any[]>([]);
  const [contentItems, setContentItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // New Content Form State
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newStatus, setNewStatus] = useState<'draft' | 'published'>('published');
  const [savingContent, setSavingContent] = useState(false);

  useEffect(() => {
    loadAdminData();
  }, [activeTab]);

  async function loadAdminData() {
    setLoading(true);
    try {
      if (activeTab === 'orders') {
        const res = await db.query('order_items', { order: { field: 'created_at', dir: 'desc' } });
        setOrders(res.rows);
      } else if (activeTab === 'users') {
        const uList = await auth.listUsers(searchQuery);
        setUsers(uList);
      } else if (activeTab === 'purchases') {
        const pList = await auth.listPurchases();
        setPurchases(pList);
      } else if (activeTab === 'content') {
        const cList = await auth.listContent();
        setContentItems(cList);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      await db.update('order_items', orderId, { status: newStatus });
      loadAdminData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleReviewPurchase = async (purchaseId: string, status: 'approved' | 'rejected') => {
    const note = status === 'rejected' ? prompt('دلیل رد درخواست پلن را وارد کنید (حداقل ۱۰ کاراکتر):') : 'تأیید شد';
    if (status === 'rejected' && (!note || note.length < 10)) {
      alert('لطفاً دلیل رد را حداقل با ۱۰ کاراکتر وارد کنید.');
      return;
    }
    try {
      await auth.reviewPurchase(purchaseId, status, note || 'تأیید مدیر');
      loadAdminData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleUserStatus = async (userId: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'active' ? 'suspended' : 'active';
    try {
      await auth.setUserStatus(userId, nextStatus);
      loadAdminData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateContent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;
    setSavingContent(true);
    try {
      await auth.saveContent({
        kind: 'text',
        title: newTitle,
        body: newBody,
        status: newStatus,
      });
      setNewTitle('');
      setNewBody('');
      loadAdminData();
    } catch (err) {
      console.error(err);
    } finally {
      setSavingContent(false);
    }
  };

  const handleDeleteContent = async (id: string) => {
    if (!confirm('آیا از حذف این محتوا اطمینان دارید؟')) return;
    try {
      await auth.deleteContent(id);
      loadAdminData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#2B3A42] text-white p-4 sm:p-8" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <span className="px-3 py-1 bg-[#E06D2D]/20 text-[#E06D2D] rounded-full text-xs font-bold">
              پنل مدیریت اختصاصی Sorkh Owner
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              مدیریت بازار آهن تیمچه آهن
            </h1>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold transition-all"
          >
            بازگشت به بازار اصلی ←
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === 'orders' ? 'bg-[#E06D2D] text-white shadow-lg' : 'bg-white/5 text-neutral-300 hover:bg-white/10'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>مدیریت سفارشات</span>
          </button>
          <button
            onClick={() => setActiveTab('purchases')}
            className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === 'purchases' ? 'bg-[#E06D2D] text-white shadow-lg' : 'bg-white/5 text-neutral-300 hover:bg-white/10'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>درخواست‌های پلن اشتراک</span>
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === 'users' ? 'bg-[#E06D2D] text-white shadow-lg' : 'bg-white/5 text-neutral-300 hover:bg-white/10'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>کاربران و حجره‌داران</span>
          </button>
          <button
            onClick={() => setActiveTab('content')}
            className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
              activeTab === 'content' ? 'bg-[#E06D2D] text-white shadow-lg' : 'bg-white/5 text-neutral-300 hover:bg-white/10'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>مدیریت محتوا و اطلاعیه‌ها</span>
          </button>
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="py-20 text-center text-neutral-400">در حال بارگذاری اطلاعات پنل…</div>
        ) : (
          <div className="space-y-6">
            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold">فهرست سفارشات و استعلام‌های ثبت‌شده</h2>
                {orders.length === 0 ? (
                  <div className="p-8 bg-white/5 rounded-2xl text-center text-neutral-400">
                    هنوز سفارشی ثبت نشده است.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-right text-xs">
                      <thead className="bg-white/5 text-neutral-400 uppercase">
                        <tr>
                          <th className="p-4">کالا</th>
                          <th className="p-4">حجره</th>
                          <th className="p-4">خریدار</th>
                          <th className="p-4">مقدار</th>
                          <th className="p-4">مبلغ کل (تومان)</th>
                          <th className="p-4">وضعیت</th>
                          <th className="p-4">تغییر وضعیت / عملیات</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {orders.map((o) => (
                          <tr key={o.id} className="hover:bg-white/5">
                            <td className="p-4 font-bold text-white">{o.product_name}</td>
                            <td className="p-4 text-neutral-300">{o.workshop_name}</td>
                            <td className="p-4">
                              <div className="font-bold">{o.buyer_name}</div>
                              <div className="text-[10px] text-neutral-400">{o.buyer_phone}</div>
                            </td>
                            <td className="p-4 font-bold">{(o.quantity ?? 0).toLocaleString('fa-IR')}</td>
                            <td className="p-4 text-[#E06D2D] font-extrabold">{o.total_price?.toLocaleString('fa-IR')}</td>
                            <td className="p-4">
                              <span
                                className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                  o.status === 'تکمیل‌شده'
                                    ? 'bg-emerald-500/20 text-emerald-400'
                                    : o.status === 'لغو شده'
                                    ? 'bg-red-500/20 text-red-400'
                                    : o.status === 'مرجوعی'
                                    ? 'bg-amber-500/20 text-amber-400'
                                    : 'bg-sky-500/20 text-sky-400'
                                }`}
                              >
                                {o.status}
                              </span>
                            </td>
                            <td className="p-4 flex items-center gap-1.5 flex-wrap">
                              <button
                                onClick={() => handleUpdateOrderStatus(o.id, 'تکمیل‌شده')}
                                className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[10px]"
                              >
                                تکمیل
                              </button>
                              <button
                                onClick={() => handleUpdateOrderStatus(o.id, 'لغو شده')}
                                className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-[10px]"
                              >
                                لغو
                              </button>
                              <button
                                onClick={() => handleUpdateOrderStatus(o.id, 'مرجوعی')}
                                className="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded text-[10px]"
                              >
                                مرجوعی
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* PURCHASES TAB */}
            {activeTab === 'purchases' && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold">درخواست‌های خرید پلن اشتراک کاربران</h2>
                {purchases.length === 0 ? (
                  <div className="p-8 bg-white/5 rounded-2xl text-center text-neutral-400">
                    هیچ درخواست پلنی ثبت نشده است.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-right text-xs">
                      <thead className="bg-white/5 text-neutral-400 uppercase">
                        <tr>
                          <th className="p-4">کاربر / متقاضی</th>
                          <th className="p-4">نام پلن</th>
                          <th className="p-4">مبلغ (تومان)</th>
                          <th className="p-4">وضعیت</th>
                          <th className="p-4">یادداشت مدیر</th>
                          <th className="p-4">اقدام</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {purchases.map((p) => (
                          <tr key={p.id} className="hover:bg-white/5">
                            <td className="p-4 font-bold text-white">{p.user_name}</td>
                            <td className="p-4 text-[#E06D2D] font-bold">{p.plan_name}</td>
                            <td className="p-4">{p.amount?.toLocaleString('fa-IR')}</td>
                            <td className="p-4">
                              <span
                                className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                  p.status === 'approved'
                                    ? 'bg-emerald-500/20 text-emerald-400'
                                    : p.status === 'rejected'
                                    ? 'bg-red-500/20 text-red-400'
                                    : 'bg-amber-500/20 text-amber-400'
                                }`}
                              >
                                {p.status === 'approved' ? 'تأیید شده' : p.status === 'rejected' ? 'رد شده' : 'در انتظار تأیید'}
                              </span>
                            </td>
                            <td className="p-4 text-neutral-300">{p.note || '—'}</td>
                            <td className="p-4 flex items-center gap-2">
                              {p.status === 'pending' && (
                                <>
                                  <button
                                    onClick={() => handleReviewPurchase(p.id, 'approved')}
                                    className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-[10px]"
                                  >
                                    تأیید
                                  </button>
                                  <button
                                    onClick={() => handleReviewPurchase(p.id, 'rejected')}
                                    className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-[10px]"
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
                )}
              </div>
            )}

            {/* USERS TAB */}
            {activeTab === 'users' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold">فهرست کاربران و وضعیت اشتراک</h2>
                </div>
                {users.length === 0 ? (
                  <div className="p-8 bg-white/5 rounded-2xl text-center text-neutral-400">
                    کاربری ثبت‌نام نکرده است.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-right text-xs">
                      <thead className="bg-white/5 text-neutral-400 uppercase">
                        <tr>
                          <th className="p-4">نام</th>
                          <th className="p-4">ایمیل</th>
                          <th className="p-4">شماره تماس</th>
                          <th className="p-4">نقش</th>
                          <th className="p-4">پلن فعال</th>
                          <th className="p-4">وضعیت حساب</th>
                          <th className="p-4">عملیات</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {users.map((u) => (
                          <tr key={u.id} className="hover:bg-white/5">
                            <td className="p-4 font-bold text-white">{u.name}</td>
                            <td className="p-4 text-neutral-300">{u.email}</td>
                            <td className="p-4 text-neutral-300">{u.phone || '—'}</td>
                            <td className="p-4">
                              <span className="px-2 py-0.5 bg-white/10 rounded text-[10px]">
                                {u.role === 'owner' ? 'مدیر ارشد' : 'عضو / حجره‌دار'}
                              </span>
                            </td>
                            <td className="p-4 text-[#E06D2D] font-bold">
                              {u.plan ? `${u.plan.name} (${u.plan.status === 'approved' ? 'تأییدشده' : 'در انتظار'})` : 'بدون پلن'}
                            </td>
                            <td className="p-4">
                              <span
                                className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                  u.status === 'suspended' ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'
                                }`}
                              >
                                {u.status === 'suspended' ? 'مسدود شده' : 'فعال'}
                              </span>
                            </td>
                            <td className="p-4">
                              {u.role !== 'owner' && (
                                <button
                                  onClick={() => handleToggleUserStatus(u.id, u.status)}
                                  className={`px-3 py-1 rounded text-[10px] font-bold ${
                                    u.status === 'suspended' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
                                  }`}
                                >
                                  {u.status === 'suspended' ? 'فعال‌سازی' : 'مسدود کردن'}
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* CONTENT TAB */}
            {activeTab === 'content' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white/5 p-6 rounded-3xl border border-white/10 space-y-4">
                  <h3 className="text-base font-bold text-white">افزودن محتوا / اطلاعیه جدید</h3>
                  <form onSubmit={handleCreateContent} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs text-neutral-300">عنوان:</label>
                      <input
                        type="text"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder="مثال: نرخ جدید میلگرد ذوب‌آهن"
                        className="w-full px-4 py-2.5 bg-black/30 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E06D2D]"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-neutral-300">متن محتوا:</label>
                      <textarea
                        rows={4}
                        value={newBody}
                        onChange={(e) => setNewBody(e.target.value)}
                        placeholder="جزئیات اطلاعیه بازار..."
                        className="w-full px-4 py-2.5 bg-black/30 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E06D2D]"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-neutral-300">وضعیت انتشار:</label>
                      <select
                        value={newStatus}
                        onChange={(e: any) => setNewStatus(e.target.value)}
                        className="w-full px-4 py-2.5 bg-black/30 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-[#E06D2D]"
                      >
                        <option value="published">منتشر شده</option>
                        <option value="draft">پیش‌نویس</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      disabled={savingContent}
                      className="w-full py-3 bg-[#E06D2D] hover:bg-[#c95a20] text-white rounded-xl text-xs font-bold transition-all shadow-md"
                    >
                      {savingContent ? 'در حال ذخیره…' : 'ذخیره و انتشار محتوا'}
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-2 space-y-4">
                  <h3 className="text-base font-bold text-white">لیست محتوا و اطلاعیه‌های ثبت‌شده</h3>
                  {contentItems.length === 0 ? (
                    <div className="p-8 bg-white/5 rounded-2xl text-center text-neutral-400">
                      محتوایی ثبت نشده است.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {contentItems.map((c) => (
                        <div key={c.id} className="p-4 bg-white/5 rounded-2xl border border-white/10 flex items-start justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-white text-sm">{c.title}</h4>
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${c.status === 'published' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-neutral-500/20 text-neutral-400'}`}>
                                {c.status === 'published' ? 'منتشرشده' : 'پیش‌نویس'}
                              </span>
                            </div>
                            <p className="text-xs text-neutral-300 leading-relaxed">{c.body}</p>
                          </div>
                          <button
                            onClick={() => handleDeleteContent(c.id)}
                            className="p-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl transition-all"
                            title="حذف"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
