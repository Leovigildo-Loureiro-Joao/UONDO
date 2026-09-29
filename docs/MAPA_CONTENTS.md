# Mapa de Contents — UONDO Desk (web)

> Documento de referência para criar as restantes páginas seguindo o mesmo
> padrão do Chamado Manager. A ideia: **cada página tem 1 pasta `content/`**
> com 1 ficheiro por papel + 1 `map.ts` que regista tudo + getters com fallback.
> Nenhum componente deve fazer `if (papel === ...)` espalhado — lê do content.

Padrão já implementado (referência): `web/src/features/chamados/content/`
(`index.ts`, `map.ts`, `admin.ts`, `operador.ts`, `tecnico.ts`, `cliente.ts`).

---

## 1. Anatomia padrão de um content

```ts
export interface PageContent {
  content: string            // nome do papel ("administrador", ...)
  header: HeaderContent      // título, detalhe, addButton
  stats: StatContent[]       // 4 cards: { title, cor, Icon, value }
  table: TableContent        // colunas + flags de ação
}

export interface HeaderContent {
  title: string
  detail: string
  addButton: boolean          // mostra "Novo ..." no header?
}

export interface StatContent {
  title: string
  cor: string               // "black" | "blue" | "green" | "red" | "orange" | "amber"
  Icon: IconType            // react-icons (Rx*, Lu*, Fi*...)
  value: number             // calculado na página, começa a 0
}

export interface TableColumnContent {
  column: TableColumn[] | undefined
  addButton: boolean
  removeButton: boolean
  editButton: boolean
  triarButton: boolean       // só usado no fluxo de triagem (operador)
}
```

Regras:

1. `TableColumn.campo` **tem de ser `keyof` do tipo da linha** (ex.: `keyof ChamadoAll`)
   ou `'acoes'`. Nunca inventar nomes (`cliente`, `servico`, `status` quebram o sort).
2. Todo content por papel deve ter `header + stats (4) + table` completos.
   `cliente.ts`/`tecnico.ts` antes estavam só com `header` → tabela vazia.
3. `map.ts` por página: `Record<Papel, Conteudo>` + `normalizePapel()` +
   `getConteudo(papel)` com fallback (nunca `undefined`).
4. O hook da página (`useXManage`) usa o getter; **nunca lê `localStorage` direto**
   sem `try/catch` + fallback.
5. `value: 0` nos stats é placeholder — a página calcula os valores reais
   (ver `StatsChamado.tsx`).

---

## 2. Mapa por página

### 2.1 Chamados Manager ✅ implementado

Fonte: `features/chamados/content/*` · Linha-tipo: `ChamadoAll`
(`id, codigo, nome, empresa, email, telefone, estado, prioridade, tipoServico,
tipoCliente, categoriaProblema, descricaoProblema, urgenciaRelatada,
tecnicoResponsavel, triadoPor, abertoPor, dataEnvio, dataAgendada, dataConclusao,
orcamento, anexos`).

| Papel | header.title / detail / add | stats (4) | table.column (campo → label) | botões |
|---|---|---|---|---|
| administrador | "Chamados" / "Gestão completa de tickets e suporte técnico" / ➕ | Total, Ativos, Criticos, Concluidos hoje | `codigo→Código, nome→Cliente, tipoServico→Serviço, estado→Status, prioridade→Prioridade, tecnicoResponsavel→Técnico, dataEnvio→Data, orcamento→Valor, acoes→Ações` | edit ✅ remove ✅ add ✅ triar ❌ |
| operador | "Area de triagem de chamados" / "Classifique, actualiza cada chamado" / ➖ | Total, Triados, Em espera, Cancelados | `codigo, nome→Cliente, descricaoProblema→Descrição do problema, urgenciaRelatada→Urgência do problema, dataEnvio→Data, acoes` | triar ✅ resto ❌ |
| tecnico | "Meus atendimentos" / "Chamados atribuídos a si" / ➖ | Total, Em atendimento, Críticos, Concluídos | `codigo, nome→Cliente, prioridade, estado→Status, dataAgendada→Agendado, acoes` | tudo ❌ (só ver) |
| cliente | "Meus chamados" / "Acompanhe os seus pedidos de suporte" / ➕ | Total, Ativos, Em espera, Concluídos | `codigo, estado→Status, categoriaProblema→Categoria, dataEnvio→Data, acoes` | add ✅ resto ❌ |

