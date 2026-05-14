import { Link } from "wouter";
import { Mail, Phone, MapPin } from "lucide-react";
import { COMPANY } from "@/data/companyInfo";
import { SERVICE_GROUPS, INDUSTRIES, HIRE_DEVELOPERS, TRENDING_SOLUTIONS } from "@/data/canonical";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-fuchsia-500 to-cyan-400 text-base font-bold text-white">
                W
              </div>
              <div>
                <div className="text-base font-bold text-white">{COMPANY.legalName}</div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500">{COMPANY.tagline}</div>
              </div>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400">{COMPANY.description}</p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-cyan-400" />
                <span>{COMPANY.address.full}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-cyan-400" />
                <div className="space-x-3">
                  {COMPANY.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-white">
                      {p}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-cyan-400" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-white">
                  {COMPANY.email}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-3 text-sm">
              <a href={COMPANY.social.facebook} target="_blank" rel="noreferrer" className="hover:text-white">
                Facebook
              </a>
              <span className="text-slate-700">·</span>
              <a href={COMPANY.social.instagram} target="_blank" rel="noreferrer" className="hover:text-white">
                Instagram
              </a>
              <span className="text-slate-700">·</span>
              <a href={COMPANY.social.pinterest} target="_blank" rel="noreferrer" className="hover:text-white">
                Pinterest
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">Services</h4>
            {SERVICE_GROUPS.map((g) => (
              <div key={g.group} className="mb-4">
                <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  {g.group}
                </div>
                <ul className="space-y-1 text-sm">
                  {g.items.map((it) => (
                    <li key={it.slug}>
                      <Link href={`/services/${it.slug}`} className="hover:text-white">
                        {it.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">Industries</h4>
            <ul className="space-y-1 text-sm">
              {INDUSTRIES.map((it) => (
                <li key={it.slug}>
                  <Link href={`/industries/${it.slug}`} className="hover:text-white">
                    {it.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="mb-4 mt-8 text-xs font-bold uppercase tracking-wider text-white">Hire Developers</h4>
            <ul className="space-y-1 text-sm">
              {HIRE_DEVELOPERS.map((it) => (
                <li key={it.slug}>
                  <Link href={`/hire/${it.slug}`} className="hover:text-white">
                    {it.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white">Trending Solutions</h4>
            <ul className="space-y-1 text-sm">
              {TRENDING_SOLUTIONS.map((it) => (
                <li key={it.slug}>
                  <Link href={`/trending-solutions/${it.slug}`} className="hover:text-white">
                    {it.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
          </p>
          <p>Operating in {COMPANY.regions.join(" · ")} — serving {COMPANY.countriesServed}+ countries.</p>
        </div>
      </div>
    </footer>
  );
}
