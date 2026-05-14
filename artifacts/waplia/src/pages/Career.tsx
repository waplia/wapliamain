import { motion } from "framer-motion";
import { Briefcase, Heart, Rocket, Globe2, Users, Coffee, GraduationCap, Trophy } from "lucide-react";
import { SEO } from "@/components/SEO";
import { ContactQuoteForm } from "@/components/sections/ContactQuoteForm";
import { COMPANY } from "@/data/companyInfo";

const VALUES = [
  { icon: Rocket, title: "Move fast, learn faster", desc: "Bias for action with weekly retros — we ship, measure, iterate." },
  { icon: Heart, title: "People over process", desc: "Empathy, ownership and respect drive every team interaction." },
  { icon: Globe2, title: "Global by default", desc: "Async-friendly across 4 offices and 20+ time zones." },
  { icon: Trophy, title: "Craft and quality", desc: "We sweat the details so our products age well." },
];

const PERKS = [
  { icon: Briefcase, title: "Senior peers", desc: "Learn alongside engineers who've shipped at scale." },
  { icon: GraduationCap, title: "Learning budget", desc: "Annual stipend for courses, conferences and books." },
  { icon: Coffee, title: "Hybrid & remote", desc: "Modern offices when you want them, remote-first when you don't." },
  { icon: Users, title: "Real ownership", desc: "Drive features end-to-end with the autonomy to make calls." },
];

export default function Career() {
  return (
    <>
      <SEO
        title="Careers at Waplia Digital Solutions"
        description={`Join ${COMPANY.legalName} — engineering, design, AI and product roles across our Jaipur, Hong Kong, London and Wyoming offices. We're hiring senior talent who care about craft.`}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Careers at Waplia Digital Solutions",
          description: `Engineering, design, AI and product roles across ${COMPANY.regions.join(", ")}.`,
        }}
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-fuchsia-950 to-indigo-950 py-28 text-white md:py-36">
        <div className="absolute inset-0 -z-0 opacity-30">
          <div className="absolute -top-32 left-10 h-96 w-96 rounded-full bg-fuchsia-500/40 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-400/30 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300">
            We're hiring
          </span>
          <h1 className="mt-6 bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-5xl font-bold text-transparent md:text-6xl">
            Build the next era of digital products
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            Join {COMPANY.shortName} as we ship ambitious software for clients across {COMPANY.countriesServed}+
            countries. Engineering, design, AI, product and growth roles — onsite, hybrid or remote.
          </p>
        </div>
      </section>

      {/* Why join us */}
      <section className="bg-white py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">Why Waplia</span>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
              A team that respects your craft
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 dark:border-slate-800 dark:from-slate-900 dark:to-slate-950"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-cyan-500 text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{v.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open roles placeholder */}
      <section className="bg-slate-50 py-20 dark:bg-slate-900">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-600">Open Roles</span>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
              We're growing — roles updated regularly
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
              Don't see a role that fits? We always want to hear from talented engineers, designers and product
              people. Send us a note via the form below.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border-2 border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-950">
            <Briefcase className="mx-auto h-12 w-12 text-slate-400" />
            <h3 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white">Open positions coming soon</h3>
            <p className="mx-auto mt-3 max-w-md text-sm text-slate-600 dark:text-slate-400">
              This block is intentionally editable — when new roles open, list them here with title, location,
              experience level and a link to the full description.
            </p>
            <p className="mt-6 text-xs uppercase tracking-wider text-slate-400">
              Editor note: replace this placeholder with a roles array as positions go live.
            </p>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="bg-white py-20 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">Perks & Benefits</span>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white md:text-4xl">
              Built for sustainable, deep work
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PERKS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500/10 to-cyan-500/10 text-fuchsia-600 dark:text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Apply form */}
      <section className="bg-gradient-to-br from-slate-950 via-indigo-950 to-fuchsia-950 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Apply</span>
            <h2 className="mt-3 bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
              Send us your story
            </h2>
            <p className="mt-5 text-lg text-white/85">
              Tell us about the work you're proud of, the role you're looking for and where you'd like to be
              based. We read every application and respond within a week.
            </p>
          </div>
          <ContactQuoteForm
            variant="panel"
            heading="Apply now"
            subheading="Share your background and we'll be in touch."
            defaultService="Other"
          />
        </div>
      </section>
    </>
  );
}
