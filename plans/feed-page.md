# Plano: Página de Feed de Posts

## Context

O usuário quer implementar a página de Feed de posts com base no design do Figma (node 155-3099). Isso envolve:
- Criar o modelo `Post` no backend + migrations (via TypeORM synchronize)
- Criar a rota REST para listar posts
- Implementar seed com posts mockados
- Implementar placeholder para thumbnails ausentes
- Implementar o frontend completo da página de feed
- Reutilizar imagens já existentes (logo, watermark) e baixar as que faltam do Figma

---

## Backend (apps/api)

### 1. Entidade Post (`apps/api/src/posts/entities/post.entity.ts`)

```typescript
@Entity('posts')
export class Post {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column('text')
  content: string;

  @Column({ nullable: true })
  thumbnail: string;  // URL ou path para a imagem

  @Column('simple-array')
  tags: string[];

  @Column({ default: 0 })
  likes: number;

  @Column({ default: 0 })
  shares: number;

  @Column({ default: 0 })
  comments: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'author_id' })
  author: User;

  @Column()
  author_id: string;

  @CreateDateColumn()
  created_at: Date;
}
```

Nota: usar `PrimaryGeneratedColumn('uuid')` ao invés de `PrimaryColumn` para geração automática.

### 2. Módulo Posts (`apps/api/src/posts/`)

Estrutura:
- `posts.module.ts` — importa `TypeOrmModule.forFeature([Post])`
- `posts.controller.ts` — `GET /posts` (com query params opcionais: `search`, `tags`, `sort`)
- `posts.service.ts` — lógica de busca e listagem
- `dto/post-response.dto.ts` — DTO de resposta (inclui dados do autor)

O controller expõe:
- `GET /posts` — lista com filtro por tags, busca por título, e sort (`recent` ou `popular`)
- `GET /posts/:id` — detalhe de um post

Sort: `recent` = order by `created_at DESC`, `popular` = order by `likes DESC`.

### 3. Registrar Post entity no `app.module.ts`

Adicionar `Post` ao array `entities` e `PostsModule` aos `imports`.

### 4. Seed (`apps/api/src/posts/seed/posts.seed.ts`)

Um comando ou script que cria ~10 posts mockados com:
- Títulos variados sobre programação (React, TypeScript, CSS, etc.)
- Tags variadas (React, Front-end, TypeScript, CSS, Acessibilidade)
- Thumbnails — alguns null (para testar placeholder), outros com imagens placeholder
- Associados a um user existente (ou criar user de seed junto)

Implementar como um NestJS CLI command ou um arquivo executável via `ts-node`/`npx`.

O seed deve criar um usuário "Julio" (julio@test.com) automaticamente se não existir, e associar os posts a ele.

### 5. Migrations

Com `synchronize: true` ativo, a tabela será criada automaticamente. Não precisa de migration manual para dev.

---

## Frontend (apps/web)

### 6. Componentes novos (Atomic Design)

**Atoms:**
- `apps/web/src/components/atoms/SearchInput/index.tsx` — campo de busca com ícone Material Icons "search"
- `apps/web/src/components/atoms/Tag/index.tsx` — chip de tag (variantes: selecionada com "x", e normal)
- `apps/web/src/components/atoms/Avatar/index.tsx` — imagem circular do autor

**Molecules:**
- `apps/web/src/components/molecules/PostCard/index.tsx` — card de post com thumbnail (ou placeholder), título, descrição, tags, ícones de interação (code/share/chat + contagem) e autor

**Organisms:**
- `apps/web/src/components/organisms/Sidebar/index.tsx` — menu lateral com Logo, botão "Publicar", links de navegação (Feed, Perfil, Sobre nós, Sair) usando Material Icons

**Templates:**
- `apps/web/src/components/templates/FeedTemplate/index.tsx` — layout com sidebar fixa + área de conteúdo

**Pages:**
- `apps/web/src/pages/FeedPage/index.tsx` — page que compõe tudo, busca posts da API, gerencia estado de filtros/tabs

### 7. Placeholder de thumbnail

Quando `post.thumbnail` for null/vazio, exibir um placeholder visual (fundo `bg-cinza-medio` com ícone `<>` centralizado ou texto "Code Connect"). Implementar direto no `PostCard`.

### 8. Service de posts (`apps/web/src/services/posts.ts`)

```typescript
export async function getPosts(params?: { search?: string; tags?: string[]; sort?: 'recent' | 'popular' }): Promise<Post[]>
```

Usa o axios instance já existente (`api`).

### 9. Rota no App.tsx

Adicionar `/feed` no router, importando `FeedPage`.

### 10. Assets a baixar do Figma

Do design, os thumbnails dos posts são imagens de exemplo (code editors) — não precisam ser baixados pois serão servidos pela API. O logo já existe em `/code_connect_junto.png`.

O que precisamos verificar:
- **Material Icons** — usar via CDN ou importar. O design usa ícones como: `search`, `feed`, `account_circle`, `info`, `logout`, `code`, `share`, `chat`, `close`. Adicionar a fonte Material Icons ao `index.html`.

---

## Design Visual (baseado no Figma)

- **Fundo:** `bg-grafite` (#00090E)
- **Sidebar:** `bg-cinza-escuro` (#171D1F), largura ~177px, rounded-lg
- **Cards:** thumbnail com fundo `bg-cinza-medio` (#888), parte inferior `bg-cinza-escuro` (#171D1F), rounded-lg
- **Tags nos cards:** `bg-cinza-escuro` com borda, texto `#171D1F` (nota: no design as tags parecem ter bg matching o card — ajustaremos para `bg-cinza-medio/20` com texto `#BCBCBC` para ficar visível)
- **Texto principal:** `text-[#BCBCBC]` (cinza claro)
- **Verde destaque:** `text-verde-destaque` para item ativo e botão "Publicar"
- **Tabs:** "Recentes" (order by created_at DESC) / "Populares" (order by likes DESC), ativa com underline verde + font semibold
- **Grid:** 2 colunas de cards, gap-6
- **Fonte:** Prompt (já em uso no projeto via Tailwind config presumido)

---

## Ordem de implementação

1. Backend: criar entidade Post + módulo + controller + service
2. Backend: registrar no app.module.ts
3. Backend: criar seed
4. Frontend: adicionar Material Icons ao index.html
5. Frontend: criar atoms (SearchInput, Tag, Avatar)
6. Frontend: criar PostCard molecule
7. Frontend: criar Sidebar organism
8. Frontend: criar FeedTemplate
9. Frontend: criar FeedPage + service + rota
10. Testes: adicionar testes para componentes novos

---

## Verificação

1. `docker compose up -d` para PostgreSQL
2. `pnpm api:dev` — API roda, tabela `posts` criada automaticamente
3. Executar seed: `cd apps/api && npx ts-node src/posts/seed/posts.seed.ts` (ou endpoint temporário)
4. `pnpm web:dev` — navegar para `/feed`, verificar que os posts aparecem
5. Testar busca por texto e filtro por tags
6. Verificar que posts sem thumbnail mostram placeholder
7. Rodar testes: `pnpm api:test` e testes do web com Vitest
