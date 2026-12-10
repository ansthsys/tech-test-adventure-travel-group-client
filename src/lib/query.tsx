import { useMutation, useQuery } from "@tanstack/react-query"
import {
  destroyProduct,
  getCategories,
  getCategory,
  getOrder,
  getOrders,
  getProduct,
  getProducts,
  login,
  patchProduct,
  postOrder,
  postProduct,
  type GetOrderQuery,
  type GetProductQuery,
  type LoginPayload,
  type PostOrderPayload,
  type PostProductPayload,
} from "./api"

export const categoryKeys = {
  idx: ["category"],
  all: () => [...categoryKeys.idx],
  get: (id: number) => [...categoryKeys.idx, id],
}

export const productKeys = {
  idx: ["product"],
  all: (qs?: GetProductQuery) => [...productKeys.idx, qs],
  get: (productId: number) => [...productKeys.idx, productId],
  post: () => [...productKeys.idx, "post"],
  patch: (productId: number) => [...productKeys.idx, "patch", productId],
  delete: (productId: number) => [...productKeys.idx, "delete", productId],
}

export const orderKeys = {
  idx: ["order"],
  all: (qs?: GetOrderQuery) => [...orderKeys.idx, qs],
  get: (orderId: number) => [...orderKeys.idx, orderId],
  post: () => [...orderKeys.idx, "post"],
  patch: (orderId: number) => [...orderKeys.idx, "patch", orderId],
  delete: (orderId: number) => [...orderKeys.idx, "delete", orderId],
}

export const useGetCategoriesQuery = () => {
  return useQuery({
    queryKey: categoryKeys.all(),
    queryFn: getCategories,
  })
}

export const useGetCategoryQuery = (categoryId: number) => {
  return useQuery({
    queryKey: categoryKeys.get(categoryId),
    queryFn: () => getCategory(categoryId),
  })
}

export const useGetProductsQuery = (qs?: GetProductQuery) => {
  return useQuery({
    queryKey: productKeys.all(qs),
    queryFn: () => getProducts(qs),
  })
}

export const useGetProductQuery = (productId: number) => {
  return useQuery({
    queryKey: productKeys.get(productId),
    queryFn: () => getProduct(productId),
  })
}

export const usePostProductMutation = () => {
  return useMutation({
    mutationKey: productKeys.post(),
    mutationFn: (payload: PostProductPayload) => postProduct(payload),
  })
}

export const usePatchProductMutation = (productId: number) => {
  return useMutation({
    mutationKey: productKeys.patch(productId),
    mutationFn: (payload: Partial<PostProductPayload>) =>
      patchProduct(productId, payload),
  })
}

export const useDestroyProductMutation = () => {
  return useMutation({
    mutationFn: (productId: number) => destroyProduct(productId),
  })
}

export const useGetOrdersQuery = (qs?: GetOrderQuery) => {
  return useQuery({
    queryKey: orderKeys.all(qs),
    queryFn: () => getOrders(qs),
  })
}

export const useGetOrderQuery = (orderId: number) => {
  return useQuery({
    queryKey: orderKeys.get(orderId),
    queryFn: () => getOrder(orderId),
  })
}

export const usePostOrderMutation = () => {
  return useMutation({
    mutationKey: orderKeys.post(),
    mutationFn: (payload: PostOrderPayload) => postOrder(payload),
  })
}

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: (payload: LoginPayload) => login(payload),
  })
}
