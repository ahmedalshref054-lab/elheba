import React from 'react';
import { Award, ShieldCheck, Globe2, Snowflake } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 lg:px-8">
      <h1 className="text-4xl font-extrabold text-navy">{t('about.title')}</h1>
      <p className="mt-5 max-w-prose text-steel leading-relaxed">{t('about.body')}</p>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Stat icon={<Award size={22} />} title={t('about.point1Title')} body={t('about.point1Body')} />
        <Stat icon={<ShieldCheck size={22} />} title={t('about.point2Title')} body={t('about.point2Body')} />
        <Stat icon={<Globe2 size={22} />} title={t('about.point3Title')} body={t('about.point3Body')} />
        <Stat icon={<Snowflake size={22} />} title={t('about.point4Title')} body={t('about.point4Body')} />
      </div>
    </div>
  );
}

function Stat({ icon, title, body }) {
  return (
    <div className="rounded-xl border border-steel-50 bg-white p-5 shadow-card">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ocean-50 text-ocean">
        {icon}
      </span>
      <h4 className="mt-3 text-sm font-bold text-navy">{title}</h4>
      <p className="mt-1 text-xs text-steel">{body}</p>
    </div>
  );
}
