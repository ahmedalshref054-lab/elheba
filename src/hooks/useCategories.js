import { useEffect, useState } from 'react';
import { ref, onValue, push, set, remove, get } from 'firebase/database';
import { db } from '../firebase/config.js';
import { defaultCategories } from '../data/seedCategories.js';

export function useCategories() {
  const [categories, setCategories] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const categoriesRef = ref(db, 'categories');

    // Seed default categories once if the node is empty.
    get(categoriesRef).then((snapshot) => {
      if (!snapshot.exists()) {
        set(categoriesRef, defaultCategories).catch(() => {});
      }
    });

    const unsub = onValue(categoriesRef, (snapshot) => {
      setCategories(snapshot.val() || {});
      setLoading(false);
    });

    return () => unsub();
  }, []);

  const categoryList = Object.values(categories).sort((a, b) =>
    (a.title_en || '').localeCompare(b.title_en || '')
  );

  const addCategory = (data) => {
    const newRef = push(ref(db, 'categories'));
    return set(newRef, { ...data, id: newRef.key });
  };

  const updateCategory = (id, data) => set(ref(db, `categories/${id}`), { ...data, id });

  const deleteCategory = (id) => remove(ref(db, `categories/${id}`));

  return { categories: categoryList, loading, addCategory, updateCategory, deleteCategory };
}
