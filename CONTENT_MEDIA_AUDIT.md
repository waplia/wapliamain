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
## Per-slug coverage gap table

_Generated audit of every detail slug across the four kinds. ✅ = has a `PageEnrichment` entry rendering modules / mockup / workflow / monetisation / techGroups / whyMatters in addition to the imported JSON. ⏳ = no enrichment yet (renders as before from imported JSON only — no regression). Filling in the ⏳ rows is tracked as follow-up task #34._

### Services (7 / 77 enriched)

| Slug | Enriched |
|---|---|
| `mobile-application-development` | ✅ |
| `iphone-app-development` | ⏳ |
| `android-app-development` | ⏳ |
| `hybrid-app-development` | ⏳ |
| `native-mobile-app-development` | ⏳ |
| `react-native-development` | ⏳ |
| `ipad-app-development` | ⏳ |
| `mobile-app-design-services` | ⏳ |
| `wearable-app-development` | ⏳ |
| `progressive-web-apps-development` | ⏳ |
| `custom-software-development` | ✅ |
| `software-product-development` | ⏳ |
| `enterprise-product-development-solution` | ⏳ |
| `saas-application-development` | ✅ |
| `application-maintenance-and-support` | ⏳ |
| `software-testing-services` | ⏳ |
| `low-code-development` | ⏳ |
| `medical-device-software-development` | ⏳ |
| `web-development-services` | ✅ |
| `web-development-consulting-services` | ⏳ |
| `custom-web-development` | ⏳ |
| `web-design-company` | ⏳ |
| `web-portal-development` | ⏳ |
| `business-website-development` | ⏳ |
| `ecommerce-development-services` | ✅ |
| `wordpress-development-company` | ⏳ |
| `magento-development` | ⏳ |
| `shopify-app-development-services` | ⏳ |
| `full-stack-development` | ⏳ |
| `php-development` | ⏳ |
| `laravel-development` | ⏳ |
| `codeigniter-development` | ⏳ |
| `cakephp-development` | ⏳ |
| `django-development` | ⏳ |
| `python-development` | ⏳ |
| `nodejs-development` | ⏳ |
| `angularjs-development` | ⏳ |
| `vuejs-development` | ⏳ |
| `meanstack-development` | ⏳ |
| `golang-development` | ⏳ |
| `ai-development` | ✅ |
| `ai-consulting-services` | ⏳ |
| `generative-ai-development-services` | ⏳ |
| `machine-learning-development` | ⏳ |
| `deep-learning-development-company` | ⏳ |
| `neural-network-development` | ⏳ |
| `natural-language-processing-services` | ⏳ |
| `predictive-analytics-services` | ⏳ |
| `chatgpt-integration-services` | ⏳ |
| `web3-development` | ⏳ |
| `smart-contract-development` | ⏳ |
| `nft-marketplace-development` | ⏳ |
| `metaverse-development` | ⏳ |
| `cryptocurrency-development` | ⏳ |
| `crypto-exchange-development` | ⏳ |
| `ethereum-development` | ⏳ |
| `binance-smart-chain-development` | ⏳ |
| `polygon-blockchain-development` | ⏳ |
| `cardano-blockchain-development` | ⏳ |
| `solana-blockchain-development` | ⏳ |
| `hyperledger-blockchain-development` | ⏳ |
| `ico-development` | ⏳ |
| `digital-marketing-services` | ✅ |
| `seo-services` | ⏳ |
| `web-hosting-services` | ⏳ |
| `iot-application-development-services` | ⏳ |
| `fintech-software-development` | ⏳ |
| `banking-software-development` | ⏳ |
| `payment-software-solutions` | ⏳ |
| `financial-fraud-detection-software-development` | ⏳ |
| `pos-development-solution` | ⏳ |
| `crm-development-solution` | ⏳ |
| `business-intelligence-development` | ⏳ |
| `hr-management-software-development` | ⏳ |
| `supply-chain-management-software-development` | ⏳ |
| `asset-tracking-software-development` | ⏳ |
| `agtech-solution-development` | ⏳ |

