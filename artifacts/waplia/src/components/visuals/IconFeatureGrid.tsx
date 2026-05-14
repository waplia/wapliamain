import { motion, useReducedMotion } from "framer-motion";
import {
  Zap, ShieldCheck, Rocket, Workflow, Smartphone, Cloud, Database, Cpu, Globe2,
  BarChart3, Lock, Sparkles, Layers, Code2, Settings, Headphones, Users, Award,
  Star, type LucideIcon,
} from "lucide-react";
import { GradientIconTile } from "./GradientIconTile";

const ICONS: Record<string, LucideIcon> = {
  speed: Zap, security: ShieldCheck, launch: Rocket, workflow: Workflow,
  mobile: Smartphone, cloud: Cloud, data: Database, ai: Cpu, global: Globe2,
  analytics: BarChart3, lock: Lock, sparkle: Sparkles, layers: Layers, code: Code2,
  settings: Settings, support: Headphones, team: Users, award: Award, star: Star,
};

const GRADIENTS = [
  "from-fuchsia-500 to-orange-400",
  "from-emerald-500 to-cyan-500",
  "from-violet-500 to-fuchsia-500",
  "from-amber-500 to-rose-500",
  "from-cyan-500 to-blue-500",
  "from-pink-500 to-violet-500",
];

export interface IconFeature {
  icon?: string;
  title: string;
  description: string;
}

interface Props {
  features: IconFeature[];
  heading?: string;
  kicker?: string;
}

export function IconFeatureGrid({ features, heading = "Why it matters", kicker = "Benefits" }: Props) {
  const reduce = useReducedMotion();
  if (!features || features.length === 0) return null;
  return (
    <section className="bg-slate-50 py-12 dark:bg-slate-900 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">{kicker}</span>
        <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{heading}</h2>
        <div className="mt-8 grid gap-4 grid-cols-2 sm:gap-6 lg:mt-10 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = (f.icon && ICONS[f.icon]) || ICONS.sparkle;
            const grad = GRADIENTS[i % GRADIENTS.length];
            return (
              <motion.div
                key={i}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={reduce ? { duration: 0 } : { duration: 0.35, delay: i * 0.04 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-fuchsia-500/10 dark:border-slate-800 dark:bg-slate-950"
              >
                <span aria-hidden className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${grad} opacity-10 blur-2xl transition group-hover:opacity-25`} />
                <GradientIconTile icon={Icon} gradient={grad} size="sm" />
                <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{f.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
