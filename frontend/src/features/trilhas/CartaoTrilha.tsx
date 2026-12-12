import { ArrowDown, ArrowUp, ChevronRight, Pencil, Trash2 } from "lucide-react"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

import type { Trilha } from "./tipos"

interface CartaoTrilhaProps {
  trilha: Trilha
  indice: number
  total: number
  ocupado: boolean
  aoSubir: () => void
  aoDescer: () => void
  aoEditar: () => void
  aoExcluir: () => void
}

export function CartaoTrilha({
  trilha,
  indice,
  total,
  ocupado,
  aoSubir,
  aoDescer,
  aoEditar,
  aoExcluir,
}: CartaoTrilhaProps) {
  return (
    <Card>
      <CardContent className="flex items-start gap-4">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 font-serif text-sm font-semibold text-primary">
          {indice + 1}
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <h2 className="truncate font-serif text-lg font-semibold leading-tight" title={trilha.titulo}>
            <Link to={`/trilhas/${trilha.id}`} className="hover:underline">
              {trilha.titulo}
            </Link>
          </h2>
          {trilha.descricao ? (
            <p className="line-clamp-2 text-sm text-muted-foreground">{trilha.descricao}</p>
          ) : (
            <p className="text-sm italic text-muted-foreground">Sem descrição.</p>
          )}
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-end gap-1">
          <Button variant="outline" size="sm" asChild>
            <Link to={`/trilhas/${trilha.id}`}>
              Módulos
              <ChevronRight />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Mover para cima"
            title="Mover para cima"
            disabled={ocupado || indice === 0}
            onClick={aoSubir}
          >
            <ArrowUp />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Mover para baixo"
            title="Mover para baixo"
            disabled={ocupado || indice === total - 1}
            onClick={aoDescer}
          >
            <ArrowDown />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Editar trilha"
            title="Editar"
            onClick={aoEditar}
          >
            <Pencil />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Excluir trilha"
            title="Excluir"
            onClick={aoExcluir}
          >
            <Trash2 />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}