import type { ComponentPropsWithoutRef } from "react"
import { Button } from "./ui/button"
import { RefreshCw } from "lucide-react"

export default function ButtonRefetch(
  props: ComponentPropsWithoutRef<"button">
) {
  return (
    <Button {...props}>
      <RefreshCw className="size-4" /> Refresh
    </Button>
  )
}
