import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Globe, MessageCircle, FileDown, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function Header({ onOpenQuote }) {
  const { t, lang, toggleLang } = useLanguage();
  const [open, setOpen] = useState(false);

  const navItems = [
    { to: '/', label: t('nav.home') },
    { to: '/about', label: t('nav.about') },
    { to: '/#categories', label: t('nav.categories') },
    { to: '/contact', label: t('nav.contact') },
  ];

  const catalogUrl = '/catalog/el-heba-catalog.pdf';
  const whatsappNumber = '201227424500';
  const whatsappMessage = encodeURIComponent(
    lang === 'ar'
      ? 'مرحبًا، أرغب في الاستفسار عن منتجاتكم للتصدير.'
      : 'Hello, I would like to inquire about your export products.'
  );

  return (
    <header className="sticky top-0 z-40 bg-navy text-white shadow-card">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <img src="/logo.png" alt="El-Heba" className="h-12 w-auto" />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors hover:text-leaf ${
                  isActive ? 'text-leaf' : 'text-white/90'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-sm font-semibold text-white/90 transition hover:border-ocean hover:text-white"
            aria-label="Switch language"
          >
            <Globe size={16} />
            {lang === 'ar' ? 'EN' : 'عربي'}
          </button>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-full bg-leaf px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-leaf-600"
          >
            <MessageCircle size={16} />
            {t('header.whatsapp')}
          </a>
          <a
            href={catalogUrl}
            download
            title={t('header.catalog')}
            aria-label={t('header.catalog')}
            className="flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-sm font-semibold text-white/90 transition hover:border-ocean hover:text-white"
          >
            <FileDown size={16} />
          </a>
          <button
            onClick={onOpenQuote}
            className="flex items-center gap-1.5 rounded-full bg-ocean px-4 py-1.5 text-sm font-bold text-white transition hover:bg-ocean-600"
          >
            <Send size={16} />
            {t('header.quote')}
          </button>
        </div>

        <button
          className="text-white lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-navy-900 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="text-base font-semibold text-white/90"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2">
            <button
              onClick={toggleLang}
              className="flex items-center justify-center gap-1.5 rounded-full border border-white/20 px-3 py-2 text-sm font-semibold text-white/90"
            >
              <Globe size={16} />
              {lang === 'ar' ? 'English' : 'العربية'}
            </button>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-full bg-leaf px-3 py-2 text-sm font-semibold text-white"
            >
              <MessageCircle size={16} />
              {t('header.whatsapp')}
            </a>
            <a
              href={catalogUrl}
              download
              className="flex items-center justify-center gap-1.5 rounded-full border border-white/20 px-3 py-2 text-sm font-semibold text-white/90"
            >
              <FileDown size={16} />
              {t('header.catalog')}
            </a>
            <button
              onClick={() => {
                setOpen(false);
                onOpenQuote();
              }}
              className="flex items-center justify-center gap-1.5 rounded-full bg-ocean px-4 py-2 text-sm font-bold text-white"
            >
              <Send size={16} />
              {t('header.quote')}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
