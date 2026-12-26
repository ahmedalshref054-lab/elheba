// Default categories to seed the Firebase Realtime Database on first run.
// Each icon name must correspond to a key exported from lucide-react
// (see src/components/DynamicIcon.jsx).
export const defaultCategories = {
  cat_01: {
    id: 'cat_01',
    slug: 'fresh-vegetables',
    title_ar: 'الخضروات الطازجة',
    title_en: 'Fresh Vegetables',
    icon: 'Carrot',
    showOnHome: true,
  },
  cat_02: {
    id: 'cat_02',
    slug: 'fresh-fruits',
    title_ar: 'الفواكه الطازجة',
    title_en: 'Fresh Fruits',
    icon: 'Apple',
    showOnHome: true,
  },
  cat_03: {
    id: 'cat_03',
    slug: 'frozen-iqf',
    title_ar: 'المجمدات IQF',
    title_en: 'Frozen IQF',
    icon: 'Snowflake',
    showOnHome: true,
  },
  cat_04: {
    id: 'cat_04',
    slug: 'legumes-grains',
    title_ar: 'البقوليات والحبوب',
    title_en: 'Legumes & Grains',
    icon: 'Wheat',
    showOnHome: true,
  },
  cat_05: {
    id: 'cat_05',
    slug: 'processed-dried',
    title_ar: 'المنتجات المصنعة والمجففة',
    title_en: 'Processed & Dried Goods',
    icon: 'Package',
    showOnHome: true,
  },
};
