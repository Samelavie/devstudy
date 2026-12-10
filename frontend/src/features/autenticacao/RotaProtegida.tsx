import { Loader2 } from "lucide-react"
import { Navigate, Outlet, useLocation } from "react-router-dom"

import { Button } from "@/components/ui/button"

import { useSessao } from "./useSessao"

export function RotaProtegida() {
  const local = useLocation()
  const { data: usuario, isPending, isError, refetch } = useSessao()

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
        <Loader2 className="size-5 animate-spin" aria-label="Carregando" />
      </div>
    )
  }

  if (isError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-background px-4 text-center">
        <p className="font-medium">Não foi possível conectar ao servidor.</p>
        <p className="text-sm text-muted-foreground">
          Confira se o back-end está rodando e tente de novo.
        </p>
        <Button variant="outline" onClick={() => refetch()}>
          Tentar novamente
        </Button>
      </div>
    )
  }

  if (!usuario) {
    return <Navigate to="/login" replace state={{ de: local.pathname }} />
  }

  return <Outlet />
}