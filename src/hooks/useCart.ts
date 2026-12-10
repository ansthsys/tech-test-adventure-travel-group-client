import { create } from "zustand"
import { persist } from "zustand/middleware"
import { useQueries } from "@tanstack/react-query"
import { getProduct, type PostOrderPayload, type Product } from "@/lib/api"
import { productKeys } from "@/lib/query"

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
      add: (productId, stock, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.product_id === productId)

          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product_id === productId
                  ? { ...i, quantity: Math.min(i.quantity + quantity, stock) }
                  : i
              ),
            }
          }

          if (stock < 1) return state

          return {
            items: [
              ...state.items,
              { product_id: productId, quantity: Math.min(quantity, stock) },
            ],
          }
        }),
      update: (productId, quantity, stock) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.product_id === productId
              ? { ...i, quantity: Math.min(Math.max(quantity, 1), stock) }
              : i
          ),
        })),
      remove: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.product_id !== productId),
        })),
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

// Product data comes from the API (not localStorage) so price & stock stay fresh
export const useCartSummary = () => {
  const items = useCartStore((state) => state.items)

  // Same key as useGetProductQuery, so the cache is shared with detail sheet
  const results = useQueries({
    queries: items.map((item) => ({
      queryKey: productKeys.get(item.product_id),
      queryFn: () => getProduct(item.product_id),
    })),
  })

  // `results` keeps the same order as `items`
  const lines: CartLine[] = items.map((item, idx) => {
    const product = results[idx]?.data

    return {
      ...item,
      product,
      isLoading: results[idx]?.isLoading ?? true,
      isError: results[idx]?.isError ?? false,
      subtotal: product ? product.price * item.quantity : 0,
    }
  })

  const validLines = lines.filter((line) => !line.isError)

  return {
    lines,
    totalQuantity: validLines.reduce((sum, line) => sum + line.quantity, 0),
    totalPrice: validLines.reduce((sum, line) => sum + line.subtotal, 0),
  }
}
