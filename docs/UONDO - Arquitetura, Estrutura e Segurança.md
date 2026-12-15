# UONDO Desk — Arquitetura Multi-Papel, Estrutura e Segurança

> Sistema único onde **Administrador**, **Operador**, **Técnico** e **Cliente** trabalham na mesma aplicação, cada um vendo apenas o que o seu papel permite (RBAC).
> Documento de planeamento — sem código.

---

## 1. Visão por papel

| Papel | Frase | O que faz |
|---|---|---|
| 👑 Administrador | "Eu controlo tudo" | Visão completa do negócio, gestão de todos os recursos, aprovações finais, configurações do sistema |
| 🔧 Técnico | "Eu executo os serviços" | Foco nos seus chamados, registo de atendimentos, execução de serviços, geração de relatórios |
| 📋 Operador | "Eu organizo e coordeno" | Triagem de chamados, criação de orçamentos, atribuição de tarefas, acompanhamento geral |
| 👤 Cliente | "Eu solicito e acompanho" | Abertura de chamados, acompanhamento, aprovação de orçamentos, avaliação de serviços |

**Regra de ouro:** os quatro papéis vivem no mesmo frontend e no mesmo backend. O que muda é **o menu que aparece** e **o que o servidor autoriza**. Nunca criar uma aplicação separada por papel.

### Matriz de permissões (base)

| Recurso | Cliente | Operador | Técnico | Admin |
|---|:---:|:---:|:---:|:---:|
| Abrir chamado | ✅ | ✅ | ✅ | ✅ |
| Ver chamados | Só os seus | Todos | Só os atribuídos | Todos |
| Triar / atribuir tarefas | ❌ | ✅ | ❌ | ✅ |
| Registar atendimento | ❌ | ❌ | ✅ | ✅ |
| Criar orçamento | ❌ | ✅ | ❌ | ✅ |
| Aprovar orçamento | Só o seu | ❌ | ❌ | ✅ |
| Gerir clientes | ❌ | ✅ | ❌ | ✅ |
| Gerir utilizadores/técnicos | ❌ | ❌ | ❌ | ✅ |
| Ver observações internas | ❌ | ✅ | ✅ | ✅ |
| Gerar relatórios | ❌ | ✅ | ✅ | ✅ |
| Avaliar serviço | Só o seu | ❌ | ❌ | ❌ |
| Configurações do sistema | ❌ | ❌ | ❌ | ✅ |

---

## 2. Estrutura de pastas — Monorepo

```
UONDO/
├── apps/
│   ├── web/                  # React + Vite (o front atual passa a viver aqui)
│   └── api/                  # NestJS (substitui o Supabase)
├── packages/                 # (opcional) libs/contratos partilhados
│   └── contracts/            # DTOs e tipos usados por web e api (source de verdade)
└── docs/
```

> Se prefere manter na raiz atual (`src/` front + `backend/`), a estrutura interna é a mesma — a mudança é só de nome das pastas-raiz.

---

## 3. Frontend (React) — organização por *feature*, não por tipo de arquivo

```
src/
├── app/                          # arranque da aplicação
│   ├── main.tsx
│   ├── App.tsx
│   └── routes/
│       ├── index.tsx             # router principal
│       ├── PublicRoutes.tsx      # páginas abertas (home, abrir chamado, sucesso)
│       ├── ProtectedRoutes.tsx   # exige sessão (redireciona p/ login)
│       └── roleRoutes.tsx        # define quais rotas cada papel pode ver
│
├── layouts/
│   ├── public/PublicLayout.tsx   # layout do site público (existe hoje)
│   ├── app/AppShell.tsx          # shell logado: sidebar + header, menu filtrado por papel
│   └── errors/                   # 404, 403 (sem permissão)
│
├── features/                     # NÚCLEO — uma pasta por feature do negócio
│   ├── auth/
│   │   ├── components/           # LoginForm, RegisterForm, TrocarSenha
│   │   ├── pages/                # LoginPage
│   │   ├── hooks/                # useAuth, useLogin
│   │   └── api/                  # authService.ts
│   ├── chamados/
│   │   ├── components/           # ChamadosTable, KanbanBoard, ChamadoDetalhe, ChamadoForm
│   │   ├── pages/                # ListaChamados, DetalheChamado, AbrirChamado
│   │   ├── hooks/
│   │   └── api/
│   ├── clientes/
│   ├── atendimentos/
│   ├── orcamentos/
│   ├── ordens-servico/
│   ├── relatorios/
│   ├── tecnicos/
│   └── configuracoes/
│
├── components/
│   └── ui/                       # primitivos reutilizáveis e neutros
│       ├── Button, Input, Modal, Table, Badge, Select, Toast...
│       └── index.ts              # barrel exports
│
├── services/                     # camada de acesso à API
│   ├── http.ts                   # axios instance (injeta token, trata 401)
│   └── endpoints.ts
├── store/                        # estado global (sessão, filtros, preferências)
├── types/                        # tipos de domínio (espelham packages/contracts)
├── hooks/                        # hooks genéricos (useDebounce, useMediaQuery)
├── config/
│   └── env.ts                    # só variáveis públicas; NUNCA segredos
├── utils/
└── assets/
```

