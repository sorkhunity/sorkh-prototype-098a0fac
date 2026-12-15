import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Bell, ExternalLink, X } from "lucide-react";
import { ORGANIZATION_CATEGORIES, needsQuestions } from "../data/organizations";

type Request = { requester_name?: string; representative_role?: string; work_email?: string; contact?: string; details?: string; needs?: Record<string, string>; id: string; organization_name: string; services: string[]; status: string; requester_seen_status: string; owner_note: string; delivery_url: string | null; created_at: string; revision: number; requester_seen_revision: number; phase: string; due_at: string | null; proposal_state: string; rating: number | null; proposal: { scope: string; price: number; currency: string; dueAt: string; support: string; acceptance: string } | null };
type Package = { id:string; name:string; scope:string; price:number; currency:string; days:number; support:string };
type Message = { id:string;author:string;kind:string;body:string;created_at:string;attachment: {name:string;mime:string;data:string}|null };
type Db = { list: (name: string, query?: object) => Promise<any[]>; insert: (name: string, item: object) => Promise<Request>; update: (name: string, id: string, patch: object) => Promise<unknown> };
function db() { const host = window as unknown as { db?: Db; organizationServicesBridge?: boolean }; if (!host.db || !host.organizationServicesBridge) throw new Error("ثبت درخواست در این نمایش در دسترس نیست؛ لینک منتشرشدهٔ SaaS را باز کنید."); return host.db; }
const labels: Record<string, string> = { pending: "در انتظار تأیید مدیر", approved: "تأیید شد؛ در حال انجام", delivered: "خدمات آماده است", rejected: "درخواست تأیید نشد", expired: "مهلت بررسی به پایان رسید" };

