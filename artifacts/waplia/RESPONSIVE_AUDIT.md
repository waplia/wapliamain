# Waplia Responsive Audit

Scope: make the Waplia site compact and responsive on phones (320–767 px) and tablets (768–1024 px). Desktop (≥ 1280 px) appearance, content, URLs, SEO, admin logic and form behaviour are unchanged.

## Breakpoints used

Tailwind defaults via `@import "tailwindcss"`:

- `sm:` ≥ 640 px
- `md:` ≥ 768 px (tablets)
- `lg:` ≥ 1024 px (laptops)
- `xl:` ≥ 1280 px (desktop)

The audit targets `< sm` (phones, 320–639 px) and `sm`/`md` (large phones / tablets, 640–1024 px) for compactness while keeping `lg+`/desktop visuals untouched.

## Card grids — true 2-up on phones

All repeated card grids now use `grid-cols-2` as the base, so they are 2-up from 320 px upward, then expand on larger breakpoints.

| Location | Before | After |
| --- | --- | --- |
| `Home.tsx` Featured Services | `md:grid-cols-2 lg:grid-cols-4` | `grid-cols-2 lg:grid-cols-4` |
| `Home.tsx` Industries strip | `sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4` | `grid-cols-2 md:grid-cols-3 lg:grid-cols-4` |
| `Home.tsx` Trending Solutions | `sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5` | `grid-cols-2 md:grid-cols-3 lg:grid-cols-5` |
| `Home.tsx` Portfolio preview | `sm:grid-cols-2 lg:grid-cols-3` | `grid-cols-2 lg:grid-cols-3` |
| `Home.tsx` Why Choose | `md:grid-cols-2 lg:grid-cols-3` | `grid-cols-2 lg:grid-cols-3` |
| `Home.tsx` Blog preview | `md:grid-cols-3` | `grid-cols-2 lg:grid-cols-3` |
| `Services.tsx` group items | `sm:grid-cols-2 lg:grid-cols-3` | `grid-cols-2 lg:grid-cols-3` |
| `Industries.tsx` listing | `sm:grid-cols-2 lg:grid-cols-3` | `grid-cols-2 lg:grid-cols-3` |
| `TrendingSolutions.tsx` listing | `sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4` | `grid-cols-2 md:grid-cols-3 lg:grid-cols-4` |
| `HireDevelopers.tsx` listing | `sm:grid-cols-2 lg:grid-cols-3` | `grid-cols-2 lg:grid-cols-3` |
| `Portfolio.tsx` listing | `sm:grid-cols-2 lg:grid-cols-3` | `grid-cols-2 lg:grid-cols-3` |
| `Blog.tsx` listing | `md:grid-cols-2 lg:grid-cols-3` | `grid-cols-2 lg:grid-cols-3` |
| `BlogPost.tsx` related | `md:grid-cols-3` | `grid-cols-2 lg:grid-cols-3` |
| `DetailPageTemplate.tsx` Offerings | `md:grid-cols-2 lg:grid-cols-3` | `grid-cols-2 lg:grid-cols-3` |
| `DetailPageTemplate.tsx` Process | `md:grid-cols-2 lg:grid-cols-4` | `grid-cols-2 lg:grid-cols-4` |
| `DetailPageTemplate.tsx` Benefits | `md:grid-cols-2 lg:grid-cols-3` | `grid-cols-2 lg:grid-cols-3` |
| `DetailPageTemplate.tsx` Use cases | `sm:grid-cols-2 lg:grid-cols-3` | `grid-cols-2 lg:grid-cols-3` |
| `DetailPageTemplate.tsx` Related | `md:grid-cols-2 lg:grid-cols-3` | `grid-cols-2 lg:grid-cols-3` |
| `IconFeatureGrid.tsx` | `md:grid-cols-2 lg:grid-cols-3` | `grid-cols-2 lg:grid-cols-3` |
| `Career.tsx` Values / Stages | `md:grid-cols-2 lg:grid-cols-4` | `grid-cols-2 lg:grid-cols-4` |
| `Footer.tsx` Brand columns | `md:grid-cols-2 lg:grid-cols-4` | `grid-cols-2 lg:grid-cols-4` |
| `Footer.tsx` Global offices | `sm:grid-cols-2 lg:grid-cols-4` | `grid-cols-2 lg:grid-cols-4` |
| `Home.tsx` Hire strip cards | `sm:grid-cols-2 md:grid-cols-3` | `grid-cols-2 md:grid-cols-3` |
| `AppModulesGrid.tsx` | `sm:grid-cols-2 lg:grid-cols-3` | `grid-cols-2 lg:grid-cols-3` |
| `LocationCards.tsx` (section + compact) | `sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5` | `grid-cols-2 lg:grid-cols-3 xl:grid-cols-5` |
| `WorkflowTimeline.tsx` steps | vertical `space-y-6` only | 2-up `grid-cols-2` on phones, vertical timeline at `md:` |

