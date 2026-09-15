# UONDO API — Convenções de Nomenclatura

## 1. Estrutura de Pastas

```
src/
├── {modulo}/
│   ├── {modulo}.module.ts        # Módulo NestJS
│   ├── {modulo}.service.ts       # Lógica de negócio
│   ├── {modulo}.controller.ts    # Rotas HTTP
│   ├── {modulo}.repository.ts    # Acesso ao banco (Prisma)
│   ├── {modulo}.mapper.ts        # Transformação de dados (DTO mapping)
│   ├── {modulo}.security.ts      # Tokens, auth, lógica de segurança
│   ├── dto/                      # Data Transfer Objects
│   │   ├── {nome}.dto.ts
│   │   └── index.ts              # Barrel export
│   ├── guard/                    # Guards (auth, roles)
│   ├── strategy/                 # Passport strategies
│   └── decorator/                # Decorators customizados
```

## 2. Nomes de Arquivos

| Tipo | Padrão | Exemplo |
|------|--------|---------|
| Módulo | `{modulo}.module.ts` | `chamados.module.ts` |
| Service | `{modulo}.service.ts` | `auth.service.ts` |
| Controller | `{modulo}.controller.ts` | `chamados.controller.ts` |
| Repository | `{modulo}.repository.ts` | `clientes.repository.ts` |
| Mapper | `{modulo}.mapper.ts` | `chamados.mapper.ts` |
| Security | `{modulo}.security.ts` | `chamados.security.ts` |
| DTO | `{nome}.dto.ts` | `abrirChamados.dto.ts` |
| Guard | `{nome}.guard.ts` | `jwt.guard.ts` |
| Strategy | `{nome}.strategy.ts` | `jwt.strategy.ts` |
| Decorator | `{nome}.decorator.ts` | `get-user.decorator.ts` |
| Interface | `{nome}.interface.ts` | `defaults.interface.ts` |
| Dados/Seed | `{modulo}.data.ts` | `chamados.data.ts` |
| Default/Seed | `{modulo}.default.ts` | `tipos_clientes.default.ts` |

**Regra geral:** snake_case para pastas e arquivos.

## 3. Nomes de Classes

| Tipo | Padrão | Exemplo |
|------|--------|---------|
| Module | `{Nome}Module` | `ChamadosModule` |
| Service | `{Nome}Service` | `ChamadosService` |
| Controller | `{Nome}Controller` | `ChamadosController` |
| Repository | `{Nome}Repository` | `ChamadosRepository` |
| Mapper | `{Nome}Mapper` | `ChamadoMapper` |
| Security | `{Nome}Security` | `ChamadosSecurity` |
| DTO | `{Nome}Dto` | `AbrirChamadoDto` |
| Guard | `{Nome}Guard` | `JWTGuards` |
| Strategy | `{Nome}Strategy` | `JwtStrategy` |
| Interface | `{Nome}Interface` | `PreferenciaAtendimentoInterface` |
| Service (abstracto) | `{Nome}Service` | `DefaultsService` |

**Regra geral:** PascalCase para classes.

## 4. Nomes de Métodos

| Tipo | Padrão | Exemplo |
|------|--------|---------|
| Criar | `create` / `criar` | `repository.create(dto)` |
| Buscar todos | `findAll` / `findMany` | `repository.findAll()` |
| Buscar por ID | `findById` | `repository.findById(id)` |
| Buscar por campo | `findBy{Campo}` | `repository.findByEmail(email)` |
| Buscar por código | `findByCodigo` | `repository.findByCodigo(codigo)` |
| Verificar existência | `exists{Criterio}` | `IsClienteEmailNotExists()` |
| Atualizar | `update` / `alterar` | `repository.update(id, dto)` |
| Deletar | `delete` / `deletar` | `repository.delete(id)` |
| Validar | `validate` / `verificar` | `verifyClientCallProvisoryAuth()` |
| Formatar/Mapear | `to{Nome}` / `format{Nome}` | `mapper.toChamadoTech()` |
| Inicializar defaults | `InitializingDefaultsValues` | `repository.InitializingDefaultsValues()` |
| Verificar permissão | `Allow{Acao}` / `Can{Acao}` | `AllowSingUp()` |

**Regra geral:** camelCase para métodos.

## 5. Nomes de Variáveis e Parâmetros

| Tipo | Pradrão | Exemplo |
|------|---------|---------|
| Variável local | `camelCase` | `const chamadoList = ...` |
| Parâmetro | `camelCase` | `findByCodigo(codigo)` |
| Propriedade | `camelCase` | `this.prismaService` |
| Constante | `UPPER_SNAKE_CASE` | `DEFAULT_CALL_STATUS` |
| ENUM | `UPPER_SNAKE_CASE` | `StatusChamado.ABERTO` |

