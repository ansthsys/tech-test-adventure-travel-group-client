import type { ComponentProps, ReactNode } from "react"
import { cn } from "cn"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "./ui/sheet"

type AppSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: ReactNode
  description?: ReactNode
  children: ReactNode
}

// Layout: header (top) -> SheetBody (scrolls) -> SheetActions (always bottom)
export function AppSheet({
  open,
  onOpenChange,
  title,
  description,
  children,
}: AppSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          {description && <SheetDescription>{description}</SheetDescription>}
        </SheetHeader>
        {children}
      </SheetContent>
    </Sheet>
  )
}

export function SheetBody({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex-1 overflow-y-auto px-6 pb-6", className)}
      {...props}
    />
  )
}

export function SheetActions({
  className,
  ...props
}: ComponentProps<typeof SheetFooter>) {
  return <SheetFooter className={cn("border-t", className)} {...props} />
}
