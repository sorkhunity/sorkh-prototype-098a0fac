import { db } from './db-local';

export async function seedDatabase() {
  try {
    const existing = await db.query('steel_products', { limit: 1 });
    if (existing.rows.length > 0) return;

    // Seed Workshops
    const workshops = [
      {
        name: 'حجره حاج رضا و فرزندان',
        alley: 'راهروی اصلی آهن‌فروشان - حجره ۱۲',
        owner_name: 'حاج رضا رضایی',
        phone: '۰۲۱-۵۵۵۱۱۲۳۴',
        specialty: 'بورس انواع میلگرد آجدار A3 و A2',
        image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
        rating: 4.9,
        verified: true,
      },
      {
        name: 'فولاد پایتخت (برادران تهرانی)',
        alley: 'راهروی غربی - حجره ۲۸',
        owner_name: 'محسن تهرانی',
        phone: '۰۲۱-۵۵۵۲۴۵۶۷',
        specialty: 'ورق‌های صنعتی، روغنی و سیاه مبارکه',
        image: '/__l5e/assets-v1/1976ccb6-1d2e-4dd1-8031-88f332e16f8a/prototype-finance.jpg',
        rating: 4.8,
        verified: true,
      },
      {
        name: 'حجره لوله و اتصالات آریا',
        alley: 'راهروی شمالی - حجره ۴',
        owner_name: 'مهندس سامان ناصری',
        phone: '۰۲۱-۵۵۵۳۸۹۰۰',
        specialty: 'لوله مانیسمان، درزدار و پروفیل ساختمانی',
        image: '/__l5e/assets-v1/8f117781-e6ef-41e3-959c-29d990ae9430/prototype-automotive.jpg',
        rating: 4.7,
        verified: true,
      },
      {
        name: 'پخش نبشی و ناودانی پارس',
        alley: 'راهروی شرقی - حجره ۱۵',
        owner_name: 'حبیب الله کریمی',
        phone: '۰۲۱-۵۵۵۴۱۱۲۲',
        specialty: 'نبشی بال مساوی و ناودانی سنگین سنگ‌سر',
        image: '/__l5e/assets-v1/ed0d2a22-a9ee-4370-8a8c-9f9b63b4aa68/prototype-logistics.jpg',
        rating: 4.9,
        verified: true,
      },
    ];

    for (const w of workshops) {
      await db.insert('workshops', w);
    }

    // Seed Products
    const products = [
      {
        name: 'میلگرد آجدار سایز ۱۲ ذوب آهن اصفهان',
        category: 'میلگرد',
        workshop_name: 'حجره حاج رضا و فرزندان',
        workshop_id: '1',
        price_per_kg: 28500,
        unit: 'کیلوگرم',
        status: 'موجود در انبار',
        grade: 'A3',
        weight_per_unit: 10.5,
      },
      {
        name: 'میلگرد آجدار سایز ۱۶ نیشابور',
        category: 'میلگرد',
        workshop_name: 'حجره حاج رضا و فرزندان',
        workshop_id: '1',
        price_per_kg: 28200,
        unit: 'کیلوگرم',
        status: 'موجود در انبار',
        grade: 'A3',
        weight_per_unit: 18.9,
      },
      {
        name: 'ورق سیاه ۲ میل مبارکه (رول)',
        category: 'ورق',
        workshop_name: 'فولاد پایتخت (برادران تهرانی)',
        workshop_id: '2',
        price_per_kg: 34000,
        unit: 'کیلوگرم',
        status: 'موجود در انبار',
        grade: 'St37',
        weight_per_unit: 145,
      },
      {
        name: 'ورق روغنی ۰.۸ میل هفت الماس',
        category: 'ورق',
        workshop_name: 'فولاد پایتخت (برادران تهرانی)',
        workshop_id: '2',
        price_per_kg: 41500,
        unit: 'کیلوگرم',
        status: 'استعلامی',
        grade: 'St12',
      },
      {
        name: 'لوله مانیسمان رده ۴۰ سایز ۲ اینچ کاوه',
        category: 'لوله',
        workshop_name: 'حجره لوله و اتصالات آریا',
        workshop_id: '3',
        price_per_kg: 48000,
        unit: 'شاخه ۶ متری',
        status: 'موجود در انبار',
        grade: 'ASTM A53',
        weight_per_unit: 31,
      },
      {
        name: 'پروفیل قوطی 40×40 ضخامت ۲ میل',
        category: 'لوله',
        workshop_name: 'حجره لوله و اتصالات آریا',
        workshop_id: '3',
        price_per_kg: 31200,
        unit: 'کیلوگرم',
        status: 'موجود در انبار',
        grade: 'St37',
      },
      {
        name: 'نبشی بال مساوی سایز ۵۰ ایران',
        category: 'نبشی و ناودانی',
        workshop_name: 'پخش نبشی و ناودانی پارس',
        workshop_id: '4',
        price_per_kg: 29800,
        unit: 'کیلوگرم',
        status: 'موجود در انبار',
        grade: 'St37',
      },
      {
        name: 'ناودانی ۱۰ اروپایی شکوفه',
        category: 'نبشی و ناودانی',
        workshop_name: 'پخش نبشی و ناودانی پارس',
        workshop_id: '4',
        price_per_kg: 32500,
        unit: 'کیلوگرم',
        status: 'استعلامی',
        grade: 'UPN 100',
      },
      {
        name: 'فولاد آلیاژی MO40 (گرد)',
        category: 'آلیاژ',
        workshop_name: 'فولاد پایتخت (برادران تهرانی)',
        workshop_id: '2',
        price_per_kg: 65000,
        unit: 'کیلوگرم',
        status: 'موجود در انبار',
        grade: '1.7225',
      },
    ];

    for (const p of products) {
      await db.insert('steel_products', p);
    }

    // Seed Default Content items
    await db.insert('content_items', {
      kind: 'text',
      title: 'اطلاعیه نرخ رسمی بورس آهن‌آلات',
      body: 'کلیه نرخ‌های حجره‌های تیمچه آهن بر اساس مبنای کیلوگرم در بنگاه شادآباد و آهن‌مکانی تهران به صورت لحظه‌ای استعلام می‌گردد.',
      status: 'published',
    });
  } catch (err) {
    console.error('Seed database error:', err);
  }
}
