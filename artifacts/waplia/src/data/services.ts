import {
  Smartphone,
  Brain,
  Code2,
  MonitorSmartphone,
  PenTool,
  ShoppingCart,
  Cloud,
  ShieldCheck,
} from "lucide-react";

export type HeroVariant = "split" | "fullbleed" | "diagonal" | "cardstack";
export type ProcessVariant = "timeline" | "grid" | "alternating" | "checklist";

const HERO_VARIANT_BY_SLUG: Record<string, HeroVariant> = {
  "mobile-app-development": "split",
  "ai-development": "fullbleed",
  "software-product-development": "diagonal",
  "full-stack-development": "cardstack",
  "ui-ux-design": "split",
  "ecommerce-development": "fullbleed",
  "cloud-services": "diagonal",
  "cybersecurity": "cardstack",
};

const PROCESS_VARIANT_BY_SLUG: Record<string, ProcessVariant> = {
  "mobile-app-development": "alternating",
  "ai-development": "timeline",
  "software-product-development": "checklist",
  "full-stack-development": "grid",
  "ui-ux-design": "alternating",
  "ecommerce-development": "checklist",
  "cloud-services": "timeline",
  "cybersecurity": "grid",
};

export function heroVariantForSlug(slug: string): HeroVariant {
  return HERO_VARIANT_BY_SLUG[slug] ?? "split";
}

export function processVariantForSlug(slug: string): ProcessVariant {
  return PROCESS_VARIANT_BY_SLUG[slug] ?? "timeline";
}

