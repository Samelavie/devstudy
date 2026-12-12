import { ArrowLeft, Loader2, Plus } from "lucide-react"
import { useState } from "react"
import { Link, useParams } from "react-router-dom"

import { EstadoVazio } from "@/components/EstadoVazio"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useTrilha } from "@/features/trilhas/useTrilhas"
import { ErroApi } from "@/services/api"

import { CartaoModulo } from "./CartaoModulo"
import { ConfirmarExclusaoModulo } from "./ConfirmarExclusaoModulo"
import { FormularioModulo } from "./FormularioModulo"
import type { Modulo } from "./tipos"
import { useModulos, useReordenarModulos } from "./useModulos"

interface EstadoDialogo {
  aberto: boolean
  modulo: Modulo | null
}

const DIALOGO_FECHADO: EstadoDialogo = { aberto: false, modulo: null }

function mensagemDe(erro: unknown, padrao: string): string {
  return erro instanceof ErroApi ? erro.message : padrao
}

function LinkVoltar() {
  return (
    <Link
      to="/trilhas"
      className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
    >
      <ArrowLeft className="size-4" />
      Trilhas
    </Link>
  )
}

export function PaginaModulos() {
  const { trilhaId = "" } = useParams()
  const trilha = useTrilha(trilhaId)
  const modulos = useModulos(trilhaId)
  const reordenar = useReordenarModulos(trilhaId)
  const [formulario, setFormulario] = useState<EstadoDialogo>(DIALOGO_FECHADO)
  const [exclusao, setExclusao] = useState<EstadoDialogo>(DIALOGO_FECHADO)

  function mover(indice: number, deslocamento: -1 | 1) {
    if (!modulos.data) return
    const ids = modulos.data.map((modulo) => modulo.id)
    const destino = indice + deslocamento
    const atual = ids[indice]
    const vizinho = ids[destino]
    if (atual === undefined || vizinho === undefined) return
    ids[indice] = vizinho
    ids[destino] = atual
    reordenar.mutate(ids)
  }

  // Trilha ainda carregando
  if (trilha.isPending) {
    return (
      <div className="space-y-6">
        <LinkVoltar />
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          Carregando trilha...
        </div>
      </div>
    )
  }

  // Trilha inexistente (ou de outro usuario) ou falha ao carregar
  if (trilha.isError) {
    return (
      <div className="space-y-6">
        <LinkVoltar />
        <Card>
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <p role="alert" className="text-sm text-destructive">
              {mensagemDe(trilha.error, "Não foi possível carregar a trilha.")}
            </p>
            <Button variant="outline" onClick={() => void trilha.refetch()}>
              Tentar novamente
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const lista = modulos.data
  const temModulos = !!lista && lista.length > 0

  return (
    <div className="space-y-6">
      <LinkVoltar />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 space-y-1">
          <h1 className="font-serif text-3xl font-semibold tracking-tight">{trilha.data.titulo}</h1>
          {trilha.data.descricao && (
            <p className="text-sm text-muted-foreground">{trilha.data.descricao}</p>
          )}
        </div>
        {temModulos && (
          <Button onClick={() => setFormulario({ aberto: true, modulo: null })}>
            <Plus />
            Novo módulo
          </Button>
        )}
      </div>

      {modulos.isPending && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          Carregando módulos...
        </div>
      )}

      {modulos.isError && (
        <Card>
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <p role="alert" className="text-sm text-destructive">
              {mensagemDe(modulos.error, "Não foi possível carregar os módulos.")}
            </p>
            <Button variant="outline" onClick={() => void modulos.refetch()}>
              Tentar novamente
            </Button>
          </CardContent>
        </Card>
      )}

      {lista && lista.length === 0 && (
        <EstadoVazio
          titulo="Nenhum módulo nesta trilha"
          descricao="Divida a trilha em módulos para organizar os conteúdos por assunto."
          acao={
            <Button onClick={() => setFormulario({ aberto: true, modulo: null })}>
              <Plus />
              Criar módulo
            </Button>
          }
        />
      )}

      {reordenar.isError && (
        <p role="alert" className="text-sm text-destructive">
          {mensagemDe(reordenar.error, "Não foi possível reordenar os módulos.")}
        </p>
      )}

      {temModulos && (
        <div className="space-y-3">
          {lista.map((modulo, indice) => (
            <CartaoModulo
              key={modulo.id}
              modulo={modulo}
              indice={indice}
              total={lista.length}
              ocupado={reordenar.isPending}
              aoSubir={() => mover(indice, -1)}
              aoDescer={() => mover(indice, 1)}
              aoEditar={() => setFormulario({ aberto: true, modulo })}
              aoExcluir={() => setExclusao({ aberto: true, modulo })}
            />
          ))}
        </div>
      )}

      <FormularioModulo
        aberto={formulario.aberto}
        trilhaId={trilhaId}
        modulo={formulario.modulo}
        aoMudarAberto={(aberto) => setFormulario((atual) => ({ ...atual, aberto }))}
      />

      <ConfirmarExclusaoModulo
        aberto={exclusao.aberto}
        trilhaId={trilhaId}
        modulo={exclusao.modulo}
        aoMudarAberto={(aberto) => setExclusao((atual) => ({ ...atual, aberto }))}
      />
    </div>
  )
}