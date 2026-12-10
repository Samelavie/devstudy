import type { ReactNode } from "react"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface CartaoIndicadorProps {
  titulo: string
  valor: string
  icone: ReactNode
  destaque?: boolean
}

export function CartaoIndicador({ titulo, valor, icone, destaque = false }: CartaoIndicadorProps) {
  return (
    <Card className={cn("py-5", destaque && "border-transparent bg-ardosia text-white")}>
      <CardContent className="flex items-start justify-between gap-3">
        <div>
          <p className={cn("text-sm", destaque ? "text-white/70" : "text-muted-foreground")}>
            {titulo}
          </p>
          <p className="mt-2 font-serif text-3xl font-semibold">{valor}</p>
        </div>
        <div className={cn("rounded-lg p-2", destaque ? "bg-white/10" : "bg-primary/10 text-primary")}>
          {icone}
        </div>
      </CardContent>
    </Card>
  )
}