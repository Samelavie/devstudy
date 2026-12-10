import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import { CHAVE_SESSAO, entrar, obterUsuarioLogado, sair } from "./autenticacaoApi"

export function useSessao() {
  return useQuery({
    queryKey: CHAVE_SESSAO,
    queryFn: obterUsuarioLogado,
    staleTime: Infinity,
  })
}

export function useLogin() {
  const clienteQuery = useQueryClient()
  return useMutation({
    mutationFn: entrar,
    onSuccess: (usuario) => {
      clienteQuery.setQueryData(CHAVE_SESSAO, usuario)
    },
  })
}

export function useLogout() {
  const clienteQuery = useQueryClient()
  return useMutation({
    mutationFn: sair,
    onSuccess: () => {
      // Descarta os dados em cache (eram do usuario que saiu) e marca a sessao como encerrada
      clienteQuery.removeQueries({ predicate: (consulta) => consulta.queryKey[0] !== CHAVE_SESSAO[0] })
      clienteQuery.setQueryData(CHAVE_SESSAO, null)
    },
  })
}