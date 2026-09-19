import { Route, Routes } from "react-router-dom"
import { lazy, Suspense } from "react"
import PublicLayout from "@/layouts/public/PublicLayout"
import AuthLayout from "@/layouts/public/AuthLayout"
import { MasterSingPage } from "@/features/auth/pages/master-sing/MasterSing"

const HomePage = lazy(() => import("@/features/start/pages/HomePage"))
const AbrirChamado = lazy(() => import("@/features/chamados/pages/abrir-chamado/AbrirChamado"))
const ChamadoEnviado = lazy(() => import("@/features/chamados/pages/chamado-enviado/ChamadoEnviado"))
const AcompanharPage = lazy(() => import("@/features/chamados/pages/acompanhar/AcompanharPage"))
const SingInPage = lazy(() => import("@/features/auth/pages/sing-in/SingIn").then(m => ({ default: m.SingInPage })))
const SingUpPage = lazy(() => import("@/features/auth/pages/sing-up/SingUp").then(m => ({ default: m.SingUpPage })))

function RouteFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500" />
    </div>
  )
}

export function PublicRoutes(): React.ReactElement{
    return(
      <Suspense fallback={<RouteFallback />}>
        <Routes>
            <Route path="/"  element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/abrir-chamado" element={<AbrirChamado />} />
                <Route path="/sucesso" element={<ChamadoEnviado />} />
                <Route path="/acompanhar" element={<AcompanharPage />} />
            </Route>
            <Route path="/auth"  element={<AuthLayout />}>
                <Route  index element={<SingInPage />} />
                <Route path="/auth/sing-in" element={<SingInPage />} />
                <Route path="/auth/master-sing-uondo-system" element={<MasterSingPage />} />
                <Route path="/auth/sing-up" element={<SingUpPage/>} />
            </Route>
        </Routes>
      </Suspense>
    )
}

