import { Link } from "react-router-dom";
import logo from "@/assets/bts-logo.jpg";

const Footer = () => (
  <footer className="border-t border-border bg-card">
    <div className="container mx-auto px-4 md:px-6 py-16">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <div className="flex items-center gap-2.5 mb-3">
            <img src={logo} alt="Beyond the Stack" className="h-8 w-auto rounded-sm" loading="lazy" />
            <h3 className="font-heading text-lg font-bold text-foreground">Beyond the Stack</h3>
          </div>
          <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
            Beyond the Stack helps businesses optimize, secure, migrate, and modernize critical infrastructure with senior-level technical expertise.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground mb-4">Navigation</h4>
          <ul className="space-y-2">
            {[
              { label: "Services", to: "/services" },
              { label: "Pricing", to: "/pricing" },
              { label: "Process", to: "/process" },
              { label: "FAQ", to: "/faq" },
              { label: "Case Studies", to: "/case-studies" },
              { label: "About", to: "/about" },
              { label: "Contact", to: "/contact" },
            ].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground mb-4">Company</h4>
          <ul className="space-y-2">
            {[
              { label: "Security & Trust", to: "/security" },
              { label: "Service Levels", to: "/sla" },
              { label: "Privacy Policy", to: "/privacy" },
              { label: "Terms of Service", to: "/terms" },
            ].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground mb-4">Connect</h4>
          <ul className="space-y-2">
            <li>
              <a href="mailto:hello@bethestack.com" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                hello@bethestack.com
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/company/tech-providence" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-border text-center">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Beyond the Stack. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          <a href="https://www.techprovidence.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
            Tech Providence
          </a>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
