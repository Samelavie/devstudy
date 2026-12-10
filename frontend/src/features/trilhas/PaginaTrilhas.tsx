import { EstadoVazio } from "@/components/EstadoVazio"
import { Button } from "@/components/ui/button"

export function PaginaTrilhas() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold tracking-tight">Trilhas</h1>
        <p className="text-sm text-muted-foreground">
          Organize seus estudos em trilhas, módulos e conteúdos.
        </p>
      </div>

      <EstadoVazio
        titulo="Nenhuma trilha cadastrada"
        descricao="O cadastro de trilhas chega na próxima fase do projeto."
        acao={<Button disabled>Criar trilha</Button>}
      />
    </div>
  )
}