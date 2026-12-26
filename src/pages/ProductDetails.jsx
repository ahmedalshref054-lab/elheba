import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Send, MapPin, Box, CalendarClock, Ship, Thermometer } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useProducts } from '../hooks/useProducts.js';

export default function ProductDetails({ onOpenQuote }) {
  const { id } = useParams();
  const { lang, t } = useLanguage();
  const { getById, loading } = useProducts();
  const [activeImage, setActiveImage] = useState(0);

  if (loading) {
    return <div className="px-4 py-20 text-center text-steel">{t('common.loading')}</div>;
  }

  const product = getById(id);

  if (!product) {
    return (
      <div className="px-4 py-20 text-center text-steel">
        <p>{t('product.noResults')}</p>
        <Link to="/" className="mt-4 inline-block font-bold text-ocean">{t('nav.home')}</Link>
      </div>
    );
  }

  const name = lang === 'ar' ? product.name_ar : product.name_en;
  const desc = lang === 'ar' ? product.shortDescription_ar : product.shortDescription_en;
  const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];

  const specs = [
    { icon: <Box size={18} />, label: t('product.packaging'), value: product.packaging },
    { icon: <CalendarClock size={18} />, label: t('product.availability'), value: product.availabilitySeason },
    { icon: <Ship size={18} />, label: t('product.moq'), value: product.minOrderQuantity },
    { icon: <MapPin size={18} />, label: t('product.origin'), value: product.origin },
    { icon: <Thermometer size={18} />, label: t('product.storage'), value: product.storageTemp },
  ].filter((s) => s.value);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="aspect-square w-full overflow-hidden rounded-xl border border-steel-50 bg-white">
            <img src={gallery[activeImage]} alt={name} className="h-full w-full object-cover" />
          </div>
          {gallery.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {gallery.map((img, i) => (
                <button
                  key={img + i}
                  onClick={() => setActiveImage(i)}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${
                    activeImage === i ? 'border-ocean' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="text-3xl font-extrabold text-navy">{name}</h1>
          <p className="mt-3 text-steel">{desc}</p>

          <table className="mt-6 w-full overflow-hidden rounded-xl border border-steel-50 text-sm">
            <tbody>
              {specs.map((s) => (
                <tr key={s.label} className="border-b border-steel-50 last:border-0">
                  <th className="flex items-center gap-2 px-4 py-3 text-start font-semibold text-navy">
                    <span className="text-ocean">{s.icon}</span>
                    {s.label}
                  </th>
                  <td className="px-4 py-3 text-steel">{s.value}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <button
            onClick={() => onOpenQuote(name)}
            className="mt-8 flex items-center gap-2 rounded-full bg-ocean px-6 py-3 text-sm font-bold text-white transition hover:bg-ocean-600"
          >
            <Send size={16} />
            {t('product.requestQuote')}
          </button>
        </div>
      </div>
    </div>
  );
}
