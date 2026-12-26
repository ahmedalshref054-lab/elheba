import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <img src="/logo.png" alt="El-Heba" className="h-12 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{t('footer.tagline')}</p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">
            {t('footer.quickLinks')}
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-leaf">{t('nav.home')}</Link></li>
            <li><Link to="/about" className="hover:text-leaf">{t('nav.about')}</Link></li>
            <li><Link to="/#categories" className="hover:text-leaf">{t('nav.categories')}</Link></li>
            <li><Link to="/contact" className="hover:text-leaf">{t('nav.contact')}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">
            {t('footer.contact')}
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-leaf" />
              <a href="tel:+201227424500" className="hover:text-leaf">+20 122 742 4500</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-leaf" />
              <a href="mailto:info@elhebaeg.com" className="hover:text-leaf">info@elhebaeg.com</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-leaf" />
              <span>Egypt</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">
            {t('categories.title')}
          </h4>
          <p className="text-sm">
            Fresh Vegetables · Fresh Fruits · Frozen IQF · Legumes & Grains · Processed & Dried Goods
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/60">
        © {year} El-Heba for Agricultural Products & Food Export. {t('footer.rights')}
      </div>
    </footer>
  );
}
