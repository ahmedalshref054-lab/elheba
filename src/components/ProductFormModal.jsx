import React, { useEffect, useState } from 'react';
import { X, UploadCloud } from 'lucide-react';
import { uploadToCloudinary } from '../lib/cloudinary.js';

const baseEmpty = {
  name_ar: '',
  name_en: '',
  image: '',
  shortDescription_ar: '',
  shortDescription_en: '',
  packaging: '',
  availabilitySeason: '',
  minOrderQuantity: '',
  origin: 'Egypt',
  storageTemp: '',
};

export default function ProductFormModal({ open, onClose, onSubmit, categoryId, categoryTitle, initialData }) {
  const [form, setForm] = useState(baseEmpty);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    if (open) {
      setForm(initialData ? { ...initialData } : { ...baseEmpty, categoryId });
      setUploadError('');
    }
  }, [open, initialData, categoryId]);

  if (!open) return null;

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    try {
      const url = await uploadToCloudinary(file);
      setForm((f) => ({ ...f, image: url }));
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit({ ...form, categoryId });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-navy-900/60 p-4">
      <form onSubmit={handleSubmit} className="my-8 w-full max-w-2xl rounded-xl bg-white p-6 shadow-cardHover">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-navy">
              {initialData ? 'تعديل منتج' : 'إضافة منتج جديد'}
            </h3>
            <p className="text-xs text-steel">القسم: {categoryTitle}</p>
          </div>
          <button type="button" onClick={onClose} className="text-steel hover:text-navy">
            <X size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="اسم المنتج (إنجليزي)" name="name_en" value={form.name_en} onChange={handleChange} required />
          <Field label="اسم المنتج (عربي)" name="name_ar" value={form.name_ar} onChange={handleChange} required />

          <label className="flex flex-col gap-1 text-sm font-semibold text-navy sm:col-span-2">
            صورة المنتج
            <div className="flex items-center gap-3">
              <input
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="https://..."
                className="flex-1 rounded-lg border border-steel-50 px-3 py-2 text-sm font-normal focus:border-ocean"
              />
              <label className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-steel-50 px-3 py-2 text-xs font-semibold text-navy hover:border-ocean">
                <UploadCloud size={16} />
                {uploading ? '...' : 'رفع'}
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
            </div>
            {form.image && <img src={form.image} alt="" className="mt-2 h-24 w-24 rounded object-cover" />}
            {uploadError && <p className="text-xs font-normal text-red-600">{uploadError}</p>}
          </label>

          <TextArea label="وصف مختصر (إنجليزي)" name="shortDescription_en" value={form.shortDescription_en} onChange={handleChange} />
          <TextArea label="وصف مختصر (عربي)" name="shortDescription_ar" value={form.shortDescription_ar} onChange={handleChange} />

          <Field label="التعبئة" name="packaging" value={form.packaging} onChange={handleChange} />
          <Field label="موسم التوفر" name="availabilitySeason" value={form.availabilitySeason} onChange={handleChange} />
          <Field label="الحد الأدنى للطلب" name="minOrderQuantity" value={form.minOrderQuantity} onChange={handleChange} />
          <Field label="بلد المنشأ" name="origin" value={form.origin} onChange={handleChange} />
          <Field label="درجة حرارة التخزين" name="storageTemp" value={form.storageTemp} onChange={handleChange} />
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

function TextArea({ label, name, value, onChange }) {
  return (
    <label className="flex flex-col gap-1 text-sm font-semibold text-navy sm:col-span-2">
      {label}
      <textarea
        name={name}
        value={value || ''}
        onChange={onChange}
        rows={2}
        className="rounded-lg border border-steel-50 px-3 py-2 text-sm font-normal focus:border-ocean"
      />
    </label>
  );
}
