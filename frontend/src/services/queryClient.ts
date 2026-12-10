import { QueryCache, QueryClient } from "@tanstack/react-query"

import { CHAVE_SESSAO } from "@/features/autenticacao/autenticacaoApi"
import { ErroApi } from "@/services/api"

export const queryClient: QueryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (erro, consulta) => {
      // Sessao expirada: qualquer consulta que receba 401 derruba a sessao local
      if (erro instanceof ErroApi && erro.status === 401 && consulta.queryKey[0] !== CHAVE_SESSAO[0]) {
        queryClient.setQueryData(CHAVE_SESSAO, null)
      }
    },
  }),
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
})