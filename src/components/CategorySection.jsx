import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { cldBanner, cldThumb } from '../lib/cloudinary.js';
import ProductCard from './ProductCard.jsx';

export default function CategorySection({ category, products }) {
  const { lang, t, isRtl } = useLanguage();
  const scrollerRef = useRef(null);
  const title = lang === 'ar' ? category.title_ar : category.title_en;
  const showBanner = category.bannerImage && category.showBanner !== false;

  const scrollBy = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8 * (isRtl ? -1 : 1) * dir;
    el.scrollBy({ left: amount, behavior: 'smooth' });
  };

  if (!products.length) return null;

  return (
    <div className="py-6">
      {/* 1. Category name */}
      <div className="mb-3 flex justify-center">
        <span className="flex items-center gap-2 rounded-full border-2 border-ocean bg-white py-1.5 pe-5 ps-1.5 text-center text-sm font-extrabold text-navy shadow-card sm:text-base">
          {category.image && (
            <span className="h-8 w-8 shrink-0 overflow-hidden rounded-full">
              <img src={cldThumb(category.image)} alt="" className="h-full w-full object-cover" />
            </span>
          )}
          {title}
        </span>
      </div>

      {/* 2. Big rectangular banner image — only rendered when the admin has
          both uploaded one and left it turned on; otherwise this block is
          skipped entirely (no placeholder), and products sit right under
          the name. Inset a bit from the sides so it reads as a photo, not
          a stretched full-bleed strip. */}
      {showBanner && (
        <div className="mx-auto max-w-5xl px-4 sm:px-8">
          <div className="h-48 w-full overflow-hidden rounded-2xl sm:h-60 lg:h-72">
            <img src={cldBanner(category.bannerImage)} alt={title} className="h-full w-full object-cover" />
          </div>
        </div>
      )}

      {/* 3. Products, side by side */}
      <div className={`mb-2 flex items-center justify-end gap-2 ${showBanner ? 'mt-4' : 'mt-1'}`}>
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

      <div ref={scrollerRef} className="snap-row flex gap-4 overflow-x-auto pb-2">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
