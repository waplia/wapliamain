import { Link } from "wouter";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { offices } from "@/data/offices";
import { Github, Twitter, Linkedin, ArrowRight, ShieldCheck } from "lucide-react";
import { NewsletterForm } from "@/components/primitives/NewsletterForm";

export function Footer() {
  return (
    <footer className="bg-card border-t relative overflow-hidden">
      {/* Animated Wave Divider */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-purple-500 to-primary animate-shimmer" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        
        {/* Top Section - Newsletter & Certs */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 mb-20 border-b border-border/50 pb-16">
          <div className="max-w-xl">
            <h3 className="text-2xl font-bold mb-4">Engineering excellence delivered weekly.</h3>
            <p className="text-muted-foreground mb-6">Subscribe to our newsletter for insights on system architecture, AI implementation, and scaling engineering teams.</p>
            <NewsletterForm inputId="footer-newsletter-email" />
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full lg:w-auto">
            {["ISO 27001", "SOC2 Type II", "GDPR", "HIPAA Ready"].map(cert => (
              <div key={cert} className="flex flex-col items-center justify-center p-4 rounded-xl border bg-background/50 text-center">
                <ShieldCheck className="w-8 h-8 text-primary mb-2 opacity-80" />
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{cert}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          <div className="lg:col-span-4 space-y-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
                <span className="text-white font-bold text-xl leading-none">W</span>
              </div>
              <span className="font-bold text-2xl tracking-tight">Waplia.</span>
            </Link>
            <p className="text-muted-foreground text-base max-w-sm leading-relaxed">
              We engineer world-class digital products for ambitious companies. From mobile apps to enterprise cloud architectures.
            </p>
            <div className="flex gap-4">
              <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" aria-label="Waplia on Twitter" className="w-12 h-12 rounded-full bg-background border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all shadow-sm">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="Waplia on LinkedIn" className="w-12 h-12 rounded-full bg-background border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all shadow-sm">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://github.com/" target="_blank" rel="noopener noreferrer" aria-label="Waplia on GitHub" className="w-12 h-12 rounded-full bg-background border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all shadow-sm">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-bold text-foreground mb-6 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-4">
              {services.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="text-base text-muted-foreground hover:text-primary transition-colors font-medium">
                    {service.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-base font-bold text-primary hover:underline flex items-center gap-1 pt-2">
                  View all <ArrowRight className="w-4 h-4" />
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="lg:col-span-2">
            <h4 className="font-bold text-foreground mb-6 uppercase tracking-wider text-sm">Industries</h4>
            <ul className="space-y-4">
              {industries.slice(0, 5).map((ind) => (
                <li key={ind.slug}>
                  <Link href="/industries" className="text-base text-muted-foreground hover:text-primary transition-colors font-medium">
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-bold text-foreground mb-6 uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-base text-muted-foreground hover:text-primary transition-colors font-medium">About Us</Link></li>
              <li><Link href="/portfolio" className="text-base text-muted-foreground hover:text-primary transition-colors font-medium">Portfolio</Link></li>
              <li><Link href="/careers" className="text-base text-muted-foreground hover:text-primary transition-colors font-medium">Careers</Link></li>
              <li><Link href="/contact" className="text-base text-muted-foreground hover:text-primary transition-colors font-medium">Contact</Link></li>
              <li><Link href="/blog" className="text-base text-muted-foreground hover:text-primary transition-colors font-medium">Engineering Blog</Link></li>
              <li><Link href="/privacy-policy" className="text-base text-muted-foreground hover:text-primary transition-colors font-medium">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="text-base text-muted-foreground hover:text-primary transition-colors font-medium">Terms &amp; Conditions</Link></li>
              <li><Link href="/cookie-policy" className="text-base text-muted-foreground hover:text-primary transition-colors font-medium">Cookie Policy</Link></li>
            </ul>
          </div>
          
          <div className="lg:col-span-2">
            <h4 className="font-bold text-foreground mb-6 uppercase tracking-wider text-sm">Offices</h4>
            <ul className="space-y-5">
              {offices.slice(0, 3).map((office) => (
                <li key={office.id}>
                  <div className="font-bold text-foreground mb-1">{office.city}, {office.country}</div>
                  <div className="text-sm text-muted-foreground leading-relaxed">{office.addressLine1}<br/>{office.addressLine2}</div>
                  <div className="text-xs font-bold text-muted-foreground mt-1 uppercase tracking-wider">{office.timezone}</div>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium text-muted-foreground">
            © {new Date().getFullYear()} Waplia Digital Solutions. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Privacy</Link>
            <Link href="/terms-and-conditions" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Terms</Link>
            <Link href="/cookie-policy" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Cookies</Link>
            <a href="mailto:legal@waplia.com?subject=Legal%20inquiry" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Legal inquiries</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
