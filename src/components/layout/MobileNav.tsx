import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, MessageCircle, ArrowRight } from "lucide-react";
import logo from "@/assets/bts-logo.jpg";

const navLinks = [
  { label: "Services", to: "/services" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const MobileNav = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location]);

  return (
    <header className="lg:hidden sticky top-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border">
      <div className="flex items-center justify-between h-14 px-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Beyond the Stack" className="h-7 w-auto rounded-sm" />
          <span className="font-heading text-sm font-bold text-foreground">Beyond the Stack</span>
        </Link>
        <button onClick={() => setOpen(!open)} className="text-foreground" aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="bg-background border-b border-border max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col gap-1 p-4">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`block px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? "text-primary bg-primary/5"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Emergency contacts */}
            <div className="mt-3 pt-3 border-t border-border space-y-2">
              <a href="tel:+919747676906" className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground">
                <Phone size={14} /> +91 97476 76906
              </a>
              <a href="https://wa.me/919747676906" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-green-400">
                <MessageCircle size={14} /> WhatsApp
              </a>
            </div>

            <div className="pt-3 px-4">
              <Button variant="hero" size="sm" className="w-full" asChild>
                <Link to="/contact">Book a Consultation <ArrowRight className="ml-1" size={14} /></Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default MobileNav;
