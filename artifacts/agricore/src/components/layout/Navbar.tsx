import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Awards", href: "/awards" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolled]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setMobileMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const isHome = location === "/" || location === import.meta.env.BASE_URL || location === import.meta.env.BASE_URL + "/";

  const isNavyNav = scrolled || !isHome;
  const navbarBg = isNavyNav
    ? "bg-[rgba(26,61,102,0.88)] backdrop-blur-md shadow-sm"
    : "bg-transparent";
  const textColor = "text-white";
  const logoColor = "text-white";

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navbarBg}`}
    >
      <div className="container mx-auto w-full max-w-[100%] px-4 sm:px-5 md:px-6">
        <div className="flex h-20 w-full min-w-0 items-center justify-between gap-3 sm:gap-4">
          <Link href="/" className="shrink-0 min-w-0">
            <div className="flex cursor-pointer items-center gap-2 sm:gap-3" data-testid="link-home-logo">
              <img
                src="/agricore-logo.png"
                alt="AGRICORE Real Estates Pvt Ltd"
                className="h-16 w-16 shrink-0 object-contain rounded-md"
              />
              <div className="flex min-w-0 flex-col">
                <span className={`font-serif text-lg font-bold leading-tight tracking-tight ${logoColor}`}>
                  AGRICORE
                </span>
                <span className={`text-[0.6rem] font-medium uppercase tracking-widest ${isNavyNav ? "text-white/80" : "text-white/80"}`}>
                  Real Estates Pvt Ltd
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop / large-tablet Nav */}
          <nav className="hidden min-w-0 flex-1 items-center justify-end gap-4 lg:gap-6 xl:gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="shrink-0">
                <span
                  data-testid={`link-nav-${link.name.toLowerCase()}`}
                  className={`cursor-pointer whitespace-nowrap text-sm font-medium transition-all duration-300 ease-out hover:text-secondary ${
                    location === link.href || location === import.meta.env.BASE_URL + link.href
                      ? "font-semibold text-secondary"
                      : textColor
                  }`}
                >
                  {link.name}
                </span>
              </Link>
            ))}
            <Link href="/contact" className="shrink-0">
              <Button
                variant="default"
                className="bg-primary text-white hover:bg-[#264d7a] transition-all duration-300 ease-out hover:scale-[1.02]"
                data-testid="button-nav-contact"
              >
                Get in Touch
              </Button>
            </Link>
          </nav>

          {/* Mobile & tablet menu toggle */}
          <button
            type="button"
            className={`shrink-0 rounded-md p-2 lg:hidden ${textColor}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile & tablet Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-border bg-white lg:hidden overflow-hidden"
          >
            <div className="container mx-auto flex max-w-[100%] flex-col gap-1 px-4 py-4 sm:px-5 md:px-6">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href}>
                  <span
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid={`link-mobile-nav-${link.name.toLowerCase()}`}
                    className={`block py-2.5 text-base font-medium transition-all duration-300 ease-out hover:text-secondary ${
                      location === link.href || location === import.meta.env.BASE_URL + link.href
                        ? "font-bold text-secondary"
                        : "text-foreground"
                    }`}
                  >
                    {link.name}
                  </span>
                </Link>
              ))}
              <div className="pt-2">
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full sm:w-auto" variant="default" data-testid="button-mobile-nav-contact">
                    Get in Touch
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
