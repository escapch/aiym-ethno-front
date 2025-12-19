import { create } from 'zustand';
import { debounce } from '../utils/debounse';
interface ProductFilterState {
  category: string;
  searchQuery: string;
  sort: string;

  setCategory: (value: string) => void;
  setSearchQuery: (value: string) => void;
  setSort: (value: string) => void;
  reset: () => void;
}

export const useProductFilters = create<ProductFilterState>((set) => {
  const debouncedSetSearch = debounce((value: string) => {
    set({ searchQuery: value });
  }, 300);

  return {
    category: 'all',
    searchQuery: '',
    sort: 'featured',

    setCategory: (value) => set({ category: value }),

    setSearchQuery: (value: string) => {
      debouncedSetSearch(value);
    },

    setSort: (value) => set({ sort: value }),

    reset: () =>
      set({
        category: 'all',
        searchQuery: '',
        sort: 'featured',
      }),
  };
});
