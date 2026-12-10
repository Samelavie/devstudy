import { createContext, useContext } from "react"

export type Tema = "claro" | "escuro" | "sistema"

export const CHAVE_TEMA = "devstudy-tema"

interface ValorContextoTema {
  tema: Tema
  definirTema: (tema: Tema) => void
}

export const ContextoTema = createContext<ValorContextoTema | null>(null)

export function useTema(): ValorContextoTema {
  const contexto = useContext(ContextoTema)
  if (!contexto) {
    throw new Error("useTema deve ser usado dentro de ProvedorTema")
  }
  return contexto
}