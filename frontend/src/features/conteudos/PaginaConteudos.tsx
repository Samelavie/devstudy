import { ArrowLeft, Loader2, Plus } from "lucide-react"
import { useState } from "react"
import { Link, useParams } from "react-router-dom"

import { EstadoVazio } from "@/components/EstadoVazio"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useModulo } from "@/features/modulos/useModulos"
import { useTrilha } from "@/features/trilhas/useTrilhas"
import { ErroApi } from "@/services/api"

import { CartaoConteudo } from "./CartaoConteudo"
import { ConfirmarExclusaoConteudo } from "./ConfirmarExclusaoConteudo"
import { FormularioConteudo } from "./FormularioConteudo"
import type { Conteudo } from "./tipos"
import {
  useAlterarCheckpoint,
  useAlterarConclusao,
  useConteudos,
  useReordenarConteudos,
} from "./useConteudos"

interface EstadoDialogo {
  aberto: boolean
  conteudo: Conteudo | null
}

const DIALOGO_FECHADO: EstadoDialogo = { aberto: false, conteudo: null }

function mensagemDe(erro: unknown, padrao: string): string {
  return erro instanceof ErroApi ? erro.message : padrao
}

function LinkVoltar({ para, texto }: { para: string; texto: string }) {
  return (
    <Link
      to={para}
      className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
    >
      <ArrowLeft className="size-4" />
      {texto}
    </Link>
  )
}

export function PaginaConteudos() {
  const { trilhaId = "", moduloId = "" } = useParams()
  const trilha = useTrilha(trilhaId)
  const modulo = useModulo(moduloId)
  const conteudos = useConteudos(moduloId)
  const reordenar = useReordenarConteudos(moduloId)
  const checkpoint = useAlterarCheckpoint(moduloId)
  const conclusao = useAlterarConclusao(moduloId)
  const [formulario, setFormulario] = useState<EstadoDialogo>(DIALOGO_FECHADO)
  const [exclusao, setExclusao] = useState<EstadoDialogo>(DIALOGO_FECHADO)

  const destinoVoltar = `/trilhas/${trilhaId}`
  const textoVoltar = trilha.data?.titulo ?? "Trilha"

  function mover(indice: number, deslocamento: -1 | 1) {
    if (!conteudos.data) return
    const ids = conteudos.data.map((conteudo) => conteudo.id)
    const destino = indice + deslocamento
    const atual = ids[indice]
    const vizinho = ids[destino]
    if (atual === undefined || vizinho === undefined) return
    ids[indice] = vizinho
    ids[destino] = atual
    reordenar.mutate(ids)
  }

  // Modulo ainda carregando
  if (modulo.isPending) {
    return (
      <div className="space-y-6">
        <LinkVoltar para={destinoVoltar} texto={textoVoltar} />
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          Carregando módulo...
        </div>
      </div>
    )
  }

  // Modulo inexistente (ou de outro usuario, ou de outra trilha) ou falha ao carregar
  if (modulo.isError || modulo.data.trilhaId !== trilhaId) {
    return (
      <div className="space-y-6">
        <LinkVoltar para={destinoVoltar} texto={textoVoltar} />
        <Card>
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <p role="alert" className="text-sm text-destructive">
              {modulo.isError
                ? mensagemDe(modulo.error, "Não foi possível carregar o módulo.")
                : "Módulo não encontrado."}
            </p>
            {modulo.isError && (
              <Button variant="outline" onClick={() => void modulo.refetch()}>
                Tentar novamente
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  const lista = conteudos.data
  const temConteudos = !!lista && lista.length > 0
  const concluidos = lista ? lista.filter((conteudo) => conteudo.concluido).length : 0
  const ocupado = reordenar.isPending || checkpoint.isPending || conclusao.isPending

  return (
    <div className="space-y-6">
      <LinkVoltar para={destinoVoltar} texto={textoVoltar} />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 space-y-1">
          <h1 className="font-serif text-3xl font-semibold tracking-tight">{modulo.data.titulo}</h1>
          {modulo.data.descricao && (
            <p className="text-sm text-muted-foreground">{modulo.data.descricao}</p>
          )}
          {temConteudos && (
            <p className="text-sm font-medium text-primary">
              {concluidos} de {lista.length} {lista.length === 1 ? "conteúdo concluído" : "conteúdos concluídos"}
            </p>
          )}
        </div>
        {temConteudos && (
          <Button onClick={() => setFormulario({ aberto: true, conteudo: null })}>
            <Plus />
            Novo conteúdo
          </Button>
        )}
      </div>

      {conteudos.isPending && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          Carregando conteúdos...
        </div>
      )}

      {conteudos.isError && (
        <Card>
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <p role="alert" className="text-sm text-destructive">
              {mensagemDe(conteudos.error, "Não foi possível carregar os conteúdos.")}
            </p>
            <Button variant="outline" onClick={() => void conteudos.refetch()}>
              Tentar novamente
            </Button>
          </CardContent>
        </Card>
      )}

      {lista && lista.length === 0 && (
        <EstadoVazio
          titulo="Nenhum conteúdo neste módulo"
          descricao="Adicione os assuntos que você quer estudar e acompanhe cada etapa deles."
          acao={
            <Button onClick={() => setFormulario({ aberto: true, conteudo: null })}>
              <Plus />
              Criar conteúdo
            </Button>
          }
        />
      )}

      {reordenar.isError && (
        <p role="alert" className="text-sm text-destructive">
          {mensagemDe(reordenar.error, "Não foi possível reordenar os conteúdos.")}
        </p>
      )}

      {(checkpoint.isError || conclusao.isError) && (
        <p role="alert" className="text-sm text-destructive">
          {mensagemDe(checkpoint.error ?? conclusao.error, "Não foi possível salvar a alteração.")}
        </p>
      )}

      {temConteudos && (
        <div className="space-y-3">
          {lista.map((conteudo, indice) => (
            <CartaoConteudo
              key={conteudo.id}
              conteudo={conteudo}
              indice={indice}
              total={lista.length}
              ocupado={ocupado}
              aoSubir={() => mover(indice, -1)}
              aoDescer={() => mover(indice, 1)}
              aoEditar={() => setFormulario({ aberto: true, conteudo })}
              aoExcluir={() => setExclusao({ aberto: true, conteudo })}
              aoAlterarCheckpoint={(chave, status) =>
                checkpoint.mutate({ id: conteudo.id, chave, status })
              }
              aoAlterarConclusao={(concluido) =>
                conclusao.mutate({ id: conteudo.id, concluido })
              }
            />
          ))}
        </div>
      )}

      <FormularioConteudo
        aberto={formulario.aberto}
        moduloId={moduloId}
        conteudo={formulario.conteudo}
        aoMudarAberto={(aberto) => setFormulario((atual) => ({ ...atual, aberto }))}
      />

      <ConfirmarExclusaoConteudo
        aberto={exclusao.aberto}
        moduloId={moduloId}
        conteudo={exclusao.conteudo}
        aoMudarAberto={(aberto) => setExclusao((atual) => ({ ...atual, aberto }))}
      />
    </div>
  )
}