# Manual de Erros, Correções e Boas Práticas — UONDO Desk

> Para que os mesmos erros não voltem. Cada secção explica:
> **o que estava errado → por que era erro → como foi corrigido →
> como aplicar bem → o que evitar.**
>
> Estado: erros 1–5 corrigidos · erros 6+ pendentes (com medida recomendada).

---

## ERRO 1 — `useCallback` com dependências erradas (loop infinito)

**Onde:** `web/src/features/chamados/hooks/useDefaults.ts` + `TableChamados.tsx`

**Código errado:**
```ts
const defaults = useCallback(async () => {
  setStatusUses(await catalogoService.getDefaultChamadoEstado())
  // ... 3 sets iguais
}, [statuses, prioridades, servicos, categorias]) // ❌ os próprios estados

useEffect(() => { defaults() }, [defaults]) // ❌ re-dispara a cada render
```

**Por que era erro:**
`useCallback` devolve uma função NOVA sempre que uma dependência muda.
Como as dependências eram os estados que a própria função alterava
(`setStatusUses` muda `statuses` → `defaults` é recriada → `useEffect`
vê `defaults` diferente → corre outra vez → 4× `GET /default/*` em ciclo).
Isto fazia a página parecer "em refresh permanente" e enchia a rede de pedidos.

**Como foi corrigido:**
```ts
let defaultsCache = null       // partilhado entre montagens
let defaultsInflight = null    // dedup: 2 componentes = 1 só pedido

const defaults = useCallback(async () => {
  const cached = await fetchDefaults() // Promise.all das 4 chamadas
  setStatusUses(cached.statuses)
  // ...
}, []) // ✅ estável: nunca muda, o useEffect corre 1×
```

**Como aplicar bem:**
1. Pergunta sempre: "esta função USA este valor dentro dela?" Só isso vai para as deps.
   `setState` do React é estável — nunca precisa estar nas deps.
2. Se a função só faz `fetch` + `set`, as deps são `[]`.
3. Se usa uma prop/estado (ex.: `userId`), esse valor VAI para as deps — e o
   `useEffect` que a chama re-corre quando ele muda (isso é correto, não é loop).
4. Caro + repetido em vários sítios → cache de módulo + `Promise.all` +
   promise "inflight" partilhada.

**O que evitar:**
- ❌ `useCallback(fn, [a])` onde `fn` faz `setA(...)` — loop garantido.
- ❌ `useEffect(() => fn(), [fn])` com `fn` instável — o efeito nunca estabiliza.
- ❌ 4× `await` sequenciais quando podiam ser 1× `Promise.all`.
- ❌ `useMemo(() => { ...mutações... })` usado como `useEffect`
  (era o caso de `StatsChamado.tsx` — `useMemo` tem de ser puro e retornar valor).

---

## ERRO 2 — Refresh de sessão em loop (auth)

Eram **5 sub-erros encadeados**. Cada um sozinho já era mau; juntos travavam o login.

### 2a. Refresh disparado por substring `"taken"`

**Onde:** `services/connerct.ts` — `apiWithAuth`
```ts
if (body.includes("taken") || response.status === 401) // ❌
```
Qualquer mensagem com "taken" ("mistaken", "overtaken"…) disparava refresh,
mesmo em erros 400/500 normais. E sem limite de tentativas nem flag `_retry`.

**Correção:** só em `401`, só 1 retry, só com refresh token válido:
```ts
const canRetry = options?._retry !== false && response.status === 401 && !!getRefreshToken()
```

**Evitar:** ❌ adivinhar o tipo de erro por texto da mensagem. Usar sempre
`response.status`.

### 2b. Body lido duas vezes (`Body already used`)

```ts
const res = response.json()   // 1ª leitura
const body = await response.text() // ❌ 2ª leitura — lança sempre
```
Um `Response` só se lê UMA vez. A correção lê uma vez (`await response.text()`)
e faz `JSON.parse` em memória.

