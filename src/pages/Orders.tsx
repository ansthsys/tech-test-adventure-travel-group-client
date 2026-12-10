import { useState } from "react"
import { Eye, SearchIcon } from "lucide-react"
import { useGetOrderQuery, useGetOrdersQuery } from "@/lib/query"
import { formatDate, formatRupiah } from "@/lib/utils"
import type { GetOrderQuery } from "@/lib/api"
import { Input } from "@/components/ui/input"
import OrderItems from "@/components/OrderItems"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { AppSheet, SheetBody } from "@/components/AppSheet"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function Orders() {
  const [filter, setFilter] = useState<GetOrderQuery>({})
  const [detailId, setDetailId] = useState<number>()
  const { data, isLoading } = useGetOrdersQuery(filter)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Orders</h1>

      <form
        className="grid gap-3 md:grid-cols-[1fr_auto_auto]"
        onSubmit={(e) => {
          e.preventDefault()
          const form = new FormData(e.currentTarget)
          // Empty values are dropped by buildCleanQueryParam
          setFilter({
            search: String(form.get("search")),
            startDate: String(form.get("startDate")),
            endDate: String(form.get("endDate")),
          })
        }}
      >
        <Input
          type="date"
          name="startDate"
          aria-label="Dari tanggal"
          className="md:order-2"
        />
        <Input
          type="date"
          name="endDate"
          aria-label="Sampai tanggal"
          className="md:order-3"
        />
        <InputGroup className="md:order-1">
          <InputGroupInput name="search" placeholder="Cari nama pemesan" />
          <InputGroupAddon align="inline-end" className="pe-0!">
            <InputGroupButton type="submit" size={"sm"} variant="default">
              <SearchIcon />
              Search
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>No.</TableHead>
            <TableHead>Pemesan</TableHead>
            <TableHead>Tanggal</TableHead>
            <TableHead className="text-right">Qty</TableHead>
            <TableHead className="text-right">Total</TableHead>
            <TableHead className="text-right">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading &&
            Array.from({ length: 5 }).map((_, idx) => (
              <TableRow key={idx}>
                <TableCell colSpan={6}>
                  <Skeleton className="h-8 w-full" />
                </TableCell>
              </TableRow>
            ))}

          {data?.map((order) => (
            <TableRow key={order.id}>
              <TableCell>#{order.id}</TableCell>
              <TableCell className="font-medium">
                {order.customer_name}
              </TableCell>
              <TableCell>{formatDate(order.created_at)}</TableCell>
              <TableCell className="text-right">
                {order.total_quantity}
              </TableCell>
              <TableCell className="text-right">
                {formatRupiah(order.total_price)}
              </TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Detail"
                  onClick={() => setDetailId(order.id)}
                >
                  <Eye />
                </Button>
              </TableCell>
            </TableRow>
          ))}

          {data?.length === 0 && (
            <TableRow>
              <TableCell colSpan={6} className="text-center">
                Belum ada order
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <AppSheet
        open={!!detailId}
        onOpenChange={(open) => !open && setDetailId(undefined)}
        title="Detail Order"
      >
        <SheetBody>{detailId && <OrderDetail orderId={detailId} />}</SheetBody>
      </AppSheet>
    </div>
  )
}

function OrderDetail({ orderId }: { orderId: number }) {
  const { data, isLoading } = useGetOrderQuery(orderId)

  if (isLoading) return <Skeleton className="h-60 w-full" />
  if (!data)
    return <p className="text-muted-foreground">Order tidak ditemukan</p>

  return <OrderItems order={data} />
}
