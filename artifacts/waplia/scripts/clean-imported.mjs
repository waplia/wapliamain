#!/usr/bin/env node
/**
 * Cleans imported JSON files by stripping cross-file boilerplate
 * (testimonials, contact rolodex, repeating menu items) that the
 * cheerio importer accidentally picked up from the global footer/sidebar.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = join(ROOT, "..");
const IMPORTED = join(ROOT_DIR, "src/data/imported");

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (p.endsWith(".json") && !name.startsWith("_")) out.push(p);
  }
  return out;
}

const files = walk(IMPORTED);
console.log(`Scanning ${files.length} JSON files for boilerplate…`);

const all = files.map((f) => ({ path: f, data: JSON.parse(readFileSync(f, "utf8")) }));

// Build frequency tables of every paragraph and every list item across files
const pCount = new Map();
const iCount = new Map();
const headingCount = new Map();
for (const { data } of all) {
  for (const p of data.intro || []) pCount.set(p, (pCount.get(p) || 0) + 1);
  for (const sec of data.sections || []) {
    headingCount.set(sec.heading, (headingCount.get(sec.heading) || 0) + 1);
    for (const p of sec.paragraphs || []) pCount.set(p, (pCount.get(p) || 0) + 1);
    for (const it of sec.items || []) iCount.set(it, (iCount.get(it) || 0) + 1);
  }
}

const N = all.length;
const PARA_BOILERPLATE_THRESHOLD = Math.max(5, Math.floor(N * 0.05)); // appears in >5% of files
const ITEM_BOILERPLATE_THRESHOLD = Math.max(8, Math.floor(N * 0.05));
const HEADING_BOILERPLATE_THRESHOLD = Math.max(8, Math.floor(N * 0.10));

const boilerplateParas = new Set([...pCount.entries()].filter(([, c]) => c >= PARA_BOILERPLATE_THRESHOLD).map(([k]) => k));
const boilerplateItems = new Set([...iCount.entries()].filter(([, c]) => c >= ITEM_BOILERPLATE_THRESHOLD).map(([k]) => k));
const boilerplateHeadings = new Set([...headingCount.entries()].filter(([, c]) => c >= HEADING_BOILERPLATE_THRESHOLD).map(([k]) => k));

// Always-strip phrases (case-insensitive substring)
const ALWAYS_STRIP = [
  /committed to your privacy/i,
  /our clients trust wapila/i,
  /working with waplia digital solutions was/i,
  /waplia helped us build a powerful/i,
  /the automation tools developed by waplia/i,
  /our online presence improved/i,
  /^©\s*\d{4}/,
  /all rights reserved/i,
];

// Always-strip headings
const ALWAYS_STRIP_HEADINGS = [
  /discover the achievements/i,
  /let'?s build a masterpiece/i,
  /trusted clients/i,
  /our valued clients/i,
  /testimonials/i,
  /^get in touch/i,
  /^contact us/i,
  /^our offices/i,
  /^stay updated/i,
  /^subscribe/i,
];

const isBoilerplateParagraph = (p) =>
  boilerplateParas.has(p) || ALWAYS_STRIP.some((re) => re.test(p));

const isBoilerplateItem = (it) =>
  boilerplateItems.has(it) || /^\+?\d[\d\s\-+]{6,}$/.test(it) || /@waplia\.com/i.test(it) || /Malviya Nagar/i.test(it);

const isBoilerplateHeading = (h) =>
  boilerplateHeadings.has(h) || ALWAYS_STRIP_HEADINGS.some((re) => re.test(h));

let cleaned = 0;
for (const { path, data } of all) {
  const out = {
    requestedSlug: data.requestedSlug,
    title: (data.title || "").replace(/\s*[-|–]\s*Waplia.*$/i, "").trim(),
    description: data.description,
    h1: data.h1 && data.h1 !== "Waplia" ? data.h1 : (data.title || "").replace(/\s*[-|–]\s*Waplia.*$/i, "").trim(),
    hero: data.hero,
    intro: (data.intro || []).filter((p) => !isBoilerplateParagraph(p)),
    sections: (data.sections || [])
      .filter((s) => !isBoilerplateHeading(s.heading))
      .map((s) => ({
        heading: s.heading,
        paragraphs: (s.paragraphs || []).filter((p) => !isBoilerplateParagraph(p)),
        items: (s.items || []).filter((i) => !isBoilerplateItem(i)),
      }))
      .filter((s) => s.paragraphs.length > 0 || s.items.length > 0),
    faqs: (data.faqs || []).filter((f) => !isBoilerplateParagraph(f.answer)),
  };
  writeFileSync(path, JSON.stringify(out, null, 2));
  cleaned++;
}

console.log(`Cleaned ${cleaned} files.`);
console.log(`Boilerplate paragraphs stripped: ${boilerplateParas.size}`);
console.log(`Boilerplate items stripped: ${boilerplateItems.size}`);
console.log(`Boilerplate headings stripped: ${boilerplateHeadings.size}`);
