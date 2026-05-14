import { motion, useReducedMotion } from "framer-motion";
import {
  User, ShieldCheck, Settings, Smartphone, BarChart3, Bell, CreditCard, MessageSquare,
  Map, ClipboardList, Search, Star, Calendar, Lock, Camera, Wallet, Truck, Globe2,
  Heart, Users, Database, Cloud, Cpu, Wrench, Zap, Package, FileText, type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  user: User, admin: ShieldCheck, settings: Settings, mobile: Smartphone, analytics: BarChart3,
  notify: Bell, payment: CreditCard, chat: MessageSquare, map: Map, list: ClipboardList,
  search: Search, rating: Star, calendar: Calendar, security: Lock, camera: Camera,
  wallet: Wallet, delivery: Truck, globe: Globe2, heart: Heart, team: Users,
  data: Database, cloud: Cloud, ai: Cpu, tools: Wrench, fast: Zap, package: Package, doc: FileText,
};

const GRADIENTS = [
  "from-fuchsia-500 to-violet-500",
  "from-cyan-500 to-blue-500",
  "from-emerald-500 to-cyan-500",
  "from-amber-500 to-rose-500",
  "from-pink-500 to-fuchsia-500",
  "from-orange-500 to-fuchsia-500",
];

export interface AppModule {
  name: string;
  description: string;
  icon?: string;
}

interface Props {
  modules: AppModule[];
  heading?: string;
  kicker?: string;
}

export function AppModulesGrid({ modules, heading = "Modules & features", kicker = "Inside the app" }: Props) {
  const reduce = useReducedMotion();
  if (!modules || modules.length === 0) return null;
  return (
    <section className="bg-white py-12 dark:bg-slate-950 sm:py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">{kicker}</span>
        <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">{heading}</h2>
        <div className="mt-8 grid gap-4 grid-cols-2 sm:gap-5 lg:mt-10 lg:grid-cols-3">
          {modules.map((m, i) => {
            const Icon = (m.icon && ICONS[m.icon]) || ICONS.package;
            const grad = GRADIENTS[i % GRADIENTS.length];
            return (
              <motion.div
                key={i}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={reduce ? { duration: 0 } : { duration: 0.35, delay: i * 0.04 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 transition hover:-translate-y-1 hover:border-fuchsia-300 hover:shadow-2xl hover:shadow-fuchsia-500/10 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950 dark:hover:border-fuchsia-400/40"
              >
                <span aria-hidden className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br ${grad} opacity-10 blur-2xl transition group-hover:opacity-30`} />
                <div className={`relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${grad} text-white shadow-lg shadow-fuchsia-500/20`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">{m.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{m.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
