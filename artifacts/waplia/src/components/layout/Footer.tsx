import { Link } from "wouter";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { offices } from "@/data/offices";
import { Github, Twitter, Linkedin, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-card border-t pt-20 pb-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg leading-none">W</span>
              </div>
              <span className="font-bold text-xl tracking-tight">Waplia.</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm">
              We engineer world-class digital products for ambitious companies. From mobile apps to enterprise cloud architectures.
            </p>
            <div className="flex gap-4">
              <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" aria-label="Waplia on Twitter" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="Waplia on LinkedIn" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://github.com/" target="_blank" rel="noopener noreferrer" aria-label="Waplia on GitHub" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-6">Services</h4>
            <ul className="space-y-4">
              {services.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {service.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                  View all <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/hire-developers" className="text-sm text-muted-foreground hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="/blog" className="text-sm text-muted-foreground hover:text-primary transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-semibold text-foreground mb-6">Global Offices</h4>
            <div className="grid grid-cols-2 gap-4">
              {offices.map((office) => (
                <div key={office.id}>
                  <div className="font-medium text-sm text-foreground mb-1">{office.city}</div>
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    {office.addressLine1}<br />
                    {office.addressLine2}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 pt-8 border-t border-border">
              <h4 className="font-semibold text-sm text-foreground mb-4">Stay updated</h4>
              <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); alert("Subscribed!"); }}>
                <label htmlFor="footer-newsletter-email" className="sr-only">Email address</label>
                <input 
                  id="footer-newsletter-email"
                  type="email" 
                  placeholder="Enter your email" 
                  aria-label="Email address"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  required 
                />
                <Button type="submit" size="sm">Subscribe</Button>
              </form>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Waplia Digital Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
