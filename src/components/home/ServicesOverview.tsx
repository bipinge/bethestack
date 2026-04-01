import { Link } from "react-router-dom";
import {
  Server, ArrowRightLeft, UserPlus, ShieldCheck, CreditCard, Scale,
  Settings, Lightbulb, ArrowRight,
} from "lucide-react";

const services = [
  { icon: Server, title: "Infrastructure Optimization", desc: "Improve server efficiency, tune stack performance, reduce bottlenecks, and strengthen reliability." },
  { icon: ArrowRightLeft, title: "Migration & Platform Transitions", desc: "Plan and execute migrations with minimal disruption, covering hosting moves, workload transitions, and environment changes." },
  { icon: UserPlus, title: "New Client / Environment Onboarding", desc: "Standardize setup, review architecture, harden access, and create a stable operational baseline." },
  { icon: ShieldCheck, title: "Security Scan & Hardening", desc: "Identify weaknesses, reduce attack surface, improve configurations, and strengthen operational security." },
  { icon: CreditCard, title: "PCI DSS Readiness Support", desc: "Help teams prepare systems, controls, and remediation work for PCI-related requirements." },
  { icon: Scale, title: "NIS2 Readiness Support", desc: "Support technical readiness, gap identification, security improvement, and operational maturity aligned with NIS2 expectations." },
  { icon: Settings, title: "Ongoing Server Management", desc: "Reliable operational support for businesses that need experienced oversight of server and hosting environments." },
  { icon: Lightbulb, title: "Digital Transformation & Technical Advisory", desc: "Practical modernization guidance across infrastructure, operations, workflows, and selected AI-enabled services." },
];

const ServicesOverview = () => (
  <section className="py-24">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="font-heading text-3xl sm:text-4xl font-bold text-center mb-4">
        Core <span className="text-gradient">Services</span>
      </h2>
      <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
        Optimize. Secure. Migrate. Modernize.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((s) => (
          <div
            key={s.title}
            className="group flex flex-col p-6 rounded-lg border border-border bg-card hover:border-primary/30 hover:bg-surface-hover transition-all duration-300"
          >
            <s.icon className="text-primary mb-4" size={28} strokeWidth={1.5} />
            <h3 className="font-heading text-sm font-semibold text-foreground mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1">{s.desc}</p>
            <Link
              to="/services"
              className="inline-flex items-center gap-1 text-xs text-primary mt-4 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              Learn more <ArrowRight size={12} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesOverview;
