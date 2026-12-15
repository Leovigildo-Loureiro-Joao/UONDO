# UONDO API — Próximos Passos

> Roadmap técnico pós-alinhamento Front↔Back (Google Auth, lead→conta, `/acompanhar`). Sem comentários sujos no código — decisões aqui.

## 0. Estado atual (baseline)

Baseado em `api/src/app.module.ts:1` e `docs/UONDO - Arquitetura, Estrutura e Segurança.md:1`:
- Auth completo: `POST /auth/sing_in`, `/sing_up`, `/google`, `/link-google`, `/refresh` (`api/src/modules/auth/auth.service.ts:32`), `JWTGuards` + `SeccaoSecurity`, `GoogleService.verifyIdToken({audience})`
- Domínio: `chamados`, `clientes` (lead), `tipos_clientes`, `papeis_usuario`, `seccao`, `audit_logs`, `atendimentos`, `orcamento`, `ordem_servico`, `perfil`
- Infra: `Prisma` + `Postgres (Supabase 54322)`, `Swagger` em `api/src/main.ts:32` (`/api/docs`), `ValidationPipe {whitelist:true, transform:true}`

---

## 1. Imediato — Estabilização (1-2 semanas) — `P0`

| # | Tarefa | Arquivo(s) | Porquê | Critério de aceite |
|---|--------|------------|--------|-------------------|
| 1.1 | `ValidationPipe` estrito | `api/src/main.ts:9` | Evita `forbidNonWhitelisted` falso-negativo; bloqueia payloads sujos | `whitelist:true, forbidNonWhitelisted:true, transform:true` + DTOs com `@Is*` cobrem todos os controllers |
| 1.2 | Security headers + CORS prod | `api/src/main.ts:11` | `helmet`, CORS restrict por env | `helmet()` ativo; `origin` = `FRONTEND_URL` (`http://localhost:5173` dev + domínio prod) |
| 1.3 | Rate-limit | `api/src/modules/auth/auth.controller.ts:11` | Brute-force em `/sing_in`, `/google`, `/abrir_chamado` | `@Throttler` global + `@Throttle(5,60)` nesses POSTs |
| 1.4 | Migrations prod | `api/prisma/migrations/20260915044131_add_google_provider_perfil/migration.sql:1` | `googleId` ainda só local | `npx prisma migrate deploy` + `prisma generate` no pipeline |
| 1.5 | Env validation no boot | `api/src/main.ts:7` | Falha silenciosa com `GOOGLE_CLIENT_ID` vazio | `zod`/`Joi` em `ConfigModule.forRoot({ validationSchema })` com `GOOGLE_CLIENT_ID`, `JWT_SECRET`, `DATABASE_URL` obrigatórios |
| 1.6 | Reinício limpo | `api/src/modules/defaults/defaults.service.ts:34` | Seeding `Inicializing()` síncrono pode correr antes do DB pronto | Tornar `async` + `await` cada `InitializingDefaultsValues()` |

## 2. Curto prazo — Fechar domínio core (2-6 semanas) — `P1`

| # | Tarefa | Detalhe |
|---|--------|---------|
| 2.1 | **Chamado lifecycle** | Finalizar `triar` (`PUT /chamados/:id/triar`), `update` (`PUT /:id`), `delete`, transições de `ChamadoEstado` (`ordem 1→2`) com `ChamadoHistorico` e `audit_logs` — já tem `chamados.service.ts:45` |
| 2.2 | **Anexos** | `chamado-anexos` já faz `fetch` direto para `VITE_API_URL` (`chamado.service.ts:38`) — mover para `SupabaseModule` com `multer`, validação magic-bytes, limite 10MB, URL assinada expiração 15min |
| 2.3 | **Orçamento/Ordem/Atendimento** | Completar `OrcamentoModule`, `AtendimentosModule`, `OrdensServico` com `statusOrcamentos`, `statusOrdensServico` + presenters por papel (cliente não vê `observacoesInternas`) |
| 2.4 | **RBAC fino** | `JWTGuards` + `RolesGuard` (`@Roles('administrador','operador')`) + `OwnershipGuard` para `cliente só vê os seus` (`chamados.repository.ts:109 findByClienteEmail`) — aplicar em `GET /chamados/meus`, `GET /chamados/:id`, `PUT /:id` |
| 2.5 | **Lead → Cliente linkage** | Já feito `vincularLeadSeExistir` (`auth.service.ts:283`) — adicionar `GET /clientes/me` e `PATCH /clientes/me` para lead completar `localizacao`/`tipoCliente` faltantes após signup |
| 2.6 | **Paginação + filtros** | `GET /chamados/all` `findAll()` sem `take/skip` → adicionar `?page&limit&estado&prioridade` com índices `idx_chamados_painel` (`schema.prisma:241`) |

## 3. Médio prazo — Qualidade e escala (6-12 semanas) — `P2`

| # | Tarefa | Detalhe |
|---|--------|---------|
| 3.1 | **Testes** | Unit `GoogleService.verify` mock `OAuth2Client`, `AuthService.googleLogin` 3 ramos; E2E `POST /auth/google` e `POST /clientes/lead/:email` com `pactum`/`supertest` — alvo `>80%` em `auth`, `chamados` |
| 3.2 | **Observabilidade** | `LoggingInterceptor`, `HttpExceptionFilter` padronizado, `health` (`@nestjs/terminus` em `/health`), métricas Prometheus |
| 3.3 | **Auth hardening** | Refresh em cookie `httpOnly` + rotação (`seccao.repository.ts:147 regenerarRefreshToken`), `logout` revoga `seccao`, `POST /auth/password-reset` (email token 15min) |
| 3.4 | **Jobs/Notificações** | `BullMQ` + `mailer` para: chamado criado/triado/concluído, orçamento enviado/aprovado — respeitar LGPD, sem dados sensíveis no assunto |
| 3.5 | **Docs/Contracts** | Exportar `packages/contracts` (DTOs compartilhados) ou `openapi.json` gerado do Swagger para `web` tipar `apiWithOutAuth<T>` |

## 4. Backlog — Pós-MVP

- 2FA para `administrador`/`operador` (TOTP)
- Upload com ClamAV scan
- Multi-tenant por `empresaId` se UONDO escalar para franquias
- Cache Redis para `GET /tipos-clientes/all/*` e `GET /chamados/meus` (TTL 30s)
- CI/CD: `GitHub Actions` → `lint` → `test` → `migrate deploy` → `docker build` → deploy

---

## 5. Checklist de “pronto para avançar”

- [ ] `npm run build` passa (`nest build` sem erros) — hoje já passa, `tsc` do `web` tem dívida mas `vite build` ok `1532 modules`
- [ ] `npx prisma migrate deploy` + `prisma generate` no CI
- [ ] `.env.example` com `GOOGLE_CLIENT_ID`, `JWT_SECRET`, `FRONTEND_URL` + `.env` fora do git
- [ ] Swagger `/api/docs` com `Bearer JWT_AUTH` e `PROVISORY_AUTH` testáveis
- [ ] Manual QA: lead abre chamado → tenta login → redireciona `LEAD_NO_ACCOUNT` → cria senha (1 passo) → login → `/acompanhar` lista `meus` → `triar` como operador

## 6. Próximo comando sugerido

```bash
# api/
npx prisma migrate dev --name add_lead_link_check
npm run test
npm run start:dev
# em prod
npx prisma migrate deploy && nest build && node dist/main.js
```
