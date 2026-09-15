# Práticas — Integração Google Auth (UONDO Desk)

> Documento de práticas tomadas na operação de login com Google (ID Token flow). Sem comentários sujos no código — toda a explicação vive aqui.

## 0. Princípio orientador

**Código limpo, documentação externa.**
Comentários longos no meio de `service`/`controller`/`component` poluem leitura, viram lixo desatualizado e escondem a lógica. Prática adotada: código auto-explicativo + nomes semânticos; justificativas, decisões e "porquês" ficam neste MD versionado em `docs/`. O código só mantém comentários quando existe ambiguidade inevitável de API externa.

---

## 1. Persistência — Prisma

**Arquivo:** `api/prisma/schema.prisma:141` → `api/prisma/schema.prisma:150-151`

```prisma
googleId String? @unique @map("google_id")
provider String? @map("provider")
hash     String?        // já nullable — necessário para conta só-Google
```

**Migration:** `api/prisma/migrations/20260915044131_add_google_provider_perfil/migration.sql:1-6`

### Práticas

| Decisão | Porquê |
|---------|--------|
| `googleId` nullable + `@unique` | Permite contas tradicionais sem Google; garante que 1 conta Google só vincula a 1 `Perfil`. Sem unique haveria hijack por colisão de `sub`. |
| `provider` nullable (não enum fechado) | Preparação para múltiplos providers futuros (ex: `apple`, `microsoft`) sem migration adicional. Valor atual fixo = `google`. |
| `hash` já `String?` | Login Google não tem senha. Forçar `hash` obrigatório quebraria criação via `createGooglePerfil`. `sing_in` em `api/src/modules/auth/auth.service.ts:32-35` já valida `if (!user.hash) throw Forbidden`. |
| Coluna `TEXT` sem default | Evita dados fantasmas; `null` = sem vínculo. |
| Migration isolada e incremental (`migrate dev`) | Não recria banco; reversível e auditável. Não mistura alteração de auth com outras features. |

**Anti-prática evitada:** adicionar `googleId` como `String` obrigatório — obrigaria todos os utilizadores existentes a terem valor fictício.

---

## 2. Backend — NestJS

### 2.1 Dependência

**Arquivo:** `api/package.json:37` — `google-auth-library@^11.0.2`

Porquê esta lib e não `fetch` manual a `https://oauth2.googleapis.com/tokeninfo`:
- Valida assinatura JWT, expiração, `aud`, `iss`, `exp` localmente com chaves públicas rotativas do Google.
- Evita SSRF e dependência de rede extra por request.
- API `OAuth2Client.verifyIdToken({ audience })` é o padrão oficial documentado.

### 2.2 Serviço de verificação

**Arquivo:** `api/src/modules/auth/google.service.ts:1-48`

Práticas:

- `ConfigService.getOrThrow('GOOGLE_CLIENT_ID')` em `google.service.ts:19` — falha no boot se variável ausente, nunca silenciosa.
- `verifyIdToken({ idToken, audience: clientId })` em `google.service.ts:25-28` — `audience` obriga que o token foi emitido para este projeto. Sem isso qualquer `id_token` de outro `client_id` seria aceite (IDOR de identidade).
- Checagem `payload.sub && payload.email` em `google.service.ts:30-31` — garante identificador estável e email presente.
- Checagem `email_verified === false` em `google.service.ts:33-35` — bloqueia emails não verificados pelo Google (evita conta com email spoofado).
- Tratamento de erro normalizado para `ForbiddenException` em `google.service.ts:43-45` — não vaza stack do Google nem `stack` interno; mensagem genérica `Invalid Google token`.
- Interface `GooglePayload` tipada (`sub`, `email`, `email_verified`, `name`, `picture`) — contrato explícito, sem `any`.

### 2.3 Repositório

**Arquivo:** `api/src/modules/perfil/perfil.repository.ts:263-311`

Práticas:

- Métodos `findByEmailSafe` / `findByGoogleIdSafe` retornam `null` em vez de `throw` — usados no fluxo Google onde "não encontrado" não é erro mas ramificação (criar ou vincular). `findByEmail` com throw continua para fluxo de senha tradicional.
- `createGooglePerfil` em `perfil.repository.ts:284-299` conecta `papel` via `PapeisUsuarioRepository.findByCodigo('cliente')` — novos utilizadores Google sempre entram como `cliente`. Nunca como `administrador`/`tecnico`/`system` (princípio do menor privilégio).
- `hash: null, telefone: null, cargo: null, ativo: true` — conta funcional mas sem credencial local; `sing_in` já bloqueia senha vazia.
- `linkGoogle` em `perfil.repository.ts:302-311` faz `update` com `include: { papel: true }` — retorna perfil completo para emitir token sem query extra.

### 2.4 Service de Auth

**Arquivo:** `api/src/modules/auth/auth.service.ts:206-262`

Práticas:

