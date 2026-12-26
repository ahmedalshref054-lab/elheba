import React from 'react';
import { Link } from 'react-router-dom';
import { Package2, CalendarClock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { cldCard } from '../lib/cloudinary.js';

/**
 * @param {boolean} fullWidth - when true the card stretches to fill its grid
 *   cell (used on the category page). When false it keeps a fixed width so it
 *   works inside the homepage's horizontal scroll rows.
 */
export default function ProductCard({ product, fullWidth = false }) {
  const { lang } = useLanguage();
  const name = lang === 'ar' ? product.name_ar : product.name_en;
  const desc = lang === 'ar' ? product.shortDescription_ar : product.shortDescription_en;

  const widthClass = fullWidth ? 'w-full' : 'w-64 shrink-0 sm:w-72';

  return (
    <Link
      to={`/product/${product.id}`}
      className={`group flex flex-col overflow-hidden rounded-xl border border-steel-50 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-cardHover ${widthClass}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-steel-50">
        <img
          src={cldCard(product.image)}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        {product.availabilitySeason && (
          <span className="absolute top-2 start-2 rounded-full bg-leaf px-2 py-0.5 text-[10px] font-bold text-white shadow sm:top-3 sm:start-3 sm:px-2.5 sm:py-1 sm:text-xs">
            {product.availabilitySeason}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:gap-2 sm:p-4">
        <h3 className="line-clamp-2 text-sm font-bold text-navy sm:text-base">{name}</h3>
        <p className="line-clamp-2 text-xs text-steel sm:text-sm">{desc}</p>
        <div className="mt-auto flex flex-col gap-1 pt-2 text-[11px] text-steel sm:text-xs">
          {product.packaging && (
            <span className="flex items-center gap-1.5">
              <Package2 size={13} className="shrink-0 text-ocean" />
              <span className="line-clamp-1">{product.packaging}</span>
            </span>
          )}
          {product.availabilitySeason && (
            <span className="flex items-center gap-1.5">
              <CalendarClock size={13} className="shrink-0 text-ocean" />
              <span className="line-clamp-1">{product.availabilitySeason}</span>
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
