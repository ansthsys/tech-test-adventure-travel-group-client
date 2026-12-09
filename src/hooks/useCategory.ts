import { create } from "zustand"

// Define types for state & actions
interface CategoryState {
  selectedCategory?: number
  setSelectedCategory: (categoryId?: number) => void
}

// Create store using the curried form of `create`
export const useCategoryStore = create<CategoryState>()((set) => ({
  selectedCategory: undefined,
  setSelectedCategory: (selectedCategory) => set(() => ({ selectedCategory })),
}))
