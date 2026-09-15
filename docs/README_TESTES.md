# UONDO API - Guia de Testes

> Testes co-localizados dentro de cada módulo (`src/<modulo>/*.spec.ts`). 23 suites / 112 tests `PASS` com `npm test`.

## Índice
1. [Por que os testes quebravam antes](#1-por-que-os-testes-quebravam-antes)
2. [Postman vs Teste Automático](#2-postman-vs-teste-automático)
3. [Ordem correta: unitário depois Postman](#3-ordem-correta)
4. [Tipos do Prisma no Mapper (Chamado)](#4-tipos-do-prisma-no-mapper)
5. [Anatomia de um teste - só 5 comandos](#5-anatomia-de-um-teste)
6. [Exemplo real: getChamadoEstado](#6-exemplo-real-getchamadoestado)

---

## 1. Por que os testes quebravam antes

Não era "erro sem sentido". Era configuração do Jest:

**a) Sem `moduleNameMapper` para `src/*`**
```ts
// auth.service.ts:8
import { PapeisUsuarioRepository } from 'src/papeis_usuario/papeis_usuario,repository';
```
Erro: `Cannot find module 'src/prisma/prisma.service'`
`tsconfig.json` tem `baseUrl: "./"` mas `jest.rootDir: src` não herda. Fix em `package.json:92`:
```json
"moduleNameMapper": {
  "^src/(.*)$": "<rootDir>/$1",
  "^generated/(.*)$": "<rootDir>/../generated/$1",
  "^(\\.{1,2}/.*)\\.js$": "$1"
}
```

**b) Prisma Client gerado em ESM com `.js`**
```ts
// generated/prisma/client.ts:16
import * as $Class from "./internal/class.js"
// generated/prisma/internal/class.ts:13
import * as runtime from "@prisma/client/runtime/library"
```
Jest + `ts-jest` não resolve `*.js` -> `*.ts` por padrão. E `@prisma/client/runtime/library` não existe no Prisma 7.9.1.
Quando qualquer spec importava `PrismaService` (`prisma/prisma.service.ts:6`), carregava `generated/prisma/client` e quebrava.

Fix: mocks em `src/__mocks__/prismaServiceMock.ts`, `generatedClientMock.ts`, `runtimeMock.ts` e mapeamentos:
```json
"^src/prisma/prisma\\.service": "<rootDir>/__mocks__/prismaServiceMock.ts",
"^generated/prisma/client": "<rootDir>/__mocks__/generatedClientMock.ts",
"^@prisma/client/runtime/library": "<rootDir>/__mocks__/runtimeMock.ts"
```
Também tem arquivo com vírgula `papeis_usuario,repository.ts` que amplifica o erro, mas não era a causa raiz.

> Seus testes antigos estavam corretos. Bastava corrigir o `jest` em `package.json`.

---

## 2. Postman vs Teste Automático

Não competem - são níveis diferentes:

| Postman (manual / e2e) | Jest (`*.spec.ts`) |
|---|---|
| Precisa API + DB + JWT real rodando. Lento. | Roda com `jest.fn()` mock, 112 tests em 29s, sem DB |
| Testa só o que você clicar. Não testa `if(!user.hash)` (`auth.service.ts:25`) ou `Prisma P2002` (`auth.service.ts:71`) | Testa 4 branches de `sing_in`, `throw ForbiddenException` quando `hash` inválido, etc |
| Quebra silencioso - ninguém roda coleção a cada refactor | Falha no PR, bloqueia merge |
| Valida contrato externo `request -> response` | Valida lógica interna + regressão |
| Não pega `verifyToken sub != codigo` (`chamados.service.ts:121`) se dado não existir | Mocka `security.verifyToken` e prova que lança `ForbiddenException` |

**Conclusão:** Postman valida integração externa. Jest valida lógica interna a cada mudança. Use os dois.

---

## 3. Ordem correta

**Faça: service + `*.spec.ts` -> `npm test` verde -> Postman**

1. Escreve `service` + `*.spec.ts` co-localizado (`chamados.service.ts:45` + `chamados.service.spec.ts:1`). Mocka `ClientesRepository`, `ChamadosSecurity`. Testa em ms.
2. Só então abre Postman. Valida que `JWT_SECRET`, `DATABASE_URL`, `guards` (`chamados.controller.ts:30`) estão wired. Isso unit não pega.
3. Se unit quebrou, nem perde tempo no Postman.

> Unit é **gate**, Postman é **validação final**. Automatize Postman com `Newman` em `test:e2e` (`package.json:20`) se quiser CI, mas não substitui `jest`.

---

## 4. Tipos do Prisma no Mapper

Problema: `chamado` vinha do Prisma com `include`/`select`, mas `chamado: any` não dava autocomplete em `chamado.cliente`.

Não crie `interface ChamadoComCliente` manual - nunca bate com `Decimal`, `Date`, `| null`.

**Solução: derive do Prisma (`chamados.types.ts:1`)**

```ts
import type { Prisma } from 'generated/prisma/client';

export type ChamadoRelationAll = Prisma.ChamadoGetPayload<{
  include: { cliente:true, tipoServico:true, categoriaProblema:true, prioridade:true, estado:true, preferenciaAtendimento:true, tecnicoResponsavel:true, atendimento:true, orcamento:true, abertoPorPerfil:true, triadoPorPerfil:true, ordemServico:true }
}>;
export type ChamadoProvisory = Prisma.ChamadoGetPayload<{
  include: { cliente:true, preferenciaAtendimento:true, prioridade:true, tipoServico:true, estado:true, categoriaProblema:true }
}>;
export type ChamadoFindAll = Prisma.ChamadoGetPayload<{
  include: { cliente:true, tipoServico:true, categoriaProblema:true, prioridade:true, estado:true, preferenciaAtendimento:true, tecnicoResponsavel:true }
}>;
```

Uso em `chamados.mapper.ts:13`:
```ts
public async formattedChamadoCliente(chamado: ChamadoProvisory): Promise<ChamadoCliente>
public async formattedChamadoTechAll(chamado: ChamadoRelationAll): Promise<ChamadoTechAll>
public async formattedChamadoTech(chamado: ChamadoFindAll): Promise<ChamadoTech>
```

Ou sem duplicar include: `type X = Awaited<ReturnType<ChamadosRepository['findByIdRelationAll']>>`.

Se preferir velocidade agora, pode manter `chamado: any` - funciona, só perde autocomplete. O arquivo `chamados.types.ts` fica como referência opcional.

---

## 5. Anatomia de um teste - só 5 comandos

Teste não **faz**, ele **prova** que o código normal fez.

### `jest.fn()` - cria o dublê
```ts
// normal precisa de banco
repository.findAll() // Postgres real

// teste cria ator fake
repository = { findAll: jest.fn() }
// findAll agora anota: "fui chamada? com que param? quantas vezes?"
```

### `mockResolvedValue` / `mockReturnValue` - o que o dublê responde
```ts
// service é async -> mockResolvedValue
repository.findAll.mockResolvedValue([{id:"1"}])
// quando service fizer `await repository.findAll()`, recebe [{id:"1"}]

// síncrono -> mockReturnValue
repository.nullPerfil.mockReturnValue("vazio")
```
É o **Arrange** - prepara resposta fake antes de chamar o service.

### `expect` - a prova
```ts
const result = await service.getChamadoEstadoAll();
expect(result).toEqual([{id:"1"}]) // conteúdo igual?
expect(result).toBe(raw)           // mesmo objeto na memória?
expect(result).toBeDefined()       // existe?
```

### `toHaveBeenCalled*` - prova que o dublê foi chamado
```ts
expect(repository.findAll).toHaveBeenCalled() // ao menos 1 vez?
expect(repository.findAll).toHaveBeenCalledTimes(1) // exatamente 1?
expect(repository.findAll).toHaveBeenCalledWith() // sem arg
expect(repository.findByComplet).toHaveBeenCalledWith("aberto") // com "aberto"
```
Prova que `ChamadoEstadosService:20` `return this.repository.findAll()` realmente chamou.

### `describe` / `it` / `beforeEach` - organização
```ts
describe("getChamadoEstadoAll", () => { // grupo
  beforeEach(() => { repository = { findAll: jest.fn() } }) // limpa antes de cada it
  it("deve chamar...", async () => { /* Arrange -> Act -> Assert */ })
})
```

**Fluxo sempre:** `Arrange (mockResolvedValue) -> Act (await service.metodo()) -> Assert (expect)`

---

## 6. Exemplo real: getChamadoEstado

`chamado_estados.service.ts:11`:
```ts
public getChamadoEstado(codigo:string) {
  return this.repository.findByComplet(codigo)
}
```

`chamado_estados.service.spec.ts:39` - teste didático:
```ts
describe('getChamadoEstado', () => {
  it('deve chamar repository.findByComplet com o codigo certo', async () => {
    // 1. Arrange - prepara o que o dublê vai retornar
    const codigo = 'aguardando_aprovacao';
    repository.findByComplet.mockResolvedValue({ id: '1', codigo });

    // 2. Act - chama igual no controller, código normal
    const result = await service.getChamadoEstado(codigo);

    // 3. Assert - verifica se chamou certo e retornou certo
    expect(repository.findByComplet).toHaveBeenCalledWith(codigo);
    expect(repository.findByComplet).toHaveBeenCalledTimes(1);
    expect(result).toEqual({ id: '1', codigo });
  });
});
```

Erro comum no `getChamadoEstadoAll` que você mostrou:
```ts
const raw=[{id:"1"},{id:"4"}];
repository.findAll.mockResolvedValue(raw);
const result = await service.getChamadoEstadoAll();
expect(result).toEqual([{ codigo: 'A' }, { codigo: 'B' }]); // ❌
// service só faz `return repository.findAll()`, então result é raw -> [{id:"1"},{id:"4"}]
expect(result).toEqual(raw); // ✅
```

---

## Como rodar
```bash
npm test -- --verbose          # todos, co-localizados
npm test -- src/chamado_estados/chamado_estados.service.spec.ts --verbose # só um
```

## Estrutura criada
- `src/auth/auth.service.spec.ts` + `auth.controller.spec.ts`
- `src/chamados/chamados.service.spec.ts` + `chamados.controller.spec.ts`
- `src/chamado_estados/chamado_estados.service.spec.ts` + `chamado_estados.controller.spec.ts`
- `src/orcamento/orcamento.service.spec.ts` + `orcamento.controller.spec.ts`
- `src/perfil/perfil.service.spec.ts` + `perfil.controller.spec.ts`
- `src/clientes/clientes.service.spec.ts` + `clientes.controller.spec.ts`
- `src/chamado_historico/*`, `categorias_problema`, `chamado_prioridades`, `defaults`, `papeis_usuario`, `preferencias_atendimento`, `status_orcamentos`, `status_ordens_servico`, `tipos_clientes`, `tipos_servico`
- `src/chamados/chamados.types.ts` - tipos derivados do Prisma
- `src/__mocks__/prismaServiceMock.ts`, `generatedClientMock.ts`, `runtimeMock.ts`
