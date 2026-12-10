import { useState } from "react"
import { useQueryClient } from "@tanstack/react-query"
import {
  productKeys,
  useGetCategoriesQuery,
  usePatchProductMutation,
  usePostProductMutation,
} from "@/lib/query"
import {
  getErrorMessage,
  getFieldErrors,
  type PostProductPayload,
  type Product,
} from "@/lib/api"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import { Field, FieldError, FieldGroup, FieldLabel } from "./ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select"
import { AppSheet, SheetActions, SheetBody } from "./AppSheet"

type ProductFormSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  // Edit mode when provided, create mode otherwise
  product?: Product
}

export default function ProductFormSheet({
  open,
  onOpenChange,
  product,
}: ProductFormSheetProps) {
  return (
    <AppSheet
      open={open}
      onOpenChange={onOpenChange}
      title={product ? "Edit Produk" : "Tambah Produk"}
    >
      {/* Content unmounts on close, so form & mutation state reset */}
      <ProductForm product={product} onSuccess={() => onOpenChange(false)} />
    </AppSheet>
  )
}

function ProductForm({
  product,
  onSuccess,
}: {
  product?: Product
  onSuccess: () => void
}) {
  const queryClient = useQueryClient()
  const { data: categories } = useGetCategoriesQuery()
  const [categoryId, setCategoryId] = useState(product?.category_id ?? null)

  const create = usePostProductMutation()
  const edit = usePatchProductMutation(product?.id ?? 0)
  const mutation = product ? edit : create
  const fieldErrors = getFieldErrors(mutation.error)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const payload = {
      category_id: categoryId,
      name: String(form.get("name")),
      price: Number(form.get("price")),
      stock: Number(form.get("stock")),
      image_url: String(form.get("image_url")),
      description: String(form.get("description")),
    } as PostProductPayload

    mutation.mutate(payload, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: productKeys.idx })
        onSuccess()
      },
    })
  }

  return (
    // `contents` keeps SheetBody/SheetActions as direct flex children
    <form onSubmit={handleSubmit} className="contents">
      <SheetBody>
        <FieldGroup>
          <Field data-invalid={!!fieldErrors.name}>
            <FieldLabel htmlFor="name">Nama</FieldLabel>
            <Input
              id="name"
              name="name"
              defaultValue={product?.name}
              aria-invalid={!!fieldErrors.name}
            />
            <FieldError>{fieldErrors.name?.[0]}</FieldError>
          </Field>

          <Field data-invalid={!!fieldErrors.category_id}>
            <FieldLabel>Kategori</FieldLabel>
            <Select
              value={categoryId}
              onValueChange={setCategoryId}
              items={categories?.map((c) => ({ value: c.id, label: c.name }))}
            >
              <SelectTrigger
                className="w-full"
                aria-invalid={!!fieldErrors.category_id}
              >
                <SelectValue placeholder="Pilih kategori" />
              </SelectTrigger>
              <SelectContent>
                {categories?.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldError>{fieldErrors.category_id?.[0]}</FieldError>
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field data-invalid={!!fieldErrors.price}>
              <FieldLabel htmlFor="price">Harga</FieldLabel>
              <Input
                id="price"
                name="price"
                type="number"
                min={1}
                defaultValue={product?.price}
                aria-invalid={!!fieldErrors.price}
              />
              <FieldError>{fieldErrors.price?.[0]}</FieldError>
            </Field>

            <Field data-invalid={!!fieldErrors.stock}>
              <FieldLabel htmlFor="stock">Stok</FieldLabel>
              <Input
                id="stock"
                name="stock"
                type="number"
                min={1}
                defaultValue={product?.stock}
                aria-invalid={!!fieldErrors.stock}
              />
              <FieldError>{fieldErrors.stock?.[0]}</FieldError>
            </Field>
          </div>

          <Field data-invalid={!!fieldErrors.image_url}>
            <FieldLabel htmlFor="image_url">URL Gambar</FieldLabel>
            <Input
              id="image_url"
              name="image_url"
              type="url"
              defaultValue={product?.image_url}
              aria-invalid={!!fieldErrors.image_url}
            />
            <FieldError>{fieldErrors.image_url?.[0]}</FieldError>
          </Field>

          <Field data-invalid={!!fieldErrors.description}>
            <FieldLabel htmlFor="description">Deskripsi</FieldLabel>
            <Textarea
              id="description"
              name="description"
              rows={4}
              defaultValue={product?.description}
              aria-invalid={!!fieldErrors.description}
            />
            <FieldError>{fieldErrors.description?.[0]}</FieldError>
          </Field>

          {mutation.isError && Object.keys(fieldErrors).length === 0 && (
            <p className="text-sm text-destructive">
              {getErrorMessage(mutation.error)}
            </p>
          )}
        </FieldGroup>
      </SheetBody>
      <SheetActions>
        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Menyimpan..." : "Simpan"}
        </Button>
      </SheetActions>
    </form>
  )
}
