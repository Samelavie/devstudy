import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import type { DadosTrilha, Trilha } from "./tipos"
import {
  atualizarTrilha,
  CHAVE_TRILHAS,
  criarTrilha,
  excluirTrilha,
  listarTrilhas,
  reordenarTrilhas,
} from "./trilhasApi"

export function useTrilhas() {
  return useQuery({
    queryKey: CHAVE_TRILHAS,
    queryFn: listarTrilhas,
  })
}

export function useCriarTrilha() {
  const clienteQuery = useQueryClient()
  return useMutation({
    mutationFn: criarTrilha,
    onSuccess: () => clienteQuery.invalidateQueries({ queryKey: CHAVE_TRILHAS }),
  })
}

export function useAtualizarTrilha() {
  const clienteQuery = useQueryClient()
  return useMutation({
    mutationFn: ({ id, dados }: { id: string; dados: DadosTrilha }) => atualizarTrilha(id, dados),
    onSuccess: () => clienteQuery.invalidateQueries({ queryKey: CHAVE_TRILHAS }),
  })
}

export function useExcluirTrilha() {
  const clienteQuery = useQueryClient()
  return useMutation({
    mutationFn: excluirTrilha,
    // Mesmo com erro (ex.: ja excluida), recarrega a lista para refletir o servidor
    onSettled: () => clienteQuery.invalidateQueries({ queryKey: CHAVE_TRILHAS }),
  })
}

export function useReordenarTrilhas() {
  const clienteQuery = useQueryClient()
  return useMutation({
    mutationFn: reordenarTrilhas,
    onSuccess: (lista) => clienteQuery.setQueryData<Trilha[]>(CHAVE_TRILHAS, lista),
    onError: () => clienteQuery.invalidateQueries({ queryKey: CHAVE_TRILHAS }),
  })
}