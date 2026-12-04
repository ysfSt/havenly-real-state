import { create } from "zustand";

export type PropertyType = "apartment" | "house" | "villa" | "studio" | null;

interface Filters {
  type: PropertyType;
  bedrooms: number | null;
  // Price bounds entered in the UI are in USD.
  minPrice: number | null;
  maxPrice: number | null;
}

interface FilterStore extends Filters {
  setType: (type: PropertyType) => void;
  setBedrooms: (bedrooms: number | null) => void;
  setMinPrice: (minPrice: number | null) => void;
  setMaxPrice: (maxPrice: number | null) => void;
  resetFilters: () => void;
}

const initialFilters: Filters = {
  type: null,
  bedrooms: null,
  minPrice: null,
  maxPrice: null,
};

export const useFilterStore = create<FilterStore>((set) => ({
  ...initialFilters,
  setType: (type) => set({ type }),
  setBedrooms: (bedrooms) => set({ bedrooms }),
  setMinPrice: (minPrice) => set({ minPrice }),
  setMaxPrice: (maxPrice) => set({ maxPrice }),
  resetFilters: () => set(initialFilters),
}));
