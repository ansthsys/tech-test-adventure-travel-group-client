import { useState } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { Eye, Pencil, Plus, Trash2 } from "lucide-react"
import {
  productKeys,
  useDestroyProductMutation,
  useGetCategoriesQuery,
  useGetProductsQuery,
} from "@/lib/query"
import { getErrorMessage, type Product } from "@/lib/api"
import { formatRupiah } from "@/lib/utils"
import ConfirmDialog from "@/components/ConfirmDialog"
import ProductDetailSheet from "@/components/ProductDetailSheet"
import ProductFormSheet from "@/components/ProductFormSheet"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function Products() {
  const queryClient = useQueryClient()
  const { data, isLoading } = useGetProductsQuery()
  const { data: categories } = useGetCategoriesQuery()
  const destroy = useDestroyProductMutation()

  const [detailId, setDetailId] = useState<number>()
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Product>()
  const [deleting, setDeleting] = useState<Product>()

  const openForm = (product?: Product) => {
    setEditing(product)
    setFormOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Products</h1>
        <Button onClick={() => openForm()}>
          <Plus /> Tambah
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Produk</TableHead>
            <TableHead>Kategori</TableHead>
            <TableHead className="text-right">Harga</TableHead>
            <TableHead className="text-right">Stok</TableHead>
            <TableHead className="text-right">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading &&
            Array.from({ length: 5 }).map((_, idx) => (
              <TableRow key={idx}>
                <TableCell colSpan={5}>
                  <Skeleton className="h-10 w-full" />
                </TableCell>
              </TableRow>
            ))}

          {data?.map((product) => (
            <TableRow key={product.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="size-10 shrink-0 rounded-lg object-cover"
                  />
                  <span className="font-medium">{product.name}</span>
                </div>
              </TableCell>
              <TableCell>
                {categories?.find((c) => c.id === product.category_id)?.name ??
                  "-"}
              </TableCell>
              <TableCell className="text-right">
                {formatRupiah(product.price)}
              </TableCell>
              <TableCell className="text-right">{product.stock}</TableCell>
              <TableCell>
                <div className="flex justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Detail"
                    onClick={() => setDetailId(product.id)}
                  >
                    <Eye />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Edit"
                    onClick={() => openForm(product)}
                  >
                    <Pencil />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Hapus"
                    className="text-destructive"
                    onClick={() => {
                      destroy.reset()
                      setDeleting(product)
                    }}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}

          {data?.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="text-center">
                Belum ada produk
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <ProductDetailSheet
        productId={detailId}
        onClose={() => setDetailId(undefined)}
      />

      <ProductFormSheet
        open={formOpen}
        onOpenChange={setFormOpen}
        product={editing}
      />

      <ConfirmDialog
        open={!!deleting}
        onOpenChange={(open) => !open && setDeleting(undefined)}
        title="Hapus produk?"
        description={`"${deleting?.name}" akan dihapus permanen.`}
        isPending={destroy.isPending}
        error={destroy.isError ? getErrorMessage(destroy.error) : undefined}
        onConfirm={() =>
          deleting &&
          destroy.mutate(deleting.id, {
            onSuccess: () => {
              queryClient.invalidateQueries({ queryKey: productKeys.idx })
              setDeleting(undefined)
            },
          })
        }
      />
    </div>
  )
}
