<<<<<<< HEAD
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
=======
import './App.css'
import brandMark from '../assets/icone_uondo_verde.png'
import dashboardPreview from '../assets/UONDO_Desk_Inicio.png'
import ticketPreview from '../assets/UONDO_Desk_Abrir_Chamado.png'
import teamPreview from '../assets/UONDO_Desk_Painel_da_Equipa.png'

const highlights = [
  {
    id: '01',
    title: 'Chamados em fluxo claro',
    description:
      'Uma base pronta para centralizar solicitações, registrar status e reduzir ruído operacional.',
  },
  {
    id: '02',
    title: 'Diagnóstico técnico visível',
    description:
      'O esqueleto do front já está preparado para evoluir formulários, histórico e análise por equipa.',
  },
  {
    id: '03',
    title: 'Escala com TypeScript',
    description:
      'Componentes tipados, build moderna e feedback rápido para crescer o produto sem perder consistência.',
  },
]

const showcases = [
  {
    title: 'Início do produto',
    description:
      'Uma visão geral para transformar o piloto em um hub operacional da UONDO.',
    image: dashboardPreview,
  },
  {
    title: 'Abertura de chamado',
    description:
      'Espaço ideal para guiar a coleta de contexto e padronizar as entradas do suporte.',
    image: ticketPreview,
  },
  {
    title: 'Painel da equipa',
    description:
      'Estrutura visual para futuras métricas, distribuição de carga e acompanhamento do atendimento.',
    image: teamPreview,
  },
]

const nextSteps = [
  {
    title: 'Instalar e rodar',
    body: 'Use npm install e npm run dev para abrir o ambiente local com hot reload.',
  },
  {
    title: 'Modelar os módulos',
    body: 'A partir daqui podemos quebrar a home em componentes, rotas e estados reais do piloto.',
  },
  {
    title: 'Conectar dados',
    body: 'Quando quiser, o próximo passo natural é integrar API, autenticação e persistência.',
  },
]

const toolchain = [
  ['React 19', 'Interface componentizada'],
  ['Vite 8', 'Dev server e build rápidos'],
  ['TypeScript 6', 'Tipagem e segurança'],
]

function App() {
  return (
    <main className="app-shell">
      <section className="hero">
        <div className="hero-copy">
          <div className="brand-row">
            <img className="brand-mark" src={brandMark} alt="Ícone da UONDO" />
            <div>
              <p className="eyebrow">React + Vite + TypeScript</p>
              <p className="brand-name">UONDO Desk</p>
            </div>
          </div>

          <h1>
            A fundação do produto está pronta para sair do rascunho
            <span> e entrar em produção.</span>
          </h1>

          <p className="hero-text">
            Esta base já nasce com tooling moderna, lint configurado e uma tela
            inicial alinhada ao piloto da UONDO para acelerar o próximo ciclo
            de desenvolvimento.
          </p>

          <div className="hero-actions">
            <a className="button primary" href="#showcase">
              Ver referências visuais
            </a>
            <a className="button secondary" href="#stack">
              Conferir stack
            </a>
          </div>
        </div>

        <aside className="hero-panel" id="stack">
          <p className="panel-label">Toolchain</p>
          <h2>Um starter sólido para evoluir o piloto com velocidade.</h2>
          <div className="stack-list">
            {toolchain.map(([name, description]) => (
              <div className="stack-item" key={name}>
                <strong>{name}</strong>
                <span>{description}</span>
              </div>
            ))}
          </div>
          <p className="panel-note">
            Scripts disponíveis: <code>npm run dev</code>,{' '}
            <code>npm run build</code>, <code>npm run lint</code>.
          </p>
        </aside>
      </section>

      <section className="metrics">
        <article className="metric">
          <strong>3</strong>
          <span>pilares visuais para orientar a interface inicial</span>
        </article>
        <article className="metric">
          <strong>100%</strong>
          <span>da base já convertida para React com TypeScript</span>
        </article>
        <article className="metric">
          <strong>1 fluxo</strong>
          <span>pronto para virar componentes, rotas e integração</span>
        </article>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <p className="eyebrow">Direção</p>
            <h2>O app já começa com uma narrativa de produto.</h2>
          </div>
          <p>
            Em vez de uma tela genérica, deixamos a home com linguagem visual e
            mensagem coerentes com o que a UONDO está construindo.
          </p>
        </div>

        <div className="pillars">
          {highlights.map((item) => (
            <article className="pillar" key={item.id}>
              <span className="pillar-index">{item.id}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="showcase">
        <div className="section-header">
          <div>
            <p className="eyebrow">Showcase</p>
            <h2>Os assets existentes já entram como referência de interface.</h2>
          </div>
          <p>
            Mantive o material visual do repositório e o conectei à nova
            aplicação para que a base já converse com o piloto que você vem
            desenhando.
          </p>
        </div>

        <div className="showcase-grid">
          {showcases.map((item) => (
            <article className="showcase-card" key={item.title}>
              <img src={item.image} alt={item.title} />
              <div className="showcase-copy">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <p className="eyebrow">Próximo ciclo</p>
            <h2>O que podemos construir em seguida.</h2>
          </div>
          <p>
            A fundação está pronta; agora fica simples avançar por etapas sem
            retrabalho estrutural.
          </p>
        </div>

        <div className="roadmap">
          {nextSteps.map((step, index) => (
            <article className="roadmap-step" key={step.title}>
              <span className="step-number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
>>>>>>> 2af98c0ff64c709862733411d57aa5c8ec64c064
  )
}

export default App
