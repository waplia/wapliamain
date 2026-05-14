#!/usr/bin/env node
/**
 * Imports real content from waplia.com into static JSON files under
 * src/data/imported/<group>/<slug>.json. Reads the live sitemaps to discover
 * URLs, follows redirects, and only writes pages that resolve cleanly to
 * themselves (so we never copy WordPress redirect targets like
 * /sitemap_index.xml or /lead-generation-form/ in place of a real page).
 */
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import * as cheerio from "cheerio";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUT = join(ROOT, "src/data/imported");
const SITE = "https://waplia.com";
const UA = "Mozilla/5.0 (compatible; WapliaImporter/1.0; +https://waplia.com)";
const CONCURRENCY = 24;
const SKIP_EXISTING = process.env.WAPLIA_FORCE !== "1";

mkdirSync(OUT, { recursive: true });

// ---------- helpers ----------
async function fetchText(url, { redirect = "follow" } = {}) {
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "text/html,*/*" }, redirect });
  return { ok: res.ok, status: res.status, finalUrl: res.url, text: await res.text() };
}

const slugFromUrl = (u) => u.replace(/^https?:\/\/waplia\.com\//, "").replace(/\/$/, "");

function looseSlug(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function pickHero($) {
  // Prefer first <img> that is large or has a known hero-like role
  let hero = $('meta[property="og:image"]').attr("content") || "";
  if (!hero) {
    $("img").each((_, el) => {
      const src = $(el).attr("data-src") || $(el).attr("src") || "";
      if (src && /\.(jpg|jpeg|png|webp)/i.test(src) && !/icon|logo|favicon/i.test(src)) {
        if (!hero) hero = src;
      }
    });
  }
  return hero;
}

function extractFromHtml(html, requestedSlug) {
  const $ = cheerio.load(html);
  const title = ($('meta[property="og:title"]').attr("content") || $("title").text() || "").trim();
  const description = ($('meta[name="description"]').attr("content") || $('meta[property="og:description"]').attr("content") || "").trim();
  const h1 = ($("h1").first().text() || "").trim();

  // Sections: pick H2s + the P/UL siblings that follow until the next H2
  const sections = [];
  $("h2").each((_, h2el) => {
    const $h2 = $(h2el);
    const heading = $h2.text().trim();
    if (!heading || heading.length > 220) return;
    // Walk upward to a meaningful container, then collect text inside
    const paragraphs = [];
    const items = [];
    let $sib = $h2.parent();
    // Heuristic: collect from nearest ancestor that has multiple children
    let scope = $h2.parent();
    for (let i = 0; i < 4; i++) {
      if (scope.children().length > 2) break;
      scope = scope.parent();
      if (!scope || scope.length === 0) break;
    }
    scope.find("p").each((_, p) => {
      const t = $(p).text().trim();
      if (t.length > 25 && t.length < 1500 && !paragraphs.includes(t)) paragraphs.push(t);
    });
    scope.find("li").each((_, li) => {
      const t = $(li).text().trim();
      if (t.length > 3 && t.length < 240 && !items.includes(t)) items.push(t);
    });
    sections.push({ heading, paragraphs: paragraphs.slice(0, 6), items: items.slice(0, 14) });
  });

  // Top-level intro paragraphs (before first H2)
  const intro = [];
  $("p").each((_, p) => {
    if (intro.length >= 4) return;
    const t = $(p).text().trim();
    if (t.length < 60 || t.length > 1500) return;
    // Skip cookie/footer boilerplate
    if (/cookie|copyright|all rights reserved|©/i.test(t)) return;
    intro.push(t);
  });

  // FAQs: H3/H4 inside an "faq" container OR question-shaped strings
  const faqs = [];
  $("[class*=faq], [class*=FAQ], [class*=accordion]").each((_, el) => {
    const $el = $(el);
    $el.find("h3, h4, h5, summary, [class*=question]").each((_, q) => {
      const question = $(q).text().trim();
      if (!question || question.length < 8 || question.length > 220) return;
      // Find the next paragraph as answer
      const answer = $(q).nextAll("p, div").first().text().trim().slice(0, 1500);
      if (answer && answer.length > 20) {
        faqs.push({ question, answer });
      }
    });
  });

  const hero = pickHero($);

  // Sanity: was this a "redirect" page that landed somewhere generic?
  const looksGeneric = !h1 || h1.length < 3;

  return {
    requestedSlug,
    title,
    description,
    h1,
    intro: intro.slice(0, 4),
    sections: sections.slice(0, 12),
    faqs: faqs.slice(0, 10),
    hero,
    empty: looksGeneric && intro.length === 0 && sections.length === 0,
  };
}

async function importOne(slug, group) {
  const url = `${SITE}/${slug}/`;
  const outFile = join(OUT, group, slug.replace(/\//g, "__") + ".json");
  if (SKIP_EXISTING && existsSync(outFile)) return { slug, group, status: "ok", cached: true };
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 20000);
    const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "text/html,*/*" }, signal: ctl.signal }).then(async (res) => ({ ok: res.ok, status: res.status, finalUrl: res.url, text: await res.text() })).finally(() => clearTimeout(timer));
    if (!r.ok) return { slug, group, status: "http_" + r.status };
    const finalSlug = slugFromUrl(r.finalUrl);
    // Reject pages that redirected away from themselves to a generic landing
    if (looseSlug(finalSlug) !== looseSlug(slug)) {
      // Special case: blog list / sitemap_index / lead-generation-form / unrelated page
      return { slug, group, status: "redirected", redirectTo: finalSlug };
    }
    const data = extractFromHtml(r.text, slug);
    if (data.empty) return { slug, group, status: "empty" };
    mkdirSync(dirname(outFile), { recursive: true });
    writeFileSync(outFile, JSON.stringify(data, null, 2));
    return { slug, group, status: "ok" };
  } catch (e) {
    return { slug, group, status: "error", error: String(e?.message || e) };
  }
}

