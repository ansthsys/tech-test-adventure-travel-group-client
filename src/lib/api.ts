import axios, { isAxiosError } from "axios"
import { useAuthStore } from "@/hooks/useAuth"

export const BASE_URL =
  "https://tech-test-adventure-travel-group-server.ansthsys.my.id/api"

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 5000,
  headers: { Accept: "application/json" },
})

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Expired/invalid token: drop it so protected routes redirect to login
api.interceptors.response.use(undefined, (error) => {
  if (isAxiosError(error) && error.response?.status === 401) {
    useAuthStore.getState().setToken(null)
  }
  return Promise.reject(error)
})

// Laravel 422 response: { message, errors: { field: ["..."] } }
export const getFieldErrors = (error: unknown) => {
  if (isAxiosError(error) && error.response?.status === 422) {
    return error.response.data.errors as Record<string, string[] | undefined>
  }
  return {} as Record<string, string[] | undefined>
}

export const getErrorMessage = (error: unknown) => {
  if (!error) return undefined
  if (isAxiosError(error)) return error.response?.data?.message ?? error.message
  return "Terjadi kesalahan"
}

export type Category = {
  id: number
  name: string
  created_at: string | null
  updated_at: string | null
}

export type Product = {
  id: number
  category_id: number | null
  name: string
  stock: number
  price: number
  description: string
  image_url: string
  created_at: string | null
  updated_at: string | null
}

export type Order = {
  id: number
  customer_name: string
  total_quantity: number
  total_price: number
  created_at: string
  updated_at: string
  items?: OrderItem[]
}

export type OrderItem = {
  id: number
  order_id: number
  product_name: string
  product_category: string | null
  product_price: number
  product_description: string
  product_image_url: string
  quantity: number
  total_price: number
  created_at: string
  updated_at: string
}

export interface ApiResponse<T = undefined> {
  message: string
  data: T
}

export type LoginPayload = {
  email: string
  password: string
}

export type GetProductQuery = {
  search?: string
  filter?: number // filter category_id
}

export type GetOrderQuery = {
  search?: string
  startDate?: string
  endDate?: string
}

export type PostProductPayload = {
  category_id: number
  name: string
  stock: number
  price: number
  description: string
  image_url: string
}

export type PostOrderPayload = {
  customer_name: string
  items: {
    product_id: number
    quantity: number
  }[]
}

export const buildCleanQueryParam = (
  query?: Record<string, string | number | boolean>
) => {
  for (const param in query) {
    if (
      query[param] === undefined ||
      query[param] === null ||
      query[param] === ""
    ) {
      delete query[param]
    }
  }

  return new URLSearchParams(query as Record<string, string>).toString()
}

export const login = async (payload: LoginPayload) => {
  const res = await api.post<{ token: string }>("/login", payload)
  return res.data.token
}

export const getCategories = async () => {
  const res = await api.get<ApiResponse<Category[]>>("/categories")
  return res.data.data
}

export const getCategory = async (categoryId: number) => {
  const res = await api.get<ApiResponse<Category>>(`/categories/${categoryId}`)
  return res.data.data
}

export const getProducts = async (query?: GetProductQuery) => {
  const qs = buildCleanQueryParam(query)
  const url = qs ? `/products?${qs}` : "/products"
  const res = await api.get<ApiResponse<Product[]>>(url)
  return res.data.data
}

export const getProduct = async (productId: number) => {
  const res = await api.get<ApiResponse<Product>>(`/products/${productId}`)
  return res.data.data
}

export const postProduct = async (payload: PostProductPayload) => {
  const res = await api.post<ApiResponse<Product>>(`/products`, payload)
  return res.data.data
}

export const patchProduct = async (
  productId: number,
  payload: Partial<PostProductPayload>
) => {
  const res = await api.patch<ApiResponse<Product>>(
    `/products/${productId}`,
    payload
  )
  return res.data.data
}

export const destroyProduct = async (productId: number) => {
  const res = await api.delete<ApiResponse>(`/products/${productId}`)
  return res.data.data
}

export const getOrders = async (query?: GetOrderQuery) => {
  const qs = buildCleanQueryParam(query)
  const url = qs ? `/orders?${qs}` : "/orders"
  const res = await api.get<ApiResponse<Order[]>>(url)
  return res.data.data
}

export const getOrder = async (orderId: number) => {
  const res = await api.get<ApiResponse<Order>>(`/orders/${orderId}`)
  return res.data.data
}

export const postOrder = async (payload: PostOrderPayload) => {
  const res = await api.post<ApiResponse<Order>>(`/orders`, payload)
  return res.data.data
}
