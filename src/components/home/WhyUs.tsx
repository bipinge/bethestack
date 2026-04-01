import { Shield, Zap, Users, Target, CheckCircle, Handshake } from "lucide-react";

const items = [
  {
    icon: Users,
    title: "Senior expertise, not junior ticket handling",
    desc: "Direct, experienced execution across hosting, infrastructure, migrations, and hardening.",
  },
  {
    icon: Zap,
    title: "Built for reliability",
    desc: "We focus on uptime, resilience, performance, and operational clarity.",
  },
  {
    icon: Shield,
    title: "Security-conscious delivery",
    desc: "Hardening, assessment, remediation guidance, and risk reduction are built into the work.",
  },
  {
    icon: CheckCircle,
    title: "Compliance-aware approach",
    desc: "We support PCI DSS and NIS2 readiness with practical technical remediation and evidence-oriented improvements.",
  },
  {
    icon: Target,
    title: "Outcome-driven",
    desc: "Faster systems, smoother migrations, cleaner onboarding, stronger controls.",
  },
  {
    icon: Handshake,
    title: "Trusted technical partner",
    desc: "Ideal for teams that need a dependable infrastructure specialist without building a full in-house function.",
  },
];

const WhyUs = () => (
  <section className="py-24 bg-card">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="font-heading text-3xl sm:text-4xl font-bold text-center mb-4">
        Why <span className="text-gradient">Beyond the Stack</span>
      </h2>
      <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
        Infrastructure expertise backed by experience, not outsourced to the lowest bidder.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.title}
            className="group p-6 rounded-lg border border-border bg-background hover:border-primary/30 hover:bg-surface-hover transition-all duration-300"
          >
            <item.icon className="text-primary mb-4" size={28} strokeWidth={1.5} />
            <h3 className="font-heading text-base font-semibold text-foreground mb-2">{item.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyUs;
