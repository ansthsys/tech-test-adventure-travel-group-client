import { useGetCategoriesQuery, useGetProductQuery } from "@/lib/query"
import { formatRupiah } from "@/lib/utils"
import { Skeleton } from "./ui/skeleton"
import { Badge } from "./ui/badge"

type ProductDetailProps = {
  productId: number
}

export default function ProductDetail({ productId }: ProductDetailProps) {
  const { data, isLoading, isError } = useGetProductQuery(productId)
  const { data: categories } = useGetCategoriesQuery()

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="aspect-square w-full" />
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="h-4 w-full" />
      </div>
    )
  }

  if (isError || !data) {
    return <p className="text-muted-foreground">Produk tidak ditemukan</p>
  }

  const category = categories?.find((c) => c.id === data.category_id)

  return (
    <div className="space-y-4">
      <img
        src={data.image_url}
        alt={data.name}
        className="aspect-square w-full rounded-2xl object-cover"
      />

      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          {category && <Badge variant="secondary">{category.name}</Badge>}
          <Badge variant={data.stock > 0 ? "outline" : "destructive"}>
            Stok: {data.stock}
          </Badge>
        </div>
        <h2 className="text-xl font-semibold">{data.name}</h2>
        <p className="text-lg font-medium">{formatRupiah(data.price)}</p>
        <p className="whitespace-pre-line text-muted-foreground">
          {data.description}
        </p>
      </div>
    </div>
  )
}