async function runPool(items, worker) {
  const results = [];
  let idx = 0;
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (idx < items.length) {
        const i = idx++;
        const r = await worker(items[i]);
        results.push(r);
        const tag = r.status === "ok" ? "✓" : r.status === "redirected" ? "↪" : r.status === "empty" ? "∅" : "✗";
        console.log(`  ${tag} [${r.group}] ${r.slug}${r.redirectTo ? "  → " + r.redirectTo : ""}`);
      }
    }),
  );
  return results;
}

// ---------- categorization driven by the live page-sitemap ----------
function loadSitemapSlugs(file) {
  const xml = readFileSync(file, "utf8");
  return Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g))
    .map((m) => m[1])
    .map(slugFromUrl)
    .filter((s) => s && !s.includes("/")); // top-level only
}

const SITEMAP_DIR = process.env.WAPLIA_SITEMAPS || "/tmp/waplia-sitemaps";
const pageSlugs = loadSitemapSlugs(join(SITEMAP_DIR, "page-sitemap.xml"));
const postSlugs = loadSitemapSlugs(join(SITEMAP_DIR, "post-sitemap.xml"));

// Portfolios live under /em_portfolios/<slug>/ — keep the prefix
const portfolioSlugs = (() => {
  const xml = readFileSync(join(SITEMAP_DIR, "em_portfolio-sitemap.xml"), "utf8");
  return Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g))
    .map((m) => m[1].replace(/^https?:\/\/waplia\.com\//, "").replace(/\/$/, ""))
    .filter((s) => s.startsWith("em_portfolios/"));
})();

