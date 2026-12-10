import { Navigate, useLocation, useNavigate } from "react-router"
import { useAuthStore } from "@/hooks/useAuth"
import { LoginForm } from "@/components/login-form"

export default function Login() {
  const { token, setToken } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from ?? "/products"

  if (token) return <Navigate to={redirectTo} replace />

  return (
    <LoginForm
      className="mx-auto min-h-[85dvh] w-full max-w-sm justify-center"
      onSuccess={(token) => {
        setToken(token)
        navigate(redirectTo, { replace: true })
      }}
    />
  )
}
