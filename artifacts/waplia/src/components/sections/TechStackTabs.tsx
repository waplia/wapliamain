import { useState } from "react";
import { motion } from "framer-motion";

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

export function TechStackTabs() {
  const [active, setActive] = useState(TAB_NAMES[0]);
  return (
    <section className="bg-white py-20 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">Technology</span>
        <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
          Our full technology stack
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
          Production experience across the languages, frameworks and clouds that power today's best products.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Technology categories">
          {TAB_NAMES.map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-selected={active === tab}
              onClick={() => setActive(tab)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                active === tab
                  ? "bg-gradient-to-br from-fuchsia-500 to-cyan-500 text-white shadow-md"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          role="tabpanel"
          className="mt-10 flex flex-wrap justify-center gap-2.5"
        >
          {TECH_TABS[active].map((t) => (
            <span
              key={t}
              className="rounded-full border border-slate-200 bg-gradient-to-br from-slate-50 to-white px-4 py-2 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950 dark:text-slate-200"
            >
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
