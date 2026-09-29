# Guia de Backend — UONDO API (NestJS + Prisma + Supabase)

> Dicas práticas para os problemas reais deste projeto. Cada dica tem:
> **o problema → por que é mau → a medida → exemplo → o que evitar.**

---

## 1. Paginação e `select` — o ganho maior e mais barato

**Problema:** `findMany` sem `take/skip` e com `include` de 15 relações
(`chamados.repository.ts:findAll`). Cada `GET /chamados/all` traz anexos,
histórico, orçamentos, ordens e relatórios de TODOS os chamados de uma vez.

**Por que é mau:** o payload cresce com a base de dados; um dia a rota
simplesmente deixa de responder. E o frontend nem mostra 90% desses dados
na tabela — só no modal de detalhe.

**Medida:**
```ts
async findPage(page = 1, limit = 20) {
  const take = Math.min(limit, 100)
  const skip = (page - 1) * take
  const [items, total] = await this.prisma.chamado.findMany({
    skip, take,
    orderBy: { createdAt: 'desc' }, // 'asc' em lista de gestão é contra-intuitivo
    select: { // só o que a tabela mostra
      id: true, codigo: true, descricaoProblema: true, createdAt: true,
      estado: { select: { nome: true } },
      prioridade: { select: { nome: true } },
    },
  }).then(async (items) => [items,
    await this.prisma.chamado.count()] as const)
  return { items, total, page, limit: take }
}
```
Rota detalhada separada (`GET /chamados/:id/full`) com o `include` completo —
só abre 1 chamado de cada vez, nunca N.

**Evitar:** ❌ `findMany` sem `take` em tabelas que crescem. ❌ `include: {...tudo}`
na listagem. ❌ `orderBy: createdAt: 'asc'` em gestão (o mais recente fica no fim).

---

## 2. N+1 — o assassino silencioso

**Problema:** `for (const c of lista) { await mapper.formatted(...) }` onde cada
iteração faz 2–3 queries + `ensureBucket` + N signed URLs. 100 chamados =
centenas de roundtrips sequenciais ao Postgres e ao Supabase.

**Por que é mau:** latência soma-se (100 × 20ms = 2s só de idas), e cada query
ocupa uma conexão do pool (ver dica 9).

**Medidas (por ordem de impacto):**
1. **Batch primeiro:** busca orçamentos de todos os ids com 1 query
   (`where: { chamadoId: { in: ids } }`) e monta um `Map` em memória.
2. **`aggregate` em vez de soma em JS** (`orcamento.service`):
   ```ts
   const r = await this.prisma.orcamento.aggregate({
     where: { chamadoId }, _sum: { valorTotal: true },
   })
   return r._sum.valorTotal?.toNumber() ?? 0
   ```
3. **Cache de signed URLs** (ver dica 5) — elimina a maior fatia do custo.
4. Só se ainda for lento: DataLoader ou `include` cirúrgico no query principal.

**Evitar:** ❌ `await` dentro de `for` sobre resultados de outro query sem
pensar. ❌ `findMany` por id dentro de loop. Regra: conta as queries por pedido
— se cresce com N, é N+1.

---

## 3. JWT: verificar UMA vez

**Problema:** guard valida o token (`jwt.strategy` faz `findUnique` do perfil),
e depois cada service volta a fazer `verifyAsync` + `findByEmail/findByPapelId`.
Dois verifies + 1–2 queries extra por pedido, em todas as rotas protegidas.

**Medida:** o guard extrai o utilizador 1× e pendura no `request`
(`req.user`); o controller/service usa `@Req() req` ou um decorator
`@CurrentUser()`. Nunca re-verificar o token no service. E regista o
`JwtModule` com `secret`/`expiresIn` globais em vez de espalhar strings.

**Evitar:** ❌ `token.replace("Bearer ", "")` + `verifyAsync` fora do guard.
❌ segredo JWT lido em 5 ficheiros diferentes.

---

## 4. `argon2` fora do caminho quente

**Problema:** hash/verify `argon2` (CPU-bound) corre no event-loop, sem custo
configurado, em signup/login e em fluxos de sessão.

**Medida:** fixa o custo via env (`ARGON_TIME_COST`, `MEMORY_COST`,
`PARALLELISM`), nunca com defaults implícitos; não hashes nada que já foi
hasheado; em registo, faz o `CreateAuditLog` em background (ver dica 7) para
não somar latência ao hash.

**Evitar:** ❌ aumentar custo "para ser seguro" sem medir p95 do login.
Segurança e latência medem-se juntas.

---

## 5. Supabase: bucket 1×, URLs com cache

**Problema:** `ensureBucket()` (get + create) corre a cada upload E a cada
chamado formatado; `createSignedUrl(..., 1440)` regenera centenas de URLs de
24h a cada `GET all` — URLs que iam expirar juntas e ser regeneradas outra vez.

**Medida:**
```ts
// no boot (AppModule onModuleInit): ensureBucket 1× por bucket
// por anexo: cache em memória com TTL ~20h (Map<key, {url, exp}>)
async signedUrl(key: string) {
  const hit = this.cache.get(key)
  if (hit && hit.exp > Date.now()) return hit.url
  const { data } = await client.storage.from(bucket).createSignedUrl(key, 1440)
  this.cache.set(key, { url: data.signedUrl, exp: Date.now() + 20*3600*1000 })
  return data.signedUrl
}
```
E cria o client Supabase com `timeout`/`fetch` próprio, não o default sem limite.

**Evitar:** ❌ I/O de setup (bucket, tabelas, extensões) dentro do pedido.
Setup é no boot; pedido é só negócio.

---

## 6. Uploads: limites iguais nos dois lados, nunca silêncio

