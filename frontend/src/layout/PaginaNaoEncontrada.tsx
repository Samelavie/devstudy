import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"

export function PaginaNaoEncontrada() {
  return (
    <div className="flex flex-col items-start gap-3">
      <h1 className="font-serif text-3xl font-semibold tracking-tight">
        Página não encontrada
      </h1>
      <p className="text-sm text-muted-foreground">
        O endereço que você acessou não existe.
      </p>
      <Button asChild variant="outline">
        <Link to="/">Voltar ao Dashboard</Link>
      </Button>
    </div>
  )
}