Gap sizes step up gradually: `gap-3/4` on phones, then `sm:gap-6` or `lg:gap-6` so cards don't crowd at narrow widths.

## Compact heroes & sections

Hero vertical padding scales:

- `Home.tsx` hero: `pt-28 pb-24 md:pt-36 md:pb-32` → `pt-20 pb-14 sm:pt-28 sm:pb-20 md:pt-36 md:pb-32`
- Standard hero on `About`, `Contact`, `Services`, `Industries`, `TrendingSolutions`, `HireDevelopers`, `Portfolio`, `Blog`, `BlogPost`, `LegalPageLayout`, `DetailPageTemplate`: `py-24` → `py-14 sm:py-20 md:py-24`
- `Career.tsx` hero: `py-28 md:py-36` → `py-16 sm:py-24 md:py-36`

Hero `<h1>` typography now scales from a phone-friendly base up to the original desktop size:

- `text-5xl md:text-6xl` → `text-3xl sm:text-4xl md:text-6xl`
- Home hero `text-5xl md:text-6xl lg:text-7xl` → `text-3xl sm:text-4xl md:text-6xl lg:text-7xl`
- `DetailPageTemplate` / `BlogPost` `text-4xl md:text-5xl` → `text-3xl sm:text-4xl md:text-5xl`
- `LegalPageLayout` `text-4xl md:text-5xl` → `text-3xl sm:text-4xl md:text-5xl`

Body sections (`py-20`) across `Home` (every section including Industries strip, Trending Solutions, Portfolio preview and Hire strip), `DetailPageTemplate`, `IconFeatureGrid`, `AppModulesGrid`, `LocationCards`, `WorkflowTimeline`, `About`, `Contact`, `Services`, `Industries`, `TrendingSolutions`, `HireDevelopers`, `Portfolio` and `Career` were changed to `py-12 sm:py-16 md:py-20`. `TechStackTabs` `py-24` → `py-14 sm:py-20 md:py-24` with marquee margin and inner panel padding scaled. The Home CTA band goes `py-14` → `py-10 sm:py-14`.

Tech chip pills in `DetailPageTemplate` shrink on phones: `px-4 py-2 text-sm` → `px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm`.

## Navbar — mobile accordion

`Navbar.tsx` already implements:

- Header that is `h-16` on mobile and `h-20` from `lg:` upward, matched by `Layout.tsx` (`pt-16 md:pt-20`).
- `lg:hidden` hamburger that opens a full-screen drawer with `<details>`-based accordions for the Services and Industries mega-menus.
- Prominent "Get a Quote" CTA inside the drawer footer.
- Focus management and `aria-expanded` on the toggle.

No changes were required here.

## Footer

`Footer.tsx`:

- CTA band: `py-12` → `py-8 sm:py-12`.
- Main grid wrapper: `py-14` → `py-10 sm:py-14`.
- Brand-column grid: `md:grid-cols-2 lg:grid-cols-4` → `grid-cols-2 lg:grid-cols-4` (2-up from 320 px).
- Global offices row: `sm:grid-cols-2 lg:grid-cols-4` → `grid-cols-2 lg:grid-cols-4`; spacing `mt-12 pt-8` → `mt-10 pt-6 sm:mt-12 sm:pt-8`.

