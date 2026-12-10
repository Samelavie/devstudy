import { useEffect, useMemo, useState, type ReactNode } from "react"

import { CHAVE_TEMA, ContextoTema, type Tema } from "./contexto"

function aplicarTema(tema: Tema) {
  const escuro =
    tema === "escuro" ||
    (tema === "sistema" && window.matchMedia("(prefers-color-scheme: dark)").matches)
  document.documentElement.classList.toggle("dark", escuro)
}

function temaSalvo(): Tema {
  const valor = localStorage.getItem(CHAVE_TEMA)
  return valor === "claro" || valor === "escuro" || valor === "sistema" ? valor : "sistema"
}

export function ProvedorTema({ children }: { children: ReactNode }) {
  const [tema, setTema] = useState<Tema>(temaSalvo)

  useEffect(() => {
    aplicarTema(tema)
    if (tema !== "sistema") return

    // No modo "sistema", acompanha a mudanca de tema do sistema operacional
    const consulta = window.matchMedia("(prefers-color-scheme: dark)")
    const aoMudar = () => aplicarTema("sistema")
    consulta.addEventListener("change", aoMudar)
    return () => consulta.removeEventListener("change", aoMudar)
  }, [tema])

  const valor = useMemo(
    () => ({
      tema,
      definirTema: (novo: Tema) => {
        localStorage.setItem(CHAVE_TEMA, novo)
        setTema(novo)
      },
    }),
    [tema],
  )

  return <ContextoTema.Provider value={valor}>{children}</ContextoTema.Provider>
}