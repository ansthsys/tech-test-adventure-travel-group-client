import { useGetCategoriesQuery } from "@/lib/query"
import { Skeleton } from "./ui/skeleton"
import { Button } from "./ui/button"
import { useProductFilterStore } from "@/hooks/useProductFilter"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "./ui/input-group"
import { SearchIcon } from "lucide-react"

export default function FilterProduct() {
  const {
    searchProduct,
    selectedCategory,
    setSearchProduct,
    setSelectedCategory,
  } = useProductFilterStore()
  const { data, isLoading } = useGetCategoriesQuery()

  if (isLoading) {
    return (
      <div className="space-y-8">
        <InputGroup>
          <InputGroupInput placeholder="Cari makanan atau minuman" />
          <InputGroupAddon align="inline-end" className="pe-0!">
            <InputGroupButton size={"sm"} variant="default">
              <SearchIcon />
              Search
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>

        <div className="flex flex-wrap items-center justify-start gap-1.5 md:gap-3 lg:gap-5">
          {Array.from({ length: 3 }).map((_, idx) => (
            <Skeleton key={idx} className="h-8 w-16" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const input = document.getElementById("search") as HTMLInputElement
          setSearchProduct(input.value)
        }}
      >
        <InputGroup>
          <InputGroupInput
            id="search"
            defaultValue={searchProduct ?? ""}
            placeholder="Cari makanan atau minuman"
            onChange={(e) => {
              if (e.target.value === "") setSearchProduct(undefined)
            }}
          />
          <InputGroupAddon align="inline-end" className="pe-0!">
            <InputGroupButton type="submit" size={"sm"} variant="default">
              <SearchIcon />
              Search
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>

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
    </div>
  )
}
