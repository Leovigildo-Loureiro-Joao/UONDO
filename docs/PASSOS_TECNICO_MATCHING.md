# Passos — Matching Técnico ↔ Serviço (para continuar amanhã)

> Estado ao fim de hoje: só o `api/prisma/schema.prisma` foi alterado
> (e validado com `prisma validate`). Nada foi migrado, nada de código.
> Segue os passos por ordem. Cada passo diz o comando, onde mexer e como
> confirmar que funcionou.

## O que já está feito (não repetir)

- `Perfil` ganhou: `capacidadeMax` (default 5) + relações `servicos`, `categorias`.
- Novos modelos: `PerfilServico` (perfil ↔ tipo_servico) e
  `PerfilCategoria` (perfil ↔ categoria_problema), tabelas
  `perfil_servicos` e `perfil_categorias`, com `onDelete: Cascade` e índices.
- `TipoServico.tecnicos` e `CategoriaProblema.tecnicos` (lado inverso).
- Decisões tomadas (não reabrir sem motivo):
  1. Técnico **sem ligações = generalista** (resolve tudo) — a triagem atual
     continua a funcionar no dia 1.
  2. Serviço pesa mais que categoria na pontuação (2 vs 1).
  3. Carga entra como **desempate**, nunca como bloqueio.
  4. Sem match → avisar + exigir justificação, nunca bloquear.

## Passo 1 — Criar a migração (precisa da BD ligada)

```bash
cd api
npx prisma migrate dev --name tecnico_matching
```

Confirma: pasta nova em `api/prisma/migrations/<data>_tecnico_matching/`
com `CREATE TABLE perfil_servicos`, `perfil_categorias` e
`ALTER TABLE perfis ADD COLUMN capacidade_max`. Se a BD estiver vazia/local,
é o cenário ideal para este passo.

## Passo 2 — Regenerar o client + arrancar a API

```bash
npx prisma generate
npm run start:dev
```

Confirma: sem erros de arranque; `GET /api/docs` abre (Swagger).

## Passo 3 — Verificar na BD (1 minuto)

```sql
\d perfil_servicos
\d perfil_categorias
SELECT column_name, column_default FROM information_schema.columns
WHERE table_name = 'perfis' AND column_name = 'capacidade_max';
-- esperado: default 5; técnicos existentes ficam com 5 automaticamente
```

## Passo 4 — Cadastro/edição de users (frontend)

Ficheiros a tocar:
- `web/src/features/configuration/components/configuracao-admin/usuario/ModalU*.tsx`
  (o modal de criar/editar user)
- `web/src/features/configuration/hooks/useUsuario.ts`
- Backend: DTO de criação de perfil (`api/src/modules/perfil/dto/*`) — aceitar
  `servicosIds?: string[]` e `categoriasIds?: string[]`; service grava com
  `createMany` nas tabelas de ligação (com `skipDuplicates`).

Checklist:
- [ ] Passo extra **só quando `papel == tecnico`**: 2 multi-selects
      (serviços + categorias), alimentados dos endpoints `/default/*` já existentes.
- [ ] Pelo menos 1 serviço obrigatório; categorias opcionais.
- [ ] Ao editar técnico, os selects vêm pré-preenchidos (GET perfil com includes).
- [ ] Ao apagar serviço/categoria do catálogo, o `Cascade` limpa as ligações
      (já está no schema — só confirmar com 1 teste manual).

## Passo 5 — Endpoint de sugestão (backend)

Sugestão: `GET /perfil/sugerir-tecnicos?tipoServico=<codigo>&categoria=<codigo>`
no módulo `perfil` (novo método service + rota controller com `JWTGuards`).

Lógica (por esta ordem):
1. Busca técnicos ativos (`papel.codigo == 'tecnico'`, `ativo == true`) com
   `include: { servicos, categorias }`.
2. Pontua: +2 se ligado ao serviço, +1 se ligado à categoria.
   Sem ligações nenhumas → generalista, 0 pontos mas incluído.
3. Carga: `count` de chamados com `tecnicoResponsavelId == id` e estado
   **não-final** (`ehFinal == false` via `estado: { ehFinal: false }`)
   → `emCurso`. Ordena por pontos (desc) e depois `emCurso / capacidadeMax` (asc).
4. Resposta: `[{ id, nome, pontos, emCurso, capacidadeMax, motivo }]`
   onde `motivo` já vem pronto para o chip da UI
   (ex.: `"especialista em eletricidade · 2/5 em curso"`).

Queries Prisma de referência (adaptar nomes):
```ts
const tecnicos = await prisma.perfil.findMany({
  where: { ativo: true, papel: { codigo: 'tecnico' } },
  include: { servicos: true, categorias: true },
})
const emCurso = await prisma.chamado.groupBy({
  by: ['tecnicoResponsavelId'],
  where: { tecnicoResponsavelId: { in: ids }, estado: { ehFinal: false } },
  _count: true,
})
```

## Passo 6 — Dropdown da triagem (frontend)

Ficheiro: `FormCall.tsx` (select `name="tecnico"`) + `useTecnicosDisponiveis`.
- [ ] Chamar o endpoint do passo 5 com o serviço/categoria escolhidos
      (re-buscar quando mudarem).
- [ ] Renderizar 2 `optgroup`: **Sugeridos** (pontos > 0 ou generalistas no
      arranque) e **Outros técnicos**; label com motivo + carga.
- [ ] Pré-selecionar o 1.º sugerido.
- [ ] Sem match: aviso amarelo "sem especialista — justifique nas observações"
      (as observações passam a ser obrigatórias nesse caso).

## Passo 7 — Testes manuais (aceitação)

1. Criar técnico com 2 serviços → linha aparece em `perfil_servicos`. ✅
2. Triar chamado desse serviço → técnico aparece em Sugeridos com motivo. ✅
3. Atribuir 5 chamados ao técnico (capacidade 5) → desce na lista com chip "lotado". ✅
4. Serviço sem técnico ligado → aviso + triagem grava na mesma com justificação. ✅
5. Apagar um serviço do catálogo → ligações somem (cascade), nada parte. ✅

## Passo 8 — Rollback (se algo correr mal)

- Antes do passo 4 (só schema+migração): `npx prisma migrate resolve --rolled-back <nome_migracao>`
  e reverter o `schema.prisma` (`git checkout -- api/prisma/schema.prisma`).
- Depois do passo 4+: como as tabelas novas não são lidas pelo fluxo antigo,
  basta não chamar o endpoint novo — a triagem atual se mantém intacta.

## Dúvidas para decidirmos juntos (quando tiveres dados)

- `capacidadeMax` igual (5) para todos ou por técnico no cadastro? (Hoje: global 5.)
- Generalista deve aparecer acima ou abaixo de especialista lotado?
- Observações passam a obrigatórias só no override, ou sempre?
