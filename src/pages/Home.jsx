import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Globe2, Snowflake, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useCategories } from '../hooks/useCategories.js';
import { useProducts } from '../hooks/useProducts.js';
import CategorySection from '../components/CategorySection.jsx';
import CategoryGrid from '../components/CategoryGrid.jsx';

export default function Home({ onOpenQuote }) {
  const { t, isRtl } = useLanguage();
  const { categories, loading: catsLoading } = useCategories();
  const { products, getByCategory, loading: prodsLoading } = useProducts();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?q=80&w=2000&auto=format&fit=crop"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-leaf">
              {t('hero.eyebrow')}
            </span>
            <h1 className="mt-5 max-w-xl text-4xl font-extrabold leading-tight sm:text-5xl">
              {t('hero.title')}
            </h1>
            <p className="mt-5 max-w-lg text-white/80">{t('hero.subtitle')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#categories"
                className="rounded-full bg-leaf px-6 py-3 text-sm font-bold text-white transition hover:bg-leaf-600"
              >
                {t('hero.cta1')}
              </a>
              <button
                onClick={onOpenQuote}
                className="flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white transition hover:border-ocean"
              >
                {t('hero.cta2')}
                <ArrowRight size={16} className={isRtl ? 'rotate-180' : ''} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category showcases: title + big admin-editable banner + product row.
          Only categories with showOnHome !== false appear here — this is
          controlled per-category from the admin dashboard, independent of
          which products happen to exist in a category. */}
      {!prodsLoading &&
        !catsLoading &&
        (
          <div id="categories" className="mx-auto max-w-7xl px-4 pt-16 lg:px-8">
            <h2 className="mb-10 text-center text-3xl font-extrabold text-navy sm:text-4xl">
              {t('categories.title')}
            </h2>
            <CategoryGrid categories={categories} />
            {categories
              .filter((cat) => cat.showOnHome !== false)
              .map((cat) => (
                <CategorySection key={cat.id} category={cat} products={getByCategory(cat.id)} />
              ))}
          </div>
        )}

      {/* About */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-extrabold text-navy">{t('about.title')}</h2>
            <p className="mt-4 max-w-prose text-steel">{t('about.body')}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <AboutStat icon={<Award size={22} />} title={t('about.point1Title')} body={t('about.point1Body')} />
            <AboutStat icon={<ShieldCheck size={22} />} title={t('about.point2Title')} body={t('about.point2Body')} />
            <AboutStat icon={<Globe2 size={22} />} title={t('about.point3Title')} body={t('about.point3Body')} />
            <AboutStat icon={<Snowflake size={22} />} title={t('about.point4Title')} body={t('about.point4Body')} />
          </div>
        </div>
      </section>
    </div>
  );
}

function AboutStat({ icon, title, body }) {
  return (
    <div className="rounded-xl border border-steel-50 bg-soft p-5">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ocean-50 text-ocean">
        {icon}
      </span>
      <h4 className="mt-3 text-sm font-bold text-navy">{title}</h4>
      <p className="mt-1 text-xs text-steel">{body}</p>
    </div>
  );
}