Getter: `getChamadoManagerContent(papel)` · Papéis `admin/system` → administrador.

### 2.2 Técnicos (a criar)

Fonte atual: `features/admin/TecnicosPage.tsx` (mock local `Tecnico`).
Linha-tipo: `Tecnico` (`id, codigo, nome, email, telefone, cargo, especialidade,
nivel, status, disponibilidade, chamadosConcluidos, chamadosEmAndamento,
avaliacaoMedia, taxaSucesso, cargaAtual/capacidadeMaxima`).

| Papel | header | stats (sugestão) | table.column (sugestão) | botões |
|---|---|---|---|---|
| administrador | "Técnicos" / "Gestão da equipa técnica" / ➕ Novo técnico | Total, Disponíveis, Ocupados, Avaliação média | `codigo→Código, nome→Técnico, especialidade→Especialidade, nivel→Nível, disponibilidade→Disponibilidade, chamadosEmAndamento→Em curso, avaliacaoMedia→Avaliação, acoes` | edit ✅ remove ✅ |
| operador | "Técnicos" / "Consultar disponibilidade" / ➖ | Total, Disponíveis, Ocupados, Em férias | mesmas menos `avaliacaoMedia` | só ver |
| tecnico | "O meu perfil" / "Os seus dados e métricas" / ➖ | Concluídos, Em curso, Taxa sucesso, Avaliação | `codigo, chamadosConcluidos, taxaSucesso, avaliacaoMedia` (vista simples, sem `acoes`) | ❌ |
| cliente | — (sem acesso; fallback mostra vazio ou redireciona) | — | — | — |

Ficheiros a criar: `features/tecnicos/content/{admin,operador,tecnico}.ts`,
`index.ts` (tipos), `map.ts` (`TECNICOS_CONTENTS`, `getTecnicosContent`).

### 2.3 Atendimentos (a criar)

Fonte atual: `features/admin/AtendimentoPage.tsx` (mock `Atendimento`).
Linha-tipo: `Atendimento` (`id, codigo, chamadoId, tecnicoId, status:
em_andamento|pausado|concluido|cancelado, dataInicio, tempoGasto, satisfacao`).

| Papel | header | stats | table.column | botões |
|---|---|---|---|---|
| administrador | "Atendimentos" / "Execução técnica dos chamados" / ➕ | Total, Em andamento, Pausados, Concluídos | `codigo→Código, chamadoId→Chamado, tecnicoId→Técnico, status→Status, dataInicio→Início, tempoGasto→Tempo, satisfacao→Satisfação, acoes` | edit ✅ remove ✅ |
| operador | "Atendimentos" / "Acompanhar execução" / ➖ | mesmos 4 | menos `satisfacao` | só ver |
| tecnico | "Meus atendimentos" / "As suas intervenções" / ➕ Registar | Em curso, Pausados, Concluídos, Tempo médio | `codigo, chamadoId, status, dataInicio, tempoGasto, acoes` | edit ✅ (próprios) |
| cliente | — sem acesso | — | — | — |

### 2.4 Orçamentos (a criar)

Fonte atual: `features/admin/OrcamentoPage.tsx` (mock).
Linha-tipo: `Orcamento` (`id, codigo, chamadoId, valorTotal, status:
pendente|aprovado|rejeitado|... , validade`).

