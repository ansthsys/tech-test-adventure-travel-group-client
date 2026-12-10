import { create } from "zustand"
import { persist } from "zustand/middleware"

interface AuthState {
  token: string | null
  setToken: (token: string | null) => void
}

// Persisted to localStorage so the admin stays logged in after refresh
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      setToken: (token) => set(() => ({ token })),
    }),
    { name: "auth" }
  )
)
