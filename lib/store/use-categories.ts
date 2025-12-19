import { create } from 'zustand';

interface Category {
  _id: string;
  title: string;
  slug: string;
}

interface CategoriesState {
  categories: Category[];
  loaded: boolean;
  setCategories: (categories: Category[]) => void;
}

export const useCategoriesStore = create<CategoriesState>((set) => ({
  categories: [],
  loaded: false,

  setCategories: (categories) => set({ categories, loaded: true }),
}));
