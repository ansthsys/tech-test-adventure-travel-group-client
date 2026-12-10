import type { Order } from "@/lib/api"
import OrderItems from "./OrderItems"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog"

type OrderSuccessDialogProps = {
  order?: Order
  onClose: () => void
}

export default function OrderSuccessDialog({
  order,
  onClose,
}: OrderSuccessDialogProps) {
  return (
    <Dialog open={!!order} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Pemesanan berhasil</DialogTitle>
          <DialogDescription>
            Terima kasih, pesanan kamu sudah kami terima.
          </DialogDescription>
        </DialogHeader>
        {order && <OrderItems order={order} />}
      </DialogContent>
    </Dialog>
  )
}
