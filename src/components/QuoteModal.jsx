import React, { useEffect, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { push, ref, serverTimestamp, set } from 'firebase/database';
import { db } from '../firebase/config.js';
import { useLanguage } from '../context/LanguageContext.jsx';

const emptyForm = {
  name: '',
  company: '',
  country: '',
  email: '',
  phone: '',
  product: '',
  quantity: '',
  message: '',
};

export default function QuoteModal({ open, onClose, prefillProduct = '' }) {
  const { t } = useLanguage();
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  useEffect(() => {
    if (open) {
      setForm((f) => ({ ...emptyForm, product: prefillProduct }));
      setStatus('idle');
    }
  }, [open, prefillProduct]);

  if (!open) return null;

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const newRef = push(ref(db, 'inquiries'));
      await set(newRef, { ...form, createdAt: serverTimestamp() });
      setStatus('sent');
    } catch {
      setStatus('idle');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/60 p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-cardHover">
        <div className="flex items-center justify-between border-b border-steel-50 px-6 py-4">
          <h3 className="text-lg font-bold text-navy">{t('quoteModal.title')}</h3>
          <button onClick={onClose} aria-label="Close" className="text-steel hover:text-navy">
            <X size={22} />
          </button>
        </div>

        {status === 'sent' ? (
          <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
            <CheckCircle2 size={48} className="text-leaf" />
            <p className="text-navy">{t('quoteModal.success')}</p>
            <button
              onClick={onClose}
              className="mt-2 rounded-full bg-navy px-6 py-2 text-sm font-semibold text-white"
            >
              OK
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 px-6 py-6 sm:grid-cols-2">
            <Field label={t('quoteModal.name')} name="name" value={form.name} onChange={handleChange} required />
            <Field label={t('quoteModal.company')} name="company" value={form.company} onChange={handleChange} />
            <Field label={t('quoteModal.country')} name="country" value={form.country} onChange={handleChange} required />
            <Field label={t('quoteModal.email')} name="email" type="email" value={form.email} onChange={handleChange} required />
            <Field label={t('quoteModal.phone')} name="phone" value={form.phone} onChange={handleChange} required />
            <Field label={t('quoteModal.product')} name="product" value={form.product} onChange={handleChange} />
            <Field label={t('quoteModal.quantity')} name="quantity" value={form.quantity} onChange={handleChange} className="sm:col-span-2" />
            <label className="flex flex-col gap-1 text-sm font-semibold text-navy sm:col-span-2">
              {t('quoteModal.message')}
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={3}
                className="rounded-lg border border-steel-50 px-3 py-2 text-sm font-normal text-navy-900 focus:border-ocean"
              />
            </label>

            <div className="flex gap-3 sm:col-span-2">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="flex-1 rounded-full bg-ocean px-6 py-2.5 text-sm font-bold text-white transition hover:bg-ocean-600 disabled:opacity-60"
              >
                {status === 'sending' ? '...' : t('quoteModal.send')}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-full border border-steel-50 px-6 py-2.5 text-sm font-bold text-navy"
              >
                {t('quoteModal.cancel')}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({ label, name, value, onChange, type = 'text', required = false, className = '' }) {
  return (
    <label className={`flex flex-col gap-1 text-sm font-semibold text-navy ${className}`}>
      {label}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="rounded-lg border border-steel-50 px-3 py-2 text-sm font-normal text-navy-900 focus:border-ocean"
      />
    </label>
  );
}
