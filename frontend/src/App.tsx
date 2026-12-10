import "@fontsource-variable/inter"
import "@fontsource-variable/fraunces"

import { BrowserRouter, Route, Routes } from "react-router-dom"

import { PaginaDashboard } from "@/features/dashboard/PaginaDashboard"
import { PaginaTrilhas } from "@/features/trilhas/PaginaTrilhas"
import { LayoutPrincipal } from "@/layout/LayoutPrincipal"
import { PaginaNaoEncontrada } from "@/layout/PaginaNaoEncontrada"
import { ProvedorTema } from "@/tema/ProvedorTema"

export default function App() {
  return (
    <ProvedorTema>
      <BrowserRouter>
        <Routes>
          <Route element={<LayoutPrincipal />}>
            <Route index element={<PaginaDashboard />} />
            <Route path="trilhas" element={<PaginaTrilhas />} />
            <Route path="*" element={<PaginaNaoEncontrada />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProvedorTema>
  )
}