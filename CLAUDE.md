# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Monorepo Structure

pnpm workspace with two apps under `apps/`:
- **`apps/api`** — NestJS 11 backend (Node.js, CommonJS, port 3000)
- **`apps/web`** — React 19 + Vite 8 frontend (ESM, HMR)

Each app has its own `node_modules`, `package.json`, and lockfile. There are no shared packages.

## Commands

Run from the **root** for cross-app tasks:

```bash
pnpm api:dev          # API in watch mode
pnpm web:dev          # Web dev server with HMR
pnpm api:test         # Run API tests (Jest)
pnpm api:build        # Compile API to dist/
pnpm web:build        # Type-check + bundle web
```

Run from **`apps/api`** for API-specific tasks:

```bash
pnpm test:watch       # Jest in watch mode
pnpm test:cov         # Coverage report
pnpm test:e2e         # End-to-end tests (jest-e2e.json config)
pnpm lint             # ESLint + Prettier (auto-fix)
pnpm format           # Prettier only
```

Run from **`apps/web`** for web-specific tasks:

```bash
pnpm lint             # oxlint (Rust-based, fast)
```

To run a single API test file:
```bash
cd apps/api && pnpm test -- src/app.controller.spec.ts
```

## Architecture

### API (NestJS)

Standard NestJS module structure — entry at `src/main.ts`, root module at `src/app.module.ts`. Controllers handle routing, services hold business logic. Decorators require `emitDecoratorMetadata: true` (already set in `tsconfig.json`). Build output goes to `dist/`, which is wiped on each build (`deleteOutDir: true` in `nest-cli.json`).

### Web (React + Vite)

Entry at `src/main.tsx`, root component at `src/App.tsx`. TypeScript configured with `bundler` module resolution (Vite handles imports). Strict unused-variable checks are enabled — all declared variables must be used.

### Linting differences between apps

- **API**: ESLint 9 with `typescript-eslint` + `eslint-plugin-prettier`
- **Web**: `oxlint` (no ESLint) — faster but different rule set; no auto-fix for all rules

## Frontend Conventions

### Atomic Design

Organize components under `src/components/` following Atomic Design:

```
src/components/
  atoms/       # Smallest units: Button, Input, Label, Icon
  molecules/   # Combinations of atoms: FormField, SearchBar
  organisms/   # Complex sections: Header, PostCard, CommentList
  templates/   # Page layouts (structure, no data)
src/pages/     # Route-level components that compose templates
```

Every component lives in its own folder with an `index.tsx` and a co-located test file:

```
atoms/Button/
  index.tsx
  Button.test.tsx
```

### Tailwind CSS

Use Tailwind utility classes directly in JSX. Avoid custom CSS files for styling — extract repeated class combinations into components, not CSS classes.

### Component Tests

Every component must have a test covering its essential use. Use the testing library available in the project. Tests live alongside the component (`ComponentName.test.tsx`) and must cover at minimum: renders without crashing + primary interactive behavior (if any).

## Backend Conventions

### REST Principles

Controllers must follow REST strictly:

- **Resource-based URLs**: nouns, not verbs — `/posts`, `/posts/:id`, never `/getPosts`
- **HTTP verbs**: `GET` read, `POST` create, `PUT`/`PATCH` update, `DELETE` remove
- **Status codes**: `200` OK, `201` Created (with `Location` header), `204` No Content, `400` Bad Request, `404` Not Found, `409` Conflict, `422` Unprocessable Entity
- **Response shape**: return the resource (or array) directly — no envelope like `{ data: [...] }` unless pagination metadata is required
- **Stateless**: no session state on the server; auth via token in `Authorization` header
- **Plural resource names**: `/users`, `/posts`, `/comments`

Nested resources are allowed for strong ownership (e.g. `GET /posts/:id/comments`), but avoid going deeper than two levels.

## Git

Both apps follow **Conventional Commits**:

```
<type>(optional scope): <description>

feat(web): add PostCard atom component
fix(api): return 404 when post not found
chore: update pnpm lockfile
test(web): add Button smoke test
refactor(api): extract PostsService from controller
```

Types: `feat`, `fix`, `chore`, `test`, `refactor`, `docs`, `style`, `perf`, `ci`. Breaking changes must include `BREAKING CHANGE:` in the commit body or a `!` after the type (e.g. `feat!:`).
