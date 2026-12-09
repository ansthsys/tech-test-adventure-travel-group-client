import Logo from "@/assets/burger.png"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { Link, Outlet } from "react-router"

export default function Layout() {
  const user = true

  return (
    <div className="min-h-dvh w-full">
      <header className="sticky top-0 z-50 border-b-accent bg-accent-foreground text-accent">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
          <Link to={"/"} className="flex items-center justify-between gap-3">
            <img src={Logo} alt="Logo" className="size-10" />
            <p className="text-lg font-medium">Menu Cafe</p>
          </Link>

          <nav className="flex items-center justify-between gap-5">
            <Link to={"/orders"}>Orders</Link>

            {user && (
              <Avatar size="lg">
                <AvatarImage
                  src="https://github.com/shadcn.png"
                  alt="@shadcn"
                  className="grayscale"
                />
                <AvatarFallback>SA</AvatarFallback>
              </Avatar>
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
