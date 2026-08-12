# Register Page Implementation Plan

## Context

A LoginPage já existe e funciona com AuthTemplate + LoginForm + atoms reutilizáveis. Agora precisamos criar a RegisterPage (cadastro) baseada no design Figma (node 155:3469). A estrutura é muito similar à LoginPage, permitindo grande reuso dos componentes existentes. Também há diferenças de estilo entre a implementação atual e o Figma que precisam ser corrigidas.

## Diferenças de Estilo (Figma vs Implementação Atual)

| Elemento | Atual | Figma |
|----------|-------|-------|
| Input bg | `#2A3444` (escuro) | `#888` (cinza médio) |
| Input border | `border-gray-600` | sem borda visível |
| Input text color | `text-gray-100` | `text-[#171d1f]` (escuro) |
| Button bg | `bg-emerald-400` | `bg-[#81fe88]` (verde neon) |
| Card bg | `#1C2432` (azulado) | `#171D1F` (neutro escuro) |
| Page bg | `#0D1117` | `#00090e` (quase igual) |
| Title font | text-2xl font-bold | text-[31px] font-semibold (Prompt) |
| Subtitle | text-sm text-gray-300 | text-[22px] text-[#e1e1e1] |
| Link accent | `emerald-400` | `#81fe88` |

## Plano de Implementação

### 1. Ajustar Atoms/Template para alinhar com Figma

**Arquivos a alterar:**
- `apps/web/src/components/atoms/Input/index.tsx` — trocar bg para `#888`, remover border, text escuro no input
- `apps/web/src/components/atoms/Button/index.tsx` — trocar `bg-emerald-400` por `bg-[#81fe88]`, hover para `bg-[#6ee075]`
- `apps/web/src/components/atoms/Link/index.tsx` — trocar `text-emerald-400` por `text-[#81fe88]`
- `apps/web/src/components/templates/AuthTemplate/index.tsx` — trocar card bg para `#171D1F`

### 2. Criar RegisterForm (organism)

**Novo arquivo:** `apps/web/src/components/organisms/RegisterForm/index.tsx`

Reutiliza: `Input`, `Checkbox`, `Button`, `Link`, `SocialLoginGroup`

Estrutura:
- Título: "Cadastro" (h1, semibold, grande)
- Subtítulo: "Olá! Preencha seus dados."
- Input Nome (text, placeholder "Nome completo")
- Input Email (email, placeholder "Digite seu email")
- Input Senha (password, placeholder "••••••")
- Checkbox "Lembrar-me" (abaixo da senha)
- Button "Cadastrar →"
- SocialLoginGroup (mesmo da login)
- Link: "Já tem conta? Faça seu login!" → /login

### 3. Criar RegisterPage (page)

**Novo arquivo:** `apps/web/src/pages/RegisterPage/index.tsx`

Compõe `AuthTemplate` + `RegisterForm`, usando banner diferente (`/banner-cadastro.png`).

### 4. Adicionar Rota

**Alterar:** `apps/web/src/App.tsx` — adicionar rota `/register` → `RegisterPage`

### 5. Testes

**Novos arquivos:**
- `apps/web/src/components/organisms/RegisterForm/RegisterForm.test.tsx`
- `apps/web/src/pages/RegisterPage/RegisterPage.test.tsx`

### 6. Asset do Banner

Será necessário ter `/banner-cadastro.png` em `apps/web/public/`. Se não existir, usar o mesmo banner da login temporariamente ou baixar do Figma.

## Verificação

1. `pnpm web:dev` — abrir `/register` no browser, conferir layout
2. Conferir que `/login` não regrediu com os ajustes de estilo
3. `cd apps/web && pnpm test` — rodar testes
4. Comparar visualmente com screenshot do Figma
