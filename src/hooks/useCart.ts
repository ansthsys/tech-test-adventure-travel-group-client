import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { PostOrderPayload, Product } from "@/lib/api"

// Same shape as the order payload, so checkout can send `items` as-is
export type CartItem = PostOrderPayload["items"][number]

interface CartState {
  items: CartItem[]
  add: (productId: number, stock: number, quantity?: number) => void
  update: (productId: number, quantity: number, stock: number) => void
  remove: (productId: number) => void
  clear: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      // TODO: tambah item / naikkan qty, maksimal `stock`
      add: () => set((state) => state),
      // TODO: ubah qty, batasi 1..stock
      update: () => set((state) => state),
      // TODO: hapus item berdasarkan productId
      remove: () => set((state) => state),
      clear: () => set(() => ({ items: [] })),
    }),
    { name: "cart" }
  )
)

export type CartLine = CartItem & {
  product?: Product
  isLoading: boolean
  isError: boolean // e.g. product deleted by admin (404)
  subtotal: number
}

// TODO: useQueries per product_id (productKeys.get) -> lines + totals
export const useCartSummary = () => {
  const items = useCartStore((state) => state.items)

  const lines: CartLine[] = items.map((item) => ({
    ...item,
    product: undefined,
    isLoading: false,
    isError: false,
    subtotal: 0,
  }))

  return {
    lines,
    totalQuantity: 0,
    totalPrice: 0,
  }
}
