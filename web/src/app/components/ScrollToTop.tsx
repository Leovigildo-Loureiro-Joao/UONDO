import { useEffect } from "react"
import { useLocation } from "react-router-dom"

export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    // sobe ao topo a cada troca de rota (ex.: clicar em "Abrir chamado" na Home)
    // usa instant/auto para não conflitar com animações; fallback para smooth se necessário
    window.scrollTo({ top: 0, left: 0, behavior: "auto" as ScrollBehavior })
    // garante compatibilidade com navegadores que não suportam options
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }, [pathname])

  return null
}
