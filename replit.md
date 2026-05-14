# [Project name]

_Replace the heading above with the project's name, and this line with one sentence describing what this app does for users._

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details

## Admin panel
Lightweight CMS lives at `/admin` of the waplia app. See `artifacts/waplia/ADMIN_README.md` for module overview, bootstrap credentials, and CRM webhook payload format. Backed by `@workspace/api-server` routes under `/api/admin/*`, `/api/leads`, and `/api/site-config/*`.

### CMS pages (services / industries / trending / hire)
- Stored in `cms_pages` (kind + slug unique). Each row mirrors the static `imported/**/<slug>.json` shape (intro paragraphs, sections, FAQs, hero, meta).
- The api-server **auto-seeds** from `artifacts/waplia/src/data/imported/**` on first boot when the table is empty. The Re-import button under each list calls `POST /admin/seed/cms` (super-admin only) and is **idempotent**: it inserts new slugs and refreshes only metadata (title/h1/description/hero) on existing rows, **never overwriting manual body edits**. `source` field tracks `imported` vs `manual`.
- Public site reads `GET /api/site-config/cms/:kind/:slug` first via `loadImportedPage` and falls back to bundled static JSON if the API is unreachable — SEO never regresses.

### Blog scheduling, taxonomy & FAQ placement
- `blog_posts.scheduledAt` hides posts from `/api/site-config/blogs` and the public list until the timestamp passes.
- `blog_posts.showToc` toggles the in-article table of contents.
- `blog_categories` / `blog_tags` are managed under `/admin/blog-taxonomy` and offered as datalist suggestions inside the blog editor (posts still store free-text `category` and `tags[]` for back-compat).
- `faqs.placement` (e.g. `global`, `service:web-development-services`) lets the same FAQ table feed multiple page-scoped FAQ blocks via `GET /api/site-config/faqs?placement=…`.
