#!/usr/bin/env node
/**
 * Generates SEO_MIGRATION_AUDIT.md with a per-URL inventory of every
 * canonical URL in the new build, mapped to its waplia.com legacy URL.
 *
 * Source of truth:
 *  - src/data/canonical.ts  (services / industries / trending / hire / portfolio)
 *  - src/data/blogIndex.ts  (blog post slugs)
 *  - src/data/redirects.ts  (slugs that need a 301)
 */
import { writeFileSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const SITE = "https://waplia.com";

const canonical = readFileSync(join(root, "src/data/canonical.ts"), "utf8");
const blog = readFileSync(join(root, "src/data/blogIndex.ts"), "utf8");
const redirectsTs = readFileSync(join(root, "src/data/redirects.ts"), "utf8");

function entriesFromBlock(src, exportName, keys) {
  const m = src.match(new RegExp(`export const ${exportName}[^=]*=\\s*([\\s\\S]*?)\\n\\];`));
  if (!m) return [];
  const out = [];
  const re = /\{([^}]*)\}/g;
  let entry;
  while ((entry = re.exec(m[1]))) {
    const obj = {};
    for (const k of keys) {
      const km = entry[1].match(new RegExp(`${k}:\\s*"([^"]+)"`));
      if (km) obj[k] = km[1];
    }
    if (obj.slug || obj.name) out.push(obj);
  }
  return out;
}
function jsonEntries(src, exportName, keys) {
  const m = src.match(new RegExp(`export const ${exportName}[^=]*=\\s*([\\s\\S]*?)\\n\\];`));
  if (!m) return [];
  const out = [];
  const re = /\{([^{}]*)\}/g;
  let entry;
  while ((entry = re.exec(m[1]))) {
    const obj = {};
    for (const k of keys) {
      const km = entry[1].match(new RegExp(`"${k}"\\s*:\\s*"([^"]+)"`));
      if (km) obj[k] = km[1];
    }
    if (obj.slug) out.push(obj);
  }
  return out;
}
function serviceEntries() {
  const m = canonical.match(/export const SERVICE_GROUPS[^=]*=\s*([\s\S]*?)\n\];/);
  if (!m) return [];
  const out = [];
  const groupRe = /group:\s*"([^"]+)"[\s\S]*?items:\s*\[([\s\S]*?)\][\s\S]*?\}/g;
  let g;
  while ((g = groupRe.exec(m[1]))) {
    const [, group, body] = g;
    const itemRe = /\{[^}]*slug:\s*"([^"]+)"[^}]*name:\s*"([^"]+)"[^}]*\}/g;
    let i;
    while ((i = itemRe.exec(body))) out.push({ group, slug: i[1], name: i[2] });
  }
  return out;
}

const REDIRECTS = Array.from(
  redirectsTs.matchAll(/from:\s*"([^"]+)",\s*to:\s*"([^"]+)",\s*reason:\s*"([^"]+)"/g),
).map((m) => ({ from: m[1], to: m[2], reason: m[3] }));
const redirectByTo = new Map(REDIRECTS.map((r) => [r.to, r]));

const services = serviceEntries();
const industries = entriesFromBlock(canonical, "INDUSTRIES", ["slug", "name"]);
const trending = entriesFromBlock(canonical, "TRENDING_SOLUTIONS", ["slug", "name"]);
const hire = entriesFromBlock(canonical, "HIRE_DEVELOPERS", ["slug", "name"]);
const portfolio = entriesFromBlock(canonical, "PORTFOLIO", ["slug", "name"]);
const blogSlugs = jsonEntries(blog, "BLOG_POSTS", ["slug", "title"]);

function row(newPath, legacyPath, status, notes = "") {
  const canonical = `${SITE}${newPath}`;
  return `| \`${newPath}\` | \`${legacyPath}\` | ${status} | \`${canonical}\` | ${notes} |`;
}
function section(title, intro, rows) {
  return [`### ${title}`, "", intro, "", "| New build URL | Live waplia.com URL | Status | Recommended canonical | Notes |", "| --- | --- | --- | --- | --- |", ...rows, ""].join("\n");
}

