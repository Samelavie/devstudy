import { api } from "@/services/api"

import type { ChaveCheckpoint, Conteudo, DadosConteudo, StatusEstudo } from "./tipos"

/** Cada modulo tem a sua propria lista de conteudos em cache. */
export function chaveConteudos(moduloId: string) {
  return ["conteudos", moduloId] as const
}

export function listarConteudos(moduloId: string): Promise<Conteudo[]> {
  return api.get<Conteudo[]>(`/api/modulos/${moduloId}/conteudos`)
}

export function criarConteudo(moduloId: string, dados: DadosConteudo): Promise<Conteudo> {
  return api.post<Conteudo>(`/api/modulos/${moduloId}/conteudos`, dados)
}

export function atualizarConteudo(id: string, dados: DadosConteudo): Promise<Conteudo> {
  return api.put<Conteudo>(`/api/conteudos/${id}`, dados)
}

export function excluirConteudo(id: string): Promise<void> {
  return api.delete<void>(`/api/conteudos/${id}`)
}

/** Envia os ids de TODOS os conteudos do modulo na nova ordem; o back-end devolve a lista reordenada. */
export function reordenarConteudos(moduloId: string, ids: string[]): Promise<Conteudo[]> {
  return api.patch<Conteudo[]>(`/api/modulos/${moduloId}/conteudos/ordem`, { ids })
}

/** Muda um unico checkpoint; os demais ficam como estao. */
export function alterarCheckpoint(
  id: string,
  chave: ChaveCheckpoint,
  status: StatusEstudo,
): Promise<Conteudo> {
  return api.patch<Conteudo>(`/api/conteudos/${id}/checkpoints`, { [chave]: status })
}

export function alterarConclusao(id: string, concluido: boolean): Promise<Conteudo> {
  return api.patch<Conteudo>(`/api/conteudos/${id}/conclusao`, { concluido })
}