**Evitar:** ❌ chamar `.json()` e `.text()` no mesmo `response`.
Regra: 1 response = 1 leitura. Precisas de duas formas? Lê `text()` e deriva.

### 2c. `clearTokens()` que precisava de 2 chamadas

A versão antiga usava uma flag `"refresh"` em `localStorage` e só limpava à
2ª chamada — o 1.º `401` nunca terminava a sessão, o app ficava "a meio".

**Correção:** limpeza atómica — `removeItem` dos 3 tokens de uma vez, sem flags.

**Evitar:** ❌ estado de máquina escondido em `localStorage` para controlar fluxo.
Limpeza tem de ser total e imediata.

### 2d. Recursão `authService.refresh → apiWithAuth → refresh`

`auth.service.refresh()` chamava `apiWithAuth('/auth/refresh')`, que em `401`
chamava `refresh()` interno, que chamava `apiWithAuth`… sem trava.

**Correção:** `refreshTokens()` usa `fetch` cru (nunca `apiWithAuth`) e
`authService.refresh()` delega nele. Regra: **a função que renova o token
nunca pode passar pelo interceptor que renova o token.**

### 2e. `AuthContext.refresh` + `ProtectedRoute` em loop

- `refresh()` fazia `setLoading(true)` → re-render de TODA a árvore →
  `ProtectedRoute` via `user/isAuthenticated` mudar → chamava `refresh()` outra vez.
- `verifyAcess()` fazia `setLoading(res)` com `res: boolean` — corrompia o
  `loading` global e prendia o guard no spinner de 8s.
- `ProtectedRoute` tinha `refresh()` dentro do efeito com deps
  `[user, user?.papel, isAuthenticated]` (nota: `user?.papel` duplica `user`).

**Correções:**
- `refresh()` já não toca em `loading`; tem guarda de concorrência
  (`refreshInflight`) e em erro limpa tudo e lança — o guard redireciona 1×.
- `verifyAcess()` só retorna o booleano, sem `setLoading`.
- Guard: 1 tentativa por montagem (`refreshAttempted = useRef(false)`),
  espera `initializing/loading` antes de decidir, `refresh` nas deps.
- `isAuthenticated` continua `!!user && !!getAccessToken()`.

**Evitar:** ❌ efeitos que chamam funções que alteram as suas próprias
dependências. ❌ usar `loading` global para dois significados.
❌ `user?.papel` nas deps quando `user` já lá está.

---

## ERRO 3 — Paginação falsa + tabela pesada

**Onde:** `TableChamados.tsx`

1. **Sem `slice`:** `Mostrando {filtrados.length} de {chamados.length}` mas renderiza
   TODAS as linhas; botões Anterior/Próximo sempre em "1", sem função.
   Com 500 chamados, são 500 `<motion.tr>` animados (`delay: index*0.03` —
   a última linha anima 15s depois!) cada um com `whileHover`.
2. **Colunas do content não batiam com o tipo:** `admin.ts` usava
   `cliente, servico, status, responsavel, dataCriacao, valor` mas `ChamadoAll`
   tem `nome, tipoServico, estado, tecnicoResponsavel, dataEnvio, orcamento` —
   o sort fazia `a[campo]` = `undefined`.
3. **Body hardcoded:** só o header usava `content.column`; o corpo ignorava o content.

**Correções aplicadas:** colunas alinhadas com `keyof ChamadoAll`
(ver `docs/MAPA_CONTENTS.md`), tipo `TableColumn.campo` agora é
`keyof ChamadoAll | 'acoes'` (o tsc apanha nomes inventados),
`cliente.ts`/`tecnico.ts` completados (estavam só com `header` → tabela vazia),
`viewContent()` via mapa com fallback (nunca `undefined`).

**Pendente:** paginação real (`slice(page*limit, ...)` + botões funcionais),
trocar `motion.tr` por `tr` + CSS, `lazy` nos modais. Medida:
```tsx
const pageRows = useMemo(() =>
  chamadosFiltrados.slice(pagina * POR_PAGINA, pagina * POR_PAGINA + POR_PAGINA),
[pagina, chamadosFiltrados])
```

