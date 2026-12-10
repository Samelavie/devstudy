import { LogOut } from "lucide-react"

import { Button } from "@/components/ui/button"

import { useLogout, useSessao } from "./useSessao"

export function AreaUsuario() {
  const { data: usuario } = useSessao()
  const logout = useLogout()

  if (!usuario) return null

  const inicial = usuario.nome.trim().charAt(0).toUpperCase()

  return (
    <div className="mt-auto flex items-center gap-3 rounded-xl border bg-background/60 p-2.5">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/15 font-medium text-primary">
        {inicial}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{usuario.nome}</p>
        <p className="truncate text-xs text-muted-foreground">{usuario.email}</p>
      </div>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Sair"
        onClick={() => logout.mutate()}
        disabled={logout.isPending}
      >
        <LogOut className="size-4" />
      </Button>
    </div>
  )
}