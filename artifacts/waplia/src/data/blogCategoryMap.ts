// Derives a single canonical category for each bundled blog post.
// We don't have CMS metadata for the imported posts, so the mapping is
// rule-based on slug/title keywords with deliberate ordering — the first
// matching rule wins. Curated overrides can be added to OVERRIDES.

export const BLOG_CATEGORIES = [
  "AI & Machine Learning",
  "Mobile Apps",
  "Web Development",
  "Blockchain",
  "Cloud & DevOps",
  "eCommerce",
  "SaaS & Enterprise",
  "Healthcare",
  "Education",
  "Fintech",
  "Hiring & Teams",
  "Industry Insights",
] as const;
export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

const RULES: Array<{ test: RegExp; category: BlogCategory }> = [
  // Hiring first — many "hire X developer" posts also mention tech stacks.
  { test: /\b(hire|hiring|developers?|team|outsourc)\b/i, category: "Hiring & Teams" },
  // Specific verticals before generic ones.
  { test: /\b(fintech|payment|wallet|banking|crypto|trading|finance)\b/i, category: "Fintech" },
  { test: /\b(health|telemed|medical|fitness|pharma|hospital|doctor|clinic)\b/i, category: "Healthcare" },
  { test: /\b(education|edtech|learning|tutor|school|student|elearning)\b/i, category: "Education" },
  { test: /\b(ecommerce|e-commerce|marketplace|shop|retail|grocery|delivery|on-demand)\b/i, category: "eCommerce" },
  { test: /\b(blockchain|nft|web3|smart contract|decentralis|decentraliz)\b/i, category: "Blockchain" },
  { test: /\b(saas|enterprise|crm|erp|hr|workforce|business automation)\b/i, category: "SaaS & Enterprise" },
  { test: /\b(cloud|aws|azure|devops|kubernetes|serverless|infrastructure)\b/i, category: "Cloud & DevOps" },
  { test: /\b(ai|artificial intelligence|machine learning|ml|gpt|llm|chatbot|generative)\b/i, category: "AI & Machine Learning" },
  { test: /\b(android|ios|flutter|react native|mobile app|app development)\b/i, category: "Mobile Apps" },
  { test: /\b(angular|react\b|vue|next\.?js|node\.?js|django|laravel|web app|website|frontend|backend|php|codeigniter|wordpress)\b/i, category: "Web Development" },
];

const OVERRIDES: Record<string, BlogCategory> = {
  "ai-transforms-user-matching-in-dating-apps": "AI & Machine Learning",
  "build-ewallet-app": "Fintech",
  "build-live-cricket-score-app-features-cost-guide": "Mobile Apps",
  "secure-cloud-computing-services": "Cloud & DevOps",
  "hire-django-developers-guide": "Hiring & Teams",
};

export function categoryForBlogSlug(slug: string, title?: string): BlogCategory {
  if (OVERRIDES[slug]) return OVERRIDES[slug];
  const haystack = `${slug} ${title ?? ""}`.toLowerCase();
  for (const rule of RULES) {
    if (rule.test.test(haystack)) return rule.category;
  }
  return "Industry Insights";
}
