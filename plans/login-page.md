# Login Page Implementation Plan

## Context

The project needs a Login page matching the provided design screenshot. The current web app is a bare Vite + React starter with no components, no routing, no Tailwind, and no tests. The CLAUDE.md mandates Tailwind CSS and Atomic Design. A Registration page will share the same layout (two-column card: banner left + form right), so components must be designed for reuse from the start.

## Phase 1 — Infrastructure Setup

### Install dependencies (from `apps/web`):

```bash
pnpm add -D tailwindcss @tailwindcss/vite
pnpm add react-router
pnpm add -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

### Configuration changes:

- **`vite.config.ts`** — Add `@tailwindcss/vite` plugin + Vitest config
- **`src/index.css`** — Replace all content with `@import "tailwindcss";` plus custom theme tokens (dark palette colors, green accent)
- **Create `src/test/setup.ts`** — Import `@testing-library/jest-dom`
- **`tsconfig.app.json`** — Add `"types": ["vitest/globals"]`
- **`package.json`** — Add `"test": "vitest run"`, `"test:watch": "vitest"`
- **Delete `src/App.css`** — No longer needed

## Phase 2 — Component Breakdown (Atomic Design)

### Atoms (`src/components/atoms/`)

| Component | Props | Notes |
|-----------|-------|-------|
| **Button** | `variant: "primary" \| "social"`, `children`, `type`, `onClick` | Green full-width primary; bordered icon-style social |
| **Input** | `label`, `type`, `placeholder`, `id` | Renders `<label>` + `<input>` together |
| **Checkbox** | `label`, `checked`, `onChange` | Green-accented checkbox with label |
| **Divider** | `text` | Horizontal lines with centered text between them |
| **Link** | `to`, `variant: "default" \| "accent"`, `children` | Wraps React Router `<Link>` |

### Molecules (`src/components/molecules/`)

| Component | Composes | Notes |
|-----------|----------|-------|
| **SocialButton** | Button (social) + `<img>` | Icon image + text label for OAuth providers |
| **SocialLoginGroup** | Divider + SocialButton[] | "ou entre com outras contas" + GitHub/Gmail buttons |

### Organisms (`src/components/organisms/`)

| Component | Composes | Notes |
|-----------|----------|-------|
| **LoginForm** | Input, Checkbox, Link, Button, SocialLoginGroup | Full right-column form content |

### Templates (`src/components/templates/`)

| Component | Props | Notes |
|-----------|-------|-------|
| **AuthTemplate** | `bannerSrc`, `bannerAlt`, `children` | Dark background, centered card, two-column grid. Left: banner image. Right: `{children}` slot. Reused by Login and future Registration pages |

### Pages (`src/pages/`)

| Component | Composes |
|-----------|----------|
| **LoginPage** | `<AuthTemplate bannerSrc="/banner-login.png">` + `<LoginForm />` |

## Phase 3 — File Structure

```
src/
  test/setup.ts
  components/
    atoms/
      Button/index.tsx + Button.test.tsx
      Input/index.tsx + Input.test.tsx
      Checkbox/index.tsx + Checkbox.test.tsx
      Divider/index.tsx + Divider.test.tsx
      Link/index.tsx + Link.test.tsx
    molecules/
      SocialButton/index.tsx + SocialButton.test.tsx
      SocialLoginGroup/index.tsx + SocialLoginGroup.test.tsx
    organisms/
      LoginForm/index.tsx + LoginForm.test.tsx
    templates/
      AuthTemplate/index.tsx + AuthTemplate.test.tsx
  pages/
    LoginPage/index.tsx + LoginPage.test.tsx
  App.tsx          (Router setup, route /login)
  main.tsx         (unchanged)
  index.css        (Tailwind + custom theme)
```

## Phase 4 — Visual Design Tokens (from screenshot)

- Page background: `#0D1117` (near-black with subtle watermark logos)
- Card background: `#1C2432` (dark slate)
- Card border: `border-gray-700/50`
- Input background: `#2A3444` with `border-gray-600`
- Input text/placeholder: gray-400
- Labels: white/gray-200
- Primary button: `bg-emerald-400 hover:bg-emerald-500 text-gray-900` (green)
- Accent link text: `text-emerald-400`
- Divider lines: `border-gray-600`, text `text-gray-400`
- Heading: white, bold
- Subtitle: gray-300

## Phase 5 — Routing

In `App.tsx`:
```tsx
<BrowserRouter>
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/" element={<Navigate to="/login" />} />
  </Routes>
</BrowserRouter>
```

## Phase 6 — Implementation Order

1. Infrastructure (deps, config, delete old CSS)
2. Atoms (all 5 in parallel — no interdependencies)
3. Molecules (SocialButton, SocialLoginGroup)
4. Template (AuthTemplate)
5. Organism (LoginForm)
6. Page (LoginPage) + Routing in App.tsx
7. Tests for each component

## Verification

1. Run `pnpm dev` — page loads at `localhost:5173/login`
2. Visually compare with the screenshot (dark bg, card layout, green button, social icons)
3. Run `pnpm test` — all component tests pass
4. Check responsive behavior (single column on mobile)
5. Verify reuse readiness: `AuthTemplate` accepts any children + different banner
