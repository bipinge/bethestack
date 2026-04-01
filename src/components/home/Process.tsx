import { Search, Compass, Wrench, ShieldCheck } from "lucide-react";

const steps = [
  { num: "01", icon: Search, title: "Assess", desc: "Review infrastructure, risks, performance constraints, and security posture." },
  { num: "02", icon: Compass, title: "Architect", desc: "Define the right technical approach for remediation, migration, optimization, or onboarding." },
  { num: "03", icon: Wrench, title: "Implement", desc: "Deliver changes across infrastructure, hosting, security, and operations with care and discipline." },
  { num: "04", icon: ShieldCheck, title: "Stabilize", desc: "Validate the environment, improve resilience, and ensure operational readiness." },
];

const Process = () => (
  <section className="py-24">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="font-heading text-3xl sm:text-4xl font-bold text-center mb-16">
        How We <span className="text-gradient">Work</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step) => (
          <div key={step.title} className="relative text-center p-6">
            <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-5">
              <step.icon className="text-primary" size={24} strokeWidth={1.5} />
            </div>
            <span className="text-xs text-primary font-semibold tracking-wider uppercase mb-2 block">{step.num}</span>
            <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{step.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