| Papel | header | stats | table.column | botões |
|---|---|---|---|---|
| administrador | "Orçamentos" / "Propostas e aprovações" / ➕ | Total, Pendentes, Aprovados, Valor total | `codigo, chamadoId→Chamado, valorTotal→Valor, status→Status, validade→Validade, acoes` | edit ✅ remove ✅ |
| operador | "Orçamentos" / "Consultar valores" / ➖ | Total, Pendentes, Aprovados, Rejeitados | menos `valorTotal`? (ou com) | só ver |
| tecnico | "Orçamentos" / "Valores dos seus chamados" / ➖ | Pendentes, Aprovados, —, — | `codigo, chamadoId, status, validade, acoes` | só ver |
| cliente | "Orçamentos" / "Aprove ou rejeite propostas" / ➖ | Pendentes, Aprovados, Rejeitados, Valor total | `codigo, valorTotal, status, validade, acoes(aprovar/rejeitar)` | ação custom |

### 2.5 Ordens de Serviço (a criar)

Fonte atual: `features/admin/OrdensServicoPage.tsx` (mock `OrdemServico`).
Linha-tipo: `OrdemServico` (`id, codigo, chamadoId, status:
pendente|em_andamento|pausada|concluida|cancelada, tecnicoId,
dataPrevisaoConclusao, assinaturaCliente, assinaturaTecnico`).

| Papel | header | stats | table.column | botões |
|---|---|---|---|---|
| administrador | "Ordens de Serviço" / "Autorizações de execução" / ➕ | Total, Pendentes, Em andamento, Concluídas (+Pausadas→ usa 4: troca Pausadas por Concluídas conforme tabela atual tem 5; escolher 4) | `codigo, chamadoId→Chamado, tecnicoId→Técnico, status→Status, dataPrevisaoConclusao→Previsão, assinaturaCliente→Ass. cliente, acoes` | edit ✅ remove ✅ |
| operador | "Ordens de Serviço" / "Acompanhar" / ➖ | mesmos 4 | mesmos | só ver |
| tecnico | "Minhas OS" / "As suas ordens" / ➖ | Pendentes, Em curso, Pausadas, Concluídas | `codigo, chamadoId, status, dataPrevisaoConclusao, acoes` | edit ✅ (mudar status) |
| cliente | "Ordens de Serviço" / "Assine as suas ordens" / ➖ | Pendentes, Concluídas, —, — | `codigo, status, assinaturaCliente, acoes(assinar)` | ação custom |

### 2.6 Relatórios (a criar)

Fonte atual: `features/admin/RelatoriosPage.tsx` + `AdminRelatoriosPage.tsx` (mock).
Linha-tipo: `Relatorio` (`id: REL-.../2026, chamado, cliente, servico, tecnico, data, status: Concluído|Pendente`).

| Papel | header | stats | table.column | botões |
|---|---|---|---|---|
| administrador | "Relatórios" / "Intervenções e conclusões" / ➕ Gerar | Total, Concluídos, Pendentes, Este mês | `id→Relatório, chamado→Chamado, cliente→Cliente, tecnico→Técnico, data→Data, status→Status, acoes` | ver ✅ exportar (pdf/excel) |
| operador | "Relatórios" / "Consultar" / ➖ | mesmos | mesmos | ver ✅ |
| tecnico | "Meus relatórios" / "As suas intervenções" / ➕ | Total, Concluídos, Pendentes, — | `id, chamado, data, status, acoes` | ver ✅ |
| cliente | "Relatórios" / "Comprovativos das intervenções" / ➖ | Total, Concluídos, —, — | `id, chamado, data, status, acoes(baixar)` | baixar ✅ |

### 2.7 Clientes e Leads (a criar)

Fonte atual: `features/clientes/ClientesPage.tsx` + `components/clientes/*`.
Linha-tipo: `Cliente` (`id, nome, contacto, email, telefone, localizacao, tipo?`).

| Papel | header | stats | table.column | botões |
|---|---|---|---|---|
| administrador | "Clientes e Leads" / "Registro detalhado de clientes e analises de oportunidades" / ➕ Novo cliente | Total, Ativos, Leads, Novos (mês) | `nome→Cliente, email→Email, telefone→Telefone, localizacao→Localização, acoes` | edit ✅ remove ✅ |
| operador | "Clientes" / "Consultar e registar" / ➕ | Total, Ativos, Leads, — | mesmos | edit ✅ |
| tecnico | — (só ver básico ou sem acesso) | — | `nome, telefone, acoes` | só ver |
| cliente | — sem acesso | — | — | — |

