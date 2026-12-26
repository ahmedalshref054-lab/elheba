import React, { useState } from 'react';
import { LayoutGrid, Tags, LogOut, Plus, Pencil, Trash2, Inbox } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useCategories } from '../hooks/useCategories.js';
import { useInquiries } from '../hooks/useInquiries.js';
import CategoryFormModal from '../components/CategoryFormModal.jsx';
import DynamicIcon from '../components/DynamicIcon.jsx';
import AdminCategoryProducts from './AdminCategoryProducts.jsx';
import AdminInquiries from './AdminInquiries.jsx';

export default function AdminDashboard() {
  const { logout, user } = useAuth();
  const { categories, loading, addCategory, updateCategory, deleteCategory } = useCategories();
  const { inquiries } = useInquiries();

  // view: 'overview' | 'inquiries' | { type: 'category', id }
  const [view, setView] = useState('overview');
  const [catModal, setCatModal] = useState(null); // null | 'new' | category object

  const selectedCategory =
    typeof view === 'object' ? categories.find((c) => c.id === view.id) : null;

  const handleCategorySubmit = async (data) => {
    if (catModal === 'new') {
      const created = await addCategory(data);
      setCatModal(null);
    } else {
      await updateCategory(catModal.id, data);
      setCatModal(null);
    }
  };

  const handleDeleteCategory = async (e, id) => {
    e.stopPropagation();
    if (window.confirm('هل تريد حذف هذا القسم؟ سيبقى منتجاته بدون قسم.')) {
      await deleteCategory(id);
      if (typeof view === 'object' && view.id === id) setView('overview');
    }
  };

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 lg:flex-row lg:px-8">
      <aside className="lg:w-72 lg:shrink-0">
        <div className="rounded-xl border border-steel-50 bg-white p-4 shadow-card">
          <p className="mb-4 truncate text-xs text-steel">{user?.email}</p>

          <nav className="flex flex-col gap-1">
            <SideLink active={view === 'overview'} onClick={() => setView('overview')} icon={<LayoutGrid size={18} />}>
              الرئيسية
            </SideLink>
            <SideLink active={view === 'inquiries'} onClick={() => setView('inquiries')} icon={<Inbox size={18} />}>
              طلبات عروض الأسعار
              {inquiries.length > 0 && (
                <span className="ms-auto rounded-full bg-ocean px-2 py-0.5 text-xs font-bold text-white">
                  {inquiries.length}
                </span>
              )}
            </SideLink>
          </nav>

          <div className="mt-5 flex items-center justify-between px-3">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-steel">
              <Tags size={14} /> أقسام المنتجات
            </p>
            <button
              onClick={() => setCatModal('new')}
              className="text-ocean hover:text-ocean-600"
              aria-label="إضافة قسم"
            >
              <Plus size={16} />
            </button>
          </div>

          <nav className="mt-2 flex flex-col gap-1">
            {loading && <p className="px-3 py-2 text-xs text-steel">جارٍ التحميل...</p>}
            {categories.map((cat) => {
              const active = typeof view === 'object' && view.id === cat.id;
              return (
                <div
                  key={cat.id}
                  onClick={() => setView({ type: 'category', id: cat.id })}
                  className={`group flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                    active ? 'bg-ocean-50 text-ocean' : 'text-navy hover:bg-soft'
                  }`}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-ocean-50 text-ocean">
                    {cat.image ? (
                      <img src={cat.image} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <DynamicIcon name={cat.icon} size={14} />
                    )}
                  </span>
                  <span className="flex-1 truncate">{cat.title_ar}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCatModal(cat);
                    }}
                    className="text-steel opacity-0 hover:text-ocean group-hover:opacity-100"
                    aria-label="تعديل"
                  >
                    <Pencil size={13} />
                  </button>
                  <button
                    onClick={(e) => handleDeleteCategory(e, cat.id)}
                    className="text-steel opacity-0 hover:text-red-600 group-hover:opacity-100"
                    aria-label="حذف"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              );
            })}
          </nav>

          <button
            onClick={logout}
            className="mt-5 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
          >
            <LogOut size={18} />
            تسجيل الخروج
          </button>
        </div>
      </aside>

      <main className="flex-1">
        {view === 'overview' && (
          <div className="rounded-xl border border-steel-50 bg-white p-6 shadow-card">
            <h2 className="mb-2 text-lg font-bold text-navy">لوحة تحكم الهبة</h2>
            <p className="text-sm text-steel">
              اختر قسمًا من القائمة على اليسار لإدارة منتجاته، أو راجع طلبات عروض
              الأسعار الواردة من الموقع. عدد الأقسام الحالي: {categories.length}.
            </p>
          </div>
        )}

        {view === 'inquiries' && <AdminInquiries />}

        {selectedCategory && <AdminCategoryProducts category={selectedCategory} />}
      </main>

      <CategoryFormModal
        open={!!catModal}
        onClose={() => setCatModal(null)}
        onSubmit={handleCategorySubmit}
        initialData={catModal && catModal !== 'new' ? catModal : null}
      />
    </div>
  );
}

function SideLink({ active, onClick, icon, children }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
        active ? 'bg-ocean-50 text-ocean' : 'text-navy hover:bg-soft'
      }`}
    >
      {icon}
      {children}
    </button>
  );
}
