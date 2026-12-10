import { useProductFilterStore } from "@/hooks/useProductFilter"
import { useGetCategoriesQuery, useGetProductsQuery } from "@/lib/query"
import { Skeleton } from "./ui/skeleton"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card"
import { Button } from "./ui/button"
import { ShoppingCartPlus } from "lucide-react"
import Empty from "@/assets/empty.png"
import { useState } from "react"
import { useCartStore } from "@/hooks/useCart"
import { formatRupiah } from "@/lib/utils"
import type { Product } from "@/lib/api"
import ProductDetailSheet from "./ProductDetailSheet"
import ButtonRefetch from "./ButtonRefetch"
import { Badge } from "./ui/badge"

export default function ProductCards() {
  const { searchProduct, selectedCategory } = useProductFilterStore()
  const { items, add } = useCartStore()
  const [detail, setDetail] = useState<Product>()

  // Disable "add" once the cart already holds all available stock
  const isMaxed = (product: Product) =>
    (items.find((i) => i.product_id === product.id)?.quantity ?? 0) >=
    product.stock
  const { data, isLoading, isError, refetch } = useGetProductsQuery({
    filter: selectedCategory,
    search: searchProduct,
  })
  const { data: categories } = useGetCategoriesQuery()

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 9 }).map((_, idx) => (
          <Card
            key={idx}
            className="relative mx-auto h-full w-full max-w-sm pt-0"
          >
            <div className="absolute inset-0 z-30 aspect-square" />
            <Skeleton className="aspect-square h-full w-full rounded-b-none" />
            <CardHeader className="h-full">
              <CardTitle className="line-clamp-2">
                <Skeleton className="h-4 w-full" />
              </CardTitle>
              <CardDescription className="line-clamp-2 space-y-1.5">
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-1/2" />
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Skeleton className="h-8 w-full" />
            </CardFooter>
          </Card>
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex h-60 flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">Gagal memuat produk</p>
        <ButtonRefetch onClick={() => refetch()} />
      </div>
    )
  }

  return data && data?.length > 0 ? (
    <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
      {data.map((i) => (
        <div
          key={i.id}
          role="button"
          tabIndex={0}
          onClick={() => setDetail(i)}
          onKeyDown={(e) => e.key === "Enter" && setDetail(i)}
          className="h-full cursor-pointer"
        >
          <Card
            size="sm"
            className="relative mx-auto h-full w-full max-w-sm pt-0"
          >
            <div className="absolute inset-0 z-30 aspect-square" />
            <img
              src={i.image_url}
              alt={i.name}
              className="relative z-20 aspect-square w-full object-cover"
            />
            <CardHeader className="h-full">
              <div className="flex flex-wrap gap-1">
                {categories && (
                  <Badge variant="secondary">
                    {categories.find((c) => c.id === i.category_id)?.name ??
                      "-"}
                  </Badge>
                )}
                <Badge variant={i.stock > 0 ? "outline" : "destructive"}>
                  {i.stock > 0 ? `Stok: ${i.stock}` : "Stok habis"}
                </Badge>
              </div>
              <CardTitle className="line-clamp-2 font-semibold">
                {i.name}
              </CardTitle>
              <CardDescription className="line-clamp-2">
                {i.description}
              </CardDescription>
            </CardHeader>
            <CardFooter className="mt-3 justify-between">
              <p className="text-base font-medium">{formatRupiah(i.price)}</p>

              <Button
                aria-label="Tambah ke keranjang"
                disabled={isMaxed(i)}
                onClick={(e) => {
                  e.stopPropagation()
                  add(i.id, i.stock)
                }}
              >
                <ShoppingCartPlus />
              </Button>
            </CardFooter>
          </Card>
        </div>
      ))}

      <ProductDetailSheet
        productId={detail?.id}
        onClose={() => setDetail(undefined)}
        actions={
          detail && (
            <Button
              className="w-full"
              disabled={isMaxed(detail)}
              onClick={() => add(detail.id, detail.stock)}
            >
              <ShoppingCartPlus />
              {detail.stock > 0 ? "Tambah ke keranjang" : "Stok habis"}
            </Button>
          )
        }
      />
    </div>
  ) : (
    <div className="flex h-60 items-center justify-center">
      <img src={Empty} alt="Empty data" className="w-36" />
    </div>
  )
}
