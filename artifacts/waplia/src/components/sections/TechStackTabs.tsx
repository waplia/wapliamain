import { useState, type ComponentType } from "react";
import { motion } from "framer-motion";
import { FloatingShape } from "@/components/visuals/FloatingShape";
import { MeshGradient } from "@/components/visuals/MeshGradient";
import {
  SiReact, SiNextdotjs, SiVuedotjs, SiAngular, SiNodedotjs, SiPython,
  SiDjango, SiLaravel, SiTypescript, SiTailwindcss, SiFlutter, SiSwift,
  SiKotlin, SiGooglecloud, SiDocker, SiKubernetes,
  SiOpenai, SiLangchain,
} from "react-icons/si";
import { FaAws, FaMicrosoft } from "react-icons/fa";

const TECH_TABS: Record<string, string[]> = {
  Frontend: ["React", "Next.js", "Vue.js", "Angular", "TypeScript", "Tailwind CSS", "Svelte", "Astro"],
  Backend: ["Node.js", "Python", "Django", "Laravel", "PHP", "Ruby on Rails", "Go", "Java"],
  AI: ["OpenAI", "Anthropic", "TensorFlow", "PyTorch", "LangChain", "Hugging Face", "scikit-learn", "Pinecone"],
  Mobile: ["React Native", "Flutter", "Swift", "Kotlin", "Ionic", "Xamarin", "Expo", "SwiftUI"],
  DevOps: ["Docker", "Kubernetes", "GitHub Actions", "Jenkins", "Terraform", "Ansible", "Prometheus", "Grafana"],
  Cloud: ["AWS", "Google Cloud", "Azure", "DigitalOcean", "Cloudflare", "Vercel", "Netlify", "Firebase"],
  Microsoft: [".NET", "C#", "ASP.NET Core", "Azure DevOps", "SQL Server", "Power BI", "SharePoint", "Dynamics 365"],
};

const TAB_NAMES = Object.keys(TECH_TABS);

// Marquee tech chips — real brand glyphs with brand-coloured gradient halo.
type MarqueeItem = { name: string; grad: string; Icon: ComponentType<{ className?: string }> };
const MARQUEE: MarqueeItem[] = [
  { name: "React", grad: "from-cyan-400 to-blue-500", Icon: SiReact },
  { name: "Next.js", grad: "from-slate-300 to-slate-500", Icon: SiNextdotjs },
  { name: "Vue", grad: "from-emerald-400 to-teal-500", Icon: SiVuedotjs },
  { name: "Angular", grad: "from-rose-500 to-red-600", Icon: SiAngular },
  { name: "Node", grad: "from-emerald-500 to-lime-500", Icon: SiNodedotjs },
  { name: "Python", grad: "from-amber-400 to-blue-500", Icon: SiPython },
  { name: "Django", grad: "from-emerald-700 to-emerald-500", Icon: SiDjango },
  { name: "Laravel", grad: "from-rose-500 to-red-500", Icon: SiLaravel },
  { name: "TypeScript", grad: "from-blue-500 to-blue-700", Icon: SiTypescript },
  { name: "Tailwind", grad: "from-cyan-400 to-sky-500", Icon: SiTailwindcss },
  { name: "Flutter", grad: "from-cyan-400 to-blue-500", Icon: SiFlutter },
  { name: "Swift", grad: "from-orange-500 to-rose-500", Icon: SiSwift },
  { name: "Kotlin", grad: "from-violet-500 to-fuchsia-500", Icon: SiKotlin },
  { name: "AWS", grad: "from-amber-500 to-orange-600", Icon: FaAws },
  { name: "GCP", grad: "from-blue-500 to-rose-500", Icon: SiGooglecloud },
  { name: "Azure", grad: "from-cyan-500 to-blue-700", Icon: FaMicrosoft },
  { name: "Docker", grad: "from-cyan-400 to-blue-500", Icon: SiDocker },
  { name: "K8s", grad: "from-blue-500 to-indigo-600", Icon: SiKubernetes },
  { name: "OpenAI", grad: "from-emerald-400 to-cyan-500", Icon: SiOpenai },
  { name: "LangChain", grad: "from-fuchsia-400 to-violet-500", Icon: SiLangchain },
];

export function TechStackTabs() {
  const [active, setActive] = useState(TAB_NAMES[0]);
  return (
    <section className="relative overflow-hidden bg-slate-950 py-14 text-white sm:py-20 md:py-24">
      {/* Code-pattern background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />
      <MeshGradient />
      <FloatingShape className="-left-32 top-32 h-96 w-96" gradient="from-fuchsia-500/30 to-transparent" />
      <FloatingShape className="-right-20 bottom-0 h-[28rem] w-[28rem]" gradient="from-cyan-500/30 to-transparent" />

      {/* Marquee */}
      <div className="relative mb-10 sm:mb-16 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-marquee gap-3">
          {[...MARQUEE, ...MARQUEE].map(({ name, grad, Icon }, i) => (
            <span
              key={`${name}-${i}`}
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white backdrop-blur transition hover:border-cyan-300/40"
            >
              <span className={`animate-hue-cycle flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-br ${grad} text-white shadow-sm shadow-fuchsia-500/30 ring-1 ring-white/10`}>
                <Icon className="h-3 w-3" />
              </span>
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Technology</span>
        <h2 className="mt-3 bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl md:text-4xl">
          Our full technology stack
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-300">
          Production experience across the languages, frameworks and clouds that power today's best products.
        </p>

        <div
          className="mt-10 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Technology categories"
        >
          {TAB_NAMES.map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-selected={active === tab}
              onClick={() => setActive(tab)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                active === tab
                  ? "bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-500 text-white shadow-lg shadow-fuchsia-500/30"
                  : "border border-white/15 bg-white/5 text-slate-200 hover:border-cyan-300/60 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur sm:mt-12 sm:p-10">
          {/* Orbit visual on desktop */}
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden items-center justify-center md:flex">
            <div className="relative h-72 w-72 opacity-30">
              <span className="absolute inset-0 animate-orbit rounded-full border border-cyan-300/30" />
              <span className="absolute inset-6 animate-orbit-rev rounded-full border border-fuchsia-400/30" />
              <span className="absolute inset-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500 shadow-lg shadow-fuchsia-500/50" />
            </div>
          </div>

          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            role="tabpanel"
            className="relative flex flex-wrap justify-center gap-2.5"
          >
            {TECH_TABS[active].map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-cyan-300/60"
              >
                {t}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
