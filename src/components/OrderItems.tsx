import type { Order } from "@/lib/api"
import { formatDate, formatRupiah } from "@/lib/utils"
import { Separator } from "./ui/separator"

// Order summary, shared by order detail sheet & checkout success dialog
export default function OrderItems({ order }: { order: Order }) {
  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-2 gap-y-1 text-sm">
        <dt className="text-muted-foreground">No. Order</dt>
        <dd className="text-right font-medium">#{order.id}</dd>
        <dt className="text-muted-foreground">Nama</dt>
        <dd className="text-right font-medium">{order.customer_name}</dd>
        <dt className="text-muted-foreground">Tanggal</dt>
        <dd className="text-right">{formatDate(order.created_at)}</dd>
      </dl>

      <Separator />

      <ul className="space-y-3">
        {order.items?.map((item) => (
          <li key={item.id} className="flex gap-3">
            <img
              src={item.product_image_url}
              alt={item.product_name}
              className="size-14 shrink-0 rounded-xl object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{item.product_name}</p>
              <p className="text-sm text-muted-foreground">
                {item.quantity} x {formatRupiah(item.product_price)}
              </p>
            </div>
            <p className="text-sm font-medium">
              {formatRupiah(item.total_price)}
            </p>
          </li>
        ))}
      </ul>

      <Separator />

      <div className="flex justify-between font-semibold">
        <span>Total ({order.total_quantity} item)</span>
        <span>{formatRupiah(order.total_price)}</span>
      </div>
    </div>
  )
}
