import { BookOpenCheck, CheckCircle2, Layers, Loader2, Route } from "lucide-react"
import { Link } from "react-router-dom"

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
import { ErroApi } from "@/services/api"

import { BarraProgresso } from "./BarraProgresso"
import { CartaoIndicador } from "./CartaoIndicador"
import { percentual } from "./formatacao"
import { ListaConteudosRecentes } from "./ListaConteudosRecentes"
import { useDashboard } from "./useDashboard"

function Carregando({ texto }: { texto: string }) {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <Loader2 className="size-4 animate-spin" />
      {texto}
    </div>
  )
}

export function PaginaDashboard() {
  const { data, isError, error, refetch } = useDashboard()

  const proximo = data?.continuar[0]
  const semTrilhas = !!data && data.trilhas === 0

  const frase = !data
    ? "Aqui está a visão geral dos seus estudos."
    : data.conteudosTotal === 0
      ? "Crie trilhas, módulos e conteúdos para começar a acompanhar seus estudos."
      : `Você concluiu ${data.percentualGeral}% dos seus conteúdos (${data.conteudosConcluidos} de ${data.conteudosTotal}).`

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm md:p-8">
        <IlustracaoColinas className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-1/2 sm:block" />
        <div className="relative max-w-md space-y-3">
          <h1 className="font-serif text-3xl font-semibold tracking-tight">Bem-vinda de volta!</h1>
          <p className="text-sm text-muted-foreground">{frase}</p>
          {data && data.conteudosTotal > 0 && (
            <BarraProgresso percentual={data.percentualGeral} rotulo="Progresso geral" />
          )}
          <Button asChild>
            {proximo ? (
              <Link to={`/trilhas/${proximo.trilhaId}/modulos/${proximo.moduloId}`}>
                Continuar estudando
              </Link>
            ) : (
              <Link to="/trilhas">{semTrilhas ? "Criar minha primeira trilha" : "Ver trilhas"}</Link>
            )}
          </Button>
        </div>
      </section>

      {isError && (
        <Card>
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <p role="alert" className="text-sm text-destructive">
              {error instanceof ErroApi ? error.message : "Não foi possível carregar o painel."}
            </p>
            <Button variant="outline" onClick={() => void refetch()}>
              Tentar novamente
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <CartaoIndicador
          titulo="Trilhas"
          valor={data ? String(data.trilhas) : "—"}
          icone={<Route className="size-5" />}
        />
        <CartaoIndicador
          titulo="Módulos em andamento"
          valor={data ? String(data.modulosEmAndamento) : "—"}
          icone={<Layers className="size-5" />}
        />
        <CartaoIndicador
          titulo="Módulos concluídos"
          valor={data ? String(data.modulosConcluidos) : "—"}
          icone={<CheckCircle2 className="size-5" />}
        />
        <CartaoIndicador
          titulo="Conteúdos concluídos"
          valor={data ? `${data.conteudosConcluidos}/${data.conteudosTotal}` : "—"}
          icone={<BookOpenCheck className="size-5" />}
          destaque
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-lg">Progresso por trilha</CardTitle>
          <CardDescription>Conteúdos concluídos em cada trilha.</CardDescription>
        </CardHeader>
        <CardContent>
          {!data && !isError && <Carregando texto="Carregando seu painel..." />}

          {data && data.progressoTrilhas.length === 0 && (
            <EstadoVazio
              titulo="Nenhuma trilha ainda"
              descricao="Crie sua primeira trilha para acompanhar o progresso por aqui."
              acao={
                <Button asChild>
                  <Link to="/trilhas">Criar trilha</Link>
                </Button>
              }
            />
          )}

          {data && data.progressoTrilhas.length > 0 && (
            <ul className="space-y-4">
              {data.progressoTrilhas.map((trilha) => (
                <li key={trilha.id} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <Link
                      to={`/trilhas/${trilha.id}`}
                      className="truncate text-sm font-medium hover:underline"
                    >
                      {trilha.titulo}
                    </Link>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {trilha.totalConteudos === 0
                        ? "Sem conteúdos"
                        : `${trilha.conteudosConcluidos} de ${trilha.totalConteudos} concluídos`}
                    </span>
                  </div>
                  <BarraProgresso
                    percentual={percentual(trilha.conteudosConcluidos, trilha.totalConteudos)}
                    rotulo={`Progresso da trilha ${trilha.titulo}`}
                  />
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-serif text-lg">Continuar estudando</CardTitle>
            <CardDescription>Retome de onde parou.</CardDescription>
          </CardHeader>
          <CardContent>
            {!data && !isError && <Carregando texto="Carregando..." />}
            {data && data.continuar.length === 0 && (
              <EstadoVazio
                titulo="Nada em andamento ainda"
                descricao="Quando você mexer em um conteúdo sem concluí-lo, ele aparece aqui."
              />
            )}
            {data && data.continuar.length > 0 && <ListaConteudosRecentes itens={data.continuar} />}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-serif text-lg">Últimos conteúdos acessados</CardTitle>
            <CardDescription>Seu histórico recente.</CardDescription>
          </CardHeader>
          <CardContent>
            {!data && !isError && <Carregando texto="Carregando..." />}
            {data && data.recentes.length === 0 && (
              <EstadoVazio
                titulo="Sem histórico por enquanto"
                descricao="Os conteúdos em que você marcar um checkpoint ou concluir ficam registrados aqui."
              />
            )}
            {data && data.recentes.length > 0 && <ListaConteudosRecentes itens={data.recentes} />}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}