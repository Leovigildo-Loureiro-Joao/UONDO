import { MotionConfig } from 'motion/react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/home/HomePage'
import AbrirChamado from './pages/abrir-chamado/AbrirChamado'
import ChamadoEnviado from './pages/chamado-enviado/ChamadoEnviado'
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminChamadosPage from './pages/admin/AdminChamadosPage'
import AdminChamadoDetailPage from './pages/admin/AdminChamadoDetailPage'
import AdminClientesPage from './pages/admin/AdminClientesPage'
import AdminRelatoriosPage from './pages/admin/AdminRelatoriosPage'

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
            <Route path="chamados" element={<AdminChamadosPage />} />
            <Route path="chamados/:id" element={<AdminChamadoDetailPage />} />
            <Route path="clientes" element={<AdminClientesPage />} />
            <Route path="relatorios" element={<AdminRelatoriosPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
