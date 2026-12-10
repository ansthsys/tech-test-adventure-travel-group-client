import { useState } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { MinusIcon, PlusIcon, ShoppingCart, Trash2 } from "lucide-react"
import { useCartStore, useCartSummary } from "@/hooks/useCart"
import { orderKeys, productKeys, usePostOrderMutation } from "@/lib/query"
import { getErrorMessage, getFieldErrors, type Order } from "@/lib/api"
import { formatRupiah } from "@/lib/utils"
import OrderSuccessDialog from "./OrderSuccessDialog"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Input } from "./ui/input"
import { Field, FieldError, FieldLabel } from "./ui/field"
import { Skeleton } from "./ui/skeleton"
import { AppSheet, SheetActions, SheetBody } from "./AppSheet"

export default function CartSheet() {
  const [open, setOpen] = useState(false)
  const [customerName, setCustomerName] = useState("")
  const [order, setOrder] = useState<Order>()

  const queryClient = useQueryClient()
  const { items, update, remove, clear } = useCartStore()
  const { lines, totalQuantity, totalPrice } = useCartSummary()
  const checkout = usePostOrderMutation()
  const fieldErrors = getFieldErrors(checkout.error)

  const hasUnavailable = lines.some((line) => line.isError)

  // Cart items already match the order payload, no mapping needed
  const handleCheckout = () => {
    checkout.mutate(
      { customer_name: customerName.trim(), items },
      {
        onSuccess: (order) => {
          // Stock changed on the server & admin order list has a new row
          queryClient.invalidateQueries({ queryKey: productKeys.idx })
          queryClient.invalidateQueries({ queryKey: orderKeys.idx })
          clear()
          setCustomerName("")
          setOpen(false)
          setOrder(order)
        },
      }
    )
  }

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Keranjang"
        className="relative"
        onClick={() => setOpen(true)}
      >
        <ShoppingCart className="size-5" />
        {totalQuantity > 0 && (
          <Badge className="absolute -top-1 -right-1 h-4 min-w-4 px-1 text-[10px]">
            {totalQuantity}
          </Badge>
        )}
      </Button>

      <AppSheet
        open={open}
        onOpenChange={setOpen}
        title="Keranjang"
        description={`${totalQuantity} item`}
      >
        <SheetBody>
          <ul className="space-y-4">
            {lines.length === 0 && (
              <p className="py-10 text-center text-muted-foreground">
                Keranjang masih kosong
              </p>
            )}

            {lines.map((line) => (
              <li key={line.product_id} className="flex gap-3">
                {line.isLoading ? (
                  <Skeleton className="size-16 shrink-0" />
                ) : (
                  line.product && (
                    <img
                      src={line.product.image_url}
                      alt={line.product.name}
                      className="size-16 shrink-0 rounded-xl object-cover"
                    />
                  )
                )}

                <div className="min-w-0 flex-1 space-y-1">
                  {line.isError ? (
                    <p className="text-sm text-destructive">
                      Produk tidak tersedia
                    </p>
                  ) : (
                    <>
                      <p className="truncate font-medium">
                        {line.product?.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formatRupiah(line.subtotal)}
                      </p>
                    </>
                  )}

                  <div className="flex items-center gap-1">
                    {line.product && (
                      <>
                        <Button
                          variant="outline"
                          size="icon-xs"
                          aria-label="Kurangi"
                          disabled={line.quantity <= 1}
                          onClick={() =>
                            update(
                              line.product_id,
                              line.quantity - 1,
                              line.product!.stock
                            )
                          }
                        >
                          <MinusIcon />
                        </Button>
                        <span className="w-8 text-center text-sm">
                          {line.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon-xs"
                          aria-label="Tambah"
                          disabled={line.quantity >= line.product.stock}
                          onClick={() =>
                            update(
                              line.product_id,
                              line.quantity + 1,
                              line.product!.stock
                            )
                          }
                        >
                          <PlusIcon />
                        </Button>
                      </>
                    )}
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      aria-label="Hapus"
                      className="ms-auto text-destructive"
                      onClick={() => remove(line.product_id)}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </SheetBody>

        <SheetActions>
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span>{formatRupiah(totalPrice)}</span>
          </div>

          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault()
              handleCheckout()
            }}
          >
            <Field data-invalid={!!fieldErrors.customer_name}>
              <FieldLabel htmlFor="customer_name">Nama pemesan</FieldLabel>
              <Input
                id="customer_name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Masukkan nama"
                aria-invalid={!!fieldErrors.customer_name}
              />
              <FieldError>{fieldErrors.customer_name?.[0]}</FieldError>
            </Field>

            {checkout.isError && !fieldErrors.customer_name && (
              <p className="text-sm text-destructive">
                {getErrorMessage(checkout.error)}
              </p>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={
                lines.length === 0 ||
                hasUnavailable ||
                !customerName.trim() ||
                checkout.isPending
              }
            >
              {checkout.isPending ? "Memproses..." : "Checkout"}
            </Button>
          </form>
        </SheetActions>
      </AppSheet>

      <OrderSuccessDialog order={order} onClose={() => setOrder(undefined)} />
    </>
  )
}
