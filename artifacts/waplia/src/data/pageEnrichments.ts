/**
 * Per-slug content & media enrichment registry for detail pages.
 *
 * The scraped imported JSON in `src/data/imported/<kind>/<slug>.json` is the
 * primary source of truth. CMS overrides (via /api/site-config/cms/<kind>/<slug>)
 * take precedence for editor changes. This module supplies *additional*
 * structured fields (modules, workflow, mockup, stats, presence map, monetisation,
 * tech groups, why-it-matters) that the imported scrape did not capture and
 * the CMS schema doesn't model. DetailPageTemplate merges them in additively.
 *
 * Nothing here changes URLs, sitemap, or the FAQ JSON-LD path. If a slug is
 * missing from the registry, the template renders exactly as before.
 */
import type { AppModule } from "@/components/visuals/AppModulesGrid";
import type { WorkflowStep } from "@/components/visuals/WorkflowTimeline";
import type { Stat } from "@/components/visuals/StatStrip";
import type { IconFeature } from "@/components/visuals/IconFeatureGrid";

export interface MockupConfig {
  kind: "mobile" | "dashboard" | "split";
  title?: string;
  subtitle?: string;
  bullets?: string[];
  metrics?: Array<{ label: string; value: string }>;
  accent?: string;
}

export interface TechGroup {
  category: string;
  items: string[];
}

export interface PageEnrichment {
  /** Tagline shown beneath the H1 in the hero (optional). */
  tagline?: string;
  /** "Inside the app" modules / role-based feature breakdown. */
  modules?: AppModule[];
  modulesHeading?: string;
  modulesKicker?: string;
  /** Workflow / how-it-works timeline. */
  workflow?: WorkflowStep[];
  workflowHeading?: string;
  /** Inline mockup beside the modules grid. */
  mockup?: MockupConfig;
  /** Hero / stat strip values. Numbers must be real / generic — no fake client counts. */
  stats?: Stat[];
  /** "Why it matters" icon-feature grid (replaces generic benefits when present). */
  whyMatters?: IconFeature[];
  whyMattersHeading?: string;
  /** Monetisation / revenue models (mostly for trending app-style solutions). */
  monetisation?: AppModule[];
  /** Categorised tech stack (overrides the flat chip list when present). */
  techGroups?: TechGroup[];
}

export type EnrichmentKind = "service" | "industry" | "trending" | "hire";

