export interface SteelProduct {
  id: string;
  name: string;
  category: 'rebar' | 'sheet' | 'pipe' | 'angle_channel' | 'alloy';
  workshop_name: string;
  workshop_id: string;
  price_per_kg: number;
  unit: string;
  status: 'in_stock' | 'inquiry' | 'capacity_full';
  grade: string;
  weight_per_unit?: number;
  updated_at?: string;
  created_at?: string;
}

export interface Workshop {
  id: string;
  name: string;
  alley: string;
  owner_name: string;
  phone: string;
  specialty: string;
  image: string;
  rating: number;
  verified: boolean;
}

export interface OrderItem {
  id: string;
  product_id: string;
  product_name: string;
  workshop_name: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  status: 'pending' | 'completed' | 'cancelled' | 'returned';
  buyer_name: string;
  buyer_phone: string;
  created_at?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'member';
  status: 'active' | 'suspended';
  phone: string;
  company_name: string;
  plan?: {
    id: string;
    name: string;
    status: 'pending' | 'approved' | 'rejected';
    updated_at: string;
  };
  created_at?: string;
}

export interface PlanRequest {
  id: string;
  user_id: string;
  user_name: string;
  plan_id: string;
  plan_name: string;
  amount: number;
  currency: string;
  status: 'pending' | 'approved' | 'rejected';
  note?: string;
  created_at?: string;
}

export interface ContentItem {
  id: string;
  kind: 'text' | 'image' | 'video';
  title: string;
  body: string;
  media_path?: string;
  media_url?: string;
  status: 'draft' | 'published';
  created_at?: string;
}

export const CATEGORY_LABELS: Record<string, string> = {
  rebar: 'میلگرد',
  sheet: 'ورق',
  pipe: 'لوله',
  angle_channel: 'نبشی و ناودانی',
  alloy: 'آلیاژ'
};

export const PRODUCT_STATUS_LABELS: Record<string, string> = {
  in_stock: 'موجود در انبار',
  inquiry: 'استعلامی',
  capacity_full: 'تکمیل ظرفیت'
};

export const ORDER_STATUS_LABELS: Record<string, string> = {
  pending: 'در حال بررسی',
  completed: 'تکمیل‌شده',
  cancelled: 'لغو شده',
  returned: 'مرجوعی'
};

export function normalisePersianText(str: string): string {
  if (!str) return '';
  return str
    .toLowerCase()
    .trim()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/ة/g, 'ه')
    .replace(/أ|إ|آ/g, 'ا')
    .replace(/[\u064B-\u065F]/g, '');
}
