import { cn } from "cn"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { InfoIcon } from "lucide-react"
import { useLoginMutation } from "@/lib/query"
import { getErrorMessage, getFieldErrors } from "@/lib/api"

export function LoginForm({
  className,
  onSuccess,
  ...props
}: React.ComponentProps<"div"> & { onSuccess: (token: string) => void }) {
  const login = useLoginMutation()
  const fieldErrors = getFieldErrors(login.error)

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-1.5">
            <CardTitle>Login to your account</CardTitle>
            <Tooltip>
              <TooltipTrigger
                aria-label="Akun demo"
                className="text-muted-foreground"
                render={<InfoIcon className="size-4" />}
              />
              <TooltipContent className="flex-col items-start">
                <span>Email: superadmin@email.com</span>
                <span>Password: Superadmin123!</span>
              </TooltipContent>
            </Tooltip>
          </div>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const form = new FormData(e.currentTarget)
              login.mutate(
                {
                  email: String(form.get("email")),
                  password: String(form.get("password")),
                },
                { onSuccess }
              )
            }}
          >
            <FieldGroup>
              <Field data-invalid={!!fieldErrors.email}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  aria-invalid={!!fieldErrors.email}
                />
                <FieldError>{fieldErrors.email?.[0]}</FieldError>
              </Field>
              <Field data-invalid={!!fieldErrors.password}>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  aria-invalid={!!fieldErrors.password}
                />
                <FieldError>{fieldErrors.password?.[0]}</FieldError>
              </Field>
              <Field>
                {/* 401 invalid credentials has no field errors */}
                {login.isError && Object.keys(fieldErrors).length === 0 && (
                  <FieldError>{getErrorMessage(login.error)}</FieldError>
                )}
                <Button type="submit" disabled={login.isPending}>
                  {login.isPending ? "Loading..." : "Login"}
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
