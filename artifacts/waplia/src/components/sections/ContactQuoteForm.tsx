import { useState, useId, FormEvent, useRef } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { COMPANY } from "@/data/companyInfo";

interface Props {
  variant?: "card" | "panel";
  defaultService?: string;
  heading?: string;
  subheading?: string;
  className?: string;
}

const SERVICES = [
  "Web Development",
  "Mobile App Development",
  "Custom Software / SaaS",
  "AI / Automation",
  "UI / UX Design",
  "Digital Marketing & SEO",
  "eCommerce",
  "CRM / ERP",
  "Hire Dedicated Developers",
  "Other",
];
const BUDGETS = ["< $5k", "$5k – $15k", "$15k – $50k", "$50k – $150k", "$150k+"];

// Country dial codes — ordered with our four primary office countries first,
// then alphabetical. Stored as { code, dial, label } so the visible option
// shows flag + dial code while the submitted value is just the dial code.
const COUNTRY_CODES: { code: string; dial: string; flag: string; name: string }[] = [
  { code: "IN", dial: "+91", flag: "🇮🇳", name: "India" },
  { code: "US", dial: "+1", flag: "🇺🇸", name: "United States" },
  { code: "GB", dial: "+44", flag: "🇬🇧", name: "United Kingdom" },
  { code: "HK", dial: "+852", flag: "🇭🇰", name: "Hong Kong" },
  { code: "AE", dial: "+971", flag: "🇦🇪", name: "UAE" },
  { code: "AU", dial: "+61", flag: "🇦🇺", name: "Australia" },
  { code: "BD", dial: "+880", flag: "🇧🇩", name: "Bangladesh" },
  { code: "BR", dial: "+55", flag: "🇧🇷", name: "Brazil" },
  { code: "CA", dial: "+1", flag: "🇨🇦", name: "Canada" },
  { code: "CH", dial: "+41", flag: "🇨🇭", name: "Switzerland" },
  { code: "CN", dial: "+86", flag: "🇨🇳", name: "China" },
  { code: "DE", dial: "+49", flag: "🇩🇪", name: "Germany" },
  { code: "EG", dial: "+20", flag: "🇪🇬", name: "Egypt" },
  { code: "ES", dial: "+34", flag: "🇪🇸", name: "Spain" },
  { code: "FR", dial: "+33", flag: "🇫🇷", name: "France" },
  { code: "ID", dial: "+62", flag: "🇮🇩", name: "Indonesia" },
  { code: "IE", dial: "+353", flag: "🇮🇪", name: "Ireland" },
  { code: "IL", dial: "+972", flag: "🇮🇱", name: "Israel" },
  { code: "IT", dial: "+39", flag: "🇮🇹", name: "Italy" },
  { code: "JP", dial: "+81", flag: "🇯🇵", name: "Japan" },
  { code: "KE", dial: "+254", flag: "🇰🇪", name: "Kenya" },
  { code: "KR", dial: "+82", flag: "🇰🇷", name: "South Korea" },
  { code: "LK", dial: "+94", flag: "🇱🇰", name: "Sri Lanka" },
  { code: "MX", dial: "+52", flag: "🇲🇽", name: "Mexico" },
  { code: "MY", dial: "+60", flag: "🇲🇾", name: "Malaysia" },
  { code: "NG", dial: "+234", flag: "🇳🇬", name: "Nigeria" },
  { code: "NL", dial: "+31", flag: "🇳🇱", name: "Netherlands" },
  { code: "NP", dial: "+977", flag: "🇳🇵", name: "Nepal" },
  { code: "NZ", dial: "+64", flag: "🇳🇿", name: "New Zealand" },
  { code: "PH", dial: "+63", flag: "🇵🇭", name: "Philippines" },
  { code: "PK", dial: "+92", flag: "🇵🇰", name: "Pakistan" },
  { code: "PL", dial: "+48", flag: "🇵🇱", name: "Poland" },
  { code: "PT", dial: "+351", flag: "🇵🇹", name: "Portugal" },
  { code: "QA", dial: "+974", flag: "🇶🇦", name: "Qatar" },
  { code: "SA", dial: "+966", flag: "🇸🇦", name: "Saudi Arabia" },
  { code: "SE", dial: "+46", flag: "🇸🇪", name: "Sweden" },
  { code: "SG", dial: "+65", flag: "🇸🇬", name: "Singapore" },
  { code: "TH", dial: "+66", flag: "🇹🇭", name: "Thailand" },
  { code: "TR", dial: "+90", flag: "🇹🇷", name: "Turkey" },
  { code: "VN", dial: "+84", flag: "🇻🇳", name: "Vietnam" },
  { code: "ZA", dial: "+27", flag: "🇿🇦", name: "South Africa" },
];

type Status = "idle" | "submitting" | "success" | "error";

