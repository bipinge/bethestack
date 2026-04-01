import { AlertTriangle } from "lucide-react";

const outcomes = [
  "Slow or unstable hosting environments",
  "Migration risk and downtime concerns",
  "Security weaknesses and poor hardening",
  "Unclear onboarding or inconsistent setup standards",
  "Compliance pressure around PCI DSS or NIS2",
  "Infrastructure that has grown without structure",
  "The need for senior technical ownership without hiring a full internal team",
];

const Outcomes = () => (
  <section className="py-24 bg-card">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="font-heading text-3xl sm:text-4xl font-bold text-center mb-4">
        What clients typically <span className="text-gradient">need help with</span>
      </h2>
      <p className="text-muted-foreground text-center max-w-xl mx-auto mb-16">
        If any of these sound familiar, we should talk.
      </p>

      <div className="max-w-2xl mx-auto space-y-4">
        {outcomes.map((item) => (
          <div
            key={item}
            className="flex items-start gap-4 p-4 rounded-lg border border-border bg-background hover:border-primary/20 transition-colors"
          >
            <AlertTriangle className="text-primary mt-0.5 shrink-0" size={18} strokeWidth={1.5} />
            <p className="text-sm text-foreground/90">{item}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Outcomes;
