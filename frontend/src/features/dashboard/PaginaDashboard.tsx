import { BookOpenCheck, CheckCircle2, Layers, Route } from "lucide-react"

import { EstadoVazio } from "@/components/EstadoVazio"
import { IlustracaoColinas } from "@/components/ilustracoes/IlustracaoColinas"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { CartaoIndicador } from "./CartaoIndicador"

// Os valores reais (vindos do banco) entram na etapa do Dashboard
export function PaginaDashboard() {
  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm md:p-8">
        <IlustracaoColinas className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-1/2 sm:block" />
        <div className="relative max-w-md space-y-3">
          <h1 className="font-serif text-3xl font-semibold tracking-tight">
            Bem-vinda de volta!
          </h1>
          <p className="text-sm text-muted-foreground">
            Aqui está a visão geral dos seus estudos.
          </p>
          <Button disabled>Continuar estudando</Button>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <CartaoIndicador titulo="Trilhas" valor="—" icone={<Route className="size-5" />} />
        <CartaoIndicador
          titulo="Módulos em andamento"
          valor="—"
          icone={<Layers className="size-5" />}
        />
        <CartaoIndicador
          titulo="Módulos concluídos"
          valor="—"
          icone={<CheckCircle2 className="size-5" />}
        />
        <CartaoIndicador
          titulo="Conteúdos concluídos"
          valor="—"
          icone={<BookOpenCheck className="size-5" />}
          destaque
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-serif text-lg">Continuar estudando</CardTitle>
            <CardDescription>Retome de onde parou.</CardDescription>
          </CardHeader>
          <CardContent>
            <EstadoVazio
              titulo="Nada em andamento ainda"
              descricao="Quando você começar um conteúdo, ele aparece aqui."
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-serif text-lg">Últimos conteúdos acessados</CardTitle>
            <CardDescription>Seu histórico recente.</CardDescription>
          </CardHeader>
          <CardContent>
            <EstadoVazio
              titulo="Sem histórico por enquanto"
              descricao="Os conteúdos que você abrir ficam registrados aqui."
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}