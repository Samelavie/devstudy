export type StatusEstudo = "NAO_INICIADO" | "EM_ANDAMENTO" | "CONCLUIDO"

export type ChaveCheckpoint =
  | "statusTeoria"
  | "statusVideo"
  | "statusAnotacoes"
  | "statusPratica"

export interface Conteudo {
  id: string
  moduloId: string
  titulo: string
  descricao: string | null
  textoTeoria: string | null
  conceitosImportantes: string | null
  urlVideo: string | null
  canalVideo: string | null
  observacoes: string | null
  statusTeoria: StatusEstudo
  statusVideo: StatusEstudo
  statusAnotacoes: StatusEstudo
  statusPratica: StatusEstudo
  concluido: boolean
  dataInicio: string | null
  dataConclusao: string | null
  ultimoAcessoEm: string | null
  posicao: number
  criadoEm: string
  atualizadoEm: string
}

export interface DadosConteudo {
  titulo: string
  descricao: string
  textoTeoria: string
  conceitosImportantes: string
  urlVideo: string
  canalVideo: string
  observacoes: string
}

/** Os 4 checkpoints de cada conteudo, na ordem em que aparecem. */
export const CHECKPOINTS: { chave: ChaveCheckpoint; rotulo: string }[] = [
  { chave: "statusTeoria", rotulo: "Teoria" },
  { chave: "statusVideo", rotulo: "Vídeo" },
  { chave: "statusAnotacoes", rotulo: "Anotações" },
  { chave: "statusPratica", rotulo: "Prática" },
]

export const ROTULO_STATUS: Record<StatusEstudo, string> = {
  NAO_INICIADO: "Não iniciado",
  EM_ANDAMENTO: "Em andamento",
  CONCLUIDO: "Concluído",
}

/** Ciclo do clique: nao iniciado -> em andamento -> concluido -> nao iniciado. */
export function proximoStatus(status: StatusEstudo): StatusEstudo {
  if (status === "NAO_INICIADO") return "EM_ANDAMENTO"
  if (status === "EM_ANDAMENTO") return "CONCLUIDO"
  return "NAO_INICIADO"
}