import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import {
  alterarCheckpoint,
  alterarConclusao,
  atualizarConteudo,
  chaveConteudos,
  criarConteudo,
  excluirConteudo,
  listarConteudos,
  reordenarConteudos,
} from "./conteudosApi"
import type { ChaveCheckpoint, Conteudo, DadosConteudo, StatusEstudo } from "./tipos"

function substituir(lista: Conteudo[] | undefined, atualizado: Conteudo): Conteudo[] | undefined {
  return lista?.map((conteudo) => (conteudo.id === atualizado.id ? atualizado : conteudo))
}

export function useConteudos(moduloId: string) {
  return useQuery({
    queryKey: chaveConteudos(moduloId),
    queryFn: () => listarConteudos(moduloId),
    enabled: !!moduloId,
  })
}

export function useCriarConteudo(moduloId: string) {
  const clienteQuery = useQueryClient()
  return useMutation({
    mutationFn: (dados: DadosConteudo) => criarConteudo(moduloId, dados),
    onSuccess: () => clienteQuery.invalidateQueries({ queryKey: chaveConteudos(moduloId) }),
  })
}

export function useAtualizarConteudo(moduloId: string) {
  const clienteQuery = useQueryClient()
  return useMutation({
    mutationFn: ({ id, dados }: { id: string; dados: DadosConteudo }) => atualizarConteudo(id, dados),
    onSuccess: () => clienteQuery.invalidateQueries({ queryKey: chaveConteudos(moduloId) }),
  })
}

export function useExcluirConteudo(moduloId: string) {
  const clienteQuery = useQueryClient()
  return useMutation({
    mutationFn: excluirConteudo,
    // Mesmo com erro (ex.: ja excluido), recarrega a lista para refletir o servidor
    onSettled: () => clienteQuery.invalidateQueries({ queryKey: chaveConteudos(moduloId) }),
  })
}

export function useReordenarConteudos(moduloId: string) {
  const clienteQuery = useQueryClient()
  return useMutation({
    mutationFn: (ids: string[]) => reordenarConteudos(moduloId, ids),
    onSuccess: (lista) => clienteQuery.setQueryData<Conteudo[]>(chaveConteudos(moduloId), lista),
    onError: () => clienteQuery.invalidateQueries({ queryKey: chaveConteudos(moduloId) }),
  })
}

export function useAlterarCheckpoint(moduloId: string) {
  const clienteQuery = useQueryClient()
  return useMutation({
    mutationFn: ({ id, chave, status }: { id: string; chave: ChaveCheckpoint; status: StatusEstudo }) =>
      alterarCheckpoint(id, chave, status),
    // Troca so o card alterado, sem recarregar a lista inteira
    onSuccess: (atualizado) =>
      clienteQuery.setQueryData<Conteudo[]>(chaveConteudos(moduloId), (lista) =>
        substituir(lista, atualizado),
      ),
    onError: () => clienteQuery.invalidateQueries({ queryKey: chaveConteudos(moduloId) }),
  })
}

export function useAlterarConclusao(moduloId: string) {
  const clienteQuery = useQueryClient()
  return useMutation({
    mutationFn: ({ id, concluido }: { id: string; concluido: boolean }) =>
      alterarConclusao(id, concluido),
    onSuccess: (atualizado) =>
      clienteQuery.setQueryData<Conteudo[]>(chaveConteudos(moduloId), (lista) =>
        substituir(lista, atualizado),
      ),
    onError: () => clienteQuery.invalidateQueries({ queryKey: chaveConteudos(moduloId) }),
  })
}