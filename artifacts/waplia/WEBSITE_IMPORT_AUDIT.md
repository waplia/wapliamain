# Waplia Website Import Audit

This document describes how the `artifacts/waplia` site was rebuilt as a 1:1 sync of the live waplia.com site, with strict adherence to a "no invented content" rule.

## Source

- **Sitemaps crawled** (mirrored to `/tmp/waplia-sitemaps/`):
  - `https://waplia.com/page-sitemap.xml` — 247 top-level page slugs
  - `https://waplia.com/post-sitemap.xml` — 122 blog-post slugs
  - `https://waplia.com/em_portfolio-sitemap.xml` — 14 portfolio entries
- **User-Agent**: `Mozilla/5.0 (compatible; WapliaImporter/1.0)`
- **Date of import**: 2026-05-14

## Pipeline

Two scripts in `artifacts/waplia/scripts/` are committed and re-runnable:

1. **`import-waplia.mjs`** — Reads the sitemaps, fetches every URL with a 20s
   timeout, follows redirects, and **rejects any page whose final URL does not
   match the requested slug** (this avoids capturing global redirect targets
   like `/lead-generation-form/` or `/sitemap_index.xml/` in place of broken
   pages such as the deprecated `/about-us/` or `/hire-iphone-app-developer/`).
   Output: `src/data/imported/<group>/<slug>.json`. Idempotent — skips files
   that already exist unless `WAPLIA_FORCE=1`.

2. **`clean-imported.mjs`** — Post-processes the JSON to strip cross-file
   boilerplate using a frequency table: any paragraph that appears in more
   than 5% of files is treated as global footer/sidebar noise and removed.
   It also strips known global heading containers (testimonials, "Discover
   the Achievements that make Waplia a Trusted IT Partner", phone/email
   list items, etc.).

## Counts

| Group | Imported JSON files | Wired into nav |
| --- | --- | --- |
| `services/` | 173 | 75 (curated for the 7-group mega-menu) |
| `industries/` | 16 | 16 |
| `trending/` | 4 | — (90 trending solutions are sourced from the `services/` folder + 2 from `trending/`) |
| `hire/` | 17 | 16 |
| `static/` | 11 | 2 (about-us, contact) |
| `portfolio/` | 13 | 13 |
| `blog/` | 105 | 105 |
| **Total OK** | **339** | |

Of the 356 URLs crawled, 326 resolved cleanly to themselves (1 redirected, 0
empty body, 29 returned non-200 status — typically WordPress 404s for stale
sitemap entries).

## Information taken directly from waplia.com

The following appears publicly on every page of the live site and is treated
as factual, not invented (see `src/data/companyInfo.ts`):

- **Legal name**: Waplia Digital Solutions
- **Tagline**: "Accelerate Your Online Presence with Smart Solutions"
- **Phone**: +91 9257062022, +91 83060 20200
- **Email**: Info@waplia.com
- **Address**: D-829, Sector 5, Malviya Nagar, Jaipur, Rajasthan 302017, India
- **Operating regions**: USA, UK, Hong Kong, India
- **Countries served**: 70+
- **Social**: facebook.com/waplia, instagram.com/wapliaa,
  in.pinterest.com/Waplia_Digital_Solutions

## Information NOT taken (no invention)

- No invented testimonials, case-study metrics, leadership names, awards,
  client logos, employee counts or revenue figures.
- The previous scaffold's `data/leadership.ts`, `data/milestones.ts`,
  `data/offices.ts`, `data/stats.ts`, `data/faqs.ts`, `data/testimonials.ts`,
  `data/engagementModels.ts`, `data/clientLogos.ts`, `data/caseStudies.ts`
  files have been **deleted** because they contained drift content with no
  basis on the live site.

## Routes

The application now exposes only routes that map 1:1 to live waplia.com pages:

| Route | Source |
| --- | --- |
| `/` | Real services / industries / hire / blog / portfolio / contact info |
| `/services` | Curated 7-group service menu |
| `/services/:slug` | `src/data/imported/services/<slug>.json` |
| `/industries` | `INDUSTRIES` canonical list |
| `/industries/:slug` | `src/data/imported/industries/<slug>.json` |
| `/trending-solutions` | `TRENDING_SOLUTIONS` canonical list |
| `/trending-solutions/:slug` | `src/data/imported/{services,trending}/<slug>.json` |
| `/hire-developers` | `HIRE_DEVELOPERS` canonical list |
| `/hire/:slug` | `src/data/imported/hire/<slug>.json` |
| `/about` | `src/data/imported/static/about-us.json` |
| `/contact` | Real address/phones/email + opens email client on submit |
| `/portfolio` + `/portfolio/:slug` | 13 real `em_portfolios` entries |
| `/blog` + `/blog/:slug` | 105 real blog posts |

### Routes deleted (drift, no live equivalent in nav)

- `/careers`, `/cookie-policy`, `/privacy-policy`, `/terms-and-conditions`
  — as instructed; their drifted page files and the generic `LegalPage`
  template were removed.

## Sitemap

`scripts/generate-sitemap.mjs` runs at prebuild and emits
`public/sitemap.xml` with **all** real routes (~165 URLs at the time of
writing).

## SEO

Every page renders `<SEO>` with the page-specific `title`, `description`
(from waplia.com `meta` tags), `og:image` (the actual hero image hosted on
`waplia.com/wp-content/uploads/`), canonical URL, and JSON-LD blocks for
`Organization`, `WebSite`, plus `Service` / `BlogPosting` / `ContactPage`
where applicable.

## Re-running the import

```bash
cd artifacts/waplia
node scripts/import-waplia.mjs   # idempotent; set WAPLIA_FORCE=1 to refresh all
node scripts/clean-imported.mjs  # strips boilerplate
pnpm typecheck
pnpm build
```