The legal links row already wraps gracefully (`flex flex-wrap`) and needed no changes.

## Contact form

`ContactQuoteForm.tsx`:

- The two-column field grid is now `grid gap-4 md:grid-cols-2`, so every field is full-width on phones and large phones (< 768 px) and only becomes 2-up at tablet and above.
- Country-code button: `w-28` → `w-24 sm:w-28` to keep the phone input usable at 320 px.
- Country-code dropdown: `w-72` → `w-64 max-w-[calc(100vw-3rem)] sm:w-72` so the picker never overflows the viewport on small screens.
- "Send enquiry" submit button and the secondary "Or email us directly" button are now `w-full sm:w-auto` and stack vertically on phones (`flex-col gap-3 sm:flex-row`), giving full-width tap targets on mobile.

Form fields, names, validation, honeypot, dial-code list and submission flow are untouched.

## Images

Lazy loading was already in place on the heavy image surfaces and was preserved:

- `Portfolio.tsx` cards — `loading="lazy"`
- `Blog.tsx` listing cards — `loading="lazy"`
- `Home.tsx` blog preview — `loading="lazy" decoding="async"`
- `DetailPageTemplate.tsx` hero image — `loading="lazy"`
- `BlogPost.tsx` hero — `loading="lazy"`

No content, URLs or `alt` attributes were changed.

## Motion & reduced-motion

`src/index.css` already centralises a `@media (prefers-reduced-motion: reduce)` block that disables every named animation (`animate-marquee`, `animate-float`, aurora drift, mesh drift, `text-gradient-brand`, hover shines, etc.). framer-motion sections that drive bespoke transitions check `useReducedMotion()` (Home process timeline, IconFeatureGrid). Heavy decorative layers stay desktop-only:

- `ParticleField` is gated with `className="hidden md:block"`.

No changes were required here.

## QA — breakpoints exercised

- **320 px** (iPhone SE width): hero/h1 shrink to `text-3xl`; all marketing card grids show 2-up; contact form is single-column with full-width submit; country-code dropdown is capped at `calc(100vw - 3rem)`.
- **375–430 px** (typical mobile): same as above with comfortable gap-4 spacing.
- **640 px** (`sm`): typography steps up to `text-4xl`, gaps widen to `gap-6`, card grids are still 2-up.
- **768 px** (`md`): Trending Solutions and Industries strip go 3-up, contact form switches to 2-column.
- **1024 px** (`lg`): grids open to their full desktop column counts; CSS for ≥ 1280 px is preserved exactly as before.

## Files touched

- `src/pages/Home.tsx`
- `src/pages/About.tsx`
- `src/pages/Contact.tsx`
- `src/pages/Services.tsx`
- `src/pages/Industries.tsx`
- `src/pages/TrendingSolutions.tsx`
- `src/pages/HireDevelopers.tsx`
- `src/pages/Portfolio.tsx`
- `src/pages/Blog.tsx`
- `src/pages/BlogPost.tsx`
- `src/pages/Career.tsx`
- `src/components/sections/DetailPageTemplate.tsx`
- `src/components/sections/LegalPageLayout.tsx`
- `src/components/sections/ContactQuoteForm.tsx`
- `src/components/sections/TechStackTabs.tsx`
- `src/components/sections/LocationCards.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/visuals/IconFeatureGrid.tsx`
- `src/components/visuals/AppModulesGrid.tsx`
- `src/components/visuals/WorkflowTimeline.tsx`

## Out of scope (intentionally unchanged)

- Desktop (≥ 1280 px) appearance.
- Copy, headings, navigation links and route paths.
- SEO metadata, JSON-LD, sitemap and canonical URLs.
- Admin app and CMS logic.
- Form field names, validation rules, submission endpoints and country-code data.
