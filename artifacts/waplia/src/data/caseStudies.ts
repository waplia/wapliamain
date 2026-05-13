export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  service: string;
  year: string;
  region: string;
  summary: string;
  challenge: string;
  approach: string[];
  outcome: string;
  metrics: { value: string; label: string }[];
  techStack: string[];
  duration: string;
  teamSize: string;
  coverImageUrl: string;
  accent: string;
  testimonial: { quote: string; author: string; role: string };
  gallery: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "packapill",
    title: "Packapill — Pharmacy Adherence Platform",
    client: "Packapill",
    industry: "Healthcare",
    service: "Mobile App Development",
    year: "2024",
    region: "United Kingdom",
    summary:
      "A patient-facing iOS and Android app paired with a pharmacist console for managed pill-pack subscriptions, refills, and adherence tracking.",
    challenge:
      "Packapill's manual adherence workflow couldn't scale beyond a few hundred patients. Pharmacists were juggling spreadsheets, calls, and paper trays while patients had no visibility into their next pack.",
    approach: [
      "Discovery sprint with pharmacists and patients to map the full adherence journey",
      "React Native client with offline-first medication schedule and push reminders",
      "Pharmacist console built in Next.js with role-based access and audit logging",
      "HL7 / FHIR integration with two NHS supplier formularies",
      "HIPAA-aligned encryption at rest and in transit, with quarterly pen-tests",
    ],
    outcome:
      "The platform now handles 42,000 active patients across 180 partner pharmacies, with verified adherence data flowing back to GPs.",
    metrics: [
      { value: "42k", label: "Active patients" },
      { value: "94%", label: "Refill adherence" },
      { value: "180", label: "Partner pharmacies" },
      { value: "−71%", label: "Pharmacist hours per patient" },
    ],
    techStack: ["React Native", "Next.js", "Node.js", "PostgreSQL", "AWS", "FHIR"],
    duration: "16 weeks to launch",
    teamSize: "6 engineers + 1 designer",
    coverImageUrl:
      "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    accent: "from-emerald-500/30 to-teal-500/10",
    testimonial: {
      quote: "Waplia rebuilt our adherence platform end-to-end and quietly took us from 800 patients to 42,000 without a single outage worth mentioning.",
      author: "Dr. Aisha Patel",
      role: "Chief Pharmacist, Packapill",
    },
    gallery: [
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    slug: "nomergy",
    title: "Nomergy — Renewable Energy Marketplace",
    client: "Nomergy",
    industry: "Energy",
    service: "Software Product Development",
    year: "2024",
    region: "Germany & Netherlands",
    summary:
      "A two-sided marketplace connecting commercial energy buyers with verified renewable producers, including live PPA pricing and contract automation.",
    challenge:
      "Nomergy needed to replace a brokered email-driven sales process with a transparent marketplace where buyers could compare PPAs, simulate cost models, and execute contracts in a single workflow.",
    approach: [
      "Modular monolith in Node.js + TypeScript with event-driven pricing engine",
      "Live PPA price feeds aggregated from 14 European energy desks",
      "DocuSign-backed contract orchestration with multi-party signature flows",
      "Real-time dashboards for buyers and producers built with React + Recharts",
      "SOC 2 Type II controls baked in from day one",
    ],
    outcome:
      "Nomergy closed €120M in PPAs through the platform within nine months of launch and reduced average contract close time from 9 weeks to 11 days.",
    metrics: [
      { value: "€120M", label: "PPAs transacted" },
      { value: "11d", label: "Average close time" },
      { value: "320", label: "Verified producers" },
      { value: "99.95%", label: "Platform uptime" },
    ],
    techStack: ["Node.js", "TypeScript", "React", "PostgreSQL", "Kafka", "AWS"],
    duration: "26 weeks to GA",
    teamSize: "9 engineers + 2 designers",
    coverImageUrl:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    accent: "from-amber-500/30 to-orange-500/10",
    testimonial: {
      quote: "We replaced six months of broker emails with a marketplace that closes deals in under two weeks. The platform paid for itself in the first quarter.",
      author: "Lukas Berger",
      role: "Co-founder, Nomergy",
    },
    gallery: [
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    slug: "tulix",
    title: "Tulix — Live Streaming Infrastructure",
    client: "Tulix Systems",
    industry: "Media & Entertainment",
    service: "Cloud Services",
    year: "2023",
    region: "United States",
    summary:
      "Re-architected a global live streaming control plane to support 4K and low-latency HLS for tier-one broadcasters across six continents.",
    challenge:
      "Tulix's legacy origin servers buckled during peak sports events. They needed a multi-region control plane that could orchestrate ingest, transcoding, and CDN routing without per-event scrambling.",
    approach: [
      "Kubernetes-based control plane on AWS with regional active-active failover",
      "Workflow engine for ingest → transcode → packaging → CDN routing",
      "Custom telemetry pipeline ingesting 4M events/min into ClickHouse",
      "Self-serve broadcaster console with real-time stream health dashboards",
      "Cost-optimization layer routing traffic across three CDNs by price and latency",
    ],
    outcome:
      "Tulix now streams 9,000+ live events per month with sub-3-second glass-to-glass latency and a 41% reduction in CDN spend.",
    metrics: [
      { value: "9k+", label: "Events / month" },
      { value: "<3s", label: "End-to-end latency" },
      { value: "−41%", label: "CDN spend" },
      { value: "6", label: "Active regions" },
    ],
    techStack: ["Kubernetes", "Go", "AWS", "ClickHouse", "Terraform", "gRPC"],
    duration: "32 weeks of phased rollout",
    teamSize: "7 engineers + 1 SRE lead",
    coverImageUrl:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    accent: "from-purple-500/30 to-fuchsia-500/10",
    testimonial: {
      quote: "Their SREs designed a control plane that lets us sleep through Super Bowl Sunday. That's the highest praise we know how to give.",
      author: "Marco Suarez",
      role: "VP Engineering, Tulix",
    },
    gallery: [
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    slug: "hayu",
    title: "Hayu — Reality TV Streaming App",
    client: "Hayu",
    industry: "Media & Entertainment",
    service: "Mobile App Development",
    year: "2023",
    region: "Global",
    summary:
      "Rebuilt the native iOS, Android, and connected-TV apps for the world's largest reality TV streaming service with personalized recommendations.",
    challenge:
      "The existing apps shared a creaky JavaScript codebase that crashed during peak premieres and made A/B testing nearly impossible. Hayu needed native performance and a server-driven UI to ship experiments quickly.",
    approach: [
      "Native Swift and Kotlin apps with shared server-driven UI contract",
      "Recommendation engine fed by viewing graph in BigQuery",
      "Roku, Apple TV, Fire TV, and Android TV apps from a unified UI spec",
      "Edge-cached personalization API on Cloud Run with sub-80ms p95",
      "Continuous experimentation framework with feature flags and metric guards",
    ],
    outcome:
      "Engagement rose 28%, premiere-night crashes dropped to near zero, and Hayu can now ship UI experiments without app-store releases.",
    metrics: [
      { value: "+28%", label: "Watch-time per user" },
      { value: "4.8★", label: "App store rating" },
      { value: "5", label: "Platforms shipped" },
      { value: "<80ms", label: "Personalization p95" },
    ],
    techStack: ["Swift", "Kotlin", "Go", "GCP", "BigQuery", "GraphQL"],
    duration: "28 weeks across 5 platforms",
    teamSize: "11 engineers + 2 designers",
    coverImageUrl:
      "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    accent: "from-pink-500/30 to-rose-500/10",
    testimonial: {
      quote: "Native rebuilds usually mean blown timelines and painful regressions. Waplia delivered five platforms on schedule and our App Store rating jumped a full point.",
      author: "Priya Williams",
      role: "Director of Product, Hayu",
    },
    gallery: [
      "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    slug: "pawshake",
    title: "Pawshake — Pet-Sitter Marketplace",
    client: "Pawshake",
    industry: "Marketplaces",
    service: "Full-Stack Development",
    year: "2024",
    region: "Australia & Europe",
    summary:
      "Re-platformed a pet-sitter marketplace serving 12 countries onto a modern stack with localized search, Stripe Connect payments, and trust-and-safety automation.",
    challenge:
      "Pawshake's PHP monolith made every market launch a multi-month ordeal, and trust-and-safety review queues were entirely manual. They needed a platform that could open a new country in days.",
    approach: [
      "Domain-driven monorepo in Node.js + TypeScript with feature-by-market flags",
      "Geospatial sitter search powered by Elasticsearch with locale-aware ranking",
      "Stripe Connect with automated payouts in 12 currencies",
      "ML-based fraud and review-moderation pipeline using OpenAI + custom classifiers",
      "Operator console for trust-and-safety with case management and SLA tracking",
    ],
    outcome:
      "Pawshake launched four new markets in twelve months, lifted booking conversion 22%, and now auto-resolves 78% of T&S cases without human review.",
    metrics: [
      { value: "+22%", label: "Booking conversion" },
      { value: "78%", label: "Auto-resolved T&S cases" },
      { value: "12", label: "Live markets" },
      { value: "1.4M", label: "Bookings / year" },
    ],
    techStack: ["Node.js", "TypeScript", "Next.js", "PostgreSQL", "Elasticsearch", "Stripe"],
    duration: "22 weeks for re-platform",
    teamSize: "8 engineers + 1 ML lead",
    coverImageUrl:
      "https://images.unsplash.com/photo-1450778869180-41d0601e046e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    accent: "from-blue-500/30 to-cyan-500/10",
    testimonial: {
      quote: "We were spending two months opening every new market. With Waplia we're shipping a country in days and our T&S team finally focuses on the cases that matter.",
      author: "Hannah de Vries",
      role: "COO, Pawshake",
    },
    gallery: [
      "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    slug: "houzz-work",
    title: "Houzz Work — Pro Operating System",
    client: "Houzz",
    industry: "PropTech",
    service: "AI Development",
    year: "2025",
    region: "United States",
    summary:
      "Embedded an AI co-pilot into Houzz Work — the operating system for home-renovation pros — to draft proposals, schedule crews, and chase invoices automatically.",
    challenge:
      "Houzz Pros were spending hours each day in admin: writing proposals, scheduling subs, and chasing paid invoices. Houzz wanted an AI layer that felt native to the existing product without ripping out the working surface area.",
    approach: [
      "Retrieval-augmented generation grounded on each pro's project history and pricebook",
      "Tool-using agents with strict scopes for scheduling, proposals, and invoice follow-up",
      "Eval harness running 1,200+ task scenarios per release with automated regressions",
      "Inline UI surfaces inside the existing Houzz Pro web and mobile apps",
      "Per-tenant guardrails and full audit trail for every AI-initiated action",
    ],
    outcome:
      "Pros that adopted the co-pilot save an average of 6.4 hours per week and the AI-drafted proposals close at a 19% higher rate than manually written ones.",
    metrics: [
      { value: "6.4h", label: "Saved per pro / week" },
      { value: "+19%", label: "Proposal close rate" },
      { value: "92%", label: "Eval pass rate" },
      { value: "38k", label: "Active pros" },
    ],
    techStack: ["TypeScript", "Python", "OpenAI", "Anthropic", "PostgreSQL", "Temporal"],
    duration: "30 weeks across 3 milestones",
    teamSize: "10 engineers + 2 ML scientists",
    coverImageUrl:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    accent: "from-indigo-500/30 to-violet-500/10",
    testimonial: {
      quote: "The Waplia team treated AI like a serious engineering problem — evals, guardrails, the works. The co-pilot now ships proposals our pros actually trust.",
      author: "Daniel Cho",
      role: "Senior Director of AI, Houzz",
    },
    gallery: [
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    ],
  },
];
