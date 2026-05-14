import { Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { COMPANY } from "@/data/companyInfo";
import { useImportedPage } from "@/lib/importedContent";

export default function Contact() {
  const { page } = useImportedPage("static", "contact");
  const headline = page?.h1 || "Contact";
  const intro = page?.intro?.[0] || "";

  return (
    <>
      <SEO
        title="Contact"
        description={
          page?.description ||
          `Get in touch with Waplia Digital Solutions. Call ${COMPANY.phones[0]} or email ${COMPANY.email}.`
        }
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Waplia Digital Solutions",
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
      <section className="bg-gradient-to-br from-slate-950 via-cyan-950 to-indigo-950 py-24 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h1 className="bg-gradient-to-br from-white to-cyan-200 bg-clip-text text-5xl font-bold text-transparent md:text-6xl">
            {headline}
          </h1>
          {intro && <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">{intro}</p>}
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-slate-950">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Contact information</h2>
            {page?.sections?.[0]?.paragraphs?.map((p, i) => (
              <p key={i} className="text-slate-600 dark:text-slate-400">
                {p}
              </p>
            ))}
            <div className="space-y-4">
              <ContactRow icon={<MapPin />} label="Office">
                {COMPANY.address.full}
              </ContactRow>
              <ContactRow icon={<Phone />} label="Phone">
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
              <ContactRow icon={<Mail />} label="Email">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-cyan-600 hover:underline dark:text-cyan-400"
                >
                  {COMPANY.email}
                </a>
              </ContactRow>
            </div>
            <div className="flex gap-4 pt-4">
              <a
                href={COMPANY.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-slate-300 px-4 py-2 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-900"
              >
                Facebook
              </a>
              <a
                href={COMPANY.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-slate-300 px-4 py-2 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-900"
              >
                Instagram
              </a>
              <a
                href={COMPANY.social.pinterest}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-slate-300 px-4 py-2 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-900"
              >
                Pinterest
              </a>
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const subject = encodeURIComponent(`Project enquiry — ${data.get("name") || "(no name)"}`);
              const body = encodeURIComponent(
                `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\n\n${data.get(
                  "message",
                )}`,
              );
              window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
            }}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-900"
          >
            <h3 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">Tell us about your project</h3>
            <div className="space-y-4">
              <Field name="name" label="Your name" required />
              <Field name="email" label="Email" type="email" required />
              <Field name="phone" label="Phone" />
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <button className="w-full rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500 py-3 text-sm font-semibold text-white shadow-lg transition hover:shadow-xl">
                Send enquiry
              </button>
              <p className="text-center text-xs text-slate-500">
                Submitting opens your email client to {COMPANY.email}.
              </p>
            </div>
          </motion.form>
        </div>
      </section>
    </>
  );
}

function ContactRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-fuchsia-500 to-cyan-400 text-white">
        {icon}
      </div>
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</div>
        <div className="text-base text-slate-800 dark:text-slate-100">{children}</div>
      </div>
    </div>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
      />
    </div>
  );
}
