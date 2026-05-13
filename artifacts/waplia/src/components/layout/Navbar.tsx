import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, Moon, Sun, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { trendingSolutions } from "@/data/trendingSolutions";
import { motion, AnimatePresence } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const hireExpertise = [
  { slug: "web", label: "Web Developers", description: "Full-stack, frontend, backend." },
  { slug: "mobile", label: "Mobile Developers", description: "iOS, Android, React Native, Flutter." },
  { slug: "ai", label: "AI / ML Engineers", description: "RAG, agents, applied ML." },
  { slug: "design", label: "UI / UX Designers", description: "Product design and design systems." },
  { slug: "devops", label: "DevOps Engineers", description: "Cloud, Kubernetes, observability." },
  { slug: "qa", label: "QA Engineers", description: "Manual and automation testing." },
];

interface MegaMenuProps {
  label: string;
  href: string;
  isActive: boolean;
  featured: {
    title: string;
    desc: string;
    link: string;
    bgClass: string;
  };
  children: React.ReactNode;
}

function MegaMenu({ label, href, isActive, featured, children }: MegaMenuProps) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative group"
      aria-haspopup="true"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false); }}
    >
      <Link
        href={href}
        aria-expanded={open}
        className={`flex items-center gap-1.5 text-sm font-semibold transition-colors py-6 group-hover:text-foreground group-focus-within:text-foreground ${
          isActive ? "text-primary" : "text-foreground/80 hover:text-foreground"
        }`}
      >
        {label}
        <ChevronDown className="w-4 h-4 group-hover:rotate-180 group-focus-within:rotate-180 transition-transform duration-300" />
      </Link>
      
      <div className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-300 pt-2 z-50" role="menu">
        <div className="bg-card border border-border/50 rounded-2xl shadow-2xl shadow-black/5 overflow-hidden flex">
          <div className="flex-1 p-6 grid grid-cols-2 gap-x-4 gap-y-2">
            {children}
          </div>
          <div className={`w-1/3 p-8 ${featured.bgClass} flex flex-col justify-center relative overflow-hidden`}>
            <div className="absolute inset-0 bg-black/10 dark:bg-black/40 mix-blend-overlay"></div>
            <div className="relative z-10">
              <div className="text-xs font-bold uppercase tracking-wider text-white/80 mb-3">Featured</div>
              <h4 className="text-xl font-bold text-white mb-3 leading-snug">{featured.title}</h4>
              <p className="text-white/80 text-sm mb-6 leading-relaxed">{featured.desc}</p>
              <Link href={featured.link} className="inline-flex items-center gap-2 text-white font-medium hover:gap-3 transition-all text-sm bg-white/20 px-4 py-2 rounded-lg backdrop-blur-md">
                Learn more <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20);
      
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setScrollProgress((scrollY / windowHeight) * 100);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  // Check if current page is long enough to warrant a reading progress bar
  const showProgressBar = ["/", "/blog", "/services"].some(path => location === path || location.startsWith("/services/"));

  return (
    <>
      {showProgressBar && (
        <div className="fixed top-0 left-0 w-full h-1 z-[60] bg-transparent">
          <div className="h-full bg-primary transition-all duration-150 ease-out" style={{ width: `${scrollProgress}%` }} />
        </div>
      )}
      
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-border/50 shadow-sm"
            : "bg-background/0 border-transparent"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
                  <span className="text-white font-bold text-xl leading-none">W</span>
                </div>
                <span className="font-bold text-2xl tracking-tight">Waplia.</span>
              </Link>
            </div>

            <nav className="hidden lg:flex items-center gap-8">
              <MegaMenu 
                label="Services" 
                href="/services" 
                isActive={location.startsWith("/services")}
                featured={{
                  title: "End-to-End Product Engineering",
                  desc: "From ideation to scaled enterprise deployment. We build software that defines industries.",
                  link: "/services/software-product-development",
                  bgClass: "bg-emerald-600"
                }}
              >
                {services.slice(0, 6).map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors group"
                  >
                    <div className={`p-2 rounded-lg ${service.color} group-hover:scale-110 transition-transform`}>
                      <service.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-foreground mb-0.5">{service.name}</div>
                      <div className="text-xs text-muted-foreground line-clamp-1">{service.tagline}</div>
                    </div>
                  </Link>
                ))}
                <div className="col-span-2 pt-3 mt-1 border-t text-center">
                  <Link href="/services" className="text-sm font-bold text-primary hover:underline">
                    View all 8 engineering services &rarr;
                  </Link>
                </div>
              </MegaMenu>

              <MegaMenu 
                label="Industries" 
                href="/industries" 
                isActive={location === "/industries"}
                featured={{
                  title: "Healthcare & MedTech",
                  desc: "Secure, HIPAA-compliant platforms for modern patient care and telehealth.",
                  link: "/industries",
                  bgClass: "bg-rose-600"
                }}
              >
                {industries.slice(0, 6).map((ind) => (
                  <Link
                    key={ind.slug}
                    href="/industries"
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors group"
                  >
                    <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                      <ind.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-foreground mb-0.5">{ind.name}</div>
                      <div className="text-xs text-muted-foreground line-clamp-1">{ind.useCases.slice(0, 2).join(" · ")}</div>
                    </div>
                  </Link>
                ))}
                <div className="col-span-2 pt-3 mt-1 border-t text-center">
                  <Link href="/industries" className="text-sm font-bold text-primary hover:underline">
                    View all 12 supported industries &rarr;
                  </Link>
                </div>
              </MegaMenu>

              <MegaMenu 
                label="Trending" 
                href="/trending-solutions" 
                isActive={location === "/trending-solutions"}
                featured={{
                  title: "AI Agents & Copilots",
                  desc: "Autonomous workflow engines with reliable tool use and enterprise memory.",
                  link: "/trending-solutions",
                  bgClass: "bg-purple-600"
                }}
              >
                {trendingSolutions.slice(0, 6).map((s) => (
                  <Link
                    key={s.slug}
                    href="/trending-solutions"
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors group"
                  >
                    <div className={`p-2 rounded-lg ${s.color} group-hover:scale-110 transition-transform`}>
                      <s.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-foreground mb-0.5">{s.name}</div>
                      <div className="text-xs text-muted-foreground line-clamp-1">{s.tagline}</div>
                    </div>
                  </Link>
                ))}
                <div className="col-span-2 pt-3 mt-1 border-t text-center">
                  <Link href="/trending-solutions" className="text-sm font-bold text-primary hover:underline">
                    Explore all 2026 tech trends &rarr;
                  </Link>
                </div>
              </MegaMenu>

              <MegaMenu 
                label="Hire Developers" 
                href="/hire-developers" 
                isActive={location === "/hire-developers"}
                featured={{
                  title: "Scale Your Capacity",
                  desc: "Integrate verified senior engineers into your existing agile workflows within days.",
                  link: "/hire-developers",
                  bgClass: "bg-blue-600"
                }}
              >
                {hireExpertise.map((h) => (
                  <Link
                    key={h.slug}
                    href="/hire-developers"
                    className="flex flex-col gap-1 p-3 rounded-xl hover:bg-muted/50 transition-colors group"
                  >
                    <div className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{h.label}</div>
                    <div className="text-xs text-muted-foreground line-clamp-1">{h.description}</div>
                  </Link>
                ))}
                <div className="col-span-2 pt-3 mt-1 border-t text-center">
                  <Link href="/hire-developers" className="text-sm font-bold text-primary hover:underline">
                    Talk to our talent team &rarr;
                  </Link>
                </div>
              </MegaMenu>

              <Link
                href="/portfolio"
                className={`text-sm font-semibold transition-colors ${
                  location.startsWith("/portfolio") ? "text-primary" : "text-foreground/80 hover:text-foreground"
                }`}
              >
                Portfolio
              </Link>
              <Link
                href="/about"
                className={`text-sm font-semibold transition-colors ${
                  location === "/about" ? "text-primary" : "text-foreground/80 hover:text-foreground"
                }`}
              >
                About
              </Link>
              <Link
                href="/blog"
                className={`text-sm font-semibold transition-colors ${
                  location.startsWith("/blog") ? "text-primary" : "text-foreground/80 hover:text-foreground"
                }`}
              >
                Blog
              </Link>
            </nav>

            <div className="hidden lg:flex items-center gap-5">
              <button
                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                className="relative p-2.5 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                aria-label="Toggle theme"
              >
                <Sun className="w-5 h-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              </button>
              <Link href="/contact">
                <Button className="rounded-full px-6 font-bold">Start Building</Button>
              </Link>
            </div>

            <div className="lg:hidden flex items-center gap-4">
              <button
                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                className="p-2 text-muted-foreground"
                aria-label="Toggle theme"
              >
                {resolvedTheme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                className="text-foreground p-2"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden absolute top-full left-0 w-full bg-background border-b shadow-2xl overflow-hidden z-40"
            >
              <nav className="flex flex-col p-4 max-h-[calc(100vh-5rem)] overflow-y-auto">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="services" className="border-b">
                    <AccordionTrigger className="text-lg font-bold py-4 hover:no-underline">Services</AccordionTrigger>
                    <AccordionContent className="pb-4">
                      <div className="flex flex-col gap-1 pl-2">
                        {services.map((s) => (
                          <Link key={s.slug} href={`/services/${s.slug}`} onClick={closeMenu} className="py-2 text-base text-muted-foreground hover:text-primary transition-colors">
                            {s.name}
                          </Link>
                        ))}
                        <Link href="/services" onClick={closeMenu} className="py-2 mt-2 text-sm font-bold text-primary border-t pt-3">
                          View all services &rarr;
                        </Link>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="industries" className="border-b">
                    <AccordionTrigger className="text-lg font-bold py-4 hover:no-underline">Industries</AccordionTrigger>
                    <AccordionContent className="pb-4">
                      <div className="flex flex-col gap-1 pl-2">
                        {industries.map((ind) => (
                          <Link key={ind.slug} href="/industries" onClick={closeMenu} className="py-2 text-base text-muted-foreground hover:text-primary transition-colors">
                            {ind.name}
                          </Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="trending" className="border-b">
                    <AccordionTrigger className="text-lg font-bold py-4 hover:no-underline">Trending Solutions</AccordionTrigger>
                    <AccordionContent className="pb-4">
                      <div className="flex flex-col gap-1 pl-2">
                        {trendingSolutions.slice(0, 8).map((t) => (
                          <Link key={t.slug} href="/trending-solutions" onClick={closeMenu} className="py-2 text-base text-muted-foreground hover:text-primary transition-colors">
                            {t.name}
                          </Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="hire" className="border-b">
                    <AccordionTrigger className="text-lg font-bold py-4 hover:no-underline">Hire Developers</AccordionTrigger>
                    <AccordionContent className="pb-4">
                      <div className="flex flex-col gap-1 pl-2">
                        {hireExpertise.map((h) => (
                          <Link key={h.slug} href="/hire-developers" onClick={closeMenu} className="py-2 text-base text-muted-foreground hover:text-primary transition-colors">
                            {h.label}
                          </Link>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <Link href="/portfolio" onClick={closeMenu} className="text-lg font-bold py-4 border-b flex justify-between items-center">
                  Portfolio <ArrowRight className="w-5 h-5 text-muted-foreground" />
                </Link>
                <Link href="/about" onClick={closeMenu} className="text-lg font-bold py-4 border-b flex justify-between items-center">
                  About <ArrowRight className="w-5 h-5 text-muted-foreground" />
                </Link>
                <Link href="/blog" onClick={closeMenu} className="text-lg font-bold py-4 border-b flex justify-between items-center">
                  Blog <ArrowRight className="w-5 h-5 text-muted-foreground" />
                </Link>
                <Link href="/careers" onClick={closeMenu} className="text-lg font-bold py-4 border-b flex justify-between items-center">
                  Careers <ArrowRight className="w-5 h-5 text-muted-foreground" />
                </Link>
                <Link href="/contact" onClick={closeMenu} className="text-lg font-bold py-4 border-b flex justify-between items-center">
                  Contact <ArrowRight className="w-5 h-5 text-muted-foreground" />
                </Link>

                <div className="pt-6">
                  <Link href="/contact" onClick={closeMenu}>
                    <Button className="w-full h-14 text-lg rounded-xl">Start a Project</Button>
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
