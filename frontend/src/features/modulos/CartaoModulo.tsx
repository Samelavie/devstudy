import { ArrowDown, ArrowUp, ChevronRight, Pencil, Trash2 } from "lucide-react"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

import type { Modulo } from "./tipos"

interface CartaoModuloProps {
  modulo: Modulo
  indice: number
  total: number
  ocupado: boolean
  aoSubir: () => void
  aoDescer: () => void
  aoEditar: () => void
  aoExcluir: () => void
}

export function CartaoModulo({
  modulo,
  indice,
  total,
  ocupado,
  aoSubir,
  aoDescer,
  aoEditar,
  aoExcluir,
}: CartaoModuloProps) {
  const destino = `/trilhas/${modulo.trilhaId}/modulos/${modulo.id}`

  return (
    <Card>
      <CardContent className="flex items-start gap-4">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ocre/15 font-serif text-sm font-semibold text-ocre-texto">
          {indice + 1}
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <h2 className="truncate font-serif text-lg font-semibold leading-tight" title={modulo.titulo}>
            <Link to={destino} className="hover:underline">
              {modulo.titulo}
            </Link>
          </h2>
          {modulo.descricao ? (
            <p className="line-clamp-2 text-sm text-muted-foreground">{modulo.descricao}</p>
          ) : (
            <p className="text-sm italic text-muted-foreground">Sem descrição.</p>
          )}
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-end gap-1">
          <Button variant="outline" size="sm" asChild>
            <Link to={destino}>
              Conteúdos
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
            aria-label="Editar módulo"
            title="Editar"
            onClick={aoEditar}
          >
            <Pencil />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Excluir módulo"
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