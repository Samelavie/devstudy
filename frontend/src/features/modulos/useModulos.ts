import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import type { DadosModulo, Modulo } from "./tipos"
import {
  atualizarModulo,
  buscarModulo,
  chaveModulos,
  criarModulo,
  excluirModulo,
  listarModulos,
  reordenarModulos,
} from "./modulosApi"

export function useModulos(trilhaId: string) {
  return useQuery({
    queryKey: chaveModulos(trilhaId),
    queryFn: () => listarModulos(trilhaId),
    enabled: !!trilhaId,
  })
}

export function useModulo(id: string) {
  return useQuery({
    queryKey: ["modulos", "detalhe", id],
    queryFn: () => buscarModulo(id),
    enabled: !!id,
  })
}

export function useCriarModulo(trilhaId: string) {
  const clienteQuery = useQueryClient()
  return useMutation({
    mutationFn: (dados: DadosModulo) => criarModulo(trilhaId, dados),
    onSuccess: () => clienteQuery.invalidateQueries({ queryKey: chaveModulos(trilhaId) }),
  })
}

export function useAtualizarModulo(trilhaId: string) {
  const clienteQuery = useQueryClient()
  return useMutation({
    mutationFn: ({ id, dados }: { id: string; dados: DadosModulo }) => atualizarModulo(id, dados),
    onSuccess: () => clienteQuery.invalidateQueries({ queryKey: chaveModulos(trilhaId) }),
  })
}

export function useExcluirModulo(trilhaId: string) {
  const clienteQuery = useQueryClient()
  return useMutation({
    mutationFn: excluirModulo,
    // Mesmo com erro (ex.: ja excluido), recarrega a lista para refletir o servidor
    onSettled: () => clienteQuery.invalidateQueries({ queryKey: chaveModulos(trilhaId) }),
  })
}

export function useReordenarModulos(trilhaId: string) {
  const clienteQuery = useQueryClient()
  return useMutation({
    mutationFn: (ids: string[]) => reordenarModulos(trilhaId, ids),
    onSuccess: (lista) => clienteQuery.setQueryData<Modulo[]>(chaveModulos(trilhaId), lista),
    onError: () => clienteQuery.invalidateQueries({ queryKey: chaveModulos(trilhaId) }),
  })
}