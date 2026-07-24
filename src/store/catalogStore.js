import { create } from "zustand";

const useCatalogStore = create((set) => ({
  searchQuery: "",
  category: "",
  minPrice: "",
  maxPrice: "",

  setSearchQuery: (searchQuery) => set({ searchQuery }),

  setCategory: (category) => set({ category }),

  setMinPrice: (minPrice) => set({ minPrice }),

  setMaxPrice: (maxPrice) => set({ maxPrice }),

  applyCategoryFilter: (category) =>
    set({
      searchQuery: "",
      category,
      minPrice: "",
      maxPrice: "",
    }),

  resetFilters: () =>
    set({
      searchQuery: "",
      category: "",
      minPrice: "",
      maxPrice: "",
    }),
}));

export default useCatalogStore;