const STATIC = [
  ["/", "/", "same"],
  ["/about", "/about", "same"],
  ["/services", "/services", "same"],
  ["/industries", "/industries", "same"],
  ["/trending-solutions", "/trending-solutions", "same"],
  ["/hire-developers", "/hire-developers", "same"],
  ["/portfolio", "/portfolio", "same"],
  ["/blog", "/blog", "same"],
  ["/contact", "/contact", "same"],
  ["/career", "/careers", "**301**", "Legacy `/careers` -> `/career` (see redirects.ts)"],
];
const LEGAL = [
  "/privacy-policy",
  "/terms-and-conditions",
  "/refund-policy",
  "/disclaimer",
  "/cookie-policy",
].map((p) => [p, p, "same"]);

const staticRows = STATIC.map(([n, l, s, note]) => row(n, l, s, note ?? ""));
const legalRows = LEGAL.map(([n, l, s]) => row(n, l, s));

const serviceRows = services.map((s) => row(`/services/${s.slug}`, `/services/${s.slug}`, "same", s.group));
const industryRows = industries.map((i) => row(`/industries/${i.slug}`, `/industries/${i.slug}`, "same", i.name));
const trendingRows = trending.map((t) => row(`/trending-solutions/${t.slug}`, `/trending-solutions/${t.slug}`, "same", t.name));
const hireRows = hire.map((h) => row(`/hire/${h.slug}`, `/hire-developers/${h.slug}`, "**platform 301**", h.name));

const portfolioRows = portfolio.map((p) => {
  const r = redirectByTo.get(`/portfolio/${p.slug}`);
  if (r) {
    return row(`/portfolio/${p.slug}`, r.from, "**301**", `${p.name} (renamed from generic legacy slug)`);
  }
  return row(`/portfolio/${p.slug}`, `/portfolio/${p.slug}`, "same", p.name);
});

const blogRows = blogSlugs.map((b) => {
  const title = (b.title || "").slice(0, 60);
  return row(`/blog/${b.slug}`, `/${b.slug}`, "**platform 301**", title);
});

const totalUrls =
  STATIC.length + LEGAL.length + services.length + industries.length + trending.length + hire.length + portfolio.length + blogSlugs.length;

const md = `# Waplia SEO Migration Audit

> **Generated:** \`node scripts/generate-seo-audit.mjs\` from
> \`src/data/canonical.ts\`, \`src/data/blogIndex.ts\` and
> \`src/data/redirects.ts\`. Re-run after any taxonomy change.

This document maps **every** public URL of the new Replit Waplia build
to its counterpart on the live \`waplia.com\` site so we can replace the
production website without losing organic traffic.

**Total inventoried URLs:** ${totalUrls}
(${STATIC.length} static + ${LEGAL.length} legal + ${services.length} services + ${industries.length} industries + ${trending.length} trending + ${hire.length} hire + ${portfolio.length} portfolio + ${blogSlugs.length} blog)

## Status legend

- **same** — slug is identical to live waplia.com; no redirect needed.
- **301** — slug differs from live; an entry exists in
  \`src/data/redirects.ts\` and the deployment layer (Cloudflare /
  Netlify / Nginx) MUST issue a 301 from the legacy URL to the new one.
- **platform 301** — same content, but the new build standardises the
  URL prefix differently to the live site. Should be enforced as a
  catch-all rule in the platform redirect config rather than per-URL.
- **new** — page does not exist on live waplia.com. Pure new canonical.
- **discontinued** — page exists on live waplia.com but is intentionally
  not carried forward (none currently — every taxonomy slug from the
  legacy import is preserved).

## How redirects are managed

The single source of truth for non-trivial redirects is
\`src/data/redirects.ts\`. When deploying, the redirect map should be
exported into the deployment platform's redirect rules
(Cloudflare Pages \`_redirects\`, Netlify \`netlify.toml\`,
Nginx \`rewrite\`, etc.). The wildcard rules at the bottom of this
document handle the remaining cases (trailing slash, www, https, blog
URL prefix).

## URL inventory

### Static / marketing pages

| New build URL | Live waplia.com URL | Status | Recommended canonical | Notes |
| --- | --- | --- | --- | --- |
${staticRows.join("\n")}

### Legal pages

| New build URL | Live waplia.com URL | Status | Recommended canonical | Notes |
| --- | --- | --- | --- | --- |
${legalRows.join("\n")}

${section(`Services (${services.length} URLs)`, "All slugs in `SERVICE_GROUPS` (see `src/data/canonical.ts`) are 1:1 with `https://waplia.com/services/<slug>`. The Notes column is the parent service group used in the navbar mega menu.", serviceRows)}
${section(`Industries (${industries.length} URLs)`, "All slugs in `INDUSTRIES` are 1:1 with `https://waplia.com/industries/<slug>`.", industryRows)}
${section(`Trending Solutions (${trending.length} URLs)`, "All slugs in `TRENDING_SOLUTIONS` are 1:1 with `https://waplia.com/trending-solutions/<slug>`. Every slug listed here is also reachable from the navbar mega menu (grouped buckets + an automatic \"More solutions\" overflow column ensures none are dropped).", trendingRows)}
${section(`Hire Developers (${hire.length} URLs)`, "Every slug in `HIRE_DEVELOPERS` is reachable from the navbar Hire mega menu (grouped buckets + an automatic \"Other roles\" overflow column ensures none are dropped). The new build serves these under `/hire/<slug>`; the live site serves them under `/hire-developers/<slug>`. This per-URL set should be a 301 from the legacy prefix to the new prefix.", hireRows)}
${section(`Portfolio (${portfolio.length} URLs)`, "Most portfolio entries map 1:1. Six legacy entries used the generic `business-card-design[-N]` slug; these are renamed to readable brand names in the new build and need 301s, captured in `src/data/redirects.ts`.", portfolioRows)}
${section(`Blog (${blogSlugs.length} URLs)`, "Live waplia.com serves blog posts at the **site root** (`https://waplia.com/<post-slug>`); the new build serves them under `/blog/<slug>` for cleaner IA. Per the wildcard rule \"Legacy blog root URLs\" below, every legacy root-level URL should be 301'd to the new `/blog/...` path.", blogRows)}

