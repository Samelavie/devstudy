import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Circle,
  CircleCheck,
  CircleDot,
  ExternalLink,
  Pencil,
  RotateCcw,
  Trash2,
  type LucideIcon,
} from "lucide-react"
import { useState, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

import {
  CHECKPOINTS,
  proximoStatus,
  ROTULO_STATUS,
  type ChaveCheckpoint,
  type Conteudo,
  type StatusEstudo,
} from "./tipos"

interface CartaoConteudoProps {
  conteudo: Conteudo
  indice: number
  total: number
  ocupado: boolean
  aoSubir: () => void
  aoDescer: () => void
  aoEditar: () => void
  aoExcluir: () => void
  aoAlterarCheckpoint: (chave: ChaveCheckpoint, status: StatusEstudo) => void
  aoAlterarConclusao: (concluido: boolean) => void
}

const ICONE_STATUS: Record<StatusEstudo, LucideIcon> = {
  NAO_INICIADO: Circle,
  EM_ANDAMENTO: CircleDot,
  CONCLUIDO: CircleCheck,
}

const ESTILO_STATUS: Record<StatusEstudo, string> = {
  NAO_INICIADO: "border-border text-muted-foreground hover:bg-muted",
  EM_ANDAMENTO: "border-ocre/40 bg-ocre/15 text-ocre-texto hover:bg-ocre/25",
  CONCLUIDO: "border-sucesso/40 bg-sucesso/10 text-sucesso hover:bg-sucesso/20",
}

/** "2026-12-12" -> "12/12/2026" (sem passar por Date, que mudaria o dia por causa do fuso) */
function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.split("-")
  return `${dia}/${mes}/${ano}`
}

function Bloco({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{titulo}</p>
      {children}
    </div>
  )
}

export function CartaoConteudo({
  conteudo,
  indice,
  total,
  ocupado,
  aoSubir,
  aoDescer,
  aoEditar,
  aoExcluir,
  aoAlterarCheckpoint,
  aoAlterarConclusao,
}: CartaoConteudoProps) {
  const [detalhesAbertos, setDetalhesAbertos] = useState(false)

  const temDetalhes = !!(
    conteudo.textoTeoria ||
    conteudo.conceitosImportantes ||
    conteudo.urlVideo ||
    conteudo.canalVideo ||
    conteudo.observacoes
  )
  // So vira link clicavel o que realmente e http(s)
  const linkVideoSeguro = !!conteudo.urlVideo && /^https?:\/\//i.test(conteudo.urlVideo)

  return (
    <Card>
      <CardContent className="space-y-4">
        <div className="flex items-start gap-4">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 font-serif text-sm font-semibold text-primary">
            {indice + 1}
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <h2 className="font-serif text-lg font-semibold leading-tight">{conteudo.titulo}</h2>
            {conteudo.descricao ? (
              <p className="line-clamp-2 text-sm text-muted-foreground">{conteudo.descricao}</p>
            ) : (
              <p className="text-sm italic text-muted-foreground">Sem descrição.</p>
            )}
            {conteudo.concluido && conteudo.dataConclusao && (
              <p className="text-xs font-medium text-sucesso">
                Concluído em {formatarData(conteudo.dataConclusao)}
              </p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1">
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
              aria-label="Editar conteúdo"
              title="Editar"
              onClick={aoEditar}
            >
              <Pencil />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Excluir conteúdo"
              title="Excluir"
              onClick={aoExcluir}
            >
              <Trash2 />
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pl-13">
          {CHECKPOINTS.map(({ chave, rotulo }) => {
            const status = conteudo[chave]
            const Icone = ICONE_STATUS[status]
            const proximo = proximoStatus(status)
            return (
              <button
                key={chave}
                type="button"
                disabled={ocupado}
                onClick={() => aoAlterarCheckpoint(chave, proximo)}
                title={`${rotulo}: ${ROTULO_STATUS[status]}. Clique para mudar para "${ROTULO_STATUS[proximo]}".`}
                aria-label={`${rotulo}: ${ROTULO_STATUS[status]}. Clique para mudar para ${ROTULO_STATUS[proximo]}.`}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 ${ESTILO_STATUS[status]}`}
              >
                <Icone className="size-3.5" />
                {rotulo}
              </button>
            )
          })}

          <div className="ml-auto flex items-center gap-2">
            {temDetalhes && (
              <Button variant="ghost" size="sm" onClick={() => setDetalhesAbertos((aberto) => !aberto)}>
                {detalhesAbertos ? <ChevronUp /> : <ChevronDown />}
                {detalhesAbertos ? "Ocultar detalhes" : "Ver detalhes"}
              </Button>
            )}
            <Button
              size="sm"
              variant={conteudo.concluido ? "outline" : "default"}
              disabled={ocupado}
              onClick={() => aoAlterarConclusao(!conteudo.concluido)}
            >
              {conteudo.concluido ? <RotateCcw /> : <CircleCheck />}
              {conteudo.concluido ? "Reabrir" : "Concluir"}
            </Button>
          </div>
        </div>

        {detalhesAbertos && temDetalhes && (
          <div className="space-y-4 border-t pl-13 pt-4 text-sm">
            {conteudo.textoTeoria && (
              <Bloco titulo="Teoria">
                <p className="whitespace-pre-wrap">{conteudo.textoTeoria}</p>
              </Bloco>
            )}
            {conteudo.conceitosImportantes && (
              <Bloco titulo="Conceitos importantes">
                <p className="whitespace-pre-wrap">{conteudo.conceitosImportantes}</p>
              </Bloco>
            )}
            {(conteudo.urlVideo || conteudo.canalVideo) && (
              <Bloco titulo="Vídeo">
                {conteudo.canalVideo && <p>{conteudo.canalVideo}</p>}
                {conteudo.urlVideo &&
                  (linkVideoSeguro ? (
                    <a
                      href={conteudo.urlVideo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 break-all text-primary underline-offset-4 hover:underline"
                    >
                      {conteudo.urlVideo}
                      <ExternalLink className="size-3.5 shrink-0" />
                    </a>
                  ) : (
                    <p className="break-all">{conteudo.urlVideo}</p>
                  ))}
              </Bloco>
            )}
            {conteudo.observacoes && (
              <Bloco titulo="Observações">
                <p className="whitespace-pre-wrap">{conteudo.observacoes}</p>
              </Bloco>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}