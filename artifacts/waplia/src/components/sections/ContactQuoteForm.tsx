import { useState, useId, FormEvent, useRef, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, AlertCircle, ChevronDown, Search } from "lucide-react";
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

// Full ISO country list with dial codes. Primary office countries are
// pinned at the top via PRIORITY_CODES; the rest is alphabetical.
type Country = { code: string; dial: string; flag: string; name: string };

const RAW_COUNTRIES: Country[] = [
  { code: "AF", dial: "+93", flag: "🇦🇫", name: "Afghanistan" },
  { code: "AL", dial: "+355", flag: "🇦🇱", name: "Albania" },
  { code: "DZ", dial: "+213", flag: "🇩🇿", name: "Algeria" },
  { code: "AD", dial: "+376", flag: "🇦🇩", name: "Andorra" },
  { code: "AO", dial: "+244", flag: "🇦🇴", name: "Angola" },
  { code: "AG", dial: "+1268", flag: "🇦🇬", name: "Antigua and Barbuda" },
  { code: "AR", dial: "+54", flag: "🇦🇷", name: "Argentina" },
  { code: "AM", dial: "+374", flag: "🇦🇲", name: "Armenia" },
  { code: "AU", dial: "+61", flag: "🇦🇺", name: "Australia" },
  { code: "AT", dial: "+43", flag: "🇦🇹", name: "Austria" },
  { code: "AZ", dial: "+994", flag: "🇦🇿", name: "Azerbaijan" },
  { code: "BS", dial: "+1242", flag: "🇧🇸", name: "Bahamas" },
  { code: "BH", dial: "+973", flag: "🇧🇭", name: "Bahrain" },
  { code: "BD", dial: "+880", flag: "🇧🇩", name: "Bangladesh" },
  { code: "BB", dial: "+1246", flag: "🇧🇧", name: "Barbados" },
  { code: "BY", dial: "+375", flag: "🇧🇾", name: "Belarus" },
  { code: "BE", dial: "+32", flag: "🇧🇪", name: "Belgium" },
  { code: "BZ", dial: "+501", flag: "🇧🇿", name: "Belize" },
  { code: "BJ", dial: "+229", flag: "🇧🇯", name: "Benin" },
  { code: "BT", dial: "+975", flag: "🇧🇹", name: "Bhutan" },
  { code: "BO", dial: "+591", flag: "🇧🇴", name: "Bolivia" },
  { code: "BA", dial: "+387", flag: "🇧🇦", name: "Bosnia and Herzegovina" },
  { code: "BW", dial: "+267", flag: "🇧🇼", name: "Botswana" },
  { code: "BR", dial: "+55", flag: "🇧🇷", name: "Brazil" },
  { code: "BN", dial: "+673", flag: "🇧🇳", name: "Brunei" },
  { code: "BG", dial: "+359", flag: "🇧🇬", name: "Bulgaria" },
  { code: "BF", dial: "+226", flag: "🇧🇫", name: "Burkina Faso" },
  { code: "BI", dial: "+257", flag: "🇧🇮", name: "Burundi" },
  { code: "KH", dial: "+855", flag: "🇰🇭", name: "Cambodia" },
  { code: "CM", dial: "+237", flag: "🇨🇲", name: "Cameroon" },
  { code: "CA", dial: "+1", flag: "🇨🇦", name: "Canada" },
  { code: "CV", dial: "+238", flag: "🇨🇻", name: "Cape Verde" },
  { code: "CF", dial: "+236", flag: "🇨🇫", name: "Central African Republic" },
  { code: "TD", dial: "+235", flag: "🇹🇩", name: "Chad" },
  { code: "CL", dial: "+56", flag: "🇨🇱", name: "Chile" },
  { code: "CN", dial: "+86", flag: "🇨🇳", name: "China" },
  { code: "CO", dial: "+57", flag: "🇨🇴", name: "Colombia" },
  { code: "KM", dial: "+269", flag: "🇰🇲", name: "Comoros" },
  { code: "CG", dial: "+242", flag: "🇨🇬", name: "Congo" },
  { code: "CD", dial: "+243", flag: "🇨🇩", name: "Congo (DRC)" },
  { code: "CR", dial: "+506", flag: "🇨🇷", name: "Costa Rica" },
  { code: "CI", dial: "+225", flag: "🇨🇮", name: "Côte d'Ivoire" },
  { code: "HR", dial: "+385", flag: "🇭🇷", name: "Croatia" },
  { code: "CU", dial: "+53", flag: "🇨🇺", name: "Cuba" },
  { code: "CY", dial: "+357", flag: "🇨🇾", name: "Cyprus" },
  { code: "CZ", dial: "+420", flag: "🇨🇿", name: "Czech Republic" },
  { code: "DK", dial: "+45", flag: "🇩🇰", name: "Denmark" },
  { code: "DJ", dial: "+253", flag: "🇩🇯", name: "Djibouti" },
  { code: "DM", dial: "+1767", flag: "🇩🇲", name: "Dominica" },
  { code: "DO", dial: "+1809", flag: "🇩🇴", name: "Dominican Republic" },
  { code: "EC", dial: "+593", flag: "🇪🇨", name: "Ecuador" },
  { code: "EG", dial: "+20", flag: "🇪🇬", name: "Egypt" },
  { code: "SV", dial: "+503", flag: "🇸🇻", name: "El Salvador" },
  { code: "GQ", dial: "+240", flag: "🇬🇶", name: "Equatorial Guinea" },
  { code: "ER", dial: "+291", flag: "🇪🇷", name: "Eritrea" },
  { code: "EE", dial: "+372", flag: "🇪🇪", name: "Estonia" },
  { code: "SZ", dial: "+268", flag: "🇸🇿", name: "Eswatini" },
  { code: "ET", dial: "+251", flag: "🇪🇹", name: "Ethiopia" },
  { code: "FJ", dial: "+679", flag: "🇫🇯", name: "Fiji" },
  { code: "FI", dial: "+358", flag: "🇫🇮", name: "Finland" },
  { code: "FR", dial: "+33", flag: "🇫🇷", name: "France" },
  { code: "GA", dial: "+241", flag: "🇬🇦", name: "Gabon" },
  { code: "GM", dial: "+220", flag: "🇬🇲", name: "Gambia" },
  { code: "GE", dial: "+995", flag: "🇬🇪", name: "Georgia" },
  { code: "DE", dial: "+49", flag: "🇩🇪", name: "Germany" },
  { code: "GH", dial: "+233", flag: "🇬🇭", name: "Ghana" },
  { code: "GR", dial: "+30", flag: "🇬🇷", name: "Greece" },
  { code: "GD", dial: "+1473", flag: "🇬🇩", name: "Grenada" },
  { code: "GT", dial: "+502", flag: "🇬🇹", name: "Guatemala" },
  { code: "GN", dial: "+224", flag: "🇬🇳", name: "Guinea" },
  { code: "GW", dial: "+245", flag: "🇬🇼", name: "Guinea-Bissau" },
  { code: "GY", dial: "+592", flag: "🇬🇾", name: "Guyana" },
  { code: "HT", dial: "+509", flag: "🇭🇹", name: "Haiti" },
  { code: "HN", dial: "+504", flag: "🇭🇳", name: "Honduras" },
  { code: "HK", dial: "+852", flag: "🇭🇰", name: "Hong Kong" },
  { code: "HU", dial: "+36", flag: "🇭🇺", name: "Hungary" },
  { code: "IS", dial: "+354", flag: "🇮🇸", name: "Iceland" },
  { code: "IN", dial: "+91", flag: "🇮🇳", name: "India" },
  { code: "ID", dial: "+62", flag: "🇮🇩", name: "Indonesia" },
  { code: "IR", dial: "+98", flag: "🇮🇷", name: "Iran" },
  { code: "IQ", dial: "+964", flag: "🇮🇶", name: "Iraq" },
  { code: "IE", dial: "+353", flag: "🇮🇪", name: "Ireland" },
  { code: "IL", dial: "+972", flag: "🇮🇱", name: "Israel" },
  { code: "IT", dial: "+39", flag: "🇮🇹", name: "Italy" },
  { code: "JM", dial: "+1876", flag: "🇯🇲", name: "Jamaica" },
  { code: "JP", dial: "+81", flag: "🇯🇵", name: "Japan" },
  { code: "JO", dial: "+962", flag: "🇯🇴", name: "Jordan" },
  { code: "KZ", dial: "+7", flag: "🇰🇿", name: "Kazakhstan" },
  { code: "KE", dial: "+254", flag: "🇰🇪", name: "Kenya" },
  { code: "KI", dial: "+686", flag: "🇰🇮", name: "Kiribati" },
  { code: "KW", dial: "+965", flag: "🇰🇼", name: "Kuwait" },
  { code: "KG", dial: "+996", flag: "🇰🇬", name: "Kyrgyzstan" },
  { code: "LA", dial: "+856", flag: "🇱🇦", name: "Laos" },
  { code: "LV", dial: "+371", flag: "🇱🇻", name: "Latvia" },
  { code: "LB", dial: "+961", flag: "🇱🇧", name: "Lebanon" },
  { code: "LS", dial: "+266", flag: "🇱🇸", name: "Lesotho" },
  { code: "LR", dial: "+231", flag: "🇱🇷", name: "Liberia" },
  { code: "LY", dial: "+218", flag: "🇱🇾", name: "Libya" },
  { code: "LI", dial: "+423", flag: "🇱🇮", name: "Liechtenstein" },
  { code: "LT", dial: "+370", flag: "🇱🇹", name: "Lithuania" },
  { code: "LU", dial: "+352", flag: "🇱🇺", name: "Luxembourg" },
  { code: "MO", dial: "+853", flag: "🇲🇴", name: "Macau" },
  { code: "MG", dial: "+261", flag: "🇲🇬", name: "Madagascar" },
  { code: "MW", dial: "+265", flag: "🇲🇼", name: "Malawi" },
  { code: "MY", dial: "+60", flag: "🇲🇾", name: "Malaysia" },
  { code: "MV", dial: "+960", flag: "🇲🇻", name: "Maldives" },
  { code: "ML", dial: "+223", flag: "🇲🇱", name: "Mali" },
  { code: "MT", dial: "+356", flag: "🇲🇹", name: "Malta" },
  { code: "MH", dial: "+692", flag: "🇲🇭", name: "Marshall Islands" },
  { code: "MR", dial: "+222", flag: "🇲🇷", name: "Mauritania" },
  { code: "MU", dial: "+230", flag: "🇲🇺", name: "Mauritius" },
  { code: "MX", dial: "+52", flag: "🇲🇽", name: "Mexico" },
  { code: "FM", dial: "+691", flag: "🇫🇲", name: "Micronesia" },
  { code: "MD", dial: "+373", flag: "🇲🇩", name: "Moldova" },
  { code: "MC", dial: "+377", flag: "🇲🇨", name: "Monaco" },
  { code: "MN", dial: "+976", flag: "🇲🇳", name: "Mongolia" },
  { code: "ME", dial: "+382", flag: "🇲🇪", name: "Montenegro" },
  { code: "MA", dial: "+212", flag: "🇲🇦", name: "Morocco" },
  { code: "MZ", dial: "+258", flag: "🇲🇿", name: "Mozambique" },
  { code: "MM", dial: "+95", flag: "🇲🇲", name: "Myanmar" },
  { code: "NA", dial: "+264", flag: "🇳🇦", name: "Namibia" },
  { code: "NR", dial: "+674", flag: "🇳🇷", name: "Nauru" },
  { code: "NP", dial: "+977", flag: "🇳🇵", name: "Nepal" },
  { code: "NL", dial: "+31", flag: "🇳🇱", name: "Netherlands" },
  { code: "NZ", dial: "+64", flag: "🇳🇿", name: "New Zealand" },
  { code: "NI", dial: "+505", flag: "🇳🇮", name: "Nicaragua" },
  { code: "NE", dial: "+227", flag: "🇳🇪", name: "Niger" },
  { code: "NG", dial: "+234", flag: "🇳🇬", name: "Nigeria" },
  { code: "KP", dial: "+850", flag: "🇰🇵", name: "North Korea" },
  { code: "MK", dial: "+389", flag: "🇲🇰", name: "North Macedonia" },
  { code: "NO", dial: "+47", flag: "🇳🇴", name: "Norway" },
  { code: "OM", dial: "+968", flag: "🇴🇲", name: "Oman" },
  { code: "PK", dial: "+92", flag: "🇵🇰", name: "Pakistan" },
  { code: "PW", dial: "+680", flag: "🇵🇼", name: "Palau" },
  { code: "PS", dial: "+970", flag: "🇵🇸", name: "Palestine" },
  { code: "PA", dial: "+507", flag: "🇵🇦", name: "Panama" },
  { code: "PG", dial: "+675", flag: "🇵🇬", name: "Papua New Guinea" },
  { code: "PY", dial: "+595", flag: "🇵🇾", name: "Paraguay" },
  { code: "PE", dial: "+51", flag: "🇵🇪", name: "Peru" },
  { code: "PH", dial: "+63", flag: "🇵🇭", name: "Philippines" },
  { code: "PL", dial: "+48", flag: "🇵🇱", name: "Poland" },
  { code: "PT", dial: "+351", flag: "🇵🇹", name: "Portugal" },
  { code: "PR", dial: "+1787", flag: "🇵🇷", name: "Puerto Rico" },
  { code: "QA", dial: "+974", flag: "🇶🇦", name: "Qatar" },
  { code: "RO", dial: "+40", flag: "🇷🇴", name: "Romania" },
  { code: "RU", dial: "+7", flag: "🇷🇺", name: "Russia" },
  { code: "RW", dial: "+250", flag: "🇷🇼", name: "Rwanda" },
  { code: "KN", dial: "+1869", flag: "🇰🇳", name: "Saint Kitts and Nevis" },
  { code: "LC", dial: "+1758", flag: "🇱🇨", name: "Saint Lucia" },
  { code: "VC", dial: "+1784", flag: "🇻🇨", name: "Saint Vincent" },
  { code: "WS", dial: "+685", flag: "🇼🇸", name: "Samoa" },
  { code: "SM", dial: "+378", flag: "🇸🇲", name: "San Marino" },
  { code: "ST", dial: "+239", flag: "🇸🇹", name: "São Tomé and Príncipe" },
  { code: "SA", dial: "+966", flag: "🇸🇦", name: "Saudi Arabia" },
  { code: "SN", dial: "+221", flag: "🇸🇳", name: "Senegal" },
  { code: "RS", dial: "+381", flag: "🇷🇸", name: "Serbia" },
  { code: "SC", dial: "+248", flag: "🇸🇨", name: "Seychelles" },
  { code: "SL", dial: "+232", flag: "🇸🇱", name: "Sierra Leone" },
  { code: "SG", dial: "+65", flag: "🇸🇬", name: "Singapore" },
  { code: "SK", dial: "+421", flag: "🇸🇰", name: "Slovakia" },
  { code: "SI", dial: "+386", flag: "🇸🇮", name: "Slovenia" },
  { code: "SB", dial: "+677", flag: "🇸🇧", name: "Solomon Islands" },
  { code: "SO", dial: "+252", flag: "🇸🇴", name: "Somalia" },
  { code: "ZA", dial: "+27", flag: "🇿🇦", name: "South Africa" },
  { code: "KR", dial: "+82", flag: "🇰🇷", name: "South Korea" },
  { code: "SS", dial: "+211", flag: "🇸🇸", name: "South Sudan" },
  { code: "ES", dial: "+34", flag: "🇪🇸", name: "Spain" },
  { code: "LK", dial: "+94", flag: "🇱🇰", name: "Sri Lanka" },
  { code: "SD", dial: "+249", flag: "🇸🇩", name: "Sudan" },
  { code: "SR", dial: "+597", flag: "🇸🇷", name: "Suriname" },
  { code: "SE", dial: "+46", flag: "🇸🇪", name: "Sweden" },
  { code: "CH", dial: "+41", flag: "🇨🇭", name: "Switzerland" },
  { code: "SY", dial: "+963", flag: "🇸🇾", name: "Syria" },
  { code: "TW", dial: "+886", flag: "🇹🇼", name: "Taiwan" },
  { code: "TJ", dial: "+992", flag: "🇹🇯", name: "Tajikistan" },
  { code: "TZ", dial: "+255", flag: "🇹🇿", name: "Tanzania" },
  { code: "TH", dial: "+66", flag: "🇹🇭", name: "Thailand" },
  { code: "TL", dial: "+670", flag: "🇹🇱", name: "Timor-Leste" },
  { code: "TG", dial: "+228", flag: "🇹🇬", name: "Togo" },
  { code: "TO", dial: "+676", flag: "🇹🇴", name: "Tonga" },
  { code: "TT", dial: "+1868", flag: "🇹🇹", name: "Trinidad and Tobago" },
  { code: "TN", dial: "+216", flag: "🇹🇳", name: "Tunisia" },
  { code: "TR", dial: "+90", flag: "🇹🇷", name: "Turkey" },
  { code: "TM", dial: "+993", flag: "🇹🇲", name: "Turkmenistan" },
  { code: "TV", dial: "+688", flag: "🇹🇻", name: "Tuvalu" },
  { code: "UG", dial: "+256", flag: "🇺🇬", name: "Uganda" },
  { code: "UA", dial: "+380", flag: "🇺🇦", name: "Ukraine" },
  { code: "AE", dial: "+971", flag: "🇦🇪", name: "United Arab Emirates" },
  { code: "GB", dial: "+44", flag: "🇬🇧", name: "United Kingdom" },
  { code: "US", dial: "+1", flag: "🇺🇸", name: "United States" },
  { code: "UY", dial: "+598", flag: "🇺🇾", name: "Uruguay" },
  { code: "UZ", dial: "+998", flag: "🇺🇿", name: "Uzbekistan" },
  { code: "VU", dial: "+678", flag: "🇻🇺", name: "Vanuatu" },
  { code: "VA", dial: "+379", flag: "🇻🇦", name: "Vatican City" },
  { code: "VE", dial: "+58", flag: "🇻🇪", name: "Venezuela" },
  { code: "VN", dial: "+84", flag: "🇻🇳", name: "Vietnam" },
  { code: "YE", dial: "+967", flag: "🇾🇪", name: "Yemen" },
  { code: "ZM", dial: "+260", flag: "🇿🇲", name: "Zambia" },
  { code: "ZW", dial: "+263", flag: "🇿🇼", name: "Zimbabwe" },
];

