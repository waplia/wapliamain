#!/usr/bin/env node
import { writeFileSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const SITE = "https://waplia.com";

function extractSlugs(filePath) {
  const src = readFileSync(filePath, "utf8");
  return Array.from(src.matchAll(/slug:\s*"([^"]+)"/g)).map((m) => m[1]);
}

const serviceSlugs = extractSlugs(join(root, "src/data/services.ts"));
const caseStudySlugs = extractSlugs(join(root, "src/data/caseStudies.ts"));
const blogSlugs = extractSlugs(join(root, "src/data/blogPosts.ts"));

const STATIC_ROUTES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/services", changefreq: "monthly", priority: "0.9" },
  { path: "/industries", changefreq: "monthly", priority: "0.8" },
  { path: "/trending-solutions", changefreq: "monthly", priority: "0.8" },
  { path: "/hire-developers", changefreq: "monthly", priority: "0.8" },
  { path: "/portfolio", changefreq: "monthly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.7" },
  { path: "/blog", changefreq: "weekly", priority: "0.7" },
  { path: "/careers", changefreq: "weekly", priority: "0.7" },
  { path: "/contact", changefreq: "yearly", priority: "0.7" },
  { path: "/privacy-policy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms-and-conditions", changefreq: "yearly", priority: "0.3" },
  { path: "/cookie-policy", changefreq: "yearly", priority: "0.3" },
];

const dynamic = [
  ...serviceSlugs.map((s) => ({ path: `/services/${s}`, priority: "0.8" })),
  ...caseStudySlugs.map((s) => ({ path: `/portfolio/${s}`, priority: "0.7" })),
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
console.log(`[sitemap] wrote ${all.length} URLs (${serviceSlugs.length} services, ${caseStudySlugs.length} case studies, ${blogSlugs.length} posts)`);
