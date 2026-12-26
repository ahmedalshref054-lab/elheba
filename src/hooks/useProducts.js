import { useEffect, useState } from 'react';
import { ref, onValue, push, set, remove } from 'firebase/database';
import { db } from '../firebase/config.js';

export function useProducts() {
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const productsRef = ref(db, 'products');
    const unsub = onValue(productsRef, (snapshot) => {
      setProducts(snapshot.val() || {});
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const productList = Object.values(products);

  const getByCategory = (categoryId) =>
    productList.filter((p) => p.categoryId === categoryId);

  const getById = (id) => products[id];

  const addProduct = (data) => {
    const newRef = push(ref(db, 'products'));
    return set(newRef, { ...data, id: newRef.key });
  };

  const updateProduct = (id, data) => set(ref(db, `products/${id}`), { ...data, id });

  const deleteProduct = (id) => remove(ref(db, `products/${id}`));

  return {
    products: productList,
    loading,
    getByCategory,
    getById,
    addProduct,
    updateProduct,
    deleteProduct,
  };
}
