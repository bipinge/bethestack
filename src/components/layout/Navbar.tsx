import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "@/assets/logo.png";

const serviceCategories = [
  {
    label: "Infrastructure & Operations",
    to: "/services#infrastructure-operations",
    items: ["Infrastructure Setup", "Cloud Cluster Setup", "Bare Metal Server Management", "Server Management", "Control Panel Installation & Optimization", "Backup & Recovery Management", "Infrastructure Optimization"],
  },
  {
    label: "Migration & Onboarding",
    to: "/services#migration-onboarding",
    items: ["Migration Execution", "New Environment Onboarding", "Onboarding & Standardization", "Post-Migration Stabilization"],
  },
  {
    label: "Security & Compliance",
    to: "/services#security-compliance",
    items: ["Security Hardening", "Security Scanning", "PCI DSS Readiness", "NIS2 Readiness", "Compliance Gap Analysis", "Remediation Guidance"],
  },
  {
    label: "Advisory & Modernization",
    to: "/services#advisory-modernization",
    items: ["Technical Advisory", "Architecture Review", "Digital Transformation Advisory", "AI-Enabled Operations Advisory"],
  },
  {
    label: "Platform Delivery",
    to: "/services#platform-delivery",
    items: ["Website Deployment", "Hosting Setup", "Production Readiness", "Ongoing Infrastructure Support"],
  },
];

const navLinks = [
  { label: "Pricing", to: "/pricing" },
  { label: "Process", to: "/process" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "FAQ", to: "/faq" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4 md:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={logo} alt="Beyond the Stack" className="h-8 w-auto" />
          <span className="font-heading text-lg font-bold tracking-tight text-foreground">
            Beyond the Stack
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {/* Services Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === "/services" ? "text-primary" : "text-muted-foreground"
              }`}
            >
              Services <ChevronDown size={14} className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
            </button>

            {servicesOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[720px] bg-card/95 backdrop-blur-xl border border-border rounded-lg shadow-2xl p-6 grid grid-cols-3 gap-6">
                {serviceCategories.map((cat) => (
                  <div key={cat.label}>
                    <Link
                      to={cat.to}
                      className="text-sm font-semibold text-primary mb-2 block hover:underline"
                    >
                      {cat.label}
                    </Link>
                    <ul className="space-y-1.5">
                      {cat.items.map((item) => (
                        <li key={item}>
                          <Link
                            to={cat.to}
                            className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === link.to ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button variant="hero" size="sm" asChild>
            <Link to="/contact">Book a Consultation</Link>
          </Button>
        </div>

        <button
          className="lg:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-border max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col gap-1 p-4" aria-label="Mobile navigation">
            {/* Mobile Services Accordion */}
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className={`flex items-center justify-between px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                location.pathname === "/services"
                  ? "text-primary bg-primary/5"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              Services
              <ChevronDown size={14} className={`transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
            </button>

            {mobileServicesOpen && (
              <div className="pl-4 space-y-3 py-2">
                {serviceCategories.map((cat) => (
                  <div key={cat.label}>
                    <Link
                      to={cat.to}
                      className="text-xs font-semibold text-primary block px-4 py-1"
                    >
                      {cat.label}
                    </Link>
                    {cat.items.map((item) => (
                      <Link
                        key={item}
                        to={cat.to}
                        className="block px-6 py-1 text-xs text-muted-foreground hover:text-foreground"
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            )}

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
            <div className="pt-2 px-4">
              <Button variant="hero" size="sm" className="w-full" asChild>
                <Link to="/contact">Book a Consultation</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
