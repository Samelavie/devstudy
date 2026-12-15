import "@fontsource-variable/inter"
import "@fontsource-variable/fraunces"

import { QueryClientProvider } from "@tanstack/react-query"
import { BrowserRouter, Route, Routes } from "react-router-dom"

import { PaginaLogin } from "@/features/autenticacao/PaginaLogin"
import { RotaProtegida } from "@/features/autenticacao/RotaProtegida"
import { PaginaDashboard } from "@/features/dashboard/PaginaDashboard"
import { PaginaTrilhas } from "@/features/trilhas/PaginaTrilhas"
import { PaginaModulos } from "@/features/modulos/PaginaModulos"
import { PaginaConteudos } from "@/features/conteudos/PaginaConteudos"
import { LayoutPrincipal } from "@/layout/LayoutPrincipal"
import { PaginaNaoEncontrada } from "@/layout/PaginaNaoEncontrada"
import { queryClient } from "@/services/queryClient"
import { ProvedorTema } from "@/tema/ProvedorTema"

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ProvedorTema>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<PaginaLogin />} />

            <Route element={<RotaProtegida />}>
              <Route element={<LayoutPrincipal />}>
                <Route index element={<PaginaDashboard />} />
                <Route path="trilhas" element={<PaginaTrilhas />} />
                <Route path="trilhas/:trilhaId" element={<PaginaModulos />} />
                <Route path="trilhas/:trilhaId/modulos/:moduloId" element={<PaginaConteudos />} />
                <Route path="*" element={<PaginaNaoEncontrada />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </ProvedorTema>
    </QueryClientProvider>
  )
}