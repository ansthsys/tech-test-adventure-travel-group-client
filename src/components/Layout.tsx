import Logo from "@/assets/burger.png"
import { Link, NavLink, Outlet, useNavigate } from "react-router"
import { useQueryClient } from "@tanstack/react-query"
import { LogOut, Menu, Package, ReceiptText } from "lucide-react"
import { useAuthStore } from "@/hooks/useAuth"
import CartSheet from "./CartSheet"
import { Button } from "./ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu"

export default function Layout() {
  const { token, setToken } = useAuthStore()
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const logout = () => {
    setToken(null)
    queryClient.removeQueries({ queryKey: ["order"] })
    navigate("/")
  }

  return (
    <div className="min-h-dvh w-full">
      <header className="sticky top-0 z-40 border-b-accent bg-accent-foreground text-accent">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
          <Link to={"/"} className="flex items-center justify-between gap-3">
            <img src={Logo} alt="Logo" className="size-10" />
            <p className="text-lg font-medium">MiniShop</p>
          </Link>

          <nav className="flex items-center justify-between gap-3 md:gap-5">
            {/* Inline admin links on >= sm */}
            {token && (
              <>
                <NavLink
                  to={"/products"}
                  className="hidden aria-[current=page]:underline sm:block"
                >
                  Products
                </NavLink>
                <NavLink
                  to={"/orders"}
                  className="hidden aria-[current=page]:underline sm:block"
                >
                  Orders
                </NavLink>
              </>
            )}

            <CartSheet />

            {token && (
              <Button
                variant="ghost"
                size="icon"
                aria-label="Logout"
                className="hidden sm:inline-flex"
                onClick={logout}
              >
                <LogOut className="size-5" />
              </Button>
            )}

            {/* Admin menu collapsed into a dropdown on < sm */}
            {token && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Menu"
                      className="sm:hidden"
                    />
                  }
                >
                  <Menu className="size-5" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => navigate("/products")}>
                    <Package /> Products
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/orders")}>
                    <ReceiptText /> Orders
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive" onClick={logout}>
                    <LogOut /> Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </nav>
        </div>
      </header>
      <main className="">
        <div className="mx-auto max-w-5xl px-5 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
