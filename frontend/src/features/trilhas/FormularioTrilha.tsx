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

import type { Trilha } from "./tipos"
import { useAtualizarTrilha, useCriarTrilha } from "./useTrilhas"

const esquema = z.object({
  titulo: z
    .string()
    .trim()
    .min(1, "O título é obrigatório.")
    .max(150, "O título deve ter no máximo 150 caracteres."),
  descricao: z.string().max(5000, "A descrição deve ter no máximo 5000 caracteres."),
})

type DadosFormulario = z.infer<typeof esquema>

interface FormularioTrilhaProps {
  aberto: boolean
  /** null = criando uma trilha nova */
  trilha: Trilha | null
  aoMudarAberto: (aberto: boolean) => void
}

export function FormularioTrilha({ aberto, trilha, aoMudarAberto }: FormularioTrilhaProps) {
  return (
    <Dialog open={aberto} onOpenChange={aoMudarAberto}>
      <DialogContent>
        {/* O conteudo desmonta ao fechar, entao o formulario sempre abre com os valores certos */}
        <CorpoFormulario trilha={trilha} aoFechar={() => aoMudarAberto(false)} />
      </DialogContent>
    </Dialog>
  )
}

function CorpoFormulario({ trilha, aoFechar }: { trilha: Trilha | null; aoFechar: () => void }) {
  const criar = useCriarTrilha()
  const atualizar = useAtualizarTrilha()
  const [erroGeral, setErroGeral] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<DadosFormulario>({
    resolver: zodResolver(esquema),
    defaultValues: {
      titulo: trilha?.titulo ?? "",
      descricao: trilha?.descricao ?? "",
    },
  })

  async function salvar(dados: DadosFormulario) {
    setErroGeral(null)
    try {
      if (trilha) {
        await atualizar.mutateAsync({ id: trilha.id, dados })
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
        <DialogTitle>{trilha ? "Editar trilha" : "Nova trilha"}</DialogTitle>
        <DialogDescription>
          Dê um nome à trilha e, se quiser, uma breve descrição.
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit(salvar)} noValidate className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="titulo">Título</Label>
          <Input
            id="titulo"
            autoFocus
            autoComplete="off"
            aria-invalid={!!errors.titulo}
            {...register("titulo")}
          />
          {errors.titulo && <p className="text-sm text-destructive">{errors.titulo.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="descricao">Descrição (opcional)</Label>
          <Textarea
            id="descricao"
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
            {trilha ? "Salvar alterações" : "Criar trilha"}
          </Button>
        </DialogFooter>
      </form>
    </>
  )
}