const E: Record<string, PageEnrichment> = {
  // ============ SERVICES ============
  "service:ai-development": {
    tagline: "Production-grade AI systems — from data to deployed model.",
    modules: [
      { icon: "ai", name: "Custom ML Models", description: "Tabular, vision, NLP and time-series models trained on your data, with reproducible pipelines and versioning." },
      { icon: "sparkle", name: "Generative AI", description: "LLM apps, RAG, fine-tuning and agentic workflows that ship to production with eval harnesses and guardrails." },
      { icon: "data", name: "Data Engineering", description: "Pipelines, feature stores and labelling tooling that turn raw data into a durable training asset." },
      { icon: "settings", name: "MLOps", description: "Model registry, CI/CD, drift monitoring and rollback on AWS SageMaker, Vertex AI or self-hosted stacks." },
      { icon: "security", name: "Responsible AI", description: "Bias testing, PII redaction, audit logs and human-in-the-loop review built into every release." },
      { icon: "fast", name: "Edge & Realtime", description: "Quantised, on-device and streaming inference for low-latency mobile and IoT use cases." },
    ] as AppModule[],
    workflow: [
      { title: "Use-case framing", description: "We pressure-test the business value, ROI and feasibility before a single model is trained." },
      { title: "Data audit", description: "Volume, quality, labelling cost and PII risk are quantified — and gaps closed." },
      { title: "Prototype & evaluate", description: "Baseline model + offline eval harness in 2–3 weeks so decisions are data-driven, not vibes." },
      { title: "Productionise", description: "Inference service, monitoring, retraining pipeline and clear ownership boundaries." },
      { title: "Iterate", description: "A/B tests, drift dashboards and quarterly model upgrades keep accuracy compounding." },
    ],
    mockup: { kind: "dashboard", title: "Model monitoring", subtitle: "MLOps console", metrics: [{ label: "Accuracy", value: "—" }, { label: "P95 latency", value: "—" }, { label: "Drift", value: "—" }, { label: "Requests/day", value: "—" }] },
    whyMatters: [
      { icon: "speed", title: "Ship in weeks, not quarters", description: "Pre-built MLOps templates cut prototype-to-prod time by 60%." },
      { icon: "security", title: "Secure by design", description: "Private VPC inference, data isolation and audit logs from day one." },
      { icon: "analytics", title: "Measured ROI", description: "Every model ships with offline eval, A/B framework and a business-KPI scorecard." },
    ],
    techGroups: [
      { category: "Models & frameworks", items: ["PyTorch", "TensorFlow", "Hugging Face", "LangChain", "LlamaIndex", "OpenAI", "Anthropic", "Gemini"] },
      { category: "MLOps", items: ["MLflow", "Weights & Biases", "Kubeflow", "Airflow", "DVC", "Ray"] },
      { category: "Cloud", items: ["AWS SageMaker", "Vertex AI", "Azure ML", "Bedrock", "GKE", "EKS"] },
      { category: "Data", items: ["Snowflake", "Databricks", "BigQuery", "dbt", "Kafka", "Postgres pgvector"] },
    ],
  },

  "service:mobile-application-development": {
    tagline: "Native and cross-platform apps engineered for App Store + Play scale.",
    modules: [
      { icon: "mobile", name: "iOS Native", description: "Swift + SwiftUI apps with Core Data, push, deep links and App Clips." },
      { icon: "mobile", name: "Android Native", description: "Kotlin + Jetpack Compose with Material 3, WorkManager and Play Billing." },
      { icon: "layers", name: "React Native & Flutter", description: "One codebase, two stores — shared business logic with native modules where it matters." },
      { icon: "notify", name: "Push & Notifications", description: "Targeted, segmented push with FCM, APNs and OneSignal — including in-app messaging." },
      { icon: "payment", name: "In-App Payments", description: "Apple/Google IAP, RevenueCat, Stripe — subscriptions, paywalls and entitlement sync." },
      { icon: "analytics", name: "Analytics & Crash", description: "Firebase, Mixpanel, Sentry and custom funnels wired in before launch." },
    ],
    workflow: [
      { title: "Discovery & wireframes", description: "User flows, screen inventory and a clickable Figma prototype reviewed with stakeholders." },
      { title: "UI & motion design", description: "Pixel-perfect screens with motion specs, dark mode and accessibility checks." },
      { title: "Engineering sprints", description: "2-week sprints with TestFlight / Play Internal builds at every demo." },
      { title: "QA on real devices", description: "Manual + automated tests across the 12 most-used iOS and Android devices." },
      { title: "Store submission", description: "We handle ATT, privacy nutrition labels, screenshots and review responses." },
      { title: "Post-launch growth", description: "ASO, crash triage, performance budgets and feature roadmap iteration." },
    ],
    mockup: { kind: "mobile", title: "Your app", subtitle: "Pixel-perfect", bullets: ["Onboarding flows", "Push & in-app messaging", "Offline-first sync", "Biometric login", "Live analytics"] },
    whyMatters: [
      { icon: "speed", title: "Fast to market", description: "MVPs live in the store in 10–14 weeks with a pre-vetted launch checklist." },
      { icon: "star", title: "Strong store ratings", description: "Performance budgets and pre-submission review checklists keep app reviews high." },
      { icon: "global", title: "Multi-language", description: "i18n, RTL and dynamic type baked in — not bolted on at v2." },
    ],
    techGroups: [
      { category: "Native", items: ["Swift", "SwiftUI", "Kotlin", "Jetpack Compose", "Combine", "Coroutines"] },
      { category: "Cross-platform", items: ["React Native", "Expo", "Flutter", "Dart"] },
      { category: "Backend", items: ["Node.js", "GraphQL", "Firebase", "Supabase", "Hasura"] },
      { category: "Quality", items: ["Detox", "Maestro", "XCTest", "Espresso", "Sentry"] },
    ],
  },

  "service:web-development-services": {
    modules: [
      { icon: "code", name: "Marketing & SEO sites", description: "Lightning-fast Next.js / Astro builds with CMS authoring and edge-rendered SEO." },
      { icon: "layers", name: "Custom web apps", description: "Type-safe React / Vue dashboards with role-based access and real-time data." },
      { icon: "data", name: "API & backend", description: "REST and GraphQL services in Node, Python or Go with OpenAPI contracts." },
      { icon: "cloud", name: "Headless commerce", description: "Shopify Hydrogen, Medusa and BigCommerce backends wired into your stack." },
      { icon: "security", name: "Auth & permissions", description: "OAuth, SSO, MFA and RBAC built on Auth0, Clerk or Cognito." },
      { icon: "analytics", name: "Performance", description: "Core Web Vitals budgets enforced in CI — no slow ship-it-and-fix-later." },
    ],
    workflow: [
      { title: "Scope & architecture", description: "Spec sheet, data model and infrastructure plan signed off before code is written." },
      { title: "Design system", description: "Tokens, components and accessibility baseline ready in week 1." },
      { title: "Sprint delivery", description: "Continuous deploys to staging, weekly demos, transparent burn-down." },
      { title: "Hardening", description: "Load tests, security scan and Core Web Vitals tuned to budget." },
      { title: "Launch & SLA", description: "Cutover plan, observability dashboards and on-call rotation handed over." },
    ],
    mockup: { kind: "dashboard", title: "Admin console", subtitle: "Web app preview", metrics: [{ label: "Pages", value: "—" }, { label: "Lighthouse", value: "—" }, { label: "TTI", value: "—" }, { label: "Uptime", value: "—" }] },
    techGroups: [
      { category: "Frontend", items: ["React", "Next.js", "Vue", "Nuxt", "Astro", "Remix", "Tailwind"] },
      { category: "Backend", items: ["Node.js", "NestJS", "Express", "Django", "FastAPI", "Laravel", "Go"] },
      { category: "Data", items: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "Snowflake"] },
      { category: "Infra", items: ["AWS", "GCP", "Vercel", "Cloudflare", "Docker", "Kubernetes"] },
    ],
  },

  "service:blockchain-development": {
    modules: [
      { icon: "security", name: "Smart contracts", description: "EVM, Solana and Cosmos contracts with formal review and tested upgrade paths." },
      { icon: "wallet", name: "Web3 wallets & DApps", description: "RainbowKit / WalletConnect integrations and full-stack DApp UX." },
      { icon: "data", name: "DeFi protocols", description: "AMMs, lending markets, vaults, staking — audited and gas-optimised." },
      { icon: "star", name: "NFT & tokenization", description: "ERC-721/1155, marketplaces, royalties, real-world asset tokenisation." },
      { icon: "team", name: "DAO tooling", description: "Governance contracts, snapshot voting, treasury and proposal frontends." },
      { icon: "layers", name: "Layer 2 & rollups", description: "Optimism, Arbitrum, zkSync and custom appchains using OP Stack or Cosmos SDK." },
    ],
    workflow: [
      { title: "Token / protocol design", description: "Economics, incentives, attack surface and stakeholder map before code." },
      { title: "Contracts & tests", description: "Hardhat / Foundry suites with 100% branch coverage and invariant tests." },
      { title: "Security review", description: "Internal audit + recommended third-party audit; mitigation logged publicly." },
      { title: "Frontend & indexing", description: "The Graph subgraphs, event indexing and gas-friendly UX." },
      { title: "Mainnet & monitoring", description: "Pause guards, multi-sig, Forta alerts and on-call playbooks." },
    ],
    techGroups: [
      { category: "Chains", items: ["Ethereum", "Polygon", "Arbitrum", "Optimism", "Base", "Solana", "BNB Chain"] },
      { category: "Tooling", items: ["Solidity", "Foundry", "Hardhat", "Viem", "Wagmi", "Anchor", "Rust"] },
      { category: "Infra", items: ["The Graph", "Alchemy", "Infura", "Chainlink", "OpenZeppelin"] },
    ],
  },

  "service:custom-software-development": {
    modules: [
      { icon: "layers", name: "ERP & internal tools", description: "Custom platforms that replace 6 SaaS subscriptions with one workflow." },
      { icon: "team", name: "B2B SaaS products", description: "Multi-tenant apps with billing, audit, RBAC and white-label support." },
      { icon: "data", name: "Data platforms", description: "Lakehouses, BI dashboards and ML feature stores wired to your warehouse." },
      { icon: "ai", name: "Automation & AI agents", description: "Workflow automation that removes manual ops without removing oversight." },
      { icon: "security", name: "Compliance-ready", description: "SOC 2, HIPAA, GDPR and ISO controls baked in from architecture upward." },
      { icon: "cloud", name: "Modernisation", description: "Legacy migration and re-platforming from monoliths to event-driven services." },
    ],
    workflow: [
      { title: "Discovery", description: "Stakeholder interviews, current-state map and a written success scorecard." },
      { title: "Architecture", description: "Data model, service boundaries, infra plan and cost forecast signed off." },
      { title: "Build", description: "2-week sprints, continuous delivery to staging, weekly stakeholder demos." },
      { title: "Hardening", description: "Performance, security, accessibility and DR tested before cutover." },
      { title: "Run", description: "SRE handover, runbooks, on-call rotation and a quarterly roadmap." },
    ],
  },

  "service:saas-application-development": {
    modules: [
      { icon: "team", name: "Multi-tenancy", description: "Row-level isolation, shared infra and per-tenant scaling without leakage." },
      { icon: "payment", name: "Billing & metering", description: "Stripe / Paddle billing, usage metering, prorations, tax and dunning." },
      { icon: "security", name: "SSO & SCIM", description: "SAML, OIDC and SCIM provisioning so you're enterprise-ready from day one." },
      { icon: "analytics", name: "Product analytics", description: "PostHog, Mixpanel and funnels built into the product, not bolted on." },
      { icon: "doc", name: "Audit & compliance", description: "Append-only audit logs, data residency and SOC 2 controls from the start." },
      { icon: "ai", name: "AI features", description: "RAG, embeddings and copilots integrated into your SaaS UX — not a separate page." },
    ],
    workflow: [
      { title: "ICP & pricing", description: "Buyer persona, pricing model and entitlement matrix locked before build." },
      { title: "MVP build", description: "Auth, tenancy, billing and 1 magic feature — live in 12 weeks." },
      { title: "Activation loops", description: "Onboarding, empty states, in-app guides — engineered for time-to-value." },
      { title: "Scale", description: "Caching, queues, horizontal scaling and SLO dashboards as you grow." },
      { title: "Enterprise readiness", description: "SSO, SCIM, audit, DPA, SOC 2 — unlock 5x ACV deals." },
    ],
  },

  "service:ecommerce-development-services": {
    modules: [
      { icon: "package", name: "Headless storefronts", description: "Next.js + Shopify Hydrogen / Medusa with sub-second page loads." },
      { icon: "wallet", name: "Checkout & payments", description: "Stripe, Razorpay, PayPal, BNPL and one-click flows that convert." },
      { icon: "delivery", name: "Fulfilment & OMS", description: "Inventory, multi-warehouse, shipping rules and returns automation." },
      { icon: "global", name: "Marketplaces", description: "Multi-vendor platforms with payouts, commissions and vendor dashboards." },
      { icon: "analytics", name: "Personalisation", description: "Recommendations, search and merchandising powered by Algolia and AI." },
      { icon: "sparkle", name: "Loyalty & retention", description: "Programs, referral, subscriptions and lifecycle messaging." },
    ],
    workflow: [
      { title: "Catalog & UX", description: "Information architecture, PDP/PLP design and conversion-rate audit." },
      { title: "Build & integrate", description: "Storefront, payments, ERP, CRM and analytics wired together." },
      { title: "Launch & SEO", description: "Migration plan, redirects, structured data and Core Web Vitals tuned." },
      { title: "Grow", description: "A/B testing, search tuning, retention loops and merchandising playbooks." },
    ],
  },

  "service:digital-marketing-services": {
    modules: [
      { icon: "search", name: "SEO", description: "Technical, on-page and off-page SEO with topical authority maps." },
      { icon: "fast", name: "Paid media", description: "Google, Meta, LinkedIn and YouTube — managed with weekly creative iterations." },
      { icon: "sparkle", name: "Content & PR", description: "Editorial calendar, link-worthy assets and outreach that earns coverage." },
      { icon: "chat", name: "Lifecycle", description: "Email, SMS and push automation that converts trial to paid." },
      { icon: "analytics", name: "Analytics & attribution", description: "GA4, server-side tagging and multi-touch attribution dashboards." },
      { icon: "team", name: "Creative production", description: "On-brand static, video and motion ads produced on a sprint cadence." },
    ],
  },

  "service:graphic-design-services": {
    modules: [
      { icon: "sparkle", name: "Brand identity", description: "Logo, type system, colour, voice and brand guidelines that scale." },
      { icon: "layers", name: "Marketing creatives", description: "Static, motion and video assets sized for every channel." },
      { icon: "mobile", name: "UI illustration", description: "On-brand illustrations, empty states and product spot art." },
      { icon: "doc", name: "Print collateral", description: "Decks, pitch books, packaging and event collateral." },
      { icon: "code", name: "Design systems", description: "Tokenised Figma libraries that hand off cleanly to engineering." },
      { icon: "global", name: "Localisation", description: "Multi-language layouts with type and cultural review." },
    ],
  },

  // ============ INDUSTRIES ============
  "industry:banking-finance-insurance-app-development": {
    tagline: "Fintech and insurtech platforms built to pass audit, not just demo well.",
    modules: [
      { icon: "wallet", name: "Digital banking", description: "Account opening, KYC, cards, payments and statements with full audit trail." },
      { icon: "security", name: "KYC / AML", description: "ID verification, sanctions screening, transaction monitoring and SAR workflows." },
      { icon: "payment", name: "Payments & lending", description: "Loans, BNPL, recurring payments, UPI, ACH and SWIFT rails." },
      { icon: "data", name: "Wealth & robo-advice", description: "Portfolio, goals, rebalancing and customer-friendly reporting." },
      { icon: "doc", name: "Insurance claims", description: "Quote, bind, claims FNOL, fraud detection and policyholder portals." },
      { icon: "analytics", name: "Risk & analytics", description: "Real-time risk scoring, exposure dashboards and regulator-ready reports." },
    ],
    whyMatters: [
      { icon: "security", title: "Audit-ready by default", description: "Append-only logs, segregation of duties, encryption in transit and at rest." },
      { icon: "lock", title: "Regulated data residency", description: "EU, India, GCC and US deployments with in-region data and DR." },
      { icon: "speed", title: "Modern stack", description: "Cloud-native cores integrate with legacy COBOL and core banking via APIs." },
    ],
  },

  "industry:education-app-development": {
    tagline: "K-12, higher-ed and EdTech platforms with proven engagement loops.",
    modules: [
      { icon: "doc", name: "LMS", description: "Course authoring, SCORM/xAPI, grading and certifications." },
      { icon: "team", name: "Live classes", description: "WebRTC video, interactive whiteboards, polls and breakout rooms." },
      { icon: "ai", name: "Adaptive learning", description: "Personalised paths, spaced repetition and AI tutors." },
      { icon: "calendar", name: "Scheduling", description: "Class timetables, attendance and parent communication." },
      { icon: "wallet", name: "Fee management", description: "Online fees, payment plans, invoicing and refunds." },
      { icon: "analytics", name: "Reporting", description: "Student progress, cohort analytics and accreditation reports." },
    ],
  },

  "industry:food-restaurant-app-development": {
    tagline: "Ordering, delivery and restaurant ops platforms that scale on weekends.",
    modules: [
      { icon: "list", name: "Customer ordering", description: "Menu, modifiers, scheduled orders, table booking and loyalty." },
      { icon: "delivery", name: "Delivery", description: "Rider app with route optimisation, batching and live tracking." },
      { icon: "settings", name: "Restaurant console", description: "KDS, POS sync, stock, recipe cost and table management." },
      { icon: "payment", name: "Payments", description: "Multi-currency checkout, tipping, splits and refund flows." },
      { icon: "globe", name: "Marketplace", description: "Multi-vendor platforms with commissions and vendor payouts." },
      { icon: "analytics", name: "Insights", description: "Daypart, basket size and channel mix dashboards." },
    ],
    monetisation: [
      { name: "Commission per order", description: "10–25% per order from restaurants, with tiered rates by volume." },
      { name: "Delivery fees", description: "Variable distance- and weather-based delivery pricing." },
      { name: "Subscription (Pass)", description: "Customer subscriptions for free delivery and exclusive offers." },
      { name: "Sponsored listings", description: "Restaurants pay to surface higher in search results." },
    ],
  },

  "industry:travel-tours-app-development": {
    tagline: "OTA, tour-operator and travel-tech platforms — flight, hotel, activity.",
    modules: [
      { icon: "search", name: "Search & booking", description: "Flight, hotel, car and activity search with multi-GDS aggregation." },
      { icon: "map", name: "Itinerary builder", description: "Drag-and-drop itineraries with maps, costs and offline mode." },
      { icon: "payment", name: "Payments & fare rules", description: "Multi-currency, deposit, instalment and refund handling." },
      { icon: "doc", name: "Documents", description: "E-tickets, vouchers, visas and travel-insurance attachments." },
      { icon: "chat", name: "Trip support", description: "24/7 in-app chat, rebooking assistance and disruption alerts." },
      { icon: "star", name: "Reviews & loyalty", description: "Ratings, badges and points across hotels, activities and airlines." },
    ],
  },

  "industry:entertainment-app-development": {
    modules: [
      { icon: "sparkle", name: "OTT / streaming", description: "VOD, live, AVOD and SVOD with DRM, CDN and adaptive bitrate." },
      { icon: "camera", name: "Short video & UGC", description: "Upload, moderation, recommendation feeds and creator monetisation." },
      { icon: "wallet", name: "Ticketing & events", description: "Seat-map booking, dynamic pricing and QR entry." },
      { icon: "team", name: "Fan communities", description: "Comments, polls, live chats and creator-fan messaging." },
      { icon: "analytics", name: "Recommendations", description: "Personalised home, trending and continue-watching feeds." },
      { icon: "payment", name: "Monetisation", description: "Subscriptions, rentals, tips, in-app gifts and sponsorships." },
    ],
  },

  "industry:automotive-app-development": {
    modules: [
      { icon: "map", name: "Connected car", description: "Telemetry, geofence, remote lock/start and OTA updates." },
      { icon: "wallet", name: "Marketplaces", description: "New, used and lease listings with finance and inspection workflows." },
      { icon: "delivery", name: "Fleet & logistics", description: "Driver app, dispatch, ETA, fuel and maintenance scheduling." },
      { icon: "doc", name: "Service & workshop", description: "Service booking, invoicing, parts inventory and customer history." },
      { icon: "ai", name: "Predictive maintenance", description: "Sensor + ML models that flag failures before they happen." },
      { icon: "team", name: "Dealer CRM", description: "Leads, test drives, follow-ups and finance application flows." },
    ],
  },

  "industry:event-ticketing-app-development": {
    modules: [
      { icon: "calendar", name: "Event listing", description: "Discovery feed, categories, search and personalised recommendations." },
      { icon: "wallet", name: "Ticketing & seat-map", description: "Reserved seating, GA, tiers, holds and dynamic pricing." },
      { icon: "doc", name: "QR & access control", description: "Offline-capable scanners, anti-fraud rotating QR and audit logs." },
      { icon: "team", name: "Organiser console", description: "Sales dashboards, payouts, marketing tools and refund policies." },
      { icon: "chat", name: "Communications", description: "Email/SMS reminders, change notifications and post-event surveys." },
      { icon: "globe", name: "Resale & secondary", description: "Optional fan-to-fan resale with verified tickets." },
    ],
  },

  "industry:cloud-computing-solutions": {
    modules: [
      { icon: "cloud", name: "Cloud migration", description: "Lift-and-shift, re-platform or re-architect with cost forecasting." },
      { icon: "layers", name: "Multi-cloud & hybrid", description: "AWS, GCP, Azure and on-prem with Terraform-driven IaC." },
      { icon: "fast", name: "Cost optimisation", description: "Right-sizing, spot, reserved and savings plans audits." },
      { icon: "security", name: "Cloud security", description: "Identity, KMS, network segmentation and CSPM dashboards." },
      { icon: "data", name: "Data platforms", description: "Snowflake, Databricks, BigQuery, Redshift — built for analytics teams." },
      { icon: "workflow", name: "DevOps & SRE", description: "CI/CD, observability, on-call and incident management." },
    ],
  },

  "industry:cloud-web-security": {
    modules: [
      { icon: "security", name: "App security", description: "SAST, DAST, SCA and dependency scanning wired into your CI." },
      { icon: "lock", name: "Cloud security", description: "CSPM, CIEM and CWPP across AWS, GCP and Azure." },
      { icon: "data", name: "Data protection", description: "Encryption, tokenisation, DLP and key management." },
      { icon: "team", name: "Identity & access", description: "SSO, MFA, RBAC, just-in-time access and privileged session recording." },
      { icon: "analytics", name: "Detection & response", description: "SIEM, SOAR playbooks and 24/7 threat detection." },
      { icon: "doc", name: "Compliance", description: "SOC 2, ISO 27001, HIPAA, PCI and GDPR programmes." },
    ],
  },

  "industry:gaming-leisure": {
    modules: [
      { icon: "sparkle", name: "Game development", description: "Mobile, web and console titles in Unity, Unreal and bespoke engines." },
      { icon: "team", name: "Live ops", description: "Events, seasons, leaderboards, daily quests and economy balancing." },
      { icon: "wallet", name: "Monetisation", description: "IAP, ads, battle passes, gacha and reward systems tuned with analytics." },
      { icon: "globe", name: "Multiplayer & netcode", description: "Authoritative servers, matchmaking, lobbies and anti-cheat." },
      { icon: "analytics", name: "Game analytics", description: "Funnels, retention, ARPDAU and cohort dashboards." },
      { icon: "ai", name: "AI / procedural", description: "Procedural content, AI NPCs and ML-driven matchmaking." },
    ],
  },

  "industry:construction-software-development": {
    modules: [
      { icon: "doc", name: "Project management", description: "Plans, RFIs, submittals, change orders and daily reports." },
      { icon: "map", name: "Site & field", description: "Punch lists, photo capture, GPS-tagged inspections and offline mode." },
      { icon: "team", name: "Subcontractor portal", description: "Bids, contracts, invoices and compliance documents." },
      { icon: "wallet", name: "Cost & billing", description: "Budget, AIA billing, retention and forecast-to-complete." },
      { icon: "settings", name: "Equipment & inventory", description: "Asset tracking, maintenance schedules and yard transfers." },
      { icon: "security", name: "Safety & compliance", description: "Toolbox talks, incident reports and OSHA-ready audit logs." },
    ],
  },

  "industry:energy-management-software-development": {
    modules: [
      { icon: "fast", name: "EMS & SCADA", description: "Real-time grid, generator and load monitoring with alarm management." },
      { icon: "analytics", name: "Energy analytics", description: "Consumption, demand, carbon and ESG reporting dashboards." },
      { icon: "settings", name: "Asset management", description: "Wind, solar, battery and transmission asset lifecycle tracking." },
      { icon: "ai", name: "Forecasting", description: "Load and generation forecasting with weather-aware ML models." },
      { icon: "wallet", name: "Trading & billing", description: "Energy trading, settlement, time-of-use billing and net-metering." },
      { icon: "data", name: "IoT & sensors", description: "Smart meter ingestion, edge gateways and time-series storage." },
    ],
  },

  "industry:developing-asset-tracking-software": {
    modules: [
      { icon: "map", name: "Live tracking", description: "Real-time GPS, BLE and RFID tracking on a single map." },
      { icon: "settings", name: "Asset registry", description: "Custodian, location, condition, maintenance and depreciation." },
      { icon: "calendar", name: "Maintenance", description: "Preventive, predictive and corrective maintenance workflows." },
      { icon: "doc", name: "Audit & compliance", description: "Asset audits, depreciation reports and tax-ready exports." },
      { icon: "team", name: "Check-in / check-out", description: "QR / NFC self-service checkout with approval workflows." },
      { icon: "analytics", name: "Utilisation", description: "Usage analytics, idle alerts and right-sizing insights." },
    ],
  },

  "industry:education-it-solutions": {
    modules: [
      { icon: "doc", name: "School ERP", description: "Admissions, attendance, exams, transport and parent portal." },
      { icon: "data", name: "Student information system", description: "Records, transcripts, accreditation and reporting." },
      { icon: "team", name: "Faculty tools", description: "Lesson plans, gradebook, communications and timetabling." },
      { icon: "wallet", name: "Finance & fees", description: "Fee collection, scholarships, payroll and procurement." },
      { icon: "ai", name: "EdTech AI", description: "Plagiarism, auto-grading and adaptive learning recommendations." },
      { icon: "globe", name: "Alumni & engagement", description: "Alumni network, events, fundraising and mentoring tools." },
    ],
  },

  "industry:education": {
    modules: [
      { icon: "doc", name: "Curriculum platforms", description: "Course catalogues, syllabus management and learning paths." },
      { icon: "team", name: "Virtual classrooms", description: "Live and async learning with attendance, chat and assignments." },
      { icon: "ai", name: "AI tutors", description: "LLM-powered tutoring, hint systems and personalised feedback." },
      { icon: "analytics", name: "Outcomes analytics", description: "Mastery dashboards, drop-off detection and intervention triggers." },
      { icon: "calendar", name: "Scheduling", description: "Timetables, room booking, exam scheduling and substitution management." },
      { icon: "wallet", name: "Commerce", description: "Course sales, subscriptions, bundles and certifications." },
    ],
  },

  "industry:government-it-solutions": {
    modules: [
      { icon: "doc", name: "Citizen services", description: "Permit, license and benefit applications with status tracking." },
      { icon: "team", name: "Case management", description: "Routing, escalation and SLA-driven case workflows." },
      { icon: "security", name: "eGov security", description: "Aadhaar / national-ID integrations, MFA and audit trails." },
      { icon: "wallet", name: "Payments & fees", description: "Tax, fines and fee collection with reconciliation." },
      { icon: "analytics", name: "Open data & dashboards", description: "Public dashboards and machine-readable open-data APIs." },
      { icon: "globe", name: "Smart-city IoT", description: "Traffic, waste, water and air-quality sensor platforms." },
    ],
  },

  // ============ TRENDING ============
  "trending:doctor-appointment-app-development": {
    tagline: "Telehealth and clinic-management platforms — patient, doctor and admin in one.",
    modules: [
      { icon: "user", name: "Patient app", description: "Search by speciality, book in-clinic or video, prescriptions, reports and reminders." },
      { icon: "calendar", name: "Doctor app", description: "Calendar, video consult, e-Rx, EHR notes, billing and revenue dashboard." },
      { icon: "admin", name: "Clinic admin", description: "Doctor onboarding, payouts, KYC, queue management and patient records." },
      { icon: "payment", name: "Payments & insurance", description: "Card, UPI, wallet, insurance pre-auth and claim filing." },
      { icon: "chat", name: "Video & chat", description: "HIPAA-compliant video, secure chat and file sharing." },
      { icon: "notify", name: "Reminders & follow-up", description: "Appointment, medication and follow-up reminders across SMS, push and email." },
    ],
    workflow: [
      { title: "Patient searches", description: "Filters by speciality, language, location, fees and insurance acceptance." },
      { title: "Books slot", description: "Real-time slot grid synced from doctor's calendar; deposit captured if configured." },
      { title: "Pre-visit intake", description: "Symptoms, history, photos and ID uploaded to the doctor's chart." },
      { title: "Consultation", description: "Video or in-clinic visit; doctor adds notes, diagnoses, e-prescription." },
      { title: "Payment & receipt", description: "Co-pay, insurance split, invoice and tax-compliant receipt issued." },
      { title: "Follow-up loop", description: "Reminders, lab tests, rebooking suggestions and care plan tracking." },
    ],
    mockup: { kind: "mobile", title: "Book a doctor", subtitle: "Patient app", bullets: ["Search by speciality", "Same-day slots", "Video & in-clinic", "Insurance accepted", "Digital prescription"] },
    monetisation: [
      { name: "Commission per booking", description: "10–25% of consultation fee from the doctor / clinic." },
      { name: "Doctor subscriptions", description: "Monthly listing + premium visibility plans for doctors." },
      { name: "Patient subscriptions", description: "Care plans with unlimited consults, lab discounts and second opinions." },
      { name: "Pharmacy & lab partnerships", description: "Margins from referrals to in-network pharmacies and diagnostic labs." },
    ],
    whyMatters: [
      { icon: "security", title: "HIPAA / DISHA-ready", description: "Encrypted storage, audit logs and consent management out of the box." },
      { icon: "fast", title: "Live in 12 weeks", description: "Pre-built modules cut launch to one quarter for both patient and clinic apps." },
      { icon: "global", title: "Multi-region", description: "Insurance and payment rails for India, US, UK, GCC and SEA." },
    ],
    techGroups: [
      { category: "Mobile", items: ["React Native", "Flutter", "Swift", "Kotlin"] },
      { category: "Backend", items: ["Node.js", "Django", "PostgreSQL", "Redis"] },
      { category: "Realtime", items: ["WebRTC", "Twilio Video", "Agora", "Socket.io"] },
      { category: "Compliance", items: ["HIPAA", "SOC 2", "ISO 27001", "DISHA"] },
    ],
  },

  "trending:business-service-marketplace": {
    tagline: "On-demand marketplaces — connect customers, providers and ops in one platform.",
    modules: [
      { icon: "user", name: "Customer app", description: "Search providers, book, pay, rate and reorder past services." },
      { icon: "delivery", name: "Provider app", description: "Job feed, accept/decline, navigation, in-app chat and earnings." },
      { icon: "admin", name: "Admin console", description: "Onboarding, KYC, dispute resolution, commission and payouts." },
      { icon: "payment", name: "Payments", description: "Card, UPI, wallets, cash, escrow and automated payouts." },
      { icon: "chat", name: "Realtime chat", description: "Bookings, support, location sharing and tip flows in one thread." },
      { icon: "analytics", name: "Reports", description: "GMV, take rate, cohort, region and provider performance dashboards." },
    ],
    workflow: [
      { title: "Service catalog", description: "Categories, packages, dynamic pricing and add-ons configured by admin." },
      { title: "Book & match", description: "Geo-search picks providers; instant assignment or scheduled slots." },
      { title: "Deliver & track", description: "Provider on the way, on-site checklist and digital sign-off." },
      { title: "Pay & rate", description: "Auto-charge, tipping, multi-method payouts and two-way ratings." },
      { title: "Loyalty", description: "Repeat suggestions, referral codes and lifecycle nudges." },
    ],
    mockup: { kind: "mobile", title: "Book a pro", subtitle: "Marketplace", bullets: ["Verified providers", "Live ETA", "Cashless pay", "In-app chat", "Service guarantee"] },
    monetisation: [
      { name: "Commission per booking", description: "15–30% from provider; tiered by category and volume." },
      { name: "Subscription", description: "Customer Plus plans with discounts and priority booking." },
      { name: "Sponsored placements", description: "Providers bid to appear higher in search and category pages." },
      { name: "Insurance & add-ons", description: "Margin on optional service insurance and premium add-ons." },
    ],
  },

  "trending:developing-a-news-application": {
    tagline: "Publisher-grade news apps — fast, monetised, and AI-personalised.",
    modules: [
      { icon: "doc", name: "Story feed", description: "Personalised home, topics, breaking news and editor picks." },
      { icon: "ai", name: "AI summary", description: "Bullet summaries, TL;DRs and 'why it matters' for every story." },
      { icon: "notify", name: "Push & alerts", description: "Breaking news, follow-topic and follow-author push notifications." },
      { icon: "wallet", name: "Subscriptions & paywall", description: "Metered, freemium and full paywalls with bundle support." },
      { icon: "camera", name: "Multimedia", description: "Live blogs, video, podcasts, photo essays and interactive graphics." },
      { icon: "globe", name: "Localisation", description: "Multi-language, regional editions, RTL and dark mode." },
    ],
    workflow: [
      { title: "Editorial CMS", description: "Reporters draft, edit and schedule with role-based publishing controls." },
      { title: "Distribution", description: "Stories flow to app, web AMP, newsletters and partner aggregators." },
      { title: "Personalisation", description: "ML ranks stories per reader using interests and engagement signals." },
      { title: "Monetisation", description: "Ads, subscriptions, micropayments and sponsored content slots." },
      { title: "Analytics", description: "Editor dashboards for reach, engagement, conversion and churn." },
    ],
    monetisation: [
      { name: "Subscriptions", description: "Monthly / annual paid plans with bundles and student pricing." },
      { name: "Programmatic ads", description: "Display, native and video ads via Google AdX, header bidding." },
      { name: "Sponsored content", description: "Branded stories, newsletters and podcast slots." },
      { name: "Micropayments", description: "Pay-per-article unlocks for non-subscribers." },
    ],
  },

  "trending:gps-tracking-solutions": {
    tagline: "Fleet, asset and personal GPS-tracking platforms — live, accurate, scalable.",
    modules: [
      { icon: "map", name: "Live map & geofence", description: "Real-time location, breadcrumb trails, geofence entry/exit and replay." },
      { icon: "settings", name: "Asset & driver registry", description: "Driver IDs, vehicle metadata, custodian assignment and certifications." },
      { icon: "notify", name: "Alerts & rules", description: "Speed, idle, harsh-brake, after-hours and tamper alerts via push/SMS." },
      { icon: "calendar", name: "Trip & dispatch", description: "Plan, assign, optimise, and reconcile trips with proof-of-delivery." },
      { icon: "analytics", name: "Reports & analytics", description: "Utilisation, mileage, fuel, idle time and driver scorecards." },
      { icon: "data", name: "Integrations", description: "ERP, telematics hardware, fuel cards and insurance data feeds." },
    ],
    workflow: [
      { title: "Hardware onboarding", description: "Plug-in OBD-II, hardwired, or BLE tags activated and bound to assets." },
      { title: "Geofence setup", description: "Zones, routes and rules configured per asset class or driver." },
      { title: "Live operations", description: "Dispatchers see live positions and ETA; drivers get next-stop nav." },
      { title: "Incidents", description: "Alerts triaged; SOPs (e.g. tamper, theft, accident) trigger workflows." },
      { title: "Reporting & billing", description: "End-of-day, weekly and customer-facing reports auto-generated." },
    ],
    mockup: { kind: "dashboard", title: "Fleet command", subtitle: "GPS console", metrics: [{ label: "Vehicles live", value: "—" }, { label: "Avg speed", value: "—" }, { label: "Geofence events", value: "—" }, { label: "Idle %", value: "—" }] },
    monetisation: [
      { name: "Per-device SaaS", description: "Monthly per-vehicle subscription with tiered features." },
      { name: "Hardware margin", description: "GPS, OBD and BLE hardware sold with installation services." },
      { name: "Enterprise integrations", description: "Custom ERP / fleet integrations billed as one-off + annual support." },
      { name: "Insurance partnerships", description: "Revenue share with usage-based insurance providers." },
    ],
  },

  "trending:lawyer-app-development-solutions": {
    tagline: "Legaltech platforms — practice management, client portal and AI co-counsel.",
    modules: [
      { icon: "doc", name: "Case management", description: "Matters, deadlines, documents and time-stamped activity logs." },
      { icon: "team", name: "Client portal", description: "Secure messaging, document share, invoices and case status." },
      { icon: "calendar", name: "Calendar & docketing", description: "Court dates, statutes of limitation and auto-reminders." },
      { icon: "wallet", name: "Billing & trust", description: "Time tracking, retainer / trust accounting and IOLTA compliance." },
      { icon: "ai", name: "AI co-counsel", description: "Document drafting, clause extraction, citation checking and discovery summarisation." },
      { icon: "security", name: "Conflict & compliance", description: "Conflict checks, KYC, bar compliance and audit trails." },
    ],
  },

  // ============ HIRE ============
  "hire:hire-ai-developers": {
    tagline: "Senior AI engineers, ML scientists and MLOps specialists — fast.",
    modules: [
      { icon: "ai", name: "ML / DL engineers", description: "Hands-on with PyTorch, TensorFlow, training pipelines and model optimisation." },
      { icon: "sparkle", name: "Generative AI / LLM", description: "RAG, fine-tuning, agentic workflows, OpenAI, Anthropic and open-source models." },
      { icon: "data", name: "Data & MLOps", description: "Feature stores, pipelines, monitoring and CI/CD for models." },
      { icon: "code", name: "Applied scientists", description: "Computer vision, NLP, time-series and recommender system specialists." },
      { icon: "tools", name: "Prompt & eval engineers", description: "Eval harnesses, prompt strategy and safety / red-team coverage." },
      { icon: "team", name: "AI product leads", description: "AI PMs who translate vague AI ideas into testable, shippable products." },
    ],
    workflow: [
      { title: "Brief", description: "30-minute discovery; we capture skills, scope, timezone and budget." },
      { title: "Shortlist in 48h", description: "We send 3–5 vetted profiles with intro decks, GitHub and references." },
      { title: "Interview", description: "You interview; we coordinate scheduling, take-home and live coding." },
      { title: "Onboard", description: "Engineer joins your tools, repos and standups within a week." },
      { title: "Ongoing", description: "Weekly check-in, replacement guarantee and easy scale up / down." },
    ],
    whyMatters: [
      { icon: "speed", title: "48-hour shortlist", description: "Vetted profiles in 2 business days — not 2 weeks." },
      { icon: "team", title: "Senior-only", description: "Average 6+ years experience; rigorous coding, system-design and reference checks." },
      { icon: "global", title: "Overlap timezones", description: "Engineers across India, EU and the Americas — pick what fits your team." },
    ],
  },

  "hire:hire-mobile-app-developer": {
    modules: [
      { icon: "mobile", name: "iOS developers", description: "Swift, SwiftUI, Combine, Core Data and App Store launch experience." },
      { icon: "mobile", name: "Android developers", description: "Kotlin, Jetpack Compose, Coroutines and Play Store optimisation." },
      { icon: "layers", name: "React Native engineers", description: "TypeScript-first RN with native module experience and Expo know-how." },
      { icon: "layers", name: "Flutter developers", description: "Dart, Riverpod, Bloc and platform-channel native integrations." },
      { icon: "tools", name: "QA / automation", description: "Detox, Maestro, XCTest and Espresso — real-device farms in CI." },
      { icon: "team", name: "Mobile leads", description: "Architects who own release trains, performance budgets and crash SLAs." },
    ],
  },

  "hire:hire-android-app-developer": {
    modules: [
      { icon: "mobile", name: "Kotlin engineers", description: "Modern Kotlin, Coroutines, Flow and clean architecture." },
      { icon: "layers", name: "Jetpack Compose", description: "Declarative UI with Material 3, Navigation and adaptive layouts." },
      { icon: "data", name: "Room & storage", description: "Room, DataStore, encrypted storage and offline-first sync patterns." },
      { icon: "payment", name: "Play Billing", description: "Subscriptions, IAP, RevenueCat and entitlement sync." },
      { icon: "tools", name: "CI / release", description: "Gradle, Fastlane, Play internal testing and staged rollouts." },
      { icon: "security", name: "Performance & security", description: "App startup, baseline profiles, Play Integrity and SafetyNet." },
    ],
  },

  "hire:hire-iphone-app-developer": {
    modules: [
      { icon: "mobile", name: "Swift engineers", description: "Modern Swift, async/await and Combine — built for SwiftUI and UIKit." },
      { icon: "layers", name: "SwiftUI specialists", description: "Compositional UI, animations, accessibility and adaptive layouts." },
      { icon: "data", name: "Core Data / SwiftData", description: "Local persistence, CloudKit sync and offline strategies." },
      { icon: "payment", name: "StoreKit 2", description: "In-app purchases, subscriptions, family sharing and offer codes." },
      { icon: "tools", name: "CI / TestFlight", description: "Fastlane, Xcode Cloud and staged TestFlight rollouts." },
      { icon: "security", name: "App Privacy", description: "ATT, privacy nutrition labels and on-device intelligence patterns." },
    ],
  },

  "hire:hire-app-developers": {
    modules: [
      { icon: "mobile", name: "Native iOS & Android", description: "Swift / Kotlin engineers building store-ready apps." },
      { icon: "layers", name: "React Native & Flutter", description: "Cross-platform teams shipping one codebase to both stores." },
      { icon: "tools", name: "Designers & PMs", description: "Mobile-first designers and product managers, not website transplants." },
      { icon: "data", name: "Backend & API", description: "Node, Python or Go engineers wiring up secure mobile-friendly APIs." },
      { icon: "team", name: "QA & DevOps", description: "Automation, real-device testing, store releases and on-call." },
      { icon: "ai", name: "Mobile AI", description: "Core ML, MediaPipe and on-device LLM specialists for AI features." },
    ],
  },

  "hire:hire-blockchain-developers": {
    modules: [
      { icon: "security", name: "Solidity engineers", description: "EVM contracts with Foundry / Hardhat and audit-ready coverage." },
      { icon: "code", name: "Rust / Solana", description: "Anchor, programs, Solana runtime and Sealevel optimisation." },
      { icon: "wallet", name: "DeFi engineers", description: "AMM, lending, vaults and yield protocols with formal review." },
      { icon: "team", name: "Web3 frontend", description: "Wagmi, Viem, RainbowKit and gas-friendly UX." },
      { icon: "data", name: "Indexing & infra", description: "The Graph subgraphs, Foundry deployments and L2 ops." },
      { icon: "tools", name: "Auditors", description: "Pre-audit reviewers who harden code before external auditors see it." },
    ],
  },

  "hire:hire-django-developer": {
    modules: [
      { icon: "code", name: "Django engineers", description: "DRF, channels, ASGI and modern Django patterns." },
      { icon: "data", name: "Postgres specialists", description: "Indexing, partitioning, full-text and PostGIS work." },
      { icon: "fast", name: "Performance", description: "Query optimisation, caching layers and async task pipelines." },
      { icon: "security", name: "Auth & permissions", description: "django-allauth, MFA, RBAC and SSO integrations." },
      { icon: "tools", name: "DevOps", description: "Docker, Celery, RabbitMQ and AWS / GCP deployments." },
      { icon: "team", name: "API architects", description: "REST and GraphQL contract design with OpenAPI codegen." },
    ],
  },

  "hire:hire-flutter-developer": {
    modules: [
      { icon: "layers", name: "Flutter engineers", description: "Dart, Riverpod, Bloc and clean Flutter architecture." },
      { icon: "mobile", name: "Native bridges", description: "Platform channels, FFI and writing native iOS/Android modules." },
      { icon: "fast", name: "Performance", description: "Frame budgets, Skia profiling and large-list optimisation." },
      { icon: "wallet", name: "Payments", description: "Stripe, Razorpay, IAP and RevenueCat integrations." },
      { icon: "data", name: "Backend integration", description: "Firebase, Supabase, GraphQL and REST clients." },
      { icon: "tools", name: "CI & release", description: "Codemagic, Fastlane, store releases and staged rollouts." },
    ],
  },

  "hire:hire-hybrid-app-developer": {
    modules: [
      { icon: "layers", name: "Ionic / Capacitor", description: "Ionic, Angular and Capacitor plugin development." },
      { icon: "layers", name: "Cordova engineers", description: "Cordova, PhoneGap and legacy hybrid app maintenance." },
      { icon: "fast", name: "PWA specialists", description: "Service workers, offline-first and installable web apps." },
      { icon: "code", name: "Hybrid leads", description: "Architects who pick when hybrid is the right call (and when it isn't)." },
      { icon: "tools", name: "QA & automation", description: "Cross-platform test harnesses for hybrid stacks." },
      { icon: "mobile", name: "Native plugin authors", description: "Engineers who bridge JS to native iOS/Android when needed." },
    ],
  },

  "hire:hire-hybrid-app-developer-2": {
    modules: [
      { icon: "layers", name: "Hybrid architects", description: "Senior engineers who pick the right hybrid stack for your roadmap." },
      { icon: "fast", name: "Performance specialists", description: "JS bridges optimised, animations smoothed and bundle sizes shrunk." },
      { icon: "team", name: "Migration leads", description: "Move legacy Cordova / Ionic apps to RN, Flutter or native cleanly." },
      { icon: "mobile", name: "Native module devs", description: "Drop into Swift / Kotlin when a hybrid plugin won't cut it." },
      { icon: "tools", name: "Hybrid QA", description: "Test automation that runs on real devices across platforms." },
      { icon: "code", name: "Web-to-mobile devs", description: "Web engineers we've trained to ship store-quality hybrid apps." },
    ],
  },

  "hire:hire-ionic-developer": {
    modules: [
      { icon: "layers", name: "Ionic + Angular", description: "Senior Ionic developers fluent in Angular, Capacitor and Stencil." },
      { icon: "code", name: "Ionic + React", description: "Engineers using Ionic with React and TypeScript-first patterns." },
      { icon: "mobile", name: "Capacitor plugins", description: "Custom native plugin authors for iOS and Android bridges." },
      { icon: "fast", name: "Performance", description: "Lazy modules, ahead-of-time compile and animation tuning." },
      { icon: "wallet", name: "Payments & auth", description: "Native auth, biometrics and payment plugin integrations." },
      { icon: "tools", name: "Release engineers", description: "App Store / Play submission, OTA updates and AppFlow CI." },
    ],
  },

  "hire:hire-xamarin-developer": {
    modules: [
      { icon: "code", name: "Xamarin.Forms / MAUI", description: ".NET MAUI and Xamarin.Forms engineers — including modernisation." },
      { icon: "layers", name: "Xamarin.iOS / Android", description: "C# / .NET specialists comfortable with platform-specific projects." },
      { icon: "data", name: ".NET backend integration", description: "ASP.NET Core APIs and SignalR realtime integration." },
      { icon: "mobile", name: "Native bindings", description: "Engineers who write or maintain custom native bindings." },
      { icon: "fast", name: "Migration to MAUI", description: "Move existing Xamarin apps to .NET MAUI cleanly and incrementally." },
      { icon: "tools", name: "DevOps", description: "Azure DevOps, App Center and store-release automation." },
    ],
  },

  "hire:hire-cakephp-developer": {
    modules: [
      { icon: "code", name: "CakePHP engineers", description: "CakePHP 4 / 5 engineers with modern PHP, type-safety and PSR." },
      { icon: "data", name: "Database design", description: "MySQL, Postgres, migrations and query optimisation." },
      { icon: "fast", name: "API & integrations", description: "REST / JSON APIs, third-party integrations and webhooks." },
      { icon: "team", name: "Legacy modernisation", description: "Move Cake 2.x / 3.x apps to current versions safely." },
      { icon: "security", name: "Security & auth", description: "Hardened auth, RBAC and audit logging." },
      { icon: "tools", name: "DevOps", description: "Containerised deploys, CI/CD and zero-downtime upgrades." },
    ],
  },

  "hire:hire-saas-developers": {
    modules: [
      { icon: "team", name: "SaaS architects", description: "Senior engineers who design multi-tenant systems that scale to enterprise." },
      { icon: "payment", name: "Billing experts", description: "Stripe / Paddle integration with metering, prorations and tax." },
      { icon: "security", name: "SSO / SCIM", description: "SAML, OIDC and SCIM specialists for enterprise readiness." },
      { icon: "data", name: "Data engineers", description: "Per-tenant data, audit logs and analytics pipelines." },
      { icon: "ai", name: "AI feature devs", description: "Engineers shipping AI assistants and RAG into existing SaaS UX." },
      { icon: "tools", name: "DevOps & SRE", description: "Reliability, observability and multi-region deployment owners." },
    ],
  },

  "hire:hire-offshore-developers": {
    modules: [
      { icon: "team", name: "Dedicated teams", description: "Full pods (engineers + PM + QA) working as your offshore extension." },
      { icon: "global", name: "Timezone overlap", description: "India, EU and US-Pacific engineers — pick a 4+ hour overlap window." },
      { icon: "fast", name: "Rapid scale-up", description: "Add 5 engineers in 2 weeks, scale down without long notice periods." },
      { icon: "security", name: "IP & security", description: "Signed NDA, IP assignment, secure workstations and access logs." },
      { icon: "tools", name: "Process integration", description: "We join your Jira, GitHub, Slack and standup cadence — not parallel tooling." },
      { icon: "doc", name: "Transparent reporting", description: "Weekly reports, time tracking and a single accountable PM." },
    ],
  },

  "hire:hire-software-developer": {
    modules: [
      { icon: "code", name: "Full-stack engineers", description: "TypeScript, Python, Go and Java engineers comfortable across the stack." },
      { icon: "data", name: "Backend specialists", description: "API design, distributed systems, queues and database scaling." },
      { icon: "mobile", name: "Mobile engineers", description: "Native and cross-platform mobile specialists." },
      { icon: "ai", name: "AI / ML engineers", description: "From applied ML to LLM integration — ship AI in production, not labs." },
      { icon: "security", name: "Security & DevOps", description: "Cloud, IaC, CI/CD, observability and security engineers." },
      { icon: "team", name: "Tech leads & architects", description: "Hands-on leads who own delivery, hiring and quality." },
    ],
  },

  "hire:hire-developers": {
    modules: [
      { icon: "team", name: "Full pods", description: "Engineers, designers, QA and PM as one cohesive delivery unit." },
      { icon: "code", name: "Senior individual hires", description: "Specialist engineers embedded into your team for focused work." },
      { icon: "fast", name: "Surge capacity", description: "Scale your team up for a launch and down right after." },
      { icon: "ai", name: "AI engineers", description: "LLM, RAG, agents and MLOps specialists ready to ship." },
      { icon: "mobile", name: "Mobile engineers", description: "Native and cross-platform engineers across iOS, Android, RN, Flutter." },
      { icon: "security", name: "Cloud & security", description: "DevOps, SRE and security engineers for resilient platforms." },
    ],
  },
};

export function getEnrichment(kind: EnrichmentKind, slug: string): PageEnrichment | undefined {
  return E[`${kind}:${slug}`];
}
