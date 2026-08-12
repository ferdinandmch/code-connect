# Plan: Integrar Frontend com Backend usando Axios

## Context

O frontend (React/Vite) tem formulários de login e registro puramente visuais — sem estado nos inputs, sem chamadas HTTP. O backend (NestJS) já tem endpoints de autenticação funcionais (`POST /auth/login`, `POST /users`, `GET /users/me`). Precisamos conectar os dois usando axios.

---

## Steps

### 1. Habilitar CORS no backend

**Arquivo:** `apps/api/src/main.ts`

Adicionar `app.enableCors()` antes do `app.listen()` para permitir requisições do Vite dev server (localhost:5173).

### 2. Instalar axios no frontend

```bash
cd apps/web && pnpm add axios
```

### 3. Criar camada de serviço HTTP

**Criar:** `apps/web/src/services/api.ts`
- Instância axios com `baseURL` via `import.meta.env.VITE_API_URL || 'http://localhost:3000'`
- Interceptor de request que injeta `Authorization: Bearer <token>` do localStorage

**Criar:** `apps/web/src/services/auth.ts`
- `login(email, password)` → POST `/auth/login` → `{ access_token }`
- `register(name, email, password)` → POST `/users` → `{ id, name, email }`
- `getMe()` → GET `/users/me` → `{ id, name, email }`

### 4. Fazer LoginForm controlado e integrado

**Arquivo:** `apps/web/src/components/organisms/LoginForm/index.tsx`
- Adicionar `useState` para `email`, `password`, `error`, `isLoading`
- Passar `value`/`onChange` aos `<Input>` (o atom já aceita essas props)
- No submit: chamar `login()`, salvar token no localStorage, navegar para `/profile`
- Em erro: mostrar mensagem (401 → "Credenciais inválidas")

### 5. Fazer RegisterForm controlado e integrado

**Arquivo:** `apps/web/src/components/organisms/RegisterForm/index.tsx`
- Mesmo padrão: `useState` para `name`, `email`, `password`, `error`, `isLoading`
- No submit: chamar `register()`, depois `login()` para obter token, navegar para `/profile`
- Em erro: 409 → "Email já cadastrado"

### 6. Criar página de perfil (placeholder)

**Criar:** `apps/web/src/pages/ProfilePage/index.tsx`
- Chama `getMe()` no mount via `useEffect`
- Exibe nome e email do usuário
- Se 401, limpa token e redireciona para `/login`

**Criar:** `apps/web/src/pages/ProfilePage/ProfilePage.test.tsx`
- Teste básico com mock do serviço

### 7. Atualizar rotas

**Arquivo:** `apps/web/src/App.tsx`
- Adicionar rota `/profile` → `<ProfilePage />`

### 8. Criar arquivo de env

**Criar:** `apps/web/.env.development`
```
VITE_API_URL=http://localhost:3000
```

---

## Key Files

- `apps/api/src/main.ts` — habilitar CORS
- `apps/web/src/services/api.ts` — instância axios (novo)
- `apps/web/src/services/auth.ts` — funções de auth (novo)
- `apps/web/src/components/organisms/LoginForm/index.tsx` — tornar controlado + API
- `apps/web/src/components/organisms/RegisterForm/index.tsx` — tornar controlado + API
- `apps/web/src/pages/ProfilePage/index.tsx` — página de perfil (novo)
- `apps/web/src/App.tsx` — nova rota
- `apps/web/src/components/atoms/Input/index.tsx` — já suporta `value`/`onChange`, sem alteração necessária

---

## Verification

1. `pnpm api:dev` — API rodando na porta 3000
2. `pnpm web:dev` — Frontend rodando na porta 5173
3. Acessar `/register`, preencher formulário, submeter → deve criar usuário e redirecionar para `/profile`
4. Acessar `/login`, usar credenciais criadas → deve redirecionar para `/profile` mostrando nome e email
5. Recarregar `/profile` → token persiste no localStorage, dados recarregam
6. Testar erro: login com credenciais erradas → mensagem de erro aparece
7. `cd apps/web && pnpm test` — testes existentes continuam passando