**Evitar:** ❌ animar N linhas com `delay` linear. ❌ "paginação" só visual.
❌ nomes de coluna que não existem no tipo. Regra: se o tsc não valida a
coluna, a coluna vai partir em produção.

---

## ERRO 4 — Upload de vários ficheiros

**Onde:** `chamado.service.ts`, `chamado_anexos.service.ts`, `useAnexos.ts`

1. **Falha silenciosa (o pior):** `await fetch(upload)` sem ler `response.ok`.
   Erro 400/500 não caía no `catch` → navegava para `/sucesso` como se os
   anexos tivessem ido. O utilizador jurava que anexou 4 ficheiros.
2. **Fail-fast no backend:** `throw` dentro do `for` — 1 ficheiro mau (>5MB ou
   erro Supabase) abortava os restantes; os já enviados ficavam órfãos.
3. **Sem validação no cliente:** `useAnexos` sem limite → 6 ficheiros batiam no
   `FilesInterceptor('anexos', 5)` e morriam sem mensagem.
4. **Retorno cru:** o backend devolvia o record da BD (`caminhoArquivo:
   "bucket/key"`) sem signed URL → recém-enviados não pré-visualizavam.
5. **Key fraca:** só `Date.now()` — colisão no mesmo milissegundo.

**Correções:**
- Backend: `Promise.allSettled` por ficheiro → `{ uploaded, failed }`;
  só lança se TODOS falharem; key com `randomUUID()`; devolve signed URL pronto;
  remove do storage se a BD falhar (sem órfãos).
- Frontend: valida (5 ficheiros, 5MB) ANTES de criar o chamado; lê `response.ok`;
  anexa `upload: { enviados, falhas }` ao resultado; página de sucesso mostra
  caixa âmbar com os falhados; modal mostra `X enviados, Y falharam: …`.
- `useAnexos`: ignora >5MB com mensagem, trunca a 5 com aviso.

**Evitar:** ❌ `fetch` sem verificar `response.ok`. ❌ `throw` no meio de loop
de ficheiros. ❌ confiar que "o backend valida" sem validar no cliente primeiro.
Regra: upload múltiplo = resultado por ficheiro, nunca tudo-ou-nada silencioso.

---

## ERRO 5 — Contents mal aplicados

A ideia (config por papel) estava certa; a aplicação tinha 4 falhas
(detalhe por página em `docs/MAPA_CONTENTS.md`):
1. `viewContent()` lia `localStorage` direto, sem `try/catch`, sem fallback →
   `undefined` → crash em `p.content`. Agora: mapa central + `normalizePapel()`.
2. `cliente`/`tecnico` incompletos. Agora: os 4 papéis têm `header+stats+table`.
3. Colunas com nomes inventados (ver Erro 3.2).
4. Botão Editar do `ModalViewChamado` chamava setters inexistentes no ficheiro →
   crash. Agora: prop `onEdit` que o pai (`TableChamados`) fornece.

---

## PENDENTES (não corrigidos — fazer a seguir)

