import React from 'react';
import { Trash2, Mail, Phone } from 'lucide-react';
import { useInquiries } from '../hooks/useInquiries.js';

export default function AdminInquiries() {
  const { inquiries, loading, deleteInquiry } = useInquiries();

  const handleDelete = async (id) => {
    if (window.confirm('هل تريد حذف هذا الطلب؟')) {
      await deleteInquiry(id);
    }
  };

  return (
    <div className="rounded-xl border border-steel-50 bg-white p-6 shadow-card">
      <h2 className="mb-6 text-lg font-bold text-navy">طلبات عروض الأسعار</h2>

      {loading ? (
        <p className="text-steel">جارٍ التحميل...</p>
      ) : inquiries.length === 0 ? (
        <p className="text-steel">لا توجد طلبات بعد.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {inquiries.map((inq) => (
            <div key={inq.id} className="rounded-lg border border-steel-50 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-bold text-navy">{inq.name || '—'}</p>
                  <p className="text-xs text-steel">{inq.company} {inq.country && `· ${inq.country}`}</p>
                </div>
                <button onClick={() => handleDelete(inq.id)} className="text-steel hover:text-red-600" aria-label="Delete">
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-4 text-xs text-steel">
                {inq.email && (
                  <a href={`mailto:${inq.email}`} className="flex items-center gap-1 hover:text-ocean">
                    <Mail size={14} /> {inq.email}
                  </a>
                )}
                {inq.phone && (
                  <a href={`tel:${inq.phone}`} className="flex items-center gap-1 hover:text-ocean">
                    <Phone size={14} /> {inq.phone}
                  </a>
                )}
              </div>

              {inq.product && (
                <p className="mt-2 text-sm text-navy"><span className="font-semibold">المنتج: </span>{inq.product}</p>
              )}
              {inq.quantity && (
                <p className="mt-1 text-sm text-navy"><span className="font-semibold">الكمية: </span>{inq.quantity}</p>
              )}
              {inq.message && <p className="mt-2 text-sm text-steel">{inq.message}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
