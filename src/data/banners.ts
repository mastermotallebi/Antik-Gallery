import type { CategoryId } from './categories';

import heroAccessoriesImg from '../assets/images/hero_antik_accessories_1797251592552.jpg';
import heroCosmeticsImg from '../assets/images/hero_antik_cosmetics_1797251594618.jpg';
import giftBoxJoyImg from '../assets/images/product_gift_box_joy_1797251596215.jpg';
import pearlNecklaceImg from '../assets/images/product_pearl_necklace_1797251595284.jpg';
import velvetLipstickImg from '../assets/images/product_velvet_lipstick_1797251596552.jpg';
import clawClipSetImg from '../assets/images/product_claw_clip_set_1797251593607.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-accessories',
    eyebrow: 'خوشحالی‌فروشی گالری آنتیک',
    title: 'زیورآلات و اکسسوری‌های خاص روزمره',
    subtitle: 'ترکیب ظرافت مروارید، بدلیجات رزگلد و گلسرهای فانتزی برای استایل‌های پرانرژی و دخترانه',
    ctaLabel: 'مشاهده گردنبند مروارید',
    targetProductId: 'antik-pearl-necklace',
    image: heroAccessoriesImg,
    gradientBg: 'from-[#fff2f7] via-[#fde4ef] to-[#fad3e3]',
  },
  {
    id: 'slide-cosmetics',
    eyebrow: 'زیبایی ملایم و مراقبت فردی',
    title: 'آرایشی سبک، شاداب و ترند',
    subtitle: 'از تینت مخملی و لیپ اویل براق تا رژگونه پاستلی و سرم آبرسان برای درخشش طبیعی هر روز',
    ctaLabel: 'مشاهده ست لب',
    targetProductId: 'antik-velvet-lip-duo',
    image: heroCosmeticsImg,
    gradientBg: 'from-[#fff4f6] via-[#fce5ee] to-[#f8d0e0]',
  },
  {
    id: 'slide-gifts',
    eyebrow: 'ایده‌های کادو با انرژی مثبت',
    title: 'باکس‌های هدیه خوشحالی‌فروشی',
    subtitle: 'پکیج‌های آماده و خوش‌رنگ برای سورپرایز دوستان، جشن تولد و هدیه دادن به خودتان',
    ctaLabel: 'مشاهده باکس‌های هدیه',
    targetCategory: 'gifts',
    image: giftBoxJoyImg,
    gradientBg: 'from-[#fff3f8] via-[#fde6ef] to-[#f9d2e2]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-jewelry',
    tag: 'ظرافت و درخشش',
    title: 'زیورآلات و بدلیجات',
    subtitle: 'مروارید و رزگلد مینیمال',
    categoryId: 'jewelry',
    image: pearlNecklaceImg,
    surfaceGradient: 'from-[#fff2f7] via-[#fde4ef] to-[#fad4e4]',
  },
  {
    id: 'quad-hair',
    tag: 'فانتزی و دخترانه',
    title: 'اکسسوری مو و کلیپس',
    subtitle: 'استات صدفی و ساتن لطیف',
    categoryId: 'hair-accessories',
    image: clawClipSetImg,
    surfaceGradient: 'from-[#fff5f3] via-[#fde8e3] to-[#f9d5cd]',
  },
  {
    id: 'quad-cosmetics',
    tag: 'رنگ‌های شاداب',
    title: 'آرایشی و لب',
    subtitle: 'تینت مخملی و لیپ اویل',
    categoryId: 'cosmetics',
    image: velvetLipstickImg,
    surfaceGradient: 'from-[#fff0f6] via-[#fcdce9] to-[#f7c5da]',
  },
  {
    id: 'quad-gifts',
    tag: 'خوشحالی‌فروشی',
    title: 'ست و باکس هدیه',
    subtitle: 'چیدمان‌های خاص و آماده',
    categoryId: 'gifts',
    image: giftBoxJoyImg,
    surfaceGradient: 'from-[#fdf2f8] via-[#fae2ef] to-[#f5cde2]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-pearl', name: 'Pearl & Rose', subtitle: 'زیورآلات مرواریدی و ظریف' },
  { id: 'c-pastel', name: 'Pastel Hair', subtitle: 'کلیپس و گلسرهای فانتزی' },
  { id: 'c-velvet', name: 'Velvet Lip Bar', subtitle: 'تینت و لیپ اویل روزانه' },
  { id: 'c-joybox', name: 'Joy Gift Box', subtitle: 'پک‌های هدیه خوشحالی‌فروشی' },
  { id: 'c-coquette', name: 'Satin Ribbon', subtitle: 'اکسسوری پاپیونی و ساتن' },
  { id: 'c-glow', name: 'Soft Glow', subtitle: 'سرم آبرسان و رولر کوارتز' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-charm', name: 'Dainty Charms', subtitle: 'دستبند و آویزهای قلب' },
  { id: 'c-blush', name: 'Daily Blush', subtitle: 'رژگونه و آرایش سبک' },
  { id: 'c-floral', name: 'Floral Pocket', subtitle: 'آینه جیبی و مینی‌پرفیوم' },
  { id: 'c-silk', name: 'Silk Scrunchie', subtitle: 'اسکرانچی‌های ابریشمی' },
  { id: 'c-minimal', name: 'Minimal Hoops', subtitle: 'گوشواره‌های سبک روزمره' },
  { id: 'c-selfcare', name: 'Self-Care Ritual', subtitle: 'مراقبت فردی با حس خوب' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-jewelry',
    title: 'زیورآلات، گردنبند و گوشواره',
    subtitle: 'طراحی‌های ظریف مرواریدی و رزگلد برای استایل هر روز',
    categoryId: 'jewelry',
    image: pearlNecklaceImg,
  },
  {
    id: 'spot-cosmetics',
    title: 'آرایشی ملایم و مراقبت پوست',
    subtitle: 'تینت لب، رژگونه آینه‌دار و روتین آبرسانی شاداب',
    categoryId: 'cosmetics',
    image: velvetLipstickImg,
  },
];
