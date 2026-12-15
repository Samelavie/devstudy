export interface ProgressoTrilha {
  id: string
  titulo: string
  modulos: number
  totalConteudos: number
  conteudosConcluidos: number
}

export interface ConteudoRecente {
  id: string
  titulo: string
  concluido: boolean
  ultimoAcessoEm: string
  moduloId: string
  moduloTitulo: string
  trilhaId: string
  trilhaTitulo: string
}

export interface Dashboard {
  trilhas: number
  modulos: number
  modulosEmAndamento: number
  modulosConcluidos: number
  conteudosTotal: number
  conteudosEmAndamento: number
  conteudosConcluidos: number
  percentualGeral: number
  progressoTrilhas: ProgressoTrilha[]
  continuar: ConteudoRecente[]
  recentes: ConteudoRecente[]
}