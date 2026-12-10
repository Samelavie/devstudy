import { zodResolver } from "@hookform/resolvers/zod"
import { GraduationCap, Loader2 } from "lucide-react"
import { useForm } from "react-hook-form"
import { Navigate, useLocation } from "react-router-dom"
import { z } from "zod"

import { IlustracaoColinas } from "@/components/ilustracoes/IlustracaoColinas"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlternadorTema } from "@/layout/AlternadorTema"
import { ErroApi } from "@/services/api"

import { useLogin, useSessao } from "./useSessao"

const esquema = z.object({
  email: z.string().trim().min(1, "Informe o e-mail.").email("E-mail inválido."),
  senha: z.string().min(1, "Informe a senha."),
})

type DadosFormulario = z.infer<typeof esquema>

export function PaginaLogin() {
  const local = useLocation()
  const { data: usuario } = useSessao()
  const login = useLogin()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DadosFormulario>({ resolver: zodResolver(esquema) })

  const destino = (local.state as { de?: string } | null)?.de ?? "/"

  // Quem ja esta logado (ou acabou de entrar) segue para o destino
  if (usuario) {
    return <Navigate to={destino} replace />
  }

  const mensagemErro = login.error
    ? login.error instanceof ErroApi
      ? login.error.message
      : "Não foi possível entrar. Tente novamente."
    : null

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      <IlustracaoColinas className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full" />

      <div className="absolute right-4 top-4">
        <AlternadorTema />
      </div>

      <div className="relative w-full max-w-sm space-y-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <GraduationCap className="size-5" />
          </div>
          <div>
            <h1 className="font-serif text-3xl font-semibold tracking-tight">DevStudy</h1>
            <p className="text-sm text-muted-foreground">Entre para continuar seus estudos.</p>
          </div>
        </div>

        <Card>
          <CardContent>
            <form
              onSubmit={handleSubmit((dados) => login.mutate(dados))}
              noValidate
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="username"
                  autoFocus
                  aria-invalid={!!errors.email}
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="senha">Senha</Label>
                <Input
                  id="senha"
                  type="password"
                  autoComplete="current-password"
                  aria-invalid={!!errors.senha}
                  {...register("senha")}
                />
                {errors.senha && (
                  <p className="text-sm text-destructive">{errors.senha.message}</p>
                )}
              </div>

              {mensagemErro && (
                <p role="alert" className="text-sm text-destructive">
                  {mensagemErro}
                </p>
              )}

              <Button type="submit" className="w-full" disabled={login.isPending}>
                {login.isPending && <Loader2 className="size-4 animate-spin" />}
                Entrar
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}