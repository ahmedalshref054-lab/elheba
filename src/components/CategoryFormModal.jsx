import React, { useEffect, useState } from 'react';
import { X, UploadCloud } from 'lucide-react';
import { uploadToCloudinary } from '../lib/cloudinary.js';

const emptyForm = {
  slug: '',
  title_ar: '',
  title_en: '',
  icon: 'Package',
  image: '', // small grid-card thumbnail
  bannerImage: '', // big image in the homepage product showcase
  showOnHome: true,
  showBanner: true,
};

export default function CategoryFormModal({ open, onClose, onSubmit, initialData }) {
  const [form, setForm] = useState(emptyForm);
  const [uploadingField, setUploadingField] = useState(null); // 'image' | 'bannerImage' | null
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    if (open) {
      setForm(initialData ? { ...emptyForm, ...initialData } : emptyForm);
      setUploadError('');
    }
  }, [open, initialData]);

  if (!open) return null;

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleImageUpload = async (field, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingField(field);
    setUploadError('');
    try {
      const url = await uploadToCloudinary(file);
      setForm((f) => ({ ...f, [field]: url }));
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setUploadingField(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-navy-900/60 p-4">
      <form onSubmit={handleSubmit} className="my-8 w-full max-w-md rounded-xl bg-white p-6 shadow-cardHover">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold text-navy">
            {initialData ? 'تعديل القسم' : 'إضافة قسم جديد'}
          </h3>
          <button type="button" onClick={onClose} className="text-steel hover:text-navy">
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <Field label="اسم القسم (إنجليزي)" name="title_en" value={form.title_en} onChange={handleChange} required />
          <Field label="اسم القسم (عربي)" name="title_ar" value={form.title_ar} onChange={handleChange} required />
          <Field label="Slug (رابط القسم)" name="slug" value={form.slug} onChange={handleChange} required />
          <Field
            label="أيقونة احتياطية (lucide-react) — تُستخدم لو مفيش صور"
            name="icon"
            value={form.icon}
            onChange={handleChange}
          />

          <ImageField
            label="صورة الكارت الصغير (في شبكة الأقسام أعلى الصفحة الرئيسية)"
            field="image"
            value={form.image}
            onChange={handleChange}
            onUpload={handleImageUpload}
            uploading={uploadingField === 'image'}
            previewClass="h-20 w-20 rounded-lg object-cover"
          />

          <ImageField
            label="صورة القسم الكبيرة (في عرض المنتجات بالصفحة الرئيسية) — مستقلة تمامًا عن صورة الكارت الصغير"
            field="bannerImage"
            value={form.bannerImage}
            onChange={handleChange}
            onUpload={handleImageUpload}
            uploading={uploadingField === 'bannerImage'}
            previewClass="h-24 w-full rounded-lg object-cover"
          />

          {form.bannerImage && (
            <label className="flex items-center gap-2 rounded-lg border border-steel-50 px-3 py-2.5">
              <input
                type="checkbox"
                name="showBanner"
                checked={form.showBanner !== false}
                onChange={(e) => setForm((f) => ({ ...f, showBanner: e.target.checked }))}
                className="h-4 w-4 accent-ocean"
              />
              <span className="text-sm font-semibold text-navy">
                إظهار الصورة الكبيرة دي في الصفحة الرئيسية
                <br />
                <span className="font-normal text-steel">
                  لو مطفّي، الصورة تتخفي خالص من غير ما تتحذف، ويفضل المنتجات ظاهرة لوحدها
                </span>
              </span>
            </label>
          )}

          {uploadError && <p className="text-xs font-normal text-red-600">{uploadError}</p>}

          <label className="flex items-center gap-2 rounded-lg border border-steel-50 px-3 py-2.5">
            <input
              type="checkbox"
              name="showOnHome"
              checked={form.showOnHome !== false}
              onChange={(e) => setForm((f) => ({ ...f, showOnHome: e.target.checked }))}
              className="h-4 w-4 accent-ocean"
            />
            <span className="text-sm font-semibold text-navy">
              إظهار منتجات هذا القسم (الصورة الكبيرة + المنتجات) في الصفحة الرئيسية
              <br />
              <span className="font-normal text-steel">
                كارت القسم في الشبكة الصغيرة بيفضل ظاهر دايمًا سواء فعّلت ده أو لأ
              </span>
            </span>
          </label>
        </div>

        <div className="mt-5 flex gap-3">
          <button type="submit" className="flex-1 rounded-full bg-ocean px-6 py-2.5 text-sm font-bold text-white hover:bg-ocean-600">
            حفظ
          </button>
          <button type="button" onClick={onClose} className="flex-1 rounded-full border border-steel-50 px-6 py-2.5 text-sm font-bold text-navy">
            إلغاء
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, name, value, onChange, required }) {
  return (
    <label className="flex flex-col gap-1 text-sm font-semibold text-navy">
      {label}
      <input
        name={name}
        value={value || ''}
        onChange={onChange}
        required={required}
        className="rounded-lg border border-steel-50 px-3 py-2 text-sm font-normal focus:border-ocean"
      />
    </label>
  );
}

function ImageField({ label, field, value, onChange, onUpload, uploading, previewClass }) {
  return (
    <div className="flex flex-col gap-1 text-sm font-semibold text-navy">
      {label}
      <div className="flex items-center gap-3">
        <input
          name={field}
          value={value || ''}
          onChange={onChange}
          placeholder="https://..."
          className="flex-1 rounded-lg border border-steel-50 px-3 py-2 text-sm font-normal focus:border-ocean"
        />
        <label className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-steel-50 px-3 py-2 text-xs font-semibold text-navy hover:border-ocean">
          <UploadCloud size={16} />
          {uploading ? '...' : 'رفع'}
          <input type="file" accept="image/*" className="hidden" onChange={(e) => onUpload(field, e)} />
        </label>
      </div>
      {value && <img src={value} alt="" className={`mt-1 ${previewClass}`} />}
    </div>
  );
}
