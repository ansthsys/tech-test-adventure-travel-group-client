import format from "number-format.js"

export { cn } from "cn"

export const formatRupiah = (value: number) => format("Rp #,##0.##", value)

export const formatDate = (value: string) =>
  new Date(value).toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  })
