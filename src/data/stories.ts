import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'gem'
  | 'heart'
  | 'sparkles'
  | 'crown'
  | 'droplets'
  | 'gift'
  | 'flower'
  | 'star';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-pearl',
    title: 'گردنبند مروارید',
    icon: 'gem',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'ظرافت دولایه با آویز مروارید و قلب',
        caption: 'انتخاب رنگ رزگلد، طلایی شامپاینی و نقره‌ای برای استایل‌های لطیف و مدرن.',
        accentLabel: 'زیورآلات ترند',
        targetProductId: 'antik-pearl-necklace',
        gradientClass: 'from-[#c72c72] via-[#df4e8f] to-[#b82567]',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع طول زنجیر و رنگ روکش',
        caption: 'در صفحه محصول می‌توانید رنگ روکش و سایز زنجیر دلخواهتان را مقایسه و انتخاب کنید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'antik-pearl-necklace',
        gradientClass: 'from-[#b82567] via-[#d63b80] to-[#9c1d56]',
      },
    ],
  },
  {
    id: 'story-joybox',
    title: 'باکس خوشحالی',
    icon: 'gift',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'هدیه‌ای آماده برای ساختن لبخند',
        caption: 'باکس شکوفه رز شامل دستبند آویزدار، آینه جیبی گل‌دار، عطر مینی و اسکرانچی ساتن.',
        accentLabel: 'خوشحالی‌فروشی',
        targetProductId: 'antik-joy-gift-box',
        gradientClass: 'from-[#d6337c] via-[#e65a98] to-[#b82366]',
      },
    ],
  },
  {
    id: 'story-lips',
    title: 'تینت و لیپ اویل',
    icon: 'sparkles',
    badge: 'ترند',
    slides: [
      {
        id: 'st-3-1',
        headline: 'درخشش طبیعی لب در سه شید دخترانه',
        caption: 'ست دوتایی تینت مخملی سبک و لیپ اویل براق در شیدهای صورتی رز، هلویی و آلبالویی.',
        accentLabel: 'آرایش روزانه',
        targetProductId: 'antik-velvet-lip-duo',
        gradientClass: 'from-[#cf2f76] via-[#e35595] to-[#b02261]',
      },
    ],
  },
  {
    id: 'story-hair',
    title: 'اکسسوری مو',
    icon: 'crown',
    slides: [
      {
        id: 'st-4-1',
        headline: 'کلیپس صدفی و پاپیون ساتن',
        caption: 'رنگ‌های پاستلی ملایم برای جمع‌کردن سریع مو بدون کشیدگی و با جلوه‌ای مرتب.',
        accentLabel: 'استایل فانتزی',
        targetProductId: 'antik-pearl-claw-set',
        gradientClass: 'from-[#bf3574] via-[#d95892] to-[#a62660]',
      },
    ],
  },
  {
    id: 'story-skincare',
    title: 'مراقبت پوست',
    icon: 'droplets',
    slides: [
      {
        id: 'st-5-1',
        headline: 'آبرسانی و آرامش با کوارتز صورتی',
        caption: 'ست سرم آبرسان سبک ۳۰ میلی‌لیتری همراه با رولر دوقلو برای روتین صبح و شب.',
        accentLabel: 'مراقبت فردی',
        targetProductId: 'antik-glow-skincare-set',
        gradientClass: 'from-[#c83476] via-[#df5895] to-[#a92460]',
      },
    ],
  },
  {
    id: 'story-scrunchie',
    title: 'اسکرانچی ساتن',
    icon: 'flower',
    slides: [
      {
        id: 'st-6-1',
        headline: 'پک سه‌عددی پاستلی ضدشکستگی مو',
        caption: 'پارچه ساتن نرم در رنگ‌های صورتی، کرم و سبز مریم‌گلی؛ مناسب استفاده روزمره.',
        accentLabel: 'لطافت مو',
        targetProductId: 'antik-satin-scrunchie-trio',
        gradientClass: 'from-[#c53a79] via-[#e1609a] to-[#a82962]',
      },
    ],
  },
  {
    id: 'story-bracelet',
    title: 'دستبند قلب',
    icon: 'heart',
    slides: [
      {
        id: 'st-7-1',
        headline: 'چارم قلب و مروارید ظریف',
        caption: 'قابل تنظیم از ۱۶ تا ۲۰ سانتی‌متر، ایده‌آل برای ست‌کردن با ساعت مچی.',
        accentLabel: 'زیورآلات ظریف',
        targetProductId: 'antik-charm-bracelet',
        gradientClass: 'from-[#d13279] via-[#e45696] to-[#b22363]',
      },
    ],
  },
  {
    id: 'story-blush',
    title: 'رژگونه پاستلی',
    icon: 'star',
    slides: [
      {
        id: 'st-8-1',
        headline: 'طراوت طبیعی گونه‌ها در چند ثانیه',
        caption: 'بافت نرم و محوشونده در پکیج آینه‌دار مناسب کیف روزانه.',
        accentLabel: 'زیبایی روزمره',
        targetProductId: 'antik-peach-blush-compact',
        gradientClass: 'from-[#cd3679] via-[#e55d9a] to-[#ad2662]',
      },
    ],
  },
];
