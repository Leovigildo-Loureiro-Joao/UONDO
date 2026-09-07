import { MotionConfig } from 'motion/react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import HomePage from '../features/start/HomePage'
import AbrirChamado from '../features/chamados/pages/abrir-chamado/AbrirChamado'
import ChamadoEnviado from '../features/chamados/pages/chamado-enviado/ChamadoEnviado'
import AdminLayout from '../features/admin/AdminLayout'
import AdminDashboardPage from '../features/admin/AdminDashboardPage'
import AdminChamadosPage from '../features/admin/AdminChamadosPage'
import AdminChamadoDetailPage from '../features/admin/AdminChamadoDetailPage'
import ClientesPage from '../features/clientes/ClientesPage'
import AtendimentosPage from '../features/admin/AtendimentoPage'
import OrcamentosPage from '../features/admin/OrcamentoPage'
import OrdensServicoPage from '../features/admin/OrdensServicoPage'
import RelatoriosPage from '../features/admin/RelatoriosPage'
import TecnicosPage from '../features/admin/TecnicosPage'
import ConfiguracoesPage from '../features/admin/ConfiguracoesPage'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/abrir-chamado" element={<AbrirChamado />} />
          <Route path="/sucesso" element={<ChamadoEnviado />} />
          <Route path="/admin" element={<AdminLayout />}>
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
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
