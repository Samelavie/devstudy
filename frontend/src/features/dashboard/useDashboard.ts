import { useQuery } from "@tanstack/react-query"

import { CHAVE_DASHBOARD, obterDashboard } from "./dashboardApi"

/** Recarrega a cada vez que a pagina e aberta, para refletir o que mudou nas outras telas. */
export function useDashboard() {
  return useQuery({
    queryKey: CHAVE_DASHBOARD,
    queryFn: obterDashboard,
  })
}