// ----- group buckets (slugs the live page-sitemap actually contains) -----
const SERVICE_PATTERNS = [
  /-development$/, /-development-services?$/, /-development-company$/, /-development-solution$/,
  /^ai-/, /-stack$/, /-stack-development$/, /^cloud-/, /^web-/, /^seo-/, /^digital-marketing/,
  /^cms$/, /^cms-/, /^chatgpt-/, /^generative-ai/, /^predictive-/, /^natural-language-/,
  /^machine-learning/, /^neural-network/, /^deep-learning/, /^ai-consulting/,
  /^custom-software/, /^custom-web/, /^enterprise-/, /^startup-/, /^saas-/, /^pos-/, /^crm-/,
  /^cloud-/, /^cybersecurity$/, /^devops/, /^aws/, /^azure/, /^gcp/, /^kubernetes/,
  /^php-/, /^laravel-/, /^codeigniter-/, /^django-/, /^nodejs-/, /^node-js/, /^meanstack-/,
  /^angularjs-/, /^vuejs-/, /^magento-/, /^python-/, /^web-design/, /^web-portal/, /^cakephp-/,
  /^shopify-/, /^application-maintenance/, /^mobile-app-design/, /^low-code/, /^progressive-web/,
  /^iphone-/, /^android-/, /^hybrid-/, /^react-native/, /^wearable/, /^iot-/, /^ipad-/,
  /^software-product/, /^software-testing/, /^medical-device/, /^supermarket-/, /^ecommerce-development/,
  /^business-website/, /^business-intelligence/, /^golang-/, /^ethereum-/, /^cryptocurrency/, /^crypto-/,
  /^blockchain/, /^cardano-/, /^binance-/, /^ico-/, /^fintech-/, /^banking-software/, /^payment-software/,
];
const INDUSTRY_SLUGS = new Set([
  "real-estate-property", "education", "service-marketplace", "supply-chain-management",
  "asset-tracking-software", "healthcare", "automotives", "automotive-app-development",
  "banking-finance-insurance-app-development", "cloud-computing-solutions",
  "entertainment-app-development", "event-ticketing-app-development",
  "travel-tours-app-development", "food-restaurant-app-development",
  "ecommerce-retail-b2b-app-development", "education-it-solutions",
  "government-it-solutions", "gaming-leisure", "cloud-web-security",
  "construction-software-development", "energy-management-software-development",
  "education-app-development", "developing-asset-tracking-software",
]);
const HIRE_PREFIX = /^hire-/;
const TRENDING_HINTS = [
  /-app-development$/, /-app-development-company$/,
  /^astrology-/, /^dating-/, /^doctor-/, /^fantasy-/, /^food-/, /^fitness-/, /^fleet-/,
  /^grocery-/, /^home-services/, /^hotel-/, /^laundry-/, /^loyalty/, /^matrimonial-/,
  /^medicine-/, /^news-/, /^on-demand/, /^ott-/, /^party-/, /^podcast-/, /^salon-/,
  /^sports-/, /^taxi-/, /^tutor-/, /^video-streaming/, /^video-editing/, /^yoga-/,
  /^classified-/, /^childcare-/, /^car-rental/, /^car-service/, /^car-wash/,
  /^courier-/, /^crowdfunding-/, /^drive-thru-/, /^driver-app/, /^dog-walking/,
  /^e-scooter/, /^ev-charging/, /^ewallet/, /^expense-/, /^flower-/, /^food-truck/,
  /^food-donation/, /^fuel-delivery/, /^job-portal/, /^kids-learning/,
  /^lifestyle/, /^live-cricket/, /^packers-movers/, /^pest-control/, /^piano-trainer/,
  /^school-management/, /^shopping-/, /^startup-app/, /^trading-software/,
  /^utility-app/, /^influencer-marketing/, /^business-app/, /^lawyer/, /^legal-software/,
  /^aviation-/, /^agtech/, /^auction-/, /^baby-/, /^business-service-marketplace/,
  /^call-recording/, /^carrier-details/, /^clothing-design/, /^cti-software/,
  /^developing-/, /^enterprise-mobility/, /^event-tickets-platform/, /^financial-fraud/,
  /^floor-design/, /^franchise-/, /^gps-tracking/, /^matrimonial/, /^online-bookkeeping/,
  /^party-planner/, /^portrait-design/, /^salon-app/, /^school-/, /^shopping/,
  /^sports-betting/, /^startup-app/, /^school/, /^supermarket-/,
];

