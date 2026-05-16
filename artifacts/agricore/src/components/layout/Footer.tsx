import { Link } from "wouter";
import { Mail, MapPin, Phone, Instagram, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/">
              <div className="cursor-pointer" data-testid="link-footer-logo">
                <img
                  src="/agricore-logo.jpeg"
                  alt="AGRICORE Real Estates Pvt Ltd"
                  className="h-16 w-auto object-contain rounded-lg"
                />
              </div>
            </Link>
            <p className="text-white/80 text-sm mt-2 leading-relaxed">
              Cultivating wealth through visionary spaces. Premium real estate development, infrastructure construction, and investment consulting across India.
            </p>
            <p className="text-secondary text-sm font-medium italic">"Cultivating Wealth."</p>

            {/* Social icons */}
            <div className="flex items-center gap-3 mt-1">
              <a
                href="https://wa.me/916262302021"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#25D366]/20 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all duration-300 hover:scale-110"
                data-testid="footer-whatsapp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/agricorereal"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-400/20 text-pink-400 hover:bg-gradient-to-br hover:from-pink-500 hover:to-purple-600 hover:text-white transition-all duration-300 hover:scale-110"
                data-testid="footer-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-white">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {['Home', 'About', 'Services', 'Projects', 'Awards', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}>
                    <span className="text-white/80 hover:text-secondary transition-colors cursor-pointer text-sm" data-testid={`link-footer-${item.toLowerCase()}`}>
                      {item}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-white">Our Services</h4>
            <ul className="flex flex-col gap-3">
              {[
                'Property Buy / Sell / Invest',
                'Real Estate Consulting',
                'Government Infrastructure',
                'Construction & Turnkey',
                'Equipment & Material Supply',
                'Legal & Documentation',
                'Property Management'
              ].map((item) => (
                <li key={item}>
                  <span className="text-white/70 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-white">Contact Us</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-white/80 text-sm leading-relaxed">
                  613 Apollo Premier, Indore<br />
                  Madhya Pradesh, India
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <a href="tel:+916262302021" className="text-white/80 text-sm hover:text-secondary transition-colors">
                  +91 6262302021
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <a href="mailto:agricorerealestates07@gmail.com" className="text-white/80 text-sm hover:text-secondary transition-colors break-all">
                  agricorerealestates07@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} AGRICORE REAL ESTATES PVT. LTD. All rights reserved.
          </p>
          <div className="flex gap-4">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <span key={item} className="text-white/60 hover:text-white transition-colors cursor-pointer text-xs">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