export function ContactQuoteForm({
  variant = "card",
  defaultService,
  heading = "Tell us about your project",
  subheading = "Share a few details and our team will get back within one business day.",
  className = "",
}: Props) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dialCode, setDialCode] = useState<string>("+91");

  // Combine the country dial code with the entered phone number into a
  // single canonical `phone` field on the FormData. The country_code field
  // itself is removed from the outgoing payload to keep the API contract
  // unchanged.
  function normalizePhone(data: FormData): FormData {
    const cc = String(data.get("country_code") || "").trim();
    const ph = String(data.get("phone") || "").trim();
    if (ph && cc && !ph.startsWith("+")) {
      data.set("phone", `${cc} ${ph}`);
    }
    data.delete("country_code");
    return data;
  }

  function buildMailto(d: FormData) {
    const subjectField = String(d.get("subject") || "").trim();
    const subject = encodeURIComponent(
      subjectField || `Project enquiry — ${d.get("name") || "(no name)"}`,
    );
    const body = encodeURIComponent(
      `Name: ${d.get("name") || ""}\nEmail: ${d.get("email") || ""}\nPhone: ${d.get("phone") || ""}\n` +
        `Company: ${d.get("company") || ""}\nWebsite: ${d.get("website") || ""}\n` +
        `Service: ${d.get("service") || ""}\nBudget: ${d.get("budget") || ""}\n` +
        `Subject: ${subjectField || "(none)"}\n\n${d.get("message") || ""}`,
    );
    return `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
  }

  function validate(form: HTMLFormElement) {
    const data = normalizePhone(new FormData(form));
    const e: Record<string, string> = {};
    if (!String(data.get("name") || "").trim()) e.name = "Please enter your name.";
    const email = String(data.get("email") || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Please enter a valid email.";
    if (!String(data.get("phone") || "").trim()) e.phone = "Please enter a phone or WhatsApp number.";
    if (!String(data.get("message") || "").trim()) e.message = "Please describe your project.";
    return { errors: e, data };
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const { errors: e, data } = validate(form);
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setStatus("submitting");

    // POST to the real lead intake on the API server. On any failure we
    // fall back to a prefilled mailto so the visitor's enquiry is never
    // silently lost. The honeypot field `website_url` is empty for real
    // submissions and rejected server-side if filled.
    const payload = {
      ...Object.fromEntries(data.entries()),
      source: "contact-form",
      pagePath: typeof window !== "undefined" ? window.location.pathname : "",
    };
    let res: Response;
    try {
      res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      // True network failure — server unreachable, offline, DNS, etc.
      // Open the user's mail client so the enquiry is never silently lost.
      try {
        window.location.href = buildMailto(data);
      } catch {
        /* noop — user can still click the email button */
      }
      setStatus("error");
      return;
    }
    // Server reachable: trust its response. Non-2xx (validation errors,
    // rate limiting, etc.) surfaces as an in-app error WITHOUT redirecting
    // to mailto, so server-side failures are not masked.
    if (res.ok) {
      setStatus("success");
      form.reset();
      return;
    }
    setStatus("error");
  }

  function openMailtoFromForm() {
    const f = formRef.current;
    if (!f) return;
    window.location.href = buildMailto(normalizePhone(new FormData(f)));
  }

  const wrapper =
    variant === "panel"
      ? "relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-8 text-white shadow-2xl shadow-fuchsia-500/10 backdrop-blur-xl gradient-border"
      : "relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none gradient-border";

  const ornament =
    variant === "panel" ? (
      <>
        <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-fuchsia-500/30 to-transparent blur-3xl" />
        <span aria-hidden className="pointer-events-none absolute -left-12 bottom-0 h-40 w-40 rounded-full bg-gradient-to-tr from-cyan-500/25 to-transparent blur-3xl" />
        <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px animate-line-shimmer" />
      </>
    ) : (
      <span aria-hidden className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br from-fuchsia-500/15 to-cyan-500/15 opacity-70 blur-3xl" />
    );

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`${wrapper} ${className}`}
        role="status"
        aria-live="polite"
      >
        {ornament}
        <div className="relative flex flex-col items-center gap-4 py-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 text-white">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Thank you!</h3>
          <p className="max-w-sm text-slate-600 dark:text-slate-300">
            Your enquiry has been received. Our team will respond within one business day at the email you provided.
          </p>
          <button
            onClick={() => setStatus("idle")}
            className="mt-2 rounded-full border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Send another enquiry
          </button>
        </div>
      </motion.div>
    );
  }

  const labelCls =
    variant === "panel"
      ? "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-cyan-200"
      : "mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300";
  const inputCls =
    variant === "panel"
      ? "focus-glow w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-white placeholder-white/40 transition"
      : "focus-glow w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 transition dark:border-slate-700 dark:bg-slate-950 dark:text-white";

  return (
    <motion.form
      ref={formRef}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      onSubmit={onSubmit}
      className={`${wrapper} ${className}`}
      noValidate
      aria-describedby={`${uid}-status`}
    >
      {ornament}
      <div className="relative mb-6">
        <h3 className={`text-2xl font-bold ${variant === "panel" ? "text-white" : "text-slate-900 dark:text-white"}`}>
          {heading}
        </h3>
        <p className={`mt-1.5 text-sm ${variant === "panel" ? "text-white/80" : "text-slate-600 dark:text-slate-400"}`}>
          {subheading}
        </p>
      </div>
      {/* Honeypot — hidden from real users, filled only by bots. */}
      <input
        type="text"
        name="website_url"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field uid={uid} label="Full name" name="name" required inputCls={inputCls} labelCls={labelCls} error={errors.name} />
        <Field uid={uid} label="Email" name="email" type="email" required inputCls={inputCls} labelCls={labelCls} error={errors.email} />
        <div>
          <label htmlFor={`${uid}-phone`} className={labelCls}>
            Phone / WhatsApp <span aria-hidden="true">*</span>
          </label>
          <div className="flex gap-2">
            <select
              id={`${uid}-country_code`}
              name="country_code"
              aria-label="Country dial code"
              value={dialCode}
              onChange={(e) => setDialCode(e.target.value)}
              className={`${inputCls} w-28 flex-shrink-0 px-2`}
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.code} value={c.dial}>
                  {c.flag} {c.dial}
                </option>
              ))}
            </select>
            <input
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              required
              aria-required="true"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
              className={`${inputCls} flex-1`}
              placeholder="98765 43210"
              inputMode="tel"
            />
          </div>
          {errors.phone && (
            <p id={`${uid}-phone-err`} className="mt-1 text-xs text-red-400">
              {errors.phone}
            </p>
          )}
        </div>
        <Field uid={uid} label="Company" name="company" inputCls={inputCls} labelCls={labelCls} />
        <Field
          uid={uid}
          label="Website link"
          name="website"
          type="url"
          inputCls={inputCls}
          labelCls={labelCls}
        />
        <Field uid={uid} label="Subject" name="subject" inputCls={inputCls} labelCls={labelCls} />
        <div>
          <label htmlFor={`${uid}-service`} className={labelCls}>
            Service interested in
          </label>
          <select
            id={`${uid}-service`}
            name="service"
            defaultValue={defaultService || ""}
            className={inputCls}
          >
            <option value="">Select a service</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${uid}-budget`} className={labelCls}>
            Budget range
          </label>
          <select id={`${uid}-budget`} name="budget" className={inputCls}>
            <option value="">Select budget</option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-4">
        <label htmlFor={`${uid}-message`} className={labelCls}>
          Project details <span aria-hidden="true">*</span>
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={4}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${uid}-message-err` : undefined}
          className={inputCls}
          placeholder="What are you looking to build?"
        />
        {errors.message && (
          <p id={`${uid}-message-err`} className="mt-1 text-xs text-red-400">
            {errors.message}
          </p>
        )}
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="glow-btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/30 transition hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-fuchsia-500/40 disabled:opacity-60 disabled:hover:translate-y-0"
        >
          <span className="glow-btn__halo pointer-events-none absolute inset-0 rounded-full" aria-hidden />
          {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          {status === "submitting" ? "Sending…" : "Send enquiry"}
        </button>
        <button
          type="button"
          onClick={openMailtoFromForm}
          className={
            variant === "panel"
              ? "rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              : "rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          }
        >
          Or email us directly
        </button>
      </div>

      <div id={`${uid}-status`} role="status" aria-live="polite" className="min-h-[1.25rem]">
        {status === "error" && (
          <div
            className={`mt-4 flex items-start gap-2 rounded-lg border px-3 py-2 text-sm ${
              variant === "panel"
                ? "border-amber-300/50 bg-amber-500/10 text-amber-100"
                : "border-amber-300 bg-amber-50 text-amber-800"
            }`}
          >
            <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden />
            <span>
              We couldn't auto-send your enquiry. Your email client should have opened — if not, please email us at{" "}
              <a href={`mailto:${COMPANY.email}`} className="font-semibold underline">
                {COMPANY.email}
              </a>
              .
            </span>
          </div>
        )}
      </div>

      <p className={`mt-3 text-xs ${variant === "panel" ? "text-white/60" : "text-slate-500 dark:text-slate-400"}`}>
        We typically respond within one business day. Submissions are sent to {COMPANY.email}.
      </p>
      <p className={`mt-2 text-xs ${variant === "panel" ? "text-white/60" : "text-slate-500 dark:text-slate-400"}`}>
        Your information is kept private and is never shared with third parties. By submitting this form
        you agree to our{" "}
        <a href="/privacy-policy" className="underline hover:text-cyan-500">privacy policy</a>.
      </p>
    </motion.form>
  );
}

function Field({
  uid,
  label,
  name,
  type = "text",
  required,
  inputCls,
  labelCls,
  error,
}: {
  uid: string;
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  inputCls: string;
  labelCls: string;
  error?: string;
}) {
  const id = `${uid}-${name}`;
  const errId = `${id}-err`;
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label} {required && <span aria-hidden="true">*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        aria-required={required || undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errId : undefined}
        className={inputCls}
      />
      {error && (
        <p id={errId} className="mt-1 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
