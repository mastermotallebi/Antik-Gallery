export type CategoryId =
  | 'all'
  | 'jewelry'
  | 'hair-accessories'
  | 'cosmetics'
  | 'skincare'
  | 'gifts';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام اکسسوری‌ها، زیورآلات و محصولات زیبایی در پیش‌نمایش گالری آنتیک',
  },
  {
    id: 'jewelry',
    title: 'زیورآلات و بدلیجات',
    shortTitle: 'زیورآلات',
    description: 'گردنبندهای دولایه، دستبندهای آویزدار و گوشواره‌های ظریف مرواریدی و رزگلد',
  },
  {
    id: 'hair-accessories',
    title: 'اکسسوری مو و فانتزی',
    shortTitle: 'اکسسوری مو',
    description: 'کلیپس‌های استات، گلسر پاپیونی ساتن و اسکرانچی‌های ابریشمی ترند',
  },
  {
    id: 'cosmetics',
    title: 'محصولات آرایشی',
    shortTitle: 'آرایشی',
    description: 'تینت لب مخملی، لیپ اویل براق و رژگونه‌های پاستلی برای آرایش شاداب روزانه',
  },
  {
    id: 'skincare',
    title: 'مراقبت فردی و بهداشتی',
    shortTitle: 'مراقبت فردی',
    description: 'سرم‌های آبرسان ملایم، ماساژور کوارتز صورتی و روتین مراقبت از پوست',
  },
  {
    id: 'gifts',
    title: 'ست و باکس هدیه',
    shortTitle: 'باکس هدیه',
    description: 'باکس‌های هدیه خوشحالی‌فروشی برای سورپرایز دوستان و هدیه‌های به‌یادماندنی',
  },
];
