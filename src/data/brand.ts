export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'antik_gallery',
  persianName: 'گالری آنتیک',
  latinName: 'Gallery Antik',
  domainTitle: 'اکسسوری، زیورآلات و زیبایی',
  slogan: 'خوشحالی‌فروشی؛ زیبایی و انرژی مثبت برای هر روز',
  description:
    'پیش‌نمایش فروشگاه اینترنتی گالری آنتیک — عرضه انواع اکسسوری‌های خاص و فانتزی، زیورآلات و بدلیجات ترند، محصولات آرایشی، مراقبت فردی و پک‌های هدیه دخترانه با حال‌وهوای خوشحالی‌فروشی.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، موجودی و مشخصات در این نسخه به‌عنوان نمونه نمایش داده می‌شوند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/481151067_1796249957835777_8917291791734426449_n_593c60c8.jpg`,
  palette: {
    primary: '#d6337c',
    primaryHover: '#b82366',
    primarySoft: 'rgba(214, 51, 124, 0.11)',
    secondary: '#b5547a',
    background: '#fffafc',
    surface: '#ffffff',
    surfaceAlt: '#fdf0f5',
    text: '#3d1c2e',
    muted: '#70495d',
    border: '#f4d9e6',
    dark: '#fdebf2',
    darkElevated: '#fff5f9',
  },
  searchKeywords: [
    'گردنبند مروارید',
    'تینت و لیپ اویل',
    'کلیپس و اکسسوری مو',
    'باکس هدیه',
    'سرم آبرسان',
    'گوشواره فانتزی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
