import { Loader2 } from "lucide-react"
import type { MouseEvent } from "react"

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { ErroApi } from "@/services/api"

import type { ImpactoExclusaoTrilha, Trilha } from "./tipos"
import { useExcluirTrilha, useImpactoExclusaoTrilha } from "./useTrilhas"

interface ConfirmarExclusaoTrilhaProps {
  aberto: boolean
  trilha: Trilha | null
  aoMudarAberto: (aberto: boolean) => void
}

function plural(quantidade: number, singular: string, pluralDaPalavra: string): string {
  return `${quantidade} ${quantidade === 1 ? singular : pluralDaPalavra}`
}

function resumoDoImpacto(impacto: ImpactoExclusaoTrilha): string {
  if (impacto.modulos === 0) return "Ela não tem módulos."
  return (
    `Serão apagados junto ${plural(impacto.modulos, "módulo", "módulos")} ` +
    `e ${plural(impacto.conteudos, "conteúdo", "conteúdos")}.`
  )
}

export function ConfirmarExclusaoTrilha({
  aberto,
  trilha,
  aoMudarAberto,
}: ConfirmarExclusaoTrilhaProps) {
  const excluir = useExcluirTrilha()
  const impacto = useImpactoExclusaoTrilha(
    trilha?.id,
    aberto && !excluir.isPending && !excluir.isSuccess,
  )

  function mudarAberto(novoValor: boolean) {
    if (excluir.isPending) return
    if (!novoValor) excluir.reset()
    aoMudarAberto(novoValor)
  }

  function confirmar(evento: MouseEvent<HTMLButtonElement>) {
    evento.preventDefault()
    if (!trilha) return
    excluir.mutate(trilha.id, { onSuccess: () => aoMudarAberto(false) })
  }

  const mensagemErro = excluir.error
    ? excluir.error instanceof ErroApi
      ? excluir.error.message
      : "Não foi possível excluir. Tente novamente."
    : null

  let resumo: string
  if (impacto.data) {
    resumo = resumoDoImpacto(impacto.data)
  } else if (impacto.isError) {
    resumo = "Os módulos e conteúdos dela também serão apagados."
  } else {
    resumo = "Verificando o que será apagado..."
  }

  return (
    <AlertDialog open={aberto} onOpenChange={mudarAberto}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir trilha?</AlertDialogTitle>
          <AlertDialogDescription>
            A trilha “{trilha?.titulo}” será excluída. {resumo} Essa ação não pode ser desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>

        {mensagemErro && (
          <p role="alert" className="text-sm text-destructive">
            {mensagemErro}
          </p>
        )}

        <AlertDialogFooter>
          <Button variant="outline" onClick={() => mudarAberto(false)} disabled={excluir.isPending}>
            Cancelar
          </Button>
          <Button
            variant="destructive"
            onClick={confirmar}
            disabled={excluir.isPending || impacto.isLoading}
          >
            {excluir.isPending && <Loader2 className="animate-spin" />}
            Excluir
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}