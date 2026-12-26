import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import ProductCard from './ProductCard.jsx';

export default function ProductRow({ category, products }) {
  const { lang, t, isRtl } = useLanguage();
  const scrollerRef = useRef(null);
  const title = lang === 'ar' ? category.title_ar : category.title_en;

  const scrollBy = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8 * (isRtl ? -1 : 1) * dir;
    el.scrollBy({ left: amount, behavior: 'smooth' });
  };

  if (!products.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xl font-extrabold text-navy sm:text-2xl">{title}</h3>
        <div className="flex items-center gap-2">
          <Link
            to={`/category/${category.slug}`}
            className="text-sm font-bold text-ocean hover:text-ocean-600"
          >
            {t('categories.viewAll')}
          </Link>
          <button
            onClick={() => scrollBy(-1)}
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-steel-50 text-navy hover:border-ocean sm:flex"
            aria-label="Scroll left"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => scrollBy(1)}
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-steel-50 text-navy hover:border-ocean sm:flex"
            aria-label="Scroll right"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div ref={scrollerRef} className="snap-row flex gap-4 overflow-x-auto pb-2">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
