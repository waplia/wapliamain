import { motion, useReducedMotion } from "framer-motion";

interface Props {
  /** Lightweight CSS-rendered tech/stack tags — no third-party logos to avoid trademark issues. */
  items: string[];
  heading?: string;
  className?: string;
}

const GRADIENTS = [
  "from-fuchsia-500 to-violet-500",
  "from-cyan-500 to-blue-500",
  "from-emerald-500 to-cyan-500",
  "from-amber-500 to-rose-500",
  "from-pink-500 to-fuchsia-500",
  "from-orange-500 to-fuchsia-500",
];

export function LogoMarquee({ items, heading, className = "" }: Props) {
  const reduce = useReducedMotion();
  if (!items || items.length === 0) return null;
  // Duplicate the list so the marquee can loop seamlessly.
  const doubled = [...items, ...items];
  return (
    <section className={`relative overflow-hidden bg-white py-12 dark:bg-slate-950 ${className}`}>
      {heading && (
        <div className="mx-auto mb-6 max-w-6xl px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{heading}</p>
        </div>
      )}
      <div className="relative">
        <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent dark:from-slate-950" />
        <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent dark:from-slate-950" />
        <motion.div
          aria-hidden={reduce ? undefined : true}
          animate={reduce ? undefined : { x: ["0%", "-50%"] }}
          transition={reduce ? undefined : { duration: 30, ease: "linear", repeat: Infinity }}
          className="flex w-max gap-4 px-6"
        >
          {doubled.map((t, i) => {
            const grad = GRADIENTS[i % GRADIENTS.length];
            return (
              <span
                key={i}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-gradient-to-br from-slate-50 to-white px-5 py-2 text-sm font-semibold text-slate-700 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:to-slate-950 dark:text-slate-200"
              >
                <span aria-hidden className={`inline-block h-2 w-2 rounded-full bg-gradient-to-br ${grad}`} />
                {t}
              </span>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
