import React, { useState, useEffect } from 'react';
import { auth, db } from '../lib/db-local';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Shield, Users, CreditCard, FileText, CheckCircle, XCircle, Search, RefreshCw, AlertCircle } from 'lucide-react';

export function AdminPanel() {
  const [activeTab, setActiveTab] = useState<'users' | 'purchases' | 'content'>('users');
  const [users, setUsers] = useState<any[]>([]);
  const [purchases, setPurchases] = useState<any[]>([]);
  const [contentList, setContentList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState<string | null>(null);

  // New content form
  const [showContentModal, setShowContentModal] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [contentType, setContentType] = useState<'text' | 'image' | 'video'>('text');
  const [contentStatus, setContentStatus] = useState<'draft' | 'published'>('published');
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loadAdminData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [uList, pList, cList] = await Promise.all([
        auth.listUsers(searchQuery),
        auth.listPurchases(),
        auth.listContent()
      ]);
      setUsers(uList || []);
      setPurchases(pList || []);
      setContentList(cList || []);
    } catch (err: any) {
      setError(err?.message || 'خطا در بارگذاری اطلاعات مدیریت');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, [searchQuery]);

  const handleToggleStatus = async (userId: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'active' ? 'suspended' : 'active';
    try {
      await auth.setUserStatus(userId, nextStatus);
      loadAdminData();
    } catch (err: any) {
      alert(err?.message || 'خطا در تغییر وضعیت کاربر');
    }
  };

  const handleReviewPurchase = async (purchaseId: string, status: 'approved' | 'rejected') => {
    let note = '';
    if (status === 'rejected') {
      const inputNote = prompt('دلیل رد درخواست (حداقل ۱۰ کاراکتر):');
      if (!inputNote || inputNote.trim().length < 10) {
        alert('لطفاً دلیل رد درخواست را با حداقل ۱۰ کاراکتر وارد کنید.');
        return;
      }
      note = inputNote.trim();
    }
    try {
      await auth.reviewPurchase(purchaseId, status, note);
      loadAdminData();
    } catch (err: any) {
      alert(err?.message || 'خطا در بررسی درخواست پلن');
    }
  };

  const handleSaveContent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      alert('عنوان و متن محتوا الزامی است.');
      return;
    }
    setSubmitting(true);
    try {
      let mediaPath = '';
      if (mediaFile) {
        const uploaded = await auth.uploadMedia(mediaFile);
        mediaPath = uploaded.path;
      }
      await auth.saveContent({
        kind: contentType,
        title,
        body,
        mediaPath,
        status: contentStatus
      });
      setShowContentModal(false);
      setTitle('');
      setBody('');
      setMediaFile(null);
      loadAdminData();
    } catch (err: any) {
      alert(err?.message || 'خطا در ذخیره محتوا');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteContent = async (id: string) => {
    if (!confirm('آیا از حذف این محتوا اطمینان دارید؟')) return;
    try {
      await auth.deleteContent(id);
      loadAdminData();
    } catch (err: any) {
      alert(err?.message || 'خطا در حذف محتوا');
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="پنل مدیریت مدیر سیستم"
        description="مدیریت کاربران، تأیید درخواست‌های خرید اشتراک و انتشار محتوای پلتفرم"
        action={
          <Button variant="outline" size="sm" onClick={loadAdminData}>
            <RefreshCw className="w-4 h-4 ms-2" />
            بروزرسانی
          </Button>
        }
      />

      {error && (
        <div className="p-4 rounded-xl bg-red-950/40 border border-red-800 text-red-200 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-white/10 gap-2">
        <button
          onClick={() => setActiveTab('users')}
          className={`px-5 py-3 font-medium rounded-t-lg transition-colors flex items-center gap-2 ${
            activeTab === 'users' ? 'bg-[#E06D2D] text-white shadow' : 'text-slate-300 hover:text-white hover:bg-white/5'
          }`}
        >
          <Users className="w-4 h-4" />
          کاربران ({users.length})
        </button>
        <button
          onClick={() => setActiveTab('purchases')}
          className={`px-5 py-3 font-medium rounded-t-lg transition-colors flex items-center gap-2 ${
            activeTab === 'purchases' ? 'bg-[#E06D2D] text-white shadow' : 'text-slate-300 hover:text-white hover:bg-white/5'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          درخواست‌های خرید ({purchases.filter(p => p.status === 'pending').length} در انتظار)
        </button>
        <button
          onClick={() => setActiveTab('content')}
          className={`px-5 py-3 font-medium rounded-t-lg transition-colors flex items-center gap-2 ${
            activeTab === 'content' ? 'bg-[#E06D2D] text-white shadow' : 'text-slate-300 hover:text-white hover:bg-white/5'
          }`}
        >
          <FileText className="w-4 h-4" />
          محتوا و مقالات ({contentList.length})
        </button>
      </div>

      {/* Users Tab */}
      {activeTab === 'users' && (
        <Card className="p-6 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between gap-4 items-center">
            <div className="relative w-full sm:w-80">
              <Search className="absolute start-3 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="جستجو در نام یا ایمیل کاربران..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-[#2B3A42] border border-white/10 rounded-lg ps-10 pe-4 py-2 text-sm text-white focus:outline-none focus:border-[#E06D2D]"
              />
            </div>
          </div>

          {loading ? (
            <div className="py-12 text-center text-slate-400">در حال بارگذاری لیست کاربران...</div>
          ) : users.length === 0 ? (
            <div className="py-12 text-center text-slate-400">کاربری یافت نشد.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400 text-xs">
                    <th className="py-3 px-4 text-start">کاربر</th>
                    <th className="py-3 px-4 text-start">نقش</th>
                    <th className="py-3 px-4 text-start">وضعیت حساب</th>
                    <th className="py-3 px-4 text-start">آخرین پلن</th>
                    <th className="py-3 px-4 text-start">تاریخ ثبت‌نام</th>
                    <th className="py-3 px-4 text-end">عملیات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm">
                  {users.map(u => (
                    <tr key={u.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-white">{u.name}</div>
                        <div className="text-xs text-slate-400">{u.email}</div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant={u.role === 'owner' ? 'accent' : 'outline'}>
                          {u.role === 'owner' ? 'مدیر ارشد' : 'عضو'}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant={u.status === 'active' ? 'success' : 'destructive'}>
                          {u.status === 'active' ? 'فعال' : 'مسدود'}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        {u.plan ? (
                          <div className="text-xs">
                            <span className="font-medium text-white">{u.plan.name}</span>
                            <span className="ms-2 text-slate-400">
                              ({u.plan.status === 'approved' ? 'تأییدشده' : u.plan.status === 'pending' ? 'در انتظار' : 'ردشده'})
                            </span>
                          </div>
                        ) : (
                          <span className="text-slate-500 text-xs">بدون پلن</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-300">
                        {u.created_at ? new Date(u.created_at).toLocaleDateString('fa-IR') : '—'}
                      </td>
                      <td className="py-3 px-4 text-end">
                        {u.role !== 'owner' && (
                          <Button
                            variant={u.status === 'active' ? 'destructive' : 'outline'}
                            size="sm"
                            onClick={() => handleToggleStatus(u.id, u.status)}
                          >
                            {u.status === 'active' ? 'مسدودسازی' : 'فعال‌سازی'}
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}

      {/* Purchases Tab */}
      {activeTab === 'purchases' && (
        <Card className="p-6 space-y-4">
          <div className="font-semibold text-white text-lg">درخواست‌های خرید پلن اشتراکی</div>
          {loading ? (
            <div className="py-12 text-center text-slate-400">در حال بارگذاری درخواست‌ها...</div>
          ) : purchases.length === 0 ? (
            <div className="py-12 text-center text-slate-400">درخواست خریدی ثبت نشده است.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400 text-xs">
                    <th className="py-3 px-4 text-start">خریدکننده</th>
                    <th className="py-3 px-4 text-start">عنوان پلن</th>
                    <th className="py-3 px-4 text-start">مبلغ (تومان)</th>
                    <th className="py-3 px-4 text-start">وضعیت</th>
                    <th className="py-3 px-4 text-start">تاریخ ثبت</th>
                    <th className="py-3 px-4 text-end">بررسی مدیر</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm">
                  {purchases.map(p => (
                    <tr key={p.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-white">{p.user_name || 'کاربر'}</div>
                      </td>
                      <td className="py-3 px-4 font-medium text-white">{p.plan_name}</td>
                      <td className="py-3 px-4 text-amber-400 font-semibold">
                        {(p.amount ?? 0).toLocaleString()} {p.currency || 'تومان'}
                      </td>
                      <td className="py-3 px-4">
                        <Badge
                          variant={
                            p.status === 'approved'
                              ? 'success'
                              : p.status === 'rejected'
                              ? 'destructive'
                              : 'warning'
                          }
                        >
                          {p.status === 'approved'
                            ? 'تأییدشده'
                            : p.status === 'rejected'
                            ? 'ردشده'
                            : 'در انتظار تأیید'}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-300">
                        {p.created_at ? new Date(p.created_at).toLocaleDateString('fa-IR') : '—'}
                      </td>
                      <td className="py-3 px-4 text-end">
                        {p.status === 'pending' ? (
                          <div className="flex gap-2 justify-end">
                            <Button
                              variant="accent"
                              size="sm"
                              onClick={() => handleReviewPurchase(p.id, 'approved')}
                            >
                              <CheckCircle className="w-4 h-4 ms-1" />
                              تأیید
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleReviewPurchase(p.id, 'rejected')}
                            >
                              <XCircle className="w-4 h-4 ms-1" />
                              رد
                            </Button>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400">
                            {p.note ? `توضیح: ${p.note}` : 'بررسی شده'}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}

      {/* Content Tab */}
      {activeTab === 'content' && (
        <Card className="p-6 space-y-4">
          <div className="flex justify-between items-center">
            <div className="font-semibold text-white text-lg">مدیریت محتوا و اطلاعیه‌ها</div>
            <Button variant="accent" onClick={() => setShowContentModal(true)}>
              افزودن محتوای جدید
            </Button>
          </div>

          {loading ? (
            <div className="py-12 text-center text-slate-400">در حال بارگذاری محتوا...</div>
          ) : contentList.length === 0 ? (
            <div className="py-12 text-center text-slate-400">محتوایی ثبت نشده است.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {contentList.map(c => (
                <div key={c.id} className="bg-[#2B3A42] border border-white/10 rounded-xl p-5 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <Badge variant={c.status === 'published' ? 'success' : 'outline'}>
                        {c.status === 'published' ? 'منتشرشده' : 'پیش‌نویس'}
                      </Badge>
                      <h3 className="text-white font-semibold text-base mt-2">{c.title}</h3>
                    </div>
                    <Button variant="destructive" size="sm" onClick={() => handleDeleteContent(c.id)}>
                      حذف
                    </Button>
                  </div>
                  <p className="text-slate-300 text-sm line-clamp-3">{c.body}</p>
                  {c.media_url && (
                    <div className="rounded-lg overflow-hidden h-36 bg-black/40">
                      <img src={c.media_url} alt={c.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="text-xs text-slate-400 pt-2 border-t border-white/10 flex justify-between">
                    <span>نوع: {c.kind}</span>
                    <span>{c.created_at ? new Date(c.created_at).toLocaleDateString('fa-IR') : ''}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* Content Modal */}
      {showContentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <Card className="w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-lg font-bold text-white">افزودن محتوا / اطلاعیه جدید</h3>
              <button onClick={() => setShowContentModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            <form onSubmit={handleSaveContent} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-300 mb-1">عنوان محتوا</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full bg-[#1F2B32] border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-[#E06D2D]"
                  placeholder="عنوان جذاب..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-300 mb-1">نوع محتوا</label>
                  <select
                    value={contentType}
                    onChange={e => setContentType(e.target.value as any)}
                    className="w-full bg-[#1F2B32] border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-[#E06D2D]"
                  >
                    <option value="text">متن ساده</option>
                    <option value="image">تصویر</option>
                    <option value="video">ویدیو</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">وضعیت انتشار</label>
                  <select
                    value={contentStatus}
                    onChange={e => setContentStatus(e.target.value as any)}
                    className="w-full bg-[#1F2B32] border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-[#E06D2D]"
                  >
                    <option value="published">انتشار فوری</option>
                    <option value="draft">پیش‌نویس</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">متن کامل</label>
                <textarea
                  required
                  rows={4}
                  value={body}
                  onChange={e => setBody(e.target.value)}
                  className="w-full bg-[#1F2B32] border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-[#E06D2D]"
                  placeholder="جزئیات و متن اطلاعیه..."
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">تصویر / فایل رسانه (اختیاری)</label>
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={e => setMediaFile(e.target.files?.[0] || null)}
                  className="w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#E06D2D] file:text-white hover:file:bg-[#d05d1d]"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <Button variant="outline" type="button" onClick={() => setShowContentModal(false)}>
                  انصراف
                </Button>
                <Button variant="accent" type="submit" disabled={submitting}>
                  {submitting ? 'در حال ذخیره...' : 'ذخیره و انتشار'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
