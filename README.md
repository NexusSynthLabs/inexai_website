# INEXAI — marketing site (Next.js)

Next.js 16 (App Router) + React 19 + TypeScript. No UI libraries, no web fonts, no CDN — the only
runtime dependencies are `next`, `react` and `react-dom`. Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:5178
npm run build    # production build (also type-checks)
npm run start    # serve the build on http://localhost:5179
```

## Where things live

| Path | What |
| --- | --- |
| `lib/content.ts` | **All copy and demo data** (stats, agents, benchmark scores, solutions, posts, contacts, console scenarios). Edit text here. |
| `app/layout.tsx` | `<html>`, metadata / Open Graph, header, footer |
| `app/page.tsx` | Section order of the home page |
| `app/globals.css` | All styles (design tokens at the top) |
| `app/icon.svg` | Favicon |
| `components/` | One file per section; files starting with `'use client'` are the interactive parts (canvas animations, demo console, tabs, form) |

## Before launch

- Every number on the page is a placeholder (stats, INEXAI-Bench scores, KPIs, console results). Replace or remove them.
- The demo form only validates in the browser and sends nothing — see the TODO in `components/DemoForm.tsx`
  (add a Route Handler such as `app/api/demo-request/route.ts` or a Server Action).
- Contact details (company, email, phone, address) live in `CONTACTS` in `lib/content.ts`. Research links and
  Privacy/Terms links are still placeholders.
- Hosting on a server in mainland China requires an ICP filing (see the comment in `components/Footer.tsx`).

## Renaming the brand

The brand name is **INEXAI** (code-style identifiers in the demo snippets use lowercase `inexai`). The legal company
name, Nexus Synth Labs, Inc., is set as `BRAND.company` and shown in the footer copyright. To change the brand, replace
`INEXAI` and `inexai` across `lib/`, `components/` and `app/` (the name in `lib/content.ts` drives the header,
footer, metadata and footer wordmark).

## Static hosting

The site has no server-side features, so it can also be exported as plain files: uncomment `output: 'export'`
in `next.config.ts` and run `npm run build` — the site is written to `out/`. Upload the contents of `out/` to the
web root of any static host (Nginx, S3, Cloudflare Pages, Netlify…). Asset URLs are absolute (`/_next/…`), so serve
it from the domain root (or set `basePath` for a sub-path) and preview it through a local server such as
`npx serve out` — opening `out/index.html` straight from disk shows an unstyled page.
