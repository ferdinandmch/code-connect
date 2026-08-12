# Plano de Correções Lighthouse — Login Page

## Contexto

O Lighthouse reportou problemas de acessibilidade (WCAG 2 AA), performance e SEO na página `/login`. Os testes automatizados com vitest-axe passaram porque o axe-core em jsdom não detecta contraste de cor nem problemas de HTML externo ao componente (como `<html lang>`). As correções abaixo atacam os problemas reais encontrados no relatório.

---

## 1. Acessibilidade (WCAG 2 AA)

### 1.1 `<html lang="pt-BR">` — idioma da página
- **Arquivo:** `apps/web/index.html`
- **Correção:** Trocar `lang="en"` por `lang="pt-BR"` (o conteúdo é em português)

### 1.2 Formulários semânticos (`<form>`)
- **Arquivos:** `apps/web/src/components/organisms/LoginForm/index.tsx`, `RegisterForm/index.tsx`
- **Correção:** Trocar o `<div>` raiz por `<form>` com `onSubmit={(e) => e.preventDefault()}`

### 1.3 Focus visible em todos os interativos
- **Arquivo:** `apps/web/src/index.css`
- **Correção:** Adicionar regra global de foco:
  ```css
  @layer base {
    :focus-visible {
      outline: 2px solid var(--color-verde-destaque);
      outline-offset: 2px;
    }
  }
  ```
- **Arquivos de componentes:** Adicionar `focus-visible:ring-2 focus-visible:ring-verde-destaque` nos componentes Button, Checkbox e Link que ainda não têm

### 1.4 Contraste de cor (4.5:1 mínimo para texto normal)
- **Checkbox label:** `text-cinza-medio` (#888888) sobre `bg-grafite` (#00090e) = ~5.5:1 OK, mas sobre `bg-cinza-escuro` (#171d1f) = ~4.2:1 — borderline. Trocar para `text-offwhite` (#e1e1e1)
- **Link default:** `text-gray-400` (~#9CA3AF) sobre fundo escuro — trocar para `text-offwhite` que garante 4.5:1+
- **Paragraph text-gray-300:** Verificar contraste, se necessário subir para `text-offwhite`

### 1.5 Caractere → (seta) em botões/links
- **Arquivos:** LoginForm, RegisterForm
- **Correção:** Envolver a seta em `<span aria-hidden="true">` para que screen readers não leiam "seta para direita"

### 1.6 Title descritivo
- **Arquivo:** `apps/web/index.html`
- **Correção:** Trocar `<title>web</title>` por `<title>Code Connect</title>`

### 1.7 Meta description
- **Arquivo:** `apps/web/index.html`
- **Correção:** Adicionar `<meta name="description" content="Code Connect — plataforma para desenvolvedores se conectarem e compartilharem código.">`

---

## 2. Performance (FCP 2.5s, LCP 4.9s)

### 2.1 Otimizar imagens de banner (impacto direto no LCP)
- **Arquivos:** `apps/web/public/banner-login.png` (320K), `apps/web/public/banner-cadastro.png` (1.4M)
- **Correção:** Converter para WebP/AVIF com qualidade 80 (ferramenta: `sharp` ou `squoosh-cli`). Meta: < 100K cada
- **Alternativa mínima:** Adicionar `width` e `height` explícitos no `<img>` + `loading="lazy"` nos banners que não são LCP, `fetchpriority="high"` no que é LCP

### 2.2 Atributos de dimensão em imagens (evita layout shift / CLS)
- **Arquivo:** `apps/web/src/components/templates/AuthTemplate/index.tsx`
- **Correção:** Adicionar `width` e `height` em todas as `<img>` do template (banner, watermarks)

### 2.3 Preload do banner LCP
- **Arquivo:** `apps/web/index.html`
- **Correção:** Adicionar `<link rel="preload" as="image" href="/banner-login.png">` (apenas para a rota principal)
- **Nota:** Não há SSR, então preload estático no HTML é a melhor opção

### 2.4 Lazy loading para imagens abaixo do fold
- **Arquivo:** `AuthTemplate/index.tsx`
- **Correção:** Adicionar `loading="lazy"` nas imagens de watermark e `loading="eager"` + `fetchpriority="high"` no banner

---

## 3. SEO / Best Practices

### 3.1 HTTPS
- O relatório aponta requisições inseguras a `translate.google.com` — isso vem da extensão Google Translate do navegador, **não é problema do app**. Ignorar.

### 3.2 Meta viewport (já OK)
- Já tem `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`

---

## Arquivos a modificar (resumo)

| Arquivo | Mudança |
|---------|---------|
| `apps/web/index.html` | lang, title, meta description, preload |
| `apps/web/src/index.css` | focus-visible global |
| `apps/web/src/components/atoms/Button/index.tsx` | focus-visible ring |
| `apps/web/src/components/atoms/Checkbox/index.tsx` | cor do label, focus ring |
| `apps/web/src/components/atoms/Link/index.tsx` | cor default, focus ring |
| `apps/web/src/components/organisms/LoginForm/index.tsx` | div→form, seta aria-hidden |
| `apps/web/src/components/organisms/RegisterForm/index.tsx` | div→form, seta aria-hidden |
| `apps/web/src/components/templates/AuthTemplate/index.tsx` | lazy loading, dimensões img |

---

## Verificação

1. `pnpm web:dev` → abrir http://localhost:5173/login
2. Rodar Lighthouse novamente no Chrome DevTools e comparar scores
3. `pnpm test` — garantir que todos os testes (incluindo axe) continuam passando
4. Tab navigation manual — verificar focus ring visível em todos os elementos interativos
5. Verificar com extensão axe DevTools que não há violações WCAG 2 AA
