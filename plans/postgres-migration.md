# Migração de armazenamento in-memory para PostgreSQL com ORM

## Context

O `UsersRepository` atual usa um array em memória (`private users: User[] = []`), perdendo todos os dados a cada reinício do servidor. Precisamos persistir os usuários em PostgreSQL, escolher um ORM adequado, e fornecer um `docker-compose.yml` para subir o banco localmente com volume persistente.

---

## Escolha do ORM: TypeORM (Recomendado)

### ORMs considerados

| Critério | TypeORM | Prisma | Drizzle | MikroORM |
|----------|---------|--------|---------|----------|
| Integração NestJS | Nativa (`@nestjs/typeorm`) | Manual (PrismaService) | Manual | Nativa (`@mikro-orm/nestjs`) |
| Entidades com decorators | Sim | Não (schema `.prisma`) | Não (objetos JS) | Sim |
| Padrão Repository | Built-in | Não | Não | Built-in (Unit of Work) |
| Aproveita `emitDecoratorMetadata` | Sim | Não | Não | Sim |
| Type safety | Moderada | Excelente | Excelente | Boa |

### Justificativa — TypeORM

1. **Menor impacto na arquitetura existente** — O projeto já usa o padrão Repository com uma classe injetável. TypeORM tem repositório nativo e módulo NestJS oficial (`@nestjs/typeorm`), tornando a transição quase transparente.
2. **Entidades com decorators** — O `tsconfig.json` já tem `emitDecoratorMetadata: true`. TypeORM usa `@Entity`, `@Column`, `@PrimaryColumn`, alinhado com a filosofia de decorators do NestJS.
3. **Integração first-class** — `TypeOrmModule.forRoot()` / `forFeature()` se plugam diretamente no sistema de módulos do NestJS.
4. **Mantém `UsersRepository` como token de injeção** — O service continua dependendo da mesma classe, só muda a implementação interna.

### Por que não os outros

- **Prisma** — Exige schema separado (`.prisma`), gera client próprio, não usa decorators. Quebraria o padrão repository e a entidade existente.
- **Drizzle** — Schema-as-code com objetos puros. Sem decorators, sem módulo NestJS, tudo manual.
- **MikroORM** — Boa alternativa, mas o padrão Unit of Work + EntityManager é mais opinado e exigiria mais refatoração para este caso simples.

---

## Plano de Implementação

### 1. Criar `docker-compose.yml` na raiz do projeto

```yaml
services:
  postgres:
    image: postgres:16-alpine
    container_name: codeconnect-db
    restart: unless-stopped
    ports:
      - '5432:5432'
    environment:
      POSTGRES_USER: codeconnect
      POSTGRES_PASSWORD: codeconnect
      POSTGRES_DB: codeconnect
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ['CMD-SHELL', 'pg_isready -U codeconnect']
      interval: 5s
      timeout: 5s
      retries: 5

volumes:
  pgdata:
```

### 2. Instalar dependências em `apps/api/`

```bash
cd apps/api && pnpm add @nestjs/typeorm typeorm pg @nestjs/config
```

### 3. Criar `apps/api/.env` e `apps/api/.env.example`

```
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=codeconnect
DATABASE_PASSWORD=codeconnect
DATABASE_NAME=codeconnect
```

Adicionar `.env` ao `.gitignore` (se não estiver).

### 4. Transformar a entidade User com decorators TypeORM

**Arquivo:** `apps/api/src/users/entities/user.entity.ts`

- Adicionar `@Entity('users')`, `@PrimaryColumn('uuid')`, `@Column()`, `@Column({ unique: true })` no email.
- Usar `@PrimaryColumn` (não `@PrimaryGeneratedColumn`) pois o service gera IDs com `crypto.randomUUID()`.

### 5. Configurar TypeORM no AppModule

**Arquivo:** `apps/api/src/app.module.ts`

- Importar `ConfigModule.forRoot({ isGlobal: true })`
- Importar `TypeOrmModule.forRootAsync()` com ConfigService para ler variáveis do `.env`
- `synchronize: true` para desenvolvimento (cria tabelas automaticamente)

### 6. Registrar entidade no UsersModule

**Arquivo:** `apps/api/src/users/users.module.ts`

- Adicionar `TypeOrmModule.forFeature([User])` nos imports

### 7. Reescrever o UsersRepository

**Arquivo:** `apps/api/src/users/users.repository.ts`

- Injetar `Repository<User>` do TypeORM via `@InjectRepository(User)`
- Todos os métodos passam a ser `async` retornando `Promise<...>`
- `create()` usa `repository.save()`
- `findByEmail()` e `findById()` usam `repository.findOne({ where: {...} })`

### 8. Atualizar UsersService para async

**Arquivo:** `apps/api/src/users/users.service.ts`

- Adicionar `await` nas chamadas ao repository
- Métodos `findByEmail` e `findById` passam a ser `async`

### 9. Atualizar chamadores no AuthModule

- Verificar `apps/api/src/auth/` para qualquer chamada a `usersService.findByEmail()` ou `findById()` e adicionar `await`

### 10. Atualizar testes

- Mockar `Repository<User>` nos testes do repository
- Atualizar mocks do service para retornar Promises

---

## Arquivos a criar/modificar

| Ação | Arquivo |
|------|---------|
| CRIAR | `docker-compose.yml` (raiz) |
| CRIAR | `apps/api/.env` |
| CRIAR | `apps/api/.env.example` |
| MODIFICAR | `apps/api/package.json` (novas deps via pnpm add) |
| MODIFICAR | `apps/api/src/users/entities/user.entity.ts` |
| MODIFICAR | `apps/api/src/app.module.ts` |
| MODIFICAR | `apps/api/src/users/users.module.ts` |
| MODIFICAR | `apps/api/src/users/users.repository.ts` |
| MODIFICAR | `apps/api/src/users/users.service.ts` |
| MODIFICAR | Arquivos no `apps/api/src/auth/` (adicionar await) |
| MODIFICAR | Testes unitários afetados |

---

## Verificação

1. `docker compose up -d` — subir PostgreSQL
2. `cd apps/api && pnpm start:dev` — iniciar API
3. Testar criação de usuário via endpoint POST
4. Reiniciar a API e verificar que o usuário persiste (GET)
5. `pnpm test` — rodar testes unitários
