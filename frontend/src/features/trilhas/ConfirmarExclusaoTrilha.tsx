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

import type { Trilha } from "./tipos"
import { useExcluirTrilha } from "./useTrilhas"

interface ConfirmarExclusaoTrilhaProps {
  aberto: boolean
  trilha: Trilha | null
  aoMudarAberto: (aberto: boolean) => void
}

export function ConfirmarExclusaoTrilha({
  aberto,
  trilha,
  aoMudarAberto,
}: ConfirmarExclusaoTrilhaProps) {
  const excluir = useExcluirTrilha()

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

  return (
    <AlertDialog open={aberto} onOpenChange={mudarAberto}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir trilha?</AlertDialogTitle>
          <AlertDialogDescription>
            A trilha “{trilha?.titulo}” será excluída, junto com todos os módulos e conteúdos dela.
            Essa ação não pode ser desfeita.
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