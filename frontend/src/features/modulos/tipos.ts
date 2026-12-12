export interface Modulo {
  id: string
  trilhaId: string
  titulo: string
  descricao: string | null
  posicao: number
  criadoEm: string
  atualizadoEm: string
}

export interface DadosModulo {
  titulo: string
  descricao: string
}