# TacEdge website

Single-screen company website for TACEDGE (tacedge.co.nz). Next.js static
export, no backend.

## Run

```bash
npm install
npm run dev      # local development
npm run build    # static export to out/ (then strips the unused JS runtime)
```

## Where things live

- `content/site.ts`: all copy, locked to the approved desktop and mobile designs.
- `app/page.tsx`: the page. `app/layout.tsx`: fonts, SEO and social metadata.
- `app/globals.css`: brand tokens and the responsive layout. Do not add colours.
- `public/media/hero-anchored-slope.webp`: hero photograph (forest-tinted original). The fade over it is CSS in `globals.css`.
- `public/og-image.jpg`: 1200 x 630 social sharing card.
- `public/_redirects`, `public/_headers`: Cloudflare Pages redirects and headers.
  Retired pages (/about, /contact, /platform, /ground-engineering, /privacy,
  /styleguide) redirect 301 to /.
- `public/media/`, `public/product/`: files kept at their existing URLs because
  collateral and earlier posts link to them. Not used by the page.
- `scripts/strip-runtime.mjs`: post-build step. The page has no interactive
  components, so the Next.js hydration runtime is removed from the exported HTML.

## Deployment

- **Cloudflare Pages** (project `tacedge-website`, Git integration) builds
  `npm run build` and serves `out/`. Production branch:
  `claude/new-session-d7yqqw`. Every other pushed branch gets a preview at
  `https://<branch>.tacedge-website.pages.dev`.
- **GitHub Pages** (`.github/workflows/deploy-pages.yml`) also builds the site
  under `/Website` together with the budget demo at `/Website/budget/`.

## Rollback

The previous multi-page site is commit `c3c58fa` on the production branch
(Cloudflare deployment `858723b8`, https://858723b8.tacedge-website.pages.dev).
Fastest: in Cloudflare, Workers & Pages > tacedge-website > Deployments, choose
the last production deployment before the refresh and select *Rollback*.
In Git: `git revert -m 1 <merge commit>` on the production branch and push.

## Copy rules

Primary CTA is "Arrange a demonstration". Configure, Capture, Confirm is the
whole spine (release is the outcome of Confirm, never a fourth stage).
NZ spelling, no em dashes, ochre and brick never decorative.

## Budget app

`budget/` contains **TAC-EDGE Finance**, the private budgeting PWA (React + Vite + Supabase).
It is a separate workspace with its own dependencies and deployment. See `budget/README.md`.
