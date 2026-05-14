#!/usr/bin/env node
/**
 * Build-time integrity check: verify every canonical nav slug resolves to
 * an imported JSON file (using the same group + fallback rules as the
 * runtime loader). Fails the build if any slug is unresolvable.
 */
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const importedDir = join(root, "src/data/imported");
const canonical = readFileSync(join(root, "src/data/canonical.ts"), "utf8");
const blogIndex = readFileSync(join(root, "src/data/blogIndex.ts"), "utf8");

function set(group) {
  return new Set(readdirSync(join(importedDir, group)).map((f) => f.replace(/\.json$/, "")));
}
const services = set("services");
const industries = set("industries");
const trending = set("trending");
const hire = set("hire");
const blog = set("blog");
const portfolio = set("portfolio");
const staticPages = set("static");

function pickBlock(src, name) {
  const m = src.match(new RegExp(`${name}[^\\[]*\\[([\\s\\S]*?)\\];`));
  return m ? m[1] : "";
}
function slugs(block) {
  return [...block.matchAll(/"?slug"?:\s*"([^"]+)"/g)].map((x) => x[1]);
}
function importedSlugs(block) {
  return [...block.matchAll(/importedSlug:\s*"([^"]+)"/g)].map((x) => x[1].replace("em_portfolios/", "em_portfolios__"));
}

const groupSlugs = pickBlock(canonical, "SERVICE_GROUPS");
const serviceSlugs = slugs(groupSlugs);
const industrySlugs = slugs(pickBlock(canonical, "INDUSTRIES"));
const trendingSlugs = slugs(pickBlock(canonical, "TRENDING_SOLUTIONS"));
const hireSlugs = slugs(pickBlock(canonical, "HIRE_DEVELOPERS"));
const portfolioBlock = pickBlock(canonical, "PORTFOLIO");
const portfolioImportedSlugs = importedSlugs(portfolioBlock);
const blogSlugs = slugs(pickBlock(blogIndex, "BLOG_POSTS"));

const failures = [];
function check(label, list, lookups) {
  for (const s of list) {
    const ok = lookups.some((set) => set.has(s));
    if (!ok) failures.push(`${label}: ${s}`);
  }
}
check("services", serviceSlugs, [services]);
check("industries", industrySlugs, [industries]);
// Trending content lives in trending/ OR services/ (runtime fallback)
check("trending", trendingSlugs, [trending, services]);
check("hire", hireSlugs, [hire]);
check("blog", blogSlugs, [blog]);
check("portfolio", portfolioImportedSlugs, [portfolio]);
check("static", ["about-us", "contact"], [staticPages]);

const total =
  serviceSlugs.length + industrySlugs.length + trendingSlugs.length + hireSlugs.length + blogSlugs.length + portfolioImportedSlugs.length + 2;

if (failures.length) {
  console.error(`[coverage] FAIL: ${failures.length}/${total} canonical slugs missing imported JSON:`);
  for (const f of failures.slice(0, 30)) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(
  `[coverage] OK: ${total} canonical slugs all resolve (services=${serviceSlugs.length} industries=${industrySlugs.length} trending=${trendingSlugs.length} hire=${hireSlugs.length} blog=${blogSlugs.length} portfolio=${portfolioImportedSlugs.length} static=2).`,
);
