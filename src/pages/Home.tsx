import ProductCards from "@/components/ProductCards"
import FilterProduct from "@/components/FilterProduct"

export function App() {
  return (
    <div className="h-full space-y-12">
      <FilterProduct />

      <ProductCards />
    </div>
  )
}

export default App
