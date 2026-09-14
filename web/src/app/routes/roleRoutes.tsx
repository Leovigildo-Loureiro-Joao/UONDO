import { Route, Routes } from "react-router-dom"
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
import ClienteDashboardLayout from "../../layouts/private/ClienteDashboardLayout"
import ClientePanel from "../../features/cliente-painel/pages/ClientePanel"

export function RoleRouter() {
  return (
    <Routes>
      {/* Rotas UONDO (painel interno) - prefixo /uondo */}
      <Route path="/uondo" element={<AdminLayout />}>
        <Route index element={<AdminDashboardPage />} />
        <Route path="atendimentos" element={<AtendimentosPage />} />
        <Route path="orcamentos" element={<OrcamentosPage />} />
        <Route path="tecnicos" element={<TecnicosPage />} />
        <Route path="configuracoes" element={<ConfiguracoesPage />} />
        <Route path="os" element={<OrdensServicoPage />} />
        <Route path="chamados" element={<AdminChamadosPage />} />
        <Route path="chamados/:id" element={<AdminChamadoDetailPage />} />
        <Route path="clientes" element={<ClientesPage />} />
        <Route path="relatorios" element={<RelatoriosPage />} />
      </Route>

      {/* Compatibilidade: mantém /admin funcionando também */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboardPage />} />
        <Route path="atendimentos" element={<AtendimentosPage />} />
        <Route path="orcamentos" element={<OrcamentosPage />} />
        <Route path="tecnicos" element={<TecnicosPage />} />
        <Route path="configuracoes" element={<ConfiguracoesPage />} />
        <Route path="os" element={<OrdensServicoPage />} />
        <Route path="chamados" element={<AdminChamadosPage />} />
        <Route path="chamados/:id" element={<AdminChamadoDetailPage />} />
        <Route path="clientes" element={<ClientesPage />} />
        <Route path="relatorios" element={<RelatoriosPage />} />
      </Route>

      {/* Rotas Cliente - prefixo /cliente */}
      <Route element={<ClienteDashboardLayout />}>
        <Route path="/cliente" element={<ClientePanel />} />
        <Route path="/cliente/chamados" element={<ClientePanel />} />
        <Route path="/cliente/abrir-chamado" element={<ClientePanel />} />
        <Route path="/cliente/conhecimento" element={<ClientePanel />} />
        <Route path="/cliente/relatorios" element={<ClientePanel />} />
        <Route path="/cliente/conta" element={<ClientePanel />} />
      </Route>
    </Routes>
  )
}