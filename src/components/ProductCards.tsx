import { useProductFilterStore } from "@/hooks/useProductFilter"
import { useGetProductsQuery } from "@/lib/query"
import { Skeleton } from "./ui/skeleton"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card"
import { Button } from "./ui/button"
import { Link } from "react-router"
import { ShoppingCartPlus } from "lucide-react"
import Empty from "@/assets/empty.png"
import format from "number-format.js"

export default function ProductCards() {
  const { searchProduct, selectedCategory } = useProductFilterStore()
  const { data, isLoading } = useGetProductsQuery({
    filter: selectedCategory,
    search: searchProduct,
  })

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

  return data && data?.length > 0 ? (
    <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
      {data.map((i) => (
        <Link key={i.id} to={`/products/${i.id}`} className="h-full">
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
              <CardTitle className="line-clamp-2 font-semibold">
                {i.name}
              </CardTitle>
              <CardDescription className="line-clamp-2">
                {i.description}
              </CardDescription>
            </CardHeader>
            <CardFooter className="mt-3 justify-between">
              <p className="text-base font-medium">
                {format("Rp #,##0.##", i.price)}
              </p>

              <Button
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  alert(i.id)
                }}
              >
                <ShoppingCartPlus />
              </Button>
            </CardFooter>
          </Card>
        </Link>
      ))}
    </div>
  ) : (
    <div className="flex h-60 items-center justify-center">
      <img src={Empty} alt="Empty data" className="w-36" />
    </div>
  )
}