| # | Problema | Onde | Por que é erro | Medida |
|---|---|---|---|---|
| 6 | N+1 + `include` de 15 relações sem `take/skip` | `api/.../chamados.repository.ts:96`, `chamados.service.ts`, `mapper.ts` | 100 chamados = 200+ queries + centenas de signed URLs por pedido | Paginar (`take/skip` + `select` mínimo); detalhe full só em `GET /:id`; `aggregate(_sum)` no orçamento; cache de signed URL |
| 7 | JWT verificado 2× por pedido | guard + `verifyAsync` manual nos services | Latência + queries extra em todos os pedidos | Confiar no guard; remover `verifyAsync` dos services |
| 8 | `argon2` sem custo configurado no hot-path | `auth.service`, `seccao.repository` | Bloqueia o event-loop do Node | Configurar custo + mover o que der para fora do pedido |
| 9 | Upload em memória + sequencial | `chamado_anexos.controller/service` | 25MB RAM/pedido, lento | `diskStorage`/stream ou paralelo com limite (parcialmente mitigado no Erro 4) |
| 10 | `ensureBucket` + `createSignedUrl` por chamado | `supabase.service`, `mapper.ts` | Chamadas Supabase redundantes em cada `GET all` | `ensureBucket` 1× no boot; cache de URLs (TTL 20h) |
| 11 | `main.ts` mínimo | `api/src/main.ts` | Sem helmet/compression/throttle; CORS só localhost; erros sem formato | `helmet`, `compression`, `ThrottlerModule`, CORS por env, `ExceptionFilter` global |
| 12 | Prisma sem índices em FKs/`Seccao` | `prisma/schema` | Full scan em filtros comuns | `@@index` em `Seccao.key/perfilId`, FKs de `Chamado`, `Perfil.papelId` |
| 13 | Pool PG default | `prisma.service.ts` | `max:10` estoura com N+1; sem timeouts | `max/min/idleTimeout/statement_timeout` + `$disconnect` |
| 14 | Mocks gigantes no bundle + `recharts` monolítico + `motion` em 30 ficheiros | `AdminDashboardPage`, `TecnicosPage`, `HomePage` | Bundle pesado, 15× filter/reduce por render | `lazy()` em gráficos/modais, remover mocks, `tr` em vez de `motion.tr` |
| 15 | Rotas duplas + sem loaders | `routes/index.tsx`, `roleRoutes.tsx` | Matching duplicado, refetch a cada navegação, `/cliente/*` remonta tudo | Unificar `/uondo|/admin` com `Outlet`, ou `React Query` (já instalado, 0 usos) |
| 16 | `StatsChamado` com `useMemo` impuro que muta props | `stats/StatsChamado.tsx` | Valor calculado por mutação, sem return, dep errada | Calcular com `useMemo` puro retornando array novo |

---

## MÉTODOS A EVITAR (lista de bolso)

- ❌ Deps de `useCallback/useEffect` que a própria função invalida.
- ❌ Adivinhar erros por texto (`includes("taken")`) em vez de `status`.
- ❌ Ler `Response` duas vezes; `fetch` sem `response.ok`.
- ❌ `throw` no meio de loop de ficheiros/itens.
- ❌ Renovador de token a passar pelo interceptor de token.
- ❌ `loading` global com dois significados; `setLoading(booleanQualquer)`.
- ❌ Efeito que escreve nas suas próprias dependências.
- ❌ Coluna/campo com nome que não existe no tipo.
- ❌ Paginação só visual (sem `slice`).
- ❌ Animar listas longas item-a-item com `delay` linear.
- ❌ `useMemo` com mutação e sem `return`.
- ❌ Ler `localStorage` sem `try/catch` + fallback.
- ❌ `include` Prisma gigante sem `take/select`; N+1 em `for...await`.
- ❌ Segredos/limites só "na cabeça" — sem validação nos dois lados.

## MÉTODOS A APLICAR (lista de bolso)

- ✅ Deps mínimas e verdadeiras; `[]` para fetch+set; `Promise.all` + cache + inflight.
- ✅ Erro por `status`; 1 leitura por `Response`; retry único com flag `_retry`.
- ✅ Upload = `{ uploaded, failed }` por ficheiro; validar no cliente ANTES.
- ✅ Refresh de token por `fetch` cru; 1 tentativa por montagem (`useRef`); limpeza atómica.
- ✅ Getter de content com `normalize + fallback` (nunca `undefined`).
- ✅ `campo: keyof Linha | 'acoes'` — deixar o tsc guardar as colunas.
- ✅ Paginação real (`slice` + controlos funcionais); animação por CSS em tabelas.
- ✅ Backend: paginar tudo, `select` mínimo, `aggregate` em vez de soma em JS,
  cache de URLs, pool configurado, throttle + helmet.
