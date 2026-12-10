export interface UsuarioLogado {
  id: string
  nome: string
  email: string
  perfil: "ADMIN" | "USUARIO"
}

export interface DadosLogin {
  email: string
  senha: string
}