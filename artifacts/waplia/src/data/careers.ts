export interface CareerRole {
  slug: string;
  title: string;
  team: string;
  location: string;
  type: string;
  level: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const careerRoles: CareerRole[] = [
  {
    slug: "senior-react-native-engineer",
    title: "Senior React Native Engineer",
    team: "Mobile",
    location: "Remote · EMEA",
    type: "Full-time",
    level: "Senior",
    summary:
      "Lead architecture and delivery of cross-platform mobile apps for healthcare and consumer marketplace clients.",
    responsibilities: [
      "Own the mobile architecture for 1–2 client engagements at a time",
      "Mentor mid-level engineers through code review and pair programming",
      "Champion offline-first patterns, native module integrations, and CI/CD",
    ],
    requirements: [
      "5+ years shipping production React Native (or native Swift/Kotlin) apps",
      "Comfortable with TypeScript, Reanimated, and EAS / Fastlane pipelines",
      "Experience working directly with product and design counterparts",
    ],
  },
  {
    slug: "ai-engineer",
    title: "AI Engineer (LLM Systems)",
    team: "AI & Data",
    location: "Remote · Worldwide",
    type: "Full-time",
    level: "Mid–Senior",
    summary:
      "Design and ship retrieval, agent, and evaluation systems for enterprise AI products that go to production — not demos.",
    responsibilities: [
      "Build RAG, agent, and tool-use pipelines on top of OpenAI / Anthropic APIs",
      "Author rigorous eval suites and guardrails for AI features",
      "Partner with client engineering teams to integrate AI into existing products",
    ],
    requirements: [
      "3+ years building AI/ML features in production (LLMs preferred)",
      "Strong Python and TypeScript, comfortable with vector databases",
      "A bias toward measurable outcomes over benchmark theatre",
    ],
  },
  {
    slug: "senior-cloud-architect",
    title: "Senior Cloud Architect",
    team: "Cloud & Platform",
    location: "Remote · Americas",
    type: "Full-time",
    level: "Senior–Staff",
    summary:
      "Lead multi-region AWS and GCP architectures for clients running mission-critical workloads.",
    responsibilities: [
      "Design landing zones, networking, and IAM for new client environments",
      "Drive Kubernetes, Terraform, and observability standards across engagements",
      "Run incident response and post-mortems with client SRE teams",
    ],
    requirements: [
      "7+ years in cloud platform / SRE roles, ideally at consultancy or scale-up",
      "Deep AWS or GCP expertise plus production Kubernetes experience",
      "Strong written communication — RFCs, runbooks, post-mortems",
    ],
  },
  {
    slug: "product-designer",
    title: "Product Designer",
    team: "Design & Experience",
    location: "Hybrid · London or Lisbon",
    type: "Full-time",
    level: "Mid",
    summary:
      "Shape end-to-end product experiences for B2B SaaS and consumer apps alongside our engineering pods.",
    responsibilities: [
      "Run discovery, IA, and high-fidelity design across client engagements",
      "Maintain reusable design systems in Figma and partner closely with engineers",
      "Facilitate workshops and stakeholder reviews with senior client leaders",
    ],
    requirements: [
      "4+ years in product design with a strong shipped portfolio",
      "Fluency in Figma, prototyping, and design-systems thinking",
      "Comfortable presenting and defending design decisions to executives",
    ],
  },
  {
    slug: "engineering-manager",
    title: "Engineering Manager",
    team: "Delivery",
    location: "Remote · EMEA / Americas",
    type: "Full-time",
    level: "Manager",
    summary:
      "Lead a pod of 6–10 engineers across 2–3 concurrent client engagements with full delivery accountability.",
    responsibilities: [
      "Own delivery, hiring, and growth for your pod",
      "Partner with client stakeholders on roadmap, scope, and risk",
      "Coach engineers through career frameworks and structured 1:1s",
    ],
    requirements: [
      "3+ years managing engineers in a delivery-focused environment",
      "Hands-on technical background you can still draw from",
      "Strong commercial awareness and stakeholder management",
    ],
  },
];

export const careerValues = [
  {
    title: "Senior by default",
    description: "Every engagement is led by people who've shipped at scale before. No bait-and-switch.",
  },
  {
    title: "Outcomes over theatre",
    description: "We measure ourselves on the metrics our clients live and die by, not lines of code.",
  },
  {
    title: "Quietly remote-first",
    description: "Async writing, clear ownership, and sane working hours across timezones.",
  },
  {
    title: "Craft we're proud of",
    description: "We turn down work we can't do well. The bar for shipping is high — by design.",
  },
];
