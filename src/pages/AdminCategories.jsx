import React, { useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { useCategories } from '../hooks/useCategories.js';
import DynamicIcon from '../components/DynamicIcon.jsx';

const emptyForm = { slug: '', title_ar: '', title_en: '', icon: 'Package' };

export default function AdminCategories() {
  const { t } = useLanguage();
  const { categories, loading, addCategory, updateCategory, deleteCategory } = useCategories();
  const [editing, setEditing] = useState(null); // null | 'new' | category object
  const [form, setForm] = useState(emptyForm);

  const openNew = () => {
    setForm(emptyForm);
    setEditing('new');
  };

  const openEdit = (cat) => {
    setForm(cat);
    setEditing(cat.id);
  };

  const closeForm = () => setEditing(null);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing === 'new') {
      await addCategory(form);
    } else {
      await updateCategory(editing, form);
    }
    closeForm();
  };

  const handleDelete = async (id) => {
    if (window.confirm(t('admin.confirmDelete'))) {
      await deleteCategory(id);
    }
  };

  return (
    <div className="rounded-xl border border-steel-50 bg-white p-6 shadow-card">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-bold text-navy">{t('admin.categories')}</h2>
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
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div key={cat.id} className="flex items-center gap-3 rounded-lg border border-steel-50 p-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ocean-50 text-ocean">
                <DynamicIcon name={cat.icon} size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-navy">{cat.title_en}</p>
                <p className="truncate text-xs text-steel">{cat.title_ar} · /{cat.slug}</p>
              </div>
              <button onClick={() => openEdit(cat)} className="text-steel hover:text-ocean" aria-label="Edit">
                <Pencil size={16} />
              </button>
              <button onClick={() => handleDelete(cat.id)} className="text-steel hover:text-red-600" aria-label="Delete">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/60 p-4">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-cardHover"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-navy">
                {editing === 'new' ? t('admin.add') : t('admin.edit')}
              </h3>
              <button type="button" onClick={closeForm} className="text-steel hover:text-navy">
                <X size={20} />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <Field label="Title (English)" name="title_en" value={form.title_en} onChange={handleChange} required />
              <Field label="Title (Arabic)" name="title_ar" value={form.title_ar} onChange={handleChange} required />
              <Field label="Slug" name="slug" value={form.slug} onChange={handleChange} required />
              <Field
                label="Icon (lucide-react name, e.g. Carrot, Apple, Wheat)"
                name="icon"
                value={form.icon}
                onChange={handleChange}
              />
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
