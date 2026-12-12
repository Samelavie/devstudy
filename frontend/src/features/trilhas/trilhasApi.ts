import { api } from "@/services/api"

import type { DadosTrilha, ImpactoExclusaoTrilha, Trilha } from "./tipos"

export const CHAVE_TRILHAS = ["trilhas"] as const

export function listarTrilhas(): Promise<Trilha[]> {
  return api.get<Trilha[]>("/api/trilhas")
}

export function buscarTrilha(id: string): Promise<Trilha> {
  return api.get<Trilha>(`/api/trilhas/${id}`)
}

export function criarTrilha(dados: DadosTrilha): Promise<Trilha> {
  return api.post<Trilha>("/api/trilhas", dados)
}

export function atualizarTrilha(id: string, dados: DadosTrilha): Promise<Trilha> {
  return api.put<Trilha>(`/api/trilhas/${id}`, dados)
}

export function excluirTrilha(id: string): Promise<void> {
  return api.delete<void>(`/api/trilhas/${id}`)
}

/** Envia os ids de TODAS as trilhas na nova ordem; o back-end devolve a lista reordenada. */
export function reordenarTrilhas(ids: string[]): Promise<Trilha[]> {
  return api.patch<Trilha[]>("/api/trilhas/ordem", { ids })
}

export function obterImpactoExclusao(id: string): Promise<ImpactoExclusaoTrilha> {
  return api.get<ImpactoExclusaoTrilha>(`/api/trilhas/${id}/impacto-exclusao`)
}