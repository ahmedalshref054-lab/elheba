import React, { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useProducts } from '../hooks/useProducts.js';
import ProductFormModal from '../components/ProductFormModal.jsx';

export default function AdminCategoryProducts({ category }) {
  const { getByCategory, loading, addProduct, updateProduct, deleteProduct } = useProducts();
  const [editing, setEditing] = useState(null); // null | 'new' | product object

  const products = getByCategory(category.id);
  const categoryTitle = category.title_en;

  const handleSubmit = async (data) => {
    if (editing === 'new') {
      await addProduct(data);
    } else {
      await updateProduct(editing.id, data);
    }
    setEditing(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('هل تريد حذف هذا المنتج؟ لا يمكن التراجع عن هذا الإجراء.')) {
      await deleteProduct(id);
    }
  };

  return (
    <div className="rounded-xl border border-steel-50 bg-white p-6 shadow-card">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-navy">إدارة قسم: {category.title_ar}</h2>
          <p className="text-xs text-steel">{category.title_en}</p>
        </div>
        <button
          onClick={() => setEditing('new')}
          className="flex items-center gap-1.5 rounded-full bg-ocean px-4 py-2 text-sm font-bold text-white hover:bg-ocean-600"
        >
          <Plus size={16} />
          إضافة منتج في هذا القسم
        </button>
      </div>

      {loading ? (
        <p className="text-steel">جارٍ التحميل...</p>
      ) : products.length === 0 ? (
        <p className="text-steel">لا توجد منتجات في هذا القسم بعد.</p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <div key={p.id} className="flex items-center gap-3 rounded-lg border border-steel-50 p-3">
              <img src={p.image} alt="" className="h-12 w-12 shrink-0 rounded object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-navy">{p.name_en}</p>
                <p className="truncate text-xs text-steel">{p.name_ar}</p>
              </div>
              <button onClick={() => setEditing(p)} className="text-steel hover:text-ocean" aria-label="Edit">
                <Pencil size={16} />
              </button>
              <button onClick={() => handleDelete(p.id)} className="text-steel hover:text-red-600" aria-label="Delete">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      <ProductFormModal
        open={!!editing}
        onClose={() => setEditing(null)}
        onSubmit={handleSubmit}
        categoryId={category.id}
        categoryTitle={categoryTitle}
        initialData={editing && editing !== 'new' ? editing : null}
      />
    </div>
  );
}
