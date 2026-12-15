export interface SteelProduct {
  id: string;
  name: string;
  category: 'میلگرد' | 'ورق' | 'لوله' | 'نبشی و ناودانی' | 'آلیاژ';
  workshop_name: string;
  workshop_id: string;
  price_per_kg: number;
  unit: string; // کیلوگرم یا شاخه
  status: 'موجود در انبار' | 'استعلامی' | 'تکمیل ظرفیت';
  grade: string;
  weight_per_unit?: number;
  updated_at?: string;
  created_at?: string;
}

export interface Workshop {
  id: string;
  name: string;
  alley: string; // راهروی اول، دوم، غربی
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
  status: 'در حال بررسی' | 'تکمیل‌شده' | 'لغو شده' | 'مرجوعی';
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
