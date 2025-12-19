import { create } from 'zustand';

interface SearchState {
  query: string;
  setQuery: (value: string) => void;
  resetQuery: () => void;
}

export const useSearchStore = create<SearchState>((set) => ({
  query: '',
  setQuery: (value) => set({ query: value }),
  resetQuery: () => set({ query: '' }),
}));