### Rotas por papel (mesmo sistema)

```
/login                      # público
/                           # home pública
/abrir-chamado              # público (cliente/visitante) — precisa rate-limit
/sucesso                    # público

→ logado (AppShell, menu varia por papel)
/admin/...                  # admin: dashboard, clientes, chamados, kanban, orçamentos, OS, técnicos, relatórios, configurações
/operador/...               # operador: fila de triagem, orçamentos, atribuição
/tecnico/...                # técnico: meus chamados, atendimentos, relatórios
/minha-area/...             # cliente: meus chamados, aprovar orçamento, avaliar
```

> O menu lateral atual (`AdminDashboardLayout`) vira um **AppShell genérico** que recebe a lista de itens de navegação calculada pelo papel logado. A sidebar, header e o `<Outlet/>` não mudam.

---

## 4. Backend (NestJS) — estrutura modular

```
src/
├── main.ts
├── app.module.ts
│
├── common/                        # infraestrutura transversal
│   ├── decorators/                # @Roles(), @CurrentUser()
│   ├── guards/                    # JwtAuthGuard, RolesGuard, OwnershipGuard, ThrottleGuard
│   ├── interceptors/              # LoggingInterceptor, TransformInterceptor
│   ├── filters/                   # HttpExceptionFilter (resposta de erro padronizada)
│   ├── pipes/                     # validação global (whitelist)
│   └── constants/
│
├── config/                        # ConfigModule + validação de variáveis de ambiente
│
├── database/
│   ├── migrations/                # geradas a partir do SQL do Supabase (fonte do schema)
│   ├── seeds/
│   └── data-source.ts
│
├── modules/                       # um módulo por agregado do negócio
│   ├── auth/
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts     # POST /auth/login, /refresh, /logout
│   │   ├── auth.service.ts
│   │   ├── strategies/            # JwtStrategy, RefreshTokenStrategy
│   │   └── dto/
│   ├── users/                     # utilizadores + perfis
│   ├── roles/                     # RBAC: papéis e permissões
│   ├── clientes/
│   ├── chamados/                  # ← exemplo detalhado abaixo
│   ├── atendimentos/
│   ├── orcamentos/
│   ├── ordens-servico/
│   ├── relatorios/
│   ├── anexos/                    # upload + armazenamento seguro
│   └── auditoria/                 # trilha de acesso a dados sensíveis
│
└── shared/                        # domínio puro / value objects
```

### Anatomia de um módulo (Clean Architecture em camadas)

```
chamados/
├── chamados.module.ts
├── chamados.controller.ts    # REST: recebe DTO, aplica guards @Roles(), delega ao service
├── chamados.service.ts       # orquestra casos de uso (sem regra espalhada)
├── dto/                      # entrada validada (class-validator)
│   ├── criar-chamado.dto.ts
│   ├── atualizar-chamado.dto.ts
│   └── filtrar-chamado.dto.ts
├── entities/                 # mapeamento ORM (Prisma/TypeORM)
├── repositories/             # acesso a dados (sempre escopado por perfil/empresa)
├── use-cases/                # regras de negócio: triar(), atribuir(), concluir()
└── presenters/               # saída para o cliente — nunca a entidade crua
```

> Regras como "cliente só vê os próprios chamados", "observações internas nunca vão para o cliente", "estado final precisa de relatório" vivem nos **use-cases** e são reforçadas no banco com **constraints** (nunca só no front).

---

## 5. Segurança de dados — diagnóstico e plano

### 5.1 Problemas graves encontrados hoje

| Achado | Risco | Correção |
|---|---|---|
| 🔴 `.env` com `SUPABASE_SECRET_KEY` **commitado e pushado no GitHub** | Chave secreta vazada = acesso total ao banco | Revogar/rotacionar a chave no painel Supabase **agora**; adicionar `.env` ao `.gitignore`; `git rm --cached .env`; remover chave do histórico (ou tratar via GitHub secret scanning) |
| 🔴 Sem autenticação no front — "chamado" é salvo em `localStorage` | Dados do solicitante ficam no navegador; sem sessão, sem controlo de acesso | Substituir por login real (JWT + refresh) e consumo da API NestJS; `localStorage` apenas para cache não-sensível |
| 🔴 Rotas `/admin/*` acessíveis por URL sem qualquer guarda | Qualquer pessoa abre o painel | `ProtectedRoutes` no front **e** `JwtAuthGuard` + `RolesGuard` no backend — o servidor é quem manda |
| 🔴 Sem autorização por papel | Qualquer usuário lista/edita tudo | RBAC por permissões + verificação de propriedade (IDOR) em cada query |
| 🔴 Migration do Supabase **sem políticas RLS** | A `SUPABASE_PUBLISH_KEY` (anon) consegue ler o que quiser | No NestJS, o isolamento vira regra obrigatória nos repositories; se ficar no Supabase, criar políticas RLS |
| 🟡 Formulário público de abertura de chamado sem limite | Spam e sobrecarga (DDoS barato) | Rate-limit por IP/sessão (`@nestjs/throttler`) |

