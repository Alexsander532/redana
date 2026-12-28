# Redana — Landing Page

Landing page minimalista para SaaS de correção de redação do ENEM.

## Stack (SEO/GEO)

- **Astro** — HTML estático, rápido, excelente para SEO
- CSS próprio, sem runtime pesado
- Schema.org (Organization, WebSite, SoftwareApplication, FAQPage)
- Meta tags Open Graph + Twitter
- `lang="pt-BR"`, canonical, robots.txt

## Planos

Os textos e preços ficam em `src/config.ts`. A referência é `Redana/docs/06-planos-e-monetizacao.md`.

| Plano | Preço | Correções |
|---|---|---|
| Grátis | R$ 0 | 5 por mês |
| Mensal | R$ 9,90/mês | Até 30 por mês |
| Passe ENEM 2027 | R$ 79,90 uma vez | Até 30 por mês |

A variação de preço do passe ao longo do ano ainda é proposta e não aparece na página.

## Pré-lançamento

Sem `PUBLIC_APP_URL`, os botões dizem "Quero ser avisado" e abrem um e-mail. Defina a variável para ligar a LP à plataforma:

```bash
PUBLIC_APP_URL=https://app.redana.com.br npm run build
```

## Rodar local

```bash
cd redana
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Estrutura

```
src/
  config.ts                  # planos, dúvidas e links
  layouts/BaseLayout.astro   # SEO + JSON-LD
  pages/index.astro          # página
  scripts/lp.js              # abertura e filme da folha
  styles/lp.css
  vendor/scroll-craft/       # motor de scroll (MIT, nateherkai/scroll-craft)
```

O tempo do filme segue a receita do Motionsites-AI/cinematic-scroll. Quem pede menos movimento no sistema vê a página sem animação.
