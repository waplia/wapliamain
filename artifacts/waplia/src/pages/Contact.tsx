import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { SEO } from "@/components/SEO";
import { COMPANY } from "@/data/companyInfo";
import { useImportedPage } from "@/lib/importedContent";
import { ContactQuoteForm } from "@/components/sections/ContactQuoteForm";
import { AuroraBackground } from "@/components/visuals/AuroraBackground";
import { MeshGradient } from "@/components/visuals/MeshGradient";

const ROW_GRADIENTS: Record<string, string> = {
  Office: "from-fuchsia-500 to-orange-400",
  "Phone / WhatsApp": "from-emerald-500 to-cyan-500",
  Email: "from-cyan-500 to-blue-500",
  Hours: "from-violet-500 to-fuchsia-500",
};

export default function Contact() {
  const { page } = useImportedPage("static", "contact");
  const headline = page?.h1 || "Let's start your project";
  const intro = page?.intro?.[0] || "Get in touch with our team — we'd love to hear about what you're building.";

  return (
    <>
      <SEO
        title="Contact Us"
        description={
          page?.description ||
          `Get in touch with ${COMPANY.legalName}. Call ${COMPANY.phones[0]} or email ${COMPANY.email}.`
        }
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: `Contact ${COMPANY.legalName}`,
          mainEntity: {
            "@type": "Organization",
            name: COMPANY.legalName,
            email: COMPANY.email,
            telephone: COMPANY.phones,
            address: {
              "@type": "PostalAddress",
              streetAddress: COMPANY.address.line1,
              addressLocality: COMPANY.address.city,
              addressRegion: COMPANY.address.state,
              postalCode: COMPANY.address.postal,
              addressCountry: COMPANY.address.country,
            },
          },
        }}
      />
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-cyan-950 to-indigo-950 py-14 text-white sm:py-20 md:py-24">
        <MeshGradient />
        <AuroraBackground variant="section" />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <span className="inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300">
            Contact Us
          </span>
          <h1 className="mt-5 bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-3xl font-bold text-transparent sm:mt-6 sm:text-4xl md:text-6xl">
            {headline}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">{intro}</p>
        </div>
      </section>

      <section className="bg-white py-12 dark:bg-slate-950 sm:py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Get in touch</h2>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                Reach out via the form, email or phone — we typically respond within one business day.
              </p>
            </div>
            <div className="space-y-4">
              <ContactRow icon={<MapPin className="h-5 w-5" />} label="Office">
                {COMPANY.address.full}
              </ContactRow>
              <ContactRow icon={<Phone className="h-5 w-5" />} label="Phone / WhatsApp">
                <div className="flex flex-col">
                  {COMPANY.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/\s/g, "")}`}
                      className="text-cyan-600 hover:underline dark:text-cyan-400"
                    >
                      {p}
                    </a>
                  ))}
                </div>
              </ContactRow>
              <ContactRow icon={<Mail className="h-5 w-5" />} label="Email">
                <a href={`mailto:${COMPANY.email}`} className="text-cyan-600 hover:underline dark:text-cyan-400">
                  {COMPANY.email}
                </a>
              </ContactRow>
              <ContactRow icon={<Clock className="h-5 w-5" />} label="Hours">
                Monday – Saturday, 10:00 – 19:00 IST
              </ContactRow>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={COMPANY.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="shine-on-hover focus-glow rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 hover:border-cyan-400 hover:text-cyan-600 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
              >
                Facebook
              </a>
              <a
                href={COMPANY.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="shine-on-hover focus-glow rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 hover:border-fuchsia-400 hover:text-fuchsia-600 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-fuchsia-400/60 dark:hover:text-fuchsia-300"
              >
                Instagram
              </a>
              <a
                href={COMPANY.social.pinterest}
                target="_blank"
                rel="noreferrer"
                className="shine-on-hover focus-glow rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 hover:border-rose-400 hover:text-rose-600 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-rose-400/60 dark:hover:text-rose-300"
              >
                Pinterest
              </a>
            </div>
          </div>

          <ContactQuoteForm />
        </div>
      </section>
    </>
  );
}

function ContactRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  const grad = ROW_GRADIENTS[label] || "from-fuchsia-500 to-cyan-500";
  return (
    <div className="group relative flex items-start gap-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:border-fuchsia-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-fuchsia-500/40">
      <span className={`pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-gradient-to-br ${grad} opacity-10 blur-2xl transition group-hover:opacity-25`} />
      <div className={`relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${grad} text-white shadow-md transition group-hover:scale-110 group-hover:rotate-[-3deg]`}>
        {icon}
      </div>
      <div className="relative">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</div>
        <div className="text-base text-slate-800 dark:text-slate-100">{children}</div>
      </div>
    </div>
  );
}
