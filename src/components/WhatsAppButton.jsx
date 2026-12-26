import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function WhatsAppButton() {
  const { lang } = useLanguage();
  const message = encodeURIComponent(
    lang === 'ar'
      ? 'مرحبًا، أرغب في الاستفسار عن منتجاتكم للتصدير.'
      : 'Hello, I would like to inquire about your export products.'
  );

  return (
    <a
      href={`https://wa.me/201227424500?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 end-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-leaf text-white shadow-cardHover transition hover:scale-105 hover:bg-leaf-600"
    >
      <MessageCircle size={28} />
    </a>
  );
}
