import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useCategories } from '../hooks/useCategories.js';
import { useProducts } from '../hooks/useProducts.js';
import DynamicIcon from '../components/DynamicIcon.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { cldThumb } from '../lib/cloudinary.js';

export default function CategoryPage() {
  const { slug } = useParams();
  const { lang, t } = useLanguage();
  const { categories, loading: catsLoading } = useCategories();
  const { getByCategory, loading: prodsLoading } = useProducts();
  const [query, setQuery] = useState('');

  const category = categories.find((c) => c.slug === slug);
  const title = category ? (lang === 'ar' ? category.title_ar : category.title_en) : '';

  const filtered = useMemo(() => {
    if (!category) return [];
    const items = getByCategory(category.id);
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter((p) =>
      [p.name_ar, p.name_en, p.shortDescription_ar, p.shortDescription_en]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(q))
    );
  }, [category, query, getByCategory]);

  if (catsLoading || prodsLoading) {
    return <div className="px-4 py-20 text-center text-steel">{t('common.loading')}</div>;
  }

  if (!category) {
    return (
      <div className="px-4 py-20 text-center text-steel">
        <p>{t('product.noResults')}</p>
        <Link to="/" className="mt-4 inline-block font-bold text-ocean">
          {t('nav.home')}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-8 flex items-center gap-4">
        {category.image ? (
          <span className="h-14 w-14 shrink-0 overflow-hidden rounded-full ring-1 ring-navy/10">
            <img src={cldThumb(category.image)} alt="" className="h-full w-full object-cover" />
          </span>
        ) : (
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ocean-50 text-ocean">
            <DynamicIcon name={category.icon} size={28} />
          </span>
        )}
        <h1 className="text-3xl font-extrabold text-navy">{title}</h1>
      </div>

      <div className="relative mb-8 max-w-md">
        <Search size={18} className="absolute top-1/2 -translate-y-1/2 start-3 text-steel" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('product.search')}
          className="w-full rounded-full border border-steel-50 bg-white ps-10 pe-4 py-2.5 text-sm text-navy focus:border-ocean"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-steel">{t('product.noResults')}</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} fullWidth />
          ))}
        </div>
      )}
    </div>
  );
}