function classify(slug) {
  if (INDUSTRY_SLUGS.has(slug)) return "industries";
  if (HIRE_PREFIX.test(slug)) return "hire";
  // Static singletons (handled separately, not bulk imported by template)
  const STATIC = new Set([
    "about-us", "contact", "query", "portfolio", "blogs", "blogs-grid", "blog-list",
    "careers", "lead-generation-form", "thank-you", "privacy-policy", "terms-and-conditions",
    "cookie-policy", "sitemap", "carrier-details", "it-updates",
  ]);
  if (STATIC.has(slug)) return "static";
  // Services: long opinionated list of patterns
  if (SERVICE_PATTERNS.some((re) => re.test(slug))) return "services";
  // Trending: "-app-development" style consumer verticals
  if (TRENDING_HINTS.some((re) => re.test(slug))) return "trending";
  return "unknown";
}

const grouped = { services: [], industries: [], trending: [], hire: [], static: [], unknown: [] };
for (const s of pageSlugs) grouped[classify(s)].push(s);

// Hire and trending overlap with services patterns — re-classify hire first wins, then specific trending verticals
// (already handled above; hire prefix beats services because we test it before SERVICE_PATTERNS)

console.log("=== Categorization ===");
for (const k of Object.keys(grouped)) {
  console.log(`${k.padEnd(10)} ${grouped[k].length}`);
}

// ---------- run ----------
const all = [
  ...grouped.services.map((s) => ({ slug: s, group: "services" })),
  ...grouped.industries.map((s) => ({ slug: s, group: "industries" })),
  ...grouped.trending.map((s) => ({ slug: s, group: "trending" })),
  ...grouped.hire.map((s) => ({ slug: s, group: "hire" })),
  ...grouped.static.map((s) => ({ slug: s, group: "static" })),
  // import portfolio entries by their full em_portfolios/<slug> path
  ...portfolioSlugs.map((s) => ({ slug: s, group: "portfolio" })),
  // import blog posts; bodies live at top-level slugs in post-sitemap
  ...postSlugs.filter((s) => s !== "blog-list").map((s) => ({ slug: s, group: "blog" })),
];

console.log(`\nFetching ${all.length} URLs (concurrency ${CONCURRENCY})…\n`);

const results = await runPool(all, async ({ slug, group }) => {
  // For portfolio (em_portfolios/<slug>) and blog (top-level), the URL builder is the same as importOne
  return importOne(slug, group);
});

// Write a report
const report = {
  generatedAt: new Date().toISOString(),
  totals: {
    fetched: all.length,
    ok: results.filter((r) => r.status === "ok").length,
    redirected: results.filter((r) => r.status === "redirected").length,
    empty: results.filter((r) => r.status === "empty").length,
    error: results.filter((r) => r.status === "error" || r.status?.startsWith?.("http_")).length,
  },
  byGroup: Object.fromEntries(
    ["services", "industries", "trending", "hire", "static", "portfolio", "blog"].map((g) => [
      g,
      {
        ok: results.filter((r) => r.group === g && r.status === "ok").map((r) => r.slug),
        redirected: results.filter((r) => r.group === g && r.status === "redirected").map((r) => ({ slug: r.slug, to: r.redirectTo })),
        empty: results.filter((r) => r.group === g && r.status === "empty").map((r) => r.slug),
        error: results.filter((r) => r.group === g && (r.status === "error" || r.status?.startsWith?.("http_"))).map((r) => r.slug),
      },
    ]),
  ),
  unknownPageSlugs: grouped.unknown,
};

writeFileSync(join(OUT, "_report.json"), JSON.stringify(report, null, 2));
console.log("\n=== Report ===");
console.log(JSON.stringify(report.totals, null, 2));
console.log("Wrote", join(OUT, "_report.json"));
