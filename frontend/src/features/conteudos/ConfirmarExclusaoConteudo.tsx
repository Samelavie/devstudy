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

import type { Conteudo } from "./tipos"
import { useExcluirConteudo } from "./useConteudos"

interface ConfirmarExclusaoConteudoProps {
  aberto: boolean
  moduloId: string
  conteudo: Conteudo | null
  aoMudarAberto: (aberto: boolean) => void
}

export function ConfirmarExclusaoConteudo({
  aberto,
  moduloId,
  conteudo,
  aoMudarAberto,
}: ConfirmarExclusaoConteudoProps) {
  const excluir = useExcluirConteudo(moduloId)

  function mudarAberto(novoValor: boolean) {
    if (excluir.isPending) return
    if (!novoValor) excluir.reset()
    aoMudarAberto(novoValor)
  }

  function confirmar(evento: MouseEvent<HTMLButtonElement>) {
    evento.preventDefault()
    if (!conteudo) return
    excluir.mutate(conteudo.id, { onSuccess: () => aoMudarAberto(false) })
  }

  const mensagemErro = excluir.error
    ? excluir.error instanceof ErroApi
      ? excluir.error.message
      : "Não foi possível excluir. Tente novamente."
    : null

  return (
    <AlertDialog open={aberto} onOpenChange={mudarAberto}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir conteúdo?</AlertDialogTitle>
          <AlertDialogDescription>
            O conteúdo “{conteudo?.titulo}” será excluído, com todo o texto e o progresso dele. Essa
            ação não pode ser desfeita.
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
          <Button variant="destructive" onClick={confirmar} disabled={excluir.isPending}>
            {excluir.isPending && <Loader2 className="animate-spin" />}
            Excluir
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}