// Office locations float to the top of the list so they're easiest to find.
const PRIORITY = ["IN", "US", "GB", "HK"];
const COUNTRY_CODES: Country[] = [
  ...PRIORITY.map((p) => RAW_COUNTRIES.find((c) => c.code === p)!).filter(Boolean),
  ...RAW_COUNTRIES.filter((c) => !PRIORITY.includes(c.code)).sort((a, b) =>
    a.name.localeCompare(b.name),
  ),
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
  const [ccOpen, setCcOpen] = useState(false);
  const [ccQuery, setCcQuery] = useState("");
  const ccRef = useRef<HTMLDivElement>(null);
  const ccSearchRef = useRef<HTMLInputElement>(null);

  const selectedCountry = useMemo(
    () => COUNTRY_CODES.find((c) => c.dial === dialCode) || COUNTRY_CODES[0],
    [dialCode],
  );

  const filteredCountries = useMemo(() => {
    const q = ccQuery.trim().toLowerCase();
    if (!q) return COUNTRY_CODES;
    return COUNTRY_CODES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dial.includes(q) ||
        c.code.toLowerCase().includes(q),
    );
  }, [ccQuery]);

  // Close the country dropdown on outside click or Escape, and autofocus
  // the search input when it opens for fast keyboard-first selection.
  useEffect(() => {
    if (!ccOpen) return;
    function onDown(e: MouseEvent) {
      if (ccRef.current && !ccRef.current.contains(e.target as Node)) {
        setCcOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setCcOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    const t = setTimeout(() => ccSearchRef.current?.focus(), 30);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [ccOpen]);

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

  // NOTE: overflow-hidden is intentionally NOT on the wrapper so the country
  // combobox dropdown can extend past the form edge if needed. Decorative
  // ornaments live inside their own overflow-clipped layer below.
  const wrapper =
    variant === "panel"
      ? "relative rounded-3xl border border-white/15 bg-white/5 p-8 text-white shadow-2xl shadow-fuchsia-500/10 backdrop-blur-xl gradient-border"
      : "relative rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none gradient-border";

  const ornament =
    variant === "panel" ? (
      <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
        <span className="absolute -right-16 -top-16 block h-48 w-48 rounded-full bg-gradient-to-br from-fuchsia-500/30 to-transparent blur-3xl" />
        <span className="absolute -left-12 bottom-0 block h-40 w-40 rounded-full bg-gradient-to-tr from-cyan-500/25 to-transparent blur-3xl" />
        <span className="absolute inset-x-0 top-0 block h-px animate-line-shimmer" />
      </span>
    ) : (
      <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
        <span className="absolute -right-12 -top-12 block h-36 w-36 rounded-full bg-gradient-to-br from-fuchsia-500/15 to-cyan-500/15 opacity-70 blur-3xl" />
      </span>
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
      <div className="grid gap-4 md:grid-cols-2">
        <Field uid={uid} label="Full name" name="name" required inputCls={inputCls} labelCls={labelCls} error={errors.name} />
        <Field uid={uid} label="Email" name="email" type="email" required inputCls={inputCls} labelCls={labelCls} error={errors.email} />
        <div>
          <label htmlFor={`${uid}-phone`} className={labelCls}>
            Phone / WhatsApp <span aria-hidden="true">*</span>
          </label>
          <div className="flex gap-2">
            <div ref={ccRef} className="relative w-24 flex-shrink-0 sm:w-28">
              {/* Hidden field so the FormData still carries the selected dial code */}
              <input type="hidden" name="country_code" value={dialCode} />
              <button
                type="button"
                onClick={() => setCcOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={ccOpen}
                aria-label={`Country dial code, selected ${selectedCountry.name} ${selectedCountry.dial}`}
                className={`${inputCls} flex w-full items-center justify-between gap-1 px-2 text-left`}
              >
                <span className="flex items-center gap-1.5 truncate">
                  <span aria-hidden className="text-base leading-none">{selectedCountry.flag}</span>
                  <span className="text-sm font-medium">{selectedCountry.dial}</span>
                </span>
                <ChevronDown
                  aria-hidden
                  className={`h-3.5 w-3.5 flex-shrink-0 opacity-60 transition ${ccOpen ? "rotate-180" : ""}`}
                />
              </button>
              {ccOpen && (
                <div
                  role="listbox"
                  aria-label="Select country"
                  className={`absolute left-0 z-30 mt-1 w-64 max-w-[calc(100vw-3rem)] overflow-hidden rounded-xl border shadow-2xl sm:w-72 ${
                    variant === "panel"
                      ? "border-white/20 bg-slate-950/95 text-white backdrop-blur-xl"
                      : "border-slate-200 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  }`}
                >
                  <div className={`flex items-center gap-2 border-b px-3 py-2 ${
                    variant === "panel" ? "border-white/10" : "border-slate-200 dark:border-slate-800"
                  }`}>
                    <Search aria-hidden className="h-3.5 w-3.5 flex-shrink-0 opacity-60" />
                    <input
                      ref={ccSearchRef}
                      type="text"
                      value={ccQuery}
                      onChange={(e) => setCcQuery(e.target.value)}
                      placeholder="Search country or code…"
                      aria-label="Search country"
                      className={`w-full bg-transparent text-sm outline-none placeholder:opacity-60 ${
                        variant === "panel" ? "text-white" : "text-slate-900 dark:text-white"
                      }`}
                    />
                  </div>
                  <ul
                    className="max-h-[22rem] overflow-y-auto py-1"
                    style={{ scrollbarGutter: "stable" }}
                  >
                    {filteredCountries.length === 0 ? (
                      <li className={`px-3 py-3 text-center text-xs ${
                        variant === "panel" ? "text-white/60" : "text-slate-500"
                      }`}>
                        No matches
                      </li>
                    ) : (
                      filteredCountries.map((c) => {
                        const active = c.dial === dialCode;
                        return (
                          <li key={c.code}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={active}
                              onClick={() => {
                                setDialCode(c.dial);
                                setCcOpen(false);
                                setCcQuery("");
                              }}
                              className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition ${
                                active
                                  ? variant === "panel"
                                    ? "bg-fuchsia-500/20 text-white"
                                    : "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-200"
                                  : variant === "panel"
                                    ? "hover:bg-white/10"
                                    : "hover:bg-slate-100 dark:hover:bg-slate-800"
                              }`}
                            >
                              <span aria-hidden className="text-base leading-none">{c.flag}</span>
                              <span className="flex-1 truncate">{c.name}</span>
                              <span className={`text-xs tabular-nums ${
                                variant === "panel" ? "text-cyan-300" : "text-slate-500 dark:text-cyan-300"
                              }`}>
                                {c.dial}
                              </span>
                            </button>
                          </li>
                        );
                      })
                    )}
                  </ul>
                </div>
              )}
            </div>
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
          className="glow-btn relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/30 transition hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-fuchsia-500/40 disabled:opacity-60 disabled:hover:translate-y-0 sm:w-auto"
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
              ? "w-full rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 sm:w-auto"
              : "w-full rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 sm:w-auto"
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
