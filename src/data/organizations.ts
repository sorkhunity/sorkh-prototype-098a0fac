export type Organization = { id: string; name: string; kind: string; url: string; fit: string };
export type OrganizationCategory = { id: string; label: string; keywords: string[]; services: string[]; organizations: Organization[] };
export const ORGANIZATION_CATEGORIES: OrganizationCategory[] = [
  {
    "id": "retail",
    "label": "فروشگاه و خرده‌فروشی",
    "keywords": [
      "فروشگاه",
      "لباس",
      "پوشاک",
      "خرده",
      "سوپرمارکت",
      "هایپر",
      "محصول",
      "خرید",
      "shop",
      "store",
      "retail",
      "fashion"
    ],
    "services": [
      "باشگاه مشتریان و اعتبار خرید سازمانی",
      "ثبت سفارش عمده و پیگیری تحویل شعب",
      "کاتالوگ محصولات و جست‌وجوی موجودی",
      "سامانهٔ پیشنهاد همکاری و ثبت تأمین‌کننده"
    ],
    "organizations": [
      {
        "id": "refah",
        "name": "فروشگاه‌های زنجیره‌ای رفاه",
        "kind": "خرده‌فروشی زنجیره‌ای",
        "url": "https://refah.ir/",
        "fit": "برای پیشنهاد فروش سازمانی، باشگاه مشتریان و ارتباط با شعب."
      },
      {
        "id": "ofogh-koorosh",
        "name": "فروشگاه‌های زنجیره‌ای افق کوروش",
        "kind": "خرده‌فروشی زنجیره‌ای",
        "url": "https://okcs.com/",
        "fit": "برای خدمات شعب، تامین‌کنندگان و تجربهٔ خرید مشتری."
      },
      {
        "id": "janbo",
        "name": "فروشگاه‌های زنجیره‌ای جانبو",
        "kind": "خرده‌فروشی زنجیره‌ای",
        "url": "https://canbo.ir/",
        "fit": "برای کارت هدیهٔ سازمانی، سفارش و ارتباط با شبکهٔ شعب."
      },
      {
        "id": "hyperme",
        "name": "هایپرمی",
        "kind": "خرده‌فروشی آنلاین",
        "url": "https://www.hyperme.ir/",
        "fit": "برای بهبود سفارش آنلاین، اطلاع‌رسانی موجودی و وفاداری مشتری."
      },
      {
        "id": "shahrvand",
        "name": "فروشگاه‌های زنجیره‌ای شهروند",
        "kind": "خرده‌فروشی زنجیره‌ای",
        "url": "https://shahrvand.ir/",
        "fit": "برای پیشنهاد خدمات فروش آنلاین و ارتباط با مشتریان شعب."
      }
    ]
  },
  {
    "id": "education",
    "label": "آموزش و پرورش",
    "keywords": [
      "آموزش",
      "مدرسه",
      "دانشگاه",
      "دوره",
      "کلاس",
      "دانشجو",
      "دانش‌آموز",
      "معلم",
      "آموزشگاه",
      "education",
      "school",
      "course",
      "learning"
    ],
    "services": [
      "سامانهٔ ثبت‌نام و مدیریت دوره‌ها",
      "پنل پیگیری پیشرفت و ارتباط با خانواده",
      "آزمون‌ساز و گزارش نتایج",
      "مدیریت کارگاه، ظرفیت و صدور گواهی"
    ],
    "organizations": [
      {
        "id": "medu",
        "name": "وزارت آموزش و پرورش",
        "kind": "سازمان دولتی",
        "url": "https://medu.gov.ir/",
        "fit": "برای ارائهٔ راهکارهای آموزشی، گزارش‌گیری و خدمات مدارس."
      },
      {
        "id": "sanjesh",
        "name": "سازمان سنجش آموزش کشور",
        "kind": "سازمان آزمون و سنجش",
        "url": "https://www.sanjesh.org/",
        "fit": "برای خدمات ثبت‌نام، اطلاع‌رسانی و تجربهٔ داوطلبان."
      },
      {
        "id": "ut",
        "name": "دانشگاه تهران",
        "kind": "دانشگاه",
        "url": "https://ut.ac.ir/",
        "fit": "برای مدیریت دوره‌ها، رویدادها و خدمات دانشجویی."
      },
      {
        "id": "sharif",
        "name": "دانشگاه صنعتی شریف",
        "kind": "دانشگاه",
        "url": "https://www.sharif.ir/",
        "fit": "برای سرویس‌های آموزشی، پژوهشی و ارتباط با دانشجویان."
      },
      {
        "id": "kpf",
        "name": "کانون پرورش فکری کودکان و نوجوانان",
        "kind": "مجموعهٔ فرهنگی و آموزشی",
        "url": "https://kpf.ir/",
        "fit": "برای ثبت‌نام کارگاه، عضویت و مدیریت مراکز فرهنگی."
      }
    ]
  },
  {
    "id": "health",
    "label": "سلامت و درمان",
    "keywords": [
      "سلامت",
      "پزشک",
      "کلینیک",
      "بیمار",
      "بیمارستان",
      "درمان",
      "داروخانه",
      "دندان",
      "تغذیه",
      "health",
      "clinic",
      "medical",
      "patient"
    ],
    "services": [
      "نوبت‌دهی و مدیریت ظرفیت مراجعان",
      "پیگیری مراجع و یادآوری مسیر درمان",
      "ثبت و پیگیری درخواست‌های بیمه و خدمات",
      "آموزش محتوایی و پشتیبانی مراجعان"
    ],
    "organizations": [
      {
        "id": "behdasht",
        "name": "وزارت بهداشت، درمان و آموزش پزشکی",
        "kind": "سازمان دولتی",
        "url": "https://behdasht.gov.ir/",
        "fit": "برای پیشنهاد خدمات اطلاع‌رسانی، نوبت‌دهی و مدیریت مراجع."
      },
      {
        "id": "irimc",
        "name": "سازمان نظام پزشکی کشور",
        "kind": "سازمان صنفی",
        "url": "https://www.irimc.org/",
        "fit": "برای خدمات اعضا، رویدادها و اطلاع‌رسانی تخصصی."
      },
      {
        "id": "fda",
        "name": "سازمان غذا و دارو",
        "kind": "سازمان نظارتی",
        "url": "https://www.fda.gov.ir/",
        "fit": "برای سرویس‌های اطلاع‌رسانی، پیگیری و مدیریت فرایندهای مجاز."
      },
      {
        "id": "rcs",
        "name": "جمعیت هلال احمر ایران",
        "kind": "مجموعهٔ امدادی و درمانی",
        "url": "https://www.rcs.ir/",
        "fit": "برای ثبت‌نام آموزش، داوطلبان و اطلاع‌رسانی خدمات."
      },
      {
        "id": "mpo",
        "name": "سازمان تدارکات پزشکی هلال احمر",
        "kind": "مجموعهٔ تجهیزات و دارو",
        "url": "https://www.mpo-helal.org/",
        "fit": "برای خدمات پیگیری سفارش، موجودی و اطلاع‌رسانی به مراجعان."
      }
    ]
  },
  {
    "id": "food",
    "label": "رستوران و صنایع غذایی",
    "keywords": [
      "رستوران",
      "کافه",
      "غذا",
      "منو",
      "آشپز",
      "قنادی",
      "شیرینی",
      "لبنیات",
      "food",
      "restaurant",
      "cafe",
      "menu"
    ],
    "services": [
      "منوی دیجیتال و سفارش‌گیری سازمانی",
      "مدیریت تأمین، موجودی و تاریخ مصرف",
      "رزرو میز و برنامه‌ریزی پذیرایی رویدادها",
      "باشگاه مشتریان و پیگیری کیفیت شعب"
    ],
    "organizations": [
      {
        "id": "kalleh",
        "name": "کاله",
        "kind": "گروه صنایع غذایی",
        "url": "https://kalleh.com/",
        "fit": "برای پیشنهاد سفارش سازمانی، کاتالوگ و ارتباط با مشتریان."
      },
      {
        "id": "mihan",
        "name": "گروه صنایع غذایی میهن",
        "kind": "گروه صنایع غذایی",
        "url": "https://mihan-food.com/",
        "fit": "برای کاتالوگ محصولات، سفارش و مدیریت ارتباط با مشتری."
      },
      {
        "id": "minoo",
        "name": "گروه صنعتی مینو",
        "kind": "گروه صنایع غذایی",
        "url": "https://www.minoogroup.com/",
        "fit": "برای معرفی محصولات، سفارش عمده و خدمات پشتیبانی."
      },
      {
        "id": "behrouz",
        "name": "بهروز",
        "kind": "تولیدکنندهٔ فراورده‌های غذایی",
        "url": "https://www.behrouznik.ir/",
        "fit": "برای کاتالوگ، ثبت سفارش و پیگیری ارتباط با همکاران تجاری."
      },
      {
        "id": "food-fda",
        "name": "سازمان غذا و دارو",
        "kind": "سازمان نظارتی",
        "url": "https://www.fda.gov.ir/",
        "fit": "برای خدمات اطلاع‌رسانی و فرایندهای مرتبط با محصولات غذایی."
      }
    ]
  },
  {
    "id": "beauty",
    "label": "زیبایی و آرایشگاه",
    "keywords": [
      "زیبایی",
      "آرایشگاه",
      "آرایشگر",
      "سالن",
      "پوست",
      "مو",
      "ناخن",
      "beauty",
      "salon",
      "barber"
    ],
    "services": [
      "نوبت‌دهی شعب و مدیریت نوبت‌های گروهی",
      "باشگاه مشتریان و بسته‌های خدمات سازمانی",
      "ثبت‌نام دوره‌های مهارتی و صدور گواهی",
      "مدیریت نرخ‌نامه، درخواست‌ها و اطلاع‌رسانی اعضا"
    ],
    "organizations": [
      {
        "id": "eazt",
        "name": "اتحادیه آرایشگران زنانه تهران",
        "kind": "اتحادیهٔ صنفی",
        "url": "https://www.eazt.net/",
        "fit": "برای خدمات اعضا، آموزش، نرخ‌نامه و اطلاع‌رسانی صنفی."
      },
      {
        "id": "beauty-tvto",
        "name": "سازمان آموزش فنی و حرفه‌ای کشور",
        "kind": "سازمان آموزش مهارتی",
        "url": "https://www.irantvto.ir/",
        "fit": "برای ثبت‌نام دوره‌ها و مدیریت خدمات آموزش مهارتی."
      },
      {
        "id": "beauty-fda",
        "name": "سازمان غذا و دارو",
        "kind": "سازمان نظارتی",
        "url": "https://www.fda.gov.ir/",
        "fit": "برای اطلاع‌رسانی و فرایندهای مرتبط با محصولات آرایشی و بهداشتی."
      },
      {
        "id": "beauty-asnaf",
        "name": "اتاق اصناف ایران",
        "kind": "تشکل صنفی",
        "url": "https://www.iranasnaf.ir/",
        "fit": "برای پیشنهاد خدمات اطلاع‌رسانی و مدیریت درخواست‌های صنفی."
      }
    ]
  },
  {
    "id": "travel",
    "label": "هتل، سفر و گردشگری",
    "keywords": [
      "هتل",
      "سفر",
      "گردشگری",
      "تور",
      "اقامت",
      "بلیت",
      "مسافر",
      "هواپیما",
      "hotel",
      "travel",
      "tour",
      "booking"
    ],
    "services": [
      "رزرو اقامت و سفرهای سازمانی",
      "مدیریت گروه، ظرفیت و برنامهٔ سفر",
      "پنل مهمان و پیگیری درخواست‌های اقامت",
      "فروش بستهٔ سفر و اطلاع‌رسانی لحظه‌ای"
    ],
    "organizations": [
      {
        "id": "parsian-hotels",
        "name": "گروه هتل‌های پارسیان",
        "kind": "زنجیرهٔ هتل",
        "url": "https://www.pih.ir/",
        "fit": "برای رزرو سازمانی، همایش و مدیریت تجربهٔ مهمان."
      },
      {
        "id": "homa-hotels",
        "name": "گروه هتل‌های هما",
        "kind": "زنجیرهٔ هتل",
        "url": "https://homahotels.com/",
        "fit": "برای رزرو گروهی، پذیرایی رویدادها و خدمات مهمانان."
      },
      {
        "id": "iranair",
        "name": "هواپیمایی جمهوری اسلامی ایران",
        "kind": "شرکت هواپیمایی",
        "url": "https://www.iranair.com/",
        "fit": "برای مدیریت سفرهای سازمانی و اطلاع‌رسانی به مسافران."
      },
      {
        "id": "mcth",
        "name": "وزارت میراث فرهنگی، گردشگری و صنایع دستی",
        "kind": "سازمان دولتی",
        "url": "https://mcth.ir/",
        "fit": "برای اطلاع‌رسانی، ثبت رویدادها و خدمات مرتبط با گردشگری."
      },
      {
        "id": "raja-travel",
        "name": "شرکت رجا",
        "kind": "حمل‌ونقل ریلی",
        "url": "https://www.raja.ir/",
        "fit": "برای رزرو گروهی و مدیریت سفرهای سازمانی با قطار."
      }
    ]
  },
  {
    "id": "automotive",
    "label": "خودرو و نمایندگی",
    "keywords": [
      "خودرو",
      "ماشین",
      "نمایندگی",
      "تعمیرگاه",
      "خودروساز",
      "قطعات",
      "car",
      "auto",
      "dealer",
      "garage"
    ],
    "services": [
      "نوبت‌دهی خدمات و پیگیری وضعیت خودرو",
      "مدیریت نمایندگی‌ها و درخواست‌های مشتری",
      "ثبت سفارش قطعات و اطلاع‌رسانی موجودی",
      "سامانهٔ گارانتی، یادآوری سرویس و رضایت مشتری"
    ],
    "organizations": [
      {
        "id": "ikco",
        "name": "ایران خودرو",
        "kind": "خودروساز",
        "url": "https://www.ikco.ir/",
        "fit": "برای خدمات مشتریان، نمایندگی‌ها و پیگیری خودرو."
      },
      {
        "id": "saipa",
        "name": "گروه خودروسازی سایپا",
        "kind": "خودروساز",
        "url": "https://www.saipacorp.com/",
        "fit": "برای سرویس‌های فروش، نمایندگی و ارتباط با مشتری."
      },
      {
        "id": "kermanmotor",
        "name": "کرمان موتور",
        "kind": "خودروساز",
        "url": "https://www.kermanmotor.com/",
        "fit": "برای نوبت‌دهی، نمایندگی‌ها و خدمات پس از فروش."
      },
      {
        "id": "mvm",
        "name": "مدیران خودرو",
        "kind": "خودروساز",
        "url": "https://www.mvms.ir/",
        "fit": "برای نوبت‌دهی و پیگیری خدمات پس از فروش."
      },
      {
        "id": "bahmanmotor",
        "name": "بهمن موتور",
        "kind": "خودروساز",
        "url": "https://www.bahmanmotor.ir/",
        "fit": "برای خدمات نمایندگی، مشتریان و پیگیری درخواست‌ها."
      }
    ]
  },
  {
    "id": "realestate",
    "label": "ملک و ساختمان",
    "keywords": [
      "ملک",
      "املاک",
      "ساختمان",
      "مسکن",
      "اجاره",
      "پیمانکار",
      "سازنده",
      "property",
      "real estate",
      "construction"
    ],
    "services": [
      "مدیریت پروندهٔ پروژه‌ها و پیشرفت ساخت",
      "ثبت و پیگیری درخواست‌های مالکان و مشتریان",
      "سامانهٔ اعضا، آموزش و اطلاع‌رسانی صنفی",
      "مدیریت بازدید، قرارداد و نوبت مشاوران"
    ],
    "organizations": [
      {
        "id": "amlaktehran",
        "name": "اتحادیه صنف مشاوران املاک تهران",
        "kind": "اتحادیهٔ صنفی",
        "url": "https://www.amlaktehran.org/",
        "fit": "برای آموزش اعضا، اطلاع‌رسانی و خدمات مشاوران املاک."
      },
      {
        "id": "tceo",
        "name": "نظام مهندسی ساختمان استان تهران",
        "kind": "سازمان صنفی",
        "url": "https://tceo.ir/",
        "fit": "برای خدمات اعضا، رویدادها و مدیریت درخواست‌های مهندسی."
      },
      {
        "id": "kadsa",
        "name": "مجمع انبوه‌سازان مسکن و ساختمان ایران",
        "kind": "تشکل ساختمانی",
        "url": "https://kadsa.ir/",
        "fit": "برای مدیریت اعضا، پروژه‌ها و اطلاع‌رسانی ساختمانی."
      },
      {
        "id": "amtehran",
        "name": "انجمن صنفی انبوه‌سازان مسکن تهران",
        "kind": "انجمن صنفی",
        "url": "https://www.amtehran.ir/",
        "fit": "برای معرفی پروژه‌ها، اعضا و پیگیری درخواست‌ها."
      },
      {
        "id": "maskan",
        "name": "بانک مسکن",
        "kind": "بانک تخصصی مسکن",
        "url": "https://www.bank-maskan.ir/",
        "fit": "برای پیشنهاد خدمات نوبت‌دهی، اطلاع‌رسانی و پیگیری پرونده‌های مجاز."
      }
    ]
  },
  {
    "id": "sports",
    "label": "ورزش و باشگاه",
    "keywords": [
      "ورزش",
      "باشگاه",
      "مربی",
      "ورزشکار",
      "فیتنس",
      "بدنسازی",
      "مسابقه",
      "sport",
      "fitness",
      "gym",
      "club"
    ],
    "services": [
      "ثبت‌نام دوره، مسابقه و مدیریت ظرفیت",
      "باشگاه اعضا و پیگیری حضور و غیاب",
      "مدیریت مربیان، نتایج و رکوردها",
      "اطلاع‌رسانی رویدادها و ارتباط با ورزشکاران"
    ],
    "organizations": [
      {
        "id": "msy",
        "name": "وزارت ورزش و جوانان",
        "kind": "سازمان دولتی",
        "url": "https://www.msy.gov.ir/",
        "fit": "برای خدمات رویدادها، آموزش و اطلاع‌رسانی ورزشی."
      },
      {
        "id": "olympic",
        "name": "کمیته ملی المپیک ایران",
        "kind": "نهاد ورزشی",
        "url": "https://www.olympic.ir/",
        "fit": "برای مدیریت رویدادها، اطلاع‌رسانی و خدمات ورزشکاران."
      },
      {
        "id": "iranbbf",
        "name": "فدراسیون بدنسازی و پرورش اندام",
        "kind": "فدراسیون ورزشی",
        "url": "https://www.iranbbf.ir/",
        "fit": "برای ثبت‌نام مسابقات، آموزش و ارتباط با هیأت‌ها."
      },
      {
        "id": "iranpffw",
        "name": "فدراسیون آمادگی جسمانی و تندرستی",
        "kind": "فدراسیون ورزشی",
        "url": "https://www.iranpffw.ir/",
        "fit": "برای دوره‌های مربیگری، رویدادها و مدیریت اعضا."
      },
      {
        "id": "ifsm",
        "name": "فدراسیون پزشکی ورزشی ایران",
        "kind": "فدراسیون ورزشی",
        "url": "https://www.ifsm.ir/",
        "fit": "برای نوبت‌دهی، آموزش و مدیریت خدمات پزشکی ورزشی."
      }
    ]
  },
  {
    "id": "logistics",
    "label": "حمل‌ونقل و ارسال",
    "keywords": [
      "حمل",
      "ارسال",
      "لجستیک",
      "بار",
      "باربری",
      "پیک",
      "انبار",
      "مرسوله",
      "ناوگان",
      "shipping",
      "logistics",
      "delivery",
      "fleet"
    ],
    "services": [
      "ثبت سفارش و رهگیری مرسوله",
      "مدیریت ناوگان، راننده و مسیر",
      "اطلاع‌رسانی وضعیت تحویل به مشتری",
      "گزارش عملکرد شعب و پیگیری درخواست‌ها"
    ],
    "organizations": [
      {
        "id": "post",
        "name": "شرکت ملی پست ایران",
        "kind": "شرکت پستی",
        "url": "https://www.post.ir/",
        "fit": "برای ثبت سفارش، رهگیری و اطلاع‌رسانی مرسولات."
      },
      {
        "id": "tipax",
        "name": "تیپاکس",
        "kind": "شرکت پستی",
        "url": "https://tipaxco.com/",
        "fit": "برای سفارش سازمانی، رهگیری و ارتباط با نمایندگی‌ها."
      },
      {
        "id": "rai",
        "name": "راه‌آهن جمهوری اسلامی ایران",
        "kind": "حمل‌ونقل ریلی",
        "url": "https://www.rai.ir/",
        "fit": "برای خدمات اطلاع‌رسانی و مدیریت درخواست‌های حمل‌ونقل."
      },
      {
        "id": "raja",
        "name": "شرکت رجا",
        "kind": "حمل‌ونقل ریلی",
        "url": "https://www.raja.ir/",
        "fit": "برای مدیریت رزرو و اطلاع‌رسانی به مسافران."
      },
      {
        "id": "chapar",
        "name": "چاپار",
        "kind": "شرکت پستی",
        "url": "https://www.chapar.net/",
        "fit": "برای ثبت سفارش، رهگیری و خدمات مشتریان سازمانی."
      }
    ]
  },
  {
    "id": "finance",
    "label": "مالی، حسابداری و بانک",
    "keywords": [
      "مالی",
      "حسابداری",
      "حساب",
      "فاکتور",
      "بانک",
      "پرداخت",
      "بیمه",
      "سرمایه",
      "finance",
      "accounting",
      "bank",
      "invoice"
    ],
    "services": [
      "مدیریت درخواست‌ها و نوبت‌دهی مشتریان",
      "داشبورد گزارش و پیگیری وضعیت پرونده",
      "آموزش و اطلاع‌رسانی خدمات مالی",
      "فرم‌های امن درخواست و پیگیری پاسخ"
    ],
    "organizations": [
      {
        "id": "bmi",
        "name": "بانک ملی ایران",
        "kind": "بانک",
        "url": "https://www.bmi.ir/",
        "fit": "برای پیشنهاد خدمات اطلاع‌رسانی، نوبت‌دهی و پیگیری درخواست‌ها."
      },
      {
        "id": "mellat",
        "name": "بانک ملت",
        "kind": "بانک",
        "url": "https://www.bankmellat.ir/",
        "fit": "برای تجربهٔ مشتری، آموزش خدمات و پیگیری درخواست‌ها."
      },
      {
        "id": "tejarat",
        "name": "بانک تجارت",
        "kind": "بانک",
        "url": "https://tejaratbank.ir/",
        "fit": "برای خدمات مشتریان حقوقی، اطلاع‌رسانی و مدیریت درخواست‌ها."
      },
      {
        "id": "bsi",
        "name": "بانک صادرات ایران",
        "kind": "بانک",
        "url": "https://www.bsi.ir/",
        "fit": "برای اطلاع‌رسانی، آموزش و پیگیری درخواست‌های مشتریان."
      },
      {
        "id": "finance-maskan",
        "name": "بانک مسکن",
        "kind": "بانک",
        "url": "https://www.bank-maskan.ir/",
        "fit": "برای نوبت‌دهی، اطلاع‌رسانی و پیگیری پرونده‌های مشتریان."
      }
    ]
  },
  {
    "id": "agriculture",
    "label": "کشاورزی و دامپروری",
    "keywords": [
      "کشاورزی",
      "کشاورز",
      "دام",
      "دامپروری",
      "باغ",
      "گلخانه",
      "محصول کشاورزی",
      "دامپزشک",
      "agriculture",
      "farm",
      "farming"
    ],
    "services": [
      "مدیریت تولید، موجودی و فروش محصولات",
      "ثبت درخواست خدمات فنی و دامپزشکی",
      "آموزش و اطلاع‌رسانی به اعضا و تولیدکنندگان",
      "پیگیری سفارش عمده و زنجیرهٔ تأمین"
    ],
    "organizations": [
      {
        "id": "maj",
        "name": "وزارت جهاد کشاورزی",
        "kind": "سازمان دولتی",
        "url": "https://www.maj.ir/",
        "fit": "برای خدمات آموزشی، اطلاع‌رسانی و مدیریت درخواست‌های مجاز."
      },
      {
        "id": "agri-bank",
        "name": "بانک کشاورزی",
        "kind": "بانک تخصصی",
        "url": "https://www.bki.ir/",
        "fit": "برای اطلاع‌رسانی و پیگیری درخواست‌های مشتریان بخش کشاورزی."
      },
      {
        "id": "ivo",
        "name": "سازمان دامپزشکی کشور",
        "kind": "سازمان نظارتی",
        "url": "https://www.ivo.ir/",
        "fit": "برای ثبت درخواست، آموزش و اطلاع‌رسانی خدمات دامپزشکی."
      },
      {
        "id": "tare",
        "name": "سازمان تحقیقات، آموزش و ترویج کشاورزی",
        "kind": "سازمان آموزشی و پژوهشی",
        "url": "https://www.tare.ir/",
        "fit": "برای مدیریت دوره‌ها، محتوا و ارتباط با تولیدکنندگان."
      },
      {
        "id": "ppo",
        "name": "سازمان حفظ نباتات کشور",
        "kind": "سازمان تخصصی",
        "url": "https://www.ppo.ir/",
        "fit": "برای آموزش، اطلاع‌رسانی و پیگیری درخواست‌های تخصصی."
      }
    ]
  },
  {
    "id": "general",
    "label": "سایر کسب‌وکارها",
    "keywords": [],
    "services": [
      "فرم درخواست و پیگیری خدمات سازمانی",
      "مدیریت اعضا، مشتریان و اطلاع‌رسانی",
      "ثبت‌نام رویداد و دوره‌های آموزشی",
      "کاتالوگ خدمات و دریافت پیشنهاد همکاری"
    ],
    "organizations": [
      {
        "id": "iccima",
        "name": "اتاق بازرگانی، صنایع، معادن و کشاورزی ایران",
        "kind": "تشکل اقتصادی",
        "url": "https://iccima.ir/",
        "fit": "برای معرفی خدمات به شبکهٔ کسب‌وکارها و رویدادهای اقتصادی."
      },
      {
        "id": "tccim",
        "name": "اتاق بازرگانی تهران",
        "kind": "تشکل اقتصادی",
        "url": "https://www.tccim.ir/",
        "fit": "برای پیشنهاد خدمات به اعضا و مدیریت ارتباط با کسب‌وکارها."
      },
      {
        "id": "iranasnaf",
        "name": "اتاق اصناف ایران",
        "kind": "تشکل صنفی",
        "url": "https://www.iranasnaf.ir/",
        "fit": "برای خدمات اطلاع‌رسانی و مدیریت درخواست‌های صنفی."
      },
      {
        "id": "mcls",
        "name": "وزارت تعاون، کار و رفاه اجتماعی",
        "kind": "سازمان دولتی",
        "url": "https://www.mcls.gov.ir/",
        "fit": "برای خدمات آموزشی، اطلاع‌رسانی و پیگیری درخواست‌های مجاز."
      },
      {
        "id": "tpo",
        "name": "سازمان توسعه تجارت ایران",
        "kind": "سازمان توسعهٔ تجارت",
        "url": "https://www.tpo.ir/",
        "fit": "برای معرفی خدمات، رویدادها و ارتباط با فعالان تجارت."
      }
    ]
  }
];
export function serviceDetail(service, organizationName, provider) {
  const s = service.replace(/[يئ]/g, "ی");
  const rules = [
    [/ثبت‌?نام|دوره|کلاس/, `فرم ثبت‌نام آنلاین، ظرفیت هر دوره، پرداخت شهریه و فهرست شرکت‌کنندگان ${organizationName} را در یک جا مدیریت کن.`],
    [/پیگیری|پیشرفت|خانواده|والدین/, `برای هر شرکت‌کننده کارنامهٔ پیشرفت بساز و گزارش دوره‌ای و پیام‌های مهم را برای خانواده‌ها یا مسئولان ${organizationName} بفرست.`],
    [/آزمون|ارزیابی|نتایج/, `آزمون آنلاین با بانک سؤال و تصحیح خودکار طراحی کن و نتیجهٔ هر فرد و گروه را به‌صورت نمودار به ${organizationName} تحویل بده.`],
    [/کارگاه|گواهی|ظرفیت/, `زمان‌بندی کارگاه‌ها، سقف ظرفیت، حضور و غیاب و صدور گواهی دیجیتال قابل استعلام را برای ${organizationName} فراهم کن.`],
    [/نوبت|رزرو|پذیرش/, `رزرو آنلاین نوبت، یادآوری پیامکی و کاهش صف انتظار را برای مراجعان ${organizationName} راه‌اندازی کن.`],
    [/پرونده|سلامت|درمان|بیمار/, `پرونده‌ها و سوابق را با دسترسی محدود و محرمانه برای کارکنان مجاز ${organizationName} نگه‌داری کن.`],
    [/سفارش|فروش|کالا|موجودی|انبار/, `ثبت سفارش، موجودی کالا و وضعیت ارسال را برای ${organizationName} قابل پیگیری کن و گزارش فروش بده.`],
    [/گزارش|داشبورد|آمار|تحلیل/, `داشبوردی با شاخص‌های کلیدی بساز تا مدیران ${organizationName} وضعیت کار را لحظه‌ای ببینند.`],
    [/پرداخت|مالی|فاکتور|صورتحساب|حقوق/, `صدور فاکتور، پرداخت آنلاین و گزارش مالی شفاف را برای ${organizationName} آماده کن.`],
    [/ارسال|حمل|مرسوله|ناوگان|تحویل/, `ثبت مرسوله، مسیر ارسال و اعلام وضعیت تحویل را برای ${organizationName} و گیرندگان قابل پیگیری کن.`],
    [/پشتیبانی|تیکت|مشاوره/, `مسیر ثبت تیکت یا درخواست مشاوره با زمان پاسخ مشخص برای کارکنان ${organizationName} تعریف کن.`],
    [/آموزش|محتوا|ویدئو/, `محتوای آموزشی کوتاه و قابل دسترس از موبایل برای مخاطبان ${organizationName} تولید و منتشر کن.`],
  ];
  const hit = rules.find(([pattern]) => pattern.test(s));
  return hit ? hit[1] : `خدمت «${service}» را ${provider} برای ${organizationName} اجرا کند؛ کاربر اصلی، خروجی قابل تحویل و زمان انجام آن را مشخص کن.`;
}
export function organizationActionSuggestions(category, organization, business = "") {
  const provider = business.trim() || category.label, services = category.services;
  return [
    { id: "needs", title: "نیاز و مخاطب را مشخص کن", detail: `برای ${organization.name} (${organization.kind}) مشخص کن ${provider} به کدام واحد یا گروه خدمت می‌دهد؛ ${organization.fit} خروجی: یک نیاز مشخص و معیار موفقیت.` },
    ...services.slice(0, 4).map((service, index) => ({ id: `service-${index + 1}`, title: service, detail: serviceDetail(service, organization.name, provider) })),
    { id: "request", title: "مسیر ثبت و پیگیری درخواست", detail: `برای درخواست‌های ${organization.name} فرم نیاز، راه تماس، کد پیگیری و وضعیت‌های \xABثبت‌شده، بررسی، اجرا، تحویل\xBB تعریف کن؛ هر درخواست مسئول و موعد داشته باشد.` },
    { id: "proposal", title: "پیشنهاد همکاری و قیمت شفاف", detail: `برای ${organization.name} محدودهٔ خدمات ${provider}، هزینه، زمان‌بندی، تعهد پشتیبانی و معیار پذیرش را بنویس و از مسیر رسمی سازمان تأیید بگیر.` },
    { id: "access", title: "دسترسی و مجوزهای لازم", detail: `پیش از دریافت اطلاعات ${organization.name}، مجوز همکاری و رضایت لازم را بگیر؛ نقش‌ها، حداقل دسترسی، نگهداری و حذف داده را مشخص کن. اتصال به سامانه‌های سازمان نیازمند مجوز و راه‌اندازی جداگانه است.` },
    { id: "pilot", title: "اجرای آزمایشی و تحویل مرحله‌ای", detail: `یک خدمت را با یک واحد از ${organization.name} آزمایش کن؛ مسئول، موعد و چک‌لیست تحویل تعیین کن، نتیجه و بازخورد را بگیر و پس از تأیید دامنهٔ اجرا را گسترش بده.` },
    { id: "improve", title: "پشتیبانی، گزارش و بهبود", detail: `برای ${organization.name} زمان پاسخ‌گویی و مسیر رسیدگی به مشکل تعیین کن؛ زمان انجام، درخواست‌های تکمیل‌شده و رضایت را گزارش بده و بر اساس نتایج، برنامهٔ دورهٔ بعد را اصلاح کن.` }
  ];
}
export function needsQuestions(categoryId) {
  return {
    education: ["چه دوره یا گروه آموزشی مدنظر است؟", "تعداد دانش‌آموزان یا کارکنان چقدر است؟"],
    health: ["کدام خدمت درمانی یا فرایند پذیرش مدنظر است؟", "چه اطلاعات حساسی باید محافظت شود؟"],
    retail: ["چه کالا یا فرایند فروش مدنظر است؟", "تعداد شعب یا سفارش‌های ماهانه چقدر است؟"],
    food: ["چه وعده، سفارش یا خدمت تغذیه‌ای مدنظر است؟", "تعداد وعده‌ها و محدودیت‌های غذایی چیست؟"],
    beauty: ["چه خدمات مراقبتی یا زیبایی مدنظر است؟", "تعداد مراجعه‌کنندگان و الزامات بهداشت چیست؟"],
    travel: ["مقصد و نوع سفر سازمانی چیست؟", "تعداد مسافران، تاریخ و محدودیت بودجه چیست؟"],
    automotive: ["چه خودروها و خدمات تعمیر یا نگهداری مدنظر است؟", "تعداد خودروها و برنامهٔ سرویس چیست؟"],
    realestate: ["چه ملک یا فرایند مدیریت املاک مدنظر است؟", "تعداد واحدها و محدودهٔ جغرافیایی چیست؟"],
    sports: ["چه برنامهٔ ورزشی یا تندرستی مدنظر است؟", "تعداد شرکت‌کنندگان و امکانات موجود چیست؟"],
    logistics: ["مبدأ، مقصد و نوع مرسوله چیست؟", "حجم ارسال و زمان تحویل مورد انتظار چیست؟"],
    agriculture: ["چه محصول یا خدمت کشاورزی مدنظر است؟", "مساحت، فصل کاری و مقدار موردنیاز چیست؟"],
    finance: ["چه فرایند مالی باید انجام شود؟", "چه مجوز یا سطح دسترسی لازم است؟"]
  }[categoryId] ?? ["کدام واحد سازمان از خدمات استفاده می‌کند؟", "تعداد کاربران و حجم کار چقدر است؟"];
}
export type BusinessSubcategory = { id: string; label: string; directoryId: string };
export type BusinessMainCategory = { id: string; label: string; children: BusinessSubcategory[] };
export const BUSINESS_MAIN_CATEGORIES: BusinessMainCategory[] = [{"id":"agriculture","label":"کشاورزی، دامپروری و منابع طبیعی","children":[{"id":"agriculture-1","label":"زراعت و باغداری","directoryId":"agriculture"},{"id":"agriculture-2","label":"گلخانه و گیاهان زینتی","directoryId":"agriculture"},{"id":"agriculture-3","label":"دام و طیور","directoryId":"agriculture"},{"id":"agriculture-4","label":"شیلات و آبزی‌پروری","directoryId":"agriculture"},{"id":"agriculture-5","label":"خدمات دامپزشکی","directoryId":"agriculture"},{"id":"agriculture-6","label":"جنگلداری و منابع طبیعی","directoryId":"agriculture"}]},{"id":"mining","label":"معدن و استخراج","children":[{"id":"mining-1","label":"استخراج معادن","directoryId":"general"},{"id":"mining-2","label":"اکتشاف و زمین‌شناسی","directoryId":"general"},{"id":"mining-3","label":"فرآوری مواد معدنی","directoryId":"general"},{"id":"mining-4","label":"تجهیزات و خدمات معدنی","directoryId":"general"}]},{"id":"industry","label":"تولید و صنعت","children":[{"id":"industry-1","label":"ماشین‌آلات و تجهیزات","directoryId":"general"},{"id":"industry-2","label":"فلزات و فولاد","directoryId":"general"},{"id":"industry-3","label":"نساجی و پوشاک","directoryId":"general"},{"id":"industry-4","label":"مواد شیمیایی و پلیمر","directoryId":"general"},{"id":"industry-5","label":"الکترونیک و لوازم خانگی","directoryId":"general"},{"id":"industry-6","label":"چاپ و بسته‌بندی","directoryId":"general"},{"id":"industry-7","label":"چوب و مبلمان","directoryId":"general"},{"id":"industry-8","label":"تولید قراردادی","directoryId":"general"}]},{"id":"energy","label":"انرژی و تأسیسات","children":[{"id":"energy-1","label":"نفت و گاز","directoryId":"general"},{"id":"energy-2","label":"برق و نیروگاه","directoryId":"general"},{"id":"energy-3","label":"انرژی خورشیدی و تجدیدپذیر","directoryId":"general"},{"id":"energy-4","label":"تأسیسات و بهینه‌سازی انرژی","directoryId":"general"}]},{"id":"environment","label":"آب، محیط‌زیست و پسماند","children":[{"id":"environment-1","label":"آب و فاضلاب","directoryId":"general"},{"id":"environment-2","label":"بازیافت و پسماند","directoryId":"general"},{"id":"environment-3","label":"خدمات محیط‌زیست","directoryId":"general"},{"id":"environment-4","label":"تصفیه و تجهیزات آب","directoryId":"general"}]},{"id":"construction","label":"ساختمان و زیرساخت","children":[{"id":"construction-1","label":"پیمانکاری و ساخت‌وساز","directoryId":"realestate"},{"id":"construction-2","label":"معماری و طراحی داخلی","directoryId":"realestate"},{"id":"construction-3","label":"مهندسی و نظارت","directoryId":"realestate"},{"id":"construction-4","label":"مصالح و تجهیزات ساختمان","directoryId":"realestate"},{"id":"construction-5","label":"راه‌سازی و زیرساخت","directoryId":"realestate"},{"id":"construction-6","label":"تعمیر و بازسازی","directoryId":"realestate"}]},{"id":"retail","label":"تجارت، فروشگاه و فروش آنلاین","children":[{"id":"retail-1","label":"فروشگاه مواد مصرفی","directoryId":"retail"},{"id":"retail-2","label":"پوشاک و مد","directoryId":"retail"},{"id":"retail-3","label":"لوازم دیجیتال","directoryId":"retail"},{"id":"retail-4","label":"فروشگاه اینترنتی","directoryId":"retail"},{"id":"retail-5","label":"عمده‌فروشی و پخش","directoryId":"retail"},{"id":"retail-6","label":"واردات و صادرات","directoryId":"retail"},{"id":"retail-7","label":"بازارگاه و واسطه‌گری","directoryId":"retail"},{"id":"retail-8","label":"صنایع دستی و هدایا","directoryId":"retail"}]},{"id":"automotive","label":"خودرو و خدمات وسایل نقلیه","children":[{"id":"automotive-1","label":"فروش و نمایندگی خودرو","directoryId":"automotive"},{"id":"automotive-2","label":"تعمیرگاه و سرویس خودرو","directoryId":"automotive"},{"id":"automotive-3","label":"قطعات و لوازم یدکی","directoryId":"automotive"},{"id":"automotive-4","label":"موتورسیکلت و دوچرخه","directoryId":"automotive"},{"id":"automotive-5","label":"اجاره خودرو","directoryId":"automotive"},{"id":"automotive-6","label":"کارواش و خدمات خودرو","directoryId":"automotive"}]},{"id":"transport","label":"حمل‌ونقل، انبار و لجستیک","children":[{"id":"transport-1","label":"پست و پیک","directoryId":"logistics"},{"id":"transport-2","label":"باربری و حمل کالا","directoryId":"logistics"},{"id":"transport-3","label":"حمل‌ونقل مسافر","directoryId":"logistics"},{"id":"transport-4","label":"انبارداری و زنجیره تأمین","directoryId":"logistics"},{"id":"transport-5","label":"مدیریت ناوگان","directoryId":"logistics"},{"id":"transport-6","label":"حمل هوایی، ریلی و دریایی","directoryId":"logistics"}]},{"id":"travel","label":"گردشگری و اقامت","children":[{"id":"travel-1","label":"هتل و اقامتگاه","directoryId":"travel"},{"id":"travel-2","label":"آژانس و تور گردشگری","directoryId":"travel"},{"id":"travel-3","label":"رزرو سفر و بلیت","directoryId":"travel"},{"id":"travel-4","label":"بوم‌گردی","directoryId":"travel"},{"id":"travel-5","label":"گردشگری سازمانی","directoryId":"travel"},{"id":"travel-6","label":"راهنمای سفر","directoryId":"travel"}]},{"id":"food","label":"غذا، رستوران و پذیرایی","children":[{"id":"food-1","label":"رستوران و فست‌فود","directoryId":"food"},{"id":"food-2","label":"کافه","directoryId":"food"},{"id":"food-3","label":"کترینگ و پذیرایی سازمانی","directoryId":"food"},{"id":"food-4","label":"قنادی و نانوایی","directoryId":"food"},{"id":"food-5","label":"تولید مواد غذایی","directoryId":"food"},{"id":"food-6","label":"توزیع و فروش مواد غذایی","directoryId":"food"}]},{"id":"technology","label":"فناوری اطلاعات و ارتباطات","children":[{"id":"technology-1","label":"نرم‌افزار و SaaS","directoryId":"general"},{"id":"technology-2","label":"هوش مصنوعی و داده","directoryId":"general"},{"id":"technology-3","label":"طراحی سایت و اپلیکیشن","directoryId":"general"},{"id":"technology-4","label":"امنیت سایبری","directoryId":"general"},{"id":"technology-5","label":"شبکه و زیرساخت ابری","directoryId":"general"},{"id":"technology-6","label":"مخابرات و اینترنت","directoryId":"general"},{"id":"technology-7","label":"بازی و محصولات دیجیتال","directoryId":"general"}]},{"id":"media","label":"رسانه، محتوا و تبلیغات","children":[{"id":"media-1","label":"تبلیغات و بازاریابی","directoryId":"general"},{"id":"media-2","label":"تولید محتوا","directoryId":"general"},{"id":"media-3","label":"انتشارات و خبر","directoryId":"general"},{"id":"media-4","label":"عکاسی و فیلم‌سازی","directoryId":"general"},{"id":"media-5","label":"طراحی گرافیک","directoryId":"general"},{"id":"media-6","label":"روابط عمومی","directoryId":"general"},{"id":"media-7","label":"مدیریت شبکه‌های اجتماعی","directoryId":"general"}]},{"id":"finance","label":"مالی، بیمه و حسابداری","children":[{"id":"finance-1","label":"حسابداری و مالیات","directoryId":"finance"},{"id":"finance-2","label":"بانک و خدمات مالی","directoryId":"finance"},{"id":"finance-3","label":"بیمه","directoryId":"finance"},{"id":"finance-4","label":"سرمایه‌گذاری و بازار سرمایه","directoryId":"finance"},{"id":"finance-5","label":"پرداخت و فین‌تک","directoryId":"finance"},{"id":"finance-6","label":"حسابرسی و مدیریت مالی","directoryId":"finance"}]},{"id":"realestate","label":"املاک و مدیریت دارایی","children":[{"id":"realestate-1","label":"مشاور املاک","directoryId":"realestate"},{"id":"realestate-2","label":"خرید و فروش ملک","directoryId":"realestate"},{"id":"realestate-3","label":"اجاره و مدیریت ملک","directoryId":"realestate"},{"id":"realestate-4","label":"مدیریت مجتمع","directoryId":"realestate"},{"id":"realestate-5","label":"ارزیابی و سرمایه‌گذاری ملکی","directoryId":"realestate"}]},{"id":"professional","label":"خدمات تخصصی و مشاوره","children":[{"id":"professional-1","label":"حقوقی و وکالت","directoryId":"general"},{"id":"professional-2","label":"مشاوره مدیریت","directoryId":"general"},{"id":"professional-3","label":"مشاوره منابع انسانی","directoryId":"general"},{"id":"professional-4","label":"مهندسی و خدمات فنی","directoryId":"general"},{"id":"professional-5","label":"پژوهش و توسعه","directoryId":"general"},{"id":"professional-6","label":"ترجمه","directoryId":"general"},{"id":"professional-7","label":"مشاوره کسب‌وکار","directoryId":"general"}]},{"id":"administrative","label":"خدمات اداری و پشتیبانی","children":[{"id":"administrative-1","label":"استخدام و کاریابی","directoryId":"general"},{"id":"administrative-2","label":"اجاره تجهیزات","directoryId":"general"},{"id":"administrative-3","label":"نظافت و نگهداری","directoryId":"general"},{"id":"administrative-4","label":"حفاظت و امنیت","directoryId":"general"},{"id":"administrative-5","label":"مرکز تماس و پشتیبانی","directoryId":"general"},{"id":"administrative-6","label":"برگزاری نمایشگاه و همایش","directoryId":"general"},{"id":"administrative-7","label":"خدمات دفتری","directoryId":"general"}]},{"id":"public","label":"خدمات عمومی و مدیریت شهری","children":[{"id":"public-1","label":"شهرداری و خدمات شهری","directoryId":"general"},{"id":"public-2","label":"خدمات شهروندی","directoryId":"general"},{"id":"public-3","label":"مدیریت عمومی","directoryId":"general"},{"id":"public-4","label":"توسعه محلی","directoryId":"general"},{"id":"public-5","label":"خدمات ایمنی و امداد","directoryId":"general"}]},{"id":"education","label":"آموزش و پژوهش","children":[{"id":"education-1","label":"مدرسه و مهدکودک","directoryId":"education"},{"id":"education-2","label":"دانشگاه و آموزش عالی","directoryId":"education"},{"id":"education-3","label":"آموزشگاه زبان","directoryId":"education"},{"id":"education-4","label":"آموزش مهارتی و فنی","directoryId":"education"},{"id":"education-5","label":"آموزش آنلاین","directoryId":"education"},{"id":"education-6","label":"آموزش سازمانی","directoryId":"education"},{"id":"education-7","label":"پژوهش و خدمات آموزشی","directoryId":"education"}]},{"id":"health","label":"سلامت، درمان و خدمات اجتماعی","children":[{"id":"health-1","label":"پزشکی و کلینیک","directoryId":"health"},{"id":"health-2","label":"دندان‌پزشکی","directoryId":"health"},{"id":"health-3","label":"داروخانه و تجهیزات پزشکی","directoryId":"health"},{"id":"health-4","label":"روان‌شناسی و مشاوره","directoryId":"health"},{"id":"health-5","label":"تغذیه و توان‌بخشی","directoryId":"health"},{"id":"health-6","label":"مراقبت سالمندان و پرستاری","directoryId":"health"},{"id":"health-7","label":"خدمات مددکاری","directoryId":"health"}]},{"id":"beauty","label":"زیبایی و مراقبت شخصی","children":[{"id":"beauty-1","label":"آرایشگاه و سالن زیبایی","directoryId":"beauty"},{"id":"beauty-2","label":"خدمات پوست و مو","directoryId":"beauty"},{"id":"beauty-3","label":"ناخن و آرایش","directoryId":"beauty"},{"id":"beauty-4","label":"محصولات آرایشی و بهداشتی","directoryId":"beauty"},{"id":"beauty-5","label":"آموزش زیبایی","directoryId":"beauty"},{"id":"beauty-6","label":"اسپا و مراقبت شخصی","directoryId":"beauty"}]},{"id":"arts","label":"فرهنگ، هنر و سرگرمی","children":[{"id":"arts-1","label":"هنر و صنایع خلاق","directoryId":"general"},{"id":"arts-2","label":"موسیقی و اجرا","directoryId":"general"},{"id":"arts-3","label":"سینما و تئاتر","directoryId":"general"},{"id":"arts-4","label":"موزه و میراث فرهنگی","directoryId":"general"},{"id":"arts-5","label":"تفریح و سرگرمی","directoryId":"general"},{"id":"arts-6","label":"رویدادهای فرهنگی","directoryId":"general"}]},{"id":"sports","label":"ورزش و تندرستی","children":[{"id":"sports-1","label":"باشگاه و بدنسازی","directoryId":"sports"},{"id":"sports-2","label":"مربیگری","directoryId":"sports"},{"id":"sports-3","label":"مسابقات و رویداد ورزشی","directoryId":"sports"},{"id":"sports-4","label":"مجموعه و تجهیزات ورزشی","directoryId":"sports"},{"id":"sports-5","label":"آموزش ورزشی","directoryId":"sports"},{"id":"sports-6","label":"تندرستی و آمادگی جسمانی","directoryId":"sports"}]},{"id":"social","label":"انجمن‌ها، خیریه و خدمات خانگی","children":[{"id":"social-1","label":"خیریه و سازمان مردم‌نهاد","directoryId":"general"},{"id":"social-2","label":"انجمن و اتحادیه","directoryId":"general"},{"id":"social-3","label":"تعمیرات و خدمات منزل","directoryId":"general"},{"id":"social-4","label":"خدمات خانوار","directoryId":"general"},{"id":"social-5","label":"خدمات بین‌المللی","directoryId":"general"},{"id":"social-6","label":"سایر کسب‌وکارها","directoryId":"general"}]}];
export function findBusinessSubcategory(mainId, childId) {
  return BUSINESS_MAIN_CATEGORIES.find((item) => item.id === mainId)?.children.find((item) => item.id === childId);
}
export function businessMainForDirectory(directoryId) {
  return BUSINESS_MAIN_CATEGORIES.find((item) => item.id === directoryId)?.id ?? BUSINESS_MAIN_CATEGORIES.find((item) => item.children.some((child) => child.directoryId === directoryId))?.id ?? "social";
}
