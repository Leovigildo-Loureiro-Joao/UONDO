import { Navigate, Route, Router, Routes, type RouteProps } from "react-router-dom"
import AbrirChamado from "../../features/chamados/pages/abrir-chamado/AbrirChamado"
import ChamadoEnviado from "../../features/chamados/pages/chamado-enviado/ChamadoEnviado"
import HomePage from "../../features/start/pages/HomePage"
import PublicLayout from "../../layouts/public/PublicLayout"
import AuthLayout from "../../layouts/public/AuthLayout"
import { SingInPage } from "../../features/auth/pages/sing-in/SingIn"
import { SingUpPage } from '../../features/auth/pages/sing-up/SingUp';

export function PublicRoutes(): React.ReactElement{

    return<Routes>
        <Route path="/"  element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/abrir-chamado" element={<AbrirChamado />} />
            <Route path="/sucesso" element={<ChamadoEnviado />} />
        </Route>
        <Route path="/auth"  element={<AuthLayout />}>
            <Route  index element={<SingInPage />} />
            <Route path="/auth/sing-in" element={<SingInPage />} />
            <Route path="/auth/sing-up" element={<SingUpPage/>} />
        </Route>
    </Routes>
}

