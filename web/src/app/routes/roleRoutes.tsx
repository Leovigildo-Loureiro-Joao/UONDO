import { Navigate, Route, Routes } from "react-router-dom"
import AdminLayout from "../../features/admin/AdminLayout"
import AdminDashboardPage from "../../features/admin/AdminDashboardPage"
import AtendimentosPage from "../../features/admin/AtendimentoPage"
import OrcamentosPage from "../../features/admin/OrcamentoPage"
import TecnicosPage from "../../features/admin/TecnicosPage"
import ConfiguracoesPage from "../../features/admin/ConfiguracoesPage"
import AdminChamadosPage from "../../features/admin/AdminChamadosPage"
import OrdensServicoPage from "../../features/admin/OrdensServicoPage"
import AdminChamadoDetailPage from "../../features/admin/AdminChamadoDetailPage"
import { ClientesPage } from "../../features/clientes"
import RelatoriosPage from "../../features/admin/RelatoriosPage"

 function BussinessRoutes(){
    return <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="atendimentos" index element={<AtendimentosPage />} />
            <Route path="orcamentos" index element={<OrcamentosPage />} />
            <Route path="tecnicos" index element={<TecnicosPage />} />
            <Route path="configuracoes" index element={<ConfiguracoesPage />} />
            <Route path="os" index element={<OrdensServicoPage />} />
            <Route path="chamados" element={<AdminChamadosPage />} />
            <Route path="chamados/:id" element={<AdminChamadoDetailPage />} />
            <Route path="clientes" element={<ClientesPage />} />
            <Route path="relatorios" element={<RelatoriosPage />} />
          </Route>
}


 function ClienteRoutes(){
    return <>
        <Route path="/cliente" element={<Navigate to="/" replace />} >
 
          </Route>
    </>
}

export function RoleRouter(){
    return <Routes>
        <Route path="/uondo/*" element={
            <BussinessRoutes/>
        }>
        </Route>
        <Route path="/cliente/*" element={
            <ClienteRoutes/>
        }>

        </Route>
        
    </Routes>
}