export function OrganizationRequestForm({ categoryId, organizationId }: { categoryId: string; organizationId: string }) {
  const category = ORGANIZATION_CATEGORIES.find((item) => item.id === categoryId);
  const [services, setServices] = useState<string[]>([]);
  const [name, setName] = useState(""); const [contact, setContact] = useState("");
  const [role,setRole]=useState(""); const [email,setEmail]=useState(""); const [needs,setNeeds]=useState<Record<string,string>>({});
  const [packages,setPackages]=useState<Package[]>([]); const [packageId,setPackageId]=useState("");
  useEffect(()=>{ let cancelled=false; void (async()=>{try{const rows=await db().list("organization_packages");if(!cancelled)setPackages(rows);}catch{}})();return()=>{cancelled=true;};},[]);
  const [busy, setBusy] = useState(false); const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<Request | null>(null); const key = useRef("");
  useEffect(() => { setServices([]); setNeeds({}); setPackageId(""); setSubmitted(null); setError(""); key.current = ""; }, [categoryId, organizationId]);
  if (!category) return null;
  const submit = async () => {
    if (busy) return;
    setBusy(true); setError("");
    try {
      if (!key.current) key.current = crypto.randomUUID();
      const result = await db().insert("organization_requests", { clientKey: key.current, categoryId, organizationId, services, requesterName: name, contact, representativeRole:role, workEmail:email, needs, packageId, notificationConsent:{email:false,sms:false} });
      setSubmitted(result);
      window.dispatchEvent(new Event("organization-requests-changed"));
    } catch (err) { setError(err instanceof Error ? err.message : "ثبت درخواست انجام نشد؛ دوباره تلاش کنید."); }
    finally { setBusy(false); }
  };
  return <section className="mt-6 border-t border-border pt-5" aria-label="درخواست خدمات سازمانی">
    <style>{".organization-services-dialog input,.organization-services-dialog textarea,.organization-services-dialog select{color:var(--foreground);background:var(--background)}.organization-services-dialog{width:min(940px,calc(100vw - 2rem));max-width:calc(100vw - 2rem)}.organization-services-dialog .organization-request-submit{background:var(--primary);color:var(--primary-foreground)}"}</style>
    <h4 className="font-semibold">انتخاب خدمات و امکانات</h4>
    {submitted ? <div role="status" className="mt-4 space-y-2"><p className="font-semibold">{labels[submitted.status] || submitted.status}</p><p className="text-sm leading-6">درخواست ذخیره شد؛ نتیجه و لینک تحویل را در «درخواست‌های من» می‌بینید.</p><p className="text-xs break-all">کد پیگیری: {submitted.id}</p></div> : <form className="mt-4 space-y-4" onSubmit={(event) => { event.preventDefault(); void submit(); }}>
      {packages.length ? <fieldset className="space-y-3"><legend className="mb-2 text-sm">بستهٔ خدمات</legend><label className="flex items-center gap-2 text-sm"><input type="radio" name="organization-package" checked={!packageId} onChange={()=>setPackageId("")}/>پیشنهاد اختصاصی پس از نیازسنجی</label>{packages.map(item=><label key={item.id} className="block space-y-1 border-b border-border pb-3 text-sm"><span className="flex items-center gap-2"><input type="radio" name="organization-package" checked={packageId===item.id} onChange={()=>setPackageId(item.id)}/>{item.name}</span><p>{item.scope}</p><p>{(item.price ?? 0).toLocaleString("fa")} {item.currency} · {item.days} روز</p><p>پشتیبانی: {item.support}</p></label>)}</fieldset>:<p className="text-xs leading-6">قیمت و زمان پس از نیازسنجی برای تأیید شما ارسال می‌شود؛ پیش از توافق، اجرا شروع نمی‌شود.</p>}
      <fieldset className="space-y-3"><legend className="mb-2 text-sm">خدمات مورد نیاز</legend>{category.services.map((service) => <label key={service} className="flex items-start gap-2 text-sm leading-6"><input type="checkbox" checked={services.includes(service)} onChange={(event) => setServices((previous) => event.target.checked ? [...previous, service] : previous.filter((item) => item !== service))} className="mt-1 size-4 shrink-0" />{service}</label>)}</fieldset>
      <label className="block text-sm">نام درخواست‌کننده<input required minLength={2} maxLength={120} value={name} onChange={(event) => setName(event.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3" /></label>
      <label className="block text-sm">سمت شما در سازمان<input required minLength={2} maxLength={120} value={role} onChange={e=>setRole(e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3"/></label>
      <label className="block text-sm">ایمیل کاری<input required type="email" dir="ltr" maxLength={200} value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3"/></label>
      {needsQuestions(categoryId).map(question=><label key={question} className="block text-sm">{question}<textarea required maxLength={500} value={needs[question]??""} onChange={e=>setNeeds(values=>({...values,[question]:e.target.value}))} className="mt-2 w-full rounded-lg border border-input bg-background p-3"/></label>)}
      <label className="block text-sm">ایمیل یا شمارهٔ تماس<input required minLength={3} maxLength={200} value={contact} onChange={(event) => setContact(event.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3" /></label>
      <p className="text-xs leading-6 text-muted-foreground">نمایندگی شما باید توسط صاحب SaaS بررسی شود؛ انتخاب سازمان به معنی تأیید هویت یا اتصال به سامانهٔ آن نیست. مهلت بررسی و سپس تحویل، هر مرحله ۳۰ روز است.</p>
      {error && <p role="alert" className="text-sm leading-6">{error}</p>}
      <button type="submit" disabled={busy || !services.length} className="organization-request-submit inline-flex min-h-11 items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50">{busy ? "در حال ثبت…" : "تأیید و ارسال به مدیر"}</button>
    </form>}
  </section>;
}

export function OrganizationRequestNotifications() {
  const [selectedId, setSelectedId] = useState<string | null>(null); const [rows, setRows] = useState<Request[]>([]); const [open, setOpen] = useState(false); const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); const [loaded, setLoaded] = useState(false);
  const dismissed = useRef(new Set<string>()); const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const next = await db().list("organization_requests");
        if (cancelled || !Array.isArray(next)) return;
        setRows(next); setLoaded(true); setError("");
        if (next.some((row) => row.revision !== row.requester_seen_revision && !dismissed.current.has(row.id + row.revision))) setOpen(true);
      } catch { if (!cancelled) setError("دریافت درخواست‌ها انجام نشد؛ لینک منتشرشده را باز کنید یا دوباره تلاش کنید."); }
      finally { if (!cancelled) setLoading(false); }
    };
    void load(); const timer = window.setInterval(() => { if (!document.hidden) void load(); }, 8000);
    window.addEventListener("organization-requests-changed", load);
    return () => { cancelled = true; window.clearInterval(timer); window.removeEventListener("organization-requests-changed", load); };
  }, []);
  useEffect(() => { if (open && dialog.current && !dialog.current.open) dialog.current.showModal(); }, [open]);
  const close = () => { setSelectedId(null); for (const row of rows) dismissed.current.add(row.id + row.revision); setOpen(false); };
  const markSeen = async (row: Request) => {
    try { await db().update("organization_requests", row.id, { action: "seen" }); setRows((previous) => previous.map((item) => item.id === row.id ? { ...item, requester_seen_status: item.status, requester_seen_revision:item.revision } : item)); }
    catch { setError("ثبت مشاهدهٔ اعلان انجام نشد؛ دوباره تلاش کنید."); }
  };
  const selected = rows.find(row => row.id === selectedId);
  const unread = rows.filter((row) => row.revision !== row.requester_seen_revision).length;
  return <><button type="button" onClick={() => { setOpen(true); setLoading(!loaded); }} aria-label="درخواست‌های من" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-current/20 px-3 text-sm"><Bell className="size-4" />درخواست‌های من{unread > 0 && <span>{(unread ?? 0).toLocaleString("fa")}</span>}</button>
    {open && createPortal(<dialog ref={dialog} onCancel={(event) => { event.preventDefault(); close(); }} aria-label="اعلان خدمات سازمانی" className="organization-request-dialog fixed inset-0 m-auto max-h-[85dvh] w-[min(620px,calc(100%-2rem))] overflow-y-auto rounded-lg border border-border bg-background p-5 text-foreground" dir="rtl">
      <style>{".organization-request-dialog{--background:#ffffff;--foreground:#172033;--primary:#6d28d9;--primary-foreground:#ffffff;--border:#d8dee9;--input:#cbd5e1;--muted-foreground:#526075;background:var(--background);color:var(--foreground)}.organization-request-dialog{width:min(620px,calc(100vw - 2rem));max-width:calc(100vw - 2rem);left:0;right:0;margin:auto}.organization-request-dialog :is(h2,h3,h4,p,li,button,label,input,textarea,select){color:var(--foreground)}.organization-request-dialog a{background:var(--primary);color:var(--primary-foreground)}"}</style>
      <div className="flex items-center justify-between gap-3"><h2 className="font-bold">درخواست‌های خدمات سازمانی</h2><button type="button" onClick={close} aria-label="بستن اعلان" className="grid size-11 place-items-center"><X className="size-5" /></button></div>
      {loading && <p role="status" className="py-4">در حال دریافت…</p>}{error && <p role="alert" className="py-4 text-sm">{error}</p>}
      {!error && loaded && !rows.length && <p className="py-8 text-sm">هنوز درخواستی ثبت نکرده‌اید.</p>}
      {selected ? <section aria-label="جزئیات درخواست سازمانی" className="mt-4 space-y-4"><button type="button" onClick={() => setSelectedId(null)} className="min-h-11 underline">بازگشت به درخواست‌ها</button><h3 className="font-semibold">{selected.organization_name}</h3><p>{labels[selected.status] || selected.status}</p><dl className="space-y-3"><div><dt>کد پیگیری</dt><dd className="break-all">{selected.id}</dd></div><div><dt>زمان ثبت</dt><dd>{new Date(selected.created_at).toLocaleString("fa-IR")}</dd></div>{[["نام درخواست‌کننده",selected.requester_name],["سمت در سازمان",selected.representative_role],["ایمیل کاری",selected.work_email],["راه تماس",selected.contact],["توضیحات",selected.details]].map(([label,value]) => value ? <div key={label}><dt className="font-semibold">{label}</dt><dd className="whitespace-pre-wrap break-words leading-7">{value}</dd></div> : null)}</dl><h4 className="font-semibold">خدمات انتخاب‌شده</h4><ul className="space-y-2">{(selected.services || []).map(service => <li key={service}>{service}</li>)}</ul>{Object.entries(selected.needs || {}).map(([question,answer]) => <div key={question}><h4 className="font-semibold">{question}</h4><p className="whitespace-pre-wrap break-words leading-7">{answer}</p></div>)}{selected.owner_note && <div><h4 className="font-semibold">توضیح مدیر</h4><p className="whitespace-pre-wrap leading-7">{selected.owner_note}</p></div>}<RequestDetails key={selected.id} row={selected}/></section> : <div className="mt-4 space-y-5">{rows.map((row) => <article key={row.id} className="border-t border-border pt-4"><h3 className="font-semibold">{row.organization_name}</h3><p className="mt-2 text-sm font-medium">{labels[row.status] || row.status}</p><ul className="mt-2 space-y-1 text-sm">{row.services.map((service) => <li key={service}>{service}</li>)}</ul>{row.owner_note && <p className="mt-3 whitespace-pre-wrap text-sm leading-7">{row.owner_note}</p>}{row.status === "delivered" && row.delivery_url && <a href={row.delivery_url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm text-primary-foreground"><ExternalLink className="size-4" />ورود به خدمات سازمان</a>}<button type="button" onClick={() => { setSelectedId(row.id); void markSeen(row); }} className="mt-3 block min-h-11 text-sm underline">مشاهده</button></article>)}</div>}
    </dialog>, document.body)}
  </>;
}

function RequestDetails({ row = {} }:{row:Request}) {
  const [messages,setMessages]=useState<Message[]>([]);const [message,setMessage]=useState("");const [note,setNote]=useState("");const [file,setFile]=useState<File|null>(null);const [rating,setRating]=useState(5);const [support,setSupport]=useState(false);const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [expanded,setExpanded]=useState(false);
  useEffect(()=>{if(!expanded)return;let cancelled=false;const load=async()=>{try{const rows=await db().list("organization_messages",{requestId:row.id});if(!cancelled)setMessages(rows);}catch{if(!cancelled)setError("دریافت گفتگو انجام نشد.");}};void load();const timer=window.setInterval(()=>{if(!document.hidden)void load();},8000);return()=>{cancelled=true;window.clearInterval(timer);};},[row.id,expanded]);
  const act=async(patch:object)=>{if(busy)return;setBusy(true);setError("");try{await db().update("organization_requests",row.id,patch);setMessage("");setFile(null);window.dispatchEvent(new Event("organization-requests-changed"));if(expanded)setMessages(await db().list("organization_messages",{requestId:row.id}));}catch(err){setError(err instanceof Error?err.message:"ذخیره انجام نشد.");}finally{setBusy(false);}};
  const phases:Record<string,string>={review:"بررسی و توافق",execution:"اجرا",testing:"آزمایش خدمات",revision:"درخواست اصلاح",completed:"تحویل نهایی"};
  return <section className="mt-4 space-y-3 text-sm"><p>مرحله: {phases[row.phase] || phases.review}</p>{row.due_at&&<p>موعد: {new Date(row.due_at).toLocaleDateString("fa-IR")}</p>}
    {row.proposal&&<div className="space-y-2 border-s-2 border-border ps-3"><h4 className="font-semibold">پیشنهاد خدمات</h4><p className="whitespace-pre-wrap">{row.proposal.scope}</p><p>{(row.proposal.price ?? 0).toLocaleString("fa")} {row.proposal.currency}</p><p>پشتیبانی: {row.proposal.support}</p><p>معیار پذیرش: {row.proposal.acceptance}</p><p>{row.proposal_state==="accepted"?"قیمت و برنامه مورد توافق است":row.proposal_state==="revision"?"اصلاح پیشنهاد درخواست شد":"در انتظار بررسی شما"}</p></div>}
    {row.status==="pending"&&row.proposal_state==="sent"&&<><button type="button" disabled={busy} onClick={()=>void act({action:"accept-proposal"})} className="min-h-11 rounded-lg border border-border px-3">قیمت و برنامه را تأیید می‌کنم</button><label className="block">اصلاح پیشنهاد<textarea maxLength={2000} value={note} onChange={e=>setNote(e.target.value)} className="mt-2 w-full rounded-lg border border-input bg-background p-3"/></label><button type="button" disabled={busy||note.trim().length<10} onClick={()=>void act({action:"revise-proposal",note})} className="min-h-11 rounded-lg border border-border px-3">درخواست اصلاح پیشنهاد</button></>}
    {row.status==="delivered"&&row.phase==="testing"&&<><label className="block">امتیاز رضایت<select value={rating} onChange={e=>setRating(Number(e.target.value))} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3">{[1,2,3,4,5].map(x=><option key={x} value={x}>{x} از ۵</option>)}</select></label><button type="button" disabled={busy} onClick={()=>void act({action:"complete",rating})} className="min-h-11 rounded-lg border border-border px-3">آزمایش کردم؛ تحویل نهایی را تأیید می‌کنم</button><label className="block">ایراد یا اصلاح موردنیاز<textarea maxLength={2000} value={note} onChange={e=>setNote(e.target.value)} className="mt-2 w-full rounded-lg border border-input bg-background p-3"/></label><button type="button" disabled={busy||note.trim().length<10} onClick={()=>void act({action:"revision",note})} className="min-h-11 rounded-lg border border-border px-3">درخواست اصلاح قبل از پذیرش</button></>}
    {row.phase==="completed"&&<p>تحویل نهایی تأیید شد؛ امتیاز شما: {row.rating}/۵</p>}
    <button type="button" onClick={()=>setExpanded(!expanded)} className="min-h-11 underline">{expanded?"بستن گفتگو":"گفتگو، فایل و پشتیبانی"}</button>
    {expanded&&<><div className="max-h-64 space-y-3 overflow-y-auto">{messages.map(item=><article key={item.id} className="border-s-2 border-border ps-3"><p className="text-xs">{item.author==="owner"?"صاحب SaaS":"سازمان"} · {item.kind==="support"?"پشتیبانی":"پیام"}</p><p className="whitespace-pre-wrap break-words leading-7">{item.body}</p>{item.attachment&&<a href={"data:"+item.attachment.mime+";base64,"+item.attachment.data} download={item.attachment.name} className="underline">دریافت {item.attachment.name}</a>}</article>)}</div><label className="block">پیام<textarea maxLength={2000} value={message} onChange={e=>setMessage(e.target.value)} className="mt-2 w-full rounded-lg border border-input bg-background p-3"/></label><label className="block">پیوست PNG/JPEG یا PDF تا ۵۱۲ کیلوبایت<input type="file" accept="image/png,image/jpeg,application/pdf" className="mt-2 max-w-full" onChange={e=>setFile(e.target.files?.[0]??null)}/></label>{row.status==="delivered"&&<label className="flex items-center gap-2"><input type="checkbox" checked={support} onChange={e=>setSupport(e.target.checked)}/>درخواست پشتیبانی</label>}<button type="button" disabled={busy||(!message.trim()&&!file)} className="min-h-11 rounded-lg border border-border px-3" onClick={()=>{void(async()=>{try{let attachment:object|null=null;if(file){if(file.size>512*1024||!["image/png","image/jpeg","application/pdf"].includes(file.type))throw new Error("فایل نامعتبر یا بزرگ‌تر از ۵۱۲ کیلوبایت است.");const data=await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(",")[1]??"");reader.onerror=()=>reject(new Error("خواندن فایل انجام نشد."));reader.readAsDataURL(file);});attachment={name:file.name,mime:file.type,data};}await act({action:"message",message:{body:message,kind:support?"support":"message",...(attachment?{attachment}:{})}});}catch(err){setError(err instanceof Error?err.message:"ارسال فایل انجام نشد.");}})();}}>ارسال پیام</button></>}
    {error&&<p role="alert">{error}</p>}
  </section>;
}
