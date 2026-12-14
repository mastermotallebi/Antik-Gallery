import type { CategoryId } from './categories';

import pearlNecklaceImg from '../assets/images/product_pearl_necklace_1797251595284.jpg';
import velvetLipstickImg from '../assets/images/product_velvet_lipstick_1797251596552.jpg';
import clawClipSetImg from '../assets/images/product_claw_clip_set_1797251593607.jpg';
import giftBoxJoyImg from '../assets/images/product_gift_box_joy_1797251596215.jpg';

import charmBraceletSvg from '../assets/images/product_charm_bracelet.svg';
import hoopEarringsSvg from '../assets/images/product_hoop_earrings.svg';
import satinScrunchiesSvg from '../assets/images/product_satin_scrunchies.svg';
import hydratingSerumSvg from '../assets/images/product_hydrating_serum.svg';
import compactMirrorSvg from '../assets/images/product_compact_mirror.svg';
import blushCompactSvg from '../assets/images/product_blush_compact.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  colorGroupLabel?: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'antik-pearl-necklace',
    title: 'گردنبند دولایه مروارید و قلب گالری آنتیک',
    englishModel: 'Pearl Heart Layered Necklace',
    brandName: 'Gallery Antik',
    categoryId: 'jewelry',
    categoryLabel: 'زیورآلات و بدلیجات',
    colorGroupLabel: 'رنگ روکش',
    image: pearlNecklaceImg,
    gallery: [pearlNecklaceImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب‌ترین',
    bestSellerRank: 1,
    shortDescription:
      'گردنبند دولایه ظریف با پلاک قلب مینیمال و آویز مروارید پرورشی مناسب استایل روزمره و هدیه.',
    fullDescription:
      'این گردنبند دولایه نمونه با طراحی ظریف و زنجیر دوطبقه‌اش به‌راحتی روی یقه می‌نشیند و به استایل‌های روزمره یا مهمانی جلوه‌ای لطیف و زنانه می‌بخشد. جزئیات قیمت، رنگ روکش و موجودی این صفحه برای نمایش ساختار فروشگاه نمونه گالری آنتیک تنظیم شده است.',
    variants: [
      {
        id: 'pearl-rosegold-45',
        label: 'رزگلد · زنجیر ۴۵ سانتی‌متری',
        colorName: 'رزگلد ملایم',
        colorHex: '#d99b82',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '۴۵ سانتی‌متر + ۵ سانتی‌متر رگلاژ',
        price: 485000,
        originalPrice: 560000,
        stock: 9,
        image: pearlNecklaceImg,
      },
      {
        id: 'pearl-champagne-40',
        label: 'طلایی شامپاینی · زنجیر ۴۰ سانتی‌متری',
        colorName: 'طلایی شامپاینی',
        colorHex: '#d4af37',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '۴۰ سانتی‌متر + ۵ سانتی‌متر رگلاژ',
        price: 465000,
        originalPrice: 540000,
        stock: 5,
        image: pearlNecklaceImg,
      },
      {
        id: 'pearl-silver-45',
        label: 'نقره‌ای روشن · زنجیر ۴۵ سانتی‌متری',
        colorName: 'نقره‌ای روشن',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'طول زنجیر',
        optionValue: '۴۵ سانتی‌متر + ۵ سانتی‌متر رگلاژ',
        price: 450000,
        stock: 0,
        image: pearlNecklaceImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'گردنبند دولایه زنجیر ظریف (اطلاعات نمونه)' },
      { label: 'جزئیات آویز', value: 'قلب ظریف و آویز مروارید سفید قطر ۸ میلی‌متر' },
      { label: 'جنس پایه', value: 'آلیاژ با روکش رنگ ثابت نمونه' },
      { label: 'نوع قفل', value: 'قفل طوطی‌شکل همراه با زنجیر افزایش سایز' },
      { label: 'نگهداری پیشنهادی', value: 'دور از عطر مستقیم، رطوبت مداوم و مواد شوینده' },
    ],
    faqs: [
      {
        question: 'آیا دو لایه زنجیر این گردنبند به‌هم متصل هستند؟',
        answer: 'در طراحی این مدل نمونه، دو ردیف زنجیر روی یک قفل مشترک قرار دارند تا هنگام استفاده در هم نپیچند و طول آن با زنجیر اضافه قابل تنظیم باشد.',
      },
      {
        question: 'چطور می‌توان درخشندگی بدلیجات را طولانی‌تر حفظ کرد؟',
        answer: 'پس از استفاده، زیورآلات را با دستمال نرم و خشک تمیز کرده و در جعبه دربسته یا کیسه پارچه‌ای جداگانه نگهداری کنید.',
      },
    ],
  },
  {
    id: 'antik-velvet-lip-duo',
    title: 'تینت مخملی و لیپ اویل براق لب گالری آنتیک',
    englishModel: 'Velvet Tint & Lip Oil Duo',
    brandName: 'Gallery Antik',
    categoryId: 'cosmetics',
    categoryLabel: 'محصولات آرایشی',
    colorGroupLabel: 'شید رنگ',
    image: velvetLipstickImg,
    gallery: [velvetLipstickImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند روز',
    bestSellerRank: 2,
    shortDescription:
      'ست دوتایی تینت لب با بافت سبک و لیپ اویل آبرسان برای جلوه‌ای شاداب، طبیعی و دخترانه.',
    fullDescription:
      'این ست آرایشی نمونه برای ایجاد حس تازگی و درخشش ملایم روی لب‌ها طراحی شده است؛ می‌توانید تینت مخملی را برای رنگ‌دهی طبیعی به تنهایی استفاده کنید یا لیپ اویل شفاف را برای جلوه‌ای براق روی آن بزنید.',
    variants: [
      {
        id: 'lip-rose-berry',
        label: 'صورتی رز (Rose Berry) · دو عددی',
        colorName: 'صورتی رز',
        colorHex: '#df7a9c',
        optionGroupLabel: 'نوع جلوه',
        optionValue: 'تینت مات مخملی + لیپ اویل براق',
        price: 390000,
        originalPrice: 450000,
        stock: 14,
        image: velvetLipstickImg,
      },
      {
        id: 'lip-peach-glow',
        label: 'هلویی ملایم (Peach Glow) · دو عددی',
        colorName: 'هلویی ملایم',
        colorHex: '#f29b82',
        optionGroupLabel: 'نوع جلوه',
        optionValue: 'تینت مات مخملی + لیپ اویل براق',
        price: 390000,
        stock: 8,
        image: velvetLipstickImg,
      },
      {
        id: 'lip-cherry-tint',
        label: 'آلبالویی لطیف (Soft Cherry) · دو عددی',
        colorName: 'آلبالویی لطیف',
        colorHex: '#c92a72',
        optionGroupLabel: 'نوع جلوه',
        optionValue: 'تینت مات مخملی + لیپ اویل براق',
        price: 410000,
        stock: 6,
        image: velvetLipstickImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'ست دوتایی تینت لب و روغن لب (نمونه)' },
      { label: 'حجم هر محصول', value: 'تینت ۴.۵ میلی‌لیتر · لیپ اویل ۵ میلی‌لیتر' },
      { label: 'جلوه نهایی', value: 'مخملی طبیعی تا براق و شیشه‌ای' },
      { label: 'کاربرد روزانه', value: 'بافت سبک بدون ایجاد حس سنگینی یا چسبندگی' },
    ],
    faqs: [
      {
        question: 'آیا لیپ اویل بدون تینت هم قابل استفاده است؟',
        answer: 'بله، لیپ اویل به‌تنهایی برق ملایم و ظاهری مرتب به لب‌ها می‌دهد و در کنار تینت جلوه رنگ آن را دوچندان می‌کند.',
      },
    ],
  },
  {
    id: 'antik-pearl-claw-set',
    title: 'ست کلیپس استات مرواریدی و گیره پاپیون ساتن',
    englishModel: 'Pastel Claw Clip & Satin Bow Set',
    brandName: 'Gallery Antik',
    categoryId: 'hair-accessories',
    categoryLabel: 'اکسسوری مو و فانتزی',
    colorGroupLabel: 'رنگ‌بندی ست',
    image: clawClipSetImg,
    gallery: [clawClipSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'فانتزی',
    bestSellerRank: 3,
    shortDescription:
      'ست سه‌تکه شامل دو کلیپس استات با درخشش صدفی و یک گیره پاپیونی ساتن سبک برای بستن راحت مو.',
    fullDescription:
      'اکسسوری‌های مو با رنگ‌های پاستلی و فرم پاپیونی جزو محبوب‌ترین ترندهای استایل دخترانه هستند. این ست نمونه برای جمع‌کردن سریع مو بدون کشیدگی و تکمیل استایل روزانه یا کژوال طراحی شده است.',
    variants: [
      {
        id: 'clip-blush-cream',
        label: 'صورتی پاستلی و کرم صدفی · ست ۳ عددی',
        colorName: 'صورتی و کرم صدفی',
        colorHex: '#eebbc9',
        optionGroupLabel: 'تعداد و سایز',
        optionValue: '۲ کلیپس ۸ سانتی‌متری + ۱ پاپیون',
        price: 295000,
        originalPrice: 345000,
        stock: 16,
        image: clawClipSetImg,
      },
      {
        id: 'clip-ivory-champagne',
        label: 'شیری صدفی و شامپاینی · ست ۳ عددی',
        colorName: 'شیری و شامپاینی',
        colorHex: '#f1e4d3',
        optionGroupLabel: 'تعداد و سایز',
        optionValue: '۲ کلیپس ۸ سانتی‌متری + ۱ پاپیون',
        price: 295000,
        stock: 7,
        image: clawClipSetImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'پک اکسسوری مو فانتزی (اطلاعات نمونه)' },
      { label: 'اقلام بسته', value: '۲ عدد کلیپس استات متوسط + ۱ عدد گیره پاپیون ساتن' },
      { label: 'جنس بدنه', value: 'رزین استات براق و پارچه ساتن لطیف' },
      { label: 'فنر و گیره', value: 'فنر فلزی محکم با لبه‌های نرم برای حفظ سلامت مو' },
    ],
    faqs: [
      {
        question: 'این کلیپس‌ها برای چه حجم مویی مناسب‌اند؟',
        answer: 'سایز ۸ سانتی‌متری برای جمع‌کردن کامل موهای با حجم کم تا متوسط و مدل‌های نیمه‌باز روی موهای پرپشت مناسب است.',
      },
    ],
  },
  {
    id: 'antik-joy-gift-box',
    title: 'باکس هدیه «خوشحالی‌فروشی» مدل شکوفه رز',
    englishModel: 'Antik Joy Gift Box',
    brandName: 'Gallery Antik',
    categoryId: 'gifts',
    categoryLabel: 'ست و باکس هدیه',
    colorGroupLabel: 'نوع پکیج',
    image: giftBoxJoyImg,
    gallery: [giftBoxJoyImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد هدیه',
    bestSellerRank: 4,
    shortDescription:
      'باکس هدیه آماده با حال‌وهوای خوشحالی شامل دستبند ظریف، آینه جیبی گل‌دار، عطر مینیاتوری و اسکرانچی ساتن.',
    fullDescription:
      'باکس «شکوفه رز» با الهام از ایده خوشحالی‌فروشی گالری آنتیک آماده شده تا بدون نیاز به جستجوی جداگانه، یک هدیه کامل، خوش‌رنگ و دوست‌داشتنی برای تولد، سالگرد یا خوشحال‌کردن خودتان داشته باشید.',
    variants: [
      {
        id: 'gift-classic-4pc',
        label: 'باکس صورتی کلاسیک · ۴ تکه کامل',
        colorName: 'صورتی شکوفه',
        colorHex: '#f2b5cb',
        optionGroupLabel: 'چیدمان باکس',
        optionValue: 'دستبند + آینه جیبی + عطر مینی + اسکرانچی',
        price: 890000,
        originalPrice: 1050000,
        stock: 10,
        image: giftBoxJoyImg,
      },
      {
        id: 'gift-mini-3pc',
        label: 'باکس مینیمال رز · ۳ تکه',
        colorName: 'رز ملایم',
        colorHex: '#e495b3',
        optionGroupLabel: 'چیدمان باکس',
        optionValue: 'دستبند + آینه جیبی + اسکرانچی ساتن',
        price: 680000,
        stock: 6,
        image: giftBoxJoyImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'پکیج هدیه آماده در جعبه سخت (نمونه)' },
      { label: 'اقلام موجود در نسخه کامل', value: 'دستبند آویزدار، آینه جیبی دوقاب، مینی‌پرفیوم گلی، کش مو ساتن' },
      { label: 'ابعاد جعبه', value: '۲۰ × ۲۰ × ۷ سانتی‌متر با کاغذ پوستی صورتی' },
      { label: 'مناسب برای', value: 'هدیه تولد، سورپرایز دوستانه و هدیه‌های خاص دخترانه' },
    ],
    faqs: [
      {
        question: 'آیا باکس هدیه با بسته‌بندی آماده ارسال می‌شود؟',
        answer: 'بله، در این پکیج نمونه تمام اقلام به‌صورت مرتب داخل باکس هاردباکس صورتی و کاغذ محافظ چیده شده‌اند.',
      },
    ],
  },
  {
    id: 'antik-glow-skincare-set',
    title: 'ست سرم آبرسان گلاب و رولر کوارتز صورتی',
    englishModel: 'Rose Glow Serum & Quartz Roller',
    brandName: 'Gallery Antik',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت فردی و بهداشتی',
    colorGroupLabel: 'نسخه روتین',
    image: hydratingSerumSvg,
    gallery: [hydratingSerumSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ترکیب سرم آبرسان سبک روزانه و ماساژور سنگ کوارتز صورتی برای طراوت و آرامش پوست.',
    fullDescription:
      'روتین مراقبت فردی زمانی لذت‌بخش‌تر می‌شود که با ابزارهای زیبا و حس آرامش همراه باشد. این ست نمونه شامل یک سرم آبرسان سبک با بطری قطره‌چکان و یک رولر دوقلو برای ماساژ ملایم صورت است.',
    variants: [
      {
        id: 'skin-duo-set',
        label: 'ست کامل سرم ۳۰ میل + رولر کوارتز',
        colorName: 'صورتی کوارتز',
        colorHex: '#f5b4ce',
        optionGroupLabel: 'حجم و اقلام',
        optionValue: 'سرم ۳۰ میلی‌لیتر + رولر دوقلو',
        price: 540000,
        originalPrice: 620000,
        stock: 11,
        image: hydratingSerumSvg,
      },
      {
        id: 'skin-serum-only',
        label: 'فقط سرم آبرسان ۳۰ میلی‌لیتر',
        colorName: 'شفاف صورتی',
        colorHex: '#f8d3e2',
        optionGroupLabel: 'حجم و اقلام',
        optionValue: 'بطری قطره‌چکان ۳۰ میلی‌لیتر',
        price: 340000,
        stock: 15,
        image: hydratingSerumSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'ست مراقبت پوست و ماساژ صورت (اطلاعات نمونه)' },
      { label: 'حجم سرم', value: '۳۰ میلی‌لیتر' },
      { label: 'نوع رولر', value: 'ماساژور دوطرفه برای گونه، پیشانی و زیر چشم' },
      { label: 'نحوه نگهداری', value: 'شست‌وشوی سر رولر پس از هر بار استفاده با آب ولرم و خشک‌کردن کامل' },
    ],
    faqs: [
      {
        question: 'بهترین زمان استفاده از رولر صورت چه زمانی است؟',
        answer: 'معمولاً پس از شست‌وشوی صورت و زدن سرم یا مرطوب‌کننده، برای جذب بهتر و حس خنکی و شادابی استفاده می‌شود.',
      },
    ],
  },
  {
    id: 'antik-charm-bracelet',
    title: 'دستبند زنجیری آویز قلب و مروارید گالری آنتیک',
    englishModel: 'Dainty Heart & Pearl Bracelet',
    brandName: 'Gallery Antik',
    categoryId: 'jewelry',
    categoryLabel: 'زیورآلات و بدلیجات',
    colorGroupLabel: 'رنگ روکش',
    image: charmBraceletSvg,
    gallery: [charmBraceletSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'دستبند زنجیری سبک با چارم قلب صورتی و دانه‌های مروارید ظریف قابل ست‌کردن با ساعت و النگو.',
    fullDescription:
      'طراحی ظریف و فانتزی این دستبند نمونه باعث می‌شود هم به‌تنهایی و هم در کنار ساعت مچی یا دستبندهای دیگر، جلوه‌ای مرتب و شاداب روی مچ ایجاد کند.',
    variants: [
      {
        id: 'brace-rosegold',
        label: 'رزگلد با آویز قلب صورتی',
        colorName: 'رزگلد',
        colorHex: '#d99b82',
        optionGroupLabel: 'اندازه مچ',
        optionValue: '۱۶ تا ۲۰ سانتی‌متر (قابل تنظیم)',
        price: 320000,
        originalPrice: 370000,
        stock: 12,
        image: charmBraceletSvg,
      },
      {
        id: 'brace-silver',
        label: 'نقره‌ای با آویز قلب صورتی',
        colorName: 'نقره‌ای',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'اندازه مچ',
        optionValue: '۱۶ تا ۲۰ سانتی‌متر (قابل تنظیم)',
        price: 310000,
        stock: 7,
        image: charmBraceletSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'دستبند زنجیری آویزدار (نمونه)' },
      { label: 'طول دستبند', value: '۱۶ سانتی‌متر + ۴ سانتی‌متر زنجیر تنظیم سایز' },
      { label: 'تزئینات', value: 'پلاک قلب میناکاری ملایم و مروارید پرورشی کوچک' },
    ],
    faqs: [
      {
        question: 'آیا سایز دستبند برای مچ‌های ظریف هم مناسب است؟',
        answer: 'بله، به کمک حلقه‌های انتهایی زنجیر رگلاژ می‌توانید اندازه آن را از ۱۶ تا ۲۰ سانتی‌متر تنظیم کنید.',
      },
    ],
  },
  {
    id: 'antik-pearl-earrings',
    title: 'گوشواره حلقه بیضی و آویز مروارید مینیمال',
    englishModel: 'Oval Pearl Drop Earrings',
    brandName: 'Gallery Antik',
    categoryId: 'jewelry',
    categoryLabel: 'زیورآلات و بدلیجات',
    colorGroupLabel: 'رنگ فلز',
    image: hoopEarringsSvg,
    gallery: [hoopEarringsSvg],
    hasVariants: false,
    bestSellerRank: 7,
    shortDescription:
      'گوشواره سبک و خوش‌فرم با حلقه بیضی رزگلد و مروارید سفید درخشان بدون ایجاد سنگینی روی گوش.',
    fullDescription:
      'ترکیب فرم هندسی مدرن و مروارید کلاسیک در این گوشواره نمونه، انتخابی همه‌کاره برای استایل‌های روزمره، دانشگاه، محل کار و مهمانی‌های عصرانه می‌سازد.',
    variants: [
      {
        id: 'earring-rosegold-std',
        label: 'رزگلد و مروارید سفید',
        colorName: 'رزگلد و صدفی',
        colorHex: '#e3a58e',
        optionGroupLabel: 'ابعاد',
        optionValue: 'ارتفاع ۳.۲ سانتی‌متر · بسیار سبک',
        price: 275000,
        stock: 18,
        image: hoopEarringsSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'گوشواره میخی آویزدار (نمونه)' },
      { label: 'ارتفاع کلی', value: '۳.۲ سانتی‌متر' },
      { label: 'وزن تقریبی جفت', value: 'حدود ۶ گرم (سبک برای استفاده طولانی)' },
    ],
    faqs: [
      {
        question: 'نوع قفل پشتی گوشواره چیست؟',
        answer: 'دارای میخی ظریف و پشتی محکم برای قرارگیری راحت و ایمن روی گوش است.',
      },
    ],
  },
  {
    id: 'antik-satin-scrunchie-trio',
    title: 'پک سه عددی اسکرانچی ساتن ابریشمی پاستلی',
    englishModel: 'Pastel Satin Scrunchie Trio',
    brandName: 'Gallery Antik',
    categoryId: 'hair-accessories',
    categoryLabel: 'اکسسوری مو و فانتزی',
    colorGroupLabel: 'پالت رنگی',
    image: satinScrunchiesSvg,
    gallery: [satinScrunchiesSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 8,
    shortDescription:
      'کش موهای پارچه‌ای ساتن با لطافت بالا برای جلوگیری از شکستگی مو و ایجاد استایل نرم و مرتب.',
    fullDescription:
      'پارچه ساتن لطیف اصطحکاک کمتری با تار مو دارد و از کشیدگی یا رد انداختن روی مو جلوگیری می‌کند. این پک سه‌تایی نمونه با رنگ‌های هماهنگ، برای استفاده روزمره یا بستن مو روی مچ دست کاربردی است.',
    variants: [
      {
        id: 'scrunchie-pastel-trio',
        label: 'پالت صورتی، کرم و سبز مریم‌گلی',
        colorName: 'صورتی پاستلی و کرم',
        colorHex: '#f4c2d7',
        optionGroupLabel: 'تعداد در بسته',
        optionValue: 'بسته ۳ عددی سایز استاندارد',
        price: 185000,
        originalPrice: 225000,
        stock: 24,
        image: satinScrunchiesSvg,
      },
      {
        id: 'scrunchie-berry-trio',
        label: 'پالت رز، یاسی و شامپاینی',
        colorName: 'رز و یاسی',
        colorHex: '#d892b4',
        optionGroupLabel: 'تعداد در بسته',
        optionValue: 'بسته ۳ عددی سایز استاندارد',
        price: 185000,
        stock: 13,
        image: satinScrunchiesSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'کش مو اسکرانچی ساتن (اطلاعات نمونه)' },
      { label: 'تعداد در پک', value: '۳ عدد در سه رنگ هماهنگ' },
      { label: 'جنس پارچه', value: 'ساتن لطیف با کش داخلی مقاوم' },
    ],
    faqs: [
      {
        question: 'آیا اسکرانچی ساتن قابل شست‌وشو است؟',
        answer: 'بله، شست‌وشوی ملایم با دست و آب خنک و خشک‌کردن در سایه لطافت پارچه را حفظ می‌کند.',
      },
    ],
  },
  {
    id: 'antik-peach-blush-compact',
    title: 'رژگونه فشرده آینه‌دار با جلوه طبیعی روزانه',
    englishModel: 'Silky Glow Blush Compact',
    brandName: 'Gallery Antik',
    categoryId: 'cosmetics',
    categoryLabel: 'محصولات آرایشی',
    colorGroupLabel: 'شید رنگ',
    image: blushCompactSvg,
    gallery: [blushCompactSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'رژگونه پودری نرم با پیگمنت ملایم و قابل لایه‌سازی در بسته‌بندی جمع‌وجور آینه‌دار.',
    fullDescription:
      'اگر به آرایش سبک و شاداب علاقه‌مند هستید، این رژگونه نمونه با بافت ابریشمی به‌خوبی روی پوست محو می‌شود و بدون ایجاد لک، طراوت طبیعی به گونه‌ها می‌دهد.',
    variants: [
      {
        id: 'blush-pink-petal',
        label: 'گلبرگ صورتی (Pink Petal)',
        colorName: 'گلبرگ صورتی',
        colorHex: '#f28aa8',
        optionGroupLabel: 'وزن و نوع جلوه',
        optionValue: '۶ گرم · مات لطیف',
        price: 315000,
        originalPrice: 365000,
        stock: 9,
        image: blushCompactSvg,
      },
      {
        id: 'blush-apricot',
        label: 'زردآلویی گرم (Warm Apricot)',
        colorName: 'زردآلویی گرم',
        colorHex: '#f49d80',
        optionGroupLabel: 'وزن و نوع جلوه',
        optionValue: '۶ گرم · شاین بسیار ملایم',
        price: 315000,
        stock: 5,
        image: blushCompactSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'رژگونه فشرده آینه‌دار (نمونه)' },
      { label: 'وزن خالص', value: '۶ گرم' },
      { label: 'امکانات پکیج', value: 'درب لولایی همراه با آینه داخلی' },
    ],
    faqs: [],
  },
  {
    id: 'antik-pocket-mirror-gift',
    title: 'ست آینه جیبی گل‌دار و عطر مینیاتوری کیف',
    englishModel: 'Floral Mirror & Mini Mist Set',
    brandName: 'Gallery Antik',
    categoryId: 'gifts',
    categoryLabel: 'ست و باکس هدیه',
    colorGroupLabel: 'طرح ست',
    image: compactMirrorSvg,
    gallery: [compactMirrorSvg],
    hasVariants: false,
    shortDescription:
      'دو همراه همیشگی داخل کیف: آینه دوقاب با طرح گل‌دار فانتزی و شیشه عطر ۱۵ میلی‌لیتری گلی.',
    fullDescription:
      'این ست ظریف و خوش‌رنگ برای داخل کیف روزمره یا هدیه‌های کوچک و پرانرژی طراحی شده است؛ آینه جیبی جمع‌وجور در کنار عطر مینیاتوری با پاپیون صورتی هر بار استفاده را دلنشین‌تر می‌کند.',
    variants: [
      {
        id: 'mirror-floral-std',
        label: 'طرح شکوفه رز صورتی',
        colorName: 'شکوفه رز',
        colorHex: '#f49ac1',
        optionGroupLabel: 'اقلام ست',
        optionValue: 'آینه جیبی ۷ سانتی‌متری + عطر ۱۵ میل',
        price: 420000,
        stock: 11,
        image: compactMirrorSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'ست آینه جیبی و عطر مینیاتوری (نمونه)' },
      { label: 'قطر آینه', value: '۷ سانتی‌متر (دور فلزی رزگلد)' },
      { label: 'حجم عطر مینیاتوری', value: '۱۵ میلی‌لیتر مناسب کیف' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
