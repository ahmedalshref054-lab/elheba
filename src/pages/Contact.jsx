import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function Contact({ onOpenQuote }) {
  const { t } = useLanguage();

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center lg:px-8">
      <h1 className="text-4xl font-extrabold text-navy">{t('nav.contact')}</h1>
      <p className="mt-4 text-steel">{t('footer.tagline')}</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        <a href="tel:+201227424500" className="flex flex-col items-center gap-2 rounded-xl border border-steel-50 bg-white p-6 shadow-card hover:border-ocean">
          <Phone className="text-ocean" size={24} />
          <span className="text-sm font-semibold text-navy" dir="ltr">+20 122 742 4500</span>
        </a>
        <a href="mailto:info@elhebaeg.com" className="flex flex-col items-center gap-2 rounded-xl border border-steel-50 bg-white p-6 shadow-card hover:border-ocean">
          <Mail className="text-ocean" size={24} />
          <span className="text-sm font-semibold text-navy">info@elhebaeg.com</span>
        </a>
        <div className="flex flex-col items-center gap-2 rounded-xl border border-steel-50 bg-white p-6 shadow-card">
          <MapPin className="text-ocean" size={24} />
          <span className="text-sm font-semibold text-navy">Egypt</span>
        </div>
      </div>

      <button
        onClick={() => onOpenQuote()}
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-ocean px-8 py-3 text-sm font-bold text-white transition hover:bg-ocean-600"
      >
        <Send size={16} />
        {t('header.quote')}
      </button>
    </div>
  );
}
