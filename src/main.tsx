import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

import "./index.css"
import Home from "./pages/Home.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import Layout from "./components/Layout.tsx"
import RequireAuth from "./components/RequireAuth.tsx"
import Login from "./pages/Login.tsx"
import Products from "./pages/Products.tsx"
import Orders from "./pages/Orders.tsx"
import { TooltipProvider } from "./components/ui/tooltip.tsx"

const queryClient = new QueryClient()

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <TooltipProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />

                <Route element={<RequireAuth />}>
                  <Route path="/products" element={<Products />} />
                  <Route path="/orders" element={<Orders />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>
)