### Industries (16 / 16 enriched)

| Slug | Enriched |
|---|---|
| `education` | ✅ |
| `education-app-development` | ✅ |
| `education-it-solutions` | ✅ |
| `government-it-solutions` | ✅ |
| `automotive-app-development` | ✅ |
| `banking-finance-insurance-app-development` | ✅ |
| `construction-software-development` | ✅ |
| `energy-management-software-development` | ✅ |
| `entertainment-app-development` | ✅ |
| `event-ticketing-app-development` | ✅ |
| `food-restaurant-app-development` | ✅ |
| `gaming-leisure` | ✅ |
| `travel-tours-app-development` | ✅ |
| `cloud-computing-solutions` | ✅ |
| `cloud-web-security` | ✅ |
| `developing-asset-tracking-software` | ✅ |

### Trending (5 / 94 enriched)

| Slug | Enriched |
|---|---|
| `astrology-app-development-company` | ⏳ |
| `auction-app-development` | ⏳ |
| `baby-tracking-app-development` | ⏳ |
| `business-app-development-company` | ⏳ |
| `business-service-marketplace` | ✅ |
| `call-recording-app-development-company` | ⏳ |
| `car-rental-software-development` | ⏳ |
| `car-service-app-development-company` | ⏳ |
| `car-wash-app-development` | ⏳ |
| `childcare-management-software-development` | ⏳ |
| `classified-app-development` | ⏳ |
| `clothing-design-software-development` | ⏳ |
| `cloud-kitchen-management-software-development` | ⏳ |
| `courier-delivery-app-development-company` | ⏳ |
| `cti-software-development` | ⏳ |
| `crowdfunding-app-development` | ⏳ |
| `dating-app-development` | ⏳ |
| `doctor-appointment-app-development` | ✅ |
| `dog-walking-app-development` | ⏳ |
| `driver-app-development` | ⏳ |
| `drive-thru-restaurant-pos-system-development` | ⏳ |
| `e-scooter-app-development` | ⏳ |
| `ev-charging-station-finder-app-development` | ⏳ |
| `ewallet-app-development` | ⏳ |
| `expense-management-app-development` | ⏳ |
| `fantasy-app-development` | ⏳ |
| `fantasy-basketball-app-development` | ⏳ |
| `fantasy-football-app-development` | ⏳ |
| `fantasy-golf-app-development-company` | ⏳ |
| `fantasy-hockey-app-development` | ⏳ |
| `fashion-ecommerce-website-development-company` | ⏳ |
| `fitness-app-development` | ⏳ |
| `fleet-management-app-development` | ⏳ |
| `floor-design-app-development` | ⏳ |
| `flower-app-development` | ⏳ |
| `food-donation-app-development-company` | ⏳ |
| `food-truck-website-development` | ⏳ |
| `franchise-management-software-development` | ⏳ |
| `fuel-delivery-app-development` | ⏳ |
| `gps-tracking-solutions` | ✅ |
| `grocery-app-development` | ⏳ |
| `healthcare-app-development` | ⏳ |
| `home-services-app-development` | ⏳ |
| `hotel-booking-app-development` | ⏳ |
| `influencer-marketing-app-development` | ⏳ |
| `invoice-software-development` | ⏳ |
| `job-portal-development` | ⏳ |
| `kids-learning-app-development` | ⏳ |
| `laundry-app-development` | ⏳ |
| `lawyer-app-development-solutions` | ✅ |
| `legal-software-development-company` | ⏳ |
| `lifestyle-app-development` | ⏳ |
| `live-cricket-score-app-development` | ⏳ |
| `loyalty-app-development` | ⏳ |
| `matrimonial-app-development` | ⏳ |
| `massage-app-development` | ⏳ |
| `medicine-delivery-app-development` | ⏳ |
| `messaging-application-development` | ⏳ |
| `music-streaming-app-development` | ⏳ |
| `news-app-development` | ⏳ |
| `developing-a-news-application` | ✅ |
| `on-demand-app-development` | ⏳ |
| `online-bookkeeping-app-development` | ⏳ |
| `ott-app-development` | ⏳ |
| `packers-movers-app-development` | ⏳ |
| `party-planner-app-development` | ⏳ |
| `pest-control-app-development` | ⏳ |
| `photographer-booking-app-development` | ⏳ |
| `piano-trainer-booking-app-development` | ⏳ |
| `podcast-app-development-company` | ⏳ |
| `railway-tracking-app-development` | ⏳ |
| `real-estate-property-app-development` | ⏳ |
| `rental-website-development` | ⏳ |
| `salon-app-development` | ⏳ |
| `school-management-software-development` | ⏳ |
| `service-marketplace-app-development` | ⏳ |
| `shopping-app-development` | ⏳ |
| `short-video-app-development` | ⏳ |
| `social-media-app-development` | ⏳ |
| `sports-betting-app-development-company` | ⏳ |
| `sports-event-booking-development` | ⏳ |
| `sports-software-development` | ⏳ |
| `startup-app-development` | ⏳ |
| `supermarket-billing-software-development` | ⏳ |
| `taxi-booking-app-development` | ⏳ |
| `trading-software-development-company` | ⏳ |
| `travel-tours-development` | ⏳ |
| `tutor-app-development` | ⏳ |
| `utility-app-development` | ⏳ |
| `video-editing-app-development` | ⏳ |
| `video-streaming-app-development` | ⏳ |
| `warehouse-management-software-development` | ⏳ |
| `webcomic-website-development-company` | ⏳ |
| `yoga-app-development` | ⏳ |

