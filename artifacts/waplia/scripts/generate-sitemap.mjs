#!/usr/bin/env node
import { writeFileSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const SITE = "https://waplia.com";

const canonical = readFileSync(join(root, "src/data/canonical.ts"), "utf8");
const blog = readFileSync(join(root, "src/data/blogIndex.ts"), "utf8");

function slugsFromBlock(src, exportName) {
  const m = src.match(new RegExp(`export const ${exportName}[^=]*=\\s*([\\s\\S]*?)\\n\\];`));
  if (!m) return [];
  return Array.from(m[1].matchAll(/slug:\s*"([^"]+)"/g)).map((x) => x[1]);
}
function jsonSlugsFromBlock(src, exportName) {
  const m = src.match(new RegExp(`export const ${exportName}[^=]*=\\s*([\\s\\S]*?)\\n\\];`));
  if (!m) return [];
  return Array.from(m[1].matchAll(/"slug"\s*:\s*"([^"]+)"/g)).map((x) => x[1]);
}

const services = slugsFromBlock(canonical, "SERVICE_GROUPS"); // covers all groups
const industries = slugsFromBlock(canonical, "INDUSTRIES");
const trending = slugsFromBlock(canonical, "TRENDING_SOLUTIONS");
const hire = slugsFromBlock(canonical, "HIRE_DEVELOPERS");
const portfolio = slugsFromBlock(canonical, "PORTFOLIO");
const blogSlugs = jsonSlugsFromBlock(blog, "BLOG_POSTS");

const STATIC_ROUTES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/services", changefreq: "monthly", priority: "0.9" },
  { path: "/industries", changefreq: "monthly", priority: "0.8" },
  { path: "/trending-solutions", changefreq: "monthly", priority: "0.8" },
  { path: "/hire-developers", changefreq: "monthly", priority: "0.8" },
  { path: "/portfolio", changefreq: "monthly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.7" },
  { path: "/blog", changefreq: "weekly", priority: "0.7" },
  { path: "/contact", changefreq: "yearly", priority: "0.7" },
  { path: "/career", changefreq: "monthly", priority: "0.7" },
  { path: "/privacy-policy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms-and-conditions", changefreq: "yearly", priority: "0.3" },
  { path: "/refund-policy", changefreq: "yearly", priority: "0.3" },
  { path: "/disclaimer", changefreq: "yearly", priority: "0.3" },
  { path: "/cookie-policy", changefreq: "yearly", priority: "0.3" },
];

const dynamic = [
  ...services.map((s) => ({ path: `/services/${s}`, priority: "0.8" })),
  ...industries.map((s) => ({ path: `/industries/${s}`, priority: "0.7" })),
  ...trending.map((s) => ({ path: `/trending-solutions/${s}`, priority: "0.7" })),
  ...hire.map((s) => ({ path: `/hire/${s}`, priority: "0.7" })),
  ...portfolio.map((s) => ({ path: `/portfolio/${s}`, priority: "0.6" })),
  ...blogSlugs.map((s) => ({ path: `/blog/${s}`, priority: "0.6" })),
];

const all = [...STATIC_ROUTES, ...dynamic];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all
  .map((r) => {
    const cf = r.changefreq ? `<changefreq>${r.changefreq}</changefreq>` : "";
    const pr = r.priority ? `<priority>${r.priority}</priority>` : "";
    return `  <url><loc>${SITE}${r.path}</loc>${cf}${pr}</url>`;
  })
  .join("\n")}
</urlset>
`;

writeFileSync(join(root, "public/sitemap.xml"), xml, "utf8");
console.log(
  `[sitemap] wrote ${all.length} URLs (${services.length} services, ${industries.length} industries, ${trending.length} trending, ${hire.length} hire, ${portfolio.length} portfolio, ${blogSlugs.length} blog)`,
);
