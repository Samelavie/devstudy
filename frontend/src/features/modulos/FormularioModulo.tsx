import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ErroApi } from "@/services/api"

import type { Modulo } from "./tipos"
import { useAtualizarModulo, useCriarModulo } from "./useModulos"

const esquema = z.object({
  titulo: z
    .string()
    .trim()
    .min(1, "O título é obrigatório.")
    .max(150, "O título deve ter no máximo 150 caracteres."),
  descricao: z.string().max(5000, "A descrição deve ter no máximo 5000 caracteres."),
})

type DadosFormulario = z.infer<typeof esquema>

interface FormularioModuloProps {
  aberto: boolean
  trilhaId: string
  /** null = criando um modulo novo */
  modulo: Modulo | null
  aoMudarAberto: (aberto: boolean) => void
}

export function FormularioModulo({ aberto, trilhaId, modulo, aoMudarAberto }: FormularioModuloProps) {
  return (
    <Dialog open={aberto} onOpenChange={aoMudarAberto}>
      <DialogContent>
        {/* O conteudo desmonta ao fechar, entao o formulario sempre abre com os valores certos */}
        <CorpoFormulario trilhaId={trilhaId} modulo={modulo} aoFechar={() => aoMudarAberto(false)} />
      </DialogContent>
    </Dialog>
  )
}

function CorpoFormulario({
  trilhaId,
  modulo,
  aoFechar,
}: {
  trilhaId: string
  modulo: Modulo | null
  aoFechar: () => void
}) {
  const criar = useCriarModulo(trilhaId)
  const atualizar = useAtualizarModulo(trilhaId)
  const [erroGeral, setErroGeral] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<DadosFormulario>({
    resolver: zodResolver(esquema),
    defaultValues: {
      titulo: modulo?.titulo ?? "",
      descricao: modulo?.descricao ?? "",
    },
  })

  async function salvar(dados: DadosFormulario) {
    setErroGeral(null)
    try {
      if (modulo) {
        await atualizar.mutateAsync({ id: modulo.id, dados })
      } else {
        await criar.mutateAsync(dados)
      }
      aoFechar()
    } catch (erro) {
      if (!(erro instanceof ErroApi)) {
        setErroGeral("Não foi possível salvar. Tente novamente.")
        return
      }
      // Erros de validacao do servidor vem em "campos"; mostra-os no campo certo
      let mostrouNoCampo = false
      for (const [campo, mensagem] of Object.entries(erro.campos ?? {})) {
        if (campo === "titulo" || campo === "descricao") {
          setError(campo, { message: mensagem })
          mostrouNoCampo = true
        }
      }
      if (!mostrouNoCampo) setErroGeral(erro.message)
    }
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>{modulo ? "Editar módulo" : "Novo módulo"}</DialogTitle>
        <DialogDescription>
          Dê um nome ao módulo e, se quiser, uma breve descrição.
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit(salvar)} noValidate className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="titulo-modulo">Título</Label>
          <Input
            id="titulo-modulo"
            autoFocus
            autoComplete="off"
            aria-invalid={!!errors.titulo}
            {...register("titulo")}
          />
          {errors.titulo && <p className="text-sm text-destructive">{errors.titulo.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="descricao-modulo">Descrição (opcional)</Label>
          <Textarea
            id="descricao-modulo"
            rows={4}
            aria-invalid={!!errors.descricao}
            {...register("descricao")}
          />
          {errors.descricao && (
            <p className="text-sm text-destructive">{errors.descricao.message}</p>
          )}
        </div>

        {erroGeral && (
          <p role="alert" className="text-sm text-destructive">
            {erroGeral}
          </p>
        )}

        <DialogFooter>
          <Button type="button" variant="outline" onClick={aoFechar} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="animate-spin" />}
            {modulo ? "Salvar alterações" : "Criar módulo"}
          </Button>
        </DialogFooter>
      </form>
    </>
  )
}