import React from 'react';
import { Link } from 'react-router-dom';
import DynamicIcon from './DynamicIcon.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function CategoryCard({ category }) {
  const { lang } = useLanguage();
  const title = lang === 'ar' ? category.title_ar : category.title_en;

  // If the admin uploaded a cover image, it fills the entire card with the
  // title overlaid; otherwise fall back to the icon-badge style.
  if (category.image) {
    return (
      <Link
        to={`/category/${category.slug}`}
        className="group relative flex aspect-[4/3] w-full flex-col overflow-hidden rounded-xl border border-steel-50 shadow-card transition hover:-translate-y-1 hover:shadow-cardHover"
      >
        <img
          src={category.image}
          alt={title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/10 to-transparent" />
        <span className="relative mt-auto p-4 text-sm font-bold text-white">{title}</span>
      </Link>
    );
  }

  return (
    <Link
      to={`/category/${category.slug}`}
      className="group flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-xl border border-steel-50 bg-white px-4 py-6 text-center shadow-card transition hover:-translate-y-1 hover:border-ocean hover:shadow-cardHover"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ocean-50 text-ocean transition group-hover:bg-ocean group-hover:text-white">
        <DynamicIcon name={category.icon} size={26} />
      </span>
      <span className="text-sm font-bold text-navy">{title}</span>
    </Link>
  );
}