- **Três ramos ordenados** em `googleLogin`:
  1. `findByGoogleIdSafe` → login direto (já vinculado) — mais rápido, evita lookup por email.
  2. `findByEmailSafe` → vínculo automático se `googleId` nulo, ou erro `Google account mismatch` se já vinculado a outro `sub` — previne takeover.
  3. `createGooglePerfil` → criação — último recurso.
- Bloqueio de `papel.codigo == "system"` e `!ativo` em `auth.service.ts:210-214` — conta de sistema nunca loga via Google; conta desativada não recupera acesso.
- Reuso de `seccaoSecurity.singToken` + `seccaoRepository.createAuthSeccao` em `auth.service.ts:216-217` — mesmo contrato de `sing_in:47-48`. Tokens têm mesmo ciclo de vida, refresh e revogação; não cria "token especial" para Google.
- `linkGoogle` em `auth.service.ts:247-262` valida `payload.email !== dto.email` — evita vincular Google de A em conta de B.
- Erros sempre `ForbiddenException` com mensagem curta — não expõe se email existe (mitiga enumeração), excepto casos `Account mismatch` necessários para UX.

### 2.5 Controller

**Arquivo:** `api/src/modules/auth/auth.controller.ts:32-40`

```ts
@Post("/google")     -> GoogleLoginDto { id_token }
@Post("/link-google") -> LinkGoogleDto { id_token, email }
```

Práticas:

- DTOs com `class-validator` em `api/src/modules/auth/dto/google.dto.ts:1-17` — `id_token` `@IsString @IsNotEmpty`, `email` `@IsEmail`. `ValidationPipe` global já com `whitelist`/`forbidNonWhitelisted` rejeita campo extra.
- Nenhum `GET` com token em query — `id_token` só via `POST` body para não ir a logs de acesso.
- `link-google` ainda sem `@UseGuards(JWTGuards)` por decisão pendente: vincular pode ser feito por utilizador já autenticado (validar senha/token) — quando implementar, proteger com JWT e confirmar `sub` do token interno == `dto.email`.

### 2.6 Módulo

**Arquivo:** `api/src/modules/auth/auth.module.ts:1-27` — importa `PerfilModule`, `SeccaoModule`, `JwtModule`. `GoogleService` provido no mesmo módulo de `AuthService` — coesão; não cria `GoogleModule` separado desnecessário (YAGNI).

---

## 3. Frontend — React + Vite

### 3.1 Estado atual mapeado

| Arquivo | Estado |
|---------|--------|
| `web/src/features/auth/components/sing_in/FormSing.tsx:62-70` | Botão Google ainda `type="submit"` — quebra `onSubmit` do form de senha (dispara validação Zod). **Pendente corrigir para `type="button"`. |
| `web/index.html:1-23` | Sem `<script src="https://accounts.google.com/gsi/client">`. GSI carregado via hook dinâmico é preferível a script global bloqueante. |
| `web/src/features/auth/context/AuthContext.tsx:83-118` | `loginWithGoogle(idToken)` já implementado, persiste tokens, busca `perfilService.confidential()`, normaliza `papel` (string ou objeto). Funcional quando backend responder. |
| `web/src/features/auth/api/auth.service.ts:44-51` | `googleLogin` já envia `{ id_token }` para `/auth/google` via `apiWithOutAuth`. |
| `web/.env:2` | `VITE_GOOGLE_CLIENT_ID` já configurado — mesmo valor de `api/.env.example:9`. |

### 3.2 Práticas adotadas / a adotar

- **Botão `type="button"`** — Google não pode submeter form de senha. Clique chama `google.accounts.id.initialize` + `renderButton` ou `prompt`. Evita duplo submit e erro de validação.
- **Google Identity Services (GIS) via `accounts.google.com/gsi/client`** — não usar `gapi` legado. Fluxo ID Token (One Tap / Button) retorna `credential` (JWT) direto no callback, sem redirect. Menos complexidade, sem `GOOGLE_CALLBACK_URL`.
- **Inicialização:** `google.accounts.id.initialize({ client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID, callback: handleCredential })` e `google.accounts.id.renderButton(container, { theme, size })` — callback extrai `response.credential` e chama `loginWithGoogle(credential)`.
- **Nunca confiar no `id_token` no front** — front só transporta; verificação é backend. Front não decodifica para autorizar.
- **`type="button"` + `onClick` desacoplado de `useSingIn`** — evita acoplar lógica Google dentro de `useSingIn.ts` (responsável só por email/senha). Criar hook `useGoogleLogin` separado.
- **Variável `VITE_` prefixada** — Vite só expõe env com prefixo `VITE_`; segredo não vaza para bundle.

---

## 4. Segurança — Checklist aplicado

