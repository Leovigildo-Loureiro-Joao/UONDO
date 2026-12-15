# Guia Swagger no NestJS (UONDO API)

Este guia explica passo a passo como o Swagger foi aplicado neste projeto e como replicar em qualquer módulo NestJS.

## 1. Instalação

```bash
npm install @nestjs/swagger swagger-ui-express --save
# use --legacy-peer-deps se @nestjs/common@11 e @nestjs/swagger@12 conflitarem
npm install @nestjs/swagger@11.2.0 swagger-ui-express --save --legacy-peer-deps
```

Versão usada aqui: `@nestjs/swagger@11.2.0` compatível com `@nestjs/common@11.2.3`.

## 2. Configuração em `src/main.ts`

```ts
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))

  const config = new DocumentBuilder()
    .setTitle("UONDO API")
    .setDescription("API UONDO - Chamados, Atendimentos, Orçamentos")
    .setVersion("1.0")
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT', in: 'header' },
      'JWT_AUTH',
    )
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT', in: 'header' },
      'PROVISORY_AUTH',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("api/docs", app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  await app.listen(3333);
}
```

> Acessar: `http://localhost:3333/api/docs` e JSON em `http://localhost:3333/api/docs-json`

### O que cada linha faz
- `DocumentBuilder` cria metadados OpenAPI.
- `addBearerAuth` registra esquema JWT (aparece botão Authorize).
- `SwaggerModule.createDocument` lê decorators `@Api*` nos controllers/DTOs.
- `SwaggerModule.setup` serve UI.

## 3. Decorators essenciais

### Controller
```ts
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiTags('chamados')          // agrupa no Swagger
@ApiBearerAuth('JWT_AUTH')    // exige JWT no grupo
@Controller('chamados')
export class ChamadosController {

  @Post("abrir_chamado")
  @ApiOperation({ summary: 'Abrir chamado (público)' })
  @ApiCreatedResponse({ description: 'Chamado criado' })
  criar(@Body() dto: AbrirChamadoDto) {}

  @Get("all")
  @UseGuards(JWTGuards)
  @ApiBearerAuth('JWT_AUTH')
  @ApiOperation({ summary: 'Listar todos' })
  listar() {}
}
```

### DTO
```ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AbrirChamadoDto {
  @ApiProperty({ example: 'presencial', description: 'codigo preferencia_atendimento' })
  preferenciaAtendimento!: string;

  @ApiPropertyOptional({ example: '2026-09-10T10:00:00.000Z' })
  dataAgendamento?: string;
}
```

> `class-validator` (`@IsString()`) valida, `@ApiProperty` documenta. Use ambos.

## 4. Correção aplicada: rotas com `@Req()` confuso

### Antes (confuso, sem tipagem)
```ts
@Get("call_cliente")
verChamado(@Req() req){
  const dto = req.body;           // any
  const token = req.headers.authorization; // any
}
```

**Problemas:**
- `req: Request` é `any`, perde validação `ValidationPipe` e documentação Swagger.
- `GET` com `body` é anti-pattern (provas, caches e Swagger não esperam body em GET).
- Mistura `body + headers` sem contrato explícito.

### Depois (explícito)
```ts
@Post("call_cliente/view")
@ApiBearerAuth('PROVISORY_AUTH')
verChamado(@Body() dto: ProvisoryAcessViewDto, @Headers('authorization') auth: string){
  return this.service.getChamadoClienteView(dto, auth);
}

@Post("call_cliente/auth")
authentic(@Body() dto: ProvisoryAcessDto, @Headers('authorization') refreshToken: string){
  return this.service.authenticChamado(dto, refreshToken);
}
```

Benefícios:
- `ValidationPipe` valida `dto` automaticamente.
- Swagger gera schema/input correto.
- Headers tipados e documentáveis.
- Mantida compatibilidade: `GET /call_cliente` e `POST /call_cliente` ainda existem como `@deprecated`.

## 5. Boas práticas

1. **Sempre** use `@Body() DtoClass` + `@Headers('authorization')` em vez de `@Req()`.
2. `GET` nunca deve exigir `body`; use `POST` ou `Query`.
3. `whitelist: true, transform: true` no `ValidationPipe` remove campos extras e converte tipos.
4. Use `persistAuthorization: true` para não perder token ao recarregar docs.
5. Separe `JWT_AUTH` vs `PROVISORY_AUTH` se tiver dois fluxos de token.

## 6. Testar

```bash
npm run build
npm run start:dev
# abrir http://localhost:3333/api/docs
# Authorize -> colar Bearer token -> testar endpoints
```

## 7. Plugin opcional (gera docs sem decorators manuais)

Em `nest-cli.json`:
```json
{
  "compilerOptions": {
    "plugins": [{ "name": "@nestjs/swagger", "options": { "introspectComments": true } }]
  }
}
```
Gera `@ApiProperty` automaticamente a partir de TS types, mas decorators manuais ainda recomendados para `example`/`description`.