(Já corrigido no Erro 4 do manual principal — resumo aqui.)
Backend: valida count/tamanho ANTES do storage; por ficheiro independente
(`allSettled`); devolve `{ uploaded, failed }`; key com `randomUUID`;
limpa o storage se a BD falhar. Frontend valida os mesmos limites antes de
enviar. Contrato igual dos dois lados: 5 ficheiros, 5MB.

**Evitar:** ❌ `memoryStorage` sem `limits` (um pedido gigante derruba a RAM).
❌ `throw` a meio do loop. ❌ resposta sem detalhe por ficheiro.

---

## 7. Audit log e efeitos secundários fora do pedido

**Problema:** `await CreateAuditLog(...)` antes do `return` do signup/login —
se a tabela de audit bloqueia, o login do utilizador bloqueia.

**Medida:** responde primeiro; dispara audit/notificações sem `await`
(`void this.audit(...).catch(log)`) ou via fila (`@nestjs/bull` ou
`EventEmitter2`). Audit nunca pode partir o fluxo principal: envolve em
try/catch próprio.

**Evitar:** ❌ `await` em efeitos secundários no caminho crítico.
❌ deixar exceção de audit virar 500 do negócio.

---

## 8. `main.ts` endurecido (copiar e adaptar)

```ts
app.useGlobalPipes(new ValidationPipe({
  whitelist: true, transform: true,
  forbidNonWhitelisted: true,
  transformOptions: { enableImplicitConversion: true },
}));
app.use(helmet());                       // headers de segurança
app.use(compression());                  // gzip
app.enableCors({                         // origins por env, nunca hardcoded
  origin: (process.env.CORS_ORIGINS ?? 'http://localhost:5173').split(','),
  credentials: true, methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', maxAge: 86400,
});
app.useGlobalFilters(new AllExceptionsFilter()); // formato de erro único + log
app.useGlobalInterceptors(new TimeoutInterceptor(15000)); // sem pedido eterno
app.useGlobalGuards?.(/* throttle global */);
await app.listen(3333, '0.0.0.0');
app.enableShutdownHooks();               // fecha pool/graceful no deploy
```
Mais: `ThrottlerModule` (endpoints públicos como `abrir_chamado` e
`listar-por-email` são enumeráveis por email — throttle apertado neles),
`ValidationPipe.errorHttpStatus: 422` para separar erro de validação de 400.

**Evitar:** ❌ CORS com origin fixa de dev em produção. ❌ sem timeout =
1 pedido lento ocupa worker para sempre. ❌ `throw new BadRequestException(err)`
que apaga o status original (403/404 viram 400) — mapear `P2025→404`,
`P2003→400/409` (já fazem nalguns sítios, generalizar no filter).

---

## 9. Pool Postgres configurado

```ts
new pg.Pool({
  connectionString: url,
  max: 20, min: 2,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 10_000,
})
// + statement_timeout=30s na DATABASE_URL
// + onModuleDestroy: await pool.end() (sem leak em reload)
```
Sem isto, o N+1 da dica 2 esgota as 10 conexões default e os pedidos passam
a falhar em cascata — parecendo "API instável" quando a causa é o pool.

**Evitar:** ❌ connection string sem `connection_limit/pool_timeout/
connect_timeout/statement_timeout`. ❌ variáveis que o código usa
(`JWT_PROVISIARIO`, `EMAIL_SYSTEM_HELPER`, `HASH_SYSTEM_INIT`) fora do
`.env.example` — documentar todas.

---

## 10. Índices Prisma (os que faltam)

Postgres NÃO indexa FKs automaticamente. Acrescentar:
```prisma
model Seccao {
  @@index([key])
  @@index([perfilId, createdAt])
  @@index([expiraEm, revogado])
}
// + @@index em: Perfil.papelId, Cliente.tipoClienteId,
//   Atendimento.modalidadeExecucaoId/tecnicoResponsavelId,
//   ChamadoAnexo.atendimentoId/enviadoPorPerfilId,
//   restantes Chamado.*Id fora dos 3 existentes
```
Depois de aplicar: `prisma migrate dev` + `EXPLAIN` nos filtros quentes
(`findByPapelId`, `findMany({where:{perfilId}})`) para confirmar index scan.

**Evitar:** ❌ assumir que FK = índice. ❌ `findMany({where})` sem `take`
mesmo com índice (índice não substitui paginação).

---

## 11. Transações onde há 2–3 escritas

`processClientLeadId` faz 2–3 roundtrips (existe? cria lead, cria cliente) sem
transação — 2 pedidos concorrentes criam duplicados. Envolver em
`prisma.$transaction([...])` e pôr `@unique` real na coluna que define
duplicado (email), tratando `P2002` com 409 em vez de "verificar antes e rezar".

**Evitar:** ❌ check-then-act sem constraint única (race condition clássica).

---

## 12. Observabilidade mínima antes de otimizar

Sem isto, a próxima lentidão volta a ser "achismo":
1. Log estruturado por pedido (método, rota, ms, userId) — 1 linha, não 10.
2. Endpoint `GET /health` (BD + Supabase + uptime) para o deploy/monitor.
3. Medir p50/p95 por rota antes e depois de cada dica — otimizar sem número
   é adivinhação.

---

## Ordem de execução sugerida

1. Dicas 1+2 (paginação + N+1) — maior queda de latência.
2. Dicas 5+9+10 (cache URLs, pool, índices) — estabilidade sob carga.
3. Dica 8 (main.ts + throttle) — segurança e formato de erros.
4. Dicas 3+4+7 (JWT único, argon2, audit async) — refino do caminho quente.
5. Dicas 11+12 (transações, observabilidade) — robustez contínua.