## 6. Nomes de Prisma/Model

| Tipo | Padrão | Exemplo |
|------|--------|---------|
| Modelo | `PascalCase` | `Chamado`, `Perfil`, `Cliente` |
| Campo | `camelCase` | `clienteId`, `createdAt` |
| Relação | `camelCase` | `chamado.cliente` |
| Tabela (map) | `snake_case` | `@@map("chamados")` |

## 7. Imports

```ts
// ✅ CORRETO - caminhos relativos dentro do mesmo módulo
import { ChamadosRepository } from './chamados.repository';

// ✅ CORRETO - caminhos absolutos entre módulos
import { PerfilRepository } from 'src/perfil/perfil.repository';
import { PrismaModule } from 'src/prisma/prisma.module';

// ❌ ERRADO - paths com pontos (não usar ./ para subpastas)
import { PerfilRepository } from '../perfil/perfil.repository';
```

## 8. Estrutura de um Módulo Completo

```ts
// {modulo}.module.ts
@Module({
  imports: [
    PrismaModule,                    // Sempre que usa PrismaService
    OutroModuloExportado,            // Módulos de dependência
  ],
  controllers: [{Modulo}Controller],
  providers: [
    {Modulo}Service,
    {Modulo}Repository,
    {Modulo}Mapper,                  // Se existir
    {Modulo}Security,                // Se existir
  ],
  exports: [
    {Modulo}Service,                 // Exportar se outros módulos usam
    {Modulo}Repository,              // Exportar se outros módulos usam
  ],
})
export class {Modulo}Module {}
```

## 9. Estrutura de um Service

```ts
// {modulo}.service.ts
@Injectable()
export class {Modulo}Service {
  constructor(
    private repository: {Modulo}Repository,
    private mapper: {Modulo}Mapper,           // Se existir
    private security: {Modulo}Security,       // Se existir
  ) {}

  // Métodos públicos (rotas)
  public async findAll(): Promise<{Modulo}[]> {
    const items = await this.repository.findAll();
    return items.map(item => this.mapper.toDto(item));
  }

  // Métodos auxiliares privados
  private async validate(dto: {DtoName}): Promise<void> {
    // lógica
  }
}
```

## 10. Estrutura de um Repository

```ts
// {modulo}.repository.ts
@Injectable()
export class {Modulo}Repository {
  constructor(
    private prismaService: PrismaService,
  ) {}

  public async findAll() {
    return this.prismaService.{modelo}.findMany({
      orderBy: { createdAt: 'asc' },
    });
  }

  public async findById(id: string) {
    const item = await this.prismaService.{modelo}.findUnique({
      where: { id },
    });
    if (!item) {
      throw new NotFoundException(`${Nome} not found`);
    }
    return item;
  }

  public async create(dto: {CreateDto}) {
    return this.prismaService.{modelo}.create({
      data: { /* ... */ },
    });
  }
}
```

## 11. Estrutura de um Mapper

```ts
// {modulo}.mapper.ts
@Injectable()
export class {Modulo}Mapper {
  constructor(
    private relacionamentoRepository: RelacionamentoRepository,
  ) {}

  // Transforma entidade → DTO de resposta
  public toDto(entity: {Entity}): {ResponseDto} {
    return {
      id: entity.id,
      nome: entity.nome,
      // ...
    };
  }

  // Transforma lista de entidades → DTOs
  public toDtoList(entities: {Entity}[]): {ResponseDto}[] {
    return entities.map(entity => this.toDto(entity));
  }
}
```

## 12. Estrutura de um Controller

```ts
// {modulo}.controller.ts
@Controller('{modulos}')
export class {Modulo}Controller {
  constructor(
    private service: {Modulo}Service,
  ) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.service.findById(id);
  }

  @Post()
  create(@Body() dto: {CreateDto}) {
    return this.service.create(dto);
  }
}
```

## 13. Resumo Rápido

```
Pasta/Folder     → snake_case      → categorias_problema
Arquivo/File     → snake_case      → chamados.repository.ts
Classe/Class     → PascalCase      → ChamadosRepository
Método/Method    → camelCase       → findByEmail()
Variável/Var     → camelCase       → chamadoList
Constante/Const  → UPPER_SNAKE     → DEFAULT_CALL_STATUS
DTO              → PascalCase + Dto → AbrirChamadoDto
Prisma Model     → PascalCase      → Chamado, Perfil
Prisma Field     → camelCase       → clienteId
```
