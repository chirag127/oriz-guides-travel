# Oriz Travel blog hub: agent instructions

Static Astro 7 blog hub served at `https://oriz.in/blog/travel/` from its own assets-only Cloudflare Worker. Read `okf/index.md` first.

## Location

- Repository `chirag127/oriz-blog-travel`, checked out as the submodule `hubs/oriz-blog-travel` inside the blog umbrella `chirag127/oriz-guides`.
- `oriz-guides` is itself the `guides/` submodule of the top umbrella `chirag127/oriz-root` (home site, with `apps/` = `oriz-apps` and `kit/` = `oriz-kit`).
- Shared blog work (the `/blog/` index, `/blog/rss.xml`, redirects, cross-hub checks, taxonomy and blog rules, new-hub template) lives in `oriz-guides`, not here.
- This repo builds on its own. It reads no sibling folders; the `@chirag127/*` packages come from `vendor/` tarballs.
- Commit and push here first, then bump the pointer in `oriz-guides`.

## Stack

- Astro 7 (`output: 'static'`, `trailingSlash: 'always'`, `base: '/blog/travel'`), React 19 islands only for charts.
- Look copied from `oriz-finance`: full width, left sidebar, rounded auto-fit card grid, shared `@chirag127/oriz-shell` header ("Oriz Travel"), 18px base text, header not sticky on desktop.
- `@chirag127/oriz-design` and `@chirag127/oriz-shell` come from `../../../../../../../oriz-misc/subs/oriz-kit/packages/*` via `file:` links. Do not edit oriz-kit from this repo.
- Build runs `scripts/build-content.ts`, `astro build`, then Pagefind (`pagefind --site dist --output-subdir pagefind`).
- MDX compiled at build time (`@mdx-js/mdx`, `fumadocs-core/mdx-plugins` for GFM and Mermaid, custom remark plugins for TOC, FAQ JSON-LD and glossary popovers) and rendered to static HTML in `src/lib/mdx.tsx`. No MDX runtime ships to the browser.
- Charts (`recharts`) and diagrams (`mermaid`) load on demand from `src/scripts/islands.ts` when near the viewport.
- TypeScript strict, Biome, Vitest, Wrangler 4.173.1 (assets-only Worker, `assets.base_path: '/blog/travel'`, `not_found_handling: '404-page'`, `run_worker_first: false`).

## Commands

Use npm, not pnpm, on Windows (`npm install --legacy-peer-deps`). Each command exits non-zero on failure.

| Job | Command | Healthy output (tail) |
| --- | --- | --- |
| Validate content | `npm run content` | `Content OK: N posts (...), M FAQ items.` |
| Type-check | `npm run typecheck` | `0 errors` |
| Lint and format check | `npm run lint` | `Checked N files in ...ms. No fixes applied.` |
| Unit tests | `npm test` | `Test Files  1 passed (1)` |
| Build | `npm run build` | `Finished in ... seconds` (Pagefind) |
| JS budget (300 KB) | `npm run check:budget` | `Budget OK (...)` |
| File count (< 19,000) | `npm run check:files` | `File count OK: N files in dist (limit 19000)` |
| Local preview | `npm run preview` | `http://localhost:4321/blog/travel/` |
| Deploy | `npm run deploy` | `Deployed oriz-blog-travel triggers` |

## Rules

- Keep every page at or under 300 KB gzipped first-load JS (`check:budget`).
- Keep `dist/` under 19,000 files (`check:files`).
- Posts live at `content/<category>/<subcategory>/<slug>.mdx` and follow `src/lib/schema.ts`.
- Never show ads on posts with `sensitive: true` or on any AI output panel.
- Never add `oriz.in` routes in `wrangler.jsonc` until the Finalize stage; previews deploy to `workers.dev`.
- Keep `base` in `astro.config.mjs`, `BASE_PATH` in `src/lib/site.ts`, `assets.base_path` in `wrangler.jsonc`, and `/blog/travel/` in `public/_headers` identical.

## Knowledge

- OKF v0.3 bundle in `okf/`. Update notes in place. Never create `CLAUDE.md` or `log.md`.
