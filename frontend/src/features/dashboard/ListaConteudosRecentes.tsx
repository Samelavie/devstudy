import { CircleCheck, CircleDot } from "lucide-react"
import { Link } from "react-router-dom"

import { tempoRelativo } from "./formatacao"
import type { ConteudoRecente } from "./tipos"

export function ListaConteudosRecentes({ itens }: { itens: ConteudoRecente[] }) {
  return (
    <ul className="space-y-1">
      {itens.map((item) => (
        <li key={item.id}>
          <Link
            to={`/trilhas/${item.trilhaId}/modulos/${item.moduloId}`}
            className="flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-muted"
          >
            {item.concluido ? (
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-sucesso" aria-label="Concluído" />
            ) : (
              <CircleDot className="mt-0.5 size-4 shrink-0 text-ocre-texto" aria-label="Em andamento" />
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{item.titulo}</p>
              <p className="truncate text-xs text-muted-foreground">
                {item.trilhaTitulo} › {item.moduloTitulo}
              </p>
            </div>
            <span className="shrink-0 text-xs text-muted-foreground">
              {tempoRelativo(item.ultimoAcessoEm)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}