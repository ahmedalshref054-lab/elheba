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
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-4 lg:px-8">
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

        {/* Mobile: key actions live in the header bar itself, not inside the menu */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <button
            onClick={toggleLang}
            className="flex h-9 items-center gap-1 rounded-full border border-white/25 px-2.5 text-xs font-bold text-white"
            aria-label="Switch language"
          >
            <Globe size={14} />
            {lang === 'ar' ? 'EN' : 'عربي'}
          </button>
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
            aria-label={t('header.whatsapp')}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf text-white"
          >
            <MessageCircle size={16} />
          </a>
          <a
            href={catalogUrl}
            download
            aria-label={t('header.catalog')}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white"
          >
            <FileDown size={16} />
          </a>
          <button
            onClick={onOpenQuote}
            aria-label={t('header.quote')}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-ocean text-white"
          >
            <Send size={16} />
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
        </div>
      )}
    </header>
  );
}
