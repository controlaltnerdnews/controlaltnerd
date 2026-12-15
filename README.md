# CTRL+ALT+NERD — Frontend

Frontend do portal em **Next.js + React + TypeScript + Tailwind CSS** (App Router),
consumindo o WordPress headless pela REST API.

## Rodar localmente

```bash
npm install
cp .env.example .env.local   # ajuste as variáveis
npm run dev                  # http://localhost:3000
```

Produção: `npm run build` e depois `npm run start`.
Qualidade: `npm run typecheck` e `npm run lint`.

## Variáveis de ambiente

Veja `.env.example`. As principais:

| Variável | Para quê |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública do portal (SEO, sitemap, compartilhamento) |
| `NEXT_PUBLIC_WORDPRESS_API_URL` | REST API do WordPress, ex.: `https://cms.seudominio.com.br/wp-json` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 (opcional) |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` / `..._SLOT_*` | AdSense (opcional) |
| `NEWSLETTER_WEBHOOK_URL` / `CONTACT_WEBHOOK_URL` | Destino dos formulários (servidor) |

Sem `NEXT_PUBLIC_WORDPRESS_API_URL`, o portal mostra **conteúdo de demonstração
claramente rotulado** (não são notícias reais). Ao conectar o WordPress, as
matérias, lançamentos e episódios reais substituem os exemplos automaticamente.

## Estrutura

- `app/` — rotas: home, `categoria/[slug]`, `noticia/[slug]`, `busca`,
  `lancamentos`, `podcast`, `sobre`, `contato`, `api/*`, `sitemap.ts`, `robots.ts`
- `components/` — Header, Footer, cards, formulários, compartilhamento, anúncios
- `lib/wordpress.ts` — integração REST (posts, categorias, busca, CPTs) com fallback
- `lib/demo-data.ts` — exemplos de demonstração
- `public/images/` — logo e foto/ilustração da equipe

Documentação completa para a equipe: pasta `../documentation/`.