### 2.8 Configurações Admin (a criar)

Fonte atual: `features/configuration/pages/.../AdminConfiguracoesPage.tsx`.
Não é tabela única — são secções (Catálogos, Utilizadores, SLAs, Notificações).
Content sugerido: `{ header, sections: [{ id, title, detail, visible }] }`
em vez de `stats/table`. Papéis: só `administrador` (e `system`); outros papéis
não veem a rota (guard `allowedRoles=['administrador','system']`).

### 2.9 Painel Cliente (a criar)

Fonte atual: `features/cliente-painel/pages/ClientePanel.tsx` (+ `StatsGrid`,
`TicketsTable`, `StatusPanel`, `DonutChart`).
Content sugerido: `{ header, cards: [...], shortcuts: [...] }` — reaproveita
`clienteContent` do Chamado Manager para a tabela de tickets.

### 2.10 Dashboard Admin (a criar)

Fonte atual: `features/admin/AdminDashboardPage.tsx` (5 gráficos recharts).
Content sugerido: `{ header, charts: [{ id, title, type }] }` — sem tabela.

### 2.11 Modal Anexos ✅ implementado

Fonte: `features/chamados/components/chamado-manager/modals/modal-view/Anexos.tsx`.
Props: `{ chamado: ChamadoAll; canUpload?: boolean (default true);
onAnexosChange?: (anexos) => void }`.
Regras: `canUpload={type !== 'cliente'}`; após upload chama `onAnexosChange`
para refrescar a linha; limites backend `POST /chamado-anexos/:id/upload`:
campo `anexos`, máx 5 ficheiros, 5MB cada, com `Authorization: Bearer`.
Service: `chamadoService.uploadAnexos(chamadoId, files)`,
`chamadoService.listarAnexos(chamadoId)`.

---

## 3. Como criar o content de uma nova página (passo a passo)

1. Cria a pasta `web/src/features/<pagina>/content/`.
2. Copia os tipos para `index.ts` (ajusta `TableColumn.campo` para
   `keyof <TuaLinha> | 'acoes'`):

```ts
import type { IconType } from 'react-icons'
import type { TuaLinha } from '../api/type'

export interface HeaderContent { title: string; detail: string; addButton: boolean }
export interface StatContent { title: string; cor: string; Icon: IconType; value: number }
export interface TableColumn { campo: keyof TuaLinha | 'acoes'; label: string }
export interface TableContent {
  column: TableColumn[] | undefined
  addButton: boolean; removeButton: boolean; editButton: boolean; triarButton: boolean
}
export interface PaginaContent {
  content: string; header: HeaderContent; stats: StatContent[]; table: TableContent
}
```

3. Cria 1 ficheiro por papel (`admin.ts`, `operador.ts`, `tecnico.ts`,
   `cliente.ts`) preenchendo a tabela da secção 2 correspondente.
4. Cria `map.ts`:

```ts
import type { PaginaContent } from '.'
import { normalizePapelChamado } from '@/features/chamados/content'
import { adminContent } from './admin'
// ... outros papéis

export const PAGINA_CONTENTS: Record<string, PaginaContent> = { ... }
export const getPaginaContent = (papel?: string | null): PaginaContent =>
  PAGINA_CONTENTS[normalizePapelChamado(papel)] ?? PAGINA_CONTENTS.administrador
```

(`normalizePapelChamado` é partilhado — não duplicar.)
5. No hook da página (`usePaginaManage`), `viewContent()` usa o getter com
   `try/catch` (ver `useChamadoManage.ts`).
6. Checklist antes de dar como pronto:
   - [ ] todos os papéis têm `header + 4 stats + table` (ou justificado na tabela 2.x)
   - [ ] cada `campo` existe no tipo da linha (tsc passa)
   - [ ] getter nunca retorna `undefined`
   - [ ] página sem `if (papel === ...)` — tudo vem do content
