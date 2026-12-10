import { GraduationCap, LayoutDashboard, Route } from "lucide-react"
import { NavLink } from "react-router-dom"

import { AreaUsuario } from "@/features/autenticacao/AreaUsuario"
import { cn } from "@/lib/utils"

// Apenas o que ja existe; novos itens entram conforme as funcionalidades forem criadas
const itens = [
  { rotulo: "Dashboard", para: "/", icone: LayoutDashboard, exato: true },
  { rotulo: "Trilhas", para: "/trilhas", icone: Route, exato: false },
]

interface BarraLateralProps {
  aoNavegar?: () => void
}

export function BarraLateral({ aoNavegar }: BarraLateralProps) {
  return (
    <div className="flex h-full flex-col gap-6 p-4">
      <div className="flex items-center gap-2.5 px-2 pt-1">
        <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <GraduationCap className="size-4" />
        </div>
        <span className="font-serif text-lg font-semibold tracking-tight">DevStudy</span>
      </div>

      <nav className="flex flex-col gap-1">
        {itens.map(({ rotulo, para, icone: Icone, exato }) => (
          <NavLink
            key={para}
            to={para}
            end={exato}
            onClick={aoNavegar}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-primary font-medium text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              )
            }
          >
            <Icone className="size-4" />
            {rotulo}
          </NavLink>
        ))}
      </nav>

      <AreaUsuario />
    </div>
  )
}