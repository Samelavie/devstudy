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

import type { Modulo } from "./tipos"
import { useExcluirModulo } from "./useModulos"

interface ConfirmarExclusaoModuloProps {
  aberto: boolean
  trilhaId: string
  modulo: Modulo | null
  aoMudarAberto: (aberto: boolean) => void
}

export function ConfirmarExclusaoModulo({
  aberto,
  trilhaId,
  modulo,
  aoMudarAberto,
}: ConfirmarExclusaoModuloProps) {
  const excluir = useExcluirModulo(trilhaId)

  function mudarAberto(novoValor: boolean) {
    if (excluir.isPending) return
    if (!novoValor) excluir.reset()
    aoMudarAberto(novoValor)
  }

  function confirmar(evento: MouseEvent<HTMLButtonElement>) {
    evento.preventDefault()
    if (!modulo) return
    excluir.mutate(modulo.id, { onSuccess: () => aoMudarAberto(false) })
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
          <AlertDialogTitle>Excluir módulo?</AlertDialogTitle>
          <AlertDialogDescription>
            O módulo “{modulo?.titulo}” será excluído, junto com todos os conteúdos dele. Essa ação
            não pode ser desfeita.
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