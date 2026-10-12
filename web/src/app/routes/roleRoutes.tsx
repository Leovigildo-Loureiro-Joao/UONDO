import { Route, Routes } from "react-router-dom"
import { lazy, Suspense } from "react"
import { CLIENT_ROLES, EMPRESA_ROLES, ProtectedRoute } from "./ProtectedRoutes"

const AdminLayout = lazy(() => import("@/features/admin/AdminLayout"))
const AdminDashboardPage = lazy(() => import("@/features/admin/AdminDashboardPage"))
const OrcamentosPage = lazy(() => import("@/features/admin/OrcamentoPage"))
const TecnicosPage = lazy(() => import("@/features/admin/TecnicosPage"))
const AdminConfiguracoesPage = lazy(() => import("@/features/configuration/pages/configuracao-admin/AdminConfiguracoesPage"))
const NovoUsuarioPage = lazy(() => import("@/features/configuration/pages/usuario-novo/NovoUsuarioPage"))
const AdminChamadosPage = lazy(() => import("@/features/chamados/pages/chamado-manager/AdminChamadosPage"))
const AtendimentoManagerPage = lazy(() => import("@/features/atendimentos/pages/AtendimentoManagerPage"))
const OrdensServicoPage = lazy(() => import("@/features/admin/OrdensServicoPage"))
const AdminChamadoDetailPage = lazy(() => import("@/features/admin/AdminChamadoDetailPage"))
const ClientesPage = lazy(() => import("@/features/clientes/ClientesPage"))
const RelatoriosPage = lazy(() => import("@/features/admin/RelatoriosPage"))
const ClienteDashboardLayout = lazy(() => import("@/layouts/private/ClienteDashboardLayout"))
const ClientePanel = lazy(() => import("@/features/cliente-painel/pages/ClientePanel"))

function RouteFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500" />
    </div>
  )
}

export function RoleRouter() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        {/* Rotas UONDO (painel interno) - apenas empresa: administrador/operador/tecnico/system */}
        <Route
          path="/uondo"
          element={
            <ProtectedRoute allowedRoles={[...EMPRESA_ROLES]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboardPage />} />
          <Route path="atendimentos" element={<ProtectedRoute allowedRoles={['administrador', 'tecnico', 'system']}><AtendimentoManagerPage /></ProtectedRoute>} />
          <Route path="orcamentos" element={<OrcamentosPage />} />
          <Route path="tecnicos" element={<TecnicosPage />} />
          <Route path="configuracoes" element={<AdminConfiguracoesPage />} />
          <Route path="usuarios/novo" element={<NovoUsuarioPage />} />
          <Route path="os" element={<OrdensServicoPage />} />
          <Route path="chamados" element={<AdminChamadosPage />} />
          <Route path="chamados/:id" element={<AdminChamadoDetailPage />} />
          <Route path="clientes" element={<ClientesPage />} />
          <Route path="relatorios" element={<RelatoriosPage />} />
        </Route>

        {/* Compatibilidade: mantém /admin com mesma proteção */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={[...EMPRESA_ROLES]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboardPage />} />
          <Route path="atendimentos" element={<ProtectedRoute allowedRoles={['administrador', 'tecnico', 'system']}><AtendimentoManagerPage /></ProtectedRoute>} />
          <Route path="orcamentos" element={<OrcamentosPage />} />
          <Route path="tecnicos" element={<TecnicosPage />} />
          <Route path="configuracoes" element={<AdminConfiguracoesPage />} />
          <Route path="usuarios/novo" element={<NovoUsuarioPage />} />
          <Route path="os" element={<OrdensServicoPage />} />
          <Route path="chamados" element={<AdminChamadosPage />} />
          <Route path="chamados/:id" element={<AdminChamadoDetailPage />} />
          <Route path="clientes" element={<ClientesPage />} />
          <Route path="relatorios" element={<RelatoriosPage />} />
        </Route>

        {/* Rotas Cliente - apenas papel cliente */}
        <Route
          element={
            <ProtectedRoute allowedRoles={[...CLIENT_ROLES]}>
              <ClienteDashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/cliente" element={<ClientePanel />} />
          <Route path="/cliente/chamados" element={<AdminChamadosPage />} />
          <Route path="/cliente/abrir-chamado" element={<ClientePanel />} />
          <Route path="/cliente/conhecimento" element={<ClientePanel />} />
          <Route path="/cliente/relatorios" element={<ClientePanel />} />
          <Route path="/cliente/conta" element={<ClientePanel />} />
        </Route>
      </Routes>
    </Suspense>
  )
}