## Recommended platform-level wildcard redirect rules

In addition to the per-URL entries in \`src/data/redirects.ts\`, the
deployment platform should be configured with:

1. **Trailing slash normalisation** — strip trailing slashes (the new
   build emits non-trailing canonicals).
2. **WWW canonicalisation** — 301 \`www.waplia.com\` → \`waplia.com\`.
3. **HTTPS redirect** — 301 \`http://\` → \`https://\`.
4. **Hire URL prefix** — 301 \`/hire-developers/<slug>\` → \`/hire/<slug>\`
   for every slug in \`HIRE_DEVELOPERS\` (the listing page
   \`/hire-developers\` itself stays).
5. **Legacy blog root URLs** — 301 \`/<slug>\` → \`/blog/<slug>\` for
   every slug in \`BLOG_POSTS\`. This MUST be slug-scoped (not a generic
   wildcard) so it does not collide with other top-level paths.

## Sitemap & robots

- \`public/sitemap.xml\` — regenerated by
  \`node scripts/generate-sitemap.mjs\`. Re-run after any taxonomy
  change so it stays in sync with this audit.
- \`public/robots.txt\` — references the production sitemap at
  \`https://waplia.com/sitemap.xml\`.

## Structured data summary

The site emits the following JSON-LD via \`src/components/SEO.tsx\`:

- **Site-wide:** one \`Organization\` block (with all 4 office
  PostalAddresses), one \`WebSite\` block, and one \`LocalBusiness\`
  block per office. Rendered on every page.
- **Per page:** page-specific schema is appended via SEO's \`jsonLd\`
  prop — \`Service\`, \`BlogPosting\`, \`ContactPage\`, \`WebPage\`,
  \`BreadcrumbList\` and \`FAQPage\` where applicable.

## Open follow-ups

- When the live blog migration plan is finalised, decide whether to
  keep blog posts at \`/blog/<slug>\` (current default) or 301 back to
  root-level for parity with legacy SERP results.
- If additional portfolio entries are added, ensure their slugs do not
  collide with legacy generic slugs (\`business-card-design-N\`); extend
  \`redirects.ts\` accordingly.
`;

writeFileSync(join(root, "SEO_MIGRATION_AUDIT.md"), md, "utf8");
console.log(`[seo-audit] wrote SEO_MIGRATION_AUDIT.md (${totalUrls} URLs inventoried)`);
