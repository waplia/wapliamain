# Waplia Website Import Audit

This file tracks the migration of static, bundled content into the
database-backed CMS introduced in task #19. The public site keeps
working when the database is empty or unreachable because every
DB-backed reader falls back to the original bundled data.

## Modules now backed by the CMS (DB is source of truth, bundle is fallback)

| Module | DB table | Public read endpoint | Static fallback |
|---|---|---|---|
| Blog index + posts | `blog_posts` | `GET /api/blogs`, `GET /api/blogs/:slug` | `src/data/blogIndex.ts` + `src/data/imported/blog/*.json` |
| Site settings (footer text, contact email/phone/address, social links) | `site_settings` | `GET /api/site-config` (`settings`) | `src/data/companyInfo.ts` |
| Header / footer menus | `nav_menus` | `GET /api/site-config` (`menus`) | Hard-coded arrays in `Navbar.tsx` / `Footer.tsx` |
| Testimonials | `testimonials` | `GET /api/site-config` (`testimonials`) | none yet — section hidden when empty |
| FAQs | `faqs` | `GET /api/site-config` (`faqs`) | Per-page hard-coded FAQ blocks |
| Custom standalone pages | `pages` | `GET /api/site-config/pages/:slug` | n/a (CMS-only feature) |
| Per-path SEO overrides | `seo_overrides` | `GET /api/site-config/seo?path=…` | `<SEO>` defaults |
| Lead intake (contact form, etc.) | `leads` | `POST /api/leads` | `mailto:` fallback inside `ContactQuoteForm` |
| CRM webhook | `crm_settings`, `crm_sync_logs` | n/a (admin-only) | n/a |

## Bootstrap / restore procedure

1. Set the env vars described in `artifacts/waplia/ADMIN_PANEL_GUIDE.md`
   (`ADMIN_JWT_SECRET`, `ADMIN_BOOTSTRAP_EMAIL`,
   `ADMIN_BOOTSTRAP_PASSWORD`).
2. Start the API server. On first boot it will:
   - Migrate any legacy roles (`super-admin` → `super_admin`,
     `admin` → `editor`).
   - Sync the bootstrap super-admin row from the env (idempotent —
     the password is reset to the env value on every boot until you
     remove the env vars).
   - Import every `*.json` file from
     `artifacts/waplia/src/data/imported/blog/` into `blog_posts`
     (skipped when at least one row already exists).
   - Seed default `site.name` / `site.tagline` settings.
3. Sign in at `/admin` and verify content via the dashboard.

## What is intentionally still static

These modules still ship purely from the source bundle and have not
been migrated yet:

- Services pages (`src/data/services.ts`)
- Industries pages (`src/data/industries.ts`)
- Portfolio entries (`src/data/portfolio.ts`)
- Legal pages (`src/pages/legal/*`)
- Hire-developer detail data
- Career page

These can be moved to the CMS in follow-up tasks; the patterns
established by Blog and Pages can be reused. None of them block the
public site from running when the CMS is empty.

## Media handling

The current `media_assets` table is a URL registry — the admin pastes
external CDN / object-storage URLs and the bundle references them.
Direct file upload to Replit Object Storage is tracked as a
follow-up task and not yet wired into the admin UI.
