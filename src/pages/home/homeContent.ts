import brandMark from '../../assets/brand/icons/icone_uondo_verde.png'
import dashboardPreview from '../../assets/screens/home/UONDO_Desk_Inicio.png'
import ticketPreview from '../../assets/screens/tickets/UONDO_Desk_Abrir_Chamado.png'
import teamPreview from '../../assets/screens/internal/UONDO_Desk_Painel_da_Equipa.png'

export const highlights = [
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

export const showcases = [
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

export const nextSteps = [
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

export const toolchain = [
  ['React 19', 'Interface componentizada'],
  ['Vite 8', 'Dev server e build rápidos'],
  ['TypeScript 6', 'Tipagem e segurança'],
]

export { brandMark }
