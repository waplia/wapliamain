# Waplia Admin Panel

Lightweight in-house CMS for the Waplia public site. Lives at **`/admin`** of
the running web app and talks to the API server (`@workspace/api-server`) via
the same-origin `/api/*` paths.

## First-time login

The API server seeds a single super-admin on first boot (idempotent). Provide
these env vars to control the bootstrap account:

| Variable | Where | Notes |
|---|---|---|
| `ADMIN_BOOTSTRAP_EMAIL` | shared env | Default email for the seeded super-admin. |
| `ADMIN_BOOTSTRAP_PASSWORD` | **secret** | Initial password — change immediately after first login. |
| `ADMIN_JWT_SECRET` | **secret** | Signing key for the auth cookie. **Must** be set to a long random string. |

After the first boot, look in the workflow logs for `Seeded super-admin user`.
Sign in at `/admin`, then go to **Admin users** to rotate or remove the
bootstrap account.

## Modules

| Path | Description |
|---|---|
| `/admin` | Dashboard with content + lead counts and recent leads. |
| `/admin/leads` | Inbox of contact-form submissions. View, change status, take notes, re-sync to CRM, export CSV. |
| `/admin/blogs` | Manage blog posts (Markdown). 105 posts seeded from `src/data/imported/blog/` on first boot. |
| `/admin/pages` | Custom standalone pages (Markdown), with optional menu inclusion. |
| `/admin/seo` | Per-path SEO overrides (title, description, canonical, og:image, noindex). |
| `/admin/menus` | JSON overrides for the `header` and `footer` navigation. Falls back to the built-in menus when empty. |
| `/admin/testimonials` | Customer testimonials shown across the site. |
| `/admin/faqs` | Frequently asked questions, grouped by category. |
| `/admin/media` | URL registry for images / assets — paste object-storage or CDN URLs and reuse them in posts and pages. |
| `/admin/contact` | Quick editor for `contact.email`, `contact.phone`, `contact.whatsapp`, `contact.address` settings. |
| `/admin/footer` | Edit the `footer.text` setting. Use **Menus** for the link structure. |
| `/admin/crm` | Configure the CRM webhook (URL, auth header, retries) and send a test payload. |
| `/admin/settings` | Generic key/value store for any other site setting. |
| `/admin/users` *(super-admin only)* | Add / remove / role-change other admin users. |

## Public site contract

The admin panel writes to the database. The public site reads through the API
server at the **public** endpoints:

- `GET /api/site-config` — settings, header/footer menus, testimonials, FAQs (cached 30 s).
- `GET /api/site-config/blogs[/:slug]` — blog index and individual posts.
- `GET /api/site-config/pages/:slug` — custom CMS pages.
- `GET /api/site-config/seo?path=…` — per-path SEO overrides.
- `POST /api/leads` — public lead intake with honeypot (`website_url`).
  The `ContactQuoteForm` component posts here; on a network failure it falls
  back to a `mailto:` so enquiries are never silently lost.

Wiring more public components to read these endpoints is intentionally
incremental — nothing on the public site breaks if the database is empty,
because the existing static data still ships in the bundle.

## CRM webhook payload

`POST <webhook URL>` with `Content-Type: application/json` and optional
`Authorization` header (configured in **CRM webhook**):

```json
{
  "id": 123,
  "name": "...", "email": "...", "phone": "...",
  "company": "...", "website": "...",
  "subject": "...", "service": "...", "budget": "...",
  "message": "...",
  "source": "contact-form",
  "pagePath": "/contact",
  "referrer": "...",
  "createdAt": "2026-05-14T02:25:24.572Z"
}
```

Failures are logged in `crm_sync_logs` and visible from the lead detail page;
use **Re-sync** to retry a single lead.

## Stack

- **DB** Postgres via `@workspace/db` (drizzle-orm + drizzle-kit). Schema in
  `lib/db/src/schema/index.ts`. Push with `pnpm --filter @workspace/db push`.
- **API** Express in `artifacts/api-server`. Auth via bcryptjs + JWT in an
  HttpOnly cookie. Mount points: `/api/admin/*`, `/api/leads`, `/api/site-config/*`.
- **UI** Lazy-loaded React SPA at `artifacts/waplia/src/admin/`, mounted from
  `App.tsx` for any path under `/admin`. Bypasses the public `Layout` so it
  renders chrome-free. Uses `wouter` for routing and the same `tailwindcss`
  design system as the public site.
- **Editor** A built-in lightweight Markdown editor with a write/preview
  toggle (no external WYSIWYG dependency).
