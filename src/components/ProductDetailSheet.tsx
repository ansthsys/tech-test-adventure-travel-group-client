import type { ReactNode } from "react"
import ProductDetail from "./ProductDetail"
import { AppSheet, SheetActions, SheetBody } from "./AppSheet"

type ProductDetailSheetProps = {
  productId?: number
  onClose: () => void
  actions?: ReactNode
}

export default function ProductDetailSheet({
  productId,
  onClose,
  actions,
}: ProductDetailSheetProps) {
  return (
    <AppSheet
      open={!!productId}
      onOpenChange={(open) => !open && onClose()}
      title="Detail Produk"
    >
      <SheetBody>
        {productId && <ProductDetail productId={productId} />}
      </SheetBody>
      {actions && <SheetActions>{actions}</SheetActions>}
    </AppSheet>
  )
}
