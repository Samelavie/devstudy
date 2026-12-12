/**
 * Cliente HTTP do DevStudy.
 * - Envia os cookies de sessao em todas as chamadas.
 * - Nas requisicoes que alteram dados, envia o token CSRF no cabecalho X-XSRF-TOKEN.
 * - Converte respostas de erro (ProblemDetail do back-end) em ErroApi.
 */

export class ErroApi extends Error {
  readonly status: number
  readonly campos?: Record<string, string>

  constructor(status: number, mensagem: string, campos?: Record<string, string>) {
    super(mensagem)
    this.name = "ErroApi"
    this.status = status
    this.campos = campos
  }
}

type Metodo = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"

interface OpcoesRequisicao {
  corpo?: unknown
  formulario?: Record<string, string>
}

const COOKIE_CSRF = "XSRF-TOKEN"
const CABECALHO_CSRF = "X-XSRF-TOKEN"

function lerCookie(nome: string): string | null {
  const par = document.cookie.split("; ").find((item) => item.startsWith(`${nome}=`))
  return par ? decodeURIComponent(par.substring(nome.length + 1)) : null
}

async function garantirTokenCsrf(): Promise<string> {
  let token = lerCookie(COOKIE_CSRF)
  if (!token) {
    await fetch("/api/auth/csrf", { credentials: "include" })
    token = lerCookie(COOKIE_CSRF)
  }
  if (!token) {
    throw new ErroApi(0, "Não foi possível obter o token de segurança.")
  }
  return token
}

async function requisitar<T>(
  metodo: Metodo,
  caminho: string,
  opcoes: OpcoesRequisicao = {},
): Promise<T> {
  const cabecalhos: Record<string, string> = { Accept: "application/json" }
  let corpo: BodyInit | undefined

  if (opcoes.formulario) {
    corpo = new URLSearchParams(opcoes.formulario)
  } else if (opcoes.corpo !== undefined) {
    corpo = JSON.stringify(opcoes.corpo)
    cabecalhos["Content-Type"] = "application/json"
  }

  let resposta: Response
  try {
    if (metodo !== "GET") {
      cabecalhos[CABECALHO_CSRF] = await garantirTokenCsrf()
    }
    resposta = await fetch(caminho, {
      method: metodo,
      headers: cabecalhos,
      body: corpo,
      credentials: "include",
    })
  } catch (erro) {
    if (erro instanceof ErroApi) throw erro
    throw new ErroApi(0, "Não foi possível conectar ao servidor.")
  }

  const texto = await resposta.text()
  let dados: unknown = null
  if (texto) {
    try {
      dados = JSON.parse(texto)
    } catch {
      dados = null
    }
  }

  if (!resposta.ok) {
    const problema = (dados ?? {}) as { detail?: string; campos?: Record<string, string> }
    throw new ErroApi(
      resposta.status,
      problema.detail ?? "Ocorreu um erro inesperado.",
      problema.campos,
    )
  }

  return dados as T
}

export const api = {
  get: <T>(caminho: string) => requisitar<T>("GET", caminho),
  post: <T>(caminho: string, corpo?: unknown) => requisitar<T>("POST", caminho, { corpo }),
  put: <T>(caminho: string, corpo?: unknown) => requisitar<T>("PUT", caminho, { corpo }),
  patch: <T>(caminho: string, corpo?: unknown) => requisitar<T>("PATCH", caminho, { corpo }),
  delete: <T>(caminho: string) => requisitar<T>("DELETE", caminho),
  postFormulario: <T>(caminho: string, campos: Record<string, string>) =>
    requisitar<T>("POST", caminho, { formulario: campos }),
}