export const services = [
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    tagline: "Native and cross-platform mobile experiences.",
    description:
      "We build high-performance mobile applications for iOS and Android, focusing on intuitive UX, secure architecture, and seamless integrations.",
    icon: Smartphone,
    color: "bg-blue-500/10 text-blue-500",
    featuresList: [
      "Native iOS & Android",
      "Cross-Platform (React Native, Flutter)",
      "UI/UX Design for Mobile",
      "App Store Deployment",
    ],
    subServices: [
      "iOS Development",
      "Android Development",
      "React Native",
      "Hybrid App Development",
      "IoT Apps",
      "Wearable Tech",
      "PWA",
      "iPad Apps",
      "Low-Code Solutions",
      "App Design",
      "Maintenance & Support",
      "Prototyping",
    ],
    processSteps: [
      { title: "Discovery & Strategy", description: "Defining requirements and mapping user journeys." },
      { title: "UI/UX Design", description: "Creating pixel-perfect interfaces and prototypes." },
      { title: "Development", description: "Writing clean, scalable code with agile methodologies." },
      { title: "Testing & QA", description: "Rigorous testing across devices and scenarios." },
      { title: "Deployment", description: "Publishing to App Store and Google Play." },
    ],
    techStack: ["Swift", "Kotlin", "React Native", "Flutter", "Firebase", "SQLite"],
  },
  {
    slug: "ai-development",
    name: "AI & ML Development",
    tagline: "Intelligent systems for the modern enterprise.",
    description:
      "Leverage the power of artificial intelligence to automate processes, gain predictive insights, and create transformative user experiences.",
    icon: Brain,
    color: "bg-purple-500/10 text-purple-500",
    featuresList: [
      "Custom Machine Learning Models",
      "Natural Language Processing",
      "Computer Vision",
      "Predictive Analytics",
    ],
    subServices: [
      "Generative AI",
      "Predictive Analytics",
      "NLP",
      "Machine Learning",
      "ChatGPT Integration",
      "Neural Networks",
      "AI Consulting",
      "Deep Learning",
    ],
    processSteps: [
      { title: "Data Assessment", description: "Evaluating data readiness and infrastructure." },
      { title: "Model Design", description: "Selecting algorithms and designing architecture." },
      { title: "Training", description: "Training models with proprietary or public datasets." },
      { title: "Integration", description: "Deploying AI capabilities into existing systems." },
      { title: "Optimization", description: "Continuous learning and refinement." },
    ],
    techStack: ["Python", "TensorFlow", "PyTorch", "OpenAI", "Hugging Face", "AWS AI"],
  },
  {
    slug: "software-product-development",
    name: "Software Product Development",
    tagline: "End-to-end product engineering.",
    description:
      "From MVP to scalable enterprise platforms, we engineer custom software products tailored to your exact business needs.",
    icon: Code2,
    color: "bg-emerald-500/10 text-emerald-500",
    featuresList: [
      "SaaS Development",
      "Custom Enterprise Software",
      "Legacy Modernization",
      "API Development",
    ],
    subServices: [
      "Custom Software",
      "SaaS Development",
      "POS Systems",
      "Startup Solutions",
      "Enterprise Software",
      "Software Testing",
      "CRM Development",
      "CMS Development",
      "Medical Device Software",
    ],
    processSteps: [
      { title: "Ideation", description: "Validating concepts and defining MVP scope." },
      { title: "Architecture", description: "Designing scalable, cloud-native architectures." },
      { title: "Agile Sprints", description: "Iterative development with frequent deliverables." },
      { title: "Quality Assurance", description: "Automated and manual testing pipelines." },
      { title: "Launch & Scale", description: "Production deployment and performance monitoring." },
    ],
    techStack: ["React", "Node.js", "PostgreSQL", "Docker", "Redis", "GraphQL"],
  },
  {
    slug: "full-stack-development",
    name: "Full Stack Development",
    tagline: "Robust web applications built to scale.",
    description:
      "Comprehensive frontend and backend development services to build fast, secure, and highly scalable web applications.",
    icon: MonitorSmartphone,
    color: "bg-orange-500/10 text-orange-500",
    featuresList: [
      "Single Page Applications",
      "Progressive Web Apps",
      "Serverless Architectures",
      "Microservices",
    ],
    subServices: [
      "Web Development",
      "Frontend Development",
      "Backend Development",
      "MEAN Stack",
      "MERN Stack",
      "MEVN Stack",
      "Node.js",
      "Python",
      "Java",
      ".NET",
      "PHP",
      "Laravel",
    ],
    processSteps: [
      { title: "Requirements Gathering", description: "Understanding technical and business needs." },
      { title: "Stack Selection", description: "Choosing the optimal technologies for the project." },
      { title: "Development", description: "Full-stack implementation using best practices." },
      { title: "Integration", description: "Connecting third-party APIs and services." },
      { title: "Delivery", description: "Seamless deployment and handover." },
    ],
    techStack: ["Next.js", "Express", "MongoDB", "TypeScript", "Tailwind CSS", "Prisma"],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    tagline: "Experiences that users love.",
    description:
      "We design intuitive, engaging, and aesthetically pleasing interfaces that drive user adoption and retention.",
    icon: PenTool,
    color: "bg-pink-500/10 text-pink-500",
    featuresList: [
      "User Research & Personas",
      "Wireframing & Prototyping",
      "Design Systems",
      "Usability Testing",
    ],
    subServices: [
      "Web Design",
      "Mobile App Design",
      "Wireframing",
      "Prototyping",
      "Design Systems",
      "User Research",
    ],
    processSteps: [
      { title: "Research", description: "Understanding user behaviors and market trends." },
      { title: "Wireframing", description: "Mapping out structure and flow." },
      { title: "Visual Design", description: "Applying brand identity and high-fidelity visuals." },
      { title: "Prototyping", description: "Creating interactive mockups for testing." },
      { title: "Handoff", description: "Delivering assets and specs to developers." },
    ],
    techStack: ["Figma", "Sketch", "Adobe XD", "Framer", "InVision", "Zeplin"],
  },
  {
    slug: "ecommerce-development",
    name: "eCommerce Development",
    tagline: "Scalable digital storefronts.",
    description:
      "Build high-converting eCommerce platforms that deliver seamless shopping experiences across all devices.",
    icon: ShoppingCart,
    color: "bg-green-500/10 text-green-500",
    featuresList: [
      "Custom Storefronts",
      "Payment Gateway Integration",
      "Inventory Management",
      "Headless Commerce",
    ],
    subServices: [
      "Shopify Development",
      "WooCommerce",
      "Magento",
      "Custom eCommerce",
      "Marketplace Development",
      "B2B Portals",
    ],
    processSteps: [
      { title: "Platform Selection", description: "Choosing the right eCommerce engine." },
      { title: "Store Design", description: "Creating conversion-optimized layouts." },
      { title: "Development", description: "Customizing themes and building features." },
      { title: "Integration", description: "Connecting ERP, CRM, and payment systems." },
      { title: "Launch", description: "Go-live and post-launch support." },
    ],
    techStack: ["Shopify", "WooCommerce", "Magento", "Stripe", "Next.js Commerce", "Medusa"],
  },
  {
    slug: "cloud-services",
    name: "Cloud Services",
    tagline: "Secure, scalable cloud infrastructure.",
    description:
      "Modernize your infrastructure with our comprehensive cloud migration, management, and DevOps services.",
    icon: Cloud,
    color: "bg-cyan-500/10 text-cyan-500",
    featuresList: [
      "Cloud Migration",
      "Infrastructure as Code",
      "CI/CD Pipelines",
      "Cloud Security",
    ],
    subServices: [
      "AWS Services",
      "Azure Solutions",
      "Google Cloud Platform",
      "Cloud Migration",
      "DevOps",
      "Kubernetes",
      "Serverless Architecture",
    ],
    processSteps: [
      { title: "Assessment", description: "Evaluating current infrastructure." },
      { title: "Strategy", description: "Planning the migration or architecture approach." },
      { title: "Implementation", description: "Building and configuring cloud environments." },
      { title: "Automation", description: "Setting up CI/CD and deployment pipelines." },
      { title: "Management", description: "Ongoing monitoring and optimization." },
    ],
    techStack: ["AWS", "Azure", "GCP", "Terraform", "Docker", "Kubernetes"],
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    tagline: "Protecting your digital assets.",
    description:
      "Comprehensive security assessments, penetration testing, and compliance services to safeguard your business.",
    icon: ShieldCheck,
    color: "bg-red-500/10 text-red-500",
    featuresList: [
      "Penetration Testing",
      "Security Audits",
      "Vulnerability Assessments",
      "Compliance Consulting",
    ],
    subServices: [
      "Pen Testing",
      "Security Audits",
      "Compliance (SOC2, HIPAA)",
      "Security Operations Center (SOC)",
      "Identity Management",
      "Threat Detection",
    ],
    processSteps: [
      { title: "Audit", description: "Comprehensive review of current security posture." },
      { title: "Vulnerability Assessment", description: "Identifying potential weaknesses." },
      { title: "Remediation", description: "Fixing vulnerabilities and hardening systems." },
      { title: "Testing", description: "Ethical hacking to validate defenses." },
      { title: "Monitoring", description: "Continuous threat detection and response." },
    ],
    techStack: ["Metasploit", "Burp Suite", "Nmap", "Wireshark", "Splunk", "AWS Security Hub"],
  },
];
