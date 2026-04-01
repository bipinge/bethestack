import { Search, Map, Wrench, ShieldCheck } from "lucide-react";

const steps = [
  { icon: Search, title: "Assess", desc: "Review current infrastructure, risks, constraints, and priorities." },
  { icon: Map, title: "Plan", desc: "Define the remediation, migration, optimization, or onboarding path." },
  { icon: Wrench, title: "Execute", desc: "Implement changes carefully with operational discipline." },
  { icon: ShieldCheck, title: "Stabilize", desc: "Validate, document, harden, and support the resulting environment." },
];

const Process = () => (
  <section className="py-24">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="font-heading text-3xl sm:text-4xl font-bold text-center mb-16">
        How we <span className="text-gradient">work</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, i) => (
          <div key={step.title} className="relative text-center p-6">
            <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-5">
              <step.icon className="text-primary" size={24} strokeWidth={1.5} />
            </div>
            <span className="text-xs text-primary font-semibold tracking-wider uppercase mb-2 block">Step {i + 1}</span>
            <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{step.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
