import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { useState, type ReactNode } from "react"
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

import type { Conteudo } from "./tipos"
import { useAtualizarConteudo, useCriarConteudo } from "./useConteudos"

const esquema = z.object({
  titulo: z
    .string()
    .trim()
    .min(1, "O título é obrigatório.")
    .max(200, "O título deve ter no máximo 200 caracteres."),
  descricao: z.string().max(5000, "A descrição deve ter no máximo 5000 caracteres."),
  textoTeoria: z.string().max(50000, "A teoria deve ter no máximo 50000 caracteres."),
  conceitosImportantes: z
    .string()
    .max(10000, "Os conceitos importantes devem ter no máximo 10000 caracteres."),
  urlVideo: z
    .string()
    .trim()
    .max(500, "A URL do vídeo deve ter no máximo 500 caracteres.")
    .refine(
      (valor) => valor === "" || /^https?:\/\/\S+$/i.test(valor),
      "A URL do vídeo deve começar com http:// ou https://.",
    ),
  canalVideo: z.string().max(150, "O canal deve ter no máximo 150 caracteres."),
  observacoes: z.string().max(10000, "As observações devem ter no máximo 10000 caracteres."),
})

type DadosFormulario = z.infer<typeof esquema>

interface FormularioConteudoProps {
  aberto: boolean
  moduloId: string
  /** null = criando um conteudo novo */
  conteudo: Conteudo | null
  aoMudarAberto: (aberto: boolean) => void
}

export function FormularioConteudo({
  aberto,
  moduloId,
  conteudo,
  aoMudarAberto,
}: FormularioConteudoProps) {
  return (
    <Dialog open={aberto} onOpenChange={aoMudarAberto}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl!">
        {/* O conteudo desmonta ao fechar, entao o formulario sempre abre com os valores certos */}
        <CorpoFormulario
          moduloId={moduloId}
          conteudo={conteudo}
          aoFechar={() => aoMudarAberto(false)}
        />
      </DialogContent>
    </Dialog>
  )
}

function Campo({
  id,
  rotulo,
  erro,
  children,
}: {
  id: string
  rotulo: string
  erro?: string
  children: ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{rotulo}</Label>
      {children}
      {erro && <p className="text-sm text-destructive">{erro}</p>}
    </div>
  )
}

function CorpoFormulario({
  moduloId,
  conteudo,
  aoFechar,
}: {
  moduloId: string
  conteudo: Conteudo | null
  aoFechar: () => void
}) {
  const criar = useCriarConteudo(moduloId)
  const atualizar = useAtualizarConteudo(moduloId)
  const [erroGeral, setErroGeral] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<DadosFormulario>({
    resolver: zodResolver(esquema),
    defaultValues: {
      titulo: conteudo?.titulo ?? "",
      descricao: conteudo?.descricao ?? "",
      textoTeoria: conteudo?.textoTeoria ?? "",
      conceitosImportantes: conteudo?.conceitosImportantes ?? "",
      urlVideo: conteudo?.urlVideo ?? "",
      canalVideo: conteudo?.canalVideo ?? "",
      observacoes: conteudo?.observacoes ?? "",
    },
  })

  async function salvar(dados: DadosFormulario) {
    setErroGeral(null)
    try {
      if (conteudo) {
        await atualizar.mutateAsync({ id: conteudo.id, dados })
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
        if (campo in esquema.shape) {
          setError(campo as keyof DadosFormulario, { message: mensagem })
          mostrouNoCampo = true
        }
      }
      if (!mostrouNoCampo) setErroGeral(erro.message)
    }
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>{conteudo ? "Editar conteúdo" : "Novo conteúdo"}</DialogTitle>
        <DialogDescription>
          Só o título é obrigatório. O resto você pode preencher aos poucos.
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit(salvar)} noValidate className="space-y-4">
        <Campo id="titulo-conteudo" rotulo="Título" erro={errors.titulo?.message}>
          <Input
            id="titulo-conteudo"
            autoFocus
            autoComplete="off"
            aria-invalid={!!errors.titulo}
            {...register("titulo")}
          />
        </Campo>

        <Campo id="descricao-conteudo" rotulo="Descrição (opcional)" erro={errors.descricao?.message}>
          <Textarea
            id="descricao-conteudo"
            rows={2}
            aria-invalid={!!errors.descricao}
            {...register("descricao")}
          />
        </Campo>

        <Campo id="teoria-conteudo" rotulo="Teoria (opcional)" erro={errors.textoTeoria?.message}>
          <Textarea
            id="teoria-conteudo"
            rows={8}
            aria-invalid={!!errors.textoTeoria}
            {...register("textoTeoria")}
          />
        </Campo>

        <Campo
          id="conceitos-conteudo"
          rotulo="Conceitos importantes (opcional)"
          erro={errors.conceitosImportantes?.message}
        >
          <Textarea
            id="conceitos-conteudo"
            rows={4}
            aria-invalid={!!errors.conceitosImportantes}
            {...register("conceitosImportantes")}
          />
        </Campo>

        <div className="grid gap-4 sm:grid-cols-2">
          <Campo id="url-video-conteudo" rotulo="URL do vídeo (opcional)" erro={errors.urlVideo?.message}>
            <Input
              id="url-video-conteudo"
              type="url"
              inputMode="url"
              autoComplete="off"
              placeholder="https://"
              aria-invalid={!!errors.urlVideo}
              {...register("urlVideo")}
            />
          </Campo>

          <Campo id="canal-video-conteudo" rotulo="Canal (opcional)" erro={errors.canalVideo?.message}>
            <Input
              id="canal-video-conteudo"
              autoComplete="off"
              aria-invalid={!!errors.canalVideo}
              {...register("canalVideo")}
            />
          </Campo>
        </div>

        <Campo id="observacoes-conteudo" rotulo="Observações (opcional)" erro={errors.observacoes?.message}>
          <Textarea
            id="observacoes-conteudo"
            rows={3}
            aria-invalid={!!errors.observacoes}
            {...register("observacoes")}
          />
        </Campo>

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
            {conteudo ? "Salvar alterações" : "Criar conteúdo"}
          </Button>
        </DialogFooter>
      </form>
    </>
  )
}