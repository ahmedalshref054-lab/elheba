import { useEffect, useState } from 'react';
import { ref, onValue, remove } from 'firebase/database';
import { db } from '../firebase/config.js';

export function useInquiries() {
  const [inquiries, setInquiries] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const inquiriesRef = ref(db, 'inquiries');
    const unsub = onValue(inquiriesRef, (snapshot) => {
      setInquiries(snapshot.val() || {});
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const list = Object.entries(inquiries)
    .map(([id, data]) => ({ id, ...data }))
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  const deleteInquiry = (id) => remove(ref(db, `inquiries/${id}`));

  return { inquiries: list, loading, deleteInquiry };
}
