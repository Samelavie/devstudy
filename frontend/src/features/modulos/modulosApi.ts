import { api } from "@/services/api"

import type { DadosModulo, Modulo } from "./tipos"

/** Cada trilha tem a sua propria lista de modulos em cache. */
export function chaveModulos(trilhaId: string) {
  return ["modulos", trilhaId] as const
}

export function listarModulos(trilhaId: string): Promise<Modulo[]> {
  return api.get<Modulo[]>(`/api/trilhas/${trilhaId}/modulos`)
}

export function buscarModulo(id: string): Promise<Modulo> {
  return api.get<Modulo>(`/api/modulos/${id}`)
}

export function criarModulo(trilhaId: string, dados: DadosModulo): Promise<Modulo> {
  return api.post<Modulo>(`/api/trilhas/${trilhaId}/modulos`, dados)
}

export function atualizarModulo(id: string, dados: DadosModulo): Promise<Modulo> {
  return api.put<Modulo>(`/api/modulos/${id}`, dados)
}

export function excluirModulo(id: string): Promise<void> {
  return api.delete<void>(`/api/modulos/${id}`)
}

/** Envia os ids de TODOS os modulos da trilha na nova ordem; o back-end devolve a lista reordenada. */
export function reordenarModulos(trilhaId: string, ids: string[]): Promise<Modulo[]> {
  return api.patch<Modulo[]>(`/api/trilhas/${trilhaId}/modulos/ordem`, { ids })
}