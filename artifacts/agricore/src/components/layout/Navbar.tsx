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

  const isHome = location === "/" || location === import.meta.env.BASE_URL || location === import.meta.env.BASE_URL + "/";

  const navbarBg = scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : isHome ? "bg-transparent" : "bg-white/95 backdrop-blur-md shadow-sm";
  const textColor = scrolled || !isHome ? "text-foreground" : "text-white";
  const logoColor = scrolled || !isHome ? "text-primary" : "text-white";

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navbarBg}`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer" data-testid="link-home-logo">
              <img
                src="/agricore-logo.jpeg"
                alt="AGRICORE Real Estates Pvt Ltd"
                className="h-16 w-16 object-contain rounded-md"
              />
              <div className="flex flex-col">
                <span className={`font-serif font-bold text-lg leading-tight tracking-tight ${scrolled || !isHome ? 'text-primary' : 'text-white'}`}>AGRICORE</span>
                <span className={`text-[0.6rem] font-medium tracking-widest uppercase ${scrolled || !isHome ? 'text-muted-foreground' : 'text-white/80'}`}>Real Estates Pvt Ltd</span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <span
                  data-testid={`link-nav-${link.name.toLowerCase()}`}
                  className={`text-sm font-medium transition-colors hover:text-[#C9A646] cursor-pointer ${
                    location === link.href || location === import.meta.env.BASE_URL + link.href
                      ? "text-[#C9A646] font-semibold"
                      : textColor
                  }`}
                >
                  {link.name}
                </span>
              </Link>
            ))}
            <Link href="/contact">
              <Button 
                variant={scrolled || !isHome ? "default" : "secondary"} 
                className={scrolled || !isHome ? "" : "bg-white text-primary hover:bg-white/90"}
                data-testid="button-nav-contact"
              >
                Get in Touch
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className={`md:hidden p-2 rounded-md ${textColor}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-border overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href}>
                  <span
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid={`link-mobile-nav-${link.name.toLowerCase()}`}
                    className={`block py-2 text-base font-medium transition-colors hover:text-[#C9A646] ${
                      location === link.href || location === import.meta.env.BASE_URL + link.href
                        ? "text-[#C9A646] font-bold"
                        : "text-foreground"
                    }`}
                  >
                    {link.name}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
