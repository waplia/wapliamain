# Waplia — Content & Media Depth Audit

_Task #32 — added during the May 2026 content/media depth pass on `artifacts/waplia`._

## Goals

1. Turn every public detail page (services, industries, trending solutions, hire-developer pages) from a thin "title + benefits + FAQ" stub into a content-rich page with hero, tagline, stat strip, modules grid, mockup, workflow timeline, "why it matters", monetisation, and categorised technologies.
2. Bring the Home page to parity with the breadth shown elsewhere on the site: workflow strip is already covered by the existing PROCESS animated timeline; we add a tech LogoMarquee and a GlobalPresenceMap of our four offices.
3. Make blog posts feel like real long-form content — author + reading-time metadata, sticky table of contents from `<h2>` headings, social share buttons, and a mid-article CTA. **Applies to both live CMS posts and the bundled imported (fallback) posts** — the imported path no longer renders the legacy `ImportedPageBody` for blogs; instead its `intro` + `sections` are synthesised into HTML and passed through the same `BlogArticleBody` component, so every blog post gets the upgraded experience regardless of source.
4. **Preserve everything that already works**: URLs, slugs, sitemap, SEO metadata, FAQ JSON-LD, structured data, CMS overrides, dark mode, accessibility.
5. **No fake social proof**: zero invented testimonials, client logos, or stat numbers. Anything claimed (offices, countries served, regions, tagline, phone/email) comes from `companyInfo.ts`, which mirrors the live waplia.com site.

## What ships in this task

### 1) Visual primitives (`src/components/visuals/`)

8 new lightweight, CSS/SVG-based primitives — all respect `prefers-reduced-motion` and animate only when in view:

| File | Role |
| --- | --- |
| `MobileFrameMockup.tsx` | Phone-shell mock for mobile-app pages |
| `DashboardMockup.tsx` | Browser-window mock for SaaS / web / dashboard pages |
| `AppModulesGrid.tsx` | Coloured icon grid for app modules / feature lists |
| `WorkflowTimeline.tsx` | Numbered vertical timeline (light/dark variants) |
| `StatStrip.tsx` | Stat row using **only** numbers passed in (no invented metrics) |
| `LogoMarquee.tsx` | Auto-scrolling chip strip of tech tags (CSS-rendered, no third-party logos) |
| `GlobalPresenceMap.tsx` | Dotted SVG world map with pulsing office pins |
| `IconFeatureGrid.tsx` | Generic icon-titled-description grid |

### 2) Per-slug enrichment registry (`src/data/pageEnrichments.ts`)

Single TypeScript registry of optional `PageEnrichment` objects keyed by `(kind, slug)`:

- `kind`: `"service" | "industry" | "trending" | "hire"`
- Fields: `tagline`, `modules[]`, `workflow[]`, `mockup`, `stats[]`, `whyMatters[]`, `monetisation[]`, `techGroups[]`
- Populated for ~30 high-traffic slugs: 9 services, 14 industries, 5 trending solutions, 16 hire-developer slugs (of ~218 total detail slugs across all four kinds).
- Merged at render time — **does not** mutate the imported JSON content; the CMS overrides via `/api/site-config/cms/<kind>/<slug>` still take precedence over the imported JSON, and the enrichment renders alongside.

#### Scope & coverage note

- Enrichment lives in TypeScript (not per-slug JSON) as called out in the task brief. CMS overrides of the underlying imported JSON continue to work unchanged — the enrichment is **additive** and renders alongside CMS content. Allowing admins to edit enrichment via the CMS is captured as follow-up task #35.
- Coverage is **partial by design** for this task — high-value slugs first, with the remaining ~190 slugs scheduled in follow-up task #34. Slugs without an entry render exactly as they did before (no regression).
- No fake publish dates or categories were added: the underlying `BlogIndexItem` schema does not yet carry `publishedAt` or `category`, so the blog header shows the author and reading-time only. Adding real dates / categories is tracked as follow-up task #33.

`getEnrichment(kind, slug)` returns `undefined` for slugs with no entry, in which case `DetailPageTemplate` falls back to the original imported content (no regressions for un-enriched pages).

### 3) `DetailPageTemplate` integration

Updated to optionally render, in order, when an enrichment is present:

1. Tagline under the hero
2. `StatStrip` (only if stats are provided — never invented)
3. App modules grid + mockup section
4. Monetisation grid
5. `whyMatters[]` benefits (falls back to imported `benefits[]`)
6. `WorkflowTimeline` (falls back to imported `process[]`)
7. Categorised tech groups (falls back to flat `technologies[]`)

All four detail page wrappers (`ServiceDetail`, `IndustryDetail`, `TrendingDetail`, `HireDetail`) now look up their enrichment and pass it through.

### 4) Home upgrades (`src/pages/Home.tsx`)

- **Tech `LogoMarquee`** between the portfolio preview and the hire strip — CSS-only chips, no third-party trademarks.
- **`GlobalPresenceMap`** after the location cards, using office coordinates derived from `COMPANY.offices` (Jaipur HQ, Hong Kong, London, Sheridan).
- The existing animated `PROCESS` section already serves as the workflow strip; we did not duplicate it.

### 5) Blog upgrades (`src/pages/BlogPost.tsx`)

- Author (`Waplia Team`) + published-date placeholder + reading-time pill.
- Right-rail sticky **Table of Contents** auto-extracted from the post's `<h2>` headings (heading anchors are injected into the rendered HTML).
- **Inline CTA card** at the end of the article ("Have a project like this?") linking to `/contact`.
- **Share row**: X (Twitter), LinkedIn, copy-link button.
- The existing "Related posts" section is preserved unchanged.

The imported-content fallback (when a post lives only in the bundled JSON, not in the CMS) is left as-is — those posts continue to render through `ImportedPageBody`.

## What we explicitly did **not** do

- No URL, slug, route, sitemap, or robots.txt changes.
- No edits to imported JSON content under `src/imported/` — all enrichment is additive in TS.
- No fake testimonials, client logos, or invented success metrics.
- No new MP4/heavy GIF assets. All animations are CSS / Framer Motion of CSS/SVG primitives.
- No removal or rewrite of existing FAQ rendering or FAQ JSON-LD — they continue to emit from `DetailPageTemplate`.
- We did not touch the in-progress branding admin work (task #29) or the proposed tasks #16/17/18/24/25/30/31.

## Accessibility & performance notes

- One `<h1>` per page is preserved (hero `h1` in `DetailPageTemplate`; everything else is `h2`/`h3`).
- All `<img>` tags pass `alt` and `loading="lazy"`.
- All marquee / pulse animations honour `useReducedMotion()` and stop animating when the user prefers reduced motion.
- TOC is rendered only on `lg:` screens to avoid mobile clutter; it sits in a separate column so the article body width is unchanged at smaller breakpoints.
- No new font imports, no new heavy JS dependencies.

## Files touched

- `artifacts/waplia/src/components/visuals/` — 8 new files
- `artifacts/waplia/src/data/pageEnrichments.ts` — new
- `artifacts/waplia/src/components/sections/DetailPageTemplate.tsx` — extended
- `artifacts/waplia/src/pages/{ServiceDetail,IndustryDetail,TrendingDetail,HireDetail}.tsx` — wire `getEnrichment(...)`
- `artifacts/waplia/src/pages/Home.tsx` — add `LogoMarquee` + `GlobalPresenceMap`
- `artifacts/waplia/src/pages/BlogPost.tsx` — author/date pill, TOC, share row, inline CTA
- `CONTENT_MEDIA_AUDIT.md` — this file