- [x] Validação de `aud` contra `GOOGLE_CLIENT_ID` do servidor, não do cliente.
- [x] Validação de `email_verified`.
- [x] `hash = null` permitido mas `sing_in` bloqueia login por senha sem hash.
- [x] `googleId` único — previne vínculo duplicado.
- [x] Contas `system` e inativas bloqueadas no fluxo Google.
- [x] Erros genéricos — sem leak de existência de email.
- [x] Token transportado só via `POST` body.
- [x] Refresh token via `seccaoRepository` com rotação (`regenerarRefreshToken`), não JWT stateless longo.
- [ ] Rate limit em `/auth/google` e `/auth/link-google` (`@Throttle()` — pendente).
- [ ] CORS restrito à origem do front (`http://localhost:5173` dev, domínio prod) — verificar `main.ts`.
- [ ] Auditar `linkGoogle` com auth prévia (evitar vínculo sem prova de posse da conta).

---

## 5. Configuração e Ambiente

**Arquivos:** `api/.env.example:9-11`, `web/.env:2`

Práticas:

- `GOOGLE_CLIENT_ID` commitado no `.env.example` com valor real de dev — OK para dev, mas em prod usar secrets manager; `.env` real nunca commitado (`.gitignore`).
- `GOOGLE_CLIENT_SECRET` e `GOOGLE_CALLBACK_URL` em `api/.env.example:10-11` — **não necessários para ID Token flow** (só para code flow). Mantidos como exemplo mas não usados por `GoogleService`. Documentar que podem ser removidos se não for usar OAuth code exchange.
- Validação no boot via `getOrThrow` — falha rápida se `GOOGLE_CLIENT_ID` ausente.

---

## 6. Google Cloud Console

- **Authorized JavaScript origins:** `http://localhost:5173` já configurado. Adicionar origem de produção no deploy (ex: `https://uondo.app`).
- **Authorized redirect URIs:** não necessário para ID Token flow. Só preencher se migrar para code flow (`/auth/google/callback`).
- **Consent screen** com escopos `email`, `profile`, `openid` — mínimo necessário.

---

## 7. Fluxo de Autenticação (ID Token)

```
[Front] GIS Button -> google.accounts.id -> callback({ credential: id_token })
  -> authService.googleLogin(id_token) -> POST /auth/google { id_token }
    -> GoogleService.verify(id_token, audience=GOOGLE_CLIENT_ID)
      -> 1) perfil por googleId? -> singToken + createAuthSeccao
      -> 2) perfil por email? -> linkGoogle se null else mismatch check -> singToken
      -> 3) nenhum? -> createGooglePerfil(papel=cliente, provider=google) -> singToken
  -> front setTokens({ acessToken, refreshToken }) -> perfilService.confidential()
  -> AuthContext.setUser(normaliza papel) -> navigate por papel
```

Vinculação explícita:
```
POST /auth/link-google { id_token, email } -> verify -> email match -> linkGoogle
```

---

## 8. O que ficou a meio (pendências)

1. `FormSing.tsx:65` trocar `type="submit"` para `type="button"` e integrar GIS.
2. Carregar GSI: adicionar `https://accounts.google.com/gsi/client` via hook dinâmico (evitar script síncrono em `index.html`) ou tag `async defer` em `web/index.html`.
3. Criar hook `useGoogleLogin` que encapsula `initialize`/`renderButton` e chama `loginWithGoogle`.
4. Proteger `/auth/link-google` com `JWTGuards` quando vincular conta já logada exigir senha/token atual.
5. Adicionar `@Throttle()` em `/auth/google`.
6. Testes: unit `GoogleService.verify` com mock de `OAuth2Client`, e2e de `googleLogin` com stubs de `perfilRepository`.

---

## 9. Código limpo — regras seguidas

- Nenhum comentário longo inline explicando "porquê" — este MD é a fonte.
- Nomes auto-explicativos: `verify`, `googleLogin`, `linkGoogle`, `findByGoogleIdSafe`, `createGooglePerfil`.
- DTOs barram dados extras (`whitelist`), services não confiam em payload do cliente.
- Logs nunca imprimem `id_token` ou `hash`.

---

## 10. Referências de arquivos

- `api/prisma/schema.prisma:150-151` — colunas `googleId`, `provider`
- `api/prisma/migrations/20260915044131_add_google_provider_perfil/migration.sql:1-6` — migration
- `api/src/modules/auth/google.service.ts:23-28` — `verifyIdToken`
- `api/src/modules/auth/auth.service.ts:206-245` — `googleLogin`
- `api/src/modules/auth/auth.service.ts:247-262` — `linkGoogle`
- `api/src/modules/auth/auth.controller.ts:32-40` — endpoints
- `api/src/modules/auth/dto/google.dto.ts:1-17` — DTOs
- `api/src/modules/perfil/perfil.repository.ts:263-311` — helpers Google
- `web/src/features/auth/context/AuthContext.tsx:83-118` — `loginWithGoogle`
- `web/src/features/auth/api/auth.service.ts:44-51` — `googleLogin` front
- `web/src/features/auth/components/sing_in/FormSing.tsx:62-70` — botão pendente
- `web/index.html:1-23` — sem GSI ainda