### Hire (16 / 29 enriched)

| Slug | Enriched |
|---|---|
| `hire-developers` | ✅ |
| `hire-software-developer` | ✅ |
| `hire-mobile-app-developer` | ✅ |
| `hire-app-developers` | ✅ |
| `hire-iphone-app-developer` | ✅ |
| `hire-android-app-developer` | ✅ |
| `hire-flutter-developer` | ✅ |
| `hire-ionic-developer` | ✅ |
| `hire-hybrid-app-developer` | ✅ |
| `hire-xamarin-developer` | ✅ |
| `hire-django-developer` | ✅ |
| `hire-cakephp-developer` | ✅ |
| `hire-ai-developers` | ✅ |
| `hire-blockchain-developers` | ✅ |
| `hire-saas-developers` | ✅ |
| `hire-offshore-developers` | ✅ |
| `snapfitness` | ⏳ |
| `hayu` | ⏳ |
| `holameds` | ⏳ |
| `nzdating` | ⏳ |
| `avo-tv` | ⏳ |
| `touchngo-com-my` | ⏳ |
| `doctor-appointment-app-development` | ⏳ |
| `houzzworks` | ⏳ |
| `swadhub` | ⏳ |
| `rtx-computer` | ⏳ |
| `lovemeall` | ⏳ |
| `cluenex` | ⏳ |
| `apitxt` | ⏳ |


---

## Blog upgrade (task #36)

Lifts the blog from "text archive" to "real publication" for both live CMS
posts and the 105 bundled imported posts.

### Index page (`/blog`)
- **Featured article hero** — first post in the unfiltered list is promoted
  to a large two-column card with cover image, category chip, byline, and
  CTA. Hidden when a search/filter is active so users always see what they
  asked for.
- **Real category chips** — derived from a new `data/blogCategoryMap.ts`
  which exports `BLOG_CATEGORIES` (12 canonical labels) and
  `categoryForBlogSlug(slug, title)`. Rule-based on slug/title keywords
  with an explicit `OVERRIDES` table for edge cases; falls back to
  "Industry Insights" so every post always has a category. Live CMS posts
  with a curated `category` column win over the rule output.
