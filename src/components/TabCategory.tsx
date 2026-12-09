import { useGetCategoriesQuery } from "@/lib/query"
import { Skeleton } from "./ui/skeleton"
import { Button } from "./ui/button"
import { useCategoryStore } from "@/hooks/useCategory"

export default function TabCategory() {
  const { selectedCategory, setSelectedCategory } = useCategoryStore()
  const { data, isLoading } = useGetCategoriesQuery()

  if (isLoading) {
    return (
      <div className="flex flex-wrap items-center justify-start gap-1.5 md:gap-3 lg:gap-5">
        {Array.from({ length: 3 }).map((_, idx) => (
          <Skeleton key={idx} className="h-8 w-16" />
        ))}
      </div>
    )
  }

  return (
    <div className="flex flex-wrap items-center justify-start gap-1.5 md:gap-3 lg:gap-5">
      {data && (
        <>
          <Button
            variant={!selectedCategory ? "default" : "outline"}
            onClick={() => setSelectedCategory(undefined)}
          >
            Semua
          </Button>

          {data.map((i, idx) => (
            <Button
              key={idx}
              variant={i.id === selectedCategory ? "default" : "outline"}
              onClick={() => setSelectedCategory(i.id)}
            >
              {i.name}
            </Button>
          ))}
        </>
      )}
    </div>
  )
}
