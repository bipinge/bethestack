import { Link } from "react-router-dom";
import {
  Server, ArrowRightLeft, ShieldCheck, Lightbulb, Rocket, Headset, ArrowRight,
} from "lucide-react";

const categories = [
  {
    icon: Server,
    title: "Infrastructure & Operations",
    desc: "Build, manage, and optimize server and hosting environments with senior-level operational expertise.",
    points: [
      "Infrastructure & cloud cluster setup",
      "Bare metal, cloud & server management",
      "Control panel install & optimization",
      "Backup & recovery management",
      "Performance & capacity analysis",
    ],
    to: "/services#infrastructure-operations",
  },
  {
    icon: ArrowRightLeft,
    title: "Migration & Onboarding",
    desc: "Move platforms and onboard new environments with minimal disruption and structured handover.",
    points: [
      "Migration execution & cutover planning",
      "New environment onboarding",
      "Standardization & documentation",
      "Post-migration stabilization",
      "Environment validation & DNS switchover",
    ],
    to: "/services#migration-onboarding",
  },
  {
    icon: ShieldCheck,
    title: "Security & Compliance",
    desc: "Strengthen security posture and prepare for compliance requirements with practical technical work.",
    points: [
      "Security hardening & scanning",
      "PCI DSS readiness support",
      "NIS2 readiness support",
      "Compliance gap analysis",
      "Remediation guidance",
    ],
    to: "/services#security-compliance",
  },
  {
    icon: Lightbulb,
    title: "Advisory & Modernization",
    desc: "Strategic technical guidance for infrastructure modernization and operational maturity.",
    points: [
      "Technical advisory & architecture review",
      "Digital transformation advisory",
      "AI-enabled operations advisory",
      "Infrastructure roadmapping",
      "Platform modernization planning",
    ],
    to: "/services#advisory-modernization",
  },
  {
    icon: Rocket,
    title: "Platform Delivery",
    desc: "Structured deployment, launch readiness, and stable production operations for digital platforms.",
    points: [
      "Website deployment",
      "Hosting setup & configuration",
      "Production readiness",
      "Ongoing infrastructure support",
      "Release coordination & go-live support",
    ],
    to: "/services#platform-delivery",
  },
  {
    icon: Headset,
    title: "Managed Support & Reliability",
    desc: "Maintain service continuity with practical operational support, troubleshooting, and reliability-focused assistance.",
    points: [
      "Troubleshooting & issue resolution",
      "Incident response coordination",
      "Service health monitoring",
      "Maintenance & patch support",
      "Operational continuity support",
    ],
    to: "/services#managed-support",
  },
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.title}
            className="group flex flex-col p-6 rounded-lg border border-border bg-card hover:border-primary/30 hover:bg-surface-hover transition-all duration-300"
          >
            <cat.icon className="text-primary mb-4" size={28} strokeWidth={1.5} />
            <h3 className="font-heading text-base font-semibold text-foreground mb-2">{cat.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{cat.desc}</p>
            <ul className="space-y-1.5 flex-1 mb-4">
              {cat.points.map((p) => (
                <li key={p} className="text-xs text-muted-foreground flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
            <Link
              to={cat.to}
              className="inline-flex items-center gap-1 text-xs text-primary mt-auto opacity-0 group-hover:opacity-100 transition-opacity"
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
