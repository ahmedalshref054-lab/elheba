import React, { useState } from 'react';
import { Plus, Pencil, Trash2, X, UploadCloud } from 'lucide-react';
import { uploadToCloudinary } from '../lib/cloudinary.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useCategories } from '../hooks/useCategories.js';
import { useProducts } from '../hooks/useProducts.js';

const emptyForm = {
  categoryId: '',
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

export default function AdminProducts() {
  const { t } = useLanguage();
  const { categories } = useCategories();
  const { products, loading, addProduct, updateProduct, deleteProduct } = useProducts();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [uploading, setUploading] = useState(false);

  const categoryTitle = (id) => categories.find((c) => c.id === id)?.title_en || '—';

  const openNew = () => {
    setForm({ ...emptyForm, categoryId: categories[0]?.id || '' });
    setEditing('new');
  };

  const openEdit = (p) => {
    setForm(p);
    setEditing(p.id);
  };

  const closeForm = () => setEditing(null);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const [uploadError, setUploadError] = useState('');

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
    if (editing === 'new') {
      await addProduct(form);
    } else {
      await updateProduct(editing, form);
    }
    closeForm();
  };

  const handleDelete = async (id) => {
    if (window.confirm(t('admin.confirmDelete'))) {
      await deleteProduct(id);
    }
  };

  return (
    <div className="rounded-xl border border-steel-50 bg-white p-6 shadow-card">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-bold text-navy">{t('admin.products')}</h2>
        <button
          onClick={openNew}
          className="flex items-center gap-1.5 rounded-full bg-ocean px-4 py-2 text-sm font-bold text-white hover:bg-ocean-600"
        >
          <Plus size={16} />
          {t('admin.add')}
        </button>
      </div>

      {loading ? (
        <p className="text-steel">{t('common.loading')}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-steel-50 text-start text-xs uppercase text-steel">
                <th className="py-2 pe-3 text-start">Image</th>
                <th className="py-2 pe-3 text-start">Name</th>
                <th className="py-2 pe-3 text-start">Category</th>
                <th className="py-2 pe-3 text-start">MOQ</th>
                <th className="py-2 pe-3" />
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-steel-50 last:border-0">
                  <td className="py-2 pe-3">
                    <img src={p.image} alt="" className="h-10 w-10 rounded object-cover" />
                  </td>
                  <td className="py-2 pe-3 font-semibold text-navy">{p.name_en}</td>
                  <td className="py-2 pe-3 text-steel">{categoryTitle(p.categoryId)}</td>
                  <td className="py-2 pe-3 text-steel">{p.minOrderQuantity}</td>
                  <td className="flex items-center gap-3 py-2">
                    <button onClick={() => openEdit(p)} className="text-steel hover:text-ocean" aria-label="Edit">
                      <Pencil size={16} />
                    </button>
                    <button onClick={() => handleDelete(p.id)} className="text-steel hover:text-red-600" aria-label="Delete">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-navy-900/60 p-4">
          <form
            onSubmit={handleSubmit}
            className="my-8 w-full max-w-2xl rounded-xl bg-white p-6 shadow-cardHover"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-navy">
                {editing === 'new' ? t('admin.add') : t('admin.edit')}
              </h3>
              <button type="button" onClick={closeForm} className="text-steel hover:text-navy">
                <X size={20} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1 text-sm font-semibold text-navy sm:col-span-2">
                Category
                <select
                  name="categoryId"
                  value={form.categoryId}
                  onChange={handleChange}
                  required
                  className="rounded-lg border border-steel-50 px-3 py-2 text-sm font-normal focus:border-ocean"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.title_en}</option>
                  ))}
                </select>
              </label>

              <Field label="Name (English)" name="name_en" value={form.name_en} onChange={handleChange} required />
              <Field label="Name (Arabic)" name="name_ar" value={form.name_ar} onChange={handleChange} required />

              <label className="flex flex-col gap-1 text-sm font-semibold text-navy sm:col-span-2">
                Image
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
                    {uploading ? '...' : 'Upload'}
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  </label>
                </div>
                {form.image && <img src={form.image} alt="" className="mt-2 h-24 w-24 rounded object-cover" />}
                {uploadError && <p className="text-xs font-normal text-red-600">{uploadError}</p>}
              </label>

              <TextArea label="Short description (English)" name="shortDescription_en" value={form.shortDescription_en} onChange={handleChange} />
              <TextArea label="Short description (Arabic)" name="shortDescription_ar" value={form.shortDescription_ar} onChange={handleChange} />

              <Field label="Packaging" name="packaging" value={form.packaging} onChange={handleChange} />
              <Field label="Availability season" name="availabilitySeason" value={form.availabilitySeason} onChange={handleChange} />
              <Field label="Minimum order quantity" name="minOrderQuantity" value={form.minOrderQuantity} onChange={handleChange} />
              <Field label="Origin" name="origin" value={form.origin} onChange={handleChange} />
              <Field label="Storage temperature" name="storageTemp" value={form.storageTemp} onChange={handleChange} />
            </div>

            <div className="mt-5 flex gap-3">
              <button type="submit" className="flex-1 rounded-full bg-ocean px-6 py-2.5 text-sm font-bold text-white hover:bg-ocean-600">
                {t('admin.save')}
              </button>
              <button type="button" onClick={closeForm} className="flex-1 rounded-full border border-steel-50 px-6 py-2.5 text-sm font-bold text-navy">
                {t('admin.cancel')}
              </button>
            </div>
          </form>
        </div>
      )}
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
