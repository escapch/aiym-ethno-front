'use client';

import { useCategoriesStore } from '@/lib/store/use-categories';
import { useEffect } from 'react';

export function CategoriesProvider() {
  const { loaded, setCategories } = useCategoriesStore();

  useEffect(() => {
    if (loaded) return;

    fetch('/api/categories-list')
      .then((res) => res.json())
      .then((data) => setCategories(data.data));
  }, [loaded, setCategories]);

  return null;
}