- **Pagination** — 12 cards per page with prev/next + first/last/neighbour
  pagination strip; resets to page 1 whenever filters change.
- **Card chrome** — every card now shows a category pill, byline and a
  "Read →" affordance.
- **Footer CTA** — "Want a deep dive on your own project?" so a 100+ post
  archive doesn't dead-end.

### Post detail page (`/blog/:slug`)
- **In-body imagery** — `importedToHtml` injects a styled `<figure>` after
  every section heading using a per-section image (precedence:
  `page.sectionImages[i]` → `section.image` → hero for section 0). Result:
  every imported post now renders at least one in-body image without
  touching the 105 source JSONs. Editors can layer more later via the new
  optional `sectionImages` / `section.image` fields on `ImportedPage`.
- **Paragraph dedup** — many scraped posts repeat the same 6 paragraphs
  verbatim across 5 sections. The synthesiser tracks seen paragraphs and
  drops duplicates. Effect: posts that previously looked like padding now
  read cleanly.
- **Key-takeaway callout** — opens the body with a styled
  `.blog-callout` block summarising the article (first sentence of the
  second intro paragraph, no invented facts).
- **Pro-tip callout** — mid-article, only when there are >3 sections, using
  another existing intro paragraph.
- **Pull-quote** — first intro paragraph rendered as a gradient-bordered
  `<blockquote>` after section 1.
- **Section dividers** — soft `.blog-divider` rules between sections.
- **Header chip row** — category chip (links back to `/blog`), author
  ("Waplia Team" for bundled, real value for CMS), real publish date
  (CMS-only — never invented), and the existing read-time pill.
- **JSON-LD** — `BlogPosting` now includes `articleSection: <category>`,
  and `datePublished` / `dateModified` / `author` (`Person` type) when the
  live CMS provides them; bundled posts keep the existing Organization
  author and omit dates.

### Typography
- New `.blog-prose` class layered onto Tailwind `prose`:
  - Gradient drop-cap on the first paragraph.
  - Gradient underline after every `<h2>`.
  - Fuchsia bullet markers on `<ul>`.
  - Animated underline on `<a>` hover.
  - Gradient-bordered, padded blockquote.
  - Rounded, shadowed `<figure>` images with centred captions.
- New `.blog-callout` and `.blog-callout--pro` skins, plus `.blog-divider`.

### Schema additions (additive, optional)
- `ImportedPage.sections[i].image?: string`
- `ImportedPage.sectionImages?: Record<string, string>`
  These let an editor attach inline imagery to any section without
  changing the synthesiser. The 105 source JSON files are untouched —
  posts fall back to the hero for the first section.

### Constraints honoured
- No fake publish dates introduced for the 105 bundled posts.
- No invented author names — bundled posts show "Waplia Team".
- Additive only: URLs, slugs, sitemap, FAQ JSON-LD, CMS overrides all
  unchanged.
- Animations gated on `prefers-reduced-motion` (inherited from the
  existing `BlogArticleBody` motion configuration).

### Review-fix additions
- **Card read-time chip** — surfaced from CMS `readingMinutes` column on
  both the `/blog` cards and the featured card; hidden for bundled posts
  (no fake values).
- **"New" pill** — gradient pill rendered on card + featured card when a
  post's `publishedAt` is within the last 30 days. CMS-only; bundled
  posts never trigger it.
- **Quick-facts primitive** — `.blog-facts` table skin. Editors can drop
  either a regular markdown table inside `<div class="blog-facts">…</div>`
  or raw `<table class="blog-facts">…</table>` into a CMS post and it
  renders as a gradient-tinted, rounded "spec sheet" with caption support
  inside the long-form prose.

  Example editor markdown:

  ```
  <table class="blog-facts">
    <caption>At a glance</caption>
    <tr><th>Tech stack</th><td>Node, React, Postgres</td></tr>
    <tr><th>Typical timeline</th><td>10–14 weeks</td></tr>
  </table>
  ```
