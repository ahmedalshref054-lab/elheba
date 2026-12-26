import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import DynamicIcon from './DynamicIcon.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { cldThumb } from '../lib/cloudinary.js';

export default function CategoryGrid({ categories }) {
  const { lang, isRtl } = useLanguage();

  return (
    <div className="mb-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
      {categories.map((cat) => {
        const title = lang === 'ar' ? cat.title_ar : cat.title_en;
        return (
          <Link key={cat.id} to={`/category/${cat.slug}`} className="group flex flex-col items-center gap-3">
            <span className="relative aspect-square w-full overflow-hidden rounded-2xl shadow-card ring-1 ring-navy/10 transition duration-200 group-hover:-translate-y-1 group-hover:shadow-cardHover group-hover:ring-ocean">
              {cat.image ? (
                <img
                  src={cldThumb(cat.image)}
                  alt=""
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center bg-ocean-50 text-ocean">
                  <DynamicIcon name={cat.icon} size={32} />
                </span>
              )}
              {/* Subtle bottom scrim so the card reads as a tappable tile, not a bare photo */}
              <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-900/50 to-transparent" />
              {/* Clickable-affordance badge */}
              <span
                className={`absolute bottom-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-navy shadow-card transition group-hover:bg-leaf group-hover:text-white ${
                  isRtl ? 'left-2' : 'right-2'
                }`}
              >
                <ArrowUpRight size={16} className={isRtl ? '-scale-x-100' : ''} />
              </span>
            </span>
            <span className="text-center text-sm font-bold text-navy">{title}</span>
          </Link>
        );
      })}
    </div>
  );
}
