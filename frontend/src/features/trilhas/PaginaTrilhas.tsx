import { Loader2, Plus } from "lucide-react"
import { useState } from "react"

import { EstadoVazio } from "@/components/EstadoVazio"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ErroApi } from "@/services/api"

import { CartaoTrilha } from "./CartaoTrilha"
import { ConfirmarExclusaoTrilha } from "./ConfirmarExclusaoTrilha"
import { FormularioTrilha } from "./FormularioTrilha"
import type { Trilha } from "./tipos"
import { useReordenarTrilhas, useTrilhas } from "./useTrilhas"

interface EstadoDialogo {
  aberto: boolean
  trilha: Trilha | null
}

const DIALOGO_FECHADO: EstadoDialogo = { aberto: false, trilha: null }

function mensagemDe(erro: unknown, padrao: string): string {
  return erro instanceof ErroApi ? erro.message : padrao
}

export function PaginaTrilhas() {
  const { data: trilhas, isPending, isError, error, refetch } = useTrilhas()
  const reordenar = useReordenarTrilhas()
  const [formulario, setFormulario] = useState<EstadoDialogo>(DIALOGO_FECHADO)
  const [exclusao, setExclusao] = useState<EstadoDialogo>(DIALOGO_FECHADO)

  function mover(indice: number, deslocamento: -1 | 1) {
    if (!trilhas) return
    const ids = trilhas.map((trilha) => trilha.id)
    const destino = indice + deslocamento
    const atual = ids[indice]
    const vizinho = ids[destino]
    if (atual === undefined || vizinho === undefined) return
    ids[indice] = vizinho
    ids[destino] = atual
    reordenar.mutate(ids)
  }

  const temTrilhas = !!trilhas && trilhas.length > 0

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold tracking-tight">Trilhas</h1>
          <p className="text-sm text-muted-foreground">
            Organize seus estudos em trilhas, módulos e conteúdos.
          </p>
        </div>
        {temTrilhas && (
          <Button onClick={() => setFormulario({ aberto: true, trilha: null })}>
            <Plus />
            Nova trilha
          </Button>
        )}
      </div>

      {isPending && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          Carregando trilhas...
        </div>
      )}

      {isError && (
        <Card>
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <p role="alert" className="text-sm text-destructive">
              {mensagemDe(error, "Não foi possível carregar as trilhas.")}
            </p>
            <Button variant="outline" onClick={() => void refetch()}>
              Tentar novamente
            </Button>
          </CardContent>
        </Card>
      )}

      {trilhas && trilhas.length === 0 && (
        <EstadoVazio
          titulo="Nenhuma trilha cadastrada"
          descricao="Crie sua primeira trilha para começar a organizar os estudos."
          acao={
            <Button onClick={() => setFormulario({ aberto: true, trilha: null })}>
              <Plus />
              Criar trilha
            </Button>
          }
        />
      )}

      {reordenar.isError && (
        <p role="alert" className="text-sm text-destructive">
          {mensagemDe(reordenar.error, "Não foi possível reordenar as trilhas.")}
        </p>
      )}

      {temTrilhas && (
        <div className="space-y-3">
          {trilhas.map((trilha, indice) => (
            <CartaoTrilha
              key={trilha.id}
              trilha={trilha}
              indice={indice}
              total={trilhas.length}
              ocupado={reordenar.isPending}
              aoSubir={() => mover(indice, -1)}
              aoDescer={() => mover(indice, 1)}
              aoEditar={() => setFormulario({ aberto: true, trilha })}
              aoExcluir={() => setExclusao({ aberto: true, trilha })}
            />
          ))}
        </div>
      )}

      <FormularioTrilha
        aberto={formulario.aberto}
        trilha={formulario.trilha}
        aoMudarAberto={(aberto) => setFormulario((atual) => ({ ...atual, aberto }))}
      />

      <ConfirmarExclusaoTrilha
        aberto={exclusao.aberto}
        trilha={exclusao.trilha}
        aoMudarAberto={(aberto) => setExclusao((atual) => ({ ...atual, aberto }))}
      />
    </div>
  )
}