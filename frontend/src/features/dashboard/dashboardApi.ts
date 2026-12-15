import { api } from "@/services/api"

import type { Dashboard } from "./tipos"

export const CHAVE_DASHBOARD = ["dashboard"] as const

export function obterDashboard(): Promise<Dashboard> {
  return api.get<Dashboard>("/api/dashboard")
}