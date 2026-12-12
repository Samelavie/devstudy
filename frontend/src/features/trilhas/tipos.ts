export interface Trilha {
  id: string
  titulo: string
  descricao: string | null
  posicao: number
  criadoEm: string
  atualizadoEm: string
}

export interface DadosTrilha {
  titulo: string
  descricao: string
}

/** O que sera apagado em cascata se a trilha for excluida. */
export interface ImpactoExclusaoTrilha {
  modulos: number
  conteudos: number
}