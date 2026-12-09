import ProductCards from "@/components/ProductCards"
import TabCategory from "@/components/TabCategory"

export function App() {
  return (
    <div className="h-full space-y-12">
      <TabCategory />

      <ProductCards />
    </div>
  )
}

export default App
