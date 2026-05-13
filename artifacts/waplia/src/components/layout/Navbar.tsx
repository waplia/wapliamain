import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { services } from "@/data/services";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-border"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg leading-none">W</span>
              </div>
              <span className="font-bold text-xl tracking-tight">Waplia.</span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2">
                Services <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform" />
              </button>
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pt-4">
                <div className="bg-popover border rounded-xl shadow-xl p-4 grid grid-cols-2 gap-2">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
                    >
                      <div className={`p-2 rounded-md ${service.color}`}>
                        <service.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-foreground">{service.name}</div>
                        <div className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{service.tagline}</div>
                      </div>
                    </Link>
                  ))}
                  <div className="col-span-2 pt-2 mt-2 border-t text-center">
                    <Link href="/services" className="text-sm font-medium text-primary hover:underline">
                      View all services &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link href="/industries" className={`text-sm font-medium transition-colors ${location === "/industries" ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              Industries
            </Link>
            <Link href="/hire-developers" className={`text-sm font-medium transition-colors ${location === "/hire-developers" ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              Hire Developers
            </Link>
            <Link href="/about" className={`text-sm font-medium transition-colors ${location === "/about" ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              About
            </Link>
            <Link href="/blog" className={`text-sm font-medium transition-colors ${location === "/blog" ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              Blog
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="relative p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              aria-label="Toggle theme"
            >
              <Sun className="w-5 h-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </button>
            <Link href="/contact">
              <Button>Get a Quote</Button>
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-4">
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

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b shadow-lg max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav className="flex flex-col p-4 gap-4">
            <div className="font-medium text-sm text-muted-foreground uppercase tracking-wider mb-2">Navigation</div>
            <Link href="/services" onClick={closeMenu} className="text-lg font-medium">Services</Link>
            <Link href="/industries" onClick={closeMenu} className="text-lg font-medium">Industries</Link>
            <Link href="/hire-developers" onClick={closeMenu} className="text-lg font-medium">Hire Developers</Link>
            <Link href="/about" onClick={closeMenu} className="text-lg font-medium">About</Link>
            <Link href="/blog" onClick={closeMenu} className="text-lg font-medium">Blog</Link>
            
            <div className="border-t my-2 pt-4">
              <Link href="/contact" onClick={closeMenu}>
                <Button className="w-full">Get a Quote</Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
