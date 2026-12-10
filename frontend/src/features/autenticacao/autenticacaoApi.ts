import { api, ErroApi } from "@/services/api"

import type { DadosLogin, UsuarioLogado } from "./tipos"

export const CHAVE_SESSAO = ["sessao"] as const

/** Retorna o usuario logado, ou null se nao houver sessao (401). */
export async function obterUsuarioLogado(): Promise<UsuarioLogado | null> {
  try {
    return await api.get<UsuarioLogado>("/api/auth/me")
  } catch (erro) {
    if (erro instanceof ErroApi && erro.status === 401) return null
    throw erro
  }
}

export async function entrar(dados: DadosLogin): Promise<UsuarioLogado | null> {
  await api.postFormulario<void>("/api/auth/login", {
    email: dados.email.trim(),
    senha: dados.senha,
  })
  return obterUsuarioLogado()
}

export function sair(): Promise<void> {
  return api.post<void>("/api/auth/logout")
}