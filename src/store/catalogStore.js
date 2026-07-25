import { create } from "zustand";

const useCatalogStore = create((set) => ({
  searchQuery: "",
  category: "",

  setSearchQuery: (searchQuery) => set({ searchQuery }),

  applyCategoryFilter: (category) =>
    set({
      searchQuery: "",
      category,
    }),

  resetFilters: () =>
    set({
      searchQuery: "",
      category: "",
    }),
}));

export default useCatalogStore;
