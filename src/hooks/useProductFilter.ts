import { create } from "zustand"

// Define types for state & actions
interface ProductFilterState {
  searchProduct?: string
  selectedCategory?: number
  setSearchProduct: (searchProduct?: string) => void
  setSelectedCategory: (categoryId?: number) => void
}

// Create store using the curried form of `create`
export const useProductFilterStore = create<ProductFilterState>()((set) => ({
  searchProduct: undefined,
  selectedCategory: undefined,
  setSearchProduct: (searchProduct) => set(() => ({ searchProduct })),
  setSelectedCategory: (selectedCategory) => set(() => ({ selectedCategory })),
}))