### 5.2 Camadas de segurança para o NestJS

1. **Autenticação**
   - JWT de acesso curto (15–30 min) + refresh token em **cookie httpOnly**.
   - Senhas com **argon2/bcrypt** (cost alto) — nunca MD5/SHA1, nunca texto puro.
   - Lockout por tentativas falhas + `@Throttle()` no `/auth/login`.
   - **2FA** obrigatório para Admin e recomendado para Operador.
   - Logout que revoga o refresh token; permitir "terminar sessões noutros dispositivos".

2. **Autorização (RBAC + ownership)**
   - Guard global: `JwtAuthGuard` em tudo, `@Public()` apenas para rotas realmente públicas.
   - Permissões por ação (ex.: `CHAMADO:ATRIBUIR`, `ORCAMENTO:APROVAR`), não só por papel.
   - **OwnershipGuard / TenantGuard**: o erro mais comum em sistemas multi-papel é o **IDOR** — confirmar que `chamado.cliente_id === usuario.perfil.cliente.id` antes de retornar qualquer recurso.

3. **Validação**
   - `ValidationPipe` global com `whitelist: true` e `forbidNonWhitelisted: true`.
   - Um DTO por ação; nunca aceitar "objeto extra" do cliente.
   - Validação de UUID, enums, tamanhos, datas.

4. **Isolamento e privacidade de dados**
   - `observacoes_internas`, dados de contacto e histórico **nunca** voltam na resposta do cliente → presenter/`@Exclude()` próprio por papel.
   - Nunca serializar a entidade crua do ORM na resposta HTTP.

5. **Segredos**
   - Variáveis de ambiente validadas no arranque (zod/JOI); `.env` fora do git (`.env.example` commitado).
   - Chaves de assinatura JWT rotacionadas; sem segredos em código, logs ou front.

6. **Segurança HTTP**
   - `helmet` (headers), CORS restrito à origem da app, HSTS e **TLS obrigatório** em produção.
   - CSP no front para mitigar XSS.

7. **Rate limiting**
   - Global e específico: login, upload de anexos e o endpoint público de abrir chamado.

8. **Uploads de anexos**
   - Validar **magic bytes** (não confiar só na extensão), limite de tamanho, nome aleatório no storage, servidos via URL assinada com expiração.
   - Sem ficheiros executáveis; idealmente scan com ClamAV.

9. **Prevenção de injeção**
   - ORM com parâmetros (Prisma/TypeORM) — nunca concatenar query.
   - Inputs de descrição tratados como texto e escapados na renderização (React já escapa por padrão).

10. **Auditoria**
    - Manter o conceito do `chamado_historico` (criado/alterado, autor, antes/depois) — já existe no schema.
    - Adicionar trilha de **acesso a dados sensíveis** e de ações de Admin (quem mudou o quê).
    - Logs estruturados sem dados pessoais e sem segredos.

11. **Banco de dados**
    - Utilizador da aplicação com **privilégio mínimo** (sem DDL em produção; migrations só em deploy controlado).
    - Conexão com TLS; backups automáticos com **restauro testado**.
    - Constraints e triggers de integridade que hoje vivem no SQL do Supabase **continuam no banco** como segunda linha de defesa.

12. **Disponibilidade/monitorização**
    - Health checks (`@nestjs/terminus`), alertas de erro, limites de payload (`body-parser`).

---

## 6. Migração Supabase → NestJS (checklist)

1. **Antes de tudo:** rotacionar/revogar as chaves do Supabase (a secret já esteve no GitHub).
2. Exportar dados e usar o `supabase/migrations/20260528_0001_uondo_desk_mvp.sql` como **base do schema** (tabelas, enumerações, triggers, sequências de código `UONDO-CH-xxxx/ano`).
3. `nest new api` (ou `apps/api`) + Prisma/TypeORM.
4. Gerar migrations a partir do SQL; criar seeds para os catálogos (prioridades, estados, tipos de serviço, etc.).
5. Mover lógica de negócio dos triggers para **use-cases** do NestJS, mantendo constraints no banco.
6. Implementar autenticação própria (JWT + refresh) substituindo o Supabase Auth.
7. Criar endpoints REST com DTOs; o front passa a chamar a API real via `services/http.ts` (axios).
8. Remover a dependência de `localStorage` para dados sensíveis.
9. Implementar os guards de papel e a matriz de permissões do item 4 antes de liberar qualquer endpoint.

---

## 7. Regras de ouro para os papéis no mesmo sistema

- **Um login, um shell** — o menu é calculado por papel; a rota de "casa" (`/`) muda após login.
- **O front nunca decide segurança** — esconder botões por papel é UX; a permissão é sempre validada no servidor.
- **Escopo por default** — toda query de lista/detalhe filtra por `perfil_id`/`empresa_id` do utilizador autenticado.
- **Campos internos por papel** — um único recurso pode ter apresentações diferentes (cliente vê `X`, técnico vê `X + Y`).
- **Clean Architecture** — regra de negócio no use-case, HTTP na controller, dados no repository, UI no front. Cada camada troca por contratos (DTOs), não por objetos concretos.
