import { Menu } from "lucide-react"
import { useState } from "react"
import { Outlet } from "react-router-dom"

import { Button } from "@/components/ui/button"

import { AlternadorTema } from "./AlternadorTema"
import { BarraLateral } from "./BarraLateral"

export function LayoutPrincipal() {
  const [menuAberto, setMenuAberto] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Barra lateral em cartao (telas medias e grandes) */}
      <aside className="fixed inset-y-3 left-3 hidden w-56 rounded-2xl border bg-card shadow-sm md:block">
        <BarraLateral />
      </aside>

      {/* Menu deslizante (celular) */}
      {menuAberto && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMenuAberto(false)}
            aria-hidden="true"
          />
          <aside className="absolute inset-y-3 left-3 w-64 rounded-2xl border bg-card shadow-lg">
            <BarraLateral aoNavegar={() => setMenuAberto(false)} />
          </aside>
        </div>
      )}

      <div className="md:pl-64">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 bg-background/80 px-4 backdrop-blur md:px-8">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Abrir menu"
            onClick={() => setMenuAberto(true)}
          >
            <Menu className="size-4" />
          </Button>
          <div className="ml-auto">
            <AlternadorTema />
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 pb-10 md:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}